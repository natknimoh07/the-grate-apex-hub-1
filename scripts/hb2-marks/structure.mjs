// Structure for the HB2 teaching text (owner, 2026-12-20: "bold, italics, paragraphs, numberings and bullets
// all without changing content"): a sentence that lists its parts after a colon, separated by semicolons,
// becomes a bulleted list; consecutive "First … Second … Third …" sentences become a numbered list; a wall of
// text is split into two paragraphs at a sentence boundary. Only list lead-ins (the ordinal word, the
// semicolon, a leading "and") are dropped; every other word stays. Written into src/data/teaching/<topic>.ts.
//   node --import ./tests/register.mjs scripts/hb2-marks/structure.mjs [--apply] [--list]
import fs from 'node:fs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const { builtTopics } = await import('@/data/topics');
import { plain, spans, bulletSentence, sequence, split } from './structure-lib.mjs';
const POLISHED = (id) => fs.existsSync(`src/data/topics/${id}/polish.ts`);

const totals = { bullets: 0, numbered: 0, splits: 0 };
const log = [];
for (const b of builtTopics) {
  const id = b.topic.id;
  if (POLISHED(id)) continue;
  const file = id === 'organology' ? 'src/data/topics/organology/pages.ts' : `src/data/teaching/${id}.ts`;
  const { teaching } = await import(`@/data/teaching/${id}`);
  let src = fs.readFileSync(file, 'utf8');
  const crlf = src.includes('\r\n');
  if (crlf) src = src.replace(/\r\n/g, '\n');
  const q = "'";
  const form = (t) => q + t.replace(/\\/g, '\\\\').split(q).join('\\' + q).replace(/\n/g, '\\n') + q;
  for (const lesson of b.topic.lessons) {
    lesson.chunks.forEach((chunk, ci) => {
      const raw = teaching[lesson.id]?.[ci];
      if (!raw || raw.length !== chunk.teach?.length) return;
      let paras = raw.map((p) => ({ orig: p, next: p }));
      // lists, in place
      for (const para of paras) {
        if (/(^|\n)(- |\d+\. )/.test(para.next)) continue;
        const seq = sequence(para.next);
        if (seq) { para.next = seq; totals.numbered += 1; if (list) log.push(`NUM ${id} · ${chunk.title}\n${seq.slice(0, 400)}`); continue; }
        const ss = spans(para.next);
        for (let k = 0; k < ss.length; k++) {
          const s = para.next.slice(ss[k][0], ss[k][1]);
          const lst = bulletSentence(s);
          if (!lst) continue;
          const before = para.next.slice(0, ss[k][0]).trim();
          const after = para.next.slice(ss[k][1]).trim();
          para.next = [before, lst, after].filter(Boolean).join('\n');
          totals.bullets += 1;
          if (list) log.push(`BUL ${id} · ${chunk.title}\n${para.next.slice(0, 500)}`);
          break;
        }
      }
      // walls of text → two paragraphs
      let count = paras.length;
      for (;;) {
        if (count >= 6) break;
        const idx = paras.map((p, i) => [plain(p.next).length, i]).filter(([len, i]) => len > 650 && !/(^|\n)(- |\d+\. )/.test(paras[i].next) && !paras[i].noSplit).sort((x, y) => y[0] - x[0])[0];
        if (!idx) break;
        const parts = split(paras[idx[1]].next);
        if (!parts) { paras[idx[1]].noSplit = true; continue; }
        paras.splice(idx[1], 1, { orig: paras[idx[1]].orig, next: parts[0], isSplit: true }, { orig: null, next: parts[1] });
        totals.splits += 1;
        count += 1;
      }
      // write: each original literal becomes its new text (a split one becomes two literals)
      const groups = [];
      for (const p of paras) { if (p.orig !== null) groups.push([p]); else groups[groups.length - 1].push(p); }
      for (const g of groups) {
        const orig = g[0].orig;
        const texts = g.map((x) => x.next);
        if (texts.length === 1 && texts[0] === orig) continue;
        const f = form(orig);
        if (src.split(f).length !== 2) continue;
        const at = src.indexOf(f);
        const indent = src.slice(src.lastIndexOf('\n', at) + 1, at).match(/^\s*/)[0];
        src = src.replace(f, () => texts.map(form).join(',\n' + indent));
      }
    });
  }
  if (apply) fs.writeFileSync(file, crlf ? src.replace(/\n/g, '\r\n') : src);
}
if (list) console.log(log.join('\n\n'));
console.log(JSON.stringify(totals));
