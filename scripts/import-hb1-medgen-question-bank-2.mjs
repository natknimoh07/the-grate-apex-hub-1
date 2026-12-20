// Second batch of HB1 Medical Genetics questions (owner, 2026-12-20: "I need 2000 more questions added ...
// when I say repeated I mean exact wording and options, other than that similar questions should appear in the app").
//
// Adds seven more "Predicted Paper" sets (s22 to s28) to public/curriculum/medgen.json from
// scripts/medgen-question-bank/questions-2.json, and removes exact repeats from the bank.
// "Exact repeat" = the same wording AND the same options (in any order). Questions that only look similar are kept.
//
// Where the questions come from (all in content/HB1 first semester/MEDICAL GENETICS/):
//  * the question-bank PDFs and Word files (Campbell-style chapter questions, the "genetics quizzes" 2 to 5 and the
//    "last quiz", Pandey's Cytology, Genetics and Molecular Genetics chapter MCQs);
//  * the 182 "similar" questions that the first import (import-hb1-medgen-question-bank.mjs) had left out.
// None of these sources prints an answer key, so every answer was worked out from the course text (Pandey's
// Cytology, Genetics and Molecular Genetics) and standard genetics; calculations were worked through, damaged
// stems and options were repaired, and anything doubtful or whose picture/context was missing was left out.
// A question whose source was wrong carries "Note on this question:".
// Safe to run again: it adds only questions whose id or exact wording+options are not already in the bank.
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/medgen.json';
const data = JSON.parse(readFileSync('scripts/medgen-question-bank/questions-2.json', 'utf8'));
const bank = JSON.parse(readFileSync(path, 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[×]/g, 'x').replace(/[^a-z0-9]+/g, ' ').trim();
const key = (q, o) => `${norm(q)}||${o.map(norm).sort().join('|')}`;

// 1. Remove exact repeats that were already in the older past-question sets (the first copy is kept).
//    Lesson quiz sets ("ls-") are rebuilt from the lesson files, so they are left alone.
const seen = new Set();
let removed = 0;
for (const set of bank.sets) {
  if (set.id.startsWith('ls-')) continue;
  set.questions = set.questions.filter((q) => {
    const k = key(q.q, q.o);
    if (seen.has(k)) { removed++; return false; }
    seen.add(k);
    return true;
  });
}

// 2. Add the new sets.
const haveIds = new Set();
for (const set of bank.sets) for (const q of set.questions) { haveIds.add(q.id); seen.add(key(q.q, q.o)); }
let added = 0;
let skipped = 0;
for (const incoming of data.sets) {
  let set = bank.sets.find((s) => s.id === incoming.id);
  if (!set) {
    set = { id: incoming.id, name: incoming.name, questions: [] };
    bank.sets.push(set);
  } else if (set.name !== incoming.name) {
    throw new Error(`Set ${incoming.id} already exists as "${set.name}"`);
  }
  for (const q of incoming.questions) {
    const k = key(q.q, q.o);
    if (haveIds.has(q.id) || seen.has(k)) { skipped++; continue; }
    set.questions.push(q);
    haveIds.add(q.id);
    seen.add(k);
    added++;
  }
}
writeFileSync(path, JSON.stringify(bank));
console.log(`Removed ${removed} exact repeats; added ${added} questions; skipped ${skipped} already present.`);
