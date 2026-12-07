// Gives every HB2 past question the lesson it is about, so a lesson's practice can include
// the past exam questions on that lesson (owner, 2026-12-06).
//
// A past question already has a topic (`tp`, scripts/sort-past-questions-by-topic.mjs). This
// script chooses the lesson inside that topic whose text it matches best: words the question
// shares with a lesson count more when few lessons use them (TF-IDF style), and a question
// that matches no lesson well stays with its topic only. Each question goes to one lesson, so a
// lesson's practice never shows another lesson's questions.
//
// It writes src/data/past-question-lessons.ts (generated, do not edit by hand). Run it again
// after adding past questions or changing a topic's lessons:
//   node --import ./tests/register.mjs scripts/past-questions-by-lesson.mjs [--report]
import { readFileSync, writeFileSync } from 'node:fs';

import { lessonToText } from '@/data/ai-study';
import { getSubjectTopics } from '@/data/curriculum';
import { plainText } from '@/data/legacy-questions';

const COURSES = { anatomy: 'hb2-anatomy', biochemistry: 'hb2-biochemistry', physiology: 'hb2-physiology' };
const MIN_COVERAGE = 0.2; // share of a question's key words (by weight) that its lesson must contain
const MIN_MARGIN = 1.05; // the best lesson must beat the second best by this factor
const MIN_PER_LESSON = 5; // a lesson with fewer is topped up with its topic's best matching questions

const STOP = new Set(
  'the and for are was were with that this from which these those have has had not but can may will its their they them than then into onto over under between within without about also such only other more most some any all each both either neither one two three four five six seven eight nine ten following correct incorrect true false statement statements option options answer answers below above except include includes included including called known name named which what when where how why does did done being been use used uses using form forms formed type types'.split(' ')
);
const stem = (w) => w.replace(/(ations?|ation|ing|ed|es|s)$/, '');
const tokens = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9α-ωβγ]+/g, ' ')
    .split(' ')
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length > 1);

const report = process.argv.includes('--report');
const out = {};
let total = 0;
let mapped = 0;

for (const [subject, course] of Object.entries(COURSES)) {
  const bank = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8'));
  const topics = getSubjectTopics(subject);
  // Word counts per lesson, and how many lessons (of the subject) use each word.
  const docs = [];
  for (const topic of topics) {
    for (const lesson of topic.lessons) {
      const counts = new Map();
      for (const w of tokens(`${lesson.title} ${lessonToText(lesson)}`)) counts.set(w, (counts.get(w) ?? 0) + 1);
      docs.push({ topic: topic.id, lesson: lesson.id, title: lesson.title, counts });
    }
  }
  const df = new Map();
  for (const doc of docs) for (const w of doc.counts.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w) => Math.log(1 + docs.length / (df.get(w) ?? 1));

  const seen = new Set();
  const pool = []; // every past question on a topic with lessons: { id, topic, words }
  const owner = new Map(); // question id → lesson id
  const topicIds = new Set(topics.map((topic) => topic.id));
  for (const set of bank.sets) {
    for (const q of set.questions) {
      // `tp` is a past question's topic; `lt` the topic of a question that is not a past question
      // (the "Practice Questions" sets, scripts/physiology-questions/): both give a lesson practice.
      const qTopic = q.tp ?? q.lt;
      if (seen.has(q.id) || !topicIds.has(qTopic)) continue;
      seen.add(q.id);
      total++;
      const candidates = docs.filter((doc) => doc.topic === qTopic);
      if (candidates.length === 0) continue;
      pool.push({ id: q.id, topic: qTopic, words: [...new Set(tokens(`${plainText(q.q)} ${(q.o ?? []).map(plainText).join(' ')} ${plainText(q.e ?? '')}`))] });
      let best;
      if (candidates.length === 1) {
        best = candidates[0];
      } else {
        const words = [...new Set(tokens(`${plainText(q.q)} ${(q.o ?? []).map(plainText).join(' ')} ${plainText(q.e ?? '')}`))];
        const weight = words.reduce((sum, w) => sum + idf(w), 0);
        if (weight === 0) continue;
        const scored = candidates
          .map((doc) => ({ doc, score: words.reduce((sum, w) => sum + (doc.counts.has(w) ? idf(w) * Math.min(1, 0.5 + Math.log(1 + doc.counts.get(w)) / 4) : 0), 0) / weight }))
          .sort((a, b) => b.score - a.score);
        if (scored[0].score < MIN_COVERAGE || (scored[1] && scored[0].score < scored[1].score * MIN_MARGIN)) continue;
        best = scored[0].doc;
      }
      ((out[course] ??= {})[best.lesson] ??= []).push(q.id);
      owner.set(q.id, best.lesson);
      mapped++;
    }
  }
  // Top-up: every lesson gets at least MIN_PER_LESSON past questions when its topic has enough.
  // First the best-matching questions nobody owns, then (still the best matching) ones taken
  // from a lesson of the same topic that has plenty.
  const lessonScore = (doc, entry) => {
    const weight = entry.words.reduce((sum, w) => sum + idf(w), 0) || 1;
    return entry.words.reduce((sum, w) => sum + (doc.counts.has(w) ? idf(w) * Math.min(1, 0.5 + Math.log(1 + doc.counts.get(w)) / 4) : 0), 0) / weight;
  };
  const countOf = (lesson) => out[course]?.[lesson]?.length ?? 0;
  const giveTo = (doc, entry) => {
    const from = owner.get(entry.id);
    if (from) out[course][from] = out[course][from].filter((id) => id !== entry.id);
    ((out[course] ??= {})[doc.lesson] ??= []).push(entry.id);
    owner.set(entry.id, doc.lesson);
    if (!from) mapped++;
  };
  for (const doc of docs) {
    const inTopic = pool.filter((entry) => entry.topic === doc.topic).length;
    const target = Math.min(MIN_PER_LESSON, Math.floor(inTopic / docs.filter((d) => d.topic === doc.topic).length));
    if (countOf(doc.lesson) >= target) continue;
    const ranked = pool.filter((entry) => entry.topic === doc.topic).map((entry) => ({ entry, score: lessonScore(doc, entry) })).sort((a, b) => b.score - a.score);
    for (const { entry } of ranked) {
      if (countOf(doc.lesson) >= target) break;
      if (owner.get(entry.id) === doc.lesson) continue;
      const from = owner.get(entry.id);
      if (from && countOf(from) <= Math.max(target, 1)) continue; // do not drain a lesson that is itself small
      giveTo(doc, entry);
    }
  }
  if (report) {
    console.log(`\n${course}`);
    for (const doc of docs) console.log(`  ${String(out[course]?.[doc.lesson]?.length ?? 0).padStart(4)}  ${doc.topic} / ${doc.title}`);
  }
}

const NL = String.fromCharCode(10);
const courses = Object.entries(out)
  .sort(([x], [y]) => x.localeCompare(y))
  .map(([course, lessons]) => {
    const rows = Object.entries(lessons)
      .sort(([x], [y]) => x.localeCompare(y))
      .map(([lesson, ids]) => `    ${JSON.stringify(lesson)}: '${ids.join(' ')}',`);
    return `  '${course}': {
${rows.join(NL)}
  },`;
  });
writeFileSync(
  'src/data/past-question-lessons.ts',
  `// GENERATED by scripts/past-questions-by-lesson.mjs — do not edit by hand.
// The HB2 past questions (public/curriculum/hb2-*.json) that each lesson's practice asks:
// course → lesson id → the bank's question ids (space-separated; the app's id is "legacy:<course>:<id>").
export const PAST_QUESTION_LESSONS: Record<string, Record<string, string>> = {
${courses.join(NL)}
};
`
);

