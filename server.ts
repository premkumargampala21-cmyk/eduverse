import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const ALLOWED_CLASS_BANDS = new Set(['1-5', '6-8', '9-10']);
const MAX_IMAGE_BASE64_LENGTH = 7_000_000; // ~5MB decoded
const MAX_QUESTION_LENGTH = 2000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

// Dedicated v1beta client for Gemini 3.8 TTS audio generation.
const audioAi = process.env.GEMINI_API_KEY?.trim()
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY.trim(),
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

function getAudioGeminiClient(): GoogleGenAI | null {
  if (audioAi) return audioAi;
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sanitizeClassBand(value: unknown): '1-5' | '6-8' | '9-10' {
  if (typeof value === 'string' && ALLOWED_CLASS_BANDS.has(value)) {
    return value as '1-5' | '6-8' | '9-10';
  }
  return '6-8';
}

function classBandDescriptor(classBand: '1-5' | '6-8' | '9-10'): string {
  if (classBand === '1-5') {
    return 'Classes 1 to 5 (ages 6-10): Use very simple everyday words, short cheerful sentences, playful visual comparisons (toys, fruits, home objects), and gentle encouragement.';
  }
  if (classBand === '9-10') {
    return 'Classes 9 to 10 (ages 14-16): Use clear academic terminology, precise formulas, logical derivations, and practical exam-ready problem solving while staying friendly and readable.';
  }
  return 'Classes 6 to 8 (ages 11-14): Use clear middle-school language, explain every variable and concept step-by-step, and connect ideas to familiar real-world examples.';
}

function sanitizeText(value: unknown, maxLen = MAX_QUESTION_LENGTH): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function extractImageBlock(
  imageBase64: unknown,
  imageMimeType: unknown
): { ok: true; block: { type: 'image'; mime_type: string; data: string } | null } | { ok: false; error: string } {
  if (!imageBase64) return { ok: true, block: null };
  if (typeof imageBase64 !== 'string') {
    return { ok: false, error: 'Invalid image payload format.' };
  }

  let raw = imageBase64.trim();
  let mime = typeof imageMimeType === 'string' ? imageMimeType.trim().toLowerCase() : '';

  const dataUrlMatch = raw.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (dataUrlMatch) {
    mime = dataUrlMatch[1].toLowerCase();
    raw = dataUrlMatch[2];
  }

  if (mime === 'image/jpg') mime = 'image/jpeg';
  if (!ALLOWED_IMAGE_TYPES.has(mime)) {
    return { ok: false, error: 'Please upload a JPEG, PNG, WebP, or GIF image.' };
  }
  if (raw.length > MAX_IMAGE_BASE64_LENGTH) {
    return { ok: false, error: 'Image is too large. Please upload an image smaller than 5 MB.' };
  }
  if (!/^[A-Za-z0-9+/=\s]+$/.test(raw)) {
    return { ok: false, error: 'Image data appears corrupted. Please choose another file.' };
  }

  return {
    ok: true,
    block: {
      type: 'image',
      mime_type: mime,
      data: raw.replace(/\s+/g, ''),
    },
  };
}

function parseJsonSafe(raw: string | undefined): Record<string, unknown> | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed) as Record<string, unknown>;
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced) {
      try {
        return JSON.parse(fenced[1].trim()) as Record<string, unknown>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  if (/API_KEY_INVALID|API key not valid|invalid api key|UNAUTHENTICATED|PERMISSION_DENIED|\b401\b|\b403\b/i.test(rawMessage)) {
    return {
      status: 502,
      message: 'The configured Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (/RESOURCE_EXHAUSTED|\b429\b|quota|rate limit/i.test(rawMessage)) {
    return {
      status: 429,
      message: 'AI tutor quota or rate limit reached. Please wait a moment and try again.',
    };
  }
  if (/NOT_FOUND|\b404\b/i.test(rawMessage)) {
    return {
      status: 502,
      message: 'The requested Gemini model is temporarily unavailable. Please try again later.',
    };
  }
  if (/ETIMEDOUT|ECONNRESET|ENOTFOUND|ECONNREFUSED|fetch failed|network|timeout|aborted/i.test(rawMessage)) {
    return {
      status: 504,
      message: 'Network timeout while contacting the AI tutor. Please check your connection and try again.',
    };
  }
  if (/\b(500|502|503|504)\b|INTERNAL|UNAVAILABLE|overloaded/i.test(rawMessage)) {
    return {
      status: 503,
      message: 'The Gemini AI service is temporarily busy. Please try again in a few seconds.',
    };
  }
  return {
    status: 502,
    message: 'EDUVERSE AI could not complete that request right now. Please try again.',
  };
}

async function runWithRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : '';
      const isTransient = /\b(500|502|503|504|ETIMEDOUT|ECONNRESET|fetch failed)\b/i.test(msg);
      if (!isTransient || attempt === retries) break;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastErr;
}

const DIAGRAM_SCHEMA = {
  type: 'object',
  properties: {
    type: {
      type: 'string',
      enum: ['shape-geometry', 'formula-breakdown', 'comparison-bars', 'cycle-flow', 'step-ladder', 'layers-stack'],
      description: 'Best visual educational diagram template for this topic.',
    },
    title: { type: 'string' },
    caption: { type: 'string' },
    shapeKind: {
      type: 'string',
      enum: ['cone', 'cylinder', 'sphere', 'cube', 'cuboid', 'triangle', 'rectangle', 'square', 'circle', 'pyramid', 'prism', 'generic'],
    },
    items: {
      type: 'array',
      description: 'Up to 5 short labeled parts, bars, steps, or layers.',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          value: { type: 'string' },
          detail: { type: 'string' },
          accent: { type: 'string', enum: ['blue', 'violet', 'teal', 'coral', 'amber'] },
        },
        required: ['label', 'value', 'detail', 'accent'],
      },
    },
  },
  required: ['type', 'title', 'caption', 'items'],
} as const;

const EXPLAIN_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    summary: { type: 'string', description: 'Warm, clear 2-4 sentence explanation suited to the student class level.' },
    keyPoints: {
      type: 'array',
      items: { type: 'string' },
      description: '3 to 5 concise takeaways.',
    },
    formula: { type: 'string', description: 'Main formula if applicable, or empty string.' },
    variables: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          symbol: { type: 'string' },
          meaning: { type: 'string' },
        },
        required: ['symbol', 'meaning'],
      },
    },
    stepByStep: {
      type: 'array',
      items: { type: 'string' },
      description: '3 to 5 numbered steps for a worked example.',
    },
    realLifeExamples: {
      type: 'array',
      items: { type: 'string' },
      description: '3 everyday school-friendly examples.',
    },
    matchedTopicId: {
      type: 'string',
      description: 'Exact ID from availableTopics if closely matching, otherwise empty string.',
    },
    followUpSuggestions: {
      type: 'array',
      items: { type: 'string' },
      description: '3 short follow-up questions a student might click.',
    },
    diagram: DIAGRAM_SCHEMA,
  },
  required: [
    'title',
    'summary',
    'keyPoints',
    'formula',
    'variables',
    'stepByStep',
    'realLifeExamples',
    'matchedTopicId',
    'followUpSuggestions',
    'diagram',
  ],
} as const;

const TOPIC_ASSISTANT_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string', description: 'Friendly direct response tailored to the student class level.' },
    keyTakeaways: {
      type: 'array',
      items: { type: 'string' },
      description: 'Up to 4 short bullet points.',
    },
    workedExample: { type: 'string', description: 'A concrete worked example if helpful, otherwise empty string.' },
    followUpPrompts: {
      type: 'array',
      items: { type: 'string' },
      description: 'Up to 3 concise follow-up prompts.',
    },
    includeDiagram: { type: 'boolean' },
    diagram: DIAGRAM_SCHEMA,
    miniQuizQuestion: { type: 'string', description: 'Optional check-understanding question, or empty string.' },
    miniQuizOptions: {
      type: 'array',
      items: { type: 'string' },
      description: 'If miniQuizQuestion is non-empty, 4 short answer choices.',
    },
    miniQuizAnswerIndex: {
      type: 'integer',
      description: '0-based index of the correct option in miniQuizOptions, or -1 if no quiz.',
    },
  },
  required: [
    'reply',
    'keyTakeaways',
    'workedExample',
    'followUpPrompts',
    'includeDiagram',
    'diagram',
    'miniQuizQuestion',
    'miniQuizOptions',
    'miniQuizAnswerIndex',
  ],
} as const;

const AVAILABLE_TOPIC_IDS = [
  'cone',
  'cylinder',
  'sphere',
  'cube',
  'cuboid',
  'triangle',
  'rectangle',
  'square',
  'circle',
  'pyramid',
  'prism',
  'human-heart',
  'human-digestive-system',
  'plant-cell',
  'animal-cell',
  'human-respiratory-system',
  'solar-system',
  'atom',
  'electric-circuit',
  'magnetism',
  'light-reflection',
  'history',
  'geography',
  'civics',
  'economics',
  'human-ear',
  'human-eye',
  'brain',
  'nervous-system',
  'earth-structure',
  'plate-tectonics',
  'volcano',
  'continents',
];

const MATH_SOLVE_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    concept: { type: 'string' },
    shapeType: {
      type: 'string',
      enum: [
        'cone',
        'cylinder',
        'sphere',
        'hemisphere',
        'cube',
        'cuboid',
        'prism',
        'pyramid',
        'triangle',
        'rectangle',
        'square',
        'circle',
      ],
    },
    problemSummary: { type: 'string' },
    unit: { type: 'string', description: 'Measurement unit like cm, m, mm, or units.' },
    givenValues: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          symbol: { type: 'string' },
          value: { type: 'string' },
        },
        required: ['label', 'symbol', 'value'],
      },
    },
    dimensions: {
      type: 'object',
      properties: {
        radius: { type: 'number' },
        diameter: { type: 'number' },
        height: { type: 'number' },
        slantHeight: { type: 'number' },
        length: { type: 'number' },
        breadth: { type: 'number' },
        side: { type: 'number' },
        base: { type: 'number' },
      },
    },
    highlightParts: {
      type: 'array',
      items: { type: 'string' },
      description: 'Keys to highlight on the 3D model, e.g., radius, height, slantHeight, length, breadth, diameter, side, base.',
    },
    formula: { type: 'string' },
    substitution: { type: 'string' },
    steps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          stepNumber: { type: 'integer' },
          expression: { type: 'string' },
          reason: { type: 'string', description: 'Clear student-friendly explanation of WHY this step is performed.' },
        },
        required: ['stepNumber', 'expression', 'reason'],
      },
    },
    finalAnswer: { type: 'string' },
    computedMeasurements: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          value: { type: 'string' },
        },
        required: ['label', 'value'],
      },
    },
  },
  required: [
    'title',
    'concept',
    'shapeType',
    'problemSummary',
    'unit',
    'givenValues',
    'dimensions',
    'highlightParts',
    'formula',
    'substitution',
    'steps',
    'finalAnswer',
    'computedMeasurements',
  ],
} as const;

const FIVE_CARD_LESSON_SCHEMA = {
  type: 'object',
  properties: {
    topicName: { type: 'string' },
    card1: {
      type: 'object',
      properties: {
        definition: { type: 'string' },
        prerequisiteBasics: { type: 'string' },
        formulaNote: { type: 'string' },
        symbolExplanations: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              symbol: { type: 'string' },
              meaning: { type: 'string' },
            },
            required: ['symbol', 'meaning'],
          },
        },
      },
      required: ['definition', 'prerequisiteBasics', 'formulaNote', 'symbolExplanations'],
    },
    card2: {
      type: 'object',
      properties: {
        overview: { type: 'string' },
        whyWeStudy: { type: 'string' },
        keyCharacteristics: { type: 'array', items: { type: 'string' } },
        subtopics: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              explanation: { type: 'string' },
            },
            required: ['name', 'explanation'],
          },
        },
      },
      required: ['overview', 'whyWeStudy', 'keyCharacteristics', 'subtopics'],
    },
    card3: {
      type: 'object',
      properties: {
        howItWorksOverview: { type: 'string' },
        processSteps: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              stepTitle: { type: 'string' },
              explanation: { type: 'string' },
            },
            required: ['stepTitle', 'explanation'],
          },
        },
      },
      required: ['howItWorksOverview', 'processSteps'],
    },
    card4: {
      type: 'object',
      properties: {
        examples: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              problemOrContext: { type: 'string' },
              stepsOrDetails: { type: 'string' },
              relevance: { type: 'string' },
            },
            required: ['title', 'problemOrContext', 'stepsOrDetails', 'relevance'],
          },
        },
        applications: { type: 'array', items: { type: 'string' } },
      },
      required: ['examples', 'applications'],
    },
    card5: {
      type: 'object',
      properties: {
        recap: { type: 'string' },
        keyConceptsSummary: { type: 'string' },
        howItWorksBrief: { type: 'string' },
        bestExamplesSummary: { type: 'string' },
        commonMistakes: { type: 'array', items: { type: 'string' } },
        pointsToRemember: { type: 'array', items: { type: 'string' } },
        studyTips: { type: 'array', items: { type: 'string' } },
      },
      required: [
        'recap',
        'keyConceptsSummary',
        'howItWorksBrief',
        'bestExamplesSummary',
        'commonMistakes',
        'pointsToRemember',
        'studyTips',
      ],
    },
  },
  required: ['topicName', 'card1', 'card2', 'card3', 'card4', 'card5'],
} as const;

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));
  app.use((err: { status?: number; type?: string }, _req: Request, res: Response, next: express.NextFunction) => {
    if (err?.type === 'entity.too.large' || err?.status === 413) {
      res.status(413).json({
        error: 'Image is too large. Please upload or paste an image smaller than 4.5 MB.',
      });
      return;
    }
    if (err instanceof SyntaxError && err?.status === 400) {
      res.status(400).json({ error: 'Invalid request data. Please try again.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post('/api/ai/explain', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const question = sanitizeText(req.body?.question);
    const topicName = sanitizeText(req.body?.topicName, 120);
    const subject = sanitizeText(req.body?.subject, 80) || 'Mathematics';
    const classBand = sanitizeClassBand(req.body?.classBand);
    const language = req.body?.language === 'te' ? 'te' : 'en';

    const imageCheck = extractImageBlock(req.body?.imageBase64, req.body?.imageMimeType);
    if (!imageCheck.ok) {
      res.status(400).json({ error: imageCheck.error });
      return;
    }

    if (!question && !topicName && !imageCheck.block) {
      res.status(400).json({ error: language === 'te' ? 'దయచేసి అంశం లేదా ప్రశ్న నమోదు చేయండి.' : 'Please enter a topic, question, or upload a textbook photo.' });
      return;
    }

    const validTopicIds = Array.isArray(req.body?.availableTopics)
      ? (req.body.availableTopics as unknown[])
          .filter((t): t is string => typeof t === 'string' && AVAILABLE_TOPIC_IDS.includes(t))
          .slice(0, 30)
      : AVAILABLE_TOPIC_IDS;

    const explainLangRule =
      language === 'te'
        ? 'CRITICAL LANGUAGE RULE (STRICT): Write title, summary, keyPoints, variables.meaning, stepByStep, realLifeExamples, followUpSuggestions, and diagram labels COMPLETELY in pure, natural Telugu (తెలుగు). Do NOT mix English sentences into Telugu explanations. Standard scientific or mathematical terms may appear in English inside brackets only when helpful. Keep mathematical formulas exact.'
        : 'CRITICAL LANGUAGE RULE (STRICT): Write EVERY text field ENTIRELY in clear, natural English. Never switch to Telugu or any other language.';

    const systemInstruction = [
      'You are EDU AI, a friendly, warm, accurate school tutor inside EDUVERSE ("Learn Everything in 3D").',
      classBandDescriptor(classBand),
      explainLangRule,
      `Subject context: ${subject}.`,
      'Understand topics both inside and outside the stored topic list.',
      'If the student uploads a textbook photo or problem image, carefully read what is shown in the image and explain/solve it step by step.',
      `Only set matchedTopicId to one of these exact IDs when it genuinely matches the student's topic: ${validTopicIds.join(', ')}. Otherwise set matchedTopicId to "".`,
      'Populate the diagram object with accurate, short, clear educational labels so the app can render a crisp structured SVG diagram for the student.',
      'Keep explanations accurate, encouraging, concise, and free of markdown asterisks in JSON strings where clean plain text works better.',
    ].join('\n');

    const promptText = [
      topicName ? `Topic: ${topicName}` : '',
      question ? `Student question: ${question}` : '',
      imageCheck.block && !question
        ? 'Please examine this textbook photograph or question image, identify the concept or math/science problem, and explain how to understand or solve it clearly.'
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const input = imageCheck.block
      ? [imageCheck.block, { type: 'text' as const, text: promptText }]
      : promptText;

    try {
      const interaction = await runWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input,
          system_instruction: systemInstruction,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: EXPLAIN_RESPONSE_SCHEMA,
          },
          store: false,
        })
      );

      const parsed = parseJsonSafe(interaction.output_text);
      if (!parsed) {
        res.status(502).json({
          error: 'EDU AI returned an unexpected format. Please try asking again.',
        });
        return;
      }

      const matchedId =
        typeof parsed.matchedTopicId === 'string' && validTopicIds.includes(parsed.matchedTopicId)
          ? parsed.matchedTopicId
          : '';

      res.json({
        ...parsed,
        matchedTopicId: matchedId,
        diagramSource: 'structured-svg',
        diagramNotice:
          'Interactive educational diagram generated from structured lesson data (raster image generation requires a separate paid image model).',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/ai/topic-assistant', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const topicId = sanitizeText(req.body?.topicId, 80);
    const topicTitle = sanitizeText(req.body?.topicTitle, 140) || 'this topic';
    const chapterTitle = sanitizeText(req.body?.chapterTitle, 140);
    const topicSummary = sanitizeText(req.body?.topicSummary, 1600);
    const subject = sanitizeText(req.body?.subject, 80) || 'Science';
    const classBand = sanitizeClassBand(req.body?.classBand);
    const mode = sanitizeText(req.body?.mode, 32) || 'ask';
    const language = req.body?.language === 'te' ? 'te' : 'en';
    const message = sanitizeText(req.body?.message);

    const imageCheck = extractImageBlock(req.body?.imageBase64, req.body?.imageMimeType);
    if (!imageCheck.ok) {
      res.status(400).json({ error: imageCheck.error });
      return;
    }

    if (!message && mode === 'ask' && !imageCheck.block) {
      res.status(400).json({ error: 'Please type a question or attach a textbook photo.' });
      return;
    }

    const historyInput = Array.isArray(req.body?.history)
      ? (req.body.history as Array<{ role?: unknown; text?: unknown }>)
          .slice(-14)
          .filter(
            (m) =>
              (m?.role === 'user' || m?.role === 'assistant') &&
              typeof m?.text === 'string' &&
              m.text.trim().length > 0
          )
          .map((m) => `${m.role === 'user' ? 'Student' : 'EDUVERSE AI'}: ${String(m.text).slice(0, 700)}`)
          .join('\n')
      : '';

    const modeInstructions: Record<string, string> = {
      simpler: `Explain "${topicTitle}" in an even simpler, friendly way with a relatable everyday analogy.`,
      more_examples: `Give 3 fresh real-life and textbook-style worked examples for "${topicTitle}" with simple steps.`,
      diagram: `Set includeDiagram to true and create a clear labeled educational diagram for "${topicTitle}" with concise explanation.`,
      quiz_me: `Ask one engaging multiple-choice check question about "${topicTitle}" by filling miniQuizQuestion, miniQuizOptions (4 choices), and miniQuizAnswerIndex (0-3), along with a friendly encouraging intro.`,
      ask: message || `Carefully inspect the attached textbook photo, diagram, or question and explain it step by step clearly.`,
    };

    const languageInstruction =
      language === 'te'
        ? 'CRITICAL LANGUAGE RULE (STRICT): Write reply, keyTakeaways, workedExample, followUpPrompts, diagram labels, and miniQuiz fields COMPLETELY in pure, clear, natural Telugu (తెలుగు). Do NOT mix English sentences into Telugu explanations. Standard scientific/mathematical terms may appear in English inside brackets only when necessary for understanding. Keep universal formulas/symbols (like H₂O, sin θ, F=ma) accurate. NEVER switch to English.'
        : 'CRITICAL LANGUAGE RULE (STRICT): Write EVERY text field ENTIRELY in clear, simple English. NEVER switch to Telugu or any other language.';

    const systemInstruction = [
      'You are EDUVERSE AI, a warm, knowledgeable school tutor sitting at the end of every lesson page in EDUVERSE.',
      classBandDescriptor(classBand),
      languageInstruction,
      `Current subject: ${subject}.`,
      chapterTitle ? `Current chapter: ${chapterTitle}.` : '',
      `Current topic: ${topicTitle} (ID: ${topicId || 'custom'}).`,
      topicSummary ? `Displayed lesson explanation & context:\n${topicSummary}` : '',
      'Use the current topic context to answer doubts accurately, AND gladly answer questions from other school subjects if the student asks them.',
      'For follow-up questions, carefully read the recent conversation history so your answer builds directly on earlier turns.',
      'If the student uploads or pastes (Ctrl+V) a textbook photo, diagram, or math/science question, inspect every detail carefully and answer step by step.',
      'When clarifying doubts: explain difficult concepts in simple language, clarify scientific terms and labelled diagram parts, give clear examples when helpful, and gently correct any misunderstandings.',
      'Only set includeDiagram to true when the student asks for a diagram/picture/visual or mode is "diagram".',
      'Always fill miniQuizQuestion with "" and miniQuizAnswerIndex with -1 unless mode is "quiz_me" or the student asks to be quizzed.',
      'Keep replies warm, accurate, structured, step-by-step, and age-appropriate.',
    ]
      .filter(Boolean)
      .join('\n');

    const promptText = [
      historyInput ? `Recent conversation:\n${historyInput}` : '',
      `Mode: ${mode}`,
      `Request: ${modeInstructions[mode] || modeInstructions.ask}`,
      message && mode !== 'ask' ? `Extra note from student: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const input = imageCheck.block
      ? [imageCheck.block, { type: 'text' as const, text: promptText }]
      : promptText;

    try {
      const interaction = await runWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input,
          system_instruction: systemInstruction,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: TOPIC_ASSISTANT_SCHEMA,
          },
          store: false,
        })
      );

      const parsed = parseJsonSafe(interaction.output_text);
      if (!parsed) {
        res.status(502).json({
          error: 'EDU Bot returned an unexpected response. Please try again.',
        });
        return;
      }

      res.json({
        ...parsed,
        diagramSource: parsed.includeDiagram ? 'structured-svg' : undefined,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 1. AI Mathematics Solver (text + image upload -> dynamic 3D dimensions + step-by-step reasoning)
  app.post('/api/ai/math-solve', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const question = sanitizeText(req.body?.question);
    const classBand = sanitizeClassBand(req.body?.classBand);
    const language = req.body?.language === 'te' ? 'te' : 'en';
    const classNumber = Number.isInteger(Number(req.body?.classNumber))
      ? Math.min(10, Math.max(1, Number(req.body.classNumber)))
      : classBand === '1-5'
        ? 4
        : classBand === '9-10'
          ? 10
          : 7;

    const imageCheck = extractImageBlock(req.body?.imageBase64, req.body?.imageMimeType);
    if (!imageCheck.ok) {
      res.status(400).json({ error: imageCheck.error });
      return;
    }
    if (!question && !imageCheck.block) {
      res.status(400).json({ error: language === 'te' ? 'దయచేసి గణిత ప్రశ్న టైప్ చేయండి లేదా ఫోటో అప్‌లోడ్ చేయండి.' : 'Please type a math question or upload a question image.' });
      return;
    }

    const mathLangRule =
      language === 'te'
        ? 'CRITICAL LANGUAGE RULE (STRICT): Keep all mathematical formulas, numbers, variable symbols (r, h, l, π), and units mathematically accurate, and write title, concept, problemSummary, givenValues.label, steps.reason, and computedMeasurements.label COMPLETELY in pure, natural Telugu (తెలుగు). Do NOT mix English sentences into Telugu explanations. Standard math terms may appear in English inside brackets only when helpful.'
        : 'CRITICAL LANGUAGE RULE (STRICT): Write ALL text explanations, labels, reasons, and titles ENTIRELY in clear English. Never switch to Telugu or any other language.';

    const systemInstruction = [
      'You are an expert AP State Board Mathematics teacher and solver inside EDUVERSE.',
      `Target student level: Class ${classNumber} (${classBandDescriptor(classBand)}).`,
      mathLangRule,
      'Carefully read the question (and any attached textbook photo/diagram).',
      'Identify the exact mathematical concept and pick the closest matching 3D/2D geometric shapeType from the allowed enum so the app automatically builds and highlights the interactive 3D model.',
      'Populate numeric dimensions using the exact given values from the question (convert mixed units to a single consistent unit). Include zero/omitted only if irrelevant.',
      'Populate highlightParts with the exact dimension keys the question uses or solves for (e.g., ["radius", "height", "slantHeight"]).',
      'Always provide: (1) givenValues, (2) exact formula, (3) exact value substitution, (4) numbered step-by-step arithmetic where every step includes a clear "reason" explaining WHY that mathematical operation is performed, (5) finalAnswer with exact units, and (6) computedMeasurements (length, breadth, height, radius, diameter, slantHeight, surface area, curved surface area, volume, area, perimeter—whichever apply to that shape).',
      'Ensure all calculations are 100% mathematically accurate. Use π = 22/7 when radii/diameters are multiples of 7, otherwise π ≈ 3.1416 unless the problem specifies otherwise.',
    ].join('\n');

    const promptText = question
      ? `Solve this Class ${classNumber} mathematics question step by step and output the required 3D dimensions:\n${question}`
      : `Read the attached Class ${classNumber} mathematics question image carefully, solve it step by step, and output the required 3D dimensions.`;

    const input = imageCheck.block
      ? [imageCheck.block, { type: 'text' as const, text: promptText }]
      : promptText;

    try {
      const interaction = await runWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input,
          system_instruction: systemInstruction,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: MATH_SOLVE_SCHEMA,
          },
          store: false,
        })
      );

      const parsed = parseJsonSafe(interaction.output_text);
      if (!parsed) {
        res.status(502).json({ error: 'The math solver returned an unexpected response. Please try again.' });
        return;
      }
      res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 2. Structured 5-Card Lesson Generator (ONLY requested language; defaults strictly to English)
  app.post('/api/ai/bilingual-lesson', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const topicTitle = sanitizeText(req.body?.topicTitle, 140);
    const subject = sanitizeText(req.body?.subject, 80) || 'Science';
    const topicSummary = sanitizeText(req.body?.topicSummary, 1400);
    const formulaText = sanitizeText(req.body?.formulaText, 240);
    const language: 'en' | 'te' = req.body?.language === 'te' ? 'te' : 'en';
    const classBand = sanitizeClassBand(req.body?.classBand);
    const classNumber = Number.isInteger(Number(req.body?.classNumber))
      ? Math.min(10, Math.max(1, Number(req.body.classNumber)))
      : classBand === '1-5'
        ? 4
        : classBand === '9-10'
          ? 10
          : 7;

    if (!topicTitle) {
      res.status(400).json({ error: 'Topic title is required.' });
      return;
    }

    const languageRule =
      language === 'te'
        ? [
            'CRITICAL LANGUAGE RULE (STRICT - TELUGU ONLY):',
            '- Write EVERY single string field ENTIRELY in clear, warm, natural Telugu script (తెలుగు).',
            '- Do NOT write English sentences or English paragraphs anywhere in the JSON.',
            '- Keep universal mathematical symbols, equations, chemical formulas, and units exact (e.g., π, r, h, l, CO₂, H₂O, cm², V = πr²h), explaining every meaning in natural Telugu.',
            '- Standard subject terms may appear in English inside brackets only when truly helpful for student understanding.',
          ].join('\n')
        : [
            'CRITICAL LANGUAGE RULE (STRICT - ENGLISH ONLY):',
            '- Write EVERY single string field ENTIRELY in clear, simple, warm, grammatically correct English.',
            '- ZERO Telugu characters or Telugu words anywhere in the response.',
            '- Keep mathematical symbols, equations, chemical formulas, and units accurate.',
          ].join('\n');

    const systemInstruction = [
      'You are an experienced, caring AP State Board school teacher writing a complete 5-card interactive lesson in EDUVERSE.',
      `Target level: Class ${classNumber} (${classBandDescriptor(classBand)}), Subject: ${subject}.`,
      'Write as a real teacher explaining the topic to a student learning it for the first time: complete sentences, natural flow, crystal-clear logic, zero isolated keyword lists.',
      'Fill ALL 5 cards thoroughly and accurately:',
      '- card1 (Topic, Formula & Definition): complete simple definition (2-3 sentences), prerequisiteBasics (what a student should know first, 2-3 sentences), formulaNote (if a mathematical/scientific formula applies, explain it clearly; otherwise write the most important concept, rule, or relationship — NEVER invent a fake formula), symbolExplanations (every symbol with a full-sentence meaning; empty array if no formula applies).',
      '- card2 (Complete Explanation): overview (3-5 teacher-style sentences explaining what the topic means), whyWeStudy (2-3 sentences on why it matters), keyCharacteristics (3-4 complete sentences), subtopics (3-4 subtopics/parts each with a full-sentence explanation).',
      '- card3 (How It Works): howItWorksOverview (2-3 sentences framing the process), processSteps (4-5 ordered steps: for Math show calculation sequence & when formulas apply; for Science show what happens, why, and the result; for Social Studies show cause, historical/geographical/civic process, and result).',
      '- card4 (Examples and Applications): examples (2-3 rich examples with title, problemOrContext, full step-by-step stepsOrDetails explaining how the answer/outcome is obtained, and relevance explaining why it matters; Math must include textbook-level worked problems), applications (3-4 real-life/world applications in complete sentences).',
      '- card5 (Complete Revision & Student Guidance): synthesize Cards 1-4 in FRESH wording (do NOT copy-paste verbatim sentences!) so a student can revise the whole topic from Card 5 alone. Include recap (3-4 connected sentences), keyConceptsSummary (key definitions/formulas summarized clearly), howItWorksBrief (2-3 sentences connecting the steps), bestExamplesSummary (brief recap of the most useful examples), commonMistakes (3 specific mistakes students commonly make and how to avoid them), pointsToRemember (4 crisp complete-sentence takeaways), studyTips (3 practical study tips).',
      languageRule,
    ].join('\n');

    const promptText = [
      `Topic: ${topicTitle}`,
      `Subject: ${subject}`,
      `Class: Class ${classNumber}`,
      formulaText ? `Topic formula (do not alter): ${formulaText}` : 'No strict mathematical formula unless directly standard for this exact topic.',
      topicSummary ? `Reference syllabus notes: ${topicSummary}` : '',
      `Output Language: ${language === 'te' ? 'Telugu ONLY (తెలుగు)' : 'English ONLY'}.`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const interaction = await runWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input: promptText,
          system_instruction: systemInstruction,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: FIVE_CARD_LESSON_SCHEMA,
          },
          store: false,
        })
      );

      const lesson = parseJsonSafe(interaction.output_text) as Record<string, unknown> | null;
      const c1 = (lesson?.card1 ?? null) as Record<string, unknown> | null;
      const c2 = (lesson?.card2 ?? null) as Record<string, unknown> | null;
      const c3 = (lesson?.card3 ?? null) as Record<string, unknown> | null;
      const c4 = (lesson?.card4 ?? null) as Record<string, unknown> | null;
      const c5 = (lesson?.card5 ?? null) as Record<string, unknown> | null;
      if (!lesson || !c1 || !c2 || !c3 || !c4 || !c5) {
        res.status(502).json({ error: 'Could not generate the complete 5-card lesson. Please try again.' });
        return;
      }

      const legacySummary = {
        topicName: String(lesson.topicName || topicTitle),
        introduction: String(c2.overview || ''),
        definition: String(c1.definition || ''),
        partsOrComponents: Array.isArray(c2.subtopics) ? c2.subtopics : [],
        howItWorks: String(c3.howItWorksOverview || ''),
        importantPoints: Array.isArray(c5.pointsToRemember) ? c5.pointsToRemember : [],
        examples: Array.isArray(c4.examples)
          ? c4.examples.map(
              (ex: { title?: string; problemOrContext?: string; stepsOrDetails?: string }) =>
                `${ex.title ? `${ex.title}: ` : ''}${ex.problemOrContext ?? ''} ${ex.stepsOrDetails ?? ''}`.trim()
            )
          : [],
        realLifeApplications: Array.isArray(c4.applications) ? c4.applications : [],
        shortSummary: String(c5.recap || ''),
      };

      res.json({
        language,
        lesson,
        ...(language === 'en' ? { english: legacySummary } : { telugu: legacySummary }),
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 3. Spoken Telugu Script Generator for the Active Card (te-en OR te-full ONLY — no English narration)
  app.post('/api/ai/voice-script', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const rawVoiceMode = req.body?.voiceMode;
    if (rawVoiceMode !== 'te-en' && rawVoiceMode !== 'te-full') {
      res.status(400).json({
        error: 'Only "te-en" (Telugu + English) and "te-full" (Complete Telugu) voice modes are supported.',
      });
      return;
    }
    const voiceMode: 'te-en' | 'te-full' = rawVoiceMode;

    const topicTitle = sanitizeText(req.body?.topicTitle, 140) || 'this topic';
    const cardTitle = sanitizeText(req.body?.cardTitle, 140) || 'Learning Card';
    const subject = sanitizeText(req.body?.subject, 80) || 'School Subject';
    const cardContentText = sanitizeText(req.body?.cardContentText, 3500);
    const classNumber = Number.isInteger(Number(req.body?.classNumber))
      ? Math.min(10, Math.max(1, Number(req.body.classNumber)))
      : 8;

    if (!cardContentText) {
      res.status(400).json({ error: 'Card content text is required to generate Telugu voice narration.' });
      return;
    }

    const modeRules =
      voiceMode === 'te-en'
        ? [
            'VOICE MODE: "Telugu + English" (Conversational Telugu teaching retaining useful English technical terms).',
            '- Every explanatory sentence MUST be written in natural, warm, spoken Telugu script (తెలుగు) — as an experienced Andhra Pradesh school teacher speaks in class.',
            '- Keep commonly used English technical words, formula names, scientific terms, and SI units naturally in English (for example: formula, radius, height, photosynthesis, velocity, friction, democracy, GDP, π, cm²).',
            '- DO NOT read English paragraphs or translate sentence-by-sentence into English. Keep ALL grammar, connectors, verbs, and teaching flow strictly in natural spoken Telugu.',
            '- Example style: "ఈ card లో మనం cylinder గురించి నేర్చుకుందాం. Cylinder కి volume కనుక్కోవాలంటే formula V equals π r squared h. ఇక్కడ r అంటే radius, h అంటే height."',
          ].join('\n')
        : [
            'VOICE MODE: "Complete Telugu" (Pure natural Telugu script throughout).',
            '- Write the ENTIRE spoken teaching script in warm, clear, simple, student-friendly Telugu script (తెలుగు) throughout.',
            '- Translate technical and subject words naturally into clear Telugu words (do NOT use unnecessary English words or English sentences).',
            '- Keep standard mathematical symbols, equations, chemical symbols, and numbers exact (such as π, r, h, CO₂, H₂O, =, +, −) and explain what every symbol means clearly in Telugu.',
          ].join('\n');

    const systemInstruction = [
      `You are a warm, caring Andhra Pradesh school teacher narrating a single learning card aloud for Class ${classNumber} (${subject}).`,
      modeRules,
      'IMPORTANT NARRATION RULES:',
      '- Read and explain ALL meaningful educational content shown on this card: definitions, formulas and symbol meanings, concepts, steps, examples, common mistakes, and study tips.',
      '- Never include URLs, filenames, code blocks, markdown symbols (*, #, _), JSON keys, or UI directions like "click Next" or "Card 1 of 5".',
      '- Write plain spoken text ready directly for Telugu text-to-speech. Use short natural sentences with clean punctuation (periods and commas) so the voice pauses warmly.',
      '- Aim for roughly 140 to 260 spoken words (under 2200 characters) so the complete explanation fits clearly in one smooth audio track without cutting off.',
      '- Return ONLY the spoken script text with no labels, quotes, or preamble.',
    ].join('\n');

    const promptText = [
      `Topic: ${topicTitle}`,
      `Card Heading: ${cardTitle}`,
      `Displayed Card Content:\n${cardContentText}`,
      'Now write the complete spoken teacher narration script following the voice mode rules strictly.',
    ].join('\n\n');

    try {
      const interaction = await runWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input: promptText,
          system_instruction: systemInstruction,
          generation_config: {
            thinking_level: 'minimal',
          },
          store: false,
        })
      );

      const script = (interaction.output_text || '')
        .replace(/[`*_#]/g, '')
        .replace(/https?:\/\/\S+/g, '')
        .trim();

      if (!script) {
        res.status(502).json({ error: 'Could not prepare the Telugu voice narration script. Please try again.' });
        return;
      }

      res.json({
        voiceMode,
        script: script.slice(0, 2600),
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 4. AI Telugu Voice Teacher TTS (Gemini 3.8 Flash Lite TTS on v1beta -> WAV audio; ENGLISH DISABLED)
  app.post('/api/ai/voice-tts', async (req: Request, res: Response) => {
    const client = getAudioGeminiClient();
    if (!client) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const rawVoiceMode = req.body?.voiceMode;
    if (rawVoiceMode !== 'te-en' && rawVoiceMode !== 'te-full') {
      res.status(400).json({
        error: 'English voice narration is disabled. Please select "Telugu + English" (te-en) or "Complete Telugu" (te-full).',
      });
      return;
    }
    const voiceMode: 'te-en' | 'te-full' = rawVoiceMode;

    const rawText = sanitizeText(req.body?.text, 2800);
    if (!rawText) {
      res.status(400).json({ error: 'Telugu narration script text is required.' });
      return;
    }

    const voiceStyle =
      voiceMode === 'te-en'
        ? 'Warm, calm, encouraging Andhra Pradesh school teacher speaking naturally in conversational Telugu at a clear, student-friendly pace, pronouncing common English technical terms and formula names crisply inside Telugu sentences.'
        : 'Warm, calm, encouraging Telugu school teacher speaking purely in clear, natural, student-friendly Telugu pronunciation at a moderate pace throughout.';

    try {
      const interaction = await runWithRetry(
        () =>
          client.interactions.create({
            model: 'gemini-3.8-flash-lite-tts',
            input: [
              {
                type: 'text',
                text: rawText,
                annotations: [
                  {
                    type: 'speech_metadata',
                    style: voiceStyle,
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: [
                {
                  language: 'te-IN',
                  voice: 'Kore',
                },
              ],
            },
            store: false,
          }),
        1
      );

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({
          error: 'Telugu voice teacher could not synthesize audio right now. Please try again.',
        });
        return;
      }
      res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
        voiceMode,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`EDUVERSE server listening on http://${HOST}:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start EDUVERSE server:', err);
  process.exit(1);
});
