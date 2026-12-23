import { type ProblemTemplate, round, show, step } from './types';

export const BIOLCHEM: ProblemTemplate[] = [
  {
    id: 'particles', lesson: 'biolchem-03', name: 'Protons, neutrons and electrons', idea: 'Protons = atomic number. Neutrons = mass number − protons. An ion has gained or lost electrons only.',
    make: (r) => {
      const [name, z, a, c] = r.pick([['Na⁺', 11, 23, 1], ['Mg²⁺', 12, 24, 2], ['Cl⁻', 17, 35, -1], ['K⁺', 19, 39, 1], ['Ca²⁺', 20, 40, 2], ['Fe²⁺', 26, 56, 2], ['Fe³⁺', 26, 56, 3], ['Zn²⁺', 30, 65, 2], ['S²⁻', 16, 32, -2]] as const);
      return { text: `The ion ${name} has atomic number ${z} and mass number ${a}.`, steps: [
        step('How many protons does it have?', z, `The atomic number: ${z}.`, [[a, 'That is the mass number, protons and neutrons together.']]),
        step('How many neutrons?', a - z, `${a} − ${z} = ${a - z}.`, [[a, 'Take the protons away.'], [a + z, 'Subtract, do not add.']]),
        step('How many electrons?', z - c, `${z} ${c > 0 ? '−' : '+'} ${Math.abs(c)} = ${z - c}.`, [[z, 'That is the neutral atom. An ion has lost or gained electrons.'], [z + c, 'A positive ion has lost electrons; a negative ion has gained them.']]),
      ] };
    },
  },
  {
    id: 'average-mass', lesson: 'biolchem-03', name: 'Relative atomic mass from isotopes', idea: 'Multiply each isotope’s mass by its share, then add.',
    make: (r) => {
      const [name, m1, m2] = r.pick([['Chlorine', 35, 37], ['Copper', 63, 65], ['Element X', 10, 11], ['Element Y', 69, 71]] as const); const p = r.pick([75, 70, 60, 80, 20, 25]); const ans = (m1 * p + m2 * (100 - p)) / 100;
      return { text: `${name} is ${p}% of mass ${m1} and the rest of mass ${m2}. (The shares are for practice.)`, steps: [
        step(`What percentage has mass ${m2}?`, 100 - p, `100 − ${p} = ${100 - p}%.`, [[p, 'That is the first isotope.']]),
        step('What is the relative atomic mass?', ans, `${m1} × ${p / 100} + ${m2} × ${show(1 - p / 100)} = ${show(ans)}.`, [[(m1 + m2) / 2, 'That treats both as equally common. Weight them by their shares.'], [(m2 * p + m1 * (100 - p)) / 100, 'You gave each mass the other one’s share.']], { places: 2 }),
      ] };
    },
  },
  {
    id: 'chargaff', lesson: 'biolchem-06', name: 'Chargaff’s rules', idea: 'In double-stranded DNA, A = T and G = C, and all four add up to 100%.',
    make: (r) => {
      const a = r.int(12, 38); const g = 50 - a; const bp = r.int(2, 9) * 100;
      return { text: `A piece of double-stranded DNA of ${bp} base pairs is ${a}% adenine.`, steps: [
        step('What percentage is thymine?', a, `T pairs with A, so ${a}%.`, [[g, 'That is guanine. T pairs with A.']]),
        step('What percentage is guanine?', g, `A + T = ${2 * a}%, which leaves ${100 - 2 * a}% shared by G and C: ${g}% each.`, [[100 - 2 * a, 'That is G and C together. Halve it.'], [100 - a, 'Take away both A and T first.']]),
        step('How many hydrogen bonds hold the two strands together?', (2 * bp * a * 2) / 100 + (2 * bp * g * 3) / 100, `${(2 * bp * a) / 100} A–T pairs × 2 + ${(2 * bp * g) / 100} G–C pairs × 3 = ${show((4 * bp * a + 6 * bp * g) / 100)}.`, [[(4 * bp * g + 6 * bp * a) / 100, 'A–T has 2 hydrogen bonds and G–C has 3.'], [(2 * bp * a + 3 * bp * g) / 100, 'A percentage of bases is twice as large a share of pairs: the pairs are A + T and G + C.'], [bp, 'Each pair has 2 or 3 bonds.']]),
      ] };
    },
  },
  {
    id: 'peptide', lesson: 'biolchem-07', name: 'Bonds and mass of a peptide', idea: 'n amino acids in one chain make n − 1 peptide bonds, losing one water each.',
    make: (r) => {
      const n = r.int(5, 60); const m = n * 128;
      return { text: `${n} amino acids of average mass 128 Da are joined in one straight chain. (Water is 18 Da.)`, steps: [
        step('How many peptide bonds are there?', n - 1, `${n} − 1 = ${n - 1}.`, [[n, 'The bonds are between the amino acids, so there is one fewer. Only a ring has as many.'], [n + 1, 'One fewer than the amino acids, not one more.']]),
        step('How much mass is lost as water?', 18 * (n - 1), `${n - 1} × 18 = ${18 * (n - 1)} Da.`, [[18 * n, 'One water for each bond, not for each amino acid.'], [18, 'Each bond loses a water.']], { unit: 'Da' }),
        step('What is the mass of the peptide?', m - 18 * (n - 1), `${m} − ${18 * (n - 1)} = ${m - 18 * (n - 1)} Da.`, [[m, 'Take the lost water away.'], [m + 18 * (n - 1), 'Water is lost, not gained.']], { unit: 'Da' }),
      ] };
    },
  },
  {
    id: 'isoelectric', lesson: 'biolchem-07', name: 'The isoelectric point', idea: 'pI is the average of the two pKa values on either side of the form with no net charge.',
    make: (r) => {
      const [name, a, b] = r.pick([['Glycine', 2.4, 9.8], ['Alanine', 2.4, 9.8], ['Valine', 2.2, 9.6], ['Serine', 2.2, 9.2], ['Leucine', 2.4, 9.6], ['Phenylalanine', 1.8, 9.1]] as const); const pI = (a + b) / 2; const pH = r.pick([1, 13]);
      return { text: `${name} has pKa values of about ${a} (–COOH) and ${b} (–NH₃⁺), and a side chain with no charge.`, steps: [
        step('What is its isoelectric point?', pI, `(${a} + ${b}) ÷ 2 = ${show(pI)}.`, [[a + b, 'Halve the sum.'], [(b - a) / 2, 'Add the two, do not subtract.']], { places: 2 }),
        step(`What is its net charge at pH ${pH}?`, pH === 1 ? 1 : -1, pH === 1 ? 'Far below both pKa values both groups hold their protons: –COOH is 0 and –NH₃⁺ is +1.' : 'Far above both pKa values both groups have lost their protons: –COO⁻ is −1 and –NH₂ is 0.', [[0, 'It has no net charge only at its pI.']]),
      ] };
    },
  },
  {
    id: 'michaelis', lesson: 'biolchem-08', name: 'Use the Michaelis–Menten equation', idea: 'v = Vmax[S] / (Km + [S]). When [S] = Km, v is half of Vmax.',
    make: (r) => {
      const K = r.pick([2, 4, 5, 10]); const k = r.pick([1, 3, 4, 9]); const V = r.pick([50, 100, 200]); const S = K * k; const v = (V * k) / (k + 1);
      return { text: `An enzyme has Km = ${K} mM and Vmax = ${V} µmol/min.`, steps: [
        step(`What is Km + [S] when [S] = ${S} mM?`, K + S, `${K} + ${S} = ${K + S} mM.`, [], { unit: 'mM' }),
        step(`What is the rate at [S] = ${S} mM?`, v, `${V} × ${S} ÷ ${K + S} = ${show(v)} µmol/min.`, [[(V * K) / (K + S), 'Put [S] on the top, not Km.'], [V, 'The rate comes close to Vmax but does not reach it.'], [(V * S) / K, 'Divide by Km + [S], not by Km.']], { unit: 'µmol/min', places: 1 }),
        step('At which [S] is the rate half of Vmax?', K, `When [S] = Km = ${K} mM.`, [[V / 2, 'That is half of Vmax, a rate. The question asks for a concentration.']], { unit: 'mM' }),
      ] };
    },
  },
  {
    id: 'gibbs', lesson: 'biolchem-thermodynamics', name: 'Will the reaction go? ΔG = ΔH − TΔS', idea: 'Put ΔS in kJ and T in kelvin. A negative ΔG means it can go by itself.',
    make: (r) => {
      const t = r.pick([25, 27, 37]); const T = t + 273; const H = r.pick([-60, -40, -20, 20, 30, 45]); const S = r.pick([-150, -100, 100, 120, 200]); const G = H - (T * S) / 1000;
      return { text: `A reaction has ΔH = ${show(H)} kJ/mol and ΔS = ${show(S)} J/(mol·K). The temperature is ${t} °C.`, steps: [
        step('What is the temperature in kelvin?', T, `${t} + 273 = ${T} K.`, [[t, 'Add 273.'], [t - 273, 'Add 273, do not subtract it.']], { unit: 'K' }),
        step('What is ΔS in kJ/(mol·K)?', S / 1000, `${show(S)} ÷ 1000 = ${show(S / 1000)}.`, [[S * 1000, 'Divide by 1000: a kJ is larger than a J.']]),
        step('What is ΔG in kJ/mol, to 1 decimal place?', G, `${show(H)} − ${T} × (${show(S / 1000)}) = ${show(G, 1)}, so it ${G < 0 ? 'can go by itself (exergonic)' : 'cannot go by itself (endergonic)'}.`, [[H - T * S, 'ΔS is in J and ΔH in kJ. Change one of them.'], [H + (T * S) / 1000, 'It is ΔH minus TΔS.'], [H - (t * S) / 1000, 'Use kelvin, not °C.']], { unit: 'kJ/mol', places: 1 }),
      ] };
    },
  },
  {
    id: 'first-order', lesson: 'biolchem-thermodynamics', name: 'First-order half-life', idea: 't½ = 0.693 ÷ k, and it stays the same however much is left.',
    make: (r) => {
      const h = r.pick([2, 3, 4, 6, 8]); const n = r.int(2, 4); const C = r.int(2, 9) * 16; const k = 0.693 / h;
      return { text: `A drug is removed by first-order kinetics with k = ${show(k, 4)} per hour. The dose gives ${C} mg/L in the blood.`, steps: [
        step('What is the half-life in hours, to 1 decimal place?', h, `0.693 ÷ ${show(k, 4)} = ${h}.`, [[1 / k, 'Use 0.693 (ln 2), not 1.'], [0.693 * k, 'Divide by k, do not multiply.']], { unit: 'h', places: 1 }),
        step(`How many half-lives are there in ${n * h} hours?`, n, `${n * h} ÷ ${h} = ${n}.`),
        step(`How much is left after ${n * h} hours?`, C / 2 ** n, `${C} halved ${n} times = ${round(C / 2 ** n)} mg/L.`, [[C / (2 * n), 'Halve again and again; do not divide once by 2 × the number of half-lives.'], [C - C / 2 ** n, 'That is how much has gone.'], [0, 'Each half-life removes half of what is left, so it never falls to 0 this way.']], { unit: 'mg/L', places: 1 }),
      ] };
    },
  },
];
