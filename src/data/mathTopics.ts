import type { Topic } from './types';

export const MATH_TOPICS: Topic[] = [
  {
    id: 'cone',
    title: 'Cone',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Circular base tapering smoothly to one pointed vertex.',
    accent: 'violet',
    modelType: 'cone',
    modelHint: 'Orange dot marks the vertex · Teal rod is radius (r) · Coral rod is height (h)',
    definition:
      'A cone is a three-dimensional shape with a circular base and one pointed top.',
    classNotes: {
      '1-5':
        'Look at an ice cream cone or a birthday party hat! It has one flat round bottom and smoothly goes up to one pointy tip at the top.',
      '6-8':
        'A right circular cone is formed when a right triangle spins around one of its straight sides. It connects a flat circular base to a single apex directly above its center.',
      '9-10':
        'A right circular cone relates directly to the cylinder: three cones with the same radius and height fill exactly one cylinder, which is why Volume includes the factor 1/3. Use Pythagoras (l² = r² + h²) to find the slant height.',
    },
    properties: [
      'One circular base.',
      'One curved surface.',
      'One vertex.',
      'One curved edge.',
    ],
    formulas: [
      {
        label: 'Volume of a Cone',
        expression: 'Volume = 1/3 × π × r² × h',
        variables: [
          { symbol: 'π (pi)', meaning: 'A special number approximately equal to 3.14 or 22/7.' },
          { symbol: 'r', meaning: 'Radius — the distance from the center of the circular base to its outer edge.' },
          { symbol: 'h', meaning: 'Height — the straight vertical distance from the center of the base to the pointed top (vertex).' },
        ],
      },
      {
        label: 'Curved Surface Area',
        expression: 'CSA = π × r × l',
        variables: [
          { symbol: 'r', meaning: 'Radius of the circular base.' },
          { symbol: 'l', meaning: 'Slant height — distance along the slanted side from base edge to vertex (√(r² + h²)).' },
        ],
      },
      {
        label: 'Total Surface Area',
        expression: 'TSA = π × r × (r + l)',
        variables: [
          { symbol: 'π × r²', meaning: 'Area of the flat circular base.' },
          { symbol: 'π × r × l', meaning: 'Area of the curved side surface.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Volume of a Party Hat',
        problem: 'A cone-shaped party hat has radius r = 7 cm and height h = 12 cm. Find its volume (use π = 22/7).',
        steps: [
          'Write the formula: Volume = 1/3 × π × r² × h.',
          'Substitute the given values: 1/3 × (22/7) × 7 × 7 × 12.',
          'Cancel one 7 with the denominator 7: 1/3 × 22 × 7 × 12.',
          'Divide 12 by 3 to get 4: 22 × 7 × 4.',
          'Multiply: 154 × 4 = 616.',
        ],
        answer: '616 cm³',
      },
      {
        title: 'Finding Slant Height',
        problem: 'A traffic cone has radius 3 cm and height 4 cm. What is its slant height l?',
        steps: [
          'Notice radius, height, and slant height form a right triangle.',
          'Apply Pythagoras: l² = r² + h² = 3² + 4².',
          'Calculate: l² = 9 + 16 = 25.',
          'Take the square root: l = √25 = 5.',
        ],
        answer: '5 cm',
      },
    ],
    realLife: [
      'Ice cream waffle cones',
      'Birthday party hats',
      'Road safety traffic cones',
      'Kitchen funnels',
      'Sharpened pencil tips',
      'Volcano peaks & pine trees',
    ],
    funFact:
      'Three identical cones filled with water pour perfectly into one cylinder of the exact same radius and height!',
    diagram: {
      type: 'shape-geometry',
      title: 'Key Parts of a Cone',
      caption: 'Height (h), radius (r), and slant height (l) form a right triangle inside the cone.',
      shapeKind: 'cone',
      items: [
        { label: 'Vertex (Apex)', value: '1', detail: 'Single pointed top', accent: 'amber' },
        { label: 'Curved Surface', value: '1', detail: 'Smooth slanted side', accent: 'violet' },
        { label: 'Circular Base', value: '1', detail: 'Flat round bottom', accent: 'blue' },
        { label: 'Curved Edge', value: '1', detail: 'Boundary around base', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Vertex', info: 'The pointed tip directly above the center of the base.' },
      { name: 'Height (h)', info: 'Straight perpendicular line from base center to the vertex.' },
      { name: 'Radius (r)', info: 'Distance from base center to the curved outer edge.' },
      { name: 'Slant Height (l)', info: 'Shortest path along the curved surface from edge to tip.' },
    ],
  },
  {
    id: 'cylinder',
    title: 'Cylinder',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Two identical circular bases joined by a smooth curved tube.',
    accent: 'blue',
    modelType: 'cylinder',
    modelHint: 'Coral rod shows height (h) · Amber rod shows radius (r)',
    definition:
      'A cylinder is a three-dimensional shape with two flat, equal circular bases connected by one smooth curved surface.',
    classNotes: {
      '1-5': 'Think of a soup can, drum, or drinking glass. It rolls smoothly sideways and stacks flat on its round top and bottom!',
      '6-8': 'Imagine stacking hundreds of identical round coins one on top of another — the tall stack you form is a cylinder.',
      '9-10': 'Unrolling the curved side of a cylinder creates a rectangle with width 2πr (circumference) and height h, giving CSA = 2πrh.',
    },
    properties: [
      'Two flat circular bases of equal size.',
      'One curved surface.',
      'Two curved edges.',
      'Zero vertices (no sharp corners).',
    ],
    formulas: [
      {
        label: 'Volume of a Cylinder',
        expression: 'Volume = π × r² × h',
        variables: [
          { symbol: 'π', meaning: 'About 3.14 or 22/7.' },
          { symbol: 'r', meaning: 'Radius of either circular base.' },
          { symbol: 'h', meaning: 'Height between the two circular faces.' },
        ],
      },
      {
        label: 'Total Surface Area',
        expression: 'TSA = 2 × π × r × (r + h)',
        variables: [
          { symbol: '2πrh', meaning: 'Area of the wrapped curved side.' },
          { symbol: '2πr²', meaning: 'Combined area of top and bottom circles.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Water Tank Capacity',
        problem: 'A cylindrical drum has radius 7 cm and height 10 cm. Find its volume (π = 22/7).',
        steps: [
          'Formula: Volume = π × r² × h.',
          'Substitute: (22/7) × 7 × 7 × 10.',
          'Simplify: 22 × 7 × 10.',
          'Multiply: 154 × 10 = 1540.',
        ],
        answer: '1540 cm³',
      },
    ],
    realLife: ['Soda & soup cans', 'Water pipes', 'Drums', 'AA batteries', 'Wooden logs'],
    funFact: 'A cylinder can roll in a straight line while a cone rolls in a circle!',
    diagram: {
      type: 'shape-geometry',
      title: 'Parts of a Cylinder',
      caption: 'Equal parallel circular faces keep the width constant from bottom to top.',
      shapeKind: 'cylinder',
      items: [
        { label: 'Circular Bases', value: '2', detail: 'Top & bottom equal circles', accent: 'teal' },
        { label: 'Curved Surface', value: '1', detail: 'Unrolls into a rectangle', accent: 'blue' },
        { label: 'Curved Edges', value: '2', detail: 'Top and bottom rims', accent: 'violet' },
        { label: 'Vertices', value: '0', detail: 'No pointed corners', accent: 'coral' },
      ],
    },
    recommendedParts: [
      { name: 'Top & Bottom Faces', info: 'Two congruent parallel circles.' },
      { name: 'Height (h)', info: 'Perpendicular distance connecting the two bases.' },
      { name: 'Radius (r)', info: 'Half the width of the circular base.' },
    ],
  },
  {
    id: 'sphere',
    title: 'Sphere',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Perfectly round ball where every point is equidistant from center.',
    accent: 'violet',
    modelType: 'sphere',
    modelHint: 'Coral dot is the center · Rod shows constant radius (r)',
    definition:
      'A sphere is a perfectly round three-dimensional shape where every point on its surface is the same distance from the center.',
    classNotes: {
      '1-5': 'A sphere looks just like a football, marble, or orange. It rolls in every direction and has zero corners!',
      '6-8': 'Unlike a circle (flat 2D), a sphere has volume and takes up space in 3D. Every cross-section cut through a sphere is a circle.',
      '9-10': 'A sphere has the smallest surface area for any given volume — that is why soap bubbles and raindrops naturally form spheres!',
    },
    properties: [
      'One continuous curved surface.',
      'Zero flat faces.',
      'Zero edges.',
      'Zero vertices.',
    ],
    formulas: [
      {
        label: 'Volume of a Sphere',
        expression: 'Volume = 4/3 × π × r³',
        variables: [
          { symbol: 'r', meaning: 'Radius from the center to any point on the surface.' },
          { symbol: 'π', meaning: 'Constant approximately 3.14 or 22/7.' },
        ],
      },
      {
        label: 'Surface Area',
        expression: 'SA = 4 × π × r²',
        variables: [
          { symbol: '4πr²', meaning: 'Equal to the area of exactly 4 flat circles of radius r.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Surface Area of a Ball',
        problem: 'Find the surface area of a rubber ball with radius 7 cm (π = 22/7).',
        steps: [
          'Formula: Surface Area = 4 × π × r².',
          'Substitute: 4 × (22/7) × 7 × 7.',
          'Cancel 7: 4 × 22 × 7.',
          'Calculate: 88 × 7 = 616.',
        ],
        answer: '616 cm²',
      },
    ],
    realLife: ['Earth & planets', 'Footballs & marbles', 'Soap bubbles', 'Oranges', 'Balloons'],
    funFact: 'The outer surface area of a sphere equals the area of 4 flat circles drawn with the same radius.',
    diagram: {
      type: 'shape-geometry',
      title: 'Geometry of a Sphere',
      caption: 'Every direction from the center to the surface measures exactly one radius (r).',
      shapeKind: 'sphere',
      items: [
        { label: 'Center', value: '1', detail: 'Exact middle point inside', accent: 'coral' },
        { label: 'Radius (r)', value: 'Equal', detail: 'Same in every direction', accent: 'amber' },
        { label: 'Flat Faces', value: '0', detail: 'One smooth curved surface', accent: 'blue' },
        { label: 'Vertices & Edges', value: '0', detail: 'No corners or ridges', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Center', info: 'Point equally distant from every spot on the outer skin.' },
      { name: 'Great Circle', info: 'Largest circle cut around the middle, like Earth’s Equator.' },
      { name: 'Radius (r)', info: 'Distance from center to the surface.' },
    ],
  },
  {
    id: 'cube',
    title: 'Cube',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Six identical square faces meeting at clean right angles.',
    accent: 'violet',
    modelType: 'cube',
    modelHint: 'Amber spheres mark all 8 vertices · Coral rod shows space diagonal',
    definition:
      'A cube is a three-dimensional solid box made of six identical square faces, twelve equal edges, and eight corners.',
    classNotes: {
      '1-5': 'A dice or Rubik’s cube is a cube! Every single flat side is an exact square of the same size.',
      '6-8': 'Because length, width, and height are all equal (side = a), finding volume and surface area is super fast.',
      '9-10': 'A cube is one of the 5 Platonic solids. Its internal space diagonal equals a√3, connecting two opposite vertices through the center.',
    },
    properties: [
      '6 equal square faces.',
      '12 equal straight edges.',
      '8 vertices (corners).',
      'Every angle between neighboring faces is 90°.',
    ],
    formulas: [
      {
        label: 'Volume of a Cube',
        expression: 'Volume = a³',
        variables: [{ symbol: 'a', meaning: 'Length of one edge (side) of the cube.' }],
      },
      {
        label: 'Total Surface Area',
        expression: 'TSA = 6 × a²',
        variables: [{ symbol: 'a²', meaning: 'Area of one square face, multiplied by 6 faces.' }],
      },
    ],
    examples: [
      {
        title: 'Gift Box Volume',
        problem: 'A cube-shaped gift box has edge length a = 5 cm. Find its volume and total surface area.',
        steps: [
          'Volume = a³ = 5 × 5 × 5 = 125 cm³.',
          'Area of one face = a² = 5 × 5 = 25 cm².',
          'Total Surface Area = 6 × 25 = 150 cm².',
        ],
        answer: 'Volume = 125 cm³, TSA = 150 cm²',
      },
    ],
    realLife: ['Board game dice', 'Rubik’s cubes', 'Ice cubes', 'Sugar cubes', 'Storage boxes'],
    funFact: 'Euler’s rule works perfectly on a cube: Faces (6) + Vertices (8) − Edges (12) = 2!',
    diagram: {
      type: 'shape-geometry',
      title: 'Cube Count Check (F + V − E = 2)',
      caption: 'Every side length equals a, making all 6 square faces congruent.',
      shapeKind: 'cube',
      items: [
        { label: 'Square Faces', value: '6', detail: 'All identical size', accent: 'violet' },
        { label: 'Equal Edges', value: '12', detail: 'All length a', accent: 'teal' },
        { label: 'Vertices', value: '8', detail: 'Right-angle corners', accent: 'amber' },
        { label: 'Space Diagonal', value: 'a√3', detail: 'Corner to opposite corner', accent: 'coral' },
      ],
    },
    recommendedParts: [
      { name: 'Face', info: 'Flat square panel; there are 6 around the cube.' },
      { name: 'Edge (a)', info: 'Straight line where two faces meet.' },
      { name: 'Vertex', info: 'Corner where 3 edges and 3 faces meet.' },
    ],
  },
  {
    id: 'cuboid',
    title: 'Cuboid',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Six rectangular faces with distinct length, breadth, and height.',
    accent: 'teal',
    modelType: 'cuboid',
    modelHint: 'Coral = length (l) · Violet = breadth (b) · Blue = height (h)',
    definition:
      'A cuboid (rectangular prism) is a 3D shape with six rectangular faces where opposite faces are equal and parallel.',
    classNotes: {
      '1-5': 'Books, bricks, and shoeboxes are cuboids! Just like a stretched cube, opposite sides match each other.',
      '6-8': 'A cuboid has three measurements: length (l), breadth (b), and height (h).',
      '9-10': 'Every cuboid satisfies F + V − E = 2. Its longest straight rod inside (space diagonal) equals √(l² + b² + h²).',
    },
    properties: [
      '6 rectangular faces (opposite pairs equal).',
      '12 edges grouped into 3 equal sets of 4.',
      '8 vertices.',
      'All face angles are 90°.',
    ],
    formulas: [
      {
        label: 'Volume of a Cuboid',
        expression: 'Volume = l × b × h',
        variables: [
          { symbol: 'l', meaning: 'Length (longest horizontal edge).' },
          { symbol: 'b', meaning: 'Breadth or width (depth edge).' },
          { symbol: 'h', meaning: 'Height (vertical edge).' },
        ],
      },
      {
        label: 'Total Surface Area',
        expression: 'TSA = 2 × (lb + bh + hl)',
        variables: [
          { symbol: 'lb, bh, hl', meaning: 'Areas of the three unique rectangular face pairs.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Fish Aquarium Volume',
        problem: 'A cuboid aquarium is 8 cm long, 5 cm wide, and 4 cm high. Find its volume.',
        steps: [
          'Write formula: V = l × b × h.',
          'Substitute: V = 8 × 5 × 4.',
          'Multiply: 40 × 4 = 160.',
        ],
        answer: '160 cm³',
      },
    ],
    realLife: ['Textbooks', 'Bricks', 'Shoeboxes', 'Classrooms', 'Cupboards'],
    funFact: 'A cube is simply a special cuboid where length = breadth = height!',
    diagram: {
      type: 'shape-geometry',
      title: 'Three Dimensions of a Cuboid',
      caption: 'Opposite rectangular faces always share the exact same area.',
      shapeKind: 'cuboid',
      items: [
        { label: 'Length (l)', value: '4 edges', detail: 'Left to right', accent: 'coral' },
        { label: 'Breadth (b)', value: '4 edges', detail: 'Front to back', accent: 'violet' },
        { label: 'Height (h)', value: '4 edges', detail: 'Bottom to top', accent: 'blue' },
        { label: 'Faces', value: '6', detail: '3 matching pairs', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Length (l)', info: 'Primary horizontal side measurement.' },
      { name: 'Breadth (b)', info: 'Depth measured front to back.' },
      { name: 'Height (h)', info: 'Vertical distance between top and bottom faces.' },
    ],
  },
  {
    id: 'triangle',
    title: 'Triangle',
    subject: 'mathematics',
    categoryLabel: '2D Polygon',
    shortDesc: 'Three straight sides enclosing angles that always sum to 180°.',
    accent: 'coral',
    modelType: 'triangle',
    modelHint: 'Teal rod marks vertical height (h) · Violet rod marks base (b)',
    definition:
      'A triangle is a flat closed polygon with three straight sides, three vertices, and three interior angles that always add up to 180°.',
    classNotes: {
      '1-5': 'Count the corners of a pizza slice or a mountain peak — three sides and three corners make a triangle!',
      '6-8': 'Triangles are grouped by sides (equilateral, isosceles, scalene) and by angles (acute, right, obtuse).',
      '9-10': 'Triangles are the strongest rigid shape in engineering! Right triangles unlock Pythagoras’ theorem and trigonometry.',
    },
    properties: [
      '3 straight sides.',
      '3 vertices (corners).',
      'Sum of all 3 interior angles = 180°.',
      'Any two sides added together are longer than the third side.',
    ],
    formulas: [
      {
        label: 'Area of a Triangle',
        expression: 'Area = 1/2 × b × h',
        variables: [
          { symbol: 'b', meaning: 'Length of the bottom base side.' },
          { symbol: 'h', meaning: 'Height drawn straight at 90° from base to opposite corner.' },
        ],
      },
      {
        label: 'Perimeter',
        expression: 'Perimeter = a + b + c',
        variables: [{ symbol: 'a, b, c', meaning: 'Lengths of the three outer sides.' }],
      },
    ],
    examples: [
      {
        title: 'Garden Sail Area',
        problem: 'A triangular flag has base 10 cm and height 6 cm. Find its area.',
        steps: [
          'Formula: Area = 1/2 × b × h.',
          'Substitute: 1/2 × 10 × 6.',
          'Calculate: 5 × 6 = 30.',
        ],
        answer: '30 cm²',
      },
    ],
    realLife: ['Pizza slices', 'Yield road signs', 'Bridge trusses', 'Roof gables', 'Sailboat sails'],
    funFact: 'Bridges and towers use triangles because a triangle cannot bend sideways without changing a side length.',
    diagram: {
      type: 'shape-geometry',
      title: 'Triangle Building Blocks',
      caption: 'No matter how tall or wide, interior angles always sum to 180°.',
      shapeKind: 'triangle',
      items: [
        { label: 'Sides', value: '3', detail: 'Straight edges', accent: 'coral' },
        { label: 'Vertices', value: '3', detail: 'Corner points', accent: 'blue' },
        { label: 'Angle Sum', value: '180°', detail: 'Always constant', accent: 'amber' },
        { label: 'Area Rule', value: '½bh', detail: 'Half of matching rectangle', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Base (b)', info: 'Side the triangle rests on.' },
      { name: 'Altitude (h)', info: 'Perpendicular height to the top vertex.' },
      { name: 'Vertex', info: 'Point where two straight sides meet.' },
    ],
  },
  {
    id: 'rectangle',
    title: 'Rectangle',
    subject: 'mathematics',
    categoryLabel: '2D Polygon',
    shortDesc: 'Four-sided polygon with equal opposite sides and 90° corners.',
    accent: 'blue',
    modelType: 'rectangle',
    modelHint: 'Teal = length (l) · Violet = breadth (b) · Coral = diagonal (d)',
    definition:
      'A rectangle is a four-sided flat shape whose opposite sides are equal and parallel, and all four corner angles are right angles (90°).',
    classNotes: {
      '1-5': 'Doors, notebooks, and TV screens are rectangles! It has two long sides and two shorter sides.',
      '6-8': 'Perimeter adds all four edges together, while area multiplies length by breadth to count unit squares inside.',
      '9-10': 'The two diagonals of a rectangle are equal in length (d = √(l² + b²)) and bisect each other cleanly.',
    },
    properties: [
      '4 straight sides (opposite pairs equal).',
      '4 right angles (each 90°; sum = 360°).',
      '2 equal diagonals that cut each other in half.',
      '2 lines of symmetry.',
    ],
    formulas: [
      {
        label: 'Area of a Rectangle',
        expression: 'Area = l × b',
        variables: [
          { symbol: 'l', meaning: 'Length (longer side).' },
          { symbol: 'b', meaning: 'Breadth or width (shorter side).' },
        ],
      },
      {
        label: 'Perimeter',
        expression: 'Perimeter = 2 × (l + b)',
        variables: [{ symbol: 'l + b', meaning: 'Length plus breadth, doubled for all 4 sides.' }],
      },
    ],
    examples: [
      {
        title: 'Notebook Cover Area',
        problem: 'A notebook is 24 cm long and 18 cm wide. Find its area and perimeter.',
        steps: [
          'Area = l × b = 24 × 18 = 432 cm².',
          'Perimeter = 2 × (24 + 18) = 2 × 42 = 84 cm.',
        ],
        answer: 'Area = 432 cm², Perimeter = 84 cm',
      },
    ],
    realLife: ['Smartphones & TV screens', 'Doors & windows', 'Playing cards', 'Whiteboards', 'Soccer fields'],
    funFact: 'Every single square is also a rectangle — it is simply a rectangle where all 4 sides are equal!',
    diagram: {
      type: 'shape-geometry',
      title: 'Rectangle Features',
      caption: 'Four 90° angles create equal opposite sides and identical diagonals.',
      shapeKind: 'rectangle',
      items: [
        { label: 'Opposite Sides', value: 'Equal', detail: 'Parallel pairs', accent: 'blue' },
        { label: 'Corner Angles', value: '90°', detail: 'Sum equals 360°', accent: 'teal' },
        { label: 'Diagonals', value: '2', detail: 'Equal & bisecting', accent: 'coral' },
        { label: 'Symmetry Lines', value: '2', detail: 'Horizontal & vertical', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Length (l)', info: 'Longer pair of parallel sides.' },
      { name: 'Breadth (b)', info: 'Shorter pair of parallel sides.' },
      { name: 'Diagonal', info: 'Straight segment linking opposite corners.' },
    ],
  },
  {
    id: 'square',
    title: 'Square',
    subject: 'mathematics',
    categoryLabel: '2D Polygon',
    shortDesc: 'Four equal straight sides with four perfect 90° right angles.',
    accent: 'violet',
    modelType: 'square',
    modelHint: 'Diagonals cross at exactly 90° right at the white center dot',
    definition:
      'A square is a regular four-sided polygon where all four sides have the exact same length and every corner angle is 90°.',
    classNotes: {
      '1-5': 'Chessboard tiles and sticky notes are squares! All four sides match perfectly.',
      '6-8': 'Because all sides equal s, Area = s × s = s² and Perimeter = 4s.',
      '9-10': 'A square’s diagonals are equal, bisect each other at 90°, and split the square into two 45°-45°-90° right triangles.',
    },
    properties: [
      '4 equal straight sides.',
      '4 right angles (90° each).',
      'Diagonals are equal and meet at 90°.',
      '4 lines of symmetry.',
    ],
    formulas: [
      {
        label: 'Area of a Square',
        expression: 'Area = s²',
        variables: [{ symbol: 's', meaning: 'Length of any one side.' }],
      },
      {
        label: 'Perimeter',
        expression: 'Perimeter = 4 × s',
        variables: [{ symbol: '4 × s', meaning: 'Four equal sides added together.' }],
      },
    ],
    examples: [
      {
        title: 'Floor Tile Perimeter & Area',
        problem: 'A square floor tile has side length 9 cm. Find its area and perimeter.',
        steps: [
          'Area = s² = 9 × 9 = 81 cm².',
          'Perimeter = 4 × 9 = 36 cm.',
        ],
        answer: 'Area = 81 cm², Perimeter = 36 cm',
      },
    ],
    realLife: ['Chessboard squares', 'Floor tiles', 'Sticky notes', 'Window panes', 'Cracker biscuits'],
    funFact: 'For a fixed perimeter, a square always encloses MORE area than any other rectangle!',
    diagram: {
      type: 'shape-geometry',
      title: 'Perfect Symmetry of a Square',
      caption: 'All sides equal s and both diagonals cross perpendicularly.',
      shapeKind: 'square',
      items: [
        { label: 'Equal Sides', value: '4', detail: 'Every side length s', accent: 'violet' },
        { label: 'Right Angles', value: '4 × 90°', detail: 'Adds to 360°', accent: 'teal' },
        { label: 'Diagonal Crossing', value: '90°', detail: 'Perpendicular bisectors', accent: 'amber' },
        { label: 'Symmetry Lines', value: '4', detail: 'Sides + diagonals', accent: 'coral' },
      ],
    },
    recommendedParts: [
      { name: 'Side (s)', info: 'All four outer edges share the exact same measure.' },
      { name: 'Diagonals', info: 'Two equal lines intersecting at a 90° center.' },
      { name: 'Corner Vertex', info: 'Four crisp right-angle corners.' },
    ],
  },
  {
    id: 'circle',
    title: 'Circle',
    subject: 'mathematics',
    categoryLabel: '2D Curve',
    shortDesc: 'Smooth closed curve whose points stay equidistant from the center.',
    accent: 'teal',
    modelType: 'circle',
    modelHint: 'Coral dot = center · Amber rod = radius · White rod = chord',
    definition:
      'A circle is a flat round shape made of all points that sit at the exact same distance (the radius) from one center point.',
    classNotes: {
      '1-5': 'Wheels, clocks, and coins are circles! It is completely smooth with no corners at all.',
      '6-8': 'The distance across through the center is the diameter (d = 2r). The distance around the outside is the circumference.',
      '9-10': 'Every circle’s circumference divided by its diameter gives the timeless constant π ≈ 3.14159.',
    },
    properties: [
      'One center point.',
      'Zero straight sides and zero corners.',
      'Diameter is always twice the radius (d = 2r).',
      'Infinite lines of symmetry through the center.',
    ],
    formulas: [
      {
        label: 'Area of a Circle',
        expression: 'Area = π × r²',
        variables: [
          { symbol: 'π', meaning: 'Ratio of circumference to diameter (≈ 3.14 or 22/7).' },
          { symbol: 'r', meaning: 'Radius — distance from center to outer edge.' },
        ],
      },
      {
        label: 'Circumference (Perimeter)',
        expression: 'C = 2 × π × r',
        variables: [{ symbol: '2 × r', meaning: 'Equals the full diameter (d).' }],
      },
    ],
    examples: [
      {
        title: 'Circumference of a Bicycle Wheel',
        problem: 'A circular wheel has radius 14 cm. Find its circumference (π = 22/7).',
        steps: [
          'Formula: C = 2 × π × r.',
          'Substitute: 2 × (22/7) × 14.',
          'Simplify 14 ÷ 7 = 2: 2 × 22 × 2.',
          'Multiply: 44 × 2 = 88.',
        ],
        answer: '88 cm',
      },
    ],
    realLife: ['Bicycle wheels', 'Wall clocks', 'Coins', 'Bangles', 'Plates & pizzas'],
    funFact: 'Wheels work best as circles because every spoke has the same radius, keeping the ride perfectly level!',
    diagram: {
      type: 'shape-geometry',
      title: 'Parts of a Circle',
      caption: 'Diameter equals 2 × radius, and every chord stays inside the curve.',
      shapeKind: 'circle',
      items: [
        { label: 'Center', value: '1', detail: 'Exact middle point', accent: 'coral' },
        { label: 'Radius (r)', value: 'd ÷ 2', detail: 'Center to edge', accent: 'amber' },
        { label: 'Diameter (d)', value: '2 × r', detail: 'Longest chord', accent: 'violet' },
        { label: 'Circumference', value: '2πr', detail: 'Distance around', accent: 'blue' },
      ],
    },
    recommendedParts: [
      { name: 'Center', info: 'Anchor point equidistant from every edge point.' },
      { name: 'Radius (r)', info: 'Segment joining center to circumference.' },
      { name: 'Chord', info: 'Line segment joining any two points on the circle.' },
    ],
  },
  {
    id: 'pyramid',
    title: 'Pyramid',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Square polygon base with four triangular faces meeting at an apex.',
    accent: 'amber',
    modelType: 'pyramid',
    modelHint: 'Coral rod is vertical height (h) · Teal rod is slant height (l)',
    definition:
      'A square pyramid is a three-dimensional solid with a flat square base and four triangular faces that slope up to meet at one common vertex (apex).',
    classNotes: {
      '1-5': 'Just like the famous pyramids of Egypt! It has a flat bottom and pointy triangular sides.',
      '6-8': 'Unlike a cone (round base), a pyramid has a flat polygon base and flat triangular side faces.',
      '9-10': 'Like a cone, a pyramid takes up exactly 1/3 the volume of a prism with the same base area and height.',
    },
    properties: [
      '5 faces total (1 square base + 4 triangular faces).',
      '8 straight edges.',
      '5 vertices (4 base corners + 1 apex).',
      'Euler’s check: 5 + 5 − 8 = 2.',
    ],
    formulas: [
      {
        label: 'Volume of a Pyramid',
        expression: 'Volume = 1/3 × Base Area × h',
        variables: [
          { symbol: 'Base Area', meaning: 'For a square base of side s, Base Area = s².' },
          { symbol: 'h', meaning: 'Vertical height from base center to the apex.' },
        ],
      },
      {
        label: 'Surface Area (Square Base)',
        expression: 'TSA = s² + 2 × s × l',
        variables: [
          { symbol: 's', meaning: 'Side length of the square base.' },
          { symbol: 'l', meaning: 'Slant height down the middle of one triangular face.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Model Pyramid Volume',
        problem: 'A square pyramid has base side 6 cm and vertical height 10 cm. Find its volume.',
        steps: [
          'Find Base Area: s² = 6 × 6 = 36 cm².',
          'Apply formula: V = 1/3 × Base Area × h.',
          'Substitute: 1/3 × 36 × 10.',
          'Calculate: 12 × 10 = 120.',
        ],
        answer: '120 cm³',
      },
    ],
    realLife: ['Great Pyramids of Giza', 'Camping tents', 'Louvre glass pyramid', 'Roof peaks'],
    funFact: 'Three pyramids of the same base and height fit together to fill one matching cube or prism!',
    diagram: {
      type: 'shape-geometry',
      title: 'Square Pyramid Anatomy',
      caption: 'Four triangular sides meet at one shared apex point.',
      shapeKind: 'pyramid',
      items: [
        { label: 'Faces', value: '5', detail: '1 square + 4 triangles', accent: 'amber' },
        { label: 'Edges', value: '8', detail: '4 base + 4 slanted', accent: 'coral' },
        { label: 'Vertices', value: '5', detail: '4 bottom + 1 apex', accent: 'violet' },
        { label: 'Volume Factor', value: '1/3', detail: 'Of matching prism', accent: 'blue' },
      ],
    },
    recommendedParts: [
      { name: 'Apex', info: 'Top vertex where all triangular sides join.' },
      { name: 'Base Face', info: 'Flat square foundation supporting the pyramid.' },
      { name: 'Slant Height', info: 'Height along a tilted triangular face.' },
    ],
  },
  {
    id: 'prism',
    title: 'Prism',
    subject: 'mathematics',
    categoryLabel: '3D Solid',
    shortDesc: 'Two matching triangular ends joined by three rectangular side faces.',
    accent: 'blue',
    modelType: 'prism',
    modelHint: 'Violet faces are matching triangular bases · Coral rod is length (L)',
    definition:
      'A triangular prism is a three-dimensional solid with two identical parallel triangular ends connected by three flat rectangular faces.',
    classNotes: {
      '1-5': 'Think of a tent or a triangular chocolate bar! If you slice it along its length, every slice stays the same triangle.',
      '6-8': 'Volume of ANY prism is simply the area of its front shape (cross-section) multiplied by its length.',
      '9-10': 'In physics, glass triangular prisms also refract white sunlight into the seven rainbow colors of the spectrum!',
    },
    properties: [
      '5 faces (2 identical triangles + 3 rectangles).',
      '9 straight edges.',
      '6 vertices.',
      'Uniform triangular cross-section from end to end.',
    ],
    formulas: [
      {
        label: 'Volume of a Prism',
        expression: 'Volume = Base Area × Length',
        variables: [
          { symbol: 'Base Area', meaning: 'For a triangle: 1/2 × base × triangle height.' },
          { symbol: 'Length', meaning: 'Distance connecting the two triangular ends.' },
        ],
      },
      {
        label: 'Total Surface Area',
        expression: 'TSA = 2 × (Base Area) + (Perimeter × Length)',
        variables: [
          { symbol: 'Perimeter', meaning: 'Sum of the 3 sides of the triangular face.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Triangular Prism Volume',
        problem: 'A prism has a triangular base of area 15 cm² and length 8 cm. Find its volume.',
        steps: [
          'Write formula: Volume = Base Area × Length.',
          'Substitute: 15 × 8.',
          'Calculate: 120.',
        ],
        answer: '120 cm³',
      },
    ],
    realLife: ['Optical glass prisms', 'Camping tents', 'Toblerone boxes', 'Roof structures', 'Door wedges'],
    funFact: 'Glass prisms split white sunlight into red, orange, yellow, green, blue, indigo, and violet!',
    diagram: {
      type: 'shape-geometry',
      title: 'Triangular Prism Parts',
      caption: 'Equal parallel triangular faces create a steady cross-section.',
      shapeKind: 'prism',
      items: [
        { label: 'Faces', value: '5', detail: '2 triangles + 3 rectangles', accent: 'blue' },
        { label: 'Edges', value: '9', detail: '3 on each end + 3 along length', accent: 'violet' },
        { label: 'Vertices', value: '6', detail: '3 per triangular base', accent: 'amber' },
        { label: 'Cross-Section', value: 'Same', detail: 'Identical triangle anywhere', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Triangular Bases', info: 'Two congruent parallel ends.' },
      { name: 'Lateral Faces', info: 'Three rectangular faces connecting the ends.' },
      { name: 'Length (L)', info: 'Distance between the two triangular caps.' },
    ],
  },
];
