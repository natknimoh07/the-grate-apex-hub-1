// "2nd Year Physiology Questions.pdf" (content/GrAte Apex Past Questions/new/) is NOT a past paper
// (owner, 2026-12-07): its 662 questions are practice questions for the mock exams and each
// lesson's practice. This script (safe to run again):
//   1. HB2: renames the set to "Practice Questions — Second Year Physiology" and moves each
//      question's topic from `tp` (past question) to `lt` (so no "Past exam question" tag, and
//      not listed in Apex High Yield past papers).
//   2. HB1: copies the questions that belong to HB1 Physiology 1 (second semester) into one set
//      of public/curriculum/physiology.json (no topic keys: course practice and Predicted tests
//      draw from the whole bank; lessons claim them with `pastSets: ['pq2']`).
// Then run: node --import ./tests/register.mjs scripts/past-questions-by-lesson.mjs
//           node --import ./tests/register.mjs scripts/hb1-review/lesson-sets.mjs
//           node --import ./tests/register.mjs scripts/build-battle-bank.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const HB2 = 'public/curriculum/hb2-physiology.json';
const HB1 = 'public/curriculum/physiology.json';
const SET_NAME = 'Practice Questions — Second Year Physiology';

const hb2 = JSON.parse(readFileSync(HB2, 'utf8'));
const pool = hb2.sets.find((set) => set.id === 's2');
if (!pool) throw new Error('set s2 not found');
pool.name = SET_NAME;
let moved = 0;
for (const q of pool.questions) {
  if (q.tp !== undefined) {
    q.lt = q.tp;
    delete q.tp;
    moved++;
  }
}
writeFileSync(HB2, JSON.stringify(hb2));
console.log(`HB2: ${pool.questions.length} questions in "${SET_NAME}" (${moved} moved from tp to lt)`);

// Questions that fit the HB1 Physiology 1 lessons: hormone classes and feedback (Homeostasis & Signalling),
// plasma osmolarity (Body Fluids), the heart's cells (Cardiac Muscle), autonomic effects (Autonomic Nervous
// System), fetal haemoglobin (Blood), thermoregulation by the sympathetic system.
const HB1_IDS = [
  'b93465', '29c2d7', 'e20005', '24a176', // negative feedback, hormone receptors, steroid hormones, what triggers release
  '97c2c1', '83245d', // plasma osmolarity, ECF = ICF osmotic pressure
  'cf2350', '602c60', '6b1116', 'ab0325', 'c945c5', 'bbf495', 'da59fc', '518b98', 'dae201', 'b995cc', 'b19460', '694985', '64044b', '6a3d29', 'e48f8d', '35d911', // heart: pacemaker, syncytium, action potential, Starling, refractory period
  '646b61', 'b910d3', 'd3cdd2', '710f03', 'e9f35f', '39f608', '5cf0e9', '7a1859', '4e27e0', '81e32d', '09965c', // autonomic effects
  'bb6466', // fetal haemoglobin
];
const norm = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const hb1 = JSON.parse(readFileSync(HB1, 'utf8'));
const have = new Set(hb1.sets.flatMap((set) => set.questions).map((q) => norm(q.q)));
const byId = new Map(pool.questions.map((q) => [q.id, q]));
const picked = [];
for (const id of HB1_IDS) {
  const q = byId.get(id);
  if (!q) throw new Error(`no question ${id}`);
  const { lt, tp, ...rest } = q; // eslint-disable-line no-unused-vars
  picked.push(rest);
}
let set = hb1.sets.find((s) => s.id === 'pq2');
const keep = hb1.sets.filter((s) => s.id !== 'pq2');
const already = new Set(keep.flatMap((s) => s.questions).map((q) => norm(q.q)));
const fresh = picked.filter((q) => !already.has(norm(q.q)));
set = { id: 'pq2', name: 'Practice Questions — Physiology Extras', questions: fresh };
hb1.sets = [...keep, set];
writeFileSync(HB1, JSON.stringify(hb1));
console.log(`HB1: ${fresh.length} questions in "${set.name}" (${picked.length - fresh.length} already in the bank)`);
void have;
