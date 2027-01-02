// Copies the quizzes of the HB1 lessons written in the app (src/data/hb1-lessons/) into
// their course's question bank, one set per lesson (id "ls-<quizId>"), so practice,
// review, Apex and battles find them. Idempotent: replaces its own sets.
//
//   node --import ./tests/register.mjs scripts/hb1-review/lesson-sets.mjs
//
// It also writes src/data/hb1-lessons/practice-ids.ts: every question each lesson practises
// (its quiz, plus `pastSets`, `pastTopics` and `bankTopics` from the bank), so the lesson
// page shows the right count. Each question is practised by one lesson only (owner, 2026-11-14:
// a lesson's practice must be about that lesson; practice-owner.mjs picks the lesson when
// several claim the same question). Then rebuild the battle bank: node --import ./tests/register.mjs scripts/build-battle-bank.mjs
import { readFileSync, writeFileSync } from 'node:fs';

import { chooseOwners, lessonWords, questionWords, words } from './practice-owner.mjs';

const practice = {};
const gaps = {};

// A past question that no lesson practises goes to the lesson whose text covers it (owner, 2026-12-22: "do the same for HB1
// past questions"); what no lesson covers is listed in docs/hb1-past-question-gaps.json, to be taught in src/data/past-facts/hb1-*.ts.
const COVER = 0.55; // share of the question's rare words found in the best lesson
const MARGIN = 1.1; // and it must beat the next lesson by this factor
const { HB1_PAST_FACTS, HB1_PAST_SKIPS } = await import('@/data/past-facts/hb1');
// The lesson each question is in now: kept when the text match below finds no clear owner, so adding, moving or
// splitting a lesson never takes a question away from another one (2027-01-02).
const EARLIER = new Map(Object.entries((await import('@/data/hb1-lessons/practice-ids')).HB1_PRACTICE_IDS).flatMap(([lesson, ids]) => ids.map((id) => [id, lesson])));

const { HB1_LOCAL_LESSONS, courseOf, hb1QuizQuestions } = await import('@/data/hb1-lessons');

const byCourse = new Map();
for (const lesson of HB1_LOCAL_LESSONS) {
  const course = courseOf(lesson);
  byCourse.set(course, [...(byCourse.get(course) ?? []), lesson]);
}

for (const [course, lessons] of byCourse) {
  const path = new URL(`../../public/curriculum/${course}.json`, import.meta.url);
  const bank = JSON.parse(readFileSync(path, 'utf8'));
  const ours = new Set(lessons.map((lesson) => `ls-${lesson.quizId}`));
  const sets = lessons.map((lesson) => ({
    id: `ls-${lesson.quizId}`,
    name: lesson.quizName,
    questions: hb1QuizQuestions(lesson).map((question) => ({ ...question, src: lesson.source })),
  }));
  // Lesson quizzes sit after the course's other quizzes, before its past papers.
  // Lesson sets no longer in use (a lesson split or renamed) are dropped too.
  const kept = bank.sets.filter((set) => !ours.has(set.id) && !set.id.startsWith('ls-'));
  const firstPaper = kept.findIndex((set) => /^Past Questions|^Predicted/i.test(set.name));
  const at = firstPaper < 0 ? kept.length : firstPaper;
  bank.sets = [...kept.slice(0, at), ...sets, ...kept.slice(at)];
  writeFileSync(path, JSON.stringify(bank));
  const claimed = new Map();
  const ownQuiz = new Map();
  for (const lesson of lessons) {
    const sets = new Set([`ls-${lesson.quizId}`, ...(lesson.pastSets ?? [])]);
    const topics = new Set(lesson.pastTopics ?? []);
    const labels = new Set(lesson.bankTopics ?? []);
    const ids = new Set();
    for (const set of bank.sets) for (const q of set.questions) if (sets.has(set.id) || (q.tp && topics.has(q.tp)) || labels.has(q.t) || labels.has(`${set.id}:${q.t}`)) ids.add(q.id);
    claimed.set(lesson.id, ids);
    for (const q of hb1QuizQuestions(lesson)) ownQuiz.set(q.id, lesson.id);
  }
  // A question practised by two or more lessons goes to one of them only (practice-owner.mjs);
  // a lesson's own quiz always stays with it.
  const claims = new Map();
  for (const [lessonId, ids] of claimed) for (const id of ids) if (!ownQuiz.has(id)) claims.set(id, new Set([...(claims.get(id) ?? []), lessonId]));
  const questions = new Map(bank.sets.flatMap((set) => set.questions.map((q) => [q.id, q])));
  const owners = chooseOwners(lessons.map((lesson) => ({ id: lesson.id, words: lessonWords(lesson) })), claims, questions);
  let shared = 0;
  for (const [lessonId, ids] of claimed) {
    practice[lessonId] = [...ids].filter((id) => (ownQuiz.has(id) ? ownQuiz.get(id) === lessonId : claims.get(id).size < 2 || owners.get(id) === lessonId));
  }
  for (const owner of owners.values()) if (owner) shared += 1;
  assignPastQuestions(course, lessons, bank);
  if (owners.size) console.log(`${course}: ${owners.size} questions claimed by 2+ lessons; ${shared} given to one lesson, ${owners.size - shared} to none`);
  console.log(course, sets.map((set) => `${set.name} (${set.questions.length})`).join(', '));
}

function assignPastQuestions(course, lessons, bank) {
  const byLesson = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const ids = new Set(lessons.flatMap((lesson) => practice[lesson.id]));
  const questions = new Map();
  for (const set of bank.sets) for (const q of set.questions) if (q.tp && !set.id.startsWith('ls-') && !questions.has(q.id)) questions.set(q.id, q);
  // 1. Questions named by an "Asked in past papers" statement go to that lesson (and leave any other).
  const forced = new Map();
  for (const lesson of lessons) for (const fact of HB1_PAST_FACTS[lesson.id] ?? []) for (const id of fact.q.split(/\s+/).filter(Boolean)) forced.set(id, lesson.id);
  for (const [id, lessonId] of forced) {
    if (!questions.has(id)) throw new Error(`${lessonId}: statement names unknown past question ${id}`);
    for (const lesson of lessons) practice[lesson.id] = practice[lesson.id].filter((x) => x !== id || lesson.id === lessonId);
    if (!practice[lessonId].includes(id)) practice[lessonId].push(id);
    ids.add(id);
  }
  // 2. The rest that no lesson practises: the lesson whose text (with its statements) covers it best.
  const docs = lessons.map((lesson) => {
    const counts = lessonWords({ ...lesson, quiz: [] });
    for (const fact of HB1_PAST_FACTS[lesson.id] ?? []) for (const w of words(fact.t)) counts.set(w, (counts.get(w) ?? 0) + 1);
    return { id: lesson.id, words: counts };
  });
  const df = new Map();
  for (const doc of docs) for (const w of doc.words.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w) => Math.log(1 + docs.length / (df.get(w) ?? 0.5));
  let assigned = 0;
  for (const [id, q] of questions) {
    if (ids.has(id)) continue;
    const qw = questionWords(q);
    const weight = qw.reduce((sum, w) => sum + idf(w), 0);
    const scored = weight === 0 ? [] : docs.map((doc) => ({ id: doc.id, score: qw.reduce((sum, w) => sum + (doc.words.has(w) ? idf(w) : 0), 0) / weight })).sort((a, b) => b.score - a.score);
    if (scored[0] && scored[0].score >= COVER && (!scored[1] || scored[0].score >= scored[1].score * MARGIN)) {
      practice[scored[0].id].push(id);
      ids.add(id);
      assigned++;
    } else if (byLesson.has(EARLIER.get(id))) {
      practice[EARLIER.get(id)].push(id);
      ids.add(id);
      assigned++;
    } else if (!HB1_PAST_SKIPS[id] || true) {
      const right = Array.isArray(q.o) && q.a >= 0 ? q.o[q.a] : '';
      (gaps[course] ??= []).push({ id, topic: q.tp, best: scored[0]?.id, coverage: scored[0] ? Math.round(scored[0].score * 100) / 100 : 0, ...(HB1_PAST_SKIPS[id] ? { skipped: HB1_PAST_SKIPS[id] } : {}) });
    }
  }
  console.log(`${course}: ${assigned} past questions given to the lesson that covers them; ${(gaps[course] ?? []).length} not covered by any lesson`);
}

const file = new URL('../../src/data/hb1-lessons/practice-ids.ts', import.meta.url);
writeFileSync(file, `// Generated by scripts/hb1-review/lesson-sets.mjs — do not edit. Every question id each
// HB1 app lesson practises (its quiz, pastSets, pastTopics and bankTopics), each question in one lesson only.
export const HB1_PRACTICE_IDS: Record<string, string[]> = ${JSON.stringify(practice)};
`);
console.log('practice ids:', Object.entries(practice).map(([id, ids]) => `${id} ${ids.length}`).join(', '));
writeFileSync(new URL('../../docs/hb1-past-question-gaps.json', import.meta.url), JSON.stringify({ about: 'HB1 past questions (past and predicted papers) that no lesson of their course covers well (scripts/hb1-review/lesson-sets.mjs). They stay in the past papers, By topic and the custom quiz; teach each idea in src/data/past-facts/hb1-<course>.ts (AGENTS.md, "When new past questions are added").', gaps }, null, 1));
