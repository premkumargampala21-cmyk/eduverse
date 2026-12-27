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
import { EduAIAssistant } from '../components/EduAIAssistant';
import { MathFormula } from '../components/MathFormula';
import { MATH_DIAGRAM_CAPTIONS, MathTopicDiagram } from '../components/MathTopicDiagram';
import { SafeImage } from '../components/SafeImage';
import { SubtopicDiagram } from '../components/SubtopicDiagram';
import { ThreeViewer } from '../components/ThreeViewer';
import { TopicCardIllustration } from '../components/TopicCardIllustration';
import { TopicPartsSection } from '../components/TopicPartsSection';
import {
  getSubtopicById,
  type SubtopicSpec,
  type SubtopicVisual,
} from '../data/class10Subtopics';
import { getDefaultDimensions } from '../data/mathMeasurements';
import { getSem1TopicById, isSem1Class } from '../data/sem1Syllabus';
import { getTopicParts } from '../data/topicParts';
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
import { getMathVisualKey, isTrue3DMathTopic } from '../utils/mathTopicsMeta';

const SUBTOPIC_LESSON_CACHE = new Map<string, FiveCardLesson>();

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

function renderSingleSubtopicVisual(
  visual: SubtopicVisual,
  subtopic: SubtopicSpec
) {
  if (visual.kind === 'model-3d' && visual.modelType) {
    return (
      <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0">
        <div className="w-full p-2.5 bg-[#EDF1F8]">
          <ThreeViewer
            modelType={visual.modelType}
            title={subtopic.title}
            compact
          />
        </div>
        <figcaption className="relative z-10 px-4 py-3 text-xs font-medium text-slate-600 bg-white border-t border-slate-200 leading-relaxed">
          {visual.caption}
        </figcaption>
      </figure>
    );
  }

  if (visual.kind === 'photo' && visual.src) {
    return (
      <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0">
        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-50">
          <SafeImage
            src={visual.src}
            alt={visual.alt || visual.caption}
            className="w-full h-full object-contain bg-white"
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
      <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0">
        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-50">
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
    <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0">
      <div className="aspect-[16/9] w-full overflow-hidden bg-white">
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
  onAiUsed,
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
  const isSocial = subject === 'social-studies';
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

  const topicParts = useMemo(
    () => (isSocial ? [] : getTopicParts(progressKey, chapterId)),
    [isSocial, progressKey, chapterId]
  );

  const topicSummaryForApi = useMemo(() => {
    if (sem1Topic) {
      return `${sem1Topic.intro} ${sem1Topic.explanation.join(' ')} Example: ${sem1Topic.example} Real life: ${sem1Topic.realLife.join(' ')}`;
    }
    if (class10Sub) {
      const partText = topicParts.map((p) => `${p.name}: ${p.explanation}`).join('; ');
      return `${class10Sub.definition} Key concepts: ${class10Sub.keyConcepts
        .map((c) => `${c.name}: ${c.detail}`)
        .join(' ')} ${partText ? `Parts: ${partText}` : ''} ${class10Sub.howItWorks} Examples: ${class10Sub.examples.join(' ')}`;
    }
    return '';
  }, [class10Sub, sem1Topic, topicParts]);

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
      const raw = await res.text();
      let json: (BilingualLessonResponse & { error?: string }) | null = null;
      if (raw) {
        try {
          json = JSON.parse(raw) as BilingualLessonResponse & { error?: string };
        } catch {
          throw new Error('Could not load the lesson right now. Please try again.');
        }
      }
      if (!res.ok || !json?.lesson) {
        throw new Error(json?.error || 'Could not load the lesson right now.');
      }
      SUBTOPIC_LESSON_CACHE.set(cacheKey, json.lesson);
      setCachedLesson(json.lesson);
    } catch (err) {
      const isNetworkErr =
        err instanceof TypeError && /fetch|network/i.test(err.message);
      setLessonError(
        isNetworkErr
          ? 'Network error while loading explanation. Please check your connection and retry.'
          : err instanceof Error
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
    isMath && isTrue3DMathTopic(sem1Topic ? sem1Topic.id : progressKey, modelKey);
  const mathVisualKey = useMemo(
    () =>
      isMath
        ? getMathVisualKey({
            id: sem1Topic ? sem1Topic.id : progressKey,
            chapterId,
            title: englishTitle,
            modelType: modelKey,
          })
        : null,
    [isMath, sem1Topic, progressKey, chapterId, englishTitle, modelKey]
  );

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

  // Pick strictly ONE primary visual per topic (prioritizing topic-specific photo > illustration > diagram)
  const primaryClass10Visual = (() => {
    if (!class10Sub) return null;
    const valid = class10Sub.visuals.filter((v) => {
      if (v.kind === 'model-3d') {
        return isMath && isTrue3DMathTopic(progressKey, v.modelType);
      }
      return true;
    });
    return (
      valid.find((v) => v.kind === 'photo' && v.src) ??
      valid.find((v) => v.kind === 'illustration' && v.illustrationKind) ??
      valid[0] ??
      null
    );
  })();

  const importantTerms = (() => {
    if (class10Sub?.keyConcepts?.length) {
      return class10Sub.keyConcepts.slice(0, 6).map((c) => ({
        term: c.name,
        meaning: c.detail,
      }));
    }
    if (activeLesson?.card2.subtopics?.length) {
      return activeLesson.card2.subtopics.slice(0, 6).map((s) => ({
        term: s.name,
        meaning: s.explanation,
      }));
    }
    return labelsForVisual.slice(0, 6).map((l) => ({
      term: l.name,
      meaning: l.detail,
    }));
  })();

  const displayTitle =
    isTe && activeLesson?.topicName
      ? activeLesson.topicName
      : localizedTopicTitle;

  // Dynamic sequential section numbering
  // Mathematics order: 1 Title -> 2 Visual -> 3 Definition -> 4 Formula -> 5 Variables -> 6 Detailed -> 7 How It Works -> 8 Solved Example -> 9 Practical Application -> 10 AI Tutor
  let secNum = 2; // 1 = Topic Name, 2 = Single Topic Image
  const defNum = ++secNum;
  const hasMathVars =
    isMath && Boolean(activeLesson?.card1.symbolExplanations?.length);
  const formulaNum = hasFormula ? ++secNum : 0;
  const varsNum = hasMathVars ? ++secNum : 0;
  const termsNum = !isMath && importantTerms.length > 0 ? ++secNum : 0;
  const partsNum = !isMath && topicParts.length > 0 ? ++secNum : 0;
  const detailNum = ++secNum;
  const howNum = ++secNum;
  const examplesNum = ++secNum;
  const appsNum =
    isMath && activeLesson && activeLesson.card4.applications.length > 0 ? ++secNum : 0;
  const aiNum = ++secNum;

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

      <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* 1. TOPIC NAME */}
        <header className="px-6 sm:px-9 pt-7 pb-6 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#1E40AF] uppercase tracking-wider">
              {getClassLabel(classNumber)} · {subjectLabel} · {chapterLabel}
            </p>
            <h1 className="edu-topic-title font-display font-bold text-slate-900 tracking-tight">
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

        {/* 2. EXACTLY ONE RELEVANT EDUCATIONAL IMAGE */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? '2. సంబంధిత చిత్రం' : '2. Topic Visual'}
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
            <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0">
              <div className="w-full p-3 bg-[#EDF1F8]">
                <ThreeViewer
                  modelType={modelKey}
                  title={localizedTopicTitle}
                  dimensions={defaultDims?.dimensions}
                  unit={defaultDims?.unit}
                  compact
                />
              </div>
              <figcaption className="relative z-10 px-4 py-3 text-xs sm:text-sm font-medium text-slate-600 bg-white border-t border-slate-200 leading-relaxed">
                {isTe
                  ? `${localizedTopicTitle} — 360° తిప్పి కొలతలను గమనించండి.`
                  : `Interactive 3D model of ${localizedTopicTitle} — drag to rotate and zoom.`}
              </figcaption>
            </figure>
          ) : isMath && mathVisualKey ? (
            <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col m-0">
              <div className="aspect-[16/9] w-full overflow-hidden bg-white p-2 sm:p-4">
                <MathTopicDiagram visualKey={mathVisualKey} title={localizedTopicTitle} />
              </div>
              <figcaption className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-600 bg-slate-50 border-t border-slate-200 leading-relaxed">
                {MATH_DIAGRAM_CAPTIONS[mathVisualKey]}
              </figcaption>
            </figure>
          ) : sem1Topic?.photo ? (
            <figure className="rounded-xl overflow-hidden border border-slate-200 bg-white m-0">
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-50">
                <SafeImage
                  src={sem1Topic.photo}
                  alt={localizedTopicTitle}
                  className="w-full h-full object-contain bg-white"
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
              <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600 border-t border-slate-200">
                {isTe
                  ? `${localizedTopicTitle} — పాఠ్యాంశ చిత్రం.`
                  : localizedTopicTitle}
              </figcaption>
            </figure>
          ) : primaryClass10Visual && class10Sub ? (
            renderSingleSubtopicVisual(primaryClass10Visual, class10Sub)
          ) : (
            <TopicCardIllustration
              title={englishTitle}
              subject={subject}
              labels={labelsForVisual}
              variant="intro"
              topicId={progressKey}
              modelType={modelKey}
              showCaption
            />
          )}
        </section>

        {/* 3. DEFINITION */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe ? `${defNum}. నిర్వచనం` : `${defNum}. Definition`}
          </h2>
          {teluguWaitBlock ?? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-4">
              <p className="text-base text-slate-800 leading-relaxed">
                {activeLesson?.card1.definition ||
                  sem1Topic?.intro ||
                  class10Sub?.definition}
              </p>
            </div>
          )}
        </section>

        {/* MATH 4 & 5: FORMULA + VARIABLES (shown before Detailed Explanation for Mathematics) */}
        {isMath && formulaNum > 0 && rawFormula && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${formulaNum}. సూత్రం` : `${formulaNum}. Formula`}
            </h2>
            {teluguWaitBlock ?? (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#EFF6FF]/60 border border-blue-200/80 px-4 sm:px-6 py-4 text-[#1E40AF]">
                  <MathFormula expression={rawFormula} display />
                </div>
                {activeLesson?.card1.formulaNote && (
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {activeLesson.card1.formulaNote}
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        {isMath && varsNum > 0 && activeLesson && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${varsNum}. సూత్రం చరరాశుల వివరణ` : `${varsNum}. Explanation of Formula Variables`}
            </h2>
            {teluguWaitBlock ?? (
              <dl className="grid sm:grid-cols-2 gap-3 m-0">
                {activeLesson.card1.symbolExplanations.map((sym, idx) => (
                  <div
                    key={`${sym.symbol}-${idx}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3"
                  >
                    <span className="shrink-0 min-w-[2.25rem] px-2 py-1 rounded-md bg-white border border-slate-200 text-center text-[#1E40AF] font-semibold">
                      <MathFormula expression={sym.symbol} display={false} />
                    </span>
                    <dd className="text-sm text-slate-700 leading-relaxed m-0 min-w-0">
                      {sym.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        )}

        {/* 4. IMPORTANT TERMS */}
        {termsNum > 0 && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${termsNum}. ముఖ్యమైన పదాలు` : `${termsNum}. Important Terms`}
            </h2>
            {teluguWaitBlock ?? (
              <dl className="grid sm:grid-cols-2 gap-3 m-0">
                {importantTerms.map((item, idx) => (
                  <div
                    key={`${item.term}-${idx}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1"
                  >
                    <dt className="text-sm font-semibold text-[#1E40AF]">
                      {item.term}
                    </dt>
                    <dd className="text-sm text-slate-700 leading-relaxed m-0">
                      {item.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        )}

        {/* 5. PARTS AND THEIR FUNCTIONS (where applicable) */}
        {partsNum > 0 && (
          <TopicPartsSection
            sectionNumber={partsNum}
            parts={topicParts}
            isTe={isTe}
          />
        )}

        {/* Non-Math FORMULA (Science / other subjects keep existing order) */}
        {!isMath && formulaNum > 0 && rawFormula && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${formulaNum}. సూత్రం` : `${formulaNum}. Formula`}
            </h2>
            {teluguWaitBlock ?? (
              <div className="space-y-4">
                <div className="rounded-xl bg-slate-50/70 border border-slate-200 px-5 py-4 text-center text-[#1E40AF]">
                  <MathFormula expression={rawFormula} display />
                </div>

                {activeLesson && activeLesson.card1.symbolExplanations.length > 0 && (
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-700 list-none pl-0">
                    {activeLesson.card1.symbolExplanations.map((sym, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 border-b border-slate-100 pb-1.5"
                      >
                        <span className="font-semibold text-[#1E40AF] shrink-0">
                          <MathFormula expression={sym.symbol} display={false} />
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
            )}
          </section>
        )}

        {/* 7. DETAILED EXPLANATION */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-5">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe
              ? `${detailNum}. వివరణాత్మక పాఠం`
              : `${detailNum}. Detailed Explanation`}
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
              </div>
            ))}
        </section>

        {/* 8. HOW IT WORKS */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isSocial
              ? isTe
                ? `${howNum}. ముఖ్య ప్రక్రియ మరియు ప్రభావం`
                : `${howNum}. Key Process & Historical / Real-World Impact`
              : isTe
                ? `${howNum}. ఇది ఎలా పనిచేస్తుంది`
                : `${howNum}. How It Works`}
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

        {/* 8 / 9. EXAMPLES (Step-by-Step Solved Example for Mathematics) */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-5">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isMath
              ? isTe
                ? `${examplesNum}. దశలవారీ సాధించిన ఉదాహరణ`
                : `${examplesNum}. Step-by-Step Solved Example`
              : isTe
                ? `${examplesNum}. ఉదాహరణలు`
                : `${examplesNum}. Examples`}
          </h2>
          {teluguWaitBlock ??
            (activeLesson && (
              <div className="space-y-6">
                {activeLesson.card4.examples.length > 0 && (
                  <div className="space-y-4">
                    {activeLesson.card4.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#F0FDFA]/70 border border-teal-200/80 p-5 space-y-3"
                      >
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {ex.title}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                          {ex.problemOrContext}
                        </p>
                        <div className="text-sm sm:text-[15px] text-slate-700 leading-relaxed bg-white rounded-lg border border-slate-200 px-4 py-3 whitespace-pre-wrap overflow-x-auto">
                          {ex.stepsOrDetails}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {!isMath && activeLesson.card4.applications.length > 0 && (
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

        {/* 9. PRACTICAL APPLICATION (separate dedicated section for Mathematics) */}
        {isMath && appsNum > 0 && activeLesson && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${appsNum}. నిజ జీవిత అనువర్తనాలు` : `${appsNum}. Practical Applications`}
            </h2>
            {teluguWaitBlock ?? (
              <ul className="space-y-2.5 list-none pl-0">
                {activeLesson.card4.applications.map((app, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-md bg-[#F0FDFA] text-[#0F766E] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums border border-teal-200">
                      {idx + 1}
                    </span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* 10. ASK EDUVERSE AI – DOUBT CLARIFICATION (END OF EVERY TOPIC) */}
        <section className="px-6 sm:px-9 py-8 bg-slate-50/70 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe
                ? `${aiNum}. Ask EDUVERSE AI – సందేహ నివృత్తి`
                : `${aiNum}. Ask EDUVERSE AI – Doubt Clarification`}
            </h2>
            <p className="text-sm text-slate-600">
              {isTe
                ? 'ఈ పాఠంపై ఏవైనా సందేహాలు ఉంటే ప్రశ్న అడగండి, చిత్రాన్ని అప్‌లోడ్ చేయండి లేదా Ctrl + V తో పేస్ట్ చేయండి.'
                : 'Clarify any doubts after reading the lesson. Ask a follow-up question, upload a textbook photo, or paste a screenshot with Ctrl + V.'}
            </p>
          </div>
          <EduAIAssistant
            mode="topic-tutor"
            classBand={classBand}
            subject={subject}
            chapterTitle={chapter?.title}
            topicId={progressKey}
            topicTitle={englishTitle}
            topicSummary={topicSummaryForApi}
            language={lang}
            onOpenTopic={(id) =>
              onNavigate({ name: 'topic', classBand, classNumber, subject, topicId: id })
            }
            onAiUsed={onAiUsed ?? (() => {})}
          />
        </section>
      </article>
    </div>
  );
}
