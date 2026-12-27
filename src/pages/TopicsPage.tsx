import { ArrowRight, Box, Calculator, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getTopicsForClass } from '../data/topics';
import type {
  ClassBand,
  PageRoute,
  StudentProgress,
  SubjectId,
} from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

const MATH_3D_SHAPES = new Set([
  'cone',
  'cylinder',
  'sphere',
  'hemisphere',
  'cube',
  'cuboid',
  'prism',
  'pyramid',
]);

interface TopicsPageProps {
  classBand: ClassBand;
  classNumber?: number;
  subject: SubjectId | 'science';
  progress: StudentProgress;
  onNavigate: (route: PageRoute) => void;
  onAiUsed: () => void;
}

export function TopicsPage({
  classBand,
  classNumber,
  subject,
  progress,
  onNavigate,
}: TopicsPageProps) {
  const {
    language,
    t,
    getSubjectTitle,
    getSectionGroup,
    getTopicTitle,
    getClassLabel,
  } = useLanguage();
  const isTe = language === 'te';

  const isMath = subject === 'mathematics';
  const isPhysicalScience = subject === 'physical-science';
  const isBiology = subject === 'biology';
  const isSocial = subject === 'social-studies';

  const topics = getTopicsForClass(subject, classBand, classNumber);
  const pageTitle = getSubjectTitle(subject);
  const classLabel = getClassLabel(classNumber, classBand);
  const isClass10 = classNumber === 10;
  const isSem1 =
    classNumber === 6 ||
    classNumber === 7 ||
    classNumber === 8 ||
    classNumber === 9;
  const opensTopicList = isClass10 || isSem1;

  const groupedSections = (() => {
    if (isClass10 && !isMath && !isBiology) {
      const order = isPhysicalScience
        ? ['Physics', 'Chemistry']
        : ['Geography', 'History', 'Civics', 'Economics'];
      const map = new Map<string, typeof topics>();
      for (const key of order) map.set(key, []);
      for (const tp of topics) {
        const groupKey = tp.sectionGroup ?? tp.socialMeta?.strand;
        if (groupKey && map.has(groupKey)) {
          map.get(groupKey)!.push(tp);
        }
      }
      return order
        .map((label) => ({ label, items: map.get(label) ?? [] }))
        .filter((s) => s.items.length > 0);
    }

    if ((classNumber === 8 || classNumber === 9) && subject === 'science') {
      const order = ['Physical Science', 'Biological Science'];
      const map = new Map<string, typeof topics>();
      for (const key of order) map.set(key, []);
      for (const tp of topics) {
        const groupKey =
          tp.subject === 'biology' ? 'Biological Science' : 'Physical Science';
        map.get(groupKey)!.push(tp);
      }
      return order
        .map((label) => ({ label, items: map.get(label) ?? [] }))
        .filter((s) => s.items.length > 0);
    }

    if (classNumber === 9 && isSocial) {
      const order = ['Geography', 'History', 'Democratic Politics', 'Economics'];
      const map = new Map<string, typeof topics>();
      for (const key of order) map.set(key, []);
      for (const tp of topics) {
        const groupKey = tp.sectionGroup ?? tp.socialMeta?.strand;
        if (groupKey && map.has(groupKey)) {
          map.get(groupKey)!.push(tp);
        }
      }
      return order
        .map((label) => ({ label, items: map.get(label) ?? [] }))
        .filter((s) => s.items.length > 0);
    }

    return null;
  })();

  const openChapter = (topic: (typeof topics)[number]) => {
    if (opensTopicList && classNumber) {
      onNavigate({
        name: 'class10-subtopics',
        classBand,
        classNumber,
        subject: topic.subject,
        chapterId: topic.id,
      });
      return;
    }
    onNavigate({
      name: 'topic',
      classBand,
      classNumber,
      subject: topic.subject,
      topicId: topic.id,
    });
  };

  const handleBack = () => {
    if (isClass10 && (isPhysicalScience || isBiology)) {
      onNavigate({
        name: 'class10-science-branches',
        classBand,
        classNumber: 10,
      });
      return;
    }
    onNavigate({ name: 'subjects', classBand, classNumber });
  };

  const breadcrumbItems = [
    { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
    {
      label: classLabel,
      onClick: () => onNavigate({ name: 'subjects', classBand, classNumber }),
    },
    ...(isClass10 && (isPhysicalScience || isBiology)
      ? [
          {
            label: getSubjectTitle('science'),
            onClick: () =>
              onNavigate({
                name: 'class10-science-branches',
                classBand,
                classNumber: 10,
              }),
          },
        ]
      : []),
    { label: pageTitle },
  ];

  const renderRow = (topic: (typeof topics)[number], idx: number) => {
    const completed = progress.completedTopics.includes(topic.id);
    const localizedTitle = getTopicTitle(topic.title);
    const has3D = isMath && MATH_3D_SHAPES.has(topic.modelType);

    return (
      <div
        key={topic.id}
        className="px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
      >
        <button
          type="button"
          onClick={() => openChapter(topic)}
          className="flex items-start gap-4 text-left flex-1 min-w-[200px] group cursor-pointer"
        >
          <span className="font-mono text-xs text-slate-400 pt-1 w-6 shrink-0 tabular-nums">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <div className="space-y-0.5 min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
              {localizedTitle}
            </h3>
            {isSocial && !opensTopicList && language === 'en' && (
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                {topic.shortDesc}
              </p>
            )}
          </div>
        </button>

        <div className="flex items-center gap-4 shrink-0">
          {!isClass10 && completed && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t.done}
            </span>
          )}
          {has3D && (
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'visual-3d', shape: topic.modelType })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
            >
              <Box className="w-3.5 h-3.5" />
              <span>{isTe ? '3D మోడల్' : '3D Model'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => openChapter(topic)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
          >
            <span>
              {isClass10 ? t.viewSubtopics : isSem1 ? t.viewTopics : t.openTopic}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={breadcrumbItems}
          onBack={handleBack}
          backLabel={
            isClass10 && (isPhysicalScience || isBiology)
              ? t.backToScience
              : t.backToSubjects
          }
        />

        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {pageTitle}
            </h1>
            <p className="text-sm text-slate-600">{classLabel}</p>
          </div>

          {isMath && (
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'math-hub', classNumber: classNumber ?? 10 })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EFF6FF] text-[#1E40AF] hover:bg-blue-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>
                {isTe ? 'గణిత AI & శోధన తెరవండి' : 'Search & Ask Math AI'}
              </span>
            </button>
          )}
        </div>
      </div>

      {groupedSections ? (
        <div className="space-y-10">
          {groupedSections.map((section) => (
            <section key={section.label} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {getSectionGroup(section.label)}
              </h2>
              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                {section.items.map((tp, idx) => renderRow(tp, idx))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {topics.map((tp, idx) => renderRow(tp, idx))}
        </div>
      )}
    </div>
  );
}
