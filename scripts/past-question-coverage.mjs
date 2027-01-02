// Finds past questions whose key terms are not taught anywhere in the course's lessons (owner, 2026-12-20:
// "if something was mentioned in a past question but was not taught in our lessons, fix the lessons").
//
//   node --import ./tests/register.mjs scripts/past-question-coverage.mjs [course] [--past] [--out file.json]
//   --past: only questions with a topic (`tp`), i.e. past and predicted papers (HB1 quizzes are left out)
//
// For each past or predicted question (bank sets that are not lesson quizzes), the words of its right answer
// (or, for true/false, of its statement) are looked up in the text of all the course's lessons; a word counts
// by how rare it is among the course's lessons. A question is "uncovered" when less than COVERED of that weight
// is found. The report lists the missing terms by how many questions need them: the terms at the top are the
// ones to teach. This is a word check, not a reading of the question: a covered question may still be taught
// badly, and an uncovered one may be a calculation or a recall of something the lesson words differently.
import { readFileSync, writeFileSync } from 'node:fs';

import { words as rawWords } from './hb1-review/practice-owner.mjs';

// British and American spellings are the same word (behaviour/behavior, haemoglobin/hemoglobin, -ise/-ize).
const canon = (w) => w.replace(/haem/g, 'hem').replace(/oest/g, 'est').replace(/ae/g, 'e').replace(/our/g, 'or').replace(/(bre|tre)$/, (m) => m[0] + 'er').replace(/z/g, 's').replace(/ll/g, 'l');
const words = (s) => rawWords(s).map(canon);

const COVERED = 0.7;
const args = process.argv.slice(2);
const only = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--out');
const pastOnly = args.includes('--past'); // only questions with a topic (`tp`): past and predicted papers
const outFile = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;

const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');
const { lessonToText } = await import('@/data/ai-study');
const { getSubjectTopics } = await import('@/data/curriculum');
const { plainText } = await import('@/data/legacy-questions');

function blockTexts(blocks) {
  return (blocks ?? []).flatMap((block) => [
    block.x, block.title, block.name, block.def, block.cap, block.note,
    ...(block.items ?? []).map((item) => (typeof item === 'string' ? item : item.title)),
    ...(block.head ?? []), ...(block.rows ?? []).flatMap((row) => row.c), ...(block.tags ?? []),
    ...blockTexts(block.blocks), ...(block.items ?? []).flatMap((item) => (typeof item === 'string' ? [] : blockTexts(item.blocks))),
  ]).filter((t) => typeof t === 'string');
}

// course → { docs: [{ id, words:Set }], bankFile }
const courses = new Map();
for (const lesson of HB1_LOCAL_LESSONS) {
  const course = (lesson.course ?? lesson.id.split('-')[0]);
  const c = courses.get(course) ?? { docs: [], file: `public/curriculum/${course}.json` };
  c.docs.push({ id: lesson.id, words: new Set(words([lesson.title, lesson.summary, ...lesson.sections.flatMap((s) => [s.title, ...blockTexts(s.blocks)])].join(' '))) });
  courses.set(course, c);
}
for (const [subject, file] of [['anatomy', 'hb2-anatomy'], ['biochemistry', 'hb2-biochemistry'], ['physiology', 'hb2-physiology']]) {
  const c = { docs: [], file: `public/curriculum/${file}.json` };
  for (const topic of getSubjectTopics(subject)) for (const lesson of topic.lessons) c.docs.push({ id: lesson.id, topic: topic.id, words: new Set(words(`${lesson.title} ${lessonToText(lesson)}`)) });
  courses.set(file, c);
}

const report = {};
for (const [course, { docs, file }] of courses) {
  if (only && course !== only) continue;
  const bank = JSON.parse(readFileSync(file, 'utf8'));
  const df = new Map();
  for (const d of docs) for (const w of d.words) df.set(w, (df.get(w) ?? 0) + 1);
  const all = new Set(df.keys());
  const idf = (w) => Math.log(1 + docs.length / (df.get(w) ?? 0.5));
  const seen = new Set();
  let total = 0, uncovered = 0, skipped = 0;
  const missing = new Map(); // term → { n, examples:[ids] }
  const list = [];
  for (const set of bank.sets) {
    if (set.id.startsWith('ls-')) continue;
    for (const q of set.questions) {
      if (seen.has(q.id)) continue;
      if (pastOnly && !q.tp) continue;
      seen.add(q.id);
      const right = Array.isArray(q.o) && q.a >= 0 ? plainText(q.o[q.a] ?? '') : '';
      const isTF = /^(true|false)$/i.test(right.trim()) || /^both a and r|^a is true|^a is false/i.test(right.trim());
      // formulas and numbers (CH3, C5H12, 2px) are not teachable terms; words of fewer than 4 letters are skipped
      const terms = [...new Set(words(isTF ? plainText(q.q) : right))].filter((w) => !/\d/.test(w) && w.length >= 4 && !/^(assertion|reason|explanation|correct|statement|which|following)$/.test(w));
      if (terms.length === 0) { skipped++; continue; }
      total++;
      const weight = terms.reduce((s, w) => s + idf(w), 0);
      const found = terms.reduce((s, w) => s + (all.has(w) ? idf(w) : 0), 0);
      const cov = found / weight;
      if (cov < COVERED) {
        uncovered++;
        const miss = terms.filter((w) => !all.has(w));
        list.push({ id: q.id, tp: q.tp, cov: +cov.toFixed(2), q: plainText(q.q).slice(0, 140), a: right.slice(0, 80), miss });
        for (const w of miss) { const m = missing.get(w) ?? { n: 0, ex: [] }; m.n++; if (m.ex.length < 3) m.ex.push(q.id); missing.set(w, m); }
      }
    }
  }
  const top = [...missing.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 25).map(([w, m]) => `${w}(${m.n})`).join(' ');
  console.log(`${course.padEnd(18)} ${String(total).padStart(5)} questions  ${String(uncovered).padStart(5)} uncovered (${Math.round((100 * uncovered) / Math.max(1, total))}%)  skipped ${skipped}`);
  if (only) console.log('  top missing terms:', top);
  report[course] = { total, uncovered, list, missing: Object.fromEntries([...missing.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 400)) };
}
if (outFile) writeFileSync(outFile, JSON.stringify(report));
