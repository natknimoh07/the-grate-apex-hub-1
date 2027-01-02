// Pharmacology I (SMS 371) also teaches gut, heart and blood pressure, kidney and clotting drugs (owner, 2027-01-02:
// the course outline), so past questions on those topics belong to its bank, not to Pharmacology II's.
// Run after any HB3 pharmacology import (it only moves what is still in the wrong bank), then
// scripts/hb1-review/lesson-sets.mjs, scripts/learning-index.mjs and scripts/build-battle-bank.mjs:
//   node scripts/hb3-papers/systems-to-pharm1.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const MOVED = new Set(['gi', 'heart', 'renal', 'blood']);
// Filed under hormones, autacoids or inflammation, but taught by the diuretics (SGLT2 inhibitors) and gut lessons.
const RETOPIC = { '3bcade61': 'renal', '8fc0405a': 'renal', ce714d5d: 'renal', c4c14f14: 'gi', dab82a2f: 'gi', '172e1b01': 'gi', '98ec8356': 'gi', '39bc6e6d': 'gi' };
// Papers mostly on these topics keep a set of their own; single questions from other papers share one set.
const OWN = {
  s7: ['s9', null], // the other half of the same printed SMS 371 paper
  t2: ['t7', 'Predicted Paper 7 — Gut pharmacology paper'],
  t4: ['t8', 'Predicted Paper 8 — Gut pharmacology trial 3'],
  s11: ['s11', 'Past Questions 11 — Examination paper pages on gut drugs'],
};
const REST = ['s12', 'Past Questions 12 — Gut, kidney and blood questions from other papers'];

const path = (course) => new URL(`../../public/curriculum/${course}.json`, import.meta.url);
const one = JSON.parse(readFileSync(path('hb3pharm1'), 'utf8'));
const two = JSON.parse(readFileSync(path('hb3pharm2'), 'utf8'));
const have = new Set(one.sets.flatMap((set) => set.questions.map((q) => q.id)));
const target = (id, name) => {
  let set = one.sets.find((item) => item.id === id);
  if (!set) one.sets.push((set = { id, name, questions: [] }));
  return set;
};
let moved = 0;
for (const set of two.sets) {
  if (set.id.startsWith('ls-')) continue;
  for (const q of set.questions) if (RETOPIC[q.id]) q.tp = RETOPIC[q.id];
  const go = set.questions.filter((q) => MOVED.has(q.tp));
  if (!go.length) continue;
  const to = target(...(OWN[set.id] ?? REST));
  for (const q of go) if (!have.has(q.id)) to.questions.push(q);
  set.questions = set.questions.filter((q) => !MOVED.has(q.tp));
  moved += go.length;
}
// The few brain and hormone questions left from the gut papers share one set.
const gut = two.sets.find((set) => set.id === 't2');
const pages = two.sets.find((set) => set.id === 's11');
if (gut && pages && gut.questions.length < 5) {
  pages.questions.push(...gut.questions);
  gut.questions = [];
  pages.name = 'Past Questions 11 — Brain and hormone questions from the gut papers';
}
two.sets = two.sets.filter((set) => set.questions.length);
writeFileSync(path('hb3pharm1'), JSON.stringify(one));
writeFileSync(path('hb3pharm2'), JSON.stringify(two));
console.log(`${moved} questions moved to Pharmacology I`);
