import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { ClassBand, PageRoute } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface ClassSelectionPageProps {
  classBand: ClassBand;
  onSelectIndividualClass: (classBand: ClassBand, classNumber: number) => void;
  onNavigate: (route: PageRoute) => void;
}

const CLASSES_BY_BAND: Record<ClassBand, number[]> = {
  '1-5': [1, 2, 3, 4, 5],
  '6-8': [6, 7, 8],
  '9-10': [9, 10],
};

export function ClassSelectionPage({
  classBand,
  onSelectIndividualClass,
  onNavigate,
}: ClassSelectionPageProps) {
  const classes = CLASSES_BY_BAND[classBand];
  const { t, getClassBandInfo, getClassLabel } = useLanguage();
  const bandInfo = getClassBandInfo(classBand);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
            { label: t.navLearn, onClick: () => onNavigate({ name: 'learn' }) },
            { label: bandInfo.label },
          ]}
          onBack={() => onNavigate({ name: 'learn' })}
          backLabel={t.navLearn}
        />
        <div className="border-b border-slate-200 pb-5 space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {t.selectYourClass}
          </h1>
          <p className="text-sm text-slate-600">{bandInfo.label}</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {classes.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onSelectIndividualClass(classBand, num)}
            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1E40AF] font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                {num}
              </span>
              <span className="font-display text-lg font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                {getClassLabel(num)}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] shrink-0">
              <span className="hidden sm:inline">{t.openSubjects}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
