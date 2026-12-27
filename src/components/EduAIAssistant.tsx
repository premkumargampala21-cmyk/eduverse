import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type FormEvent,
} from 'react';
import {
  ArrowRight,
  ImagePlus,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { EDUVERSE_IMAGES } from '../data/assets';
import { getAvailableTopicIds, getTopicById } from '../data/topics';
import type {
  AIExplainResponse,
  AITopicAssistantResponse,
  ClassBand,
  DiagramSpec,
  SubjectId,
} from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { DiagramRenderer } from './DiagramRenderer';
import { SafeImage } from './SafeImage';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imagePreview?: string;
  keyTakeaways?: string[];
  workedExample?: string;
  stepByStep?: string[];
  formula?: string;
  variables?: Array<{ symbol: string; meaning: string }>;
  realLifeExamples?: string[];
  diagram?: DiagramSpec;
  diagramNotice?: string;
  matchedTopicId?: string;
  followUps?: string[];
  miniQuiz?: {
    question: string;
    options: string[];
    answerIndex: number;
  };
}

interface EduAIAssistantProps {
  mode: 'topic-tutor' | 'math-explorer';
  classBand: ClassBand;
  subject: SubjectId;
  chapterTitle?: string;
  topicId?: string;
  topicTitle?: string;
  topicSummary?: string;
  language?: 'en' | 'te';
  onOpenTopic: (topicId: string) => void;
  onAiUsed: () => void;
}

function buildWelcomeMessage(
  mode: 'topic-tutor' | 'math-explorer',
  language: 'en' | 'te',
  classBand: ClassBand,
  localizedTopic: string
): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text:
      mode === 'math-explorer'
        ? language === 'te'
          ? 'నమస్కారం! నేను EDUVERSE AI. ఏదైనా గణిత ప్రశ్నను టైప్ చేయండి, ఫోటో అప్‌లోడ్ చేయండి లేదా Ctrl + V తో పేస్ట్ చేయండి—నేను దశలవారీగా వివరిస్తాను.'
          : `Hi! I'm EDUVERSE AI. Type any math topic or question, upload a textbook photo, or paste an image (Ctrl + V), and I'll explain it step by step for Classes ${classBand}.`
        : language === 'te'
          ? `నమస్కారం! "${localizedTopic || 'ఈ అంశం'}" గురించి మీ సందేహాలు ఇక్కడ అడగండి. టెక్స్ట్ టైప్ చేయండి, చిత్రం అప్‌లోడ్ చేయండి లేదా Ctrl + V తో పేస్ట్ చేయండి.`
          : `Have a doubt about ${localizedTopic || 'this topic'}? Ask any question below, upload a textbook image, or press Ctrl + V to paste a screenshot or diagram.`,
  };
}

export function EduAIAssistant({
  mode,
  classBand,
  subject,
  chapterTitle,
  topicId,
  topicTitle,
  topicSummary,
  language: propLang,
  onOpenTopic,
  onAiUsed,
}: EduAIAssistantProps) {
  const { language: ctxLang, t, getTopicTitle } = useLanguage();
  const language = propLang ?? ctxLang;
  const isTe = language === 'te';
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState<{
    dataUrl: string;
    mimeType: string;
    name: string;
  } | null>(null);
  const [quizSelection, setQuizSelection] = useState<Record<string, number>>({});
  const localizedTopic = topicTitle ? getTopicTitle(topicTitle) : '';

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildWelcomeMessage(mode, language, classBand, localizedTopic),
  ]);

  // Reset conversation cleanly when navigating to a different topic
  useEffect(() => {
    setMessages([buildWelcomeMessage(mode, language, classBand, localizedTopic)]);
    setSelectedImage(null);
    setError('');
    setInput('');
    setQuizSelection({});
  }, [topicId, mode, language, classBand, localizedTopic]);

  // Auto-scroll to latest message after new turn arrives
  useEffect(() => {
    if (messages.length > 1 || loading) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, loading]);

  const loadImageFile = (file: File, fallbackName: string) => {
    const normalizedType = file.type === 'image/jpg' ? 'image/jpeg' : file.type;
    if (!/^image\/(jpeg|png|webp|gif)$/i.test(normalizedType)) {
      setError(
        isTe
          ? 'దయచేసి JPEG, PNG, WebP లేదా GIF చిత్రాన్ని ఎంచుకోండి.'
          : 'Please choose a JPEG, PNG, WebP, or GIF image.'
      );
      return;
    }
    if (file.size > 4.5 * 1024 * 1024) {
      setError(
        isTe
          ? 'దయచేసి 4.5 MB లోపు ఉన్న చిత్రాన్ని ఎంచుకోండి.'
          : 'Please select an image smaller than 4.5 MB.'
      );
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedImage({
          dataUrl: reader.result,
          mimeType: normalizedType || 'image/png',
          name: file.name || fallbackName,
        });
      }
    };
    reader.onerror = () => {
      setError(
        isTe
          ? 'చిత్రాన్ని చదవడం సాధ్యం కాలేదు. దయచేసి మరో చిత్రాన్ని ప్రయత్నించండి.'
          : 'Could not read that image file. Please try another image.'
      );
    };
    reader.readAsDataURL(file);
  };

  const handleImagePick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    loadImageFile(file, 'uploaded-image.png');
    e.target.value = '';
  };

  const handlePaste = (e: ClipboardEvent<HTMLElement>) => {
    const clipboard = e.clipboardData;
    if (!clipboard) return;

    const items = clipboard.items;
    if (items) {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          if (blob) {
            e.preventDefault();
            e.stopPropagation();
            const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
            loadImageFile(blob, `pasted-image.${ext}`);
            return;
          }
        }
      }
    }

    const files = clipboard.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
          e.preventDefault();
          e.stopPropagation();
          const ext = (file.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
          loadImageFile(file, `pasted-image.${ext}`);
          return;
        }
      }
    }
  };

  const handleClearChat = () => {
    setMessages([buildWelcomeMessage(mode, language, classBand, localizedTopic)]);
    setSelectedImage(null);
    setInput('');
    setError('');
    setQuizSelection({});
  };

  const parseJsonResponse = async <T,>(res: Response): Promise<T & { error?: string }> => {
    const raw = await res.text();
    if (!raw) {
      throw new Error(
        res.ok
          ? 'EDUVERSE AI returned an empty response. Please try again.'
          : 'Unable to reach EDUVERSE AI right now. Please try again.'
      );
    }
    try {
      return JSON.parse(raw) as T & { error?: string };
    } catch {
      throw new Error(
        res.status === 413
          ? 'Image is too large. Please upload or paste an image smaller than 4.5 MB.'
          : 'Unable to reach EDUVERSE AI right now. Please check your connection and try again.'
      );
    }
  };

  const sendRequest = async (
    textPrompt: string,
    actionMode: 'ask' | 'simpler' | 'more_examples' | 'diagram' | 'quiz_me' = 'ask'
  ) => {
    if (loading) return;

    const trimmed = textPrompt.trim();
    if (!trimmed && actionMode === 'ask' && !selectedImage) {
      setError(
        isTe
          ? 'దయచేసి ప్రశ్నను టైప్ చేయండి లేదా చిత్రాన్ని అప్‌లోడ్ / పేస్ట్ చేయండి.'
          : 'Please type a question, upload an image, or paste an image (Ctrl + V).'
      );
      return;
    }

    setError('');
    setLoading(true);

    const userDisplayText =
      actionMode === 'simpler'
        ? isTe
          ? `${localizedTopic || 'ఈ అంశం'} ను ఇంకా సులభంగా వివరించండి.`
          : `Explain ${topicTitle || 'this'} even simpler`
        : actionMode === 'more_examples'
          ? isTe
            ? `${localizedTopic || 'ఈ అంశం'} కోసం మరిన్ని ఉదాహరణలు చూపండి.`
            : `Show me more examples for ${topicTitle || 'this'}`
          : actionMode === 'diagram'
            ? isTe
              ? `${localizedTopic || 'ఈ అంశం'} కోసం చిత్రం / రేఖాచిత్రం చూపండి.`
              : `Show a visual diagram for ${topicTitle || 'this'}`
            : actionMode === 'quiz_me'
              ? isTe
                ? `${localizedTopic || 'ఈ అంశం'} పై ఒక క్విజ్ ప్రశ్న అడగండి.`
                : `Quiz me on ${topicTitle || 'this'}`
              : trimmed ||
                (isTe
                  ? 'ఈ చిత్రాన్ని పరిశీలించి దశలవారీగా వివరించండి.'
                  : 'Please analyze and explain this image.');

    const imageSnapshot = selectedImage;
    setSelectedImage(null);
    setInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: userDisplayText,
      imagePreview: imageSnapshot?.dataUrl,
    };

    // Preserve up to 14 prior turns (excluding synthetic welcome bubble and current request)
    const priorHistory = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-14)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);

    try {
      if (mode === 'math-explorer') {
        const res = await fetch('/api/ai/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: trimmed,
            topicName: trimmed,
            subject: subject === 'mathematics' ? 'Mathematics' : subject,
            classBand,
            language,
            imageBase64: imageSnapshot?.dataUrl,
            imageMimeType: imageSnapshot?.mimeType,
            availableTopics: getAvailableTopicIds(),
          }),
        });
        const data = await parseJsonResponse<AIExplainResponse>(res);
        if (!res.ok) {
          throw new Error(data.error || 'Unable to reach EDUVERSE AI right now.');
        }

        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: `${data.title ? `${data.title}: ` : ''}${data.summary}`,
          keyTakeaways: data.keyPoints,
          formula: data.formula,
          variables: data.variables,
          stepByStep: data.stepByStep,
          realLifeExamples: data.realLifeExamples,
          diagram: data.diagram,
          diagramNotice: data.diagramNotice,
          matchedTopicId: data.matchedTopicId || undefined,
          followUps: data.followUpSuggestions,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        onAiUsed();
      } else {
        const res = await fetch('/api/ai/topic-assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topicId,
            topicTitle,
            chapterTitle,
            topicSummary,
            subject,
            classBand,
            language,
            mode: actionMode,
            message: trimmed,
            imageBase64: imageSnapshot?.dataUrl,
            imageMimeType: imageSnapshot?.mimeType,
            history: priorHistory,
          }),
        });
        const data = await parseJsonResponse<AITopicAssistantResponse>(res);
        if (!res.ok) {
          throw new Error(data.error || 'Unable to reach EDUVERSE AI right now.');
        }

        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          keyTakeaways: data.keyTakeaways,
          workedExample: data.workedExample,
          followUps: data.followUpPrompts,
          diagram: data.includeDiagram ? data.diagram : undefined,
          miniQuiz:
            data.miniQuizQuestion &&
            Array.isArray(data.miniQuizOptions) &&
            data.miniQuizOptions.length >= 2 &&
            typeof data.miniQuizAnswerIndex === 'number' &&
            data.miniQuizAnswerIndex >= 0
              ? {
                  question: data.miniQuizQuestion,
                  options: data.miniQuizOptions,
                  answerIndex: data.miniQuizAnswerIndex,
                }
              : undefined,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        onAiUsed();
      }
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== userMsg.id));
      if (imageSnapshot) {
        setSelectedImage((current) => current ?? imageSnapshot);
      }
      if (actionMode === 'ask' && trimmed) {
        setInput((current) => current || trimmed);
      }
      const isNetworkErr =
        err instanceof TypeError && /fetch|network/i.test(err.message);
      setError(
        isNetworkErr
          ? isTe
            ? 'సర్వర్‌ను చేరుకోవడం సాధ్యం కాలేదు. దయచేసి మీ ఇంటర్నెట్ కనెక్షన్‌ని తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.'
            : 'Network error: could not reach the EDUVERSE AI server. Please check your connection and try again.'
          : err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendRequest(input, 'ask');
  };

  const hasConversation = messages.some((m) => m.id !== 'welcome');

  return (
    <section
      aria-label="Ask EDUVERSE AI"
      onPaste={handlePaste}
      className="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
          <SafeImage
            src={EDUVERSE_IMAGES.robotMascot}
            alt="EDUVERSE AI Tutor"
            className="w-full h-full object-cover"
            fallbackTitle="AI"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-semibold text-base text-slate-900 leading-tight">
            {mode === 'math-explorer' ? t.mathSolverTitle : 'Ask EDUVERSE AI'}
          </h3>
          <p className="text-xs text-slate-600 truncate mt-0.5">
            {isTe
              ? 'సందేహ నివృత్తి · టైప్ చేయండి, ఫోటో అప్‌లోడ్ లేదా Ctrl + V పేస్ట్ చేయండి'
              : 'Doubt clarification · Type, upload a photo, or paste with Ctrl + V'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClearChat}
          disabled={!hasConversation && !selectedImage && !error}
          title={isTe ? 'చాట్ క్లియర్ చేయండి' : 'Clear chat'}
          aria-label={isTe ? 'చాట్ క్లియర్ చేయండి' : 'Clear chat'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 border border-slate-200 bg-white hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isTe ? 'క్లియర్' : 'Clear chat'}</span>
        </button>
      </div>

      {/* Quick actions bar */}
      <div className="px-4 py-2.5 border-b border-slate-200/80 bg-white flex flex-wrap gap-1.5">
        {mode === 'topic-tutor' ? (
          <>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'simpler')}
              className="px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#1E40AF] text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.simpler}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'more_examples')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.moreExamples}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'diagram')}
              className="px-2.5 py-1.5 rounded-lg bg-[#F0FDFA] hover:bg-teal-100 text-[#0F766E] text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.showDiagram}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'quiz_me')}
              className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.quizMe}
            </button>
          </>
        ) : (
          <>
            {(isTe
              ? ['శంకువు ఘనపరిమాణం', 'పైథాగరస్ సిద్ధాంతం', 'భిన్నాలు']
              : ['Cone volume', 'Pythagorean theorem', 'Fractions']
            ).map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendRequest(prompt, 'ask')}
                className="px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#1E40AF] text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </>
        )}
      </div>

      {/* Scrollable conversation history */}
      <div className="flex-1 min-h-[240px] max-h-[460px] overflow-y-auto edu-scroll p-4 space-y-3 bg-[#F8FAFC]">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const matchedTopic = msg.matchedTopicId ? getTopicById(msg.matchedTopicId) : undefined;
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2.5 ${
                  isUser
                    ? 'bg-[#1E40AF] text-white'
                    : 'bg-white border border-slate-200 text-slate-800'
                }`}
              >
                {msg.imagePreview && (
                  <img
                    src={msg.imagePreview}
                    alt="Attached question image"
                    className="max-h-48 rounded-lg object-contain border border-white/30 bg-white"
                  />
                )}
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {msg.formula && (
                  <div className="rounded-lg bg-[#EFF6FF] border border-blue-100 px-3 py-2">
                    <span className="block text-[11px] font-semibold text-[#1E40AF] mb-0.5">
                      {isTe ? 'ముఖ్య సూత్రం' : 'Key Formula'}
                    </span>
                    <span className="edu-formula text-sm font-semibold text-slate-900">
                      {msg.formula}
                    </span>
                    {msg.variables && msg.variables.length > 0 && (
                      <ul className="mt-1.5 space-y-0.5 text-xs text-slate-700">
                        {msg.variables.map((v, i) => (
                          <li key={i}>
                            <strong className="font-mono text-[#1E40AF]">{v.symbol}</strong>: {v.meaning}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {msg.keyTakeaways && msg.keyTakeaways.length > 0 && (
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                    {msg.keyTakeaways.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}

                {msg.stepByStep && msg.stepByStep.length > 0 && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                    <span className="block text-[11px] font-semibold text-slate-700 mb-1">
                      {isTe ? 'దశలవారీ వివరణ' : 'Step-by-step'}
                    </span>
                    <ol className="list-decimal pl-4 space-y-0.5 text-xs sm:text-sm text-slate-700">
                      {msg.stepByStep.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {msg.workedExample && (
                  <div className="rounded-lg bg-[#F0FDFA] border border-teal-200 p-2.5 text-xs sm:text-sm text-slate-800">
                    <strong className="block text-[#0F766E] mb-0.5">
                      {isTe ? 'ఉదాహరణ' : 'Example'}
                    </strong>
                    <span className="whitespace-pre-wrap">{msg.workedExample}</span>
                  </div>
                )}

                {msg.realLifeExamples && msg.realLifeExamples.length > 0 && (
                  <p className="text-xs text-slate-600">
                    <strong className="text-slate-900">
                      {isTe ? 'నిజ జీవిత ఉదాహరణలు:' : 'Real life:'}
                    </strong>{' '}
                    {msg.realLifeExamples.join(' · ')}
                  </p>
                )}

                {msg.diagram && (
                  <div className="pt-1">
                    <DiagramRenderer diagram={msg.diagram} />
                    {msg.diagramNotice && (
                      <p className="text-[11px] text-slate-500 mt-1">{msg.diagramNotice}</p>
                    )}
                  </div>
                )}

                {msg.miniQuiz && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-2">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900">
                      {isTe ? 'చిన్న ప్రశ్న:' : 'Quick Check:'} {msg.miniQuiz.question}
                    </p>
                    <div className="grid gap-1.5">
                      {msg.miniQuiz.options.map((opt, idx) => {
                        const chosen = quizSelection[msg.id];
                        const isPicked = chosen === idx;
                        const isCorrect = idx === msg.miniQuiz!.answerIndex;
                        let style = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100';
                        if (chosen !== undefined) {
                          if (isCorrect) style = 'bg-teal-50 border-teal-500 text-teal-900';
                          else if (isPicked) style = 'bg-orange-50 border-orange-400 text-orange-900';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setQuizSelection((prev) => ({ ...prev, [msg.id]: idx }))
                            }
                            className={`text-left text-xs px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSelection[msg.id] !== undefined && (
                      <p className="text-xs font-semibold text-slate-900">
                        {quizSelection[msg.id] === msg.miniQuiz.answerIndex
                          ? isTe
                            ? 'సరైన సమాధానం!'
                            : 'Correct! Nice thinking!'
                          : isTe
                            ? `సరైన సమాధానం: "${msg.miniQuiz.options[msg.miniQuiz.answerIndex]}".`
                            : `Almost! The right answer is "${msg.miniQuiz.options[msg.miniQuiz.answerIndex]}".`}
                      </p>
                    )}
                  </div>
                )}

                {matchedTopic && (
                  <button
                    type="button"
                    onClick={() => onOpenTopic(matchedTopic.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Open Lesson: {matchedTopic.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {msg.followUps && msg.followUps.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.followUps.slice(0, 3).map((fu, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={loading}
                        onClick={() => void sendRequest(fu, 'ask')}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#EFF6FF] hover:text-[#1E40AF] transition-colors cursor-pointer"
                      >
                        {fu}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs font-medium text-[#1E40AF] bg-[#EFF6FF] border border-blue-100 rounded-xl px-3 py-2 w-fit">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{isTe ? 'EDUVERSE AI ఆలోచిస్తోంది...' : 'EDUVERSE AI is thinking...'}</span>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-orange-50 border border-orange-200 px-3 py-2 text-xs text-orange-900">
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Selected photo preview */}
      {selectedImage && (
        <div className="px-4 py-2.5 border-t border-slate-200 bg-[#EFF6FF]/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={selectedImage.dataUrl}
              alt="Selected question image preview"
              className="w-11 h-11 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-900 truncate">
                {selectedImage.name}
              </p>
              <p className="text-[11px] text-slate-500">
                {isTe ? 'ప్రశ్నతో పంపడానికి సిద్ధంగా ఉంది' : 'Ready to send with your question'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Remove attached image"
            className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-orange-600 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleImagePick}
          className="hidden"
        />
        <button
          type="button"
          disabled={loading}
          onClick={() => fileInputRef.current?.click()}
          title={isTe ? 'చిత్రం అప్‌లోడ్ చేయండి' : 'Upload textbook photo or diagram'}
          aria-label={isTe ? 'చిత్రం అప్‌లోడ్ చేయండి' : 'Upload textbook photo or diagram'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
        >
          <ImagePlus className="w-4 h-4" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onPaste={handlePaste}
          placeholder={
            isTe
              ? 'సందేహం టైప్ చేయండి లేదా చిత్రం పేస్ట్ (Ctrl + V) చేయండి...'
              : 'Ask a question or paste an image (Ctrl + V)...'
          }
          className="flex-1 min-w-0 h-10 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/40 focus:border-[#1E40AF]"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label={isTe ? 'సందేశం పంపండి' : 'Send message to EDUVERSE AI'}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 h-10 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-medium disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span className="hidden sm:inline">{isTe ? 'పంపు' : 'Send'}</span>
        </button>
      </form>
    </section>
  );
}
