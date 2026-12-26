// Physiology → Practicals (HB2): haematocrit and two PhysioEx frog-heart experiments (vagus nerve, chemical
// modifiers), from the practical deck and lab reports in the owner's Telegram downloads (2026-12-26).
import { contentTopics } from '@/data/content-catalog';
import type { SourceReference } from '@/data/lesson-types';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as specs } from '@/data/topics/physiology-practicals/content';

export const TOPIC_ID = 'physiology-practicals';

// Each lesson cites its own deck or lab report and its slides or pages (the lesson page says "Built from: …").
const sources: [sourceId: string, count: number, unit: 'slide' | 'page'][] = [['prac-phys-hematocrit', 12, 'slide'], ['prac-phys-vagus', 5, 'page'], ['prac-phys-chemmod', 6, 'page']];
const refsOf = (sourceId: string, count: number, unit: 'slide' | 'page'): SourceReference[] => Array.from({ length: count }, (_, i) => ({ sourceId, [unit]: i + 1 }));
const parts = specs.map((spec, i) => compactLessons(TOPIC_ID, i + 1, [spec], refsOf(...sources[i])));
const compact = {
  concepts: Object.assign({}, ...parts.map((part) => part.concepts)),
  lessons: parts.flatMap((part) => part.lessons),
  questions: parts.flatMap((part) => part.questions),
};

export const physiologyPractical = buildTopic({
  id: TOPIC_ID,
  subject: 'physiology',
  courseId: 'physiology-lectures',
  section: 'Practicals',
  title: 'Physiology Practicals',
  description: 'The laboratory practicals: haematocrit, and the frog-heart experiments on the vagus nerve and on chemical modifiers of heart rate.',
  emoji: '🧪',
  source: 'Practical deck and PhysioEx lab reports (Telegram downloads)',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: compact.concepts,
  lessons: compact.lessons,
  questions: compact.questions,
  discrepancies: [],
});
