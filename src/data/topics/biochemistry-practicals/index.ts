// Biochemistry → Practicals (HB2): the standard graph and glucose, the lipid profile, malondialdehyde (lipid
// peroxidation) and vitamin C, from the practical decks in the owner's Telegram downloads (2026-12-26).
// Built with compact.ts, like Vitamin A and Vision.
import { contentTopics } from '@/data/content-catalog';
import type { SourceReference } from '@/data/lesson-types';
import { buildTopic } from '@/data/topics/build';
import { lessons as specs } from '@/data/topics/biochemistry-practicals/content';
import { compactLessons } from '@/data/topics/compact';

export const TOPIC_ID = 'biochemistry-practicals';

// Each lesson cites its own deck and its slides (the lesson page says "Built from: …").
const decks: [sourceId: string, slides: number][] = [['prac-bio-glucose', 14], ['prac-bio-lipid', 16], ['prac-bio-mda', 18], ['prac-bio-vitc', 16]];
const slidesOf = (sourceId: string, count: number): SourceReference[] => Array.from({ length: count }, (_, i) => ({ sourceId, slide: i + 1 }));
const parts = specs.map((spec, i) => compactLessons(TOPIC_ID, i + 1, [spec], slidesOf(...decks[i])));
const compact = {
  concepts: Object.assign({}, ...parts.map((part) => part.concepts)),
  lessons: parts.flatMap((part) => part.lessons),
  questions: parts.flatMap((part) => part.questions),
};

export const biochemistryPracticals = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  section: 'Practicals',
  title: 'Biochemistry Practicals',
  description: 'The laboratory practicals: the standard graph and glucose, the lipid profile, malondialdehyde and lipid peroxidation, and vitamin C.',
  emoji: '🧪',
  source: 'Practical decks (Telegram downloads)',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: compact.concepts,
  lessons: compact.lessons,
  questions: compact.questions,
  discrepancies: [],
});
