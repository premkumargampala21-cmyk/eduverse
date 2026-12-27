import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EduAIAssistant } from '../components/EduAIAssistant';
import { LabeledVisualExplorer } from '../components/LabeledVisualExplorer';
import { MathFormula } from '../components/MathFormula';
import { MATH_DIAGRAM_CAPTIONS, MathTopicDiagram } from '../components/MathTopicDiagram';
import { ThreeViewer } from '../components/ThreeViewer';
import { TopicPartsSection } from '../components/TopicPartsSection';
import { getDefaultDimensions } from '../data/mathMeasurements';
import { getTopicParts } from '../data/topicParts';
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
import { getMathVisualKey, isTrue3DMathTopic } from '../utils/mathTopicsMeta';

const TOPIC_LESSON_CACHE = new Map<string, FiveCardLesson>();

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
  onAiUsed,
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
  const has3DVisual = isMath && isTrue3DMathTopic(topic.id, topic.modelType);
  const mathVisualKey = useMemo(
    () =>
      isMath
        ? getMathVisualKey({
            id: topic.id,
            title: topic.title,
            modelType: topic.modelType,
          })
        : null,
    [isMath, topic.id, topic.title, topic.modelType]
  );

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
      TOPIC_LESSON_CACHE.set(cacheKey, json.lesson);
      setCachedLesson(json.lesson);
    } catch (err) {
      const isNetworkErr =
        err instanceof TypeError && /fetch|network/i.test(err.message);
      setLessonError(
        isNetworkErr
          ? 'Network error while loading explanation. Please check your connection and retry.'
          : err instanceof Error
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

  // Labelled parts only for Science/applicable diagram topics (never forced on Social Studies)
  const topicParts = useMemo(
    () => (isSocial ? [] : getTopicParts(topic.id, topic.modelType)),
    [isSocial, topic.id, topic.modelType]
  );

  useEffect(() => {
    onMarkViewed(topic.id, topic.subject, classBand, classNumber);
  }, [topic.id, topic.subject, classBand, classNumber, onMarkViewed]);

  const activeLesson: FiveCardLesson | null = isTe
    ? cachedLesson
    : cachedLesson ?? baselineEnglish;

  const isLoadingTe = isTe && loadingLesson && !cachedLesson;
  const hasFormulas = topic.formulas.length > 0;

  const importantTerms = useMemo(() => {
    const list: Array<{ term: string; meaning: string }> = [];
    if (activeLesson?.card1.symbolExplanations?.length) {
      for (const s of activeLesson.card1.symbolExplanations) {
        list.push({ term: s.symbol, meaning: s.meaning });
      }
    }
    if (activeLesson?.card2.subtopics?.length) {
      for (const sub of activeLesson.card2.subtopics) {
        if (!list.some((x) => x.term.toLowerCase() === sub.name.toLowerCase())) {
          list.push({ term: sub.name, meaning: sub.explanation });
        }
      }
    }
    if (list.length === 0 && topic.recommendedParts?.length) {
      for (const p of topic.recommendedParts) {
        list.push({ term: p.name, meaning: p.info });
      }
    }
    return list.slice(0, 6);
  }, [activeLesson, topic.recommendedParts]);

  const displayTitle =
    isTe && activeLesson?.topicName ? activeLesson.topicName : localizedTitle;

  const aiContextSummary = useMemo(() => {
    const def = activeLesson?.card1.definition || topic.definition;
    const overview = activeLesson?.card2.overview || '';
    const props = topic.properties.slice(0, 4).join(' ');
    const formulas = topic.formulas.map((f) => `${f.label}: ${f.expression}`).join(' | ');
    const parts = topicParts.map((p) => `${p.name}: ${p.explanation}`).join('; ');
    return [
      `Definition: ${def}`,
      overview ? `Explanation: ${overview}` : '',
      props ? `Key facts: ${props}` : '',
      formulas ? `Formulas: ${formulas}` : '',
      parts ? `Labelled parts: ${parts}` : '',
    ]
      .filter(Boolean)
      .join('\n')
      .slice(0, 1500);
  }, [activeLesson, topic, topicParts]);

  // Dynamic sequential section numbering
  // Mathematics order: 1 Title -> 2 Visual -> 3 Definition -> 4 Formula -> 5 Variables -> 6 Detailed -> 7 How It Works -> 8 Solved Example -> 9 Practical Application -> 10 AI Tutor
  let secNum = 2; // 1 = Title, 2 = Single Topic Image
  const defNum = ++secNum;
  const hasFormulaVars =
    isMath &&
    (topic.formulas.some((f) => f.variables.length > 0) ||
      Boolean(activeLesson?.card1.symbolExplanations?.length));
  const formulaNum = hasFormulas ? ++secNum : 0;
  const varsNum = hasFormulaVars ? ++secNum : 0;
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

      <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* 1. TOPIC NAME */}
        <header className="px-6 sm:px-9 pt-7 pb-6 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#1E40AF] uppercase tracking-wider">
              {classLabel} · {getSubjectTitle(topic.subject)}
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

        {/* 2. EXACTLY ONE RELEVANT EDUCATIONAL IMAGE */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? '2. సంబంధిత చిత్రం' : '2. Topic Visual'}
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

          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
            {has3DVisual ? (
              <figure className="flex flex-col m-0 bg-white">
                <div className="w-full p-3 bg-[#EDF1F8]">
                  <ThreeViewer
                    modelType={topic.modelType}
                    title={localizedTitle}
                    dimensions={defaultDims?.dimensions}
                    unit={defaultDims?.unit}
                  />
                </div>
                <figcaption className="relative z-10 px-4 py-3 text-xs sm:text-sm font-medium text-slate-600 bg-white border-t border-slate-200 leading-relaxed">
                  {t.visualsCaptionDrag}
                </figcaption>
              </figure>
            ) : isMath && mathVisualKey ? (
              <figure className="flex flex-col m-0 bg-white">
                <div className="aspect-[16/9] w-full overflow-hidden bg-white p-2 sm:p-4">
                  <MathTopicDiagram visualKey={mathVisualKey} title={localizedTitle} />
                </div>
                <figcaption className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-600 bg-slate-50 border-t border-slate-200 leading-relaxed">
                  {MATH_DIAGRAM_CAPTIONS[mathVisualKey]}
                </figcaption>
              </figure>
            ) : (
              <LabeledVisualExplorer
                topic={topic}
                aspectClass="aspect-[16/9]"
              />
            )}
          </div>
        </section>

        {/* 3. DEFINITION */}
        <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {isTe ? `${defNum}. నిర్వచనం` : `${defNum}. Definition`}
          </h2>
          {teluguWaitBlock ?? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-4">
              <p className="text-base text-slate-800 leading-relaxed">
                {activeLesson?.card1.definition || topic.definition}
              </p>
            </div>
          )}
        </section>

        {/* MATH 4 & 5: FORMULA + VARIABLES (shown before Detailed Explanation for Mathematics) */}
        {isMath && formulaNum > 0 && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${formulaNum}. సూత్రం` : `${formulaNum}. Formula`}
            </h2>
            {teluguWaitBlock ?? (
              <div className="space-y-4">
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-[#EFF6FF]/45">
                  {topic.formulas.map((f, idx) => (
                    <div key={idx} className="p-4 sm:p-5 space-y-2.5">
                      <p className="text-sm font-semibold text-slate-800">
                        {f.label}
                      </p>
                      <div className="bg-white border border-blue-200/80 rounded-lg px-4 py-3 text-[#1E40AF]">
                        <MathFormula expression={f.expression} display />
                      </div>
                    </div>
                  ))}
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

        {isMath && varsNum > 0 && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${varsNum}. సూత్రం చరరాశుల వివరణ` : `${varsNum}. Explanation of Formula Variables`}
            </h2>
            {teluguWaitBlock ?? (
              <dl className="grid sm:grid-cols-2 gap-3 m-0">
                {(topic.formulas.flatMap((f) => f.variables).length > 0
                  ? topic.formulas
                      .flatMap((f) => f.variables)
                      .filter((v, idx, arr) => arr.findIndex((x) => x.symbol === v.symbol) === idx)
                  : activeLesson?.card1.symbolExplanations ?? []
                ).map((v, vi) => (
                  <div
                    key={`${v.symbol}-${vi}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3"
                  >
                    <span className="shrink-0 min-w-[2.25rem] px-2 py-1 rounded-md bg-white border border-slate-200 text-center text-[#1E40AF] font-semibold">
                      <MathFormula expression={v.symbol} display={false} />
                    </span>
                    <dd className="text-sm text-slate-700 leading-relaxed m-0 min-w-0">
                      {v.meaning}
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
        {!isMath && formulaNum > 0 && (
          <section className="px-6 sm:px-9 py-7 border-b border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {isTe ? `${formulaNum}. సూత్రం` : `${formulaNum}. Formula`}
            </h2>
            {teluguWaitBlock ?? (
              <div className="space-y-4">
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70">
                  {topic.formulas.map((f, idx) => (
                    <div key={idx} className="p-4 sm:p-5 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800">
                          {f.label}
                        </p>
                        <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-[#1E40AF] max-w-full">
                          <MathFormula expression={f.expression} display />
                        </div>
                      </div>
                      {f.variables.length > 0 && (
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-700 list-none pl-0 pt-2 border-t border-slate-200/80">
                          {f.variables.map((v, vi) => (
                            <li key={vi} className="flex items-start gap-2">
                              <span className="font-semibold text-[#1E40AF] shrink-0">
                                <MathFormula expression={v.symbol} display={false} />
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
            subject={topic.subject}
            chapterTitle={topic.categoryLabel}
            topicId={topic.id}
            topicTitle={topic.title}
            topicSummary={aiContextSummary}
            language={language}
            onOpenTopic={(id) =>
              onNavigate({ name: 'topic', classBand, classNumber, subject: topic.subject, topicId: id })
            }
            onAiUsed={onAiUsed ?? (() => {})}
          />
        </section>
      </article>
    </div>
  );
}
