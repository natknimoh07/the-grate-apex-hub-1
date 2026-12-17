// Batch 8 of HB2 Biochemistry past questions: the assertion–reason (BECAUSE) questions of the
// biochemistry trial paper that were not in the bank yet. Amino acid ones go into "Past Questions 8
// — Amino Acid Metabolism", lipid ones into "Past Questions 11 — Cholesterol, Lipoproteins and
// Bile". Answers were checked against the lectures; where the printed key disagrees, the
// explanation starts "Note on this question:". Safe to run again.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/hb2-biochemistry.json';
const idFor = (q) => createHash('sha256').update(q).digest('hex').slice(0, 6);
const AR = [
  'Both statements are true, and the second is a correct explanation of the first',
  'Both statements are true, but the second is NOT a correct explanation of the first',
  'The first statement is true; the second is false',
  'The first statement is false; the second is true',
  'Both statements are false',
];
const ar = (first, second, key, tp, e) => {
  const q = `${first} BECAUSE ${second}`;
  return { id: idFor(q), q, o: AR, a: 'ABCDE'.indexOf(key), e, t: '', tp };
};
const note = (text) => `Note on this question: ${text}`;
const AA = 'amino-acid-metabolism';
const LIP = 'cholesterol-and-bile-biosynthesis';

const groups = {
  s8: [
    ar('Biotin is a cofactor required in one-carbon metabolism', 'biotin can carry a methyl group bonded at the N⁵ position on the aromatic ring.', 'C', AA, note('the paper marked B. Biotin carries one-carbon (carboxyl) units in carboxylation reactions, so the first statement is acceptable; it is tetrahydrofolate, not biotin, that carries a methyl group at N⁵, so the second statement is false.')),
    ar('Transdeamination is a multi-step reaction that generates ammonia', 'transdeamination starts with a keto acid being converted to an amino group (transamination) followed by oxidative deamination.', 'A', AA, 'Transamination moves the amino group onto α-ketoglutarate to make glutamate, and glutamate dehydrogenase then releases it as NH₃ by oxidative deamination.'),
    ar('Ureogenesis is an energy-expensive process', 'ureogenesis generates 2 molecules of GDP.', 'C', AA, 'The urea cycle costs about four high-energy phosphate bonds (2 ATP, one of them cleaved to AMP + PPᵢ for argininosuccinate synthesis). It makes no GDP.'),
    ar('Pyridoxal phosphate is an essential cofactor in only transamination', 'pyridoxal phosphate serves as a prosthetic group in the transfer of an amino group to an α-keto acid.', 'D', AA, 'PLP is used in transamination, but also in decarboxylation, racemisation and other reactions of amino acids, so “only” makes the first statement false.'),
    ar('Decarboxylation reactions are energy expensive', 'decarboxylation reactions expend ATP.', 'E', AA, 'Decarboxylations release CO₂ and are usually favourable; they do not consume ATP (carboxylations do).'),
    ar('The alanine–glucose cycle imposes the burden of gluconeogenesis on the liver', 'the alanine–glucose cycle transports alanine from the muscle through the blood to the liver.', 'B', AA, 'Both statements are true: muscle exports pyruvate nitrogen as alanine and the liver spends ATP to make glucose from it. The second statement describes the route rather than explaining why the cost falls on the liver.'),
    ar('Hydroxyproline is an unusual amino acid', 'hydroxyproline does not undergo transamination.', 'B', AA, 'Hydroxyproline is made by post-translational hydroxylation of proline in collagen (so it is “unusual”), but that is not because of any failure to transaminate.'),
  ],
  s11: [
    ar('In lipid disorders, phenotyping does not indicate the pathophysiology of the disorder', 'apheresis could be therapeutic.', 'B', LIP, 'Phenotyping classifies the lipoprotein pattern and not the cause, and apheresis can treat severe hypercholesterolaemia, but the second statement does not explain the first.'),
    ar('Coronary artery disease is a multifactorial disorder', 'coronary artery disease involves occlusion of the coronary artery with atherosclerotic plaques.', 'B', LIP, 'Both are true, but the plaque description says what happens, not why many factors are involved.'),
    ar('Cholesterol has a bad reputation', 'in more recent years cholesterol has been associated with blood vessel blockage.', 'A', LIP, 'Its association with atherosclerotic plaques explains its bad name.'),
    ar('Hypercholesterolaemic individuals taking statins are sometimes advised to take supplements of coenzyme Q', 'hypercholesterolaemic individuals cannot synthesise coenzyme Q.', 'C', LIP, 'Statins block HMG-CoA reductase and so also lower the mevalonate-derived coenzyme Q; the patients can synthesise it, so the second statement is false.'),
  ],
};

const bank = JSON.parse(readFileSync(path, 'utf8'));
const have = new Set(bank.sets.flatMap((set) => set.questions).map((q) => q.id));
let added = 0;
let total = 0;
for (const [setId, list] of Object.entries(groups)) {
  const target = bank.sets.find((set) => set.id === setId);
  if (!target) throw new Error(`Set ${setId} not found`);
  for (const q of list) {
    total++;
    if (have.has(q.id)) continue;
    target.questions.push(q);
    added++;
  }
}
writeFileSync(path, `${JSON.stringify(bank, null, 2).replace(/\n/g, '\r\n')}\r\n`);
console.log(`Read: ${total}; added: ${added}`);
