// Spelling out short forms (owner, 2026-12-07: "for the acronyms and stuff put their full meanings in
// bracket … a first time reader with no experience will be able to read and understand clearly").
//
// A lesson is written with the short forms its lecture uses (CCK, ECG, Na⁺ …). When the lesson is
// built, the FIRST time each short form appears in a reading section its full meaning is added in
// brackets: "CCK (cholecystokinin)". A short form the text already explains ("cholecystokinin (CCK)")
// is left alone. Done in one place so the lesson files stay as the lecture words them.
//
// Each topic that uses it has `topics/<topic>/spell-out.ts` with its own list of [short form, meaning];
// its entries win over `COMMON_MEANINGS` below. tests/gi-spell-out.test.mjs, tests/spell-out.test.mjs.
import { lazyChunk } from '@/data/lazy-chunk';
import type { LessonChunk } from '@/data/lesson-types';

export type Meanings = readonly (readonly [string, string])[];

/** Short forms every topic shares (ions and a few very common molecules). */
export const COMMON_MEANINGS: Meanings = [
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
  ['O₂', 'oxygen'],
  ['H₂CO₃', 'carbonic acid'],
  ['HCl', 'hydrochloric acid'],
  ['NaCl', 'sodium chloride, table salt'],
  ['NO', 'nitric oxide'],
  ['ATP', 'adenosine triphosphate, the cell’s energy currency'],
  ['ATPase', 'an enzyme that splits ATP to power a pump'],
  ['ADP', 'adenosine diphosphate'],
  ['cAMP', 'cyclic adenosine monophosphate, an internal messenger'],
  ['cGMP', 'cyclic guanosine monophosphate, an internal messenger'],
  ['DNA', 'deoxyribonucleic acid'],
  ['RNA', 'ribonucleic acid'],
  ['ECF', 'extracellular fluid'],
  ['ICF', 'intracellular fluid'],
  ['CNS', 'central nervous system'],
  ['ECG', 'electrocardiogram'],
];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LETTERS = 'A-Za-z0-9₀-₉⁰-⁹⁺⁻';

/** The spelling-out step for one topic: a function from a reading section to the same section with meanings added. */
export function makeSpellOut(topicMeanings: Meanings): (chunk: LessonChunk) => LessonChunk {
  const meaning = new Map<string, string>([...COMMON_MEANINGS, ...topicMeanings]);
  // Longest first, so "Na⁺/K⁺-ATPase" wins over "Na⁺".
  const forms = [...meaning.keys()].sort((a, b) => b.length - a.length);
  // Not part of a longer word, name or formula: "Na⁺" inside "Na⁺/H⁺" or "2Cl⁻" is left to its own entry.
  const pattern = new RegExp(
    `(?<![${LETTERS}/\\-–])(${forms.map(escape).join('|')})(?![${LETTERS}/])(?!-[A-Za-z0-9])`,
    'g',
  );
  /** Meaning of a form, with plural or sibling forms ("EECs", "EEC") counted as one. */
  const keyOf = (form: string) => meaning.get(form)!.split(',')[0].replace(/s$/, '');

  /** Spells out the first use of each short form in a run of texts; `seen` carries over between texts. */
  const spell = (text: string, seen: Set<string>): string =>
    text.replace(pattern, (form: string, _group: string, offset: number, whole: string) => {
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
      return `${form} (${meaning.get(form)})`;
    });

  return (chunk: LessonChunk): LessonChunk => {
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
  };
}

/** A built topic with every lesson's reading sections spelled out (see the top of this file). */
export function withSpellOut<T extends { topic: { lessons: { chunks: LessonChunk[] }[] } }>(built: T, spell: (chunk: LessonChunk) => LessonChunk): T {
  return {
    ...built,
    topic: { ...built.topic, lessons: built.topic.lessons.map((lesson) => ({ ...lesson, chunks: lesson.chunks.map((chunk) => lazyChunk(chunk, spell)) })) },
  };
}
