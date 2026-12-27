import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Lightbulb,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { SubjectId } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getSlideSoundEnabled,
  playSoftSlideSound,
  setSlideSoundEnabled,
} from '../utils/slideSound';

export type LearningCardKind =
  | 'concept'
  | 'explanation'
  | 'how-it-works'
  | 'examples'
  | 'revision';

export interface LearningCard {
  id: string;
  kind: LearningCardKind;
  title: string;
  content: ReactNode;
  narrationText?: string;
}

interface TopicCardDeckProps {
  topicId: string;
  subject: SubjectId;
  cards: LearningCard[];
  initialCardIndex?: number;
  isCompleted: boolean;
  onCardChange?: (topicId: string, cardIndex: number) => void;
  onCompleteTopic: () => void;
  renderVoiceBar?: (cardIndex: number, card: LearningCard) => ReactNode;
}

const CARD_META: Record<
  LearningCardKind,
  {
    icon: typeof Lightbulb;
    tint: string;
    iconBg: string;
    bar: string;
    border: string;
  }
> = {
  concept: {
    icon: Lightbulb,
    tint: 'from-violet-50 via-white to-indigo-50/70',
    iconBg: 'bg-violet-100 text-violet-700',
    bar: 'bg-violet-600',
    border: 'border-violet-100',
  },
  explanation: {
    icon: BookOpen,
    tint: 'from-sky-50 via-white to-indigo-50/60',
    iconBg: 'bg-sky-100 text-sky-700',
    bar: 'bg-sky-600',
    border: 'border-sky-100',
  },
  'how-it-works': {
    icon: Cog,
    tint: 'from-indigo-50 via-white to-violet-50/60',
    iconBg: 'bg-indigo-100 text-indigo-700',
    bar: 'bg-indigo-600',
    border: 'border-indigo-100',
  },
  examples: {
    icon: Sparkles,
    tint: 'from-teal-50/70 via-white to-sky-50/50',
    iconBg: 'bg-teal-100 text-teal-700',
    bar: 'bg-teal-600',
    border: 'border-teal-100',
  },
  revision: {
    icon: ClipboardCheck,
    tint: 'from-amber-50/80 via-white to-orange-50/50',
    iconBg: 'bg-amber-100 text-amber-700',
    bar: 'bg-amber-500',
    border: 'border-amber-100',
  },
};

export function TopicCardDeck({
  topicId,
  cards,
  initialCardIndex = 0,
  isCompleted,
  onCardChange,
  onCompleteTopic,
  renderVoiceBar,
}: TopicCardDeckProps) {
  const { t } = useLanguage();
  const safeTotal = Math.max(1, cards.length);
  const clampedInitial = Math.min(Math.max(0, initialCardIndex), safeTotal - 1);

  const [currentIndex, setCurrentIndex] = useState(clampedInitial);
  const [animClass, setAnimClass] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(() => getSlideSoundEnabled());
  const isAnimatingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  // Sync only when switching to a genuinely different topic (NEVER on language change)
  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
    isAnimatingRef.current = false;
    setCurrentIndex(Math.min(Math.max(0, initialCardIndex), safeTotal - 1));
    setAnimClass('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
    };
  }, []);

  const goToIndex = useCallback(
    (target: number) => {
      const clamped = Math.min(Math.max(0, target), safeTotal - 1);
      if (clamped === currentIndex || isAnimatingRef.current) return;

      const direction: 'next' | 'prev' = clamped > currentIndex ? 'next' : 'prev';
      isAnimatingRef.current = true;
      playSoftSlideSound(direction);

      setAnimClass(direction === 'next' ? 'edu-card-exit-next' : 'edu-card-exit-prev');

      timerRef.current = window.setTimeout(() => {
        setCurrentIndex(clamped);
        onCardChange?.(topicId, clamped);
        setAnimClass(direction === 'next' ? 'edu-card-enter-next' : 'edu-card-enter-prev');

        enterTimerRef.current = window.setTimeout(() => {
          setAnimClass('');
          isAnimatingRef.current = false;
        }, 280);
      }, 165);
    },
    [currentIndex, onCardChange, safeTotal, topicId]
  );

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setSlideSoundEnabled(next);
    if (next) {
      playSoftSlideSound('next');
    }
  };

  const activeCard = cards[Math.min(currentIndex, safeTotal - 1)];
  if (!activeCard) return null;

  const meta = CARD_META[activeCard.kind];
  const Icon = meta.icon;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === safeTotal - 1;
  const progressPct = Math.round(((currentIndex + 1) / safeTotal) * 100);

  return (
    <div className="space-y-4">
      {/* Slim progress strip + counter + dots + sound toggle */}
      <div className="edu-surface-solid rounded-2xl border border-white px-4 py-3 space-y-2.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold text-sm text-indigo-950 tabular-nums">
              {currentIndex + 1} / {safeTotal}
            </span>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Learning cards">
              {cards.map((card, idx) => {
                const active = idx === currentIndex;
                const passed = idx < currentIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${idx + 1}: ${card.title}`}
                    onClick={() => goToIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      active
                        ? `w-7 ${CARD_META[card.kind].bar}`
                        : passed
                          ? 'w-2.5 bg-teal-500 hover:bg-teal-600'
                          : 'w-2.5 bg-indigo-200 hover:bg-indigo-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? t.soundOff : t.soundOn}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-violet-600" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span>{soundEnabled ? t.soundOn : t.soundOff}</span>
          </button>
        </div>

        <div className="h-1.5 w-full rounded-full bg-indigo-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${meta.bar}`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Single active Bento Learning Card */}
      <div className="overflow-hidden rounded-[30px]">
        <article
          className={`rounded-[30px] bg-gradient-to-br ${meta.tint} border ${meta.border} shadow-md p-5 sm:p-7 space-y-5 min-h-[340px] flex flex-col justify-between ${animClass}`}
        >
          <div className="space-y-4">
            <header className="flex items-center gap-3 pb-3 border-b border-indigo-100/80">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${meta.iconBg}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {t.cardProgressOf(currentIndex + 1, safeTotal)}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-indigo-950 leading-snug">
                  {activeCard.title}
                </h2>
              </div>
            </header>

            {renderVoiceBar && renderVoiceBar(currentIndex, activeCard)}

            <div className="text-slate-800">{activeCard.content}</div>
          </div>
        </article>
      </div>

      {/* Manual navigation buttons strictly below the active card */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div>
          {!isFirst && (
            <button
              type="button"
              onClick={() => goToIndex(currentIndex - 1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-indigo-200 text-indigo-900 font-display font-bold text-sm hover:bg-indigo-50 transition-colors cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.prevCard}</span>
            </button>
          )}
        </div>

        <div>
          {!isLast ? (
            <button
              type="button"
              onClick={() => goToIndex(currentIndex + 1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet-600 text-white font-display font-bold text-sm hover:bg-violet-700 transition-colors cursor-pointer shadow-md"
            >
              <span>{t.nextCard}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onCompleteTopic}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-display font-bold text-sm transition-colors cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-teal-600 text-white hover:bg-teal-700'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? t.completed : t.completeTopic}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
