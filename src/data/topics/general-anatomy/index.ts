// Anatomy → General Anatomy (HB2), written from Gray’s Anatomy for Students (see content.ts) and turned into a
// topic by compact.ts. Its id matches the past-question topic "general-anatomy".
import { contentTopics } from '@/data/content-catalog';
import type { SourceReference } from '@/data/lesson-types';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as specs } from '@/data/topics/general-anatomy/content';

export const TOPIC_ID = 'general-anatomy';
const refs: SourceReference[] = [{ sourceId: 'grays-anatomy-students-4e' }];

const compact = compactLessons(TOPIC_ID, 1, specs, refs);

export const generalAnatomy = buildTopic({
  id: TOPIC_ID,
  subject: 'anatomy',
  courseId: 'anatomy-lectures',
  section: 'Gross Anatomy',
  title: 'General Anatomy',
  description: 'Anatomical position, planes and terms; bone as an organ; the skull, vertebral column, ribs and sternum; the limb bones and pelvis; and joints, muscles and their inflammations.',
  emoji: '🦴',
  source: 'Textbook: Gray’s Anatomy for Students',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: compact.concepts,
  lessons: compact.lessons,
  questions: compact.questions,
  discrepancies: [],
});
