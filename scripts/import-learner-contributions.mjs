// Adds past questions that learners sent through the app ("Contribute a past question",
// api/question-report.mjs → the theapexhub921 inbox) to public/curriculum/hb2-physiology.json
// (owner, 2026-12-13: "add all the 5"). They go in their own set, "Shared by learners".
//
// The contribution form sends only the question and four options: no answer, no course and no
// topic. So each answer below was worked out from the Gastrointestinal Physiology lessons and the
// course textbooks, and options that came in as placeholders ("A", "C", "D", "N/A") were replaced
// with real ones. Where the learner's wording needed a fix, the explanation says so. Two other
// submissions from Dec 9 were tests (one marked "admin test do not add") and are left out.
//
// Questions already in the set (same id) are skipped, so this is safe to run again.
//
// After running: node scripts/sort-past-questions-by-topic.mjs, then
// node --import ./tests/register.mjs scripts/past-questions-by-lesson.mjs and
// node --import ./tests/register.mjs scripts/build-battle-bank.mjs
//
// Usage:  node scripts/import-learner-contributions.mjs

import { readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';

const PATH = 'public/curriculum/hb2-physiology.json';
const LABEL = 'Shared by learners';
const TOPIC = 'gastrointestinal-physiology';

const qid = (text) => createHash('sha256').update(text).digest('hex').slice(0, 6);
const mc = (q, o, a, e) => ({ id: qid(q), q, o, a, e, t: '', tp: TOPIC });
const note = (text) => `Note on this question: ${text}`;

// Sent on 2026-12-09, in the order they arrived.
const QUESTIONS = [
  mc(
    'The liver is the primary site for:',
    ['Synthesis of all plasma proteins', 'Synthesis of plasma globulins', 'Iron storage', 'Vitamin B12 synthesis'],
    2,
    note('the liver is the main store of iron (as ferritin), so iron storage is the best answer here. It makes albumin and most plasma proteins, but not all of them: the γ-globulins (antibodies) come from plasma cells, which is why "all plasma proteins" and "plasma globulins" are not the best choice. The liver stores vitamin B12 but cannot make it; only bacteria do.'),
  ),
  mc(
    'At basal level which ion has the highest concentration in saliva?',
    ['HCO₃⁻', 'Na⁺', 'Cl⁻', 'K⁺'],
    3,
    note('at a low (resting) flow the ducts have time to reabsorb most of the Na⁺ and Cl⁻ and to secrete K⁺, so K⁺ is high (about 30 mEq/L, around seven times plasma) while Na⁺ and Cl⁻ fall to about 15 mEq/L. Costanzo shows HCO₃⁻ rising with the flow rate, as stimulation drives its secretion, so K⁺ is the expected answer at basal flow. Guyton quotes a higher HCO₃⁻ figure (50–70 mEq/L) for resting saliva, so check this one with your lecturer.'),
  ),
  mc(
    'Acid chyme entering the duodenum stimulates the secretion of:',
    ['Gastrin', 'Secretin', 'Cholecystokinin (CCK)', 'Motilin'],
    1,
    'Acid (H⁺) in the duodenum makes the S cells release secretin, which brings HCO₃⁻ and water from the pancreatic and bile ducts to neutralise it. Fat and peptides release CCK instead.',
  ),
  mc(
    'Receptive relaxation of the stomach mainly serves:',
    ['Storage', 'Mixing', 'Propulsion', 'Segmentation'],
    0,
    'As food is swallowed, the orad stomach (fundus and upper body) relaxes through a vagovagal reflex, so it can hold the meal without a rise in pressure. That is storage; mixing and propulsion happen in the caudad stomach.',
  ),
  mc(
    'How do triglycerides enter the bloodstream?',
    [
      'Move through lacteals into lymph and eventually enter the bloodstream',
      'Pass directly into the villus capillaries and then the portal vein',
      'Are carried by albumin from the enterocyte into the portal blood',
      'Triglycerides do not enter blood',
    ],
    0,
    'Enterocytes rebuild triglycerides and pack them into chylomicrons, which are too large to pass the capillary basement membrane. They enter the lacteals, travel in the lymph and reach the blood through the thoracic duct.',
  ),
];

const bank = JSON.parse(readFileSync(PATH, 'utf8'));
let set = bank.sets.find((s) => s.name.endsWith(`— ${LABEL}`));
if (!set) {
  const number = bank.sets.filter((s) => /^Past Questions/i.test(s.name)).length + 1;
  const nextId = Math.max(0, ...bank.sets.map((s) => Number(s.id.replace(/^s/, '')) || 0)) + 1;
  set = { id: `s${nextId}`, name: `Past Questions ${number} — ${LABEL}`, questions: [] };
  bank.sets.push(set);
}
const seen = new Set(set.questions.map((q) => q.id));
const fresh = QUESTIONS.filter((q) => !seen.has(q.id));
set.questions.push(...fresh);
writeFileSync(PATH, JSON.stringify(bank));
console.log(`${set.id} ${set.name}: ${fresh.length} added, ${QUESTIONS.length - fresh.length} already there.`);
console.log(`Ids for OVERRIDES: ${QUESTIONS.map((q) => q.id).join(', ')}`);
