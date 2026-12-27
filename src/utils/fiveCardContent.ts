import type { SubtopicSpec } from '../data/class10Subtopics';
import type { Sem1TopicItem } from '../data/sem1Syllabus';
import type { ClassBand, FiveCardLesson, SubjectId, Topic } from '../data/types';

function subjectPrerequisiteFallback(subject: SubjectId, title: string): string {
  if (subject === 'mathematics') {
    return `Before studying ${title}, make sure you are comfortable with basic arithmetic operations, place value, units of measurement, and reading simple geometric or algebraic symbols.`;
  }
  if (subject === 'social-studies') {
    return `Before learning ${title}, keep in mind basic directions, simple map reading, timelines, and how people, places, and rules connect inside a community or country.`;
  }
  return `Before exploring ${title}, recall what you observe around you every day—such as how objects move, change, or depend on air, water, energy, and living things.`;
}

function subjectCommonMistakesFallback(subject: SubjectId, title: string): string[] {
  if (subject === 'mathematics') {
    return [
      `Substituting values into ${title} formulas without checking whether all measurements share the same unit.`,
      'Skipping intermediate calculation steps, which makes sign errors and multiplication slips harder to catch.',
      'Forgetting to write the correct final unit (such as cm, cm², or cm³) next to the numerical answer.',
    ];
  }
  if (subject === 'social-studies') {
    return [
      `Confusing the causes of events or patterns in ${title} with their final effects and outcomes.`,
      'Writing only short keywords instead of explaining the connection between people, time period, and location.',
      'Mixing up terms, dates, or regions that belong to a different chapter or historical phase.',
    ];
  }
  return [
    `Memorizing the definition of ${title} word for word without understanding why the process actually happens.`,
    'Mixing up the roles of key parts, conditions, or cause-and-effect changes during the process.',
    'Leaving out a clear real-life observation or diagram label when explaining the answer in class.',
  ];
}

function subjectStudyTipsFallback(subject: SubjectId): string[] {
  if (subject === 'mathematics') {
    return [
      'Write the formula and what every symbol stands for on a single sheet, then practice solving two questions cleanly step by step.',
      'Draw a rough labeled diagram beside every geometry or measurement problem before calculating.',
      'After finishing each problem, pause and check whether the final size and unit make practical sense.',
    ];
  }
  if (subject === 'social-studies') {
    return [
      'Connect each event or feature to a timeline, map location, or everyday community example while revising.',
      'Practice summarizing the topic aloud in four to five full sentences covering what, why, how, and outcome.',
      'Group important terms with their meanings so you can compare related ideas smoothly during exams.',
    ];
  }
  return [
    'Trace the diagram with your finger and explain what each labeled part does in your own words.',
    'Link every scientific idea to one experiment or something you can notice at home, at school, or outdoors.',
    'Write a short sequence of what happens first, why it changes, and what final result appears.',
  ];
}

export function buildBaselineFiveCardFromTopic(
  topic: Topic,
  classBand: ClassBand
): FiveCardLesson {
  const firstFormula = topic.formulas[0];
  const primaryNote = topic.classNotes[classBand] || topic.definition;
  const subtopics =
    topic.recommendedParts.length > 0
      ? topic.recommendedParts.map((p) => ({
          name: p.name,
          explanation: p.info,
        }))
      : topic.properties.slice(0, 4).map((prop, i) => ({
          name: `Key Idea ${i + 1}`,
          explanation: prop,
        }));

  const processSteps =
    topic.properties.length > 0
      ? topic.properties.map((prop, i) => ({
          stepTitle: `Step ${i + 1}`,
          explanation: prop,
        }))
      : [
          {
            stepTitle: 'Identify the Concept',
            explanation: topic.definition,
          },
          {
            stepTitle: 'Observe the Connection',
            explanation: primaryNote,
          },
        ];

  const examples =
    topic.examples.length > 0
      ? topic.examples.map((ex) => ({
          title: ex.title,
          problemOrContext: ex.problem,
          stepsOrDetails: `${ex.steps.join(' ')} Final result: ${ex.answer}`,
          relevance: `This worked example demonstrates how ${topic.title} is applied step by step to find a clear and meaningful outcome.`,
        }))
      : [
          {
            title: `${topic.title} in Practice`,
            problemOrContext: primaryNote,
            stepsOrDetails:
              topic.realLife[0] ??
              `Observe how ${topic.title} behaves in familiar surroundings and connect what you see back to the definition.`,
            relevance: `Connecting ${topic.title} with real surroundings turns abstract ideas into lasting understanding.`,
          },
        ];

  return {
    topicName: topic.title,
    card1: {
      definition: topic.definition,
      prerequisiteBasics: subjectPrerequisiteFallback(topic.subject, topic.title),
      formulaNote: firstFormula
        ? `We use ${firstFormula.label} (${firstFormula.expression}) whenever we need to calculate or relate measurements accurately for ${topic.title}.`
        : topic.socialMeta?.timelineOrScale
          ? `Important context for ${topic.title}: ${topic.socialMeta.timelineOrScale}. ${topic.shortDesc}`
          : `Important rule to anchor this topic: ${topic.shortDesc}`,
      symbolExplanations: firstFormula ? firstFormula.variables : [],
    },
    card2: {
      overview: primaryNote,
      whyWeStudy: `Learning ${topic.title} builds strong conceptual understanding for higher classes and helps you explain everyday observations with accuracy and confidence.`,
      keyCharacteristics:
        topic.properties.length > 0
          ? topic.properties
          : [topic.definition, primaryNote],
      subtopics,
    },
    card3: {
      howItWorksOverview:
        topic.subject === 'mathematics'
          ? `To apply ${topic.title} accurately, read the given information carefully, pick the matching rule or formula, and work through each calculation step in logical order.`
          : topic.subject === 'social-studies'
            ? `To understand ${topic.title} clearly, trace the sequence from its background and causes through the main process or event to its lasting outcome.`
            : `Follow the process below in order to see what happens first, why the change takes place, and what final result appears in ${topic.title}.`,
      processSteps,
    },
    card4: {
      examples,
      applications:
        topic.realLife.length > 0
          ? topic.realLife
          : [
              `${topic.title} helps students interpret real situations clearly both inside the classroom and in everyday life.`,
            ],
    },
    card5: {
      recap: `Pulling the full lesson together, ${topic.title} starts with its core meaning and visual structure, explains how each part connects, walks step by step through how it works, and shows real-world uses through examples.`,
      keyConceptsSummary: firstFormula
        ? `Keep ${firstFormula.label}: ${firstFormula.expression} ready along with the meaning of each symbol and the core definition of ${topic.title}.`
        : `Focus on the core rule of ${topic.title}, how its main parts relate, and the essential vocabulary introduced at the beginning of the lesson.`,
      howItWorksBrief: `Remember the sequence in order—identify the starting conditions or given details, trace the main rule or transformation, and verify the final result logically.`,
      bestExamplesSummary:
        examples.length > 0
          ? `Revise the example "${examples[0].title}" alongside everyday applications like ${(topic.realLife[0] || topic.shortDesc).slice(0, 120)} so the concept stays memorable.`
          : `Pair one clear classroom example with one familiar real-world observation to keep the concept vivid.`,
      commonMistakes: subjectCommonMistakesFallback(topic.subject, topic.title),
      pointsToRemember: [
        topic.shortDesc || topic.definition,
        ...(topic.properties.slice(0, 2)),
        topic.funFact || `Relating ${topic.title} to its visual diagram strengthens long-term recall.`,
      ],
      studyTips: subjectStudyTipsFallback(topic.subject),
    },
  };
}

export function buildBaselineFiveCardFromSem1(tp: Sem1TopicItem): FiveCardLesson {
  const explanationSteps = tp.explanation.map((para, idx) => ({
    stepTitle:
      tp.subject === 'mathematics'
        ? `Step ${idx + 1}`
        : tp.subject === 'social-studies'
          ? `Stage ${idx + 1}`
          : `Part ${idx + 1}`,
    explanation: para,
  }));

  return {
    topicName: tp.title,
    card1: {
      definition: tp.intro,
      prerequisiteBasics: subjectPrerequisiteFallback(tp.subject, tp.title),
      formulaNote: tp.formula
        ? `Core formula for ${tp.title}: ${tp.formula}. ${tp.relationSummary}`
        : `Important concept and relation: ${tp.relationSummary}`,
      symbolExplanations: tp.formulaDetails.map((d) => ({
        symbol: d.symbol,
        meaning: d.meaning,
      })),
    },
    card2: {
      overview: tp.explanation[0] ?? tp.intro,
      whyWeStudy: `Studying ${tp.title} connects classroom learning directly to the AP SCERT syllabus and helps students recognize how this idea works in everyday life and higher classes.`,
      keyCharacteristics: tp.explanation,
      subtopics: tp.visualLabels.map((vl) => ({
        name: vl.name,
        explanation: vl.detail,
      })),
    },
    card3: {
      howItWorksOverview:
        tp.subject === 'mathematics'
          ? `Work through ${tp.title} by identifying what is given, choosing the right rule or expression, and completing each calculation carefully in order.`
          : tp.subject === 'social-studies'
            ? `Read the sequence of ${tp.title} from background causes through how the system or event operates to its lasting impact.`
            : `Trace ${tp.title} step by step to see what happens, why it takes place, and what observable result is produced.`,
      processSteps:
        explanationSteps.length > 0
          ? explanationSteps
          : [{ stepTitle: 'Core Process', explanation: tp.relationSummary }],
    },
    card4: {
      examples: tp.example
        ? [
            {
              title: `Textbook Example: ${tp.title}`,
              problemOrContext: tp.example,
              stepsOrDetails: tp.relationSummary,
              relevance: `This example illustrates the main idea of ${tp.title} in a concrete situation so students can verify how the rule applies.`,
            },
          ]
        : [],
      applications:
        tp.realLife.length > 0
          ? tp.realLife
          : [`${tp.title} appears in practical situations connected to daily life, school learning, and the world around us.`],
    },
    card5: {
      recap: `Putting everything together, ${tp.title} teaches you what the concept means, why its parts matter, how the sequence unfolds step by step, and where you can see it applied in real life.`,
      keyConceptsSummary: tp.formula
        ? `Keep the formula ${tp.formula} clear along with every symbol meaning and the key relationship behind ${tp.title}.`
        : `Focus on the central relationship behind ${tp.title}: ${tp.relationSummary}`,
      howItWorksBrief: `Follow the exact progression from the introductory conditions to the main process and verify how each stage leads naturally to the outcome.`,
      bestExamplesSummary: tp.example
        ? `Review the worked example closely and pair it with ${tp.realLife[0] ?? 'a familiar observation from daily life'} for strong exam recall.`
        : `Connect each labeled part in the diagram with a real-life example from your textbook or surroundings.`,
      commonMistakes: subjectCommonMistakesFallback(tp.subject, tp.title),
      pointsToRemember: [
        tp.relationSummary,
        ...tp.visualLabels.slice(0, 3).map((vl) => `${vl.name}: ${vl.detail}`),
      ],
      studyTips: subjectStudyTipsFallback(tp.subject),
    },
  };
}

export function buildBaselineFiveCardFromClass10(
  sub: SubtopicSpec,
  subject: SubjectId
): FiveCardLesson {
  const processSteps =
    sub.steps.length > 0
      ? sub.steps.map((s, i) => ({
          stepTitle: `Step ${i + 1}`,
          explanation: s,
        }))
      : [
          {
            stepTitle: 'How the Process Works',
            explanation: sub.howItWorks,
          },
        ];

  const examples = sub.examples.map((ex, i) => ({
    title: `Example ${i + 1}`,
    problemOrContext: ex,
    stepsOrDetails:
      sub.steps[i] || `Apply the core principle of ${sub.title} carefully in sequence to reach the verified result.`,
    relevance: `Shows how ${sub.title} works on real board-level questions and everyday situations.`,
  }));

  return {
    topicName: sub.title,
    card1: {
      definition: sub.definition,
      prerequisiteBasics: sub.introduction || subjectPrerequisiteFallback(subject, sub.title),
      formulaNote: sub.formula
        ? `Key formula for ${sub.title}: ${sub.formula}. Understand what each symbol represents before substituting values.`
        : `Important concept: ${sub.definition}`,
      symbolExplanations: [],
    },
    card2: {
      overview: sub.introduction,
      whyWeStudy: `Mastering ${sub.title} is essential for Class 10 board examination confidence and deeper understanding of ${subject.replace('-', ' ')}.`,
      keyCharacteristics: sub.examPoints.length > 0 ? sub.examPoints : [sub.definition],
      subtopics: sub.keyConcepts.map((c) => ({
        name: c.name,
        explanation: c.detail,
      })),
    },
    card3: {
      howItWorksOverview: sub.howItWorks,
      processSteps,
    },
    card4: {
      examples,
      applications:
        sub.examples.length > 0
          ? sub.examples.slice(0, 3)
          : [`${sub.title} connects directly to scientific, mathematical, or civic applications tested in AP SSC Class 10.`],
    },
    card5: {
      recap: sub.shortSummary || `Revise ${sub.title} by linking its definition, labeled diagrams, step-by-step process, and worked examples together.`,
      keyConceptsSummary: sub.formula
        ? `Formula focus: ${sub.formula} alongside the core meaning of ${sub.title}.`
        : `Core focus: ${sub.keyConcepts.map((c) => c.name).slice(0, 4).join(', ')} — understand how each connects to ${sub.title}.`,
      howItWorksBrief: sub.howItWorks,
      bestExamplesSummary:
        sub.examples[0]
          ? `Anchor your revision on the primary example: ${sub.examples[0]}`
          : `Practice writing one clear worked or real-world example of ${sub.title} in your own words.`,
      commonMistakes: subjectCommonMistakesFallback(subject, sub.title),
      pointsToRemember: sub.examPoints.length > 0 ? sub.examPoints.slice(0, 4) : [sub.shortSummary],
      studyTips: subjectStudyTipsFallback(subject),
    },
  };
}

/**
 * Extracts clean plain readable text for the exact active card (zero URLs/markup)
 * so the Telugu voice teacher narrates every meaningful detail shown on that card.
 */
export function buildCardNarrationSourceText(
  lesson: FiveCardLesson,
  cardIndex: number,
  displayFormula?: string
): string {
  const clean = (s?: string) => (s ?? '').replace(/\s+/g, ' ').trim();

  switch (cardIndex) {
    case 0: {
      const symbols = lesson.card1.symbolExplanations
        .map((s) => `${s.symbol} means ${s.meaning}`)
        .join('. ');
      return [
        `Topic: ${lesson.topicName}.`,
        `Definition: ${lesson.card1.definition}`,
        `Before you begin: ${lesson.card1.prerequisiteBasics}`,
        displayFormula ? `Formula: ${displayFormula}.` : '',
        `Formula or key rule note: ${lesson.card1.formulaNote}`,
        symbols ? `Symbol meanings: ${symbols}.` : '',
      ]
        .map(clean)
        .filter(Boolean)
        .join(' ');
    }
    case 1: {
      const chars = lesson.card2.keyCharacteristics.join(' ');
      const subs = lesson.card2.subtopics
        .map((s) => `${s.name}: ${s.explanation}`)
        .join(' ');
      return [
        `Complete explanation of ${lesson.topicName}.`,
        lesson.card2.overview,
        `Why we study this: ${lesson.card2.whyWeStudy}`,
        chars ? `Key characteristics: ${chars}` : '',
        subs ? `Important parts and subtopics: ${subs}` : '',
      ]
        .map(clean)
        .filter(Boolean)
        .join(' ');
    }
    case 2: {
      const steps = lesson.card3.processSteps
        .map((st, i) => `Step ${i + 1}, ${st.stepTitle}: ${st.explanation}`)
        .join(' ');
      return [
        `How ${lesson.topicName} works.`,
        lesson.card3.howItWorksOverview,
        steps,
      ]
        .map(clean)
        .filter(Boolean)
        .join(' ');
    }
    case 3: {
      const examples = lesson.card4.examples
        .map(
          (ex) =>
            `${ex.title}. ${ex.problemOrContext}. ${ex.stepsOrDetails}. Why it matters: ${ex.relevance}`
        )
        .join(' ');
      const apps = lesson.card4.applications.join(' ');
      return [
        `Examples and applications of ${lesson.topicName}.`,
        examples,
        apps ? `Real-life applications: ${apps}` : '',
      ]
        .map(clean)
        .filter(Boolean)
        .join(' ');
    }
    default: {
      const mistakes = lesson.card5.commonMistakes.join(' ');
      const points = lesson.card5.pointsToRemember.join(' ');
      const tips = lesson.card5.studyTips.join(' ');
      return [
        `Complete revision and student guidance for ${lesson.topicName}.`,
        lesson.card5.recap,
        `Key concepts and formula summary: ${lesson.card5.keyConceptsSummary}`,
        `How it works in brief: ${lesson.card5.howItWorksBrief}`,
        `Best examples recap: ${lesson.card5.bestExamplesSummary}`,
        mistakes ? `Common mistakes to avoid: ${mistakes}` : '',
        points ? `Key points to remember: ${points}` : '',
        tips ? `Study tips: ${tips}` : '',
      ]
        .map(clean)
        .filter(Boolean)
        .join(' ');
    }
  }
}
