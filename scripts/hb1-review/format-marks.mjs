// Gives every HB1 lesson (not the picture-atlas pages) the same reading marks as the HB2 Physiology,
// Cardiovascular and GIT lessons (owner, 2026-12-19): one ==highlighted== line to remember per section
// (<mark>), italic contrasts (<i>not</i>) and numbered lists for steps (`ol: 1`). Bold and bullets were
// already there. Written straight into the lesson files; no word of a lesson changes.
//   node scripts/hb1-review/format-marks.mjs            report only
//   node scripts/hb1-review/format-marks.mjs --apply    write the files
//   add --list to print every chosen line
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const SKIP = /^(abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures|anatomy-reading-micrographs|anatomy-atlas-.*)\.ts$/;
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');

const visible = (s) => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, 'x');
const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bviz|\bsp|\bspp|\bet al|\bpp|\bp|\bapprox|\bMr|\bMrs)\.$/;

/** Splits a literal (with tags) into sentences without breaking abbreviations. */
function sentences(raw) {
  const parts = [];
  let start = 0;
  const re = /([.!?])(<\/[a-z]+>)*\s+(?=[A-Z<“‘(])/g;
  let m;
  while ((m = re.exec(raw))) {
    const end = m.index + m[0].length;
    const before = raw.slice(start, m.index + 1);
    if (ABBREV.test(visible(before))) continue;
    parts.push([start, m.index + m[0].replace(/\s+$/, "").length]);
    start = end;
  }
  parts.push([start, raw.length]);
  return parts;
}

const balanced = (s) => ['b', 'i', 'sub', 'sup', 'mark'].every((t) => (s.match(new RegExp(`<${t}>`, 'g')) || []).length === (s.match(new RegExp(`</${t}>`, 'g')) || []).length)
  && !/<(frac|term|n|d)\b/.test(s);

const DEFINES = /\b(is|are|means|mean|refers|called|defined|known as|consists|occurs|happens|equals)\b|=|⇔|→/;
const AVOID_START = /^(For example|Example|E\.g\.|Note|Slide|Deck|See |Check|Tip|Remember to|Try|Practice|Quick|Learning)/i;

/** Best sentence to highlight in a paragraph literal: [start, end, score] or null. */
function bestSentence(raw, bonus) {
  let best = null;
  const ss = sentences(raw);
  ss.forEach(([a, b], idx) => {
    const s = raw.slice(a, b);
    const v = visible(s).trim();
    if (v.length < 45 || v.length > 210 || /[:;,]$/.test(v) || /past question/i.test(v)) return;
    if (!/<b>/.test(s) || !balanced(s) || /\?/.test(v) || AVOID_START.test(v)) return;
    if (/\b(slide|deck|check this|owner)\b/i.test(v)) return;
    if (/<mark>/.test(s)) return;
    let score = bonus + (idx === 0 ? 2 : 0);
    if (DEFINES.test(v)) score += 3;
    score += Math.min(3, (s.match(/<b>/g) || []).length);
    if (v.length < 70) score -= 1;
    if (/^(That|It|This|These|They|Those|Each|Both|Its|Their)\b/.test(v)) score -= 2;
    if (!best || score > best[2]) best = [a, b, score];
  });
  return best;
}

/** italic contrast: "is <b>not</b>"-style plain "not" in a sentence that also says but/whereas/rather. */
const NEG = /\b(is|are|does|do|did|can|cannot|could|was|were|will|has|have|must|should|may)\s+not\b/;
function italicise(raw) {
  if (/<mark>/.test(raw)) { /* fine */ }
  const ss = sentences(raw);
  for (const [a, b] of ss) {
    const s = raw.slice(a, b);
    const v = visible(s);
    if (!/\b(but|whereas|rather|instead|while|unlike)\b|;/.test(v)) continue;
    // "not" outside any tag pair
    const re = new RegExp(NEG.source, 'g');
    let m;
    while ((m = re.exec(s))) {
      const pos = a + m.index + m[0].length - 3;
      const before = raw.slice(0, pos);
      const open = (t) => (before.match(new RegExp(`<${t}>`, 'g')) || []).length - (before.match(new RegExp(`</${t}>`, 'g')) || []).length;
      if (open('b') || open('i') || open('sub') || open('sup')) continue;
      if (raw.slice(pos - 3, pos).includes('<')) continue;
      return raw.slice(0, pos) + '<i>not</i>' + raw.slice(pos + 3);
    }
  }
  return null;
}

const NOT_STEPS = new Set(["biochemistry-metabolism.ts|How pathways are organised","commskills-sentence.ts|Imperative, exclamatory, and form vs function","compapp-ppt-show.ts|Printing slides"]);
const ORDER_CUE = /\b(steps?|stages?|phases?|sequence|in order|order of|procedure|process|how to|method|pathway|cycle|then)\b/i;
const ORDINAL = /^(?:<b>)?(?:\d+[.)]|step \d+|first\b|second\b|third\b|next\b|then\b|finally\b|last\b)/i;

let totals = { files: 0, sections: 0, marked: 0, italics: 0, ols: 0 };
const out = [];
for (const f of fs.readdirSync(DIR).sort()) {
  if (!f.endsWith('.ts') || SKIP.test(f)) continue;
  const file = path.join(DIR, f);
  let text = fs.readFileSync(file, 'utf8');
  const crlf = text.includes('\r\n');
  if (crlf) text = text.replace(/\r\n/g, '\n');
  const starts = [...text.matchAll(/\n      id: '/g)].map((m) => m.index);
  if (!starts.length) continue;
  totals.files += 1;
  const chunks = [];
  let prev = 0;
  for (const s of starts) { chunks.push(text.slice(prev, s)); prev = s; }
  chunks.push(text.slice(prev));
  let fileMarks = 0, fileIt = 0, fileOl = 0;
  for (let c = 1; c < chunks.length; c++) {
    totals.sections += 1;
    let chunk = chunks[c];
    const title = /title: '((?:[^'\\]|\\.)*)'/.exec(chunk)?.[1] ?? '';
    // 1. the line to remember: best sentence among the first top-level paragraphs and term definitions
    const cands = [];
    const pre = /^        \{ k: 'p',(?: lede: 1,)? x: '((?:[^'\\]|\\.)*)'/gm;
    let m, n = 0;
    while ((m = pre.exec(chunk))) {
      const b = bestSentence(m[1], Math.max(0, 2 - n));
      n += 1;
      if (b) cands.push({ at: m.index + m[0].indexOf("x: '") + 4, lit: m[1], b });
      if (n >= 4) break;
    }
    const tre = /^        \{ k: 'term', name: '(?:[^'\\]|\\.)*', def: '((?:[^'\\]|\\.)*)'/gm;
    while ((m = tre.exec(chunk))) {
      const b = bestSentence(m[1], 3);
      if (b) cands.push({ at: m.index + m[0].indexOf("def: '") + 6, lit: m[1], b });
    }
    if (cands.length) {
      cands.sort((x, y) => y.b[2] - x.b[2] || x.at - y.at);
      const { at, lit, b } = cands[0];
      const [a, e] = b;
      const sentence = lit.slice(a, e);
      const wrapped = `<mark>${sentence}</mark>`;
      chunk = chunk.slice(0, at + a) + wrapped + chunk.slice(at + e);
      fileMarks += 1;
      if (list) out.push(`${f} · ${title}\n    ${visible(sentence).slice(0, 230)}`);
    }
    // 2. italic contrast (one per section, in a paragraph not already holding the highlight's line)
    const pre2 = /^        \{ k: 'p',(?: lede: 1,)? x: '((?:[^'\\]|\\.)*)'/gm;
    while ((m = pre2.exec(chunk))) {
      const r = italicise(m[1]);
      if (r) {
        const at = m.index + m[0].indexOf("x: '") + 4;
        chunk = chunk.slice(0, at) + r + chunk.slice(at + m[1].length);
        fileIt += 1;
        if (list) out.push(`IT ${f} · ${title}
    ${visible(r.slice(r.indexOf("<i>not</i>") - 70, r.indexOf("<i>not</i>") + 60))}`);
        break;
      }
    }
    // 3. numbered lists: a ul whose items read as steps
    chunk = chunk.replace(/\{ k: 'ul', items: \[((?:\n?[^\]]*?))\] \}/g, (all, body, off) => {
      const items = [...body.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((x) => x[1]);
      if (items.length < 3 || items.length > 10 || NOT_STEPS.has(f + "|" + title)) return all;
      const before = chunk.slice(0, off);
      const strs = [...before.matchAll(/(?:x|title): '((?:[^'\\]|\\.)*)'/g)];
      const lead = visible(strs.length ? strs[strs.length - 1][1] : '');
      const ordinal = items.filter((i) => ORDINAL.test(i.trim())).length;
      const cue = /\b(steps?|stages?|in order|sequence|procedure|follow these)\b/i.test(lead) && !/\b(trial|worked|example|exercise)/i.test(lead) && lead.length < 260;
      if (ordinal >= Math.ceil(items.length * 0.6) || cue) {
        fileOl += 1;
        let b2 = body;
        if (ordinal >= Math.ceil(items.length * 0.6)) {
          b2 = body.replace(/'((?:\\.|[^'\\])*)'/g, (x, s) => `'${s.replace(/^(<b>)?(?:\d+[.)]|step \d+[.:]?)\s*/i, '$1').replace(/^(<b>)?\s*/, '$1')}'`);
        }
        if (list) out.push(`OL ${f} · ${title}\n    ${items.map((i) => visible(i).slice(0, 50)).join(' | ')}`);
        return all.replace("{ k: 'ul', items:", "{ k: 'ul', ol: 1, items:").replace(body, b2);
      }
      return all;
    });
    chunks[c] = chunk;
  }
  totals.marked += fileMarks; totals.italics += fileIt; totals.ols += fileOl;
  let result = chunks.join('');
  if (crlf) result = result.replace(/\n/g, '\r\n');
  if (apply) fs.writeFileSync(file, result);
}
if (list) console.log(out.join('\n'));
console.log(JSON.stringify(totals));
