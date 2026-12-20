// "Key points from the lecture" (the `paragraphs` of every reading section in topics/<topic>/lessons.ts) get the
// same structure as the teaching text (owner, 2026-12-20): a sentence that lists its parts becomes a bulleted
// list, First/Second/Third sentences a numbered list, scientific names are italic, and (for topics without the
// automatic polish, which bolds by itself) the section's key terms are bold on first use. Only list lead-ins
// are dropped. node scripts/hb2-marks/lecture-notes.mjs [--apply] [--list]
import fs from 'node:fs';
import { bulletSentence, sequence, spans } from './structure-lib.mjs';
import { italicise } from '../shared/italic-latin.mjs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const totals = { bullets: 0, numbered: 0, italics: 0, bold: 0 };
const log = [];

for (const id of fs.readdirSync('src/data/topics').filter((d) => fs.existsSync(`src/data/topics/${d}/lessons.ts`)).sort()) {
  if (id === 'organology') continue;
  const file = `src/data/topics/${id}/lessons.ts`;
  let src = fs.readFileSync(file, 'utf8');
  const crlf = src.includes('\r\n');
  if (crlf) src = src.replace(/\r\n/g, '\n');
  const polished = fs.existsSync(`src/data/topics/${id}/polish.ts`);
  const lines = src.split('\n');
  // chunk boundaries: a line "      title: '…'," that follows a line "    {"
  const starts = [];
  lines.forEach((l, i) => { if (/^      title: /.test(l) && /^    \{$/.test(lines[i - 1] ?? '')) starts.push(i - 1); });
  starts.push(lines.length);
  let changed = false;
  for (let c = 0; c < starts.length - 1; c++) {
    const [from, to] = [starts[c], starts[c + 1]];
    const chunkText = lines.slice(from, to).join('\n');
    const terms = [...chunkText.matchAll(/\bterm: '((?:[^'\\]|\\.)*)'|\bterm: "((?:[^"\\]|\\.)*)"/g)].map((m) => (m[1] ?? m[2]).replace(/\s*\([^)]*\)\s*/g, ' ').trim()).filter((t) => t.length >= 4 && t.length <= 40 && !/[*=\\]/.test(t)).sort((a, b) => b.length - a.length);
    const keyRe = !polished && terms.length ? new RegExp(`(?<![\\w*=’-])(${terms.map(esc).join('|')})(?![\\w*=’-])`, 'gi') : null;
    const used = new Set();
    let inArray = false;
    for (let i = from; i < to; i++) {
      if (/^\s+paragraphs: \[$/.test(lines[i])) { inArray = true; continue; }
      if (inArray && /^\s+\],?$/.test(lines[i])) { inArray = false; continue; }
      if (!inArray) continue;
      const m = /^(\s+)(['"])((?:[^\\]|\\.)*?)\2(,?)$/.exec(lines[i]);
      if (!m) continue;
      const [, indent, quote, inner, comma] = m;
      let text = inner;
      const hasList = /\\n(- |\d+\. )/.test(text);
      if (!hasList) {
        const plainText = text.replace(/\\'/g, "'").replace(/\\"/g, '"');
        let next = plainText;
        let kind = '';
        const seq = sequence(next);
        if (seq) { next = seq; kind = 'numbered'; }
        else {
          for (const [a, e] of spans(next)) {
            const lst = bulletSentence(next.slice(a, e));
            if (!lst) continue;
            next = [next.slice(0, a).trim(), lst, next.slice(e).trim()].filter(Boolean).join('\n');
            kind = 'bullets';
            break;
          }
        }
        if (kind) {
          totals[kind] += 1;
          if (list) log.push(`${kind.toUpperCase()} ${id}\n${next.slice(0, 380)}`);
          text = next.replace(/\n/g, '\\n').replace(new RegExp(quote === "'" ? "'" : '"', 'g'), (x) => '\\' + x);
        }
      }
      // key terms in bold (first use in the section), not in a paragraph that already has bold
      if (keyRe && !/\*\*/.test(text)) {
        text = text.replace(keyRe, (hit, _g, offset, whole) => {
          const k = hit.toLowerCase();
          const inside = (whole.slice(0, offset).match(/\*\*/g) ?? []).length % 2 === 1;
          if (used.has(k) || inside) return hit;
          used.add(k);
          totals.bold += 1;
          return `**${hit}**`;
        });
      }
      const [it, n] = italicise(text, 'marks');
      if (n) { text = it; totals.italics += n; }
      if (text !== inner) { lines[i] = `${indent}${quote}${text}${quote}${comma}`; changed = true; }
    }
  }
  if (apply && changed) fs.writeFileSync(file, lines.join(crlf ? '\r\n' : '\n').replace(/\r?\n$/, crlf ? '\r\n' : '\n'));
}
if (list) console.log(log.join('\n\n'));
console.log(JSON.stringify(totals));
