export type MathVisualKey =
  | 'real-numbers'
  | 'euclid-lemma'
  | 'factor-tree'
  | 'decimal-expansions'
  | 'irrational-root2'
  | 'logarithms'
  | 'sets-notation'
  | 'sets-types'
  | 'sets-venn'
  | 'sets-operations'
  | 'polynomial-graphs'
  | 'polynomial-zeroes'
  | 'polynomial-roots-rel'
  | 'polynomial-division'
  | 'linear-pair-graph'
  | 'linear-substitution'
  | 'linear-elimination'
  | 'quadratic-parabola'
  | 'quadratic-factorization'
  | 'quadratic-completing-square'
  | 'quadratic-discriminant'
  | 'ap-sequence'
  | 'ap-sum'
  | 'gp-sequence'
  | 'coordinate-plane'
  | 'distance-formula'
  | 'section-midpoint'
  | 'area-triangle-coord'
  | 'slope-line'
  | 'similar-triangles'
  | 'thales-bpt'
  | 'areas-similar-triangles'
  | 'pythagoras-squares'
  | 'circle-tangent-secant'
  | 'two-tangents-external'
  | 'sector-segment'
  | 'trig-right-triangle'
  | 'trig-identities'
  | 'trig-values-chart'
  | 'trig-elevation'
  | 'trig-depression'
  | 'trig-two-triangles'
  | 'stats-bar-histogram'
  | 'stats-mean'
  | 'stats-mode'
  | 'stats-ogive'
  | 'probability-scale'
  | 'probability-complement'
  | 'probability-dice-cards'
  | 'number-line-basic'
  | 'fractions-bars'
  | 'decimals-place-value'
  | 'angles-types'
  | 'parallel-transversal'
  | 'quadrilaterals-types'
  | 'ratio-proportion'
  | 'perimeter-area-2d'
  | 'square-cube-pattern'
  | 'exponents-powers'
  | 'algebra-expressions'
  | 'euclid-axioms'
  | 'arithmetic-ops';

const TRUE_3D_SOLID_IDS = new Set([
  'cone',
  'cylinder',
  'sphere',
  'hemisphere',
  'cube',
  'cuboid',
  'prism',
  'pyramid',
  'c10-mensuration',
  'c5-3d-shapes-basic',
  'c2-shapes-patterns',
]);

const TRUE_3D_SOLID_MODELS = new Set([
  'cone',
  'cylinder',
  'sphere',
  'hemisphere',
  'cube',
  'cuboid',
  'prism',
  'pyramid',
]);

/**
 * Returns true ONLY for genuinely 3D geometric solid topics/chapters so that
 * Algebra, Real Numbers, Statistics, Probability, Trigonometry, Sets, etc.
 * never show misleading 3D cubes/cones/cylinders.
 */
export function isTrue3DMathTopic(id?: string, modelType?: string): boolean {
  if (!id && !modelType) return false;
  if (id) {
    if (TRUE_3D_SOLID_IDS.has(id)) return true;
    if (id.startsWith('c10-mensuration--')) return true;
  }
  if (modelType && TRUE_3D_SOLID_MODELS.has(modelType)) {
    // Only treat modelType as 3D when the topic ID isn't a non-3D curriculum chapter/subtopic
    if (!id) return true;
    const isNon3DChapter =
      id.startsWith('c10-') ||
      id.startsWith('ap6-') ||
      id.startsWith('ap7-') ||
      id.startsWith('ap8-') ||
      id.startsWith('ap9-') ||
      id.startsWith('c1-') ||
      id.startsWith('c2-') ||
      id.startsWith('c3-') ||
      id.startsWith('c4-') ||
      id.startsWith('c5-');
    if (!isNon3DChapter) return true;
  }
  return false;
}

/**
 * Maps every Mathematics chapter, subtopic, and Class 1-10 topic to a dedicated,
 * mathematically accurate vector diagram key.
 */
export function getMathVisualKey(input: {
  id?: string;
  chapterId?: string;
  title?: string;
  modelType?: string;
}): MathVisualKey {
  const id = (input.id ?? '').toLowerCase();
  const ch = (input.chapterId ?? '').toLowerCase();
  const title = (input.title ?? '').toLowerCase();
  const full = `${id} ${ch} ${title}`;

  // --- Class 10 AP SSC Subtopic exact matches ---
  if (id.includes('euclid-lemma')) return 'euclid-lemma';
  if (id.includes('fundamental-theorem')) return 'factor-tree';
  if (id.includes('rational-decimals')) return 'decimal-expansions';
  if (id.includes('irrational-numbers')) return 'irrational-root2';
  if (id.includes('logarithms')) return 'logarithms';

  if (id.includes('sets--notation')) return 'sets-notation';
  if (id.includes('sets--types-of-sets')) return 'sets-types';
  if (id.includes('sets--venn-diagrams')) return 'sets-venn';
  if (id.includes('sets--set-operations')) return 'sets-operations';

  if (id.includes('zeroes-of-polynomial')) return 'polynomial-zeroes';
  if (id.includes('graphical-meaning')) return 'polynomial-graphs';
  if (id.includes('relations-coefficients')) return 'polynomial-roots-rel';
  if (id.includes('division-algorithm')) return 'polynomial-division';

  if (id.includes('graphical-method')) return 'linear-pair-graph';
  if (id.includes('substitution-method')) return 'linear-substitution';
  if (id.includes('elimination-method')) return 'linear-elimination';
  if (id.includes('reducible-equations')) return 'linear-pair-graph';

  if (id.includes('factorization')) return 'quadratic-factorization';
  if (id.includes('completing-square')) return 'quadratic-completing-square';
  if (id.includes('quadratic-formula')) return 'quadratic-parabola';
  if (id.includes('nature-of-roots')) return 'quadratic-discriminant';

  if (id.includes('ap-nth-term')) return 'ap-sequence';
  if (id.includes('ap-sum')) return 'ap-sum';
  if (id.includes('gp-nth-term')) return 'gp-sequence';

  if (id.includes('distance-formula')) return 'distance-formula';
  if (id.includes('section-midpoint')) return 'section-midpoint';
  if (id.includes('area-triangle')) return 'area-triangle-coord';
  if (id.includes('slope-of-line')) return 'slope-line';

  if (id.includes('thales-bpt')) return 'thales-bpt';
  if (id.includes('similarity-criteria')) return 'similar-triangles';
  if (id.includes('areas-similar')) return 'areas-similar-triangles';
  if (id.includes('pythagoras-theorem')) return 'pythagoras-squares';

  if (id.includes('tangent-perpendicular')) return 'circle-tangent-secant';
  if (id.includes('two-tangents')) return 'two-tangents-external';
  if (id.includes('area-sector-segment')) return 'sector-segment';

  if (id.includes('classical-probability')) return 'probability-scale';
  if (id.includes('complementary-events')) return 'probability-complement';
  if (id.includes('dice-coins-cards')) return 'probability-dice-cards';

  if (id.includes('grouped-mean')) return 'stats-mean';
  if (id.includes('grouped-mode')) return 'stats-mode';
  if (id.includes('grouped-median')) return 'stats-bar-histogram';
  if (id.includes('ogive-curves')) return 'stats-ogive';

  if (id.includes('trig-ratios')) return 'trig-right-triangle';
  if (id.includes('trig-identities')) return 'trig-identities';
  if (id.includes('trig-values')) return 'trig-values-chart';
  if (id.includes('angle-elevation')) return 'trig-elevation';
  if (id.includes('angle-depression')) return 'trig-depression';
  if (id.includes('two-right-triangles')) return 'trig-two-triangles';
  if (id.includes('applications-trigonometry')) return 'trig-elevation';

  // --- Chapter-level & semantic matches (Classes 1-10) ---
  if (full.includes('real-number') || full.includes('real number') || full.includes('number-system') || full.includes('number system')) {
    return 'real-numbers';
  }
  if (full.includes('logarithm')) return 'logarithms';
  if (full.includes('irrational')) return 'irrational-root2';
  if (full.includes('prime') || full.includes('factor') || full.includes('multiple')) return 'factor-tree';
  if (full.includes('decimal') || full.includes('peek beyond the point')) return 'decimals-place-value';
  if (full.includes('fraction')) return 'fractions-bars';
  if (full.includes('venn') || id === 'c10-sets' || title === 'sets') return 'sets-venn';
  if (full.includes('pair-linear') || full.includes('linear equation') || full.includes('linear-two-vars') || full.includes('two variable') || full.includes('ax + by')) return 'linear-pair-graph';
  if (full.includes('polynomial')) return 'polynomial-graphs';
  if (full.includes('quadratic')) return 'quadratic-parabola';
  if (full.includes('geometric progression') || full.includes('gp')) return 'gp-sequence';
  if (full.includes('progression') || full.includes('arithmetic sequence') || full.includes('pattern')) return 'ap-sequence';
  if (full.includes('coordinate') || full.includes('cartesian')) return 'coordinate-plane';
  if (full.includes('pythagor')) return 'pythagoras-squares';
  if (full.includes('similar') || full.includes('triangle')) return 'similar-triangles';
  if (full.includes('tangent') || full.includes('secant')) return 'circle-tangent-secant';
  if (full.includes('sector') || full.includes('segment')) return 'sector-segment';
  if (full.includes('circle') || full.includes('radius') || full.includes('diameter')) return 'circle-tangent-secant';
  if (full.includes('elevation') || full.includes('depression') || full.includes('applications of trig')) return 'trig-elevation';
  if (full.includes('trigonometr') || full.includes('sin') || full.includes('cos')) return 'trig-right-triangle';
  if (full.includes('ogive') || full.includes('cumulative')) return 'stats-ogive';
  if (full.includes('statistic') || full.includes('data handling') || full.includes('data-handling') || full.includes('tally') || full.includes('histogram') || full.includes('bar graph') || full.includes('mean')) {
    return 'stats-bar-histogram';
  }
  if (full.includes('probabilit') || full.includes('dice') || full.includes('coin')) return 'probability-dice-cards';
  if (full.includes('parallel') || full.includes('transversal')) return 'parallel-transversal';
  if (full.includes('quadrilateral') || full.includes('rectangle') || full.includes('square')) return 'quadrilaterals-types';
  if (full.includes('angle') || full.includes('lines and angles') || full.includes('symmetry')) return 'angles-types';
  if (full.includes('euclid')) return 'euclid-axioms';
  if (full.includes('square and a cube') || full.includes('square root') || full.includes('cube root')) return 'square-cube-pattern';
  if (full.includes('power play') || full.includes('exponent')) return 'exponents-powers';
  if (full.includes('proportional') || full.includes('ratio')) return 'ratio-proportion';
  if (full.includes('perimeter') || full.includes('area')) return 'perimeter-area-2d';
  if (full.includes('distribute') || full.includes('letter-number') || full.includes('expression') || full.includes('algebra')) {
    return 'algebra-expressions';
  }
  if (full.includes('addition') || full.includes('subtraction') || full.includes('multiplication') || full.includes('division')) {
    return 'arithmetic-ops';
  }

  return 'number-line-basic';
}
