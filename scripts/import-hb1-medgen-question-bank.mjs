// Adds the five PDFs in content/HB1 first semester/MEDICAL GENETICS/QUESTION bank/ to the HB1 Medical Genetics
// bank (public/curriculum/medgen.json) as four "Predicted Paper" sets, so they appear in course practice,
// mock exams and Apex High Yield (owner, 2026-12-20: "extract all questions and compare the answers with our
// books, also do not repeat same questions").
//
// What was done to the PDFs (the work is already in scripts/medgen-question-bank/questions.json):
//  * Cell Division Quiz (200 questions, answer keys printed)            -> Predicted Paper 1 (193 added)
//  * Heredity & Genetics Quiz (370; the last 44 are repeats of bank questions)   -> Predicted Paper 2
//  * Genetics Quiz Questions and Answers (391 short phrases)             -> Predicted Paper 3, each rewritten as a full question
//  * Genetics_Quiz_Bank.pdf (three quizzes; the correct option is printed in bold, there is no key).
//      Quiz A is the Heredity & Genetics Quiz and Quiz B is the Genetics Quiz, so only Quiz C is new -> Predicted Paper 4
//  * "Cell Division Quiz All 400 Questions (Repeats Included)" only repeats the 200 above and was not used.
// Every answer was checked (calculations worked out, facts against the course text, Pandey's Cytology, Genetics and
// Molecular Genetics). Repeats of questions already in the bank, and repeats inside the five files, were left out.
// Wrong keys / damaged text were corrected; a corrected key carries "Note on this question:".
// Also corrects the date "Tijo and Levan (1856)" to 1956 in the two existing bank questions that had the typo.
// Safe to run again: it adds only questions whose id is not already in the bank.
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/medgen.json';
const data = JSON.parse(readFileSync('scripts/medgen-question-bank/questions.json', 'utf8'));
const bank = JSON.parse(readFileSync(path, 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// 1. Existing questions with a wrong date (Tjio and Levan counted 46 chromosomes in 1956, not 1856).
let fixed = 0;
for (const set of bank.sets) {
  for (const q of set.questions) {
    if (!q.o.some((o) => /Tijo and Levan \(1856\)/.test(o))) continue;
    q.o = q.o.map((o) => o.replace('(1856)', '(1956)'));
    q.e = q.e.replace('(1856)', '(1956)');
    q.q = q.q.replace('chromosome is 467', 'chromosome is 46?');
    fixed++;
  }
}

// 2. New sets.
const haveIds = new Set();
const key = (q, o) => `${norm(q)}||${o.map(norm).sort().join('|')}`;
const haveKeys = new Set(); // exact repeats only: same wording AND same options
for (const set of bank.sets) for (const q of set.questions) { haveIds.add(q.id); haveKeys.add(key(q.q, q.o)); }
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
    if (haveIds.has(q.id) || haveKeys.has(key(q.q, q.o))) { skipped++; continue; }
    set.questions.push(q);
    haveIds.add(q.id);
    haveKeys.add(key(q.q, q.o));
    added++;
  }
}
writeFileSync(path, JSON.stringify(bank));
console.log(`Corrected ${fixed} dates; added ${added} questions; skipped ${skipped} already present.`);
