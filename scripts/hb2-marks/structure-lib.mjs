// Pure helpers for the structure passes (sentences, lists, paragraph splits) of the HB2 teaching text.
const POLISHED_NOTE = null; void POLISHED_NOTE;
export const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bet al|\bpp)\.$/;
export const plain = (s) => s.replace(/\*\*|==|\*/g, '');

export function spans(text) {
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
export function splitSemis(text) {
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

export const cap = (s) => (/^(\*\*|==)?[a-z][a-z’-]*\b/.test(s) && !/^(\*\*|==)?[a-z]+[A-Z]/.test(s) ? s.replace(/^((?:\*\*|==)?)([a-z])/, (m, a, b) => a + b.toUpperCase()) : s);

/** "Intro: a; b; and c." (one sentence) → intro + bullet lines. null if it does not fit. */
export function bulletSentence(s) {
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

export const ORD = /^(?:\*\*)?(First|Second|Third|Fourth|Fifth|Next|Then|Finally|Lastly|Last)\b,?\s+/;
/** Consecutive sentences starting First / Second / Third … → a numbered list. Returns the new paragraph or null. */
export function sequence(p) {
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

export const MARKERS = /^(However|But|Clinically|This|For example|In |Because|So |Such|These|Therefore|Together|Another|Also|Unlike|Its |Their |Damage|If |When |Once |Here|Both|Similarly|By contrast|Note)/;
/** A wall of text → two paragraphs at the sentence boundary nearest the middle (both halves ≥ 200 characters). */
export function split(p) {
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

