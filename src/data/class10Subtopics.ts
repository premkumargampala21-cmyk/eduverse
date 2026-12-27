import type { SubjectId } from './types';

export type SubtopicVisualKind =
  | 'photo'
  | 'illustration'
  | 'process-flow'
  | 'labeled-parts'
  | 'concept-grid'
  | 'formula-card'
  | 'timeline'
  | 'comparison'
  | 'trig-triangle'
  | 'ray-diagram'
  | 'circuit-diagram'
  | 'model-3d';

export interface SubtopicVisual {
  kind: SubtopicVisualKind;
  caption: string;
  src?: string;
  alt?: string;
  illustrationKind?: string;
  modelType?: string;
}

export interface SubtopicSpec {
  id: string;
  chapterId: string;
  subject: SubjectId;
  title: string;
  introduction: string;
  definition: string;
  steps: string[];
  keyConcepts: Array<{ name: string; detail: string }>;
  howItWorks: string;
  examples: string[];
  examPoints: string[];
  shortSummary: string;
  formula?: string;
  primaryImage?: string;
  primaryIllustration?: string;
  modelType?: string;
  visuals: SubtopicVisual[];
}

const IMG = {
  digestive: '/src/assets/images/sci_digestive_system_1798348325262.jpg',
  lungs: '/src/assets/images/sci_human_lungs_1798348325112.jpg',
  lungsBronchi: '/src/assets/images/lungs_bronchi_alveoli_1798354263114.jpg',
  lungsGasExchange: '/src/assets/images/lungs_gas_exchange_1798354262733.jpg',
  heart: '/src/assets/images/sci_human_heart_1798348323611.jpg',
  heartCutaway: '/src/assets/images/heart_chambers_cutaway_1798354261353.jpg',
  heartCirculation: '/src/assets/images/heart_blood_circulation_1798354261899.jpg',
  excretion: '/src/assets/images/c10_excretion_system_1798351022772.jpg',
  nephron: '/src/assets/images/c10_sub_nephron_kidney_1798351800876.jpg',
  brain: '/src/assets/images/sci_human_brain_1798349751006.jpg',
  nervous: '/src/assets/images/sci_nervous_system_1798349750396.jpg',
  reproduction: '/src/assets/images/c10_reproduction_flower_1798351024559.jpg',
  heredity: '/src/assets/images/c10_heredity_dna_1798351024655.jpg',
  ecosystem: '/src/assets/images/c10_ecosystem_1798351023907.jpg',
  leaf: '/src/assets/images/c10_sub_leaf_photosynthesis_1798351798750.jpg',
  mirrors: '/src/assets/images/c10_sub_spherical_mirrors_1798351800581.jpg',
  lightPlane: '/src/assets/images/light_reflection_plane_1798354262279.jpg',
  lightNormal: '/src/assets/images/light_incident_normal_1798354300640.jpg',
  eye: '/src/assets/images/ap10_human_eye_1798346518232.jpg',
  motor: '/src/assets/images/c10_sub_electric_motor_1798351801993.jpg',
  periodicTable: '/src/assets/images/c10_periodic_table_1798351026550.jpg',
  carbon: '/src/assets/images/c10_carbon_compounds_1798351028058.jpg',
  chemReactions: '/src/assets/images/ap10_chemical_reactions_1798346520005.jpg',
  acidsBases: '/src/assets/images/ap10_acids_bases_salts_1798346520135.jpg',
  freedom: '/src/assets/images/ap10_indian_freedom_1798346518461.jpg',
  dandi: '/src/assets/images/c10_sub_dandi_march_1798351802296.jpg',
  mauryaMap: '/src/assets/images/maurya_empire_map_1798354301839.jpg',
  mauryaPillar: '/src/assets/images/maurya_ashoka_pillar_1798354301321.jpg',
  coneNet: '/src/assets/images/cone_net_curved_surface_1798354301099.jpg',
  volcano: '/src/assets/images/soc_volcano_1798349751722.jpg',
  tectonics: '/src/assets/images/soc_plate_tectonics_1798349752333.jpg',
  earth: '/src/assets/images/soc_earth_structure_1798349750726.jpg',
  continents: '/src/assets/images/soc_continents_1798349751324.jpg',
  trigLighthouse: '/src/assets/images/c10_sub_trig_elevation_1798351802539.jpg',
  electricCircuit: '/src/assets/images/electric_circuit_lab_1798363321982.jpg',
  naturalCalamities: '/src/assets/images/natural_calamities_edu_1798362979345.jpg',
  revolt1857: '/src/assets/images/revolt_1857_edu_1798362980047.jpg',
  indiaResources: '/src/assets/images/india_resources_map_1798390347343.jpg',
  indiaNeighbours: '/src/assets/images/india_neighbours_map_1798390347172.jpg',
  indianFederal: '/src/assets/images/indian_federal_system_1798390347542.jpg',
  transportIndia: '/src/assets/images/transport_india_edu_1798390348143.jpg',
  specialIndustries: '/src/assets/images/special_industries_edu_1798390348394.jpg',
  xylemPhloem: '/src/assets/images/xylem_phloem_plant_1798390348454.jpg',
} as const;

type SeedSubtopic = {
  slug: string;
  title: string;
  definition: string;
  steps?: string[];
  concepts?: Array<[string, string]>;
  example: string;
  examPoint: string;
  formula?: string;
  photo?: string;
  illustration?: string;
  diagramType?: SubtopicVisualKind;
  extraVisuals?: SubtopicVisual[];
};

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function buildSubtopics(
  chapterId: string,
  subject: SubjectId,
  chapterTitle: string,
  defaultPhoto: string | undefined,
  defaultIllustration: string | undefined,
  defaultModel: string | undefined,
  seeds: SeedSubtopic[]
): SubtopicSpec[] {
  return seeds.map((s) => {
    const id = `${chapterId}--${s.slug || slugify(s.title)}`;
    const primaryPhoto = s.photo ?? defaultPhoto;
    const primaryIll = s.illustration ?? (!primaryPhoto ? defaultIllustration : undefined);
    const keyConcepts = (s.concepts ?? [
      [s.title, s.definition],
      ['Board Focus', s.examPoint],
      ['Application', s.example],
    ]).map(([name, detail]) => ({ name, detail }));

    const steps = s.steps ?? [
      `Understand the core idea of ${s.title} in ${chapterTitle}.`,
      s.definition,
      `Connect it with the example: ${s.example}`,
      `Remember for exams: ${s.examPoint}`,
    ];

    const visuals: SubtopicVisual[] = [];

    // Slot 1: Dedicated photo, illustration, or 3D model
    if (subject === 'mathematics' && defaultModel) {
      visuals.push({
        kind: 'model-3d',
        caption: `Interactive 3D View — ${s.title}`,
        modelType: defaultModel,
      });
    } else if (primaryPhoto) {
      visuals.push({
        kind: 'photo',
        caption: `${s.title} — Educational Visual`,
        src: primaryPhoto,
        alt: `${s.title} diagram for Class 10 ${chapterTitle}`,
      });
    } else if (primaryIll) {
      visuals.push({
        kind: 'illustration',
        caption: `${s.title} — Illustrated Diagram`,
        illustrationKind: primaryIll,
        alt: `${s.title} illustration`,
      });
    }

    // Slot 2 & 3: Use dedicated extraVisuals when defined (guaranteed unique photos), otherwise distinct non-duplicate aspect visuals
    if (s.extraVisuals && s.extraVisuals.length > 0) {
      visuals.push(...s.extraVisuals);
    } else {
      const slot2Kind: SubtopicVisualKind =
        s.diagramType && s.diagramType !== 'process-flow' && s.diagramType !== 'formula-card'
          ? s.diagramType
          : subject === 'physical-science' && chapterId.includes('light')
            ? 'ray-diagram'
            : subject === 'social-studies' && (chapterId.includes('struggle') || chapterId.includes('freedom'))
              ? 'timeline'
              : 'labeled-parts';

      visuals.push({
        kind: slot2Kind,
        caption: `${s.title} — Key Parts & Visual Breakdown`,
      });

      if (subject === 'mathematics' && s.photo) {
        visuals.push({
          kind: 'photo',
          caption: `${s.title} — Real-World Visual`,
          src: s.photo,
          alt: s.title,
        });
      } else {
        const slot3Kind: SubtopicVisualKind =
          slot2Kind === 'concept-grid' ? 'labeled-parts' : 'concept-grid';
        visuals.push({
          kind: slot3Kind,
          caption: `${s.title} — Concepts Overview`,
        });
      }
    }

    return {
      id,
      chapterId,
      subject,
      title: s.title,
      introduction: `In AP SSC Class 10 ${chapterTitle}, "${s.title}" is an essential concept that helps you understand how the topic applies in textbook problems and real life.`,
      definition: s.definition,
      steps,
      keyConcepts,
      howItWorks: `${s.definition} Following these steps makes it easy to analyze questions clearly: ${steps.slice(0, 3).join(' ')}`,
      examples: [s.example],
      examPoints: [
        s.examPoint,
        `Practice drawing or explaining the key diagram for ${s.title} clearly in exams.`,
        s.formula ? `Memorize and apply the key formula: ${s.formula}.` : `Write neat, point-wise answers covering ${keyConcepts[0]?.name ?? s.title}.`,
      ],
      shortSummary: `${s.title}: ${s.definition}`,
      formula: s.formula,
      primaryImage: primaryPhoto,
      primaryIllustration: primaryIll,
      modelType: defaultModel,
      visuals,
    };
  });
}

export const CLASS_10_SUBTOPICS: Record<string, SubtopicSpec[]> = {
  // ======================= MATHEMATICS (14 Chapters) =======================
  'c10-real-numbers': buildSubtopics('c10-real-numbers', 'mathematics', 'Real Numbers', undefined, undefined, 'cube', [
    { slug: 'euclid-lemma', title: "Euclid's Division Lemma & Algorithm", definition: 'For any positive integers a and b, there exist unique integers q and r such that a = bq + r, with 0 ≤ r < b.', formula: 'a = bq + r (0 ≤ r < b)', example: 'HCF(48, 18): 48 = 18×2 + 12; 18 = 12×1 + 6; 12 = 6×2 + 0 → HCF = 6.', examPoint: 'Always stop when the remainder becomes 0; the last non-zero divisor is the HCF.' },
    { slug: 'fundamental-theorem', title: 'Fundamental Theorem of Arithmetic', definition: 'Every composite number can be expressed uniquely as a product of prime factors, ignoring order.', formula: 'HCF(a,b) × LCM(a,b) = a × b', example: '60 = 2² × 3 × 5; HCF(12, 18) = 6, LCM(12, 18) = 36, and 6×36 = 12×18 = 216.', examPoint: 'Use prime factorization to prove numbers like 6ⁿ cannot end with digit 0.' },
    { slug: 'rational-decimals', title: 'Rational Numbers & Decimal Expansions', definition: 'A fraction p/q in lowest terms terminates only if prime factors of q are strictly powers of 2 and/or 5.', formula: 'q = 2ⁿ × 5ᵐ → Terminating', example: '3/8 = 3/2³ = 0.375 terminates; 1/3 = 0.333... is non-terminating repeating.', examPoint: 'Check denominator factorization first after reducing p/q to simplest form.' },
    { slug: 'irrational-numbers', title: 'Proving Irrational Numbers', definition: 'Irrational numbers cannot be written as p/q with integers p, q (q ≠ 0) and have non-repeating infinite decimals.', example: 'Prove √2 is irrational by assuming √2 = p/q in lowest terms and reaching a contradiction.', examPoint: 'Remember proof by contradiction is a frequent 4-mark AP SSC question.' },
    { slug: 'logarithms', title: 'Logarithms & Their Properties', definition: 'Logarithm answers "what power of base a gives N?" Written logₐN = x means aˣ = N.', formula: 'log(xy) = log x + log y · log(xⁿ) = n log x', example: 'log₂ 8 = 3 because 2³ = 8.', examPoint: 'Base must be positive and not equal to 1; logₐ 1 = 0 always.' },
  ]),
  'c10-sets': buildSubtopics('c10-sets', 'mathematics', 'Sets', undefined, undefined, 'circle', [
    { slug: 'notation', title: 'Roster Form & Set-Builder Form', definition: 'Roster form lists distinct elements inside braces { }, while set-builder form writes a rule describing them.', example: '{2, 4, 6, 8} = {x : x is an even natural number < 10}.', examPoint: 'Never repeat elements inside a set; order does not change the set.' },
    { slug: 'types-of-sets', title: 'Types of Sets (Empty, Finite, Infinite, Equal)', definition: 'Sets are classified by the number of elements they contain: empty (∅), finite, infinite, and equal sets.', formula: 'Subsets count = 2ⁿ', example: 'A = {x ∈ N : x < 1} is empty (∅); {a, b} has 2² = 4 subsets.', examPoint: 'The empty set ∅ is a subset of every set.' },
    { slug: 'venn-diagrams', title: 'Venn Diagrams & Subsets', definition: 'Venn diagrams use closed circles inside a universal rectangle U to visualize relationships between sets.', example: 'If A ⊂ B, the entire circle of A sits neatly inside circle B.', examPoint: 'Label the universal set U outside the rectangle in every diagram.' },
    { slug: 'set-operations', title: 'Union, Intersection & Difference', definition: 'Union (A ∪ B) collects all elements in A or B; intersection (A ∩ B) takes common elements; A − B removes B’s elements from A.', formula: 'n(A∪B) = n(A) + n(B) − n(A∩B)', example: 'A = {1,2,3}, B = {3,4} → A∪B = {1,2,3,4}, A∩B = {3}, A−B = {1,2}.', examPoint: 'A − B and B − A are generally not equal.' },
  ]),
  'c10-pair-linear-equations': buildSubtopics('c10-pair-linear-equations', 'mathematics', 'Pair of Linear Equations', undefined, undefined, 'rectangle', [
    { slug: 'graphical-method', title: 'Graphical Method & Nature of Lines', definition: 'Two linear equations represent two straight lines whose intersection point gives their common solution.', formula: 'a₁/a₂ ≠ b₁/b₂ → Intersecting', example: 'x + y = 6 and x − y = 2 intersect cleanly at (4, 2).', examPoint: 'Parallel lines give no solution (inconsistent); coincident lines give infinite solutions.' },
    { slug: 'substitution-method', title: 'Substitution Method', definition: 'Express one variable in terms of the other from one equation and substitute into the second equation.', example: 'From x − y = 2, put x = y + 2 into x + y = 8 → 2y + 2 = 8 → y = 3, x = 5.', examPoint: 'Always substitute the found value back to verify both original equations.' },
    { slug: 'elimination-method', title: 'Elimination Method', definition: 'Make coefficients of one variable equal and add/subtract the equations to eliminate that variable.', example: 'Add (2x + y = 9) and (x − y = 3) → 3x = 12 → x = 4, y = 1.', examPoint: 'Fastest reliable method for AP SSC word problems.' },
    { slug: 'reducible-equations', title: 'Equations Reducible to Linear Form', definition: 'Substitute u = 1/x and v = 1/y when variables appear in denominators to solve linearly.', example: '2/x + 3/y = 13 becomes 2u + 3v = 13.', examPoint: 'Remember to invert back (x = 1/u, y = 1/v) at the final step.' },
  ]),
  'c10-polynomials': buildSubtopics('c10-polynomials', 'mathematics', 'Polynomials', undefined, undefined, 'cuboid', [
    { slug: 'zeroes-of-polynomial', title: 'Degree & Zeroes of a Polynomial', definition: 'Degree is the highest power of the variable; zeroes are inputs k where p(k) = 0.', example: 'For p(x) = x − 4, degree is 1 and zero is x = 4.', examPoint: 'A polynomial of degree n has at most n real zeroes.' },
    { slug: 'graphical-meaning', title: 'Geometrical Meaning of Zeroes', definition: 'Real zeroes of y = p(x) are the x-coordinates where the curve intersects or touches the X-axis.', example: 'A parabola touching the X-axis once has two equal real zeroes.', examPoint: 'Count ONLY X-axis crossings, never Y-axis crossings.' },
    { slug: 'relations-coefficients', title: 'Relationship Between Zeroes & Coefficients', definition: 'For quadratic ax² + bx + c, sum of zeroes α + β = −b/a and product αβ = c/a.', formula: 'α + β = −b/a · αβ = c/a', example: 'x² − 5x + 6: zeroes 2, 3 → sum = 5 = −(−5)/1, product = 6 = 6/1.', examPoint: 'Quadratic polynomial formula: k[x² − (α+β)x + αβ].' },
    { slug: 'division-algorithm', title: 'Division Algorithm for Polynomials', definition: 'For polynomials p(x) and g(x) ≠ 0, p(x) = g(x)·q(x) + r(x) where deg(r) < deg(g).', formula: 'p(x) = g(x)q(x) + r(x)', example: 'If remainder r(x) = 0, then g(x) is an exact factor of p(x).', examPoint: 'Write terms in descending powers of x before dividing.' },
  ]),
  'c10-quadratic-equations': buildSubtopics('c10-quadratic-equations', 'mathematics', 'Quadratic Equations', undefined, undefined, 'prism', [
    { slug: 'factorization', title: 'Solving by Factorization', definition: 'Split the middle term bx to write ax² + bx + c = 0 as a product of two linear factors.', example: 'x² − 7x + 12 = (x − 3)(x − 4) = 0 → x = 3 or x = 4.', examPoint: 'Check product equals a·c and sum equals b before splitting.' },
    { slug: 'completing-square', title: 'Completing the Square Method', definition: 'Rewrite x² + px = −q by adding (p/2)² to both sides to form a perfect square.', example: 'x² + 6x = 7 → (x + 3)² = 16 → x + 3 = ±4 → x = 1 or −7.', examPoint: 'First divide the whole equation by coefficient a if a ≠ 1.' },
    { slug: 'quadratic-formula', title: 'Quadratic Formula', definition: 'Gives exact roots directly for any quadratic equation ax² + bx + c = 0 (a ≠ 0).', formula: 'x = (−b ± √(b² − 4ac)) / 2a', example: 'For x² − 5x + 6 = 0: x = (5 ± √(25−24))/2 = 3 or 2.', examPoint: 'Keep signs of a, b, c carefully inside brackets when substituting.' },
    { slug: 'nature-of-roots', title: 'Nature of Roots & Discriminant', definition: 'The discriminant D = b² − 4ac determines whether roots are distinct, equal, or non-real.', formula: 'D = b² − 4ac', example: 'D > 0: 2 distinct real roots; D = 0: 2 equal roots; D < 0: no real roots.', examPoint: 'For equal roots, always set b² − 4ac = 0 to solve unknown k.' },
  ]),
  'c10-progressions': buildSubtopics('c10-progressions', 'mathematics', 'Progressions', undefined, undefined, 'pyramid', [
    { slug: 'ap-nth-term', title: 'Arithmetic Progression (AP) & nth Term', definition: 'A sequence where consecutive terms differ by a constant common difference d.', formula: 'aₙ = a + (n − 1)d', example: 'AP 3, 7, 11,… has a = 3, d = 4 → a₁₀ = 3 + 9×4 = 39.', examPoint: 'Common difference d = a₂ − a₁ can be positive, negative, or zero.' },
    { slug: 'ap-sum', title: 'Sum of First n Terms of an AP', definition: 'Total sum of n terms adds paired first and last terms quickly.', formula: 'Sₙ = (n/2)[2a + (n − 1)d]', example: 'Sum of 1 to 100 = (100/2)(1 + 100) = 5050.', examPoint: 'Use aₙ = Sₙ − Sₙ₋₁ to find nth term from sum formula.' },
    { slug: 'gp-nth-term', title: 'Geometric Progression (GP)', definition: 'A sequence where each term is obtained by multiplying the previous term by constant ratio r.', formula: 'aₙ = a · rⁿ⁻¹', example: 'GP 2, 6, 18, 54… has a = 2, r = 3 → a₅ = 2 × 3⁴ = 162.', examPoint: 'Common ratio r = a₂ / a₁; check constant ratio across 3 terms.' },
  ]),
  'c10-coordinate-geometry': buildSubtopics('c10-coordinate-geometry', 'mathematics', 'Coordinate Geometry', undefined, undefined, 'square', [
    { slug: 'distance-formula', title: 'Distance Formula', definition: 'Computes the straight-line distance between two points (x₁, y₁) and (x₂, y₂) on the coordinate plane.', formula: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]', example: 'Distance between (2, 3) and (5, 7) is √(9 + 16) = 5 units.', examPoint: 'Distance from origin (0, 0) to (x, y) simplifies to √(x² + y²).' },
    { slug: 'section-midpoint', title: 'Section Formula & Midpoint', definition: 'Finds point P dividing segment AB internally in ratio m₁:m₂; midpoint uses 1:1.', formula: 'M = ((x₁+x₂)/2 , (y₁+y₂)/2)', example: 'Midpoint of (2, 4) and (6, 8) is (4, 6).', examPoint: 'Centroid G averages all three triangle vertices: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).' },
    { slug: 'area-triangle', title: 'Area of Triangle & Collinearity', definition: 'Calculates triangle area directly from vertex coordinates; area equals 0 for collinear points.', formula: 'A = ½ |x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|', example: 'If Area = 0, points A, B, and C lie on one straight line.', examPoint: 'Always take absolute value so area is never negative.' },
    { slug: 'slope-of-line', title: 'Slope of a Straight Line', definition: 'Measures steepness of a line joining two points as vertical rise divided by horizontal run.', formula: 'm = (y₂ − y₁) / (x₂ − x₁)', example: 'Slope joining (1, 2) and (3, 6) is (6−2)/(3−1) = 2.', examPoint: 'Horizontal line slope = 0; vertical line slope is undefined.' },
  ]),
  'c10-similar-triangles': buildSubtopics('c10-similar-triangles', 'mathematics', 'Similar Triangles', undefined, undefined, 'triangle', [
    { slug: 'thales-bpt', title: 'Basic Proportionality Theorem (Thales)', definition: 'A line drawn parallel to one side of a triangle divides the other two sides in the exact same ratio.', formula: 'AD / DB = AE / EC', example: 'If DE ∥ BC, AD = 3, DB = 6, AE = 2 → EC = 4.', examPoint: 'One of the most important geometric proofs in AP SSC exams.' },
    { slug: 'similarity-criteria', title: 'AA, SSS & SAS Similarity Criteria', definition: 'Triangles are similar when angles match (AA), sides are proportional (SSS), or two proportional sides share an equal angle (SAS).', example: 'Any two equilateral triangles are automatically similar by AA.', examPoint: 'Match vertex order carefully when writing ΔABC ~ ΔDEF.' },
    { slug: 'areas-similar', title: 'Areas of Similar Triangles', definition: 'Ratio of areas of two similar triangles equals the square of the ratio of corresponding sides.', formula: 'Ar(Δ₁)/Ar(Δ₂) = (AB/DE)²', example: 'If sides are in ratio 2:3, their areas are in ratio 4:9.', examPoint: 'Do not forget to square the side ratio!' },
    { slug: 'pythagoras-theorem', title: 'Pythagoras Theorem & Converse', definition: 'In any right triangle, square of the hypotenuse equals sum of squares of the other two sides.', formula: 'AC² = AB² + BC²', example: 'Sides 5 cm, 12 cm, 13 cm satisfy 5² + 12² = 169 = 13².', examPoint: 'Memorize common triples: (3,4,5), (5,12,13), (8,15,17).' },
  ]),
  'c10-mensuration': buildSubtopics('c10-mensuration', 'mathematics', 'Mensuration', undefined, undefined, 'hemisphere', [
    {
      slug: 'surface-areas',
      title: 'CSA & TSA of 3D Solids',
      definition: 'Curved Surface Area (CSA) excludes flat ends; Total Surface Area (TSA) includes all outer faces.',
      formula: 'Cone CSA = πrl · Cyl CSA = 2πrh · Hemi TSA = 3πr²',
      example: 'Cone r=7, l=10 → CSA = (22/7)×7×10 = 220 cm².',
      examPoint: 'Always compute slant height l = √(r² + h²) before finding cone CSA.',
      extraVisuals: [
        {
          kind: 'photo',
          caption: 'Unfolded cone net: circular base & curved sector area',
          src: IMG.coneNet,
          alt: 'Solid cone beside unfolded net showing base circle and curved sector',
        },
        {
          kind: 'concept-grid',
          caption: 'Curved vs Total Surface Area concepts',
        },
      ],
    },
    { slug: 'volumes', title: 'Volumes of Solids', definition: 'Volume measures 3D capacity inside a cylinder, cone, sphere, hemisphere, prism, or cube.', formula: 'V_cone = ⅓πr²h · V_sphere = ⁴⁄₃πr³', example: 'Hemisphere r=7 cm → V = ⅔×(22/7)×7³ ≈ 718.67 cm³.', examPoint: 'Write answers in cubic units (cm³ or m³).' },
    { slug: 'combination-solids', title: 'Surface Area & Volume of Combined Solids', definition: 'Break combined shapes (tent, capsule, silo) into basic solids; add volumes and count ONLY exposed surfaces.', example: 'A toy cone on a hemisphere has total surface area = Cone CSA + Hemisphere CSA.', examPoint: 'Never double-count the hidden shared circular base.' },
    { slug: 'recasting-solids', title: 'Conversion & Recasting of Solids', definition: 'Melting and recasting a solid into a new shape preserves total volume completely.', formula: 'Volume before = Volume after', example: 'Number of small spheres = Volume of large cylinder ÷ Volume of one sphere.', examPoint: 'Keep π unexpanded so it cancels neatly across numerator and denominator.' },
  ]),
  'c10-tangents-secants': buildSubtopics('c10-tangents-secants', 'mathematics', 'Tangents and Secants to a Circle', undefined, undefined, 'cylinder', [
    { slug: 'tangent-perpendicular', title: 'Tangent Perpendicular to Radius', definition: 'A tangent touches a circle at one point and is always perpendicular (90°) to the radius at that point.', formula: 'PT = √(OP² − r²)', example: 'With r = 5 cm and OP = 13 cm, PT = √(169 − 25) = 12 cm.', examPoint: 'Draw right angle mark at point of contact in every diagram.' },
    { slug: 'two-tangents', title: 'Equal Tangents from External Point', definition: 'Lengths of the two tangents drawn from an external point P to a circle are always equal.', formula: 'PA = PB', example: 'Proven by RHS congruence of right triangles ΔOAP and ΔOBP.', examPoint: 'Frequently asked short proof in AP SSC Paper II.' },
    { slug: 'area-sector-segment', title: 'Area of Sector & Segment', definition: 'A sector is a pizza-slice region; a segment is the region between a chord and its arc.', formula: 'Sector = (θ/360°) × πr²', example: 'Quadrant (θ = 90°) of radius 7 cm has area = ¼ × (22/7) × 49 = 38.5 cm².', examPoint: 'Segment Area = Sector Area − Triangle Area.' },
  ]),
  'c10-probability': buildSubtopics('c10-probability', 'mathematics', 'Probability', undefined, undefined, 'cube', [
    { slug: 'classical-probability', title: 'Classical Definition of Probability', definition: 'Probability of an event E is the ratio of favorable outcomes to total equally likely outcomes.', formula: 'P(E) = Favorable / Total', example: 'Getting a Head on one fair coin toss has P(H) = 1/2.', examPoint: 'Probability always lies between 0 (impossible) and 1 (certain).' },
    { slug: 'complementary-events', title: 'Complementary Events', definition: 'The event "not E" (Ē) covers every outcome where E does not happen.', formula: 'P(E) + P(Ē) = 1', example: 'If P(rain) = 0.35, then P(no rain) = 1 − 0.35 = 0.65.', examPoint: 'Use complements for quick "at least one" questions.' },
    { slug: 'dice-coins-cards', title: 'Coins, Dice & Deck of Cards', definition: 'Standard spaces: 2ⁿ coin tosses, 6ⁿ dice rolls, and 52 playing cards (4 suits × 13 cards).', example: 'Probability of drawing a King from 52 cards = 4/52 = 1/13.', examPoint: 'Remember: 12 face cards (J, Q, K of 4 suits) in a standard deck.' },
  ]),
  'c10-statistics': buildSubtopics('c10-statistics', 'mathematics', 'Statistics', undefined, undefined, 'cuboid', [
    { slug: 'grouped-mean', title: 'Mean of Grouped Data', definition: 'Average calculated using class midpoints xᵢ via direct, assumed-mean, or step-deviation methods.', formula: 'x̄ = Σfᵢxᵢ / Σfᵢ', example: 'Class mark xᵢ = (Lower limit + Upper limit) / 2.', examPoint: 'Step-deviation method keeps large numbers tiny and accurate.' },
    { slug: 'grouped-mode', title: 'Mode of Grouped Data', definition: 'Value occurring most frequently, found inside the modal class (highest frequency f₁).', formula: 'Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h', example: 'Identify l (lower boundary), h (class size), f₀ (prev), f₂ (next).', examPoint: 'Convert inclusive intervals to continuous boundaries if needed.' },
    { slug: 'grouped-median', title: 'Median & Empirical Relation', definition: 'Middle observation of cumulative data, dividing total frequency n into two equal halves.', formula: 'Median = l + [(n/2 − cf)/f] × h', example: 'Empirical relation: 3·Median = Mode + 2·Mean.', examPoint: 'Always pick cf from the class BEFORE the median class.' },
    { slug: 'ogive-curves', title: 'Ogive (Cumulative Frequency) Curves', definition: 'Smooth curves plotting upper limits vs less-than cf (or lower limits vs more-than cf).', example: 'Intersection point of both ogives gives Median directly on the X-axis.', examPoint: 'Use upper boundaries for less-than ogive and lower boundaries for more-than.' },
  ]),
  'c10-trigonometry': buildSubtopics('c10-trigonometry', 'mathematics', 'Trigonometry', undefined, undefined, 'cone', [
    { slug: 'trig-ratios', title: 'Trigonometric Ratios', definition: 'The six ratios relating acute angle θ of a right triangle to its Opposite, Adjacent, and Hypotenuse sides.', formula: 'sin θ = Opp/Hyp · cos θ = Adj/Hyp · tan θ = Opp/Adj', example: 'In a 3-4-5 right triangle, sin θ = 3/5, cos θ = 4/5, tan θ = 3/4.', diagramType: 'trig-triangle', examPoint: 'Memorize SOH-CAH-TOA and reciprocals cosec, sec, cot.' },
    { slug: 'trig-identities', title: 'Trigonometric Identities', definition: 'Equations true for all valid values of angle θ, derived directly from Pythagoras theorem.', formula: 'sin²θ + cos²θ = 1 · 1 + tan²θ = sec²θ · 1 + cot²θ = cosec²θ', example: 'Since sin²θ + cos²θ = 1, cos θ = √(1 − sin²θ).', diagramType: 'formula-card', examPoint: 'Convert everything into sin θ and cos θ when proving tough identities.' },
    { slug: 'trig-values', title: 'Values of Trigonometric Ratios', definition: 'Exact values for special angles 0°, 30°, 45°, 60°, and 90° used repeatedly in calculations.', formula: 'sin 30°=1/2 · sin 45°=1/√2 · sin 60°=√3/2', example: 'sin²60° + cos²60° = (3/4) + (1/4) = 1.', diagramType: 'concept-grid', examPoint: 'Write the 0°-90° table at the top of your rough sheet in exams.' },
    { slug: 'applications-trigonometry', title: 'Applications of Trigonometry', definition: 'Find heights of towers, buildings, and distances across rivers using angles of elevation and depression.', formula: 'Height = Distance × tan θ', example: 'From 20 m away, top angle 60° → height h = 20√3 ≈ 34.64 m.', diagramType: 'trig-triangle', examPoint: 'Draw neat line-of-sight triangle marking horizontal eye level first.' },
  ]),
  'c10-applications-trigonometry': buildSubtopics('c10-applications-trigonometry', 'mathematics', 'Applications of Trigonometry', undefined, undefined, 'pyramid', [
    { slug: 'angle-elevation', title: 'Angle of Elevation', definition: 'Upward angle formed between the horizontal eye level and line of sight when looking up at a tall object.', formula: 'tan θ = Height / Horizontal Distance', photo: IMG.trigLighthouse, example: 'Boat viewing lighthouse top at 45° → height equals distance from cliff.', diagramType: 'trig-triangle', examPoint: 'Always measure θ from the HORIZONTAL line, never from the vertical pole.' },
    { slug: 'angle-depression', title: 'Angle of Depression', definition: 'Downward angle between the horizontal line from a tall observer and line of sight looking down.', example: 'By alternate interior angles, angle of depression equals angle of elevation from the bottom.', diagramType: 'trig-triangle', examPoint: 'Draw the dashed horizontal top line in every depression diagram.' },
    { slug: 'two-right-triangles', title: 'Solving Two-Triangle Height Problems', definition: 'Use two right triangles sharing the same tower height h to eliminate unknown horizontal distance x.', example: 'Combine h = x·tan 60° and h = (x + d)·tan 30° to solve both x and h.', examPoint: 'Use √3 ≈ 1.732 cleanly at the final step only.' },
  ]),

  // ======================= PHYSICAL SCIENCE: PHYSICS (6 Chapters) =======================
  'c10-ps-heat': buildSubtopics('c10-ps-heat', 'physical-science', 'Heat', undefined, 'heat-thermal', undefined, [
    { slug: 'temperature-equilibrium', title: 'Temperature & Thermal Equilibrium', definition: 'Heat flows spontaneously from hotter objects to colder objects until both share equal temperature.', example: 'Hot tea cools to room temperature reaching thermal equilibrium.', examPoint: 'SI unit of heat is Joule (J); temperature is Kelvin (K). 0°C = 273 K.' },
    { slug: 'specific-heat', title: 'Specific Heat Capacity', definition: 'Heat energy required to raise the temperature of 1 kg of a substance by 1°C (or 1 K).', formula: 'Q = m · c · ΔT', example: 'Water has very high specific heat, keeping coastal cities cooler in summer.', examPoint: 'Method of mixtures: Heat lost by hot body = Heat gained by cold body.' },
    { slug: 'evaporation-condensation', title: 'Evaporation, Condensation & Latent Heat', definition: 'Evaporation absorbs latent heat causing cooling; condensation releases heat as vapor turns liquid.', formula: 'Q = m · L', example: 'Sweat evaporating cools skin; water droplets form outside cold glasses.', examPoint: 'Temperature stays constant during phase change (melting/boiling).' },
  ]),
  'c10-ps-reflection-light': buildSubtopics('c10-ps-reflection-light', 'physical-science', 'Reflection of Light by Different Surfaces', undefined, 'light-and-optics', undefined, [
    {
      slug: 'reflection-of-light',
      title: 'Reflection of Light',
      definition: 'Bouncing back of light rays into the same medium after striking a polished reflecting surface.',
      photo: IMG.lightPlane,
      example: 'Smooth mirrors give clear regular reflection; paper gives diffused reflection.',
      diagramType: 'ray-diagram',
      examPoint: 'The normal is always drawn perpendicular (90°) to the surface.',
      extraVisuals: [
        {
          kind: 'ray-diagram',
          caption: 'Incident and reflected light ray path diagram',
        },
      ],
    },
    {
      slug: 'laws-of-reflection',
      title: 'Laws of Reflection',
      definition: 'Angle of incidence equals angle of reflection (∠i = ∠r), and incident ray, reflected ray, and normal lie in the same plane.',
      photo: IMG.lightNormal,
      formula: '∠i = ∠r',
      example: 'If light strikes at 35° to the normal, it reflects at exactly 35°.',
      diagramType: 'ray-diagram',
      examPoint: 'If a ray strikes along the normal (0°), it retraces its path directly.',
      extraVisuals: [
        {
          kind: 'ray-diagram',
          caption: 'Labelled ray angles (∠i = ∠r) and perpendicular normal',
        },
      ],
    },
    {
      slug: 'plane-mirrors',
      title: 'Plane Mirrors',
      definition: 'Flat mirrors produce virtual, erect, same-size images appearing laterally inverted behind the mirror.',
      example: 'AMBULANCE is painted laterally inverted so drivers read it correctly in mirrors.',
      examPoint: 'Image distance behind a plane mirror equals object distance in front.',
      extraVisuals: [
        {
          kind: 'labeled-parts',
          caption: 'Key properties of plane mirror images',
        },
      ],
    },
    {
      slug: 'spherical-mirrors',
      title: 'Spherical Mirrors',
      definition: 'Curved mirrors cut from a reflective sphere: concave (inward curve, converging) and convex (outward curve, diverging).',
      photo: IMG.mirrors,
      formula: 'f = R / 2',
      example: 'Dentists use concave mirrors; vehicle side-view mirrors are convex.',
      examPoint: 'Know Pole (P), Focus (F), Center of Curvature (C), and Principal Axis.',
      extraVisuals: [
        {
          kind: 'labeled-parts',
          caption: 'Pole, Focus, Center of Curvature & Principal Axis',
        },
      ],
    },
    {
      slug: 'image-formation',
      title: 'Image Formation',
      definition: 'Ray diagrams predict real/virtual, inverted/erect, magnified/diminished images formed by mirrors.',
      formula: '1/f = 1/v + 1/u · m = −v/u',
      example: 'Object beyond C of concave mirror forms a real, inverted, diminished image between F and C.',
      examPoint: 'Follow Cartesian sign convention strictly for numerical problems.',
      extraVisuals: [
        {
          kind: 'ray-diagram',
          caption: 'Key mirror ray rule diagram',
        },
      ],
    },
  ]),
  'c10-ps-refraction-plane': buildSubtopics('c10-ps-refraction-plane', 'physical-science', 'Refraction of Light at Plane Surfaces', undefined, 'refraction-plane', undefined, [
    { slug: 'refractive-index', title: 'Refractive Index & Speed of Light', definition: 'Refractive index n measures how strongly a transparent medium bends and slows light.', formula: 'n = c / v', example: 'Diamond has high refractive index (~2.42) so light bends strongly inside it.', examPoint: 'Denser medium slows light and bends rays toward the normal.' },
    { slug: 'snells-law', title: "Snell's Law & Glass Slab", definition: 'Ratio of sine of incidence angle to sine of refraction angle stays constant for a pair of media.', formula: 'n₁ sin i = n₂ sin r', example: 'A pencil half-submerged in water looks bent due to refraction.', examPoint: 'Emergent ray from a glass slab stays parallel to incident ray (lateral shift).' },
    { slug: 'tir', title: 'Critical Angle & Total Internal Reflection', definition: 'When light moving denser→rarer exceeds critical angle, it reflects completely back inside the medium.', formula: 'sin C = 1 / n', example: 'Optical fiber cables, mirages, and sparkling diamonds rely on TIR.', examPoint: 'Both conditions required: denser→rarer AND angle i > critical angle.' },
  ]),
  'c10-ps-human-eye': buildSubtopics('c10-ps-human-eye', 'physical-science', 'Human Eye and Colourful World', IMG.eye, undefined, undefined, [
    { slug: 'eye-anatomy', title: 'Human Eye Structure & Accommodation', definition: 'Ciliary muscles adjust lens curvature to focus both near (25 cm) and distant objects sharply on the retina.', photo: IMG.eye, example: 'Least distance of distinct vision for a healthy young eye is 25 cm.', examPoint: 'Label cornea, iris, pupil, lens, ciliary muscles, retina, and optic nerve.' },
    { slug: 'vision-defects', title: 'Myopia, Hypermetropia & Presbyopia', definition: 'Myopia focuses images before the retina (concave lens fix); hypermetropia behind (convex lens fix).', formula: 'Power P = 1 / f (Dioptres)', example: 'Students who cannot read the classroom board clearly need concave lenses.', examPoint: 'Draw both defect ray diagram and corrected ray diagram for full marks.' },
    { slug: 'dispersion-scattering', title: 'Prism Dispersion & Sky Scattering', definition: 'Glass prisms split white sunlight into VIBGYOR spectrum; atmospheric molecules scatter short blue light.', example: 'Red bends least (danger signals); violet bends most. Rainbows show dispersion.', examPoint: 'Explain blue sky and reddish sunrise/sunset using Rayleigh scattering.' },
  ]),
  'c10-ps-electric-current': buildSubtopics('c10-ps-electric-current', 'physical-science', 'Electric Current', IMG.electricCircuit, undefined, undefined, [
    { slug: 'ohms-law', title: "Ohm's Law & Resistance", definition: 'At constant temperature, current through a conductor is directly proportional to potential difference.', formula: 'V = I × R', example: 'With V = 12 V and R = 4 Ω, current I = 12/4 = 3 A.', examPoint: 'Plot V–I graph; its straight-line slope equals resistance R.' },
    { slug: 'series-parallel', title: 'Resistors in Series & Parallel', definition: 'Series adds resistance sharing voltage; parallel lowers total resistance giving full voltage to each branch.', formula: 'R_s = R₁+R₂ · 1/R_p = 1/R₁+1/R₂', example: 'Household lights use parallel circuits so one broken bulb never turns off others.', examPoint: 'Equivalent parallel resistance is always smaller than the smallest resistor.' },
    { slug: 'kirchhoff-power', title: "Kirchhoff's Laws & Electric Power", definition: 'Junction rule conserves charge; loop rule conserves energy. Power is rate of electrical energy use.', formula: 'P = V × I = I²R', example: 'A 100 W bulb running 10 hours uses 1 kWh (1 unit) of electricity.', examPoint: 'Remember 1 kWh = 3.6 × 10⁶ Joules.' },
  ]),
  'c10-ps-electromagnetism': buildSubtopics('c10-ps-electromagnetism', 'physical-science', 'Electromagnetism', IMG.motor, 'magnetic-effects-current', undefined, [
    { slug: 'magnetic-field-current', title: 'Oersted Experiment & Solenoid', definition: 'Electric current flowing through a wire or coil (solenoid) produces a surrounding magnetic field.', example: 'Wrapping insulated copper wire around an iron nail builds an electromagnet.', examPoint: 'Right-hand thumb rule: thumb = current, curled fingers = field.' },
    { slug: 'electric-motor', title: 'DC Electric Motor', definition: 'Converts electrical energy into continuous mechanical rotation using a current-carrying coil inside a magnet.', photo: IMG.motor, formula: 'F = B · I · L', example: 'Powers ceiling fans, washing machines, drills, and electric cars.', examPoint: 'Explain role of split-ring commutator (reverses current every half turn).' },
    { slug: 'faraday-induction', title: "Faraday's Law & Generators", definition: 'Changing magnetic flux through a coil induces an electric current (electromagnetic induction).', example: 'AC/DC generators inside power stations convert turbine rotation into electricity.', examPoint: 'Lenz’s law ensures induced current opposes the change creating it.' },
  ]),

  // ======================= PHYSICAL SCIENCE: CHEMISTRY (7 Chapters) =======================
  'c10-ps-periodic-table': buildSubtopics('c10-ps-periodic-table', 'physical-science', 'Classification of Elements – The Periodic Table', IMG.periodicTable, undefined, undefined, [
    { slug: 'early-classifications', title: "Dobereiner, Newlands & Mendeleev", definition: 'Early scientists grouped elements by atomic weights; Mendeleev left gaps predicting undiscovered elements.', example: 'Mendeleev predicted Eka-Silicon, later discovered as Germanium.', examPoint: 'Modern periodic table fixes atomic weight anomalies using atomic number Z.' },
    { slug: 'modern-periodic-law', title: 'Modern Periodic Table (Groups & Periods)', definition: 'Properties repeat periodically by increasing atomic number across 7 periods and 18 groups.', photo: IMG.periodicTable, example: 'Group 1 alkali metals all hold 1 valence electron.', examPoint: 'Know s, p, d, f block positions and noble gas Group 18.' },
    { slug: 'periodic-trends', title: 'Periodic Trends (Radius, Metallic, Valency)', definition: 'Moving across a period shrinks atomic radius and increases non-metallic character; down a group reverses it.', example: 'Fluorine is most electronegative; Francium is strongly metallic.', examPoint: 'Always justify trends using nuclear charge and shell count.' },
  ]),
  'c10-ps-chemical-bonding': buildSubtopics('c10-ps-chemical-bonding', 'physical-science', 'Chemical Bonding', undefined, 'chemical-bonding', undefined, [
    { slug: 'ionic-bonding', title: 'Ionic Bonding & Octet Rule', definition: 'Complete transfer of valence electrons from a metal to a non-metal forming oppositely charged ions.', example: 'Na (2,8,1) transfers 1 electron to Cl (2,8,7) forming Na⁺Cl⁻.', examPoint: 'Ionic solids have high melting points and conduct when molten/dissolved.' },
    { slug: 'covalent-bonding', title: 'Covalent Bonding (Single, Double, Triple)', definition: 'Sharing of valence electron pairs between non-metal atoms to complete octets.', example: 'H₂ (single), O₂ (double), N₂ (triple covalent bond).', examPoint: 'Draw clear Lewis dot diagrams marking shared pairs.' },
    { slug: 'vsepr-shapes', title: 'VSEPR Theory & Molecular Shapes', definition: 'Electron pairs repel one another around a central atom arranging into lowest-repulsion 3D geometries.', example: 'CH₄ is tetrahedral (109.5°); H₂O is bent (104.5°); NH₃ is pyramidal.', examPoint: 'Lone pair–lone pair repulsion is stronger than bond pair repulsion.' },
  ]),
  'c10-ps-metallurgy': buildSubtopics('c10-ps-metallurgy', 'physical-science', 'Principles of Metallurgy', undefined, 'metallurgy-furnace', undefined, [
    { slug: 'concentration-ores', title: 'Ores, Minerals & Concentration', definition: 'Minerals with profitable metal yield are ores; froth flotation and magnetic separation remove rocky gangue.', example: 'Bauxite is the main ore of Aluminum; Hematite of Iron.', examPoint: 'Froth flotation is used specifically for sulfide ores.' },
    { slug: 'roasting-calcination', title: 'Roasting, Calcination & Smelting', definition: 'Roasting heats sulfide ores in excess air; calcination heats carbonates in limited air to form oxides.', example: 'Thermite welding uses Al reducing Fe₂O₃ to molten iron.', examPoint: 'Know exact difference between roasting (O₂ present) and calcination (no O₂).' },
    { slug: 'refining-alloys', title: 'Electrolytic Refining & Alloys', definition: 'Purifies crude metals using electrolysis; mixing metals builds rust-resistant stronger alloys.', example: 'Brass (Cu+Zn), Bronze (Cu+Sn), Stainless Steel (Fe+Cr+Ni+C).', examPoint: 'Anode = impure metal; cathode = thin pure metal strip.' },
  ]),
  'c10-ps-carbon-compounds': buildSubtopics('c10-ps-carbon-compounds', 'physical-science', 'Carbon and Its Compounds', IMG.carbon, undefined, undefined, [
    { slug: 'allotropes-catenation', title: 'Catenation & Carbon Allotropes', definition: 'Carbon bonds endlessly with itself forming rings/chains and exists as diamond, graphite, and fullerenes.', photo: IMG.carbon, example: 'Diamond (sp³) is hardest; graphite (sp²) conducts electricity.', examPoint: 'Contrast diamond vs graphite structure and conductivity.' },
    { slug: 'hydrocarbons', title: 'Hydrocarbons & Homologous Series', definition: 'Organic compounds of C and H: saturated alkanes and unsaturated alkenes/alkynes differing by −CH₂−.', formula: 'CₙH₂ₙ₊₂ · CₙH₂ₙ · CₙH₂ₙ₋₂', example: 'Methane (CH₄), Ethane (C₂H₆), Ethene (C₂H₄).', examPoint: 'Alkanes undergo substitution; alkenes/alkynes undergo addition.' },
    { slug: 'functional-groups-soap', title: 'Functional Groups, Ethanol & Soaps', definition: 'Groups (−OH, −COOH, −CHO) determine reactivity; soap micelles trap grease to wash clean.', example: 'Ethanol + Ethanoic acid → sweet-smelling Ester (esterification).', examPoint: 'Explain cleansing action of soap with hydrophilic head & hydrophobic tail.' },
  ]),
  'c10-ps-chemical-reactions': buildSubtopics('c10-ps-chemical-reactions', 'physical-science', 'Chemical Reactions and Equations', IMG.chemReactions, undefined, undefined, [
    { slug: 'balancing-equations', title: 'Balancing Chemical Equations', definition: 'Ensure equal counts of every element on reactant and product sides to obey conservation of mass.', example: '2H₂ + O₂ → 2H₂O (4 H and 2 O on both sides).', examPoint: 'Never change chemical subscripts when balancing—only coefficients.' },
    { slug: 'reaction-types', title: 'Types of Chemical Reactions', definition: 'Classified as combination, decomposition, displacement, and double displacement reactions.', photo: IMG.chemReactions, example: 'Fe + CuSO₄ → FeSO₄ + Cu (Iron displaces Copper).', examPoint: 'Classify reactions cleanly and mention state symbols (s, l, g, aq).' },
    { slug: 'redox-corrosion', title: 'Redox, Corrosion & Rancidity', definition: 'Oxidation adds oxygen/removes electrons; reduction does the opposite. Rusting and spoiled fats are slow oxidations.', example: 'Zinc galvanization prevents iron rusting; N₂ keeps chips fresh.', examPoint: 'Identify both oxidizing agent and reducing agent in equations.' },
  ]),
  'c10-ps-acids-bases-salts': buildSubtopics('c10-ps-acids-bases-salts', 'physical-science', 'Acids, Bases and Salts', IMG.acidsBases, undefined, undefined, [
    { slug: 'ph-scale', title: 'Indicators & pH Scale (0–14)', definition: 'Measures hydrogen ion concentration: acidic < 7, neutral = 7, basic > 7.', photo: IMG.acidsBases, example: 'Lemon juice (~pH 2.2), pure water (7), soap solution (~pH 10).', examPoint: 'Tooth decay starts below mouth pH 5.5.' },
    { slug: 'neutralization', title: 'Reactions & Neutralization', definition: 'Acids react with bases to yield salt and water while releasing gentle heat.', formula: 'Acid + Base → Salt + Water', example: 'HCl + NaOH → NaCl + H₂O.', examPoint: 'Metals + dilute acid release H₂ gas (pop sound test).' },
    { slug: 'useful-salts', title: 'Baking Soda, Bleaching Powder & Plaster of Paris', definition: 'Everyday industrial salts derived from common salt (NaCl) and gypsum.', example: 'Plaster of Paris (CaSO₄·½H₂O) sets rigid for bone casts.', examPoint: 'Memorize exact chemical formulas of all 4 important salts.' },
  ]),
  'c10-ps-structure-of-atoms': buildSubtopics('c10-ps-structure-of-atoms', 'physical-science', 'Structure of Atoms', undefined, 'atoms-and-molecules', undefined, [
    { slug: 'spectrum-bohr', title: 'Electromagnetic Spectrum & Bohr Model', definition: 'Light travels as waves (c = νλ); Bohr placed electrons in fixed energy shells around the nucleus.', formula: 'c = ν · λ · Max = 2n²', example: 'Jumping between energy shells emits unique atomic line spectra.', examPoint: 'Know wavelength order: Radio > IR > Visible > UV > X-ray.' },
    { slug: 'quantum-numbers', title: 'Quantum Numbers & Orbitals', definition: 'Four quantum numbers (n, l, m, s) uniquely describe size, shape, orientation, and spin of every electron.', example: 's-orbital is spherical; p-orbitals (px, py, pz) are dumbbell-shaped.', examPoint: 'State allowed values: l = 0 to n−1; m = −l to +l; s = ±½.' },
    { slug: 'electronic-configuration', title: 'Aufbau, Pauli & Hund Rules', definition: 'Rules governing exact filling order of electrons into subshells (1s² 2s² 2p⁶…).', example: 'Carbon (Z=6): 1s² 2s² 2p²; Oxygen (Z=8): 1s² 2s² 2p⁴.', examPoint: 'Practice nlˣ notation for elements 1 to 30.' },
  ]),

  // ======================= BIOLOGY (10 Chapters) =======================
  'c10-bio-nutrition': buildSubtopics('c10-bio-nutrition', 'biology', 'Nutrition', IMG.digestive, undefined, undefined, [
    { slug: 'autotrophic-nutrition', title: 'Autotrophic Nutrition', definition: 'Green plants prepare glucose from CO₂ and water using sunlight trapped inside leaf chlorophyll.', photo: IMG.leaf, formula: '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O', example: 'Palisade mesophyll cells packed with chloroplasts drive photosynthesis.', concepts: [['Cuticle & Epidermis', 'Protective outer leaf layers letting sunlight enter.'], ['Chloroplasts', 'Green organelles containing light-capturing chlorophyll.'], ['Stomata', 'Pores regulating CO₂ intake and O₂ release.'], ['Xylem & Phloem', 'Vascular tubes transporting water and glucose.']], examPoint: 'Explain light-dependent and light-independent (dark) phases clearly.' },
    { slug: 'heterotrophic-nutrition', title: 'Heterotrophic Nutrition', definition: 'Organisms unable to make food rely on plants or animals—holozoic, saprophytic, or parasitic modes.', example: 'Amoeba engulfs food via pseudopodia; Cuscuta is a plant parasite.', examPoint: 'Give one neat example for each heterotrophic mode.' },
    { slug: 'human-digestive-system', title: 'Human Digestive System', definition: 'A continuous alimentary canal (mouth → esophagus → stomach → intestines) aided by salivary, liver, and pancreas glands.', photo: IMG.digestive, example: 'Bile from the liver breaks large fat droplets into tiny micelles inside the duodenum.', concepts: [['Esophagus', 'Pushes swallowed bolus downward via peristalsis.'], ['Stomach', 'Secretes HCl acid & pepsin to break down proteins.'], ['Liver', 'Produces bile juice emulsifying fats.'], ['Small Intestine', 'Main site of digestion and villi absorption.']], examPoint: 'Draw and neatly label all main digestive organs.' },
    { slug: 'digestion-absorption', title: 'Digestion and Absorption', definition: 'Enzymes chemically break carbohydrates→glucose, proteins→amino acids, fats→fatty acids absorbed via villi.', example: 'Salivary amylase starts starch digestion right inside the mouth.', examPoint: 'Explain how finger-like villi maximize nutrient absorption surface area.' },
  ]),
  'c10-bio-respiration': buildSubtopics('c10-bio-respiration', 'biology', 'Respiration', undefined, undefined, undefined, [
    {
      slug: 'human-respiratory-system',
      title: 'Human Respiratory System',
      definition: 'Pathway bringing oxygen inside: nostrils → pharynx → larynx → trachea → bronchi → alveoli.',
      photo: IMG.lungs,
      example: 'C-shaped cartilage rings keep the trachea open during deep inhalation.',
      examPoint: 'Diaphragm flattens downward during inhalation.',
      extraVisuals: [
        {
          kind: 'photo',
          caption: 'Internal bronchioles tree and clusters of alveoli',
          src: IMG.lungsBronchi,
          alt: 'Internal view of human lung bronchioles and alveoli',
        },
      ],
    },
    {
      slug: 'gas-exchange',
      title: 'Breathing & Gas Exchange at Alveoli',
      definition: 'Oxygen diffuses across thin moist alveolar walls into blood; carbon dioxide exits to exhale.',
      photo: IMG.lungsGasExchange,
      example: 'Hemoglobin binds oxygen forming bright-red oxyhemoglobin.',
      examPoint: 'Contrast inhaled (~21% O₂) vs exhaled (~16% O₂, ~4% CO₂) air.',
      extraVisuals: [
        {
          kind: 'labeled-parts',
          caption: 'Gas exchange pathway and key parts',
        },
      ],
    },
    { slug: 'aerobic-anaerobic', title: 'Aerobic vs Anaerobic Respiration', definition: 'Aerobic uses O₂ yielding ~38 ATP; anaerobic works without O₂ yielding lactic acid (muscles) or ethanol (yeast).', example: 'Heavy sprinting causes muscle cramps from temporary lactic acid buildup.', examPoint: 'Draw glucose breakdown flowchart cleanly in exams.' },
  ]),
  'c10-bio-transportation': buildSubtopics('c10-bio-transportation', 'biology', 'Transportation', undefined, undefined, undefined, [
    {
      slug: 'human-heart',
      title: 'Internal Structure of Human Heart',
      definition: 'Four-chambered muscular pump separating oxygen-rich (left) and oxygen-poor (right) blood.',
      photo: IMG.heart,
      example: 'Bicuspid and tricuspid valves stop blood from flowing backward between chambers.',
      examPoint: 'Left ventricle wall is thickest to pump blood throughout the body.',
      extraVisuals: [
        {
          kind: 'photo',
          caption: 'Heart chambers (RA, RV, LA, LV) and valve cutaway',
          src: IMG.heartCutaway,
          alt: 'Human heart internal chambers cutaway showing RA, RV, LA, LV and valves',
        },
      ],
    },
    {
      slug: 'double-circulation',
      title: 'Double Circulation & Blood Vessels',
      definition: 'Blood passes through the heart twice per complete cycle: pulmonary (lungs) and systemic (body).',
      photo: IMG.heartCirculation,
      example: 'Arteries carry blood away from heart; veins carry blood back with valves.',
      examPoint: 'Mention cardiac cycle phases: atrial & ventricular systole/diastole.',
      extraVisuals: [
        {
          kind: 'labeled-parts',
          caption: 'Pulmonary and systemic circulation paths',
        },
      ],
    },
    { slug: 'plant-transport', title: 'Xylem & Phloem Transport in Plants', definition: 'Xylem lifts water/minerals upward via transpiration pull; phloem moves food bidirectionally.', photo: IMG.xylemPhloem, example: 'Root pressure and evaporation through leaf stomata drive water up tall trees.', concepts: [['Xylem Vessels', 'Dead hollow tubes transporting water and dissolved minerals strictly upward from roots to leaves.'], ['Phloem Sieve Tubes', 'Living conducting tubes distributing prepared glucose both upward and downward throughout the plant.'], ['Root Hairs', 'Tiny epidermal extensions increasing surface area to absorb soil water by osmosis.'], ['Stomata & Transpiration', 'Leaf pores releasing water vapor to create the upward pulling force in xylem.']], examPoint: 'Contrast unidirectional xylem vs bidirectional phloem.' },
  ]),
  'c10-bio-excretion': buildSubtopics('c10-bio-excretion', 'biology', 'Excretion', IMG.excretion, undefined, undefined, [
    { slug: 'urinary-system', title: 'Human Urinary System', definition: 'Two kidneys, two ureters, urinary bladder, and urethra cooperate to eliminate nitrogenous urea.', photo: IMG.excretion, example: 'Each adult kidney contains about one million microscopic filtering nephrons.', examPoint: 'Label renal artery, renal vein, kidneys, ureters, and bladder.' },
    { slug: 'nephron-structure', title: 'Nephron & Urine Formation', definition: 'Microscopic kidney filtering unit forming urine via filtration, reabsorption, and tubular secretion.', photo: IMG.nephron, example: 'Glucose and useful water are selectively reabsorbed into blood capillaries around tubules.', concepts: [['Glomerulus', 'High-pressure capillary knot filtering blood plasma.'], ["Bowman's Capsule", 'Cup catching initial glomerular filtrate.'], ['Loop of Henle', 'Concentrates urine by reabsorbing water & salts.'], ['Collecting Duct', 'Gathers final urine toward the ureter.']], examPoint: 'Extremely common AP SSC 8-mark labelled diagram question!' },
    { slug: 'dialysis-plant-excretion', title: 'Dialysis & Excretion in Plants', definition: 'Hemodialysis artificially filters blood during kidney failure; plants excrete gums, resins, tannins, and latex.', example: 'Rubber latex and neem gum are useful secondary plant metabolites.', examPoint: 'Differentiate primary vs secondary plant metabolites.' },
  ]),
  'c10-bio-coordination': buildSubtopics('c10-bio-coordination', 'biology', 'Coordination', IMG.brain, undefined, undefined, [
    { slug: 'human-brain', title: 'Human Brain Structure & Functions', definition: 'Central command center divided into Forebrain (cerebrum), Midbrain, and Hindbrain (cerebellum, medulla).', photo: IMG.brain, example: 'Riding a bicycle smoothly relies on the cerebellum maintaining posture and balance.', examPoint: 'Cerebrum = intelligence/memory; Cerebellum = balance; Medulla = breathing.' },
    { slug: 'neurons-endocrine', title: 'Neurons & Endocrine Hormones', definition: 'Nerves transmit rapid electrical impulses while endocrine glands release slower chemical hormones into blood.', example: 'Pancreas releases insulin; thyroid releases thyroxine; adrenal releases adrenaline.', examPoint: 'Compare nervous vs hormonal coordination in a neat table.' },
    { slug: 'plant-tropisms', title: 'Plant Hormones & Tropic Movements', definition: 'Auxins, gibberellins, cytokinins, and ABA guide phototropism, geotropism, and fruit growth.', example: 'Sunflower tips curve toward sunlight due to auxin shifting to the shady side.', examPoint: 'Name one hormone for growth promotion and one for inhibition (ABA).' },
  ]),
  'c10-bio-reproduction': buildSubtopics('c10-bio-reproduction', 'biology', 'Reproduction', IMG.reproduction, undefined, undefined, [
    { slug: 'asexual-reproduction', title: 'Asexual Reproduction Modes', definition: 'Single parent produces genetically identical offspring via fission, budding, fragmentation, or spores.', example: 'Hydra & yeast reproduce by budding; Spirogyra by fragmentation.', examPoint: 'Explain artificial vegetative propagation (grafting, layering, tissue culture).' },
    { slug: 'flower-fertilization', title: 'Flower Structure & Double Fertilization', definition: 'Pollen transfers from anther to stigma growing a pollen tube into ovules containing eggs.', photo: IMG.reproduction, example: 'After fertilization, the ovary ripens into a fruit and ovules become seeds.', examPoint: 'Explain why fertilization in flowering plants is called double fertilization.' },
    { slug: 'cell-division', title: 'Mitosis & Meiosis Cell Division', definition: 'Mitosis creates 2 identical diploid cells for growth; meiosis creates 4 haploid gametes.', example: 'Meiosis keeps human chromosome count steady at 46 across generations.', examPoint: 'Contrast chromosome number (2n vs n) in mitosis and meiosis.' },
  ]),
  'c10-bio-coordination-life-process': buildSubtopics('c10-bio-coordination-life-process', 'biology', 'Coordination in the Life Process', IMG.nervous, undefined, undefined, [
    { slug: 'hunger-signals', title: 'Hunger Pangs & Taste-Smell Harmony', definition: 'Hormones ghrelin (hunger) and leptin (fullness) communicate with brain appetite centers.', example: 'Food smells tasteless when you have a cold because smell reinforces taste.', examPoint: 'Remember: Ghrelin = hunger, Leptin = satiety.' },
    { slug: 'peristalsis', title: 'Chewing, Swallowing & Peristalsis', definition: 'Autonomic enteric nerves drive wave-like muscular contractions pushing food along the digestive canal.', example: 'Bolus travels down the esophagus even if eating upside down!', examPoint: 'Explain stomach churning and pyloric sphincter control.' },
    { slug: 'reflex-arc', title: 'Spinal Reflex Arc', definition: 'Fast protective neural pathway: receptor → sensory neuron → spinal cord → motor neuron → muscle.', photo: IMG.nervous, example: 'Pulling your hand away instantly from a hot pan uses a spinal reflex arc.', examPoint: 'Explain why reflex actions happen before conscious brain awareness.' },
  ]),
  'c10-bio-heredity': buildSubtopics('c10-bio-heredity', 'biology', 'Heredity', IMG.heredity, undefined, undefined, [
    { slug: 'mendel-laws', title: "Mendel's Monohybrid & Dihybrid Crosses", definition: 'Explains dominant/recessive traits using pea plant crosses (3:1 monohybrid, 9:3:3:1 dihybrid).', example: 'Tall (TT) × Dwarf (tt) yields 100% Tall (Tt) in F₁ generation.', examPoint: 'Draw Punnett squares neatly to prove 3:1 phenotypic ratio.' },
    { slug: 'dna-chromosomes', title: 'DNA Structure & Sex Determination', definition: 'Double-helix DNA carries genes on 46 chromosomes; sperm (X or Y) determines child sex.', photo: IMG.heredity, example: 'Every human body cell carries 22 pairs of autosomes plus 1 pair of sex chromosomes.', examPoint: 'XX = female, XY = male; 50% probability for each.' },
    { slug: 'evolution', title: 'Darwinism & Evolution Evidences', definition: 'Natural selection favors helpful variations over generations; fossils and homologous organs prove evolution.', example: 'Homologous limbs of human, whale, and bat share identical bone plan.', examPoint: 'Distinguish homologous vs analogous organs with examples.' },
  ]),
  'c10-bio-our-environment': buildSubtopics('c10-bio-our-environment', 'biology', 'Our Environment', IMG.ecosystem, undefined, undefined, [
    { slug: 'ecosystem-components', title: 'Biotic & Abiotic Ecosystem', definition: 'Living producers, consumers, and decomposers interact continuously with sunlight, water, air, and soil.', photo: IMG.ecosystem, example: 'In a pond ecosystem, algae act as producers, fish as consumers, and bacteria as decomposers.', examPoint: 'Draw a pond or forest ecosystem marking trophic levels.' },
    { slug: 'food-chains-10-rule', title: 'Food Chains, Webs & 10% Energy Rule', definition: 'Only ~10% of chemical energy transfers upward to the next trophic level; rest escapes as heat.', example: 'Grass (1000 J) → Deer (100 J) → Tiger (10 J).', examPoint: 'Energy flow is always unidirectional; pyramids of energy are always upright.' },
    { slug: 'biomagnification', title: 'Ecological Pyramids & Biomagnification', definition: 'Toxic non-degradable chemicals concentrate higher at each trophic level, hitting top predators hardest.', example: 'DDT concentration multiplies inside fish-eating birds.', examPoint: 'Suggest eco-friendly pest controls replacing chemical sprays.' },
  ]),
  'c10-bio-natural-resources': buildSubtopics('c10-bio-natural-resources', 'biology', 'Natural Resources', undefined, 'natural-resources', undefined, [
    { slug: 'renewable-nonrenewable', title: 'Renewable vs Non-Renewable Resources', definition: 'Solar, wind, and forests replenish naturally; coal, oil, and natural gas are finite fossil fuels.', example: 'Solar rooftops cut coal power demand and air pollution.', examPoint: 'Always mention sustainable development protecting future needs.' },
    { slug: 'water-watershed', title: 'Water Conservation & Watersheds', definition: 'Check dams, percolation tanks, and rooftop rainwater harvesting restore underground water tables.', example: 'Community ponds in Andhra Pradesh recharge irrigation wells.', examPoint: 'Contrast drip irrigation vs flood irrigation efficiency.' },
    { slug: '4r-conservation', title: '4R Principle & Forest Conservation', definition: 'Reduce, Reuse, Recycle, Recover minimize landfill waste and preserve biodiversity.', example: 'Reusing cloth bags cuts single-use plastic pollution.', examPoint: 'List all 4 Rs clearly with one everyday example each.' },
  ]),

  // ======================= SOCIAL STUDIES (13 Chapters) =======================
  'c10-ss-special-industries': buildSubtopics('c10-ss-special-industries', 'social-studies', 'Types and Description of Special Industries', IMG.specialIndustries, undefined, undefined, [
    { slug: 'agro-mineral-industries', title: 'Agro-Based & Mineral-Based Industries', definition: 'Agro industries process farm produce (cotton, sugar); mineral industries process ores (steel, cement).', example: 'Visakhapatnam Steel Plant uses iron ore, coal, and coastal port access.', examPoint: 'Name key location factors: raw materials, power, labor, water, market.' },
    { slug: 'high-tech-special', title: 'High-Tech & Special Manufacturing Hubs', definition: 'Pharmaceuticals, IT software, electronics, and petrochemicals drive high-value modern employment.', example: 'Hyderabad & Visakhapatnam host growing pharma and IT corridors.', examPoint: 'Explain why industries support both GDP growth and exports.' },
  ]),
  'c10-ss-transport': buildSubtopics('c10-ss-transport', 'social-studies', 'Transport – Utility and Types', IMG.transportIndia, undefined, undefined, [
    { slug: 'land-transport', title: 'Roadways, Railways & Pipelines', definition: 'Roads give door-to-door reach; railways carry heavy freight economically; pipelines move oil/gas safely.', example: 'Golden Quadrilateral connects Delhi, Mumbai, Chennai, and Kolkata.', examPoint: 'Compare advantages of roadways vs railways.' },
    { slug: 'water-air-transport', title: 'Waterways & Airways', definition: 'Waterways handle bulky global trade cheapest; airways provide fastest travel and emergency relief.', example: 'Major ports include Visakhapatnam, Mumbai, Chennai, and Kochi.', examPoint: 'Explain why transport is called the lifeline of a nation.' },
  ]),
  'c10-ss-india-resources': buildSubtopics('c10-ss-india-resources', 'social-studies', 'India Resources', IMG.indiaResources, undefined, undefined, [
    { slug: 'land-water-resources', title: 'Land, Soil & Water Resources', definition: 'Alluvial, black, red, and laterite soils combined with major rivers sustain India’s diverse farming.', example: 'Godavari and Krishna river basins support rich Andhra agriculture.', examPoint: 'Match major crops cleanly to soil types.' },
    { slug: 'mineral-energy-resources', title: 'Minerals & Energy Resources', definition: 'Coal, petroleum, iron ore, and bauxite power industry alongside growing solar, wind, and hydro capacity.', example: 'Solar parks across Rayalaseema expand clean renewable electricity.', examPoint: 'Compare conventional vs non-conventional energy sources.' },
  ]),
  'c10-ss-natural-calamities': buildSubtopics('c10-ss-natural-calamities', 'social-studies', 'Natural Calamities', IMG.naturalCalamities, undefined, undefined, [
    { slug: 'types-calamities', title: 'Cyclones, Floods, Droughts & Earthquakes', definition: 'Natural hazards strike coastal, riverine, dry, and seismic regions, impacting homes and crops.', photo: IMG.naturalCalamities, example: 'Bay of Bengal cyclones demand timely coastal evacuations.', examPoint: 'Distinguish natural hazard vs disaster.' },
    { slug: 'disaster-preparedness', title: 'Mitigation & Preparedness', definition: 'Early-warning satellites, cyclone shelters, earthquake-safe buildings, and mock drills save lives.', photo: IMG.naturalCalamities, example: 'Coastal mangrove belts soften storm surges naturally.', examPoint: 'List steps before, during, and after a cyclone or earthquake.' },
  ]),
  'c10-ss-first-struggle': buildSubtopics('c10-ss-first-struggle', 'social-studies', 'First Struggle for Freedom', IMG.revolt1857, undefined, undefined, [
    { slug: 'causes-1857', title: 'Causes of the 1857 Revolt', definition: 'Doctrine of Lapse, heavy taxes, economic drain, social anxieties, and greased cartridges ignited revolt.', photo: IMG.revolt1857, example: 'Begun at Meerut on May 10, 1857 by sepoys marching to Delhi.', examPoint: 'Organize causes clearly: Political, Economic, Social, Immediate.' },
    { slug: 'leaders-impact-1857', title: 'Key Leaders & Results of 1857', definition: 'Rani Lakshmibai, Mangal Pandey, Tatya Tope, and Nana Saheb led fierce resistance; ended Company rule.', photo: IMG.revolt1857, example: 'British Crown assumed direct governance of India in 1858.', diagramType: 'timeline', examPoint: 'Remember major centers: Jhansi, Kanpur, Lucknow, Delhi, Bihar.' },
  ]),
  'c10-ss-freedom-events': buildSubtopics('c10-ss-freedom-events', 'social-studies', 'Important Events of the Indian Struggle for Independence', undefined, undefined, undefined, [
    { slug: 'gandhian-movements', title: 'Non-Cooperation & Dandi Salt March', definition: 'Mass peaceful Satyagraha movements united citizens nationwide against unjust colonial laws.', photo: IMG.dandi, example: 'In 1930 Mahatma Gandhi walked 240 miles to Dandi making sea salt peacefully.', diagramType: 'timeline', examPoint: 'Know exact years: 1920 Non-Cooperation, 1930 Salt March, 1942 Quit India.' },
    { slug: 'quit-india-independence', title: 'Quit India, INA & Independence (1947)', definition: 'Final surge combining 1942 Quit India mass protest and Subhas Chandra Bose’s INA achieved freedom.', photo: IMG.freedom, example: 'India gained independence on August 15, 1947.', diagramType: 'timeline', examPoint: 'Highlight Andhra leaders Alluri Sitarama Raju and Tanguturi Prakasam.' },
  ]),
  'c10-ss-kashmir-neighbours': buildSubtopics('c10-ss-kashmir-neighbours', 'social-studies', "Kashmir Problem and India's Relation with Neighbouring Countries", IMG.indiaNeighbours, undefined, undefined, [
    { slug: 'panchsheel-foreign-policy', title: 'Panchsheel & Peaceful Foreign Policy', definition: 'Five principles promoting sovereignty, non-aggression, non-interference, equality, and peaceful coexistence.', photo: IMG.indiaNeighbours, example: 'India supports diplomatic dialogue and global peacekeeping.', examPoint: 'List all five Panchsheel principles neatly.' },
    { slug: 'saarc-neighbours', title: 'Relations with Neighbouring Countries & Kashmir', definition: 'India builds trade, cultural, and disaster-relief ties across South Asia while defending territorial integrity.', photo: IMG.indiaNeighbours, example: 'SAARC connects South Asian nations on education, trade, and health.', examPoint: 'Explain Jammu & Kashmir accession context objectively and clearly.' },
  ]),
  'c10-ss-federal-system': buildSubtopics('c10-ss-federal-system', 'social-studies', 'Federal System', IMG.indianFederal, undefined, undefined, [
    { slug: 'division-of-powers', title: 'Union, State & Concurrent Lists', definition: 'Constitution divides legislative authority cleanly across central, state, and shared subject lists.', example: 'Defence & currency = Union; Police & agriculture = State; Education = Concurrent.', examPoint: 'Mention Seventh Schedule of the Indian Constitution.' },
    { slug: 'cooperative-federalism', title: 'Judiciary & Local Self-Government', definition: 'Independent Supreme Court resolves Centre–State disputes; 73rd/74th Amendments empower Panchayats.', example: 'Gram Panchayats and Municipalities bring democracy closer to citizens.', examPoint: 'Explain why federalism protects unity in diversity.' },
  ]),
  'c10-ss-economic-development': buildSubtopics('c10-ss-economic-development', 'social-studies', 'The Ancient and Modern Concept of Economic Development', undefined, 'economics-market', undefined, [
    { slug: 'ancient-vs-modern', title: 'Ancient vs Modern Development View', definition: 'Traditional views focused strictly on wealth/GDP, while modern views prioritize well-being, health, and equity.', example: 'High income without good schools or hospitals is incomplete development.', examPoint: 'Contrast economic growth (output) vs economic development (quality of life).' },
    { slug: 'hdi-sustainability', title: 'HDI & Sustainable Development', definition: 'Human Development Index combines per-capita income, education, and life expectancy.', example: 'Using renewable solar energy meets present needs without harming future generations.', examPoint: 'List all 3 indicators measured in HDI.' },
  ]),
  'c10-ss-service-sector': buildSubtopics('c10-ss-service-sector', 'social-studies', 'Service Sector', undefined, 'service-sector', undefined, [
    { slug: 'growth-of-services', title: 'Importance of the Service Sector', definition: 'Delivers intangible services—IT, banking, hospitals, education, telecom—leading India’s GDP share.', example: 'UPI digital payments transformed everyday banking across towns and villages.', examPoint: 'Explain how services support both agriculture and manufacturing.' },
    { slug: 'employment-challenges', title: 'Skill Development & Modern Careers', definition: 'High-skill tech jobs expand quickly while informal services need fair wages and social security.', example: 'Digital literacy and vocational training raise youth employability.', examPoint: 'Contrast organized vs unorganized service sector jobs.' },
  ]),
  'c10-ss-consumer-awareness': buildSubtopics('c10-ss-consumer-awareness', 'social-studies', 'Consumer Awareness', undefined, 'consumer-awareness', undefined, [
    { slug: 'consumer-rights', title: 'Six Consumer Rights & Quality Marks', definition: 'Protects buyers against cheating through rights to safety, information, choice, hearing, redressal, and education.', example: 'Check ISI (appliances), Agmark (food), BIS Hallmark (gold), MRP, and expiry date.', examPoint: 'India celebrates National Consumer Day on December 24.' },
    { slug: 'consumer-forums', title: 'Three-Tier Consumer Grievance Forums', definition: 'Consumers can file complaints cleanly at District, State, or National Commissions.', example: 'Keep purchase bills/receipts as proof when filing warranty claims.', examPoint: 'Explain right to redressal clearly with one example.' },
  ]),
  'c10-ss-economic-system': buildSubtopics('c10-ss-economic-system', 'social-studies', 'Economic System', undefined, 'economics-market', undefined, [
    { slug: 'capitalist-socialist', title: 'Capitalist vs Socialist Systems', definition: 'Capitalism relies on private ownership and market prices; socialism emphasizes public welfare planning.', example: 'Market competition drives innovation; public planning supports equity.', examPoint: 'Present key features cleanly in comparison format.' },
    { slug: 'mixed-economy', title: "India's Mixed Economy Model", definition: 'Blends private enterprise freedom with public welfare sectors (railways, schools, PDS).', example: 'Private tech firms operate alongside government hospitals and banks.', examPoint: 'Explain why India chose a balanced mixed economy after 1947.' },
  ]),
  'c10-ss-social-challenges': buildSubtopics('c10-ss-social-challenges', 'social-studies', 'Increase in Population, Unemployment, Communalism, Terrorism and Drug Addiction', undefined, 'social-challenges', undefined, [
    { slug: 'population-unemployment', title: 'Population Pressure & Unemployment', definition: 'Rapid population growth strains jobs, housing, and schools; skill training turns youth into an asset.', example: 'Vocational education and startups generate meaningful jobs.', examPoint: 'Highlight education and healthcare as key solutions.' },
    { slug: 'harmony-anti-drug', title: 'National Harmony, Peace & Drug Prevention', definition: 'Secular unity opposes communalism and terrorism; sports, awareness, and law enforcement fight addiction.', example: 'Youth counseling and community festivals promote safe healthy communities.', examPoint: 'Write practical citizen-level and government-level solutions.' },
  ]),
};

export function getSubtopicsForChapter(chapterId: string): SubtopicSpec[] {
  return CLASS_10_SUBTOPICS[chapterId] ?? [];
}

export function getSubtopicById(chapterId: string, subtopicId: string): SubtopicSpec | undefined {
  return (CLASS_10_SUBTOPICS[chapterId] ?? []).find((s) => s.id === subtopicId);
}
