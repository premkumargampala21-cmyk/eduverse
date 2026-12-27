import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ThreeViewer } from '../components/ThreeViewer';
import { getDefaultDimensions } from '../data/mathMeasurements';
import type { PageRoute } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface ShapeFormula {
  labelEn: string;
  labelTe: string;
  expression: string;
}

interface ShapeLegend {
  symbol: string;
  labelEn: string;
  labelTe: string;
  swatchClass: string;
}

interface ShapeDefinition {
  id: string;
  nameEn: string;
  nameTe: string;
  summaryEn: string;
  summaryTe: string;
  legend: ShapeLegend[];
  formulas: ShapeFormula[];
  propertiesEn: string[];
  propertiesTe: string[];
  examplesEn: string[];
  examplesTe: string[];
}

const SHAPES: ShapeDefinition[] = [
  {
    id: 'cone',
    nameEn: 'Cone',
    nameTe: 'శంకువు (Cone)',
    summaryEn:
      'A right circular cone has a flat circular base that tapers smoothly to a single vertex (apex) directly above the center of the base.',
    summaryTe:
      'వృత్తాకార ఆధారం నుండి ఒకే శీర్ష బిందువు (apex) వరకు సజావుగా తగ్గుతూ వెళ్లే 3D జ్యామితీయ ఆకారం శంకువు.',
    legend: [
      { symbol: 'r', labelEn: 'Radius of the circular base', labelTe: 'వృత్తాకార ఆధార వ్యాసార్ధం', swatchClass: 'bg-teal-600' },
      { symbol: 'h', labelEn: 'Perpendicular height (center to apex)', labelTe: 'లంబ ఎత్తు (కేంద్రం నుండి శీర్షం వరకు)', swatchClass: 'bg-red-600' },
      { symbol: 'l', labelEn: 'Slant height (edge to apex)', labelTe: 'వాలు ఎత్తు (అంచు నుండి శీర్షం వరకు)', swatchClass: 'bg-amber-600' },
    ],
    formulas: [
      { labelEn: 'Slant Height', labelTe: 'వాలు ఎత్తు', expression: 'l = √(r² + h²)' },
      { labelEn: 'Curved Surface Area (CSA)', labelTe: 'వక్రతల వైశాల్యం (CSA)', expression: 'CSA = π r l' },
      { labelEn: 'Total Surface Area (TSA)', labelTe: 'సంపూర్ణతల వైశాల్యం (TSA)', expression: 'TSA = π r (l + r)' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = (1/3) π r² h' },
    ],
    propertiesEn: [
      '1 flat circular face (the base) and 1 curved surface.',
      '1 circular edge where the base meets the curved surface.',
      '1 vertex (apex) opposite the circular base.',
      'Radius (r), height (h), and slant height (l) form a right triangle.',
    ],
    propertiesTe: [
      '1 సమతల వృత్తాకార తలం (ఆధారం) మరియు 1 వక్రతలం ఉంటాయి.',
      'ఆధారం మరియు వక్రతలం కలిసే 1 వృత్తాకార అంచు ఉంటుంది.',
      'ఆధారానికి ఎదురుగా 1 శీర్ష బిందువు (apex) ఉంటుంది.',
      'వ్యాసార్ధం (r), ఎత్తు (h), వాలు ఎత్తు (l) ఒక లంబకోణ త్రిభుజాన్ని ఏర్పరుస్తాయి.',
    ],
    examplesEn: ['Ice cream cone', 'Traffic safety cone', 'Birthday party cap', 'Funnel'],
    examplesTe: ['ఐస్ క్రీమ్ కోన్', 'ట్రాఫిక్ కోన్', 'పుట్టినరోజు టోపీ', 'గరాటు (Funnel)'],
  },
  {
    id: 'cylinder',
    nameEn: 'Cylinder',
    nameTe: 'స్తూపం (Cylinder)',
    summaryEn:
      'A cylinder has two parallel, identical circular bases joined by a smooth curved surface at a constant perpendicular distance.',
    summaryTe:
      'రెండు సమాంతర, ఒకే పరిమాణంలో ఉండే వృత్తాకార ఆధారాలను వక్రతలం కలిపే 3D ఆకారం స్తూపం.',
    legend: [
      { symbol: 'r', labelEn: 'Radius of the circular base', labelTe: 'ఆధార వ్యాసార్ధం', swatchClass: 'bg-amber-600' },
      { symbol: 'h', labelEn: 'Height between the two bases', labelTe: 'రెండు ఆధారాల మధ్య ఎత్తు', swatchClass: 'bg-red-600' },
    ],
    formulas: [
      { labelEn: 'Curved Surface Area (CSA)', labelTe: 'వక్రతల వైశాల్యం (CSA)', expression: 'CSA = 2 π r h' },
      { labelEn: 'Total Surface Area (TSA)', labelTe: 'సంపూర్ణతల వైశాల్యం (TSA)', expression: 'TSA = 2 π r (h + r)' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = π r² h' },
    ],
    propertiesEn: [
      '2 flat circular bases and 1 curved lateral surface.',
      '2 circular edges and 0 vertices (corners).',
      'Cross-section parallel to the base is always a congruent circle.',
    ],
    propertiesTe: [
      '2 సమతల వృత్తాకార ఆధారాలు మరియు 1 వక్రతలం ఉంటాయి.',
      '2 వృత్తాకార అంచులు ఉంటాయి; శీర్షాలు ఉండవు.',
      'ఆధారానికి సమాంతరంగా కోస్తే ఎప్పుడూ ఒకే వృత్తం వస్తుంది.',
    ],
    examplesEn: ['Water bottle or drum', 'Gas cylinder', 'Chalk piece', 'Tin can'],
    examplesTe: ['నీటి సీసా / డ్రమ్', 'గ్యాస్ సిలిండర్', 'సుద్ద ముక్క', 'టిన్ డబ్బా'],
  },
  {
    id: 'sphere',
    nameEn: 'Sphere',
    nameTe: 'గోళం (Sphere)',
    summaryEn:
      'A sphere is a perfectly round 3D solid where every point on the surface is the same distance (radius) from its center.',
    summaryTe:
      'ఉపరితలంపై ఉన్న ప్రతి బిందువు కేంద్రం నుండి సమాన దూరంలో (వ్యాసార్ధం) ఉండే పరిపూర్ణ గుండ్రని 3D ఆకారం గోళం.',
    legend: [
      { symbol: 'r', labelEn: 'Radius from center to surface', labelTe: 'కేంద్రం నుండి ఉపరితలానికి వ్యాసార్ధం', swatchClass: 'bg-red-600' },
      { symbol: 'd', labelEn: 'Diameter (d = 2r)', labelTe: 'వ్యాసం (d = 2r)', swatchClass: 'bg-teal-600' },
    ],
    formulas: [
      { labelEn: 'Surface Area', labelTe: 'ఉపరితల వైశాల్యం', expression: 'SA = 4 π r²' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = (4/3) π r³' },
    ],
    propertiesEn: [
      '1 continuous curved surface.',
      'No flat faces, no straight edges, and no vertices.',
      'Completely symmetrical in every direction from the center.',
    ],
    propertiesTe: [
      'ఒకే ఒక నిరంతర వక్రతలం ఉంటుంది.',
      'సమతల ముఖాలు, అంచులు లేదా శీర్షాలు ఉండవు.',
      'కేంద్రం నుండి అన్ని దిశలలో పూర్తిగా సౌష్టవంగా ఉంటుంది.',
    ],
    examplesEn: ['Football / cricket ball', 'Globe', 'Marble', 'Water droplet'],
    examplesTe: ['ఫుట్‌బాల్ / క్రికెట్ బంతి', 'గ్లోబ్', 'గోళీ', 'నీటి బిందువు'],
  },
  {
    id: 'hemisphere',
    nameEn: 'Hemisphere',
    nameTe: 'అర్ధగోళం (Hemisphere)',
    summaryEn:
      'A hemisphere is exactly half of a sphere, formed by slicing a sphere through its center along a plane.',
    summaryTe:
      'ఒక గోళాన్ని దాని కేంద్రం గుండా రెండు సమాన భాగాలుగా కోస్తే వచ్చే సగ భాగం అర్ధగోళం.',
    legend: [
      { symbol: 'r', labelEn: 'Radius of the curved dome and base', labelTe: 'వ్యాసార్ధం (ఎత్తుకు సమానం)', swatchClass: 'bg-teal-600' },
    ],
    formulas: [
      { labelEn: 'Curved Surface Area (CSA)', labelTe: 'వక్రతల వైశాల్యం', expression: 'CSA = 2 π r²' },
      { labelEn: 'Total Surface Area (TSA)', labelTe: 'సంపూర్ణతల వైశాల్యం', expression: 'TSA = 3 π r²' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = (2/3) π r³' },
    ],
    propertiesEn: [
      '1 curved surface and 1 flat circular base.',
      '1 circular edge and 0 vertices.',
      'Height of the hemisphere equals its radius (h = r).',
    ],
    propertiesTe: [
      '1 వక్రతలం మరియు 1 సమతల వృత్తాకార ఆధారం ఉంటాయి.',
      '1 వృత్తాకార అంచు ఉంటుంది; శీర్షాలు ఉండవు.',
      'అర్ధగోళం ఎత్తు దాని వ్యాసార్ధానికి సమానం (h = r).',
    ],
    examplesEn: ['Soup bowl', 'Dome of a building', 'Helmet top', 'Half orange'],
    examplesTe: ['గిన్నె', 'భవనం గుమ్మటం', 'హెల్మెట్ పైభాగం', 'సగం నారింజ పండు'],
  },
  {
    id: 'cube',
    nameEn: 'Cube',
    nameTe: 'ఘనం (Cube)',
    summaryEn:
      'A cube is a 3D solid made of six identical square faces where all edges have the exact same length.',
    summaryTe:
      'అన్ని అంచులు సమానంగా ఉండి, ఆరు ఒకే విధమైన చతురస్రాకార ముఖాలతో ఏర్పడిన 3D ఆకారం ఘనం.',
    legend: [
      { symbol: 'a', labelEn: 'Length of each equal side/edge', labelTe: 'ప్రతి సమాన అంచు పొడవు', swatchClass: 'bg-teal-600' },
    ],
    formulas: [
      { labelEn: 'Lateral Surface Area (LSA)', labelTe: 'పార్శ్వతల వైశాల్యం (LSA)', expression: 'LSA = 4 a²' },
      { labelEn: 'Total Surface Area (TSA)', labelTe: 'సంపూర్ణతల వైశాల్యం (TSA)', expression: 'TSA = 6 a²' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = a³' },
    ],
    propertiesEn: ['6 equal square faces.', '12 equal edges and 8 vertices.', 'All adjacent faces meet at right angles (90°).'],
    propertiesTe: ['6 సమాన చతురస్రాకార ముఖాలు.', '12 సమాన అంచులు మరియు 8 శీర్షాలు.', 'ప్రక్క ప్రక్క ముఖాల మధ్య కోణం 90°.'],
    examplesEn: ['Dice', 'Rubik’s Cube', 'Ice cube', 'Square gift box'],
    examplesTe: ['పాచిక (Dice)', 'రూబిక్స్ క్యూబ్', 'ఐస్ క్యూబ్', 'చతురస్రాకార పెట్టె'],
  },
  {
    id: 'cuboid',
    nameEn: 'Cuboid',
    nameTe: 'దీర్ఘఘనం (Cuboid)',
    summaryEn:
      'A cuboid is a box-shaped 3D solid bounded by six rectangular faces where opposite faces are identical.',
    summaryTe:
      'ఎదురెదురు ముఖాలు సమానంగా ఉండి, ఆరు దీర్ఘచతురస్రాకార ముఖాలతో ఏర్పడిన పెట్టె ఆకారపు 3D ఘనం దీర్ఘఘనం.',
    legend: [
      { symbol: 'l', labelEn: 'Length', labelTe: 'పొడవు', swatchClass: 'bg-red-600' },
      { symbol: 'b', labelEn: 'Breadth / width', labelTe: 'వెడల్పు', swatchClass: 'bg-violet-600' },
      { symbol: 'h', labelEn: 'Height', labelTe: 'ఎత్తు', swatchClass: 'bg-blue-600' },
    ],
    formulas: [
      { labelEn: 'Lateral Surface Area (LSA)', labelTe: 'పార్శ్వతల వైశాల్యం (LSA)', expression: 'LSA = 2 h (l + b)' },
      { labelEn: 'Total Surface Area (TSA)', labelTe: 'సంపూర్ణతల వైశాల్యం (TSA)', expression: 'TSA = 2 (lb + bh + hl)' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = l × b × h' },
    ],
    propertiesEn: ['6 rectangular faces (opposite pairs equal).', '12 edges and 8 vertices.', 'All interior face angles are 90°.'],
    propertiesTe: ['6 దీర్ఘచతురస్రాకార ముఖాలు (ఎదురు జతలు సమానం).', '12 అంచులు మరియు 8 శీర్షాలు.', 'అన్ని కోణాలు 90°.'],
    examplesEn: ['Textbook', 'Brick', 'Matchbox', 'Rectangular water tank'],
    examplesTe: ['పాఠ్యపుస్తకం', 'ఇటుక', 'అగ్గిపెట్టె', 'నీటి తొట్టె'],
  },
  {
    id: 'prism',
    nameEn: 'Triangular Prism',
    nameTe: 'త్రిభుజాకార పట్టకం (Prism)',
    summaryEn:
      'A triangular prism has two identical triangular ends connected by three rectangular lateral faces.',
    summaryTe:
      'రెండు సమాన త్రిభుజాకార ఆధారాలను మూడు దీర్ఘచతురస్రాకార ముఖాలతో కలిపే 3D ఆకారం పట్టకం.',
    legend: [
      { symbol: 'b', labelEn: 'Base of the triangle', labelTe: 'త్రిభుజ ఆధారం', swatchClass: 'bg-blue-600' },
      { symbol: 'h', labelEn: 'Height of the triangle', labelTe: 'త్రిభుజ ఎత్తు', swatchClass: 'bg-teal-600' },
      { symbol: 'L', labelEn: 'Length of the prism', labelTe: 'పట్టకం పొడవు', swatchClass: 'bg-red-600' },
    ],
    formulas: [
      { labelEn: 'Base Area', labelTe: 'ఆధార వైశాల్యం', expression: 'A = (1/2) b h' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = (1/2) b h × L' },
    ],
    propertiesEn: ['5 faces (2 triangular, 3 rectangular).', '9 edges and 6 vertices.', 'Used in optics to disperse white light into seven colours.'],
    propertiesTe: ['5 ముఖాలు (2 త్రిభుజాకార, 3 దీర్ఘచతురస్రాకార).', '9 అంచులు మరియు 6 శీర్షాలు.', 'తెల్లని కాంతిని ఏడు రంగులుగా విడదీయడానికి ఉపయోగిస్తారు.'],
    examplesEn: ['Optical glass prism', 'Camping tent', 'Triangular roof truss'],
    examplesTe: ['గాజు పట్టకం', 'క్యాంపింగ్ టెంట్', 'త్రిభుజాకార పైకప్పు'],
  },
  {
    id: 'pyramid',
    nameEn: 'Square Pyramid',
    nameTe: 'పిరమిడ్ (Pyramid)',
    summaryEn:
      'A square pyramid has a square base and four triangular faces that slope inward to meet at a single apex.',
    summaryTe:
      'చతురస్రాకార ఆధారం నుండి నాలుగు త్రిభుజాకార ముఖాలు ఒకే శీర్ష బిందువు వద్ద కలిసే 3D ఆకారం పిరమిడ్.',
    legend: [
      { symbol: 'a', labelEn: 'Base side length', labelTe: 'ఆధార భుజం పొడవు', swatchClass: 'bg-blue-600' },
      { symbol: 'h', labelEn: 'Vertical height', labelTe: 'లంబ ఎత్తు', swatchClass: 'bg-red-600' },
      { symbol: 'l', labelEn: 'Slant height', labelTe: 'వాలు ఎత్తు', swatchClass: 'bg-teal-600' },
    ],
    formulas: [
      { labelEn: 'Base Area', labelTe: 'ఆధార వైశాల్యం', expression: 'A = a²' },
      { labelEn: 'Total Surface Area (TSA)', labelTe: 'సంపూర్ణతల వైశాల్యం (TSA)', expression: 'TSA = a² + 2 a l' },
      { labelEn: 'Volume', labelTe: 'ఘనపరిమాణం', expression: 'V = (1/3) a² h' },
    ],
    propertiesEn: ['5 faces (1 square base, 4 triangular sides).', '8 edges and 5 vertices.', 'Cross-section parallel to the base is a smaller square.'],
    propertiesTe: ['5 ముఖాలు (1 చతురస్రాకార ఆధారం, 4 త్రిభుజాకార ముఖాలు).', '8 అంచులు మరియు 5 శీర్షాలు.', 'ఆధారానికి సమాంతరంగా కోస్తే చిన్న చతురస్రం వస్తుంది.'],
    examplesEn: ['Pyramids of Egypt', 'Glass pyramid monument', 'Tent roof'],
    examplesTe: ['ఈజిప్ట్ పిరమిడ్లు', 'గాజు పిరమిడ్ కట్టడం', 'డేరా పైకప్పు'],
  },
];

interface Visual3DPageProps {
  initialShape?: string;
  onNavigate: (route: PageRoute) => void;
}

export function Visual3DPage({ initialShape = 'cone', onNavigate }: Visual3DPageProps) {
  const { language, t } = useLanguage();
  const isTe = language === 'te';

  const normalizedInitial = SHAPES.some((s) => s.id === initialShape) ? initialShape : 'cone';
  const [selectedId, setSelectedId] = useState<string>(normalizedInitial);

  const shape = SHAPES.find((s) => s.id === selectedId) ?? SHAPES[0];
  const defaults = getDefaultDimensions(shape.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: t.navHome, onClick: () => onNavigate({ name: 'home' }) },
            { label: t.navLearn, onClick: () => onNavigate({ name: 'learn' }) },
            { label: t.navVisual3d },
            { label: isTe ? shape.nameTe : shape.nameEn },
          ]}
          onBack={() => onNavigate({ name: 'learn' })}
          backLabel={t.navLearn}
        />

        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {isTe ? '3D దృశ్య అభ్యాసం' : '3D Visual Learning'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isTe
                ? 'నమూనాను మౌస్ లేదా వేలితో 360° తిప్పి, జూమ్ చేసి, కొలతల లేబుళ్లు మరియు సూత్రాలను స్పష్టంగా పరిశీలించండి.'
                : 'Drag with mouse or touch to rotate 360°, zoom in and out, and examine clearly labeled dimensions alongside formulas.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'math-hub', classNumber: 10 })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
          >
            <span>{isTe ? 'గణిత విభాగానికి వెళ్లండి' : 'Go to Mathematics Hub'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Shape Selector Strip */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="3D shapes">
        {SHAPES.map((item) => {
          const active = item.id === shape.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1E40AF] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              {isTe ? item.nameTe : item.nameEn}
            </button>
          );
        })}
      </div>

      {/* Interactive 3D Canvas + Reference Panel */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-3">
            <ThreeViewer
              modelType={shape.id}
              title={isTe ? shape.nameTe : shape.nameEn}
              dimensions={defaults.dimensions}
              unit={defaults.unit}
              hint={
                isTe
                  ? 'తిప్పడానికి లాగండి (360°), జూమ్ చేయడానికి స్క్రోల్ లేదా +/- బటన్లు వాడండి.'
                  : 'Drag to rotate 360° on desktop or mobile touch. Use scroll or +/- buttons to zoom.'
              }
            />
          </div>

          {/* Color-coded dimension legend */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
              {isTe ? 'గుర్తించిన కొలతలు' : 'Labeled Dimensions'}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {shape.legend.map((entry) => (
                <div key={entry.symbol} className="flex items-start gap-2.5">
                  <span
                    className={`w-3 h-3 rounded-full ${entry.swatchClass} mt-1 shrink-0`}
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <span className="font-mono font-semibold text-slate-900 mr-1.5">
                      {entry.symbol}
                    </span>
                    <span className="text-slate-600">
                      {isTe ? entry.labelTe : entry.labelEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Formulas, Properties, Real-Life Examples */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="space-y-2 border-b border-slate-200 pb-4">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {isTe ? shape.nameTe : shape.nameEn}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isTe ? shape.summaryTe : shape.summaryEn}
              </p>
            </div>

            {/* Formulas */}
            <div className="space-y-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                {isTe ? 'ముఖ్య సూత్రాలు' : 'Formulas'}
              </h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg bg-slate-50/70">
                {shape.formulas.map((f) => (
                  <div
                    key={f.labelEn}
                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-slate-600">
                      {isTe ? f.labelTe : f.labelEn}
                    </span>
                    <span className="edu-formula text-sm font-semibold text-[#1E40AF]">
                      {f.expression}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Properties */}
            <div className="space-y-2.5 border-t border-slate-200 pt-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                {isTe ? 'ధర్మాలు' : 'Properties'}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {(isTe ? shape.propertiesTe : shape.propertiesEn).map((prop, i) => (
                  <li key={i} className="leading-relaxed">
                    {prop}
                  </li>
                ))}
              </ul>
            </div>

            {/* Real-life examples */}
            <div className="space-y-2.5 border-t border-slate-200 pt-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                {isTe ? 'నిజ జీవిత ఉదాహరణలు' : 'Real-Life Examples'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {(isTe ? shape.examplesTe : shape.examplesEn).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
