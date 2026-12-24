// Worked problems with changing numbers (owner, 2026-12-23): Algebra, Statistics and Biological
// Chemistry. A template makes a new problem each time from a seed; every step has its answer, how it
// is worked out, and the slips learners make with the answer each slip gives, so a wrong answer can be
// told what went wrong. Pure; checked by tests/worked-problems.test.mjs.

export type Slip = { value: number; why: string };
export type ProblemStep = {
  ask: string;
  answer: number;
  unit?: string;
  how: string; // the working, with this problem's numbers
  slips: Slip[];
  /** Decimal places asked for (whole numbers and exact decimals when left out). */
  places?: number;
  /** Pick one instead of typing: `answer` and the slips are positions in this list. */
  choices?: readonly string[];
};
export type Problem = { text: string; steps: ProblemStep[] };
export type ProblemTemplate = { id: string; lesson: string; also?: readonly string[]; name: string; idea: string; make: (r: Rng) => Problem };

export type Rng = {
  int: (min: number, max: number) => number;
  /** A whole number that is not zero. */
  nonzero: (min: number, max: number) => number;
  pick: <T>(list: readonly T[]) => T;
};

export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));
  return {
    int,
    nonzero: (min, max) => { let n = 0; while (n === 0) n = int(min, max); return n; },
    pick: (list) => list[int(0, list.length - 1)],
  };
}

export const round = (n: number, places = 4) => { const k = 10 ** places; const v = Math.round((n + Number.EPSILON * Math.sign(n)) * k) / k; return Object.is(v, -0) ? 0 : v; };
/** A number as written in a problem: a real minus sign, at most `places` decimals. */
export const show = (n: number, places = 4) => String(round(n, places)).replace('-', '−');
/** A number that follows another: "+ 3" or "− 3". */
export const signed = (n: number) => (n < 0 ? `− ${show(-n)}` : `+ ${show(n)}`);
/** A coefficient before a letter: 1 is left out. */
export const coef = (n: number) => (n === 1 ? '' : n === -1 ? '−' : show(n));

/** What a learner typed: 12, −3, 0.75, 3/4, 1,200, 45%, 2.5e3. Null when it is not a number. */
export function readNumber(typed: string): number | null {
  const text = typed.trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/,(?=\d{3}(\D|$))/g, '').replace(/,/g, '.').replace(/%$/, '').replace(/[×x]10\^?/i, 'e');
  const fraction = text.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (fraction) return Number(fraction[2]) === 0 ? null : Number(fraction[1]) / Number(fraction[2]);
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(text) ? Number(text) : null;
}

/** Right when it rounds to the answer (one unit in the last place asked for is allowed). */
export function sameNumber(value: number, answer: number, places?: number) {
  const room = places === undefined ? Math.max(0.0006, Math.abs(answer) * 1e-6) : 1.01 * 10 ** -places;
  return Math.abs(value - answer) <= room;
}

export type Marking = { right: boolean; why?: string };
export function markStep(step: ProblemStep, value: number): Marking {
  if (sameNumber(value, step.answer, step.places)) return { right: true };
  const slip = step.slips.find((item) => sameNumber(value, item.value, step.places));
  if (slip) return { right: false, why: slip.why };
  if (step.answer !== 0 && sameNumber(value, -step.answer, step.places)) return { right: false, why: 'The size is right but the sign is wrong. Check each minus sign.' };
  return { right: false };
}

const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Working as it is written by hand: 12 + (−16), 4 × 7 rather than 4 × (7), and 2⁵ rather than 2^5. */
const tidy = (text: string) =>
  text
    .replace(/([+−×÷]) −(\d+(?:\.\d+)?)/g, '$1 (−$2)')
    .replace(/(^|[ =])\((\d+(?:\.\d+)?)\)/g, '$1$2')
    .replace(/−1x/g, '−x')
    .replace(/\^(\d+)/g, (_, digits: string) => [...digits].map((digit) => UP[Number(digit)]).join(''));

/** Shorthand for a step; slips that happen to equal the answer (or each other) are dropped. */
export function step(ask: string, answer: number, how: string, slips: [number, string][] = [], more: { unit?: string; places?: number; choices?: readonly string[] } = {}): ProblemStep {
  const value = round(answer, more.places ?? 6);
  const kept: Slip[] = [];
  for (const [n, why] of slips) if (Number.isFinite(n) && !sameNumber(n, value, more.places) && !kept.some((item) => sameNumber(item.value, n, more.places))) kept.push({ value: n, why });
  return { ask, answer: value, how: tidy(how), slips: kept, ...more };
}
