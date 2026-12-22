// Anatomy → Embryology (HB2), assembled from its parts:
//   sources.ts     — slide references, concepts
//   lessons.ts     — the seven lessons from the lecture deck (reading layer)
//   content-intro.ts — lessons 16–18, from the three files added 2026-12-22
//   interactive.ts — each lesson's interactive layer
//   questions.ts   — the quiz bank (with Assertion–Reason questions)
import { contentTopics } from '@/data/content-catalog';
import { buildTopic, pages } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as introSpecs } from '@/data/topics/embryology/content-intro';
import { lessons as moreSpecs } from '@/data/topics/embryology/content-more';
import { lessons as systemSpecs } from '@/data/topics/embryology/content-systems';
import { lessons } from '@/data/topics/embryology/lessons';
import { questions } from '@/data/topics/embryology/questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/embryology/sources';

// Lessons 8 onwards are written from the textbooks (content-more.ts), because the lecture deck stops at week 3.
const gametes = compactLessons(TOPIC_ID, 8, moreSpecs, [{ sourceId: 'guyton-hall-14e' }]);
const systems = compactLessons(TOPIC_ID, 12, systemSpecs, [{ sourceId: 'grays-anatomy-students-4e' }]);
// Lessons 16–18 come from the three files added on 2026-12-22 (the L1 overview lecture and two lecture summaries).
// (page N of each PDF; the L1 deck has one slide per page, and its pages are the ones the lesson draws on)
const introSources = [
  pages('anat-embryo-l1-overview', [4, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 26, 28, 29, 30, 33, 34, 35, 36, 38, 41, 42, 43, 44, 45, 46, 47]),
  pages('anat-embryo-gametogenesis-summary', [1, 2, 3]),
  pages('anat-embryo-fert-cleavage-summary', [1, 2, 3]),
];
const intro = introSpecs.map((spec, index) => compactLessons(TOPIC_ID, 16 + index, [spec], introSources[index]));
const more = {
  concepts: { ...gametes.concepts, ...systems.concepts, ...Object.assign({}, ...intro.map((part) => part.concepts)) },
  lessons: [...gametes.lessons, ...systems.lessons],
  questions: [...gametes.questions, ...systems.questions, ...intro.flatMap((part) => part.questions)],
};

// Order of the course: the overview first, the gamete and fertilization-failure lesson after Fertilization, and the
// first-two-weeks review after the Week 2 lesson. Lesson ids never change, so progress is kept.
const introLessons = intro.map((part) => part.lessons[0]);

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
  lessons: [introLessons[0], lessons[0], introLessons[1], ...lessons.slice(1, 3), introLessons[2], ...lessons.slice(3), ...more.lessons],
  questions: [...questions, ...more.questions],
  discrepancies,
});
