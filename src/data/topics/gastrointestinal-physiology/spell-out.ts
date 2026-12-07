// Gastrointestinal Physiology → spelling out short forms (owner, 2026-12-07: "for the acronyms
// and stuff put their full meanings in bracket … a first time reader with no experience will be
// able to read and understand clearly").
//
// The lesson text is written with the short forms the lecture uses (CCK, CFTR, Na⁺ …). When a
// lesson is built, the FIRST time each short form appears in a reading section its full meaning
// is added in brackets: "CCK (cholecystokinin)". A short form the text already explains
// ("cholecystokinin (CCK)") is left alone. Done here, in one place, so the lesson files stay
// as the lecture words them. Only this topic uses it. tests/gi-spell-out.test.mjs.
import type { LessonChunk } from '@/data/lesson-types';

/** [short form, full meaning]. Longer forms first: "Na⁺/K⁺-ATPase" must win over "Na⁺". */
const MEANINGS: [string, string][] = [
  // Pumps and carriers written as one piece
  ['Na⁺-K⁺-2Cl⁻', 'sodium, potassium and two chloride ions carried together'],
  ['Na⁺/K⁺-ATPase', 'the sodium–potassium pump'],
  ['H⁺/K⁺-ATPase', 'the proton pump'],
  ['H⁺-ATPase', 'a pump that moves hydrogen ions using ATP'],
  ['Ca²⁺-ATPase', 'a calcium pump that uses ATP'],
  ['Na⁺/H⁺', 'sodium–hydrogen'],
  ['Cl⁻/HCO₃⁻', 'chloride–bicarbonate'],
  ['Na⁺–HCO₃⁻', 'sodium–bicarbonate'],
  ['T5–L2', 'from the 5th thoracic to the 2nd lumbar segment of the spinal cord'],
  // Short forms
  ['MMC', 'migrating motor complex, the cleaning wave of the empty gut'],
  ['CCK', 'cholecystokinin'],
  ['VIP', 'vasoactive intestinal peptide'],
  ['GIP', 'gastric inhibitory polypeptide'],
  ['GRP', 'gastrin-releasing peptide'],
  ['TRH', 'thyrotropin-releasing hormone'],
  ['PACAP', 'pituitary adenylate cyclase-activating polypeptide'],
  ['ACh', 'acetylcholine'],
  ['ECL', 'enterochromaffin-like'],
  ['EECs', 'enteroendocrine cells, the hormone-making cells of the gut lining'],
  ['EEC', 'enteroendocrine cell, a hormone-making cell of the gut lining'],
  ['IPANs', 'intrinsic primary afferent neurons'],
  ['ICC', 'interstitial cells of Cajal'],
  ['ENS', 'enteric nervous system'],
  ['CNS', 'central nervous system'],
  ['GI', 'gastrointestinal'],
  ['NANC', 'non-adrenergic, non-cholinergic'],
  ['CTZ', 'chemoreceptor trigger zone'],
  ['CFTR', 'cystic fibrosis transmembrane conductance regulator, a chloride channel'],
  ['ENaC', 'epithelial sodium channel'],
  ['AQP5', 'aquaporin 5, a water channel'],
  ['SGLT1', 'sodium–glucose linked transporter 1'],
  ['SGLT', 'sodium–glucose linked transporter'],
  ['GLUT2', 'glucose transporter 2'],
  ['GLUT5', 'glucose transporter 5'],
  ['CaT1', 'calcium transporter 1'],
  ['TRPV6', 'transient receptor potential vanilloid 6, a calcium channel'],
  ['TRPV5', 'transient receptor potential vanilloid 5, a calcium channel'],
  ['PMCA1b', 'plasma membrane calcium pump 1b'],
  ['PMCA', 'plasma membrane calcium pump'],
  ['CaBP', 'calcium-binding protein'],
  ['NCX1', 'sodium–calcium exchanger 1'],
  ['DMT-1', 'divalent metal transporter 1'],
  ['DMT1', 'divalent metal transporter 1'],
  ['NHE-3', 'sodium–hydrogen exchanger 3'],
  ['NHE2', 'sodium–hydrogen exchanger 2'],
  ['NHE1', 'sodium–hydrogen exchanger 1'],
  ['NHE', 'sodium–hydrogen exchanger'],
  ['KCC1', 'potassium–chloride cotransporter 1'],
  ['NKCC1', 'sodium–potassium–chloride cotransporter 1'],
  ['NBCn2', 'sodium–bicarbonate cotransporter n2'],
  ['DRA', 'downregulated in adenoma, a chloride–bicarbonate exchanger'],
  ['PAT1', 'putative anion transporter 1'],
  ['Slc26', 'solute carrier family 26, anion exchangers'],
  ['Kir7.1', 'inwardly rectifying potassium channel 7.1'],
  ['ClC-2', 'chloride channel 2'],
  ['TMEM16A', 'a calcium-activated chloride channel'],
  ['PGC-C', 'guanylyl cyclase C, the guanylin receptor'],
  ['CaMKII', 'calcium/calmodulin-dependent protein kinase II'],
  ['cGKII', 'cGMP-dependent protein kinase II'],
  ['cAMP', 'cyclic adenosine monophosphate, an internal messenger'],
  ['cGMP', 'cyclic guanosine monophosphate, an internal messenger'],
  ['InsP₃', 'inositol trisphosphate, an internal messenger'],
  ['IP₃', 'inositol trisphosphate, an internal messenger'],
  ['STa', 'heat-stable enterotoxin a'],
  ['5-HT3', 'serotonin (5-hydroxytryptamine) type 3 receptor'],
  ['5-HT', 'serotonin (5-hydroxytryptamine)'],
  ['NK-1', 'neurokinin-1 receptor, the substance P receptor'],
  ['M1', 'muscarinic acetylcholine receptor 1'],
  ['M3', 'muscarinic acetylcholine receptor 3'],
  ['IgA', 'immunoglobulin A, an antibody'],
  ['G6PD', 'glucose-6-phosphate dehydrogenase'],
  ['ECF', 'extracellular fluid'],
  ['ATPase', 'an enzyme that splits ATP to power a pump'],
  ['ATP', 'adenosine triphosphate, the cell’s energy currency'],
  ['ER', 'endoplasmic reticulum'],
  ['B12', 'cobalamin'],
  // Ions and small molecules
  ['HCO₃⁻', 'bicarbonate'],
  ['Na⁺', 'sodium ion'],
  ['K⁺', 'potassium ion'],
  ['Cl⁻', 'chloride ion'],
  ['H⁺', 'hydrogen ion, the acid'],
  ['Ca²⁺', 'calcium ion'],
  ['Mg²⁺', 'magnesium ion'],
  ['Fe²⁺', 'ferrous iron'],
  ['Fe³⁺', 'ferric iron'],
  ['OH⁻', 'hydroxide ion'],
  ['CO₂', 'carbon dioxide'],
  ['H₂CO₃', 'carbonic acid'],
  ['HCl', 'hydrochloric acid'],
  ['NaCl', 'sodium chloride, table salt'],
  ['NO', 'nitric oxide'],
];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LETTERS = 'A-Za-z0-9₀-₉⁰-⁹⁺⁻';
// Not part of a longer word, name or formula: "Na⁺" inside "Na⁺/H⁺" or "2Cl⁻" is left to its own entry.
const PATTERN = new RegExp(
  `(?<![${LETTERS}/\\-–])(${MEANINGS.map(([form]) => escape(form)).join('|')})(?![${LETTERS}/])(?!-[A-Za-z0-9])`,
  'g',
);
const MEANING = new Map(MEANINGS);

/** Meaning of a form, with the plural or sibling forms ("EECs", "EEC") counted as one. */
const keyOf = (form: string) => MEANING.get(form)!.split(',')[0].replace(/s$/, '');

/** Spells out the first use of each short form in a run of texts; `seen` carries over between texts. */
function spell(text: string, seen: Set<string>): string {
  return text.replace(PATTERN, (form: string, _group: string, offset: number, whole: string) => {
    const key = keyOf(form);
    if (seen.has(key)) return form;
    seen.add(key);
    // Already explained by the text: "cholecystokinin (CCK)" or "CCK (cholecystokinin)".
    const before = whole.slice(0, offset).replace(/(\*\*|==|\*)$/, '');
    const after = whole.slice(offset + form.length).replace(/^(\*\*|==|\*)/, '');
    // A bracket after the form counts only when it opens with a long lower-case word ("(cholecystokinin)"), not "(I cells)" or "(slide 5)".
    const explainedAfter = /^ \([a-z][a-z-]{5,}/.test(after);
    const explainedBefore = before.endsWith('(') && after.startsWith(')');
    if (explainedBefore || explainedAfter) return form;
    return `${form} (${MEANING.get(form)})`;
  });
}

/** A reading section with each short form spelled out where it is first used (in reading order). */
export function spellOutChunk(chunk: LessonChunk): LessonChunk {
  const seen = new Set<string>();
  const next = (text: string) => spell(text, seen);
  return {
    ...chunk,
    ...(chunk.teach ? { teach: chunk.teach.map(next) } : {}),
    ...(chunk.paragraphs ? { paragraphs: chunk.paragraphs.map(next) } : {}),
    ...(chunk.steps ? { steps: chunk.steps.map((step) => ({ ...step, label: next(step.label), ...(step.detail ? { detail: next(step.detail) } : {}) })) } : {}),
    ...(chunk.table ? { table: { columns: chunk.table.columns.map(next), rows: chunk.table.rows.map((row) => row.map(next)) } } : {}),
    ...(chunk.terms ? { terms: chunk.terms.map((term) => ({ ...term, term: next(term.term), meaning: next(term.meaning) })) } : {}),
    ...(chunk.keyPoints ? { keyPoints: chunk.keyPoints.map(next) } : {}),
    ...(chunk.notes ? { notes: chunk.notes.map((note) => ({ ...note, text: next(note.text) })) } : {}),
  };
}
