// Adds the fourth batch of HB2 Biochemistry past questions to public/curriculum/hb2-biochemistry.json
// (owner, 2026-12-07): a 50-question first-semester paper on amino acids, cholesterol, fatty acid
// synthesis and ketogenesis (30 multiple choice, 10 assertion–reason, 10 true/false). Each question
// goes into the existing set for its topic. Answers were checked against the lectures and textbooks.
// No source names (owner's choice). Questions already in any bank (same words) are skipped, so this
// is safe to run again.
//
// After running: node scripts/sort-past-questions-by-topic.mjs, then
// node --import ./tests/register.mjs scripts/past-questions-by-lesson.mjs and
// node --import ./tests/register.mjs scripts/build-battle-bank.mjs
//
// Usage:  node scripts/import-hb2-past-questions-4.mjs

import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';

const BANK_DIR = 'public/curriculum';
const qid = (text) => createHash('sha256').update(text).digest('hex').slice(0, 6);

const AR_OPTIONS = [
  'Both statements are true, and the second is a correct explanation of the first',
  'Both statements are true, but the second is NOT a correct explanation of the first',
  'The first statement is true; the second is false',
  'The first statement is false; the second is true',
  'Both statements are false',
];

const mk = (q, o, a, e = '') => ({ id: qid(q), q, o, a, e, t: '' });
const ar = (q, key, e = '') => mk(q, AR_OPTIONS, 'ABCDE'.indexOf(key), e);
const tf = (statement, truth, e = '') => mk(statement, ['True', 'False'], truth ? 0 : 1, e);
const mc = (q, o, a, e = '') => mk(q, o, a, e);
const note = (text) => `Note on this question: ${text}`;

// ───────────────────────── Amino acids, neurotransmitters and pigments ─────────────────────────
const aminoAcids = [
  mc('Histamine is produced from histidine by histidine decarboxylase with the help of:', ['NAD', 'FMN', 'HS-CoA', 'Pyridoxal phosphate (vitamin B6)'], 3, 'Decarboxylases of amino acids need pyridoxal phosphate (PLP), the active form of vitamin B6.'),
  mc('Which amino acid is NOT found in proteins?', ['β-Alanine', 'Proline', 'Tryptophan', 'Tyrosine'], 0, 'β-Alanine has its amino group on the β carbon; it is not one of the 20 coded amino acids (it is part of pantothenic acid and so of coenzyme A).'),
  mc('Which amino acid does NOT occur in proteins?', ['β-Alanine', 'Proline', 'Tyrosine', 'Arginine'], 0, 'β-Alanine is not coded for and is not found in proteins.'),
  mc('Which amino acid disrupts α-helix formation?', ['Proline', 'Serine', 'Glycine', 'Alanine'], 0, 'The ring of proline fixes its bond angle and it has no amide hydrogen to bond with, so it puts a kink in the chain and breaks the helix.'),
  mc('Which amino acid does NOT form an α-helix?', ['Valine', 'Proline', 'Tyrosine', 'Tryptophan'], 1, 'Proline breaks the α-helix (a rigid ring and no amide hydrogen).'),
  mc('Neonatal convulsions due to lack of GABA from glutamate is due to deficiency of:', ['Glutamate dehydrogenase', 'Pyridoxine', 'Folate', 'Thiamine'], 1, 'GABA is made from glutamate by glutamate decarboxylase, which needs pyridoxal phosphate (from pyridoxine).'),
  mc('Richner-Hanhart syndrome is due to a defect in:', ['Tyrosinase', 'Phenylalanine hydroxylase', 'Hepatic tyrosine aminotransferase'], 2, 'Richner-Hanhart syndrome is tyrosinaemia type II: a defect in cytosolic (hepatic) tyrosine aminotransferase, giving corneal and skin lesions.'),
  mc('Histamine is produced from histidine by:', ['Decarboxylation', 'Methylation', 'Phosphorylation', 'Isomerization'], 0, 'Histidine decarboxylase removes the carboxyl group as CO₂.'),
  mc('Which amino acid cannot form an α-helix?', ['Proline', 'Valine', 'Tryptophan', 'Tyrosine'], 0, 'Proline breaks the α-helix.'),
  mc('Cysteine is non-essential because:', ['It is not needed', 'It can be synthesized from methionine', 'It is ketogenic', 'It is aromatic'], 1, 'The body makes cysteine from methionine (which supplies the sulfur) and serine.'),
  mc('Methionine is glucogenic because it forms:', ['Acetyl-CoA', 'Succinyl-CoA', 'Fumarate', 'Pyruvate'], 1, 'Methionine goes through propionyl-CoA and methylmalonyl-CoA to succinyl-CoA, which can make glucose.'),
  mc('Serotonin is derived from:', ['Tyrosine', 'Phenylalanine', 'Tryptophan', 'Histidine'], 2, 'Tryptophan is hydroxylated and decarboxylated to serotonin (5-hydroxytryptamine).'),
  mc('Which amino acid is aromatic?', ['Alanine', 'Tyrosine', 'Lysine', 'Proline'], 1, 'Tyrosine has a phenol ring; the aromatic amino acids are phenylalanine, tyrosine and tryptophan.'),
  mc('Which amino acid is an imino acid?', ['Glycine', 'Proline', 'Serine', 'Threonine'], 1, 'The side chain of proline loops back to its α-amino group, which becomes a secondary (imino) group.'),
  mc('GABA is synthesized from glutamate via:', ['Transamination', 'Decarboxylation', 'Hydroxylation', 'Oxidation'], 1, 'Glutamate decarboxylase removes the α-carboxyl group (it needs PLP).'),
  mc('Which amino acid is sulfur-containing?', ['Valine', 'Cysteine', 'Lysine', 'Histidine'], 1, 'Cysteine and methionine contain sulfur.'),
  mc('Hypopigmentation of skin and sclera results in:', ['Vitiligo', 'Melanosis', 'Albinism', "Addison's disease"], 2, 'In albinism melanin is not made (tyrosinase deficiency), so the skin, hair and eyes lack pigment.'),
  mc('A deficiency of tyrosinase leads to:', ['PKU', 'Albinism', 'Alkaptonuria', 'Maple syrup urine disease'], 1, 'Tyrosinase makes the first steps of melanin from tyrosine.'),

  ar('Cysteine is a non-essential amino acid BECAUSE cysteine is involved in protein and metabolite production.', 'B', 'Cysteine is non-essential because it can be made from methionine (with serine); its role in proteins and metabolites does not explain this.'),
  ar('Methionine is glucogenic BECAUSE it provides intermediates for glucose synthesis.', 'A', 'Methionine is converted to succinyl-CoA, which enters gluconeogenesis.'),
  ar('Serotonin is a derivative of tryptophan BECAUSE tryptophan is a precursor of dopamine.', 'C', 'Serotonin does come from tryptophan, but dopamine is made from tyrosine.'),
  ar('Proline disrupts α-helix formation BECAUSE proline introduces a rigid kink in the polypeptide chain.', 'A', 'The rigid ring of proline (an imino acid) forms a kink that breaks the helix.'),
  ar('Histamine causes redness and oedema BECAUSE it increases vascular permeability.', 'A', 'Histamine dilates arterioles (redness) and makes venules leaky (oedema).'),
  ar('β-Alanine is not found in proteins BECAUSE it is a component of coenzyme A.', 'B', 'Both are true, but being part of coenzyme A does not explain why it is absent from proteins (it is not an α-amino acid and is not coded for).'),
  ar('Pyridoxine deficiency causes seizures BECAUSE PLP is required for GABA synthesis.', 'A', 'PLP is the cofactor of glutamate decarboxylase; without it GABA falls and seizures follow.'),
  ar('Tyrosinase deficiency causes albinism BECAUSE tyrosinase is needed for melanin synthesis.', 'A', 'Tyrosinase catalyses the first steps of melanin synthesis.'),

  tf('β-Alanine is a proteinogenic amino acid.', false, 'β-Alanine is not found in proteins.'),
  tf('Proline disrupts α-helix formation.', true, 'Its rigid ring and kink break the helix.'),
  tf('Histamine is formed by decarboxylation of histidine.', true, 'Histidine decarboxylase removes CO₂ (it needs PLP).'),
  tf('Pyridoxine deficiency reduces GABA synthesis.', true, 'PLP is needed for glutamate decarboxylase.'),
  tf('Tyrosine aminotransferase deficiency causes Richner-Hanhart syndrome.', true, 'A defect in hepatic tyrosine aminotransferase causes tyrosinaemia type II.'),
  tf('Cysteine is essential in adults.', false, 'Cysteine is non-essential in adults (it is made from methionine).'),
  tf('Methionine is ketogenic only.', false, 'Methionine is glucogenic (through succinyl-CoA).'),
];

// ───────────────────────── Inborn errors ─────────────────────────
const inborn = [
  mc('Which clinical manifestation may be presented in HMG-CoA dehydrogenase deficiency?', ['Hypoketotic hypoglycaemia', 'Hyperuricaemia', 'Hyperketosis', 'Metabolic alkalosis'], 0, note('the enzyme is more usually called HMG-CoA lyase (or synthase) deficiency. Ketone bodies cannot be made, so fasting causes hypoglycaemia with few or no ketones (hypoketotic hypoglycaemia). The appropriate answer is hypoketotic hypoglycaemia.')),
];

// ───────────────────────── Cholesterol ─────────────────────────
const cholesterol = [
  mc('Which of the following is a clinical presentation of hypercholesterolaemia?', ['Cardiac events', 'Plasma cholesterol < 3.14 mmol/L', 'Xanthane in upper arm', 'Pale stool', 'Impotency'], 0, note('cardiac events (angina, heart attacks) are the clearest presentation listed. A cholesterol below 3.14 mmol/L is low, and pale stool and impotency are not features. Xanthomas do occur in hypercholesterolaemia, but typically over tendons (Achilles, knuckles, elbows) rather than the upper arm.')),
  mc('Which clinical presentation is contrary to hypercholesterolaemia?', ['Xanthoma', 'Recurrent heart attacks', 'Impotency', 'Cholesterol < 3.5 mmol/L'], 3, 'A low cholesterol (below 3.5 mmol/L) is the opposite of hypercholesterolaemia.'),
  mc('A 40-year-old herder with hypercholesterolaemia is LEAST likely to present with:', ['Xanthoma', 'Cholesterol < 3.5 mmol/L', 'Recurrent heart attacks', 'Pale stool', 'Impotency'], 1, note('a cholesterol below 3.5 mmol/L is the opposite of hypercholesterolaemia, so it is the least likely. Pale stool (an obstructive jaundice sign) and impotency (from vascular disease) are also not typical, but the question is about the cholesterol result.')),
  mc('Endothelial dysfunction is associated with:', ['Hyperuricaemia', 'Hypercholesterolaemia', 'Hypoglycaemia', 'Hyperkalaemia'], 1, 'Excess LDL cholesterol injures the endothelium (oxidised LDL), which starts atherosclerosis.'),
  mc('Which result indicates LOW plasma cholesterol?', ['< 3.5 mmol/L', '5.2 mmol/L', '6.8 mmol/L', '7.0 mmol/L'], 0, 'Below about 3.5 mmol/L is low; desirable is below 5.2 mmol/L.'),
  mc('Chronic effect of hypocholesterolaemia includes:', ['Atherosclerosis', 'Hormone deficiency', 'Xanthomas', 'Gallstones'], 1, 'Cholesterol is the precursor of the steroid hormones, bile acids and vitamin D, so a chronic deficiency can lower them.'),
  mc('A cholesterol level of 7.0 mmol/L indicates:', ['Low', 'Normal', 'High', 'Very low'], 2, 'Above 5.2 mmol/L is raised, so 7.0 mmol/L is high.'),
  mc('Xanthomas are due to deposition of:', ['Triglycerides', 'Cholesterol esters', 'Phospholipids', 'Glycolipids'], 1, 'Xanthomas are deposits of cholesterol esters in macrophages (foam cells) in the skin and tendons.'),
  ar('Hypercholesterolaemia increases risk of endothelial dysfunction BECAUSE excess LDL promotes oxidative injury to the endothelium.', 'A', 'Excess LDL is oxidised in the vessel wall, which injures the endothelium and leads to dysfunction.'),
  tf('Hypercholesterolaemia presents with pale stool.', false, 'Pale stool suggests obstructive jaundice, not hypercholesterolaemia.'),
  tf('A cholesterol level of 3.0 mmol/L indicates hypercholesterolaemia.', false, '3.0 mmol/L is low (hypocholesterolaemia).'),
];

// ───────────────────────── Fatty acid synthesis and reducing power ─────────────────────────
const fattyAcids = [
  mc('The most powerful reducing agent in cells is:', ['NADH', 'FADH₂', 'NADPH', 'FMNH₂'], 2, 'NADPH is the cell’s main reducing agent for biosynthesis (fatty acids and cholesterol).'),
  mc('The enzyme that transfers the malonyl group from CoA to ACP is:', ['Acetyl-CoA carboxylase', 'Malonyl-CoA:ACP transferase', 'Fatty acid synthase', 'Thiolase'], 1, 'Malonyl-CoA:ACP transacylase loads malonyl onto the acyl carrier protein of fatty acid synthase.'),
  ar('NADPH is the strongest reducing agent in cells BECAUSE it donates electrons in reductive biosynthesis.', 'A', 'NADPH supplies the reducing power for reductive biosynthesis such as fatty acid synthesis.'),
  tf('NADPH is used in fatty acid synthesis.', true, 'Two NADPH are used in each round (the two reduction steps).'),
];

// ───────────────────────── Jaundice ─────────────────────────
const jaundice = [
  mc('A pale stool suggests:', ['Hypercholesterolaemia', 'Obstructive jaundice', 'PKU', 'Albinism'], 1, 'When bile cannot reach the gut, stercobilin is not formed and the stool is pale.'),
];

const PLAN = [
  { label: 'Amino Acid Metabolism', questions: aminoAcids },
  { label: 'Inborn Errors of Metabolism', questions: inborn },
  { label: 'Cholesterol, Lipoproteins and Bile', questions: cholesterol },
  { label: 'Fatty Acid Synthesis and Fatty Acids', questions: fattyAcids },
  { label: 'Haem and Haemoglobin', questions: jaundice },
];

// ── Run ──
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s) => new Set(norm(s).split(' ').filter(Boolean));
const known = [];
const knownIds = new Set();
for (const file of readdirSync(BANK_DIR)) {
  if (file !== 'hb2-biochemistry.json') continue; // only the course these questions are added to
  const bank = JSON.parse(readFileSync(`${BANK_DIR}/${file}`, 'utf8'));
  for (const set of bank.sets ?? []) for (const q of set.questions) { known.push(tokens(q.q)); knownIds.add(q.id); }
}
const isKnown = (q) => {
  if (knownIds.has(q.id)) return true;
  const t = tokens(q.q);
  if (t.size < 4) return false;
  return known.some((k) => {
    let hit = 0;
    for (const w of t) if (k.has(w)) hit++;
    return hit / t.size >= 0.9 && hit / k.size >= 0.9;
  });
};

const path = `${BANK_DIR}/hb2-biochemistry.json`;
const bank = JSON.parse(readFileSync(path, 'utf8'));
let added = 0;
for (const paper of PLAN) {
  const existing = bank.sets.find((set) => set.name.endsWith(`— ${paper.label}`));
  const fresh = [];
  const seen = new Set(existing ? existing.questions.map((q) => q.id) : []);
  let skipped = 0;
  for (const q of paper.questions) {
    if (seen.has(q.id) || isKnown(q)) { skipped++; continue; }
    seen.add(q.id);
    fresh.push(q);
  }
  if (existing) {
    existing.questions.push(...fresh);
    added += fresh.length;
    console.log(`+ ${existing.id} ${paper.label}: ${fresh.length} added to the existing set, ${skipped} skipped`);
    continue;
  }
  const number = bank.sets.filter((set) => /^Past Questions/i.test(set.name)).length + 1;
  const nextId = Math.max(0, ...bank.sets.map((set) => Number(set.id.replace(/^s/, '')) || 0)) + 1;
  bank.sets.push({ id: `s${nextId}`, name: `Past Questions ${number} — ${paper.label}`, questions: fresh });
  added += fresh.length;
  console.log(`+ s${nextId} ${paper.label}: ${fresh.length} added, ${skipped} skipped (already in the banks)`);
}
writeFileSync(path, JSON.stringify(bank));
console.log(`Done. Added ${added} questions.`);
