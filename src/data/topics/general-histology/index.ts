// Anatomy → General Histology (HB2), written from the course textbooks (see content-a.ts, content-b.ts) and
// turned into a topic by compact.ts. Its id matches the past-question topic "histology".
import { contentTopics } from '@/data/content-catalog';
import type { SourceReference } from '@/data/lesson-types';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as specs } from '@/data/topics/general-histology/content';

export const TOPIC_ID = 'histology';
const refs: SourceReference[] = [{ sourceId: 'grays-anatomy-students-4e' }];

const compact = compactLessons(TOPIC_ID, 1, specs, refs);

export const generalHistology = buildTopic({
  id: TOPIC_ID,
  subject: 'anatomy',
  courseId: 'anatomy-lectures',
  section: 'Microanatomy',
  title: 'General Histology',
  description: 'Epithelia, cell junctions and glands; connective tissue, cartilage and bone; muscle and nervous tissue; skin and the lymphoid organs; the thyroid, adrenal gland and kidney; and the male and female reproductive organs.',
  emoji: '🔬',
  source: 'Textbooks: histology and Gray’s Anatomy for Students',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: compact.concepts,
  lessons: compact.lessons,
  questions: compact.questions,
  discrepancies: [],
});
