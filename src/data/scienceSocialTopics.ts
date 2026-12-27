import type { Topic } from './types';

export const BIOLOGY_TOPICS: Topic[] = [
  {
    id: 'human-heart',
    title: 'Human Heart',
    subject: 'biology',
    categoryLabel: 'Biology · Circulation',
    shortDesc: 'Four-chambered muscular pump delivering oxygen-rich blood everywhere.',
    accent: 'coral',
    modelType: 'human-heart',
    modelHint: '',
    staticImage: '/src/assets/images/sci_human_heart_1798348323611.jpg',
    staticImageAlt: 'Realistic static 3D medical cutaway model of the human heart showing chambers and vessels',
    definition:
      'The human heart is a muscular organ about the size of your fist that pumps blood continuously through arteries and veins to deliver oxygen and nutrients to the whole body.',
    classNotes: {
      '1-5': 'Put your hand on the left side of your chest — that gentle thump-thump is your heart sending fresh blood to your arms, legs, and brain!',
      '6-8': 'The heart has 4 chambers: two upper atria (receiving blood) and two lower ventricles (pumping blood). Valves prevent blood from flowing backward.',
      '9-10': 'The heart operates a double circulation loop: pulmonary circulation sends deoxygenated blood to the lungs, while systemic circulation pushes oxygenated blood through the aorta to the body.',
    },
    properties: [
      '4 chambers: right atrium, right ventricle, left atrium, left ventricle.',
      'Red side carries oxygen-rich blood; blue side carries oxygen-poor blood.',
      'Beats roughly 60–100 times per minute at rest.',
      'One-way valves keep blood moving smoothly forward.',
    ],
    formulas: [
      {
        label: 'Cardiac Output',
        expression: 'CO = Heart Rate × Stroke Volume',
        variables: [
          { symbol: 'Heart Rate', meaning: 'Beats per minute (bpm).' },
          { symbol: 'Stroke Volume', meaning: 'Amount of blood pumped in one single beat (~70 mL).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Heartbeats in an Hour',
        problem: 'If a resting heart beats 72 times per minute, how many times does it beat in 1 hour?',
        steps: [
          'There are 60 minutes in 1 hour.',
          'Multiply beats per minute by 60: 72 × 60.',
          'Calculate: 4,320 beats.',
        ],
        answer: '4,320 beats per hour',
      },
    ],
    realLife: ['Feeling your pulse on your wrist', 'Stethoscope checkups', 'Faster heartbeat during running'],
    funFact: 'Your heart pumps around 7,000 liters of blood every single day — enough to fill a small swimming pool each month!',
    diagram: {
      type: 'cycle-flow',
      title: 'Double Blood Flow Cycle',
      caption: 'Blood travels in a continuous figure-eight path through heart, lungs, and body.',
      items: [
        { label: 'Right Side', value: 'To Lungs', detail: 'Collects fresh oxygen', accent: 'blue' },
        { label: 'Lungs', value: 'Gas Swap', detail: 'Drops CO₂, gains O₂', accent: 'teal' },
        { label: 'Left Side', value: 'To Body', detail: 'Strong muscular pump', accent: 'coral' },
        { label: 'Body Cells', value: 'Energy', detail: 'Uses oxygen, returns blood', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Aorta', info: 'Largest artery carrying oxygen-rich blood to the body.' },
      { name: 'Left Ventricle', info: 'Thickest muscular chamber pumping blood far and wide.' },
      { name: 'Right Atrium', info: 'Upper receiving room for blood returning from the body.' },
    ],
  },
  {
    id: 'human-digestive-system',
    title: 'Human Digestive System',
    subject: 'biology',
    categoryLabel: 'Biology · Nutrition',
    shortDesc: 'Long winding pathway turning meals into tiny absorbable nutrients.',
    accent: 'coral',
    modelType: 'human-digestive-system',
    modelHint: '',
    staticImage: '/src/assets/images/sci_digestive_system_1798348325262.jpg',
    staticImageAlt: 'Realistic static 3D anatomical model of the human digestive system showing esophagus, liver, stomach, and intestines',
    definition:
      'The digestive system breaks food down into tiny nutrients like glucose, amino acids, and vitamins that your blood can absorb for growth and energy.',
    classNotes: {
      '1-5': 'Chewing starts the magic in your mouth! Food slides down a tube to your tummy (stomach), where juices turn it into energy soup.',
      '6-8': 'Key stages follow a clear order: Mouth → Esophagus → Stomach → Small Intestine (absorbs nutrients) → Large Intestine (absorbs water).',
      '9-10': 'Enzymes such as amylase, pepsin, and lipase speed up chemical digestion, while finger-like villi in the small intestine dramatically widen absorption area.',
    },
    properties: [
      'Begins mechanically and chemically inside the mouth.',
      'Liver supplies bile to help digest fats.',
      'Most nutrient absorption happens in the small intestine.',
      'Large intestine absorbs water before waste exits.',
    ],
    formulas: [],
    examples: [
      {
        title: 'Journey Length',
        problem: 'The small intestine is about 6 m long and the large intestine is 1.5 m long. What is their combined length?',
        steps: ['Add the two lengths: 6 m + 1.5 m.', 'Total = 7.5 meters.'],
        answer: '7.5 meters',
      },
    ],
    realLife: ['Chewing starch until it tastes slightly sweet', 'Feeling hungry when the stomach empties', 'Staying hydrated for smooth digestion'],
    funFact: 'Even if you stood on your head, esophagus muscles (peristalsis) still push food toward your stomach!',
    diagram: {
      type: 'step-ladder',
      title: 'Food Journey Step by Step',
      caption: 'Each organ adds specialized juices or absorbs what the body needs.',
      items: [
        { label: '1. Mouth', value: 'Chew', detail: 'Teeth & saliva start breakdown', accent: 'amber' },
        { label: '2. Stomach', value: 'Churn', detail: 'Acid & enzymes break protein', accent: 'coral' },
        { label: '3. Small Intestine', value: 'Absorb', detail: 'Nutrients enter bloodstream', accent: 'teal' },
        { label: '4. Large Intestine', value: 'Dry', detail: 'Water returns to the body', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Esophagus', info: 'Muscular food pipe leading down from throat to stomach.' },
      { name: 'Stomach', info: 'J-shaped muscular sac that churns food with digestive juice.' },
      { name: 'Small Intestine', info: 'Coiled tube absorbing nearly all food nutrients.' },
    ],
  },
  {
    id: 'plant-cell',
    title: 'Plant Cell',
    subject: 'biology',
    categoryLabel: 'Biology · Cell Structure',
    shortDesc: 'Hexagonal green living unit with rigid cell wall and chloroplasts.',
    accent: 'teal',
    modelType: 'plant-cell',
    modelHint: '',
    staticImage: '/src/assets/images/ap10_plant_animal_cells_1798347479573.jpg',
    staticImageAlt: 'Realistic static 3D cutaway model of a green plant cell with cell wall, chloroplasts, and central vacuole',
    definition:
      'A plant cell is the basic building block of plants, recognized by its sturdy outer cell wall, large central vacuole, and green chloroplasts that make food from sunlight.',
    classNotes: {
      '1-5': 'Plants cannot walk to a kitchen, so their tiny green rooms (chloroplasts) cook food right inside their leaves using sunlight!',
      '6-8': 'Plant cells contain three signature features missing in animal cells: a rigid cell wall, chloroplasts, and a giant water-filled vacuole.',
      '9-10': 'Chloroplasts hold chlorophyll inside thylakoid membranes to run photosynthesis, while cellulose walls maintain turgor pressure so stems stay upright.',
    },
    properties: [
      'Rigid cellulose cell wall gives a boxy hexagonal shape.',
      'Chloroplasts capture sunlight to produce glucose.',
      'One large central vacuole stores water and keeps the plant firm.',
      'Nucleus acts as the command center storing DNA.',
    ],
    formulas: [
      {
        label: 'Photosynthesis Equation',
        expression: '6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂',
        variables: [
          { symbol: 'CO₂ + H₂O', meaning: 'Carbon dioxide and water absorbed by the plant.' },
          { symbol: 'C₆H₁₂O₆', meaning: 'Glucose sugar food created by chloroplasts.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Why Watered Plants Stand Tall',
        problem: 'What happens to a plant leaf when its central vacuoles lose water?',
        steps: [
          'Vacuoles shrink when water leaves the cell.',
          'Internal pressure against the cell wall drops.',
          'Leaves droop (wilt) until watered again.',
        ],
        answer: 'The plant wilts because turgor pressure drops.',
      },
    ],
    realLife: ['Crisp green lettuce leaves', 'Tall sturdy tree trunks', 'Wilting flowers perk up after watering'],
    funFact: 'Every breath of fresh oxygen you inhale began inside green plant chloroplasts!',
    diagram: {
      type: 'layers-stack',
      title: 'Plant Cell Key Organelles',
      caption: 'Outer protection surrounds sunlight factories and water storage.',
      items: [
        { label: 'Cell Wall', value: 'Rigid', detail: 'Cellulose armor giving shape', accent: 'teal' },
        { label: 'Central Vacuole', value: 'Storage', detail: 'Holds water for firmness', accent: 'blue' },
        { label: 'Chloroplasts', value: 'Solar', detail: 'Turns sunlight into food', accent: 'amber' },
        { label: 'Nucleus', value: 'Control', detail: 'Stores cell DNA instructions', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Cell Wall', info: 'Outer green protective boundary giving boxy support.' },
      { name: 'Chloroplast', info: 'Green capsule capturing sunlight for photosynthesis.' },
      { name: 'Central Vacuole', info: 'Large blue water sac maintaining cell firmness.' },
    ],
  },
  {
    id: 'animal-cell',
    title: 'Animal Cell',
    subject: 'biology',
    categoryLabel: 'Biology · Cell Structure',
    shortDesc: 'Flexible rounded eukaryotic cell powered by mitochondria.',
    accent: 'violet',
    modelType: 'animal-cell',
    modelHint: '',
    staticImage: '/src/assets/images/ap10_plant_animal_cells_1798347479573.jpg',
    staticImageAlt: 'Realistic static 3D cutaway model comparing plant cell and rounded animal cell organelles',
    definition:
      'An animal cell is the flexible, rounded microscopic unit forming tissues and organs in animals and humans, enclosed by a soft plasma membrane.',
    classNotes: {
      '1-5': 'Your skin, hair, and muscles are made of trillions of tiny bouncy bubble-like cells working as a team!',
      '6-8': 'Without a rigid cell wall, animal cells take varied shapes. Mitochondria release usable energy from food.',
      '9-10': 'Eukaryotic animal cells coordinate proteins via the nucleus → ER → Golgi apparatus → vesicles pathway while lysosomes recycle worn parts.',
    },
    properties: [
      'Flexible cell membrane (no rigid cell wall).',
      'Contains no chloroplasts.',
      'Mitochondria act as cellular powerhouses.',
      'Small temporary vacuoles instead of one huge central sac.',
    ],
    formulas: [
      {
        label: 'Cellular Respiration',
        expression: 'Glucose + O₂ → CO₂ + H₂O + ATP Energy',
        variables: [
          { symbol: 'ATP', meaning: 'Tiny energy currency made inside mitochondria.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Spot the Difference',
        problem: 'A student sees a cell under a microscope with a cell wall and green discs. Is it plant or animal?',
        steps: [
          'Check for cell wall: only plant cells have rigid cellulose walls.',
          'Check for green discs (chloroplasts): unique to plants.',
        ],
        answer: 'It is a plant cell.',
      },
    ],
    realLife: ['Muscle cells powering movement', 'Red blood cells carrying oxygen', 'Skin cells healing scratches'],
    funFact: 'The human body contains more than 30 trillion animal cells working together every second!',
    diagram: {
      type: 'comparison-bars',
      title: 'Animal Cell Power & Control',
      caption: 'Organelles divide jobs like a miniature city.',
      items: [
        { label: 'Nucleus', value: 'DNA Hub', detail: 'Controls growth & traits', accent: 'violet' },
        { label: 'Mitochondria', value: 'Energy', detail: 'Makes ATP fuel from food', accent: 'coral' },
        { label: 'Golgi Body', value: 'Packager', detail: 'Ships proteins where needed', accent: 'teal' },
        { label: 'Lysosomes', value: 'Cleanup', detail: 'Recycles old cell parts', accent: 'amber' },
      ],
    },
    recommendedParts: [
      { name: 'Nucleus', info: 'Violet control sphere safeguarding genetic instructions.' },
      { name: 'Mitochondria', info: 'Coral bean-shaped engines producing cell energy.' },
      { name: 'Cell Membrane', info: 'Selective outer skin choosing what enters and exits.' },
    ],
  },
  {
    id: 'human-respiratory-system',
    title: 'Human Respiratory System',
    subject: 'biology',
    categoryLabel: 'Biology · Breathing',
    shortDesc: 'Airways and spongy lungs gently expanding to trade oxygen and CO₂.',
    accent: 'coral',
    modelType: 'human-respiratory-system',
    modelHint: '',
    staticImage: '/src/assets/images/sci_human_lungs_1798348325112.jpg',
    staticImageAlt: 'Realistic static 3D anatomical cutaway model of the human lungs, trachea, bronchial tree, and diaphragm',
    definition:
      'The respiratory system brings oxygen-rich air into your lungs and removes carbon dioxide waste from your blood with every inhale and exhale.',
    classNotes: {
      '1-5': 'Take a deep breath! Your chest rises because two soft pink sponges called lungs fill right up with fresh air.',
      '6-8': 'Air travels down the trachea (windpipe), splits into bronchi, and reaches millions of tiny air sacs called alveoli.',
      '9-10': 'When the diaphragm contracts and flattens downward, chest volume rises and air pressure drops, drawing outside air smoothly into the alveoli.',
    },
    properties: [
      'Trachea stays open thanks to C-shaped cartilage rings.',
      'Right lung has 3 lobes; left lung has 2 to leave room for the heart.',
      'Alveoli provide enormous surface area for gas exchange.',
      'Diaphragm muscle drives breathing automatically.',
    ],
    formulas: [],
    examples: [
      {
        title: 'Breaths Per Day',
        problem: 'At 16 breaths per minute, how many breaths do you take in 10 minutes?',
        steps: ['Multiply rate by minutes: 16 × 10.', 'Answer = 160 breaths.'],
        answer: '160 breaths',
      },
    ],
    realLife: ['Deep breathing before a race', 'Blowing up a birthday balloon', 'Foggy breath visible on cold mornings'],
    funFact: 'If you spread out all the tiny alveoli inside both lungs, they would cover a full tennis court!',
    diagram: {
      type: 'step-ladder',
      title: 'Air Pathway During Inhale',
      caption: 'Oxygen travels deep inside to meet blood capillaries.',
      items: [
        { label: 'Nose / Mouth', value: 'Filter', detail: 'Warms & cleans air', accent: 'blue' },
        { label: 'Trachea', value: 'Windpipe', detail: 'Ring-supported airway', accent: 'violet' },
        { label: 'Bronchi', value: 'Branches', detail: 'Splits into both lungs', accent: 'teal' },
        { label: 'Alveoli', value: 'Swap', detail: 'O₂ enters blood, CO₂ leaves', accent: 'coral' },
      ],
    },
    recommendedParts: [
      { name: 'Trachea', info: 'Main vertical tube guarded by protective cartilage rings.' },
      { name: 'Lungs', info: 'Paired spongy lobes filled with branching air sacs.' },
      { name: 'Diaphragm', info: 'Curved muscle sheet pulling air in as it flattens.' },
    ],
  },
];

export const PHYSICAL_SCIENCE_TOPICS: Topic[] = [
  {
    id: 'solar-system',
    title: 'Solar System',
    subject: 'physical-science',
    categoryLabel: 'Astronomy · Space',
    shortDesc: 'Eight planets dancing in steady elliptical orbits around our Sun.',
    accent: 'amber',
    modelType: 'solar-system',
    modelHint: '',
    staticImage: '/src/assets/images/ap10_solar_system_1798347477633.jpg',
    staticImageAlt: 'Realistic static 3D museum orrery model of the Solar System with the Sun and eight planets',
    definition:
      'The Solar System consists of our star, the Sun, and everything bound to it by gravity — eight planets, moons, asteroids, and comets.',
    classNotes: {
      '1-5': 'Remember the order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune!',
      '6-8': 'The inner four planets are rocky and small, while the outer four are massive gas and ice giants. Gravity keeps every orbit balanced.',
      '9-10': 'Closer planets experience stronger gravitational pull and orbit faster according to Kepler’s laws of planetary motion.',
    },
    properties: [
      'The Sun holds over 99.8% of the Solar System’s mass.',
      '4 rocky inner planets: Mercury, Venus, Earth, Mars.',
      '4 giant outer planets: Jupiter, Saturn, Uranus, Neptune.',
      'Saturn shines with dramatic icy ring bands.',
    ],
    formulas: [
      {
        label: 'Orbital Speed Estimate',
        expression: 'v = (2 × π × r) / T',
        variables: [
          { symbol: 'r', meaning: 'Average distance from the Sun.' },
          { symbol: 'T', meaning: 'Time to finish one complete orbit (1 planet year).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Day vs Year on Earth',
        problem: 'Why does Earth have both days/nights and four seasons?',
        steps: [
          'Spinning once on its own axis every 24 hours makes day and night.',
          'Orbiting the Sun tilted at 23.5° once every 365 days makes seasons.',
        ],
        answer: 'Rotation gives day/night; tilted revolution gives seasons.',
      },
    ],
    realLife: ['Sunlight powering life on Earth', 'Changing seasons & calendars', 'Stargazing for bright Venus & Jupiter'],
    funFact: 'Jupiter is so enormous that more than 1,300 Earths could fit inside it!',
    diagram: {
      type: 'comparison-bars',
      title: 'Two Families of Planets',
      caption: 'Distance from the Sun shapes whether a world is rocky or gaseous.',
      items: [
        { label: 'Inner 4', value: 'Rocky', detail: 'Mercury, Venus, Earth, Mars', accent: 'coral' },
        { label: 'Gas Giants', value: 'Huge', detail: 'Jupiter & ringed Saturn', accent: 'amber' },
        { label: 'Ice Giants', value: 'Frigid', detail: 'Uranus & blue Neptune', accent: 'blue' },
        { label: 'The Sun', value: '99.8% Mass', detail: 'Central gravity anchor', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Sun', info: 'Central glowing star providing heat, light, and gravity.' },
      { name: 'Earth', info: 'Third planet with liquid water and protective atmosphere.' },
      { name: 'Saturn', info: 'Gas giant famous for sparkling icy ring layers.' },
    ],
  },
  {
    id: 'atom',
    title: 'Atom',
    subject: 'physical-science',
    categoryLabel: 'Chemistry · Matter',
    shortDesc: 'Tiny building block with dense nucleus orbited by speedy electrons.',
    accent: 'violet',
    modelType: 'atom',
    modelHint: '',
    staticIllustrationKind: 'atoms-and-molecules',
    staticImageAlt: 'Static 3D textbook model of an atom showing protons, neutrons, and orbiting electron shells',
    definition:
      'An atom is the smallest basic unit of a chemical element that keeps its identity, made of protons and neutrons at the center surrounded by orbiting electrons.',
    classNotes: {
      '1-5': 'Everything you touch — water, apples, even your desk — is made of super-tiny building blocks called atoms!',
      '6-8': 'Protons carry positive (+) charge, neutrons are neutral (0), and tiny electrons carry negative (−) charge.',
      '9-10': 'An atom’s atomic number equals its proton count (identifying the element), while mass number equals protons plus neutrons.',
    },
    properties: [
      'Dense central nucleus holds protons (+) and neutrons (0).',
      'Lightweight electrons (−) move around in energy shells.',
      'Neutral atoms have equal numbers of protons and electrons.',
      'Mostly empty space between nucleus and outer electrons.',
    ],
    formulas: [
      {
        label: 'Mass Number',
        expression: 'A = Protons (Z) + Neutrons (N)',
        variables: [
          { symbol: 'Z', meaning: 'Atomic number — decides which element it is.' },
          { symbol: 'N', meaning: 'Number of neutral particles in the nucleus.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Carbon Atom Mass',
        problem: 'A carbon atom has 6 protons and 6 neutrons. Find its mass number and electron count.',
        steps: [
          'Mass number A = 6 + 6 = 12.',
          'Neutral atom has electrons equal to protons = 6.',
        ],
        answer: 'Mass number 12, 6 electrons',
      },
    ],
    realLife: ['Gold rings made of gold atoms', 'Salt crystals combining Na and Cl', 'Static electricity moving electrons'],
    funFact: 'If a single atom were stretched to the size of a stadium, its nucleus would be smaller than a marble!',
    diagram: {
      type: 'formula-breakdown',
      title: 'Three Subatomic Particles',
      caption: 'Opposite electrical charges keep electrons bound around the nucleus.',
      items: [
        { label: 'Proton', value: '+1 Charge', detail: 'Lives inside nucleus', accent: 'coral' },
        { label: 'Neutron', value: '0 Charge', detail: 'Stabilizes nucleus', accent: 'blue' },
        { label: 'Electron', value: '−1 Charge', detail: 'Moves in outer shells', accent: 'amber' },
      ],
    },
    recommendedParts: [
      { name: 'Nucleus', info: 'Compact central cluster of protons and neutrons.' },
      { name: 'Electron Shells', info: 'Paths where negatively charged electrons move.' },
    ],
  },
  {
    id: 'electric-circuit',
    title: 'Electric Circuit',
    subject: 'physical-science',
    categoryLabel: 'Physics · Electricity',
    shortDesc: 'Closed conductive loop driving current from battery to glowing bulb.',
    accent: 'blue',
    modelType: 'electric-circuit',
    modelHint: '',
    staticIllustrationKind: 'electric-circuits-gallery',
    staticImageAlt: 'Static 3D textbook model of an electric circuit with battery, bulb, switch, and resistor',
    definition:
      'An electric circuit is a complete closed path that allows electric current from a power source (like a battery) to flow through wires and light up devices like bulbs.',
    classNotes: {
      '1-5': 'A flashlight lights up only when the path is a closed circle! Open the switch and the tiny electricity dots stop moving.',
      '6-8': 'Every simple circuit has a power source (battery), conductor (wire), load (bulb), and control (switch).',
      '9-10': 'Ohm’s Law links voltage (V), current (I), and resistance (R): increasing voltage pushes more current through the same resistance.',
    },
    properties: [
      'Current flows only in a closed, unbroken loop.',
      'Batteries push charge using chemical energy.',
      'Conductors like copper let electrons move easily.',
      'Switches safely open or close the loop.',
    ],
    formulas: [
      {
        label: 'Ohm’s Law',
        expression: 'V = I × R',
        variables: [
          { symbol: 'V', meaning: 'Voltage (electrical push) measured in volts.' },
          { symbol: 'I', meaning: 'Current (flow rate) measured in amperes.' },
          { symbol: 'R', meaning: 'Resistance measured in ohms (Ω).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Finding Current',
        problem: 'A 12 V battery connects to a bulb with 4 Ω resistance. Find the current I.',
        steps: [
          'Rearrange Ohm’s Law: I = V / R.',
          'Substitute: I = 12 / 4 = 3.',
        ],
        answer: '3 Amperes (3 A)',
      },
    ],
    realLife: ['Flashlights', 'Home ceiling switches', 'Doorbells', 'Phone chargers'],
    funFact: 'Individual electrons actually drift slowly, while the electrical energy signal zips along nearly at light speed!',
    diagram: {
      type: 'cycle-flow',
      title: 'Closed Circuit Loop',
      caption: 'Break any link and the glowing bulb immediately turns off.',
      items: [
        { label: 'Battery', value: 'Voltage', detail: 'Supplies electrical push', accent: 'blue' },
        { label: 'Copper Wire', value: 'Path', detail: 'Low-resistance conductor', accent: 'coral' },
        { label: 'Light Bulb', value: 'Load', detail: 'Turns energy into light', accent: 'amber' },
        { label: 'Switch', value: 'Gate', detail: 'Opens or closes loop', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Battery', info: 'Provides steady voltage difference across terminals.' },
      { name: 'Bulb', info: 'Converts electric energy into warm visible light.' },
      { name: 'Switch', info: 'Breaks or completes the conducting loop on demand.' },
    ],
  },
  {
    id: 'magnetism',
    title: 'Magnetism',
    subject: 'physical-science',
    categoryLabel: 'Physics · Forces',
    shortDesc: 'Invisible force fields looping cleanly from North pole to South pole.',
    accent: 'violet',
    modelType: 'magnetism',
    modelHint: '',
    staticIllustrationKind: 'magnetic-effects-current',
    staticImageAlt: 'Static 3D textbook model of a solenoid magnet coil showing magnetic field lines and compass',
    definition:
      'Magnetism is an invisible non-contact force produced by magnets and moving electric charges that pulls metals like iron and aligns compass needles.',
    classNotes: {
      '1-5': 'Magnets have a North pole and a South pole. Opposite poles hug tightly (attract), while matching poles push away (repel)!',
      '6-8': 'Magnetic field lines always travel outside a magnet from North toward South, showing the pull’s direction and strength.',
      '9-10': 'Closer-packed field lines mean a stronger magnetic field — which is why iron filings clump thickest right at the two poles.',
    },
    properties: [
      'Every magnet always has both a North and South pole.',
      'Like poles repel; unlike poles attract.',
      'Field lines never cross each other.',
      'Earth itself acts like one gigantic bar magnet!',
    ],
    formulas: [],
    examples: [
      {
        title: 'Breaking a Magnet',
        problem: 'If you snap a bar magnet cleanly in half, do you get a separate North-only piece?',
        steps: [
          'Magnetic poles always exist in pairs.',
          'Each broken half instantly gains its own North and South pole.',
        ],
        answer: 'No — you get two smaller complete magnets.',
      },
    ],
    realLife: ['Fridge magnets', 'Hiking compasses', 'Maglev trains', 'Speakers & headphones'],
    funFact: 'Migratory birds can sense Earth’s invisible magnetic field to navigate across continents!',
    diagram: {
      type: 'comparison-bars',
      title: 'Magnetic Pole Rules',
      caption: 'Field lines loop smoothly outside the magnet from North to South.',
      items: [
        { label: 'N + S', value: 'Attract', detail: 'Opposite poles pull together', accent: 'teal' },
        { label: 'N + N', value: 'Repel', detail: 'Matching poles push apart', accent: 'coral' },
        { label: 'S + S', value: 'Repel', detail: 'Matching poles push apart', accent: 'blue' },
        { label: 'Field Loops', value: 'N → S', detail: 'Strongest near the poles', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'North Pole', info: 'Red end where invisible magnetic field lines leave.' },
      { name: 'South Pole', info: 'Blue end where magnetic field lines curve back in.' },
      { name: 'Field Lines', info: 'Smooth curved loops mapping force direction.' },
    ],
  },
  {
    id: 'light-reflection',
    title: 'Light Reflection',
    subject: 'physical-science',
    categoryLabel: 'Physics · Optics',
    shortDesc: 'Light bouncing off smooth mirrors with equal incident and reflected angles.',
    accent: 'teal',
    modelType: 'light-reflection',
    modelHint: '',
    staticIllustrationKind: 'light-and-optics',
    staticImageAlt: 'Static 3D textbook illustration of light dispersion and reflection through a glass prism',
    definition:
      'Reflection is the bouncing back of a light ray when it strikes a smooth shiny surface such as a plane mirror.',
    classNotes: {
      '1-5': 'Mirrors show your smiling face because light rays bounce neatly right off the shiny glass back to your eyes!',
      '6-8': 'Always measure angles from the imaginary upright Normal line (90° to the mirror), never from the flat mirror surface.',
      '9-10': 'The two Laws of Reflection state: (1) Angle of incidence = Angle of reflection (θi = θr), and (2) all rays plus the normal lie in one flat plane.',
    },
    properties: [
      'Angle of incidence always equals angle of reflection.',
      'Normal line stands perpendicular (90°) to the mirror.',
      'Smooth mirrors create crisp specular reflection.',
      'Plane mirror images are upright, virtual, and left-right flipped.',
    ],
    formulas: [
      {
        label: 'Law of Reflection',
        expression: 'θi = θr',
        variables: [
          { symbol: 'θi', meaning: 'Angle between incoming ray and the vertical normal line.' },
          { symbol: 'θr', meaning: 'Angle between bounced ray and the vertical normal line.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Calculating Reflection Angle',
        problem: 'A light beam hits a flat mirror at 35° from the normal line. At what angle does it bounce away?',
        steps: [
          'Use the Law of Reflection: θr = θi.',
          'Since θi = 35°, θr must also be 35°.',
        ],
        answer: '35° from the normal',
      },
    ],
    realLife: ['Bathroom mirrors', 'Submarine periscopes', 'Car side-view mirrors', 'Calm lake reflections'],
    funFact: 'A kaleidoscope creates symmetrical art by bouncing light multiple times between angled mirrors!',
    diagram: {
      type: 'formula-breakdown',
      title: 'Law of Reflection (θi = θr)',
      caption: 'Both rays balance symmetrically on either side of the normal.',
      items: [
        { label: 'Incident Ray', value: 'Incoming', detail: 'Travels toward mirror', accent: 'coral' },
        { label: 'Normal Line', value: '90°', detail: 'Vertical reference line', accent: 'violet' },
        { label: 'Reflected Ray', value: 'Outgoing', detail: 'Bounces away equally', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Mirror Surface', info: 'Flat reflective plane bouncing incoming photons.' },
      { name: 'Normal Line', info: 'Imaginary line standing straight up at 90°.' },
      { name: 'Protractor Arc', info: 'Shows matching angle θi on left and θr on right.' },
    ],
  },
];

export const SOCIAL_STUDIES_TOPICS: Topic[] = [
  {
    id: 'history',
    title: 'History · Ancient Civilizations',
    subject: 'social-studies',
    categoryLabel: 'History',
    shortDesc: 'Timelines, monumental pyramids, trade routes, and how past societies lived.',
    accent: 'amber',
    modelType: 'history',
    modelHint: '',
    staticIllustrationKind: 'world-history-civilizations',
    staticImageAlt: 'Static 3D textbook diorama of ancient world civilizations with pyramid, ziggurat, and classical columns',
    definition:
      'History is the story of human societies over time — from early river-valley farmers and pyramid builders to modern science and democracy.',
    classNotes: {
      '1-5': 'Long ago, people built towering stone pyramids near big rivers so they could grow food, travel by boat, and tell stories in pictures!',
      '6-8': 'Major ancient civilizations (Egypt, Mesopotamia, Indus Valley, China) flourished beside fertile rivers that provided water, rich soil, and trade paths.',
      '9-10': 'Historians cross-check primary sources (inscriptions, coins, diaries) and secondary accounts to understand causes and long-term impact of revolutions and empires.',
    },
    properties: [
      'River valleys supported farming and the first permanent cities.',
      'Writing systems preserved laws, trade records, and stories.',
      'Timelines organize events in chronological order (BCE → CE).',
      'Archaeology uncovers tools, monuments, and daily artifacts.',
    ],
    formulas: [],
    examples: [
      {
        title: 'Counting Years Across BCE and CE',
        problem: 'If a pyramid was built around 2500 BCE and today is 2026 CE, roughly how old is it?',
        steps: ['Add years before year 0 and after: 2500 + 2026.', 'Total ≈ 4,526 years old.'],
        answer: 'About 4,526 years old',
      },
    ],
    realLife: ['Visiting museums', 'Reading family histories', 'Understanding public holidays & architecture'],
    funFact: 'The Great Pyramid of Giza was the tallest human-made structure on Earth for nearly 3,800 years!',
    diagram: {
      type: 'step-ladder',
      title: 'Era Timeline Overview',
      caption: 'Key milestones showing how human civilizations evolved.',
      items: [
        { label: '3000 BCE', value: 'Rivers', detail: 'Egypt, Indus & Mesopotamia rise', accent: 'amber' },
        { label: '500 BCE', value: 'Classical', detail: 'Philosophy, math & early republics', accent: 'coral' },
        { label: '1450 CE', value: 'Print', detail: 'Books & global ocean maps spread', accent: 'violet' },
        { label: 'Modern Era', value: 'Connected', detail: 'Science, flight & digital world', accent: 'teal' },
      ],
    },
    recommendedParts: [
      { name: 'Great Pyramid', info: 'Stepped monument built from precisely cut limestone blocks.' },
      { name: 'Obelisk', info: 'Tall carved monument recording royal achievements.' },
      { name: 'River Oasis', info: 'Lifeline enabling farming and boat trade.' },
    ],
    socialMeta: {
      strand: 'History',
      timelineOrScale: '3000 BCE — Present',
      keyTerms: [
        { term: 'Primary Source', meaning: 'Direct artifact, letter, or monument from that era.' },
        { term: 'Civilization', meaning: 'Organized society with cities, writing, laws, and trade.' },
        { term: 'Chronology', meaning: 'Ordering events correctly from earliest to latest.' },
      ],
    },
  },
  {
    id: 'geography',
    title: 'Geography · Earth & Maps',
    subject: 'social-studies',
    categoryLabel: 'Geography',
    shortDesc: 'Tilted spinning Earth globe, continents, oceans, latitude, and climates.',
    accent: 'blue',
    modelType: 'geography',
    modelHint: '',
    staticImage: '/src/assets/images/subject_social_studies_1798343652545.jpg',
    staticImageAlt: 'Static 3D geographical illustration of Earth globe, compass, and world continents',
    definition:
      'Geography studies Earth’s physical features — continents, oceans, mountains, climate — and how people map and adapt to every environment.',
    classNotes: {
      '1-5': 'Earth is our giant blue-and-green home with 7 continents and 5 oceans. A compass always helps you find North!',
      '6-8': 'Imaginary latitude lines run East-West (like the Equator) and longitude lines run North-South to pinpoint any city precisely.',
      '9-10': 'Earth’s 23.5° axial tilt creates unequal sunlight through the year, driving seasonal monsoon winds, climate belts, and time zones.',
    },
    properties: [
      '7 continents and 5 major oceans cover the globe.',
      'About 71% of Earth’s surface is water.',
      'Axial tilt of 23.5° gives us changing seasons.',
      'Map essentials: Title, Compass Rose, Legend, and Scale.',
    ],
    formulas: [],
    examples: [
      {
        title: 'Using Map Scale',
        problem: 'If 1 cm on a map equals 50 km in real life, how far apart are two towns 4 cm apart?',
        steps: ['Multiply distance by scale: 4 × 50.', 'Result = 200 km.'],
        answer: '200 km',
      },
    ],
    realLife: ['GPS navigation apps', 'Reading weather forecasts', 'Planning trips with maps'],
    funFact: 'Every 15° of longitude around Earth represents exactly 1 hour of time zone difference!',
    diagram: {
      type: 'layers-stack',
      title: 'Zones & Grids of Our Planet',
      caption: 'Latitude helps scientists quickly predict climate temperature.',
      items: [
        { label: 'Polar Zones', value: 'Cold', detail: 'Near North & South poles', accent: 'blue' },
        { label: 'Temperate', value: 'Mild', detail: 'Four clear changing seasons', accent: 'teal' },
        { label: 'Tropical', value: 'Warm', detail: 'Closest to the Equator', accent: 'amber' },
        { label: 'Oceans', value: '71%', detail: 'Covers most of Earth', accent: 'violet' },
      ],
    },
    recommendedParts: [
      { name: 'Equator', info: 'Golden belt dividing Earth into Northern and Southern Hemispheres.' },
      { name: 'Tilted Axis', info: 'Coral rod showing the 23.5° tilt that causes seasons.' },
    ],
    socialMeta: {
      strand: 'Geography',
      timelineOrScale: '7 Continents · 5 Oceans',
      keyTerms: [
        { term: 'Latitude', meaning: 'Horizontal lines measuring distance North or South of Equator.' },
        { term: 'Longitude', meaning: 'Vertical lines running pole to pole for time zones.' },
        { term: 'Scale', meaning: 'Ratio turning map centimeters into real kilometers.' },
      ],
    },
  },
  {
    id: 'civics',
    title: 'Civics · Democracy & Rights',
    subject: 'social-studies',
    categoryLabel: 'Civics',
    shortDesc: 'How laws, fair elections, citizens’ rights, and three branches work together.',
    accent: 'violet',
    modelType: 'civics',
    modelHint: '',
    staticIllustrationKind: 'civics-democracy',
    staticImageAlt: 'Static 3D textbook illustration of a classical democratic assembly hall symbolizing constitution and rights',
    definition:
      'Civics explains how communities govern themselves fairly through constitutions, shared laws, voting, rights, and responsibilities.',
    classNotes: {
      '1-5': 'Just like fair classroom rules keep everyone happy and safe, good community rules help every neighbor live respectfully together.',
      '6-8': 'Democracies protect citizens with fundamental rights and divide government power into three balanced branches: Legislature, Executive, and Judiciary.',
      '9-10': 'Checks and balances ensure no single branch holds absolute power, while an independent judiciary safeguards constitutional freedoms.',
    },
    properties: [
      'A constitution is the supreme rulebook of a nation.',
      'Legislature makes laws; Executive applies them; Judiciary interprets them.',
      'Every citizen holds both rights and civic duties.',
      'Free, fair elections give voters a peaceful voice.',
    ],
    formulas: [],
    examples: [
      {
        title: 'Matching the Right Branch',
        problem: 'A city disagrees over whether a new rule is fair under the constitution. Which branch decides?',
        steps: ['Making laws = Legislature.', 'Running programs = Executive.', 'Interpreting fairness = Judiciary.'],
        answer: 'The Judiciary (courts).',
      },
    ],
    realLife: ['Student council elections', 'Following traffic signals', 'Local recycling & library care'],
    funFact: 'The word “democracy” comes from ancient Greek words meaning “rule by the people”!',
    diagram: {
      type: 'comparison-bars',
      title: 'Three Pillars of Democracy',
      caption: 'Balanced branches prevent any one group from overpowering the rest.',
      items: [
        { label: 'Legislature', value: 'Makes Laws', detail: 'Parliament / Assembly', accent: 'blue' },
        { label: 'Executive', value: 'Enforces', detail: 'Runs public services', accent: 'violet' },
        { label: 'Judiciary', value: 'Protects', detail: 'Independent courts', accent: 'teal' },
        { label: 'Citizens', value: 'Voice', detail: 'Vote, learn & participate', accent: 'amber' },
      ],
    },
    recommendedParts: [
      { name: 'Pillars', info: 'Represent equal civic institutions supporting society.' },
      { name: 'Central Dome', info: 'Symbolizes unity under one shared constitution.' },
    ],
    socialMeta: {
      strand: 'Civics',
      timelineOrScale: '3 Balanced Branches',
      keyTerms: [
        { term: 'Constitution', meaning: 'Foundational law defining government and citizen rights.' },
        { term: 'Equality', meaning: 'Treating every person fairly before the law.' },
        { term: 'Civic Duty', meaning: 'Active responsibility toward school, neighborhood, and nature.' },
      ],
    },
  },
  {
    id: 'economics',
    title: 'Economics · Supply & Demand',
    subject: 'social-studies',
    categoryLabel: 'Economics',
    shortDesc: 'Balancing coins, goods, saving, trade, and everyday market choices.',
    accent: 'teal',
    modelType: 'economics',
    modelHint: '',
    staticIllustrationKind: 'economics-market',
    staticImageAlt: 'Static 3D textbook illustration of a golden balance scale representing supply, demand, and market equilibrium',
    definition:
      'Economics studies how families, shops, and nations make choices with limited resources to produce, trade, save, and share goods and services.',
    classNotes: {
      '1-5': 'Needs are things you must have (water, food, home). Wants are nice extras (video games, candy). Saving helps you plan smartly!',
      '6-8': 'When many people want an item (high demand) and few exist (low supply), its price tends to rise until supply catches up.',
      '9-10': 'Equilibrium occurs where quantity supplied equals quantity demanded; opportunity cost measures the next best choice you gave up.',
    },
    properties: [
      'Scarcity means resources are limited while wants are many.',
      'Producers supply goods; consumers create demand.',
      'Opportunity cost is the value of the option you pass up.',
      'Saving & budgeting prepare families for future goals.',
    ],
    formulas: [
      {
        label: 'Simple Profit',
        expression: 'Profit = Revenue − Total Cost',
        variables: [
          { symbol: 'Revenue', meaning: 'Total money earned from sales.' },
          { symbol: 'Total Cost', meaning: 'Expenses spent making or buying the goods.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Lemonade Stand Profit',
        problem: 'Mia spends $6 on lemons and cups and sells $15 worth of lemonade. What is her profit?',
        steps: ['Formula: Profit = Revenue − Cost.', 'Substitute: $15 − $6 = $9.'],
        answer: '$9 profit',
      },
    ],
    realLife: ['Allowance & piggy bank budgets', 'Comparing prices at a market', 'Seasonal fruit prices'],
    funFact: 'Before paper money and coins, ancient traders swapped shells, salt, spices, and grain directly (barter)!',
    diagram: {
      type: 'cycle-flow',
      title: 'How a Market Balances',
      caption: 'Supply and demand tug gently until prices reach equilibrium.',
      items: [
        { label: 'Supply', value: 'Made', detail: 'Goods sellers offer', accent: 'teal' },
        { label: 'Demand', value: 'Wanted', detail: 'Goods buyers seek', accent: 'violet' },
        { label: 'Price', value: 'Signal', detail: 'Balances scarce supply', accent: 'amber' },
        { label: 'Savings', value: 'Future', detail: 'Set aside for bigger goals', accent: 'blue' },
      ],
    },
    recommendedParts: [
      { name: 'Coins Pan', info: 'Represents supply, value, and market pricing.' },
      { name: 'Goods Cube', info: 'Represents goods and services wanted by buyers.' },
      { name: 'Balance Beam', info: 'Levels out when supply and demand match cleanly.' },
    ],
    socialMeta: {
      strand: 'Economics',
      timelineOrScale: 'Needs · Wants · Markets',
      keyTerms: [
        { term: 'Opportunity Cost', meaning: 'Next best alternative given up when choosing.' },
        { term: 'Supply', meaning: 'Quantity producers are willing to offer.' },
        { term: 'Demand', meaning: 'Quantity consumers want and can afford.' },
      ],
    },
  },
];
