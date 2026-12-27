import type { SubtopicSpec, SubtopicVisualKind } from '../data/class10Subtopics';

interface SubtopicDiagramProps {
  subtopic: SubtopicSpec;
  kind: SubtopicVisualKind;
}

/**
 * Renders clean, crisp, topic-accurate static educational SVG diagrams directly
 * from the active Class 10 subtopic's real concepts, formulas, and steps.
 */
export function SubtopicDiagram({ subtopic, kind }: SubtopicDiagramProps) {
  if (kind === 'formula-card') {
    return (
      <svg viewBox="0 0 400 280" className="w-full h-full block" role="img" aria-label={subtopic.title}>
        <defs>
          <linearGradient id="fcBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#ede9fe" />
          </linearGradient>
        </defs>
        <rect width="400" height="280" rx="18" fill="url(#fcBg)" />
        <rect x="24" y="24" width="352" height="232" rx="16" fill="#ffffff" stroke="#c7d2fe" strokeWidth="2" />
        <text x="200" y="60" textAnchor="middle" fill="#4f46e5" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.8">
          KEY FORMULA &amp; RELATION
        </text>
        <rect x="44" y="82" width="312" height="66" rx="14" fill="#eef2ff" stroke="#a5b4fc" strokeWidth="2" />
        <text x="200" y="122" textAnchor="middle" fill="#1e1b4b" fontFamily="IBM Plex Mono, monospace" fontSize="15" fontWeight="700">
          {(subtopic.formula ?? subtopic.title).slice(0, 34)}
        </text>
        <text x="200" y="182" textAnchor="middle" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="600">
          {subtopic.title}
        </text>
      </svg>
    );
  }

  if (kind === 'trig-triangle') {
    return (
      <svg viewBox="0 0 400 280" className="w-full h-full block" role="img" aria-label={subtopic.title}>
        <rect width="400" height="280" rx="18" fill="#e0f2fe" />
        {/* Right-angled triangle */}
        <polygon points="88,220 304,220 304,64" fill="#ede9fe" fillOpacity="0.85" stroke="#4f46e5" strokeWidth="4" strokeLinejoin="round" />
        {/* Right angle box */}
        <polyline points="282,220 282,198 304,198" fill="none" stroke="#4f46e5" strokeWidth="3" />
        {/* Angle theta arc */}
        <path d="M138,220 A50,50 0 0 0 124,190" fill="none" stroke="#dc2626" strokeWidth="3" />
        <text x="148" y="206" fill="#dc2626" fontFamily="Outfit, sans-serif" fontSize="17" fontWeight="800">θ</text>
        {/* Labels */}
        <text x="196" y="248" textAnchor="middle" fill="#1e3a8a" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="700">
          Adjacent (Base)
        </text>
        <text x="352" y="148" textAnchor="middle" fill="#0f766e" fontFamily="Outfit, sans-serif" fontSize="13.5" fontWeight="700" transform="rotate(90 352 148)">
          Opposite (Height)
        </text>
        <text x="174" y="126" textAnchor="middle" fill="#6d28d9" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="700" transform="rotate(-35 174 126)">
          Hypotenuse
        </text>
        <text x="200" y="34" textAnchor="middle" fill="#1e1b4b" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700">
          {(subtopic.formula ?? 'sin θ = Opp/Hyp · cos θ = Adj/Hyp').slice(0, 44)}
        </text>
      </svg>
    );
  }

  if (kind === 'ray-diagram') {
    return (
      <svg viewBox="0 0 400 280" className="w-full h-full block" role="img" aria-label={subtopic.title}>
        <rect width="400" height="280" rx="18" fill="#eff6ff" />
        {/* Mirror surface */}
        <line x1="60" y1="210" x2="340" y2="210" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
        {/* Normal line */}
        <line x1="200" y1="54" x2="200" y2="210" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" />
        {/* Incident & Reflected rays */}
        <line x1="90" y1="74" x2="200" y2="210" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="200" y1="210" x2="310" y2="74" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        {/* Labels */}
        <text x="168" y="138" fill="#b91c1c" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="800">∠i</text>
        <text x="218" y="138" fill="#1d4ed8" fontFamily="Outfit, sans-serif" fontSize="14" fontWeight="800">∠r</text>
        <text x="200" y="42" textAnchor="middle" fill="#334155" fontFamily="Outfit, sans-serif" fontSize="12" fontWeight="700">NORMAL (90°)</text>
        <text x="108" y="64" textAnchor="middle" fill="#b91c1c" fontFamily="Outfit, sans-serif" fontSize="11.5" fontWeight="700">Incident Ray</text>
        <text x="296" y="64" textAnchor="middle" fill="#1d4ed8" fontFamily="Outfit, sans-serif" fontSize="11.5" fontWeight="700">Reflected Ray</text>
        <rect x="92" y="226" width="216" height="32" rx="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="200" y="246" textAnchor="middle" fill="#1e1b4b" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700">
          {subtopic.formula ?? '∠i = ∠r (Same Plane)'}
        </text>
      </svg>
    );
  }

  if (kind === 'process-flow' || kind === 'timeline') {
    const items = subtopic.steps.slice(0, 4);
    const colors = ['#2563eb', '#7c3aed', '#0d9488', '#d97706'];
    return (
      <svg viewBox="0 0 400 280" className="w-full h-full block" role="img" aria-label={subtopic.title}>
        <rect width="400" height="280" rx="18" fill="#f8fafc" />
        <text x="200" y="34" textAnchor="middle" fill="#1e1b4b" fontFamily="Outfit, sans-serif" fontSize="13.5" fontWeight="800">
          {subtopic.title.slice(0, 38)}
        </text>
        {items.map((step, i) => {
          const y = 52 + i * 54;
          const short = step.length > 48 ? `${step.slice(0, 45)}…` : step;
          return (
            <g key={i}>
              {i > 0 && <line x1="46" y1={y - 16} x2="46" y2={y + 4} stroke="#cbd5e1" strokeWidth="3" />}
              <circle cx="46" cy={y + 20} r="14" fill={colors[i % colors.length]} />
              <text x="46" y={y + 25} textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontSize="12" fontWeight="800">
                {i + 1}
              </text>
              <rect x="72" y={y + 4} width="302" height="34" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
              <text x="86" y={y + 25} fill="#1e293b" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
                {short}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // labeled-parts or concept-grid fallback driven directly by subtopic.keyConcepts
  const concepts = subtopic.keyConcepts.slice(0, 4);
  const bgTints = ['#eff6ff', '#f5f3ff', '#f0fdfa', '#fffbeb'];
  const borders = ['#93c5fd', '#c4b5fd', '#5eead4', '#fcd34d'];
  const titleColors = ['#1e3a8a', '#4c1d95', '#115e59', '#92400e'];

  return (
    <svg viewBox="0 0 400 280" className="w-full h-full block" role="img" aria-label={subtopic.title}>
      <rect width="400" height="280" rx="18" fill="#f8fafc" />
      <text x="200" y="34" textAnchor="middle" fill="#1e1b4b" fontFamily="Outfit, sans-serif" fontSize="13.5" fontWeight="800">
        {subtopic.title.slice(0, 38)}
      </text>
      {concepts.map((c, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 22 : 206;
        const y = row === 0 ? 52 : 162;
        const name = c.name.length > 22 ? `${c.name.slice(0, 20)}…` : c.name;
        const d1 = c.detail.slice(0, 28);
        const d2 = c.detail.length > 28 ? `${c.detail.slice(28, 54)}…` : '';
        return (
          <g key={idx}>
            <rect x={x} y={y} width="172" height="94" rx="14" fill={bgTints[idx % 4]} stroke={borders[idx % 4]} strokeWidth="2" />
            <text x={x + 14} y={y + 28} fill={titleColors[idx % 4]} fontFamily="Outfit, sans-serif" fontSize="12" fontWeight="800">
              {name}
            </text>
            <text x={x + 14} y={y + 52} fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500">
              {d1}
            </text>
            {d2 && (
              <text x={x + 14} y={y + 68} fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="500">
                {d2}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
