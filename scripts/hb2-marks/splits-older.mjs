// Paragraph splits for the HB2 topics formatted by the older automatic polish (owner, 2026-12-20: "all the not
// done"). The polish addresses teaching paragraphs by position (`teach` and `hl` keys), so a paragraph is only
// split when it comes after every paragraph its section's polish entry names: no position moves.
//   node --import ./tests/register.mjs scripts/hb2-marks/splits-older.mjs [--apply] [--list]
import fs from 'node:fs';
import { plain, split } from './structure-lib.mjs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const { builtTopics } = await import('@/data/topics');
let splits = 0;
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
      if (!raw || raw.length !== chunk.teach?.length) return;
      const pol = POLISH[`${li + 1}.${ci}`];
      const keys = [...Object.keys(pol?.teach ?? {}).map(Number), ...(pol?.hl ? [pol.hl[0]] : [])];
      const maxKey = keys.length ? Math.max(...keys) : -1;
      let count = raw.length;
      raw.forEach((orig, pi) => {
        if (pi <= maxKey || count >= 6) return;
        if (plain(orig).length <= 650 || /(^|\n)(- |\d+\. )/.test(orig)) return;
        const parts = split(orig);
        if (!parts) return;
        const f = form(orig);
        if (src.split(f).length !== 2) return;
        const at = src.indexOf(f);
        const indent = src.slice(src.lastIndexOf('\n', at) + 1, at).match(/^\s*/)[0];
        src = src.replace(f, () => parts.map(form).join(',\n' + indent));
        count += 1;
        splits += 1;
        if (list) log.push(`${id} · ${chunk.title}\n  ${parts[0].slice(-70)}\n  | ${parts[1].slice(0, 70)}`);
      });
    });
  });
  if (apply) fs.writeFileSync(file, crlf ? src.replace(/\n/g, '\r\n') : src);
}
if (list) console.log(log.join('\n'));
console.log(JSON.stringify({ splits }));
