// Imports the scanned HB3 past papers (photographs of real papers, read with OCR and typed
// out by hand) into public/curriculum/hb3*.json. The papers print no answer key, so every
// answer here was worked out from the lectures and the textbooks; a question whose paper is
// faulty carries a "Note on this question:" explanation. Pen marks on the scans were never
// trusted. Safe to run again: it rebuilds only the sets whose id starts with "s" (past
// papers) or "t" (typed trial papers, shown as predicted papers).
//   node scripts/import-hb3-scanned-1.mjs [--report]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { PARAVIR_MIDSEM } from './hb3-papers/paravir-midsem.mjs';
import { PHARM1_PRINCIPLES } from './hb3-papers/pharm1-principles.mjs';
import { PHARM1_SSN273 } from './hb3-papers/pharm1-ssn273.mjs';
import { PHARM1_MIDSEM } from './hb3-papers/pharm1-midsem.mjs';
import { PHARM2_SEMESTER2 } from './hb3-papers/pharm2-semester2.mjs';
import { PATH1_MIDSEM_2019 } from './hb3-papers/path1-midsem-2019.mjs';
import { PATH1_MIDSEM_2024 } from './hb3-papers/path1-midsem-2024.mjs';
import { PATH1_2013, PATH2_2013 } from './hb3-papers/path-2013.mjs';
import { PATH1_061, PATH2_061 } from './hb3-papers/path-061.mjs';
import { PHARM1_TRIAL_2023 } from './hb3-papers/pharm1-trial-2023.mjs';
import { PATH1_MIDSEM_2016 } from './hb3-papers/path1-midsem-2016.mjs';
import { PATH1_ALEX_GENERAL, PATH2_ALEX_PARASITES } from './hb3-papers/path-alex-general.mjs';
import { PATH2_2016, PATH2_2017, PATH2_CLASS_TEST } from './hb3-papers/path2-2017.mjs';
import { PHARM2_ACADEMIC } from './hb3-papers/pharm2-academic.mjs';
import { MICRO_PRACTICE_2, MICRO_PRACTICE_3 } from './hb3-papers/micro-practice.mjs';
import { PHARM1_COLOGY_1, PHARM1_COLOGY_2, PHARM2_COLOGY_1 } from './hb3-papers/pharm-cology.mjs';
import { MICRO_MIDSEM_2023, MICRO_MIDSEM_2025, MICRO_MIDSEM_COMPILATION } from './hb3-papers/micro-midsem.mjs';
import { MICRO_MIDSEM_PHOTOS } from './hb3-papers/micro-midsem-photos.mjs';
import { PARAVIR_SCANNED, PARAVIR_HELMINTHS } from './hb3-papers/paravir-scanned.mjs';
import { PATH1_SOLVED } from './hb3-papers/path1-solved.mjs';
import { PHARM1_CHOLINERGIC_TRIAL, PHARM1_RECALL_BOARD, PHARM1_RECALL_END, PHARM1_RECALL_MIDSEM, PHARM1_RECALL_MIDSEM_2, PHARM1_RECALL_2023 } from './hb3-papers/pharm1-recalled.mjs';
import { COMM1_MIDSEM_2025 } from './hb3-papers/comm-2025.mjs';
import { COMM2_MIDSEM } from './hb3-papers/comm-midsem.mjs';
import { COMM1_EXAM, COMM2_EXAM } from './hb3-papers/comm-exam.mjs';
import { PHARM1_ADRENERGIC_QUIZ } from './hb3-papers/pharm1-adrenergic-quiz.mjs';
import { PHARM1_FINDER, PHARM2_FINDER } from './hb3-papers/pharm-pharmfinder.mjs';
import { PHARM2_SMS372 } from './hb3-papers/pharm2-sms372.mjs';
import { TOXO_CRYPTO_PRACTICE } from './hb3-papers/paravir-practice.mjs';
import { PATH1_HEALING_QUESTIONS, PATH1_INJURY_QUESTIONS } from './hb3-papers/path1-answered.mjs';
import { PATH2_MIDSEM_RECALL } from './hb3-papers/path2-midsem-recall.mjs';
import { PATH1_STUDY_SHEET } from './hb3-papers/path-study-questions.mjs';
import { PARAVIR_MIDSEM_2021 } from './hb3-papers/paravir-midsem-2021.mjs';
import { PHARM1_587 } from './hb3-papers/pharm1-587.mjs';
import { PHARM2_481 } from './hb3-papers/pharm2-481.mjs';
import { PHARM2_482 } from './hb3-papers/pharm2-482.mjs';
import { PHARM2_382 } from './hb3-papers/pharm2-382.mjs';

import { PHARM2_MIDSEM_2025, PHARM2_MIDSEM_RX27, PHARM2_MIDSEM_RX26, PHARM2_MIDSEM_RX26_SYSTEMS_1, PHARM2_MIDSEM_TRIAL_RX25 } from './hb3-papers/pharm2-midsem.mjs';

import { PHARM2_INFLAMMATION_PAPER } from './hb3-papers/pharm2-inflammation.mjs';

import { PHARM2_GUT_TRIAL } from './hb3-papers/pharm2-gut-trial.mjs';

import { MICRO_TF_A } from './hb3-papers/micro-tf-a.mjs';
import { MICRO_TF_B } from './hb3-papers/micro-tf-b.mjs';
import { MICRO_TF_C } from './hb3-papers/micro-tf-c.mjs';
import { MICRO_TF_D } from './hb3-papers/micro-tf-d.mjs';
import { MICRO_AE } from './hb3-papers/micro-ae.mjs';
import { MICRO_OLD_X, MICRO_OLD_Y, MICRO_OLD_Z, PARA_OLD } from './hb3-papers/micro-old.mjs';

// The true-or-false papers of "MicroB Pasco Alex.pdf".
const micro = (label, questions, course = 'hb3micro') => ({ course, label, source: 'MicroB Pasco Alex.pdf', questions });
const MICRO_PASCO = [
  micro('Microbiology 200-item true-or-false paper 1', MICRO_TF_A),
  micro('Microbiology 200-item true-or-false paper 2', MICRO_TF_B),
  micro('Microbiology true-or-false paper, sections B and C', [...MICRO_TF_C, ...MICRO_TF_D]),
  micro('Microbiology 50-question true-or-false paper', MICRO_AE),
  micro('Microbiology older paper 1', MICRO_OLD_X),
  micro('Microbiology older paper 2', MICRO_OLD_Y),
  micro('Microbiology older paper 3', MICRO_OLD_Z),
  micro('Parasitology questions from an older microbiology paper', PARA_OLD, 'hb3paravir'),
];

import { BEH1_MIDSEM_2025 } from './hb3-papers/beh1-midsem.mjs';
import { BEH2_OBJECTIVE } from './hb3-papers/beh2-objective.mjs';
import { BEH2_PERSONALITY } from './hb3-papers/beh2-personality-tf.mjs';
import { BEH2_ETHICS } from './hb3-papers/beh2-ethics-tf.mjs';
import { PHARM_COLOGY_MID } from './hb3-papers/pharm-cology-mid.mjs';
import { BEH_2017 } from './hb3-papers/beh1-midsem-2017.mjs';

const COURSES = {
  hb3beh1: 'Behavioural Science I',
  hb3beh2: 'Behavioural Science II',
  hb3micro: 'Medical Microbiology',
  hb3paravir: 'Parasitology and Virology',
  hb3pharm1: 'Pharmacology I',
  hb3pharm2: 'Pharmacology II',
  hb3path1: 'Pathology I',
  hb3path2: 'Pathology II',
  hb3comm1: 'Community Health I',
  hb3comm2: 'Community Health II',
};

// Each paper is its own file under scripts/hb3-papers/; each question is
// [stem, options, index of the right option, why, topic id], plus, for a "select all that
// are true" question, a sixth element listing every true option (the index is then ignored),
// and, for a question printed with a figure, a seventh naming the picture.
const PAPERS = [PARAVIR_MIDSEM, PHARM1_PRINCIPLES, PHARM1_SSN273, PHARM1_MIDSEM, PHARM2_SEMESTER2, PATH1_MIDSEM_2019, PATH1_MIDSEM_2024, PATH1_2013, PATH2_2013, PATH1_061, PATH2_061, PATH1_MIDSEM_2016, PATH1_ALEX_GENERAL, PATH2_2017, PATH2_ALEX_PARASITES, PHARM1_TRIAL_2023, PATH1_SOLVED, PHARM2_ACADEMIC, MICRO_MIDSEM_2023, MICRO_MIDSEM_2025, MICRO_MIDSEM_COMPILATION, MICRO_PRACTICE_2, MICRO_PRACTICE_3, PHARM2_COLOGY_1, PHARM1_COLOGY_1, PHARM1_COLOGY_2, PHARM1_RECALL_MIDSEM, PHARM1_RECALL_MIDSEM_2, PHARM1_RECALL_BOARD, PHARM1_RECALL_END, PHARM1_CHOLINERGIC_TRIAL, PHARM1_RECALL_2023, COMM1_MIDSEM_2025, COMM2_MIDSEM, PATH1_INJURY_QUESTIONS, PATH1_HEALING_QUESTIONS, PATH2_MIDSEM_RECALL, PHARM2_MIDSEM_2025, PHARM2_MIDSEM_RX27, PHARM2_MIDSEM_RX26, PHARM2_MIDSEM_RX26_SYSTEMS_1, PHARM2_MIDSEM_TRIAL_RX25, PHARM2_INFLAMMATION_PAPER, PHARM2_GUT_TRIAL, MICRO_MIDSEM_PHOTOS, PARAVIR_SCANNED, PARAVIR_HELMINTHS, ...MICRO_PASCO, BEH1_MIDSEM_2025, ...BEH2_OBJECTIVE, COMM1_EXAM, COMM2_EXAM, TOXO_CRYPTO_PRACTICE, PHARM1_ADRENERGIC_QUIZ, PHARM1_FINDER, PHARM2_FINDER, PHARM2_SMS372, PATH1_STUDY_SHEET, PARAVIR_MIDSEM_2021, PHARM1_587, PHARM2_481, PHARM2_482, PHARM2_382, ...BEH2_PERSONALITY, ...BEH2_ETHICS, ...PHARM_COLOGY_MID, ...BEH_2017, PATH2_2016, PATH2_CLASS_TEST];

const squash = (s) => s.replace(/\s+/g, ' ').trim();
// A stem keeps the paper's lines (the numbered statements under it, for example).
const lines = (s) => s.split('\n').map(squash).filter(Boolean).join('\n');
const norm = (q, o) => q.toLowerCase().replace(/[^a-z0-9]+/g, '') + o.join('|').toLowerCase().replace(/[^a-z0-9|]+/g, '');

const banks = {};
const report = [];
for (const paper of PAPERS) {
  const bank = (banks[paper.course] ??= { sets: [] });
  const seen = (bank.seen ??= new Set());
  const fresh = [];
  for (const [q, o, a, e, tp, as, img] of paper.questions) {
    const key = norm(squash(q), o);
    if (seen.has(key)) continue;
    seen.add(key);
    const id = createHash('sha1').update(`${paper.course}|${key}`).digest('hex').slice(0, 8);
    // A trial paper is a predicted paper: its questions get no "past exam question" tag.
    const picture = { ...(img ? { img } : {}), ...(paper.trial ? { trial: true } : {}) };
    // The app wants option numbers. Some paper files name the right options in words.
    const right = as?.map((pick) => (typeof pick === 'number' ? pick : o.indexOf(pick)));
    if (right?.some((i) => !o[i])) throw new Error(`${paper.source}: a right option is not among the options of: ${q}`);
    if (right) fresh.push({ id, q: `${lines(q)}\n\nSelect all that are true.`, o, a: right[0], e, t: paper.label, tp, as: right, ...picture });
    else fresh.push({ id, q: lines(q), o, a, e, t: paper.label, tp, ...picture });
  }
  bank.sets.push({ name: paper.label, trial: paper.trial === true, questions: fresh });
  report.push(`${paper.source}: ${fresh.length} questions (${paper.course})`);
}

console.log(report.join('\n'));
if (process.argv.includes('--report')) process.exit(0);

for (const [course, bank] of Object.entries(banks)) {
  const path = `public/curriculum/${course}.json`;
  const old = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : { id: course, name: COURSES[course], sets: [] };
  // Sets of other imports (ids that do not start with "s" or "t") are kept; ours are rebuilt.
  const other = old.sets.filter((set) => !/^[st]\d+$/.test(set.id));
  // Predicted papers are numbered after any that another import already holds.
  const count = { s: 0, t: 0 };
  const theirs = other.filter((set) => set.name.startsWith('Predicted Paper')).length;
  const mine = bank.sets.map((set) => {
    const kind = set.trial ? 't' : 's';
    const n = (count[kind] += 1);
    return { id: `${kind}${n}`, name: set.trial ? `Predicted Paper ${n + theirs} — ${set.name}` : `Past Questions ${n} — ${set.name}`, questions: set.questions };
  });
  // Keep a question that another set already holds out of ours, so a learner is asked it once.
  // The course's own practice quizzes (`cdc`) give way instead: a past paper's question stays past.
  const practice = (set) => set.id.startsWith('cdc');
  const held = new Set(other.filter((set) => !practice(set)).flatMap((set) => set.questions.map((q) => norm(q.q.toLowerCase(), q.o))));
  for (const set of mine) set.questions = set.questions.filter((q) => !held.has(norm(q.q.toLowerCase(), q.o)));
  const past = new Set(mine.flatMap((set) => set.questions.map((q) => norm(q.q.toLowerCase(), q.o))));
  for (const set of other.filter(practice)) set.questions = set.questions.filter((q) => !past.has(norm(q.q.toLowerCase(), q.o)));
  writeFileSync(path, JSON.stringify({ ...old, id: course, name: COURSES[course], sets: [...mine, ...other] }));
  console.log(course, mine.reduce((n, set) => n + set.questions.length, 0), 'imported;', [...mine, ...other].reduce((n, set) => n + set.questions.length, 0), 'in the bank');
}
