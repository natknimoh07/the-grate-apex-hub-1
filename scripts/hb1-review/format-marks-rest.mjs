// Second pass of format-marks.mjs (owner, 2026-12-19: "for all lessons and courses in HB1"): gives the
// sections the first pass could not match (no bold sentence) and the picture-atlas pages (one line per
// section, JSON style) their one <mark> line to remember. A section that already has one is left alone.
//   node scripts/hb1-review/format-marks-rest.mjs [--apply] [--list]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const SKIP = /^(abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures)\.ts$/;
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const visible = (s) => s.replace(/<[^>]+>/g, '').replace(/\\"/g, '"').replace(/&[a-z]+;/g, 'x');
const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bviz|\bsp|\bspp|\bet al|\bpp|\bMr|\bMrs)\.$/;
const balanced = (s) => ['b', 'i', 'sub', 'sup', 'mark'].every((t) => (s.match(new RegExp(`<${t}>`, 'g')) || []).length === (s.match(new RegExp(`</${t}>`, 'g')) || []).length) && !/<(frac|term|n|d)\b/.test(s);
const DEFINES = /\b(is|are|means|mean|refers|called|defined|known as|consists|occurs|happens|equals|has|have|must|means)\b|=|⇔|→/;
const AVOID = /^(For example|Example|E\.g\.|Note|Slide|Deck|See |Check|Tip|Remember to|Try|Practice|Quick|Learning|Use the|Look at|Say the)/i;
const BOILER = /^(Use the three clues|<b>Shows:<\/b>|Look at both pictures)/;

function sentences(raw) {
  const parts = [];
  let start = 0;
  const re = /([.!?])(<\/[a-z]+>)*\s+(?=[A-Z<“‘(])/g;
  let m;
  while ((m = re.exec(raw))) {
    const before = raw.slice(start, m.index + 1);
    if (ABBREV.test(visible(before))) continue;
    parts.push([start, m.index + m[0].replace(/\s+$/, '').length]);
    start = m.index + m[0].length;
  }
  parts.push([start, raw.length]);
  return parts;
}

/** Best sentence of a paragraph (relaxed: bold not needed): [start, end, score] or null. */
function best(raw, bonus) {
  let top = null;
  sentences(raw).forEach(([a, b], idx) => {
    const s = raw.slice(a, b);
    const v = visible(s).trim();
    if (v.length < 38 || v.length > 230 || /[:;,]$/.test(v) || /\?/.test(v) || AVOID.test(v) || !balanced(s) || /<mark>/.test(s)) return;
    if (/\b(slide|deck|check this|owner|past question)\b/i.test(v)) return;
    let score = bonus + (idx === 0 ? 2 : 0);
    if (DEFINES.test(v)) score += 2;
    score += Math.min(3, (s.match(/<b>/g) || []).length);
    if (/^(That|It|This|These|They|Those|Each|Both|Its|Their)\b/.test(v)) score -= 2;
    if (!top || score > top[2]) top = [a, b, score];
  });
  return top;
}

const totals = { sections: 0, marked: 0, left: 0 };
const left = [];
const out = [];
for (const f of fs.readdirSync(DIR).sort()) {
  if (!f.endsWith('.ts') || SKIP.test(f)) continue;
  const file = path.join(DIR, f);
  let text = fs.readFileSync(file, 'utf8');
  const crlf = text.includes('\r\n');
  if (crlf) text = text.replace(/\r\n/g, '\n');
  const json = /\n    \{"id": "/.test(text);
  const re = json ? /\n    \{"id": "/g : /\n      id: '/g;
  const starts = [...text.matchAll(re)].map((m) => m.index);
  if (!starts.length) continue;
  const chunks = [];
  let prev = 0;
  for (const s of starts) { chunks.push(text.slice(prev, s)); prev = s; }
  chunks.push(text.slice(prev));
  let n = 0;
  for (let c = 1; c < chunks.length; c++) {
    let chunk = chunks[c];
    const body = json ? chunk.split('\n')[1] ?? chunk : chunk;
    if (/<mark>/.test(chunk)) continue;
    totals.sections += 1;
    const title = (json ? /"title": "((?:[^"\\]|\\.)*)"/ : /title: '((?:[^'\\]|\\.)*)'/).exec(chunk)?.[1] ?? '';
    const pRe = json
      ? /"k": "p", "x": "((?:[^"\\]|\\.)*)"/g
      : /\{ k: 'p',(?: lede: 1,)? x: '((?:[^'\\]|\\.)*)'/g;
    const tRe = json ? /"k": "term", "name": "(?:[^"\\]|\\.)*", "def": "((?:[^"\\]|\\.)*)"/g : /\{ k: 'term', name: '(?:[^'\\]|\\.)*', def: '((?:[^'\\]|\\.)*)'/g;
    const reveal = json ? chunk.indexOf('"k": "reveal"') : -1;
    const cands = [];
    let m, k = 0;
    for (const rx of [pRe, tRe]) {
      while ((m = rx.exec(chunk))) {
        const lit = m[1];
        if (BOILER.test(lit)) continue;
        const at = m.index + m[0].lastIndexOf(lit);
        let bonus = rx === tRe ? 3 : Math.max(0, 3 - k);
        if (!json && chunk[chunk.lastIndexOf('\n', m.index) + 1] !== ' ') bonus += 0;
        if (json && reveal >= 0 && m.index > reveal) bonus += 6;
        if (!json && /^ {8}\{/.test(chunk.slice(chunk.lastIndexOf('\n', m.index) + 1, m.index + 9))) bonus += 2;
        const b = best(lit, bonus);
        if (b) cands.push({ at, lit, b });
        if (rx === pRe) k += 1;
      }
    }
    if (!cands.length && !json) {
      // last resort: a bullet of a list (rules, steps) that reads as a whole statement
      const uRe = /\{ k: .ul., (?:ol: 1, )?items: \[((?:\n?[^\]]*?))\] \}/g;
      let um;
      while ((um = uRe.exec(chunk))) {
        const base = um.index + um[0].indexOf(um[1]);
        for (const im of um[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)) {
          const b = best(im[1], 0);
          if (b) cands.push({ at: base + im.index + 1, lit: im[1], b });
        }
      }
    }
    if (!cands.length) { totals.left += 1; left.push(`${f} · ${title}`); continue; }
    cands.sort((x, y) => y.b[2] - x.b[2] || x.at - y.at);
    const { at, lit, b: [a, e] } = cands[0];
    chunk = chunk.slice(0, at + a) + `<mark>${lit.slice(a, e)}</mark>` + chunk.slice(at + e);
    chunks[c] = chunk;
    totals.marked += 1;
    n += 1;
    if (list) out.push(`${f} · ${title}\n    ${visible(lit.slice(a, e)).slice(0, 230)}`);
  }
  let result = chunks.join('');
  if (crlf) result = result.replace(/\n/g, '\r\n');
  if (apply && n) fs.writeFileSync(file, result);
}
if (list) console.log(out.join('\n'));
fs.writeFileSync(process.env.TEMP + '/w/left.txt', left.join('\n'));
console.log(JSON.stringify(totals));
