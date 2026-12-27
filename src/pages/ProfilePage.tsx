import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Globe, RotateCcw, Save } from 'lucide-react';
import { CLASS_BANDS } from '../data/assets';
import { getTopicById } from '../data/topics';
import type { ClassBand, DiagramAccent, PageRoute, StudentProgress } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface ProfilePageProps {
  progress: StudentProgress;
  level: number;
  xp: number;
  onUpdateProfile: (patch: {
    studentName?: string;
    preferredClass?: ClassBand;
    avatarColor?: DiagramAccent;
  }) => void;
  onResetProgress: () => void;
  onNavigate: (route: PageRoute) => void;
}

const AVATAR_SWATCHES: Array<{ key: DiagramAccent; label: string; bg: string }> = [
  { key: 'blue', label: 'Sky Blue', bg: 'bg-sky-500' },
  { key: 'violet', label: 'Lavender', bg: 'bg-violet-600' },
  { key: 'teal', label: 'Mint Teal', bg: 'bg-teal-500' },
  { key: 'coral', label: 'Coral', bg: 'bg-orange-500' },
  { key: 'amber', label: 'Sunlight', bg: 'bg-amber-500' },
];

export function ProfilePage({
  progress,
  level,
  xp,
  onUpdateProfile,
  onResetProgress,
  onNavigate,
}: ProfilePageProps) {
  const { language, setLanguage, t, getClassBandInfo, getTopicTitle } = useLanguage();
  const [nameInput, setNameInput] = useState(progress.studentName);
  const [classInput, setClassInput] = useState<ClassBand>(progress.preferredClass);
  const [colorInput, setColorInput] = useState<DiagramAccent>(progress.avatarColor);
  const [savedMsg, setSavedMsg] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const avgScore =
    progress.quizAttempts.length > 0
      ? Math.round(
          progress.quizAttempts.reduce((acc, q) => acc + q.percentage, 0) /
            progress.quizAttempts.length
        )
      : 0;

  const activeSwatch =
    AVATAR_SWATCHES.find((s) => s.key === progress.avatarColor) ?? AVATAR_SWATCHES[1];

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      studentName: nameInput,
      preferredClass: classInput,
      avatarColor: colorInput,
    });
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 2200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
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
          {t.studentProfile}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.profileSubtitle}
        </p>
      </div>

      {/* Profile Header + Settings */}
      <div className="grid md:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="md:col-span-7 edu-surface-solid rounded-3xl border border-white p-6 space-y-5"
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-2xl ${activeSwatch.bg} text-white font-display text-2xl font-extrabold flex items-center justify-center shadow-md`}
            >
              {progress.studentName.slice(0, 1).toUpperCase() || 'E'}
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-indigo-950">
                {progress.studentName}
              </h2>
              <p className="text-xs text-slate-500 tabular-nums">
                {t.levelLabel(level)} · {xp} XP · {getClassBandInfo(progress.preferredClass).label}
              </p>
            </div>
          </div>

          {/* Language Option (instant switch, persists in localStorage) */}
          <div className="space-y-2 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-violet-700" />
              <p className="text-xs font-bold text-indigo-950">{t.languageSetting}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`py-2.5 px-4 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-sm'
                    : 'bg-white text-indigo-900 border-indigo-100 hover:bg-indigo-50'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('te')}
                className={`py-2.5 px-4 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                  language === 'te'
                    ? 'bg-gradient-to-r from-teal-600 to-sky-600 text-white border-transparent shadow-sm'
                    : 'bg-white text-indigo-900 border-indigo-100 hover:bg-indigo-50'
                }`}
              >
                తెలుగు
              </button>
            </div>
            <p className="text-[11px] text-slate-600">{t.languageSettingHint}</p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="studentName" className="block text-xs font-bold text-indigo-950">
              {t.displayName}
            </label>
            <input
              id="studentName"
              type="text"
              maxLength={40}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-indigo-50/70 border border-indigo-100 text-sm text-indigo-950 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-950">{t.preferredClass}</p>
            <div className="grid grid-cols-3 gap-2">
              {CLASS_BANDS.map((band) => (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setClassInput(band.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    classInput === band.id
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent'
                      : 'bg-white text-indigo-900 border-indigo-100 hover:bg-indigo-50'
                  }`}
                >
                  {getClassBandInfo(band.id).label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-950">{t.avatarColor}</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_SWATCHES.map((sw) => (
                <button
                  key={sw.key}
                  type="button"
                  onClick={() => setColorInput(sw.key)}
                  aria-label={sw.label}
                  className={`w-9 h-9 rounded-xl ${sw.bg} transition-transform cursor-pointer ${
                    colorInput === sw.key ? 'ring-2 ring-offset-2 ring-indigo-900 scale-105' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-bold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{t.saveProfile}</span>
            </button>
            {savedMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                <CheckCircle2 className="w-4 h-4" />
                {t.saved}
              </span>
            )}
          </div>
        </form>

        {/* Stats Card */}
        <div className="md:col-span-5 space-y-5">
          <div className="edu-surface-solid rounded-3xl border border-white p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-indigo-950">
              {t.learningSnapshot}
            </h2>
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="rounded-2xl bg-sky-50 p-3.5">
                <span className="block text-xs text-sky-700 font-semibold">{t.statCompleted}</span>
                <span className="font-display text-2xl font-extrabold text-indigo-950">
                  {progress.completedTopics.length}
                </span>
              </div>
              <div className="rounded-2xl bg-violet-50 p-3.5">
                <span className="block text-xs text-violet-700 font-semibold">{t.statAvgQuiz}</span>
                <span className="font-display text-2xl font-extrabold text-indigo-950">
                  {avgScore}%
                </span>
              </div>
              <div className="rounded-2xl bg-teal-50 p-3.5">
                <span className="block text-xs text-teal-700 font-semibold">{t.statAiQuestions}</span>
                <span className="font-display text-2xl font-extrabold text-indigo-950">
                  {progress.aiQuestionsAsked}
                </span>
              </div>
              <div className="rounded-2xl bg-amber-50 p-3.5">
                <span className="block text-xs text-amber-800 font-semibold">{t.statQuizzesTaken}</span>
                <span className="font-display text-2xl font-extrabold text-indigo-950">
                  {progress.quizAttempts.length}
                </span>
              </div>
            </div>
          </div>

          <div className="edu-surface rounded-3xl border border-white p-5 space-y-3">
            <p className="text-xs font-bold text-slate-700">{t.resetProgress}</p>
            {confirmReset ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-orange-800 font-medium">
                  {t.resetConfirm}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setNameInput('Explorer');
                    setClassInput('6-8');
                    setColorInput('violet');
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold cursor-pointer"
                >
                  {t.yesReset}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  {t.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-indigo-100 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.resetLocalData}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Completed Topics */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-indigo-950">
          {t.completedTopicsTitle(progress.completedTopics.length)}
        </h2>
        {progress.completedTopics.length === 0 ? (
          <p className="text-sm text-slate-600 edu-surface rounded-2xl p-5 border border-white">
            {t.noCompletedTopics}
          </p>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {progress.completedTopics.map((id) => {
              const tp = getTopicById(id);
              if (!tp) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: 'topic',
                      classBand: progress.preferredClass,
                      subject: tp.subject,
                      topicId: tp.id,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-sm font-semibold text-teal-900 hover:bg-teal-100 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>{getTopicTitle(tp.title)}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
