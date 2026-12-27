import { ArrowRight, BookOpen, Box, Calculator, FlaskConical, Globe2 } from 'lucide-react';
import heroLearningImg from '../assets/images/hero_eduverse_learning_1798382340622.jpg';
import type { ClassBand, PageRoute, StudentProgress } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface HomePageProps {
  progress: StudentProgress;
  level: number;
  onSelectClass: (classBand: ClassBand) => void;
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { language, t } = useLanguage();
  const isTe = language === 'te';

  const learningAreas = [
    {
      title: isTe ? 'గణితం మరియు AI సాధని' : 'Mathematics',
      description: isTe
        ? 'స్పష్టమైన సూత్రాలు, దశలవారీ ఉదాహరణలు, అంశాల శోధన మరియు ప్రశ్న ఫోటో ద్వారా సమాధానాలు పొందే ప్రత్యేక AI విభాగం.'
        : 'Browse chapters by class, search topics quickly, and ask EDUVERSE AI by typing a question or uploading an image.',
      icon: Calculator,
      actionLabel: isTe ? 'గణిత విభాగం తెరవండి' : 'Open Mathematics',
      onClick: () => onNavigate({ name: 'math-hub', classNumber: 10 }),
    },
    {
      title: isTe ? 'విజ్ఞాన శాస్త్రం' : 'Science',
      description: isTe
        ? 'భౌతిక, రసాయన మరియు జీవ శాస్త్ర భావనలను స్పష్టమైన చిత్రాలు, నిర్వచనాలు మరియు సులభమైన వివరణలతో నేర్చుకోండి.'
        : 'Physics, Chemistry, and Biology topics presented with labelled diagrams, key relations, and step-by-step explanations.',
      icon: FlaskConical,
      actionLabel: isTe ? 'విజ్ఞాన శాస్త్రం చూడండి' : 'Explore Science',
      onClick: () =>
        onNavigate({
          name: 'class10-science-branches',
          classBand: '9-10',
          classNumber: 10,
        }),
    },
    {
      title: isTe ? 'సాంఘిక శాస్త్రం' : 'Social Studies',
      description: isTe
        ? 'భూగోళం, చరిత్ర, పౌర శాస్త్రం మరియు అర్థ శాస్త్రాలను సంబంధిత పటాలు మరియు వ్యవస్థీకృత పాఠాలతో అర్థం చేసుకోండి.'
        : 'History, Geography, Civics, and Economics organized clearly with relevant visuals, concepts, and real-world context.',
      icon: Globe2,
      actionLabel: isTe ? 'సాంఘిక శాస్త్రం చూడండి' : 'Explore Social Studies',
      onClick: () =>
        onNavigate({
          name: 'topics',
          classBand: '9-10',
          classNumber: 10,
          subject: 'social-studies',
        }),
    },
    {
      title: isTe ? '3D దృశ్య అభ్యాసం' : '3D Visual Learning',
      description: isTe
        ? 'శంకువు, స్తూపం, గోళం మరియు ఘన ఆకారాలను 360° తిప్పి వ్యాసార్ధం, ఎత్తు, వాలు ఎత్తు మరియు సూత్రాలను స్పష్టంగా చూడండి.'
        : 'Rotate real 3D geometry models like Cone, Cylinder, and Sphere 360° with radius, height, slant height, and formulas.',
      icon: Box,
      actionLabel: isTe ? '3D శంకువు చూడండి' : 'Explore 3D Cone',
      onClick: () => onNavigate({ name: 'visual-3d', shape: 'cone' }),
    },
  ];

  const syllabusTiers = [
    {
      title: isTe ? '10వ తరగతి (AP SSC)' : 'Class 10 (AP SSC)',
      detail: isTe
        ? 'గణితం, భౌతిక రసాయన శాస్త్రం, జీవ శాస్త్రం, సాంఘిక శాస్త్రం'
        : 'Mathematics, Physical Science, Biology, and Social Studies',
      onClick: () =>
        onNavigate({ name: 'subjects', classBand: '9-10', classNumber: 10 }),
    },
    {
      title: isTe ? '6 నుండి 9వ తరగతులు (AP SCERT)' : 'Classes 6 to 9 (AP SCERT)',
      detail: isTe
        ? 'సెమిస్టర్ 1 పాఠాలు — గణితం, విజ్ఞాన & సాంఘిక శాస్త్రం'
        : 'Semester 1 chapters across Mathematics, Science, and Social Studies',
      onClick: () => onNavigate({ name: 'classes', classBand: '6-8' }),
    },
    {
      title: isTe ? '1 నుండి 5వ తరగతులు' : 'Classes 1 to 5 (Foundation)',
      detail: isTe
        ? 'ప్రాథమిక ఆకారాలు, ప్రకృతి మరియు పరిసరాల పరిచయం'
        : 'Core shapes, living world, and foundational visual lessons',
      onClick: () => onNavigate({ name: 'classes', classBand: '1-5' }),
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#3B526B]">
        <img
          src={heroLearningImg}
          alt={
            isTe
              ? 'పుస్తకాలు, చెక్క జ్యామితీయ శంకువు, గోళం మరియు నోట్‌బుక్ ఉన్న ప్రశాంతమైన అధ్యయన బల్ల'
              : 'Sunlit study desk with wooden geometric cone, sphere, cylinder, compass, and open notebook'
          }
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/82 via-[#1E293B]/62 to-[#0F172A]/18"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
              {t.heroEyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'learn' })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <span>{t.heroCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'visual-3d', shape: 'cone' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>{isTe ? '3D జ్యామితి చూడండి' : 'Explore 3D Learning'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What Students Can Learn */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {isTe ? 'EDUVERSE లో మీరు ఏమి నేర్చుకోవచ్చు' : 'What You Can Learn on EDUVERSE'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {isTe
              ? 'అవసరమైన సమాచారం మాత్రమే ఉండే ప్రశాంతమైన, సులభమైన పాఠశాల అభ్యసన వేదిక.'
              : 'Every subject follows a calm, textbook-clear structure focused on understanding concepts rather than clutter.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-slate-200 pt-10">
          {learningAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div key={area.title} className="flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {area.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={area.onClick}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] transition-colors w-fit cursor-pointer"
                >
                  <span>{area.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Organized by Class */}
      <section className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {isTe ? 'తరగతుల వారీగా పాఠాలు' : 'Browse by Class'}
              </h2>
              <p className="text-sm text-slate-600">
                {isTe
                  ? 'తరగతి → సబ్జెక్ట్ → అధ్యాయం → ఉపాంశం → పూర్తి వివరణ'
                  : 'Follow a clear path: Class → Subject → Chapter → Subtopic → Topic Explanation'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'learn' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>{isTe ? 'అన్ని తరగతులు చూడండి' : 'View all classes'}</span>
            </button>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {syllabusTiers.map((tier) => (
              <button
                key={tier.title}
                type="button"
                onClick={tier.onClick}
                className="w-full py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 px-2 sm:px-4 transition-colors cursor-pointer group"
              >
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-lg font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {tier.title}
                  </p>
                  <p className="text-sm text-slate-600">{tier.detail}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#1E40AF] shrink-0 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
