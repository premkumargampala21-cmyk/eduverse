import { CLASS_TOPICS, getSyllabusTopics } from './classSyllabus';
import { MATH_TOPICS } from './mathTopics';
import { BIOLOGY_TOPICS, PHYSICAL_SCIENCE_TOPICS, SOCIAL_STUDIES_TOPICS } from './scienceSocialTopics';
import { EXTRA_SCIENCE_TOPICS, EXTRA_SOCIAL_TOPICS } from './extraTopics';
import type { ClassBand, SubjectId, Topic } from './types';

const findExtraSci = (id: string) => EXTRA_SCIENCE_TOPICS.find((t) => t.id === id);

export const SCIENCE_TOPICS: Topic[] = [
  BIOLOGY_TOPICS[0], // Human Heart
  findExtraSci('human-ear'),
  BIOLOGY_TOPICS[4], // Human Respiratory System (Lungs)
  BIOLOGY_TOPICS[1], // Human Digestive System
  findExtraSci('human-eye'),
  findExtraSci('brain'),
  findExtraSci('nervous-system'),
  BIOLOGY_TOPICS[2], // Plant Cell
  BIOLOGY_TOPICS[3], // Animal Cell
  findExtraSci('human-body-systems'),
  ...PHYSICAL_SCIENCE_TOPICS, // Solar System, Atom, Electric Circuit, Magnetism, Light Reflection
  findExtraSci('chemical-reactions'),
  findExtraSci('acids-bases-salts'),
].filter((t): t is Topic => Boolean(t));

export const SOCIAL_TOPICS: Topic[] = [
  ...EXTRA_SOCIAL_TOPICS, // Earth Structure, Plate Tectonics, Volcanoes, Continents, Indus Valley, Dynasties, Maurya/Ashoka, Mughal/Akbar, WWI, WWII, Freedom Movement, French Revolution, World History
  SOCIAL_STUDIES_TOPICS[1], // Geography · Earth & Maps
  SOCIAL_STUDIES_TOPICS[2], // Civics · Democracy & Rights
  SOCIAL_STUDIES_TOPICS[3], // Economics · Supply & Demand
];

export const ALL_TOPICS: Topic[] = [
  ...CLASS_TOPICS,
  ...MATH_TOPICS,
  ...BIOLOGY_TOPICS,
  ...PHYSICAL_SCIENCE_TOPICS,
  ...SOCIAL_STUDIES_TOPICS,
  ...EXTRA_SCIENCE_TOPICS,
  ...EXTRA_SOCIAL_TOPICS,
];

export const TOPICS_BY_SUBJECT: Record<SubjectId, Topic[]> = {
  mathematics: MATH_TOPICS,
  biology: [...BIOLOGY_TOPICS, ...EXTRA_SCIENCE_TOPICS.filter((t) => t.subject === 'biology')],
  'physical-science': [
    ...PHYSICAL_SCIENCE_TOPICS,
    ...EXTRA_SCIENCE_TOPICS.filter((t) => t.subject === 'physical-science'),
  ],
  'social-studies': [...EXTRA_SOCIAL_TOPICS, ...SOCIAL_STUDIES_TOPICS],
};

export function getTopicsForClass(
  subject: SubjectId | 'science',
  classBand: ClassBand,
  classNumber?: number
): Topic[] {
  const syllabus = getSyllabusTopics(subject, classBand, classNumber);
  if (syllabus.length > 0) return syllabus;

  const pool =
    subject === 'mathematics'
      ? TOPICS_BY_SUBJECT.mathematics
      : subject === 'science'
        ? SCIENCE_TOPICS
        : subject === 'biology'
          ? TOPICS_BY_SUBJECT.biology
          : subject === 'physical-science'
            ? TOPICS_BY_SUBJECT['physical-science']
            : SOCIAL_TOPICS;

  const filtered = pool.filter(
    (t) => !t.classBands || t.classBands.includes(classBand)
  );
  return filtered.length > 0 ? filtered : pool;
}

export function getTopicById(id: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getAvailableTopicIds(): string[] {
  return ALL_TOPICS.map((t) => t.id);
}
