import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { getTopicById } from '../data/topics';
import type { PageRoute, RecentTopicEntry, StudentProgress } from '../data/types';
import { Class10Illustration } from '../components/Class10Illustration';
import { SafeImage } from '../components/SafeImage';
import { TopicIllustration } from '../components/TopicIllustration';
import { useLanguage } from '../i18n/LanguageContext';

interface RecentlyViewedPageProps {
  progress: StudentProgress;
  onNavigate: (route: PageRoute) => void;
}

export function RecentlyViewedPage({
  progress,
  onNavigate,
}: RecentlyViewedPageProps) {
  const { language, t, getSubjectTitle, getTopicTitle, getClassLabel } = useLanguage();

  const formatViewedTimestamp = (iso: string): string => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return t.recentlyViewed;

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60_000);
    const locale = language === 'te' ? 'te-IN' : undefined;
    const timeStr = date.toLocaleTimeString(locale, {
      hour: 'numeric',
      minute: '2-digit',
    });

    if (diffMins < 1) return `${t.justNow} · ${timeStr}`;
    if (diffMins < 60) return `${t.minsAgo(diffMins)} · ${timeStr}`;

    const sameDay = date.toDateString() === now.toDateString();
    if (sameDay) return `${t.today} · ${timeStr}`;

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      return `${t.yesterday} · ${timeStr}`;
    }

    const dateStr = date.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
    return `${dateStr} · ${timeStr}`;
  };

  const seen = new Set<string>();
  const orderedEntries: Array<{
    entry: RecentTopicEntry;
    topic: NonNullable<ReturnType<typeof getTopicById>>;
  }> = [];

  const sorted = [...progress.recentlyViewed].sort(
    (a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime()
  );

  for (const entry of sorted) {
    if (seen.has(entry.topicId)) continue;
    const topic = getTopicById(entry.topicId);
    if (!topic) continue;
    seen.add(entry.topicId);
    orderedEntries.push({ entry, topic });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-violet-700 text-xs font-bold">
          <Clock className="w-4 h-4" />
          <span>{t.learningHistory}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-indigo-950">
          {t.recentlyViewed}
        </h1>
        <p className="text-sm text-slate-600">
          {orderedEntries.length > 0
            ? t.recentCount(orderedEntries.length)
            : t.recentEmptySub}
        </p>
      </div>

      {orderedEntries.length === 0 ? (
        <div className="edu-surface-solid rounded-3xl border border-white p-10 sm:p-14 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-sky-100 to-violet-100 text-violet-700 flex items-center justify-center">
            <BookOpen className="w-7 h-7" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="font-display text-xl font-bold text-indigo-950">
              {t.recentEmptyTitle}
            </h2>
            <p className="text-sm text-slate-600">
              {t.recentEmptyBody}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'subjects', classBand: progress.preferredClass })
            }
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-display font-bold text-sm shadow-md hover:opacity-95 transition-opacity cursor-pointer"
          >
            <span>{t.browseSubjects}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {orderedEntries.map(({ entry, topic }) => {
            const classLabel = getClassLabel(entry.classNumber, entry.classBand);
            const subjectLabel = getSubjectTitle(entry.subject);
            const viewedLabel = formatViewedTimestamp(entry.viewedAt);
            const topicLabel = getTopicTitle(topic.title);

            return (
              <button
                key={entry.topicId}
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'topic',
                    classBand: entry.classBand,
                    classNumber: entry.classNumber,
                    subject: topic.subject,
                    topicId: topic.id,
                  })
                }
                className="group edu-surface-solid edu-card-lift rounded-[28px] overflow-hidden border border-white text-left flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-sky-50 to-violet-50 relative shrink-0 flex items-center justify-center">
                  {topic.staticImage ? (
                    <SafeImage
                      src={topic.staticImage}
                      alt={topicLabel}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={topicLabel}
                    />
                  ) : topic.staticIllustrationKind ? (
                    <Class10Illustration
                      kind={topic.staticIllustrationKind}
                      alt={topicLabel}
                    />
                  ) : (
                    <div className="w-full h-full p-4 flex items-center justify-center">
                      <TopicIllustration modelType={topic.modelType} />
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3 w-full">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-violet-700">{subjectLabel}</span>
                      <span className="text-sky-700">{classLabel}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-indigo-950 leading-snug">
                      {topicLabel}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{viewedLabel}</span>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between text-xs font-bold text-indigo-700 group-hover:text-violet-700">
                    <span>{t.continueLesson}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
