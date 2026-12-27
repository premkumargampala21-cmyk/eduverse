import type { MathVisualKey } from '../utils/mathTopicsMeta';

export const MATH_DIAGRAM_CAPTIONS: Record<MathVisualKey, string> = {
  'real-numbers': 'Real number line showing natural numbers, whole numbers, integers, rationals, and irrationals (√2, π).',
  'euclid-lemma': 'Euclid’s Division Lemma: dividend a divided into q equal groups of size b with remainder r (0 ≤ r < b).',
  'factor-tree': 'Fundamental Theorem of Arithmetic: prime factor tree breaking 120 down into unique prime factors.',
  'decimal-expansions': 'Terminating vs. non-terminating repeating decimals determined by prime factors 2 and 5 of the denominator.',
  'irrational-root2': 'Geometric construction locating √2 on the real number line using a unit right triangle.',
  logarithms: 'Relationship between exponential form (2³ = 8) and logarithmic form (log₂ 8 = 3).',
  'sets-notation': 'Comparing Roster Form (listing elements) and Set-Builder Form (defining the rule).',
  'sets-types': 'Classification of sets: empty, finite, infinite, equal sets, and subset counting (2ⁿ).',
  'sets-venn': 'Venn diagram illustrating universal set μ, subset relation B ⊂ A, and elements inside each region.',
  'sets-operations': 'Venn diagrams illustrating Union (A ∪ B), Intersection (A ∩ B), and Difference (A − B).',
  'polynomial-graphs': 'Linear, quadratic, and cubic polynomial graphs showing how their shapes curve across the coordinate plane.',
  'polynomial-zeroes': 'Zeroes of a polynomial correspond to the exact points where the graph crosses the x-axis.',
  'polynomial-roots-rel': 'Relationship between zeroes (α, β) of ax² + bx + c and their coefficients (sum and product).',
  'polynomial-division': 'Division algorithm for polynomials: p(x) = g(x) · q(x) + r(x) with deg r(x) < deg g(x).',
  'linear-pair-graph': 'Pair of linear equations graphed on a Cartesian plane: intersecting, parallel, and coincident lines.',
  'linear-substitution': 'Substitution method workflow: express one variable, substitute into the second equation, then back-substitute.',
  'linear-elimination': 'Elimination method workflow: align coefficients, add or subtract equations to cancel one variable, and solve.',
  'quadratic-parabola': 'Graph of the quadratic equation y = x² − 4 showing vertex, axis of symmetry, and real roots (−2, 0) and (2, 0).',
  'quadratic-factorization': 'Splitting the middle term to factor x² + 5x + 6 into (x + 2)(x + 3) using an area model.',
  'quadratic-completing-square': 'Geometric area model showing completing the square by adding (b/2)² to form a perfect square.',
  'quadratic-discriminant': 'Effect of discriminant D = b² − 4ac on the number of real roots (two distinct, one equal, or none).',
  'ap-sequence': 'Arithmetic progression staircase showing a constant common difference d = +3 between consecutive terms.',
  'ap-sum': 'Gauss pairing visual showing how pairing first and last terms yields Sₙ = (n/2)(a + l).',
  'gp-sequence': 'Geometric progression bars growing by a constant common ratio r = 2 at each step.',
  'coordinate-plane': 'Cartesian coordinate plane displaying the origin O(0, 0), x-axis, y-axis, and all four quadrants.',
  'distance-formula': 'Distance between points A(x₁, y₁) and B(x₂, y₂) derived from the right triangle formed with Δx and Δy.',
  'section-midpoint': 'Section formula dividing line segment AB in ratio m₁ : m₂ and special midpoint M when m₁ = m₂.',
  'area-triangle-coord': 'Triangle plotted with coordinates A(x₁, y₁), B(x₂, y₂), and C(x₃, y₃) on the Cartesian plane.',
  'slope-line': 'Slope m = rise / run = (y₂ − y₁) / (x₂ − x₁) measuring steepness of a straight line.',
  'similar-triangles': 'Similar triangles △ABC ~ △DEF with equal corresponding angles and proportional sides (scale factor 2).',
  'thales-bpt': 'Basic Proportionality Theorem (Thales): line DE ∥ BC divides sides AB and AC in equal ratios.',
  'areas-similar-triangles': 'Area ratio of similar triangles equals the square of the ratio of their corresponding sides.',
  'pythagoras-squares': 'Pythagorean theorem shown with exact 3-4-5 right triangle and area squares 9 + 16 = 25.',
  'circle-tangent-secant': 'Circle showing center O, radius r, diameter d, chord, secant line, and tangent perpendicular to radius.',
  'two-tangents-external': 'Two tangents PA and PB drawn from an external point P to a circle are equal in length (PA = PB).',
  'sector-segment': 'Circle showing central angle θ, minor sector (θ/360° × πr²), arc length, chord, and minor segment.',
  'trig-right-triangle': 'Right-angled triangle labeled with angle θ, Opposite side, Adjacent side, and Hypotenuse.',
  'trig-identities': 'Pythagorean trigonometric identity sin²θ + cos²θ = 1 derived on the unit circle.',
  'trig-values-chart': 'Standard trigonometric ratio values for 0°, 30°, 45°, 60°, and 90°.',
  'trig-elevation': 'Angle of elevation θ measured upward from the horizontal line of sight to the top of a tower.',
  'trig-depression': 'Angle of depression θ measured downward from the horizontal line of sight above a ground object.',
  'trig-two-triangles': 'Two right-angled triangles used together to find height and distance from two observation points.',
  'stats-bar-histogram': 'Grouped frequency histogram showing continuous class intervals and class frequencies.',
  'stats-mean': 'Mean of grouped data represented as class mark values weighted by their frequencies (Σfᵢxᵢ / Σfᵢ).',
  'stats-mode': 'Modal class highlighted in a grouped frequency histogram with neighboring frequencies f₀ and f₂.',
  'stats-ogive': 'Less-than cumulative frequency ogive curve locating the median at n/2 on the vertical axis.',
  'probability-scale': 'Probability scale ranging from 0 (impossible) through 0.5 (equally likely) to 1 (certain).',
  'probability-complement': 'Complementary events E and Ē partition the sample space so P(E) + P(Ē) = 1.',
  'probability-dice-cards': 'Standard probability experiments: fair coin (2), six-sided die (6), and 52-card deck (4 suits of 13).',
  'number-line-basic': 'Number line showing positive numbers, zero, negative numbers, and equal unit spacing.',
  'fractions-bars': 'Visual fraction bars illustrating equivalent fractions 1/2 = 2/4 = 3/6 = 4/8.',
  'decimals-place-value': 'Decimal place-value chart comparing tens, ones, tenths (0.1), hundredths (0.01), and thousandths.',
  'angles-types': 'Acute (< 90°), right (90°), obtuse (> 90°), and straight (180°) angles measured in degrees.',
  'parallel-transversal': 'Parallel lines cut by a transversal showing corresponding, alternate interior, and co-interior angles.',
  'quadrilaterals-types': 'Hierarchy of four-sided polygons: square, rectangle, parallelogram, rhombus, and trapezium.',
  'ratio-proportion': 'Visual ratio comparison bars showing 2 : 3 scaled equivalently to 4 : 6.',
  'perimeter-area-2d': 'Rectangle distinguishing perimeter (total outer boundary) from area (interior unit squares).',
  'square-cube-pattern': 'Dot and block patterns comparing square numbers (n²) and cube numbers (n³).',
  'exponents-powers': 'Anatomy of an exponent expression (base and power) showing repeated multiplication.',
  'algebra-expressions': 'Parts of an algebraic expression: coefficient, variable, operator, and constant term.',
  'euclid-axioms': 'Basic geometric building blocks in Euclid’s geometry: point, line segment, ray, and intersecting lines.',
  'arithmetic-ops': 'Number-bond visual demonstrating how addition, subtraction, multiplication, and division relate.',
};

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

export function renderMathDiagramExt(key: MathVisualKey) {
  switch (key) {
    case 'ap-sequence': {
      const terms = [2, 5, 8, 11, 14];
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Arithmetic Progression (AP): Common Difference d = +3
          </text>
          <line x1="70" y1="278" x2="575" y2="278" stroke={SLATE} strokeWidth="2" />
          {terms.map((val, i) => {
            const x = 96 + i * 96;
            const h = val * 12;
            const y = 278 - h;
            return (
              <g key={i}>
                <rect x={x} y={y} width="58" height={h} rx="6" fill={i === 0 ? TEAL_SOFT : BLUE_SOFT} stroke={i === 0 ? TEAL : BLUE} strokeWidth="2" />
                <text x={x + 29} y={y - 8} textAnchor="middle" fill={i === 0 ? TEAL : BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">{val}</text>
                <text x={x + 29} y="302" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13">a{i + 1}</text>
                {i < terms.length - 1 && (
                  <g>
                    <path d={`M ${x + 48} ${y + 18} Q ${x + 76} ${y - 24} ${x + 104} ${y - 18}`} fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="4 3" />
                    <text x={x + 77} y={y - 26} textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="12" fontWeight="700">+3</text>
                  </g>
                )}
              </g>
            );
          })}
          <text x="320" y="336" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="600">
            a₁ = 2   ·   d = aₙ₊₁ − aₙ = 3   ·   aₙ = a + (n − 1)d
          </text>
        </svg>
      );
    }

    case 'ap-sum':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Sum of First n Terms: Gauss Pairing Method
          </text>
          {[1, 2, 3, 4, 5, 6].map((val, i) => {
            const x = 92 + i * 78;
            return (
              <g key={val}>
                <rect x={x} y="160" width="58" height="44" rx="8" fill={i < 3 ? BLUE_SOFT : TEAL_SOFT} stroke={i < 3 ? BLUE : TEAL} strokeWidth="2" />
                <text x={x + 29} y="188" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="17" fontWeight="700">{val}</text>
              </g>
            );
          })}
          {/* Pairing arcs */}
          <path d="M 121 158 C 121 76, 511 76, 511 158" fill="none" stroke={AMBER} strokeWidth="2.5" />
          <text x="316" y="88" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="14" fontWeight="700">1 + 6 = 7</text>
          <path d="M 199 158 C 199 108, 433 108, 433 158" fill="none" stroke={BLUE} strokeWidth="2" />
          <text x="316" y="120" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="13" fontWeight="700">2 + 5 = 7</text>
          <path d="M 277 158 C 277 134, 355 134, 355 158" fill="none" stroke={TEAL} strokeWidth="2" />
          <text x="316" y="148" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="12" fontWeight="700">3 + 4 = 7</text>
          <rect x="112" y="238" width="416" height="72" rx="12" fill={BLUE_SOFT} stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="320" y="268" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="14" fontWeight="600">
            3 equal pairs × 7 = 21
          </text>
          <text x="320" y="294" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">
            Sₙ = (n / 2)(a + l) = (n / 2)[2a + (n − 1)d]
          </text>
        </svg>
      );

    case 'gp-sequence': {
      const gp = [1, 2, 4, 8, 16];
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Geometric Progression (GP): Common Ratio r = 2
          </text>
          <line x1="70" y1="278" x2="575" y2="278" stroke={SLATE} strokeWidth="2" />
          {gp.map((val, i) => {
            const x = 96 + i * 96;
            const h = val * 11;
            const y = 278 - h;
            return (
              <g key={i}>
                <rect x={x} y={y} width="58" height={h} rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
                <text x={x + 29} y={y - 8} textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="15" fontWeight="700">{val}</text>
                <text x={x + 29} y="302" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12">a·r^{i}</text>
                {i < gp.length - 1 && (
                  <text x={x + 77} y={266} textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="12" fontWeight="700">×2</text>
                )}
              </g>
            );
          })}
          <text x="320" y="336" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="600">
            a₁ = 1   ·   r = aₙ₊₁ / aₙ = 2   ·   aₙ = a · rⁿ⁻¹
          </text>
        </svg>
      );
    }

    case 'sets-notation':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="40" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Two Ways to Represent a Set
          </text>
          <rect x="44" y="84" width="256" height="196" rx="14" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <text x="172" y="122" textAnchor="middle" fill={BLUE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Roster Form</text>
          <text x="172" y="148" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13">List every element inside braces</text>
          <rect x="70" y="172" width="204" height="52" rx="10" fill={BG} stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="172" y="204" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="16" fontWeight="700">V = {'{'} a, e, i, o, u {'}'}</text>
          <text x="172" y="256" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12">Order does not matter; no repeats</text>

          <rect x="340" y="84" width="256" height="196" rx="14" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="468" y="122" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Set-Builder Form</text>
          <text x="468" y="148" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13">State the rule for membership</text>
          <rect x="362" y="172" width="212" height="52" rx="10" fill={BG} stroke="#99f6e4" strokeWidth="1.5" />
          <text x="468" y="203" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="12.5" fontWeight="700">V = {'{'} x : x is a vowel {'}'}</text>
          <text x="468" y="256" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12">“:” means “such that”</text>

          <text x="320" y="324" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="600">
            e ∈ V  (belongs to)      ·      b ∉ V  (does not belong to)
          </text>
        </svg>
      );

    case 'sets-types':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Types of Sets &amp; Subset Count
          </text>
          {[
            { x: 44, y: 74, title: 'Empty Set (∅)', body: 'No elements', ex: '{ }', c: RED, bg: RED_SOFT },
            { x: 332, y: 74, title: 'Finite Set', body: 'Countable elements', ex: '{2, 4, 6, 8}', c: BLUE, bg: BLUE_SOFT },
            { x: 44, y: 192, title: 'Infinite Set', body: 'Never ends', ex: '{1, 2, 3, ...}', c: TEAL, bg: TEAL_SOFT },
            { x: 332, y: 192, title: 'Equal Sets', body: 'Same elements', ex: '{1,2} = {2,1}', c: AMBER, bg: AMBER_SOFT },
          ].map((item) => (
            <g key={item.title}>
              <rect x={item.x} y={item.y} width="264" height="98" rx="12" fill={item.bg} stroke={item.c} strokeWidth="2" />
              <text x={item.x + 132} y={item.y + 30} textAnchor="middle" fill={item.c} fontFamily={DISPLAY} fontSize="16" fontWeight="700">{item.title}</text>
              <text x={item.x + 132} y={item.y + 52} textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12.5">{item.body}</text>
              <text x={item.x + 132} y={item.y + 80} textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="15" fontWeight="700">{item.ex}</text>
            </g>
          ))}
          <text x="320" y="330" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="14.5" fontWeight="700">
            Total subsets of a set with n elements = 2ⁿ
          </text>
        </svg>
      );

    case 'sets-venn':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="34" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Venn Diagram &amp; Subset Relation (B ⊂ A ⊂ μ)
          </text>
          <rect x="64" y="54" width="512" height="256" rx="14" fill="#f8fafc" stroke={SLATE} strokeWidth="2.5" />
          <text x="86" y="84" fill={SLATE} fontFamily={DISPLAY} fontSize="17" fontWeight="700">μ (Universal Set)</text>
          <circle cx="320" cy="192" r="102" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="3" />
          <text x="242" y="138" fill={BLUE} fontFamily={DISPLAY} fontSize="16" fontWeight="700">Set A</text>
          <circle cx="352" cy="204" r="52" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2.5" />
          <text x="352" y="192" textAnchor="middle" fill={TEAL} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Set B</text>
          <text x="352" y="218" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="13">2, 4, 6</text>
          <text x="266" y="220" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="13">1, 3, 5</text>
          <text x="512" y="114" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="13">7, 8, 9</text>
          <text x="320" y="338" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="13.5" fontWeight="600">
            Every element of B is inside A, so B is a subset of A (B ⊂ A)
          </text>
        </svg>
      );

    case 'sets-operations':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Set Operations on Venn Diagrams
          </text>
          {[
            { cx: 112, label: 'A ∪ B (Union)', mode: 'union' },
            { cx: 320, label: 'A ∩ B (Intersection)', mode: 'inter' },
            { cx: 528, label: 'A − B (Difference)', mode: 'diff' },
          ].map((p) => (
            <g key={p.mode}>
              <rect x={p.cx - 90} y="76" width="180" height="176" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              {p.mode === 'union' && (
                <>
                  <circle cx={p.cx - 24} cy="166" r="46" fill="#93c5fd" fillOpacity="0.85" stroke={BLUE} strokeWidth="2" />
                  <circle cx={p.cx + 24} cy="166" r="46" fill="#93c5fd" fillOpacity="0.85" stroke={TEAL} strokeWidth="2" />
                  <circle cx={p.cx - 24} cy="166" r="46" fill="none" stroke={BLUE} strokeWidth="2" />
                </>
              )}
              {p.mode === 'inter' && (
                <>
                  <defs>
                    <clipPath id="clipInterA">
                      <circle cx={p.cx - 24} cy="166" r="46" />
                    </clipPath>
                  </defs>
                  <circle cx={p.cx - 24} cy="166" r="46" fill={BG} stroke={BLUE} strokeWidth="2" />
                  <circle cx={p.cx + 24} cy="166" r="46" fill={BG} stroke={TEAL} strokeWidth="2" />
                  <circle cx={p.cx + 24} cy="166" r="46" fill="#5eead4" clipPath="url(#clipInterA)" />
                  <circle cx={p.cx - 24} cy="166" r="46" fill="none" stroke={BLUE} strokeWidth="2" />
                  <circle cx={p.cx + 24} cy="166" r="46" fill="none" stroke={TEAL} strokeWidth="2" />
                </>
              )}
              {p.mode === 'diff' && (
                <>
                  <circle cx={p.cx - 24} cy="166" r="46" fill="#fcd34d" stroke={AMBER} strokeWidth="2" />
                  <circle cx={p.cx + 24} cy="166" r="46" fill={BG} stroke={SLATE} strokeWidth="2" />
                </>
              )}
              <text x={p.cx - 42} y="170" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">A</text>
              <text x={p.cx + 42} y="170" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">B</text>
              <text x={p.cx} y="278" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">{p.label}</text>
            </g>
          ))}
          <text x="320" y="328" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">
            n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
          </text>
        </svg>
      );

    case 'number-line-basic':
    case 'arithmetic-ops':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            {key === 'arithmetic-ops' ? 'Moving on the Number Line: Addition & Subtraction' : 'Integer Number Line'}
          </text>
          <line x1="48" y1="200" x2="592" y2="200" stroke={SLATE} strokeWidth="3" />
          <polygon points="48,200 62,193 62,207" fill={SLATE} />
          <polygon points="592,200 578,193 578,207" fill={SLATE} />
          {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => {
            const x = 320 + n * 48;
            return (
              <g key={n}>
                <line x1={x} y1="190" x2={x} y2="210" stroke={n === 0 ? BLUE : SLATE} strokeWidth={n === 0 ? 3 : 2} />
                <text x={x} y="236" textAnchor="middle" fill={n === 0 ? BLUE : SLATE} fontFamily={MONO} fontSize="14" fontWeight="700">{n}</text>
              </g>
            );
          })}
          <path d="M 320 184 Q 392 108 464 184" fill="none" stroke={TEAL} strokeWidth="2.5" />
          <text x="392" y="128" textAnchor="middle" fill={TEAL} fontFamily={FONT} fontSize="13.5" fontWeight="700">Move Right (+3)</text>
          <path d="M 320 250 Q 248 310 176 250" fill="none" stroke={RED} strokeWidth="2.5" />
          <text x="248" y="302" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="13.5" fontWeight="700">Move Left (−3)</text>
        </svg>
      );

    case 'fractions-bars':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Equivalent Fractions Using Fraction Bars
          </text>
          {[
            { parts: 2, filled: 1, label: '1/2', y: 76, color: BLUE },
            { parts: 4, filled: 2, label: '2/4', y: 140, color: TEAL },
            { parts: 6, filled: 3, label: '3/6', y: 204, color: AMBER },
            { parts: 8, filled: 4, label: '4/8', y: 268, color: BLUE },
          ].map((row) => {
            const w = 440 / row.parts;
            return (
              <g key={row.label}>
                <text x="64" y={row.y + 28} fill={row.color} fontFamily={MONO} fontSize="17" fontWeight="700">{row.label}</text>
                {Array.from({ length: row.parts }).map((_, i) => (
                  <rect
                    key={i}
                    x={124 + i * w}
                    y={row.y}
                    width={w}
                    height="42"
                    fill={i < row.filled ? row.color : '#f8fafc'}
                    fillOpacity={i < row.filled ? 0.22 : 1}
                    stroke={row.color}
                    strokeWidth="2"
                  />
                ))}
              </g>
            );
          })}
          <line x1="344" y1="68" x2="344" y2="320" stroke={RED} strokeWidth="2" strokeDasharray="5 4" />
          <text x="344" y="340" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="13" fontWeight="700">
            Same shaded length → 1/2 = 2/4 = 3/6 = 4/8
          </text>
        </svg>
      );

    case 'decimals-place-value':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Decimal Place Value Chart: 42.375
          </text>
          {[
            { label: 'Tens', val: '4', sub: '× 10', x: 52, bg: BLUE_SOFT, c: BLUE },
            { label: 'Ones', val: '2', sub: '× 1', x: 152, bg: BLUE_SOFT, c: BLUE },
            { label: 'Tenths', val: '3', sub: '1/10', x: 292, bg: TEAL_SOFT, c: TEAL },
            { label: 'Hundredths', val: '7', sub: '1/100', x: 392, bg: TEAL_SOFT, c: TEAL },
            { label: 'Thousandths', val: '5', sub: '1/1000', x: 492, bg: TEAL_SOFT, c: TEAL },
          ].map((col) => (
            <g key={col.label}>
              <rect x={col.x} y="92" width="94" height="148" rx="10" fill={col.bg} stroke={col.c} strokeWidth="2" />
              <text x={col.x + 47} y="122" textAnchor="middle" fill={col.c} fontFamily={FONT} fontSize="11.5" fontWeight="700">{col.label}</text>
              <text x={col.x + 47} y="178" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="34" fontWeight="700">{col.val}</text>
              <text x={col.x + 47} y="218" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12">{col.sub}</text>
            </g>
          ))}
          <circle cx="269" cy="186" r="6" fill={RED} />
          <text x="269" y="266" textAnchor="middle" fill={RED} fontFamily={FONT} fontSize="12" fontWeight="700">Decimal point</text>
          <text x="320" y="318" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14" fontWeight="600">
            40 + 2 + 0.3 + 0.07 + 0.005 = 42.375
          </text>
        </svg>
      );

    case 'angles-types':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Types of Angles by Measure
          </text>
          {/* Acute */}
          <g transform="translate(80,170)">
            <line x1="0" y1="0" x2="100" y2="0" stroke={BLUE} strokeWidth="3" />
            <line x1="0" y1="0" x2="72" y2="-66" stroke={BLUE} strokeWidth="3" />
            <path d="M 32 0 A 32 32 0 0 0 23 -22" fill="none" stroke={RED} strokeWidth="2.5" />
            <text x="48" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Acute (&lt; 90°)</text>
          </g>
          {/* Right */}
          <g transform="translate(360,170)">
            <line x1="0" y1="0" x2="100" y2="0" stroke={TEAL} strokeWidth="3" />
            <line x1="0" y1="0" x2="0" y2="-86" stroke={TEAL} strokeWidth="3" />
            <polyline points="20,0 20,-20 0,-20" fill="none" stroke={RED} strokeWidth="2.5" />
            <text x="50" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Right (= 90°)</text>
          </g>
          {/* Obtuse */}
          <g transform="translate(150,295)">
            <line x1="0" y1="0" x2="96" y2="0" stroke={AMBER} strokeWidth="3" />
            <line x1="0" y1="0" x2="-60" y2="-56" stroke={AMBER} strokeWidth="3" />
            <path d="M 28 0 A 28 28 0 0 0 -20 -19" fill="none" stroke={RED} strokeWidth="2.5" />
            <text x="18" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Obtuse (90°–180°)</text>
          </g>
          {/* Straight */}
          <g transform="translate(450,295)">
            <line x1="-88" y1="0" x2="88" y2="0" stroke={BLUE} strokeWidth="3" />
            <circle cx="0" cy="0" r="4" fill={RED} />
            <path d="M 26 0 A 26 26 0 0 0 -26 0" fill="none" stroke={RED} strokeWidth="2.5" />
            <text x="0" y="30" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Straight (= 180°)</text>
          </g>
        </svg>
      );

    case 'parallel-transversal':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Parallel Lines Cut by a Transversal
          </text>
          <line x1="80" y1="130" x2="560" y2="130" stroke={BLUE} strokeWidth="3" />
          <line x1="80" y1="242" x2="560" y2="242" stroke={BLUE} strokeWidth="3" />
          <line x1="216" y1="58" x2="424" y2="310" stroke={TEAL} strokeWidth="3" />
          <text x="546" y="120" textAnchor="end" fill={BLUE} fontFamily={MONO} fontSize="13" fontWeight="700">Line l</text>
          <text x="546" y="232" textAnchor="end" fill={BLUE} fontFamily={MONO} fontSize="13" fontWeight="700">Line m (l ∥ m)</text>
          <text x="430" y="306" fill={TEAL} fontFamily={FONT} fontSize="13" fontWeight="700">Transversal t</text>
          {/* Angle markers */}
          <circle cx="275" cy="130" r="24" fill={RED_SOFT} fillOpacity="0.4" stroke="none" />
          <text x="298" y="114" fill={RED} fontFamily={MONO} fontSize="14" fontWeight="700">∠1</text>
          <text x="304" y="156" fill={AMBER} fontFamily={MONO} fontSize="14" fontWeight="700">∠2</text>
          <text x="392" y="226" fill={RED} fontFamily={MONO} fontSize="14" fontWeight="700">∠5</text>
          <text x="330" y="226" fill={AMBER} fontFamily={MONO} fontSize="14" fontWeight="700">∠3</text>
          <text x="320" y="338" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="13" fontWeight="600">
            Corresponding: ∠1 = ∠5   ·   Alternate Interior: ∠2 = ∠3   ·   Co-interior sum = 180°
          </text>
        </svg>
      );

    case 'quadrilaterals-types':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="36" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Common Quadrilaterals (Sum of Interior Angles = 360°)
          </text>
          <rect x="64" y="88" width="94" height="94" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
          <text x="111" y="210" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Square</text>
          <text x="111" y="228" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="11.5">4 equal sides, 90°</text>

          <rect x="218" y="102" width="136" height="80" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2.5" />
          <text x="286" y="210" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Rectangle</text>
          <text x="286" y="228" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="11.5">Opp. equal, 90°</text>

          <polygon points="432,102 560,102 532,182 404,182" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2.5" />
          <text x="484" y="210" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Parallelogram</text>
          <text x="484" y="228" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="11.5">Opp. sides parallel</text>

          <polygon points="200,256 260,288 200,320 140,288" fill={RED_SOFT} stroke={RED} strokeWidth="2.5" />
          <text x="200" y="344" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Rhombus (4 equal sides)</text>

          <polygon points="392,262 508,262 544,320 356,320" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2.5" />
          <text x="450" y="344" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Trapezium (1 parallel pair)</text>
        </svg>
      );

    case 'ratio-proportion':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="40" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Ratio and Proportion: 2 : 3 = 4 : 6
          </text>
          <text x="80" y="114" fill={BLUE} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Part A (2 units)</text>
          {[0, 1].map((i) => <rect key={i} x={240 + i * 76} y="88" width="68" height="44" rx="8" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />)}
          <text x="80" y="182" fill={TEAL} fontFamily={DISPLAY} fontSize="15" fontWeight="700">Part B (3 units)</text>
          {[0, 1, 2].map((i) => <rect key={i} x={240 + i * 76} y="156" width="68" height="44" rx="8" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />)}
          <rect x="116" y="236" width="408" height="74" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="2" />
          <text x="320" y="268" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="17" fontWeight="700">a : b :: c : d   ⟺   a × d = b × c</text>
          <text x="320" y="294" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="14">Example: 2 : 3 = 4 : 6   (2 × 6 = 3 × 4 = 12)</text>
        </svg>
      );

    case 'perimeter-area-2d':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Perimeter (Boundary) vs Area (Inside Surface)
          </text>
          <rect x="170" y="96" width="300" height="150" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="4" />
          {[1, 2, 3, 4, 5].map((i) => <line key={`v${i}`} x1={170 + i * 50} y1="96" x2={170 + i * 50} y2="246" stroke="#bfdbfe" strokeWidth="1.5" />)}
          {[1, 2].map((i) => <line key={`h${i}`} x1="170" y1={96 + i * 50} x2="470" y2={96 + i * 50} stroke="#bfdbfe" strokeWidth="1.5" />)}
          <text x="320" y="84" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="15" fontWeight="700">Length l = 6 units</text>
          <text x="488" y="176" fill={TEAL} fontFamily={MONO} fontSize="15" fontWeight="700">b = 3</text>
          <text x="320" y="176" textAnchor="middle" fill={BLUE} fontFamily={DISPLAY} fontSize="17" fontWeight="700">Area = 18 sq. units</text>
          <text x="320" y="294" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="14.5" fontWeight="600">
            Perimeter P = 2(l + b) = 18 units    ·    Area A = l × b = 18 sq. units
          </text>
        </svg>
      );

    case 'square-cube-pattern':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="38" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Square Numbers (n²) &amp; Cube Numbers (n³)
          </text>
          {[1, 2, 3].map((n, gi) => {
            const ox = 86 + gi * 180;
            return (
              <g key={n}>
                {Array.from({ length: n }).map((_, r) =>
                  Array.from({ length: n }).map((_, c) => (
                    <rect key={`${r}-${c}`} x={ox + c * 32} y={108 + r * 32} width="26" height="26" rx="4" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
                  ))
                )}
                <text x={ox + (n * 32) / 2 - 3} y="232" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="16" fontWeight="700">
                  {n}² = {n * n}
                </text>
              </g>
            );
          })}
          <rect x="92" y="268" width="456" height="58" rx="12" fill={TEAL_SOFT} stroke="#99f6e4" strokeWidth="1.5" />
          <text x="320" y="303" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="15" fontWeight="700">
            Cubes: 1³ = 1   ·   2³ = 8   ·   3³ = 27   ·   4³ = 64
          </text>
        </svg>
      );

    case 'exponents-powers':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Exponents &amp; Powers: Repeated Multiplication
          </text>
          <text x="275" y="190" textAnchor="middle" fill={BLUE} fontFamily={DISPLAY} fontSize="96" fontWeight="800">5</text>
          <text x="342" y="132" textAnchor="middle" fill={RED} fontFamily={DISPLAY} fontSize="48" fontWeight="800">4</text>
          <line x1="210" y1="168" x2="152" y2="168" stroke={BLUE} strokeWidth="2" />
          <text x="142" y="174" textAnchor="end" fill={BLUE} fontFamily={FONT} fontSize="15" fontWeight="700">Base</text>
          <line x1="364" y1="118" x2="430" y2="118" stroke={RED} strokeWidth="2" />
          <text x="440" y="124" fill={RED} fontFamily={FONT} fontSize="15" fontWeight="700">Exponent / Power</text>
          <rect x="108" y="242" width="424" height="72" rx="12" fill={BLUE_SOFT} stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="320" y="274" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="19" fontWeight="700">5⁴ = 5 × 5 × 5 × 5 = 625</text>
          <text x="320" y="298" textAnchor="middle" fill={MUTED} fontFamily={MONO} fontSize="12.5">aᵐ × aⁿ = aᵐ⁺ⁿ   ·   aᵐ / aⁿ = aᵐ⁻ⁿ   ·   a⁰ = 1</text>
        </svg>
      );

    case 'algebra-expressions':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="42" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Parts of an Algebraic Expression
          </text>
          <text x="200" y="182" textAnchor="middle" fill={BLUE} fontFamily={MONO} fontSize="64" fontWeight="700">5</text>
          <text x="260" y="182" textAnchor="middle" fill={TEAL} fontFamily={MONO} fontSize="64" fontWeight="700">x</text>
          <text x="330" y="182" textAnchor="middle" fill={SLATE} fontFamily={MONO} fontSize="54" fontWeight="700">+</text>
          <text x="410" y="182" textAnchor="middle" fill={AMBER} fontFamily={MONO} fontSize="64" fontWeight="700">9</text>
          <line x1="200" y1="200" x2="152" y2="256" stroke={BLUE} strokeWidth="2" />
          <text x="148" y="278" textAnchor="middle" fill={BLUE} fontFamily={FONT} fontSize="14" fontWeight="700">Coefficient</text>
          <line x1="260" y1="200" x2="288" y2="256" stroke={TEAL} strokeWidth="2" />
          <text x="288" y="278" textAnchor="middle" fill={TEAL} fontFamily={FONT} fontSize="14" fontWeight="700">Variable</text>
          <line x1="410" y1="200" x2="438" y2="256" stroke={AMBER} strokeWidth="2" />
          <text x="438" y="278" textAnchor="middle" fill={AMBER} fontFamily={FONT} fontSize="14" fontWeight="700">Constant</text>
          <text x="320" y="324" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="13.5" fontWeight="600">
            Distributive property: a(b + c) = ab + ac
          </text>
        </svg>
      );

    case 'euclid-axioms':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full block" role="img" aria-label={MATH_DIAGRAM_CAPTIONS[key]}>
          <rect width="640" height="360" fill={BG} />
          <text x="320" y="40" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="18" fontWeight="700">
            Fundamental Objects in Euclid’s Geometry
          </text>
          <circle cx="120" cy="148" r="7" fill={BLUE} />
          <text x="120" y="182" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Point A</text>
          <text x="120" y="202" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12">Position only</text>

          <line x1="220" y1="148" x2="360" y2="148" stroke={TEAL} strokeWidth="3.5" />
          <circle cx="220" cy="148" r="5" fill={TEAL} />
          <circle cx="360" cy="148" r="5" fill={TEAL} />
          <text x="290" y="182" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Line Segment AB</text>
          <text x="290" y="202" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12">Fixed length</text>

          <line x1="430" y1="148" x2="572" y2="148" stroke={AMBER} strokeWidth="3.5" />
          <circle cx="430" cy="148" r="5" fill={AMBER} />
          <polygon points="580,148 564,140 564,156" fill={AMBER} />
          <text x="502" y="182" textAnchor="middle" fill={SLATE} fontFamily={DISPLAY} fontSize="14" fontWeight="700">Ray PQ</text>
          <text x="502" y="202" textAnchor="middle" fill={MUTED} fontFamily={FONT} fontSize="12">Extends endlessly</text>

          <rect x="86" y="242" width="468" height="72" rx="12" fill={BLUE_SOFT} stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="320" y="274" textAnchor="middle" fill={SLATE} fontFamily={FONT} fontSize="13.5" fontWeight="600">
            Two distinct points determine exactly one unique straight line.
          </text>
          <text x="320" y="296" textAnchor="middle" fill={BLUE} fontFamily={FONT} fontSize="12.5">
            All right angles are equal to one another (Euclid’s Postulate 4).
          </text>
        </svg>
      );

    default:
      return null;
  }
}
