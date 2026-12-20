// HB1 question review (owner, 2026-10-31: "do a topic review and question
// review and update their content"). Corrections to the HB1 banks in
// public/curriculum/, by question id, each with the reason. Answer keys
// that were wrong were worked out again from first principles (genetics
// ratios, arithmetic) or checked against the lecture slides in the HB1
// folder. Run: node scripts/hb1-review/fixes.mjs  (idempotent)
import { readFileSync, writeFileSync } from 'node:fs';

export const FIXES = {
  // Questions that pointed at a picture the app does not have ("the given
  // pedigree", "Fig. 1", "the following graph") were reworded so the words
  // describe what the picture showed; the answer is unchanged.
  algebra: [
    { id: '1mm4nvt', q: 'The solution to 2x² + 5x − 3 ≤ 0 expressed in interval notation is', o: { 1: '[-3, 1/2]' }, e: '(2x − 1)(x + 3) ≤ 0: the parabola opens upward, so it is ≤ 0 between and at the roots: −3 ≤ x ≤ 1/2, i.e. [−3, 1/2]. Both ends are included because of “≤”.', why: 'the keyed option (-3, 1/2] wrongly left out x = −3; the question also began with an unrelated phrase' },
    { id: '15m6dki', o: { 4: '[-7, 1) ∪ [3, ∞)' }, why: 'the correct option said “— the correct solution”, which gave the answer away' },
    { id: 'pe2853', a: 1, e: 'B is the transpose of A (A’s rows written as columns), and a matrix and its transpose have the same determinant: |B| = |A| = 3.', why: 'the key said −3, but B = Aᵀ, so |B| = 3 (worked out directly too)' },
    { id: '1dqvgya', e: 'Equal matrices must agree in every entry. 3x − 2 = x + 8 gives x = 5, the paper’s answer; but −x = 7x + 14 would need x = −7/4, so strictly no x makes the matrices equal. Choose 5, the value the paper expects.', why: 'the question is inconsistent; the explanation now says so' },
    { id: '1vvo1d', o: { 0: '5/(x + 3)²', 1: '7/(x + 3)²', 2: '1/(x + 3)²', 3: '−7/(x + 3)²' }, why: 'the brackets (x + 3) had been lost from every option' },
    { id: '1090jdu', o: { 0: '5(3x² − 1)⁴', 1: '30x(3x² − 1)⁵', 2: '30x(3x² − 1)⁴', 3: '6x(3x² − 1)⁴' }, why: 'the bracket (3x² − 1) had been lost, so the keyed option read 30x⁴' },
    { id: '1w79ol9', o: { 0: '3 ln x / x', 1: '3(ln x)²/x', 2: '(ln x)²/x', 3: '3(ln x)²' }, why: 'the bracket (ln x) had been lost from the options' },
    { id: '1v4wxjo', o: { 2: 'x < −2 or x > 2' }, e: 'f′(x) = 3x² − 12 > 0 ⟹ x² > 4 ⟹ (x − 2)(x + 2) > 0, true when x < −2 or x > 2.', why: 'the option and explanation had lost “< −2 or x >”' },
    { id: '1o7z5vo', o: { 0: 'x < −2 or x > 2' }, why: 'the option had lost “< −2 or x >”' },
    { id: '2vzfbb', o: { 0: '¼√(4x² − 1) + c', 1: '2√(4x² − 1) + c', 2: '√(4x² − 1) + c', 3: '½√(4x² − 1) + c' }, why: 'the bracket under the root had been lost from every option' },
    { id: '30ss5v', o: { 0: '(x² − 3)⁴/8 + c', 1: '(x² − 3)⁵/5 + c', 2: '(x² − 3)⁵ + c', 3: '(x² − 3)⁵/10 + c' }, why: 'the bracket (x² − 3) had been lost from every option' },
    { id: '1d0i418', o: { 0: '−1/[8(4x + 5)²] + c', 1: '1/[8(4x + 5)²] + c', 2: '−4/[8(4x + 5)²] + c', 3: '−1/[2(4x + 5)²] + c' }, why: 'the bracket (4x + 5) had been lost from every option' },
    { id: '52v9ci', o: { 0: '−√(1 − 2x) + c', 1: '√(1 − 2x) + c', 2: '2√(1 − 2x) + c', 3: '−½√(1 − 2x) + c' }, why: 'the bracket under the root had been lost from every option' },
    { id: '1gsbwze', o: { 1: '(2/3)x³ + 1/x + x²/2 + c' }, why: 'the keyed option said x³ for ∫2x² dx; it is (2/3)x³, as the explanation already worked out' },
    { id: 'hhjvax', o: { 1: 'y⁴ = (4/3)x³ + c' }, why: 'the keyed option dropped the 4/3; y⁴/4 = x³/3 + k gives y⁴ = (4/3)x³ + c' },
    { id: 'gbqkwd', q: 'Which equation describes a parabola that opens downwards with its vertex at (h, k), to the right of the y-axis and above the x-axis? (a, h and k are positive real numbers.)', why: 'referred to a graph that is not in the app' },
  ],
  biolchem: [
    { id: '1e8xtjk', a: 3, e: 'Trypsinogen, pepsinogen and proelastase are all inactive precursors (proenzymes or zymogens) of digestive enzymes. Fibrinogen is a clotting protein that thrombin converts to fibrin; it is not the precursor of an enzyme.', why: 'the key said proelastase, but proelastase is a proenzyme; the one that is not is fibrinogen' },
    { id: 'bcel25', q: 'Boron compounds such as BF₃ are electron-deficient and reactive because a boron atom has', e: 'Boron has only three valence electrons, so in its compounds it ends up with six electrons around it, short of a full octet. It is electron-deficient, which makes its compounds reactive. (Five valence electrons is nitrogen; a full octet would make it stable.)', why: 'a learner reported the answer as wrong; the key (three valence electrons) is right, but “unstable” was vague and the explanation was one word, so the wording and explanation now say why' },
    { id: 'lntah', q: 'Select the correct ground-state electronic configuration of an atom from the list below.', why: 'reported unclear: the stem did not say it means the ground state of a neutral atom (the key, (Ne) 3s², is magnesium)' },
    { id: '15v94ik', e: 'Note: n glucose units joined by dehydration synthesis make n − 1 bonds, and each bond loses one H2O. Five glucose units (5 × C6H12O6 = C30H60O30) are joined by 4 bonds, so 4 H2O (−8 H, −4 O) are lost, giving C30H52O26. The 5 is the number of glucose units; the 4 is the number of bonds.', why: 'reported: “they said 5 and the question explained for 4”; the key is right, the explanation now says why 4 water molecules are lost' },
    { id: '1b833ya', o: { 0: 'Are mostly p-block elements and occur in periods 2 and 3', 1: 'Occur in periods 4 and 5' }, a: 0, e: 'Note on this question: the paper marked “found in the p-block”, but a learner also reported that the major elements occur in the 2nd and 3rd periods, which is also true (C, N, O, P, S; only H is in period 1). Both facts are now in the correct option. Lecture: the major elements are mostly p-block, covalent, non-metal and small.', why: 'reported wrong-answer: two of the original options were true; combined them in the correct option' },
    { id: '3tn6gg', e: 'Valence and core electrons play very different roles: valence electrons drive reactivity and periodic chemical trends, while core electrons are largely chemically inert, so the statement that they play “the same role” is the one that is not true.', why: 'reported wrong-answer: key (first option) is correct; explanation tightened' },
    { id: '1wx9b83', q: "In the lecture's chart of minerals and what they do, which mineral helps the body 'fight infection'?", why: 'referred to a diagram that is not in the app' },
    { id: '1tolkvt', q: "In the lecture's chart of minerals and what they do, which mineral helps to 'reduce blood pressure'?", why: 'referred to a diagram that is not in the app' },
    { id: '3aixvm', q: "In the lecture's chart of minerals and what they do, which mineral is linked to 'blood production and disease resistance'?", why: 'referred to a diagram that is not in the app' },
  ],
  cellstruct: [
    { id: 'dw3kx1', q: 'In a fluorescence microscope, what is the name and function of the angled mirror that sends the excitation light down to the sample and lets the emitted light pass up to the detector?', why: 'referred to Fig. 1, which is not in the app' },
    { id: '1aau42b', q: 'In a fluorescence microscope, what is the name and function of the filter between the lamp and the dichroic mirror?', why: 'referred to Fig. 1, which is not in the app' },
    { id: 'dov8kf', q: 'In a fluorescence microscope, what is the name and function of the filter between the dichroic mirror and the detector?', why: 'referred to Fig. 1, which is not in the app' },
  ],
  compapp: [
    { id: '1sj3fvi', o: { 2: '98' }, a: 2, e: 'Note on this question: the paper marked 2, but that would need brackets, =28/(2*7). Without brackets Excel does / and * left to right (equal rank): 28/2 = 14, then 14*7 = 98.', why: 'reported options: the paper’s key (2) is wrong and 98 was not an option; replaced the wrong option with 98' },
    { id: 'a7pmxg', a: 3, e: 'Type 7 1/2 (whole number, a space, then the fraction): Excel shows 7 1/2 and stores 7.5. Typing 7-1/2 makes a date, 7.5 is a decimal, and 0 7 1/2 is not a valid entry. (0 1/2 is only for a fraction with no whole number.)', why: 'reported wrong-answer: the paper’s key (0 7 1/2) is wrong; the lecture and Excel say 7 1/2' },
    { id: '1d69lwu', e: 'A name must start with a letter, an underscore (_) or a backslash (\\); a number, dollar sign or maths symbol is not allowed. Of the options, “A letter or underscore” is correct.', why: 'reported wrong-answer: key is right; explanation was empty' },
    { id: 'uwq3po', q: 'In PowerPoint, the small toolbar at the very top left of the window, with the Save, Undo and Redo buttons, is known as the _____', e: 'The Quick Access toolbar (menu) holds the commands you use most — Save, Undo, Redo — and can be customised.', why: 'referred to a labelled screenshot that is not in the app' },
  ],
  medgen: [
    { id: '1qkypg3', q: 'In a family pedigree, a trait affects both males and females, appears in every generation, and each affected parent passes it to about half of the children. The pattern of inheritance is:', e: 'Both sexes affected and no skipped generations, with a 1 in 2 chance from an affected parent: autosomal dominant.', why: 'referred to a pedigree that is not in the app' },
    { id: '1qd9eo4', a: 4, e: 'A 1:1:1:1 litter is a testcross of a double heterozygote: the belted syndactylous sow is Bb Ss and the unbelted cloven boar (both recessive) is bb ss.', why: 'key said Bb Ss × BB ss, which cannot give unbelted piglets' },
    { id: '18480ys', a: 1, e: 'White = cc: 1/4 white means both parents are Cc. Among the coloured, red : blue = 1 : 1, so the R gene is a testcross (Rr × rr). Cc Rr × Cc rr gives 3/8 red, 3/8 blue, 1/4 white.', why: 'Cc Rr × Cc Rr gives 9 red : 3 blue : 4 white, not 3/8 : 3/8 : 1/4' },
    { id: '18ijxlr', a: 1, e: 'Pigmented : unpigmented = 3 : 1, so Pp × Pp; tall : dwarf = 1 : 1, so Tt × tt. The parents are Pp Tt × Pp tt.', why: 'Pp TT × PP tt would give no unpigmented or dwarf progeny' },
    { id: 'rj03c', a: 3, e: 'Coat colour is X-linked. The orange daughter (X^R X^R) got an X^R from each parent, so the father is X^R Y — written R.', why: 'an orange (RR) daughter needs an R from her father' },
    { id: '1fg5ir1', o: { 2: 'Bb × Bb.' }, why: 'option text was garbled (Cyrillic letters)' },
    { id: 'xmyad7', a: 3, e: 'Tt × Tt gives 1 TT : 2 Tt : 1 tt, so homozygotes (TT + tt) are 2 in 4 = 50%.', why: 'TT and tt together are 50%, not 25%' },
    { id: 'j73qws', a: 0, e: 'A chiasma is the visible point where non-sister chromatids have crossed over.', why: 'chiasmata result from crossing over, not nondisjunction' },
    { id: '1wi7m1o', o: { 1: '1:2:2:4:1:2:1:2:1' }, e: 'Nine genotypes: 1 YYRR : 2 YYRr : 2 YyRR : 4 YyRr : 1 YYrr : 2 Yyrr : 1 yyRR : 2 yyRr : 1 yyrr (16 in all).', why: 'the keyed ratio was misprinted (it added up to 19, not 16)' },
    { id: 'vk7395', a: 1, e: 'Polygenic traits (height, skin colour) vary continuously; they are quantitative, not discrete.', why: 'polygenic traits are continuous' },
    { id: '492qgy', a: 1, e: 'Most enzyme deficiencies are autosomal recessive, but acute intermittent porphyria (porphobilinogen deaminase deficiency) is autosomal dominant.', why: 'acute intermittent porphyria is the autosomal dominant one' },
    { id: '3r19mt', q: 'Mendel died on 6 January 1884, due to chronic nephritis.', why: 'the year was misprinted as 1984' },
    { id: '19rfh2y', a: 1, e: 'A cleft chin is the dominant form, so a smooth chin is recessive.', why: 'smooth chin is the recessive form of the chin-cleft trait' },
    { id: 'h8vio6', a: 1, e: 'A dihybrid is heterozygous at both genes (TtRr). Ttrr is heterozygous at only one, so it is not a true dihybrid.', why: 'Ttrr is heterozygous at one gene only' },
    { id: 'q6awrc', o: { 0: 'All' }, why: 'option text was garbled (AII)' },
    { id: 'fss214', o: { 1: 'X-linked recessive' }, why: 'option text was garbled (NX-linked)' },
    { id: '1g0ata1', o: { 1: 'All' }, why: 'option text was garbled (AII)' },
    { id: 'wuoshd', o: { 2: '7/16' }, a: 2, e: 'Each child escapes CF with probability 3/4 and PKU with 3/4, so has neither with 9/16. The chance of CF or PKU (or both) is 1 − 9/16 = 7/16.', why: 'the keyed 1/2 is not the right probability; the correct 7/16 was not among the options' },
  ],
  bmc: [
    { id: '1kjhaa7', a: 0, e: 'Benzaldehyde, C6H5CHO, has 7 carbons (6 in the ring and 1 in the CHO group). Acetophenone, C6H5COCH3, has 8 and benzophenone has 13.', why: 'the key said acetophenone, which has 8 carbons; benzaldehyde has 7' },
    { id: '2wd41d', o: { 2: 'Both hydroxy acids (citric acid has three –COOH groups)' }, e: 'Note on this question: lactic acid is a monohydroxy monocarboxylic acid, but citric acid has one –OH and three –COOH groups, so it is a hydroxy tricarboxylic acid. The only statement true of both is that they are hydroxy acids.', why: 'citric acid is not monocarboxylic' },
    { id: '1je59wp', o: { 1: 'Both C3 acids with a second oxygen function' }, e: 'Glyceric acid (2,3-dihydroxypropanoic acid) and pyruvic acid (2-oxopropanoic acid) are both 3-carbon acids with an extra oxygen function: hydroxy in glyceric, keto in pyruvic.', why: 'pyruvic acid is a keto acid, not a hydroxy acid' },
  ],
};

const banks = Object.keys(FIXES);
let changed = 0;
for (const bank of banks) {
  const path = new URL(`../../public/curriculum/${bank}.json`, import.meta.url);
  const data = JSON.parse(readFileSync(path, 'utf8'));
  const byId = new Map(data.sets.flatMap((set) => set.questions.map((q) => [q.id, q])));
  for (const fix of FIXES[bank]) {
    const q = byId.get(fix.id);
    if (!q) throw new Error(`${bank}: no question ${fix.id}`);
    if (fix.q !== undefined && q.q !== fix.q) { q.q = fix.q; changed++; }
    for (const [index, text] of Object.entries(fix.o ?? {})) if (q.o[Number(index)] !== text) { q.o[Number(index)] = text; changed++; }
    if (fix.a !== undefined && q.a !== fix.a) { q.a = fix.a; changed++; }
    if (fix.e !== undefined && q.e !== fix.e) { q.e = fix.e; changed++; }
  }
  writeFileSync(path, JSON.stringify(data));
}
console.log(`HB1 fixes applied (${changed} changes).`);
