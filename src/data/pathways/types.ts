// Interactive pathways (owner, 2026-12-23: "change one thing — block an enzyme, fasting, insulin —
// and predict what builds up, what runs out and what the patient shows"). A pathway is a chain of
// substances joined by enzymes. Everything after a block runs short and the substance just before
// it piles up; anything else that rises or falls is written on the block, never guessed. The same
// data asks "which enzyme is missing?", so signs and tests must not name the enzyme.
// Facts come from the lessons' own text. Pure; checked by tests/pathways.test.mjs.

export type Block = {
  /** The disease, poison or shortage that stops this step. */
  name: string;
  /** What else rises, beyond the substance just before the block. */
  up?: string[];
  /** What else falls, beyond the rest of the chain. */
  down?: string[];
  /** The shortage that matters most, when it is not the end of the chain. */
  short?: string;
  /** What the person (or the cell) shows. The first one must fit no other block of the pathway. */
  signs: string[];
  /** The laboratory clue. */
  test?: string;
  /** Why this block gives these signs: shown only after answering, so it may name the enzyme. */
  why: string;
};

export type Step = {
  enzyme: string;
  /** What it makes. The chain starts at the pathway's `start`. */
  to: string;
  where?: string;
  does?: string;
  block?: Block;
  /** What the step makes (+) or uses (−) for one starting molecule, as its lesson counts it. */
  energy?: Partial<Record<Currency, number>>;
  /** Cannot run backwards, where the lesson says so. */
  oneWay?: true;
};

export type Currency = 'ATP' | 'GTP' | 'NADH' | 'FADH₂' | 'NADPH' | 'H⁺ pumped';

export type Signal = {
  id: string;
  /** The one thing changed, e.g. "A day of fasting (glucagon high)". */
  label: string;
  effect: 'faster' | 'slower';
  /** The step it acts on (an `enzyme` of the pathway). */
  acts: string;
  /** Other steps the same signal acts on, which count as right too. */
  also?: string[];
  why: string;
};

export type Pathway = {
  id: string;
  name: string;
  lessons: string[];
  intro: string;
  start: string;
  steps: Step[];
  /** Branches that leave (or join) the chain, drawn under the substance they touch. */
  side?: { at: string; enzyme: string; to: string; does?: string }[];
  signals?: Signal[];
  /** A cycle: the last substance goes back to step number `from` (0 = the first); `back` says what goes round. */
  loop?: { from: number; back: string };
  /** What the energy is counted for, e.g. "one glucose". */
  per?: string;
  /** Words for chains where nothing really "piles up" (clotting factors, collagen). */
  words?: { up: string; down: string; askUp: string; askDown: string };
  note: string;
};

export type Level = 'high' | 'low' | 'normal';

export const WORDS = { up: 'Builds up', down: 'Runs short', askUp: 'What piles up just behind the block?', askDown: 'Which shortage matters most?' };
export const wordsOf = (pathway: Pathway) => pathway.words ?? WORDS;

const indexOf = (pathway: Pathway, enzyme: string | null) => pathway.steps.findIndex((step) => step.enzyme === enzyme);
export const chainOf = (pathway: Pathway) => [pathway.start, ...pathway.steps.map((step) => step.to)];

/** What piles up when an enzyme is blocked, the substance just behind the block first. */
export function buildsUp(pathway: Pathway, blocked: string): string[] {
  const index = indexOf(pathway, blocked);
  return index < 0 ? [] : [chainOf(pathway)[index], ...(pathway.steps[index].block?.up ?? [])];
}

/** What runs short, the shortage that matters most first. */
export function runsOut(pathway: Pathway, blocked: string): string[] {
  const index = indexOf(pathway, blocked);
  if (index < 0) return [];
  const block = pathway.steps[index].block;
  const chain = chainOf(pathway).slice(index + 1);
  const first = block?.short ?? chain[chain.length - 1];
  return [...new Set([first, ...(block?.down ?? []), ...chain])];
}

/** The level of every substance on the chain. */
export function levels(pathway: Pathway, blocked: string | null): Record<string, Level> {
  const up = blocked ? buildsUp(pathway, blocked) : [];
  const down = blocked ? runsOut(pathway, blocked) : [];
  return Object.fromEntries(chainOf(pathway).map((name) => [name, up.includes(name) ? 'high' : down.includes(name) ? 'low' : 'normal']));
}

export type BlockedStep = Step & { block: Block };
export const blockedSteps = (pathway: Pathway): BlockedStep[] => pathway.steps.filter((step): step is BlockedStep => !!step.block);

export type Ask = { q: string; right: string; wrong: string[] };

/** The three predictions for one block; `wrong` is the pool the other options are drawn from. */
export function questionsFor(pathway: Pathway, blocked: string): Ask[] {
  const step = blockedSteps(pathway).find((item) => item.enzyme === blocked);
  if (!step) return [];
  const words = wordsOf(pathway);
  const chain = chainOf(pathway);
  const up = buildsUp(pathway, blocked);
  const down = runsOut(pathway, blocked);
  return [
    { q: words.askUp, right: up[0], wrong: chain.filter((name) => name !== up[0] && !up.includes(name)) },
    { q: words.askDown, right: down[0], wrong: [...up, ...chain.filter((name) => !up.includes(name) && !down.includes(name))] },
    { q: 'What would you find?', right: step.block.signs[0], wrong: blockedSteps(pathway).filter((item) => item !== step).map((item) => item.block.signs[0]) },
  ];
}
