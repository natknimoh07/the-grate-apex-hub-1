// Adds identification notes to the HB1 anatomy micrograph atlas pages (owner, 2026-12-20: "for each
// micrograph give notes on them … all the identification features, stuff to look out for … and all
// anatomical notes").
//
//   node scripts/hb1-review/atlas-notes.mjs            # add / refresh the notes in every lesson that has a notes file
//   node scripts/hb1-review/atlas-notes.mjs --check    # only report: page without notes, unknown concept, round-trip problem
//
// Notes live in scripts/hb1-review/atlas-notes/<name>.mjs (concepts + a page → concept map). A
// micrograph page gets its notes inside the tap-to-reveal block (they name the answer); a drawing
// page shows them at the end. Safe to run again: earlier notes boxes are removed first.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const LESSONS = 'src/data/hb1-lessons';
const NOTES = 'scripts/hb1-review/atlas-notes';
const TITLES = { f: 'How to identify it', l: 'What to look out for', a: 'Anatomical notes' };
const TONES = { f: 'recall', l: 'gold', a: 'life' };
const NOTE_TITLES = new Set(Object.values(TITLES));
const check = process.argv.includes('--check');
let problems = 0;
let changed = 0;

// Python-style JSON (", " and ": " separators, no escaping of non-ASCII), the style the lesson files are written in.
function dump(v) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v);
  if (Array.isArray(v)) return '[' + v.map(dump).join(', ') + ']';
  return '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + dump(x)).join(', ') + '}';
}

const SECTION = /^(\s{4})(\{"id".*\})(,?)\s*$/;

// Tips that depend on how the picture was taken, guessed from its own title and text. The "cut across" /
// "cut lengthways" tips this wrote were often wrong for the picture: each was corrected by eye on
// 2026-12-24 (cut across, lengthways, both, or no tip), so do not run this again over those pages.
function viewTip(section) {
  const text = (section.title + ' ' + JSON.stringify(section.blocks).slice(0, 4000)).toLowerCase();
  if (/low power|low-power|overview/.test(text)) return 'This is a low-power view: name the layers or the pattern first, and only then zoom in on the cells.';
  if (/high power|high-power|oil/.test(text)) return 'This is a high-power view: read the cell shape, the nucleus and the free surface; layers are no longer the clue.';
  if (/cross-section|transverse|cut across/.test(text)) return 'Round or oval profiles mean the structure was cut across; the same structure cut lengthways looks like a tube or a ribbon.';
  if (/longitudinal|lengthways/.test(text)) return 'Long profiles mean the structure was cut lengthways; the same structure cut across looks round.';
  return null;
}

function notesBlocks(entry, extra, tip) {
  const lines = { f: [...entry.f], l: [...entry.l], a: [...entry.a] };
  if (extra) lines.l.unshift('<b>In this picture:</b> ' + extra);
  else if (tip) lines.l.push(tip);
  return ['f', 'l', 'a'].filter((k) => lines[k].length).map((k) => ({ k: 'box', title: TITLES[k], tone: TONES[k], blocks: [{ k: 'ul', items: lines[k] }] }));
}

const strip = (blocks) => blocks.filter((b) => !(b.k === 'box' && NOTE_TITLES.has(b.title)));

// every notes file may use the concepts of the others (a tissue seen in several lessons is written once)
const files = fs.readdirSync(NOTES).filter((f) => f.endsWith('.mjs')).sort();
const modules = {};
const concepts = {};
for (const file of files) {
  modules[file] = await import(pathToFileURL(path.resolve(NOTES, file)).href);
  for (const [key, value] of Object.entries(modules[file].concepts)) {
    if (concepts[key]) { problems++; console.log(`DUPLICATE concept ${key} (${file})`); }
    concepts[key] = value;
  }
}

for (const file of files) {
  const name = file.replace(/\.mjs$/, '');
  const target = name === 'reading' ? 'anatomy-reading-micrographs.ts' : `anatomy-atlas-${name}.ts`;
  const { pages } = modules[file];
  const lines = fs.readFileSync(path.join(LESSONS, target), 'utf8').split('\n');
  const seen = new Set();
  let count = 0;
  const out = lines.map((line) => {
    const m = line.match(SECTION);
    if (!m) return line;
    const section = JSON.parse(m[2]);
    if (dump(section) !== m[2]) { problems++; console.log(`ROUND-TRIP ${target} ${section.id}`); return line; }
    const spec = pages[section.id];
    if (!spec) { section.blocks = strip(section.blocks); const was = dump(section); if (was !== m[2]) { count++; return m[1] + was + m[3]; } return line; }
    seen.add(section.id);
    const [key, extra] = Array.isArray(spec) ? spec : [spec, null];
    const entry = concepts[key];
    if (!entry) { problems++; console.log(`UNKNOWN concept ${key} for ${section.id}`); return line; }
    const add = notesBlocks(entry, extra, viewTip(section));
    section.blocks = strip(section.blocks);
    const reveal = section.blocks.find((b) => b.k === 'reveal');
    if (reveal) {
      reveal.blocks = strip(reveal.blocks);
      // before the closing "Atlas:" reference line, so the reference stays last
      const last = reveal.blocks[reveal.blocks.length - 1];
      const atlas = last && last.k === 'p' && /^<i>Atlas:<\/i>/.test(last.x);
      reveal.blocks.splice(atlas ? reveal.blocks.length - 1 : reveal.blocks.length, 0, ...add);
    } else {
      // after the picture's text, before a red "Check this" warning
      const at = section.blocks.findIndex((b) => b.k === 'box' && b.title === 'Check this');
      section.blocks.splice(at === -1 ? section.blocks.length : at, 0, ...add);
    }
    count++;
    return m[1] + dump(section) + m[3];
  });
  for (const id of Object.keys(pages)) if (!seen.has(id)) { problems++; console.log(`NO PAGE ${id} in ${target}`); }
  // pages of the lesson that have no notes yet
  const missing = lines.map((l) => l.match(SECTION)).filter(Boolean).map((m) => JSON.parse(m[2]).id).filter((id) => !pages[id]);
  if (missing.length) console.log(`${target}: ${missing.length} pages without notes: ${missing.join(' ')}`);
  console.log(`${target}: ${count} pages ${check ? 'checked' : 'updated'}`);
  if (!check) { fs.writeFileSync(path.join(LESSONS, target), out.join('\n')); changed += count; }
}
if (problems) { console.log(`${problems} problem(s)`); process.exit(1); }
