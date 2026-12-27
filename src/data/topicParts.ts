import type { TopicPartHotspot } from './types';

export const TOPIC_PARTS: Record<string, TopicPartHotspot[]> = {
  'human-heart': [
    { id: 'aorta', name: 'Aorta', explanation: 'Largest artery carrying oxygen-rich blood from the left ventricle to the entire body.', worksWith: 'Receives pressurized oxygenated blood from the left ventricle through the aortic valve and branches to every organ.', x: 52, y: 24, lx: 79, ly: 14 },
    { id: 'svc', name: 'Vena Cava (Superior & Inferior)', explanation: 'Major veins returning oxygen-poor blood from the upper and lower body into the right atrium.', worksWith: 'Collects used blood from body capillaries and empties it into the right atrium to restart circulation.', x: 37, y: 31, lx: 18, ly: 18 },
    { id: 'ra', name: 'Right Atrium', explanation: 'Upper right chamber that receives deoxygenated blood from the body.', worksWith: 'Contracts gently to push blood past the tricuspid valve into the right ventricle.', x: 36, y: 48, lx: 16, ly: 48 },
    { id: 'rv', name: 'Right Ventricle', explanation: 'Lower right muscular chamber that pumps oxygen-poor blood to the lungs.', worksWith: 'Sends blood through the pulmonary valve into the pulmonary artery for gas exchange.', x: 46, y: 69, lx: 18, ly: 76 },
    { id: 'pa', name: 'Pulmonary Artery', explanation: 'The only artery carrying deoxygenated blood away from the heart toward both lungs.', worksWith: 'Connects the right ventricle to lung capillaries where carbon dioxide is exchanged for oxygen.', x: 48, y: 36, lx: 22, ly: 32 },
    { id: 'pv', name: 'Pulmonary Veins', explanation: 'The only veins carrying freshly oxygenated blood from both lungs back to the heart.', worksWith: 'Deliver oxygen-rich blood directly into the left atrium.', x: 64, y: 36, lx: 84, ly: 28 },
    { id: 'la', name: 'Left Atrium', explanation: 'Upper left chamber receiving freshly oxygenated blood returning from both lungs.', worksWith: 'Passes oxygen-rich blood down through the bicuspid (mitral) valve into the left ventricle.', x: 61, y: 45, lx: 84, ly: 44 },
    { id: 'lv', name: 'Left Ventricle', explanation: 'Thickest muscular chamber pumping oxygen-rich blood out through the aorta.', worksWith: 'Generates high pressure needed to push blood into the aorta and all around the body.', x: 62, y: 67, lx: 83, ly: 74 },
    { id: 'valves', name: 'Heart Valves (Tricuspid, Bicuspid & Semilunar)', explanation: 'One-way flaps separating chambers and arteries to prevent blood from flowing backward.', worksWith: 'Open and close automatically in rhythm with atrium and ventricle contractions.', x: 52, y: 54, lx: 50, ly: 86 },
  ],
  'human-ear': [
    { id: 'pinna', name: 'Pinna', explanation: 'Funnel-shaped outer ear that gathers sound waves from the surroundings.', x: 20, y: 42, lx: 16, ly: 16 },
    { id: 'canal', name: 'Ear Canal', explanation: 'Directs collected sound vibrations inward toward the eardrum.', x: 36, y: 50, lx: 34, ly: 78 },
    { id: 'eardrum', name: 'Eardrum', explanation: 'Thin translucent membrane that vibrates when sound waves strike it.', x: 52, y: 48, lx: 50, ly: 18 },
    { id: 'ossicles', name: 'Ossicles', explanation: 'Three tiny middle-ear bones (hammer, anvil, stirrup) that amplify sound.', x: 57, y: 40, lx: 70, ly: 14 },
    { id: 'cochlea', name: 'Cochlea', explanation: 'Spiral fluid-filled tube converting sound vibrations into electrical signals.', x: 75, y: 47, lx: 84, ly: 74 },
    { id: 'nerve', name: 'Auditory Nerve', explanation: 'Carries sound signals from the cochlea straight to the brain.', x: 86, y: 31, lx: 85, ly: 24 },
  ],
  'human-respiratory-system': [
    { id: 'trachea', name: 'Trachea', explanation: 'Windpipe supported by C-shaped cartilage rings keeping the airway open.', x: 50, y: 27, lx: 22, ly: 18 },
    { id: 'bronchi', name: 'Bronchi', explanation: 'Two main air tubes branching from the trachea into left and right lungs.', x: 46, y: 44, lx: 80, ly: 22 },
    { id: 'right-lung', name: 'Right Lung', explanation: 'Has three spongy lobes filled with branching airways and alveoli.', x: 37, y: 56, lx: 16, ly: 52 },
    { id: 'alveoli', name: 'Alveoli', explanation: 'Millions of tiny air sacs where oxygen enters blood and carbon dioxide leaves.', x: 64, y: 61, lx: 84, ly: 56 },
    { id: 'diaphragm', name: 'Diaphragm', explanation: 'Curved muscle sheet below lungs that flattens down to pull air inside.', x: 50, y: 78, lx: 50, ly: 90 },
  ],
  'human-digestive-system': [
    { id: 'esophagus', name: 'Esophagus', explanation: 'Muscular food pipe pushing swallowed food down via wave-like peristalsis.', x: 50, y: 26, lx: 22, ly: 20 },
    { id: 'liver', name: 'Liver', explanation: 'Produces bile juice to break down fats into smaller digestible droplets.', x: 44, y: 44, lx: 17, ly: 42 },
    { id: 'stomach', name: 'Stomach', explanation: 'J-shaped muscular sac churning food with acid and protein-digesting enzymes.', x: 54, y: 47, lx: 80, ly: 34 },
    { id: 'pancreas', name: 'Pancreas', explanation: 'Releases digestive enzymes into the small intestine and regulates blood sugar.', x: 52, y: 55, lx: 83, ly: 54 },
    { id: 'small-intestine', name: 'Small Intestine', explanation: 'Coiled tube lined with villi where nearly all nutrients enter the blood.', x: 50, y: 68, lx: 20, ly: 76 },
    { id: 'large-intestine', name: 'Large Intestine', explanation: 'Absorbs water and minerals from undigested food before excretion.', x: 41, y: 62, lx: 82, ly: 78 },
  ],
  'human-eye': [
    { id: 'cornea', name: 'Cornea', explanation: 'Transparent curved front window that performs most initial light bending.', worksWith: 'Guides incoming rays cleanly through the pupil toward the crystalline lens.', x: 26, y: 48, lx: 15, ly: 20 },
    { id: 'iris', name: 'Iris', explanation: 'Colored muscular ring that expands or narrows to protect the eye from bright light.', worksWith: 'Directly changes the diameter of the pupil to regulate incoming brightness.', x: 35, y: 44, lx: 16, ly: 66 },
    { id: 'pupil', name: 'Pupil', explanation: 'Dark circular opening in the center of the iris letting light enter the inner eye.', worksWith: 'Widens in dim light and shrinks in bright sunlight as controlled by the iris.', x: 35, y: 50, lx: 16, ly: 80 },
    { id: 'lens', name: 'Crystalline Lens', explanation: 'Flexible transparent lens changing curvature to focus near and distant objects.', worksWith: 'Adjusted by ciliary muscles to form a sharp inverted image on the retina.', x: 43, y: 49, lx: 44, ly: 14 },
    { id: 'retina', name: 'Retina', explanation: 'Light-sensitive back layer holding rod and cone cells that form images.', worksWith: 'Converts light patterns into electrical nerve impulses for the optic nerve.', x: 74, y: 44, lx: 82, ly: 20 },
    { id: 'optic-nerve', name: 'Optic Nerve', explanation: 'Transmits visual signals from the retina straight to the brain.', worksWith: 'Works with the brain visual cortex to turn the inverted image upright.', x: 84, y: 54, lx: 82, ly: 76 },
  ],
  brain: [
    { id: 'cerebrum', name: 'Cerebrum', explanation: 'Largest folded region controlling thinking, memory, language, and senses.', x: 45, y: 24, lx: 20, ly: 14 },
    { id: 'corpus', name: 'Corpus Callosum', explanation: 'Thick nerve band connecting left and right brain hemispheres.', x: 48, y: 40, lx: 82, ly: 20 },
    { id: 'cerebellum', name: 'Cerebellum', explanation: 'Coordinates posture, smooth movement, and physical balance.', x: 64, y: 62, lx: 82, ly: 66 },
    { id: 'brainstem', name: 'Brain Stem', explanation: 'Manages automatic life functions like breathing, heartbeat, and swallowing.', x: 52, y: 74, lx: 20, ly: 74 },
  ],
  'nervous-system': [
    { id: 'brain', name: 'Brain', explanation: 'Central control center processing thoughts, senses, and commands.', x: 50, y: 12, lx: 24, ly: 14 },
    { id: 'spinal-cord', name: 'Spinal Cord', explanation: 'Main nerve highway inside the backbone carrying signals and reflex arcs.', x: 50, y: 34, lx: 80, ly: 28 },
    { id: 'thoracic', name: 'Branching Nerves', explanation: 'Peripheral nerves carrying sensory input and motor orders to muscles.', x: 60, y: 42, lx: 80, ly: 52 },
    { id: 'arm-nerves', name: 'Upper Limb Nerves', explanation: 'Relay touch, temperature, and movement commands to arms and hands.', x: 34, y: 39, lx: 18, ly: 48 },
    { id: 'leg-nerves', name: 'Lower Limb Nerves', explanation: 'Control leg muscles and return touch signals to the spinal cord.', x: 54, y: 68, lx: 78, ly: 78 },
  ],
  'plant-cell': [
    { id: 'cell-wall', name: 'Cell Wall', explanation: 'Sturdy outer cellulose layer giving the plant cell its rigid shape.', x: 24, y: 22, lx: 16, ly: 14 },
    { id: 'chloroplast', name: 'Chloroplasts', explanation: 'Green organelles capturing sunlight to make glucose via photosynthesis.', x: 40, y: 26, lx: 46, ly: 12 },
    { id: 'vacuole', name: 'Central Vacuole', explanation: 'Large blue water sac maintaining firmness (turgor pressure).', x: 34, y: 54, lx: 14, ly: 76 },
    { id: 'nucleus-p', name: 'Nucleus', explanation: 'Control center storing genetic DNA instructions for the cell.', x: 23, y: 50, lx: 46, ly: 86 },
  ],
  'animal-cell': [
    { id: 'membrane', name: 'Cell Membrane', explanation: 'Flexible protective outer boundary controlling what enters and exits.', x: 84, y: 46, lx: 84, ly: 16 },
    { id: 'nucleus-a', name: 'Nucleus', explanation: 'Rounded central sphere safeguarding DNA and regulating cell activity.', x: 71, y: 52, lx: 84, ly: 82 },
    { id: 'mitochondria', name: 'Mitochondria', explanation: 'Bean-shaped powerhouses converting food into usable ATP energy.', x: 78, y: 34, lx: 56, ly: 14 },
    { id: 'golgi', name: 'Golgi Apparatus', explanation: 'Packages and ships proteins to wherever the cell needs them.', x: 63, y: 41, lx: 56, ly: 82 },
  ],
  'earth-structure': [
    { id: 'crust', name: "Earth's Crust", explanation: 'Thin outermost solid rock shell forming continents and ocean floors.', x: 30, y: 24, lx: 16, ly: 16 },
    { id: 'mantle', name: 'Mantle', explanation: 'Thick hot semi-solid silicate layer driving slow tectonic plate motion.', x: 36, y: 48, lx: 16, ly: 52 },
    { id: 'outer-core', name: 'Outer Core', explanation: 'Liquid iron and nickel layer generating Earth’s protective magnetic field.', x: 48, y: 63, lx: 82, ly: 70 },
    { id: 'inner-core', name: 'Inner Core', explanation: 'Solid glowing sphere of super-dense iron and nickel at Earth’s center.', x: 50, y: 52, lx: 82, ly: 28 },
  ],
  volcano: [
    { id: 'chamber', name: 'Magma Chamber', explanation: 'Underground reservoir storing molten rock beneath the Earth’s crust.', x: 33, y: 68, lx: 16, ly: 80 },
    { id: 'vent', name: 'Main Vent', explanation: 'Vertical pipe guiding pressurized hot magma upward to the surface.', x: 33, y: 42, lx: 14, ly: 42 },
    { id: 'crater', name: 'Crater & Ash Cloud', explanation: 'Summit opening releasing lava, volcanic ash, steam, and gases.', x: 31, y: 22, lx: 64, ly: 14 },
    { id: 'lava', name: 'Lava Flow', explanation: 'Molten magma moving down the slope, cooling into dark basalt rock.', x: 52, y: 46, lx: 82, ly: 38 },
    { id: 'layers', name: 'Ash & Rock Layers', explanation: 'Alternating strata built up over many historic eruptions.', x: 25, y: 52, lx: 82, ly: 74 },
  ],
  'plate-tectonics': [
    { id: 'oceanic', name: 'Oceanic Plate', explanation: 'Denser basalt plate sinking (subducting) beneath a lighter continental plate.', x: 26, y: 52, lx: 15, ly: 24 },
    { id: 'trench', name: 'Ocean Trench', explanation: 'Deep valley formed where one crustal plate bends down into the mantle.', x: 44, y: 38, lx: 46, ly: 14 },
    { id: 'mantle-pt', name: 'Molten Mantle', explanation: 'Convection currents in hot rock below drive plates slowly across Earth.', x: 38, y: 74, lx: 18, ly: 84 },
    { id: 'mountains', name: 'Fold Mountains', explanation: 'Rising mountain ranges crumpled upward by colliding tectonic plates.', x: 74, y: 22, lx: 84, ly: 16 },
    { id: 'magma-rise', name: 'Volcanic Arc', explanation: 'Melted subducting rock rises to fuel coastal volcanoes and earthquakes.', x: 66, y: 40, lx: 85, ly: 66 },
  ],
  continents: [
    { id: 'europe', name: 'Europe & Asia', explanation: 'Connected landmass spanning northern temperate zones to the Pacific.', x: 56, y: 28, lx: 82, ly: 18 },
    { id: 'africa', name: 'Africa', explanation: 'Second-largest continent crossed by the Equator with vast deserts and savannas.', x: 52, y: 46, lx: 82, ly: 52 },
    { id: 's-america', name: 'South America', explanation: 'Home to the Amazon rainforest and towering Andes mountain range.', x: 28, y: 60, lx: 16, ly: 74 },
    { id: 'n-america', name: 'North America', explanation: 'Stretches from Arctic Greenland down to warm tropical coastlines.', x: 30, y: 26, lx: 16, ly: 18 },
    { id: 'ocean', name: 'Atlantic Ocean', explanation: 'Vast saltwater basin separating the Americas from Europe and Africa.', x: 40, y: 48, lx: 18, ly: 48 },
  ],
  'indus-valley-civilization': [
    { id: 'great-bath', name: 'Great Bath & Citadel', explanation: 'Raised waterproofed brick tank showing advanced public engineering.', x: 35, y: 42, lx: 18, ly: 18 },
    { id: 'grid', name: 'Grid Streets & Drains', explanation: 'Right-angle streets with covered drainage connected to homes.', x: 60, y: 58, lx: 82, ly: 74 },
    { id: 'brick-houses', name: 'Standardized Brick Homes', explanation: 'Flat-roofed houses built with uniform kiln-fired clay bricks.', x: 66, y: 36, lx: 80, ly: 20 },
  ],
  'maurya-empire-ashoka': [
    { id: 'lion-capital', name: 'Ashoka Lion Capital', explanation: 'Polished stone pillar sculpture representing courage, peace, and India’s emblem.', x: 50, y: 34, lx: 18, ly: 18 },
    { id: 'edicts', name: 'Stone Edicts & Courtyard', explanation: 'Messages of Dhamma inscribed in Prakrit so citizens could read them.', x: 52, y: 62, lx: 82, ly: 74 },
  ],
  'mughal-empire-akbar': [
    { id: 'dome', name: 'White Marble Dome', explanation: 'Iconic Indo-Islamic architectural crown crowning Akbar-era pavilions.', x: 50, y: 24, lx: 80, ly: 14 },
    { id: 'arches', name: 'Red Sandstone Arches', explanation: 'Carved Fatehpur Sikri gateways showcasing royal court architecture.', x: 50, y: 45, lx: 18, ly: 28 },
    { id: 'charbagh', name: 'Charbagh Water Pool', explanation: 'Symmetrical four-part garden layout symbolizing order and harmony.', x: 50, y: 74, lx: 82, ly: 78 },
  ],
  'world-war-1': [
    { id: 'tank', name: 'Early Armored Tank', explanation: 'New industrial machine built to cross barbed wire and muddy trenches.', x: 56, y: 26, lx: 80, ly: 16 },
    { id: 'trench', name: 'Sandbag Trench Line', explanation: 'Deep defensive ditches dug across the Western Front from 1914 to 1918.', x: 46, y: 64, lx: 18, ly: 78 },
  ],
  'world-war-2': [
    { id: 'globe', name: 'Global Conflict Map', explanation: 'Worldwide struggle involving Allied and Axis nations from 1939 to 1945.', x: 50, y: 44, lx: 82, ly: 18 },
    { id: 'un-hall', name: 'Peace Council Hall', explanation: 'Represents the founding of the United Nations in 1945 to protect world peace.', x: 22, y: 50, lx: 16, ly: 22 },
    { id: 'radar', name: 'Early Radar Station', explanation: 'Breakthrough WWII technology transforming aviation and navigation.', x: 78, y: 54, lx: 82, ly: 76 },
  ],
  'french-revolution': [
    { id: 'tricolor', name: 'French Tricolor', explanation: 'Symbol of Liberty, Equality, and Fraternity uniting the Third Estate.', x: 46, y: 18, lx: 80, ly: 14 },
    { id: 'bastille', name: 'Bastille Fortress', explanation: 'Stormed on July 14, 1789, marking the fall of absolute monarchy.', x: 45, y: 48, lx: 18, ly: 32 },
    { id: 'scroll', name: 'Declaration Scroll', explanation: 'Represents the Rights of Man and of the Citizen.', x: 28, y: 68, lx: 18, ly: 82 },
  ],
  'c10-bio-excretion': [
    { id: 'r-kidney', name: 'Right Kidney', explanation: 'Bean-shaped filtering organ removing urea, salts, and excess water from blood.', x: 38, y: 31, lx: 15, ly: 22 },
    { id: 'l-kidney', name: 'Left Kidney (Cutaway)', explanation: 'Shows outer cortex, inner medulla pyramids, and renal pelvis collecting urine.', x: 62, y: 27, lx: 84, ly: 20 },
    { id: 'vena-cava', name: 'Vena Cava', explanation: 'Major blue vein carrying filtered deoxygenated blood back toward the heart.', x: 47, y: 26, lx: 18, ly: 10 },
    { id: 'aorta-ex', name: 'Aorta & Renal Artery', explanation: 'Red artery delivering unfiltered oxygen-rich blood into both kidneys.', x: 53, y: 40, lx: 83, ly: 42 },
    { id: 'ureters', name: 'Ureters', explanation: 'Slender muscular tubes pushing urine down smoothly from kidneys to bladder.', x: 60, y: 56, lx: 84, ly: 60 },
    { id: 'bladder', name: 'Urinary Bladder', explanation: 'Hollow muscular sac that safely stores urine until released.', x: 50, y: 77, lx: 18, ly: 76 },
    { id: 'urethra', name: 'Urethra', explanation: 'Final outlet channel carrying stored urine out of the body.', x: 50, y: 91, lx: 78, ly: 88 },
  ],
  'c10-bio-heredity': [
    { id: 'dna-helix', name: 'DNA Double Helix', explanation: 'Twisted ladder molecule storing hereditary instructions for traits and proteins.', x: 56, y: 46, lx: 82, ly: 42 },
    { id: 'base-pairs', name: 'Base-Pair Rungs', explanation: 'Complementary A–T and G–C pairs encoding the genetic alphabet.', x: 36, y: 66, lx: 18, ly: 74 },
    { id: 'backbone', name: 'Sugar-Phosphate Backbone', explanation: 'Outer spiral ribbons protecting the inner genetic code.', x: 78, y: 16, lx: 78, ly: 10 },
    { id: 'chromosome', name: 'Chromosome', explanation: 'Tightly coiled DNA packaged inside X-shaped carriers inherited from parents.', x: 18, y: 36, lx: 16, ly: 18 },
    { id: 'nucleus-dna', name: 'Cell Nucleus', explanation: 'Protected control room inside the cell housing all 46 human chromosomes.', x: 44, y: 26, lx: 46, ly: 10 },
  ],
  'c10-bio-our-environment': [
    { id: 'sun', name: 'Solar Energy', explanation: 'Primary abiotic energy source fueling photosynthesis across the ecosystem.', x: 38, y: 24, lx: 42, ly: 10 },
    { id: 'producers', name: 'Producers (Trees)', explanation: 'Green plants converting sunlight into chemical food energy for food chains.', x: 22, y: 38, lx: 14, ly: 20 },
    { id: 'herbivore', name: 'Primary Consumer', explanation: 'Herbivores like deer grazing on plants at the second trophic level.', x: 31, y: 56, lx: 15, ly: 56 },
    { id: 'pollinator', name: 'Pollinator', explanation: 'Butterflies transfer pollen between flowers keeping biodiversity thriving.', x: 45, y: 44, lx: 50, ly: 28 },
    { id: 'aquatic', name: 'Pond Consumers', explanation: 'Fish and frogs form a connected freshwater food web beneath lily pads.', x: 71, y: 74, lx: 84, ly: 76 },
    { id: 'decomposers', name: 'Soil & Decomposers', explanation: 'Microbes and fungi recycle dead organic matter into fertile nutrients.', x: 44, y: 80, lx: 42, ly: 92 },
  ],
  'c10-bio-reproduction': [
    { id: 'stigma', name: 'Stigma', explanation: 'Sticky landing tip at top of pistil that traps incoming pollen grains.', worksWith: 'Receives pollen from the anther (or insects/wind) and lets pollen tubes grow into the style.', x: 50, y: 14, lx: 76, ly: 12 },
    { id: 'anther', name: 'Anther', explanation: 'Male stamen tip producing golden pollen grains carrying male gametes.', worksWith: 'Held aloft by the filament so pollinators or wind easily transfer pollen to the stigma.', x: 42, y: 42, lx: 18, ly: 22 },
    { id: 'filament', name: 'Filament', explanation: 'Slender stalk supporting the anther and supplying water and nutrients to it.', worksWith: 'Forms the stamen together with the anther to position pollen for effective dispersal.', x: 42, y: 56, lx: 16, ly: 36 },
    { id: 'petals', name: 'Petals (Corolla)', explanation: 'Brightly colored leaves attracting bees and birds for pollination.', worksWith: 'Surrounds and shelters stamens and pistil while drawing pollinators inward.', x: 27, y: 46, lx: 14, ly: 52 },
    { id: 'style', name: 'Style', explanation: 'Slender tube guiding pollen tubes downward from stigma to ovary.', worksWith: 'Connects the stigma above to the ovary below during fertilization.', x: 50, y: 48, lx: 80, ly: 44 },
    { id: 'ovary', name: 'Ovary & Ovules', explanation: 'Swollen base where fertilization turns ovules into seeds and ovary into fruit.', worksWith: 'Receives male gametes carried down the style to complete double fertilization.', x: 50, y: 67, lx: 82, ly: 66 },
    { id: 'sepals', name: 'Sepals (Calyx)', explanation: 'Green protective collar shielding the developing flower bud.', worksWith: 'Supports the petals and performs light photosynthesis while the bud matures.', x: 40, y: 74, lx: 18, ly: 76 },
  ],
  'c10-ps-electric-current': [
    { id: 'battery', name: 'Battery (Cell)', explanation: 'Provides the potential difference (voltage) that pushes electric charges around the circuit.', worksWith: 'Drives current through connecting wires, switch, and resistor in a closed loop.', x: 24, y: 52, lx: 16, ly: 22 },
    { id: 'wire', name: 'Connecting Wires', explanation: 'Low-resistance insulated copper conductors carrying electric current between components.', worksWith: 'Forms a complete closed path linking the battery, switch, ammeter, and resistor.', x: 50, y: 26, lx: 50, ly: 14 },
    { id: 'switch', name: 'Switch (Key)', explanation: 'Opens or closes the electrical path to safely start or stop the flow of current.', worksWith: 'Interrupts the circuit loop when turned off so no current reaches the load.', x: 50, y: 76, lx: 50, ly: 86 },
    { id: 'resistor', name: 'Resistor / Load (Bulb)', explanation: 'Opposes current flow and converts electrical energy into useful heat or light.', worksWith: 'Controls current magnitude according to Ohm’s law (I = V / R) with the battery.', x: 76, y: 52, lx: 84, ly: 24 },
  ],
  'c10-bio-transportation--plant-transport': [
    { id: 'root-hairs', name: 'Root Hairs', explanation: 'Tiny hair-like root extensions that absorb water and dissolved minerals from soil.', worksWith: 'Pass absorbed water sideways into xylem vessels at the center of the root.', x: 50, y: 82, lx: 20, ly: 82 },
    { id: 'xylem', name: 'Xylem Vessels', explanation: 'Hollow conducting tubes carrying water and minerals strictly upward from roots to leaves.', worksWith: 'Driven upward by root pressure and transpiration pull from leaf stomata.', x: 45, y: 54, lx: 18, ly: 48 },
    { id: 'phloem', name: 'Phloem Sieve Tubes', explanation: 'Living vascular tubes transporting prepared food (glucose/sucrose) both upward and downward.', worksWith: 'Receives sugars made in green leaves and feeds roots, flowers, and growing buds.', x: 55, y: 54, lx: 82, ly: 48 },
    { id: 'stomata-leaf', name: 'Leaves & Stomata', explanation: 'Green food factories whose tiny pores release water vapor and exchange gases.', worksWith: 'Evaporation at stomata creates suction pulling water up through xylem.', x: 50, y: 24, lx: 78, ly: 20 },
  ],
  'c10-ps-periodic-table': [
    { id: 's-block', name: 's-Block Metals', explanation: 'Reactive alkali & alkaline earth metals with outer electrons in s-orbitals.', x: 30, y: 38, lx: 16, ly: 22 },
    { id: 'd-block', name: 'Transition Metals', explanation: 'Hard, shiny d-block metals like iron, copper, and gold forming colored ions.', x: 50, y: 50, lx: 48, ly: 18 },
    { id: 'metalloids', name: 'Metalloids', explanation: 'Staircase elements (like silicon) bridging metallic and non-metallic behavior.', x: 72, y: 36, lx: 72, ly: 14 },
    { id: 'nonmetals', name: 'Non-Metals', explanation: 'Electronegative elements (oxygen, nitrogen, halogens) gaining/sharing electrons.', x: 82, y: 36, lx: 86, ly: 32 },
    { id: 'noble', name: 'Noble Gases (Group 18)', explanation: 'Stable unreactive gases with completely filled outer valence shells.', x: 90, y: 36, lx: 86, ly: 58 },
    { id: 'f-block', name: 'Lanthanides & Actinides', explanation: 'Inner transition f-block rows placed cleanly below the main table.', x: 56, y: 74, lx: 54, ly: 90 },
  ],
  'c10-ps-carbon-compounds': [
    { id: 'diamond', name: 'Diamond (sp³)', explanation: 'Rigid 3D tetrahedral network—hardest natural substance and electrical insulator.', x: 19, y: 50, lx: 18, ly: 16 },
    { id: 'graphite', name: 'Graphite (sp²)', explanation: 'Slippery hexagonal sheets with free electrons that conduct electricity.', x: 51, y: 48, lx: 50, ly: 16 },
    { id: 'methane', name: 'Methane (CH₄)', explanation: 'Simplest saturated alkane hydrocarbon with four single C–H bonds.', x: 82, y: 34, lx: 84, ly: 14 },
    { id: 'ethane', name: 'Ethane (C₂H₆)', explanation: 'Two-carbon saturated alkane illustrating carbon’s catenation ability.', x: 82, y: 72, lx: 84, ly: 90 },
  ],
};

// Map Class 1–10 syllabus topic IDs whose educational image matches 1-to-1 with an annotated diagram above.
const SYLLABUS_PART_ALIASES: Record<string, string> = {
  'c2-human-body-basics': 'human-ear',
  'c3-human-body-organs': 'human-heart',
  'c4-human-digestive-basic': 'human-digestive-system',
  'c4-continents-oceans': 'continents',
  'c6-plant-animal-cells': 'plant-cell',
  'c6-indus-valley': 'indus-valley-civilization',
  'c6-earth-structure': 'earth-structure',
  'c7-human-digestive': 'human-digestive-system',
  'c7-respiration': 'human-respiratory-system',
  'c7-maurya-ashoka': 'maurya-empire-ashoka',
  'c7-mughal-akbar': 'mughal-empire-akbar',
  'c7-plate-tectonics': 'volcano',
  'c8-cell-structure': 'animal-cell',
  'c8-sound-human-ear': 'human-ear',
  'c9-cell-tissues': 'animal-cell',
  'c9-sound-ear': 'human-ear',
  'c9-french-revolution': 'french-revolution',
  'c9-india-drainage-climate': 'plate-tectonics',
  // Exact AP SSC Class 10 chapter aliases
  'c10-bio-nutrition': 'human-digestive-system',
  'c10-bio-respiration': 'human-respiratory-system',
  'c10-bio-transportation': 'human-heart',
  'c10-bio-coordination': 'brain',
  'c10-bio-coordination-life-process': 'nervous-system',
  'c10-ps-human-eye': 'human-eye',
  'electric-circuit': 'c10-ps-electric-current',
  // Exact subtopic aliases so labelled parts appear cleanly inside subtopic pages too
  'c10-bio-nutrition--human-digestive-system': 'human-digestive-system',
  'c10-bio-nutrition--digestion-absorption': 'human-digestive-system',
  'c10-bio-respiration--human-respiratory-system': 'human-respiratory-system',
  'c10-bio-respiration--gas-exchange': 'human-respiratory-system',
  'c10-bio-transportation--human-heart': 'human-heart',
  'c10-bio-transportation--double-circulation': 'human-heart',
  'c10-bio-excretion--urinary-system': 'c10-bio-excretion',
  'c10-bio-coordination--human-brain': 'brain',
  'c10-bio-coordination-life-process--reflex-arc': 'nervous-system',
  'c10-bio-reproduction--flower-fertilization': 'c10-bio-reproduction',
  'c10-bio-heredity--dna-chromosomes': 'c10-bio-heredity',
  'c10-bio-our-environment--ecosystem-components': 'c10-bio-our-environment',
  'c10-ps-human-eye--eye-structure-accommodation': 'human-eye',
  'c10-ps-human-eye--vision-defects': 'human-eye',
  'c10-ps-electric-current--ohms-law': 'c10-ps-electric-current',
  'c10-ps-electric-current--series-parallel': 'c10-ps-electric-current',
  'c10-ps-periodic-table--modern-periodic-law': 'c10-ps-periodic-table',
  'c10-ps-carbon-compounds--allotropes-catenation': 'c10-ps-carbon-compounds',
};

for (const [aliasId, targetId] of Object.entries(SYLLABUS_PART_ALIASES)) {
  if (TOPIC_PARTS[targetId]) {
    TOPIC_PARTS[aliasId] = TOPIC_PARTS[targetId];
  }
}

export function getTopicParts(topicId?: string, chapterId?: string): TopicPartHotspot[] {
  if (topicId && TOPIC_PARTS[topicId]) return TOPIC_PARTS[topicId];
  if (chapterId && TOPIC_PARTS[chapterId]) return TOPIC_PARTS[chapterId];
  return [];
}
