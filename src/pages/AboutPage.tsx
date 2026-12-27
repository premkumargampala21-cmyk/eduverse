import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { PageRoute } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { language, t } = useLanguage();
  const isTe = language === 'te';

  const pillars = isTe
    ? [
        {
          title: 'స్పష్టమైన పాఠశాల వివరణలు',
          body: 'ప్రతి అంశం ఒకే స్పష్టమైన క్రమంలో చూపబడుతుంది: అంశం పేరు, చిత్రం, నిర్వచనం, సూత్రం, పూర్తి వివరణ, ఇది ఎలా పనిచేస్తుంది మరియు దశలవారీ ఉదాహరణలు.',
        },
        {
          title: 'ఇంగ్లీష్ మరియు తెలుగు మాధ్యమం',
          body: 'పై మెనూలోని భాష ఎంపిక ద్వారా సబ్జెక్ట్ పేర్లు, అధ్యాయాలు, నిర్వచనాలు, సూత్రాలు మరియు వివరణలన్నీ వెంటనే ఇంగ్లీష్ లేదా తెలుగులో మారుతాయి.',
        },
        {
          title: 'ప్రత్యేక గణిత AI సహాయం',
          body: 'గణిత విభాగంలో మీరు ఏదైనా ప్రశ్నను టైప్ చేసి లేదా ఫోటో అప్‌లోడ్ చేసి సూత్రాలు మరియు దశలవారీ లెక్కలతో కూడిన సమాధానాన్ని పొందవచ్చు.',
        },
        {
          title: 'ఇంటరాక్టివ్ 3D జ్యామితి',
          body: 'శంకువు, స్తూపం, గోళం మరియు ఇతర ఘన ఆకారాలను 360° తిప్పి వ్యాసార్ధం, ఎత్తు, వాలు ఎత్తు మరియు నిజ జీవిత ఉదాహరణలను సులభంగా అర్థం చేసుకోండి.',
        },
      ]
    : [
        {
          title: 'Structured Topic Explanations',
          body: 'Every topic page follows a calm, textbook-clear sequence: topic name, relevant image, definition, formula when applicable, detailed explanation, how it works, and step-by-step examples.',
        },
        {
          title: 'English & Telugu Throughout',
          body: 'Switching languages in the header updates navigation, syllabus hierarchies, definitions, formulas, and explanations across the entire learning experience.',
        },
        {
          title: 'Dedicated Mathematics AI Solver',
          body: 'Separate from reading pages, the Mathematics section lets students search topics, type a question, or upload a photo to receive clear step-by-step solutions with formulas.',
        },
        {
          title: 'Interactive 3D Geometry',
          body: 'For genuine three-dimensional solids such as Cone, Cylinder, Sphere, Cube, and Cuboid, students can rotate models 360°, zoom in and out, and read clear radius, height, and slant height labels.',
        },
      ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <Breadcrumbs
        items={[
          { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
          { label: t.navAbout },
        ]}
        onBack={() => onNavigate({ name: 'home' })}
        backLabel={t.backToHome}
      />

      <header className="space-y-4 border-b border-slate-200 pb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {isTe ? 'EDUVERSE గురించి' : 'About EDUVERSE'}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          {isTe
            ? 'EDUVERSE అనేది 1 నుండి 10వ తరగతి విద్యార్థుల కోసం రూపొందించబడిన ప్రశాంతమైన, స్పష్టమైన మరియు ద్విభాషా విద్యా వేదిక. AP SSC మరియు AP SCERT పాఠ్యప్రణాళిక ఆధారంగా ప్రతి భావనను సులభంగా అర్థం చేసుకోవడానికి ఇది సహాయపడుతుంది.'
            : 'EDUVERSE is a focused educational platform for Classes 1 to 10 designed to replace cluttered study screens with clear visual learning, complete teacher-style explanations, and structured bilingual lessons aligned with the AP SSC and AP SCERT syllabi.'}
        </p>
      </header>

      <section className="divide-y divide-slate-200">
        {pillars.map((item) => (
          <div key={item.title} className="py-6 space-y-2">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {item.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </section>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'learn' })}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>{t.heroCta}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'visual-3d', shape: 'cone' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
        >
          <span>{isTe ? '3D శంకువును అన్వేషించండి' : 'Open 3D Visual Learning'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
