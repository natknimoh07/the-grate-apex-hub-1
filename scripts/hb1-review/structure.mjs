// Structure for the HB1 lesson text (owner, 2026-12-20: "bold, italics, paragraphs, numberings and bullets all
// without changing content"): a paragraph whose sentence lists its parts (a colon, then semicolons or a series
// of "the …" phrases) becomes an intro line and a bulleted list; "(1) … (2) … (3) …" becomes a numbered list;
// a long paragraph is split in two at a sentence boundary. Only list lead-ins ("(1)", ";", a leading "and")
// are dropped. Written into the lesson files. node scripts/hb1-review/structure.mjs [--apply] [--list]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const SKIP = process.env.BMC ? /^(?!bmc-(?!figures|pictures))/ : /^(bmc-[a-z0-9-]+|abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures|anatomy-reading-micrographs|anatomy-atlas-.*)\.ts$/;
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const vis = (s) => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, 'x');
const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bet al|\bpp)\.$/;
const balanced = (s) => ['b', 'i', 'sub', 'sup', 'mark'].every((t) => (s.match(new RegExp(`<${t}>`, 'g')) || []).length === (s.match(new RegExp(`</${t}>`, 'g')) || []).length) && !/<(frac|term|n|d)\b/.test(s);

function spans(text) {
  const out = [];
  let start = 0;
  const re = /([.!?])((?:<\/[a-z]+>)*)(\s+)(?=[A-Z“"(<])/g;
  let m;
  while ((m = re.exec(text))) {
    if (ABBREV.test(vis(text.slice(start, m.index + 1)))) continue;
    out.push([start, m.index + 1 + m[2].length]);
    start = m.index + m[0].length;
  }
  out.push([start, text.length]);
  return out;
}

function splitSemis(text) {
  const parts = [];
  let depth = 0, quote = false, tag = false, from = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '<') tag = true;
    else if (c === '>') tag = false;
    else if (tag) continue;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
    else if (c === '“') quote = true;
    else if (c === '”') quote = false;
    else if (c === ';' && depth === 0 && !quote && !/&[a-z#0-9]+$/i.test(text.slice(Math.max(0, i - 8), i))) { parts.push(text.slice(from, i)); from = i + 1; }
  }
  parts.push(text.slice(from));
  return parts.map((s) => s.trim()).filter(Boolean);
}

const cap = (s) => s.replace(/^((?:<[^>]+>)*)([a-z])(?![A-Za-z]*[A-Z0-9₀-₉])/, (m, a, b) => a + b.toUpperCase());

/** One sentence "Intro: a; b; and c." → { intro, items }, or null. */
function bulletSentence(s) {
  if (s.includes('<mark>') || s.length > 900) return null;
  const ci = s.search(/:\s/);
  if (ci < 12) return null;
  const intro = s.slice(0, ci + 1);
  if (!balanced(intro) || /\b\d$/.test(vis(s.slice(0, ci)))) return null;
  let items = splitSemis(s.slice(ci + 1));
  if (items.length < 3) {
    const body = s.slice(ci + 1).trim().replace(/\.$/, '');
    const pieces = body.split(/,\s+(?:and\s+)?|\s+and\s+(?=(?:the|a|an)\s)/).map((x) => x.trim()).filter(Boolean);
    if (pieces.length >= 3 && pieces.length <= 8 && pieces.every((x) => /^(?:<b>)?(the|a|an|its|their|two|three|four)\b/i.test(x) && vis(x).length <= 90 && vis(x).length >= 8)) {
      pieces[pieces.length - 1] += '.';
      items = pieces;
      if (!items.every(balanced)) return null;
      return { intro, items: items.map(cap), ordered: false };
    }
    return null;
  }
  if (items.length > 8 || items.some((i) => vis(i).length < 14) || !items.every(balanced)) return null;
  items[items.length - 1] = items[items.length - 1].replace(/^(and|or)\s+/i, '');
  return { intro, items: items.map(cap), ordered: false };
}

/** "…: (1) a, (2) b and (3) c." → numbered list. */
function enumSentence(s) {
  if (s.includes('<mark>')) return null;
  const re = /\((?:(\d)|([a-e]))\)\s/g;
  const marks = [];
  let m;
  while ((m = re.exec(s))) marks.push({ at: m.index, end: m.index + m[0].length, key: m[1] ?? m[2] });
  if (marks.length < 3) return null;
  const seq = marks.every((x, i) => x.key === (/\d/.test(marks[0].key) ? String(i + 1) : String.fromCharCode(97 + i))) && (marks[0].key === '1' || marks[0].key === 'a');
  if (!seq) return null;
  const intro = s.slice(0, marks[0].at).trim().replace(/[,;]$/, ':').replace(/([^:])$/, '$1:');
  const items = marks.map((x, i) => s.slice(x.end, i + 1 < marks.length ? marks[i + 1].at : s.length).trim().replace(/[,;]?\s*(and|or)?$/i, '').replace(/[,;]$/, ''));
  items[items.length - 1] = s.slice(marks[marks.length - 1].end).trim().replace(/^(and|or)\s+/i, '');
  if (vis(intro).length < 8 || items.some((i) => vis(i).length < 4) || !balanced(intro) || !items.every(balanced)) return null;
  return { intro, items: items.map(cap), ordered: true };
}

/** A whole paragraph that is one sentence of semicolon clauses (no colon): every clause becomes a bullet. */
function semiParagraph(x) {
  if (x.includes('<mark>') || /:\s/.test(vis(x)) || spans(x).length !== 1 || vis(x).length > 700) return null;
  const items = splitSemis(x);
  if (items.length < 3 || items.length > 6 || items.some((i) => vis(i).length < 20) || !items.every(balanced)) return null;
  items[items.length - 1] = items[items.length - 1].replace(/^(and|or)\s+/i, '');
  return { intro: '', items: items.map(cap), ordered: false };
}

/** One sentence of three or more semicolon clauses (no colon): every clause becomes a bullet. */
function semiSentence(s) {
  if (s.includes('<mark>') || /:\s/.test(vis(s)) || vis(s).length > 800 || /^behavioural-biological/.test(curFile)) return null;
  const items = splitSemis(s);
  if (/^(algebra-|stats-)/.test(curFile) && items.some((i) => !/^[A-Z][a-z]{2,}/.test(i) || /[=→∈⊂∪∩≈<>]|&[lg]t;/.test(vis(i)))) return null;
  if (items.some((i) => (i.match(/“/g) || []).length !== (i.match(/”/g) || []).length)) return null;
  if (items.length < 3 || items.length > 8 || items.some((i) => vis(i).length < 14) || !items.every(balanced)) return null;
  items[items.length - 1] = items[items.length - 1].replace(/^(and|or)\s+/i, '');
  if (items.every((i) => /^\(\d\)\s/.test(i))) return { intro: '', items: items.map((i) => cap(i.replace(/^\(\d\)\s+/, ''))), ordered: true, semi: true };
  return { intro: '', items: items.map(cap), ordered: false, semi: true };
}

/** Three or more consecutive "Label: text." sentences: one bullet each, the label in bold. */
function labelParagraph(x) {
  if (x.includes('<mark>')) return null;
  const ss = spans(x).map(([a, b]) => x.slice(a, b));
  const isLabel = (s) => /^[A-Z][A-Za-z’ ,\/-]{2,38}:\s/.test(s) && balanced(s);
  let i = 0;
  while (i < ss.length && !isLabel(ss[i])) i++;
  let j = i;
  while (j < ss.length && isLabel(ss[j])) j++;
  if (j - i < 3) return null;
  const items = ss.slice(i, j).map((s) => s.replace(/^([^:]+:)/, '<b>$1</b>'));
  return { before: ss.slice(0, i).join(' '), items, after: ss.slice(j).join(' ') };
}

const MATHF = /^(algebra|stats)-/;
const CONT = /^(but|and|or|which|whereas|while|because|since|as|yet|nor|although|if|when|so|that|who|whose|where|with|without|then|once|until|unless|though|not|nor)\b/i;
/** A paragraph with one semicolon joining two long clauses becomes two paragraphs (the semicolon turns into a full stop). */
function semiSplit(x) {
  if (MATHF.test(curFile) || (/<mark>|<term|<frac/.test(x) && !balanced(x))) return null;
  if (!/;/.test(x) || vis(x).length <= 300 || (vis(x).match(/;/g) || []).length !== 1) return null;
  const parts = splitSemis(x);
  if (parts.length !== 2) return null;
  const [a, b] = parts;
  if (vis(a).length < 110 || vis(b).length < 110 || CONT.test(vis(b)) || /:\s*$/.test(vis(a)) || /[.!?]$/.test(vis(a)) || !balanced(a) || !balanced(b)) return null;
  if (/\b\d$/.test(vis(a)) || /^[a-z]+\d|^[a-z]\b/.test(vis(b))) return null;
  return [a + '.', cap(b)];
}

const MARKERS = /^(However|But|Clinically|This|For example|In |Because|So |Such|These|Therefore|Together|Another|Also|Unlike|Its |Their |If |When |Once |Here|Both|Similarly|Note|Check|Remember)/;
function split(p) {
  const ss = spans(p);
  if (ss.length < 4) return null;
  const total = vis(p).length;
  let best = null, run = 0;
  for (let k = 0; k < ss.length - 1; k++) {
    run += vis(p.slice(ss[k][0], ss[k][1])).length + 1;
    if (run < 160 || total - run < 160) continue;
    if (/:$/.test(vis(p.slice(ss[k][0], ss[k][1])).trim())) continue;
    const next = vis(p.slice(ss[k + 1][0], ss[k + 1][1]));
    const score = -Math.abs(run - total / 2) + (MARKERS.test(next) ? 100 : 0);
    if (!best || score > best.score) best = { score, at: ss[k + 1][0] };
  }
  if (!best) return null;
  const a = p.slice(0, best.at).trim(), b = p.slice(best.at).trim();
  return balanced(a) && balanced(b) ? [a, b] : null;
}

let curFile = '';
const totals = { bullets: 0, numbered: 0, splits: 0, semis: 0, labels: 0 };
const log = [];
for (const f of fs.readdirSync(DIR).sort()) {
  if (!f.endsWith('.ts') || SKIP.test(f)) continue;
  const file = path.join(DIR, f);
  curFile = f;
  let text = fs.readFileSync(file, 'utf8');
  const crlf = text.includes('\r\n');
  if (crlf) text = text.replace(/\r\n/g, '\n');
  const from = text.indexOf('sections');
  const to = text.indexOf('\n  quiz:');
  if (from < 0 || to < 0) continue;
  const re = /\{ k: 'p', (lede: 1, )?x: '((?:[^'\\]|\\.)*)' \}/g;
  const body = text.slice(from, to);
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(body))) {
    const lede = m[1] ?? '';
    const x = m[2];
    const lineStart = body.lastIndexOf('\n', m.index) + 1;
    const lead = body.slice(lineStart, m.index);
    const atLineStart = /^\s*$/.test(lead);
    const sep = atLineStart ? `,\n${lead}` : ', ';
    const P = (t, l = '') => `{ k: 'p', ${l}x: '${t}' }`;
    const UL = (r) => `{ k: 'ul', ${r.ordered ? 'ol: 1, ' : ''}items: [${r.items.map((i) => `'${i}'`).join(', ')}] }`;
    let blocks = null;
    let kind = '';
    const ss = spans(x);
    for (let k = 0; k < ss.length && !blocks; k++) {
      const s = x.slice(ss[k][0], ss[k][1]);
      const r = enumSentence(s) ?? bulletSentence(s) ?? semiSentence(s);
      if (!r) continue;
      const before = x.slice(0, ss[k][0]).trim();
      const after = x.slice(ss[k][1]).trim();
      const introP = [before, r.intro].filter(Boolean).join(' ');
      if (!balanced(introP) || (after && !balanced(after))) continue;
      blocks = [...(introP ? [P(introP, lede)] : []), UL(r), ...(after ? [P(after)] : [])];
      kind = r.ordered ? 'numbered' : r.semi ? 'semis' : 'bullets';
      totals[kind] += 1;
    }
    if (!blocks) {
      const lp = labelParagraph(x);
      if (lp && !(lp.after && !balanced(lp.after)) && !(lp.before && !balanced(lp.before))) {
        blocks = [...(lp.before ? [P(lp.before, lede)] : []), UL({ items: lp.items, ordered: false }), ...(lp.after ? [P(lp.after)] : [])];
        kind = 'labels'; totals.labels = (totals.labels ?? 0) + 1;
      }
    }
    if (!blocks) {
      const sp = semiParagraph(x);
      if (sp) { blocks = [UL(sp)]; kind = 'semis'; totals.semis = (totals.semis ?? 0) + 1; }
    }
    if (!blocks) {
      const sp2 = semiSplit(x);
      if (sp2) { blocks = [P(sp2[0], lede), P(sp2[1])]; kind = 'twoclause'; totals.twoclause = (totals.twoclause ?? 0) + 1; }
    }
    if (!blocks && vis(x).length > 450) {
      const parts = split(x);
      if (parts) { blocks = [P(parts[0], lede), P(parts[1])]; kind = 'splits'; totals.splits += 1; }
    }
    if (!blocks) continue;
    if (list) log.push(`${kind.toUpperCase()} ${f}\n${blocks.map((b) => '   ' + vis(b).slice(0, 200)).join('\n')}`);
    out += body.slice(last, m.index) + blocks.join(sep);
    last = m.index + m[0].length;
  }
  out += body.slice(last);
  if (apply && out !== body) {
    let result = text.slice(0, from) + out + text.slice(to);
    if (crlf) result = result.replace(/\n/g, '\r\n');
    fs.writeFileSync(file, result);
  }
}
if (list) console.log(log.join('\n'));
console.log(JSON.stringify(totals));
