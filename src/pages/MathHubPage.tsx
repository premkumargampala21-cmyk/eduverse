import { useMemo, useState } from 'react';
import { ArrowRight, Box, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MathAISolver } from '../components/MathAISolver';
import { getSubtopicsForChapter } from '../data/class10Subtopics';
import { getSem1TopicsForChapter, isSem1Class } from '../data/sem1Syllabus';
import { getTopicsForClass } from '../data/topics';
import type { ClassBand, PageRoute } from '../data/types';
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

interface MathHubPageProps {
  initialClassNumber?: number;
  onAiUsed: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function MathHubPage({
  initialClassNumber = 10,
  onAiUsed,
  onNavigate,
}: MathHubPageProps) {
  const {
    language,
    t,
    getTopicTitle,
    getSubtopicTitle,
    getClassLabel,
  } = useLanguage();
  const isTe = language === 'te';

  const [classNumber, setClassNumber] = useState<number>(initialClassNumber);
  const [query, setQuery] = useState('');

  const classBand: ClassBand =
    classNumber <= 5 ? '1-5' : classNumber <= 8 ? '6-8' : '9-10';
  const sem1Mode = isSem1Class(classNumber);
  const isClass10 = classNumber === 10;

  const chapters = useMemo(
    () => getTopicsForClass('mathematics', classBand, classNumber),
    [classBand, classNumber]
  );

  const chapterItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapters
      .map((chapter) => {
        const localizedChapter = getTopicTitle(chapter.title);
        const subtopics = isClass10
          ? getSubtopicsForChapter(chapter.id).map((s) => ({
              id: s.id,
              title: s.title,
              localized: getSubtopicTitle(s.title),
            }))
          : sem1Mode
            ? getSem1TopicsForChapter(chapter.id).map((s) => ({
                id: s.id,
                title: s.title,
                localized: getSubtopicTitle(s.title),
              }))
            : [];

        if (!q) {
          return { chapter, localizedChapter, subtopics };
        }

        const chapterMatches =
          chapter.title.toLowerCase().includes(q) ||
          localizedChapter.toLowerCase().includes(q);
        const matchingSubtopics = subtopics.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.localized.toLowerCase().includes(q)
        );

        if (chapterMatches) {
          return { chapter, localizedChapter, subtopics };
        }
        if (matchingSubtopics.length > 0) {
          return { chapter, localizedChapter, subtopics: matchingSubtopics };
        }
        return null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [chapters, getSubtopicTitle, getTopicTitle, isClass10, query, sem1Mode]);

  const classNumbers = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
            { label: t.navLearn, onClick: () => onNavigate({ name: 'learn' }) },
            { label: t.navMathHub },
          ]}
          onBack={() => onNavigate({ name: 'learn' })}
          backLabel={t.navLearn}
        />

        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {isTe ? 'గణిత అభ్యాస విభాగం' : 'Mathematics Learning'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isTe
                ? 'అధ్యాయాలను అన్వేషించండి, ఏదైనా అంశాన్ని వెతకండి లేదా దిగువ AI విభాగంలో ప్రశ్న టైప్ చేసి / ఫోటో అప్‌లోడ్ చేసి దశలవారీ సాధన పొందండి.'
                : 'Browse chapters by class, search any topic, or use the separate EDUVERSE AI section to type a question or upload an image for step-by-step explanations.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'visual-3d', shape: 'cone' })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#0F766E] text-sm font-medium text-slate-800 hover:text-[#0F766E] transition-colors cursor-pointer shrink-0"
          >
            <Box className="w-4 h-4 text-[#0F766E]" />
            <span>{isTe ? '3D శంకువు & ఘన ఆకారాలు' : 'Open 3D Geometry'}</span>
          </button>
        </div>
      </div>

      {/* Two-Column Organized Workspace: Chapters/Search Left, Separate AI Solver Right */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Browse & Search Mathematics Topics */}
        <div className="lg:col-span-7 space-y-6">
          {/* Class Switcher */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {isTe ? 'తరగతి ఎంచుకోండి' : 'Select Class'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {classNumbers.map((num) => {
                const active = classNumber === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setClassNumber(num)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E40AF] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {isTe ? `${num}` : `Class ${num}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isTe
                  ? `${getClassLabel(classNumber)} గణిత అధ్యాయం లేదా అంశాన్ని వెతకండి...`
                  : `Search ${getClassLabel(classNumber)} mathematics chapters or topics...`
              }
              className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Chapter & Topic List */}
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {chapterItems.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <p className="text-sm font-medium text-slate-900">
                  {isTe ? 'సరిపోయే అంశాలు కనిపించలేదు.' : 'No matching topics found.'}
                </p>
                <p className="text-xs text-slate-500">
                  {isTe
                    ? 'వేరే పదాన్ని వెతకండి లేదా కుడివైపు AI ని అడగండి.'
                    : 'Try another keyword, switch class, or ask EDUVERSE AI directly.'}
                </p>
              </div>
            ) : (
              chapterItems.map(({ chapter, localizedChapter, subtopics }, idx) => {
                const has3D = MATH_3D_SHAPES.has(chapter.modelType);
                return (
                  <div key={chapter.id} className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if ((isClass10 || sem1Mode)) {
                            onNavigate({
                              name: 'class10-subtopics',
                              classBand,
                              classNumber,
                              subject: 'mathematics',
                              chapterId: chapter.id,
                            });
                          } else {
                            onNavigate({
                              name: 'topic',
                              classBand,
                              classNumber,
                              subject: 'mathematics',
                              topicId: chapter.id,
                            });
                          }
                        }}
                        className="text-left flex items-center gap-3 group cursor-pointer min-w-0"
                      >
                        <span className="text-xs font-mono text-slate-400 w-6 shrink-0 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                          {localizedChapter}
                        </span>
                      </button>

                      <div className="flex items-center gap-3 shrink-0">
                        {has3D && (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({
                                name: 'visual-3d',
                                shape: chapter.modelType,
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                          >
                            <Box className="w-3.5 h-3.5" />
                            <span>{isTe ? '3D మోడల్' : '3D Model'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (isClass10 || sem1Mode) {
                              onNavigate({
                                name: 'class10-subtopics',
                                classBand,
                                classNumber,
                                subject: 'mathematics',
                                chapterId: chapter.id,
                              });
                            } else {
                              onNavigate({
                                name: 'topic',
                                classBand,
                                classNumber,
                                subject: 'mathematics',
                                topicId: chapter.id,
                              });
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
                        >
                          <span>{isTe ? 'తెరవండి' : 'Open'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {subtopics.length > 0 && (
                      <div className="pl-9 flex flex-wrap gap-x-4 gap-y-1.5">
                        {subtopics.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() =>
                              onNavigate({
                                name: 'class10-subtopic',
                                classBand,
                                classNumber,
                                subject: 'mathematics',
                                chapterId: chapter.id,
                                subtopicId: sub.id,
                              })
                            }
                            className="text-xs text-slate-600 hover:text-[#1E40AF] hover:underline text-left cursor-pointer"
                          >
                            {sub.localized}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Separate Ask EDUVERSE AI + Image Upload */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {isTe ? 'ప్రత్యేక AI గణిత సహాయకుడు' : 'Ask EDUVERSE AI'}
            </h2>
            <p className="text-xs text-slate-500">
              {isTe
                ? 'ఈ విభాగం పాఠం వివరణల నుండి వేరుగా ఉంచబడింది.'
                : 'Kept separate from topic explanation pages. Type a question or upload a photo.'}
            </p>
          </div>
          <MathAISolver
            classBand={classBand}
            classNumber={classNumber}
            language={language}
            onAiUsed={onAiUsed}
          />
        </aside>
      </div>
    </div>
  );
}
