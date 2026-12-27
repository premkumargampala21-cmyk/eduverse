import { ArrowRight, Dna, FlaskConical } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import type { ClassBand, PageRoute, SubjectId } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface Class10ScienceBranchesPageProps {
  classBand: ClassBand;
  classNumber: number;
  onSelectBranch: (subject: SubjectId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function Class10ScienceBranchesPage({
  classBand,
  classNumber,
  onSelectBranch,
  onNavigate,
}: Class10ScienceBranchesPageProps) {
  const { t, getSubjectTitle, getClassLabel } = useLanguage();
  const psTitle = getSubjectTitle('physical-science');
  const bioTitle = getSubjectTitle('biology');
  const scienceTitle = getSubjectTitle('science');
  const classLabel = getClassLabel(classNumber);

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
            { label: scienceTitle },
          ]}
          onBack={() => onNavigate({ name: 'subjects', classBand, classNumber })}
          backLabel={t.backToSubjects}
        />
        <div className="border-b border-slate-200 pb-5 space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {scienceTitle}
          </h1>
          <p className="text-sm text-slate-600">{classLabel}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <button
          type="button"
          onClick={() => onSelectBranch('physical-science')}
          className="group bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl overflow-hidden flex flex-col text-left transition-colors cursor-pointer"
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
            <SafeImage
              src="/src/assets/images/c10_periodic_table_1798351026550.jpg"
              alt={psTitle}
              className="w-full h-full object-cover"
              fallbackTitle={psTitle}
            />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="w-5 h-5 text-[#1E40AF] shrink-0" />
              <h2 className="font-display text-xl font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                {psTitle}
              </h2>
            </div>
            <span className="inline-flex items-center justify-between text-sm font-semibold text-[#1E40AF]">
              <span>{t.openSubject(psTitle)}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectBranch('biology')}
          className="group bg-white border border-slate-200 hover:border-[#0F766E] rounded-xl overflow-hidden flex flex-col text-left transition-colors cursor-pointer"
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
            <SafeImage
              src="/src/assets/images/sci_human_heart_1798348323611.jpg"
              alt={bioTitle}
              className="w-full h-full object-cover"
              fallbackTitle={bioTitle}
            />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
            <div className="flex items-center gap-2.5">
              <Dna className="w-5 h-5 text-[#0F766E] shrink-0" />
              <h2 className="font-display text-xl font-semibold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                {bioTitle}
              </h2>
            </div>
            <span className="inline-flex items-center justify-between text-sm font-semibold text-[#0F766E]">
              <span>{t.openSubject(bioTitle)}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
