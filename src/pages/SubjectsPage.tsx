import { ArrowRight, Calculator, FlaskConical, Globe2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EDUVERSE_IMAGES } from '../data/assets';
import type { ClassBand, PageRoute, SubjectId } from '../data/types';
import { SafeImage } from '../components/SafeImage';
import { TopicIllustration } from '../components/TopicIllustration';
import { useLanguage } from '../i18n/LanguageContext';

interface SubjectsPageProps {
  classBand: ClassBand;
  classNumber?: number;
  onSelectSubject: (subject: SubjectId | 'science') => void;
  onNavigate: (route: PageRoute) => void;
}

export function SubjectsPage({
  classBand,
  classNumber,
  onSelectSubject,
  onNavigate,
}: SubjectsPageProps) {
  const { language, t, getSubjectTitle, getClassLabel } = useLanguage();
  const isTe = language === 'te';
  const isClass10 = classNumber === 10;
  const label = getClassLabel(classNumber, classBand);
  const mathTitle = getSubjectTitle('mathematics');
  const scienceTitle = getSubjectTitle('science');
  const socialTitle = getSubjectTitle('social-studies');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
            { label: t.navLearn, onClick: () => onNavigate({ name: 'learn' }) },
            { label },
          ]}
          onBack={() => onNavigate({ name: 'classes', classBand })}
          backLabel={t.backToClasses}
        />

        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {t.subjectsFor} {label}
            </h1>
            <p className="text-sm text-slate-600">
              {isTe
                ? 'అధ్యాయాలు మరియు ఉపాంశాలను చూడటానికి సబ్జెక్టును ఎంచుకోండి.'
                : 'Choose a subject to browse its chapters and structured topic explanations.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'math-hub', classNumber: classNumber ?? 10 })}
            className="text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{isTe ? 'గణిత AI సాధని' : 'Open Math AI Solver'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* 1. Mathematics */}
        <button
          type="button"
          onClick={() => onSelectSubject('mathematics')}
          className="group bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl overflow-hidden flex flex-col text-left transition-colors cursor-pointer"
        >
          <div className="aspect-[16/10] w-full p-6 bg-[#EDF1F8] flex items-center justify-center gap-3 border-b border-slate-200">
            <div className="w-20"><TopicIllustration modelType="cone" /></div>
            <div className="w-20"><TopicIllustration modelType="cube" /></div>
            <div className="w-20"><TopicIllustration modelType="prism" /></div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-[#1E40AF] shrink-0" />
              <h2 className="font-display text-lg font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                {mathTitle}
              </h2>
            </div>
            <span className="inline-flex items-center justify-between text-sm font-semibold text-[#1E40AF]">
              <span>{t.openSubject(mathTitle)}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>

        {/* 2. Science */}
        <button
          type="button"
          onClick={() => {
            if (isClass10) {
              onNavigate({
                name: 'class10-science-branches',
                classBand,
                classNumber: 10,
              });
              return;
            }
            onSelectSubject('science');
          }}
          className="group bg-white border border-slate-200 hover:border-[#0F766E] rounded-xl overflow-hidden flex flex-col text-left transition-colors cursor-pointer"
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
            <SafeImage
              src={
                isClass10
                  ? '/src/assets/images/c10_periodic_table_1798351026550.jpg'
                  : '/src/assets/images/sci_human_heart_1798348323611.jpg'
              }
              alt={scienceTitle}
              className="w-full h-full object-cover"
              fallbackTitle={scienceTitle}
            />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="w-5 h-5 text-[#0F766E] shrink-0" />
              <h2 className="font-display text-lg font-semibold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                {scienceTitle}
              </h2>
            </div>
            <span className="inline-flex items-center justify-between text-sm font-semibold text-[#0F766E]">
              <span>{t.openSubject(scienceTitle)}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>

        {/* 3. Social Studies */}
        <button
          type="button"
          onClick={() => onSelectSubject('social-studies')}
          className="group bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl overflow-hidden flex flex-col text-left transition-colors cursor-pointer"
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
            <SafeImage
              src={EDUVERSE_IMAGES.socialStudies}
              alt={socialTitle}
              className="w-full h-full object-cover"
              fallbackTitle={socialTitle}
            />
          </div>
          <div className="p-5 flex-1 flex-col flex justify-between gap-4 w-full">
            <div className="flex items-center gap-2.5">
              <Globe2 className="w-5 h-5 text-slate-700 shrink-0" />
              <h2 className="font-display text-lg font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                {socialTitle}
              </h2>
            </div>
            <span className="inline-flex items-center justify-between text-sm font-semibold text-[#1E40AF]">
              <span>{t.openSubject(socialTitle)}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
