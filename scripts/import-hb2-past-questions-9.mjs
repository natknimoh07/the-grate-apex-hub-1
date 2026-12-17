// Batch 9 of HB2 Biochemistry past questions: the fatty acid practice questions (unsaturated fatty
// acids and fatty acids in disease) that were not in the bank yet. They go into the existing set
// "Past Questions 10 — Fatty Acid Synthesis and Fatty Acids". Answers were checked against the
// lectures. Questions that are already in the bank (same words) are skipped, so this is safe to rerun.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/hb2-biochemistry.json';
const idFor = (q) => createHash('sha256').update(q).digest('hex').slice(0, 6);
const mc = (q, o, a, e = '') => ({ id: idFor(q), q, o, a, e, t: '', tp: 'fatty-acid-biosynthesis' });

const questions = [
  mc('Arachidonic acid is a precursor for which important group of signalling molecules?', ['Ketone bodies', 'Eicosanoids', 'Acetyl-CoA', 'Glucose'], 1, 'Arachidonic acid is converted by cyclooxygenase and lipoxygenase to prostaglandins, thromboxanes and leukotrienes (eicosanoids).'),
  mc('Which of the following is a major function of polyunsaturated fatty acids (PUFAs)?', ['ATP production', 'Eicosanoid synthesis', 'Cholesterol synthesis', 'Protein synthesis'], 1, 'PUFAs such as arachidonic acid are the starting material of the eicosanoids.'),
  mc('Omega-3 fatty acids such as eicosapentaenoic acid (EPA) are primarily obtained from:', ['Plant oils', 'Dairy products', 'Marine sources', 'Red meat'], 2, 'Oily fish and other marine sources are the main dietary source of EPA and DHA.'),
  mc('Which enzyme catalyses the addition of double bonds during the formation of unsaturated fatty acids?', ['Reductase', 'Elongase', 'Desaturase', 'Hydratase'], 2, 'Desaturases introduce double bonds; elongases lengthen the chain.'),
  mc('What is the significance of “omega” in omega-3 and omega-6 fatty acids?', ['It refers to the position of the first double bond from the methyl end', 'It refers to the number of carbon atoms in the chain', 'It refers to the number of double bonds', 'It refers to the saturation level'], 0, 'Omega-3 means the first double bond is three carbons from the methyl (ω) end; omega-6, six carbons.'),
  mc('Which of the following is a common omega-6 fatty acid?', ['Linoleic acid', 'Eicosapentaenoic acid (EPA)', 'Docosahexaenoic acid (DHA)', 'Arachidic acid'], 0, 'Linoleic acid (18:2, n-6) is the parent omega-6 fatty acid. EPA and DHA are omega-3; arachidic acid is saturated.'),
  mc('What is the primary role of DHA (docosahexaenoic acid) in the body?', ['Cholesterol transport', 'Eicosanoid precursor', 'Brain and retinal development', 'Gluconeogenesis'], 2, 'DHA is a major structural lipid of the brain and the retina.'),
  mc('The balance between omega-3 and omega-6 fatty acids in the diet is important because:', ['Both promote glucose synthesis', 'Both regulate protein metabolism', 'Both influence inflammation and the immune response', 'Both are used for ATP production'], 2, 'They give rise to different eicosanoids, so their balance affects inflammation and immune responses.'),
  mc('Which disease is commonly associated with an imbalance in fatty acid metabolism, particularly increased fatty acid synthesis?', ['Diabetes', 'Obesity', 'Cardiovascular disease', 'All of the above'], 3, 'Increased fatty acid synthesis and storage contribute to diabetes, obesity and cardiovascular disease.'),
  mc('An excessive intake of saturated fatty acids is linked to:', ['Decreased cholesterol levels', 'Increased risk of cardiovascular disease', 'Increased glucose uptake', 'Decreased fatty acid oxidation'], 1, 'High saturated fat raises LDL cholesterol and the risk of cardiovascular disease.'),
  mc('Non-alcoholic fatty liver disease (NAFLD) is commonly associated with:', ['Increased beta-oxidation', 'Excessive fatty acid synthesis', 'Increased gluconeogenesis', 'Reduced acetyl-CoA production'], 1, 'Excess de novo lipogenesis (with reduced oxidation) loads the liver with triglycerides.'),
  mc('In type 2 diabetes, insulin resistance can lead to increased:', ['Fatty acid synthesis', 'Beta-oxidation', 'Ketogenesis', 'Glycogen synthesis'], 0, 'The liver stays insulin-sensitive for lipogenesis while hyperinsulinaemia continues, so fatty acid synthesis rises.'),
  mc('Which of the following fatty acids is thought to have anti-inflammatory properties?', ['Arachidonic acid', 'Palmitic acid', 'Docosahexaenoic acid (DHA)', 'Myristic acid'], 2, 'DHA (omega-3) gives less inflammatory mediators than arachidonic acid.'),
  mc('The development of insulin resistance in obesity is associated with the accumulation of:', ['Polyunsaturated fatty acids', 'Saturated fatty acids', 'Trans fatty acids', 'Ketone bodies'], 1, 'Saturated fatty acids and their lipid products (such as diacylglycerol and ceramide) interfere with insulin signalling.'),
  mc('Which of the following interventions is commonly recommended to reduce cardiovascular disease risk related to fatty acid intake?', ['Increase trans fatty acid intake', 'Increase intake of omega-3 fatty acids', 'Increase intake of saturated fatty acids', 'Decrease intake of monounsaturated fatty acids'], 1, 'Omega-3 fatty acids lower triglycerides and the risk of cardiovascular disease; trans and saturated fats raise it.'),
];

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 2));
const bank = JSON.parse(readFileSync(path, 'utf8'));
const known = bank.sets.flatMap((set) => set.questions).map((x) => tokens(x.q));
const target = bank.sets.find((set) => set.id === 's10');
if (!target || !/Fatty Acid/.test(target.name)) throw new Error('Set s10 (Fatty Acid Synthesis) not found');
let added = 0;
for (const item of questions) {
  const t = tokens(item.q);
  const dup = known.some((k) => {
    let hit = 0;
    for (const w of t) if (k.has(w)) hit++;
    return t.size >= 4 && hit / t.size >= 0.75 && hit / k.size >= 0.75;
  });
  if (dup) continue;
  target.questions.push(item);
  known.push(t);
  added++;
}
writeFileSync(path, `${JSON.stringify(bank, null, 2).replace(/\n/g, '\r\n')}\r\n`);
console.log(`Read ${questions.length}; added ${added}`);
