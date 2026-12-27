import type { DiagramAccent, SubjectId } from './types';

export interface Sem1TopicSeed {
  slug: string;
  title: string;
  intro: string;
  /** Short labels shown on the Visual Learning card */
  visualLabels: Array<{ name: string; detail: string }>;
  /** Exact formula/rule when applicable, or null when conceptual */
  formula: string | null;
  /** Symbol definitions if formula applies; otherwise key relation summary */
  formulaDetails: Array<{ symbol: string; meaning: string }>;
  relationSummary: string;
  explanation: string[];
  example: string;
  realLife: string[];
  /** Optional unique photo owned by this chapter/topic, or undefined to use bespoke SVG */
  photo?: string;
  modelType?: string;
}

export interface Sem1ChapterSeed {
  id: string;
  classNumber: 6 | 7 | 8 | 9;
  subject: SubjectId;
  sectionGroup?: string;
  socialStrand?: 'History' | 'Geography' | 'Civics' | 'Economics';
  title: string;
  shortDesc: string;
  accent: DiagramAccent;
  modelType: string;
  staticImage?: string;
  staticIllustrationKind?: string;
  topics: Sem1TopicSeed[];
}
