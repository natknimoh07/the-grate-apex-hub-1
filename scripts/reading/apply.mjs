// Puts easy-reading text (data/lesson-marks.ts) into data/easy-reading/<topic file>.ts, and lists what the usual notes
// (data/teaching/) say that it does not: every number, and every longer word. Nothing is written while `--check` is given.
//   node scripts/reading/apply.mjs <topic file, e.g. general-histology> <text file> [--check]
// The text file: "# lesson-id", "## section index", then the paragraphs with an empty line between them.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const [stem, source, flag] = process.argv.slice(2);
const file = `src/data/easy-reading/${stem}.ts`;
const objectOf = (text) => {
  const at = text.indexOf('{', text.indexOf('export const'));
  // The files hold plain data only.
  return { head: text.slice(0, at), data: new Function(`return (${text.slice(at).replace(/;?\s*$/, '')})`)() };
};
const now = objectOf(readFileSync(file, 'utf8'));
const usual = readFileSync(`src/data/teaching/${stem}.ts`, 'utf8');
// Organology's notes are worked out from its pages, not written in the file: compare with the text as it stands.
const old = /= Object\.fromEntries\(/.test(usual) ? now.data : objectOf(usual).data;

let lesson = '';
let index = '';
const fresh = {};
for (const block of readFileSync(source, 'utf8').split(/\n\s*\n/)) {
  const lines = [];
  for (const line of block.split('\n')) {
    if (/^# /.test(line)) { lesson = line.slice(2).trim(); fresh[lesson] = {}; }
    else if (/^## /.test(line)) { index = line.slice(3).trim(); fresh[lesson][index] = []; }
    else if (line.trim()) lines.push(line.trim());
  }
  if (lines.length) fresh[lesson][index].push(lines.join('\n'));
}

const plain = (text) => text.toLowerCase().replace(/[*=#|>@!?:]/g, ' ').replace(/[–—]/g, '-');
const stemOf = (word) => word.replace(/(?:ies|ied)$/, 'y').replace(/(?:ations?|ing|ions?|ed|es|ly|s|e)$/, '').slice(0, 7);
// Words met in many places in the lessons are ordinary English: only the rarer ones can carry a fact.
const common = new Map();
for (const name of readdirSync('src/data/teaching')) {
  for (const word of new Set(plain(readFileSync(`src/data/teaching/${name}`, 'utf8')).split(/[^a-z]+/).map(stemOf))) common.set(word, (common.get(word) ?? 0) + 1);
}
const dull = (word) => (common.get(stemOf(word)) ?? 0) >= 12;
let missing = 0;
for (const [id, sections] of Object.entries(fresh)) {
  if (!old[id]) throw new Error(`no lesson ${id}`);
  for (const [n, paragraphs] of Object.entries(sections)) {
    if (!old[id][n]) throw new Error(`no section ${id} ${n}`);
    const words = new Set(plain(paragraphs.join(' ')).split(/[^a-z0-9α-ω.%+]+/).map((word) => stemOf(word.replace(/\.$/, ''))));
    const text = plain(paragraphs.join(' '));
    const lost = [...new Set(plain(old[id][n].join(' ')).split(/[^a-z0-9α-ω.%+]+/).map((word) => word.replace(/\.$/, '')))].filter((word) => (/\d/.test(word) ? !text.includes(word) : word.length >= 5 && !dull(word) && !words.has(stemOf(word))));
    if (lost.length) console.log(`${id} §${n}: ${lost.join(', ')}`);
    missing += lost.length;
    if (/;/.test(paragraphs.join(' '))) console.log(`${id} §${n}: a semicolon`);
  }
}
for (const id of Object.keys(fresh)) for (const n of Object.keys(old[id])) if (!fresh[id][n]) console.log(`${id} §${n}: not rewritten`);
console.log(`${Object.keys(fresh).length} lessons, ${missing} words to look at`);
if (flag !== '--check') {
  for (const [id, sections] of Object.entries(fresh)) now.data[id] = { ...now.data[id], ...sections };
  writeFileSync(file, `${now.head}${JSON.stringify(now.data, null, 2)};\n`);
}
