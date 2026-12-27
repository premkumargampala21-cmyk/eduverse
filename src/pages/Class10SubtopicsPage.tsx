import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getSubtopicsForChapter } from '../data/class10Subtopics';
import {
  getSem1TopicsForChapter,
  isSem1Class,
} from '../data/sem1Syllabus';
import { getTopicById } from '../data/topics';
import type {
  ClassBand,
  PageRoute,
  StudentProgress,
  SubjectId,
} from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface Class10SubtopicsPageProps {
  classBand: ClassBand;
  classNumber: number;
  subject: SubjectId;
  chapterId: string;
  progress: StudentProgress;
  onNavigate: (route: PageRoute) => void;
}

export function Class10SubtopicsPage({
  classBand,
  classNumber,
  subject,
  chapterId,
  progress,
  onNavigate,
}: Class10SubtopicsPageProps) {
  const { t, getSubjectTitle, getTopicTitle, getSubtopicTitle, getClassLabel } =
    useLanguage();
  const chapter = getTopicById(chapterId);
  const sem1Mode = isSem1Class(classNumber);

  const backSubject: SubjectId | 'science' =
    sem1Mode && (subject === 'biology' || subject === 'physical-science')
      ? 'science'
      : subject;

  const items = sem1Mode
    ? getSem1TopicsForChapter(chapterId).map((tp) => ({
        id: tp.id,
        title: tp.title,
        progressKey: tp.id,
      }))
    : getSubtopicsForChapter(chapterId).map((sub) => ({
        id: sub.id,
        title: sub.title,
        progressKey: `${chapterId}--${sub.id}`,
      }));

  const chapterTitle = getTopicTitle(chapter?.title ?? 'Chapter');
  const subjectLabel = getSubjectTitle(subject);
  const classLabel = getClassLabel(classNumber);
  const backLabel = getSubjectTitle(backSubject);

  const goBackToChapters = () =>
    onNavigate({
      name: 'topics',
      classBand,
      classNumber,
      subject: backSubject,
    });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
            {
              label: classLabel,
              onClick: () => onNavigate({ name: 'subjects', classBand, classNumber }),
            },
            { label: subjectLabel, onClick: goBackToChapters },
            { label: chapterTitle },
          ]}
          onBack={goBackToChapters}
          backLabel={backLabel}
        />
        <div className="border-b border-slate-200 pb-5 space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {chapterTitle}
          </h1>
          <p className="text-sm text-slate-600">{t.chapterTopicsTitle}</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <p className="font-display text-base font-semibold text-slate-900">
            {t.noSubtopicsListed}
          </p>
          <button
            type="button"
            onClick={() =>
              onNavigate({
                name: 'topic',
                classBand,
                classNumber,
                subject,
                topicId: chapterId,
              })
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
          >
            <span>{t.openChapter}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {items.map((item, idx) => {
            const isCompleted = progress.completedTopics.includes(item.progressKey);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'class10-subtopic',
                    classBand,
                    classNumber,
                    subject,
                    chapterId,
                    subtopicId: item.id,
                  })
                }
                className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-mono text-xs w-6 shrink-0 tabular-nums ${
                      isCompleted ? 'text-[#0F766E]' : 'text-slate-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      String(idx + 1).padStart(2, '0')
                    )}
                  </span>
                  <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors leading-snug min-w-0">
                    {getSubtopicTitle(item.title)}
                  </h2>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1E40AF] shrink-0 transition-colors" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
