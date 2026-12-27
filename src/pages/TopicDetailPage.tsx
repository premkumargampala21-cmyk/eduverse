import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LabeledVisualExplorer } from '../components/LabeledVisualExplorer';
import { SafeImage } from '../components/SafeImage';
import { ThreeViewer } from '../components/ThreeViewer';
import { TopicAspectVisual } from '../components/TopicAspectVisual';
import { TopicCardIllustration } from '../components/TopicCardIllustration';
import { getDefaultDimensions } from '../data/mathMeasurements';
import { getSecondaryTopicVisuals } from '../data/topicGallery';
import { TOPICS_BY_SUBJECT, getTopicById } from '../data/topics';
import type {
  BilingualLessonResponse,
  ClassBand,
  FiveCardLesson,
  PageRoute,
  StudentProgress,
  SubjectId,
} from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { buildBaselineFiveCardFromTopic } from '../utils/fiveCardContent';

const TOPIC_LESSON_CACHE = new Map<string, FiveCardLesson>();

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

interface TopicDetailPageProps {
  classBand: ClassBand;
  classNumber?: number;
  subject: SubjectId;
  topicId: string;
  progress?: StudentProgress;
  onToggleComplete?: (topicId: string) => void;
  onSetLastCard?: (topicId: string, cardIndex: number) => void;
  onMarkViewed: (
    topicId: string,
    subject: SubjectId,
    classBand: ClassBand,
    classNumber?: number
  ) => void;
  onAiUsed?: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function TopicDetailPage({
  classBand,
  classNumber,
  subject,
  topicId,
  onMarkViewed,
  onNavigate,
}: TopicDetailPageProps) {
  const {
    language,
    setLanguage,
    t,
    getSubjectTitle,
    getTopicTitle,
    getClassLabel,
  } = useLanguage();
  const isTe = language === 'te';
  const topic = getTopicById(topicId) ?? TOPICS_BY_SUBJECT[subject][0];
  const localizedTitle = getTopicTitle(topic.title);
  const isMath = topic.subject === 'mathematics';
  const isSocial = topic.subject === 'social-studies';
  const has3DVisual = isMath && VISUAL_3D_SHAPES.has(topic.modelType);

  const backSubject: SubjectId | 'science' =
    classNumber === 10
      ? topic.subject
      : topic.subject === 'biology' || topic.subject === 'physical-science'
        ? 'science'
        : topic.subject;
  const backLabel = getSubjectTitle(backSubject);
  const classLabel = getClassLabel(classNumber, classBand);

  const [cachedLesson, setCachedLesson] = useState<FiveCardLesson | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(false);
  const [lessonError, setLessonError] = useState('');

  const cacheKey = `${topic.id}-${classBand}-${classNumber ?? 'band'}-${language}`;

  const baselineEnglish = useMemo(
    () => buildBaselineFiveCardFromTopic(topic, classBand),
    [topic, classBand]
  );

  const fetchLesson = async (force = false) => {
    if (!force && TOPIC_LESSON_CACHE.has(cacheKey)) {
      setCachedLesson(TOPIC_LESSON_CACHE.get(cacheKey)!);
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
          topicTitle: topic.title,
          subject: topic.subject,
          classBand,
          classNumber,
          language,
          formulaText: topic.formulas[0]?.expression || '',
          topicSummary: `${topic.definition} Key details: ${topic.classNotes[classBand] || ''} Properties: ${topic.properties.slice(0, 5).join(' ')} Examples: ${topic.examples.map((e) => `${e.title}: ${e.problem}`).slice(0, 2).join(' ')}`,
        }),
      });
      const json = (await res.json()) as BilingualLessonResponse & { error?: string };
      if (!res.ok || !json?.lesson) {
        throw new Error(json?.error || 'Could not load the lesson right now.');
      }
      TOPIC_LESSON_CACHE.set(cacheKey, json.lesson);
      setCachedLesson(json.lesson);
    } catch (err) {
      setLessonError(
        err instanceof Error
          ? err.message
          : 'Failed to load explanation. Please retry.'
      );
    } finally {
      setLoadingLesson(false);
    }
  };

  useEffect(() => {
    const hit = TOPIC_LESSON_CACHE.get(cacheKey) ?? null;
    setCachedLesson(hit);
    setLessonError('');
    if (language === 'te' && !hit) {
      void fetchLesson(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  const defaultDims = useMemo(
    () => (has3DVisual ? getDefaultDimensions(topic.modelType) : null),
    [has3DVisual, topic.modelType]
  );

  const secondaryVisuals = useMemo(
    () => getSecondaryTopicVisuals(topic),
    [topic]
  );

  useEffect(() => {
    onMarkViewed(topic.id, topic.subject, classBand, classNumber);
  }, [topic.id, topic.subject, classBand, classNumber, onMarkViewed]);

  const activeLesson: FiveCardLesson | null = isTe
    ? cachedLesson
    : cachedLesson ?? baselineEnglish;

  const isLoadingTe = isTe && loadingLesson && !cachedLesson;
  const hasFormulas = topic.formulas.length > 0;

  const partLabels = (topic.recommendedParts ?? []).map((p) => ({
    name: p.name,
    detail: p.info,
  }));

  const displayTitle =
    isTe && activeLesson?.topicName ? activeLesson.topicName : localizedTitle;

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
            label: classLabel,
            onClick: () =>
              onNavigate({ name: 'subjects', classBand, classNumber }),
          },
          {
            label: backLabel,
            onClick: () =>
              onNavigate({
                name: 'topics',
                classBand,
                classNumber,
                subject: backSubject,
              }),
          },
          { label: displayTitle },
        ]}
        onBack={() =>
          onNavigate({
            name: 'topics',
            classBand,
            classNumber,
            subject: backSubject,
          })
        }
        backLabel={backLabel}
      />

      {/* Clean Textbook Reading Surface — Exact 7 Sections */}
      <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* 1. TOPIC NAME */}
        <header className="px-6 sm:px-9 pt-7 pb-6 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#1E40AF] uppercase tracking-wider">
              {classLabel} · {getSubjectTitle(topic.subject)}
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
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('te')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  language === 'te'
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
            {has3DVisual && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ name: 'visual-3d', shape: topic.modelType })
                }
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

          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#EDF1F8]">
              {has3DVisual ? (
                <div className="p-2 sm:p-3">
                  <ThreeViewer
                    modelType={topic.modelType}
                    title={localizedTitle}
                    hint={t.visualsCaptionDrag}
                    dimensions={defaultDims?.dimensions}
                    unit={defaultDims?.unit}
                  />
                </div>
              ) : (
                <div className="bg-white">
                  <LabeledVisualExplorer
                    topic={topic}
                    aspectClass={
                      isSocial
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3] sm:aspect-[16/10]'
                    }
                  />
                </div>
              )}
            </div>

            {secondaryVisuals.length > 0 && (
              <div
                className={`grid gap-4 ${
                  secondaryVisuals.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {secondaryVisuals.slice(0, 2).map((item) => (
                  <figure
                    key={item.id}
                    className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-50">
                      {item.kind === 'photo' && item.src ? (
                        <SafeImage
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover"
                          fallbackTitle={localizedTitle}
                          fallbackNode={
                            <TopicCardIllustration
                              title={topic.title}
                              subject={topic.subject}
                              labels={partLabels}
                              variant="thumb"
                              topicId={topic.id}
                              modelType={topic.modelType}
                            />
                          }
                        />
                      ) : (
                        <TopicAspectVisual item={item} topic={topic} />
                      )}
                    </div>
                    <figcaption className="px-3.5 py-2.5 text-xs font-medium text-slate-600 border-t border-slate-200">
                      {isTe ? item.captionTe : item.captionEn}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. DEFINITION */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe ? '3. నిర్వచనం' : '3. Definition'}
          </h2>
          {teluguWaitBlock ?? (
            <p className="border-l-4 border-[#0F766E] pl-4 py-1 text-base text-slate-800 leading-relaxed">
              {activeLesson?.card1.definition || topic.definition}
            </p>
          )}
        </section>

        {/* 4. FORMULA (when applicable) / KEY RULE */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {hasFormulas
              ? isTe
                ? '4. సూత్రం'
                : '4. Formula'
              : isTe
                ? '4. ముఖ్య నియమం మరియు భావన'
                : '4. Key Rule & Concept'}
          </h2>

          {teluguWaitBlock ??
            (hasFormulas ? (
              <div className="space-y-4">
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70">
                  {topic.formulas.map((f, idx) => (
                    <div key={idx} className="p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800">
                          {f.label}
                        </p>
                        <p className="edu-formula text-base sm:text-lg font-semibold text-[#1E40AF] bg-white border border-slate-200 rounded-lg px-3.5 py-1.5">
                          {f.expression}
                        </p>
                      </div>
                      {f.variables.length > 0 && (
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-700 list-none pl-0 pt-2 border-t border-slate-200/80">
                          {f.variables.map((v, vi) => (
                            <li key={vi} className="flex items-start gap-2">
                              <span className="font-mono font-semibold text-[#1E40AF] shrink-0">
                                {v.symbol}
                              </span>
                              <span className="text-slate-500">—</span>
                              <span className="leading-snug">{v.meaning}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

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
                  {activeLesson?.card1.formulaNote || topic.definition}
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
                        <div key={`${sub.name}-${idx}`} className="py-3.5 space-y-1">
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
