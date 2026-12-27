import type { Topic } from '../data/types';
import type { GalleryItem } from '../data/topicGallery';
import { useLanguage } from '../i18n/LanguageContext';

interface TopicAspectVisualProps {
  item: GalleryItem;
  topic: Topic;
}

export function TopicAspectVisual({ item, topic }: TopicAspectVisualProps) {
  const { language } = useLanguage();
  const isTe = language === 'te';
  const kind = item.aspectKind;

  if (kind === 'math-right-triangle') {
    const isCone = topic.modelType === 'cone';
    const isCyl = topic.modelType === 'cylinder';
    return (
      <svg
        viewBox="0 0 400 280"
        className="w-full h-full block bg-gradient-to-br from-sky-50 to-indigo-50"
        role="img"
        aria-label={item.alt}
      >
        <rect width="400" height="280" fill="none" />
        <text
          x="200"
          y="30"
          textAnchor="middle"
          fill="#1e1b4b"
          fontFamily="Outfit, sans-serif"
          fontSize="13.5"
          fontWeight="800"
        >
          {isCone
            ? isTe
              ? 'శంకువు — వాలు ఎత్తు సంబంధం'
              : 'CONE — SLANT HEIGHT RELATION'
            : isTe
              ? 'జ్యామితీయ కొలతల చిత్రం'
              : 'KEY GEOMETRIC RELATION'}
        </text>
        {isCone ? (
          <>
            <polygon
              points="115,215 280,215 115,72"
              fill="#ede9fe"
              stroke="#4f46e5"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <polyline points="115,195 135,195 135,215" fill="none" stroke="#4f46e5" strokeWidth="3" />
            <text x="92" y="148" textAnchor="middle" fill="#0f766e" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="800">
              h
            </text>
            <text x="198" y="240" textAnchor="middle" fill="#1d4ed8" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="800">
              r ({isTe ? 'వ్యాసార్థం' : 'radius'})
            </text>
            <text x="218" y="132" textAnchor="middle" fill="#6d28d9" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="800">
              l = √(r² + h²)
            </text>
          </>
        ) : isCyl ? (
          <>
            <ellipse cx="200" cy="84" rx="82" ry="22" fill="#c7d2fe" stroke="#4f46e5" strokeWidth="3" />
            <rect x="118" y="84" width="164" height="122" fill="#e0e7ff" fillOpacity="0.6" stroke="none" />
            <line x1="118" y1="84" x2="118" y2="206" stroke="#4f46e5" strokeWidth="3" />
            <line x1="282" y1="84" x2="282" y2="206" stroke="#4f46e5" strokeWidth="3" />
            <ellipse cx="200" cy="206" rx="82" ry="22" fill="#a5b4fc" fillOpacity="0.55" stroke="#4f46e5" strokeWidth="3" />
            <line x1="200" y1="206" x2="282" y2="206" stroke="#0f766e" strokeWidth="3" />
            <text x="241" y="198" textAnchor="middle" fill="#0f766e" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="800">
              r
            </text>
            <text x="304" y="150" textAnchor="middle" fill="#6d28d9" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="800">
              h
            </text>
            <text x="200" y="254" textAnchor="middle" fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="700">
              {isTe ? 'వక్రతలం: 2πrh · ఆధారం: πr²' : 'Lateral: 2πrh · Base: πr²'}
            </text>
          </>
        ) : (
          <>
            <polygon
              points="96,214 304,214 304,76"
              fill="#e0e7ff"
              stroke="#4f46e5"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <polyline points="282,214 282,192 304,192" fill="none" stroke="#4f46e5" strokeWidth="3" />
            <text x="200" y="242" textAnchor="middle" fill="#1e3a8a" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="800">
              {isTe ? 'ఆధారం (b)' : 'Base (b)'}
            </text>
            <text x="340" y="148" textAnchor="middle" fill="#0f766e" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="800">
              {isTe ? 'ఎత్తు (h)' : 'Height (h)'}
            </text>
            <text x="176" y="128" textAnchor="middle" fill="#6d28d9" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="800" transform="rotate(-33 176 128)">
              {isTe ? 'కర్ణం' : 'Diagonal / Side'}
            </text>
          </>
        )}
      </svg>
    );
  }

  if (kind === 'math-measurements-grid') {
    const props = topic.properties.slice(0, 4);
    const colors = [
      { bg: '#eff6ff', stroke: '#93c5fd', text: '#1e3a8a' },
      { bg: '#f5f3ff', stroke: '#c4b5fd', text: '#4c1d95' },
      { bg: '#f0fdfa', stroke: '#5eead4', text: '#115e59' },
      { bg: '#fffbeb', stroke: '#fcd34d', text: '#92400e' },
    ];
    return (
      <svg viewBox="0 0 400 280" className="w-full h-full block bg-white" role="img" aria-label={item.alt}>
        <rect width="400" height="280" fill="#f8fafc" />
        <text x="200" y="30" textAnchor="middle" fill="#1e1b4b" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="800">
          {isTe ? 'ముఖ్య ఆకార లక్షణాలు' : 'KEY SHAPE PROPERTIES'}
        </text>
        {props.map((line, idx) => {
          const y = 52 + idx * 54;
          const c = colors[idx % colors.length];
          const trimmed = line.length > 52 ? `${line.slice(0, 49)}…` : line;
          return (
            <g key={idx}>
              <rect x="24" y={y} width="352" height="42" rx="12" fill={c.bg} stroke={c.stroke} strokeWidth="1.5" />
              <circle cx="46" cy={y + 21} r="10" fill={c.text} />
              <text x="46" y={y + 25} textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontSize="10.5" fontWeight="800">
                {idx + 1}
              </text>
              <text x="68" y={y + 25} fill="#1e293b" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
                {trimmed}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // Science / Social structured SVG cards driven by real topic metadata
  if (kind === 'social-key-terms') {
    const terms = (topic.socialMeta?.keyTerms ?? []).slice(0, 4);
    const items =
      terms.length > 0
        ? terms.map((kt) => ({ title: kt.term, sub: kt.meaning }))
        : topic.properties.slice(0, 4).map((p, i) => ({
            title: isTe ? `అంశం ${i + 1}` : `Concept ${i + 1}`,
            sub: p,
          }));
    return renderFourCardGrid(
      isTe ? 'ముఖ్య పదాలు మరియు భావనలు' : 'KEY TERMS & CONCEPTS',
      items
    );
  }

  if (kind === 'social-timeline-band') {
    const items = topic.properties.slice(0, 4).map((p, i) => ({
      title: isTe ? `దశ ${i + 1}` : `Milestone ${i + 1}`,
      sub: p,
    }));
    return renderFourCardGrid(
      topic.socialMeta?.timelineOrScale
        ? topic.socialMeta.timelineOrScale.slice(0, 40).toUpperCase()
        : isTe
          ? 'కాలక్రమం మరియు సందర్భం'
          : 'TIMELINE & CONTEXT',
      items
    );
  }

  const cards = topic.properties.slice(0, 4).map((p, i) => ({
    title:
      kind === 'science-parts-grid'
        ? isTe
          ? `భాగం / అంశం ${i + 1}`
          : `Highlight ${i + 1}`
        : isTe
          ? `సూత్రం / వాస్తవం ${i + 1}`
          : `Key Fact ${i + 1}`,
    sub: p,
  }));

  return renderFourCardGrid(
    kind === 'science-parts-grid'
      ? isTe
        ? 'ముఖ్య నిర్మాణ విశేషాలు'
        : 'STRUCTURAL HIGHLIGHTS'
      : isTe
        ? 'శాస్త్రీయ ముఖ్యాంశాలు'
        : 'SCIENTIFIC HIGHLIGHTS',
    cards
  );
}

function renderFourCardGrid(
  heading: string,
  items: Array<{ title: string; sub: string }>
) {
  const styles = [
    { bg: '#eff6ff', stroke: '#93c5fd', text: '#1e3a8a' },
    { bg: '#f5f3ff', stroke: '#c4b5fd', text: '#4c1d95' },
    { bg: '#f0fdfa', stroke: '#5eead4', text: '#115e59' },
    { bg: '#fffbeb', stroke: '#fcd34d', text: '#92400e' },
  ];

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full block bg-slate-50" role="img" aria-label={heading}>
      <rect width="400" height="280" fill="#f8fafc" />
      <text
        x="200"
        y="30"
        textAnchor="middle"
        fill="#1e1b4b"
        fontFamily="Outfit, sans-serif"
        fontSize="12.5"
        fontWeight="800"
      >
        {heading}
      </text>
      {items.slice(0, 4).map((c, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 20 : 206;
        const y = row === 0 ? 48 : 160;
        const s = styles[idx % styles.length];
        const title = c.title.length > 22 ? `${c.title.slice(0, 20)}…` : c.title;
        const line1 = c.sub.slice(0, 26);
        const line2 = c.sub.length > 26 ? c.sub.slice(26, 52) : '';
        const line3 = c.sub.length > 52 ? `${c.sub.slice(52, 74)}…` : '';
        return (
          <g key={idx}>
            <rect x={x} y={y} width="174" height="96" rx="14" fill={s.bg} stroke={s.stroke} strokeWidth="2" />
            <text x={x + 12} y={y + 26} fill={s.text} fontFamily="Outfit, sans-serif" fontSize="11.5" fontWeight="800">
              {title}
            </text>
            <text x={x + 12} y={y + 48} fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500">
              {line1}
            </text>
            {line2 && (
              <text x={x + 12} y={y + 64} fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500">
                {line2}
              </text>
            )}
            {line3 && (
              <text x={x + 12} y={y + 80} fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500">
                {line3}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
