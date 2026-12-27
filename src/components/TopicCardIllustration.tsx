import type { SubjectId } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  detectConceptKey,
  getDiagramCaption,
  renderConceptSvg,
} from './EduConceptDiagrams';

interface VisualLabel {
  name: string;
  detail: string;
}

interface TopicCardIllustrationProps {
  title: string;
  subject: SubjectId;
  labels: VisualLabel[];
  variant: 'intro' | 'diagram' | 'thumb';
  topicId?: string;
  modelType?: string;
  showCaption?: boolean;
}

const PALETTES: Record<
  SubjectId,
  { bg1: string; bg2: string; primary: string; soft: string; stroke: string; badge: string }
> = {
  mathematics: {
    bg1: '#eef2ff',
    bg2: '#f5f3ff',
    primary: '#5b21b6',
    soft: '#ddd6fe',
    stroke: '#7c3aed',
    badge: '#4c1d95',
  },
  'physical-science': {
    bg1: '#ecfeff',
    bg2: '#eff6ff',
    primary: '#0369a1',
    soft: '#bae6fd',
    stroke: '#0284c7',
    badge: '#0c4a6e',
  },
  biology: {
    bg1: '#f0fdfa',
    bg2: '#ecfdf5',
    primary: '#0f766e',
    soft: '#99f6e4',
    stroke: '#0d9488',
    badge: '#134e4a',
  },
  'social-studies': {
    bg1: '#fffbeb',
    bg2: '#fff7ed',
    primary: '#b45309',
    soft: '#fde68a',
    stroke: '#d97706',
    badge: '#78350f',
  },
};

function trimText(value: string, max = 26): string {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

export function TopicCardIllustration({
  title,
  subject,
  labels,
  variant,
  topicId,
  modelType,
  showCaption = false,
}: TopicCardIllustrationProps) {
  const { language } = useLanguage();
  const conceptKey = detectConceptKey(title, subject, topicId, modelType);
  const caption = getDiagramCaption(conceptKey, language, title);

  if (variant === 'thumb') {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center">
        {renderConceptSvg(conceptKey, language)}
      </div>
    );
  }

  // Concept-accurate educational diagram for Card 1 ('intro') with rock-solid aspect ratio so SVGs never collapse
  if (variant === 'intro') {
    return (
      <figure className="w-full m-0 space-y-2">
        <div className="w-full aspect-[16/9] min-h-[190px] sm:min-h-[220px] rounded-2xl overflow-hidden border border-indigo-100 bg-white shadow-sm flex items-center justify-center">
          {renderConceptSvg(conceptKey, language)}
        </div>
        {showCaption && (
          <figcaption className="text-xs font-semibold text-slate-600 leading-snug px-0.5">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Variant === 'diagram' (Card 2): Distinct labeled structural breakdown chart driven by the topic's OWN parts
  const palette = PALETTES[subject];
  const nodes = labels.slice(0, 4);
  const safeNodes =
    nodes.length > 0
      ? nodes
      : [
          {
            name: language === 'te' ? 'ముఖ్య అంశం' : 'Key Element',
            detail:
              language === 'te'
                ? 'భావన యొక్క ప్రధాన భాగం'
                : 'Core part of this topic',
          },
          {
            name: language === 'te' ? 'సంబంధం' : 'Key Relation',
            detail:
              language === 'te'
                ? 'భాగాలు ఎలా కలుస్తాయి'
                : 'How the parts connect',
          },
        ];

  const nodeCoords = [
    { x: 26, y: 50 },
    { x: 414, y: 50 },
    { x: 26, y: 214 },
    { x: 414, y: 214 },
  ];

  return (
    <figure className="w-full m-0 space-y-2">
      <div className="w-full aspect-[16/9] min-h-[195px] sm:min-h-[220px] rounded-2xl overflow-hidden border border-indigo-100 bg-white shadow-sm flex items-center justify-center">
        <svg
          viewBox="0 0 640 340"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          role="img"
          aria-label={`${title} diagram`}
        >
          <defs>
            <linearGradient id={`diag-bg-${subject}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.bg1} />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <rect width="640" height="340" fill={`url(#diag-bg-${subject})`} />

          <pattern
            id={`dots-${subject}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill={palette.soft} />
          </pattern>
          <rect width="640" height="340" fill={`url(#dots-${subject})`} opacity="0.55" />

          {safeNodes.map((_, i) => {
            const c = nodeCoords[i];
            const fromX = i % 2 === 0 ? c.x + 200 : c.x;
            const fromY = c.y + 42;
            return (
              <line
                key={`line-${i}`}
                x1="320"
                y1="172"
                x2={fromX}
                y2={fromY}
                stroke={palette.stroke}
                strokeWidth="2.5"
                strokeDasharray="6 5"
                opacity="0.7"
              />
            );
          })}

          <g transform="translate(320 172)">
            <rect
              x="-96"
              y="-40"
              width="192"
              height="80"
              rx="22"
              fill={palette.primary}
              stroke="#ffffff"
              strokeWidth="4"
            />
            <text
              x="0"
              y="-6"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.8"
              opacity="0.9"
              fontFamily="system-ui, sans-serif"
            >
              {language === 'te'
                ? 'భాగాల మ్యాప్'
                : subject === 'mathematics'
                  ? 'KEY PROPERTIES'
                  : subject === 'biology'
                    ? 'LABELED PARTS'
                    : subject === 'physical-science'
                      ? 'SCIENCE BREAKDOWN'
                      : 'CONCEPT MAP'}
            </text>
            <text
              x="0"
              y="16"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              {trimText(title, 22)}
            </text>
          </g>

          {safeNodes.map((node, i) => {
            const c = nodeCoords[i];
            return (
              <g key={`box-${node.name}-${i}`} transform={`translate(${c.x} ${c.y})`}>
                <rect
                  width="200"
                  height="88"
                  rx="18"
                  fill="#ffffff"
                  stroke={palette.stroke}
                  strokeWidth="2"
                />
                <circle cx="20" cy="24" r="10" fill={palette.soft} />
                <text
                  x="20"
                  y="28"
                  textAnchor="middle"
                  fill={palette.badge}
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="system-ui, sans-serif"
                >
                  {i + 1}
                </text>
                <text
                  x="38"
                  y="28"
                  fill={palette.badge}
                  fontSize="13"
                  fontWeight="800"
                  fontFamily="system-ui, sans-serif"
                >
                  {trimText(node.name, 19)}
                </text>
                <text
                  x="14"
                  y="52"
                  fill="#475569"
                  fontSize="11.5"
                  fontWeight="500"
                  fontFamily="system-ui, sans-serif"
                >
                  {trimText(node.detail, 28)}
                </text>
                {node.detail.length > 28 && (
                  <text
                    x="14"
                    y="69"
                    fill="#475569"
                    fontSize="11.5"
                    fontWeight="500"
                    fontFamily="system-ui, sans-serif"
                  >
                    {trimText(node.detail.slice(27), 28)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      {showCaption && (
        <figcaption className="text-xs font-semibold text-slate-600 leading-snug px-0.5">
          {language === 'te'
            ? `${title} — ముఖ్య భాగాలు మరియు వాటి పనితీరును చూపే రేఖాచిత్రం.`
            : `Labeled breakdown highlighting the key parts and functions of ${title}.`}
        </figcaption>
      )}
    </figure>
  );
}
