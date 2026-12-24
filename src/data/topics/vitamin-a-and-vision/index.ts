// Biochemistry → Vitamin A and Vision (HB2), written from Guyton and Hall and Lehninger (see content.ts) and
// turned into a topic by compact.ts. Its id matches the past-question topic "vitamin-a-and-vision".
import { contentTopics } from '@/data/content-catalog';
import { visionPictures } from '@/data/figures/biochem-pictures';
import type { SourceReference } from '@/data/lesson-types';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as specs } from '@/data/topics/vitamin-a-and-vision/content';

export const TOPIC_ID = 'vitamin-a-and-vision';
const refs: SourceReference[] = [{ sourceId: 'guyton-hall-14e' }];

const compact = compactLessons(TOPIC_ID, 1, specs, refs);

export const vitaminAAndVision = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Vitamin A and Vision',
  description: 'The forms of vitamin A and its metabolism, rhodopsin and the visual cycle, dark adaptation, and the cascade from light to nerve impulse in the rod.',
  emoji: '👁️',
  source: 'Textbooks: Guyton and Hall; Lehninger',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: compact.concepts,
  lessons: compact.lessons,
  questions: compact.questions,
  discrepancies: [],
  pictures: visionPictures,
});
