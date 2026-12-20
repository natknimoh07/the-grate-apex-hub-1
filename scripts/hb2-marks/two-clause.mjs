// A teaching paragraph with a single semicolon joining two long clauses becomes two paragraphs (the semicolon turns
// into a full stop; no word changes). Owner, 2026-12-20: "continue with the two-clause semicolon sentences".
// Topics with a polish.ts: only paragraphs after the last one its section's polish entry names. At most 6 paragraphs.
//   node --import ./tests/register.mjs scripts/hb2-marks/two-clause.mjs [--apply] [--list]
import fs from 'node:fs';
import { plain, splitSemis, cap } from './structure-lib.mjs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const { builtTopics } = await import('@/data/topics');
const CONT = /^(but|and|or|which|whereas|while|because|since|as|yet|nor|although|if|when|so|that|who|whose|where|with|without|then|once|until|unless|though|not)\b/i;
const balanced = (t) => (t.match(/\*\*/g) ?? []).length % 2 === 0 && (t.match(/==/g) ?? []).length % 2 === 0 && (t.match(/(?<!\*)\*(?!\*)/g) ?? []).length % 2 === 0;

function semiSplit(p) {
  if (/(^|\n)(- |\d+\. )/.test(p) || plain(p).length <= 320 || (plain(p).match(/;/g) ?? []).length !== 1) return null;
  const parts = splitSemis(p);
  if (parts.length !== 2) return null;
  const [a, b] = parts;
  if (plain(a).length < 120 || plain(b).length < 120 || CONT.test(plain(b)) || /[:.!?]$/.test(plain(a)) || !balanced(a) || !balanced(b)) return null;
  if (/\b\d$/.test(plain(a)) || /^[a-z]+\d|^[a-z]\b/.test(plain(b))) return null;
  return [a + '.', cap(b)];
}

let splits = 0;
const log = [];
for (const b of builtTopics) {
  const id = b.topic.id;
  const polished = fs.existsSync(`src/data/topics/${id}/polish.ts`);
  const POLISH = polished ? (await import(`@/data/topics/${id}/polish`)).POLISH : {};
  const file = id === 'organology' ? 'src/data/topics/organology/pages.ts' : `src/data/teaching/${id}.ts`;
  const { teaching } = await import(`@/data/teaching/${id}`);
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
        const parts = semiSplit(orig);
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
