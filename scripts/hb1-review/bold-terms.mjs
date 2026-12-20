// Bold the key terms of HB1 paragraphs that still have no bold (owner, 2026-12-20: "bold the key terms in the
// remaining HB1 paragraphs"). A term is a phrase this course already bolds somewhere else: bold in the same lesson,
// or bold in at least three lessons. Only <b> tags are added. Up to 2 terms per paragraph (1 when it is short),
// each term once, longer and more used terms first. node scripts/hb1-review/bold-terms.mjs [--apply] [--list] [--vocab]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const SKIP = /^(abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures)\.ts$/;
const MATH = /^(algebra|stats)-/;
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const showVocab = process.argv.includes('--vocab');
const STOP = new Set('the and for with from that this these those what when where which note shows show look check example examples clinical because first second third step steps yes not why how all one two three four five six seven eight nine ten true false answer answers each both only more most less many some any also see use used using key main type types name names rule rules'.split(' '));
const GENERIC = new Set('continuous normal time equal linear elimination range change integral positive negative equilibrium proper intersection parallel neither down right left multiply every reverse before after labels shape colour size surface base distinguish identify define classify describe list random absent primary secondary tertiary intermediate simple compound mixed rare temperature organ tissue cells cell matrix muscle median lateral repair rapid slow high low large small thick thin long short single double outer inner upper lower front back above below inside outside early late first last rising falling increase decrease inactive reversible somatic fibrous microscopic substrate product enzyme several higher peripheral central start forward block position stored number parietal visceral anterior posterior proximal distal superior inferior medial deep superficial many few both other another compare complex group'.split(' '));
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.ts') && !SKIP.test(f)).sort();
const text = {};
for (const f of files) text[f] = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\r\n/g, '\n');

const clean = (t) => t.replace(/&[a-z]+;/g, ' ').trim();
const per = {}; // file -> Map(term lower -> count)
const lessonsHaving = new Map(); // term -> Set(files)
for (const f of files) {
  per[f] = new Map();
  for (const m of text[f].matchAll(/<b>([^<>]{3,40})<\/b>/g)) {
    let t = clean(m[1]).replace(/[:.,;]+$/, '');
    const low = t.toLowerCase();
    const words = low.split(/\s+/);
    if (!/^[a-z][a-z0-9’'\- ()/]*$/i.test(t) || words.length > 4 || t.length < 5 || (words.length === 1 && GENERIC.has(low)) || words[0] === 'organ' && words.length > 1 && /or/.test(low) || words.every((w) => STOP.has(w)) || STOP.has(low)) continue;
    if (/[()]/.test(t) && !/\)$/.test(t)) continue;
    per[f].set(low, (per[f].get(low) ?? 0) + 1);
    if (!lessonsHaving.has(low)) lessonsHaving.set(low, new Set());
    lessonsHaving.get(low).add(f);
  }
}
if (showVocab) {
  const g = [...lessonsHaving].filter(([, s]) => s.size >= 3).map(([t, s]) => `${t}(${s.size})`);
  console.log(g.length, g.slice(0, 120).join(' | '));
  process.exit(0);
}
const vocabFor = (f) => {
  const out = new Map();
  for (const [t, n] of per[f]) out.set(t, n * 2 + 2);
  for (const [t, s] of lessonsHaving) if (s.size >= 3 && !out.has(t)) out.set(t, 1);
  return out;
};
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const skipPara = /Atlas:<\/i>|^Check\b|Check this|If you know|report it|Unlabelled on the slide|Note on this|<term|<frac|<n>|<d>/;

function boldTerms(raw, vocab) {
  if (/<b>/.test(raw) || skipPara.test(raw)) return null;
  const vis = raw.replace(/<[^>]+>/g, '');
  if (vis.length < 30 || /\\[^'"]/.test(raw)) return null;
  const max = vis.length < 90 ? 1 : 2;
  const toks = raw.split(/(<[^>]+>)/).filter((s) => s !== '');
  // positions of bold-able text tokens (not inside sub/sup)
  let skipDepth = 0;
  const ok = toks.map((t) => {
    if (/^<(sub|sup)>$/.test(t)) skipDepth++;
    else if (/^<\/(sub|sup)>$/.test(t)) skipDepth--;
    return !t.startsWith('<') && skipDepth === 0;
  });
  const found = [];
  const sorted = [...vocab].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length);
  for (const [term, score] of sorted) {
    const re = new RegExp(`(?<![\\w’-])(${esc(term)})(?![\\w’-])`, 'i');
    for (let i = 0; i < toks.length; i++) {
      if (!ok[i]) continue;
      const m = re.exec(toks[i]);
      if (!m) continue;
      // not inside another already chosen span
      if (found.some((x) => x.i === i && m.index < x.end && m.index + m[1].length > x.start)) continue;
      found.push({ i, start: m.index, end: m.index + m[1].length, score });
      break;
    }
    if (found.length >= max) break;
  }
  if (!found.length) return null;
  found.sort((a, b) => b.i - a.i || b.start - a.start);
  for (const x of found) toks[x.i] = toks[x.i].slice(0, x.start) + '<b>' + toks[x.i].slice(x.start, x.end) + '</b>' + toks[x.i].slice(x.end);
  return toks.join('');
}

const totals = { checked: 0, bolded: 0 };
const log = [];
for (const f of files) {
  if (MATH.test(f)) continue;
  const vocab = vocabFor(f);
  const re = /(\{ ?(?:"k": "p"|k: 'p'), (?:lede: 1, |"lede": 1, )?"?x"?: )(['"])((?:\\.|(?!\2)[^\\])*)\2/g;
  let changed = false;
  const next = text[f].replace(re, (all, pre, q, body) => {
    totals.checked++;
    const r = boldTerms(body, vocab);
    if (!r || r.replace(/<[^>]+>/g, '') !== body.replace(/<[^>]+>/g, '')) return all;
    totals.bolded++;
    changed = true;
    if (list) log.push(`${f}: ${r.replace(/<(?!\/?b>)[^>]+>/g, '').slice(0, 170)}`);
    return pre + q + r + q;
  });
  if (apply && changed) {
    const orig = fs.readFileSync(path.join(DIR, f), 'utf8');
    fs.writeFileSync(path.join(DIR, f), orig.includes('\r\n') ? next.replace(/\n/g, '\r\n') : next);
  }
}
if (list) console.log(log.join('\n'));
console.log(JSON.stringify(totals));
