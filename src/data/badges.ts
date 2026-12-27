import { MATH_TOPICS } from './mathTopics';
import { BIOLOGY_TOPICS, PHYSICAL_SCIENCE_TOPICS, SOCIAL_STUDIES_TOPICS } from './scienceSocialTopics';
import type { BadgeDef } from './types';

export const ACHIEVEMENT_BADGES: BadgeDef[] = [
  {
    id: 'first-discovery',
    title: 'First Discovery',
    description: 'Completed your very first interactive 3D lesson.',
    accent: 'blue',
    criteriaText: 'Complete 1 topic',
    isUnlocked: (p) => p.completedTopics.length >= 1,
  },
  {
    id: 'explorer-5',
    title: '3D Explorer',
    description: 'Explored and mastered five different 3D concepts.',
    accent: 'violet',
    criteriaText: 'Complete 5 topics',
    isUnlocked: (p) => p.completedTopics.length >= 5,
  },
  {
    id: 'math-whiz',
    title: 'Geometry Whiz',
    description: 'Completed at least 4 Mathematics 3D shape lessons.',
    accent: 'violet',
    criteriaText: 'Complete 4 Math topics',
    isUnlocked: (p) =>
      MATH_TOPICS.filter((t) => p.completedTopics.includes(t.id)).length >= 4,
  },
  {
    id: 'science-sleuth',
    title: 'Science Sleuth',
    description: 'Completed 3 Biology or Physical Science models.',
    accent: 'teal',
    criteriaText: 'Complete 3 Science topics',
    isUnlocked: (p) =>
      [...BIOLOGY_TOPICS, ...PHYSICAL_SCIENCE_TOPICS].filter((t) =>
        p.completedTopics.includes(t.id)
      ).length >= 3,
  },
  {
    id: 'world-citizen',
    title: 'World Citizen',
    description: 'Explored at least 2 Social Studies strands.',
    accent: 'amber',
    criteriaText: 'Complete 2 Social topics',
    isUnlocked: (p) =>
      SOCIAL_STUDIES_TOPICS.filter((t) => p.completedTopics.includes(t.id)).length >= 2,
  },
  {
    id: 'quiz-starter',
    title: 'Quiz Challenger',
    description: 'Finished your first subject quiz.',
    accent: 'blue',
    criteriaText: 'Complete 1 quiz',
    isUnlocked: (p) => p.quizAttempts.length >= 1,
  },
  {
    id: 'quiz-champion',
    title: 'Quiz Champion',
    description: 'Scored 80% or higher on a subject quiz.',
    accent: 'coral',
    criteriaText: 'Score 80%+ on a quiz',
    isUnlocked: (p) => p.quizAttempts.some((a) => a.percentage >= 80),
  },
  {
    id: 'ai-curious',
    title: 'Curious Mind',
    description: 'Asked EDU AI at least 3 learning questions.',
    accent: 'teal',
    criteriaText: 'Ask EDU AI 3 times',
    isUnlocked: (p) => p.aiQuestionsAsked >= 3,
  },
  {
    id: 'scholar-12',
    title: 'EDUVERSE Scholar',
    description: 'Completed 12 topics across the learning universe.',
    accent: 'amber',
    criteriaText: 'Complete 12 topics',
    isUnlocked: (p) => p.completedTopics.length >= 12,
  },
];
