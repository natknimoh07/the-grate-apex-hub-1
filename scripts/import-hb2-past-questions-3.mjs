// Adds the third batch of HB2 Biochemistry past questions to public/curriculum/hb2-biochemistry.json
// (owner, 2026-12-06): amino acid metabolism, inborn errors, fatty acids, cholesterol and
// lipoproteins, and free radicals. The questions were typed in from the papers the owner added
// and every answer was checked against the lectures and textbooks (a printed key that was wrong
// was not followed). The sets carry no source names (owner's choice).
//
// The amino-acid and inborn-error papers use an I / II / III multiple-completion format.
// `biochem-multiple-completion.mjs` preserves that printed format and its A–E answer code.
// Questions already in any bank (same words) are skipped, so this is safe to run again.
//
// After running: node scripts/sort-past-questions-by-topic.mjs, then
// node --import ./tests/register.mjs scripts/build-battle-bank.mjs
//
// Usage:  node scripts/import-hb2-past-questions-3.mjs

import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
import { restoreBankMultipleCompletion, restoreMultipleCompletion } from './biochem-multiple-completion.mjs';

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
/** Assertion and reason: key is A–E. */
const ar = (q, key, e = '') => mk(q, AR_OPTIONS, 'ABCDE'.indexOf(key), e);
/** One statement from a multiple-completion item. */
const tf = (stem, statement, truth, e = '') => mk(`${stem} ${statement}`.trim(), ['True', 'False'], truth ? 0 : 1, e);
/** Ordinary multiple choice: the answer is the index of the right option. */
const mc = (q, o, a, e = '') => mk(q, o, a, e);

// ───────────────────────── Amino acid metabolism ─────────────────────────
const aminoAcids = [
  ar('Glutamate dehydrogenase is an allosteric enzyme BECAUSE glutamate dehydrogenase activity is activated by high levels of GTP and ADP.', 'C', 'The enzyme is allosteric, but GTP and ATP inhibit it; ADP and GDP activate it.'),
  ar('Pyridoxal phosphate serves as a prosthetic group in the transfer of an amino group to an α-keto acid BECAUSE pyridoxal phosphate serves as a coenzyme tightly bound to transaminase.', 'A', 'PLP is bound to the enzyme (as a Schiff base with a lysine) and carries the amino group from the amino acid to the keto acid.'),
  ar('Transdeamination is a multi-step reaction to generate ammonia BECAUSE transdeamination involves decarboxylation reaction followed by oxidative deamination.', 'C', 'Transdeamination is transamination (to glutamate) followed by oxidative deamination, not decarboxylation.'),
  ar('The alanine–glucose cycle imposes the burden of gluconeogenesis on the liver BECAUSE the alanine–glucose cycle transports alanine from the muscle through the blood to the liver.', 'A', 'Alanine carries muscle nitrogen and carbon to the liver, which converts the pyruvate to glucose and the amino group to urea.'),
  ar('Ureogenesis is an energy expensive process BECAUSE ureogenesis utilizes two molecules of ATP.', 'C', 'Urea synthesis is expensive, but it costs the equivalent of four high-energy phosphate bonds (three ATP), not two molecules of ATP.'),
  ar('The urea cycle predominantly occurs in the mitochondria BECAUSE the urea cycle has four of its steps occurring in the mitochondria.', 'E', 'Only the first two steps (carbamoyl phosphate synthetase I and ornithine transcarbamoylase) are mitochondrial; the other three are in the cytosol.'),
  ar('Oxidative deamination reactions generate reducing equivalents for biosynthesis BECAUSE oxidative deamination produces NADH as a byproduct.', 'E', 'Oxidative deamination by glutamate dehydrogenase makes NADH (or NADPH), but these are mostly oxidised for energy, so the pair is marked false here.'),
  ar('Unusual amino acids result from modifications of the common amino acids BECAUSE unusual amino acids have no genetic coding for their biosynthesizing enzymes.', 'C', 'Hydroxyproline and similar residues are made by modifying common amino acids after translation; the enzymes that do so are coded for by genes.'),
  ar('Cysteine is a non-essential amino acid BECAUSE cysteine is involved in protein and metabolite production.', 'B', 'Cysteine is non-essential because it can be made from methionine (and serine); being used in proteins and metabolites does not explain that.'),
  ar('Methionine is glucogenic BECAUSE it provides intermediates for glucose synthesis.', 'A', 'Methionine is converted through propionyl-CoA to succinyl-CoA, which can enter gluconeogenesis.'),
  ar('Serotonin is a derivative of tryptophan BECAUSE tryptophan is a precursor of dopamine.', 'C', 'Serotonin is made from tryptophan; dopamine is made from tyrosine.'),
  ar('Proline disrupts α-helix formation BECAUSE proline introduces a rigid kink in the polypeptide chain.', 'A', 'The ring of proline fixes the φ angle and it has no amide hydrogen to donate, so it breaks the helix.'),
  ar('Histamine causes redness and oedema BECAUSE it increases vascular permeability.', 'A', 'Histamine dilates arterioles (redness) and makes venules leaky (oedema).'),
  ar('β-Alanine is not found in proteins BECAUSE it is a component of coenzyme A.', 'B', 'β-Alanine is not one of the 20 coded amino acids; it is part of pantothenic acid and so of coenzyme A, which does not explain why it is absent from proteins.'),
  ar('Pyridoxine deficiency causes seizures BECAUSE PLP is required for GABA synthesis.', 'A', 'Glutamate decarboxylase needs PLP, so GABA falls and the brain is over-excited.'),
  ar('Tyrosinase deficiency causes albinism BECAUSE tyrosinase is needed for melanin synthesis.', 'A', 'Tyrosinase converts tyrosine to dopaquinone, the first steps of melanin synthesis.'),

  tf('The metabolic fate of oxaloacetate includes:', 'condensing with acetyl-CoA and committing to the TCA cycle.', true),
  tf('The metabolic fate of oxaloacetate includes:', 'conversion to glucose.', true, 'Oxaloacetate is an intermediate of gluconeogenesis.'),
  tf('The metabolic fate of oxaloacetate includes:', 'conversion to aspartate.', true, 'By transamination with glutamate.'),
  tf('The generation of ammonia in the reaction catalysed by glutamate dehydrogenase', 'requires the participation of NAD⁺ or NADP⁺.', true),
  tf('The generation of ammonia in the reaction catalysed by glutamate dehydrogenase', 'may be reversed to consume ammonia when it is present in excess.', true),
  tf('The generation of ammonia in the reaction catalysed by glutamate dehydrogenase', 'is enhanced by an increased ATP/ADP or GTP/GDP ratio.', false, 'ATP and GTP inhibit the enzyme; ADP and GDP activate it.'),
  tf('The accumulation of ammonia may lead to:', 'impaired protein synthesis.', true),
  tf('The accumulation of ammonia may lead to:', 'decreased synthesis of ATP.', true, 'Ammonia drains α-ketoglutarate from the TCA cycle.'),
  tf('The accumulation of ammonia may lead to:', 'impaired impulse conduction.', true),
  tf('Amino acids that can result in maple syrup urine disease during catabolism of their carbon chains:', 'leucine.', true),
  tf('Amino acids that can result in maple syrup urine disease during catabolism of their carbon chains:', 'valine.', true),
  tf('Amino acids that can result in maple syrup urine disease during catabolism of their carbon chains:', 'isoleucine.', true),
  tf('Tyrosinaemia is characterised by the following:', 'type III tyrosinaemia is associated with a deficiency of p-hydroxyphenylpyruvate dioxygenase.', true),
  tf('Tyrosinaemia is characterised by the following:', 'type I tyrosinaemia is associated with increased susceptibility to hepatorenal disease and hepatic cancers.', true),
  tf('Tyrosinaemia is characterised by the following:', 'type II tyrosinaemia is associated with a deficiency of fumarylacetoacetase.', false, 'Fumarylacetoacetase is deficient in type I; type II is a deficiency of tyrosine aminotransferase.'),
  tf('Tyrosinaemia type II is associated with:', 'intellectual disability.', true),
  tf('Tyrosinaemia type II is associated with:', 'eye and skin lesions.', true),
  tf('Tyrosinaemia type II is associated with:', 'seizures.', false),
  tf('Phenylketonuria:', 'the slight lightening of skin and hair pigmentation is due to defective phenylalanine hydroxylase.', true, 'Less tyrosine is made, so there is less melanin.'),
  tf('Phenylketonuria:', 'may be characterised by high levels of phenylpyruvic acid in the urine of affected subjects.', true),
  tf('Phenylketonuria:', 'may be due to a deficiency of tetrahydrobiopterin.', true, 'Defects in making or recycling the cofactor BH4 cause atypical (malignant) PKU.'),
  tf('Deficiency of the following enzymes may be characterised by the following: ornithine transcarbamoylase and', 'citrullinaemia.', false, 'Citrullinaemia is a deficiency of argininosuccinate synthetase; ornithine transcarbamoylase deficiency gives hyperammonaemia with orotic aciduria.'),
  tf('Deficiency of the following enzymes may be characterised by the following: argininosuccinate lyase and', 'argininosuccinic aciduria.', true),
  tf('Deficiency of the following enzymes may be characterised by the following: carbamoyl phosphate synthetase I and', 'hyperammonaemia.', true),
  tf('The urea cycle:', 'synthesis of carbamoyl phosphate is enhanced by amino acid ingestion.', true, 'Arginine stimulates N-acetylglutamate synthase, and N-acetylglutamate activates carbamoyl phosphate synthetase I.'),
  tf('The urea cycle:', 'ornithine transcarbamoylase is also active in the cytosol of humans.', false, 'It is a mitochondrial enzyme.'),
  tf('The urea cycle:', 'the generation of a mole of urea requires the expenditure of four ATPs.', true, 'Four high-energy phosphate bonds are used (2 ATP for carbamoyl phosphate, and ATP to AMP for argininosuccinate).'),
  tf('Ammonia is toxic because:', 'it inhibits the Na⁺/K⁺-ATPase system.', true),
  tf('Ammonia is toxic because:', 'it reverses the glutamate dehydrogenase reaction.', true, 'Excess ammonia pushes α-ketoglutarate to glutamate, depleting the TCA cycle.'),
  tf('Ammonia is toxic because:', 'it impedes synthesis of the neurotransmitter gamma-aminobutyric acid.', true),
  tf('Cystathioninuria is associated with:', 'reduced affinity of cystathionine γ-lyase (for pyridoxal phosphate).', true),
  tf('Cystathioninuria is associated with:', 'deficiency of biotin.', false),
  tf('Cystathioninuria is associated with:', 'deficiency of cystathionine β-synthase.', false, 'That deficiency causes homocystinuria.'),
  tf('Homocystinuria is caused by', 'a deficiency of cystathionine β-synthase.', true, 'Homocysteine cannot be converted to cystathionine, so it and methionine build up.'),
  tf('Isovaleric acidaemia is characterised by:', 'speech defects.', false),
  tf('Isovaleric acidaemia is characterised by:', 'mild mental retardation.', true),
  tf('Isovaleric acidaemia is characterised by:', 'a cheesy (sweaty feet) odour.', true, 'Isovaleric acid accumulates.'),
  tf('The carbon skeleton of cysteine is metabolised to:', 'pyruvate.', true),
  tf('The carbon skeleton of cysteine is metabolised to:', 'taurine.', true),
  tf('The carbon skeleton of cysteine is metabolised to:', 'glutathione.', false, 'Glutathione is a tripeptide made from glutamate, cysteine and glycine; cysteine is built into it, not broken down to it.'),
  tf('Intermittent branched-chain ketonuria is characterised by:', 'symptoms appearing early in life.', false, 'It is a milder variant with attacks in later childhood, often triggered by infection.'),
  tf('Intermittent branched-chain ketonuria is characterised by:', 'being a variant of maple syrup urine disease.', true),
  tf('Intermittent branched-chain ketonuria is characterised by:', 'deficiency of the α-keto acid dehydrogenase complex.', true),
  tf('The α-keto acid dehydrogenase complex is similar to:', 'the pyruvate dehydrogenase complex.', true, 'Both have E1, E2 and E3 and use thiamine pyrophosphate, lipoate, CoA, FAD and NAD⁺.'),
  tf('The α-keto acid dehydrogenase complex is similar to:', 'glutamate dehydrogenase.', false),
  tf('The α-keto acid dehydrogenase complex is similar to:', 'malate dehydrogenase.', false),
  tf('The components of folic acid are:', 'para-aminobenzoic acid.', true),
  tf('The components of folic acid are:', 'a substituted pteridine.', true),
  tf('The components of folic acid are:', 'glutamine.', false, 'It carries glutamate, not glutamine.'),
  tf('The following amino acids are purely glucogenic:', 'serine, alanine, threonine.', true),
  tf('The following amino acids are purely glucogenic:', 'aspartate, cysteine, histidine.', true),
  tf('The following amino acids are purely glucogenic:', 'isoleucine, asparagine, threonine.', false, 'Isoleucine is both glucogenic and ketogenic.'),
  tf('The following amino acids are both glucogenic and ketogenic:', 'isoleucine.', true),
  tf('The following amino acids are both glucogenic and ketogenic:', 'tyrosine.', true),
  tf('The following amino acids are both glucogenic and ketogenic:', 'serine.', false, 'Serine is purely glucogenic.'),
  tf('The carbon skeletons of the following amino acids are converted to acetyl-CoA:', 'tyrosine.', true),
  tf('The carbon skeletons of the following amino acids are converted to acetyl-CoA:', 'isoleucine.', true),
  tf('The carbon skeletons of the following amino acids are converted to acetyl-CoA:', 'tryptophan.', true),
  tf('Polar uncharged amino acids include:', 'serine.', true),
  tf('Polar uncharged amino acids include:', 'cysteine.', true),
  tf('Polar uncharged amino acids include:', 'methionine.', false, 'Methionine is non-polar.'),
  tf('The following are polar positively charged amino acids:', 'arginine.', true),
  tf('The following are polar positively charged amino acids:', 'glutamine.', false, 'Glutamine is polar but uncharged.'),
  tf('The following are polar positively charged amino acids:', 'glutamate.', false, 'Glutamate is negatively charged.'),

  mc('Which clinical presentation is seen in HMG-CoA lyase deficiency?', ['Hypoketotic hypoglycaemia', 'Hyperuricaemia', 'Hyperketosis', 'Metabolic alkalosis'], 0, 'Leucine breakdown and ketone-body synthesis both need the lyase, so there are no ketones to spare glucose; there is hypoketotic hypoglycaemia with metabolic acidosis.'),
  mc('Histamine is produced from histidine by histidine decarboxylase with the help of:', ['NAD', 'FMN', 'HS-CoA', 'Pyridoxal phosphate (B6)'], 3),
  mc('Which amino acid is NOT found in proteins?', ['β-Alanine', 'Proline', 'Tryptophan', 'Tyrosine'], 0),
  mc('Which amino acid does NOT occur in proteins?', ['β-Alanine', 'Proline', 'Tyrosine', 'Arginine'], 0),
  mc('Which amino acid disrupts α-helix formation?', ['Proline', 'Serine', 'Glycine', 'Alanine'], 0),
  mc('Which amino acid does NOT form an α-helix?', ['Valine', 'Proline', 'Tyrosine', 'Tryptophan'], 1),
  mc('Which amino acid cannot form an α-helix?', ['Proline', 'Valine', 'Tryptophan', 'Tyrosine'], 0),
  mc('Neonatal convulsions from a lack of GABA made from glutamate are due to deficiency of:', ['Glutamate dehydrogenase', 'Pyridoxine', 'Folate', 'Thiamine'], 1, 'Glutamate decarboxylase needs pyridoxal phosphate, the active form of vitamin B6.'),
  mc('Richner–Hanhart syndrome is due to a defect in:', ['Tyrosinase', 'Phenylalanine hydroxylase', 'Hepatic tyrosine aminotransferase'], 2, 'Tyrosinaemia type II.'),
  mc('Histamine is produced from histidine by:', ['Decarboxylation', 'Methylation', 'Phosphorylation', 'Isomerization'], 0),
  mc('Hypopigmentation of the skin and sclera results in:', ['Vitiligo', 'Melanosis', 'Albinism', "Addison's disease"], 2),
  mc('Cysteine is non-essential because:', ['It is not needed', 'It can be synthesized from methionine', 'It is ketogenic', 'It is aromatic'], 1),
  mc('Methionine is glucogenic because it forms:', ['Acetyl-CoA', 'Succinyl-CoA', 'Fumarate', 'Pyruvate'], 1, 'Methionine → propionyl-CoA → methylmalonyl-CoA → succinyl-CoA.'),
  mc('Serotonin is derived from:', ['Tyrosine', 'Phenylalanine', 'Tryptophan', 'Histidine'], 2),
  mc('Which amino acid is aromatic?', ['Alanine', 'Tyrosine', 'Lysine', 'Proline'], 1),
  mc('Which amino acid is an imino acid?', ['Glycine', 'Proline', 'Serine', 'Threonine'], 1),
  mc('A deficiency of tyrosinase leads to:', ['PKU', 'Albinism', 'Alkaptonuria', 'Maple syrup urine disease'], 1),
  mc('GABA is synthesized from glutamate via:', ['Transamination', 'Decarboxylation', 'Hydroxylation', 'Oxidation'], 1),
  mc('Which amino acid is sulfur-containing?', ['Valine', 'Cysteine', 'Lysine', 'Histidine'], 1),

  mc('What clinical issue is seen in newborns whose mothers were folate-deficient?', ['Cleft lip/palate', 'Cardiac defects', 'Neural tube defect', 'Oxycephaly', 'Cyclopia'], 2),
  mc('Classical albinism is caused by:', ['Aromatic acid decarboxylase deficiency', 'Tyrosinase overabundance', 'Tyrosinase deficiency'], 2),
  mc('Which of the following is not an aromatic amino acid?', ['Phenylalanine', 'Tryptophan', 'Tyrosine', 'Serine'], 3),
  mc('Which of the following nutritionally essential amino acids are solely ketogenic (not glucogenic)?', ['Arginine and valine', 'Tryptophan and isoleucine', 'Methionine and phenylalanine', 'Threonine and histidine', 'Leucine and lysine'], 4),
  mc('The amino acid leucine has which side chain?', ['CH₃–CH₂–(CH)₂–', '(CH₃)₂–CH–CH₂–', 'CH₃–CH(OH)–', 'CH₃–CH₂–CH(CH₃)–'], 1),
  mc('Which of the following is NOT a nutritionally essential amino acid?', ['Histidine', 'Proline', 'Methionine', 'Phenylalanine'], 1),
  mc('Amino acids contain carbon, hydrogen, oxygen and which other element?', ['Nitrogen', 'Phosphorus', 'Sodium', 'Magnesium'], 0),
  mc('Histamine, a chemical mediator of allergy and anaphylaxis, is made from histidine by which process?', ['Deamination', 'Transamination', 'Dehydration', 'Decarboxylation'], 3),
  mc('All of the following amino acids are acidic or basic EXCEPT:', ['Asp', 'Glu', 'Lys', 'Ser'], 3),
  mc('What is the one-letter code for glutamine?', ['Q', 'G', 'H', 'I'], 0),
  mc('Maple syrup urine disease is due to:', ['Branched-chain α-keto acid dehydrogenase upregulation', 'Fumarylacetoacetate hydrolase deficiency', 'Branched-chain α-keto acid dehydrogenase deficiency'], 2),
  mc('Hyperhomocysteinaemia, in which homocysteine builds up through lack of folic acid and vitamin B12, is linked to which diseases?', ['Neurological and renal diseases', 'Renal and hepatic diseases', 'Muscular and peripheral nervous system diseases', 'Cardiac and neurological diseases'], 3),
  mc('Which of the following operates at an important intersection of carbon and nitrogen metabolism?', ['Glutamine synthase', 'Glutamate dehydrogenase', 'Glutaminase', 'Glycine'], 1),
  mc('Which of the following is the first amino group entering the urea cycle?', ['Argininosuccinate', 'Citrulline', 'Carbamoyl phosphate', 'Urea', 'Ornithine'], 2, 'Ammonia is incorporated first, as carbamoyl phosphate; the second nitrogen comes from aspartate.'),
  mc('Proteins are made of long, folded chain molecules. What are these chains called?', ['Polysaccharides', 'Polypeptides', 'Fatty acids', 'Sugars'], 1),
  mc('Which linkage joins amino acids in a peptide?', ['Hydrogen bond', 'Peptide bond', 'Hydrophobic interaction', 'Electrostatic interaction', "3',5'-Phosphodiester bond"], 1),
  mc('Urea production occurs almost exclusively in the:', ['Kidneys', 'Liver', 'Stomach', 'Blood'], 1),
  mc('Two of the standard 20 amino acids contain sulfur. They are:', ['Cysteine and serine', 'Cysteine and threonine', 'Methionine and cysteine', 'Methionine and serine'], 2),
  mc('Which of the following describes the side chain of valine?', ['Contains a sulfhydryl group', 'Contains a branched-chain hydrocarbon', 'Contains an aromatic ring', 'Contains a methyl group only'], 1),
  mc('At their isoelectric point, proteins have:', ['No positively charged groups', 'No negatively charged groups', 'No ionized groups', 'No tendency to migrate in an electric field'], 3, 'The positive and negative charges balance, so the net charge is zero.'),
  mc('Which of the following is a characteristic of phenylketonuria (PKU)?', ['Deficiency of phenylalanine hydroxylase', 'α-Ketoglutarate defect', 'Up-regulation of phenylalanine hydroxylase', 'Abundance of dihydropteridine reductase'], 0),
  mc('Melanin synthesis proceeds:', ['Tyrosine → dopaquinone → melanin', 'Dopaquinone → tyrosine → melanin', 'Tryptophan → dopaquinone → melanin'], 0),
  mc('Which of the characteristics below apply to the amino acid glycine?', ['Optically inactive', 'Large molecular diameter interfering with helix formation', 'Hydrophilic, basic and charged', 'Hydrophilic, acidic and charged'], 0, 'Its side chain is a hydrogen, so the α-carbon is not chiral.'),
  mc('What is the first step in the catabolism of most L-amino acids once they reach the liver?', ['Glutamine synthase', 'Glutamate dehydrogenase', 'Glutaminase', 'Aminotransferases'], 3),
  mc('Homocystinuria is caused by a deficiency of enzymes that metabolise which amino acid?', ['Phenylalanine', 'Tyrosine', 'Methionine', 'Glycine'], 2),
  mc('What type of amino acids accumulate and are excreted in the urine, giving the burnt-sugar odour of maple syrup urine disease?', ['Acidic', 'Basic', 'Neutral', 'Branched-chain'], 3),
  mc('How many different types of amino acid are used to make proteins?', ['4', '20', '23', '40', '38'], 1),
  mc('During exercise, when muscle uses blood glucose, which amino acid is made from pyruvate with the help of glutamate and α-ketoglutarate?', ['Valine', 'Arginine', 'Glycine', 'Asparagine', 'Alanine'], 4),

  mc('Which amino acids are found in proteins?', ['L-β amino acids', 'D-β amino acids', 'L-α amino acids', 'D-α amino acids', 'All of the above'], 2),
  mc('The nitrogen in urea is derived from:', ['Ornithine and carbamoyl phosphate', 'Ornithine and aspartate', 'Ornithine and glutamate', 'Carbamoyl phosphate and aspartate', 'Carbamoyl phosphate and glutamate'], 3),
  tf('β-Alanine is a proteinogenic amino acid.', '', false),
  tf('Proline disrupts α-helix formation.', '', true),
  tf('Histamine is formed by decarboxylation of histidine.', '', true),
  tf('Pyridoxine deficiency reduces GABA synthesis.', '', true),
  tf('Tyrosine aminotransferase deficiency causes Richner–Hanhart syndrome.', '', true),
  tf('Cysteine is essential in adults.', '', false, 'It can be made from methionine and serine.'),
  tf('Methionine is ketogenic only.', '', false, 'It is glucogenic (through succinyl-CoA).'),
  mc('Which of the following is not involved in cystinuria?', ['Cysteine', 'Lysine', 'Ornithine', 'Tryptophan'], 3, 'Cystinuria is a defect in the renal transport of cystine, ornithine, lysine and arginine.'),
  mc('A protein molecule (pI = 6.8) will move towards the positive electrode during electrophoresis in a solution at:', ['pH 2.0', 'pH 3.0', 'pH 4.0', 'pH 5.0', 'pH 8.2'], 4, 'Above its pI the protein is negatively charged.'),
  mc('Which of the following present in blood does not indicate liver damage?', ['Total bilirubin', 'AST', 'ALT', 'Alkaline phosphatase', 'CPK'], 4, 'CPK (creatine phosphokinase) is a marker of muscle injury.'),
  mc('What is the role of N-acetylglutamate in ureogenesis?', ['Activates carbamoyl phosphate synthetase I', 'Activates AMP', 'Activates ornithine carbamoylase'], 0),
  mc('Which of the following is not an acidic or basic amino acid?', ['Arginine', 'Lysine', 'Serine', 'Glutamate'], 2),
  mc('Which bond holds the amino acid sequence of proteins together?', ['Sulfide bridges', 'Peptide bond', 'Covalent bond between R groups', 'Hydrogen bond'], 1),
  mc('Which bond holds the secondary structure of polypeptides together?', ['Sulfide bridges', 'Peptide bond', 'Hydrogen bond', 'Ionic bond'], 2),
  mc('Apart from acting as a cofactor for cystathionine β-synthase, pyridoxal phosphate is required in which of the following pathways?', ['Fatty acid synthesis', 'Gluconeogenesis', 'TCA cycle', 'Glycolysis'], 1, 'PLP is the cofactor of the transaminases that feed amino acid carbon into gluconeogenesis.'),
  mc('The major regulatory step of the urea cycle is catalysed by:', ['Carbamoyl phosphate synthetase I', 'Ornithine transcarbamoylase', 'Argininosuccinate synthase', 'Argininosuccinate lyase', 'Arginase'], 0),
  mc('The glucose–alanine cycle puts a burden on the liver through gluconeogenesis. Which of the following accepts the amino group in the liver?', ['Glutamate', 'Glutamine', 'α-Ketoglutarate', 'Aspartate'], 2),
  mc('Which amino acid : keto acid pair links the urea cycle with the tricarboxylic acid cycle?', ['Glutamate : α-ketoglutarate', 'Aspartate : oxaloacetate', 'Alanine : pyruvate', 'None of the above'], 1, 'Aspartate enters the cycle; the fumarate released is converted back through malate to oxaloacetate and aspartate.'),
  mc('The urea cycle provides an intermediate for which pathway?', ['Glycolysis', 'HMP shunt', 'TCA cycle', 'Gluconeogenesis'], 2, 'Fumarate is formed from argininosuccinate.'),
];

// ───────────────────────── Inborn errors of metabolism ─────────────────────────
const inborn = [
  tf('Inborn errors of metabolism:', 'may be manifested early in life.', true),
  tf('Inborn errors of metabolism:', 'may be manifested later in life.', true),
  tf('The biochemical consequences of a metabolic block involve:', 'a reduction in substrate concentration.', false, 'The substrate accumulates behind the block.'),
  tf('The biochemical consequences of a metabolic block involve:', 'interference with feedback mechanisms.', true),
  tf('The biochemical consequences of a metabolic block involve:', 'reduced formation of product.', true),
  tf('The initial specimen for detection of inborn errors of metabolism is:', 'red cell haemolysates.', false, 'Enzyme assays on cells come later, to confirm.'),
  tf('The initial specimen for detection of inborn errors of metabolism is:', 'skin biopsies.', false, 'Biopsies are used to confirm the diagnosis.'),
  tf('The initial specimen for detection of inborn errors of metabolism is:', 'urine.', true),
  tf('Specimens for prenatal screening for inborn errors of metabolism include:', 'a chorionic villus sample.', true),
  tf('Specimens for prenatal screening for inborn errors of metabolism include:', 'amniotic fluid.', true),
  tf('Specimens for prenatal screening for inborn errors of metabolism include:', 'a liver biopsy.', false),
  tf('Neonatal screening for inborn errors focuses on a disease that is:', 'relatively common in the population.', true),
  tf('Neonatal screening for inborn errors focuses on a disease that is:', 'treatable.', true),
  tf('Neonatal screening for inborn errors focuses on a disease that is:', 'easily tested.', true),
  tf('Late clinical findings of inborn errors of metabolism may include:', 'failure to thrive.', true),
  tf('Late clinical findings of inborn errors of metabolism may include:', 'persistent jaundice.', true),
  tf('Late clinical findings of inborn errors of metabolism may include:', 'intellectual disability.', true),
  tf('Routine laboratory investigations for an inborn error of metabolism with an acid–base disturbance include:', 'blood gases.', true),
  tf('Routine laboratory investigations for an inborn error of metabolism with an acid–base disturbance include:', 'bicarbonate.', true),
  tf('Routine laboratory investigations for an inborn error of metabolism with an acid–base disturbance include:', 'plasma ammonia.', false, 'Ammonia is measured separately, to look for urea cycle defects.'),
  tf('Management of inborn errors of metabolism focuses on:', 'limiting precursors in the affected pathway.', true),
  tf('Management of inborn errors of metabolism focuses on:', 'reducing the accumulated products.', true),
  tf('Management of inborn errors of metabolism focuses on:', 'supplying the deficient enzyme.', true),
  tf('Phenylketonuria:', 'has an incidence of 1 in 100,000 live births.', false, 'It is about 1 in 10,000 to 15,000.'),
  tf('Phenylketonuria:', 'is associated with light hair, eyes and skin.', true),
  tf('Phenylketonuria:', 'is an autosomal recessive condition.', true),
  tf('Classic galactosaemia is a result of a defect in the enzyme galactokinase.', '', false, 'Galactokinase deficiency gives a milder galactosaemia (cataracts).'),
  tf('Classic galactosaemia is a result of a defect in the enzyme UDP-galactose-4-epimerase.', '', false),
  tf('Classic galactosaemia is a result of a defect in the enzyme galactose-1-phosphate uridylyltransferase.', '', true),
  tf('Precursor amino acids in the inborn error methylmalonic aciduria include:', 'isoleucine.', true, 'Isoleucine, valine, methionine and threonine are broken down through propionyl-CoA.'),
  tf('Precursor amino acids in the inborn error methylmalonic aciduria include:', 'leucine.', false, 'Leucine is broken down to acetyl-CoA and acetoacetate, not through propionyl-CoA.'),
  tf('Precursor amino acids in the inborn error methylmalonic aciduria include:', 'serine.', false),
  tf('Tay–Sachs disease presents with:', 'muscle weakness.', true),
  tf('Tay–Sachs disease presents with:', 'diminished muscle tone.', true),
  tf('Tay–Sachs disease presents with:', 'deterioration of cognitive processes.', true),
  tf('Complications seen in a child with severe combined immunodeficiency include:', 'infection from vaccination.', true),
  tf('Complications seen in a child with severe combined immunodeficiency include:', 'severe yeast infections.', true),
  tf('Complications seen in a child with severe combined immunodeficiency include:', 'greater susceptibility to infection than siblings.', true),
  tf('These conditions are due to mutations in transport proteins:', 'Menkes syndrome.', true, 'A copper transporter (ATP7A).'),
  tf('These conditions are due to mutations in transport proteins:', 'cystinosis.', true, 'The lysosomal cystine transporter (cystinosin).'),
  tf('These conditions are due to mutations in transport proteins:', 'thalassaemia.', false, 'Thalassaemia is reduced synthesis of globin chains.'),
  tf('In osteogenesis imperfecta:', 'the gene COL1A1 is implicated.', true),
  tf('In osteogenesis imperfecta:', 'triple helix formation is slow.', true),
  tf('In osteogenesis imperfecta:', 'cross-linking of the protein fibres is compact.', false, 'Collagen fibres are abnormal and poorly cross-linked.'),
  tf('Inborn errors of metabolism caused by mutation in hormone receptor genes include:', 'dwarfism.', true),
  tf('Inborn errors of metabolism caused by mutation in hormone receptor genes include:', 'vitamin D-dependent rickets.', true),
  tf('Inborn errors of metabolism caused by mutation in hormone receptor genes include:', 'testicular feminisation.', true),
  mc('Which of the inborn errors of metabolism listed is the result of a mutation in the gene for the enzyme that catalyses a deamination step in haem synthesis?', ['Retinoblastoma', 'Retinitis pigmentosa', 'Acute intermittent porphyria', 'Achondroplasia', 'Cystinosis'], 2, 'Porphobilinogen deaminase.'),
  mc('Which of the following is caused by a mutation of a protein involved in the control of cell growth?', ['Retinoblastoma', 'Retinitis pigmentosa', 'Acute intermittent porphyria', 'Achondroplasia', 'Cystinosis'], 0, 'The RB protein is a tumour suppressor.'),
  mc('Which of the following is a hormonal (receptor) defect?', ['Retinoblastoma', 'Retinitis pigmentosa', 'Acute intermittent porphyria', 'Achondroplasia', 'Cystinosis'], 3, 'Achondroplasia is caused by an activating mutation of the FGF receptor 3.'),
  mc('Which of the following involves a defect in a light-sensitive receptor?', ['Retinoblastoma', 'Retinitis pigmentosa', 'Acute intermittent porphyria', 'Achondroplasia', 'Cystinosis'], 1, 'Rhodopsin and related photoreceptor genes.'),
  tf('Lipidoses:', 'the clinical chemical diagnosis can be made by showing the enzyme defect.', true),
];

// ───────────────────────── Fatty acids ─────────────────────────
const fattyAcids = [
  mc('The biosynthesis of triacylglycerols from acetate occurs mainly in:', ['Animals but not in plants', 'Humans after ingestion of excess carbohydrate', 'Humans with low carbohydrate intake', 'Plants but not in animals', 'None of the above'], 1),
  mc('Which of these statements about triacylglycerol synthesis is correct?', ['Humans can store more energy in glycogen than in triacylglycerols', 'Insulin stimulates conversion of dietary carbohydrate into triacylglycerols', 'It is not a hormone-sensitive process', 'Mammals are unable to convert carbohydrates into triacylglycerols', 'Phosphatidate is not on the pathway of triacylglycerol synthesis'], 1),
  mc('A strategy that is NOT employed in the synthesis of phospholipids is:', ['Condensation of CDP-alcohol with diacylglycerol', 'Condensation of CDP-diacylglycerol with alcohol', 'Condensation of CDP-diacylglycerol with CDP-alcohol', 'Exchange of free alcohol with the head-group alcohol of a phospholipid', 'Remodelling of head-group alcohols by chemical modification'], 2),
  mc('The rate-limiting step in fatty acid synthesis is:', ['Condensation of acetyl-CoA and malonyl-CoA', 'Formation of acetyl-CoA from acetate', 'Formation of malonyl-CoA from malonate and coenzyme A', 'The reaction catalysed by acetyl-CoA carboxylase', 'The reduction of the acetoacetyl group to a β-hydroxybutyryl group'], 3),
  mc('Which of the following is NOT true of the fatty acid elongation system of vertebrate cells?', ['It involves the same four-step sequence seen in the fatty acid synthase complex', 'It is located in the smooth endoplasmic reticulum', 'It produces stearoyl-CoA by the extension of palmitoyl-CoA', 'It uses malonyl-CoA as a substrate', 'The immediate precursor of the added carbons is acetyl-CoA'], 4, 'The two carbons are added from malonyl-CoA (in the endoplasmic reticulum).'),
  mc('Which of the following is NOT true when fatty acid synthesis is compared with β-oxidation?', ['A thioester of crotonic acid (trans-2-butenoic acid) is an intermediate in the synthetic path but not in the degradative path', 'A thioester of D-β-hydroxybutyrate is an intermediate in the synthetic path but not in the degradative path', 'Fatty acid biosynthesis uses NADPH exclusively, whereas β-oxidation uses NAD⁺ exclusively', 'Fatty acid degradation is catalysed by cytosolic enzymes and fatty acid synthesis by mitochondrial enzymes', 'The condensation of two moles of acetyl-CoA in a crude extract is more rapid in bicarbonate buffer than in phosphate buffer at the same pH'], 3, 'It is the other way round: synthesis is in the cytosol and β-oxidation in the mitochondrial matrix.'),
  mc('The enzymes that catalyse the synthesis of long-chain fatty acids in vertebrate cells:', ['Act as seven separate proteins', 'Are encoded in mitochondrial genes', 'Are localised in the mitochondrial matrix', 'Are part of a single polypeptide chain containing several distinct enzyme activities', 'Have none of the characteristics above'], 3, 'Vertebrate fatty acid synthase is one multifunctional homodimer.'),
  mc('Which of the following is NOT true of fatty acid synthase and the fatty acid β-oxidation system?', ['A derivative of the vitamin pantothenic acid is involved', 'Acyl-CoA derivatives are intermediates', 'Double bonds are oxidised or reduced by pyridine nucleotide coenzymes', 'The processes occur in different cellular compartments', 'Both processes occur in the mitochondrial matrix'], 4),
  mc('Which enzyme transfers the malonyl group from CoA to ACP?', ['Acetyl-CoA carboxylase', 'Malonyl-CoA:ACP transferase', 'Fatty acid synthase', 'Thiolase'], 1),
  mc('Which enzyme in fatty acid synthesis reduces the β-keto acyl group to an alcohol?', ['NADPH itself', 'β-Ketoacyl-ACP reductase', 'ACP-acyl transferase', 'Thioesterase'], 1),
  mc('What is the most potent reducing agent in fatty acid synthesis?', ['NADPH', 'Acyl carrier protein', 'β-Ketoacyl-ACP reductase', 'Thioesterase'], 0),
  mc('Which enzyme releases the free fatty acid from ACP?', ['NADPH', 'Acyl carrier protein', 'ACP-acyl transferase', 'Thioesterase'], 3),
  mc('The most powerful reducing agent in cells for biosynthesis is:', ['NADH', 'FADH₂', 'NADPH', 'FMNH₂'], 2),
  ar('NADPH is the strongest reducing agent in cells BECAUSE it donates electrons in reductive biosynthesis.', 'A'),
  tf('NADPH is used in fatty acid synthesis.', '', true),
  mc('Which fatty acid is essential and must be obtained through the diet?', ['Palmitic acid', 'Linoleic acid', 'Oleic acid', 'Stearic acid'], 1),
  mc('The synthesis of arachidonic acid from linoleic acid requires:', ['Elongase and desaturase enzymes', 'Only elongase enzymes', 'Only desaturase enzymes', 'β-Oxidation'], 0),
  mc('Arachidonic acid is a precursor of which important group of signalling molecules?', ['Ketone bodies', 'Eicosanoids', 'Acetyl-CoA', 'Glucose'], 1),
  mc('Which of the following is a major function of polyunsaturated fatty acids?', ['ATP production', 'Eicosanoid synthesis', 'Cholesterol synthesis', 'Protein synthesis'], 1),
  mc('Omega-3 fatty acids such as eicosapentaenoic acid (EPA) are mainly obtained from:', ['Plant oils', 'Dairy products', 'Marine sources', 'Red meat'], 2),
  mc('Which enzyme adds double bonds during the formation of unsaturated fatty acids?', ['Reductase', 'Elongase', 'Desaturase', 'Hydratase'], 2),
  mc('What does "omega" mean in omega-3 and omega-6 fatty acids?', ['The position of the first double bond counted from the methyl end', 'The number of carbon atoms in the chain', 'The number of double bonds', 'The saturation level'], 0),
  mc('Which of the following is a common omega-6 fatty acid?', ['Linoleic acid', 'Eicosapentaenoic acid (EPA)', 'Docosahexaenoic acid (DHA)', 'Arachidic acid'], 0),
  mc('What is the primary role of docosahexaenoic acid (DHA) in the body?', ['Cholesterol transport', 'Eicosanoid precursor', 'Brain and retinal development', 'Gluconeogenesis'], 2),
  mc('The balance between omega-3 and omega-6 fatty acids in the diet is important because:', ['Both promote glucose synthesis', 'Both regulate protein metabolism', 'Both influence inflammation and the immune response', 'Both are used for ATP production'], 2),
  mc('Which disease is commonly associated with an imbalance in fatty acid metabolism, particularly increased fatty acid synthesis?', ['Diabetes', 'Obesity', 'Cardiovascular disease', 'All of the above'], 3),
  mc('An excessive intake of saturated fatty acids is linked to:', ['Decreased cholesterol levels', 'Increased risk of cardiovascular disease', 'Increased glucose uptake', 'Decreased fatty acid oxidation'], 1),
  mc('Which enzyme is a therapeutic target for obesity because of its role in fatty acid synthesis?', ['Acetyl-CoA carboxylase', 'Fatty acid synthase', 'Enoyl-CoA reductase', 'Citrate lyase'], 1),
  mc('A deficiency of carnitine palmitoyltransferase I leads to:', ['Impaired fatty acid synthesis', 'Impaired fatty acid oxidation', 'Increased fatty acid elongation', 'Increased malonyl-CoA production'], 1),
  mc('Non-alcoholic fatty liver disease (NAFLD) is commonly associated with:', ['Increased β-oxidation', 'Excessive fatty acid synthesis', 'Increased gluconeogenesis', 'Reduced acetyl-CoA production'], 1),
  mc('In type 2 diabetes, insulin resistance can lead to increased:', ['Fatty acid synthesis', 'β-Oxidation', 'Ketogenesis', 'Glycogen synthesis'], 0),
  mc('Which of the following fatty acids is thought to have anti-inflammatory properties?', ['Arachidonic acid', 'Palmitic acid', 'Docosahexaenoic acid (DHA)', 'Myristic acid'], 2),
  mc('The development of insulin resistance in obesity is associated with the accumulation of:', ['Polyunsaturated fatty acids', 'Saturated fatty acids', 'Trans fatty acids', 'Ketone bodies'], 1),
  mc('Which intervention is commonly recommended to reduce cardiovascular risk related to fatty acid intake?', ['Increase trans fatty acid intake', 'Increase intake of omega-3 fatty acids', 'Increase intake of saturated fatty acids', 'Decrease intake of monounsaturated fatty acids'], 1),
];

// ───────────────────────── Cholesterol, lipoproteins and bile ─────────────────────────
const cholesterol = [
  ar('Atherosclerosis is a disease where capillary walls become less elastic and thicker BECAUSE fatty materials accumulate beneath the outer lining of the capillary wall.', 'E', 'Atherosclerosis affects arteries, and the lipid builds up beneath the inner lining (endothelium).'),
  ar('The Friedewald equation is considered fairly accurate and widely employed BECAUSE some factors that could cause deviations in the Friedewald equation are unaccounted for in this calculation.', 'A'),
  ar('Hypertriglyceridaemia may lead to pancreatitis BECAUSE excessively elevated levels of chylomicrons from the diet can cause occlusion of the capillaries, leading to ischaemia and local acidaemia, which can expose triglycerides to pancreatic lipases whose effect is the degradation of triglycerides to free fatty acids, causing cytotoxic injury.', 'A', 'This is the accepted mechanism of pancreatitis in severe hypertriglyceridaemia.'),
  ar('Bile salts are not essential to lipid metabolism BECAUSE bile salts can be produced by the body.', 'D', 'Bile salts are essential for emulsifying and absorbing fat; that the liver can make them does not make them unnecessary.'),
  ar('Inhibition of HMG-CoA reductase may not be the most desirable method for controlling cholesterol levels BECAUSE mevalonate is needed for the synthesis of important molecules such as acetyl-CoA.', 'E', 'Statins are the preferred treatment, and mevalonate is not needed to make acetyl-CoA (it is made from it).'),
  mc('The major source of cholesterol in arterial smooth muscle cells is:', ['IDL', 'LDL', 'HDL', 'Chylomicrons', 'VLDL'], 1),
  mc('Endogenous triglycerides in plasma are maximally bound to:', ['Chylomicrons', 'LDL', 'VLDL', 'HDL', 'IDL'], 2),
  mc('HMG-CoA reductase is inhibited by:', ['Clofibrate', 'Gemfibrozil', 'Lovastatin', 'Cholestyramine', 'None of the above'], 2),
  mc('The precursor of cholesterol synthesis is:', ['Acetic acid', 'Acetyl-CoA', 'Oxaloacetic acid', 'Malic acid', 'Pyruvate'], 1),
  mc('All of the following are derived from cholesterol EXCEPT:', ['Chenodeoxycholic acid', 'Glycocholic acid', 'Testosterone', 'Vitamin D', 'Cholecystokinin'], 4, 'Cholecystokinin is a peptide hormone.'),
  mc('Which of the following is derived from a sterol?', ['Bile salts', 'Gangliosides', 'Geraniol', 'Phosphatidylglycerol', 'Prostaglandins'], 0),
  mc('Which of the following is the mechanism of action of statins in the treatment of hypercholesterolaemia?', ['HMG-CoA reductase inhibition', 'Lipoprotein lipase inhibition', 'HMG-CoA reductase activation', 'Inhibition of LDL synthesis', 'Up-regulation of HDL synthesis'], 0),
  mc('Atherosclerosis can be managed by which of the following drug treatments?', ['Bariatric surgery', 'Low-fat diets', 'Simvastatin', 'Exercise alone', 'Vitamin C'], 2),
  mc('Atherosclerotic plaque development cannot be accelerated under which of the following conditions?', ['The consumption of high-fat diets', 'Increased oxidative stress', 'Small dense LDL', 'Compensatory increased HDL', 'Familial hypercholesterolaemia'], 3),
  mc('The clinical importance of apolipoproteins lies in:', ['Solubilisation of lipids in the gut', 'Cell surface receptor recognition', 'Inactivation of some lipid metabolic enzymes', 'Preventing cholestasis of bile salts', 'Determining hereditary lipidosis'], 1),
  mc('Deficiency of lipoprotein lipase may NOT give rise to which of the following?', ['Hepatosplenomegaly', 'Abdominal pain', 'Xanthomata', 'Raised chylomicrons after a fatty meal', 'Muscular dystrophy'], 4, 'Lipoprotein lipase deficiency raises chylomicrons (abdominal pain, pancreatitis, hepatosplenomegaly, eruptive xanthomata) but does not cause muscular dystrophy.'),
  mc('Which of the following is the mechanism of action of cholestyramine in familial hypercholesterolaemia?', ['It combines with bile acids and prevents their reabsorption', 'It combines with lipoprotein lipase and prevents cholesterol reabsorption', 'It prevents cholesterol absorption in small doses', 'It prevents cholesterol excretion in large doses', 'It precipitates endogenous cholesterol'], 0),
  mc('A 44-year-old woman has a mild heart attack and is placed on diet and statin therapy. What is the most likely result of this therapy?', ['High blood cholesterol', 'Low blood glucose', 'Low blood LDL', 'Low oxidation of fatty acids', 'High blood LDL'], 2),
  mc('Type I hyperlipidaemia may be caused by a deficiency of apoprotein C-II. What would analysis of the serum of such a patient show?', ['Higher than normal VLDL after eating', 'Normal triglyceride levels', 'Elevated triglyceride levels', 'Elevated LDL cholesterol', 'Lower than normal triglyceride levels'], 2, 'Without apo C-II, lipoprotein lipase is not activated, so chylomicrons and triglycerides stay high.'),
  mc('Lipoprotein particle metabolism can occur:', ['Via the exogenous or endogenous pathway', 'Independent of the source of origin', 'Without bile synthesis', 'Only in the liver'], 0),
  mc('Which sequence places the lipoproteins in order from most dense to least dense?', ['HDL / VLDL / chylomicrons / LDL', 'HDL / LDL / VLDL / chylomicrons', 'LDL / chylomicrons / HDL / VLDL', 'VLDL / chylomicrons / LDL / HDL'], 1),
  mc('A person with type IIA hyperlipoproteinaemia had a blood cholesterol of 360 mg/dL (recommended below 200) and triglycerides of 140 mg/dL (recommended below 160). This person most likely has:', ['An increased ability to produce VLDL', 'A decreased ability for receptor-mediated endocytosis of LDL', 'An elevation of HDL in the blood', 'A decreased ability to convert VLDL to IDL'], 1),
  mc('Which clinical manifestation may be seen in hypercholesterolaemia?', ['Cardiac events', 'Plasma cholesterol below 3.14 mmol/L', 'Pale stool', 'Impotence'], 0),
  mc('Which clinical presentation is the opposite of hypercholesterolaemia?', ['Xanthoma', 'Recurrent heart attacks', 'Impotence', 'Cholesterol below 3.5 mmol/L'], 3),
  mc('A 40-year-old herder with hypercholesterolaemia is LEAST likely to present with:', ['Xanthoma', 'Cholesterol below 3.5 mmol/L', 'Recurrent heart attacks', 'Pale stool', 'Impotence'], 1),
  mc('Endothelial dysfunction is associated with:', ['Hyperuricaemia', 'Hypercholesterolaemia', 'Hypoglycaemia', 'Hyperkalaemia'], 1),
  mc('Which result indicates LOW plasma cholesterol?', ['Below 3.5 mmol/L', '5.2 mmol/L', '6.8 mmol/L', '7.0 mmol/L'], 0),
  mc('A chronic effect of hypocholesterolaemia includes:', ['Atherosclerosis', 'Hormone deficiency', 'Xanthomas', 'Gallstones'], 1, 'Cholesterol is the precursor of the steroid hormones.'),
  mc('A cholesterol level of 7.0 mmol/L indicates:', ['Low', 'Normal', 'High', 'Very low'], 2),
  mc('Xanthomas are due to deposition of:', ['Triglycerides', 'Cholesterol esters', 'Phospholipids', 'Glycolipids'], 1),
  mc('A pale stool suggests:', ['Hypercholesterolaemia', 'Obstructive jaundice', 'PKU', 'Albinism'], 1, 'Bile pigment does not reach the gut.'),
  tf('Hypercholesterolaemia presents with pale stool.', '', false),
  tf('A cholesterol level of 3.0 mmol/L indicates hypercholesterolaemia.', '', false, 'It is a low level.'),
  ar('Hypercholesterolaemia increases the risk of endothelial dysfunction BECAUSE excess LDL promotes oxidative injury to the endothelium.', 'A'),
  mc('Which of the following is not a source of cholesterol?', ['Butter', 'Cheese', 'Egg yolk', 'Carrot'], 3, 'Cholesterol is found only in animal foods.'),
  mc('Which enzyme is inhibited by statin drugs during cholesterol biosynthesis?', ['HMG-CoA reductase', 'HMG-CoA synthase', 'Thiolase', 'Protein phosphatase'], 0),
  mc('Which enzyme phosphorylates AMP-activated kinase?', ['AMPK kinase', 'AMP-activated kinase', 'Protein kinase A', 'HMG-CoA reductase phosphatase', 'Protein phosphatase'], 0),
  mc('Which enzyme phosphorylates HMG-CoA reductase and inactivates it?', ['AMPK kinase', 'AMP-activated kinase', 'Protein kinase A', 'HMG-CoA reductase phosphatase', 'Protein phosphatase'], 1),
  mc('Which enzyme is generated through cyclic AMP?', ['AMPK kinase', 'AMP-activated kinase', 'Protein kinase A', 'HMG-CoA reductase phosphatase', 'Protein phosphatase'], 2),
  mc('Which enzyme is phosphorylated by activated phosphoprotein phosphatase inhibitor-1?', ['AMPK kinase', 'AMP-activated kinase', 'Protein kinase A', 'HMG-CoA reductase phosphatase', 'Protein phosphatase'], 3),
  mc('Which enzyme inactivates AMP-activated kinase?', ['AMPK kinase', 'AMP-activated kinase', 'Protein kinase A', 'HMG-CoA reductase phosphatase', 'Protein phosphatase'], 4),
  mc('A 35-year-old patient has a cholesterol of 7.8 mmol/L, low bile acids and salts, a reduced level of HMG-CoA reductase and a low LDL level. Which result explains the chest pains the patient will have?', ['Cholesterol of 7.8 mmol/L', 'Low bile acids and salts', 'Reduced HMG-CoA reductase', 'Low LDL level'], 0),
  mc('A 35-year-old patient has a cholesterol of 7.8 mmol/L, low bile acids and salts, a reduced level of HMG-CoA reductase and a low LDL level. Which result is associated with a reduced risk of heart attack?', ['Cholesterol of 7.8 mmol/L', 'Low bile acids and salts', 'Reduced HMG-CoA reductase', 'Low LDL level'], 3),
  mc('A 35-year-old patient has a cholesterol of 7.8 mmol/L, low bile acids and salts, a reduced level of HMG-CoA reductase and a low LDL level. Which result is associated with cholesterol being unable to cross the wall of the intestine?', ['Cholesterol of 7.8 mmol/L', 'Low bile acids and salts', 'Reduced HMG-CoA reductase', 'Low LDL level'], 1, 'Bile salts are needed for micelle formation and absorption.'),
  mc('A 35-year-old patient has a cholesterol of 7.8 mmol/L, low bile acids and salts, a reduced level of HMG-CoA reductase and a low LDL level. Which result goes with arteriosclerosis?', ['Cholesterol of 7.8 mmol/L', 'Low bile acids and salts', 'Reduced HMG-CoA reductase', 'Low LDL level'], 0),
  mc('A 35-year-old patient has a cholesterol of 7.8 mmol/L, low bile acids and salts, a reduced level of HMG-CoA reductase and a low LDL level. Which result counteracts the effect of the patient’s condition?', ['Cholesterol of 7.8 mmol/L', 'Low bile acids and salts', 'Reduced HMG-CoA reductase', 'Low LDL level'], 2, 'Less HMG-CoA reductase means less cholesterol made (as with statins).'),
];

// ───────────────────────── Free radicals and oxygen toxicity ─────────────────────────
const freeRadicals = [
  ar('Antioxidants like selenium are crucial to the body’s antioxidant defence system BECAUSE antioxidants like selenium have reversible oxidative states.', 'B', 'Selenium is built into glutathione peroxidase, which is why it is important; the reversible oxidation state is true but is not the main reason.'),
  ar('Foods like carrots, oranges and watermelon are rich in vitamins and antioxidants BECAUSE they are fruits.', 'C', 'Carrots are a root vegetable, so the reason is false.'),
  ar('Free radicals, which are harmful to the body, can form from events such as ageing BECAUSE free radicals are also by-products of the body’s natural processes.', 'A'),
  mc('An antioxidant is:', ['A substance that catalyses the formation of free radicals', 'A substance that neutralises free radicals', 'An oxygen free radical', 'None of the above'], 1),
  mc('The antioxidant properties of a substance depend on:', ['The molecular structure of the substance', 'The redox state of the surrounding environment', 'The presence of oxygen and transition metal ions', 'All of the above'], 3),
  mc('Free radicals cause damage to:', ['Lipids', 'Carbohydrates', 'Proteins', 'DNA', 'All of the above'], 4),
  mc('Dietary carotenoids are efficient quenchers of singlet oxygen:', ['Due to their wide distribution in nature', 'Due to their highly conjugated double-bond system', 'Due to the presence of methyl groups in their structure', 'None of the above'], 1),
  mc('Which of the following is NOT a source of free radicals?', ['Cytochrome P450 enzymes', 'Macrophages and neutrophils', 'Alloxan', 'Lipid peroxidation', 'None of the above'], 4, 'All of these produce free radicals.'),
  mc('How are antioxidants believed to be helpful to our bodies?', ['They bind oxygen molecules, preventing aerobic pathways', 'They enhance free-radical formation, increasing the efficiency of cell processes', 'They “quench” the reactivity of reactive oxygen species, preventing damaging reactions with other cell components', 'They complex with vitamins to produce reactive oxygen species'], 2),
  mc('Which of the following statements is NOT true? Paraquat is:', ['Redox active', 'Bioavailable if ingested', 'Able to receive electrons from superoxide anions', 'Cytotoxic to type I and II pneumocytes', 'A catalyst of electron flow from NADPH/NADH to oxygen'], 2, 'Paraquat takes electrons from NADPH/NADH reductases and passes them to oxygen, making superoxide; superoxide does not donate to it.'),
  mc('Which of the following statements is NOT true of the Fenton reaction?', ['It results in the formation of hydroxyl radicals', 'It involves redox cycling of Fe(III) and Fe(II)', 'It transfers electrons from superoxide anions to hydrogen peroxide', 'It involves reduction of Fe(III) to Fe(II) by superoxide anions', 'It protects against oxidative stress'], 4, 'The Fenton reaction makes the damaging hydroxyl radical.'),
  mc('Which of the following statements is NOT true? The superoxide anion is:', ['Generated by mitochondria', 'A free radical reactive oxygen species', 'Converted to water by superoxide dismutase', 'Able to react with hydrogen peroxide to produce hydroxyl radicals', 'Less lipid soluble than hydrogen peroxide'], 2, 'Superoxide dismutase converts superoxide to hydrogen peroxide; catalase then converts that to water.'),
  mc('Which of the following is untrue of reactive oxygen species?', ['The superoxide anion is a free radical', 'Hydrogen peroxide is a free radical', 'The hydroxyl radical is highly diffusible', 'Hydrogen peroxide is lipid soluble', 'Peroxynitrite is formed by the interaction of superoxide with nitric oxide'], 1, 'Hydrogen peroxide has no unpaired electron.'),
  mc('A young boy has a fever and is given antimalarial drugs. He then passes black-coloured urine, which improves after four days. Which condition should be considered?', ['Acute nephritis', 'G6PD deficiency', 'Acute hepatitis', 'Haematuria', 'Idiopathic haemolytic anaemia'], 1, 'Without NADPH from the pentose phosphate pathway, red cells cannot regenerate glutathione and are haemolysed by oxidant drugs.'),
  mc('Which enzyme protects cells against superoxide generated in oxidation reactions?', ['Superoxide dismutase', 'Catalase', 'Glutathione peroxidase', 'Glutathione reductase'], 0),
  mc('All of the following may contribute to generating oxygen free radicals in neutrophils for killing intracellular bacteria EXCEPT:', ['Superoxide dismutase', 'NADPH oxidase', 'Myeloperoxidase', 'Glutathione peroxidase'], 3, 'Glutathione peroxidase removes peroxides; it protects cells.'),
  mc('The glutathione cycle converts oxidised glutathione to reduced glutathione using NADPH. Which enzyme catalyses this reaction?', ['Glutathione peroxidase', 'Glutathione dehydrogenase', 'Glutathione reductase', 'Glutathione synthetase'], 2),
  mc('Free radicals can be inactivated by the following enzymes EXCEPT:', ['Glutathione peroxidase', 'Catalase', 'Superoxide dismutase', 'Myeloperoxidase'], 3, 'Myeloperoxidase makes hypochlorous acid from hydrogen peroxide.'),
  mc('Which of the following statements is NOT true of detoxification of ROS?', ['Superoxide dismutase (SOD) is found in both mitochondria and cytoplasm', 'SOD catalyses the conversion of superoxide anions to hydrogen peroxide', 'Catalase converts hydrogen peroxide to water and oxygen', 'Glutathione catalyses the conversion of hydrogen peroxide to water', 'Ascorbic acid is a free radical scavenger'], 3, 'The enzyme is glutathione peroxidase; glutathione is its substrate.'),
  mc('Which of the following statements is NOT true of oxidative stress?', ['Healthy cells maintain redox homeostasis', 'Mitochondria constantly release hydrogen peroxide into the cytoplasm', 'Cells possess redox sensors such as KEAP1/Nrf2', 'DNA is resistant to oxidative damage', 'It occurs when the rate of formation of ROS exceeds the rate of their detoxification'], 3),
  mc('Free radicals are capable of independent existence and have a single unpaired electron. Which best describes a reactive oxygen species (ROS)?', ['Free radicals capable of interacting with oxygen', 'Free radicals that cannot interact with oxygen', 'Oxygen compounds that are reactive free radicals', 'Oxygen compounds that can only react with free radicals', 'Oxygen compounds that cannot react with free radicals'], 2),
  mc('Which of the following is the most reactive free radical in the body?', ['The hydroxyl radical (OH•)', 'Superoxide (O₂•⁻)', 'Hydrogen peroxide (H₂O₂)', 'The peroxyl radical (RCOO•)', 'Peroxynitrite (ONOO⁻)'], 0),
  mc('Glutamyl-cysteine is a precursor of glutathione. Glutathione helps to prevent:', ['Oxidative damage', 'Reduction damage'], 0),
  mc('When free radicals overwhelm the counteracting effect of antioxidants, the result is:', ['Oxidative stress', 'Toxicity'], 0),
  mc('Which of the following is associated with lipid peroxidation?', ['Initial OH• attack generates free radicals that combine with O₂ to give only alkoxyl radicals', 'Initial OH• attack generates peroxyl moieties that give alkoxyl radicals', 'Initial OH• attack generates free radicals that combine with O₂ to give superoxides', 'Initial OH• attack generates lipid radicals that combine with O₂ to give peroxyl radicals able to abstract H• and form peroxides', 'Alkoxyl radicals fragment by β-scission to release superoxides'], 3, 'LH + OH• → L• ; L• + O₂ → LOO• ; LOO• + LH → LOOH + L• (the chain continues).'),
  mc('Which event occurs at the propagation stage of lipid peroxidation?', ['Peroxides in the membrane cause rearrangement', 'Lipid membranes become leaky', 'Lipid peroxyl radicals are formed', 'Alkyl radicals are abstracted from a polyunsaturated fatty acid', 'Terminal groups are abstracted from polyunsaturated fatty acid moieties'], 2),
  mc('Which event occurs at the cell death stage of lipid peroxidation?', ['Peroxides in the membrane cause rearrangement', 'Lipid membranes become leaky', 'Lipid peroxyl radicals are formed', 'Alkyl radicals are abstracted from a polyunsaturated fatty acid', 'Terminal groups are abstracted from polyunsaturated fatty acid moieties'], 1),
  tf('In Parkinson’s disease there is a concomitant:', 'increase in oxidised lipid.', true),
  tf('In Parkinson’s disease there is a concomitant:', 'increase in oxidative stress.', true),
  tf('In Parkinson’s disease there is a concomitant:', 'decrease in oxidised glutathione.', false, 'Reduced glutathione is depleted, and oxidised glutathione is relatively increased.'),
  tf('In Parkinson’s disease there is a concomitant:', 'increase in reduced glutathione.', false, 'Reduced glutathione is lowered in the substantia nigra.'),
  tf('Reactive oxygen species at the cellular level:', 'Free radicals are a major cause of ageing and declining health.', true),
  tf('Reactive oxygen species at the cellular level:', 'The body employs antioxidants to handle free radicals.', true),
  tf('Reactive oxygen species at the cellular level:', 'Excessive free radical production and the resulting oxidative stress can harm cell components.', true),
  tf('Reactive oxygen species at the cellular level:', 'The ageing process becomes rapid and the risk of degenerative diseases increases.', true),
];

// ───────────────────────── Questions whose wording needs a note ─────────────────────────
// Each of these was set with no fully correct option, or with more than one defensible one.
// The explanation says what is wrong with it and what the appropriate answer is; where no listed
// option was right, the appropriate answer was added as an option.
const note = (text) => `Note on this question: ${text}`;

const ambiguousAmino = [
  mc('The amino acids in proteins are:', ['L-β-amino acids', 'L-α-amino acids', 'D-α-amino acids', 'All of the above'], 1),
  mc('The production of ammonia in the reaction catalysed by glutamate dehydrogenase:', ['Requires the participation of NADH and NADPH', 'Proceeds through a Schiff base intermediate', 'May be reversed to consume ammonia if it is present in excess', 'Is enhanced by an increased [ATP] or [GTP]'], 2, note('two options can be defended. The reaction does pass through an imine (Schiff base) intermediate, but the point being tested is that it is reversible. The appropriate answer is that it may be reversed to consume ammonia. It needs NAD⁺ or NADP⁺ (not NADH), and ATP and GTP inhibit it.')),
  mc('What are the two direct sources of nitrogen (amino acids) in the creation of urea?', ['Aspartate and NH₃', 'Glutamate and NH₃', 'Aspartate and NH₄⁺', 'Glutamate and NH₄⁺'], 2, note('NH₃ and NH₄⁺ are the same ammonia pool, and carbamoyl phosphate synthetase I takes up NH₄⁺ at body pH. The appropriate answer is aspartate and NH₄⁺. Glutamate is not a direct donor; it passes its amino group to oxaloacetate to make aspartate.')),
  mc('All of the following are true about the branched-chain amino acids EXCEPT they:', ['Are essential in the diet', 'Differ in that one is glucogenic, one is ketogenic and one is both', 'Are catabolised in a manner that resembles β-oxidation of fatty acids', 'Are oxidised by a dehydrogenase complex to branched-chain acyl CoAs one carbon'], 3, note('as printed, the first three statements are true and the last is cut off. The complete, true statement is "…to branched-chain acyl CoAs one carbon shorter" (the carboxyl carbon is lost as CO₂). As printed it is the only statement that cannot be fully true, so it is the appropriate answer.')),
  mc('In the urea cycle:', ['The synthesis of carbamoyl phosphate is essentially irreversible', 'The immediate precursor of urea is arginine', 'The main source of aspartate for the argininosuccinate synthetase reaction is cytoplasmic oxaloacetate', 'Ornithine transcarbamoylase catalyses the first step in the urea cycle', 'The first and second statements are both correct'], 4, note('the first two statements are both true, so the paper’s single-answer format fits neither alone; the last option was added to say so. The third is not right (aspartate comes from mitochondrial oxaloacetate by transamination and is exported to the cytosol) and the fourth is wrong because carbamoyl phosphate synthetase I catalyses the first step.')),
  mc('In cystinuria:', ['There is defective transport of the amino acid cystine', 'There is an increased absorption of cystine by the kidney', 'Ornithine, arginine and lysine are defectively transported', 'The patient may have other abnormal bodily function', 'Cystine, ornithine, arginine and lysine are all defectively transported'], 4, note('the first and third statements are both true, so the last option was added to say so. Cystinuria is a defect of the renal and intestinal transporter for cystine and the dibasic amino acids (ornithine, arginine, lysine); absorption is decreased, not increased.')),
  mc('A newborn infant has elevated levels of phenylalanine and phenylpyruvate in her blood. Which of the following enzymes might be deficient in this baby?', ['Phenylalanine dehydrogenase', 'Phenylalanine oxidase', 'Tyrosine hydroxylase', 'Tetrahydrofolate synthase', 'Phenylalanine hydroxylase'], 4, note('none of the four options originally listed is correct, so the appropriate answer was added as the last option. High phenylalanine and phenylpyruvate mean phenylketonuria, a deficiency of phenylalanine hydroxylase (humans have no phenylalanine dehydrogenase or oxidase).')),
  mc('Which of the following are exclusively glucogenic?', ['Lysine', 'Leucine', 'Threonine', 'Arginine'], 3, note('lysine and leucine are purely ketogenic, so they are out. Threonine is classed as both in some books and glucogenic in others, so it cannot be the safe answer. Arginine is glucogenic only (through glutamate to α-ketoglutarate), so it is the appropriate answer.')),
  mc('Which amino acid is considered essential in children because they cannot generate an adequate amount through the urea cycle?', ['Histidine', 'Glutamine', 'Proline', 'Glutamate', 'Arginine'], 4, note('none of the four options originally listed is correct, so the appropriate answer was added as the last option. The urea cycle makes arginine, but not fast enough for a growing child, so arginine is semi-essential in childhood.')),
  mc('Ammonia generated in the body enters the urea cycle in which of the following forms?', ['Glutamine, NH₃', 'Aspartate, NH₄⁺', 'Glutamate, NH₃', 'Glutamate, NH₄⁺'], 1, note('the question mixes the two nitrogen entry points. Free ammonia (as NH₄⁺) enters through carbamoyl phosphate synthetase I and the second nitrogen enters as aspartate. The only option that names both correctly is aspartate and NH₄⁺, so it is the appropriate answer.')),
];

const ambiguousInborn = [
  mc('A haem synthesis question: which of the following is true about the formation of haem?', ['Six moles of porphobilinogen react to form a linear hexapyrrole', 'Four moles of porphobilinogen react to form uroporphyrinogen III under the action of porphobilinogen deaminase', 'Uroporphyrinogen III co-synthase isomerises uroporphyrinogen I to uroporphyrinogen III', 'Uroporphyrinogen III decarboxylase converts uroporphyrinogen III to protoporphyrinogen IX', 'Four moles of porphobilinogen form a linear tetrapyrrole (hydroxymethylbilane), which uroporphyrinogen III co-synthase cyclises to uroporphyrinogen III'], 4, note('none of the four options originally listed is fully correct, so the appropriate answer was added as the last option. Four (not six) porphobilinogens make a linear tetrapyrrole; the deaminase alone gives hydroxymethylbilane (which can close spontaneously to uroporphyrinogen I), the co-synthase is what directs it to isomer III, and uroporphyrinogen III decarboxylase makes coproporphyrinogen III, not protoporphyrinogen IX.')),
  tf('Concerning haemoglobin S:', 'the sickling of HbS is reversible.', true, note('polymerisation of deoxy-HbS reverses when the cell is reoxygenated; only after repeated cycles of sickling do some cells become irreversibly sickled. The statement is therefore true in the sense tested.')),
  tf('Concerning haemoglobin S:', 'even when fully oxygenated, it has complementary sites that can accommodate the sticky patches created by valine at position 6 on the β chain.', false, note('the complementary sites are exposed only in the deoxygenated (T) form, so the statement is false.')),
  tf('Concerning haemoglobin S:', 'it polymerises by the interaction of sticky patches with complementary sites.', true),
];

const ambiguousFatty = [
  mc('Acetyl-CoA is covalently linked to the acyl carrier protein during fatty acid synthesis. Which component or step does this describe?', ['NADPH', 'Acyl carrier protein I', 'Acyl carrier protein II', 'β-Ketoacyl-ACP reductase', 'ACP-acyl transferase', 'Thioesterase'], 1, note('the options use the course’s shorthand (ACP I and ACP II) rather than textbook names, so the matching follows the course key: the acetyl loading step is ACP I.')),
  mc('Which component or step transfers the malonyl group from coenzyme A to the acyl carrier protein?', ['NADPH', 'Acyl carrier protein I', 'Acyl carrier protein II', 'β-Ketoacyl-ACP reductase', 'ACP-acyl transferase', 'Thioesterase'], 2, note('the options use the course’s shorthand, so the matching follows the course key: the malonyl loading step is ACP II (a malonyl-CoA:ACP transacylase in textbook names).')),
  mc('Which component or step transfers the acetyl group from coenzyme A to the cysteinyl–S of the synthase?', ['NADPH', 'Acyl carrier protein I', 'Acyl carrier protein II', 'β-Ketoacyl-ACP reductase', 'ACP-acyl transferase', 'Thioesterase'], 1, note('the options use the course’s shorthand, so the matching follows the course key: the acetyl transfer step is ACP I (an acetyl-CoA:ACP transacylase in textbook names).')),
  mc('Which component or step transfers the acetyl and malonyl groups between the acyl carrier proteins?', ['NADPH', 'Acyl carrier protein I', 'Acyl carrier protein II', 'β-Ketoacyl-ACP reductase', 'ACP-acyl transferase', 'Thioesterase'], 4, note('the options use the course’s shorthand, so the matching follows the course key: the ACP-acyl transferase.')),
];

const ambiguousCholesterol = [
  mc('Determine the lipoprotein that best detects the lipid profile of a non-fasting patient.', ['LDL', 'VLDL', 'Chylomicrons', 'IDL', 'Total cholesterol'], 2, note('the wording can be read two ways. Read as "which particle shows that the patient has not fasted", the answer is chylomicrons, which are present only after a fat-containing meal, and that is the appropriate answer here. Read as "which measurement is reliable without fasting", total cholesterol (and HDL) change little with a meal, while a calculated LDL is not reliable.')),
  mc('Arrange the following lipoproteins in increasing order of density.', ['Chylomicrons, LDL, VLDL', 'VLDL, HDL, LDL', 'Chylomicrons, IDL, VLDL', 'HDL, LDL, VLDL', 'IDL, VLDL, HDL', 'Chylomicrons, VLDL, IDL, LDL, HDL'], 5, note('none of the five options originally listed is in the right order, so the appropriate answer was added as the last option. Density rises as the lipid fraction falls: chylomicrons < VLDL < IDL < LDL < HDL.')),
  mc('Clinically, bile acids are important in:', ['Precipitation of fats', 'Enhancing the formation of atherogenic plaques', 'Inhibition of intestinal absorption of fat-soluble vitamins', 'Enhancing fatty liver formation', 'Elimination of excess cholesterol and fats'], 4, note('the question is loosely worded. Bile acids emulsify fat and help absorb fat-soluble vitamins (they do not precipitate fat or inhibit absorption), and they are the main route by which the body gets rid of excess cholesterol. The appropriate answer is elimination of excess fat (cholesterol).')),
  mc('Which of the following apoproteins is NOT associated with VLDL?', ['Apo B-100', 'Apo C-I', 'Apo E', 'Apo C-II', 'Apo A'], 4, note('as originally set ("which apoproteins are associated with VLDL") four options are correct (B-100, C-I, C-II, E), so there is no single answer. The question is asked here the other way round: Apo A belongs to HDL, not VLDL.')),
  mc('Excessively raised plasma VLDL can result in which of the following clinical manifestations?', ['Atherosclerosis', 'Vascular endothelial dysfunction', 'Hepatosplenomegaly', 'Abdominal pain', 'Lipoprotein lipase deficiency'], 0, note('more than one option can follow high VLDL (endothelial dysfunction, and hepatosplenomegaly and abdominal pain in severe hypertriglyceridaemia), so the single-answer format is loose. Atherosclerosis is the most characteristic and is the appropriate answer. Lipoprotein lipase deficiency is a cause of raised triglycerides, not a result of raised VLDL.')),
  mc('Type III hyperlipidaemia is caused by a deficiency in apoprotein E. Analysis of the serum of a patient with this disorder would show which of the following?', ['An absence of chylomicrons after eating', 'Normal levels of VLDL after eating', 'Normal triglyceride levels', 'Elevated cholesterol', 'Elevated triglyceride levels', 'Both elevated cholesterol and elevated triglyceride levels'], 5, note('the last two listed options are both true, so the combined option was added. Without apo E the remnants of chylomicrons and VLDL are not cleared, so both cholesterol and triglycerides rise (the “broad β” pattern). The first three options are false.')),
  mc('A healthy 70-year-old man is told to fast for at least 12 hours before blood is drawn to measure his plasma lipids. His triglycerides would show the greatest change depending on whether he fasts. Which statement is correct?', ['If he eats breakfast 3 hours before the visit, his VLDL will sharply rise', 'His breakfast will have no effect on his LDL-C', 'Without breakfast, his chylomicrons will remain the same', 'His breakfast will have no effect on his HDL-C'], 0, note('the other options are only approximately true (LDL-C and HDL-C change little after a meal; fasting chylomicrons are nearly absent rather than "the same"). The question is about triglycerides, so the appropriate answer is the rise in triglyceride-rich particles (VLDL and chylomicrons) after a meal.')),
  mc('A person with a low-density lipoprotein (LDL) receptor deficiency was treated with lovastatin. As a consequence of the action of this drug, the person should have:', ['Fewer LDL receptors in cell membranes', 'Increased de novo cholesterol synthesis', 'Increased ACAT activity', 'Lower blood cholesterol levels', 'Higher blood triacylglycerol levels'], 3, note('the effect depends on how much receptor is left: statins work mostly by raising LDL receptor numbers, so in a complete receptor deficiency the fall is small. Lovastatin inhibits HMG-CoA reductase, so cholesterol synthesis falls (not rises), receptors do not fall, and ACAT is reduced, not increased. Lower blood cholesterol is the appropriate answer, with a smaller effect than usual.')),
  mc('Cholesterol can be synthesised in which of the following organs or tissues?', ['Brain', 'Skeletal muscle', 'Bile', 'Spleen'], 0, note('nearly every nucleated cell can make cholesterol (the liver and intestine most), so brain, skeletal muscle and spleen all can; bile cannot, since it is a secretion. The brain is the best answer because it makes its own cholesterol locally (lipoproteins do not cross the blood–brain barrier).')),
];

const ambiguousFree = [
  mc('Which statement describes an event that occurs at the molecular level?', ['Failure of lipid peroxidation does not overrule a conclusive event', 'Different antioxidants are required to prevent cellular damage or injury', 'DNA and proteins free radicals associated with injurious events', 'Lipid peroxidation causes cell damage by free radicals; α-tocopherol may be absent', 'Recommended additional supplement'], 3, note('the wording of this set of options is loose; the matching shown is the best fit.')),
  mc('Which statement could result in the generation of free radical species?', ['Failure of lipid peroxidation does not overrule a conclusive event', 'Different antioxidants are required to prevent cellular damage or injury', 'DNA and proteins free radicals associated with injurious events', 'Lipid peroxidation causes cell damage by free radicals; α-tocopherol may be absent', 'Recommended additional supplement'], 2, note('the wording of this set of options is loose; the matching shown is the best fit.')),
  mc('Which option fits "vitamin E can be administered"?', ['Failure of lipid peroxidation does not overrule a conclusive event', 'Different antioxidants are required to prevent cellular damage or injury', 'DNA and proteins free radicals associated with injurious events', 'Lipid peroxidation causes cell damage by free radicals; α-tocopherol may be absent', 'Recommended additional supplement'], 4, note('the wording of this set of options is loose; vitamin E is a recommended additional supplement.')),
  mc('Which option fits "vegetables are sources of vitamins to fight diseases"?', ['Failure of lipid peroxidation does not overrule a conclusive event', 'Different antioxidants are required to prevent cellular damage or injury', 'DNA and proteins free radicals associated with injurious events', 'Lipid peroxidation causes cell damage by free radicals; α-tocopherol may be absent', 'Recommended additional supplement'], 1, note('the wording of this set of options is loose; different dietary antioxidants (vitamins C and E, carotenoids) are needed, which is why a varied diet helps.')),
  mc('Which option describes something that does not occur in lipid peroxidation?', ['Failure of lipid peroxidation does not overrule a conclusive event', 'Different antioxidants are required to prevent cellular damage or injury', 'DNA and proteins free radicals associated with injurious events', 'Lipid peroxidation causes cell damage by free radicals; α-tocopherol may be absent', 'Recommended additional supplement'], 0, note('the wording of this set of options is loose; the matching shown is the best fit.')),
  mc('Which event destabilises the lipid bilayer in lipid peroxidation?', ['Peroxides in the membrane cause rearrangement', 'Lipid membranes become leaky', 'Lipid peroxyl radicals are formed', 'An abstraction of alkyl groups from a polyunsaturated fatty acid', 'An abstraction of the terminal group from polyunsaturated fatty acid moieties'], 0, note('the course key gives a different option for this item, but a bilayer is destabilised when peroxides form in it and rearrange its structure, which is the appropriate answer. The leaky stage comes later, with cell death.')),
  mc('Which event describes the fatty acid side chains being attacked in lipid peroxidation?', ['Peroxides in the membrane cause rearrangement', 'Lipid membranes become leaky', 'Lipid peroxyl radicals are formed', 'An abstraction of alkyl groups from a polyunsaturated fatty acid', 'An abstraction of the terminal group from polyunsaturated fatty acid moieties'], 4, note('the course key gives a different option for this item. The attack on the side chain is the hydrogen (or terminal group) abstraction from the polyunsaturated fatty acid, so it is the appropriate answer; the options are loosely worded.')),
  mc('Consider the following in relationship to lipid peroxidation:', ['Formation of peroxides in the membrane causes rearrangement', 'Lipid peroxides are cleaved by phospholipase A₂ to give rise to peroxynitrites', 'Lipid peroxides are cleaved by phospholipase A₂ to generate superoxides', 'Formation of peroxides in the membrane causes an abstraction of alkyl groups from the peroxyl moieties', 'Formation of alkoxyl moieties results from an abstraction of a terminal alkyl group'], 0, note('the options are loosely worded. Phospholipase A₂ removes peroxidised fatty acids but does not make peroxynitrites or superoxides, and alkoxyl radicals come from lipid hydroperoxides (with iron), not from abstraction of an alkyl group. The only statement that is acceptable is that peroxides in the membrane cause rearrangement of its structure.')),
];

const PLAN = [
  { label: 'Amino Acid Metabolism', questions: [...aminoAcids, ...ambiguousAmino] },
  { label: 'Inborn Errors of Metabolism', questions: inborn },
  { label: 'Haem and Haemoglobin', questions: ambiguousInborn },
  { label: 'Fatty Acid Synthesis and Fatty Acids', questions: [...fattyAcids, ...ambiguousFatty] },
  { label: 'Cholesterol, Lipoproteins and Bile', questions: [...cholesterol, ...ambiguousCholesterol] },
  { label: 'Free Radicals and Oxygen Toxicity', questions: [...freeRadicals, ...ambiguousFree] },
];

// ── Run ──
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s) => new Set(norm(s).split(' ').filter(Boolean));
const known = [];
const knownIds = new Set();
for (const file of readdirSync(BANK_DIR)) {
  if (!file.endsWith('.json')) continue;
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

// Restore the paper's I/II/III multiple-completion format without re-importing
// or changing any other questions. The source answer-code choices are in the
// original paper's answer-code summary.
if (process.argv.includes('--restore-completion-format-only')) {
  restoreBankMultipleCompletion(bank);
  writeFileSync(path, `${JSON.stringify(bank, null, 2)}\n`);
  console.log('Restored the printed multiple-completion format in the amino-acid and inborn-error sets.');
  process.exit(0);
}

let added = 0;
for (const paper of PLAN) {
  const existing = bank.sets.find((set) => set.name.endsWith(`— ${paper.label}`));
  const fresh = [];
  const seen = new Set(existing ? existing.questions.map((q) => q.id) : []);
  let skipped = 0;
  for (const q of restoreMultipleCompletion(paper.questions, paper.label)) {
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
