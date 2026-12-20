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
const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bet al|\bpp)\.$/;
const plain = (s) => s.replace(/\*\*|==|\*/g, '');
const POLISHED = (id) => fs.existsSync(`src/data/topics/${id}/polish.ts`);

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

/** Splits at depth-0 semicolons (outside brackets and quotes). */
function splitSemis(text) {
  const parts = [];
  let depth = 0;
  let quote = false;
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
    else if (c === '“') quote = true;
    else if (c === '”') quote = false;
    else if (c === ';' && depth === 0 && !quote) { parts.push(text.slice(from, i)); from = i + 1; }
  }
  parts.push(text.slice(from));
  return parts.map((s) => s.trim()).filter(Boolean);
}

const cap = (s) => (/^(\*\*|==)?[a-z][a-z’-]*\b/.test(s) && !/^(\*\*|==)?[a-z]+[A-Z]/.test(s) ? s.replace(/^((?:\*\*|==)?)([a-z])/, (m, a, b) => a + b.toUpperCase()) : s);

/** "Intro: a; b; and c." (one sentence) → intro + bullet lines. null if it does not fit. */
function bulletSentence(s) {
  if (s.includes('==') || s.length > 760) return null;
  const ci = s.search(/:\s/);
  if (ci < 15) return null;
  const intro = s.slice(0, ci + 1);
  if (/\b\d$/.test(s.slice(0, ci))) return null;
  let items = splitSemis(s.slice(ci + 1));
  if (items.length < 3) {
    // a comma series of noun phrases, each starting with an article: "the A, the B, and the C."
    const body = s.slice(ci + 1).trim();
    const pieces = body.replace(/[.]$/, '').split(/,\s+(?:and\s+)?|\s+and\s+(?=(?:the|a|an)\s)/).map((x) => x.trim()).filter(Boolean);
    if (pieces.length >= 3 && pieces.length <= 8 && pieces.every((x) => /^(?:\*\*)?(the|a|an|its|their|two|three|four)\b/i.test(x) && plain(x).length <= 90 && plain(x).length >= 8)) {
      pieces[pieces.length - 1] += '.';
      return [intro, ...pieces.map((i) => '- ' + cap(i))].join('\n');
    }
  }
  if (items.length < 3 || items.length > 8 || items.some((i) => plain(i).length < 14)) return null;
  const last = items.length - 1;
  items[last] = items[last].replace(/^(and|or)\s+/i, '');
  return [intro, ...items.map((i) => '- ' + cap(i))].join('\n');
}

const ORD = /^(?:\*\*)?(First|Second|Third|Fourth|Fifth|Next|Then|Finally|Lastly|Last)\b,?\s+/;
/** Consecutive sentences starting First / Second / Third … → a numbered list. Returns the new paragraph or null. */
function sequence(p) {
  const ss = spans(p).map(([a, b]) => p.slice(a, b));
  let best = null;
  for (let i = 0; i < ss.length; i++) {
    let j = i;
    while (j < ss.length && ORD.test(ss[j]) && !ss[j].includes('==')) j++;
    if (j - i >= 3 && /^(?:\*\*)?(First)\b/.test(ss[i]) && (!best || j - i > best[1] - best[0])) best = [i, j];
  }
  if (!best) return null;
  const [i, j] = best;
  const items = ss.slice(i, j).map((s, k) => `${k + 1}. ` + cap(s.replace(ORD, '')));
  const before = ss.slice(0, i).join(' ');
  const after = ss.slice(j).join(' ');
  return [before, ...items, after].filter(Boolean).join('\n');
}

const MARKERS = /^(However|But|Clinically|This|For example|In |Because|So |Such|These|Therefore|Together|Another|Also|Unlike|Its |Their |Damage|If |When |Once |Here|Both|Similarly|By contrast|Note)/;
/** A wall of text → two paragraphs at the sentence boundary nearest the middle (both halves ≥ 200 characters). */
function split(p) {
  const ss = spans(p);
  if (ss.length < 4) return null;
  const total = plain(p).length;
  let best = null;
  let run = 0;
  for (let k = 0; k < ss.length - 1; k++) {
    run += plain(p.slice(ss[k][0], ss[k][1])).length + 1;
    if (run < 200 || total - run < 200) continue;
    const next = p.slice(ss[k + 1][0], ss[k + 1][1]);
    if (/:$/.test(p.slice(ss[k][0], ss[k][1]).trim())) continue;
    const score = -Math.abs(run - total / 2) + (MARKERS.test(next) ? 120 : 0);
    if (!best || score > best.score) best = { score, at: ss[k + 1][0] };
  }
  if (!best) return null;
  const a = p.slice(0, best.at).trim();
  const b = p.slice(best.at).trim();
  const balanced = (t) => (t.match(/\*\*/g) ?? []).length % 2 === 0 && (t.match(/==/g) ?? []).length % 2 === 0;
  return balanced(a) && balanced(b) ? [a, b] : null;
}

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
