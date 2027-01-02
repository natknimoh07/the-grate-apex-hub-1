// The CDC epidemiology quizzes (scripts/hb3-papers/cdc-quizzes.mjs) as practice-only sets in the HB3
// community health banks: set `cdc<n>`, no `tp`, so they are never past questions.
// Run: node scripts/import-hb3-cdc-practice.mjs   (safe to run again)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { CDC_SETS } from './hb3-papers/cdc-quizzes.mjs';

// A question a past paper also asks is left to the past paper, so it is asked once.
const norm = (q) => q.q.toLowerCase().replace(/[^a-z0-9]+/g, '') + q.o.join('|').toLowerCase().replace(/[^a-z0-9|]+/g, '');

for (const course of [...new Set(CDC_SETS.map((set) => set.course))]) {
  const path = `public/curriculum/${course}.json`;
  const bank = JSON.parse(readFileSync(path, 'utf8'));
  const sets = CDC_SETS.filter((set) => set.course === course).map(({ n, title, questions }) => ({
    id: `cdc${n}`,
    name: `CDC practice ${n} — ${title}`,
    questions: questions.map(([number, q, o, answer, why, img]) => {
      const id = `cdc${n}-${number}`;
      if (img && !existsSync(`public${img}`)) throw new Error(`${id}: missing ${img}`);
      const src = `CDC, Principles of Epidemiology in Public Health Practice (SS1978), Lesson ${n} self-assessment quiz, question ${number}`;
      const common = { id, e: why, t: 'CDC practice', src, ...(img ? { img } : {}) };
      if (typeof o === 'string') return { ...common, q, o: [], a: -1, kind: 'input', ans: o };
      const answers = Array.isArray(answer) ? answer : [answer];
      if (new Set(o).size !== o.length || answers.some((index) => !(index >= 0 && index < o.length))) throw new Error(`${id}: options or answer`);
      return { ...common, q: Array.isArray(answer) ? `${q} Select all that are true.` : q, o, a: answers[0], ...(Array.isArray(answer) ? { as: answers } : {}) };
    }),
  }));
  const kept = bank.sets.filter((set) => !set.id.startsWith('cdc'));
  const firstPaper = kept.findIndex((set) => /^Past Questions|^Predicted/i.test(set.name));
  const at = firstPaper < 0 ? kept.length : firstPaper;
  const past = new Set(kept.filter((set) => /^[st]\d+$/.test(set.id)).flatMap((set) => set.questions.map(norm)));
  for (const set of sets) set.questions = set.questions.filter((q) => !past.has(norm(q)));
  bank.sets = [...kept.slice(0, at), ...sets, ...kept.slice(at)];
  writeFileSync(path, JSON.stringify(bank));
  console.log(course, sets.map((set) => `${set.name} (${set.questions.length})`).join(', '));
}
