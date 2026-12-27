import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Class10Illustration } from '../components/Class10Illustration';
import { SafeImage } from '../components/SafeImage';
import { SubtopicDiagram } from '../components/SubtopicDiagram';
import { ThreeViewer } from '../components/ThreeViewer';
import { TopicCardIllustration } from '../components/TopicCardIllustration';
import {
  getSubtopicById,
  type SubtopicSpec,
  type SubtopicVisual,
} from '../data/class10Subtopics';
import { getDefaultDimensions } from '../data/mathMeasurements';
import { getSem1TopicById, isSem1Class } from '../data/sem1Syllabus';
import { getTopicById } from '../data/topics';
import type {
  BilingualLessonResponse,
  ClassBand,
  FiveCardLesson,
  PageRoute,
  StudentProgress,
  SubjectId,
} from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  buildBaselineFiveCardFromClass10,
  buildBaselineFiveCardFromSem1,
} from '../utils/fiveCardContent';

const SUBTOPIC_LESSON_CACHE = new Map<string, FiveCardLesson>();

const VISUAL_3D_SHAPES = new Set([
  'cone',
  'cylinder',
  'sphere',
  'hemisphere',
  'cube',
  'cuboid',
  'prism',
  'pyramid',
]);

interface Class10SubtopicPageProps {
  classBand: ClassBand;
  classNumber: number;
  subject: SubjectId;
  chapterId: string;
  subtopicId: string;
  progress?: StudentProgress;
  onToggleComplete?: (topicKey: string) => void;
  onSetLastCard?: (topicKey: string, cardIndex: number) => void;
  onMarkViewed: (
    topicId: string,
    subject: SubjectId,
    classBand: ClassBand,
    classNumber?: number
  ) => void;
  onAiUsed?: () => void;
  onNavigate: (route: PageRoute) => void;
}

function renderSubtopicVisual(
  visual: SubtopicVisual,
  subtopic: SubtopicSpec,
  idx: number
) {
  if (visual.kind === 'model-3d' && visual.modelType) {
    return (
      <figure
        key={`${subtopic.id}-vis-${idx}`}
        className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0"
      >
        <div className="h-72 sm:h-80 w-full bg-[#EDF1F8]">
          <ThreeViewer
            modelType={visual.modelType}
            title={subtopic.title}
            hint="Drag to rotate · Scroll to zoom"
            compact
          />
        </div>
        <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600 bg-white border-t border-slate-200">
          {visual.caption}
        </figcaption>
      </figure>
    );
  }

  if (visual.kind === 'photo' && visual.src) {
    return (
      <figure
        key={`${subtopic.id}-vis-${idx}`}
        className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <SafeImage
            src={visual.src}
            alt={visual.alt || visual.caption}
            className="w-full h-full object-cover"
            fallbackTitle={subtopic.title}
            fallbackNode={
              <SubtopicDiagram subtopic={subtopic} kind="concept-grid" />
            }
          />
        </div>
        <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600 bg-white border-t border-slate-200">
          {visual.caption}
        </figcaption>
      </figure>
    );
  }

  if (visual.kind === 'illustration' && visual.illustrationKind) {
    return (
      <figure
        key={`${subtopic.id}-vis-${idx}`}
        className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-slate-50">
          <Class10Illustration
            kind={visual.illustrationKind}
            alt={visual.alt || visual.caption}
          />
        </div>
        <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600 bg-white border-t border-slate-200">
          {visual.caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      key={`${subtopic.id}-vis-${idx}`}
      className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-white">
        <SubtopicDiagram subtopic={subtopic} kind={visual.kind} />
      </div>
      <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600 bg-white border-t border-slate-200">
        {visual.caption}
      </figcaption>
    </figure>
  );
}

export function Class10SubtopicPage({
  classBand,
  classNumber,
  subject,
  chapterId,
  subtopicId,
  onMarkViewed,
  onNavigate,
}: Class10SubtopicPageProps) {
  const sem1Mode = isSem1Class(classNumber);
  const chapter = getTopicById(chapterId);
  const sem1Topic = sem1Mode ? getSem1TopicById(chapterId, subtopicId) : undefined;
  const class10Sub = !sem1Mode ? getSubtopicById(chapterId, subtopicId) : undefined;

  const {
    language: lang,
    setLanguage: setLang,
    t,
    getSubjectTitle,
    getTopicTitle,
    getSubtopicTitle,
    getClassLabel,
  } = useLanguage();
  const isTe = lang === 'te';

  const [cachedLesson, setCachedLesson] = useState<FiveCardLesson | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(false);
  const [lessonError, setLessonError] = useState('');

  const isMath = subject === 'mathematics';
  const subjectLabel = getSubjectTitle(subject);
  const chapterLabel = chapter ? getTopicTitle(chapter.title) : '';

  const englishTitle = sem1Topic?.title ?? class10Sub?.title ?? '';
  const localizedTopicTitle = englishTitle ? getSubtopicTitle(englishTitle) : '';
  const progressKey = sem1Topic ? sem1Topic.id : `${chapterId}--${subtopicId}`;

  useEffect(() => {
    if (chapter) {
      onMarkViewed(chapter.id, chapter.subject, classBand, classNumber);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId, subtopicId]);

  const cacheKey = `${chapterId}-${subtopicId}-c${classNumber}-${lang}`;
  const rawFormula =
    (sem1Topic ? sem1Topic.formula : class10Sub?.formula) ?? undefined;
  const hasFormula = Boolean(rawFormula && rawFormula.trim());

  const topicSummaryForApi = useMemo(() => {
    if (sem1Topic) {
      return `${sem1Topic.intro} ${sem1Topic.explanation.join(' ')} Example: ${sem1Topic.example} Real life: ${sem1Topic.realLife.join(' ')}`;
    }
    if (class10Sub) {
      return `${class10Sub.definition} Key concepts: ${class10Sub.keyConcepts
        .map((c) => `${c.name}: ${c.detail}`)
        .join(' ')} ${class10Sub.howItWorks} Examples: ${class10Sub.examples.join(' ')}`;
    }
    return '';
  }, [class10Sub, sem1Topic]);

  const fetchLesson = async (force = false) => {
    if (!englishTitle) return;
    if (!force && SUBTOPIC_LESSON_CACHE.has(cacheKey)) {
      setCachedLesson(SUBTOPIC_LESSON_CACHE.get(cacheKey)!);
      setLessonError('');
      return;
    }
    setLoadingLesson(true);
    setLessonError('');
    try {
      const res = await fetch('/api/ai/bilingual-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicTitle: `${englishTitle} (${chapter?.title ?? ''})`,
          subject,
          classBand,
          classNumber,
          language: lang,
          formulaText: rawFormula || '',
          topicSummary: topicSummaryForApi,
        }),
      });
      const json = (await res.json()) as BilingualLessonResponse & { error?: string };
      if (!res.ok || !json?.lesson) {
        throw new Error(json?.error || 'Could not load the lesson right now.');
      }
      SUBTOPIC_LESSON_CACHE.set(cacheKey, json.lesson);
      setCachedLesson(json.lesson);
    } catch (err) {
      setLessonError(
        err instanceof Error
          ? err.message
          : 'Could not load explanation. Please retry.'
      );
    } finally {
      setLoadingLesson(false);
    }
  };

  useEffect(() => {
    const hit = SUBTOPIC_LESSON_CACHE.get(cacheKey) ?? null;
    setCachedLesson(hit);
    setLessonError('');
    if (lang === 'te' && !hit) {
      void fetchLesson(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  const baselineLesson = useMemo<FiveCardLesson | null>(() => {
    if (sem1Topic) return buildBaselineFiveCardFromSem1(sem1Topic);
    if (class10Sub) return buildBaselineFiveCardFromClass10(class10Sub, subject);
    return null;
  }, [class10Sub, sem1Topic, subject]);

  const modelKey = sem1Topic?.modelType ?? chapter?.modelType;
  const showMath3DInVisual =
    isMath && Boolean(modelKey && VISUAL_3D_SHAPES.has(modelKey));

  const defaultDims = useMemo(() => {
    if (showMath3DInVisual && modelKey) {
      return getDefaultDimensions(modelKey);
    }
    return null;
  }, [modelKey, showMath3DInVisual]);

  const activeLesson: FiveCardLesson | null = isTe
    ? cachedLesson
    : cachedLesson ?? baselineLesson;

  if (!baselineLesson || (!sem1Topic && !class10Sub)) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center space-y-4">
        <p className="font-display text-xl font-semibold text-slate-900">
          {t.subtopicNotFound}
        </p>
        <button
          type="button"
          onClick={() =>
            onNavigate({
              name: 'class10-subtopics',
              classBand,
              classNumber,
              subject,
              chapterId,
            })
          }
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backToSubtopics}</span>
        </button>
      </div>
    );
  }

  const isLoadingTe = isTe && loadingLesson && !cachedLesson;

  const labelsForVisual = sem1Topic
    ? sem1Topic.visualLabels
    : (class10Sub?.keyConcepts ?? []).map((c) => ({
        name: c.name,
        detail: c.detail,
      }));

  // Avoid showing random 3D models on non-3D topics
  const uniqueClass10Visuals = (() => {
    if (!class10Sub) return [];
    const seen = new Set<string>();
    return class10Sub.visuals.filter((v) => {
      if (v.kind === 'model-3d') {
        return isMath && Boolean(v.modelType && VISUAL_3D_SHAPES.has(v.modelType));
      }
      if (v.kind === 'photo' && v.src) {
        if (seen.has(v.src)) return false;
        seen.add(v.src);
      }
      return true;
    });
  })();

  const displayTitle =
    isTe && activeLesson?.topicName
      ? activeLesson.topicName
      : localizedTopicTitle;

  const teluguWaitBlock = isLoadingTe ? (
    <div className="py-6 flex items-center gap-3 text-slate-600">
      <Loader2 className="w-4 h-4 animate-spin text-[#1E40AF] shrink-0" />
      <p className="text-sm font-medium">{t.loadingExplanation}</p>
    </div>
  ) : isTe && !activeLesson ? (
    <div className="py-4 space-y-3">
      <p className="text-sm text-rose-700 font-medium">
        {lessonError || 'తెలుగు వివరణ పొందడంలో సమస్య వచ్చింది.'}
      </p>
      <button
        type="button"
        onClick={() => void fetchLesson(true)}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold transition-colors cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>{t.retry}</span>
      </button>
    </div>
  ) : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Breadcrumbs + Back Navigation */}
      <Breadcrumbs
        items={[
          { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
          {
            label: getClassLabel(classNumber),
            onClick: () =>
              onNavigate({ name: 'subjects', classBand, classNumber }),
          },
          {
            label: subjectLabel,
            onClick: () =>
              onNavigate({
                name: 'topics',
                classBand,
                classNumber,
                subject,
              }),
          },
          {
            label: chapterLabel,
            onClick: () =>
              onNavigate({
                name: 'class10-subtopics',
                classBand,
                classNumber,
                subject,
                chapterId,
              }),
          },
          { label: displayTitle },
        ]}
        onBack={() =>
          onNavigate({
            name: 'class10-subtopics',
            classBand,
            classNumber,
            subject,
            chapterId,
          })
        }
        backLabel={chapterLabel || t.backToSubtopics}
      />

      {/* Clean Textbook Reading Surface — Exact 7 Sections */}
      <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* 1. TOPIC NAME */}
        <header className="px-6 sm:px-9 pt-7 pb-6 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#1E40AF] uppercase tracking-wider">
              {getClassLabel(classNumber)} · {subjectLabel} · {chapterLabel}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              {displayTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200"
              role="group"
              aria-label={t.explanationLanguage}
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('te')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  lang === 'te'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                తెలుగు
              </button>
            </div>
            {loadingLesson && (
              <Loader2
                className="w-4 h-4 animate-spin text-[#1E40AF]"
                aria-label={t.loadingExplanation}
              />
            )}
          </div>
        </header>

        {/* 2. RELEVANT TOPIC IMAGE */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? '2. సంబంధిత చిత్రం' : '2. Relevant Topic Image'}
            </h2>
            {showMath3DInVisual && modelKey && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'visual-3d', shape: modelKey })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
              >
                <Box className="w-3.5 h-3.5" />
                <span>
                  {isTe ? 'పూర్తి 3D వీక్షణ తెరవండి' : 'Open full 3D view'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {showMath3DInVisual && modelKey ? (
            <div className="grid sm:grid-cols-2 gap-4 items-start">
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white m-0">
                <div className="h-64 sm:h-72 w-full bg-[#EDF1F8]">
                  <ThreeViewer
                    modelType={modelKey}
                    title={localizedTopicTitle}
                    hint={t.visualsCaptionDrag}
                    dimensions={defaultDims?.dimensions}
                    unit={defaultDims?.unit}
                    compact
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-slate-600 border-t border-slate-200">
                  {isTe
                    ? `${localizedTopicTitle} — 360° తిప్పి కొలతలను గమనించండి.`
                    : `Interactive 3D model of ${localizedTopicTitle} — drag to rotate and zoom.`}
                </figcaption>
              </figure>
              <TopicCardIllustration
                title={englishTitle}
                subject={subject}
                labels={labelsForVisual}
                variant="diagram"
                topicId={progressKey}
                modelType={modelKey}
                showCaption
              />
            </div>
          ) : sem1Topic?.photo ? (
            <div className="grid sm:grid-cols-2 gap-4 items-start">
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white m-0">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={sem1Topic.photo}
                    alt={localizedTopicTitle}
                    className="w-full h-full object-cover"
                    fallbackTitle={localizedTopicTitle}
                    fallbackNode={
                      <TopicCardIllustration
                        title={englishTitle}
                        subject={subject}
                        labels={labelsForVisual}
                        variant="thumb"
                        topicId={progressKey}
                        modelType={modelKey}
                      />
                    }
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-slate-600 border-t border-slate-200">
                  {isTe
                    ? `${localizedTopicTitle} — పాఠ్యాంశ చిత్రం.`
                    : `Topic visual illustrating ${localizedTopicTitle}.`}
                </figcaption>
              </figure>
              <TopicCardIllustration
                title={englishTitle}
                subject={subject}
                labels={labelsForVisual}
                variant="diagram"
                topicId={progressKey}
                modelType={modelKey}
                showCaption
              />
            </div>
          ) : uniqueClass10Visuals.length > 0 && class10Sub ? (
            <div
              className={`grid gap-4 ${
                uniqueClass10Visuals.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {uniqueClass10Visuals
                .slice(0, 2)
                .map((v, i) => renderSubtopicVisual(v, class10Sub, i))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              <TopicCardIllustration
                title={englishTitle}
                subject={subject}
                labels={labelsForVisual}
                variant="intro"
                topicId={progressKey}
                modelType={modelKey}
                showCaption
              />
              <TopicCardIllustration
                title={englishTitle}
                subject={subject}
                labels={labelsForVisual}
                variant="diagram"
                topicId={progressKey}
                modelType={modelKey}
                showCaption
              />
            </div>
          )}
        </section>

        {/* 3. DEFINITION */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe ? '3. నిర్వచనం' : '3. Definition'}
          </h2>
          {teluguWaitBlock ?? (
            <p className="border-l-4 border-[#0F766E] pl-4 py-1 text-base text-slate-800 leading-relaxed">
              {activeLesson?.card1.definition ||
                sem1Topic?.intro ||
                class10Sub?.definition}
            </p>
          )}
        </section>

        {/* 4. FORMULA (when applicable) / KEY RULE */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {hasFormula
              ? isTe
                ? '4. సూత్రం'
                : '4. Formula'
              : isTe
                ? '4. ముఖ్య నియమం మరియు భావన'
                : '4. Key Rule & Concept'}
          </h2>

          {teluguWaitBlock ??
            (hasFormula ? (
              <div className="space-y-4">
                <div className="rounded-xl bg-slate-50/70 border border-slate-200 px-5 py-4 text-center">
                  <p className="edu-formula text-lg sm:text-xl font-semibold text-[#1E40AF]">
                    {rawFormula}
                  </p>
                </div>

                {activeLesson && activeLesson.card1.symbolExplanations.length > 0 && (
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-700 list-none pl-0">
                    {activeLesson.card1.symbolExplanations.map((sym, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 border-b border-slate-100 pb-1.5"
                      >
                        <span className="font-mono font-semibold text-[#1E40AF] shrink-0">
                          {sym.symbol}
                        </span>
                        <span className="text-slate-500">—</span>
                        <span className="leading-snug">{sym.meaning}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeLesson?.card1.formulaNote && (
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeLesson.card1.formulaNote}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-2.5 bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {isTe
                    ? 'ఈ అంశానికి గణిత సూత్రం లేదు — ముఖ్య భావన:'
                    : 'No mathematical formula applies — key principle:'}
                </p>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {activeLesson?.card1.formulaNote ||
                    sem1Topic?.relationSummary ||
                    class10Sub?.definition}
                </p>
              </div>
            ))}
        </section>

        {/* 5. DETAILED EXPLANATION */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-5">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe ? '5. వివరణాత్మక పాఠం' : '5. Detailed Explanation'}
          </h2>

          {teluguWaitBlock ??
            (activeLesson && (
              <div className="space-y-5 text-base text-slate-700 leading-relaxed">
                <p>{activeLesson.card2.overview}</p>

                {activeLesson.card2.whyWeStudy && (
                  <p>
                    <strong className="font-semibold text-slate-900">
                      {t.whyWeStudyLabel}:{' '}
                    </strong>
                    {activeLesson.card2.whyWeStudy}
                  </p>
                )}

                {activeLesson.card2.keyCharacteristics.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {t.keyCharacteristicsLabel}
                    </h3>
                    <ul className="space-y-2 list-none pl-0">
                      {activeLesson.card2.keyCharacteristics.map((char, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                        >
                          <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#1E40AF] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span>{char}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeLesson.card2.subtopics.length > 0 && (
                  <div className="space-y-3 pt-1">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {t.subtopicsLabel}
                    </h3>
                    <dl className="divide-y divide-slate-200 border-t border-b border-slate-200">
                      {activeLesson.card2.subtopics.map((sub, idx) => (
                        <div
                          key={`${sub.name}-${idx}`}
                          className="py-3.5 space-y-1"
                        >
                          <dt className="text-sm font-semibold text-slate-900">
                            {sub.name}
                          </dt>
                          <dd className="text-sm sm:text-[15px] text-slate-700 leading-relaxed m-0">
                            {sub.explanation}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            ))}
        </section>

        {/* 6. HOW IT WORKS */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe ? '6. ఇది ఎలా పనిచేస్తుంది' : '6. How It Works'}
          </h2>

          {teluguWaitBlock ??
            (activeLesson && (
              <div className="space-y-4">
                <p className="text-base text-slate-700 leading-relaxed">
                  {activeLesson.card3.howItWorksOverview}
                </p>

                {activeLesson.card3.processSteps.length > 0 && (
                  <ol className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden list-none pl-0">
                    {activeLesson.card3.processSteps.map((step, idx) => (
                      <li
                        key={idx}
                        className="p-4 flex items-start gap-3.5 bg-white"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#1E40AF] text-white font-display font-semibold text-xs flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900">
                            {step.stepTitle}
                          </p>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {step.explanation}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
        </section>

        {/* 7. STEP-BY-STEP EXPLANATION WITH EXAMPLES */}
        <section className="px-6 sm:px-9 py-7 space-y-5">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe
              ? '7. ఉదాహరణలతో దశలవారీ వివరణ'
              : '7. Step-by-Step Explanation with Examples'}
          </h2>

          {teluguWaitBlock ??
            (activeLesson && (
              <div className="space-y-6">
                {activeLesson.card4.examples.length > 0 && (
                  <div className="space-y-4">
                    {activeLesson.card4.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#F0FDFA]/70 border border-teal-200/80 p-5 space-y-2.5"
                      >
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {ex.title}
                        </h3>
                        <p className="text-sm font-medium text-slate-800 leading-relaxed">
                          {ex.problemOrContext}
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed bg-white rounded-lg border border-slate-200 px-4 py-3">
                          {ex.stepsOrDetails}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeLesson.card4.applications.length > 0 && (
                  <div className="space-y-2.5 pt-2 border-t border-slate-200">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {t.applicationsSectionLabel}
                    </h3>
                    <ul className="space-y-2 list-none pl-0">
                      {activeLesson.card4.applications.map((app, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#F0FDFA] text-[#0F766E] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums border border-teal-200">
                            {idx + 1}
                          </span>
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
        </section>
      </article>
    </div>
  );
}
