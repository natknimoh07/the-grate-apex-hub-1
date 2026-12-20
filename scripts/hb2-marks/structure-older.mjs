// Lists for the HB2 topics formatted by the older automatic polish (src/data/topics/<topic>/polish.ts):
// the same sentence-to-list conversions as structure.mjs, done in place (no paragraph is split, so the polish
// keys that address paragraphs by position stay right). A paragraph the polish highlights is highlighted in
// the source first, because the polish skips a paragraph that already has a list. Owner, 2026-12-20.
//   node --import ./tests/register.mjs scripts/hb2-marks/structure-older.mjs [--apply] [--list]
import fs from 'node:fs';
import { bulletSentence, sequence, spans } from './structure-lib.mjs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const { builtTopics } = await import('@/data/topics');
const { splitSentences } = await import('@/data/lesson-polish');
const totals = { bullets: 0, numbered: 0, hlMaterialised: 0 };
const log = [];
for (const b of builtTopics) {
  const id = b.topic.id;
  if (!fs.existsSync(`src/data/topics/${id}/polish.ts`)) continue;
  const { POLISH } = await import(`@/data/topics/${id}/polish`);
  const { teaching } = await import(`@/data/teaching/${id}`);
  const file = `src/data/teaching/${id}.ts`;
  let src = fs.readFileSync(file, 'utf8');
  const crlf = src.includes('\r\n');
  if (crlf) src = src.replace(/\r\n/g, '\n');
  const q = "'";
  const form = (t) => q + t.replace(/\\/g, '\\\\').split(q).join('\\' + q).replace(/\n/g, '\\n') + q;
  b.topic.lessons.forEach((lesson, li) => {
    lesson.chunks.forEach((chunk, ci) => {
      const raw = teaching[lesson.id]?.[ci];
      if (!raw) return;
      const pol = POLISH[`${li + 1}.${ci}`];
      raw.forEach((orig, pi) => {
        if (pol?.teach?.[pi] !== undefined) return;
        if (/(^|\n)(- |\d+\. )/.test(orig) || /\*\*/.test(orig)) return;
        let next = orig;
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
        if (!kind) return;
        // the polish's own highlight of this paragraph, written into the text before it turns into a list
        if (pol?.hl && pol.hl[0] === pi && !/==/.test(orig)) {
          const sentences = splitSentences(orig);
          const si = pol.hl[1];
          if (sentences[si] && !next.includes(sentences[si])) { totals.hlMaterialised += 0; }
          if (sentences[si]) {
            const parts = orig.split(/(?<=[.!?])(\s+)(?=[A-Z“"(*=])/);
            parts[si * 2] = `==${parts[si * 2]}==`;
            const hlText = parts.join('');
            const seq2 = sequence(hlText);
            let n2 = hlText;
            if (seq2) n2 = seq2;
            else for (const [a, e] of spans(hlText)) {
              const lst = bulletSentence(hlText.slice(a, e));
              if (!lst) continue;
              n2 = [hlText.slice(0, a).trim(), lst, hlText.slice(e).trim()].filter(Boolean).join('\n');
              break;
            }
            if (n2 !== hlText) { next = n2; totals.hlMaterialised += 1; }
            else { return; } // the highlighted sentence is the list sentence: leave the paragraph alone
          }
        }
        const f = form(orig);
        if (src.split(f).length !== 2) return;
        src = src.replace(f, () => form(next));
        totals[kind] += 1;
        if (list) log.push(`${kind.toUpperCase()} ${id} · ${chunk.title}\n${next.slice(0, 420)}`);
      });
    });
  });
  if (apply) fs.writeFileSync(file, crlf ? src.replace(/\n/g, '\r\n') : src);
}
if (list) console.log(log.join('\n\n'));
console.log(JSON.stringify(totals));
