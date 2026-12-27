export const EDUVERSE_IMAGES = {
  class1to5: '/src/assets/images/class_1_to_5_1798343650403.jpg',
  class6to8: '/src/assets/images/class_6_to_8_1798343651633.jpg',
  class9to10: '/src/assets/images/class_9_to_10_1798343651392.jpg',
  robotMascot: '/src/assets/images/edu_robot_mascot_1798343650558.jpg',
  socialStudies: '/src/assets/images/subject_social_studies_1798343652545.jpg',
  heroCosmos: '/src/assets/images/hero_eduverse_cosmos_1798343651166.jpg',
} as const;

export const CLASS_BANDS = [
  {
    id: '1-5' as const,
    label: 'Classes 1 to 5',
    subtitle: 'Foundation Explorer',
    ageRange: 'Ages 6–10',
    description:
      'Playful 3D shapes, bright science stories, maps, and gentle bite-sized quizzes built for curious young learners.',
    image: EDUVERSE_IMAGES.class1to5,
    accentGradient: 'from-sky-400 to-blue-500',
    softBg: 'bg-sky-50',
    textColor: 'text-sky-700',
    highlights: 'Shapes · Living World · Continents',
  },
  {
    id: '6-8' as const,
    label: 'Classes 6 to 8',
    subtitle: 'Middle School Discovery',
    ageRange: 'Ages 11–14',
    description:
      'Master 3D geometry formulas, human body systems, atoms, circuits, and world civilizations with hands-on models.',
    image: EDUVERSE_IMAGES.class6to8,
    accentGradient: 'from-violet-400 to-indigo-500',
    softBg: 'bg-violet-50',
    textColor: 'text-violet-700',
    highlights: 'Geometry · Cells · Solar System · History',
  },
  {
    id: '9-10' as const,
    label: 'Classes 9 to 10',
    subtitle: 'Board Exam Mastery',
    ageRange: 'Ages 14–16',
    description:
      'Deep visual intuition for surface areas, volumes, cellular biology, optics, electromagnetism, and civics.',
    image: EDUVERSE_IMAGES.class9to10,
    accentGradient: 'from-indigo-400 to-teal-500',
    softBg: 'bg-indigo-50',
    textColor: 'text-indigo-700',
    highlights: 'Mensuration · Physics · Economics',
  },
] as const;

export const SUBJECT_INFO = {
  mathematics: {
    id: 'mathematics' as const,
    title: 'Mathematics',
    shortTitle: 'Math',
    subtitle: 'Geometry & Mensuration in 3D',
    description:
      'Spin cones, cylinders, spheres, pyramids, and prisms to see vertices, edges, cross-sections, and formulas come alive.',
    accent: 'violet' as const,
    cardGradient: 'from-violet-500/10 via-sky-500/10 to-indigo-500/10',
    buttonClass: 'bg-violet-600 hover:bg-violet-700 text-white',
    topicCountLabel: '11 interactive 3D shapes',
  },
  biology: {
    id: 'biology' as const,
    title: 'Biology',
    shortTitle: 'Biology',
    subtitle: 'Science · Life & Living Systems',
    description:
      'Inspect a beating human heart, breathing lungs, digestive organs, and cutaway plant and animal cells in full 3D.',
    accent: 'teal' as const,
    cardGradient: 'from-teal-500/10 via-emerald-500/10 to-sky-500/10',
    buttonClass: 'bg-teal-600 hover:bg-teal-700 text-white',
    topicCountLabel: '5 interactive 3D organs & cells',
  },
  'physical-science': {
    id: 'physical-science' as const,
    title: 'Physical Science',
    shortTitle: 'Physics',
    subtitle: 'Science · Space, Energy & Matter',
    description:
      'Watch planets orbit the Sun, electrons race through circuits, light reflect off mirrors, and magnetic field lines bend.',
    accent: 'blue' as const,
    cardGradient: 'from-sky-500/10 via-blue-500/10 to-violet-500/10',
    buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    topicCountLabel: '5 interactive 3D simulations',
  },
  'social-studies': {
    id: 'social-studies' as const,
    title: 'Social Studies',
    shortTitle: 'Social',
    subtitle: 'History, Geography, Civics & Economics',
    description:
      'Explore ancient monuments, spin Earth in 3D, learn how democracy works, and visualize supply and demand.',
    accent: 'amber' as const,
    cardGradient: 'from-amber-400/15 via-orange-300/10 to-sky-400/10',
    buttonClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    topicCountLabel: '4 illustrated 3D strands',
  },
} as const;
