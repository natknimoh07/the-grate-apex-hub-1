// Adds the one ==highlighted== line to the few HB2 sections that still have none (the Physiology and
// Biochemistry topics are formatted already; a handful of sections were missed). Written into
// src/data/teaching/<topic>.ts. node --import ./tests/register.mjs scripts/hb2-marks/fill-gaps.mjs [--apply] [--list]
import fs from 'node:fs';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const SKIP = new Set(['cardiovascular-system-gross', 'respiratory-system-gross', 'gastrointestinal-system-gross', 'urinary-system-gross', 'upper-limb', 'head-and-neck', 'neuroanatomy', 'cardiovascular-system-micro', 'respiratory-system-micro', 'gastrointestinal-system-micro', 'embryology', 'organology']);
const { builtTopics } = await import('@/data/topics');
const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bet al|\bpp)\.$/;
const DEFINES = /\b(is|are|called|known as|termed|means|forms|contains|consists|carries|causes|leads|produces|controls|determines)\b/;
const IMPORTANT = /\b(most common|commonly|clinical|important|because|so that|therefore|key|main|only|always|never|must)\b/i;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function spans(text) {
  const out = [];
  let start = 0;
  const re = /([.!?])(\s+)(?=[A-Z“"(*=])/g;
  let m;
  while ((m = re.exec(text))) {
    if (ABBREV.test(text.slice(start, m.index + 1))) continue;
    out.push([start, m.index + 1]);
    start = m.index + m[0].length;
  }
  out.push([start, text.length]);
  return out;
}
const plain = (s) => s.replace(/\*\*|==|\*/g, '');

let n = 0, missed = 0;
const lines = [];
for (const b of builtTopics) {
  const id = b.topic.id;
  if (SKIP.has(id)) continue;
  const file = `src/data/teaching/${id}.ts`;
  const { teaching } = await import(`@/data/teaching/${id}`);
  let src = fs.readFileSync(file, 'utf8');
  const crlf = src.includes('\r\n');
  if (crlf) src = src.replace(/\r\n/g, '\n');
  for (const lesson of b.topic.lessons) {
    lesson.chunks.forEach((chunk, ci) => {
      if (!chunk.teach?.length || chunk.teach.some((t) => t.includes('=='))) return;
      const raw = teaching[lesson.id]?.[ci];
      if (!raw || raw.some((t) => t.includes('=='))) return;
      const words = [...(chunk.terms ?? []).map((t) => t.term.replace(/\s*\([^)]*\)\s*/g, ' ').trim()), ...(chunk.title ?? '').toLowerCase().split(/[^a-z’-]+/).filter((w) => w.length >= 5)].filter((w) => w.length >= 3).sort((a, c) => c.length - a.length);
      const keyRe = words.length ? new RegExp(`(${words.map(esc).join('|')})`, 'i') : null;
      let best = null;
      raw.slice(0, 4).forEach((p, pi) => {
        spans(p).forEach(([a, e], si) => {
          const s = p.slice(a, e);
          const v = plain(s);
          if (v.length < 50 || v.length > 240 || /[:;,]$/.test(v) || /\?/.test(v) || /^(For example|Example|Note|Remember|Try)/.test(v)) return;
          if ((s.match(/\*\*/g) ?? []).length % 2 || (s.match(/(^|\n)(- |\d+\. )/) )) return;
          let score = (pi === 0 ? 2 : pi === 1 ? 1 : 0) + (si === 0 ? 1 : 0);
          if (keyRe && keyRe.test(v)) score += 3;
          if (DEFINES.test(v)) score += 2;
          if (IMPORTANT.test(v)) score += 2;
          if (/^(That|It|This|These|They|Those|Each|Both|Its|Their|Because|If|When)\b/.test(v)) score -= 2;
          if (!best || score > best.score) best = { pi, a, e, score };
        });
      });
      if (!best) { missed += 1; lines.push(`NONE ${id} · ${chunk.title}`); return; }
      const orig = raw[best.pi];
      const next = `${orig.slice(0, best.a)}==${orig.slice(best.a, best.e)}==${orig.slice(best.e)}`;
      const q = "'";
      const form = (t) => q + t.replace(/\\/g, '\\\\').split(q).join('\\' + q).replace(/\n/g, '\\n') + q;
      if (src.split(form(orig)).length !== 2) { missed += 1; lines.push(`MISS ${id} · ${chunk.title}`); return; }
      src = src.replace(form(orig), () => form(next));
      n += 1;
      lines.push(`${id} · ${chunk.title}\n    ${plain(orig.slice(best.a, best.e))}`);
    });
  }
  if (apply) fs.writeFileSync(file, crlf ? src.replace(/\n/g, '\r\n') : src);
}
if (list) console.log(lines.join('\n'));
console.log(JSON.stringify({ filled: n, missed }));
