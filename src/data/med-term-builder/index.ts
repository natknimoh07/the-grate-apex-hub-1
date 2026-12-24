// Med Term Builder: rules and questions, pure (tests/med-term-builder.test.mjs). Data: terms.ts.
// Stars and missed terms use the same records as Run the Cell (run-the-cell/records.ts).
import { shuffled, starsFor } from '@/data/run-the-cell/board';
import type { Rng } from '@/data/worked-problems/types';

import { PACKS, PARTS, type Place } from './terms';

export { starsFor };
export type Part = { text: string; means: string; place: Place };
export type Term = { word: string; parts: Part[]; means: string; clue: string; pack: string };
export type Pack = { id: string; title: string; about: string; terms: Term[] };

const lines = (text: string) => text.trim().split('\n').map((line) => line.trim()).filter(Boolean);
const spelt = new Map<string, { means: string; place: Place }>();
for (const line of lines(PARTS)) {
  const [spellings, means, place] = line.split(' = ');
  for (const text of spellings.split(' ')) spelt.set(text, { means, place: place as Place });
}
/** Every spelling of every part. */
export const ALL_PARTS: Part[] = [...spelt].map(([text, part]) => ({ text, ...part }));

export const TERM_PACKS: Pack[] = PACKS.map((pack) => ({
  id: pack.id,
  title: pack.title,
  about: pack.about,
  terms: lines(pack.terms).map((line) => {
    const [built, means, clue] = line.split(' ; ');
    const parts = built.split('|').map((text) => {
      const part = spelt.get(text);
      if (!part) throw new Error(`Med Term Builder: no part "${text}" (${line})`);
      return { text, ...part };
    });
    return { word: parts.map((part) => part.text).join(''), parts, means, clue, pack: pack.id };
  }),
}));
export const ALL_TERMS = TERM_PACKS.flatMap((pack) => pack.terms);
export const termOf = (word: string) => ALL_TERMS.find((term) => term.word === word);

/** "hypo (too little, below) + glyc (sugar) + aemia (in the blood)" */
export const reading = (term: Term) => term.parts.map((part) => `${part.text} (${part.means})`).join(' + ');
export const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const TERM_LEVELS = {
  parts: { title: 'Meet the parts', detail: 'A few letters to unscramble, then what each part means.' },
  build: { title: 'Build it', detail: 'You get the meaning. Put the parts in order.' },
  read: { title: 'Read it', detail: 'You get the term. Work out what it means.' },
  bedside: { title: 'At the bedside', detail: 'You get the patient. Name it.' },
} as const;
export type TermLevel = keyof typeof TERM_LEVELS;
export const TERM_LEVEL_IDS = Object.keys(TERM_LEVELS) as TermLevel[];
/** Questions in one level; the terms are different each time until all have been asked. */
export const LEVEL_SIZE = 10;

export type Question =
  | { kind: 'letters'; term: Term; letters: string[]; fixed: string }
  | { kind: 'part'; term: Term; prompt: string; options: string[]; answer: string; why: string }
  | { kind: 'build'; term: Term; tray: Part[] }
  | { kind: 'choose'; term: Term; prompt: string; ask: string; options: string[]; answer: string };

const shares = (a: Term, b: Term) => a.parts.filter((part) => b.parts.some((other) => other.means === part.means)).length;

/** Terms that are both true of one patient (one is the wider name, or they come together): never offered against each other. */
const TOGETHER = [
  'acidosis acidaemia ketoacidosis', 'sarcoma osteosarcoma', 'carcinoma adenocarcinoma', 'arthritis osteoarthritis haemarthrosis', 'endoscopy colonoscopy cystoscopy',
  'gametogenesis oogenesis spermatogenesis', 'endocytosis phagocytosis pinocytosis', 'arteriosclerosis atherosclerosis', 'haematopoiesis erythropoiesis', 'leukocyte lymphocyte',
  'cardiomyopathy myopathy', 'hyperlipidaemia hypercholesterolaemia', 'hypoxia hypoxaemia ischaemia', 'dystrophy atrophy myopathy', 'dyspnoea tachypnoea orthopnoea hyperpnoea',
  'thrombolytic fibrinolysis', 'neuroma neuroblastoma', 'ketosis ketogenesis ketoacidosis ketonuria', 'haemophilia haemorrhage haemarthrosis', 'erythrocyte reticulocyte',
  'nephropathy glomerulonephritis', 'hepatomegaly hepatosplenomegaly', 'encephalitis encephalopathy', 'retinitis retinopathy', 'neoplasia adenoma carcinoma sarcoma lymphoma teratoma', 'haematuria haemoglobinuria cystitis',
].map((group) => group.split(' '));
const together = (term: Term) => TOGETHER.filter((group) => group.includes(term.word)).flat();

/** The terms most easily confused with this one: those that share a part, then others of its pack. */
export function lookAlikes(term: Term, count: number, rng: Rng, leave: readonly string[] = []): Term[] {
  const others = shuffled(ALL_TERMS.filter((other) => other.word !== term.word && !leave.includes(other.word)), rng);
  const score = (other: Term) => shares(term, other) * 2 + (other.pack === term.pack ? 1.5 : 0);
  return others.sort((a, b) => score(b) - score(a)).slice(0, count);
}

/** Parts that cannot be used in the term: never one that means the same as a real one. */
function wrongParts(term: Term, count: number, rng: Rng): Part[] {
  const used = new Set(term.parts.map((part) => part.means));
  const out: Part[] = [];
  const near = [...lookAlikes(term, 8, rng).flatMap((other) => other.parts), ...shuffled(ALL_PARTS, rng)];
  for (const part of near) {
    if (out.length === count) break;
    if (used.has(part.means)) continue;
    used.add(part.means);
    out.push(part);
  }
  return out;
}

export const buildQuestion = (term: Term, rng: Rng): Question => ({ kind: 'build', term, tray: shuffled([...term.parts, ...wrongParts(term, 3, rng)], rng) });

export function chooseQuestion(term: Term, way: 'read' | 'bedside', rng: Rng): Question {
  const others = lookAlikes(term, 3, rng, way === 'bedside' ? together(term) : []);
  return way === 'read'
    ? { kind: 'choose', term, prompt: capital(term.word), ask: 'What does it mean?', options: shuffled([term, ...others].map((item) => item.means), rng), answer: term.means }
    : { kind: 'choose', term, prompt: term.clue, ask: 'Which term fits?', options: shuffled([term, ...others].map((item) => item.word), rng), answer: term.word };
}

/** One part of a term is shown with its meaning hidden, or the other way round. */
export function partQuestion(term: Term, index: number, rng: Rng): Question {
  const part = term.parts[index];
  const seen = new Set([part.means]);
  const others = shuffled(ALL_PARTS.filter((other) => other.place === part.place), rng).filter((other) => !seen.has(other.means) && seen.add(other.means)).slice(0, 3);
  const why = `${capital(term.word)}: ${reading(term)}.`;
  return rng.int(1, 10) <= 6
    ? { kind: 'part', term, prompt: `In ${term.word}, what does “${part.text}” mean?`, options: shuffled([part, ...others].map((item) => item.means), rng), answer: part.means, why }
    : { kind: 'part', term, prompt: `Which part means “${part.means}”?`, options: shuffled([part, ...others].map((item) => item.text), rng), answer: part.text, why };
}

/** The warm-up: the last part is given, the letters before it are mixed. */
export function lettersQuestion(term: Term, rng: Rng): Question {
  const fixed = term.parts[term.parts.length - 1].text;
  const open = term.word.slice(0, term.word.length - fixed.length);
  let letters = shuffled([...open], rng);
  for (let i = 0; i < 6 && letters.join('') === open; i += 1) letters = shuffled([...open], rng);
  return { kind: 'letters', term, letters, fixed };
}

/** Missed terms that are waiting come first, then terms not asked lately, then the rest. */
export function pick(terms: readonly Term[], first: readonly string[], last: readonly string[], count: number, rng: Rng): Term[] {
  const rank = (term: Term) => (first.includes(term.word) ? 0 : last.includes(term.word) ? 2 : 1);
  return shuffled(terms, rng).sort((a, b) => rank(a) - rank(b)).slice(0, count);
}

export function levelQuestions(pack: Pack, level: TermLevel, missed: readonly string[], recent: readonly string[], rng: Rng): Question[] {
  const terms = pick(pack.terms, missed, recent, LEVEL_SIZE, rng);
  if (level === 'build') return terms.map((term) => buildQuestion(term, rng));
  if (level === 'read' || level === 'bedside') return terms.map((term) => chooseQuestion(term, level, rng));
  const short = terms.filter((term) => { const n = term.word.length - term.parts[term.parts.length - 1].text.length; return n >= 4 && n <= 7; }).slice(0, 2);
  // Every part once, as far as there is room: the ones that open the most words first.
  const count = new Map<string, number>();
  for (const term of pack.terms) for (const part of term.parts) count.set(part.means, (count.get(part.means) ?? 0) + 1);
  const seen = new Set<string>();
  const parts: { term: Term; index: number; n: number }[] = [];
  for (const term of shuffled(pack.terms, rng)) term.parts.forEach((part, index) => {
    if (seen.has(part.means)) return;
    seen.add(part.means);
    parts.push({ term, index, n: (count.get(part.means) ?? 0) + rng.int(0, 2) });
  });
  parts.sort((a, b) => b.n - a.n);
  return [...short.map((term) => lettersQuestion(term, rng)), ...shuffled(parts.slice(0, LEVEL_SIZE - short.length), rng).map((item) => partQuestion(item.term, item.index, rng))];
}

/** Ten terms from everywhere: the missed ones that are due, then others, each asked in a different way. */
export function mixQuestions(due: readonly string[], recent: readonly string[], rng: Rng, packs: readonly Pack[] = TERM_PACKS): Question[] {
  return pick(packs.flatMap((pack) => pack.terms), due, recent, LEVEL_SIZE, rng)
    .map((term, i) => (i % 3 === 0 ? buildQuestion(term, rng) : chooseQuestion(term, i % 3 === 1 ? 'bedside' : 'read', rng)));
}

/** Is the word right? Two parts may be spelt differently only if the word still reads the same. */
export const builds = (term: Term, parts: readonly Part[]) => parts.map((part) => part.text).join('') === term.word;

/** Battle questions (scripts/build-battle-bank.mjs → public/battle-bank/med-terms.json). */
export function battleQuestions(rngFor: (seed: number) => Rng) {
  return ALL_TERMS.flatMap((term, i) => (['read', 'bedside'] as const).map((way, w) => {
    const q = chooseQuestion(term, way, rngFor(i * 2 + w + 1));
    if (q.kind !== 'choose') throw new Error('not a choice');
    return { id: `m:${term.word}:${way}`, topic: term.pack, level: way === 'read' ? 'easy' as const : 'medium' as const, prompt: way === 'read' ? `What does “${term.word}” mean?` : `Which term fits? ${term.clue}`, options: q.options, answer: q.options.indexOf(q.answer) };
  }));
}
