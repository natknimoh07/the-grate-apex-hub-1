// Turns the text of "2nd Year Physiology Questions.pdf" (pdftotext -layout) into question objects.
// Usage: node scripts/physiology-questions/parse-pdf-text.mjs <pdf text> <out.json>
// Each question in the PDF is: "N. stem", options "a) … e)", a blank line, then the answer line
// (the option it chose). The PDF has 9 runs of numbering (section = a body system).
import { readFileSync, writeFileSync } from 'node:fs';

const [, , input, output] = process.argv;
const lines = readFileSync(input, 'utf8').split(/\r?\n/);

// 1. cut into numbered blocks; a number lower than the last starts a new section
const blocks = [];
let section = 0;
let prev = 0;
let cur = null;
lines.forEach((line, i) => {
  const m = /^\s*(\d{1,3})[.)](?!\d)\s*(\S.*)$/.exec(line);
  const isQ = m && (!cur || +m[1] === prev + 1 || +m[1] < prev - 3 || (+m[1] <= 2 && prev > 5) || (+m[1] === 20 && i === 754));
  if (isQ) {
    let n = +m[1];
    if (n < prev - 3 || (n <= 2 && prev > 5)) section++;
    if (n === 20 && prev === 119) n = 120; // the "1" of 120 was lost
    cur = { section, n, line: i + 1, raw: [m[2]] };
    blocks.push(cur);
    prev = n;
  } else if (cur) cur.raw.push(line);
});

// 2. split each block into stem, options and answer
const OPT = /(^|[\s;,.])\(?([a-e])\)\s?/g;
const out = [];
const problems = [];
for (const b of blocks) {
  const text = b.raw.join('\n').replace(/\f/g, '\n');
  const paras = text.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
  // the answer is the last paragraph that starts with a letter marker
  let ans = null;
  const lastIdx = paras.length - 1;
  if (paras.length > 1 && /^[a-e]\)/.test(paras[lastIdx])) ans = paras.pop();
  const body = paras.join(' ');
  // options: first marker a) … in order
  const marks = [];
  let want = 'a';
  for (const m of body.matchAll(OPT)) {
    if (m[2] === want) {
      marks.push({ letter: want, at: m.index + m[1].length, end: m.index + m[0].length });
      want = String.fromCharCode(want.charCodeAt(0) + 1);
    }
  }
  const stem = marks.length ? body.slice(0, marks[0].at).trim() : body;
  const options = marks.map((mk, k) => body.slice(mk.end, k + 1 < marks.length ? marks[k + 1].at : body.length).trim().replace(/[;,]\s*$/, '').trim());
  // a lost "e)" shows as ") text" at the end
  const lost = /\s\)\s?([^)]+)$/.exec(body);
  if (marks.length === 4 && lost) options.push(lost[1].trim().replace(/[;,.]\s*$/, ''));
  const q = { section: b.section, n: b.n, line: b.line, stem, options, answerText: ans };
  out.push(q);
  if (options.length < 2 || !ans) problems.push(`${b.section}/${b.n} line ${b.line}: ${options.length} options, answer ${ans ? 'ok' : 'MISSING'} :: ${stem.slice(0, 60)}`);
}
writeFileSync(output, JSON.stringify(out, null, 1));
console.log(`${out.length} questions; ${problems.length} problems`);
console.log(problems.slice(0, 60).join('\n'));
