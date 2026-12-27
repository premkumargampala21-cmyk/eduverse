export type Class10IllustrationKind =
  | 'ancient-indian-dynasties'
  | 'mughal-empire-akbar'
  | 'world-war-1'
  | 'world-war-2'
  | 'french-revolution'
  | 'world-history-civilizations'
  | 'human-body-systems'
  | 'atoms-and-molecules'
  | 'solar-system-gallery'
  | 'electric-circuits-gallery'
  | 'plant-animal-cells'
  | 'light-and-optics'
  | 'magnetic-effects-current';

export interface GalleryTopic {
  id: string;
  title: string;
  category: string;
  periodOrBranch: string;
  shortDesc: string;
  imageSrc?: string;
  imageAlt: string;
  illustrationKind?: Class10IllustrationKind;
  overview: string;
  keyPoints: string[];
  highlightsLabel: string;
  highlights: Array<{ label: string; value: string }>;
  examTip: string;
}

export const AP10_SOCIAL_GALLERY: GalleryTopic[] = [
  {
    id: 'indus-valley-civilization',
    title: 'Indus Valley Civilization',
    category: 'Ancient History',
    periodOrBranch: 'c. 3300 – 1300 BCE',
    shortDesc:
      'One of the earliest urban civilizations known for grid-planned brick cities, drainage systems, and the Great Bath.',
    imageSrc: '/src/assets/images/ap10_indus_valley_1798346517896.jpg',
    imageAlt: 'Static 3D museum diorama of the Indus Valley Civilization showing Mohenjo-daro brick streets and the Great Bath',
    overview:
      'Flourishing along the Indus and Ghaggar-Hakra river valleys, Harappa and Mohenjo-daro set benchmarks for town planning in the ancient world. Cities were divided into a raised Citadel and a Lower Town built with standardized baked bricks, covered street drains, granaries, and wide streets intersecting at right angles.',
    keyPoints: [
      'Grid-pattern streets and covered underground drainage connected to individual houses.',
      'The Great Bath at Mohenjo-daro highlights advanced waterproofing and possible ritual use.',
      'Standardized weights, seals engraved with animal motifs, and undeciphered pictographic script.',
      'Active trade links with Mesopotamia in cotton textiles, beads, and bronze tools.',
    ],
    highlightsLabel: 'Key Sites & Features',
    highlights: [
      { label: 'Mohenjo-daro', value: 'Great Bath & Granary' },
      { label: 'Harappa', value: 'Six granaries & brick platforms' },
      { label: 'Lothal', value: 'Tidal dockyard & bead workshop' },
      { label: 'Dholavira', value: 'Multi-level water reservoirs' },
    ],
    examTip:
      'Compare Harappan urban drainage and town planning with modern municipal sanitation when writing AP Class 10 analytical answers.',
  },
  {
    id: 'ancient-indian-dynasties',
    title: 'Ancient Indian Dynasties',
    category: 'Ancient History',
    periodOrBranch: '600 BCE – 1200 CE',
    shortDesc:
      'From Magadha and the Guptas to the Satavahanas and Cholas—dynasties that shaped Indian art, trade, and governance.',
    imageSrc: '/src/assets/images/ap10_ancient_dynasties_1798347477535.jpg',
    imageAlt: 'Static 3D museum diorama of Ancient Indian Dynasties featuring carved sandstone temple shikhara and white Buddhist stupa',
    overview:
      'Following the Mahajanapadas, powerful dynasties unified large regions of the subcontinent. The Satavahanas shaped Deccan and Andhra culture, the Gupta period ushered in a golden age of mathematics and Sanskrit literature, and the Pallavas and Cholas built monumental stone temples and maritime trade networks across Southeast Asia.',
    keyPoints: [
      'Mahajanapadas evolved into centralized kingdoms, with Magadha emerging as the strongest.',
      'Satavahanas promoted Prakrit literature, Amaravati Buddhist art, and inland-to-coastal trade.',
      'Gupta scholars like Aryabhata pioneered zero, decimal computation, and planetary astronomy.',
      'Chola rulers excelled in village self-governance (sabha/ur) and bronze sculpture casting.',
    ],
    highlightsLabel: 'Notable Dynasties',
    highlights: [
      { label: 'Satavahanas', value: 'Deccan & Amaravati stupa art' },
      { label: 'Guptas', value: 'Science, Aryabhata & Ajanta art' },
      { label: 'Pallavas', value: 'Rock-cut temples of Mahabalipuram' },
      { label: 'Cholas', value: 'Brihadisvara temple & navy' },
    ],
    examTip:
      'Include the Satavahanas and Amaravati art as regional highlights linking Deccan history with national developments.',
  },
  {
    id: 'maurya-empire-ashoka',
    title: 'Maurya Empire and Emperor Ashoka',
    category: 'Ancient History',
    periodOrBranch: '322 – 185 BCE',
    shortDesc:
      'India’s first subcontinental empire, united under Chandragupta and transformed by Emperor Ashoka’s Dhamma.',
    imageSrc: '/src/assets/images/ap10_maurya_ashoka_1798346517868.jpg',
    imageAlt: 'Static 3D museum diorama of the Lion Capital pillar of Ashoka and Mauryan stone edicts courtyard',
    overview:
      'Founded by Chandragupta Maurya with the guidance of Chanakya (Kautilya), the Mauryan Empire governed from Pataliputra using a structured administration documented in the Arthashastra. After the devastating Kalinga War in 261 BCE, Emperor Ashoka renounced conquest by war and embraced Dhamma—welfare, non-violence, religious tolerance, and public edicts inscribed on pillars and rocks.',
    keyPoints: [
      'Kautilya’s Arthashastra detailed revenue, espionage, judicial courts, and provincial governance.',
      'The Kalinga War (261 BCE) was a turning point leading Ashoka toward ahimsa and Dhamma.',
      'Rock and Pillar Edicts were engraved in Prakrit (Brahmi script) so common citizens could read them.',
      'The Sarnath Lion Capital of Ashoka is the official National Emblem of modern India.',
    ],
    highlightsLabel: 'Timeline & Edicts',
    highlights: [
      { label: '322 BCE', value: 'Empire founded by Chandragupta' },
      { label: '261 BCE', value: 'Kalinga War & Ashoka’s change' },
      { label: 'Dhamma', value: 'Ahimsa, kindness & tolerance' },
      { label: 'Sanchi & Sarnath', value: 'Stupa and Lion Capital' },
    ],
    examTip:
      'Remember to explain why Ashoka’s inscriptions were written in local languages and what Dhamma meant for social harmony.',
  },
  {
    id: 'mughal-empire-akbar',
    title: 'Mughal Empire and Emperor Akbar',
    category: 'Medieval History',
    periodOrBranch: '1526 – 1707 CE',
    shortDesc:
      'Centralized governance, Mansabdari administration, Sulh-i-Kul tolerance, and iconic Indo-Islamic architecture.',
    imageSrc: '/src/assets/images/ap10_mughal_akbar_1798347477764.jpg',
    imageAlt: 'Static 3D museum diorama of Mughal Empire Fatehpur Sikri red sandstone arches, white marble dome, and charbagh reflecting pool',
    overview:
      'Established by Babur in 1526 after the First Battle of Panipat, the Mughal Empire reached great administrative stability and cultural brilliance under Emperor Akbar (1556–1605). Akbar instituted the Mansabdari ranking system, reformed land revenue through Todar Mal’s bandobast, abolished the jizya tax, and advocated Sulh-i-Kul (universal peace).',
    keyPoints: [
      'Mansabdari system assigned ranks (zat and sawar) combining civil and military duties.',
      'Todar Mal’s revenue system measured land systematically and fixed fair crop-based taxes.',
      'Sulh-i-Kul encouraged dialogue among scholars of different faiths at the Ibadat Khana.',
      'Architectural fusion peaked in Fatehpur Sikri, Humayun’s Tomb, and later the Taj Mahal.',
    ],
    highlightsLabel: 'Key Reforms & Culture',
    highlights: [
      { label: '1556–1605', value: 'Reign of Emperor Akbar' },
      { label: 'Mansabdari', value: 'Zat (rank) & Sawar (cavalry)' },
      { label: 'Sulh-i-Kul', value: 'Policy of universal peace' },
      { label: 'Abul Fazl', value: 'Author of Akbarnama & Ain-i-Akbari' },
    ],
    examTip:
      'Mention how Akbar’s revenue reforms and tolerant Rajput alliances strengthened long-term imperial stability.',
  },
  {
    id: 'world-war-1',
    title: 'World War I',
    category: 'World History',
    periodOrBranch: '1914 – 1918 CE',
    shortDesc:
      'Global conflict sparked by militarism, alliances, imperialism, and nationalism, reshaped by the Treaty of Versailles.',
    imageSrc: '/src/assets/images/soc_world_war_1_1798348327167.jpg',
    imageAlt: 'Static 3D historical museum diorama of World War I trench lines, sandbags, and early armored tank',
    overview:
      'World War I pitted the Allied Powers (Britain, France, Russia, later USA) against the Central Powers (Germany, Austria-Hungary, Ottoman Empire). Deep-rooted causes—aggressive nationalism, militarism, secret alliances, and colonial rivalry—erupted after the assassination of Archduke Franz Ferdinand in Sarajevo in June 1914.',
    keyPoints: [
      'Long-term causes remembered by MAIN: Militarism, Alliances, Imperialism, Nationalism.',
      'Industrial warfare introduced trenches, poison gas, submarines, machine guns, and early tanks.',
      'In 1917, Russia exited following the Bolshevik Revolution while the USA joined the Allies.',
      'The 1919 Treaty of Versailles imposed harsh reparations on Germany and created the League of Nations.',
    ],
    highlightsLabel: 'Major Facts',
    highlights: [
      { label: 'Immediate Trigger', value: 'Assassination at Sarajevo (1914)' },
      { label: 'Allied Powers', value: 'Britain, France, Russia, USA' },
      { label: 'Central Powers', value: 'Germany, Austria-Hungary, Ottomans' },
      { label: '1919 Outcome', value: 'Treaty of Versailles & League' },
    ],
    examTip:
      'AP Class 10 frequently asks how the harsh terms of the Treaty of Versailles sowed seeds for future conflict in Europe.',
  },
  {
    id: 'world-war-2',
    title: 'World War II',
    category: 'World History',
    periodOrBranch: '1939 – 1945 CE',
    shortDesc:
      'The deadliest conflict in history, driven by fascist expansionism, ending with the founding of the United Nations.',
    imageSrc: '/src/assets/images/soc_world_war_2_1798348327040.jpg',
    imageAlt: 'Static 3D historical museum diorama symbolizing World War II with terrestrial globe, olive branches, and peace hall',
    overview:
      'Triggered by Germany’s invasion of Poland on September 1, 1939, World War II involved the Axis Powers (Germany, Italy, Japan) and the Allied Powers (Britain, USSR, USA, China). Economic depression, failure of the League of Nations, appeasement policies, and totalitarian aggression fueled the war until 1945, after which the United Nations was formed to safeguard peace.',
    keyPoints: [
      'Rise of Nazism in Germany and Fascism in Italy combined aggressive expansion with racial ideology.',
      'Turning points included the Battle of Stalingrad, D-Day landings in Normandy, and the Pacific campaign.',
      'Atomic bombings of Hiroshima and Nagasaki in August 1945 ended the war with devastating loss.',
      'The United Nations Organization (UNO) was established in October 1945; decolonization accelerated worldwide.',
    ],
    highlightsLabel: 'Key Milestones',
    highlights: [
      { label: 'Sep 1, 1939', value: 'Invasion of Poland begins war' },
      { label: 'Axis vs Allies', value: 'DE/IT/JP vs UK/USSR/USA/CN' },
      { label: 'Aug 1945', value: 'Hiroshima & Nagasaki bombings' },
      { label: 'Oct 24, 1945', value: 'United Nations founded' },
    ],
    examTip:
      'Contrast the League of Nations with the United Nations and highlight the post-war push for Indian independence.',
  },
  {
    id: 'indian-freedom-movement',
    title: 'Indian Freedom Movement',
    category: 'Modern Indian History',
    periodOrBranch: '1857 – 1947 CE',
    shortDesc:
      'From the 1857 Revolt to Gandhian Satyagraha, Dandi March, and Quit India—uniting millions for Independence.',
    imageSrc: '/src/assets/images/ap10_indian_freedom_1798346518461.jpg',
    imageAlt: 'Static 3D museum diorama of the Indian Freedom Movement featuring Dandi March coastal scene and spinning charkha',
    overview:
      'India’s struggle for independence evolved from regional uprisings and the Revolt of 1857 into a nationwide mass movement. Under the Indian National Congress and leaders like Mahatma Gandhi, Jawaharlal Nehru, Subhas Chandra Bose, Sardar Patel, and Dr. B. R. Ambedkar, waves of Non-Cooperation, Civil Disobedience, and Quit India culminated in independence on August 15, 1947.',
    keyPoints: [
      'Revolt of 1857 ended East India Company rule and brought India under the British Crown.',
      'Non-Cooperation (1920), Dandi Salt March (1930), and Quit India (1942) mobilized rural and urban India.',
      'Parallel contributions came from revolutionaries, the Indian National Army (INA), and peasant movements.',
      'In Andhra region, leaders like Alluri Sitarama Raju and Tanguturi Prakasam inspired powerful local resistance.',
    ],
    highlightsLabel: 'Defining Movements',
    highlights: [
      { label: '1920–1922', value: 'Non-Cooperation Movement' },
      { label: '1930', value: 'Dandi March & Civil Disobedience' },
      { label: '1942', value: 'Quit India ("Do or Die")' },
      { label: 'Aug 15, 1947', value: 'Independence of India' },
    ],
    examTip:
      'Connect Gandhian methods of Satyagraha and Swadeshi with regional movements such as the Rampa Rebellion in Andhra.',
  },
  {
    id: 'french-revolution',
    title: 'French Revolution',
    category: 'World History',
    periodOrBranch: '1789 – 1799 CE',
    shortDesc:
      'The uprising that toppled absolute monarchy and gifted the world Liberty, Equality, and Fraternity.',
    imageSrc: '/src/assets/images/ap10_french_revolution_1798347476775.jpg',
    imageAlt: 'Static 3D museum diorama of the French Revolution showing the stone Bastille tower, French tricolor flag, and parchment scroll',
    overview:
      'In 1789, deep inequality across France’s Three Estates, heavy taxation on commoners, rising bread prices, and Enlightenment ideas triggered a historic revolution. The storming of the Bastille on July 14, 1789 ended feudal privileges and led to the Declaration of the Rights of Man and of the Citizen.',
    keyPoints: [
      'Society was divided into First (clergy), Second (nobility), and Third Estate (common citizens).',
      'Thinkers like Rousseau, Montesquieu, and Voltaire challenged divine right and absolute power.',
      'The Declaration of the Rights of Man proclaimed natural equality and freedom of expression.',
      'Its democratic ideals influenced constitutional republics across Europe, the Americas, and India.',
    ],
    highlightsLabel: 'Core Elements',
    highlights: [
      { label: 'July 14, 1789', value: 'Storming of the Bastille' },
      { label: 'Core Motto', value: 'Liberty, Equality, Fraternity' },
      { label: 'Key Document', value: 'Rights of Man & Citizen' },
      { label: 'Global Impact', value: 'End of feudal privileges' },
    ],
    examTip:
      'Link the Preamble of the Indian Constitution directly to the French Revolution ideals of Liberty, Equality, and Fraternity.',
  },
  {
    id: 'world-history-civilizations',
    title: 'World History and Civilizations',
    category: 'World Heritage',
    periodOrBranch: '3500 BCE – 1800 CE',
    shortDesc:
      'How river valleys—Mesopotamia, Egypt, China, and Greece—built writing, law codes, science, and trade.',
    imageAlt: 'Static 3D textbook diorama of ancient world civilizations with Egyptian pyramid, Mesopotamian ziggurat, and Greek columns',
    illustrationKind: 'world-history-civilizations',
    overview:
      'Across continents, fertile river valleys nurtured humanity’s first complex societies. Mesopotamia developed cuneiform writing and Hammurabi’s law code, Egypt mastered geometry and monument building along the Nile, China pioneered papermaking, silk, and compasses along the Yellow River, and Greece nurtured philosophy and early democratic assemblies.',
    keyPoints: [
      'River valleys supplied reliable irrigation, surplus grain, and navigable trade corridors.',
      'Independent scripts emerged: cuneiform (Mesopotamia), hieroglyphs (Egypt), and oracle bone script (China).',
      'Trade routes like the Silk Road connected East Asia, India, Persia, and the Mediterranean.',
      'Cross-cultural exchange spread mathematics, astronomy, paper, printing, and artistic traditions.',
    ],
    highlightsLabel: 'Cradles of Civilization',
    highlights: [
      { label: 'Mesopotamia', value: 'Tigris-Euphrates & cuneiform' },
      { label: 'Ancient Egypt', value: 'Nile valley & pyramids' },
      { label: 'Ancient China', value: 'Paper, silk & compass' },
      { label: 'Ancient Greece', value: 'Philosophy & democracy' },
    ],
    examTip:
      'When comparing civilizations, organize notes under Geography, Writing/Script, Economy, Governance, and Achievements.',
  },
];

export const AP10_SCIENCE_GALLERY: GalleryTopic[] = [
  {
    id: 'human-body-systems',
    title: 'Human Body Systems',
    category: 'Biology',
    periodOrBranch: 'Life Processes',
    shortDesc:
      'Coordinated networks of circulation, respiration, digestion, excretion, and nervous control sustaining life.',
    imageSrc: '/src/assets/images/ap10_human_body_1798347476763.jpg',
    imageAlt: 'Static 3D cutaway anatomical textbook model of Human Body Systems showing heart, lungs, digestive tract, liver, and kidneys',
    overview:
      'In Class 10 Biology, life processes explain how complex multicellular organisms stay alive through coordinated organ systems. The digestive system breaks down food into absorbable nutrients, the respiratory system exchanges O₂ and CO₂ via alveoli, the four-chambered heart drives double circulation, kidneys filter urea through nephrons, and the nervous system coordinates rapid responses.',
    keyPoints: [
      'Double circulation keeps oxygenated and deoxygenated blood completely separate in humans.',
      'Nephrons are the structural and functional filtration units inside each kidney.',
      'Alveoli in lungs provide a vast, moist surface area rich in capillaries for gas exchange.',
      'Reflex arcs route urgent signals through the spinal cord for fast protective reactions.',
    ],
    highlightsLabel: 'Core Systems & Units',
    highlights: [
      { label: 'Heart', value: '4 chambers, double circulation' },
      { label: 'Lungs', value: 'Alveolar O₂ / CO₂ exchange' },
      { label: 'Kidneys', value: '~1 million nephrons each' },
      { label: 'Nervous System', value: 'Neuron & reflex arc path' },
    ],
    examTip:
      'Practice labeling diagrams of the human heart, nephron, and digestive tract—they carry high scoring weight in AP Board exams.',
  },
  {
    id: 'atoms-and-molecules',
    title: 'Atoms and Molecules',
    category: 'Chemistry',
    periodOrBranch: 'Atomic Structure',
    shortDesc:
      'Protons, neutrons, and orbiting electrons forming elements, shells, and stable chemical compounds.',
    imageAlt: 'Static 3D textbook model of a Bohr atom with glowing nucleus protons, neutrons, and concentric electron shells',
    illustrationKind: 'atoms-and-molecules',
    overview:
      'Matter is composed of tiny indivisible chemical units called atoms that combine to form molecules. Subatomic particles include positively charged protons and neutral neutrons inside the nucleus, surrounded by negatively charged electrons arranged in energy shells (K, L, M, N) governed by the 2n² rule and electronic configuration.',
    keyPoints: [
      'Atomic number (Z) equals the number of protons; mass number (A) equals protons plus neutrons.',
      'Maximum electrons per shell follow 2n² (K=2, L=8, M=18), while outermost valence shell holds up to 8.',
      'Quantum numbers (n, l, m, s) and Aufbau rule describe modern orbital filling (s, p, d, f).',
      'Valence electrons decide whether an atom loses, gains, or shares electrons to form bonds.',
    ],
    highlightsLabel: 'Quick Reference',
    highlights: [
      { label: 'Proton (p⁺)', value: 'Positive charge, in nucleus' },
      { label: 'Neutron (n⁰)', value: 'No charge, in nucleus' },
      { label: 'Electron (e⁻)', value: 'Negative charge, in orbitals' },
      { label: 'Shell Capacity', value: '2n² (K:2, L:8, M:18)' },
    ],
    examTip:
      'Be ready to write electronic configurations (up to Z = 20 or 30) and relate them to valency and periodic table groups.',
  },
  {
    id: 'solar-system-gallery',
    title: 'Solar System',
    category: 'Space Science',
    periodOrBranch: 'Astronomy & Gravity',
    shortDesc:
      'The Sun and its eight gravitationally bound planets, moons, asteroid belt, and orbital motion.',
    imageSrc: '/src/assets/images/ap10_solar_system_1798347477633.jpg',
    imageAlt: 'Static 3D museum planetarium orrery diorama of the Solar System with the Sun and eight planets on brass orbital rings',
    overview:
      'Our Solar System formed around 4.6 billion years ago from a rotating cloud of gas and dust. At the center sits the Sun—accounting for over 99.8% of total mass—holding eight planets in elliptical orbits through gravity: four inner rocky planets (Mercury, Venus, Earth, Mars) and four outer giant planets (Jupiter, Saturn, Uranus, Neptune).',
    keyPoints: [
      'Gravity acts as the centripetal force keeping planets and satellites in stable orbits.',
      'Inner terrestrial planets are dense and rocky; outer planets are gas or ice giants.',
      'Earth’s 23.5° axial tilt produces seasonal cycles as it revolves around the Sun.',
      'Between Mars and Jupiter lies the asteroid belt composed of rocky remnants.',
    ],
    highlightsLabel: 'Planetary Order',
    highlights: [
      { label: 'Inner Planets', value: 'Mercury, Venus, Earth, Mars' },
      { label: 'Gas Giants', value: 'Jupiter, Saturn' },
      { label: 'Ice Giants', value: 'Uranus, Neptune' },
      { label: 'Earth’s Tilt', value: '23.5° (causes seasons)' },
    ],
    examTip:
      'Distinguish clearly between rotation (causes day and night) and revolution with axial tilt (causes seasons).',
  },
  {
    id: 'electric-circuits-gallery',
    title: 'Electric Circuits',
    category: 'Physics',
    periodOrBranch: 'Current Electricity',
    shortDesc:
      'Voltage, current, resistance, Ohm’s law, and series versus parallel wiring in household circuits.',
    imageAlt: 'Static 3D textbook diorama of an electric circuit board with battery, glowing bulb, switch, and resistors',
    illustrationKind: 'electric-circuits-gallery',
    overview:
      'An electric circuit provides a closed conducting path for charge to flow under a potential difference (V). Ohm’s Law relates voltage, current (I), and resistance (R) via V = IR. Understanding series and parallel combinations helps explain why homes connect appliances in parallel so each receives full supply voltage independently.',
    keyPoints: [
      'Ohm’s Law: At constant temperature, V = I × R (resistance measured in ohms, Ω).',
      'In series circuits: R_eq = R₁ + R₂ + R₃; same current flows through every component.',
      'In parallel circuits: 1/R_eq = 1/R₁ + 1/R₂ + 1/R₃; same voltage across every branch.',
      'Electric power P = VI = I²R = V²/R; energy consumption is billed in kWh (units).',
    ],
    highlightsLabel: 'Essential Formulas',
    highlights: [
      { label: 'Ohm’s Law', value: 'V = I × R' },
      { label: 'Series', value: 'R_eq = R₁ + R₂' },
      { label: 'Parallel', value: '1/R_eq = 1/R₁ + 1/R₂' },
      { label: 'Power', value: 'P = V × I (Watts)' },
    ],
    examTip:
      'Always draw standard circuit symbols cleanly and verify units (A, V, Ω, W, kWh) in AP Board numerical problems.',
  },
  {
    id: 'plant-animal-cells',
    title: 'Plant and Animal Cells',
    category: 'Biology',
    periodOrBranch: 'Cell Biology',
    shortDesc:
      'Comparing eukaryotic organelles—cell wall, chloroplasts, large vacuole, mitochondria, and nucleus.',
    imageSrc: '/src/assets/images/ap10_plant_animal_cells_1798347479573.jpg',
    imageAlt: 'Static 3D cutaway scientific textbook model comparing a rectangular green Plant Cell and rounded coral Animal Cell',
    overview:
      'Cells are the fundamental structural and functional units of life. Both plant and animal cells share a cell membrane, cytoplasm, nucleus, mitochondria, endoplasmic reticulum, and Golgi apparatus. Plant cells additionally possess a rigid cellulose cell wall, chloroplasts for photosynthesis, and a large central vacuole providing turgor support.',
    keyPoints: [
      'Cell wall (cellulose) gives plant cells fixed rectangular shape and mechanical protection.',
      'Chloroplasts trap sunlight using chlorophyll to convert CO₂ and H₂O into glucose.',
      'Mitochondria act as the cell’s powerhouse, releasing energy as ATP during respiration.',
      'The nucleus holds DNA chromatin that regulates heredity and protein synthesis.',
    ],
    highlightsLabel: 'Key Comparisons',
    highlights: [
      { label: 'Cell Wall', value: 'Present in plants · Absent in animals' },
      { label: 'Chloroplasts', value: 'Present in plants · Absent in animals' },
      { label: 'Vacuoles', value: 'Large central (plant) · Small (animal)' },
      { label: 'Centrioles', value: 'Usually absent (plant) · Present (animal)' },
    ],
    examTip:
      'Prepare a clean comparison table highlighting three structural differences alongside organelle functions.',
  },
  {
    id: 'human-eye',
    title: 'Human Eye',
    category: 'Biology & Optics',
    periodOrBranch: 'Sensory Organs & Vision',
    shortDesc:
      'Cornea, pupil, crystalline lens, ciliary muscles, and retina—plus how lenses correct myopia and hypermetropia.',
    imageSrc: '/src/assets/images/ap10_human_eye_1798346518232.jpg',
    imageAlt: 'Static 3D cutaway anatomical textbook model of the human eye showing cornea, lens, iris, retina, and optic nerve',
    overview:
      'The human eye acts like a natural optical camera. Light enters through the transparent cornea, passes the iris-regulated pupil, and is focused by the flexible crystalline lens onto the light-sensitive retina. Ciliary muscles adjust lens curvature (accommodation) to view near and distant objects clearly, with signals sent to the brain via the optic nerve.',
    keyPoints: [
      'Power of accommodation adjusts focal length so distant and near (25 cm) objects focus on the retina.',
      'Myopia (near-sightedness) forms images in front of the retina; corrected with a concave lens.',
      'Hypermetropia (far-sightedness) forms images behind the retina; corrected with a convex lens.',
      'Presbyopia occurs with age due to weakened ciliary muscles; corrected with bifocal lenses.',
    ],
    highlightsLabel: 'Vision Defects & Fixes',
    highlights: [
      { label: 'Least Distance', value: 'D = 25 cm (normal eye)' },
      { label: 'Myopia', value: 'Concave (diverging) lens' },
      { label: 'Hypermetropia', value: 'Convex (converging) lens' },
      { label: 'Retina Cells', value: 'Rods (dim light) & Cones (color)' },
    ],
    examTip:
      'Always practice ray diagrams showing both the defective eye and the corrected eye with the appropriate lens in place.',
  },
  {
    id: 'light-and-optics',
    title: 'Light and Optics',
    category: 'Physics',
    periodOrBranch: 'Reflection & Refraction',
    shortDesc:
      'Mirrors, lenses, Snell’s law, dispersion through a prism, and the mirror and lens formulas.',
    imageAlt: 'Static 3D textbook diorama showing white light dispersing through a glass prism into a rainbow spectrum',
    illustrationKind: 'light-and-optics',
    overview:
      'Light changes direction when reflecting off polished surfaces or refracting between transparent media of different optical densities. Curved mirrors and thin lenses form predictable real or virtual images governed by ray-tracing rules and sign conventions, while triangular glass prisms split white light into seven visible spectrum colors (VIBGYOR).',
    keyPoints: [
      'Snell’s Law: n₁ sin i = n₂ sin r describes refraction across boundaries between media.',
      'Mirror formula: 1/f = 1/v + 1/u; Lens formula: 1/f = 1/v − 1/u (with New Cartesian signs).',
      'Total Internal Reflection drives optical fibers, diamond sparkle, and mirage formation.',
      'Dispersion occurs because violet light bends more than red light inside a glass prism.',
    ],
    highlightsLabel: 'Key Equations',
    highlights: [
      { label: 'Mirror Formula', value: '1/f = 1/v + 1/u' },
      { label: 'Lens Formula', value: '1/f = 1/v − 1/u' },
      { label: 'Power of Lens', value: 'P = 1/f (meters, Dioptre)' },
      { label: 'Refractive Index', value: 'n = c / v' },
    ],
    examTip:
      'Double-check positive and negative sign conventions for u, v, and f before solving mirror or lens numericals.',
  },
  {
    id: 'chemical-reactions',
    title: 'Chemical Reactions',
    category: 'Chemistry',
    periodOrBranch: 'Equations & Types',
    shortDesc:
      'Balanced chemical equations illustrating combination, decomposition, displacement, and redox reactions.',
    imageSrc: '/src/assets/images/ap10_chemical_reactions_1798346520005.jpg',
    imageAlt: 'Static 3D museum diorama of laboratory glassware showing bubbling chemical reaction, precipitate, and glowing flame',
    overview:
      'Chemical reactions rearrange atoms to form new substances with distinct properties while conserving total mass (Law of Conservation of Mass). Balanced equations show exact stoichiometric ratios and reaction conditions across major classes: combination, decomposition, single displacement, double displacement (precipitation), and oxidation-reduction (redox).',
    keyPoints: [
      'Combination joins reactants (2H₂ + O₂ → 2H₂O); decomposition breaks compounds using heat, light, or electricity.',
      'Displacement swaps a less reactive metal with a more reactive one (Zn + CuSO₄ → ZnSO₄ + Cu).',
      'Double displacement exchanges ions and often yields an insoluble precipitate (BaSO₄, AgCl).',
      'Oxidation gains oxygen or loses electrons; reduction loses oxygen or gains electrons.',
    ],
    highlightsLabel: 'Reaction Types',
    highlights: [
      { label: 'Combination', value: 'CaO + H₂O → Ca(OH)₂ + heat' },
      { label: 'Decomposition', value: '2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂' },
      { label: 'Displacement', value: 'Fe + CuSO₄ → FeSO₄ + Cu' },
      { label: 'Redox', value: 'CuO + H₂ → Cu + H₂O' },
    ],
    examTip:
      'Write state symbols (s), (l), (g), (aq) and balance every element atom-by-atom on both sides of the arrow.',
  },
  {
    id: 'acids-bases-salts',
    title: 'Acids, Bases and Salts',
    category: 'Chemistry',
    periodOrBranch: 'pH & Neutralization',
    shortDesc:
      'Understanding the pH scale (0–14), natural indicators, neutralization reactions, and everyday salts.',
    imageSrc: '/src/assets/images/ap10_acids_bases_salts_1798346520135.jpg',
    imageAlt: 'Static 3D textbook diorama displaying colorful pH indicator flasks arranged from red acid to blue-violet base',
    overview:
      'Acids donate hydrogen ions (H⁺ / H₃O⁺) in water, taste sour, and turn blue litmus red. Bases produce hydroxide ions (OH⁻), feel soapy, and turn red litmus blue. When an acid reacts with a base, neutralization yields a salt and water. The pH scale from 0 to 14 quantifies acidity and alkalinity across digestion, soil health, tooth decay, and industry.',
    keyPoints: [
      'Neutralization: Acid + Base → Salt + Water (e.g., HCl + NaOH → NaCl + H₂O).',
      'pH < 7 is acidic, pH = 7 is neutral (pure water), and pH > 7 is basic/alkaline.',
      'Tooth enamel starts decaying when mouth pH drops below 5.5; antacids relieve excess stomach HCl.',
      'Important commercial salts include baking soda, washing soda, bleaching powder, and Plaster of Paris.',
    ],
    highlightsLabel: 'Everyday Salts',
    highlights: [
      { label: 'Baking Soda', value: 'NaHCO₃ (cooking & antacid)' },
      { label: 'Washing Soda', value: 'Na₂CO₃·10H₂O (softening water)' },
      { label: 'Bleaching Powder', value: 'CaOCl₂ (disinfecting water)' },
      { label: 'Plaster of Paris', value: 'CaSO₄·½H₂O (fracture casts)' },
    ],
    examTip:
      'Memorize both the chemical formulas and two practical uses each for baking soda, washing soda, and Plaster of Paris.',
  },
  {
    id: 'magnetic-effects-current',
    title: 'Magnetic Effects of Electric Current',
    category: 'Physics',
    periodOrBranch: 'Electromagnetism',
    shortDesc:
      'Oersted’s discovery, solenoids, Fleming’s rules, electric motors, and electromagnetic induction.',
    imageAlt: 'Static 3D textbook diorama of a copper wire solenoid coil around an iron core with curved magnetic field lines and compass',
    illustrationKind: 'magnetic-effects-current',
    overview:
      'An electric current flowing through a conductor creates a surrounding magnetic field—a principle discovered by Hans Christian Oersted. Coiling wire into a solenoid concentrates field lines like a bar magnet, powering electromagnets and electric motors. Conversely, changing magnetic flux through a coil induces electric current (Faraday’s law), powering generators.',
    keyPoints: [
      'Right-hand thumb rule gives magnetic field direction around a straight current-carrying wire.',
      'Field lines emerge from North, enter South outside a magnet, and never intersect each other.',
      'Fleming’s Left-Hand Rule finds force direction in motors; Right-Hand Rule gives induced current.',
      'Earthing, fuses, and MCBs protect homes from overloading and short circuits.',
    ],
    highlightsLabel: 'Core Rules & Devices',
    highlights: [
      { label: 'Right-Hand Thumb', value: 'Field around straight wire' },
      { label: 'Left-Hand Rule', value: 'Force in electric motor' },
      { label: 'Solenoid', value: 'Uniform inner magnetic field' },
      { label: 'Induction', value: 'Moving magnet generates current' },
    ],
    examTip:
      'Clearly distinguish between an electric motor (electrical → mechanical) and a generator (mechanical → electrical).',
  },
];
