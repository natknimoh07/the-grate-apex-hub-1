// Searches the "2nd Year Physiology Questions" pool (662 questions; the set "Past Questions 2 —
// Physiology MCQ" in public/curriculum/hb2-physiology.json, from the PDF
// content/GrAte Apex Past Questions/new/2nd Year Physiology Questions.pdf).
// Use it whenever a new Physiology topic (or a lesson) is made: every question that fits the topic
// should be used to supplement the topic's questions (owner, 2026-12-07).
//   node scripts/physiology-questions/search.mjs <word> [<word> ...]   questions that mention any word
//   node scripts/physiology-questions/search.mjs --all <word> ...      questions that mention every word
//   node scripts/physiology-questions/search.mjs --json <word> ...     the matching questions as JSON
// Words are matched anywhere in the question, its options and its explanation (case ignored).
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const all = args.includes('--all');
const json = args.includes('--json');
const words = args.filter((arg) => !arg.startsWith('--')).map((word) => word.toLowerCase());
if (!words.length) {
  console.log('Usage: node scripts/physiology-questions/search.mjs [--all] [--json] <word> [<word> ...]');
  process.exit(1);
}
const bank = JSON.parse(readFileSync('public/curriculum/hb2-physiology.json', 'utf8'));
const pool = bank.sets.find((set) => set.name === 'Past Questions 2 — Physiology MCQ');
const hits = pool.questions.filter((q) => {
  const text = `${q.q} ${q.o.join(' ')} ${q.e ?? ''}`.toLowerCase();
  return all ? words.every((word) => text.includes(word)) : words.some((word) => text.includes(word));
});
if (json) {
  console.log(JSON.stringify(hits, null, 1));
} else {
  for (const q of hits) console.log(`${q.id}  [${q.tp}]  ${q.q.replace(/\s+/g, ' ').slice(0, 110)}  =>  ${q.o[q.a]}`);
  console.log(`\n${hits.length} of ${pool.questions.length} questions`);
}
