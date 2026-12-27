import type { ReactElement } from 'react';
import type { AppLanguage } from '../i18n/translations';
import type { ConceptDiagramKey } from './EduConceptDiagrams';

function L(lang: AppLanguage, en: string, te: string): string {
  return lang === 'te' ? te : en;
}

export function renderExtendedConceptSvg(
  key: ConceptDiagramKey,
  lang: AppLanguage
): ReactElement {
  switch (key) {
    case 'force-arrows':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eff6ff" />
          <line x1="70" y1="224" x2="570" y2="224" stroke="#475569" strokeWidth="4" />
          <rect x="240" y="138" width="140" height="84" rx="10" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="3" />
          <text x="310" y="185" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
            {L(lang, 'Mass (m)', 'ద్రవ్యరాశి (m)')}
          </text>
          <line x1="115" y1="180" x2="230" y2="180" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <polygon points="236,180 218,168 218,192" fill="#dc2626" />
          <text x="165" y="158" textAnchor="middle" fill="#b91c1c" fontSize="14" fontWeight="800">
            {L(lang, 'Applied Force (F)', 'ప్రయోగ బలం (F)')}
          </text>
          <line x1="384" y1="212" x2="478" y2="212" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <polygon points="380,212 396,202 396,222" fill="#f59e0b" />
          <text x="442" y="195" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800">
            {L(lang, 'Friction (f)', 'ఘర్షణ (f)')}
          </text>
          <line x1="310" y1="138" x2="310" y2="86" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
          <polygon points="310,78 301,94 319,94" fill="#0d9488" />
          <text x="310" y="70" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="800">
            {L(lang, 'Normal Force (N)', 'లంబ బలం (N)')}
          </text>
          <line x1="310" y1="224" x2="310" y2="264" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
          <polygon points="310,272 301,256 319,256" fill="#7c3aed" />
          <text x="380" y="264" fill="#5b21b6" fontSize="13" fontWeight="800">
            {L(lang, 'Gravity (mg)', 'గురుత్వాకర్షణ (mg)')}
          </text>
          <text x="320" y="34" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="800">
            {L(lang, 'Forces Acting on a Moving Block (F = m × a)', 'కదులుతున్న వస్తువుపై పనిచేసే బలాలు (F = m × a)')}
          </text>
        </svg>
      );

    case 'pressure-area':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0f9ff" />
          <text x="320" y="42" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800">
            {L(lang, 'Pressure = Force ÷ Area (P = F / A)', 'పీడనం = బలం ÷ వైశాల్యం (P = F / A)')}
          </text>
          {/* Small area = High pressure */}
          <rect x="64" y="206" width="212" height="36" rx="8" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
          <polygon points="170,206 154,132 186,132" fill="#dc2626" />
          <line x1="170" y1="84" x2="170" y2="124" stroke="#1e293b" strokeWidth="5" />
          <polygon points="170,130 160,114 180,114" fill="#1e293b" />
          <text x="170" y="76" textAnchor="middle" fill="#b91c1c" fontSize="14" fontWeight="800">
            {L(lang, 'Same Force (F)', 'అదే బలం (F)')}
          </text>
          <text x="170" y="268" textAnchor="middle" fill="#9a3412" fontSize="14" fontWeight="800">
            {L(lang, 'Small Area → HIGH Pressure', 'తక్కువ వైశాల్యం → ఎక్కువ పీడనం')}
          </text>
          {/* Large area = Low pressure */}
          <rect x="364" y="206" width="212" height="36" rx="8" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.5" />
          <rect x="392" y="154" width="156" height="52" rx="8" fill="#0284c7" />
          <line x1="470" y1="84" x2="470" y2="144" stroke="#1e293b" strokeWidth="5" />
          <polygon points="470,152 460,136 480,136" fill="#1e293b" />
          <text x="470" y="76" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800">
            {L(lang, 'Same Force (F)', 'అదే బలం (F)')}
          </text>
          <text x="470" y="268" textAnchor="middle" fill="#166534" fontSize="14" fontWeight="800">
            {L(lang, 'Large Area → LOW Pressure', 'ఎక్కువ వైశాల్యం → తక్కువ పీడనం')}
          </text>
        </svg>
      );

    case 'motion-distance-time':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#ecfeff" />
          {[1, 2, 3, 4].map((i) => (
            <line key={`gh-${i}`} x1="90" y1={236 - i * 42} x2="540" y2={236 - i * 42} stroke="#cffafe" strokeWidth="1.5" />
          ))}
          <line x1="90" y1="236" x2="540" y2="236" stroke="#0f172a" strokeWidth="3.5" />
          <line x1="90" y1="54" x2="90" y2="236" stroke="#0f172a" strokeWidth="3.5" />
          <line x1="90" y1="236" x2="310" y2="96" stroke="#0284c7" strokeWidth="5" />
          <line x1="310" y1="96" x2="495" y2="96" stroke="#d97706" strokeWidth="5" />
          <circle cx="310" cy="96" r="6" fill="#0f172a" />
          <text x="175" y="138" fill="#0369a1" fontSize="14" fontWeight="800">{L(lang, 'Uniform Speed', 'సమ వేగం')}</text>
          <text x="402" y="80" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800">{L(lang, 'At Rest (Zero Speed)', 'విరామ స్థితి')}</text>
          <text x="315" y="274" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">{L(lang, 'Time (s) →', 'సమయం (s) →')}</text>
          <text x="42" y="148" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800" transform="rotate(-90 42 148)">{L(lang, 'Distance (m)', 'దూరం (m)')}</text>
          <text x="320" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800">
            {L(lang, 'Distance–Time Graph (Speed = Distance / Time)', 'దూరం–సమయం గ్రాఫ్ (వేగం = దూరం / సమయం)')}
          </text>
        </svg>
      );

    case 'light-rays':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fffbeb" />
          <rect x="110" y="220" width="420" height="18" rx="4" fill="#64748b" />
          <text x="320" y="258" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
            {L(lang, 'Polished Mirror Surface', 'సమతల దర్పణం')}
          </text>
          <line x1="320" y1="54" x2="320" y2="220" stroke="#7c3aed" strokeWidth="3" strokeDasharray="6 5" />
          <line x1="150" y1="74" x2="320" y2="220" stroke="#dc2626" strokeWidth="5" />
          <line x1="320" y1="220" x2="490" y2="74" stroke="#0d9488" strokeWidth="5" />
          <path d="M 320 176 A 44 44 0 0 0 286 191" fill="none" stroke="#dc2626" strokeWidth="2.5" />
          <path d="M 320 176 A 44 44 0 0 1 354 191" fill="none" stroke="#0d9488" strokeWidth="2.5" />
          <text x="292" y="168" fill="#b91c1c" fontSize="14" fontWeight="800">∠i</text>
          <text x="334" y="168" fill="#0f766e" fontSize="14" fontWeight="800">∠r</text>
          <text x="190" y="102" fill="#b91c1c" fontSize="14" fontWeight="800">{L(lang, 'Incident Ray', 'పతన కిరణం')}</text>
          <text x="455" y="102" textAnchor="end" fill="#0f766e" fontSize="14" fontWeight="800">{L(lang, 'Reflected Ray', 'పరావర్తన కిరణం')}</text>
          <text x="320" y="38" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="800">
            {L(lang, 'Normal Line · Law of Reflection: ∠i = ∠r', 'లంబం · పరావర్తన నియమం: ∠i = ∠r')}
          </text>
        </svg>
      );

    case 'heat-transfer':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fff7ed" />
          <text x="320" y="46" textAnchor="middle" fill="#9a3412" fontSize="17" fontWeight="800">
            {L(lang, 'Three Modes of Heat Transfer', 'ఉష్ణ ప్రసరణ మూడు విధానాలు')}
          </text>
          {[
            { x: 112, t: L(lang, 'Conduction', 'వహనం'), s: L(lang, 'Through solids', 'ఘన పదార్థాలలో'), ex: L(lang, 'Metal spoon', 'లోహపు చెంచా'), c: '#dc2626' },
            { x: 320, t: L(lang, 'Convection', 'సంవహనం'), s: L(lang, 'Liquids & gases', 'ద్రవ, వాయువులలో'), ex: L(lang, 'Boiling water', 'మరుగుతున్న నీరు'), c: '#d97706' },
            { x: 528, t: L(lang, 'Radiation', 'వికిరణం'), s: L(lang, 'No medium needed', 'యానకం అవసరం లేదు'), ex: L(lang, 'Sunlight', 'సూర్యరశ్మి'), c: '#0284c7' },
          ].map((h) => (
            <g key={h.t}>
              <rect x={h.x - 84} y="82" width="168" height="162" rx="18" fill="#ffffff" stroke={h.c} strokeWidth="3.5" />
              <text x={h.x} y="128" textAnchor="middle" fill={h.c} fontSize="17" fontWeight="800">{h.t}</text>
              <text x={h.x} y="164" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">{h.s}</text>
              <rect x={h.x - 62} y="188" width="124" height="32" rx="10" fill={h.c} fillOpacity="0.12" />
              <text x={h.x} y="209" textAnchor="middle" fill={h.c} fontSize="12.5" fontWeight="800">{h.ex}</text>
            </g>
          ))}
        </svg>
      );

    case 'gravitation-orbit':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#0f172a" />
          <ellipse cx="320" cy="150" rx="200" ry="88" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="7 5" />
          <circle cx="320" cy="150" r="46" fill="#2563eb" />
          <text x="320" y="156" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">{L(lang, 'Earth (M)', 'భూమి (M)')}</text>
          <circle cx="514" cy="128" r="18" fill="#e2e8f0" />
          <text x="514" y="100" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="800">{L(lang, 'Moon (m)', 'చంద్రుడు (m)')}</text>
          <line x1="368" y1="146" x2="494" y2="130" stroke="#facc15" strokeWidth="3" />
          <text x="430" y="128" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">d</text>
          <text x="320" y="272" textAnchor="middle" fill="#fde047" fontSize="16" fontWeight="800">
            F = G (M × m) / d²
          </text>
        </svg>
      );

    case 'solutions-mix':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0f9ff" />
          <text x="320" y="46" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800">
            {L(lang, 'How a Solution Forms', 'ద్రావణం ఏర్పడే విధానం')}
          </text>
          <rect x="64" y="96" width="144" height="122" rx="18" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
          <text x="136" y="146" textAnchor="middle" fill="#9a3412" fontSize="16" fontWeight="800">{L(lang, 'Solute', 'ద్రావితం')}</text>
          <text x="136" y="176" textAnchor="middle" fill="#7c2d12" fontSize="13" fontWeight="700">{L(lang, 'Salt / Sugar', 'ఉప్పు / చక్కెర')}</text>
          <text x="230" y="166" textAnchor="middle" fill="#0f172a" fontSize="30" fontWeight="800">+</text>
          <rect x="252" y="96" width="144" height="122" rx="18" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
          <text x="324" y="146" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800">{L(lang, 'Solvent', 'ద్రావణి')}</text>
          <text x="324" y="176" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="700">{L(lang, 'Water', 'నీరు')}</text>
          <text x="418" y="166" textAnchor="middle" fill="#0f172a" fontSize="30" fontWeight="800">=</text>
          <rect x="440" y="96" width="148" height="122" rx="18" fill="#99f6e4" stroke="#0f766e" strokeWidth="3" />
          <text x="514" y="146" textAnchor="middle" fill="#134e4a" fontSize="16" fontWeight="800">{L(lang, 'Solution', 'ద్రావణం')}</text>
          <text x="514" y="176" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="700">{L(lang, 'Uniform Mix', 'సజాతీయ మిశ్రమం')}</text>
          <text x="320" y="260" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">
            {L(lang, 'Concentration = (Mass of Solute ÷ Mass of Solution) × 100', 'గాఢత = (ద్రావిత ద్రవ్యరాశి ÷ ద్రావణ ద్రవ్యరాశి) × 100')}
          </text>
        </svg>
      );

    case 'metals-nonmetals':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f8fafc" />
          <text x="320" y="44" textAnchor="middle" fill="#1e293b" fontSize="17" fontWeight="800">
            {L(lang, 'Metals vs Non-Metals Comparison', 'లోహాలు మరియు అలోహాల పోలిక')}
          </text>
          <rect x="52" y="72" width="248" height="186" rx="20" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
          <text x="176" y="108" textAnchor="middle" fill="#1e3a8a" fontSize="18" fontWeight="800">{L(lang, 'Metals', 'లోహాలు')}</text>
          {[
            L(lang, '• Shiny & lustrous surface', '• మెరిసే ఉపరితలం'),
            L(lang, '• Good heat & electric conductors', '• మంచి ఉష్ణ, విద్యుత్ వాహకాలు'),
            L(lang, '• Malleable & ductile', '• రేకులు, తీగలుగా మలచవచ్చు'),
            L(lang, '• Ex: Iron, Copper, Gold', '• ఉదా: ఇనుము, రాగి, బంగారం'),
          ].map((ln, i) => (
            <text key={i} x="76" y={144 + i * 28} fill="#1e3a8a" fontSize="13" fontWeight="700">{ln}</text>
          ))}
          <rect x="340" y="72" width="248" height="186" rx="20" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <text x="464" y="108" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800">{L(lang, 'Non-Metals', 'అలోహాలు')}</text>
          {[
            L(lang, '• Dull appearance', '• మసకగా కనిపిస్తాయి'),
            L(lang, '• Poor conductors (insulators)', '• అవాహకాలు'),
            L(lang, '• Brittle when solid', '• సులభంగా విరుగుతాయి'),
            L(lang, '• Ex: Oxygen, Carbon, Sulphur', '• ఉదా: ఆక్సిజన్, కార్బన్, సల్ఫర్'),
          ].map((ln, i) => (
            <text key={i} x="364" y={144 + i * 28} fill="#78350f" fontSize="13" fontWeight="700">{ln}</text>
          ))}
        </svg>
      );

    case 'physical-chemical-change':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0f9ff" />
          <text x="320" y="44" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800">
            {L(lang, 'Physical Change vs Chemical Change', 'భౌతిక మార్పు vs రసాయన మార్పు')}
          </text>
          <rect x="52" y="74" width="248" height="182" rx="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <text x="176" y="110" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800">{L(lang, 'Physical Change', 'భౌతిక మార్పు')}</text>
          <text x="176" y="146" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="700">{L(lang, 'No new substance formed', 'కొత్త పదార్థం ఏర్పడదు')}</text>
          <text x="176" y="178" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="700">{L(lang, 'Often reversible', 'సాధారణంగా తిరిగి మార్చవచ్చు')}</text>
          <text x="176" y="218" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{L(lang, 'Ice ⇄ Water · Tearing Paper', 'మంచు ⇄ నీరు · కాగితం చించడం')}</text>

          <rect x="340" y="74" width="248" height="182" rx="20" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
          <text x="464" y="110" textAnchor="middle" fill="#991b1b" fontSize="17" fontWeight="800">{L(lang, 'Chemical Change', 'రసాయన మార్పు')}</text>
          <text x="464" y="146" textAnchor="middle" fill="#b91c1c" fontSize="13.5" fontWeight="700">{L(lang, 'New substance is formed', 'కొత్త పదార్థం ఏర్పడుతుంది')}</text>
          <text x="464" y="178" textAnchor="middle" fill="#b91c1c" fontSize="13.5" fontWeight="700">{L(lang, 'Usually irreversible', 'తిరిగి మార్చలేము')}</text>
          <text x="464" y="218" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{L(lang, 'Rusting · Burning · Cooking', 'తుప్పు · దహనం · వంట')}</text>
        </svg>
      );

    case 'science-method':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="48" textAnchor="middle" fill="#312e81" fontSize="17" fontWeight="800">
            {L(lang, 'Steps of Scientific Investigation', 'శాస్త్రీయ పరిశోధనా సోపానాలు')}
          </text>
          {[
            { x: 46, n: '1', t: L(lang, 'Observe', 'పరిశీలించు'), c: '#4f46e5' },
            { x: 192, n: '2', t: L(lang, 'Question', 'ప్రశ్నించు'), c: '#7c3aed' },
            { x: 338, n: '3', t: L(lang, 'Experiment', 'ప్రయోగం'), c: '#0284c7' },
            { x: 484, n: '4', t: L(lang, 'Conclude', 'నిర్ధారించు'), c: '#0d9488' },
          ].map((s, i) => (
            <g key={s.n}>
              <rect x={s.x} y="102" width="118" height="122" rx="18" fill="#ffffff" stroke={s.c} strokeWidth="3.5" />
              <circle cx={s.x + 59} cy="138" r="18" fill={s.c} />
              <text x={s.x + 59} y="144" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">{s.n}</text>
              <text x={s.x + 59} y="190" textAnchor="middle" fill="#1e293b" fontSize="14.5" fontWeight="800">{s.t}</text>
              {i < 3 && <text x={s.x + 132} y="168" textAnchor="middle" fill="#6366f1" fontSize="22" fontWeight="800">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'sense-organs':
    case 'body-systems':
    case 'healthy-habits':
    case 'adolescence-growth':
    case 'health-shield':
    case 'tissues-layers':
    case 'ecosystem-foodchain':
    case 'diversity-plants-animals':
    case 'animal-habitats': {
      const items =
        key === 'sense-organs'
          ? [L(lang, 'Eyes\n(See)', 'కళ్లు\n(చూపు)'), L(lang, 'Ears\n(Hear)', 'చెవులు\n(వినికిడి)'), L(lang, 'Nose\n(Smell)', 'ముక్కు\n(వాసన)'), L(lang, 'Tongue\n(Taste)', 'నాలుక\n(రుచి)'), L(lang, 'Skin\n(Touch)', 'చర్మం\n(స్పర్శ)')]
          : key === 'ecosystem-foodchain'
            ? [L(lang, 'Sun\nEnergy', 'సూర్య\nశక్తి'), L(lang, 'Plants\n(Producer)', 'మొక్కలు\n(ఉత్పత్తి)'), L(lang, 'Deer\n(Herbivore)', 'జింక\n(శాకాహారి)'), L(lang, 'Lion\n(Carnivore)', 'సింహం\n(మాంసాహారి)')]
            : key === 'body-systems'
              ? [L(lang, 'Digestive\n(Food)', 'జీర్ణ\nవ్యవస్థ'), L(lang, 'Respiratory\n(Breathing)', 'శ్వాస\nవ్యవస్థ'), L(lang, 'Circulatory\n(Blood)', 'రక్త\nప్రసరణ'), L(lang, 'Nervous\n(Control)', 'నాడీ\nవ్యవస్థ')]
              : key === 'tissues-layers'
                ? [L(lang, 'Epithelial\n(Cover)', 'ఉపకళా\nకణజాలం'), L(lang, 'Muscular\n(Move)', 'కండర\nకణజాలం'), L(lang, 'Connective\n(Support)', 'సంయోజక\nకణజాలం'), L(lang, 'Nervous\n(Signals)', 'నాడీ\nకణజాలం')]
                : key === 'animal-habitats'
                  ? [L(lang, 'Forest\n(Trees)', 'అడవి\n(చెట్లు)'), L(lang, 'Desert\n(Sand)', 'ఎడారి\n(ఇసుక)'), L(lang, 'Aquatic\n(Water)', 'జల\n(నీరు)'), L(lang, 'Polar\n(Ice)', 'ధ్రువ\n(మంచు)')]
                  : key === 'adolescence-growth'
                    ? [L(lang, 'Childhood\n(0–10 yrs)', 'బాల్యం\n(0–10 సం.)'), L(lang, 'Adolescence\n(11–18 yrs)', 'కౌమారం\n(11–18 సం.)'), L(lang, 'Adulthood\n(19+ yrs)', 'యుక్తవయస్సు\n(19+ సం.)')]
                    : key === 'health-shield' || key === 'healthy-habits'
                      ? [L(lang, 'Balanced\nFood', 'సమతుల్య\nఆహారం'), L(lang, 'Clean\nHygiene', 'వ్యక్తిగత\nశుభ్రత'), L(lang, 'Daily\nExercise', 'రోజువారీ\nవ్యాయామం'), L(lang, 'Sleep &\nVaccines', 'నిద్ర &\nటీకాలు')]
                      : [L(lang, 'Herbs\n(Soft Stem)', 'మూలికలు\n(మెత్తని)'), L(lang, 'Shrubs\n(Woody Base)', 'పొదలు\n(గట్టి)'), L(lang, 'Trees\n(Tall Trunk)', 'చెట్లు\n(పెద్దవి)'), L(lang, 'Animals\n(Habitats)', 'జంతువులు\n(ఆవాసాలు)')];
      const heading =
        key === 'sense-organs'
          ? L(lang, 'Five Human Sense Organs', 'మానవుని ఐదు జ్ఞానేంద్రియాలు')
          : key === 'ecosystem-foodchain'
            ? L(lang, 'Energy Flow in a Food Chain', 'ఆహార గొలుసులో శక్తి ప్రవాహం')
            : key === 'body-systems'
              ? L(lang, 'Major Human Body Systems', 'మానవ శరీర ప్రధాన వ్యవస్థలు')
              : key === 'tissues-layers'
                ? L(lang, 'Four Main Animal Tissue Types', 'జంతు కణజాలాల నాలుగు రకాలు')
                : key === 'animal-habitats'
                  ? L(lang, 'Major Natural Animal Habitats', 'ప్రధాన సహజ జంతు ఆవాసాలు')
                  : key === 'adolescence-growth'
                    ? L(lang, 'Stages of Human Growth', 'మానవ పెరుగుదల దశలు')
                    : key === 'health-shield' || key === 'healthy-habits'
                      ? L(lang, 'Four Pillars of Good Health', 'మంచి ఆరోగ్య నాలుగు స్తంభాలు')
                      : L(lang, 'Diversity in Plants & Animals', 'మొక్కలు మరియు జంతువుల వైవిధ్యం');
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0fdfa" />
          <text x="320" y="52" textAnchor="middle" fill="#134e4a" fontSize="17" fontWeight="800">{heading}</text>
          {items.map((lbl, idx, arr) => {
            const w = arr.length === 5 ? 104 : arr.length === 3 ? 162 : 128;
            const gap = arr.length === 5 ? 16 : 22;
            const sx = (640 - (arr.length * w + (arr.length - 1) * gap)) / 2;
            const x = sx + idx * (w + gap);
            const lines = lbl.split('\n');
            return (
              <g key={lbl}>
                <rect x={x} y="96" width={w} height="118" rx="18" fill="#ffffff" stroke="#0d9488" strokeWidth="3" />
                {lines.map((ln, li) => (
                  <text key={li} x={x + w / 2} y={148 + li * 24} textAnchor="middle" fill="#134e4a" fontSize="13.5" fontWeight="800">
                    {ln}
                  </text>
                ))}
                {(key === 'ecosystem-foodchain' || key === 'adolescence-growth') && idx < arr.length - 1 && (
                  <text x={x + w + gap / 2} y="162" textAnchor="middle" fill="#0f766e" fontSize="22" fontWeight="800">→</text>
                )}
              </g>
            );
          })}
        </svg>
      );
    }

    case 'french-estates':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fffbeb" />
          <text x="320" y="42" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">
            {L(lang, 'French Society Before 1789 (Three Estates)', '1789కి ముందు ఫ్రెంచ్ సమాజం (మూడు ఎస్టేట్లు)')}
          </text>
          <polygon points="320,66 250,126 390,126" fill="#7c3aed" />
          <text x="320" y="112" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="800">{L(lang, '1st: Clergy', '1వ: మతాధికారులు')}</text>
          <polygon points="244,132 396,132 454,190 186,190" fill="#0284c7" />
          <text x="320" y="166" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800">{L(lang, '2nd Estate: Nobility (Privileged)', '2వ ఎస్టేట్: ప్రభువులు')}</text>
          <polygon points="180,196 460,196 528,256 112,256" fill="#d97706" />
          <text x="320" y="232" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">{L(lang, '3rd Estate: 90%+ People (Paid ALL Taxes)', '3వ ఎస్టేట్: సామాన్య ప్రజలు (పన్నులన్నీ వీరిపైనే)')}</text>
        </svg>
      );

    case 'oceans-continents-map':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#bae6fd" />
          <text x="320" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800">
            {L(lang, '7 Continents & 5 Major Oceans of Earth', 'భూమిపై 7 ఖండాలు & 5 మహాసముద్రాలు')}
          </text>
          {[
            { cx: 140, cy: 112, rx: 58, ry: 34, n: L(lang, 'N. America', 'ఉ. అమెరికా') },
            { cx: 185, cy: 196, rx: 36, ry: 44, n: L(lang, 'S. America', 'ద. అమెరికా') },
            { cx: 318, cy: 100, rx: 38, ry: 22, n: L(lang, 'Europe', 'ఐరోపా') },
            { cx: 332, cy: 176, rx: 46, ry: 48, n: L(lang, 'Africa', 'ఆఫ్రికా') },
            { cx: 445, cy: 118, rx: 76, ry: 42, n: L(lang, 'Asia', 'ఆసియా') },
            { cx: 506, cy: 212, rx: 40, ry: 24, n: L(lang, 'Australia', 'ఆస్ట్రేలియా') },
            { cx: 320, cy: 274, rx: 140, ry: 16, n: L(lang, 'Antarctica', 'అంటార్కిటికా') },
          ].map((c) => (
            <g key={c.n}>
              <ellipse cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill="#86efac" stroke="#15803d" strokeWidth="2.5" />
              <text x={c.cx} y={c.cy + 4} textAnchor="middle" fill="#14532d" fontSize="11.5" fontWeight="800">{c.n}</text>
            </g>
          ))}
          <text x="68" y="182" fill="#0369a1" fontSize="11.5" fontWeight="800">{L(lang, 'Pacific', 'పసిఫిక్')}</text>
          <text x="252" y="150" fill="#0369a1" fontSize="11.5" fontWeight="800">{L(lang, 'Atlantic', 'అట్లాంటిక్')}</text>
          <text x="415" y="200" fill="#0369a1" fontSize="11.5" fontWeight="800">{L(lang, 'Indian Ocean', 'హిందూ')}</text>
        </svg>
      );

    case 'climate-zones':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0f9ff" />
          <text x="320" y="38" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">
            {L(lang, 'Major Heat / Climate Zones of the Earth', 'భూమి యొక్క ప్రధాన శీతోష్ణస్థితి మండలాలు')}
          </text>
          <clipPath id="earthClip"><circle cx="240" cy="160" r="102" /></clipPath>
          <g clipPath="url(#earthClip)">
            <rect x="130" y="58" width="220" height="36" fill="#bae6fd" />
            <rect x="130" y="94" width="220" height="40" fill="#86efac" />
            <rect x="130" y="134" width="220" height="52" fill="#fdba74" />
            <rect x="130" y="186" width="220" height="40" fill="#86efac" />
            <rect x="130" y="226" width="220" height="36" fill="#bae6fd" />
          </g>
          <circle cx="240" cy="160" r="102" fill="none" stroke="#1e293b" strokeWidth="3.5" />
          <text x="380" y="84" fill="#0369a1" fontSize="14" fontWeight="800">{L(lang, 'Frigid Zone (Very Cold)', 'శీతల మండలం (చాలా చలి)')}</text>
          <text x="380" y="122" fill="#15803d" fontSize="14" fontWeight="800">{L(lang, 'Temperate Zone (Mild)', 'సమశీతోష్ణ మండలం')}</text>
          <text x="380" y="164" fill="#c2410c" fontSize="14" fontWeight="800">{L(lang, 'Torrid Zone (Hot · Equator)', 'ఉష్ణ మండలం (వేడి)')}</text>
          <text x="380" y="210" fill="#15803d" fontSize="14" fontWeight="800">{L(lang, 'Temperate Zone', 'సమశీతోష్ణ మండలం')}</text>
          <text x="380" y="246" fill="#0369a1" fontSize="14" fontWeight="800">{L(lang, 'Frigid Zone (South Pole)', 'శీతల మండలం')}</text>
        </svg>
      );

    case 'family-tree':
    case 'community-helpers':
    case 'neighborhood-safety':
    case 'simple-map-legend':
    case 'weather-instruments': {
      if (key === 'simple-map-legend') {
        return (
          <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
            <rect width="640" height="300" fill="#fffbeb" />
            <text x="320" y="46" textAnchor="middle" fill="#78350f" fontSize="18" fontWeight="800">
              {L(lang, 'Map Color Key (Legend)', 'పట రంగుల సూచిక')}
            </text>
            {[
              { col: '#0284c7', lbl: L(lang, 'Blue = Rivers, Lakes & Oceans', 'నీలం = నదులు, సరస్సులు & సముద్రాలు') },
              { col: '#16a34a', lbl: L(lang, 'Green = Plains & Forests', 'ఆకుపచ్చ = మైదానాలు & అడవులు') },
              { col: '#92400e', lbl: L(lang, 'Brown = Hills & Mountains', 'గోధుమ = కొండలు & పర్వతాలు') },
              { col: '#dc2626', lbl: L(lang, 'Red = Roads & Major Cities', 'ఎరుపు = రహదారులు & నగరాలు') },
            ].map((it, i) => (
              <g key={it.col} transform={`translate(110 ${78 + i * 48})`}>
                <rect width="46" height="30" rx="8" fill={it.col} />
                <text x="64" y="21" fill="#1e293b" fontSize="16" fontWeight="800">{it.lbl}</text>
              </g>
            ))}
          </svg>
        );
      }
      const blocks =
        key === 'community-helpers'
          ? [L(lang, 'Teacher\n(School)', 'ఉపాధ్యాయుడు\n(పాఠశాల)'), L(lang, 'Doctor\n(Hospital)', 'వైద్యుడు\n(ఆసుపత్రి)'), L(lang, 'Farmer\n(Food)', 'రైతు\n(ఆహారం)'), L(lang, 'Firefighter\n(Safety)', 'అగ్నిమాపక\n(రక్షణ)')]
          : key === 'neighborhood-safety'
            ? [L(lang, 'Red Light\nSTOP', 'ఎరుపు లైట్\nఆగండి'), L(lang, 'Yellow Light\nWAIT', 'పసుపు లైట్\nవేచి ఉండండి'), L(lang, 'Green Light\nGO SAFE', 'ఆకుపచ్చ\nవెళ్ళండి'), L(lang, 'Emergency\n112 / 108', 'అత్యవసరం\n112 / 108')]
            : key === 'weather-instruments'
              ? [L(lang, 'Thermometer\n(Temp °C)', 'థర్మామీటర్\n(ఉష్ణోగ్రత)'), L(lang, 'Rain Gauge\n(Rainfall)', 'వర్షమాపకం\n(వర్షపాతం)'), L(lang, 'Anemometer\n(Wind Speed)', 'అనిమోమీటర్\n(గాలి వేగం)'), L(lang, 'Barometer\n(Air Press.)', 'బారోమీటర్\n(పీడనం)')]
              : [L(lang, 'Grandparents', 'తాత-నానమ్మలు'), L(lang, 'Parents', 'తల్లిదండ్రులు'), L(lang, 'Children', 'పిల్లలు')];
      const title =
        key === 'community-helpers'
          ? L(lang, 'Our School & Community Helpers', 'మన సమాజ సహాయకులు')
          : key === 'neighborhood-safety'
            ? L(lang, 'Road Safety & Emergency Guide', 'రహదారి భద్రత & అత్యవసర సూచనలు')
            : key === 'weather-instruments'
              ? L(lang, 'Common Weather Measuring Instruments', 'వాతావరణ కొలత పరికరాలు')
              : L(lang, 'Generations in a Family', 'కుటుంబ సభ్యులు & తరాలు');
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fffbeb" />
          <text x="320" y="54" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">{title}</text>
          {blocks.map((lbl, idx, arr) => {
            const w = arr.length === 4 ? 128 : 156;
            const gap = 22;
            const sx = (640 - (arr.length * w + (arr.length - 1) * gap)) / 2;
            const x = sx + idx * (w + gap);
            const lines = lbl.split('\n');
            return (
              <g key={lbl}>
                <rect x={x} y="102" width={w} height="110" rx="18" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
                {lines.map((ln, li) => (
                  <text key={li} x={x + w / 2} y={150 + li * 22} textAnchor="middle" fill="#78350f" fontSize="14" fontWeight="800">
                    {ln}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      );
    }

    case 'circle-parts':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <circle cx="280" cy="154" r="96" fill="#ccfbf1" stroke="#0f766e" strokeWidth="4" />
          <line x1="184" y1="154" x2="376" y2="154" stroke="#dc2626" strokeWidth="4" />
          <line x1="280" y1="154" x2="280" y2="58" stroke="#4f46e5" strokeWidth="4" />
          <line x1="204" y1="212" x2="356" y2="212" stroke="#d97706" strokeWidth="4" />
          <circle cx="280" cy="154" r="6" fill="#0f172a" />
          <text x="415" y="96" fill="#4338ca" fontSize="14" fontWeight="800">{L(lang, '● Radius (r): Center to edge', '● వ్యాసార్థం (r)')}</text>
          <text x="415" y="138" fill="#b91c1c" fontSize="14" fontWeight="800">{L(lang, '● Diameter (d = 2r)', '● వ్యాసం (d = 2r)')}</text>
          <text x="415" y="180" fill="#b45309" fontSize="14" fontWeight="800">{L(lang, '● Chord: joins two points', '● జ్యా (Chord)')}</text>
          <text x="415" y="222" fill="#0f766e" fontSize="14" fontWeight="800">{L(lang, '● Circumference = 2πr', '● పరిధి = 2πr')}</text>
        </svg>
      );

    case 'decimals-grid':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="38" textAnchor="middle" fill="#312e81" fontSize="16" fontWeight="800">
            {L(lang, '10 × 10 Decimal Grid: Shaded = 0.35 (35 hundredths)', '10 × 10 దశాంశ గ్రిడ్: 0.35 (35/100)')}
          </text>
          <g transform="translate(112 58)">
            {Array.from({ length: 100 }).map((_, idx) => {
              const r = Math.floor(idx / 10);
              const c = idx % 10;
              return (
                <rect
                  key={idx}
                  x={c * 20}
                  y={r * 20}
                  width="18"
                  height="18"
                  rx="2"
                  fill={idx < 35 ? '#7c3aed' : '#ffffff'}
                  stroke="#c7d2fe"
                  strokeWidth="1"
                />
              );
            })}
          </g>
          <rect x="358" y="96" width="212" height="118" rx="18" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.5" />
          <text x="464" y="138" textAnchor="middle" fill="#4c1d95" fontSize="22" fontWeight="800">0.35 = 35/100</text>
          <text x="464" y="172" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700">{L(lang, '3 tenths + 5 hundredths', '3 దశాంశాలు + 5 శతాంశాలు')}</text>
          <text x="464" y="196" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="800">= 3/10 + 5/100</text>
        </svg>
      );

    case 'algebra-balance':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f5f3ff" />
          <text x="320" y="42" textAnchor="middle" fill="#4c1d95" fontSize="17" fontWeight="800">
            {L(lang, 'Balancing Equation: x + 3 = 7  ⇒  x = 4', 'సమీకరణ త్రాసు: x + 3 = 7  ⇒  x = 4')}
          </text>
          <polygon points="320,174 282,250 358,250" fill="#4f46e5" />
          <rect x="130" y="162" width="380" height="14" rx="7" fill="#312e81" />
          <rect x="148" y="110" width="66" height="52" rx="10" fill="#7c3aed" />
          <text x="181" y="143" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">x</text>
          <rect x="226" y="116" width="54" height="46" rx="10" fill="#0ea5e9" />
          <text x="253" y="146" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="800">+3</text>
          <rect x="380" y="106" width="108" height="56" rx="10" fill="#0d9488" />
          <text x="434" y="142" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">7</text>
          <text x="320" y="276" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
            {L(lang, 'Subtract 3 from both sides to keep the scale balanced', 'రెండు వైపులా 3 తీసివేస్తే x విలువ తెలుస్తుంది')}
          </text>
        </svg>
      );

    case 'exponents-powers':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="42" textAnchor="middle" fill="#1e3a8a" fontSize="17" fontWeight="800">
            {L(lang, 'How Powers of 2 Grow (2ⁿ)', '2 యొక్క ఘాతాంకాల పెరుగుదల (2ⁿ)')}
          </text>
          {[
            { x: 110, h: 24, p: '2⁰ = 1', c: '#64748b' },
            { x: 210, h: 46, p: '2¹ = 2', c: '#3b82f6' },
            { x: 310, h: 86, p: '2² = 4', c: '#6366f1' },
            { x: 410, h: 132, p: '2³ = 8', c: '#7c3aed' },
            { x: 510, h: 184, p: '2⁴ = 16', c: '#0d9488' },
          ].map((b) => (
            <g key={b.p}>
              <rect x={b.x - 28} y={240 - b.h} width="56" height={b.h} rx="8" fill={b.c} />
              <text x={b.x} y={266} textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">{b.p}</text>
            </g>
          ))}
        </svg>
      );

    case 'multiplication-array':
    case 'division-groups':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0fdf4" />
          <text x="320" y="44" textAnchor="middle" fill="#14532d" fontSize="17" fontWeight="800">
            {key === 'division-groups'
              ? L(lang, 'Fair Sharing: 12 ÷ 3 = 4 in each equal group', 'సమాన విభజన: 12 ÷ 3 = 4')
              : L(lang, 'Multiplication Array: 3 rows × 4 columns = 12', 'గుణకార అమరిక: 3 × 4 = 12')}
          </text>
          {[0, 1, 2].map((g) => (
            <g key={g}>
              <rect x={76 + g * 176} y="82" width="136" height="148" rx="18" fill="#ffffff" stroke="#16a34a" strokeWidth="2.5" strokeDasharray={key === 'division-groups' ? '6 4' : undefined} />
              {[0, 1, 2, 3].map((d) => (
                <circle key={d} cx={116 + g * 176 + (d % 2) * 56} cy={126 + Math.floor(d / 2) * 58} r="16" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
              ))}
              <text x={144 + g * 176} y="256" textAnchor="middle" fill="#166534" fontSize="14" fontWeight="800">
                {L(lang, `Group ${g + 1} (4)`, `సమూహం ${g + 1} (4)`)}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'measurement-ruler':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fffbeb" />
          <text x="320" y="48" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">
            {L(lang, 'Measuring Length with a Centimeter Ruler', 'సెంటీమీటర్ స్కేలుతో పొడవు కొలత')}
          </text>
          <rect x="80" y="96" width="350" height="32" rx="6" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
          <polygon points="430,96 470,112 430,128" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
          <rect x="80" y="156" width="480" height="62" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="3" />
          {Array.from({ length: 11 }).map((_, cm) => (
            <g key={cm}>
              <line x1={80 + cm * 48} y1="156" x2={80 + cm * 48} y2="184" stroke="#0f172a" strokeWidth="2.5" />
              <text x={80 + cm * 48} y="206" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{cm}</text>
            </g>
          ))}
          <text x="275" y="256" textAnchor="middle" fill="#b45309" fontSize="15" fontWeight="800">
            {L(lang, 'Pencil Length ≈ 8.1 cm (start from 0 mark)', 'పెన్సిల్ పొడవు ≈ 8.1 cm (0 నుండి కొలవండి)')}
          </text>
        </svg>
      );

    case 'ratio-bars':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="46" textAnchor="middle" fill="#312e81" fontSize="17" fontWeight="800">
            {L(lang, 'Equivalent Ratios & Proportion (2 : 3 = 4 : 6)', 'సమాన నిష్పత్తులు మరియు అనుపాతం (2 : 3 = 4 : 6)')}
          </text>
          <text x="90" y="114" fill="#4c1d95" fontSize="15" fontWeight="800">2 : 3</text>
          <rect x="160" y="88" width="160" height="44" rx="8" fill="#7c3aed" />
          <rect x="324" y="88" width="240" height="44" rx="8" fill="#0ea5e9" />
          <text x="90" y="198" fill="#4c1d95" fontSize="15" fontWeight="800">4 : 6</text>
          {[0, 1].map((i) => <rect key={`a-${i}`} x={160 + i * 80} y="172" width="76" height="44" rx="6" fill="#8b5cf6" />)}
          {[0, 1, 2].map((i) => <rect key={`b-${i}`} x={324 + i * 80} y="172" width="76" height="44" rx="6" fill="#38bdf8" />)}
          <text x="320" y="256" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700">
            {L(lang, 'Multiplying both parts by 2 keeps the proportion equal', 'రెండు పదాలను 2 తో గుణించినా నిష్పత్తి సమానంగా ఉంటుంది')}
          </text>
        </svg>
      );

    case 'euclid-lines':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f8fafc" />
          <text x="320" y="42" textAnchor="middle" fill="#1e293b" fontSize="17" fontWeight="800">
            {L(lang, 'Basic Euclidean Geometry Elements', 'యూక్లిడ్ ప్రాథమిక జ్యామితి అంశాలు')}
          </text>
          <circle cx="150" cy="112" r="7" fill="#dc2626" />
          <text x="150" y="142" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">{L(lang, 'Point A', 'బిందువు A')}</text>
          <line x1="270" y1="112" x2="500" y2="112" stroke="#2563eb" strokeWidth="4.5" />
          <circle cx="270" cy="112" r="5" fill="#1e3a8a" />
          <circle cx="500" cy="112" r="5" fill="#1e3a8a" />
          <text x="385" y="142" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800">{L(lang, 'Line Segment AB', 'రేఖాఖండం AB')}</text>
          <line x1="110" y1="208" x2="310" y2="208" stroke="#0d9488" strokeWidth="4.5" />
          <circle cx="110" cy="208" r="5" fill="#0f766e" />
          <polygon points="316,208 298,198 298,218" fill="#0d9488" />
          <text x="210" y="242" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="800">{L(lang, 'Ray (one endpoint)', 'కిరణం')}</text>
          <line x1="366" y1="208" x2="546" y2="208" stroke="#7c3aed" strokeWidth="4.5" />
          <polygon points="360,208 378,198 378,218" fill="#7c3aed" />
          <polygon points="552,208 534,198 534,218" fill="#7c3aed" />
          <text x="456" y="242" textAnchor="middle" fill="#5b21b6" fontSize="14" fontWeight="800">{L(lang, 'Line (endless)', 'సరళరేఖ')}</text>
        </svg>
      );

    case 'number-line':
    case 'large-numbers-place':
    case 'arithmetic-order':
    default:
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="54" textAnchor="middle" fill="#312e81" fontSize="17" fontWeight="800">
            {key === 'large-numbers-place'
              ? L(lang, 'Place Value & Number Line System', 'స్థాన విలువ & సంఖ్యా రేఖ')
              : key === 'arithmetic-order'
                ? L(lang, 'Order of Operations: Brackets → × ÷ → + −', 'పరిక్రియల క్రమం: కుండలీకరణం → × ÷ → + −')
                : L(lang, 'Mathematical Number Line Visual', 'గణిత సంఖ్యా రేఖ చిత్రం')}
          </text>
          <line x1="72" y1="154" x2="568" y2="154" stroke="#312e81" strokeWidth="5" />
          <polygon points="576,154 558,144 558,164" fill="#312e81" />
          <polygon points="64,154 82,144 82,164" fill="#312e81" />
          {[-3, -2, -1, 0, 1, 2, 3].map((n, i) => (
            <g key={n}>
              <line x1={110 + i * 70} y1="140" x2={110 + i * 70} y2="168" stroke="#4f46e5" strokeWidth="3.5" />
              <text x={110 + i * 70} y="198" textAnchor="middle" fill={n === 0 ? '#dc2626' : '#1e1b4b'} fontSize="17" fontWeight="800">
                {n}
              </text>
            </g>
          ))}
          <text x="320" y="246" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">
            {L(lang, 'Negative numbers move left of 0 · Positive numbers move right of 0', 'ఋణ సంఖ్యలు 0 కి ఎడమవైపు · ధన సంఖ్యలు 0 కి కుడివైపు')}
          </text>
        </svg>
      );
  }
}
