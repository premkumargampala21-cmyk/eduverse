import { ArrowRight } from 'lucide-react';
import type { DiagramAccent, DiagramSpec } from '../data/types';

const ACCENT_MAP: Record<
  DiagramAccent,
  { bg: string; border: string; text: string; bar: string; dot: string }
> = {
  blue: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-800',
    bar: 'bg-sky-500',
    dot: 'bg-sky-500',
  },
  violet: {
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-800',
    bar: 'bg-violet-500',
    dot: 'bg-violet-500',
  },
  teal: {
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-800',
    bar: 'bg-teal-500',
    dot: 'bg-teal-500',
  },
  coral: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-800',
    bar: 'bg-orange-500',
    dot: 'bg-orange-500',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
    bar: 'bg-amber-500',
    dot: 'bg-amber-500',
  },
};

function GeometrySchematic({ shapeKind }: { shapeKind?: string }) {
  switch (shapeKind) {
    case 'cone':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <defs>
            <linearGradient id="coneGradDiag" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path d="M110 14 L52 96 A58 18 0 0 0 168 96 Z" fill="url(#coneGradDiag)" fillOpacity="0.88" />
          <ellipse cx="110" cy="96" rx="58" ry="18" fill="#60A5FA" fillOpacity="0.72" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* height h */}
          <line x1="110" y1="14" x2="110" y2="96" stroke="#EA580C" strokeWidth="2.2" strokeDasharray="4 3" />
          {/* radius r */}
          <line x1="110" y1="96" x2="168" y2="96" stroke="#0F766E" strokeWidth="2.4" />
          {/* slant height l */}
          <line x1="110" y1="14" x2="168" y2="96" stroke="#D97706" strokeWidth="2.2" />
          <rect x="110" y="86" width="10" height="10" fill="none" stroke="#1E293B" strokeWidth="1.2" />
          <circle cx="110" cy="14" r="4.5" fill="#F59E0B" stroke="#fff" strokeWidth="1.2" />
          <text x="96" y="59" fontSize="12" fontWeight="700" fill="#C2410C">h</text>
          <text x="136" y="111" fontSize="12" fontWeight="700" fill="#0F766E">r</text>
          <text x="148" y="54" fontSize="12" fontWeight="700" fill="#B45309">l</text>
          <text x="119" y="17" fontSize="10" fontWeight="600" fill="#334155">Vertex</text>
        </svg>
      );
    case 'cylinder':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <path d="M62 28 V96 A48 14 0 0 0 158 96 V28 Z" fill="#60A5FA" fillOpacity="0.82" />
          <ellipse cx="110" cy="96" rx="48" ry="14" fill="#2DD4BF" fillOpacity="0.72" stroke="#0F766E" strokeWidth="1.5" />
          <ellipse cx="110" cy="28" rx="48" ry="14" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="110" y1="28" x2="158" y2="28" stroke="#D97706" strokeWidth="2.2" />
          <line x1="110" y1="28" x2="110" y2="96" stroke="#EA580C" strokeWidth="2.2" strokeDasharray="4 3" />
          <text x="131" y="23" fontSize="11" fontWeight="700" fill="#B45309">r</text>
          <text x="96" y="68" fontSize="11" fontWeight="700" fill="#C2410C">h</text>
        </svg>
      );
    case 'sphere':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <defs>
            <radialGradient id="sphGrad" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#E0E7FF" />
              <stop offset="65%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4338CA" />
            </radialGradient>
          </defs>
          <circle cx="110" cy="64" r="46" fill="url(#sphGrad)" />
          <ellipse cx="110" cy="64" rx="46" ry="14" fill="none" stroke="#FBBF24" strokeWidth="2" />
          <line x1="110" y1="64" x2="156" y2="64" stroke="#FFF" strokeWidth="2.4" />
          <circle cx="110" cy="64" r="4" fill="#FB923C" />
          <text x="128" y="57" fontSize="12" fontWeight="700" fill="#FFF">r</text>
        </svg>
      );
    case 'cube':
    case 'cuboid': {
      const w = shapeKind === 'cuboid' ? 92 : 60;
      const x0 = 110 - w / 2 - 12;
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <polygon points={`${x0},44 ${x0 + w},44 ${x0 + w + 24},24 ${x0 + 24},24`} fill="#C4B5FD" stroke="#4C1D95" strokeWidth="1.4" />
          <rect x={x0} y="44" width={w} height="56" fill="#8B5CF6" fillOpacity="0.82" stroke="#4C1D95" strokeWidth="1.4" />
          <polygon points={`${x0 + w},44 ${x0 + w + 24},24 ${x0 + w + 24},80 ${x0 + w},100`} fill="#6D28D9" fillOpacity="0.82" stroke="#4C1D95" strokeWidth="1.4" />
          <text x={x0 + w / 2 - 4} y="116" fontSize="11" fontWeight="700" fill="#4C1D95">{shapeKind === 'cuboid' ? 'l' : 'a'}</text>
          <text x={x0 + w + 29} y="56" fontSize="11" fontWeight="700" fill="#0F766E">{shapeKind === 'cuboid' ? 'h' : 'a'}</text>
        </svg>
      );
    }
    case 'pyramid':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <polygon points="110,16 58,92 126,108" fill="#FBBF24" stroke="#92400E" strokeWidth="1.4" />
          <polygon points="110,16 126,108 164,84" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
          <line x1="110" y1="16" x2="112" y2="91" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="100" y="64" fontSize="11" fontWeight="700" fill="#991B1B">h</text>
          <text x="118" y="18" fontSize="10" fontWeight="600" fill="#334155">Apex</text>
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <polygon points="78,26 42,96 114,96" fill="#A78BFA" fillOpacity="0.88" stroke="#4C1D95" strokeWidth="1.5" />
          <polygon points="78,26 154,26 190,96 114,96" fill="#60A5FA" fillOpacity="0.72" stroke="#1E40AF" strokeWidth="1.5" />
          <text x="114" y="114" fontSize="11" fontWeight="700" fill="#1E40AF">Length (L)</text>
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <polygon points="110,16 48,104 172,104" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
          <line x1="110" y1="16" x2="110" y2="104" stroke="#0F766E" strokeWidth="2.2" strokeDasharray="4 3" />
          <text x="116" y="68" fontSize="11" fontWeight="700" fill="#0F766E">h</text>
          <text x="106" y="120" fontSize="11" fontWeight="700" fill="#9A3412">b</text>
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <circle cx="110" cy="64" r="46" fill="#99F6E4" stroke="#0F766E" strokeWidth="2.4" />
          <line x1="110" y1="64" x2="156" y2="64" stroke="#D97706" strokeWidth="2.6" />
          <line x1="78" y1="34" x2="142" y2="34" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="110" cy="64" r="4" fill="#EA580C" />
          <text x="129" y="57" fontSize="11" fontWeight="700" fill="#B45309">r</text>
          <text x="96" y="29" fontSize="10" fontWeight="700" fill="#1D4ED8">Chord</text>
        </svg>
      );
    case 'rectangle':
    case 'square': {
      const rw = shapeKind === 'square' ? 76 : 122;
      const rx = 110 - rw / 2;
      return (
        <svg viewBox="0 0 220 128" className="w-full h-28">
          <rect x={rx} y="28" width={rw} height="72" rx="6" fill={shapeKind === 'square' ? '#C4B5FD' : '#BFDBFE'} stroke={shapeKind === 'square' ? '#5B21B6' : '#1D4ED8'} strokeWidth="2" />
          <line x1={rx} y1="100" x2={rx + rw} y2="28" stroke="#EA580C" strokeWidth="2" strokeDasharray="4 3" />
          <text x="106" y="116" fontSize="11" fontWeight="700" fill="#334155">{shapeKind === 'square' ? 's' : 'l'}</text>
          <text x={rx + rw + 8} y="68" fontSize="11" fontWeight="700" fill="#334155">{shapeKind === 'square' ? 's' : 'b'}</text>
        </svg>
      );
    }
    default:
      return null;
  }
}

export function DiagramRenderer({ diagram }: { diagram: DiagramSpec }) {
  const items = Array.isArray(diagram?.items) ? diagram.items.slice(0, 5) : [];

  return (
    <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-sky-50/75 via-white to-violet-50/75 p-4">
      <div className="mb-3">
        <h4 className="font-display font-bold text-sm text-indigo-950">{diagram.title}</h4>
        <p className="text-xs text-slate-600 mt-0.5">{diagram.caption}</p>
      </div>

      {diagram.type === 'shape-geometry' && diagram.shapeKind && diagram.shapeKind !== 'generic' && (
        <div className="mb-3 rounded-xl bg-white/90 border border-indigo-100/80 p-2">
          <GeometrySchematic shapeKind={diagram.shapeKind} />
        </div>
      )}

      {diagram.type === 'cycle-flow' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {items.map((item, idx) => {
            const c = ACCENT_MAP[item.accent] ?? ACCENT_MAP.blue;
            return (
              <div
                key={`${item.label}-${idx}`}
                className={`rounded-xl border ${c.border} ${c.bg} p-2.5 flex items-center gap-2.5`}
              >
                <span className={`w-6 h-6 rounded-lg ${c.bar} text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums`}>
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-semibold text-xs ${c.text} truncate`}>{item.label}</span>
                    {idx < items.length - 1 && <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-600 truncate">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => {
            const c = ACCENT_MAP[item.accent] ?? ACCENT_MAP.violet;
            return (
              <div
                key={`${item.label}-${idx}`}
                className={`rounded-xl border ${c.border} ${c.bg} px-3 py-2 flex items-center justify-between gap-3`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-full ${c.dot} shrink-0`} />
                  <div className="min-w-0">
                    <span className={`block text-xs font-bold ${c.text} truncate`}>{item.label}</span>
                    <span className="block text-[11px] text-slate-600 truncate">{item.detail}</span>
                  </div>
                </div>
                <span className={`text-xs font-mono font-semibold ${c.text} whitespace-nowrap shrink-0 tabular-nums`}>
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
