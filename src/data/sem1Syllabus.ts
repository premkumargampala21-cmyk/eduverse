import { SEM1_CLASS_6_CHAPTERS, SEM1_CLASS_7_CHAPTERS } from './sem1Classes67';
import { SEM1_CLASS_8_CHAPTERS, SEM1_CLASS_9_CHAPTERS } from './sem1Classes89';
import type { Sem1ChapterSeed, Sem1TopicSeed } from './sem1Types';
import type { ClassBand, DiagramSpec, SubjectId, Topic } from './types';

export const ALL_SEM1_CHAPTERS: Sem1ChapterSeed[] = [
  ...SEM1_CLASS_6_CHAPTERS,
  ...SEM1_CLASS_7_CHAPTERS,
  ...SEM1_CLASS_8_CHAPTERS,
  ...SEM1_CLASS_9_CHAPTERS,
];

const SEM1_CHAPTER_MAP = new Map<string, Sem1ChapterSeed>(
  ALL_SEM1_CHAPTERS.map((ch) => [ch.id, ch])
);

export function isSem1Class(classNumber?: number): classNumber is 6 | 7 | 8 | 9 {
  return (
    classNumber === 6 ||
    classNumber === 7 ||
    classNumber === 8 ||
    classNumber === 9
  );
}

export interface Sem1TopicItem extends Sem1TopicSeed {
  id: string;
  chapterId: string;
  classNumber: 6 | 7 | 8 | 9;
  subject: SubjectId;
}

function buildTopicId(chapterId: string, slug: string): string {
  return `${chapterId}--${slug}`;
}

function classNumberToBand(classNumber: 6 | 7 | 8 | 9): ClassBand {
  return classNumber === 9 ? '9-10' : '6-8';
}

function chapterToTopic(ch: Sem1ChapterSeed): Topic {
  const firstTopic = ch.topics[0];
  const band = classNumberToBand(ch.classNumber);

  const sectionLabel = ch.sectionGroup ?? ch.socialStrand ?? (
    ch.subject === 'mathematics'
      ? 'Mathematics'
      : ch.subject === 'biology'
        ? 'Biological Science'
        : ch.subject === 'physical-science'
          ? 'Physical Science'
          : 'Social Studies'
  );

  const diagram: DiagramSpec = {
    type: ch.subject === 'mathematics' ? 'shape-geometry' : 'layers-stack',
    title: ch.title,
    caption: ch.shortDesc,
    shapeKind: ch.modelType,
    items: (firstTopic?.visualLabels ?? []).slice(0, 4).map((vl) => ({
      label: vl.name,
      value: '',
      detail: vl.detail,
      accent: ch.accent,
    })),
  };

  const formulas = firstTopic?.formula
    ? [
        {
          label: firstTopic.title,
          expression: firstTopic.formula,
          variables: firstTopic.formulaDetails.map((d) => ({
            symbol: d.symbol,
            meaning: d.meaning,
          })),
        },
      ]
    : [];

  return {
    id: ch.id,
    title: ch.title,
    subject: ch.subject,
    sectionGroup: ch.sectionGroup,
    categoryLabel: `Class ${ch.classNumber} · ${sectionLabel}`,
    shortDesc: ch.shortDesc,
    accent: ch.accent,
    modelType: ch.modelType,
    modelHint: 'Drag to rotate · Scroll to zoom',
    staticImage: ch.staticImage,
    staticImageAlt: ch.title,
    staticIllustrationKind: ch.staticIllustrationKind,
    classBands: [band],
    definition: firstTopic?.intro ?? ch.shortDesc,
    classNotes: {
      '1-5': firstTopic?.intro ?? ch.shortDesc,
      '6-8': firstTopic?.explanation.join(' ') ?? ch.shortDesc,
      '9-10': firstTopic?.explanation.join(' ') ?? ch.shortDesc,
    },
    properties: firstTopic?.explanation ?? [ch.shortDesc],
    formulas,
    examples: firstTopic
      ? [
          {
            title: firstTopic.title,
            problem: firstTopic.example,
            steps: firstTopic.explanation,
            answer: firstTopic.relationSummary,
          },
        ]
      : [],
    realLife: firstTopic?.realLife ?? [],
    funFact: firstTopic?.relationSummary ?? ch.shortDesc,
    diagram,
    recommendedParts: (firstTopic?.visualLabels ?? []).map((v) => ({
      name: v.name,
      info: v.detail,
    })),
    socialMeta:
      ch.subject === 'social-studies' && ch.socialStrand
        ? {
            strand: ch.socialStrand,
            timelineOrScale: `Class ${ch.classNumber} · ${ch.socialStrand}`,
            keyTerms: (firstTopic?.visualLabels ?? []).map((v) => ({
              term: v.name,
              meaning: v.detail,
            })),
          }
        : undefined,
  };
}

export const ALL_SEM1_CHAPTER_TOPICS: Topic[] = ALL_SEM1_CHAPTERS.map(chapterToTopic);

export function getSem1ChapterById(chapterId: string): Sem1ChapterSeed | undefined {
  return SEM1_CHAPTER_MAP.get(chapterId);
}

export function getSem1ChaptersForClass(
  subject: SubjectId | 'science',
  classNumber: 6 | 7 | 8 | 9
): Topic[] {
  return ALL_SEM1_CHAPTERS.filter((ch) => {
    if (ch.classNumber !== classNumber) return false;
    if (subject === 'mathematics') return ch.subject === 'mathematics';
    if (subject === 'social-studies') return ch.subject === 'social-studies';
    if (subject === 'science') {
      return ch.subject === 'biology' || ch.subject === 'physical-science';
    }
    return ch.subject === subject;
  }).map(chapterToTopic);
}

export function getSem1TopicsForChapter(chapterId: string): Sem1TopicItem[] {
  const ch = SEM1_CHAPTER_MAP.get(chapterId);
  if (!ch) return [];
  return ch.topics.map((t) => ({
    ...t,
    photo: t.photo ?? ch.staticImage,
    id: buildTopicId(ch.id, t.slug),
    chapterId: ch.id,
    classNumber: ch.classNumber,
    subject: ch.subject,
  }));
}

export function getSem1TopicById(
  chapterId: string,
  topicIdOrSlug: string
): Sem1TopicItem | undefined {
  const list = getSem1TopicsForChapter(chapterId);
  return list.find((t) => t.id === topicIdOrSlug || t.slug === topicIdOrSlug);
}
