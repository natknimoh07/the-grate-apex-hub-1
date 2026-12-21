// Anatomy → Embryology (HB2), assembled from its parts:
//   sources.ts     — slide references, concepts
//   lessons.ts     — the seven lessons (reading layer)
//   interactive.ts — each lesson's interactive layer
//   questions.ts   — the quiz bank (with Assertion–Reason questions)
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as moreSpecs } from '@/data/topics/embryology/content-more';
import { lessons as systemSpecs } from '@/data/topics/embryology/content-systems';
import { lessons } from '@/data/topics/embryology/lessons';
import { questions } from '@/data/topics/embryology/questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/embryology/sources';

// Lessons 8 onwards are written from the textbooks (content-more.ts), because the lecture deck stops at week 3.
const gametes = compactLessons(TOPIC_ID, 8, moreSpecs, [{ sourceId: 'guyton-hall-14e' }]);
const systems = compactLessons(TOPIC_ID, 12, systemSpecs, [{ sourceId: 'grays-anatomy-students-4e' }]);
const more = {
  concepts: { ...gametes.concepts, ...systems.concepts },
  lessons: [...gametes.lessons, ...systems.lessons],
  questions: [...gametes.questions, ...systems.questions],
};

export const embryology = buildTopic({
  id: TOPIC_ID,
  subject: 'anatomy',
  courseId: 'anatomy-lectures',
  section: 'Embryology',
  title: 'Early Embryology',
  description:
    'Early human development: fertilization, cleavage and the blastocyst, twins, the bilaminar disc of week 2, gastrulation, the notochord, mesoderm, neurulation and neural tube defects in week 3, the placenta, and the fetal membranes, umbilical cord and folding of the embryo.',
  emoji: '🧬',
  source: 'Lecture: Fertilization, Cleavage, 1–3 Weeks (HB2)',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: { ...concepts, ...more.concepts },
  lessons: [...lessons, ...more.lessons],
  questions: [...questions, ...more.questions],
  discrepancies,
});
