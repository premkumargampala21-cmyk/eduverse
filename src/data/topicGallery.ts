import type { Topic } from './types';

export interface GalleryItem {
  id: string;
  kind: 'photo' | 'illustration' | 'svg-aspect';
  src?: string;
  illustrationKind?: string;
  aspectKind?:
    | 'math-right-triangle'
    | 'math-measurements-grid'
    | 'science-parts-grid'
    | 'science-key-facts'
    | 'social-timeline-band'
    | 'social-key-terms';
  captionEn: string;
  captionTe: string;
  alt: string;
}

/**
 * Dedicated unique photos owned exclusively by a single flagship topic.
 * Never shared across different topics.
 */
const UNIQUE_TOPIC_PHOTOS = {
  heartCutaway: '/src/assets/images/heart_chambers_cutaway_1798354261353.jpg',
  heartCirculation: '/src/assets/images/heart_blood_circulation_1798354261899.jpg',
  lungsBronchi: '/src/assets/images/lungs_bronchi_alveoli_1798354263114.jpg',
  lungsGasExchange: '/src/assets/images/lungs_gas_exchange_1798354262733.jpg',
  lightPlaneMirror: '/src/assets/images/light_reflection_plane_1798354262279.jpg',
  lightIncidentNormal: '/src/assets/images/light_incident_normal_1798354300640.jpg',
  mauryaMap: '/src/assets/images/maurya_empire_map_1798354301839.jpg',
  mauryaPillar: '/src/assets/images/maurya_ashoka_pillar_1798354301321.jpg',
  coneNet: '/src/assets/images/cone_net_curved_surface_1798354301099.jpg',
  cylinderNet: '/src/assets/images/cylinder_geometry_edu_1798363323468.jpg',
} as const;

/**
 * Returns 1–2 distinct secondary visuals unique to THIS topic so every topic
 * displays at least 2 different visuals without repeating photos across topics.
 */
export function getSecondaryTopicVisuals(topic: Topic): GalleryItem[] {
  const id = topic.id.toLowerCase();

  // Human Heart — unique cutaway + unique circulation diagram
  if (id === 'human-heart') {
    return [
      {
        id: `${topic.id}-heart-cutaway`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.heartCutaway,
        captionEn: 'Four chambers (RA, RV, LA, LV) & heart valves cutaway',
        captionTe: 'నాలుగు గదులు (RA, RV, LA, LV) మరియు కవాటాల అంతర్గత దృశ్యం',
        alt: 'Human heart internal cutaway showing chambers and valves',
      },
      {
        id: `${topic.id}-heart-circulation`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.heartCirculation,
        captionEn: 'Double blood circulation through lungs and body',
        captionTe: 'ఊపిరితిత్తులు మరియు శరీరం గుండా ద్వంద్వ రక్త ప్రసరణ',
        alt: 'Double blood circulation diagram in human body',
      },
    ];
  }

  // Human Respiratory System — unique bronchi/alveoli + unique gas exchange diagram
  if (id === 'human-respiratory-system') {
    return [
      {
        id: `${topic.id}-lungs-bronchi`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.lungsBronchi,
        captionEn: 'Internal bronchi tree and clusters of alveoli',
        captionTe: 'అంతర్గత శ్వాసనాళికలు మరియు వాయుకోశాల నిర్మాణం',
        alt: 'Human lung bronchioles and alveoli cutaway',
      },
      {
        id: `${topic.id}-lungs-gas`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.lungsGasExchange,
        captionEn: 'Oxygen and carbon dioxide exchange in alveoli',
        captionTe: 'వాయుకోశాలలో ఆక్సిజన్ మరియు కార్బన్ డై ఆక్సైడ్ మార్పిడి',
        alt: 'Microscopic alveolus capillary gas exchange illustration',
      },
    ];
  }

  // Light Reflection — unique plane mirror ray box + unique incident/normal ray diagram
  if (id === 'light-reflection') {
    return [
      {
        id: `${topic.id}-light-plane`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.lightPlaneMirror,
        captionEn: 'Plane mirror reflection demonstration with optical ray',
        captionTe: 'సమతల దర్పణం వద్ద కాంతి పరావర్తన ప్రదర్శన',
        alt: 'Plane mirror optical ray box reflection',
      },
      {
        id: `${topic.id}-light-normal`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.lightIncidentNormal,
        captionEn: 'Incident ray, normal line, and reflected ray (∠i = ∠r)',
        captionTe: 'పతన కిరణం, లంబం మరియు పరావర్తన కిరణం (∠i = ∠r)',
        alt: 'Law of reflection showing incident ray, normal, and reflected ray',
      },
    ];
  }

  // Maurya Empire / History — unique relief map + unique Lion Capital pillar
  if (id === 'history') {
    return [
      {
        id: `${topic.id}-maurya-map`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.mauryaMap,
        captionEn: 'Territorial relief map of the Mauryan Empire',
        captionTe: 'మౌర్య సామ్రాజ్య భౌగోళిక విస్తరణ పటం',
        alt: 'Topographic relief map of the Mauryan Empire across ancient India',
      },
      {
        id: `${topic.id}-maurya-pillar`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.mauryaPillar,
        captionEn: 'Lion Capital of Ashoka sandstone pillar reconstruction',
        captionTe: 'అశోకుని సింహ శీర్ష స్థూపం చారిత్రక పునర్నిర్మాణం',
        alt: 'Mauryan Lion Capital of Ashoka pillar reconstruction',
      },
    ];
  }

  // Cylinder — unique unfolded net + geometric measurements diagram
  if (id === 'cylinder') {
    return [
      {
        id: `${topic.id}-cylinder-net`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.cylinderNet,
        captionEn: 'Right circular cylinder with radius r, height h & flat net (C = 2πr)',
        captionTe: 'వ్యాసార్థం r, ఎత్తు h మరియు తెరిచిన వక్రతలం చూపే స్తూపం చిత్రం',
        alt: '3D right circular cylinder beside its flat net with radius, height, and circumference',
      },
      {
        id: `${topic.id}-cylinder-grid`,
        kind: 'svg-aspect',
        aspectKind: 'math-measurements-grid',
        captionEn: 'Radius, height, curved surface area & volume relations',
        captionTe: 'వ్యాసార్థం, ఎత్తు, వక్రతల వైశాల్యం మరియు ఘనపరిమాణం',
        alt: 'Cylinder measurements summary grid',
      },
    ];
  }

  // Cone — unique unfolded net photo + right-triangle slant height visual
  if (id === 'cone') {
    return [
      {
        id: `${topic.id}-cone-net`,
        kind: 'photo',
        src: UNIQUE_TOPIC_PHOTOS.coneNet,
        captionEn: 'Unfolded cone net: circular base & curved sector',
        captionTe: 'తెరిచిన శంకువు ఆకృతి: వృత్తాకార భూమి మరియు వక్రతలం',
        alt: 'Solid cone beside its unfolded net showing circular base and curved sector',
      },
      {
        id: `${topic.id}-cone-triangle`,
        kind: 'svg-aspect',
        aspectKind: 'math-right-triangle',
        captionEn: 'Slant height, vertical height & radius geometry',
        captionTe: 'వాలు ఎత్తు, నిలువు ఎత్తు మరియు వ్యాసార్థం చిత్రం',
        alt: 'Right triangle relating cone height, radius, and slant height',
      },
    ];
  }

  // Every other topic gets a dedicated topic-specific visual diagram (zero shared photos!)
  if (topic.subject === 'mathematics') {
    return [
      {
        id: `${topic.id}-math-tri`,
        kind: 'svg-aspect',
        aspectKind: 'math-right-triangle',
        captionEn: `${topic.title} — Geometric diagram`,
        captionTe: `${topic.title} — జ్యామితీయ చిత్రం`,
        alt: `${topic.title} geometric diagram`,
      },
    ];
  }

  if (topic.subject === 'social-studies') {
    return [
      {
        id: `${topic.id}-social-terms`,
        kind: 'svg-aspect',
        aspectKind: 'social-key-terms',
        captionEn: `${topic.title} — Key visual overview`,
        captionTe: `${topic.title} — ముఖ్య దృశ్య వివరణ`,
        alt: `${topic.title} key visual overview`,
      },
    ];
  }

  return [
    {
      id: `${topic.id}-sci-parts`,
      kind: 'svg-aspect',
      aspectKind: 'science-parts-grid',
      captionEn: `${topic.title} — Structural visual`,
      captionTe: `${topic.title} — నిర్మాణ చిత్రం`,
      alt: `${topic.title} structural visual`,
    },
  ];
}
