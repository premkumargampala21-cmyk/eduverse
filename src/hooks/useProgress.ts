import { useCallback, useEffect, useState } from 'react';
import type {
  ClassBand,
  DiagramAccent,
  QuizAttempt,
  StudentProgress,
  SubjectId,
} from '../data/types';

const STORAGE_KEY = 'eduverse_student_progress_v1';

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: 'Explorer',
  preferredClass: '6-8',
  avatarColor: 'violet',
  completedTopics: [],
  lastCardByTopic: {},
  recentlyViewed: [],
  quizAttempts: [],
  aiQuestionsAsked: 0,
  streakDays: 1,
  lastActiveDate: todayKey(),
};

function loadProgress(): StudentProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      studentName:
        typeof parsed.studentName === 'string' && parsed.studentName.trim()
          ? parsed.studentName.trim().slice(0, 40)
          : DEFAULT_PROGRESS.studentName,
      preferredClass:
        parsed.preferredClass === '1-5' ||
        parsed.preferredClass === '6-8' ||
        parsed.preferredClass === '9-10'
          ? parsed.preferredClass
          : DEFAULT_PROGRESS.preferredClass,
      avatarColor:
        parsed.avatarColor === 'blue' ||
        parsed.avatarColor === 'violet' ||
        parsed.avatarColor === 'teal' ||
        parsed.avatarColor === 'coral' ||
        parsed.avatarColor === 'amber'
          ? parsed.avatarColor
          : DEFAULT_PROGRESS.avatarColor,
      completedTopics: Array.isArray(parsed.completedTopics)
        ? parsed.completedTopics.filter((id): id is string => typeof id === 'string')
        : [],
      lastCardByTopic:
        parsed.lastCardByTopic && typeof parsed.lastCardByTopic === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.lastCardByTopic).filter(
                (entry): entry is [string, number] =>
                  typeof entry[0] === 'string' &&
                  typeof entry[1] === 'number' &&
                  Number.isFinite(entry[1]) &&
                  entry[1] >= 0
              )
            )
          : {},
      recentlyViewed: Array.isArray(parsed.recentlyViewed)
        ? parsed.recentlyViewed
            .filter(
              (item): item is NonNullable<typeof item> =>
                Boolean(
                  item &&
                    typeof item.topicId === 'string' &&
                    typeof item.subject === 'string' &&
                    typeof item.classBand === 'string' &&
                    typeof item.viewedAt === 'string'
                )
            )
            .filter(
              (item, idx, arr) =>
                arr.findIndex((x) => x.topicId === item.topicId) === idx
            )
            .slice(0, 100)
        : [],
      quizAttempts: Array.isArray(parsed.quizAttempts)
        ? parsed.quizAttempts.slice(0, 40)
        : [],
      aiQuestionsAsked:
        typeof parsed.aiQuestionsAsked === 'number' && parsed.aiQuestionsAsked >= 0
          ? Math.floor(parsed.aiQuestionsAsked)
          : 0,
      streakDays:
        typeof parsed.streakDays === 'number' && parsed.streakDays >= 1
          ? Math.floor(parsed.streakDays)
          : 1,
      lastActiveDate:
        typeof parsed.lastActiveDate === 'string'
          ? parsed.lastActiveDate
          : todayKey(),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const markTopicViewed = useCallback(
    (
      topicId: string,
      subject: SubjectId,
      classBand: ClassBand,
      classNumber?: number
    ) => {
      setProgress((prev) => {
        const filtered = prev.recentlyViewed.filter((item) => item.topicId !== topicId);
        const now = new Date().toISOString();
        const today = todayKey();
        const isNextDay =
          prev.lastActiveDate !== today &&
          new Date(today).getTime() - new Date(prev.lastActiveDate).getTime() === 86_400_000;
        const streakDays = isNextDay
          ? prev.streakDays + 1
          : prev.lastActiveDate === today
            ? prev.streakDays
            : 1;
        return {
          ...prev,
          lastActiveDate: today,
          streakDays,
          recentlyViewed: [
            { topicId, subject, classBand, classNumber, viewedAt: now },
            ...filtered,
          ].slice(0, 100),
        };
      });
    },
    []
  );

  const toggleTopicCompleted = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      return {
        ...prev,
        completedTopics: exists
          ? prev.completedTopics.filter((id) => id !== topicId)
          : [...prev.completedTopics, topicId],
      };
    });
  }, []);

  const setTopicLastCard = useCallback((topicId: string, cardIndex: number) => {
    setProgress((prev) => {
      const current = prev.lastCardByTopic?.[topicId];
      if (current === cardIndex) return prev;
      return {
        ...prev,
        lastCardByTopic: {
          ...(prev.lastCardByTopic ?? {}),
          [topicId]: Math.max(0, Math.floor(cardIndex)),
        },
      };
    });
  }, []);

  const recordQuizAttempt = useCallback(
    (subject: SubjectId, classBand: ClassBand, score: number, total: number) => {
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      const attempt: QuizAttempt = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        subject,
        classBand,
        score,
        total,
        percentage,
        completedAt: new Date().toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 40),
      }));
    },
    []
  );

  const incrementAiCount = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      aiQuestionsAsked: prev.aiQuestionsAsked + 1,
    }));
  }, []);

  const updateProfile = useCallback(
    (patch: {
      studentName?: string;
      preferredClass?: ClassBand;
      avatarColor?: DiagramAccent;
    }) => {
      setProgress((prev) => ({
        ...prev,
        studentName:
          patch.studentName !== undefined
            ? patch.studentName.trim().slice(0, 40) || 'Explorer'
            : prev.studentName,
        preferredClass: patch.preferredClass ?? prev.preferredClass,
        avatarColor: patch.avatarColor ?? prev.avatarColor,
      }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    const fresh: StudentProgress = {
      ...DEFAULT_PROGRESS,
      lastActiveDate: todayKey(),
    };
    setProgress(fresh);
  }, []);

  const xp =
    progress.completedTopics.length * 50 +
    progress.quizAttempts.reduce((sum, q) => sum + q.score * 20, 0) +
    progress.aiQuestionsAsked * 10;
  const level = Math.floor(xp / 200) + 1;
  const xpInLevel = xp % 200;

  return {
    progress,
    xp,
    level,
    xpInLevel,
    markTopicViewed,
    toggleTopicCompleted,
    setTopicLastCard,
    recordQuizAttempt,
    incrementAiCount,
    updateProfile,
    resetProgress,
  };
}
