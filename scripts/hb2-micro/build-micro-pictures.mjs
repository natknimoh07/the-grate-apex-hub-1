// Writes src/data/hb2-micro-pictures.ts: HB1 atlas micrographs (lecture slides and practical
// pictures, public/figures/hb1-micro/) placed in the HB2 histology and microanatomy lessons
// (owner, 2026-12-22: "the micro topics have no real micrographs"). Only pictures the HB1
// atlas identified with confidence are used (the rows of src/data/hb1-micro-spotter.ts); the
// note is that verified identification plus the atlas's own "Look for" clues.
// Run: node scripts/hb2-micro/build-micro-pictures.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');

// lesson id → section title → pictures, in the order they should appear.
const PLAN = {
  'histology-1': {
    'Characteristics and classification of epithelia': ['bt030', 'bt032', 'bt038', 'bt050', 'bt066', 'bt085'],
    'Glands and modes of secretion': ['bt102', 'bt106', 'bt121'],
  },
  'histology-2': {
    'The cells of connective tissue': ['ct010'],
    'Collagen, reticular and elastic fibres': ['ct038', 'ct027'],
    'Types of connective tissue proper': ['ct020', 'ct032', 'ct035', 'ct014'],
    'White and brown adipose tissue': ['ct023', 'ct025'],
  },
  'histology-3': {
    'The types of cartilage and what cartilage does': ['ct048', 'ct052', 'ct056'],
    'Growth of cartilage': ['ct062'],
    'Bone tissue and the osteon': ['ct089', 'ct095', 'ct118'],
    'Ossification and bone growth': ['ct103'],
  },
  'histology-5': {
    'The epidermis and its cells': ['bt076_2', 'bt080', 'p2_333'],
    'The dermis, hair and skin glands': ['p2_334', 'ct032'],
    'Lymph nodes, spleen and the lymphatic system': ['p1_144', 'p1_145'],
  },
  'histology-6': {
    'The thyroid gland': ['bt033', 'bt096_2'],
    'The kidney': ['p2_307a', 'p2_307b'],
  },
  'histology-7': {
    'The testis, epididymis and seminal vesicle': ['ma085', 'ma091', 'ma110', 'ma161'],
    'The penis and erectile tissue': ['ma132'],
    'The ovary and follicles in section': ['fe016', 'fe030', 'fe033', 'fe045', 'fe051', 'fe064'],
    'The uterus, cervix and vulva': ['fe164', 'fe169', 'fe202', 'fe238'],
  },
  'respiratory-system-micro-1': {
    'Respiratory epithelium': ['bt066', 'bt072', 'bt064_2'],
  },
  'gastrointestinal-system-micro-2': {
    'The tongue': ['p2_327'],
  },
  'gastrointestinal-system-micro-3': {
    'How a salivary gland is built': ['bt120_2', 'bt118'],
    'The three major salivary glands': ['p2_322'],
  },
  'gastrointestinal-system-micro-4': {
    'The oesophagus': ['p1_84a'],
    'Regions of the stomach': ['p1_133a', 'p2_318', 'p2_331'],
  },
  'gastrointestinal-system-micro-5': {
    'The small intestine': ['p1_125', 'bt044', 'bt045'],
    'Duodenum, jejunum and ileum': ['p1_130', 'p2_319'],
    'The large intestine and appendix': ['p1_131', 'p2_324'],
    'Junctions of the tract': ['p2_358'],
  },
  'gastrointestinal-system-micro-6': {
    'The liver': ['p1_142', 'p2_352'],
    'The pancreas': ['p1_203a', 'p2_320a'],
  },
};

// 1. The atlas pages: picture → size, caption, credit, "Look for" clues.
const atlas = new Map();
const dir = path.join(root, 'src/data/hb1-lessons');
const illus = /\{"k": "illus", "src": "(\/figures\/hb1-micro\/([^"]+)\.jpg)", "w": (\d+), "h": (\d+), "cap": ("(?:[^"\\]|\\.)*"), "credit": ("(?:[^"\\]|\\.)*")[^}]*?"note": ("(?:[^"\\]|\\.)*")/g;
for (const file of fs.readdirSync(dir).filter((name) => name.startsWith('anatomy-atlas-'))) {
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  for (const m of text.matchAll(illus)) {
    if (!atlas.has(m[2])) atlas.set(m[2], { w: +m[3], h: +m[4], cap: JSON.parse(m[5]), credit: JSON.parse(m[6]), note: JSON.parse(m[7]) });
  }
}

// 2. The verified identifications (the Spotter rows).
const rows = new Map();
for (const line of fs.readFileSync(path.join(root, 'src/data/hb1-micro-spotter.ts'), 'utf8').split('\n')) {
  const m = line.match(/^\s*(\[".*"\]),?\s*$/);
  if (!m) continue;
  try {
    const row = JSON.parse(m[1]);
    rows.set(row[0], { answer: row[2], why: row[6] });
  } catch { /* not a data row */ }
}

const lookFor = (note) => {
  const text = (note || '').replace(/^Look for:\s*/i, '');
  const items = text.split(/\s*(?:\d+\)\s*)/).map((part) => part.replace(/\s*[·]\s*$/, '').trim()).filter(Boolean);
  return items.length ? `Look for: ${items.join('; ')}.` : '';
};

const out = {};
const missing = [];
for (const [lesson, sections] of Object.entries(PLAN)) {
  for (const [section, ids] of Object.entries(sections)) {
    for (const id of ids) {
      const page = atlas.get(id);
      const row = rows.get(id);
      if (!page || !row) { missing.push(id); continue; }
      const slide = Number((page.credit.match(/^Lecture slide (\d+)/) ?? [])[1] ?? (id.match(/(\d+)/) ?? [])[1] ?? 1) || 1;
      const clues = lookFor(page.note);
      const note = `Shows: ${row.answer}. ${row.why}${clues ? ` ${clues}` : ''}`;
      ((out[lesson] ??= {})[section] ??= []).push({
        src: `/figures/hb1-micro/${id}.jpg`,
        width: page.w,
        height: page.h,
        caption: page.cap.endsWith('.') ? page.cap : `${page.cap}.`,
        credit: page.credit.replace(/ \(lecture slides\)$/, ''),
        sourceUrl: '',
        note,
        slide,
      });
    }
  }
}
if (missing.length) throw new Error(`not in the atlas or the spotter rows: ${missing.join(', ')}`);

const body = `// Generated by scripts/hb2-micro/build-micro-pictures.mjs; do not edit by hand.
// Real micrographs (lecture slides and practical pictures of the HB1 anatomy atlas) in the HB2
// histology and microanatomy lessons. Each note is the atlas's verified identification and clues.
import type { Illustration } from '@/data/illustrations';

export const HB2_MICRO_PICTURES: Record<string, Record<string, Illustration[]>> = ${JSON.stringify(out, null, 1)};
`;
fs.writeFileSync(path.join(root, 'src/data/hb2-micro-pictures.ts'), body);
console.log('pictures', Object.values(out).flatMap((s) => Object.values(s)).flat().length);
