// Third batch of HB1 Medical Genetics questions (owner, 2026-12-20: "yes write the remaining questions from the Pandey book").
//
// Adds eight more "Predicted Paper" sets (s29 to s36, Predicted Papers 12 to 19) to public/curriculum/medgen.json from
// scripts/medgen-question-bank/questions-3.json. Questions already in the bank are skipped:
// "exact repeat" = the same wording AND the same options (in any order); similar questions are kept.
//
// Where the questions come from: the exercises at the end of each chapter of Pandey's Cytology, Genetics and
// Molecular Genetics (content/HB1 first semester/MEDICAL GENETICS/):
//  * s29 to s33: the book's "True or False" statements. The book's printed key has mistakes, so each statement was
//    checked against the course text and standard genetics; the 19 whose printed key was wrong are corrected and carry
//    "Note on this question:" in the explanation; doubtful or unclear statements were left out.
//  * s34 and s35: the book's "Give Reasons" pairs, turned into "what is the reason?" questions (the wrong options are
//    reasons taken from other topics of the same chapter group, so no wrong option is also a true reason);
//    pairs whose printed reason was wrong, garbled or only a list were left out.
//  * s36: 76 revision questions written for this bank from the same chapters, in our own words.
// Safe to run again: it adds only questions whose id or exact wording+options are not already in the bank.
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/medgen.json';
const data = JSON.parse(readFileSync('scripts/medgen-question-bank/questions-3.json', 'utf8'));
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
