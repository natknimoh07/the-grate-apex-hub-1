// Walls of text in "Key points from the lecture" (the `paragraphs` of topics/<topic>/lessons.ts) are split in two at
// a sentence boundary (owner, 2026-12-20: "paragraphs … without changing content"). No word changes. The polish
// step of the older topics has no paragraph overrides, so adding a paragraph moves nothing it addresses.
// node scripts/hb2-marks/lecture-splits.mjs [--apply] [--list]
import fs from 'node:fs';
import { plain, split } from './structure-lib.mjs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
let splits = 0;
const log = [];
for (const id of fs.readdirSync('src/data/topics').filter((d) => fs.existsSync(`src/data/topics/${d}/lessons.ts`)).sort()) {
  if (id === 'organology') continue;
  const file = `src/data/topics/${id}/lessons.ts`;
  let src = fs.readFileSync(file, 'utf8');
  const crlf = src.includes('\r\n');
  if (crlf) src = src.replace(/\r\n/g, '\n');
  const lines = src.split('\n');
  let inArray = false;
  let count = 0;
  let changed = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s+paragraphs: \[$/.test(lines[i])) { inArray = true; count = 0; continue; }
    if (inArray && /^\s+\],?$/.test(lines[i])) { inArray = false; continue; }
    if (!inArray) continue;
    const m = /^(\s+)(['"])((?:[^\\]|\\.)*?)\2(,?)$/.exec(lines[i]);
    if (!m) continue;
    const [, indent, quote, inner, comma] = m;
    if (/\\n(- |\d+\. )/.test(inner)) continue;
    const text = inner.replace(/\\'/g, "'").replace(/\\"/g, '"');
    if (plain(text).length <= 450 || text.includes('\\')) continue;
    const parts = split(text);
    if (!parts || /^\(\d\)|^\(?[a-z]\)/.test(parts[1])) continue;
    const esc = (t) => t.replace(new RegExp(quote, 'g'), '\\' + quote);
    lines[i] = parts.map((t, k) => `${indent}${quote}${esc(t)}${quote}${k === 0 ? ',' : comma}`).join('\n');
    splits += 1;
    changed = true;
    if (list) log.push(`${id}\n  ${parts[0].slice(-80)}\n  | ${parts[1].slice(0, 80)}`);
  }
  if (apply && changed) fs.writeFileSync(file, lines.join(crlf ? '\r\n' : '\n').replace(/\r?\n$/, crlf ? '\r\n' : '\n'));
}
if (list) console.log(log.join('\n'));
console.log(JSON.stringify({ splits }));
