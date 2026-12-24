import { type ProblemTemplate, round, show, step } from './types';

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const choose = (n: number, k: number) => fact(n) / fact(k) / fact(n - k);
/** Area under the standard normal curve to the left of z. */
export function phi(z: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = Math.exp((-z * z) / 2) * 0.3989422804 * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - tail : tail;
}

export const STATS: ProblemTemplate[] = [
  {
    id: 'sampling-interval', lesson: 'stats-02', name: 'Systematic sampling', idea: 'The interval k is population ÷ sample. Start at random, then take every kth person.',
    make: (r) => {
      const n = r.pick([20, 25, 40, 50]); const k = r.int(6, 15); const start = r.int(2, 5); const m = r.int(4, 9);
      return { text: `A clinic has ${n * k} patients on its list. You need a systematic sample of ${n}, and your random start is number ${start}.`, steps: [
        step('What is the sampling interval?', k, `${n * k} ÷ ${n} = ${k}.`, [[n, 'That is the sample size.'], [round(1 / k), 'Divide the population by the sample, not the other way round.']]),
        step(`Which number is patient ${m} of your sample?`, start + (m - 1) * k, `${start} + ${m - 1} × ${k} = ${start + (m - 1) * k}.`, [[start + m * k, `Patient ${m} is ${m - 1} intervals from the start.`], [m * k, 'Begin from the random start.']]),
      ] };
    },
  },
  {
    id: 'stratified', lesson: 'stats-02', name: 'Stratified sampling', idea: 'Each group gives the same fraction of its people.',
    make: (r) => {
      const f = r.pick([10, 20, 5]); const a = r.int(4, 12); const b = r.int(4, 12); const c = r.int(3, 9); const n = a + b + c;
      return { text: `A school has ${a * f} first-years, ${b * f} second-years and ${c * f} third-years. You want a stratified sample of ${n}.`, steps: [
        step('How many students are there in all?', n * f, `${a * f} + ${b * f} + ${c * f} = ${n * f}.`),
        step('How many first-years should be in the sample?', a, `${a * f} ÷ ${n * f} × ${n} = ${a}.`, [[round(n / 3), 'That gives each year the same number. Share by size.'], [a * f, 'That is all the first-years.']]),
      ] };
    },
  },
  {
    id: 'mean-sd', lesson: 'stats-03', name: 'Mean, variance and standard deviation', idea: 'Take the mean from each value, square, add, divide by n − 1, then take the root.',
    make: (r) => {
      const d = r.pick([[-3, -1, 0, 1, 3], [-4, -2, 0, 2, 4], [-3, -3, 0, 3, 3], [-6, -2, 2, 2, 4], [-5, -1, 0, 2, 4]] as const); const m = r.int(8, 30); const x = [d[2], d[4], d[0], d[3], d[1]].map((v) => v + m); const ss = d.reduce<number>((t, v) => t + v * v, 0); const sum = m * 5;
      return { text: `Five patients have these values: ${x.join(', ')}.`, steps: [
        step('What is the mean?', m, `${sum} ÷ 5 = ${m}.`, [[sum, 'Now divide by how many there are.'], [sum / 4, 'For the mean, divide by n (5). n − 1 is for the variance.']]),
        step('What is the sum of the squared differences from the mean?', ss, `${d.map((v) => show(v * v)).join(' + ')} = ${ss}.`, [[0, 'The differences always add up to 0. Square each one first.'], [d.reduce<number>((t, v) => t + Math.abs(v), 0), 'You forgot to square the differences.']]),
        step('What is the sample variance?', ss / 4, `${ss} ÷ (5 − 1) = ${show(ss / 4)}.`, [[ss / 5, 'For a sample, divide by n − 1, not n.']], { places: 2 }),
        step('What is the standard deviation, to 2 decimal places?', Math.sqrt(ss / 4), `√${show(ss / 4)} = ${show(Math.sqrt(ss / 4), 2)}.`, [[Math.sqrt(ss / 5), 'You divided by n. For a sample use n − 1.'], [ss / 4, 'That is the variance. Take its square root.']], { places: 2 }),
      ] };
    },
  },
  {
    id: 'grouped-median', lesson: 'stats-03', name: 'The median of a grouped table', idea: 'Find the class that holds the middle value, then go part of the way into it.',
    make: (r) => {
      const w = r.pick([5, 10]); const L = r.int(2, 14) * 10; const F = r.int(8, 15); const f = r.pick([10, 20]); const half = F + r.int(Math.max(2, Math.ceil((f - F + 4) / 2)), f - 2); const n = half * 2; const rest = n - F - f; const lo = L - 0.5; const ans = lo + ((half - F) / f) * w; const f0 = Math.floor(F / 2);
      const cls = (i: number) => `${L + i * w}–${L + i * w + w - 1}`;
      return { text: `A table has classes ${cls(-2)}, ${cls(-1)}, ${cls(0)} and ${cls(1)} (whole numbers), with frequencies ${f0}, ${F - f0}, ${f} and ${rest}.`, steps: [
        step('What is n/2?', half, `The total is ${n}, and half of it is ${half}.`, [[n, 'Halve the total.']]),
        step(`The median is in the class ${cls(0)}. What is its lower boundary?`, lo, `Half a unit below ${L}: ${lo}.`, [[L, 'That is the lower limit. The boundary is half a unit lower.'], [L + 0.5, 'Go half a unit down, not up.']]),
        step('What is the median, to 2 decimal places?', ans, `${lo} + (${half} − ${F}) ÷ ${f} × ${w} = ${show(ans, 2)}.`, [[lo + (half / f) * w, 'First take away the values that lie below this class.'], [L + ((half - F) / f) * w, 'Start from the boundary, not the limit.'], [lo + (half - F) / f, 'Multiply by the class width.']], { places: 2 }),
      ] };
    },
  },
  {
    id: 'addition-rule', lesson: 'stats-04', name: 'Either, both or neither', idea: 'P(A or B) = P(A) + P(B) − P(both). Neither = 1 − that.',
    make: (r) => {
      const both = r.int(5, 15); const a = both + r.int(10, 30); const b = both + r.int(5, 25); const u = a + b - both; const p = (n: number) => show(n / 100);
      return { text: `In a ward, P(high blood pressure) = ${p(a)}, P(diabetes) = ${p(b)} and P(both) = ${p(both)}.`, steps: [
        step('What is P(at least one of them)?', u / 100, `${p(a)} + ${p(b)} − ${p(both)} = ${p(u)}.`, [[(a + b) / 100, 'Those with both were counted twice. Take P(both) away.'], [(a * b) / 10000, 'That would be “both”, and only if they were independent.']]),
        step('What is P(neither)?', 1 - u / 100, `1 − ${p(u)} = ${show(1 - u / 100)}.`, [[(1 - a / 100) * (1 - b / 100), 'That works only if the two are independent, which was not said.']]),
        step('Given that a patient has diabetes, what is P(high blood pressure)? (3 decimal places)', both / b, `P(both) ÷ P(diabetes) = ${p(both)} ÷ ${p(b)} = ${show(both / b, 3)}.`, [[both / a, 'You divided by P(high blood pressure). Divide by what is given: diabetes.'], [both / 100, 'That is P(both) in the whole ward. Now look only at those with diabetes.']], { places: 3 }),
      ] };
    },
  },
  {
    id: 'screening', lesson: 'stats-04', name: 'A screening test and Bayes’ theorem', idea: 'Imagine 10,000 people. Count the true and the false positives.',
    make: (r) => {
      const prev = r.pick([1, 2, 5, 10]); const sens = r.pick([80, 90, 95]); const spec = r.pick([90, 95, 80]); const D = prev * 100; const H = 10000 - D; const tp = (D * sens) / 100; const fp = (H * (100 - spec)) / 100;
      return { text: `${prev}% of a population has a disease. A test has sensitivity ${sens}% and specificity ${spec}%. Think of 10,000 people.`, steps: [
        step('How many have the disease and test positive?', tp, `${D} are ill, and ${sens}% of them test positive: ${tp}.`, [[D, 'That is everyone who is ill. The test misses some.'], [sens * 100, `Only ${D} people are ill. Take ${sens}% of those.`]]),
        step('How many are healthy but test positive?', fp, `${H} are healthy, and ${100 - spec}% of them test positive: ${fp}.`, [[(H * spec) / 100, 'Those are the healthy people who correctly test negative.'], [(D * (100 - spec)) / 100, 'Use the healthy people for false positives.']]),
        step('A person tests positive. What is the chance that they are ill? (3 decimal places)', tp / (tp + fp), `${tp} ÷ (${tp} + ${fp}) = ${show(tp / (tp + fp), 3)}.`, [[sens / 100, 'That is the sensitivity: the chance of a positive test if ill. Turn it round.'], [tp / fp, 'Divide by all the positives, true and false.'], [tp / 10000, 'Look only at those who test positive.']], { places: 3 }),
      ] };
    },
  },
  {
    id: 'expected-value', lesson: 'stats-05', name: 'Mean and variance of a random variable', idea: 'E(X) = Σx·P(x). Var(X) = E(X²) − [E(X)]².',
    make: (r) => {
      const p = r.pick([[1, 3, 4, 2], [2, 4, 3, 1], [1, 2, 3, 4], [3, 3, 2, 2], [2, 3, 3, 2]] as const); const E = p.reduce<number>((t, v, i) => t + v * i, 0) / 10; const E2 = p.reduce<number>((t, v, i) => t + v * i * i, 0) / 10; const k = r.int(0, 3);
      return { text: `X takes the values 0, 1, 2 and 3 with probabilities ${p.map((v, i) => (i === k ? 'k' : show(v / 10))).join(', ')}.`, steps: [
        step('What is k?', p[k] / 10, `The probabilities add up to 1, so k = 1 − ${show(1 - p[k] / 10)} = ${show(p[k] / 10)}.`, [[0.25, 'They are not all equal. Make them add up to 1.']]),
        step('What is E(X)?', E, `${p.map((v, i) => `${i} × ${show(v / 10)}`).join(' + ')} = ${show(E)}.`, [[1.5, 'That is the plain average of the values. Weight each by its probability.']]),
        step('What is E(X²)?', E2, `${p.map((v, i) => `${i * i} × ${show(v / 10)}`).join(' + ')} = ${show(E2)}.`, [[E * E, 'That is E(X) squared. Square each value first, then weight it.']]),
        step('What is Var(X)?', E2 - E * E, `${show(E2)} − ${show(E)}² = ${show(E2 - E * E)}.`, [[E2, 'Take away the square of the mean.'], [E2 - E, 'Square the mean before you take it away.']]),
      ] };
    },
  },
  {
    id: 'binomial', lesson: 'stats-05', name: 'Binomial probability', idea: 'P(X = r) = nCr × pʳ × (1 − p)ⁿ⁻ʳ.',
    make: (r) => {
      const n = r.int(4, 7); const k = r.int(1, 3); const p = r.pick([0.2, 0.3, 0.4, 0.1]); const C = choose(n, k); const one = p ** k * (1 - p) ** (n - k); const none = (1 - p) ** n;
      return { text: `${show(p * 100)}% of patients get a side effect. ${n} patients take the drug.`, steps: [
        step(`In how many ways can ${k} of the ${n} be affected?`, C, `${n}C${k} = ${C}.`, [[fact(n) / fact(n - k), 'Order does not matter. Use a combination.']]),
        step(`What is P(exactly ${k} affected), to 3 decimal places?`, C * one, `${C} × ${p}^${k} × ${show(1 - p)}^${n - k} = ${show(C * one, 3)}.`, [[one, `Multiply by the ${C} ways it can happen.`], [C * p ** k, 'The others must not be affected: include (1 − p) for each of them.']], { places: 3 }),
        step('What is P(at least one affected), to 3 decimal places?', 1 - none, `1 − P(none) = 1 − ${show(1 - p)}^${n} = ${show(1 - none, 3)}.`, [[none, 'That is P(none). Take it from 1.'], [n * p, 'You cannot just add the chances up. Use 1 − P(none).']], { places: 3 }),
        step('How many do you expect to be affected?', n * p, `np = ${n} × ${p} = ${show(n * p)}.`, [[n * p * (1 - p), 'That is the variance, npq. The mean is np.']]),
      ] };
    },
  },
  {
    id: 'poisson', lesson: 'stats-05', name: 'Poisson: rare events in a fixed time', idea: 'P(X = r) = e^(−λ) λʳ / r!. Change λ if the time changes.',
    make: (r) => {
      const l = r.int(1, 6); const h = l < 3 ? 2 : 0.5; const L = l * h; const k = r.int(1, 2); const P = (Math.exp(-L) * L ** k) / fact(k); const w = h === 2 ? '2 hours' : 'half an hour';
      return { text: `An emergency unit receives ${l} patient${l === 1 ? '' : 's'} an hour on average.`, steps: [
        step(`What is λ for ${w}?`, L, `${l} × ${h} = ${L}.`, [[l, `That is for one hour. Change it to ${w}.`]]),
        step(`What is P(no patients in ${w}), to 3 decimal places?`, Math.exp(-L), `e^(−${L}) = ${show(Math.exp(-L), 3)}.`, [[Math.exp(-l), `Use λ for ${w}.`], [0, 'It is unlikely, but not impossible.']], { places: 3 }),
        step(`What is P(exactly ${k} in ${w}), to 3 decimal places?`, P, `${show(Math.exp(-L), 4)} × ${L}^${k} ÷ ${fact(k)} = ${show(P, 3)}.`, [[P * fact(k), `Divide by ${k}!.`], [(Math.exp(-l) * l ** k) / fact(k), `Use λ for ${w}.`]], { places: 3 }),
      ] };
    },
  },
  {
    id: 'normal', lesson: 'stats-06', name: 'The normal curve and z', idea: 'z = (x − mean) ÷ SD says how many SDs from the mean. The table then gives the area to the left.',
    make: (r) => {
      const m = r.pick([100, 120, 70, 170]); const s = r.pick([5, 10, 8, 4]); const z = r.pick([0.5, 1, 1.5, 2, 1.25]); const x = m + z * s; const A = round(phi(z));
      return { text: `A measurement is normally distributed with mean ${m} and standard deviation ${s}. (From the z table, the area to the left of z = ${z} is ${show(A)}.)`, steps: [
        step(`What is z for a value of ${show(x)}?`, z, `(${show(x)} − ${m}) ÷ ${s} = ${z}.`, [[x - m, 'Divide by the standard deviation.'], [(x - m) / (s * s), 'Divide by the SD, not the variance.'], [x / s, 'Take the mean away first.']]),
        step(`What is P(X > ${show(x)}), to 3 decimal places?`, 1 - A, `1 − ${show(A)} = ${show(1 - A, 3)}.`, [[A, 'That is the area to the left. “More than” is the area to the right.'], [A - 0.5, 'That is the area between the mean and x.']], { places: 3 }),
        step(`What is P(${show(m - z * s)} < X < ${show(x)}), to 3 decimal places?`, 2 * A - 1, `The two tails are equal, so 1 − 2 × ${show(1 - A)} = ${show(2 * A - 1, 3)}.`, [[A, 'Take away the left tail too.'], [A - 0.5, 'That is only the upper half. Double it.']], { places: 3 }),
      ] };
    },
  },
  {
    id: 'uniform', lesson: 'stats-06', name: 'The uniform distribution', idea: 'The height is 1 ÷ (b − a), so a probability is width ÷ whole width.',
    make: (r) => {
      const a = r.int(0, 6); const w = r.pick([10, 12, 20, 15]); const b = a + w; const c = a + r.int(2, 5); const d = c + r.int(2, 4);
      return { text: `A waiting time is uniform between ${a} and ${b} minutes.`, steps: [
        step('What is the mean waiting time?', (a + b) / 2, `(${a} + ${b}) ÷ 2 = ${(a + b) / 2}.`, [[w / 2, 'Add the ends and halve. You subtracted them.']], { unit: 'min' }),
        step('What is the variance, to 2 decimal places?', (w * w) / 12, `(${b} − ${a})² ÷ 12 = ${show((w * w) / 12, 2)}.`, [[w / 12, 'Square the width first.'], [w / Math.sqrt(12), 'That is the standard deviation.']], { places: 2 }),
        step(`What is P(between ${c} and ${d} minutes), to 3 decimal places?`, (d - c) / w, `(${d} − ${c}) ÷ ${w} = ${show((d - c) / w, 3)}.`, [[d / w, 'Take the lower time away first.'], [(d - c) / b, `Divide by the whole width, ${w}.`]], { places: 3 }),
      ] };
    },
  },
];
