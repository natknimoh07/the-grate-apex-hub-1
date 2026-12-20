// Bold key terms in the HB1 paragraphs that have none (owner, 2026-12-20: "bold, italics, paragraphs,
// numberings and bullets all without changing content"). Only <b> tags are added, no word changes:
//  1. a leading "Label:" (up to 30 characters) is bolded;
//  2. otherwise the subject of the first sentence (the words before its first verb, no pronouns);
//  3. figures with units (60 mmHg, 7–10 days, 80%) are bolded when still nothing is.
// node scripts/hb1-review/bold-gaps.mjs [--apply] [--list]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const SKIP = /^(abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures)\.ts$/;
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const MATH = /^(algebra|stats)-/;
const VERBS = '(?:is|are|was|were|has|have|had|forms?|lines|line|covers?|keeps?|shows?|carries|carry|contains?|sits?|lies|lie|fills?|makes?|gives?|allows?|lets?|supports?|surrounds?|looks?|appears?|runs?|means|consists?|serves?|stores?|produces?|releases?|secretes?|can|may|must|does|do|needs?|lacks?|joins?|attach(?:es)?|links?|projects?|builds?|absorbs?|resists?|protects?|opens?|extends?|begins?|ends?|stains?|depends?|controls?|determines?|regulates?|converts?|breaks?|binds?|transports?|moves?|travels?|enters?|leaves?|becomes?|changes?|grows?|divides?|produces?|reduces?|increases?|decreases?|lowers?|raises?|causes?|leads?|gives|occurs?|happens?|uses?|takes?|passes|pass|holds?|splits?|measures?|ranges?|averages?|weighs?|exceeds?|equals?|rises?|falls?|drops?|reaches|reach|accounts?|represents?|describes?|explains?|combines?|resembles?|differs?|plays?|works?|acts?|helps?|stops?|starts?|prevents?|supplies|supply|drains?|receives?|sends?|detects?|senses?|responds?|triggers?|activates?|inhibits?|stimulates?|synthesises?|digests?|removes?|clears?|filters?|digest|contracts?|relaxes?|shortens?|lengthens?|pumps?|opens|closes?|crosses|cross|enclose[sd]?|encloses|wraps?|attaches|anchors?|sheds?|lacks|includes?|comprises?|makes up)';
const STRONG = /^((?:The |A |An )?)([A-Za-z][A-Za-z0-9’'\- ()/]{2,44}?) (?=(?:is|are|was|were|has|have|can|may|must|does|do|means|consists?|forms?|lines|shows?|contains?|lets|allows|explains?|leaves|makes?)\b)/;
const SUBJ = new RegExp(`^((?:The |A |An )?)([A-Za-z][A-Za-z0-9’'\\- ()/]{2,44}?) (?=${VERBS}\\b)`);
const PRONOUN = /^(almost|knowing|two|three|suzanne|darko|the same|the lecture|the deck|run the|every|being|not every|the slide|the slides|from the|a micrograph|an experiment|on|in|at|with|from|by|for|to|as|the panel|the cell is|it|this|that|these|those|they|each|both|its|their|there|here|we|you|one|some|most|many|all|when|if|because|so|then|once|after|before|while|where|which|who|what|how|why|note|check|slide)\b/i;
const UNIT = /(?<![\w.])(\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?\s?(?:%|mmHg|mmol\/L|mmol|mL|ml|L|mm|cm|µm|μm|nm|kg|mg|g|days?|weeks?|hours?|minutes?|seconds?|years?|months?|kJ\/mol|kJ|kcal|°C|mV|Hz|bpm|ATP|NADH|FADH₂))(?![\w])/g;

function splitTags(raw) { return raw.split(/(<[^>]+>)/).filter((s) => s !== ''); }
const vis = (s) => s.replace(/<[^>]+>/g, '');

function boldIt(raw) {
  if (/<b>|<term|<frac|<n>|<d>/.test(raw)) return null;
  const v = vis(raw);
  if (curMath && /[=→∈⊂∪∩≈]|&[lg]t;|\^/.test(raw)) return null;
  if (v.length < 60 || /Check this|Check:|Note on this|report it|If you know|\\[^'"]/.test(raw)) return null;
  const toks = splitTags(raw);
  // first text token
  const ti = toks.findIndex((t) => !t.startsWith('<'));
  if (ti < 0) return null;
  const first = toks[ti];
  // 1. Label:
  let m = /^([A-Z][A-Za-z0-9’'\- ()/]{1,28}:)(?=\s)/.exec(first);
  if (m && !/\d$/.test(m[1].slice(0, -1)) && !PRONOUN.test(m[1]) && m[1].split(/\s+/).length <= 4) {
    toks[ti] = `<b>${m[1]}</b>` + first.slice(m[1].length);
    return toks.join('');
  }
  // 2. subject of the first sentence
  m = STRONG.exec(first) ?? SUBJ.exec(first);
  if (m && !STRONG.test(first) && m[2].trim().split(/\s+/).length < 2) m = null;
  if (m) {
    const art = m[1];
    const subj = m[2];
    const words = subj.trim().split(/\s+/);
    const ok = !PRONOUN.test(subj) && words.length <= 4 && !/[,;:]/.test(subj) && !/^[a-z]/.test(subj) && !/\b(and|or|of the|in the)\s*$/.test(subj) && subj.length >= 3;
    if (ok && !/^(The|A|An)$/.test(subj)) {
      toks[ti] = art + `<b>${subj}</b>` + first.slice(art.length + subj.length);
      return toks.join('');
    }
  }
  // 3. figures with units
  let n = 0;
  const done = toks.map((t) => (t.startsWith('<') || n >= 3 ? t : t.replace(UNIT, (x) => { n++; return n > 3 ? x : `<b>${x}</b>`; })));
  if (n > 0) return done.join('');
  return null;
}

let curMath = false;
const totals = { checked: 0, bolded: 0 };
const log = [];
for (const f of fs.readdirSync(DIR).sort()) {
  if (!f.endsWith('.ts') || SKIP.test(f) ) continue;
  const file = path.join(DIR, f);
  curMath = MATH.test(f);
  let text = fs.readFileSync(file, 'utf8');
  const crlf = text.includes('\r\n');
  if (crlf) text = text.replace(/\r\n/g, '\n');
  let changed = false;
  const re = /(\{ ?(?:"k": "p"|k: 'p'), (?:lede: 1, |"lede": 1, )?"?x"?: )(['"])((?:\\.|(?!\2)[^\\])*)\2/g;
  const next = text.replace(re, (all, pre, q, body) => {
    totals.checked++;
    const r = boldIt(body);
    if (!r || vis(r) !== vis(body)) return all;
    totals.bolded++;
    changed = true;
    if (list) log.push(`${f}: ${vis(body).slice(0, 60)} ⇒ ${r.match(/<b>.*?<\/b>/g).join(' ')}`);
    return pre + q + r + q;
  });
  if (apply && changed) fs.writeFileSync(file, crlf ? next.replace(/\n/g, '\r\n') : next);
}
if (list) console.log(log.join('\n'));
console.log(JSON.stringify(totals));
