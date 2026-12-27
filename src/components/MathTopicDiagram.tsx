import type { MathVisualKey } from '../utils/mathTopicsMeta';
import { MATH_DIAGRAM_CAPTIONS, renderMathDiagramExt } from './MathTopicDiagramExt';

export { MATH_DIAGRAM_CAPTIONS };

interface MathTopicDiagramProps {
  visualKey: MathVisualKey;
  title?: string;
}

const BG = '#ffffff';
const GRID = '#e2e8f0';
const BLUE = '#1e40af';
const BLUE_SOFT = '#eff6ff';
const TEAL = '#0f766e';
const TEAL_SOFT = '#f0fdfa';
const AMBER = '#b45309';
const AMBER_SOFT = '#fffbeb';
const RED = '#dc2626';
const RED_SOFT = '#fef2f2';
const SLATE = '#0f172a';
const MUTED = '#475569';
const FONT = 'Plus Jakarta Sans, system-ui, sans-serif';
const DISPLAY = 'Outfit, system-ui, sans-serif';
const MONO = 'IBM Plex Mono, monospace';

function CoordGrid({ x0 = 320, y0 = 185, step = 36 }: { x0?: number; y0?: number; step?: number }) {
  const vLines: number[] = [];
  for (let x = x0 % step; x <= 600; x += step) {
    if (x >= 40) vLines.push(x);
  }
  const hLines: number[] = [];
  for (let y = y0 % step; y <= 320; y += step) {
    if (y >= 48) hLines.push(y);
  }
  return (
    <g>
      {vLines.map((x) => (
        <line key={`v${x}`} x1={x} y1="48" x2={x} y2="320" stroke={GRID} strokeWidth="1" />
      ))}
      {hLines.map((y) => (
        <line key={`h${y}`} x1="40" y1={y} x2="600" y2={y} stroke={GRID} strokeWidth="1" />
      ))}
      <line x1="40" y1={y0} x2="600" y2={y0} stroke={SLATE} strokeWidth="2" />
      <line x1={x0} y1="48" x2={x0} y2="320" stroke={SLATE} strokeWidth="2" />
      <polygon points={`600,${y0} 590,${y0 - 5} 590,${y0 + 5}`} fill={SLATE} />
      <polygon points={`${x0},48 ${x0 - 5},58 ${x0 + 5},58`} fill={SLATE} />
      <text x="606" y={y0 + 5} fill={SLATE} fontFamily={MONO} fontSize="13" fontWeight="700">x</text>
      <text x={x0 + 8} y="56" fill={SLATE} fontFamily={MONO} fontSize="13" fontWeight="700">y</text>
    </g>
  );
}

/**
 * Renders mathematically exact, high-contrast educational SVG diagrams
 * for every Mathematics chapter and subtopic across Classes 1–10.
 */
export function MathTopicDiagram({ visualKey, title }: MathTopicDiagramProps) {
  const ext = renderMathDiagramExt(visualKey);
  if (ext) return ext;

  const aria = title ? `${title} — ${MATH_DIAGRAM_CAPTIONS[visualKey]}` : MATH_DIAGRAM_CAPTIONS[visualKey];

  switch (visualKey) {
    case 'real-numbers':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Real Numbers (ℝ) on the Number Line
          </text>
          {/* Number line */}
          <line x1="56" y1="158" x2="584" y2="158" stroke={SLATE} strokeWidth="3" />
          <polygon points="56,158 70,151 70,165" fill={SLATE} />
          <polygon points="584,158 570,151 570,165" fill={SLATE} />
          {[-3, -2, -1, 0, 1, 2, 3, 4].map((n) => {
            const x = 280 + n * 62;
            return (
              <g key={n}>
                <line x1={x} y1="149" x2={x} y2="167" stroke={n === 0 ? BLUE : SLATE} strokeWidth={n === 0 ? 3 : 2} />
                <text x={x} y="189" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">{n}</text>
              </g>
            );
          })}
          {/* Special real points */}
          <circle cx={280 + -1.5 * 62} cy="158" r="6" fill={TEAL} />
          <text x={280 + -1.5 * 62} y="128" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="12.5" fontWeight="700">−3/2</text>
          <circle cx={280 + 1.414 * 62} cy="158" r="6" fill={RED} />
          <text x={280 + 1.414 * 62} y="128" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="12.5" fontWeight="700">√2 ≈ 1.41</text>
          <circle cx={280 + 3.14 * 62} cy="158" r="6" fill={AMBER} />
          <text x={280 + 3.14 * 62} y="128" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="12.5" fontWeight="700">π ≈ 3.14</text>

          {/* Nested number sets */}
          <rect x="74" y="218" width="492" height="106" rx="14" fill="#f8fafc" stroke={SLATE} strokeWidth="2" />
          <text x="90" y="242" fill={SLATE} fontFamily={FONT} fontSize="12.5" fontWeight="700">Real Numbers (ℝ) = Rationals (ℚ) + Irrationals</text>
          <rect x="92" y="254" width="330" height="54" rx="10" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="1.8" />
          <text x="106" y="276" fill={BLUE} fontFamily={FONT} fontSize="12" fontWeight="700">ℚ: Fractions (3/4, −0.5) · ℤ: Integers · 𝕎: 0,1,2… · ℕ: 1,2,3…</text>
          <text x="106" y="295" fill={MUTED} fontFamily={FONT} fontSize="11.5">Terminating or repeating decimals</text>
          <rect x="434" y="254" width="118" height="54" rx="10" fill={RED_SOFT} stroke={RED} strokeWidth="1.8" />
          <text x="493" y="277" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="12" fontWeight="700">Irrationals</text>
          <text x="493" y="295" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="11.5">√2, √3, π</text>
        </svg>
      );

    case 'euclid-lemma':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Euclid’s Division Lemma: 23 = 5 × 4 + 3
          </text>
          <text x="320" y="76" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13.5">Total dividend a = 23</text>
          <rect x="80" y="92" width="480" height="34" rx="8" fill="#f1f5f9" stroke={SLATE} strokeWidth="2" />
          <text x="320" y="114" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">a = 23</text>

          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={80 + i * 104} y="152" width="100" height="44" rx="8" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
              <text x={130 + i * 104} y="179" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="14" fontWeight="700">b = 5</text>
            </g>
          ))}
          <rect x="496" y="152" width="64" height="44" rx="8" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2" />
          <text x="528" y="179" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="14" fontWeight="700">r = 3</text>

          <line x1="80" y1="214" x2="492" y2="214" stroke={BLUE} strokeWidth="2" />
          <text x="286" y="236" textAnchor="middle" fill={BLUE} fontFamily={FONT} fontSize="13" fontWeight="700">q = 4 complete groups of 5</text>
          <text x="528" y="236" textAnchor="middle" fill={AMBER} fontFamily={FONT} fontSize="12.5" fontWeight="700">Remainder</text>

          <rect x="116" y="268" width="408" height="58" rx="12" fill={TEAL_SOFT} stroke="#99f6e4" strokeWidth="1.5" />
          <text x="320" y="303" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="16" fontWeight="700">
            a = bq + r    where    0 ≤ r &lt; b
          </text>
        </svg>
      );

    case 'factor-tree':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Prime Factor Tree of 120
          </text>
          {/* Edges */}
          <line x1="320" y1="84" x2="210" y2="146" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="320" y1="84" x2="430" y2="146" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="430" y1="146" x2="350" y2="214" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="430" y1="146" x2="508" y2="214" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="508" y1="214" x2="454" y2="274" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="508" y1="214" x2="560" y2="274" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="210" y1="146" x2="152" y2="214" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="210" y1="146" x2="262" y2="214" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Composite nodes */}
          {[
            { x: 320, y: 84, v: '120' },
            { x: 210, y: 146, v: '10' },
            { x: 430, y: 146, v: '12' },
            { x: 508, y: 214, v: '6' },
          ].map((n) => (
            <g key={n.v}>
              <rect x={n.x - 28} y={n.y - 20} width="56" height="40" rx="10" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
              <text x={n.x} y={n.y + 6} textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="16" fontWeight="700">{n.v}</text>
            </g>
          ))}
          {/* Prime leaf nodes */}
          {[
            { x: 152, y: 214, v: '2' },
            { x: 262, y: 214, v: '5' },
            { x: 350, y: 214, v: '2' },
            { x: 454, y: 274, v: '2' },
            { x: 560, y: 274, v: '3' },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r="20" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 6} textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="16" fontWeight="700">{n.v}</text>
            </g>
          ))}
          <text x="320" y="330" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="16" fontWeight="700">
            120 = 2 × 2 × 2 × 3 × 5 = 2³ × 3 × 5
          </text>
        </svg>
      );

    case 'decimal-expansions':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Decimal Expansion of Rational Numbers (p / q)
          </text>
          <rect x="48" y="84" width="256" height="214" rx="14" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="176" y="122" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Terminating Decimal</text>
          <text x="176" y="156" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">q = 2ⁿ × 5ᵐ</text>
          <text x="176" y="200" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="15">3/8 = 3/2³ = 0.375</text>
          <text x="176" y="228" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="15">7/20 = 0.35</text>
          <text x="176" y="268" textAnchor="middle" fill={TEAL} fontFamily={FONT} fontSize="12.5" fontWeight="600">Only prime factors 2 and/or 5</text>

          <rect x="336" y="84" width="256" height="214" rx="14" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2" />
          <text x="464" y="122" textAnchor="middle" fill={AMBER} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Repeating Decimal</text>
          <text x="464" y="156" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">q ≠ 2ⁿ × 5ᵐ</text>
          <text x="464" y="200" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="15">1/3 = 0.333…</text>
          <text x="464" y="228" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="15">1/7 = 0.142857…</text>
          <text x="464" y="268" textAnchor="middle" fill={AMBER} fontFamily={FONT} fontSize="12.5" fontWeight="600">Has other prime factors (3, 7, 11…)</text>
        </svg>
      );

    case 'irrational-root2':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Locating √2 on the Number Line
          </text>
          {/* Number line */}
          <line x1="70" y1="258" x2="574" y2="258" stroke={SLATE} strokeWidth="2.5" />
          <text x="150" y="284" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">0</text>
          <text x="320" y="284" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">1</text>
          <text x="490" y="284" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">2</text>
          {/* Unit square / right triangle: 1 unit = 170px */}
          <polygon points="150,258 320,258 320,88" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="3" />
          <polyline points="300,258 300,238 320,238" fill="none" stroke={BLUE} strokeWidth="2" />
          <text x="235" y="246" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="14" fontWeight="700">1</text>
          <text x="336" y="176" fill={BLUE} fontFamily={MONO} fontSize="14" fontWeight="700">1</text>
          <text x="220" y="156" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="15" fontWeight="700" transform="rotate(-45 220 156)">√(1²+1²) = √2</text>
          {/* Arc dropping √2 to number line at x = 150 + 240.4 = 390.4 */}
          <path d="M 320 88 A 240.4 240.4 0 0 1 390 258" fill="none" stroke={RED} strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="390" cy="258" r="6" fill={RED} />
          <text x="394" y="284" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="14" fontWeight="700">√2 ≈ 1.414</text>
          <text x="320" y="330" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13.5" fontWeight="600">
            Non-terminating, non-repeating decimal — cannot be written as p/q
          </text>
        </svg>
      );

    case 'logarithms':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="40" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Exponential Form ↔ Logarithmic Form
          </text>
          <rect x="64" y="88" width="212" height="122" rx="14" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <text x="170" y="120" textAnchor="middle" fill={BLUE} fontFamily={FONT} fontSize="13" fontWeight="700">EXPONENTIAL</text>
          <text x="170" y="176" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="34" fontWeight="700">2³ = 8</text>

          <text x="320" y="158" textAnchor="middle" fill={AMBER} fontFamily={DISPLAY} fontSize="30" fontWeight="700">⟺</text>

          <rect x="364" y="88" width="212" height="122" rx="14" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="470" y="120" textAnchor="middle" fill={TEAL} fontFamily={FONT} fontSize="13" fontWeight="700">LOGARITHMIC</text>
          <text x="470" y="176" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="28" fontWeight="700">log₂ 8 = 3</text>

          <rect x="76" y="242" width="488" height="82" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="2" />
          <text x="320" y="274" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">
            log(xy) = log x + log y      ·      log(x/y) = log x − log y
          </text>
          <text x="320" y="304" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="15" fontWeight="700">
            log(xⁿ) = n log x      ·      logₐ 1 = 0      ·      logₐ a = 1
          </text>
        </svg>
      );

    case 'polynomial-graphs':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Graphs of Linear, Quadratic &amp; Cubic Polynomials
          </text>
          {[
            { cx: 112, label: 'Linear (deg 1)', eq: 'y = x + 1', path: 'M 46 254 L 178 122', c: BLUE, zeros: '1 zero' },
            { cx: 320, label: 'Quadratic (deg 2)', eq: 'y = x² − 1', path: 'M 256 122 Q 320 282 384 122', c: TEAL, zeros: '2 zeroes' },
            { cx: 528, label: 'Cubic (deg 3)', eq: 'y = x³ − x', path: 'M 476 256 C 498 110, 526 266, 580 120', c: AMBER, zeros: '3 zeroes' },
          ].map((g) => (
            <g key={g.label}>
              <rect x={g.cx - 90} y="66" width="180" height="202" rx="10" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
              <line x1={g.cx - 78} y1="186" x2={g.cx + 78} y2="186" stroke={MUTED} strokeWidth="1.5" />
              <line x1={g.cx} y1="84" x2={g.cx} y2="256" stroke={MUTED} strokeWidth="1.5" />
              <path d={g.path} fill="none" stroke={g.c} strokeWidth="3.5" strokeLinecap="round" />
              <text x={g.cx} y="294" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14.5" fontWeight="700">{g.label}</text>
              <text x={g.cx} y="314" textAnchor="middle" fill={g.c} fontFamily={MONO} fontSize="12.5" fontWeight="700">{g.eq}</text>
              <text x={g.cx} y="334" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12">{g.zeros}</text>
            </g>
          ))}
        </svg>
      );

    case 'polynomial-zeroes':
    case 'quadratic-parabola':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'polynomial-zeroes' ? 'Geometrical Meaning of Zeroes: y = x² − 4' : 'Quadratic Parabola: y = x² − 4'}
          </text>
          <CoordGrid x0={320} y0={180} step={42} />
          {/* Exact parabola: y = x² - 4, scale: 1 unit x = 42px, 1 unit y = 24px -> x from -3 to 3 */}
          <path
            d="M 194 60 Q 320 492 446 60"
            fill="none"
            stroke={BLUE}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Axis of symmetry */}
          <line x1="320" y1="60" x2="320" y2="296" stroke={AMBER} strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Roots (-2,0) and (2,0) */}
          <circle cx="236" cy="180" r="6.5" fill={RED} stroke={BG} strokeWidth="2" />
          <text x="200" y="166" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="13" fontWeight="700">(−2, 0)</text>
          <circle cx="404" cy="180" r="6.5" fill={RED} stroke={BG} strokeWidth="2" />
          <text x="440" y="166" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="13" fontWeight="700">(2, 0)</text>
          {/* Vertex (0, -4) at y = 180 + 96 = 276 */}
          <circle cx="320" cy="276" r="6.5" fill={TEAL} stroke={BG} strokeWidth="2" />
          <text x="378" y="282" fill={TEAL} fontFamily={MONO} fontSize="13" fontWeight="700">Vertex (0, −4)</text>
          <text x="320" y="344" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="13.5" fontWeight="600">
            Zeroes / Roots occur where y = 0 (x-intercepts): x = −2 and x = +2
          </text>
        </svg>
      );

    case 'polynomial-roots-rel':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Zeroes &amp; Coefficients of ax² + bx + c
          </text>
          <rect x="110" y="72" width="420" height="58" rx="12" fill="#f8fafc" stroke={SLATE} strokeWidth="2" />
          <text x="320" y="108" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="22" fontWeight="700">p(x) = a·x² + b·x + c</text>
          <rect x="64" y="164" width="240" height="128" rx="14" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <text x="184" y="200" textAnchor="middle" fill={BLUE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Sum of Zeroes</text>
          <text x="184" y="246" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="24" fontWeight="700">α + β = −b / a</text>
          <rect x="336" y="164" width="240" height="128" rx="14" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="456" y="200" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Product of Zeroes</text>
          <text x="456" y="246" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="24" fontWeight="700">α · β = c / a</text>
          <text x="320" y="330" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13.5">
            Example: x² − 5x + 6 → α = 2, β = 3   |   α + β = 5   ·   αβ = 6
          </text>
        </svg>
      );

    case 'polynomial-division':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Division Algorithm for Polynomials
          </text>
          <rect x="74" y="110" width="492" height="90" rx="14" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
          <text x="320" y="166" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="26" fontWeight="700">
            p(x) = g(x) · q(x) + r(x)
          </text>
          {[
            { x: 102, l: 'p(x)', sub: 'Dividend', c: SLATE },
            { x: 248, l: 'g(x)', sub: 'Divisor', c: BLUE },
            { x: 394, l: 'q(x)', sub: 'Quotient', c: TEAL },
            { x: 540, l: 'r(x)', sub: 'Remainder', c: AMBER },
          ].map((item) => (
            <g key={item.l}>
              <rect x={item.x - 58} y="232" width="116" height="68" rx="10" fill="#f8fafc" stroke={item.c} strokeWidth="2" />
              <text x={item.x} y="262" textAnchor="middle" fill={item.c} fontFamily={MONO} fontSize="17" fontWeight="700">{item.l}</text>
              <text x={item.x} y="284" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12.5">{item.sub}</text>
            </g>
          ))}
          <text x="320" y="334" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13">
            Condition: r(x) = 0  OR  degree of r(x) &lt; degree of g(x)
          </text>
        </svg>
      );

    case 'linear-pair-graph':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Pair of Linear Equations on a Coordinate Plane
          </text>
          <CoordGrid x0={240} y0={228} step={36} />
          {/* Line 1: y = x + 1 -> (-1,0)=(204,228), (2,3)=(312,120), (4,5)=(384,48) */}
          <line x1="150" y1="282" x2="384" y2="48" stroke={BLUE} strokeWidth="3.5" />
          {/* Line 2: y = -x + 5 -> (2,3)=(312,120), (5,0)=(420,228) */}
          <line x1="240" y1="48" x2="492" y2="300" stroke={TEAL} strokeWidth="3.5" />
          <circle cx="312" cy="120" r="7" fill={RED} stroke={BG} strokeWidth="2" />
          <text x="384" y="124" fill={RED} fontFamily={MONO} fontSize="13" fontWeight="700">Solution (2, 3)</text>
          <text x="158" y="298" fill={BLUE} fontFamily={MONO} fontSize="12.5" fontWeight="700">y = x + 1</text>
          <text x="480" y="252" fill={TEAL} fontFamily={MONO} fontSize="12.5" fontWeight="700">x + y = 5</text>
          <text x="320" y="344" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="13" fontWeight="600">
            a₁/a₂ ≠ b₁/b₂ → Intersecting (1)   ·   a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → Parallel (0)   ·   All equal → Coincident (∞)
          </text>
        </svg>
      );

    case 'linear-substitution':
    case 'linear-elimination':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'linear-substitution' ? 'Substitution Method: 3 Steps' : 'Elimination Method: 3 Steps'}
          </text>
          {(visualKey === 'linear-substitution'
            ? [
                { n: '1', t: 'Isolate one variable', eq: 'x + y = 5  →  y = 5 − x', c: BLUE, bg: BLUE_SOFT },
                { n: '2', t: 'Substitute into eq. (2)', eq: 'x − (5 − x) = 1  →  2x = 6  →  x = 3', c: TEAL, bg: TEAL_SOFT },
                { n: '3', t: 'Find the other variable', eq: 'y = 5 − 3 = 2   ⇒   (3, 2)', c: AMBER, bg: AMBER_SOFT },
              ]
            : [
                { n: '1', t: 'Align coefficients', eq: 'x + y = 5   and   x − y = 1', c: BLUE, bg: BLUE_SOFT },
                { n: '2', t: 'Add equations (y cancels)', eq: '(x + y) + (x − y) = 6  →  2x = 6  →  x = 3', c: TEAL, bg: TEAL_SOFT },
                { n: '3', t: 'Substitute back', eq: '3 + y = 5  →  y = 2   ⇒   (3, 2)', c: AMBER, bg: AMBER_SOFT },
              ]
          ).map((s, i) => (
            <g key={s.n}>
              <rect x="76" y={78 + i * 86} width="488" height="66" rx="12" fill={s.bg} stroke={s.c} strokeWidth="2" />
              <circle cx="114" cy={111 + i * 86} r="18" fill={s.c} />
              <text x="114" y={117 + i * 86} textAnchor="middle" fill={BG} fontFamily={DISPLAY} fontSize="16" fontWeight="700">{s.n}</text>
              <text x="150" y={102 + i * 86} fill={SLATE} fontFamily={DISPLAY} fontSize="14.5" fontWeight="700">{s.t}</text>
              <text x="150" y={128 + i * 86} fill={s.c} fontFamily={MONO} fontSize="14" fontWeight="600">{s.eq}</text>
            </g>
          ))}
        </svg>
      );

    case 'quadratic-factorization':
    case 'quadratic-completing-square':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'quadratic-factorization'
              ? 'Area Model: x² + 5x + 6 = (x + 2)(x + 3)'
              : 'Completing the Square: x² + bx + (b/2)²'}
          </text>
          <rect x="190" y="92" width="150" height="120" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
          <text x="265" y="158" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="22" fontWeight="700">x²</text>
          <rect x="340" y="92" width="110" height="120" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2.5" />
          <text x="395" y="158" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="18" fontWeight="700">
            {visualKey === 'quadratic-factorization' ? '3x' : '(b/2)x'}
          </text>
          <rect x="190" y="212" width="150" height="76" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2.5" />
          <text x="265" y="256" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="18" fontWeight="700">
            {visualKey === 'quadratic-factorization' ? '2x' : '(b/2)x'}
          </text>
          <rect x="340" y="212" width="110" height="76" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2.5" />
          <text x="395" y="256" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="17" fontWeight="700">
            {visualKey === 'quadratic-factorization' ? '6' : '(b/2)²'}
          </text>
          <text x="265" y="80" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">x</text>
          <text x="395" y="80" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">
            {visualKey === 'quadratic-factorization' ? '+3' : '+b/2'}
          </text>
          <text x="172" y="158" textAnchor="end" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">x</text>
          <text x="172" y="256" textAnchor="end" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">
            {visualKey === 'quadratic-factorization' ? '+2' : '+b/2'}
          </text>
          <text x="320" y="328" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14.5" fontWeight="700">
            {visualKey === 'quadratic-factorization' ? 'Roots: x = −2  or  x = −3' : '(x + b/2)² = x² + bx + (b/2)²'}
          </text>
        </svg>
      );

    case 'quadratic-discriminant':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Nature of Roots Using Discriminant D = b² − 4ac
          </text>
          {[
            { cx: 112, label: 'D > 0', desc: '2 Distinct Real Roots', d: 'M 54 102 Q 112 276 170 102', c: BLUE, pts: [78, 146] },
            { cx: 320, label: 'D = 0', desc: '2 Equal Real Roots', d: 'M 262 102 Q 320 278 378 102', c: TEAL, pts: [320] },
            { cx: 528, label: 'D < 0', desc: 'No Real Roots', d: 'M 470 90 Q 528 220 586 90', c: RED, pts: [] },
          ].map((p) => (
            <g key={p.label}>
              <rect x={p.cx - 90} y="66" width="180" height="190" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
              <line x1={p.cx - 76} y1="190" x2={p.cx + 76} y2="190" stroke={SLATE} strokeWidth="2" />
              <path d={p.d} fill="none" stroke={p.c} strokeWidth="3.5" />
              {p.pts.map((px) => (
                <circle key={px} cx={px} cy="190" r="5.5" fill={RED} stroke={BG} strokeWidth="1.5" />
              ))}
              <text x={p.cx} y="288" textAnchor="middle" fill={p.c} fontFamily={MONO} fontSize="18" fontWeight="700">{p.label}</text>
              <text x={p.cx} y="314" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12.5" fontWeight="600">{p.desc}</text>
            </g>
          ))}
        </svg>
      );

    case 'coordinate-plane':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Cartesian Coordinate Plane &amp; Four Quadrants
          </text>
          <CoordGrid x0={320} y0={184} step={42} />
          <text x="456" y="106" textAnchor="middle" fill={BLUE} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Quadrant I (+, +)</text>
          <text x="184" y="106" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Quadrant II (−, +)</text>
          <text x="184" y="274" textAnchor="middle" fill={AMBER} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Quadrant III (−, −)</text>
          <text x="456" y="274" textAnchor="middle" fill={RED} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Quadrant IV (+, −)</text>
          <circle cx="404" cy="142" r="6" fill={BLUE} />
          <text x="414" y="136" fill={BLUE} fontFamily={MONO} fontSize="13" fontWeight="700">P(2, 1)</text>
          <text x="304" y="200" textAnchor="end" fill={SLATE} fontFamily={MONO} fontSize="12" fontWeight="700">O(0,0)</text>
        </svg>
      );

    case 'distance-formula':
    case 'slope-line':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'distance-formula' ? 'Distance Formula on Coordinate Plane' : 'Slope of a Straight Line: Rise / Run'}
          </text>
          <CoordGrid x0={140} y0={276} step={42} />
          {/* A(1,1)=(182,234), B(6,4)=(392,108), C(6,1)=(392,234) */}
          <polygon points="182,234 392,234 392,108" fill={BLUE_SOFT} fillOpacity="0.65" stroke="none" />
          <line x1="182" y1="234" x2="392" y2="234" stroke={TEAL} strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="392" y1="234" x2="392" y2="108" stroke={AMBER} strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="182" y1="234" x2="392" y2="108" stroke={BLUE} strokeWidth="3.5" />
          <polyline points="374,234 374,216 392,216" fill="none" stroke={SLATE} strokeWidth="2" />
          <circle cx="182" cy="234" r="6" fill={RED} />
          <circle cx="392" cy="108" r="6" fill={RED} />
          <text x="172" y="256" textAnchor="end" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">A(x₁, y₁)</text>
          <text x="404" y="106" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">B(x₂, y₂)</text>
          <text x="287" y="254" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="12.5" fontWeight="700">run = x₂ − x₁</text>
          <text x="404" y="176" fill={AMBER} fontFamily={MONO} fontSize="12.5" fontWeight="700">rise = y₂ − y₁</text>
          <text x="320" y="344" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="14.5" fontWeight="700">
            {visualKey === 'distance-formula'
              ? 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]'
              : 'm = (y₂ − y₁) / (x₂ − x₁) = tan θ'}
          </text>
        </svg>
      );

    case 'section-midpoint':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Section Formula &amp; Midpoint of Segment AB
          </text>
          <line x1="100" y1="186" x2="540" y2="186" stroke={BLUE} strokeWidth="4" />
          <circle cx="100" cy="186" r="8" fill={SLATE} />
          <circle cx="320" cy="186" r="8" fill={RED} />
          <circle cx="540" cy="186" r="8" fill={SLATE} />
          <text x="100" y="220" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">A(x₁, y₁)</text>
          <text x="320" y="220" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="14" fontWeight="700">P(x, y)</text>
          <text x="540" y="220" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">B(x₂, y₂)</text>
          <path d="M 100 162 Q 210 112 320 162" fill="none" stroke={TEAL} strokeWidth="2.5" />
          <text x="210" y="128" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="15" fontWeight="700">m₁</text>
          <path d="M 320 162 Q 430 112 540 162" fill="none" stroke={AMBER} strokeWidth="2.5" />
          <text x="430" y="128" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="15" fontWeight="700">m₂</text>
          <rect x="92" y="256" width="456" height="68" rx="12" fill={BLUE_SOFT} stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="320" y="286" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="13.5" fontWeight="700">
            P = ( (m₁x₂ + m₂x₁)/(m₁ + m₂) , (m₁y₂ + m₂y₁)/(m₁ + m₂) )
          </text>
          <text x="320" y="310" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="13" fontWeight="600">
            Midpoint (m₁ = m₂):  M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )
          </text>
        </svg>
      );

    case 'area-triangle-coord':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Area of a Triangle from Coordinates
          </text>
          <CoordGrid x0={140} y0={286} step={40} />
          <polygon points="220,246 460,246 340,106" fill={TEAL_SOFT} fillOpacity="0.8" stroke={TEAL} strokeWidth="3" />
          <circle cx="220" cy="246" r="6" fill={BLUE} />
          <circle cx="460" cy="246" r="6" fill={BLUE} />
          <circle cx="340" cy="106" r="6" fill={BLUE} />
          <text x="206" y="268" textAnchor="end" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">B(x₂, y₂)</text>
          <text x="472" y="268" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">C(x₃, y₃)</text>
          <text x="340" y="92" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">A(x₁, y₁)</text>
          <text x="340" y="210" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Area = ½ |x₁(y₂−y₃) + …|</text>
        </svg>
      );

    case 'similar-triangles':
    case 'areas-similar-triangles':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'areas-similar-triangles' ? 'Areas of Similar Triangles (Ratio = k²)' : 'Similar Triangles: △ABC ~ △DEF'}
          </text>
          {/* Small triangle */}
          <polygon points="90,264 210,264 140,174" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="3" />
          <text x="140" y="160" textAnchor="middle" fill={BLUE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">A</text>
          <text x="78" y="274" fill={BLUE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">B</text>
          <text x="218" y="274" fill={BLUE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">C</text>
          <text x="150" y="286" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13">3 cm</text>
          {/* Large triangle (2x scale) */}
          <polygon points="310,264 550,264 410,84" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="3" />
          <text x="410" y="72" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="14" fontWeight="700">D</text>
          <text x="296" y="274" fill={TEAL} fontFamily={DISPLAY} fontSize="14" fontWeight="700">E</text>
          <text x="558" y="274" fill={TEAL} fontFamily={DISPLAY} fontSize="14" fontWeight="700">F</text>
          <text x="430" y="286" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13">6 cm (scale k = 2)</text>
          <text x="320" y="330" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">
            {visualKey === 'areas-similar-triangles'
              ? 'Ar(△DEF) / Ar(△ABC) = (DE / AB)² = 2² = 4'
              : 'AB/DE = BC/EF = AC/DF   ·   AA, SSS & SAS Criteria'}
          </text>
        </svg>
      );

    case 'thales-bpt':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Basic Proportionality Theorem (Thales Theorem)
          </text>
          <polygon points="150,280 490,280 320,76" fill={BLUE_SOFT} fillOpacity="0.6" stroke={BLUE} strokeWidth="3" />
          <line x1="235" y1="178" x2="405" y2="178" stroke={RED} strokeWidth="3" />
          <text x="320" y="64" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">A</text>
          <text x="132" y="288" fill={SLATE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">B</text>
          <text x="498" y="288" fill={SLATE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">C</text>
          <text x="214" y="182" textAnchor="end" fill={RED} fontFamily={DISPLAY} fontSize="16" fontWeight="700">D</text>
          <text x="420" y="182" fill={RED} fontFamily={DISPLAY} fontSize="16" fontWeight="700">E</text>
          <text x="320" y="166" textAnchor="middle" fill={RED} fontFamily={MONO} fontSize="12.5" fontWeight="700">DE ∥ BC</text>
          <text x="320" y="330" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="17" fontWeight="700">
            AD / DB = AE / EC
          </text>
        </svg>
      );

    case 'pythagoras-squares':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Pythagoras Theorem: a² + b² = c² (3-4-5 Triangle)
          </text>
          {/* Triangle: right angle at (256, 224), base=112 (4), height=84 (3), scale=28px */}
          <polygon points="256,224 368,224 256,140" fill="#f8fafc" stroke={SLATE} strokeWidth="3" />
          <polyline points="274,224 274,206 256,206" fill="none" stroke={SLATE} strokeWidth="2" />
          {/* Square on vertical side a=3 (84px) */}
          <rect x="172" y="140" width="84" height="84" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <text x="214" y="188" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">3² = 9</text>
          {/* Square on horizontal side b=4 (112px) */}
          <rect x="256" y="224" width="112" height="112" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="312" y="286" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="15" fontWeight="700">4² = 16</text>
          {/* Square on hypotenuse c=5 */}
          <polygon points="256,140 368,224 452,112 340,28" fill={AMBER_SOFT} fillOpacity="0.9" stroke={AMBER} strokeWidth="2" />
          <text x="354" y="130" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="15" fontWeight="700">5² = 25</text>
          <text x="530" y="196" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14.5" fontWeight="700">9 + 16 = 25</text>
          <text x="530" y="222" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="14" fontWeight="700">AC² = AB² + BC²</text>
        </svg>
      );

    case 'circle-tangent-secant':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Circle: Radius, Diameter, Chord, Secant &amp; Tangent
          </text>
          <circle cx="290" cy="186" r="102" fill={BLUE_SOFT} fillOpacity="0.45" stroke={BLUE} strokeWidth="3" />
          <circle cx="290" cy="186" r="4.5" fill={SLATE} />
          <text x="274" y="182" textAnchor="end" fill={SLATE} fontFamily={MONO} fontSize="13" fontWeight="700">O</text>
          {/* Diameter */}
          <line x1="188" y1="186" x2="392" y2="186" stroke={SLATE} strokeWidth="2" strokeDasharray="5 4" />
          <text x="234" y="176" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="12" fontWeight="700">Diameter</text>
          {/* Radius to tangent point */}
          <line x1="290" y1="186" x2="290" y2="288" stroke={TEAL} strokeWidth="3" />
          <text x="304" y="242" fill={TEAL} fontFamily={FONT} fontSize="12.5" fontWeight="700">Radius (r)</text>
          {/* Right angle box */}
          <polyline points="290,270 308,270 308,288" fill="none" stroke={RED} strokeWidth="2" />
          {/* Tangent */}
          <line x1="150" y1="288" x2="470" y2="288" stroke={RED} strokeWidth="3" />
          <circle cx="290" cy="288" r="5" fill={RED} />
          <text x="480" y="292" fill={RED} fontFamily={FONT} fontSize="13" fontWeight="700">Tangent (90° to r)</text>
          {/* Chord */}
          <line x1="204" y1="130" x2="376" y2="130" stroke={AMBER} strokeWidth="2.5" />
          <text x="290" y="120" textAnchor="middle" fill={AMBER} fontFamily={FONT} fontSize="12" fontWeight="700">Chord</text>
          {/* Secant */}
          <line x1="140" y1="90" x2="450" y2="220" stroke={BLUE} strokeWidth="2.5" />
          <text x="460" y="224" fill={BLUE} fontFamily={FONT} fontSize="12.5" fontWeight="700">Secant (2 pts)</text>
          <text x="320" y="336" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="13.5" fontWeight="600">
            Tangent ⊥ Radius at point of contact   ·   PT = √(OP² − r²)
          </text>
        </svg>
      );

    case 'two-tangents-external':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Two Equal Tangents from an External Point P
          </text>
          <circle cx="230" cy="186" r="96" fill={BLUE_SOFT} fillOpacity="0.45" stroke={BLUE} strokeWidth="3" />
          <circle cx="230" cy="186" r="5" fill={SLATE} />
          <text x="212" y="191" textAnchor="end" fill={SLATE} fontFamily={DISPLAY} fontSize="15" fontWeight="700">O</text>
          {/* Tangency points exact for OP=240, r=96: cos a = 0.4, dx=38.4, dy=88 */}
          <line x1="470" y1="186" x2="268" y2="98" stroke={RED} strokeWidth="3" />
          <line x1="470" y1="186" x2="268" y2="274" stroke={RED} strokeWidth="3" />
          <line x1="230" y1="186" x2="268" y2="98" stroke={TEAL} strokeWidth="2.5" />
          <line x1="230" y1="186" x2="268" y2="274" stroke={TEAL} strokeWidth="2.5" />
          <line x1="230" y1="186" x2="470" y2="186" stroke={MUTED} strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="268" cy="98" r="5.5" fill={RED} />
          <circle cx="268" cy="274" r="5.5" fill={RED} />
          <circle cx="470" cy="186" r="6" fill={SLATE} />
          <text x="270" y="84" textAnchor="middle" fill={RED} fontFamily={DISPLAY} fontSize="15" fontWeight="700">A</text>
          <text x="270" y="298" textAnchor="middle" fill={RED} fontFamily={DISPLAY} fontSize="15" fontWeight="700">B</text>
          <text x="486" y="191" fill={SLATE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">P</text>
          <text x="380" y="128" fill={RED} fontFamily={MONO} fontSize="13.5" fontWeight="700">PA</text>
          <text x="380" y="256" fill={RED} fontFamily={MONO} fontSize="13.5" fontWeight="700">PB</text>
          <text x="320" y="336" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="16" fontWeight="700">
            PA = PB   (∠OAP = ∠OBP = 90°)
          </text>
        </svg>
      );

    case 'sector-segment':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Sector, Arc Length &amp; Segment of a Circle
          </text>
          <circle cx="220" cy="196" r="110" fill="#f8fafc" stroke={BLUE} strokeWidth="2.5" />
          {/* Sector 60 deg */}
          <path d="M 220 196 L 315 141 A 110 110 0 0 1 315 251 Z" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
          {/* Minor segment */}
          <path d="M 315 141 A 110 110 0 0 1 315 251 Z" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2.5" />
          <line x1="315" y1="141" x2="315" y2="251" stroke={TEAL} strokeWidth="2.5" />
          <text x="256" y="201" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">θ</text>
          <text x="260" y="160" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">r</text>
          {/* Legend */}
          <rect x="374" y="106" width="224" height="176" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="2" />
          <text x="392" y="138" fill={BLUE} fontFamily={DISPLAY} fontSize="14.5" fontWeight="700">Sector Area</text>
          <text x="392" y="160" fill={SLATE} fontFamily={MONO} fontSize="13.5">(θ / 360°) × πr²</text>
          <text x="392" y="198" fill={TEAL} fontFamily={DISPLAY} fontSize="14.5" fontWeight="700">Arc Length</text>
          <text x="392" y="220" fill={SLATE} fontFamily={MONO} fontSize="13.5">(θ / 360°) × 2πr</text>
          <text x="392" y="256" fill={AMBER} fontFamily={DISPLAY} fontSize="13.5" fontWeight="700">Segment = Sector − Triangle</text>
        </svg>
      );

    case 'trig-right-triangle':
    case 'trig-identities':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'trig-identities' ? 'Trigonometric Identities on Right Triangle' : 'Right-Angled Triangle & Trigonometric Ratios'}
          </text>
          <polygon points="104,268 416,268 416,86" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="3.5" strokeLinejoin="round" />
          <polyline points="392,268 392,244 416,244" fill="none" stroke={BLUE} strokeWidth="2.5" />
          <path d="M 164 268 A 60 60 0 0 0 156 238" fill="none" stroke={RED} strokeWidth="2.5" />
          <text x="176" y="256" fill={RED} fontFamily={DISPLAY} fontSize="19" fontWeight="700">θ</text>
          <text x="260" y="294" textAnchor="middle" fill={BLUE} fontFamily={FONT} fontSize="14.5" fontWeight="700">Adjacent (Base)</text>
          <text x="434" y="180" fill={TEAL} fontFamily={FONT} fontSize="14.5" fontWeight="700">Opposite</text>
          <text x="434" y="198" fill={TEAL} fontFamily={FONT} fontSize="13">(Perpendicular)</text>
          <text x="242" y="156" textAnchor="middle" fill={AMBER} fontFamily={FONT} fontSize="14.5" fontWeight="700" transform="rotate(-30 242 156)">Hypotenuse</text>
          <rect x="64" y="310" width="512" height="36" rx="8" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
          <text x="320" y="333" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="13.5" fontWeight="700">
            {visualKey === 'trig-identities'
              ? 'sin²θ + cos²θ = 1    ·    1 + tan²θ = sec²θ    ·    1 + cot²θ = csc²θ'
              : 'sin θ = Opp/Hyp    ·    cos θ = Adj/Hyp    ·    tan θ = Opp/Adj'}
          </text>
        </svg>
      );

    case 'trig-values-chart':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Standard Trigonometric Values Table
          </text>
          <rect x="52" y="76" width="536" height="228" rx="12" fill="#f8fafc" stroke={BLUE} strokeWidth="2" />
          <rect x="52" y="76" width="536" height="46" rx="10" fill={BLUE} />
          {['Ratio', '0°', '30°', '45°', '60°', '90°'].map((h, i) => (
            <text key={h} x={102 + i * 88} y="105" textAnchor="middle" fill={BG} fontFamily={DISPLAY} fontSize="15" fontWeight="700">{h}</text>
          ))}
          {[
            ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'],
            ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'],
            ['tan θ', '0', '1/√3', '1', '√3', '∞'],
          ].map((row, ri) => (
            <g key={row[0]}>
              <line x1="52" y1={122 + ri * 60} x2="588" y2={122 + ri * 60} stroke={GRID} strokeWidth="1.5" />
              {row.map((cell, ci) => (
                <text key={ci} x={102 + ci * 88} y={158 + ri * 60} textAnchor="middle" fill={ci === 0 ? BLUE : SLATE} fontFamily={MONO} fontSize="15" fontWeight={ci === 0 ? '700' : '600'}>
                  {cell}
                </text>
              ))}
            </g>
          ))}
          <text x="320" y="332" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12.5" fontWeight="600">
            Tip: cos θ values are simply sin θ values written in reverse order.
          </text>
        </svg>
      );

    case 'trig-elevation':
    case 'trig-depression':
    case 'trig-two-triangles':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'trig-depression'
              ? 'Angle of Depression (Looking Down)'
              : visualKey === 'trig-two-triangles'
                ? 'Two Observation Points Height Problem'
                : 'Angle of Elevation (Looking Up)'}
          </text>
          {/* Ground */}
          <line x1="60" y1="286" x2="580" y2="286" stroke={SLATE} strokeWidth="3" />
          {/* Tower */}
          <rect x="478" y="88" width="44" height="198" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
          <text x="546" y="190" fill={BLUE} fontFamily={MONO} fontSize="14" fontWeight="700">h</text>
          {visualKey === 'trig-depression' ? (
            <>
              <line x1="478" y1="88" x2="120" y2="88" stroke={MUTED} strokeWidth="2" strokeDasharray="6 4" />
              <line x1="478" y1="88" x2="152" y2="286" stroke={RED} strokeWidth="3" />
              <path d="M 412 88 A 66 66 0 0 0 422 122" fill="none" stroke={RED} strokeWidth="2.5" />
              <text x="394" y="114" textAnchor="end" fill={RED} fontFamily={DISPLAY} fontSize="16" fontWeight="700">θ (depression)</text>
              <circle cx="152" cy="286" r="7" fill={TEAL} />
              <text x="152" y="310" textAnchor="middle" fill={TEAL} fontFamily={FONT} fontSize="12.5" fontWeight="700">Object</text>
            </>
          ) : visualKey === 'trig-two-triangles' ? (
            <>
              <line x1="120" y1="286" x2="478" y2="88" stroke={TEAL} strokeWidth="2.5" />
              <line x1="278" y1="286" x2="478" y2="88" stroke={RED} strokeWidth="2.5" />
              <text x="180" y="274" fill={TEAL} fontFamily={MONO} fontSize="13.5" fontWeight="700">30°</text>
              <text x="330" y="274" fill={RED} fontFamily={MONO} fontSize="13.5" fontWeight="700">45°</text>
              <text x="200" y="310" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13">d</text>
              <text x="378" y="310" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13">x</text>
            </>
          ) : (
            <>
              <line x1="138" y1="286" x2="478" y2="88" stroke={RED} strokeWidth="3" />
              <path d="M 206 286 A 68 68 0 0 0 198 252" fill="none" stroke={RED} strokeWidth="2.5" />
              <text x="218" y="272" fill={RED} fontFamily={DISPLAY} fontSize="15" fontWeight="700">θ (elevation)</text>
              <circle cx="138" cy="286" r="7" fill={TEAL} />
              <text x="138" y="310" textAnchor="middle" fill={TEAL} fontFamily={FONT} fontSize="12.5" fontWeight="700">Observer</text>
            </>
          )}
          <text x="320" y="340" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">
            tan θ = Height (h) / Horizontal Distance (d)
          </text>
        </svg>
      );

    case 'stats-bar-histogram':
    case 'stats-mean':
    case 'stats-mode': {
      const bars = [18, 32, 54, 40, 26];
      const labels = ['0–10', '10–20', '20–30', '30–40', '40–50'];
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'stats-mode'
              ? 'Modal Class in a Grouped Histogram'
              : visualKey === 'stats-mean'
                ? 'Mean of Grouped Data (Class Marks × Frequency)'
                : 'Grouped Frequency Histogram'}
          </text>
          <line x1="90" y1="274" x2="560" y2="274" stroke={SLATE} strokeWidth="2.5" />
          <line x1="90" y1="74" x2="90" y2="274" stroke={SLATE} strokeWidth="2.5" />
          {bars.map((val, i) => {
            const x = 114 + i * 84;
            const h = val * 3.1;
            const isModal = i === 2;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={274 - h}
                  width="84"
                  height={h}
                  fill={isModal ? BLUE : TEAL_SOFT}
                  fillOpacity={isModal ? 0.85 : 1}
                  stroke={isModal ? BLUE : TEAL}
                  strokeWidth="2"
                />
                <text x={x + 42} y={274 - h - 8} textAnchor="middle" fill={isModal ? BLUE : SLATE} fontFamily={MONO} fontSize="13.5" fontWeight="700">
                  {val}
                </text>
                <text x={x + 42} y="298" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12">{labels[i]}</text>
              </g>
            );
          })}
          {visualKey === 'stats-mode' && (
            <text x="324" y="88" textAnchor="middle" fill={BLUE} fontFamily={FONT} fontSize="13" fontWeight="700">Modal Class (f₁ = 54, f₀ = 32, f₂ = 40)</text>
          )}
          <text x="320" y="336" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">
            {visualKey === 'stats-mean'
              ? 'Mean: x̄ = Σfᵢxᵢ / Σfᵢ'
              : visualKey === 'stats-mode'
                ? 'Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h'
                : 'Continuous class intervals touch with zero gap'}
          </text>
        </svg>
      );
    }

    case 'stats-ogive':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Less-Than Ogive (Cumulative Frequency Curve)
          </text>
          <line x1="90" y1="274" x2="560" y2="274" stroke={SLATE} strokeWidth="2.5" />
          <line x1="90" y1="74" x2="90" y2="274" stroke={SLATE} strokeWidth="2.5" />
          <path d="M 100 266 C 180 250, 260 220, 324 174 C 388 128, 456 98, 536 88" fill="none" stroke={BLUE} strokeWidth="3.5" />
          {/* n/2 dashed line to median */}
          <line x1="90" y1="174" x2="324" y2="174" stroke={RED} strokeWidth="2" strokeDasharray="6 4" />
          <line x1="324" y1="174" x2="324" y2="274" stroke={RED} strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="324" cy="174" r="6" fill={RED} />
          <text x="78" y="178" textAnchor="end" fill={RED} fontFamily={MONO} fontSize="13" fontWeight="700">n/2</text>
          <text x="324" y="298" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="13" fontWeight="700">Median</text>
          <text x="320" y="336" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13" fontWeight="600">
            Drop a vertical line from cumulative frequency n/2 to read the median.
          </text>
        </svg>
      );

    case 'probability-scale':
    case 'probability-complement':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {visualKey === 'probability-complement' ? 'Complementary Events: P(E) + P(Ē) = 1' : 'Probability Scale (0 to 1)'}
          </text>
          {visualKey === 'probability-complement' ? (
            <>
              <rect x="80" y="128" width="336" height="96" rx="12" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
              <text x="248" y="182" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="20" fontWeight="700">P(E) = 0.7</text>
              <rect x="424" y="128" width="136" height="96" rx="12" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2.5" />
              <text x="492" y="182" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="20" fontWeight="700">P(Ē) = 0.3</text>
              <text x="320" y="286" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="17" fontWeight="700">0.7 + 0.3 = 1</text>
            </>
          ) : (
            <>
              <defs>
                <linearGradient id="probGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fecaca" />
                  <stop offset="50%" stopColor="#fef08a" />
                  <stop offset="100%" stopColor="#99f6e4" />
                </linearGradient>
              </defs>
              <rect x="80" y="148" width="480" height="44" rx="22" fill="url(#probGrad)" stroke={SLATE} strokeWidth="2" />
              {[
                { x: 80, v: '0', l: 'Impossible' },
                { x: 200, v: '0.25', l: 'Unlikely' },
                { x: 320, v: '0.5', l: 'Equally Likely' },
                { x: 440, v: '0.75', l: 'Likely' },
                { x: 560, v: '1', l: 'Certain' },
              ].map((t) => (
                <g key={t.v}>
                  <line x1={t.x} y1="142" x2={t.x} y2="198" stroke={SLATE} strokeWidth="2.5" />
                  <text x={t.x} y="128" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">{t.v}</text>
                  <text x={t.x} y="228" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12.5" fontWeight="600">{t.l}</text>
                </g>
              ))}
              <text x="320" y="294" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">
                P(E) = Favourable Outcomes / Total Outcomes
              </text>
            </>
          )}
        </svg>
      );

    case 'probability-dice-cards':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={aria}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Classic Sample Spaces: Coin, Die &amp; Deck of 52 Cards
          </text>
          {/* Coin */}
          <rect x="44" y="84" width="166" height="202" rx="14" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2" />
          <circle cx="127" cy="166" r="38" fill="#fef3c7" stroke={AMBER} strokeWidth="2.5" />
          <text x="127" y="174" textAnchor="middle" fill={AMBER} fontFamily={DISPLAY} fontSize="22" fontWeight="800">H / T</text>
          <text x="127" y="238" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Fair Coin</text>
          <text x="127" y="262" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12.5">n(S) = 2</text>

          {/* Die */}
          <rect x="237" y="84" width="166" height="202" rx="14" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <rect x="282" y="128" width="76" height="76" rx="14" fill={BG} stroke={BLUE} strokeWidth="2.5" />
          {[[302, 148], [338, 148], [320, 166], [302, 184], [338, 184]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="5.5" fill={BLUE} />
          ))}
          <text x="320" y="238" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Six-Sided Die</text>
          <text x="320" y="262" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12.5">n(S) = 6 {'{'}1..6{'}'}</text>

          {/* Cards */}
          <rect x="430" y="84" width="166" height="202" rx="14" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="490" y="160" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="34">♠</text>
          <text x="536" y="160" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="34">♥</text>
          <text x="490" y="204" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="34">♣</text>
          <text x="536" y="204" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="34">♦</text>
          <text x="513" y="238" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Playing Cards</text>
          <text x="513" y="262" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12.5">n(S) = 52 (4 × 13)</text>
        </svg>
      );

    default:
      return null;
  }
}
