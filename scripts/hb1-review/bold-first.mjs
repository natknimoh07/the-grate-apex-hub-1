// Last bold pass for HB1 paragraphs that still have none (owner, 2026-12-20: "bold the first term in those short
// lines too"): the first noun phrase of the paragraph (after any <mark>) is bolded. It runs up to the first comma,
// semicolon, bracket, verb or preposition, at most 4 words; "and" only continues a one-word start ("Dorsal and deep
// arteries"). Only <b> tags are added. node scripts/hb1-review/bold-first.mjs [--apply] [--list]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const SKIP = /^(abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures)\.ts$/;
const MATH = /^(algebra|stats)-/;
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const STOPW = '(?:with|of|in|on|at|by|from|for|to|over|under|round|around|between|among|inside|outside|beside|below|above|across|into|onto|through|along|near|lined|surrounded|shown|seen|labelled|marked|filled|made|formed|covered|found|made|is|are|was|were|has|have|had|can|may|must|will|do|does|did|form|forms|lie|lies|sit|sits|show|shows|make|makes|give|gives|fill|fills|run|runs|stain|stains|look|looks|contain|contains|carry|carries|keep|keeps|take|takes|become|becomes|cover|covers|line|lines|supply|supplies|rise|rises|fall|falls|pass|passes|enter|enters|leave|leaves|reach|reaches|join|joins|link|links|bind|binds|release|releases|stop|stops|start|starts|begin|begins|end|ends|use|uses|need|needs|help|helps|cause|causes|lead|leads|stabilise|stabilises|resist|resists|decide|decides|name|names|mark|marks|point|points|hold|holds|drive|drives|push|pushes|pull|pulls|open|opens|close|closes|flatten|flattens|surround|surrounds|attach|attaches|anchor|anchors|degenerate|degenerates|mature|matures|rupture|ruptures|appear|appears|differ|differs|rely|relies|depend|depends|that|which|where|when|while|because|so|then|but|or)';
const GENERIC = new Set('the this that these those it they there here some many most all each both several few more less other another same first second third last next only also not no one two three four five six seven eight nine ten high low large small thick thin long short single double outer inner upper lower front back early late increase decrease normal rapid slow tall pale dark light heavy thin flat round'.split(' '));
const skipPara = /Atlas:<\/i>|^Check\b|Check this|If you know|report it|Unlabelled on the slide|Note on this|<term|<frac|<n>|<d>|<sub>|<sup>/;
const lead = /^((?:<mark>|<i>)?)((?:The |A |An )?)/;

const DETERM = new Set('lists rings change pictures power bodies transverse slide surface thickness broad plate plates labels letters example number slides people response stored joined stability answer serial layers layer cells cell tissue tissues organ organs structure structures feature features region regions part parts type types form forms group groups level levels stage stages phase phases there which where these those their about would could should other between because through during before after while under over into onto upon within without against among around inside outside below above across along'.split(' '));
const wordCount = new Map();
for (const f of fs.readdirSync(DIR).filter((n) => n.endsWith('.ts') && !SKIP.test(n))) {
  const src = fs.readFileSync(path.join(DIR, f), 'utf8');
  for (const m of src.matchAll(/<b>([^<>]{3,40})<\/b>/g)) {
    const ws = m[1].toLowerCase().split(/[^a-zA-Zµ’'-]+/).filter(Boolean);
    for (const w of [ws[ws.length - 1]]) {
      if (!w) continue;
      if (w.length < 5 || GENERIC.has(w) || DETERM.has(w) || new RegExp('^' + STOPW + '$').test(w) || /ing$|ly$|(ar|al|ic|ous|ed|ive|ary|ory)$/.test(w)) continue;
      wordCount.set(w, (wordCount.get(w) ?? 0) + 1);
    }
  }
}
const vocab = new Set([...wordCount].filter(([, n]) => n >= 2).map(([w]) => w));

function firstTerm(raw) {
  if (/<b>/.test(raw) || skipPara.test(raw)) return null;
  const vis = raw.replace(/<[^>]+>/g, '');
  if (vis.length < 30 || /\\[^'"]/.test(raw)) return null;
  const toks = raw.split(/(<[^>]+>)/).filter((s) => s !== '');
  for (let i = 0; i < toks.length; i++) {
    if (toks[i].startsWith('<')) continue;
    const re = /(?<![\w’-])([A-Za-zµ][A-Za-zµ’'-]{4,})(?![\w’-])/g;
    let m;
    while ((m = re.exec(toks[i]))) {
      if (!vocab.has(m[1].toLowerCase())) continue;
      toks[i] = toks[i].slice(0, m.index) + '<b>' + m[1] + '</b>' + toks[i].slice(m.index + m[1].length);
      return toks.join('');
    }
  }
  return null;
}

const totals = { checked: 0, bolded: 0 };
const log = [];
for (const f of fs.readdirSync(DIR).sort()) {
  if (!f.endsWith('.ts') || SKIP.test(f) || MATH.test(f)) continue;
  const file = path.join(DIR, f);
  const orig = fs.readFileSync(file, 'utf8');
  const crlf = orig.includes('\r\n');
  const text = orig.replace(/\r\n/g, '\n');
  const re = /(\{ ?(?:"k": "p"|k: 'p'), (?:lede: 1, |"lede": 1, )?"?x"?: )(['"])((?:\\.|(?!\2)[^\\])*)\2/g;
  let changed = false;
  const next = text.replace(re, (all, pre, q, body) => {
    totals.checked++;
    const r = firstTerm(body);
    if (!r || r.replace(/<[^>]+>/g, '') !== body.replace(/<[^>]+>/g, '')) return all;
    totals.bolded++;
    changed = true;
    if (list) log.push(`${f}: ${r.replace(/<(?!\/?b>)[^>]+>/g, '').slice(0, 150)}`);
    return pre + q + r + q;
  });
  if (apply && changed) fs.writeFileSync(file, crlf ? next.replace(/\n/g, '\r\n') : next);
}
if (list) console.log(log.join('\n'));
console.log(JSON.stringify(totals));
