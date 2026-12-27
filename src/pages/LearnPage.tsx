import { ArrowRight, Box, Calculator } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { ClassBand, PageRoute } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface LearnPageProps {
  onSelectIndividualClass: (classBand: ClassBand, classNumber: number) => void;
  onNavigate: (route: PageRoute) => void;
}

export function LearnPage({ onSelectIndividualClass, onNavigate }: LearnPageProps) {
  const { language, t } = useLanguage();
  const isTe = language === 'te';

  const groups: Array<{
    title: string;
    subtitle: string;
    band: ClassBand;
    classes: number[];
  }> = [
    {
      title: isTe ? '10వ తరగతి (AP SSC)' : 'Class 10 (AP SSC Board)',
      subtitle: isTe
        ? 'గణితం, భౌతిక రసాయన శాస్త్రం, జీవ శాస్త్రం, సాంఘిక శాస్త్రం'
        : 'Full chapter and subtopic hierarchy across Mathematics, Physical Science, Biology, and Social Studies.',
      band: '9-10',
      classes: [10],
    },
    {
      title: isTe ? '6 నుండి 9వ తరగతులు (AP SCERT సెమిస్టర్ 1)' : 'Classes 6 to 9 (AP SCERT Semester 1)',
      subtitle: isTe
        ? 'సెమిస్టర్ 1 అధ్యాయాలు — గణితం, విజ్ఞాన & సాంఘిక శాస్త్రం'
        : 'Official Semester 1 chapters organized by class, subject, and topic.',
      band: '6-8',
      classes: [9, 8, 7, 6],
    },
    {
      title: isTe ? '1 నుండి 5వ తరగతులు (ప్రాథమిక దశ)' : 'Classes 1 to 5 (Primary Foundation)',
      subtitle: isTe
        ? 'ప్రాథమిక గణిత ఆకారాలు, విజ్ఞాన శాస్త్రం మరియు సాంఘిక భావనలు'
        : 'Foundational concepts introduced with simple language and clear visuals.',
      band: '1-5',
      classes: [5, 4, 3, 2, 1],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
            { label: t.navLearn },
          ]}
          onBack={() => onNavigate({ name: 'home' })}
          backLabel={t.backToHome}
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {isTe ? 'మీ తరగతిని ఎంచుకోండి' : 'Choose Your Class'}
        </h1>
      </div>

      {/* Class Selection Groups */}
      <div className="space-y-10">
        {groups.map((group) => (
          <section key={group.title} className="space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {group.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{group.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {group.classes.map((num) => {
                const band: ClassBand = num <= 5 ? '1-5' : num <= 8 ? '6-8' : '9-10';
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectIndividualClass(band, num)}
                    className="bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl px-5 py-4 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer group"
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                        {isTe ? `${num}వ తరగతి` : `Class ${num}`}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {isTe ? 'సబ్జెక్టులు చూడండి' : 'View subjects'}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1E40AF] transition-colors shrink-0" />
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Focused Learning Tools */}
      <section className="border-t border-slate-200 pt-10 space-y-4">
        <h2 className="font-display text-xl font-semibold text-slate-900">
          {isTe ? 'ప్రత్యేక అభ్యాస విభాగాలు' : 'Dedicated Learning Sections'}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'math-hub', classNumber: 10 })}
            className="bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl p-6 text-left flex items-start gap-4 transition-colors cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div className="space-y-1 flex-1 min-w-0">
              <h3 className="font-display text-base font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                {isTe ? 'గణిత విభాగం మరియు AI ప్రశ్న సాధని' : 'Mathematics Learning & AI Solver'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isTe
                  ? 'గణిత అంశాలను వెతకండి లేదా మీ ప్రశ్నను టైప్ చేసి / ఫోటో అప్‌లోడ్ చేసి దశలవారీ సాధన పొందండి.'
                  : 'Search mathematics chapters, browse topics, or upload a question image for a step-by-step AI solution.'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'visual-3d', shape: 'cone' })}
            className="bg-white border border-slate-200 hover:border-[#0F766E] rounded-xl p-6 text-left flex items-start gap-4 transition-colors cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center shrink-0">
              <Box className="w-5 h-5" />
            </div>
            <div className="space-y-1 flex-1 min-w-0">
              <h3 className="font-display text-base font-semibold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                {isTe ? '3D దృశ్య అభ్యాసం (శంకువు & ఘన ఆకారాలు)' : '3D Visual Learning (Cone & Solids)'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isTe
                  ? '3D నమూనాలను 360° తిప్పి వ్యాసార్ధం, ఎత్తు, వాలు ఎత్తు మరియు సూత్రాలను అన్వేషించండి.'
                  : 'Interact with real 3D geometry models featuring 360° rotation, zoom, labeled dimensions, and formulas.'}
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
