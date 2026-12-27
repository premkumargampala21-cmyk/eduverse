import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { ClassBand, SubjectId } from '../data/types';
import {
  CLASS_BAND_TE,
  SECTION_GROUP_TE,
  SUBJECT_TITLES_TE,
  SUBTOPIC_TITLES_TE,
  TOPIC_TITLES_TE,
  UI_EN,
  UI_TE,
  type AppLanguage,
  type UIStrings,
} from './translations';

const LANG_STORAGE_KEY = 'eduverse_language_v1';

interface LanguageContextValue {
  language: AppLanguage;
  hasSelectedLanguage: boolean;
  setLanguage: (lang: AppLanguage) => void;
  t: UIStrings;
  getSubjectTitle: (subject: SubjectId | 'science') => string;
  getSectionGroup: (group: string) => string;
  getTopicTitle: (englishTitle: string) => string;
  getSubtopicTitle: (englishTitle: string) => string;
  getClassBandInfo: (band: ClassBand) => {
    label: string;
    subtitle: string;
    highlights: string;
  };
  getClassLabel: (classNumber?: number, classBand?: ClassBand) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readSavedLanguage(): AppLanguage | null {
  try {
    const val = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (val === 'en' || val === 'te') return val;
    return null;
  } catch {
    return null;
  }
}

const EN_SUBJECT_TITLES: Record<SubjectId | 'science', string> = {
  mathematics: 'Mathematics',
  science: 'Science',
  biology: 'Biology',
  'physical-science': 'Physical Science',
  'social-studies': 'Social Studies',
};

const EN_CLASS_BAND_INFO: Record<
  ClassBand,
  { label: string; subtitle: string; highlights: string }
> = {
  '1-5': {
    label: 'Classes 1 to 5',
    subtitle: 'Foundation Explorer',
    highlights: 'Shapes · Living World · Continents',
  },
  '6-8': {
    label: 'Classes 6 to 8',
    subtitle: 'Middle School Discovery',
    highlights: 'Geometry · Cells · Solar System · History',
  },
  '9-10': {
    label: 'Classes 9 to 10',
    subtitle: 'Board Exam Mastery',
    highlights: 'Mensuration · Physics · Economics',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [savedInitial] = useState<AppLanguage | null>(() => readSavedLanguage());
  const [language, setLanguageState] = useState<AppLanguage>(savedInitial ?? 'en');
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState<boolean>(
    savedInitial !== null
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: AppLanguage) => {
    setLanguageState(next);
    setHasSelectedLanguage(true);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota issues safely
    }
  }, []);

  const getSubjectTitle = useCallback(
    (subject: SubjectId | 'science') =>
      language === 'te' ? SUBJECT_TITLES_TE[subject] : EN_SUBJECT_TITLES[subject],
    [language]
  );

  const getSectionGroup = useCallback(
    (group: string) => (language === 'te' ? SECTION_GROUP_TE[group] ?? group : group),
    [language]
  );

  const getTopicTitle = useCallback(
    (englishTitle: string) =>
      language === 'te' ? TOPIC_TITLES_TE[englishTitle] ?? englishTitle : englishTitle,
    [language]
  );

  const getSubtopicTitle = useCallback(
    (englishTitle: string) =>
      language === 'te' ? SUBTOPIC_TITLES_TE[englishTitle] ?? englishTitle : englishTitle,
    [language]
  );

  const getClassBandInfo = useCallback(
    (band: ClassBand) =>
      language === 'te' ? CLASS_BAND_TE[band] : EN_CLASS_BAND_INFO[band],
    [language]
  );

  const getClassLabel = useCallback(
    (classNumber?: number, classBand?: ClassBand) => {
      if (classNumber) {
        return language === 'te' ? `${classNumber}వ తరగతి` : `Class ${classNumber}`;
      }
      if (classBand) {
        return language === 'te' ? CLASS_BAND_TE[classBand].label : EN_CLASS_BAND_INFO[classBand].label;
      }
      return '';
    },
    [language]
  );

  const t = language === 'te' ? UI_TE : UI_EN;

  return (
    <LanguageContext.Provider
      value={{
        language,
        hasSelectedLanguage,
        setLanguage,
        t,
        getSubjectTitle,
        getSectionGroup,
        getTopicTitle,
        getSubtopicTitle,
        getClassBandInfo,
        getClassLabel,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
