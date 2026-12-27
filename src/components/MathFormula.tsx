import { useMemo } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  expression: string;
  display?: boolean;
  className?: string;
}

const KNOWN_LATEX_MAP: Record<string, string> = {
  'a = bq + r (0 ≤ r < b)': 'a = bq + r \\quad (0 \\le r < b)',
  'HCF(a,b) × LCM(a,b) = a × b': '\\operatorname{HCF}(a,b) \\times \\operatorname{LCM}(a,b) = a \\times b',
  'q = 2ⁿ × 5ᵐ → Terminating': 'q = 2^n \\times 5^m \\implies \\text{Terminating decimal}',
  'log(xy) = log x + log y · log(xⁿ) = n log x': '\\log(xy) = \\log x + \\log y \\qquad \\log(x^n) = n \\log x',
  'Subsets count = 2ⁿ': '\\text{Number of subsets} = 2^n',
  'n(A∪B) = n(A) + n(B) − n(A∩B)': 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
  'a₁/a₂ ≠ b₁/b₂ → Intersecting': '\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2} \\implies \\text{Intersecting lines (unique solution)}',
  'α + β = −b/a · αβ = c/a': '\\alpha + \\beta = -\\frac{b}{a} \\qquad \\alpha\\beta = \\frac{c}{a}',
  'p(x) = g(x)q(x) + r(x)': 'p(x) = g(x)\\,q(x) + r(x)',
  'x = (−b ± √(b² − 4ac)) / 2a': 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
  'D = b² − 4ac': 'D = b^2 - 4ac',
  'aₙ = a + (n − 1)d': 'a_n = a + (n - 1)d',
  'Sₙ = (n/2)[2a + (n − 1)d]': 'S_n = \\frac{n}{2}\\bigl[2a + (n - 1)d\\bigr]',
  'aₙ = a · rⁿ⁻¹': 'a_n = a \\cdot r^{n-1}',
  'd = √[(x₂ − x₁)² + (y₂ − y₁)²]': 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
  'M = ((x₁+x₂)/2 , (y₁+y₂)/2)': 'M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)',
  'A = ½ |x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|': 'A = \\frac{1}{2}\\bigl|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\bigr|',
  'm = (y₂ − y₁) / (x₂ − x₁)': 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
  'AD / DB = AE / EC': '\\frac{AD}{DB} = \\frac{AE}{EC}',
  'Ar(Δ₁)/Ar(Δ₂) = (AB/DE)²': '\\frac{\\operatorname{Ar}(\\triangle_1)}{\\operatorname{Ar}(\\triangle_2)} = \\left(\\frac{AB}{DE}\\right)^2',
  'AC² = AB² + BC²': 'AC^2 = AB^2 + BC^2',
  'Cone CSA = πrl · Cyl CSA = 2πrh · Hemi TSA = 3πr²': '\\text{Cone CSA} = \\pi r l \\quad\\cdot\\quad \\text{Cyl CSA} = 2\\pi r h \\quad\\cdot\\quad \\text{Hemi TSA} = 3\\pi r^2',
  'V_cone = ⅓πr²h · V_sphere = ⁴⁄₃πr³': 'V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h \\qquad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3',
  'Volume before = Volume after': '\\text{Volume before recasting} = \\text{Volume after recasting}',
  'PT = √(OP² − r²)': 'PT = \\sqrt{OP^2 - r^2}',
  'PA = PB': 'PA = PB',
  'Sector = (θ/360°) × πr²': '\\text{Area of Sector} = \\frac{\\theta}{360^\\circ} \\times \\pi r^2',
  'P(E) = Favorable / Total': 'P(E) = \\frac{\\text{Number of favourable outcomes}}{\\text{Total number of outcomes}}',
  'P(E) + P(Ē) = 1': 'P(E) + P(\\overline{E}) = 1',
  'x̄ = Σfᵢxᵢ / Σfᵢ': '\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}',
  'Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h': '\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h',
  'Median = l + [(n/2 − cf)/f] × h': '\\text{Median} = l + \\left(\\frac{\\frac{n}{2} - cf}{f}\\right) \\times h',
  'sin θ = Opp/Hyp · cos θ = Adj/Hyp · tan θ = Opp/Adj': '\\sin\\theta = \\frac{\\text{Opp}}{\\text{Hyp}} \\qquad \\cos\\theta = \\frac{\\text{Adj}}{\\text{Hyp}} \\qquad \\tan\\theta = \\frac{\\text{Opp}}{\\text{Adj}}',
  'sin²θ + cos²θ = 1 · 1 + tan²θ = sec²θ · 1 + cot²θ = cosec²θ': '\\sin^2\\theta + \\cos^2\\theta = 1 \\qquad 1 + \\tan^2\\theta = \\sec^2\\theta \\qquad 1 + \\cot^2\\theta = \\csc^2\\theta',
  'sin 30°=1/2 · sin 45°=1/√2 · sin 60°=√3/2': '\\sin 30^\\circ = \\frac{1}{2} \\qquad \\sin 45^\\circ = \\frac{1}{\\sqrt{2}} \\qquad \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}',
  'Height = Distance × tan θ': '\\text{Height} = \\text{Distance} \\times \\tan\\theta',
  'tan θ = Height / Horizontal Distance': '\\tan\\theta = \\frac{\\text{Height}}{\\text{Horizontal Distance}}',
  'V = (1/3)πr²h': 'V = \\frac{1}{3}\\pi r^2 h',
  'V = ⅓πr²h': 'V = \\frac{1}{3}\\pi r^2 h',
  'V = (4/3)πr³': 'V = \\frac{4}{3}\\pi r^3',
  'V = ⁴⁄₃πr³': 'V = \\frac{4}{3}\\pi r^3',
  'V = πr²h': 'V = \\pi r^2 h',
  'TSA = πr(r + l)': '\\text{TSA} = \\pi r(r + l)',
  'CSA = πrl': '\\text{CSA} = \\pi r l',
  'l = √(r² + h²)': 'l = \\sqrt{r^2 + h^2}',
  'SA = 4πr²': '\\text{SA} = 4\\pi r^2',
  'CSA = 2πrh': '\\text{CSA} = 2\\pi r h',
  'TSA = 2πr(r + h)': '\\text{TSA} = 2\\pi r(r + h)',
  'V = a³': 'V = a^3',
  'SA = 6a²': '\\text{SA} = 6a^2',
  'V = l × b × h': 'V = l \\times b \\times h',
  'TSA = 2(lb + bh + hl)': '\\text{TSA} = 2(lb + bh + hl)',
  'A = ½ × b × h': 'A = \\frac{1}{2} \\times b \\times h',
  'A = (1/2) × b × h': 'A = \\frac{1}{2} \\times b \\times h',
  'A = πr²': 'A = \\pi r^2',
  'C = 2πr': 'C = 2\\pi r',
  'A = l × b': 'A = l \\times b',
  'P = 2(l + b)': 'P = 2(l + b)',
  'A = s²': 'A = s^2',
  'P = 4s': 'P = 4s',
  'V = (1/3) × B × h': 'V = \\frac{1}{3} B h',
  'V = B × h': 'V = B h',
  // Additional Class 1–10 syllabus formulas (exact & normalized)
  'Difference = Total − Taken Away': '\\text{Difference} = \\text{Total} - \\text{Taken Away}',
  'Product = Groups × Items in Each Group': '\\text{Product} = \\text{Groups} \\times \\text{Items per Group}',
  'Total = Rows × Columns': '\\text{Total} = \\text{Rows} \\times \\text{Columns}',
  'Dividend = Divisor × Quotient + Remainder': '\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}',
  'Area = length × breadth': '\\text{Area} = \\text{length} \\times \\text{breadth}',
  '1/2 = 0.5 · 3/4 = 0.75': '\\frac{1}{2} = 0.5 \\qquad \\frac{3}{4} = 0.75',
  'Volume = l × b × h': '\\text{Volume} = l \\times b \\times h',
  'd = 2 × r': 'd = 2r',
  'aₙ = a₁ + (n − 1) × d': 'a_n = a_1 + (n - 1) \\times d',
  'Sₙ = n² · Tₙ = n(n + 1) / 2': 'S_n = n^2 \\qquad T_n = \\frac{n(n + 1)}{2}',
  'Sides = n (n ≥ 3)': '\\text{Sides} = n \\quad (n \\ge 3)',
  'Right = 90° · Straight = 180° · Full = 360°': '\\text{Right} = 90^\\circ \\quad\\cdot\\quad \\text{Straight} = 180^\\circ \\quad\\cdot\\quad \\text{Full} = 360^\\circ',
  'Total angle around a point = 360°': '\\text{Total angle around a point} = 360^\\circ',
  'Reverse(AB) = BA': '\\text{Reverse}(AB) = BA',
  'Frequency = (Groups of 5 × 5) + Remainder': '\\text{Frequency} = (\\text{Groups of } 5 \\times 5) + \\text{Remainder}',
  'Total = Number of Symbols × Key Value': '\\text{Total} = \\text{Number of Symbols} \\times \\text{Key Value}',
  'Number = Factor × Quotient (remainder = 0)': '\\text{Number} = \\text{Factor} \\times \\text{Quotient} \\quad (r = 0)',
  'Every composite number = unique product of primes': '\\text{Composite number} = \\text{unique product of primes}',
  '1 Crore = 100 Lakhs = 10 Millions': '1\\text{ Crore} = 100\\text{ Lakhs} = 10\\text{ Millions}',
  '0.1 = 1/10 · 0.01 = 1/100 · 0.001 = 1/1000': '0.1 = \\frac{1}{10} \\qquad 0.01 = \\frac{1}{100} \\qquad 0.001 = \\frac{1}{1000}',
  'Linear Pair: ∠a + ∠b = 180° · Parallel: ∠1 = ∠5': '\\text{Linear Pair: } \\angle a + \\angle b = 180^\\circ \\qquad \\text{Parallel: } \\angle 1 = \\angle 5',
  '2k (even) · 2k + 1 (odd)': '2k\\text{ (even)} \\qquad 2k + 1\\text{ (odd)}',
  '∠A + ∠B + ∠C = 180° · a + b > c': '\\angle A + \\angle B + \\angle C = 180^\\circ \\qquad a + b > c',
  'Area = s² · s = √Area · 1 + 3 + … + (2n−1) = n²': '\\text{Area} = s^2 \\qquad s = \\sqrt{\\text{Area}} \\qquad 1 + 3 + \\cdots + (2n - 1) = n^2',
  'Volume = s³ · s = ∛Volume': '\\text{Volume} = s^3 \\qquad s = \\sqrt[3]{\\text{Volume}}',
  'aᵐ × aⁿ = aᵐ⁺ⁿ · aᵐ ÷ aⁿ = aᵐ⁻ⁿ · (aᵐ)ⁿ = aᵐⁿ': 'a^m \\times a^n = a^{m+n} \\qquad a^m \\div a^n = a^{m-n} \\qquad (a^m)^n = a^{mn}',
  '345 = 3×10² + 4×10¹ + 5×10⁰': '345 = 3 \\times 10^2 + 4 \\times 10^1 + 5 \\times 10^0',
  '(a + b)² = a² + 2ab + b² · a² − b² = (a + b)(a − b)': '(a + b)^2 = a^2 + 2ab + b^2 \\qquad a^2 - b^2 = (a + b)(a - b)',
  'x₁ / y₁ = x₂ / y₂ = k': '\\frac{x_1}{y_1} = \\frac{x_2}{y_2} = k',
  'aᵐ · aⁿ = aᵐ⁺ⁿ · (1/√a) = √a / a': 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a}',
  'Point = (Abscissa x , Ordinate y)': '\\text{Point} = (x,\\; y) = (\\text{Abscissa},\\; \\text{Ordinate})',
  'ax + by + c = 0 (a, b not both 0)': 'ax + by + c = 0 \\quad (a, b \\text{ not both } 0)',
  'If A = B and B = C, then A = C': '\\text{If } A = B \\text{ and } B = C,\\text{ then } A = C',
  '∠a + ∠b = 180° (co-interior angles on ∥ lines)': '\\angle a + \\angle b = 180^\\circ \\quad (\\text{co-interior angles on } \\parallel \\text{ lines})',
  'HCF(a, b) × LCM(a, b) = a × b': '\\operatorname{HCF}(a, b) \\times \\operatorname{LCM}(a, b) = a \\times b',
  'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)': 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
  'Total subsets = 2ⁿ': '\\text{Total subsets} = 2^n',
  'a₁x + b₁y + c₁ = 0 , a₂x + b₂y + c₂ = 0': 'a_1 x + b_1 y + c_1 = 0, \\quad a_2 x + b_2 y + c_2 = 0',
  'a₁ / a₂ ≠ b₁ / b₂': '\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}',
  'Sₙ = (n / 2)(a + l)': 'S_n = \\frac{n}{2}(a + l)',
  'Area(ΔABC) / Area(ΔDEF) = (AB / DE)²': '\\frac{\\operatorname{Area}(\\triangle ABC)}{\\operatorname{Area}(\\triangle DEF)} = \\left(\\frac{AB}{DE}\\right)^2',
  'CSA = πrl · V = ⅓πr²h': '\\text{CSA} = \\pi r l \\qquad V = \\frac{1}{3}\\pi r^2 h',
  'CSA = 2πrh · V = πr²h': '\\text{CSA} = 2\\pi r h \\qquad V = \\pi r^2 h',
  'CSA = 2πr² · TSA = 3πr² · V = ⅔πr³': '\\text{CSA} = 2\\pi r^2 \\qquad \\text{TSA} = 3\\pi r^2 \\qquad V = \\frac{2}{3}\\pi r^3',
  'A = (θ / 360°) × πr²': 'A = \\frac{\\theta}{360^\\circ} \\times \\pi r^2',
  'P(Ē) = 1 − P(E)': 'P(\\overline{E}) = 1 - P(E)',
  'x̄ = (Σ fᵢxᵢ) / (Σ fᵢ)': '\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}',
  'l + [(n/2 − cf) / f] × h': 'l + \\left(\\frac{\\frac{n}{2} - cf}{f}\\right) \\times h',
  'l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h': 'l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h',
  '1 + tan²θ = sec²θ · 1 + cot²θ = cosec²θ': '1 + \\tan^2\\theta = \\sec^2\\theta \\qquad 1 + \\cot^2\\theta = \\csc^2\\theta',
  'Volume = 1/3 × π × r² × h': '\\text{Volume} = \\frac{1}{3} \\pi r^2 h',
  'Volume = π × r² × h': '\\text{Volume} = \\pi r^2 h',
  'Volume = 4/3 × π × r³': '\\text{Volume} = \\frac{4}{3} \\pi r^3',
  'Volume = a³': '\\text{Volume} = a^3',
  'Area = 1/2 × b × h': '\\text{Area} = \\frac{1}{2} b h',
  'Area = l × b': '\\text{Area} = l \\times b',
  'Perimeter = 2 × (l + b)': '\\text{Perimeter} = 2(l + b)',
  'Area = s²': '\\text{Area} = s^2',
  'Perimeter = 4 × s': '\\text{Perimeter} = 4s',
  'Area = π × r²': '\\text{Area} = \\pi r^2',
  'Volume = 1/3 × Base Area × h': '\\text{Volume} = \\frac{1}{3} \\times \\text{Base Area} \\times h',
  'Volume = Base Area × Length': '\\text{Volume} = \\text{Base Area} \\times \\text{Length}',
  'TSA = 2 × (Base Area) + (Perimeter × Length)': '\\text{TSA} = 2(\\text{Base Area}) + (\\text{Perimeter} \\times \\text{Length})',
  'CSA = π × r × l': '\\text{CSA} = \\pi r l',
  'TSA = π × r × (r + l)': '\\text{TSA} = \\pi r(r + l)',
  'TSA = 2 × π × r × (r + h)': '\\text{TSA} = 2\\pi r(r + h)',
  'SA = 4 × π × r²': '\\text{SA} = 4\\pi r^2',
  'TSA = 6 × a²': '\\text{TSA} = 6a^2',
  'TSA = 2 × (lb + bh + hl)': '\\text{TSA} = 2(lb + bh + hl)',
  'TSA = s² + 2 × s × l': '\\text{TSA} = s^2 + 2sl',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  'ⁿ': 'n',
  'ᵐ': 'm',
  '⁻': '-',
  '⁺': '+',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  'ₙ': 'n',
  'ᵢ': 'i',
};

function convertUnicodeToLatex(input: string): string {
  const trimmed = input.trim().replace(/\s+/g, ' ');
  if (!trimmed) return '';

  // Direct exact match for known curriculum formulas
  if (KNOWN_LATEX_MAP[trimmed]) {
    return KNOWN_LATEX_MAP[trimmed];
  }

  // Already contains explicit LaTeX commands
  if (/\\(frac|sqrt|times|cdot|pi|theta|alpha|beta|sum|bar|overline|left|right|le|ge|ne|cup|cap|triangle|operatorname|text)\b/.test(trimmed)) {
    return trimmed;
  }

  let out = trimmed;

  // Replace common compound Unicode fractions
  out = out
    .replace(/⁴⁄₃/g, '\\frac{4}{3}')
    .replace(/⅔/g, '\\frac{2}{3}')
    .replace(/⅓/g, '\\frac{1}{3}')
    .replace(/½/g, '\\frac{1}{2}')
    .replace(/¼/g, '\\frac{1}{4}')
    .replace(/¾/g, '\\frac{3}{4}');

  // Replace cube roots ∛(...) and ∛x
  out = out.replace(/∛\(([^()]+)\)/g, '\\sqrt[3]{$1}');
  out = out.replace(/∛([0-9a-zA-Z]+)/g, '\\sqrt[3]{$1}');

  // Replace √(...) with \sqrt{...} and √x with \sqrt{x}
  out = out.replace(/√\(([^()]+)\)/g, '\\sqrt{$1}');
  out = out.replace(/√\[([^\[\]]+)\]/g, '\\sqrt{$1}');
  out = out.replace(/√([0-9a-zA-Z]+)/g, '\\sqrt{$1}');

  // Replace superscript runs
  out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵐ⁻⁺]+/g, (seq) => {
    const conv = [...seq].map((ch) => SUPERSCRIPT_MAP[ch] ?? ch).join('');
    return `^{${conv}}`;
  });

  // Replace subscript runs
  out = out.replace(/[₀₁₂₃₄₅₆₇₈₉ₙᵢ]+/g, (seq) => {
    const conv = [...seq].map((ch) => SUBSCRIPT_MAP[ch] ?? ch).join('');
    return `_{${conv}}`;
  });

  // Replace common mathematical symbols
  out = out
    .replace(/x̄/g, '\\bar{x}')
    .replace(/Ē/g, '\\overline{E}')
    .replace(/Σ/g, '\\sum ')
    .replace(/Δ/g, '\\triangle ')
    .replace(/π/g, '\\pi ')
    .replace(/θ/g, '\\theta ')
    .replace(/α/g, '\\alpha ')
    .replace(/β/g, '\\beta ')
    .replace(/∠/g, '\\angle ')
    .replace(/∥/g, '\\parallel ')
    .replace(/…/g, '\\cdots ')
    .replace(/×/g, '\\times ')
    .replace(/÷/g, '\\div ')
    .replace(/±/g, '\\pm ')
    .replace(/−/g, '-')
    .replace(/≤/g, '\\le ')
    .replace(/≥/g, '\\ge ')
    .replace(/≠/g, '\\ne ')
    .replace(/≈/g, '\\approx ')
    .replace(/→/g, '\\implies ')
    .replace(/∪/g, '\\cup ')
    .replace(/∩/g, '\\cap ')
    .replace(/°/g, '^\\circ ')
    .replace(/·/g, '\\quad\\cdot\\quad ');

  // Convert simple token/token fractions when safe (e.g. 1/2, (a+b)/2, b/a)
  out = out.replace(/(\b[0-9a-zA-Z]+\b)\s*\/\s*(\b[0-9a-zA-Z]+\b)/g, (m, a: string, b: string) => {
    if (m.includes('\\')) return m;
    return `\\frac{${a}}{${b}}`;
  });

  return out;
}

/**
 * Renders mathematical formulas cleanly using KaTeX with proper fractions,
 * square roots, exponents, subscripts, Greek letters, and safe horizontal scroll
 * so long equations never clip or overlap surrounding text.
 */
export function MathFormula({
  expression,
  display = true,
  className = '',
}: MathFormulaProps) {
  const html = useMemo(() => {
    const tex = convertUnicodeToLatex(expression);
    if (!tex) return null;
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        output: 'html',
      });
    } catch {
      return null;
    }
  }, [expression, display]);

  if (!html) {
    return (
      <span className={`edu-formula ${className}`}>{expression}</span>
    );
  }

  if (display) {
    return (
      <div
        className={`edu-katex-display edu-scroll ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`edu-katex-inline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
