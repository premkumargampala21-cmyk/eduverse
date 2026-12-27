export type ClassBand = '1-5' | '6-8' | '9-10';

export type SubjectId =
  | 'mathematics'
  | 'biology'
  | 'physical-science'
  | 'social-studies';

export type PageRoute =
  | { name: 'home' }
  | { name: 'learn' }
  | { name: 'math-hub'; classNumber?: number }
  | { name: 'visual-3d'; shape?: string }
  | { name: 'about' }
  | { name: 'classes'; classBand: ClassBand }
  | { name: 'subjects'; classBand: ClassBand; classNumber?: number }
  | {
      name: 'topics';
      classBand: ClassBand;
      subject: SubjectId | 'science';
      classNumber?: number;
    }
  | {
      name: 'topic';
      classBand: ClassBand;
      subject: SubjectId;
      topicId: string;
      classNumber?: number;
    }
  | {
      name: 'class10-science-branches';
      classBand: ClassBand;
      classNumber: number;
    }
  | {
      name: 'class10-subtopics';
      classBand: ClassBand;
      classNumber: number;
      subject: SubjectId;
      chapterId: string;
    }
  | {
      name: 'class10-subtopic';
      classBand: ClassBand;
      classNumber: number;
      subject: SubjectId;
      chapterId: string;
      subtopicId: string;
    }
  | { name: 'quizzes'; subject?: SubjectId; classBand?: ClassBand }
  | { name: 'recent' }
  | { name: 'rewards' }
  | { name: 'profile' };

export type DiagramAccent = 'blue' | 'violet' | 'teal' | 'coral' | 'amber';

export interface DiagramItem {
  label: string;
  value: string;
  detail: string;
  accent: DiagramAccent;
}

export interface DiagramSpec {
  type:
    | 'shape-geometry'
    | 'formula-breakdown'
    | 'comparison-bars'
    | 'cycle-flow'
    | 'step-ladder'
    | 'layers-stack';
  title: string;
  caption: string;
  shapeKind?: string;
  items: DiagramItem[];
}

export interface FormulaItem {
  label: string;
  expression: string;
  variables: Array<{ symbol: string; meaning: string }>;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface Topic {
  id: string;
  title: string;
  subject: SubjectId;
  sectionGroup?: string;
  categoryLabel: string;
  shortDesc: string;
  accent: DiagramAccent;
  modelType: string;
  modelHint: string;
  staticImage?: string;
  staticImageAlt?: string;
  staticIllustrationKind?: string;
  classBands?: ClassBand[];
  definition: string;
  classNotes: Record<ClassBand, string>;
  properties: string[];
  formulas: FormulaItem[];
  examples: WorkedExample[];
  realLife: string[];
  funFact: string;
  diagram: DiagramSpec;
  recommendedParts: Array<{ name: string; info: string }>;
  socialMeta?: {
    strand: 'History' | 'Geography' | 'Civics' | 'Economics';
    timelineOrScale: string;
    keyTerms: Array<{ term: string; meaning: string }>;
  };
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  classBand: ClassBand;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  subject: SubjectId;
  classBand: ClassBand;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

export interface RecentTopicEntry {
  topicId: string;
  subject: SubjectId;
  classBand: ClassBand;
  classNumber?: number;
  viewedAt: string;
}

export interface StudentProgress {
  studentName: string;
  preferredClass: ClassBand;
  avatarColor: DiagramAccent;
  completedTopics: string[];
  lastCardByTopic?: Record<string, number>;
  recentlyViewed: RecentTopicEntry[];
  quizAttempts: QuizAttempt[];
  aiQuestionsAsked: number;
  streakDays: number;
  lastActiveDate: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  accent: DiagramAccent;
  criteriaText: string;
  isUnlocked: (progress: StudentProgress) => boolean;
}

export interface AIExplainResponse {
  title: string;
  summary: string;
  keyPoints: string[];
  formula: string;
  variables: Array<{ symbol: string; meaning: string }>;
  stepByStep: string[];
  realLifeExamples: string[];
  matchedTopicId: string;
  followUpSuggestions: string[];
  diagram: DiagramSpec;
  diagramSource?: string;
  diagramNotice?: string;
}

export interface AITopicAssistantResponse {
  reply: string;
  keyTakeaways: string[];
  workedExample: string;
  followUpPrompts: string[];
  includeDiagram: boolean;
  diagram?: DiagramSpec;
  miniQuizQuestion?: string;
  miniQuizOptions?: string[];
  miniQuizAnswerIndex?: number;
  diagramSource?: string;
}

export interface ShapeDimensions {
  radius?: number;
  diameter?: number;
  height?: number;
  slantHeight?: number;
  length?: number;
  breadth?: number;
  side?: number;
  base?: number;
}

export interface MathSolveResponse {
  title: string;
  concept: string;
  shapeType:
    | 'cone'
    | 'cylinder'
    | 'sphere'
    | 'hemisphere'
    | 'cube'
    | 'cuboid'
    | 'prism'
    | 'pyramid'
    | 'triangle'
    | 'rectangle'
    | 'square'
    | 'circle';
  problemSummary: string;
  unit: string;
  givenValues: Array<{ label: string; symbol: string; value: string }>;
  dimensions: ShapeDimensions;
  highlightParts: string[];
  formula: string;
  substitution: string;
  steps: Array<{ stepNumber: number; expression: string; reason: string }>;
  finalAnswer: string;
  computedMeasurements: Array<{ label: string; value: string }>;
}

export type VoiceMode = 'te-en' | 'te-full';

export interface FiveCardLesson {
  topicName: string;
  card1: {
    definition: string;
    prerequisiteBasics: string;
    formulaNote: string;
    symbolExplanations: Array<{ symbol: string; meaning: string }>;
  };
  card2: {
    overview: string;
    whyWeStudy: string;
    keyCharacteristics: string[];
    subtopics: Array<{ name: string; explanation: string }>;
  };
  card3: {
    howItWorksOverview: string;
    processSteps: Array<{ stepTitle: string; explanation: string }>;
  };
  card4: {
    examples: Array<{
      title: string;
      problemOrContext: string;
      stepsOrDetails: string;
      relevance: string;
    }>;
    applications: string[];
  };
  card5: {
    recap: string;
    keyConceptsSummary: string;
    howItWorksBrief: string;
    bestExamplesSummary: string;
    commonMistakes: string[];
    pointsToRemember: string[];
    studyTips: string[];
  };
}

export interface StructuredLangLesson {
  topicName: string;
  introduction: string;
  definition: string;
  partsOrComponents: Array<{ name: string; explanation: string }>;
  howItWorks: string;
  importantPoints: string[];
  examples: string[];
  realLifeApplications: string[];
  shortSummary: string;
}

export interface BilingualLessonResponse {
  language: 'en' | 'te';
  lesson: FiveCardLesson;
  english?: StructuredLangLesson;
  telugu?: StructuredLangLesson;
}

export interface TopicPartHotspot {
  id: string;
  name: string;
  explanation: string;
  /** How this part cooperates with neighbouring parts */
  worksWith?: string;
  /** Target dot position on image (0-100%) */
  x: number;
  y: number;
  /** Label pill position on image (0-100%) */
  lx: number;
  ly: number;
}
