// The word parts and terms of Med Term Scramble (Godot game; exported by scripts/games/export-content.mjs) and
// the battle questions on them. Pure; tests/med-terms.test.mjs. Data: terms.ts.
import { shuffled } from '@/data/pathway-lab/board';
import type { Rng } from '@/data/worked-problems/types';

import { PACKS, PARTS, type Place } from './terms';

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
      if (!part) throw new Error(`Med Term Scramble: no part "${text}" (${line})`);
      return { text, ...part };
    });
    return { word: parts.map((part) => part.text).join(''), parts, means, clue, pack: pack.id };
  }),
}));
export const ALL_TERMS = TERM_PACKS.flatMap((pack) => pack.terms);

const shares = (a: Term, b: Term) => a.parts.filter((part) => b.parts.some((other) => other.means === part.means)).length;

/** Terms that are both true of one patient (one is the wider name, or they come together): never offered against each other. */
export const TOGETHER = [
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

export function chooseQuestion(term: Term, way: 'read' | 'bedside', rng: Rng) {
  const others = lookAlikes(term, 3, rng, together(term));
  return way === 'read'
    ? { options: shuffled([term, ...others].map((item) => item.means), rng), answer: term.means }
    : { options: shuffled([term, ...others].map((item) => item.word), rng), answer: term.word };
}

/** Battle questions (scripts/build-battle-bank.mjs → public/battle-bank/med-terms.json). */
export function battleQuestions(rngFor: (seed: number) => Rng) {
  return ALL_TERMS.flatMap((term, i) => (['read', 'bedside'] as const).map((way, w) => {
    const q = chooseQuestion(term, way, rngFor(i * 2 + w + 1));
    return { id: `m:${term.word}:${way}`, topic: term.pack, level: way === 'read' ? 'easy' as const : 'medium' as const, prompt: way === 'read' ? `What does “${term.word}” mean?` : `Which term fits? ${term.clue}`, options: q.options, answer: q.options.indexOf(q.answer) };
  }));
}
