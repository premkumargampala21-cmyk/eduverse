import { ArrowLeft, Award, Flame, Lock, Trophy } from 'lucide-react';
import { ACHIEVEMENT_BADGES } from '../data/badges';
import { SUBJECT_INFO } from '../data/assets';
import { ALL_TOPICS, TOPICS_BY_SUBJECT, getTopicById } from '../data/topics';
import type { DiagramAccent, PageRoute, StudentProgress, SubjectId } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { BADGE_TE } from '../i18n/translations';

interface RewardsPageProps {
  progress: StudentProgress;
  xp: number;
  level: number;
  xpInLevel: number;
  onNavigate: (route: PageRoute) => void;
}

const BADGE_COLORS: Record<DiagramAccent, string> = {
  blue: 'from-sky-400 to-blue-600',
  violet: 'from-violet-400 to-indigo-600',
  teal: 'from-teal-400 to-emerald-600',
  coral: 'from-orange-400 to-rose-500',
  amber: 'from-amber-400 to-orange-500',
};

const SUBJECT_KEYS: SubjectId[] = [
  'mathematics',
  'biology',
  'physical-science',
  'social-studies',
];

export function RewardsPage({
  progress,
  xp,
  level,
  xpInLevel,
  onNavigate,
}: RewardsPageProps) {
  const { language, t, getSubjectTitle, getTopicTitle } = useLanguage();
  const unlockedCount = ACHIEVEMENT_BADGES.filter((b) => b.isUnlocked(progress)).length;
  const overallPct = Math.round((progress.completedTopics.length / ALL_TOPICS.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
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
          {t.rewardsTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.rewardsSubtitle}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="edu-surface-solid rounded-3xl p-5 border border-white space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-violet-700">
            <span>{t.explorerLevel}</span>
            <Trophy className="w-4 h-4" />
          </div>
          <p className="font-display text-3xl font-extrabold text-indigo-950 tabular-nums">
            {t.levelLabel(level)}
          </p>
          <div className="h-2 rounded-full bg-indigo-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
              style={{ width: `${(xpInLevel / 200) * 100}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {t.xpToNext(xp, 200 - xpInLevel, level + 1)}
          </p>
        </div>

        <div className="edu-surface-solid rounded-3xl p-5 border border-white space-y-1">
          <p className="text-xs font-semibold text-sky-700">{t.topicsCompletedStat}</p>
          <p className="font-display text-3xl font-extrabold text-indigo-950 tabular-nums">
            {progress.completedTopics.length} / {ALL_TOPICS.length}
          </p>
          <p className="text-xs text-slate-500 tabular-nums">{t.overallProgress(overallPct)}</p>
        </div>

        <div className="edu-surface-solid rounded-3xl p-5 border border-white space-y-1">
          <p className="text-xs font-semibold text-teal-700">{t.badgesUnlocked}</p>
          <p className="font-display text-3xl font-extrabold text-indigo-950 tabular-nums">
            {unlockedCount} / {ACHIEVEMENT_BADGES.length}
          </p>
          <p className="text-xs text-slate-500">{t.keepLearningBadges}</p>
        </div>

        <div className="edu-surface-solid rounded-3xl p-5 border border-white space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold text-orange-700">
            <span>{t.learningStreak}</span>
            <Flame className="w-4 h-4" />
          </div>
          <p className="font-display text-3xl font-extrabold text-indigo-950 tabular-nums">
            {t.dayLabel(progress.streakDays)}
          </p>
          <p className="text-xs text-slate-500">{t.savedLocally}</p>
        </div>
      </div>

      <section className="edu-surface-solid rounded-3xl border border-white p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-indigo-950">
          {t.subjectMastery}
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {SUBJECT_KEYS.map((key) => {
            const list = TOPICS_BY_SUBJECT[key];
            const done = list.filter((tp) => progress.completedTopics.includes(tp.id)).length;
            const pct = Math.round((done / list.length) * 100);
            return (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-indigo-950">{getSubjectTitle(key)}</span>
                  <span className="text-xs font-mono text-slate-600 tabular-nums">
                    {done}/{list.length} ({pct}%)
                  </span>
                </div>
                <div className="h-3 rounded-full bg-indigo-50 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${BADGE_COLORS[SUBJECT_INFO[key].accent]}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-indigo-950">
          {t.achievementBadges}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = badge.isUnlocked(progress);
            const loc = language === 'te' ? BADGE_TE[badge.id] : undefined;
            return (
              <div
                key={badge.id}
                className={`rounded-3xl p-5 border flex items-start gap-4 ${
                  unlocked
                    ? 'edu-surface-solid border-white'
                    : 'bg-white/60 border-indigo-100/80 opacity-80'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    unlocked
                      ? `bg-gradient-to-br ${BADGE_COLORS[badge.accent]} text-white shadow-md`
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {unlocked ? <Award className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-indigo-950">
                    {loc?.title ?? badge.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {loc?.description ?? badge.description}
                  </p>
                  <p
                    className={`text-[11px] font-bold pt-0.5 ${
                      unlocked ? 'text-teal-700' : 'text-slate-500'
                    }`}
                  >
                    {unlocked ? t.unlocked : `${t.goalPrefix}: ${loc?.criteriaText ?? badge.criteriaText}`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {progress.recentlyViewed.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-indigo-950">
            {t.recentlyViewedTopics}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {progress.recentlyViewed.slice(0, 8).map((entry) => {
              const tp = getTopicById(entry.topicId);
              if (!tp) return null;
              return (
                <button
                  key={`${entry.topicId}-${entry.viewedAt}`}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: 'topic',
                      classBand: entry.classBand,
                      subject: entry.subject,
                      topicId: entry.topicId,
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-white border border-indigo-100 text-sm font-semibold text-indigo-900 hover:bg-indigo-50 cursor-pointer"
                >
                  {getTopicTitle(tp.title)}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
