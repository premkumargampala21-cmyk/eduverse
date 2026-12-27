import type { ReactElement } from 'react';
import type { AppLanguage } from '../i18n/translations';
import type { SubjectId } from '../data/types';
import { renderExtendedConceptSvg } from './EduConceptDiagramsExt';

export type ConceptDiagramKey =
  | 'patterns-sequence'
  | 'angles-protractor'
  | 'parallel-transversal'
  | 'number-line'
  | 'data-bar-chart'
  | 'prime-factor-tree'
  | 'large-numbers-place'
  | 'arithmetic-order'
  | 'decimals-grid'
  | 'algebra-balance'
  | 'triangle-geometry'
  | 'square-cube-grid'
  | 'exponents-powers'
  | 'quadrilaterals-set'
  | 'distributive-area'
  | 'ratio-bars'
  | 'coordinate-plane'
  | 'linear-graph'
  | 'polynomial-curve'
  | 'euclid-lines'
  | 'fractions-pie'
  | 'multiplication-array'
  | 'division-groups'
  | 'measurement-ruler'
  | 'circle-parts'
  | 'perimeter-area'
  | 'science-method'
  | 'plant-parts'
  | 'seed-germination'
  | 'living-nonliving'
  | 'diversity-plants-animals'
  | 'balanced-diet-plate'
  | 'sense-organs'
  | 'body-systems'
  | 'healthy-habits'
  | 'animal-habitats'
  | 'cell-microscope'
  | 'tissues-layers'
  | 'adolescence-growth'
  | 'health-shield'
  | 'ecosystem-foodchain'
  | 'magnet-field'
  | 'electric-circuit'
  | 'motion-distance-time'
  | 'water-cycle'
  | 'air-composition'
  | 'states-particles'
  | 'acids-bases-ph'
  | 'metals-nonmetals'
  | 'physical-chemical-change'
  | 'force-arrows'
  | 'pressure-area'
  | 'solutions-mix'
  | 'gravitation-orbit'
  | 'light-rays'
  | 'heat-transfer'
  | 'lat-long-globe'
  | 'compass-directions'
  | 'simple-map-legend'
  | 'oceans-continents-map'
  | 'india-physical-map'
  | 'india-location-lat'
  | 'river-drainage'
  | 'historical-timeline'
  | 'family-tree'
  | 'community-helpers'
  | 'neighborhood-safety'
  | 'weather-instruments'
  | 'climate-zones'
  | 'empire-map'
  | 'barter-to-money'
  | 'market-chain'
  | 'government-types'
  | 'democracy-pillars'
  | 'parliament-branches'
  | 'electoral-process'
  | 'constitution-book'
  | 'factors-production'
  | 'village-economy'
  | 'natural-resources'
  | 'french-estates'
  | 'economic-systems'
  | 'south-asia-neighbours'
  | 'early-humans';

function pickText(lang: AppLanguage, en: string, te: string): string {
  return lang === 'te' ? te : en;
}

export function detectConceptKey(
  title: string,
  subject: SubjectId,
  topicId?: string,
  modelType?: string
): ConceptDiagramKey {
  const hay = `${topicId ?? ''} ${title} ${modelType ?? ''}`.toLowerCase();

  if (subject === 'mathematics') {
    if (/pattern|sequence|fibonacci|virah/.test(hay)) return 'patterns-sequence';
    if (/parallel|intersect|transversal/.test(hay)) return 'parallel-transversal';
    if (/line.*angle|angle.*line|angle|protractor|acute|obtuse/.test(hay)) return 'angles-protractor';
    if (/coordinate|cartesian|quadrant/.test(hay)) return 'coordinate-plane';
    if (/linear equation|two variable/.test(hay)) return 'linear-graph';
    if (/polynomial/.test(hay)) return 'polynomial-curve';
    if (/euclid/.test(hay)) return 'euclid-lines';
    if (/data|bar graph|pictograph|statistic|tally|mean|median/.test(hay)) return 'data-bar-chart';
    if (/prime|factor|multiple|hcf|lcm/.test(hay)) return 'prime-factor-tree';
    if (/large number|place value|crore|million|story of number|number system|real number|integer/.test(hay)) return 'large-numbers-place';
    if (/decimal|peek beyond|point/.test(hay)) return 'decimals-grid';
    if (/fraction|half|quarter|equivalent/.test(hay)) return 'fractions-pie';
    if (/arithmetic expression|bodmas|bracket/.test(hay)) return 'arithmetic-order';
    if (/letter-number|algebra|expression/.test(hay)) return 'algebra-balance';
    if (/square.*cube|cube.*root|square root/.test(hay)) return 'square-cube-grid';
    if (/power play|exponent/.test(hay)) return 'exponents-powers';
    if (/distribute|multiply.*yet|identity/.test(hay)) return 'distributive-area';
    if (/proportion|ratio|unitary/.test(hay)) return 'ratio-bars';
    if (/quadrilateral|parallelogram|rhombus|trapez/.test(hay)) return 'quadrilaterals-set';
    if (/triangle|three intersecting|similar|pythag/.test(hay)) return 'triangle-geometry';
    if (/multipl|table|array/.test(hay)) return 'multiplication-array';
    if (/division|fair share|quotient/.test(hay)) return 'division-groups';
    if (/perimeter|area|volume|mensuration/.test(hay)) return 'perimeter-area';
    if (/circle|radius|diameter|tangent|secant/.test(hay)) return 'circle-parts';
    if (/measure|length|weight|time|clock/.test(hay)) return 'measurement-ruler';
    return 'number-line';
  }

  if (subject === 'biology') {
    if (/seed|germinat/.test(hay)) return 'seed-germination';
    if (/plant.*part|plants around|parts of a plant/.test(hay)) return 'plant-parts';
    if (/living.*non/.test(hay)) return 'living-nonliving';
    if (/diversity/.test(hay)) return 'diversity-plants-animals';
    if (/mindful eating|nutrient|balanced|diet|food/.test(hay)) return 'balanced-diet-plate';
    if (/sense organ|my body & sense/.test(hay)) return 'sense-organs';
    if (/healthy habit|body care/.test(hay)) return 'healthy-habits';
    if (/body system/.test(hay)) return 'body-systems';
    if (/habitat|animals around/.test(hay)) return 'animal-habitats';
    if (/invisible|cell|fundamental unit|microscop/.test(hay)) return 'cell-microscope';
    if (/tissue/.test(hay)) return 'tissues-layers';
    if (/adolescen/.test(hay)) return 'adolescence-growth';
    if (/health|ultimate treasure|immun/.test(hay)) return 'health-shield';
    if (/harmony|environment|ecosystem|food chain/.test(hay)) return 'ecosystem-foodchain';
    return 'diversity-plants-animals';
  }

  if (subject === 'physical-science') {
    if (/world of science|investigative|wonderful world/.test(hay)) return 'science-method';
    if (/magnet/.test(hay)) return 'magnet-field';
    if (/electric|circuit|bulb/.test(hay)) return 'electric-circuit';
    if (/measurement.*motion|motion|speed|velocity|distance-time/.test(hay)) return 'motion-distance-time';
    if (/water cycle|water & why|states of water/.test(hay)) return 'water-cycle';
    if (/air around/.test(hay)) return 'air-composition';
    if (/particulate|matter in our|states of matter/.test(hay)) return 'states-particles';
    if (/acid|base|salt|ph/.test(hay)) return 'acids-bases-ph';
    if (/metal/.test(hay)) return 'metals-nonmetals';
    if (/changes around|pure\?|mixture|separation/.test(hay)) return 'physical-chemical-change';
    if (/solution|solute|solvent/.test(hay)) return 'solutions-mix';
    if (/force|laws of motion|newton/.test(hay)) return 'force-arrows';
    if (/pressure/.test(hay)) return 'pressure-area';
    if (/gravitation|gravity|orbit/.test(hay)) return 'gravitation-orbit';
    if (/light|reflect|refract|mirror/.test(hay)) return 'light-rays';
    if (/heat|thermal|temperature/.test(hay)) return 'heat-transfer';
    return 'states-particles';
  }

  // Social Studies
  if (/kashmir|neighbour|saarc|panchsheel/.test(hay)) return 'south-asia-neighbours';
  if (/economic system|capitalist|socialist|mixed economy/.test(hay)) return 'economic-systems';
  if (/direction|north, south/.test(hay)) return 'compass-directions';
  if (/reading simple map|simple map|map.*key/.test(hay)) return 'simple-map-legend';
  if (/locating place|latitude|longitude|grid/.test(hay)) return 'lat-long-globe';
  if (/ocean|continent/.test(hay)) return 'oceans-continents-map';
  if (/size and location/.test(hay)) return 'india-location-lat';
  if (/drainage|river/.test(hay)) return 'river-drainage';
  if (/physical feature|geographical diversity|landform|our country: india|india, that is bharat/.test(hay)) return 'india-physical-map';
  if (/weather/.test(hay)) return 'weather-instruments';
  if (/climate|monsoon/.test(hay)) return 'climate-zones';
  if (/family/.test(hay)) return 'family-tree';
  if (/community helper|my school/.test(hay)) return 'community-helpers';
  if (/neighborhood|safety/.test(hay)) return 'neighborhood-safety';
  if (/early human/.test(hay)) return 'early-humans';
  if (/french revolution/.test(hay)) return 'french-estates';
  if (/barter|money/.test(hay)) return 'barter-to-money';
  if (/market/.test(hay)) return 'market-chain';
  if (/value of work|factors of production/.test(hay)) return 'factors-production';
  if (/palampur|village/.test(hay)) return 'village-economy';
  if (/people as resource|natural resource/.test(hay)) return 'natural-resources';
  if (/parliament|legislature|executive/.test(hay)) return 'parliament-branches';
  if (/franchise|electoral|election|vote/.test(hay)) return 'electoral-process';
  if (/constitution/.test(hay)) return 'constitution-book';
  if (/types of government|rulers to the rules/.test(hay)) return 'government-types';
  if (/democracy/.test(hay)) return 'democracy-pillars';
  if (/kakatiya|maratha|rise of empire|reorganis|political map|colonial/.test(hay)) return 'empire-map';
  return 'historical-timeline';
}

export function getDiagramCaption(
  key: ConceptDiagramKey,
  lang: AppLanguage,
  title: string
): string {
  const map: Partial<Record<ConceptDiagramKey, [string, string]>> = {
    'patterns-sequence': [
      'Dot sequence illustrating repeating triangular, square, and odd-number growth.',
      'త్రిభుజాకార, చతురస్రాకార మరియు బేసి సంఖ్యల వృద్ధిని చూపే చుక్కల నమూనా.',
    ],
    'angles-protractor': [
      'Protractor angle diagram showing acute (<90°), right (90°), and obtuse (>90°) angles.',
      'అల్పకోణం (<90°), లంబకోణం (90°), అధికకోణం (>90°) చూపే కోణమానిని చిత్రం.',
    ],
    'parallel-transversal': [
      'Parallel lines cut by a transversal highlighting corresponding and alternate angles.',
      'తిర్యగ్రేఖ ఖండించే సమాంతర రేఖల వద్ద సదృశ, ఏకాంతర కోణాల చిత్రం.',
    ],
    'prime-factor-tree': [
      'Factor tree breaking a composite number step-by-step into prime factors.',
      'సంయుక్త సంఖ్యను ప్రధాన కారణాంకాలుగా విభజించే కారణాంక వృక్షం.',
    ],
    'data-bar-chart': [
      'Labeled bar graph comparing category frequencies clearly.',
      'వివిధ వర్గాల పౌనఃపున్యాలను పోల్చే కమ్మీ రేఖాచిత్రం.',
    ],
    'coordinate-plane': [
      'Cartesian plane with X-axis, Y-axis, origin (0,0), and plotted quadrant points.',
      'X-అక్షం, Y-అక్షం, మూలబిందువు (0,0) మరియు పాద బిందువుల నిరూపక తలం.',
    ],
    'linear-graph': [
      'Linear equation y = mx + c plotted as a straight line with slope and intercept.',
      'వాలు మరియు అంతఃఖండంతో సరళరేఖ సమీకరణం y = mx + c గ్రాఫ్.',
    ],
    'plant-parts': [
      'Labeled flowering plant showing roots, stem, leaves, flower, and fruit.',
      'వేర్లు, కాండం, ఆకులు, పుష్పం మరియు ఫలంతో పూల మొక్క చిత్రం.',
    ],
    'seed-germination': [
      'Step-by-step stages of seed germination: seed, radicle, sprout, and seedling.',
      'విత్తన అంకురణ దశలు: విత్తనం, వేరు, మొలక మరియు చిన్న మొక్క.',
    ],
    'living-nonliving': [
      'Side-by-side comparison of living traits (grow, breathe) vs non-living objects.',
      'జీవ (పెరుగుదల, శ్వాస) మరియు నిర్జీవ వస్తువుల పోలిక చిత్రం.',
    ],
    'balanced-diet-plate': [
      'Balanced meal plate dividing carbohydrates, proteins, vitamins, and healthy fats.',
      'కార్బోహైడ్రేట్లు, ప్రోటీన్లు, విటమిన్లు మరియు కొవ్వుల సమతుల్య ఆహార పళ్లెం.',
    ],
    'cell-microscope': [
      'Labeled cell diagram highlighting membrane, cytoplasm, nucleus, and organelles.',
      'కణత్వచం, కణద్రవ్యం, కేంద్రకం మరియు కణాంగాలతో కణ చిత్రం.',
    ],
    'magnet-field': [
      'Bar magnet showing North/South poles and curved magnetic field lines.',
      'ఉత్తర/దక్షిణ ధ్రువాలు మరియు అయస్కాంత క్షేత్ర రేఖలతో దండాయస్కాంతం.',
    ],
    'electric-circuit': [
      'Closed electric circuit connecting battery, switch, wires, and glowing bulb.',
      'బ్యాటరీ, స్విచ్, తీగలు మరియు వెలుగుతున్న బల్బుతో పూర్తి విద్యుత్ వలయం.',
    ],
    'water-cycle': [
      'Water cycle flow: evaporation, condensation, precipitation, and river collection.',
      'నీటి చక్రం: బాష్పీభవనం, ద్రవీభవనం, వర్షపాతం మరియు ప్రవాహం.',
    ],
    'air-composition': [
      'Atmospheric air composition chart: 78% Nitrogen, 21% Oxygen, 1% other gases.',
      'గాలి కూర్పు: 78% నైట్రోజన్, 21% ఆక్సిజన్, 1% ఇతర వాయువులు.',
    ],
    'states-particles': [
      'Particle arrangement inside solid (tight), liquid (flowing), and gas (free).',
      'ఘన (దగ్గరగా), ద్రవ (కదులుతూ), వాయు (స్వేచ్ఛగా) కణాల అమరిక.',
    ],
    'acids-bases-ph': [
      'Color-coded pH scale from acidic (0–6), neutral (7), to basic (8–14).',
      'ఆమ్ల (0–6), తటస్థ (7), క్షార (8–14) pH స్కేలు చిత్రం.',
    ],
    'force-arrows': [
      'Contact and non-contact force diagram showing push/pull direction arrows.',
      'నెట్టడం/లాగడం దిశా బాణాలతో బలం పనిచేసే చిత్రం.',
    ],
    'motion-distance-time': [
      'Distance-time graph distinguishing uniform speed from rest.',
      'సమవేగం మరియు విరామ స్థితిని చూపే దూరం-సమయం గ్రాఫ్.',
    ],
    'light-rays': [
      'Ray diagram marking incident ray, normal line, reflected ray, and equal angles.',
      'పతన కిరణం, లంబం, పరావర్తన కిరణం మరియు సమాన కోణాల చిత్రం.',
    ],
    'lat-long-globe': [
      'Earth globe grid showing Equator, latitude parallels, and longitude meridians.',
      'భూమధ్యరేఖ, అక్షాంశాలు మరియు రేఖాంశాలతో భూగోళ గ్రిడ్.',
    ],
    'compass-directions': [
      'Compass rose showing North, South, East, West, and sunrise direction.',
      'ఉత్తరం, దక్షిణం, తూర్పు, పడమర దిశలను చూపే దిక్సూచి.',
    ],
    'india-physical-map': [
      'Simplified physical map highlighting Himalayas, Plains, Thar Desert, Plateau, and coasts.',
      'హిమాలయాలు, మైదానాలు, థార్ ఎడారి, పీఠభూమి మరియు తీరాలను చూపే భారత భౌగోళిక పటం.',
    ],
    'oceans-continents-map': [
      'World map positioning all seven continents and five major oceans.',
      'ఏడు ఖండాలు మరియు ఐదు మహాసముద్రాలను చూపే ప్రపంచ పటం.',
    ],
    'historical-timeline': [
      'Chronological BCE to CE timeline organizing historical periods in order.',
      'క్రీ.పూ. నుండి క్రీ.శ. వరకు చారిత్రక కాలాలను చూపే కాలక్రమ రేఖ.',
    ],
    'barter-to-money': [
      'Evolution of exchange from barter goods to metallic coins, paper notes, and digital pay.',
      'వస్తు మార్పిడి నుండి నాణేలు, నోట్లు మరియు డిజిటల్ చెల్లింపుల పరిణామం.',
    ],
    'parliament-branches': [
      'Three pillars of governance: Legislature, Executive, and Judiciary.',
      'పాలన యొక్క మూడు స్తంభాలు: శాసన, కార్యనిర్వాహక మరియు న్యాయ శాఖలు.',
    ],
    'factors-production': [
      'Four factors producing goods: Land, Labour, Physical Capital, and Enterprise.',
      'ఉత్పత్తి నాలుగు కారకాలు: భూమి, శ్రమ, మూలధనం మరియు వ్యవస్థాపన.',
    ],
    'economic-systems': [
      'Comparison chart of Capitalist, Socialist, and India’s Mixed Economy models.',
      'పెట్టుబడిదారీ, సామ్యవాద మరియు భారత మిశ్రమ ఆర్థిక వ్యవస్థల పోలిక.',
    ],
    'south-asia-neighbours': [
      'Schematic regional map showing India and its neighbouring South Asian nations.',
      'భారతదేశం మరియు పొరుగు దక్షిణాసియా దేశాల ప్రాంతీయ పటం.',
    ],
  };

  const found = map[key];
  if (found) return pickText(lang, found[0], found[1]);
  return pickText(
    lang,
    `Concept diagram illustrating key parts and relationships of ${title}.`,
    `${title} యొక్క ముఖ్య భాగాలు మరియు సంబంధాలను వివరించే చిత్రం.`
  );
}

export function renderConceptSvg(
  key: ConceptDiagramKey,
  lang: AppLanguage
): ReactElement {
  const L = (en: string, te: string) => pickText(lang, en, te);

  switch (key) {
    case 'patterns-sequence':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f5f3ff" />
          {/* Triangular numbers */}
          <text x="115" y="42" textAnchor="middle" fill="#4c1d95" fontSize="16" fontWeight="800">
            {L('Triangular (1, 3, 6)', 'త్రిభుజ సంఖ్యలు (1, 3, 6)')}
          </text>
          <g fill="#7c3aed">
            <circle cx="52" cy="180" r="10" />
            <circle cx="115" cy="148" r="10" />
            <circle cx="99" cy="180" r="10" />
            <circle cx="131" cy="180" r="10" />
            <circle cx="188" cy="116" r="10" />
            <circle cx="172" cy="148" r="10" />
            <circle cx="204" cy="148" r="10" />
            <circle cx="156" cy="180" r="10" />
            <circle cx="188" cy="180" r="10" />
            <circle cx="220" cy="180" r="10" />
          </g>
          <text x="52" y="218" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="700">1</text>
          <text x="115" y="218" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="700">3</text>
          <text x="188" y="218" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="700">6</text>

          <line x1="275" y1="30" x2="275" y2="270" stroke="#ddd6fe" strokeWidth="2" />

          {/* Square numbers */}
          <text x="458" y="42" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="800">
            {L('Square Numbers (1, 4, 9)', 'చతురస్ర సంఖ్యలు (1, 4, 9)')}
          </text>
          <g fill="#0d9488">
            <rect x="315" y="162" width="26" height="26" rx="5" />
            {[0, 1].flatMap((r) =>
              [0, 1].map((c) => (
                <rect key={`s4-${r}-${c}`} x={380 + c * 30} y={132 + r * 30} width="26" height="26" rx="5" />
              ))
            )}
            {[0, 1, 2].flatMap((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`s9-${r}-${c}`} x={476 + c * 30} y={102 + r * 30} width="26" height="26" rx="5" />
              ))
            )}
          </g>
          <text x="328" y="218" textAnchor="middle" fill="#115e59" fontSize="15" fontWeight="700">1²=1</text>
          <text x="408" y="218" textAnchor="middle" fill="#115e59" fontSize="15" fontWeight="700">2²=4</text>
          <text x="519" y="218" textAnchor="middle" fill="#115e59" fontSize="15" fontWeight="700">3²=9</text>
          <text x="320" y="266" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
            {L('Sum of odd numbers: 1 + 3 + 5 = 9 (3²)', 'బేసి సంఖ్యల మొత్తం: 1 + 3 + 5 = 9 (3²)')}
          </text>
        </svg>
      );

    case 'angles-protractor':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          {[
            { cx: 112, label: L('Acute < 90°', 'అల్పకోణం < 90°'), deg: 42, color: '#0d9488', txt: '42°' },
            { cx: 320, label: L('Right = 90°', 'లంబకోణం = 90°'), deg: 90, color: '#6d28d9', txt: '90°' },
            { cx: 528, label: L('Obtuse > 90°', 'అధికకోణం > 90°'), deg: 132, color: '#d97706', txt: '132°' },
          ].map((a) => {
            const rad = (a.deg * Math.PI) / 180;
            const x2 = a.cx + Math.cos(rad) * 86;
            const y2 = 206 - Math.sin(rad) * 86;
            return (
              <g key={a.deg}>
                <path
                  d={`M ${a.cx + 32} 206 A 32 32 0 0 0 ${a.cx + Math.cos(rad) * 32} ${206 - Math.sin(rad) * 32}`}
                  fill="none"
                  stroke={a.color}
                  strokeWidth="3"
                />
                {a.deg === 90 && (
                  <rect x={a.cx} y={182} width="24" height="24" fill={a.color} fillOpacity="0.18" stroke={a.color} strokeWidth="2" />
                )}
                <line x1={a.cx - 24} y1="206" x2={a.cx + 88} y2="206" stroke="#1e1b4b" strokeWidth="4" strokeLinecap="round" />
                <line x1={a.cx} y1="206" x2={x2} y2={y2} stroke={a.color} strokeWidth="4.5" strokeLinecap="round" />
                <circle cx={a.cx} cy="206" r="6" fill="#1e1b4b" />
                <text x={a.cx + 28} y="156" fill={a.color} fontSize="14" fontWeight="800">{a.txt}</text>
                <text x={a.cx} y="252" textAnchor="middle" fill="#1e1b4b" fontSize="15" fontWeight="800">
                  {a.label}
                </text>
              </g>
            );
          })}
        </svg>
      );

    case 'parallel-transversal':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <line x1="90" y1="98" x2="550" y2="98" stroke="#1d4ed8" strokeWidth="5" />
          <line x1="90" y1="208" x2="550" y2="208" stroke="#1d4ed8" strokeWidth="5" />
          <text x="562" y="103" fill="#1e3a8a" fontSize="16" fontWeight="800">l</text>
          <text x="562" y="213" fill="#1e3a8a" fontSize="16" fontWeight="800">m</text>
          <line x1="215" y1="28" x2="415" y2="275" stroke="#dc2626" strokeWidth="4.5" />
          <text x="424" y="268" fill="#b91c1c" fontSize="16" fontWeight="800">t</text>
          {/* Angle arcs */}
          <path d="M 300 98 A 28 28 0 0 0 282 72" fill="#f59e0b" fillOpacity="0.4" stroke="#b45309" strokeWidth="2.5" />
          <path d="M 390 208 A 28 28 0 0 0 372 182" fill="#f59e0b" fillOpacity="0.4" stroke="#b45309" strokeWidth="2.5" />
          <text x="314" y="84" fill="#92400e" fontSize="16" fontWeight="800">∠1</text>
          <text x="404" y="194" fill="#92400e" fontSize="16" fontWeight="800">∠2</text>
          <path d="M 244 98 A 28 28 0 0 0 264 123" fill="#14b8a6" fillOpacity="0.4" stroke="#0f766e" strokeWidth="2.5" />
          <text x="220" y="128" fill="#0f766e" fontSize="16" fontWeight="800">∠3</text>
          <rect x="130" y="242" width="380" height="36" rx="12" fill="#ffffff" stroke="#c7d2fe" />
          <text x="320" y="265" textAnchor="middle" fill="#1e1b4b" fontSize="14" fontWeight="700">
            {L('l ∥ m ⇒ Corresponding ∠1 = ∠2 · Alternate ∠3 = ∠2', 'l ∥ m ⇒ సదృశ ∠1 = ∠2 · ఏకాంతర ∠3 = ∠2')}
          </text>
        </svg>
      );

    case 'prime-factor-tree':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0fdfa" />
          <line x1="320" y1="68" x2="215" y2="132" stroke="#0d9488" strokeWidth="3" />
          <line x1="320" y1="68" x2="425" y2="132" stroke="#0d9488" strokeWidth="3" />
          <line x1="425" y1="158" x2="355" y2="218" stroke="#0d9488" strokeWidth="3" />
          <line x1="425" y1="158" x2="495" y2="218" stroke="#0d9488" strokeWidth="3" />
          <line x1="355" y1="238" x2="305" y2="262" stroke="#0d9488" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="320" cy="54" r="30" fill="#4f46e5" />
          <text x="320" y="61" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">36</text>
          <circle cx="215" cy="144" r="26" fill="#0d9488" />
          <text x="215" y="151" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">2</text>
          <circle cx="425" cy="144" r="26" fill="#6366f1" />
          <text x="425" y="151" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">18</text>
          <circle cx="355" cy="222" r="24" fill="#0d9488" />
          <text x="355" y="229" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">2</text>
          <circle cx="495" cy="222" r="24" fill="#0d9488" />
          <text x="495" y="229" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">9=3×3</text>
          <rect x="64" y="206" width="180" height="58" rx="14" fill="#ffffff" stroke="#99f6e4" strokeWidth="2" />
          <text x="154" y="232" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="800">
            {L('Prime Factorization', 'ప్రధాన కారణాంక విభజన')}
          </text>
          <text x="154" y="252" textAnchor="middle" fill="#1e1b4b" fontSize="15" fontWeight="800">
            36 = 2 × 2 × 3 × 3
          </text>
        </svg>
      );

    case 'data-bar-chart':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f8fafc" />
          <line x1="92" y1="238" x2="570" y2="238" stroke="#334155" strokeWidth="3" />
          <line x1="92" y1="44" x2="92" y2="238" stroke="#334155" strokeWidth="3" />
          {[
            { x: 132, h: 112, c: '#7c3aed', v: '12', lbl: L('Mango', 'మామిడి') },
            { x: 232, h: 162, c: '#0d9488', v: '18', lbl: L('Banana', 'అరటి') },
            { x: 332, h: 86, c: '#f59e0b', v: '9', lbl: L('Apple', 'ఆపిల్') },
            { x: 432, h: 140, c: '#2563eb', v: '15', lbl: L('Guava', 'జామ') },
          ].map((b) => (
            <g key={b.v}>
              <rect x={b.x} y={238 - b.h} width="64" height={b.h} rx="8" fill={b.c} />
              <text x={b.x + 32} y={228 - b.h} textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">{b.v}</text>
              <text x={b.x + 32} y="264" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700">{b.lbl}</text>
            </g>
          ))}
          <text x="330" y="34" textAnchor="middle" fill="#1e1b4b" fontSize="16" fontWeight="800">
            {L('Favorite Fruits Bar Graph', 'ఇష్టమైన పండ్ల కమ్మీ చిత్రం')}
          </text>
        </svg>
      );

    case 'coordinate-plane':
    case 'linear-graph':
    case 'polynomial-curve':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          {[...Array(11)].map((_, i) => (
            <line key={`vg-${i}`} x1={120 + i * 40} y1="24" x2={120 + i * 40} y2="274" stroke="#cbd5e1" strokeWidth="1" />
          ))}
          {[...Array(7)].map((_, i) => (
            <line key={`hg-${i}`} x1="120" y1={30 + i * 40} x2="520" y2={30 + i * 40} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          <line x1="120" y1="150" x2="520" y2="150" stroke="#1e293b" strokeWidth="3" />
          <line x1="320" y1="24" x2="320" y2="274" stroke="#1e293b" strokeWidth="3" />
          <text x="530" y="155" fill="#1e293b" fontSize="15" fontWeight="800">X</text>
          <text x="320" y="19" textAnchor="middle" fill="#1e293b" fontSize="15" fontWeight="800">Y</text>
          <text x="304" y="168" fill="#475569" fontSize="12" fontWeight="700">(0,0)</text>
          {key === 'polynomial-curve' ? (
            <path d="M 190 250 Q 320 -40 450 250" fill="none" stroke="#7c3aed" strokeWidth="4.5" />
          ) : (
            <line x1="170" y1="245" x2="470" y2="55" stroke="#7c3aed" strokeWidth="4.5" />
          )}
          <circle cx="400" cy="100" r="7" fill="#dc2626" />
          <text x="414" y="96" fill="#991b1b" fontSize="14" fontWeight="800">
            {key === 'polynomial-curve' ? 'p(x) = x²' : '(2, 1.2)'}
          </text>
          <text x="152" y="54" fill="#4338ca" fontSize="13" fontWeight="800">Q-II (−,+)</text>
          <text x="424" y="54" fill="#4338ca" fontSize="13" fontWeight="800">Q-I (+,+)</text>
          <text x="152" y="256" fill="#4338ca" fontSize="13" fontWeight="800">Q-III (−,−)</text>
          <text x="424" y="256" fill="#4338ca" fontSize="13" fontWeight="800">Q-IV (+,−)</text>
        </svg>
      );

    case 'fractions-pie':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fff7ed" />
          {[
            { cx: 145, parts: 2, shade: 1, label: '1 / 2' },
            { cx: 320, parts: 4, shade: 2, label: '2 / 4' },
            { cx: 495, parts: 8, shade: 4, label: '4 / 8' },
          ].map((f) => (
            <g key={f.label}>
              <circle cx={f.cx} cy="136" r="64" fill="#ffffff" stroke="#ea580c" strokeWidth="3" />
              <path d={`M ${f.cx} 72 A 64 64 0 0 1 ${f.cx} 200 Z`} fill="#fb923c" />
              {[...Array(f.parts)].map((_, i) => {
                const ang = (i * 2 * Math.PI) / f.parts - Math.PI / 2;
                return (
                  <line
                    key={i}
                    x1={f.cx}
                    y1="136"
                    x2={f.cx + Math.cos(ang) * 64}
                    y2={136 + Math.sin(ang) * 64}
                    stroke="#9a3412"
                    strokeWidth="2.5"
                  />
                );
              })}
              <text x={f.cx} y="236" textAnchor="middle" fill="#9a3412" fontSize="20" fontWeight="800">
                {f.label}
              </text>
            </g>
          ))}
          <text x="320" y="274" textAnchor="middle" fill="#7c2d12" fontSize="14" fontWeight="800">
            {L('Equal shaded halves show equivalent fractions', 'సమాన షేడ్ చేసిన భాగాలు సమాన భిన్నాలను చూపుతాయి')}
          </text>
        </svg>
      );

    case 'square-cube-grid':
    case 'distributive-area':
    case 'perimeter-area':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <rect x="115" y="72" width="160" height="140" fill="#a78bfa" stroke="#4c1d95" strokeWidth="3" rx="6" />
          <rect x="275" y="72" width="110" height="140" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" rx="6" />
          <text x="195" y="148" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">a × b</text>
          <text x="330" y="148" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">a × c</text>
          <text x="195" y="58" textAnchor="middle" fill="#4c1d95" fontSize="16" fontWeight="800">b</text>
          <text x="330" y="58" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800">c</text>
          <text x="92" y="148" textAnchor="middle" fill="#1e1b4b" fontSize="18" fontWeight="800">a</text>
          <rect x="424" y="96" width="176" height="92" rx="16" fill="#ffffff" stroke="#c7d2fe" strokeWidth="2" />
          <text x="512" y="130" textAnchor="middle" fill="#4c1d95" fontSize="15" fontWeight="800">
            {L('Area Model', 'వైశాల్య నమూనా')}
          </text>
          <text x="512" y="158" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">
            a(b + c) = ab + ac
          </text>
          <text x="320" y="256" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700">
            {L('Total area equals sum of the two shaded rectangles', 'మొత్తం వైశాల్యం రెండు దీర్ఘచతురస్రాల మొత్తానికి సమానం')}
          </text>
        </svg>
      );

    case 'triangle-geometry':
    case 'quadrilaterals-set':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0fdf4" />
          <polygon points="150,224 270,66 390,224" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
          <line x1="270" y1="66" x2="270" y2="224" stroke="#dc2626" strokeWidth="3" strokeDasharray="6 4" />
          <text x="270" y="52" textAnchor="middle" fill="#14532d" fontSize="16" fontWeight="800">A</text>
          <text x="132" y="232" fill="#14532d" fontSize="16" fontWeight="800">B</text>
          <text x="402" y="232" fill="#14532d" fontSize="16" fontWeight="800">C</text>
          <text x="282" y="154" fill="#b91c1c" fontSize="14" fontWeight="800">h</text>
          <text x="270" y="254" textAnchor="middle" fill="#166534" fontSize="14" fontWeight="800">
            {L('∠A + ∠B + ∠C = 180°', '∠A + ∠B + ∠C = 180°')}
          </text>
          <rect x="448" y="88" width="144" height="106" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3.5" rx="6" />
          <text x="520" y="146" textAnchor="middle" fill="#1e3a8a" fontSize="15" fontWeight="800">
            {L('4 Sides = 360°', '4 భుజాలు = 360°')}
          </text>
        </svg>
      );

    case 'plant-parts':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="205" fill="#e0f2fe" />
          <rect y="205" width="640" height="95" fill="#92400e" opacity="0.28" />
          <line x1="305" y1="205" x2="305" y2="74" stroke="#15803d" strokeWidth="9" strokeLinecap="round" />
          {/* Leaves */}
          <ellipse cx="265" cy="148" rx="38" ry="18" transform="rotate(-24 265 148)" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
          <ellipse cx="348" cy="134" rx="40" ry="18" transform="rotate(20 348 134)" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
          {/* Flower */}
          <circle cx="305" cy="60" r="18" fill="#facc15" stroke="#b45309" strokeWidth="2" />
          <circle cx="305" cy="60" r="7" fill="#b45309" />
          {/* Fruit */}
          <circle cx="268" cy="108" r="14" fill="#ef4444" />
          {/* Roots */}
          <path d="M 305 205 Q 282 240 245 274 M 305 205 Q 305 245 305 280 M 305 205 Q 332 238 364 270" stroke="#78350f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Bilingual callouts */}
          {[
            [404, 62, 324, 62, L('Flower (Seeds)', 'పుష్పం (విత్తనాలు)')],
            [115, 110, 254, 110, L('Fruit', 'ఫలం')],
            [412, 134, 386, 134, L('Leaf (Makes Food)', 'ఆకు (ఆహార తయారీ)')],
            [110, 178, 298, 178, L('Stem (Transport)', 'కాండం (రవాణా)')],
            [412, 248, 344, 248, L('Roots (Absorb Water)', 'వేర్లు (నీటి శోషణ)')],
          ].map(([tx, ty, lx, ly, label], i) => (
            <g key={i}>
              <line x1={Number(lx)} y1={Number(ly)} x2={Number(tx) - 8} y2={Number(ty) - 4} stroke="#1e293b" strokeWidth="1.8" strokeDasharray="3 3" />
              <text x={Number(tx)} y={Number(ty)} fill="#0f172a" fontSize="14" fontWeight="800">
                {String(label)}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'seed-germination':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="196" fill="#ecfdf5" />
          <rect y="196" width="640" height="104" fill="#d6d3d1" />
          {[
            { x: 96, lbl: L('1. Seed', '1. విత్తనం'), draw: <ellipse cx="96" cy="224" rx="16" ry="11" fill="#92400e" /> },
            { x: 248, lbl: L('2. Root', '2. వేరు'), draw: <g><ellipse cx="248" cy="222" rx="15" ry="10" fill="#92400e" /><path d="M248 232 Q242 252 256 266" stroke="#78350f" strokeWidth="4" fill="none" /></g> },
            { x: 400, lbl: L('3. Sprout', '3. మొలక'), draw: <g><ellipse cx="400" cy="220" rx="14" ry="9" fill="#92400e" /><path d="M400 229 V266" stroke="#78350f" strokeWidth="4" /><path d="M400 212 V168" stroke="#16a34a" strokeWidth="5" /><ellipse cx="388" cy="166" rx="14" ry="7" fill="#22c55e" /></g> },
            { x: 544, lbl: L('4. Seedling', '4. చిన్న మొక్క'), draw: <g><path d="M544 196 V268 M544 226 L526 254 M544 226 L562 254" stroke="#78350f" strokeWidth="3.5" /><path d="M544 196 V122" stroke="#15803d" strokeWidth="6" /><ellipse cx="520" cy="154" rx="22" ry="10" transform="rotate(-24 520 154)" fill="#22c55e" /><ellipse cx="568" cy="144" rx="22" ry="10" transform="rotate(24 568 144)" fill="#22c55e" /></g> },
          ].map((s, idx) => (
            <g key={idx}>
              {s.draw}
              <text x={s.x} y="62" textAnchor="middle" fill="#14532d" fontSize="15" fontWeight="800">{s.lbl}</text>
              {idx < 3 && <text x={s.x + 76} y="168" textAnchor="middle" fill="#0d9488" fontSize="26" fontWeight="800">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'living-nonliving':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect x="0" width="320" height="300" fill="#ecfdf5" />
          <rect x="320" width="320" height="300" fill="#f1f5f9" />
          <text x="160" y="48" textAnchor="middle" fill="#047857" fontSize="19" fontWeight="800">
            {L('Living Things ✓', 'జీవ వస్తువులు ✓')}
          </text>
          <text x="480" y="48" textAnchor="middle" fill="#475569" fontSize="19" fontWeight="800">
            {L('Non-Living Things ✗', 'నిర్జీవ వస్తువులు ✗')}
          </text>
          <rect x="44" y="76" width="232" height="176" rx="18" fill="#ffffff" stroke="#a7f3d0" strokeWidth="2.5" />
          <text x="160" y="118" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="700">{L('• Plants, Animals, Humans', '• మొక్కలు, జంతువులు, మనుషులు')}</text>
          <text x="160" y="156" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="700">{L('• Grow & Breathe', '• పెరుగుతాయి & శ్వాసిస్తాయి')}</text>
          <text x="160" y="194" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="700">{L('• Need Food & Water', '• ఆహారం & నీరు అవసరం')}</text>
          <text x="160" y="232" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="700">{L('• Reproduce', '• ప్రత్యుత్పత్తి చేస్తాయి')}</text>

          <rect x="364" y="76" width="232" height="176" rx="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" />
          <text x="480" y="118" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">{L('• Stones, Chair, Book', '• రాళ్లు, కుర్చీ, పుస్తకం')}</text>
          <text x="480" y="156" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">{L('• Do NOT grow', '• పెరగవు')}</text>
          <text x="480" y="194" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">{L('• Do NOT breathe', '• శ్వాసించవు')}</text>
          <text x="480" y="232" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">{L('• Stay unchanged', '• స్వయంగా కదలవు')}</text>
        </svg>
      );

    case 'balanced-diet-plate':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fefce8" />
          <circle cx="240" cy="154" r="108" fill="#ffffff" stroke="#ca8a04" strokeWidth="5" />
          <path d="M240 154 L240 46 A108 108 0 0 1 348 154 Z" fill="#22c55e" />
          <path d="M240 154 L348 154 A108 108 0 0 1 240 262 Z" fill="#f59e0b" />
          <path d="M240 154 L240 262 A108 108 0 0 1 132 154 Z" fill="#3b82f6" />
          <path d="M240 154 L132 154 A108 108 0 0 1 240 46 Z" fill="#ec4899" />
          <text x="278" y="114" fill="#fff" fontSize="12" fontWeight="800">{L('Vitamins', 'విటమిన్లు')}</text>
          <text x="278" y="200" fill="#fff" fontSize="12" fontWeight="800">{L('Energy', 'శక్తి')}</text>
          <text x="166" y="200" fill="#fff" fontSize="12" fontWeight="800">{L('Water', 'నీరు')}</text>
          <text x="162" y="114" fill="#fff" fontSize="12" fontWeight="800">{L('Protein', 'ప్రోటీన్')}</text>
          <text x="415" y="96" fill="#14532d" fontSize="15" fontWeight="800">{L('• Fruits & Greens (Vitamins)', '• పండ్లు, ఆకుకూరలు')}</text>
          <text x="415" y="138" fill="#92400e" fontSize="15" fontWeight="800">{L('• Rice & Millet (Carbs)', '• అన్నం, చిరుధాన్యాలు')}</text>
          <text x="415" y="180" fill="#9d174d" fontSize="15" fontWeight="800">{L('• Dal, Eggs, Milk (Protein)', '• పప్పులు, గుడ్లు, పాలు')}</text>
          <text x="415" y="222" fill="#1e40af" fontSize="15" fontWeight="800">{L('• Clean Water (Hydration)', '• శుభ్రమైన తాగునీరు')}</text>
        </svg>
      );

    case 'cell-microscope':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#ecfdf5" />
          <ellipse cx="290" cy="150" rx="142" ry="102" fill="#bbf7d0" stroke="#15803d" strokeWidth="8" />
          <circle cx="290" cy="148" r="38" fill="#7c3aed" stroke="#4c1d95" strokeWidth="3" />
          <circle cx="290" cy="148" r="14" fill="#ddd6fe" />
          <ellipse cx="204" cy="126" rx="26" ry="12" fill="#f97316" />
          <ellipse cx="364" cy="192" rx="26" ry="12" fill="#0ea5e9" />
          <text x="466" y="88" fill="#15803d" fontSize="14" fontWeight="800">{L('Cell Membrane', 'కణత్వచం')}</text>
          <text x="466" y="148" fill="#5b21b6" fontSize="14" fontWeight="800">{L('Nucleus (Control)', 'కేంద్రకం')}</text>
          <text x="466" y="204" fill="#0369a1" fontSize="14" fontWeight="800">{L('Vacuole / Storage', 'రిక్తిక')}</text>
          <text x="46" y="128" fill="#c2410c" fontSize="14" fontWeight="800">{L('Mitochondria', 'మైటోకాండ్రియా')}</text>
          <text x="46" y="218" fill="#166534" fontSize="14" fontWeight="800">{L('Cytoplasm', 'కణద్రవ్యం')}</text>
        </svg>
      );

    case 'magnet-field':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <path d="M 185 150 C 185 36, 455 36, 455 150" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="7 5" />
          <path d="M 185 150 C 185 264, 455 264, 455 150" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="7 5" />
          <path d="M 215 130 C 215 72, 425 72, 425 130" fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
          <rect x="180" y="126" width="140" height="48" rx="6" fill="#dc2626" />
          <rect x="320" y="126" width="140" height="48" rx="6" fill="#2563eb" />
          <text x="250" y="158" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">N</text>
          <text x="390" y="158" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">S</text>
          <text x="320" y="34" textAnchor="middle" fill="#4338ca" fontSize="15" fontWeight="800">
            {L('Magnetic Field Lines: North → South', 'అయస్కాంత క్షేత్ర రేఖలు: ఉత్తరం → దక్షిణం')}
          </text>
          <text x="320" y="274" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">
            {L('Unlike poles attract · Like poles repel', 'విజాతి ధ్రువాలు ఆకర్షిస్తాయి · సజాతి ధ్రువాలు వికర్షిస్తాయి')}
          </text>
        </svg>
      );

    case 'electric-circuit':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fefce8" />
          <rect x="130" y="76" width="380" height="156" rx="18" fill="none" stroke="#ea580c" strokeWidth="6" />
          {/* Battery */}
          <rect x="108" y="124" width="44" height="58" rx="6" fill="#1d4ed8" />
          <text x="130" y="146" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">+</text>
          <text x="130" y="172" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">−</text>
          <text x="130" y="256" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800">{L('Electric Cell', 'విద్యుత్ ఘటం')}</text>
          {/* Switch */}
          <rect x="275" y="218" width="90" height="28" rx="8" fill="#0d9488" />
          <text x="320" y="237" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{L('Switch ON', 'స్విచ్ ఆన్')}</text>
          {/* Bulb */}
          <circle cx="510" cy="154" r="32" fill="#fde047" stroke="#ca8a04" strokeWidth="4" />
          <text x="510" y="256" textAnchor="middle" fill="#854d0e" fontSize="14" fontWeight="800">{L('Glowing Bulb', 'బల్బు')}</text>
          <text x="320" y="54" textAnchor="middle" fill="#c2410c" fontSize="15" fontWeight="800">
            {L('Closed Loop: Current Flows + → −', 'మూసిన వలయం: విద్యుత్ ప్రవాహం + → −')}
          </text>
        </svg>
      );

    case 'acids-bases-ph':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f8fafc" />
          <text x="320" y="52" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">
            {L('pH Scale (0 to 14)', 'pH స్కేలు (0 నుండి 14)')}
          </text>
          {['#dc2626','#ea580c','#f97316','#f59e0b','#facc15','#a3e635','#22c55e','#16a34a','#0d9488','#0ea5e9','#2563eb','#4f46e5','#6d28d9','#7e22ce','#581c87'].map((col, i) => (
            <g key={i}>
              <rect x={42 + i * 37} y={102} width="35" height="68" rx="4" fill={col} />
              <text x={59.5 + i * 37} y={142} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">{i}</text>
            </g>
          ))}
          <text x="148" y="206" textAnchor="middle" fill="#b91c1c" fontSize="15" fontWeight="800">{L('Acidic (Lemon, Vinegar)', 'ఆమ్లాలు (నిమ్మ, వెనిగర్)')}</text>
          <text x="320" y="206" textAnchor="middle" fill="#15803d" fontSize="15" fontWeight="800">{L('Neutral (Water)', 'తటస్థం (నీరు)')}</text>
          <text x="492" y="206" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="800">{L('Basic (Soap, Baking Soda)', 'క్షారాలు (సబ్బు, సోడా)')}</text>
          <text x="320" y="254" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
            {L('Blue litmus → Red (Acid) · Red litmus → Blue (Base)', 'నీలి లిట్మస్ → ఎరుపు (ఆమ్లం) · ఎరుపు లిట్మస్ → నీలం (క్షారం)')}
          </text>
        </svg>
      );

    case 'states-particles':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eff6ff" />
          {[
            { x: 54, lbl: L('Solid (Tightly Packed)', 'ఘన పదార్థం'), col: '#4f46e5', pts: [0,1,2].flatMap(r => [0,1,2].map(c => [98 + c*34, 114 + r*34])) },
            { x: 244, lbl: L('Liquid (Slide Past)', 'ద్రవ పదార్థం'), col: '#0284c7', pts: [[284,126],[324,132],[360,120],[298,162],[340,168],[370,158],[288,194],[332,196]] },
            { x: 434, lbl: L('Gas (Move Freely)', 'వాయు పదార్థం'), col: '#0d9488', pts: [[470,104],[550,118],[510,154],[478,192],[562,190]] },
          ].map((box) => (
            <g key={box.lbl}>
              <rect x={box.x} y="76" width="152" height="148" rx="18" fill="#ffffff" stroke={box.col} strokeWidth="3.5" />
              {box.pts.map(([px, py], i) => (
                <circle key={i} cx={px} cy={py} r="11" fill={box.col} />
              ))}
              <text x={box.x + 76} y="256" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">{box.lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'air-composition':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#ecfeff" />
          <circle cx="220" cy="150" r="100" fill="#0284c7" />
          <path d="M 220 150 L 220 50 A 100 100 0 0 1 317 175 Z" fill="#22c55e" />
          <path d="M 220 150 L 317 175 A 100 100 0 0 1 312 188 Z" fill="#f59e0b" />
          <text x="172" y="160" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">78%</text>
          <text x="272" y="120" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">21%</text>
          <text x="380" y="102" fill="#0369a1" fontSize="17" fontWeight="800">{L('■ Nitrogen — 78%', '■ నైట్రోజన్ — 78%')}</text>
          <text x="380" y="150" fill="#15803d" fontSize="17" fontWeight="800">{L('■ Oxygen — 21%', '■ ఆక్సిజన్ — 21%')}</text>
          <text x="380" y="198" fill="#b45309" fontSize="17" fontWeight="800">{L('■ CO₂ & Others — 1%', '■ CO₂ & ఇతర వాయువులు — 1%')}</text>
        </svg>
      );

    case 'water-cycle':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#e0f2fe" />
          <circle cx="540" cy="64" r="34" fill="#facc15" />
          <ellipse cx="220" cy="78" rx="68" ry="28" fill="#cbd5e1" />
          <path d="M 180 112 V 164 M 212 112 V 168 M 244 112 V 164" stroke="#0284c7" strokeWidth="4" strokeDasharray="7 6" />
          <polygon points="0,260 170,150 320,260" fill="#64748b" />
          <rect x="290" y="230" width="350" height="70" fill="#0284c7" />
          <path d="M 480 218 Q 490 172 470 128" fill="none" stroke="#0369a1" strokeWidth="4" strokeDasharray="6 4" />
          <text x="220" y="42" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="800">{L('Condensation', 'ద్రవీభవనం')}</text>
          <text x="115" y="150" fill="#0369a1" fontSize="14" fontWeight="800">{L('Precipitation', 'వర్షపాతం')}</text>
          <text x="466" y="172" textAnchor="middle" fill="#0c4a6e" fontSize="14" fontWeight="800">{L('Evaporation', 'బాష్పీభవనం')}</text>
          <text x="465" y="272" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">{L('Ocean / Collection', 'సముద్రం / సేకరణ')}</text>
        </svg>
      );

    case 'compass-directions':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fffbeb" />
          <circle cx="320" cy="150" r="88" fill="#ffffff" stroke="#b45309" strokeWidth="4" />
          <polygon points="320,70 338,150 320,138 302,150" fill="#dc2626" />
          <polygon points="320,230 338,150 320,162 302,150" fill="#334155" />
          <polygon points="400,150 320,132 332,150 320,168" fill="#0284c7" />
          <polygon points="240,150 320,132 308,150 320,168" fill="#0284c7" />
          <text x="320" y="48" textAnchor="middle" fill="#b91c1c" fontSize="18" fontWeight="800">{L('N · North', 'ఉ · ఉత్తరం')}</text>
          <text x="320" y="268" textAnchor="middle" fill="#1e293b" fontSize="18" fontWeight="800">{L('S · South', 'ద · దక్షిణం')}</text>
          <text x="454" y="156" fill="#0369a1" fontSize="18" fontWeight="800">{L('E · East', 'తూ · తూర్పు')}</text>
          <text x="184" y="156" textAnchor="end" fill="#0369a1" fontSize="18" fontWeight="800">{L('W · West', 'ప · పడమర')}</text>
        </svg>
      );

    case 'lat-long-globe':
    case 'india-location-lat':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eff6ff" />
          <circle cx="320" cy="150" r="106" fill="#38bdf8" stroke="#0369a1" strokeWidth="4" />
          <ellipse cx="320" cy="150" rx="106" ry="26" fill="none" stroke="#dc2626" strokeWidth="3.5" />
          <ellipse cx="320" cy="108" rx="92" ry="18" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="5 4" />
          <ellipse cx="320" cy="192" rx="92" ry="18" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="5 4" />
          <ellipse cx="320" cy="150" rx="44" ry="106" fill="none" stroke="#facc15" strokeWidth="3" />
          <text x="454" y="154" fill="#b91c1c" fontSize="14" fontWeight="800">{L('Equator 0°', 'భూమధ్యరేఖ 0°')}</text>
          <text x="442" y="110" fill="#0369a1" fontSize="13" fontWeight="800">{L('Latitude (N/S)', 'అక్షాంశాలు')}</text>
          <text x="320" y="28" textAnchor="middle" fill="#a16207" fontSize="14" fontWeight="800">{L('Prime Meridian 0° (Longitude)', 'ప్రధాన రేఖాంశం 0°')}</text>
        </svg>
      );

    case 'india-physical-map':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#dbeafe" />
          <path
            d="M 278 36 L 318 46 L 336 74 L 368 92 L 424 102 L 410 132 L 366 132 L 352 178 L 312 248 L 280 264 L 256 206 L 236 164 L 198 148 L 208 118 L 252 102 L 260 64 Z"
            fill="#86efac"
            stroke="#166534"
            strokeWidth="3"
          />
          <path d="M 268 58 Q 318 76 382 102" stroke="#f8fafc" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M 284 156 Q 310 176 336 208" fill="#fdba74" opacity="0.65" />
          <text x="322" y="64" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">{L('Himalayas', 'హిమాలయాలు')}</text>
          <text x="314" y="120" textAnchor="middle" fill="#14532d" fontSize="12" fontWeight="800">{L('Northern Plains', 'ఉత్తర మైదానాలు')}</text>
          <text x="234" y="138" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800">{L('Thar', 'థార్')}</text>
          <text x="302" y="190" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="800">{L('Deccan Plateau', 'దక్కన్ పీఠభూమి')}</text>
          <text x="480" y="176" fill="#1e3a8a" fontSize="13" fontWeight="800">{L('Bay of Bengal', 'బంగాళాఖాతం')}</text>
          <text x="108" y="212" fill="#1e3a8a" fontSize="13" fontWeight="800">{L('Arabian Sea', 'అరేబియా సముద్రం')}</text>
        </svg>
      );

    case 'river-drainage':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#e0f2fe" />
          <text x="320" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800">
            {L('River Drainage Basin: Source → Tributaries → Delta → Sea', 'నదీ వ్యవస్థ: మూలం → ఉపనదులు → డెల్టా → సముద్రం')}
          </text>
          <polygon points="0,256 80,104 168,188 228,128 310,256" fill="#94a3b8" />
          <rect x="0" y="232" width="640" height="68" fill="#bbf7d0" />
          <rect x="498" y="200" width="142" height="100" fill="#0284c7" />
          <path d="M 96 146 Q 160 218 250 232 T 420 248 T 514 246" fill="none" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
          <path d="M 212 152 Q 242 198 286 232" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
          <path d="M 332 166 Q 348 206 378 242" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
          <polygon points="468,248 518,220 518,274" fill="#0ea5e9" opacity="0.8" />
          <text x="90" y="92" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800">{L('Mountain Source', 'పర్వత మూలం')}</text>
          <text x="292" y="144" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="800">{L('Tributaries', 'ఉపనదులు')}</text>
          <text x="454" y="210" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="800">{L('River Delta', 'డెల్టా')}</text>
          <text x="572" y="256" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800">{L('Ocean / Sea', 'సముద్రం')}</text>
        </svg>
      );

    case 'south-asia-neighbours':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#e0f2fe" />
          <text x="320" y="34" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="800">
            {L('India & Its Neighbouring South Asian Nations', 'భారతదేశం మరియు పొరుగు దేశాలు')}
          </text>
          <circle cx="320" cy="158" r="56" fill="#22c55e" stroke="#15803d" strokeWidth="3.5" />
          <text x="320" y="164" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">{L('INDIA', 'భారత్')}</text>
          {[
            { x: 148, y: 120, n: L('Pakistan', 'పాకిస్తాన్') },
            { x: 256, y: 74, n: L('Nepal', 'నేపాల్') },
            { x: 392, y: 74, n: L('Bhutan', 'భూటాన్') },
            { x: 492, y: 132, n: L('Bangladesh', 'బంగ్లాదేశ్') },
            { x: 484, y: 212, n: L('Myanmar', 'మయన్మార్') },
            { x: 320, y: 256, n: L('Sri Lanka', 'శ్రీలంక') },
          ].map((nb) => (
            <g key={nb.n}>
              <line x1="320" y1="158" x2={nb.x} y2={nb.y} stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
              <rect x={nb.x - 56} y={nb.y - 18} width="112" height="34" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <text x={nb.x} y={nb.y + 5} textAnchor="middle" fill="#0c4a6e" fontSize="12.5" fontWeight="800">{nb.n}</text>
            </g>
          ))}
        </svg>
      );

    case 'early-humans':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fef3c7" />
          <text x="320" y="48" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">
            {L('Journey of Early Humans to Settled Life', 'ఆదిమానవుల నుండి స్థిర జీవనం వరకు')}
          </text>
          {[
            { x: 46, n: '1', t: L('Hunters &\nGatherers', 'వేట &\nసేకరణ') },
            { x: 192, n: '2', t: L('Stone Tools\n& Fire', 'రాతి పరికరాలు\n& నిప్పు') },
            { x: 338, n: '3', t: L('Farming &\nHerding', 'వ్యవసాయం &\nపశుపోషణ') },
            { x: 484, n: '4', t: L('Villages &\nPottery', 'గ్రామాలు &\nకుండలు') },
          ].map((s, i) => (
            <g key={s.n}>
              <rect x={s.x} y="96" width="118" height="126" rx="18" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
              <circle cx={s.x + 59} cy="130" r="16" fill="#d97706" />
              <text x={s.x + 59} y="136" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">{s.n}</text>
              {s.t.split('\n').map((ln, li) => (
                <text key={li} x={s.x + 59} y={172 + li * 20} textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="800">{ln}</text>
              ))}
              {i < 3 && <text x={s.x + 132} y="164" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'historical-timeline':
    case 'empire-map':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fffbeb" />
          <line x1="60" y1="154" x2="580" y2="154" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
          {[
            { x: 100, yr: '2500 BCE', lbl: L('Indus Cities', 'సింధూ నగరాలు') },
            { x: 245, yr: '300 BCE', lbl: L('Maurya Empire', 'మౌర్య సామ్రాజ్యం') },
            { x: 390, yr: '1200 CE', lbl: L('Kakatiyas', 'కాకతీయులు') },
            { x: 535, yr: '1947 CE', lbl: L('Modern India', 'ఆధునిక భారత్') },
          ].map((e) => (
            <g key={e.yr}>
              <circle cx={e.x} cy="154" r="14" fill="#d97706" stroke="#fff" strokeWidth="3" />
              <text x={e.x} y="114" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800">{e.yr}</text>
              <text x={e.x} y="198" textAnchor="middle" fill="#451a03" fontSize="14" fontWeight="800">{e.lbl}</text>
            </g>
          ))}
          <text x="320" y="48" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">
            {key === 'empire-map'
              ? L('Major Kingdoms & Empires of India (BCE → CE)', 'భారతదేశ ప్రధాన రాజ్యాలు మరియు సామ్రాజ్యాలు')
              : L('Chronological History Timeline (BCE → CE)', 'చారిత్రక కాలక్రమం (క్రీ.పూ. → క్రీ.శ.)')}
          </text>
        </svg>
      );

    case 'market-chain':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fefce8" />
          <text x="320" y="48" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">
            {L('Market Chain: From Producer to Consumer', 'మార్కెట్ గొలుసు: ఉత్పత్తిదారు నుండి వినియోగదారు వరకు')}
          </text>
          {[
            { x: 46, t: L('Farmer /\nProducer', 'రైతు /\nఉత్పత్తిదారు') },
            { x: 192, t: L('Wholesale\nMarket', 'హోల్‌సేల్\nమార్కెట్') },
            { x: 338, t: L('Retail\nShopkeeper', 'రిటైల్\nదుకాణం') },
            { x: 484, t: L('Family /\nConsumer', 'కుటుంబం /\nవినియోగదారు') },
          ].map((s, i) => (
            <g key={s.x}>
              <rect x={s.x} y="98" width="118" height="118" rx="18" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
              {s.t.split('\n').map((ln, li) => (
                <text key={li} x={s.x + 59} y={150 + li * 22} textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="800">{ln}</text>
              ))}
              {i < 3 && <text x={s.x + 132} y="162" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'natural-resources':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#f0fdf4" />
          <text x="320" y="44" textAnchor="middle" fill="#14532d" fontSize="17" fontWeight="800">
            {L('Types of Natural Resources', 'సహజ వనరుల రకాలు')}
          </text>
          <rect x="52" y="76" width="248" height="176" rx="20" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
          <text x="176" y="114" textAnchor="middle" fill="#15803d" fontSize="16" fontWeight="800">{L('Renewable Resources', 'పునరుత్పాదక వనరులు')}</text>
          <text x="176" y="150" textAnchor="middle" fill="#14532d" fontSize="13.5" fontWeight="700">{L('Refill naturally over time', 'సహజంగా మళ్ళీ లభిస్తాయి')}</text>
          <text x="176" y="190" textAnchor="middle" fill="#166534" fontSize="13.5" fontWeight="800">{L('Sunlight · Wind · Water · Forests', 'సూర్యరశ్మి · గాలి · నీరు · అడవులు')}</text>

          <rect x="340" y="76" width="248" height="176" rx="20" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <text x="464" y="114" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800">{L('Non-Renewable Resources', 'పునరుత్పాదకం కానివి')}</text>
          <text x="464" y="150" textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="700">{L('Limited stock, use wisely', 'పరిమిత నిల్వలు, పొదుపుగా వాడాలి')}</text>
          <text x="464" y="190" textAnchor="middle" fill="#9a3412" fontSize="13.5" fontWeight="800">{L('Coal · Petroleum · Natural Gas', 'బొగ్గు · పెట్రోలియం · వాయువు')}</text>
        </svg>
      );

    case 'village-economy':
    case 'barter-to-money':
    case 'economic-systems':
    case 'factors-production':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#fefce8" />
          {(key === 'economic-systems'
            ? [
                L('Capitalist\n(Private)', 'పెట్టుబడిదారీ\n(ప్రైవేట్)'),
                L('Socialist\n(Public)', 'సామ్యవాద\n(ప్రభుత్వ)'),
                L('Mixed (India)\n(Both)', 'మిశ్రమ (భారత్)\n(రెండూ)'),
              ]
            : key === 'factors-production'
              ? [
                  L('Land', 'భూమి'),
                  L('Labour', 'శ్రమ'),
                  L('Capital', 'మూలధనం'),
                  L('Enterprise', 'వ్యవస్థాపన'),
                ]
              : key === 'village-economy'
                ? [
                    L('Farming\n(Crops)', 'వ్యవసాయం\n(పంటలు)'),
                    L('Dairy &\nLivestock', 'పాడి\nపరిశ్రమ'),
                    L('Small\nManufacturing', 'చిన్న\nపరిశ్రమలు'),
                    L('Transport\n& Shops', 'రవాణా &\nదుకాణాలు'),
                  ]
                : [
                    L('Barter\nGoods', 'వస్తు\nమార్పిడి'),
                    L('Coins &\nNotes', 'నాణేలు,\nనోట్లు'),
                    L('Digital\nMoney', 'డిజిటల్\nద్రవ్యం'),
                  ]
          ).map((lbl, idx, arr) => {
            const w = arr.length === 4 ? 124 : 156;
            const gap = arr.length === 4 ? 22 : 42;
            const startX = (640 - (arr.length * w + (arr.length - 1) * gap)) / 2;
            const x = startX + idx * (w + gap);
            const lines = lbl.split('\n');
            return (
              <g key={lbl}>
                <rect x={x} y="92" width={w} height="114" rx="20" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
                {lines.map((ln, li) => (
                  <text key={li} x={x + w / 2} y={142 + li * 22} textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800">
                    {ln}
                  </text>
                ))}
                {key === 'barter-to-money' && idx < arr.length - 1 && (
                  <text x={x + w + gap / 2} y="156" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800">→</text>
                )}
              </g>
            );
          })}
          <text x="320" y="52" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800">
            {key === 'economic-systems'
              ? L('Economic Systems Comparison', 'ఆర్థిక వ్యవస్థల పోలిక')
              : key === 'factors-production'
                ? L('Four Factors of Production', 'ఉత్పత్తి నాలుగు కారకాలు')
                : key === 'village-economy'
                  ? L('Main Activities in a Village Economy', 'గ్రామీణ ఆర్థిక వ్యవస్థ ప్రధాన పనులు')
                  : L('Evolution from Barter to Money', 'వస్తు మార్పిడి నుండి ద్రవ్యం వరకు')}
          </text>
        </svg>
      );

    case 'electoral-process':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="46" textAnchor="middle" fill="#312e81" fontSize="17" fontWeight="800">
            {L('How Democratic Elections Work in India', 'భారతదేశంలో ప్రజాస్వామ్య ఎన్నికల ప్రక్రియ')}
          </text>
          {[
            { x: 30, n: '1', t: L('Voter\nList', 'ఓటర్ల\nజాబితా') },
            { x: 152, n: '2', t: L('Candidate\nNomination', 'అభ్యర్థుల\nనామినేషన్') },
            { x: 274, n: '3', t: L('Election\nCampaign', 'ఎన్నికల\nప్రచారం') },
            { x: 396, n: '4', t: L('Voting\n(EVM)', 'ఓటింగ్\n(EVM)') },
            { x: 518, n: '5', t: L('Counting &\nResults', 'లెక్కింపు &\nఫలితాలు') },
          ].map((s, i) => (
            <g key={s.n}>
              <rect x={s.x} y="96" width="96" height="126" rx="16" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
              <circle cx={s.x + 48} cy="128" r="15" fill="#4f46e5" />
              <text x={s.x + 48} y="133" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{s.n}</text>
              {s.t.split('\n').map((ln, li) => (
                <text key={li} x={s.x + 48} y={170 + li * 20} textAnchor="middle" fill="#312e81" fontSize="12" fontWeight="800">{ln}</text>
              ))}
              {i < 4 && <text x={s.x + 109} y="164" textAnchor="middle" fill="#4f46e5" fontSize="18" fontWeight="800">→</text>}
            </g>
          ))}
          <text x="320" y="258" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">
            {L('One person, one vote, one equal value — supervised by the Election Commission', 'ఒక వ్యక్తి, ఒక ఓటు, సమాన విలువ — ఎన్నికల సంఘం పర్యవేక్షణ')}
          </text>
        </svg>
      );

    case 'constitution-book':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="42" textAnchor="middle" fill="#312e81" fontSize="17" fontWeight="800">
            {L('The Constitution of India — Supreme Law', 'భారత రాజ్యాంగం — అత్యున్నత చట్టం')}
          </text>
          <rect x="86" y="70" width="218" height="184" rx="14" fill="#3730a3" />
          <text x="195" y="138" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">{L('CONSTITUTION', 'భారత')}</text>
          <text x="195" y="166" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800">{L('OF INDIA', 'రాజ్యాంగం')}</text>
          <text x="195" y="206" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700">{L('Adopted: 26 Jan 1950', 'అమలు: 26 జనవరి 1950')}</text>
          <rect x="336" y="70" width="218" height="184" rx="14" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
          {[
            L('• Preamble (Core Values)', '• ప్రవేశిక (మూల విలువలు)'),
            L('• Fundamental Rights', '• ప్రాథమిక హక్కులు'),
            L('• Fundamental Duties', '• ప్రాథమిక విధులు'),
            L('• Equal Justice for All', '• అందరికీ సమాన న్యాయం'),
          ].map((ln, i) => (
            <text key={i} x="358" y={114 + i * 36} fill="#1e1b4b" fontSize="13.5" fontWeight="800">{ln}</text>
          ))}
        </svg>
      );

    case 'government-types':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <text x="320" y="46" textAnchor="middle" fill="#312e81" fontSize="17" fontWeight="800">
            {L('Forms of Government Around the World', 'ప్రపంచంలోని ప్రభుత్వ రూపాలు')}
          </text>
          {[
            { x: 56, t: L('Democracy', 'ప్రజాస్వామ్యం'), s: L('People elect leaders\nby voting freely', 'ప్రజలు ఓటుతో నాయకులను\nఎన్నుకుంటారు'), c: '#0d9488' },
            { x: 240, t: L('Monarchy', 'రాచరికం'), s: L('King or Queen rules\nby hereditary right', 'రాజు లేదా రాణి\nవంశపారంపర్య పాలన'), c: '#d97706' },
            { x: 424, t: L('Dictatorship', 'నియంతృత్వం'), s: L('One ruler holds\nall absolute power', 'ఒక్కరే పూర్తి అధికారం\nకలిగి ఉంటారు'), c: '#dc2626' },
          ].map((g) => (
            <g key={g.t}>
              <rect x={g.x} y="88" width="160" height="156" rx="18" fill="#ffffff" stroke={g.c} strokeWidth="3.5" />
              <text x={g.x + 80} y="132" textAnchor="middle" fill={g.c} fontSize="16" fontWeight="800">{g.t}</text>
              {g.s.split('\n').map((ln, li) => (
                <text key={li} x={g.x + 80} y={172 + li * 22} textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="700">{ln}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case 'democracy-pillars':
    case 'parliament-branches':
      return (
        <svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid meet" className="w-full h-full block">
          <rect width="640" height="300" fill="#eef2ff" />
          <polygon points="320,38 560,96 80,96" fill="#3730a3" />
          <text x="320" y="82" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">
            {key === 'democracy-pillars'
              ? L('CORE PILLARS OF DEMOCRACY', 'ప్రజాస్వామ్య ప్రధాన స్తంభాలు')
              : L('THREE ORGANS OF GOVERNMENT', 'ప్రభుత్వ మూడు అంగాలు')}
          </text>
          {(key === 'democracy-pillars'
            ? [
                { x: 96, title: L('Equality', 'సమానత్వం'), sub: L('Equal Rights', 'సమాన హక్కులు') },
                { x: 254, title: L('Liberty', 'స్వేచ్ఛ'), sub: L('Free Expression', 'భావ స్వేచ్ఛ') },
                { x: 412, title: L('Justice', 'న్యాయం'), sub: L('Fair Law for All', 'సమాన చట్టం') },
              ]
            : [
                { x: 96, title: L('Legislature', 'శాసన శాఖ'), sub: L('Makes Laws', 'చట్టాలు చేస్తుంది') },
                { x: 254, title: L('Executive', 'కార్యనిర్వాహక శాఖ'), sub: L('Implements', 'అమలు చేస్తుంది') },
                { x: 412, title: L('Judiciary', 'న్యాయ శాఖ'), sub: L('Protects Rights', 'హక్కులను రక్షిస్తుంది') },
              ]
          ).map((p) => (
            <g key={p.x}>
              <rect x={p.x} y="108" width="132" height="122" rx="14" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
              <text x={p.x + 66} y="160" textAnchor="middle" fill="#312e81" fontSize="15" fontWeight="800">{p.title}</text>
              <text x={p.x + 66} y="190" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">{p.sub}</text>
            </g>
          ))}
          <rect x="70" y="236" width="500" height="22" rx="8" fill="#4f46e5" />
        </svg>
      );

    default:
      return renderExtendedConceptSvg(key, lang);
  }
}
