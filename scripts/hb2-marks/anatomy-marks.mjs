// Reading marks for the HB2 anatomy topics (owner, 2026-12-19: "now for all hb2 topics", after HB1):
// the same marks the Physiology topics have — **bold** key terms and numbers, one ==highlighted== line
// to remember per section, *italic* contrasts — written into src/data/teaching/<topic>.ts. No word changes.
//   node --import ./tests/register.mjs scripts/hb2-marks/anatomy-marks.mjs [--apply] [--list]
import fs from 'node:fs';

const TOPICS = ['cardiovascular-system-gross', 'respiratory-system-gross', 'gastrointestinal-system-gross', 'urinary-system-gross', 'upper-limb', 'head-and-neck', 'neuroanatomy', 'cardiovascular-system-micro', 'respiratory-system-micro', 'gastrointestinal-system-micro', 'embryology', 'organology'];
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
const { builtTopics } = await import('@/data/topics');

const STOP = new Set(['the', 'and', 'of', 'in', 'to', 'for', 'with', 'from', 'its', 'their', 'into', 'how', 'what', 'why', 'that', 'this', 'are', 'bones', 'parts', 'overview', 'introduction', 'clinical', 'structure', 'function']);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const UNIT = String.raw`(?:%|mmHg|mmol\/L|mEq\/L|g\/dL|g\/L|kPa|mV|mL|ml|µm|mm|cm|m\b|L\b|litres?|seconds?|minutes?|hours?|days?|years?|weeks?|months?|°C|kg|g\b)`;
const NUMBER = new RegExp(String.raw`(?<![\w.*=\/-])(\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?\s?${UNIT})(?![\w*])`, 'g');
const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\bFig|\bapprox|\bDr|\bProf|\bNo|\bca|\bcf|\bSt|\bet al|\bpp)\.$/;
const DEFINES = /\b(is|are|called|known as|termed|means|forms|contains|consists|carries|supplies|drains|lies|passes|runs|arises|attaches|inserts)\b/;
const IMPORTANT = /\b(most common|commonly|clinical|important|because|so that|therefore|key|main|only|always|never|must)\b/i;

function sentenceSpans(text) {
  const spans = [];
  let start = 0;
  const re = /([.!?])(\s+)(?=[A-Z“"(])/g;
  let m;
  while ((m = re.exec(text))) {
    if (ABBREV.test(text.slice(start, m.index + 1))) continue;
    spans.push([start, m.index + 1]);
    start = m.index + m[0].length;
  }
  spans.push([start, text.length]);
  return spans;
}

function keywordsOf(chunk) {
  const words = new Set();
  for (const t of chunk.terms ?? []) {
    const base = t.term.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    if (base.length >= 3 && base.length <= 40) words.add(base);
  }
  for (const w of (chunk.title ?? '').toLowerCase().split(/[^a-zа-я’'-]+/i)) if (w.length >= 5 && !STOP.has(w)) words.add(w);
  return [...words].sort((a, b) => b.length - a.length);
}

let totals = { topics: 0, sections: 0, hl: 0, boldWords: 0, italics: 0, missed: 0 };
const out = [];
for (const id of TOPICS) {
  const built = builtTopics.find((b) => b.topic.id === id);
  if (!built) { console.log('no topic', id); continue; }
  const file = id === 'organology' ? 'src/data/topics/organology/pages.ts' : `src/data/teaching/${id}.ts`;
  let src = fs.readFileSync(file, 'utf8');
  const crlf = src.includes('\r\n');
  if (crlf) src = src.replace(/\r\n/g, '\n');
  totals.topics += 1;
  for (const lesson of built.topic.lessons) {
    lesson.chunks.forEach((chunk) => {
      const teach = chunk.teach;
      if (!teach?.length || teach.some((t) => /\*\*|==/.test(t))) return;
      totals.sections += 1;
      const keys = keywordsOf(chunk);
      const keyRe = keys.length ? new RegExp(`(?<![\\w*=’-])(${keys.map(esc).join('|')})(?![\\w*=’-])`, 'i') : null;
      // 1. the line to remember
      let best = null;
      const organPage = id === 'organology' && teach.length === 3 && /^Number of coats/.test(teach[1] ?? '');
      if (organPage) {
        // an organ page: the organ's name in bold, and its number of coats is the line to remember
        const o = /^Organ: (?:the |a |an )?([a-z][a-z’ -]{2,30}?)(?=[,.;:(]| is | are | seen | cut )/i.exec(teach[0]);
        const name = o ? o[1].trim().replace(/ again$/, '') : '';
        const next0 = name ? teach[0].replace(name, '**' + name + '**') : teach[0];
        const c = /^Number of coats:\s*([^.]*?)\.(?=\s|$)/.exec(teach[1]);
        const next1 = c ? '==Number of coats: **' + c[1] + '**.==' + teach[1].slice(c[0].length) : teach[1];
        const nextAll = [next0, next1, teach[2]];
        if (c) totals.hl += 1;
        if (name) totals.boldWords += 1;
        teach.forEach((orig, i) => {
          if (nextAll[i] === orig) return;
          const q = "'";
          const form = q + orig.replace(/\\/g, '\\\\').split(q).join('\\' + q) + q;
          if (src.split(form).length !== 2) { totals.missed += 1; return; }
          src = src.replace(form, () => q + nextAll[i].replace(/\\/g, '\\\\').split(q).join('\\' + q) + q);
        });
        return;
      }
      teach.slice(0, 4).forEach((p, pi) => {
        sentenceSpans(p).forEach(([a, b], si) => {
          const s = p.slice(a, b);
          if (s.length < 50 || s.length > 230 || /[:;,]$/.test(s) || /\?/.test(s)) return;
          if (/^(For example|Example|Note|Remember|Try)/.test(s) || /["“”]/.test(s)) return;
          let score = (pi === 0 ? 2 : pi === 1 ? 1 : 0) + (si === 0 ? 1 : 0);
          if (keyRe && keyRe.test(s)) score += 3;
          if (DEFINES.test(s)) score += 2;
          if (IMPORTANT.test(s)) score += 2;
          if (/^(That|It|This|These|They|Those|Each|Both|Its|Their|Because|If|When)\b/.test(s)) score -= 2;
          if (!best || score > best.score) best = { pi, a, b, score };
        });
      });
      const next = teach.map((p) => p);
      if (best) {
        const p = next[best.pi];
        next[best.pi] = `${p.slice(0, best.a)}==${p.slice(best.a, best.b)}==${p.slice(best.b)}`;
        totals.hl += 1;
        if (list) out.push(`${id} · ${chunk.title}\n    ${p.slice(best.a, best.b)}`);
      }
      const used = new Set();
      // 1b. the subject of the highlighted line, and a name the text introduces ("called X"), are key terms too
      const SUBJECT = /^(?:The |A |An |Each )?((?:[A-Za-z’-]+ ){0,2}[A-Za-z’-]+?)(?= \(| is | are | has | have | lies | forms | carries | contains | consists | covers | supplies | drains )/;
      if (best) {
        const p = next[best.pi];
        const hlStart = p.indexOf('==');
        const sm = SUBJECT.exec(p.slice(hlStart + 2));
        if (sm && !/^(it|they|this|these|that|there|one|both)\b/i.test(sm[1]) && sm[1].length >= 4 && sm[1].length <= 34) {
          const at = hlStart + 2 + sm[0].indexOf(sm[1]);
          next[best.pi] = p.slice(0, at) + '**' + sm[1] + '**' + p.slice(at + sm[1].length);
          used.add(sm[1].toLowerCase());
          totals.boldWords += 1;
        }
      }
      for (let i = 0; i < next.length; i++) {
        let n = 0;
        next[i] = next[i].replace(/\b(called|known as|termed|named) (the |a )?([a-z][a-zA-Z’ -]{2,28}?)(?=[,.;)])/g, (all, w, art, name, offset, whole) => {
          const inside = (whole.slice(0, offset).match(/\*\*/g) ?? []).length % 2 === 1;
          if (inside || n >= 1 || /\*/.test(name)) return all;
          n += 1;
          used.add(name.toLowerCase());
          totals.boldWords += 1;
          return w + ' ' + (art ?? '') + '**' + name + '**';
        });
      }
      // 2. bold: each key word once in the section (first use), then numbers with units (2 per paragraph)
      let boldInSection = 0;
      for (let i = 0; i < next.length; i++) {
        let text = next[i];
        let inParagraph = 0;
        if (keyRe) {
          text = text.replace(new RegExp(keyRe.source, 'gi'), (hit, _g, offset, whole) => {
            const k = hit.toLowerCase();
            const inside = (whole.slice(0, offset).match(/\*\*/g) ?? []).length % 2 === 1;
            if (used.has(k) || inside || inParagraph >= 4 || boldInSection >= 8) return hit;
            used.add(k);
            inParagraph += 1;
            boldInSection += 1;
            totals.boldWords += 1;
            return `**${hit}**`;
          });
        }
        let numbers = 0;
        text = text.replace(NUMBER, (hit, _g, offset, whole) => {
          const inside = (whole.slice(0, offset).match(/\*\*/g) ?? []).length % 2 === 1;
          if (inside || numbers >= 2) return hit;
          numbers += 1;
          return `**${hit}**`;
        });
        next[i] = text;
      }
      // 3. one italic contrast: "is not … but …"
      for (let i = 0; i < next.length; i++) {
        let done = false;
        for (const [a, b] of sentenceSpans(next[i])) {
          const s = next[i].slice(a, b);
          if (!/\b(but|whereas|rather|instead|while|unlike)\b|;/.test(s)) continue;
          const m = /\b(is|are|does|do|can|cannot|was|were|will|has|have|must)\s+(not)\b/.exec(s);
          if (!m) continue;
          const at = a + m.index + m[0].length - 3;
          const before = next[i].slice(0, at);
          if ((before.match(/\*\*/g) ?? []).length % 2 === 1) continue;
          next[i] = `${next[i].slice(0, at)}*not*${next[i].slice(at + 3)}`;
          totals.italics += 1;
          done = true;
          break;
        }
        if (done) break;
      }
      // write the changed paragraphs into the file
      teach.forEach((orig, i) => {
        if (next[i] === orig) return;
        const forms = [`'`, `"`, '`'].map((q) => q + orig.replace(/\\/g, '\\\\').split(q).join('\\' + q).replace(/\n/g, '\\n') + q);
        const hit = forms.find((f) => src.includes(f));
        if (!hit || src.split(hit).length !== 2) { totals.missed += 1; return; }
        const q = hit[0];
        const lit = q + next[i].replace(/\\/g, '\\\\').split(q).join('\\' + q).replace(/\n/g, '\\n') + q;
        src = src.replace(hit, () => lit);
      });
    });
  }
  if (apply) fs.writeFileSync(file, crlf ? src.replace(/\n/g, '\r\n') : src);
}
if (list) console.log(out.join('\n'));
console.log(JSON.stringify(totals));
