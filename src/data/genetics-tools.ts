// Punnett squares and pedigrees to practise on (owner, 2026-12-23: "genetics tools"), on the Medical
// Genetics lessons that teach them. Pure: crosses are worked out from the gametes, and families are
// made by passing alleles down three generations, so every answer comes from the genetics itself.
// Checked by tests/genetics-tools.test.mjs.
import type { Rng } from '@/data/worked-problems/types';

// ─── Punnett squares ─────────────────────────────────────────────────────────

export type CrossKind = {
  id: string;
  name: string;
  about: string;
  mothers: readonly string[];
  fathers: readonly string[];
  phenotype: (genotype: string) => string;
  /** The outcome the question asks about. */
  target: string;
};

// A genotype is two alleles written together (Aa, AS); X-linked ones are "X^A X^a" and "X^A Y".
const alleles = (genotype: string): [string, string] => {
  const parts = genotype.includes(' ') ? genotype.split(' ') : [...genotype];
  return [parts[0], parts[1]];
};
export const gametes = alleles;

const ORDER = ['X^A', 'X^a', 'Y', 'Iᴬ', 'Iᴮ', 'i', 'A', 'S', 'a', 'R', 'W'];
const join = (a: string, b: string) => {
  const pair = [a, b].sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y));
  return pair.join(pair.some((item) => item.length > 1) || pair.includes('i') ? ' ' : '');
};

/** The four boxes: mother's gametes down the side, father's along the top. */
export function punnett(mother: string, father: string): string[][] {
  return alleles(mother).map((m) => alleles(father).map((f) => join(m, f)));
}

export function share(kind: CrossKind, mother: string, father: string, phenotype = kind.target): number {
  return punnett(mother, father).flat().filter((genotype) => kind.phenotype(genotype) === phenotype).length / 4;
}

export function tally(items: readonly string[]): { name: string; count: number }[] {
  const out = new Map<string, number>();
  for (const item of items) out.set(item, (out.get(item) ?? 0) + 1);
  return [...out].map(([name, count]) => ({ name, count }));
}

export const CROSSES: readonly CrossKind[] = [
  {
    id: 'recessive', name: 'Recessive (albinism)', about: 'A makes pigment and is dominant. a does not. Only aa has albinism; Aa is a healthy carrier.',
    mothers: ['AA', 'Aa', 'aa'], fathers: ['AA', 'Aa', 'aa'], target: 'Albinism',
    phenotype: (g) => (g === 'aa' ? 'Albinism' : g === 'Aa' ? 'Carrier' : 'Unaffected'),
  },
  {
    id: 'sickle', name: 'Sickle cell', about: 'A is normal haemoglobin and S is sickle haemoglobin. AS has the trait; SS has the disease.',
    mothers: ['AA', 'AS', 'SS'], fathers: ['AA', 'AS', 'SS'], target: 'Sickle cell disease',
    phenotype: (g) => (g === 'SS' ? 'Sickle cell disease' : g === 'AS' ? 'Sickle cell trait' : 'Normal'),
  },
  {
    id: 'xlinked', name: 'X-linked (haemophilia)', about: 'The gene is on the X. A male has one X, so one faulty copy affects him. A female needs two.',
    mothers: ['X^A X^A', 'X^A X^a', 'X^a X^a'], fathers: ['X^A Y', 'X^a Y'], target: 'Affected son',
    phenotype: (g) => (g === 'X^a Y' ? 'Affected son' : g === 'X^A Y' ? 'Unaffected son' : g === 'X^a X^a' ? 'Affected daughter' : g === 'X^A X^a' ? 'Carrier daughter' : 'Unaffected daughter'),
  },
  {
    id: 'abo', name: 'ABO blood groups', about: 'Iᴬ and Iᴮ are codominant: both show. i is recessive to both, so group O is ii.',
    mothers: ['Iᴬ Iᴬ', 'Iᴬ i', 'Iᴮ i', 'Iᴬ Iᴮ', 'i i'], fathers: ['Iᴮ Iᴮ', 'Iᴮ i', 'Iᴬ i', 'Iᴬ Iᴮ', 'i i'], target: 'Group O',
    phenotype: (g) => (g === 'i i' ? 'Group O' : g === 'Iᴬ Iᴮ' ? 'Group AB' : g.includes('Iᴬ') ? 'Group A' : 'Group B'),
  },
  {
    id: 'incomplete', name: 'Incomplete dominance (flower colour)', about: 'Neither allele hides the other: RR is red, WW is white, and RW is pink, in between.',
    mothers: ['RR', 'RW', 'WW'], fathers: ['RR', 'RW', 'WW'], target: 'Pink',
    phenotype: (g) => (g === 'RR' ? 'Red' : g === 'WW' ? 'White' : 'Pink'),
  },
];

/** "X^A X^a" as it is written on paper. */
export const allele = (text: string) => text.replace(/X\^A/g, 'Xᴬ').replace(/X\^a/g, 'Xᵃ');

export const SHARES = [0, 0.25, 0.5, 0.75, 1] as const;
export const shareText = (n: number) => (n === 0 ? 'None' : n === 1 ? 'All' : n === 0.25 ? '1 in 4' : n === 0.5 ? '1 in 2' : '3 in 4');

// ─── Pedigrees ───────────────────────────────────────────────────────────────

export type Mode = 'AD' | 'AR' | 'XD' | 'XR' | 'MT';
export const MODES: readonly Mode[] = ['AD', 'AR', 'XD', 'XR', 'MT'];
export const MODE_NAMES: Record<Mode, string> = { AD: 'Autosomal dominant', AR: 'Autosomal recessive', XD: 'X-linked dominant', XR: 'X-linked recessive', MT: 'Mitochondrial' };

type Sex = 'm' | 'f';
export type Person = { label: string; sex: Sex; affected: boolean };
export type Couple = { father: Person; mother: Person; children: Child[] };
export type Child = Person & { family?: Couple };
export type Pedigree = { mode: Mode; top: Couple };

// Genotype: how many disease alleles (0–2; a male has at most one X-linked copy).
const copies = (mode: Mode, sex: Sex) => (mode === 'MT' || (sex === 'm' && mode[0] === 'X') ? [0, 1] : [0, 1, 2]);
const shows = (mode: Mode, sex: Sex, n: number) => (mode === 'AR' ? n === 2 : mode === 'XR' ? (sex === 'm' ? n === 1 : n === 2) : n >= 1);
/** The disease-allele counts a child can have. */
function kids(mode: Mode, father: number, mother: number, sex: Sex): number[] {
  const from = (n: number) => (n === 0 ? [0] : n === 1 ? [0, 1] : [1]);
  if (mode === 'MT') return [mother];
  if (mode[0] === 'A') return from(father).flatMap((a) => from(mother).map((b) => a + b));
  return sex === 'm' ? from(mother) : from(mother).map((b) => father + b);
}

/** Could this family have come about with this kind of inheritance at all (everyone who carries it shows it as expected)? */
export function fits(top: Couple, mode: Mode): boolean {
  const possible = (person: Person) => copies(mode, person.sex).filter((n) => shows(mode, person.sex, n) === person.affected);
  const couple = (family: Couple, fathers: number[], mothers: number[]): boolean =>
    fathers.some((f) => mothers.some((m) => family.children.every((child) =>
      kids(mode, f, m, child.sex).some((n) => {
        if (shows(mode, child.sex, n) !== child.affected) return false;
        if (!child.family) return true;
        return child.sex === 'm' ? couple(child.family, [n], possible(child.family.mother)) : couple(child.family, possible(child.family.father), [n]);
      })))) ;
  return couple(top, possible(top.father), possible(top.mother));
}

export const couples = (top: Couple): Couple[] => [top, ...top.children.flatMap((child) => (child.family ? [child.family] : []))];

/** What in the family rules this kind of inheritance out, naming the people; null when nothing does. */
export function ruledOut(top: Couple, mode: Mode): string | null {
  for (const { father, mother, children } of couples(top)) {
    for (const child of children) {
      const who = child.label;
      if ((mode === 'AD' || mode === 'XD') && child.affected && !father.affected && !mother.affected) return `${who} is affected but neither parent is. A dominant trait would show in a parent.`;
      if (mode === 'XD' && child.sex === 'm' && child.affected && father.affected && !mother.affected) return `${father.label} passed it to his son ${who}. A father gives his son his Y, never his X.`;
      if (mode === 'XD' && child.sex === 'f' && !child.affected && father.affected) return `${father.label} is affected but his daughter ${who} is not. Every daughter gets her father’s only X.`;
      if (mode === 'XR' && child.sex === 'm' && !child.affected && mother.affected) return `${mother.label} is affected but her son ${who} is not. Both of her X chromosomes would be faulty, so every son would be affected.`;
      if (mode === 'XR' && child.sex === 'f' && child.affected && !father.affected) return `${who} is an affected daughter with an unaffected father. She would need a faulty X from him, and he would then be affected himself.`;
      if (mode === 'MT' && child.affected && !mother.affected) return `${who} is affected but the mother, ${mother.label}, is not. Mitochondria come only from the mother.`;
      if (mode === 'MT' && !child.affected && mother.affected) return `${mother.label} is affected but her child ${who} is not. A mother gives her mitochondria to every child.`;
    }
  }
  return null;
}

// Not impossible, but it would take a coincidence: [the true mode][the wrong one].
const UNLIKELY: Partial<Record<Mode, Partial<Record<Mode, string>>>> = {
  AD: { AR: 'It appears in every generation. For a recessive trait, healthy people who married into the family would each have to be carriers, which is unlikely.' },
  XD: {
    AR: 'It appears in every generation. For a recessive trait, healthy people who married in would have to be carriers, which is unlikely.',
    AD: 'It is not impossible, but the affected father passed it to all his daughters and to none of his sons. With an autosomal gene, sons and daughters would be affected alike.',
  },
  XR: { AR: 'It is not impossible, but only males are affected, and they are related through unaffected women. An autosomal trait would affect both sexes.' },
  MT: {
    AR: 'Every child of an affected mother is affected, and none of an affected father’s. A recessive trait does not do that.',
    AD: 'It is not impossible, but every child of an affected mother is affected and none of an affected father’s. An autosomal gene passes from both, to about half the children.',
  },
};

const WHY: Record<Mode, string> = {
  AD: 'Every affected person has an affected parent, both sexes are affected, and a father passed it to his son.',
  AR: 'Unaffected parents have affected children, daughters as well as sons. Both parents are carriers.',
  XD: 'An affected father has only affected daughters and only unaffected sons, while an affected mother passes it to some sons and some daughters.',
  XR: 'Only males are affected, and unaffected carrier women pass it on.',
  MT: 'An affected mother passes it to all her children, and an affected father to none of his.',
};
export const whyMode = (mode: Mode) => WHY[mode];
export const whyNot = (pedigree: Pedigree, mode: Mode): string => ruledOut(pedigree.top, mode) ?? UNLIKELY[pedigree.mode]?.[mode] ?? '';

/** A new family of three generations that shows its kind of inheritance clearly. */
export function makePedigree(mode: Mode, r: Rng): Pedigree {
  for (let tries = 0; tries < 20000; tries += 1) {
    const top = family(mode, r);
    if (clear(mode, top)) return { mode, top };
  }
  throw new Error(`No clear ${mode} family found`);
}

function family(mode: Mode, r: Rng): Couple {
  const person = (label: string, sex: Sex, n: number): Person => ({ label, sex, affected: shows(mode, sex, n) });
  const start: Record<Mode, [number, number]> = { AD: r.pick([[1, 0], [0, 1]]), AR: [1, 1], XD: [1, 0], XR: [0, 1], MT: [0, 1] };
  const [f, m] = start[mode];
  let second = 0;
  let third = 0;
  const children: Child[] = [0, 1, 2, 3].map((place) => {
    const sex: Sex = r.pick(['m', 'f']);
    const n = r.pick(kids(mode, f, m, sex));
    const own = { place, sex, n };
    const married = place === 0 || place === 3;
    // The partner stands on the outer side of the second and the inner side of the first.
    if (!married) return person(`II-${(second += 1)}`, sex, n);
    const left = place === 3 && sex === 'f';
    const otherSex: Sex = sex === 'm' ? 'f' : 'm';
    const otherN = mode === 'AR' ? r.pick([0, 1, 1]) : 0;
    const swap = left || (place === 0 && sex === 'f');
    const first = `II-${(second += 1)}`;
    const next = `II-${(second += 1)}`;
    const self = person(swap ? next : first, own.sex, own.n);
    const partner = person(swap ? first : next, otherSex, otherN);
    const father = sex === 'm' ? self : partner;
    const mother = sex === 'm' ? partner : self;
    const fatherN = sex === 'm' ? n : otherN;
    const motherN = sex === 'm' ? otherN : n;
    const grand: Child[] = [0, 1, 2, 3].map(() => {
      const s: Sex = r.pick(['m', 'f']);
      return person(`III-${(third += 1)}`, s, r.pick(kids(mode, fatherN, motherN, s)));
    });
    return { ...self, family: { father, mother, children: grand } };
  });
  return { father: person('I-1', 'm', f), mother: person('I-2', 'f', m), children };
}

function clear(mode: Mode, top: Couple): boolean {
  const everyone = couples(top);
  const below = everyone.slice(1);
  const third = below.flatMap((item) => item.children);
  const affected = [...top.children, ...third].filter((person) => person.affected);
  const men = affected.filter((person) => person.sex === 'm').length;
  const women = affected.length - men;
  // Both married branches should teach something, and not everyone may be affected.
  if (affected.length < 3 || !third.some((person) => person.affected)) return false;
  if (mode === 'XR' ? women > 0 || !below.some((item) => !item.mother.affected && !item.father.affected && item.children.some((child) => child.affected)) : !men || !women) return false;
  if (mode === 'XD' && (!below.some((item) => item.mother.affected && item.children.some((c) => c.affected && c.sex === 'm') && item.children.some((c) => c.affected && c.sex === 'f')) || top.children.filter((c) => c.sex === 'f').length < 2 || top.children.filter((c) => c.sex === 'm').length < 2)) return false;
  if (mode === 'AR' && !everyone.some((item) => !item.father.affected && !item.mother.affected && item.children.some((child) => child.affected && child.sex === 'f'))) return false;
  if (mode === 'AD' && !everyone.some((item) => item.father.affected && item.children.some((child) => child.affected && child.sex === 'm'))) return false;
  if (mode === 'MT' && !(below.some((item) => item.father.affected) && below.some((item) => item.mother.affected))) return false;
  return MODES.every((other) => other === mode || !!ruledOut(top, other) || !!UNLIKELY[mode]?.[other]);
}
