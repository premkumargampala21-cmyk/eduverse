import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowRight,
  ImagePlus,
  Loader2,
  Send,
  Sparkles,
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
import { DiagramRenderer } from './DiagramRenderer';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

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
  topicId?: string;
  topicTitle?: string;
  topicSummary?: string;
  language?: 'en' | 'te';
  onOpenTopic: (topicId: string) => void;
  onAiUsed: () => void;
}

export function EduAIAssistant({
  mode,
  classBand,
  subject,
  topicId,
  topicTitle,
  topicSummary,
  language: propLang,
  onOpenTopic,
  onAiUsed,
}: EduAIAssistantProps) {
  const { language: ctxLang, t, getTopicTitle } = useLanguage();
  const language = propLang ?? ctxLang;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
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
    {
      id: 'welcome',
      role: 'assistant',
      text:
        mode === 'math-explorer'
          ? language === 'te'
            ? `నమస్కారం! నేను EDU Bot. ఏదైనా గణిత అంశాన్ని తెలుగులో అడగండి లేదా పాఠ్యపుస్తక ఫోటో అప్‌లోడ్ చేయండి—నేను దశలవారీగా వివరిస్తాను!`
            : `Hi! I'm EDU Bot. Type any math topic (even one not in the cards!) or upload a textbook photo, and I'll explain it for Classes ${classBand} with a visual diagram.`
          : language === 'te'
            ? `నమస్కారం! నేను EDU Bot. "${localizedTopic || 'ఈ అంశం'}" గురించి ఏదైనా సందేహం తెలుగులో అడగండి—నేను సులభంగా దశలవారీగా వివరిస్తాను!`
            : `Hi! I'm EDU Bot. Ask me anything about ${topicTitle || 'this topic'}, upload a textbook photo, or tap a quick helper below!`,
    },
  ]);

  const handleImagePick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif)$/i.test(file.type)) {
      setError('Please choose a JPEG, PNG, WebP, or GIF textbook image.');
      return;
    }
    if (file.size > 4.5 * 1024 * 1024) {
      setError('Please select an image smaller than 4.5 MB.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedImage({
          dataUrl: reader.result,
          mimeType: file.type,
          name: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const sendRequest = async (
    textPrompt: string,
    actionMode: 'ask' | 'simpler' | 'more_examples' | 'diagram' | 'quiz_me' = 'ask'
  ) => {
    const trimmed = textPrompt.trim();
    if (!trimmed && actionMode === 'ask' && !selectedImage) {
      setError('Please type a topic or question, or upload a photo first.');
      return;
    }

    setError('');
    setLoading(true);

    const userDisplayText =
      actionMode === 'simpler'
        ? `Explain ${topicTitle || 'this'} even simpler`
        : actionMode === 'more_examples'
          ? `Show me more examples for ${topicTitle || 'this'}`
          : actionMode === 'diagram'
            ? `Show a visual diagram for ${topicTitle || 'this'}`
            : actionMode === 'quiz_me'
              ? `Quiz me on ${topicTitle || 'this'}`
              : trimmed || 'Please explain this textbook photo.';

    const imageSnapshot = selectedImage;
    setSelectedImage(null);
    setInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: userDisplayText,
      imagePreview: imageSnapshot?.dataUrl,
    };

    const nextHistory = [...messages, userMsg].slice(-6).map((m) => ({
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
        const data = (await res.json()) as AIExplainResponse & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Unable to reach EDU AI right now.');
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
            topicSummary,
            subject,
            classBand,
            language,
            mode: actionMode,
            message: trimmed,
            imageBase64: imageSnapshot?.dataUrl,
            imageMimeType: imageSnapshot?.mimeType,
            history: nextHistory,
          }),
        });
        const data = (await res.json()) as AITopicAssistantResponse & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Unable to reach EDU Bot right now.');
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
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendRequest(input, 'ask');
  };

  return (
    <section
      aria-label="EDU AI Assistant"
      className="edu-surface-solid rounded-3xl border border-indigo-100/90 flex flex-col h-full overflow-hidden"
    >
      {/* Header with friendly robot mascot */}
      <div className="px-4 py-3.5 bg-gradient-to-r from-sky-50 via-indigo-50 to-violet-50 border-b border-indigo-100 flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0">
          <SafeImage
            src={EDUVERSE_IMAGES.robotMascot}
            alt="EDU Bot mascot"
            className="w-full h-full object-cover"
            fallbackTitle="EDU"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-bold text-base text-indigo-950 leading-tight">
            {mode === 'math-explorer' ? t.mathSolverTitle : t.aiTutor}
          </h3>
          <p className="text-xs text-slate-600 truncate">
            {language === 'te' ? 'తెలుగు వివరణలు · టెక్స్ట్ మరియు ఫోటో ప్రశ్నలు' : `Tailored for Classes ${classBand} · Text & photo questions`}
          </p>
        </div>
      </div>

      {/* Quick actions bar */}
      <div className="px-3.5 py-2.5 border-b border-indigo-100/70 bg-white flex flex-wrap gap-1.5">
        {mode === 'topic-tutor' ? (
          <>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'simpler')}
              className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.simpler}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'more_examples')}
              className="px-2.5 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-800 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.moreExamples}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'diagram')}
              className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.showDiagram}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendRequest('', 'quiz_me')}
              className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {t.quizMe}
            </button>
          </>
        ) : (
          <>
            {(language === 'te'
              ? ['శంకువు ఘనపరిమాణం', 'పైథాగరస్ సిద్ధాంతం', 'భిన్నాలు']
              : ['Cone volume', 'Pythagorean theorem', 'Fractions']
            ).map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendRequest(prompt, 'ask')}
                className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </>
        )}
      </div>

      {/* Scrollable messages */}
      <div className="flex-1 min-h-[260px] max-h-[460px] overflow-y-auto edu-scroll p-3.5 space-y-3 bg-gradient-to-b from-white to-indigo-50/35">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const matchedTopic = msg.matchedTopicId ? getTopicById(msg.matchedTopicId) : undefined;
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[94%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed space-y-2.5 ${
                  isUser
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'bg-white border border-indigo-100 text-slate-800 shadow-sm'
                }`}
              >
                {msg.imagePreview && (
                  <img
                    src={msg.imagePreview}
                    alt="Uploaded textbook snapshot"
                    className="max-h-36 rounded-xl object-cover border border-white/40"
                  />
                )}
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {msg.formula && (
                  <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-3 py-2">
                    <span className="block text-[11px] font-semibold text-indigo-700 mb-0.5">
                      Key Formula
                    </span>
                    <span className="edu-formula text-sm font-semibold text-indigo-950">
                      {msg.formula}
                    </span>
                    {msg.variables && msg.variables.length > 0 && (
                      <ul className="mt-1.5 space-y-0.5 text-xs text-slate-600">
                        {msg.variables.map((v, i) => (
                          <li key={i}>
                            <strong className="font-mono text-indigo-900">{v.symbol}</strong>: {v.meaning}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {msg.keyTakeaways && msg.keyTakeaways.length > 0 && (
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                    {msg.keyTakeaways.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}

                {msg.stepByStep && msg.stepByStep.length > 0 && (
                  <div className="rounded-xl bg-sky-50/75 border border-sky-100 p-2.5">
                    <span className="block text-[11px] font-bold text-sky-800 mb-1">
                      Step-by-step
                    </span>
                    <ol className="list-decimal pl-4 space-y-0.5 text-xs text-slate-700">
                      {msg.stepByStep.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {msg.workedExample && (
                  <div className="rounded-xl bg-amber-50 border border-amber-100 p-2.5 text-xs text-amber-950">
                    <strong className="block mb-0.5">Example</strong>
                    <span className="whitespace-pre-wrap">{msg.workedExample}</span>
                  </div>
                )}

                {msg.realLifeExamples && msg.realLifeExamples.length > 0 && (
                  <p className="text-xs text-slate-600">
                    <strong className="text-indigo-900">Real life:</strong>{' '}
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
                  <div className="rounded-xl bg-violet-50/80 border border-violet-100 p-3 space-y-2">
                    <p className="text-xs font-bold text-violet-950">
                      Quick Check: {msg.miniQuiz.question}
                    </p>
                    <div className="grid gap-1.5">
                      {msg.miniQuiz.options.map((opt, idx) => {
                        const chosen = quizSelection[msg.id];
                        const isPicked = chosen === idx;
                        const isCorrect = idx === msg.miniQuiz!.answerIndex;
                        let style = 'bg-white border-violet-200 text-slate-800 hover:bg-violet-100';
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
                      <p className="text-xs font-semibold text-indigo-900">
                        {quizSelection[msg.id] === msg.miniQuiz.answerIndex
                          ? 'Correct! Nice thinking!'
                          : `Almost! The right answer is "${msg.miniQuiz.options[msg.miniQuiz.answerIndex]}".`}
                      </p>
                    )}
                  </div>
                )}

                {matchedTopic && (
                  <button
                    type="button"
                    onClick={() => onOpenTopic(matchedTopic.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Open 3D Lesson: {matchedTopic.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {msg.followUps && msg.followUps.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {msg.followUps.slice(0, 3).map((fu, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={loading}
                        onClick={() => void sendRequest(fu, 'ask')}
                        className="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors cursor-pointer"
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
          <div className="flex items-center gap-2 text-xs text-violet-700 bg-violet-50 border border-violet-100 rounded-xl px-3 py-2 w-fit">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{language === 'te' ? 'EDU Bot ఆలోచిస్తోంది...' : 'EDU Bot is thinking...'}</span>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-orange-50 border border-orange-200 px-3 py-2 text-xs text-orange-900">
            {error}
          </div>
        )}
      </div>

      {/* Selected photo preview */}
      {selectedImage && (
        <div className="px-3.5 py-2 border-t border-indigo-100 bg-sky-50/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={selectedImage.dataUrl}
              alt="Selected textbook photo preview"
              className="w-10 h-10 rounded-lg object-cover border border-white shrink-0"
            />
            <span className="text-xs font-medium text-indigo-900 truncate">
              {selectedImage.name}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Remove attached photo"
            className="w-7 h-7 rounded-lg bg-white text-slate-600 hover:text-orange-600 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-indigo-100 bg-white flex items-center gap-2"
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
          onClick={() => fileInputRef.current?.click()}
          title="Upload textbook photograph or question image"
          aria-label="Upload textbook photograph or question image"
          className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 transition-colors shrink-0 cursor-pointer"
        >
          <ImagePlus className="w-4 h-4" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.askPlaceholder}
          className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-sm text-indigo-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Send message to EDU AI"
          className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-95 disabled:opacity-50 transition-opacity shrink-0 cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </section>
  );
}
