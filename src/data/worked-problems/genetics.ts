import { type ProblemTemplate, round, show, step } from './types';

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
// The value χ² must pass for p to fall below 0.05, by degrees of freedom.
const CRITICAL: Record<number, number> = { 1: 3.84, 2: 5.99, 3: 7.81 };

export const GENETICS: ProblemTemplate[] = [
  {
    id: 'chi-square', lesson: 'medgen-probability', also: ['medgen-08'], name: 'Chi-square: does the ratio fit?', idea: 'χ² = Σ(o − e)²/e, with one fewer degree of freedom than there are classes. Above the critical value, reject.',
    make: (r) => {
      const [ratio, names] = r.pick([[[3, 1], ['tall', 'short']], [[1, 1], ['red-eyed', 'white-eyed']], [[1, 2, 1], ['red', 'pink', 'white']], [[9, 3, 3, 1], ['round yellow', 'round green', 'wrinkled yellow', 'wrinkled green']]] as [number[], string[]][]);
      const sum = ratio.reduce((a, b) => a + b, 0); const k = (sum === 16 ? r.pick([10, 20]) : r.pick([20, 25, 40])) ; const e = ratio.map((n) => n * k); const n = sum * k;
      const wide = r.pick([0.4, 0.5, 1.4, 1.6]); const o = e.map((v) => v + Math.round((r.pick([-1, 1]) * wide * Math.sqrt(v) * r.int(6, 10)) / 10)); o[0] += n - o.reduce((a, b) => a + b, 0);
      const parts = o.map((v, i) => (v - e[i]) ** 2 / e[i]); const chi = parts.reduce((a, b) => a + b, 0); const df = ratio.length - 1; const crit = CRITICAL[df]; const reject = chi > crit;
      return { text: `A cross should give ${ratio.join(' : ')}. Among ${n} offspring you count ${o.map((v, i) => `${v} ${names[i]}`).join(', ')}.`, steps: [
        step(`How many ${names[0]} did you expect?`, e[0], `${n} × ${ratio[0]}/${sum} = ${e[0]}.`, [[n / ratio.length, 'That shares them equally. Use the ratio.'], [o[0], 'That is what you counted. Expected comes from the ratio.']]),
        step('What is χ², to 2 decimal places?', chi, `${o.map((v, i) => `(${v} − ${e[i]})²/${e[i]}`).join(' + ')} = ${show(chi, 2)}.`, [[o.reduce((t, v, i) => t + (v - e[i]) ** 2, 0), 'Divide each squared difference by its expected number.'], [o.reduce((t, v, i) => t + (v - e[i]) ** 2 / v, 0), 'Divide by the expected number, not the observed.'], [parts[0], 'That is one class only. Add them all.'], [0, 'The differences add up to 0. Square each one first.']], { places: 2 }),
        step('How many degrees of freedom?', df, `${ratio.length} classes − 1 = ${df}.`, [[ratio.length, 'One fewer than the number of classes.'], [n - 1, 'Count the classes, not the offspring.']]),
        step(`The critical value for p = 0.05 is ${crit}. What do you conclude?`, reject ? 1 : 0, reject ? `${show(chi, 2)} is above ${crit}, so p is below 0.05: the difference is too big to be chance. Reject the ratio.` : `${show(chi, 2)} is below ${crit}, so p is above 0.05: chance can explain the difference. The ratio is not rejected (which does not prove it).`, [[reject ? 0 : 1, 'A large χ² means a large difference from what you expected. Compare it with the critical value again.']], { choices: ['It fits: do not reject the ratio', 'It does not fit: reject the ratio'] }),
      ] };
    },
  },
  {
    id: 'children-binomial', lesson: 'medgen-probability', name: 'How many of the children?', idea: 'n!/(s! t!) counts the orders; multiply by each child’s chance.',
    make: (r) => {
      const n = r.int(3, 5); const s = r.int(1, n - 1); const t = n - s; const C = fact(n) / fact(s) / fact(t); const p = 0.25; const each = p ** s * (1 - p) ** t;
      return { text: `Both parents carry a recessive disease (Aa × Aa). They plan ${n} children. How likely is it that exactly ${s} of them will be affected?`, steps: [
        step('What is the chance that one child is affected?', p, 'Aa × Aa gives 1 aa in 4: 0.25.', [[0.5, 'That is the chance of being a carrier.'], [0.75, 'That is the chance of being unaffected.']]),
        step(`In how many orders can ${s} of the ${n} be affected?`, C, `${n}!/(${s}! ${t}!) = ${C}.`, [[fact(n), `Divide by ${s}! and ${t}!.`], [1, 'The affected child could be any one of them, not only the first.']]),
        step(`What is the chance that exactly ${s} are affected, to 3 decimal places?`, C * each, `${C} × 0.25^${s} × 0.75^${t} = ${show(C * each, 3)}.`, [[each, `That is for one order only. Multiply by ${C}.`], [C * p ** s, 'The other children must be unaffected: include 0.75 for each of them.'], [s / n, 'That is the share you are asking about, not its chance.']], { places: 3 }),
      ] };
    },
  },
  {
    id: 'healthy-sib', lesson: 'medgen-04', also: ['medgen-probability'], name: 'Is the healthy brother a carrier?', idea: 'Once you know he is healthy, aa is ruled out: only 3 boxes are left, and 2 of them are carriers.',
    make: (r) => {
      const rate = r.pick([10, 20, 25, 50, 40]); const [name, person] = r.pick([['Kofi', 'sister'], ['Ama', 'brother'], ['Yaw', 'brother'], ['Esi', 'sister']] as const);
      return { text: `${name} is healthy, but has a ${person} with albinism (recessive). Both parents are healthy. ${name} marries someone unrelated from a population where 1 person in ${rate} is a carrier.`, steps: [
        step(`What is the chance that ${name} is a carrier? (3 decimal places, or a fraction)`, 2 / 3, `Aa × Aa gives AA, Aa, Aa, aa. ${name} is not aa, so 2 of the 3 left are carriers: 2/3.`, [[0.5, `That counts aa too, but ${name} is healthy, so aa is ruled out.`], [0.75, 'That is the chance of being healthy.'], [0.25, 'That is the chance of being affected.']], { places: 3 }),
        step('If both partners are carriers, what is the chance that a child is affected?', 0.25, 'Aa × Aa: 1 in 4.', [[0.5, 'That is the chance of being a carrier.']]),
        step('So what is the chance that their first child is affected, to 4 decimal places?', (2 / 3) * (1 / rate) * 0.25, `All three must happen: 2/3 × 1/${rate} × 1/4 = ${show((2 / 3 / rate) * 0.25, 4)}.`, [[0.25, 'First both partners must be carriers. Multiply by those chances.'], [2 / 3 / rate, 'Now multiply by 1/4 for the child.'], [round(2 / 3 + 1 / rate + 0.25), '“And” means multiply, not add.'], [0.5 / rate * 0.25, 'Use 2/3 for the healthy partner, not 1/2.']], { places: 4 }),
      ] };
    },
  },
  {
    id: 'dihybrid', lesson: 'medgen-04', name: 'Two genes at once', idea: 'For genes that assort independently, do each gene by itself, then multiply.',
    make: (r) => {
      const [a, pa] = r.pick([['Aa × Aa', 0.75], ['Aa × aa', 0.5]] as const); const [b, pb] = r.pick([['Bb × Bb', 0.75], ['Bb × bb', 0.5]] as const); const n = r.pick([160, 320, 480]); const both = pa * pb; const neither = (1 - pa) * (1 - pb);
      return { text: `Parents are crossed for two genes on different chromosomes: ${a} and ${b}. A and B are dominant, and there are ${n} offspring.`, steps: [
        step('What is the chance of showing A?', pa, `${a} gives ${pa === 0.75 ? '3 in 4' : '1 in 2'}.`, [[1 - pa, 'That is the chance of aa.']]),
        step('What is the chance of showing both A and B? (up to 4 decimal places)', both, `${pa} × ${pb} = ${both}.`, [[pa + pb, '“And” means multiply, not add.'], [neither, 'That is the chance of showing neither.']]),
        step(`Among the ${n} offspring, how many should show neither?`, n * neither, `${n} × ${1 - pa} × ${1 - pb} = ${n * neither}.`, [[n * (1 - both), 'That includes those who show just one of them.'], [n * both, 'Those show both.']]),
      ] };
    },
  },
];
