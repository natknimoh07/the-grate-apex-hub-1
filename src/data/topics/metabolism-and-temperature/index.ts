// Physiology → Metabolism and Body Temperature (HB2), written from Guyton and Hall (Unit XIII).
// The lessons are written in content.ts and turned into a topic by compact.ts.
import { contentTopics } from '@/data/content-catalog';
import type { SourceReference } from '@/data/lesson-types';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as specs } from '@/data/topics/metabolism-and-temperature/content';

export const TOPIC_ID = 'metabolism-and-temperature';
const refs: SourceReference[] = [{ sourceId: 'guyton-hall-14e' }];

const compact = compactLessons(TOPIC_ID, 1, specs, refs);

export const metabolismAndTemperature = buildTopic({
  id: TOPIC_ID,
  subject: 'physiology',
  courseId: 'physiology-lectures',
  title: 'Metabolism and Body Temperature',
  description: 'ATP and the energy stores, measuring metabolic rate, nutrients and appetite, heat production and loss, the hypothalamic thermostat, fever and heat illness.',
  emoji: '🌡️',
  source: 'Textbook: Guyton and Hall, Unit XIII',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: compact.concepts,
  lessons: compact.lessons,
  questions: compact.questions,
  discrepancies: [],
});
