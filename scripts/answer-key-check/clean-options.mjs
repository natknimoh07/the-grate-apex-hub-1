// Past-paper questions whose options were typed twice: once inside the
// question ("… A. NAD B. FMN …") and again as the options, or whose options
// kept their printed letter ("A. I, II and III", which the app then letters
// again). Takes the list out of the question, keeps the fuller wording of
// each option (some had been cut at 80 letters) and drops the letters.
// Run: node scripts/answer-key-check/clean-options.mjs [bank…]  (idempotent)
import { readFileSync, writeFileSync } from 'node:fs';

const LETTERS = 'ABCDEFG';
const plain = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '');
const unlabel = (text, i) => String(text).replace(new RegExp(`^\\(?${LETTERS[i]}[.)]\\s+`), '').trim();

/** The options as printed inside the question, or null when they are not there. */
export function embedded(q) {
  const start = q.q.search(/(?:^|\s)A[.)]\s/);
  if (start < 1) return null;
  const stem = q.q.slice(0, start).trim();
  const parts = [];
  let rest = q.q.slice(start).trim();
  for (let i = 0; i < q.o.length; i++) {
    if (!new RegExp(`^${LETTERS[i]}[.)]\\s`).test(rest)) return null;
    const next = i + 1 < q.o.length ? rest.search(new RegExp(`\\s${LETTERS[i + 1]}[.)]\\s`)) : rest.length;
    if (next < 0) return null;
    parts.push(rest.slice(2, next).trim());
    rest = rest.slice(next).trim();
  }
  const same = parts.every((part, i) => plain(part).startsWith(plain(unlabel(q.o[i], i)).slice(0, 60)));
  return stem.length > 8 && same ? { stem, parts } : null;
}

if (process.argv[1]?.endsWith('clean-options.mjs')) {
  for (const bank of process.argv.slice(2).length ? process.argv.slice(2) : ['hb2-biochemistry']) {
    const path = new URL(`../../public/curriculum/${bank}.json`, import.meta.url);
    const data = JSON.parse(readFileSync(path, 'utf8'));
    let changed = 0;
    for (const set of data.sets) for (const q of set.questions) {
      const inside = embedded(q);
      if (inside) { q.q = inside.stem; q.o = inside.parts; changed++; }
      if (q.o.length > 1 && q.o.every((x, i) => unlabel(x, i) !== String(x).trim())) { q.o = q.o.map(unlabel); changed++; }
      // "11. ", "13. ………": the paper's own numbering.
      const numberless = q.q.replace(/^\d{1,2}\.\s+(?=\S)/, '');
      if (set.id === 's15' && numberless !== q.q) { q.q = numberless; changed++; }
      // "… on ACP I. ACP1 II. ACP2 …": one statement to a line.
      const lined = /\sI\.\s.+\sII\.\s/s.test(q.q) ? q.q.replace(/[ ;]+(I{1,3}|IV|V)\.\s+/g, '\n$1. ') : q.q;
      if (set.id === 's15' && lined !== q.q) { q.q = lined; changed++; }
    }
    writeFileSync(path, JSON.stringify(data));
    console.log(`${bank}: ${changed} questions tidied`);
  }
}
