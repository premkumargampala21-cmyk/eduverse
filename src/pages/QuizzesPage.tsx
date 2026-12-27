import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { CLASS_BANDS } from '../data/assets';
import { getQuizQuestions } from '../data/quizzes';
import type { ClassBand, PageRoute, StudentProgress, SubjectId } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { QUIZ_TE } from '../i18n/quizzesTe';

interface QuizzesPageProps {
  initialSubject?: SubjectId;
  initialClassBand?: ClassBand;
  progress: StudentProgress;
  onRecordQuiz: (subject: SubjectId, classBand: ClassBand, score: number, total: number) => void;
  onNavigate: (route: PageRoute) => void;
}

const SUBJECT_KEYS: SubjectId[] = [
  'mathematics',
  'biology',
  'physical-science',
  'social-studies',
];

export function QuizzesPage({
  initialSubject,
  initialClassBand,
  progress,
  onRecordQuiz,
  onNavigate,
}: QuizzesPageProps) {
  const { language, t, getSubjectTitle, getClassBandInfo } = useLanguage();
  const [subject, setSubject] = useState<SubjectId>(initialSubject ?? 'mathematics');
  const [classBand, setClassBand] = useState<ClassBand>(
    initialClassBand ?? progress.preferredClass
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = getQuizQuestions(subject, classBand);
  const current = questions[index];
  const localizedQ =
    current && language === 'te' && QUIZ_TE[current.id]
      ? QUIZ_TE[current.id]
      : current;

  const startFresh = (nextSubject: SubjectId, nextBand: ClassBand) => {
    setSubject(nextSubject);
    setClassBand(nextBand);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const handleChoose = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      onRecordQuiz(subject, classBand, score, questions.length);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const percentage =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-950 mb-1 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToHome}</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-indigo-950">
            {t.interactiveQuizzes}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            {t.quizzesSubtitle}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-white border border-indigo-100 shadow-sm">
          {CLASS_BANDS.map((band) => (
            <button
              key={band.id}
              type="button"
              onClick={() => startFresh(subject, band.id)}
              className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                classBand === band.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                  : 'text-slate-600 hover:bg-indigo-50'
              }`}
            >
              {band.id}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUBJECT_KEYS.map((key) => {
          const active = subject === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => startFresh(key, classBand)}
              className={`px-4 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-950 text-white shadow-sm'
                  : 'bg-white text-indigo-900 border border-indigo-100 hover:bg-indigo-50'
              }`}
            >
              {getSubjectTitle(key)}
            </button>
          );
        })}
      </div>

      <div className="edu-surface-solid rounded-[28px] border border-white p-6 sm:p-8 space-y-6">
        {finished ? (
          <div className="text-center space-y-5 py-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 text-white flex items-center justify-center shadow-lg">
              <Award className="w-9 h-9" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-violet-700">
                {getSubjectTitle(subject)} · {getClassBandInfo(classBand).label}
              </p>
              <h2 className="font-display text-3xl font-extrabold text-indigo-950 tabular-nums">
                {t.youScored(score, questions.length, percentage)}
              </h2>
              <p className="text-sm text-slate-600">
                {percentage >= 80
                  ? t.quizMsgHigh
                  : percentage >= 50
                    ? t.quizMsgMid
                    : t.quizMsgLow}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startFresh(subject, classBand)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.retakeQuiz}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'rewards' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-50 text-indigo-900 font-bold text-sm hover:bg-indigo-100 cursor-pointer"
              >
                <span>{t.viewRewards}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          localizedQ &&
          current && (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600 tabular-nums">
                  <span>
                    {t.questionOf(index + 1, questions.length)} · {getSubjectTitle(subject)}
                  </span>
                  <span>
                    {t.scoreLabel}: {score}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-indigo-50 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-300"
                    style={{ width: `${((index + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-indigo-950 leading-snug">
                {localizedQ.question}
              </h2>

              <div className="grid sm:grid-cols-2 gap-3">
                {localizedQ.options.map((option, optIdx) => {
                  const isSelected = selected === optIdx;
                  const isCorrect = optIdx === current.correctIndex;
                  let cls =
                    'bg-indigo-50/50 border-indigo-100 text-indigo-950 hover:bg-indigo-100/70';
                  if (selected !== null) {
                    if (isCorrect) {
                      cls = 'bg-teal-50 border-teal-500 text-teal-950';
                    } else if (isSelected) {
                      cls = 'bg-orange-50 border-orange-500 text-orange-950';
                    } else {
                      cls = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleChoose(optIdx)}
                      className={`rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold flex items-center justify-between gap-3 transition-colors cursor-pointer ${cls}`}
                    >
                      <span>{option}</span>
                      {selected !== null && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                      )}
                      {selected !== null && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-orange-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-0.5 max-w-2xl">
                    <p className="text-xs font-bold text-indigo-950">
                      {selected === current.correctIndex ? t.correct : t.notQuiteRight}
                    </p>
                    <p className="text-sm text-slate-700">{localizedQ.explanation}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {index + 1 >= questions.length ? t.seeResults : t.nextQuestion}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )
        )}
      </div>

      {progress.quizAttempts.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-indigo-950">
            {t.recentQuizScores}
          </h2>
          <div className="edu-surface rounded-2xl border border-white divide-y divide-indigo-100/80 overflow-hidden">
            {progress.quizAttempts.slice(0, 6).map((attempt) => (
              <div
                key={attempt.id}
                className="px-5 py-3 flex items-center justify-between gap-4 text-sm"
              >
                <div>
                  <span className="font-semibold text-indigo-950">
                    {getSubjectTitle(attempt.subject)}
                  </span>
                  <span className="text-slate-500 text-xs ml-2">
                    {getClassBandInfo(attempt.classBand).label}
                  </span>
                </div>
                <div className="font-mono font-bold text-indigo-900 tabular-nums">
                  {attempt.score}/{attempt.total} ({attempt.percentage}%)
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
