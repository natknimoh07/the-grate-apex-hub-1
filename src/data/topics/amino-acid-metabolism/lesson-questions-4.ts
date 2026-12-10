// Biochemistry → Amino Acid Metabolism: 50 more practice questions for lesson 4 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/amino-acid-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Branched-chain amino acids ─────────────────────────────────
  mcq('lq4-1-1', 'bcaa-catabolism', 'Which are the branched-chain amino acids?', 'Leucine, isoleucine and valine', ['Lysine, arginine and histidine', 'Serine, threonine and tyrosine', 'Alanine, glycine and proline'], { explanation: 'Their side chains branch.' }),
  mcq('lq4-1-2', 'bcaa-catabolism', 'Where are the BCAAs mainly broken down?', 'In muscle', ['In the liver', 'In the red cells', 'In the skin'], { explanation: 'Unlike most amino acids.' }),
  mcq('lq4-1-3', 'bcaa-catabolism', 'What share of BCAA transamination occurs in skeletal muscle?', 'About 65%', ['About 5%', 'About 25%', 'About 100%'], { explanation: 'Slide 7.' }),
  mcq('lq4-1-4', 'bcaa-catabolism', 'What is the first step of BCAA catabolism?', 'Transamination to a branched-chain α-keto acid', ['Decarboxylation to an amine in the cell in the fed state', 'Hydroxylation to tyrosine', 'Phosphorylation by a kinase'], { explanation: 'The amino group goes to α-ketoglutarate.' }),
  mcq('lq4-1-5', 'bcaa-catabolism', 'What does the branched-chain α-keto acid dehydrogenase complex resemble?', 'Pyruvate dehydrogenase', ['Glutamate dehydrogenase', 'Lactate dehydrogenase', 'Alcohol dehydrogenase'], { explanation: 'Same kind of reaction.' }),
  mcq('lq4-1-6', 'bcaa-catabolism', 'How is the dehydrogenase complex switched off?', 'By phosphorylation', ['By dephosphorylation', 'By ubiquitination', 'By methylation'], { explanation: 'On by dephosphorylation.' }),
  mcq('lq4-1-7', 'bcaa-catabolism', 'What does valine give?', 'Succinyl-CoA, so it is glucogenic', ['Acetyl-CoA, so it is ketogenic', 'Acetoacetate, so it is ketogenic in most cells', 'Pyruvate, so it is neutral'], { explanation: 'Via propionyl-CoA.' }),
  mcq('lq4-1-8', 'bcaa-catabolism', 'What does leucine give?', 'Acetyl-CoA and acetoacetate, so it is ketogenic', ['Succinyl-CoA, so it is glucogenic under normal conditions', 'Pyruvate, so it is glucogenic', 'Fumarate, so it is glucogenic'], { explanation: 'Strictly ketogenic.' }),
  mcq('lq4-1-9', 'bcaa-catabolism', 'What does isoleucine give?', 'Acetyl-CoA and propionyl-CoA, so it is both', ['Acetyl-CoA only, so it is ketogenic', 'Propionyl-CoA only, so it is glucogenic in the fed state', 'Oxaloacetate only, so it is glucogenic'], { explanation: 'Slide 10.' }),
  mcq('lq4-1-10', 'bcaa-catabolism', 'What is KIC?', 'α-Ketoisocaproate, the keto acid of leucine', ['α-Ketoisovalerate, the keto acid of valine', 'α-Ketoglutarate, the acceptor of amino groups', 'Hydroxymethylglutarate, the end product'], { explanation: 'Slide 13.' }),
  mcq('lq4-1-11', 'bcaa-catabolism', 'Which enzyme splits HMG-CoA in the leucine pathway?', 'HMG-CoA lyase', ['HMG-CoA reductase', 'HMG-CoA synthase', 'Isovaleryl-CoA dehydrogenase'], { explanation: 'It gives acetyl-CoA and acetoacetate.' }),
  mcq('lq4-1-12', 'bcaa-catabolism', 'Which vitamin is needed by the carboxylase in the leucine pathway?', 'Biotin', ['Thiamine', 'Riboflavin', 'Pyridoxine'], { explanation: 'Makes β-methylglutaconyl-CoA.' }),
  mcq('lq4-1-13', 'bcaa-catabolism', 'What is HMB?', 'β-Hydroxy-β-methylbutyrate, a side product of leucine', ['β-Hydroxybutyrate, a ketone body of fat', 'Hydroxymethylglutarate, an end product of lysine in the liver', 'Hydroxyproline, a modified amino acid'], { explanation: '10–40% is lost in urine.' }),
  tf({ id: 'lq4-1-14', conceptId: 'bcaa-catabolism', statement: 'BCAAs are an alternative fuel for the brain in starvation.', answer: true, explanation: 'Slide 5.' }),
  tf({ id: 'lq4-1-15', conceptId: 'bcaa-catabolism', statement: 'Valine is purely ketogenic.', answer: false, explanation: 'It is glucogenic.' }),
  // ─── S2 Disorders of BCAA catabolism ───────────────────────────────
  mcq('lq4-2-1', 'msud', 'Which enzyme complex is deficient in maple syrup urine disease?', 'The branched-chain α-keto acid dehydrogenase complex', ['Phenylalanine hydroxylase', 'Isovaleryl-CoA dehydrogenase as part of the pathway during the first step', 'Glutamate dehydrogenase'], { explanation: 'The block at the complex.' }),
  mcq('lq4-2-2', 'msud', 'What accumulates in MSUD?', 'BCAAs and their α-keto acids', ['Phenylalanine and phenylketones', 'Homocysteine and methionine', 'Ammonia and glutamine'], { explanation: 'In blood and urine.' }),
  mcq('lq4-2-3', 'msud', 'What is the characteristic sign of MSUD?', 'Urine and sweat that smell like maple syrup', ['Urine that smells musty', 'Breath that smells of sweaty feet at the same time', 'Urine that smells of fish'], { explanation: 'Sweet smell.' }),
  mcq('lq4-2-4', 'msud', 'What are features of severe MSUD in babies?', 'Poor feeding, vomiting, abnormal brain development and early death if untreated', ['Fair skin, eczema and a musty smell with normal brain growth', 'Jaundice, pale stools and dark urine from birth', 'Easy bruising, joint bleeding and a long clotting time'], { explanation: 'Neurological damage.' }),
  mcq('lq4-2-5', 'msud', 'What is the main treatment?', 'A diet with restricted BCAAs', ['A diet with extra BCAAs', 'A diet free of all protein for life', 'Large doses of vitamin C'], { explanation: 'Carefully measured amounts.' }),
  mcq('lq4-2-6', 'msud', 'Which vitamin helps some patients?', 'Thiamine (vitamin B₁)', ['Riboflavin (vitamin B₂)', 'Biotin', 'Vitamin D'], { explanation: 'A cofactor of the complex.' }),
  mcq('lq4-2-7', 'msud', 'What is intermittent branched-chain ketonuria?', 'A milder form where the enzyme is partly active', ['A severe form where the enzyme is completely absent', 'A form caused by lack of thiamine in the diet', 'A form caused by excess leucine only'], { explanation: 'Symptoms appear during illness or high protein intake.' }),
  mcq('lq4-2-8', 'msud', 'Which enzyme is defective in isovaleric acidaemia?', 'Isovaleryl-CoA dehydrogenase', ['Phenylalanine hydroxylase', 'HMG-CoA lyase', 'Branched-chain aminotransferase'], { explanation: 'Further down the leucine pathway.' }),
  mcq('lq4-2-9', 'msud', 'What smell is typical of isovaleric acidaemia?', 'Sweaty feet or cheese', ['Maple syrup during the first step', 'Musty mice', 'Rotten fish'], { explanation: 'Isovaleric acid accumulates.' }),
  mcq('lq4-2-10', 'msud', 'What is the treatment of isovaleric acidaemia?', 'Restriction of leucine', ['Restriction of phenylalanine', 'Restriction of methionine', 'Restriction of tyrosine'], { explanation: 'Slide text.' }),
  tf({ id: 'lq4-2-11', conceptId: 'msud', statement: 'Thiamine is a cofactor of the branched-chain α-keto acid dehydrogenase complex.', answer: true, explanation: 'Some patients respond to large doses.' }),
  tf({ id: 'lq4-2-12', conceptId: 'msud', statement: 'In MSUD the urine smells musty.', answer: false, explanation: 'It smells like maple syrup; musty is PKU.' }),
  fill('lq4-2-13', 'msud', 'The disease that gives urine a maple syrup smell is maple syrup urine ____.', ['disease'], { explanation: 'MSUD.' }),
  // ─── S3 Phenylketonuria ────────────────────────────────────────────
  mcq('lq4-3-1', 'pku', 'Which enzyme normally converts phenylalanine to tyrosine?', 'Phenylalanine hydroxylase', ['Tyrosine hydroxylase', 'Tyrosine transaminase', 'Phenylalanine decarboxylase'], { explanation: 'It adds a hydroxyl group.' }),
  mcq('lq4-3-2', 'pku', 'Which cofactor does the hydroxylase need?', 'Tetrahydrobiopterin', ['Pyridoxal phosphate', 'Biotin', 'Thiamine pyrophosphate'], { explanation: 'Oxidised and then regenerated.' }),
  mcq('lq4-3-3', 'pku', 'What is the common cause of PKU?', 'Deficiency of the hydroxylase itself', ['Deficiency of the cofactor only in healthy people', 'Excess of tyrosine in the diet', 'Excess of phenylpyruvate'], { explanation: 'Less often the cofactor.' }),
  mcq('lq4-3-4', 'pku', 'What appears in the urine in PKU?', 'Phenylketones such as phenylpyruvate', ['Maple-syrup keto acids in the cell in the fed state', 'Homogentisic acid', 'Isovaleric acid'], { explanation: 'A few weeks after birth.' }),
  mcq('lq4-3-5', 'pku', 'What smell does the urine of a PKU patient have?', 'Musty', ['Sweet like maple syrup', 'Like sweaty feet', 'Like rotten eggs'], { explanation: 'Phenylpyruvic acid.' }),
  mcq('lq4-3-6', 'pku', 'What does untreated PKU damage?', 'The developing brain, causing severe learning disability', ['The developing liver, causing jaundice', 'The developing bones, causing rickets', 'The developing heart, causing heart failure in most cells in the liver'], { explanation: 'Low IQ.' }),
  mcq('lq4-3-7', 'pku', 'Why do children with PKU often have fair skin and hair?', 'Less tyrosine is made and phenylalanine interferes with melanin', ['More tyrosine is made and melanin is destroyed under normal conditions', 'The liver stores melanin instead of the skin', 'The skin cannot absorb sunlight'], { explanation: 'Pigment is diluted.' }),
  mcq('lq4-3-8', 'pku', 'How is PKU inherited?', 'Autosomal recessive', ['Autosomal dominant in the fed state', 'X-linked recessive', 'Mitochondrial'], { explanation: 'Gene on chromosome 12.' }),
  mcq('lq4-3-9', 'pku', 'What is the risk of an affected child when both parents are carriers?', 'One in four', ['One in two', 'One in eight', 'Certain'], { explanation: '25%.' }),
  mcq('lq4-3-10', 'pku', 'What is the expected incidence from a carrier frequency of 1 in 50?', 'About 1 in 10,000', ['About 1 in 100', 'About 1 in 1,000,000', 'About 1 in 50'], { explanation: '0.02 × 0.02 × 0.25.' }),
  mcq('lq4-3-11', 'pku', 'What is the main treatment?', 'A diet low in phenylalanine, started early', ['A diet high in phenylalanine, started early', 'A diet free of tyrosine for life', 'A diet high in aspartame'], { explanation: 'Babies are screened.' }),
  mcq('lq4-3-12', 'pku', 'Which sweetener must PKU patients avoid?', 'Aspartame', ['Sucrose', 'Fructose', 'Sorbitol'], { explanation: 'It contains phenylalanine.' }),
  mcq('lq4-3-13', 'pku', 'What becomes an essential amino acid in PKU?', 'Tyrosine', ['Glycine', 'Alanine', 'Proline'], { explanation: 'It cannot be made from phenylalanine.' }),
  tf({ id: 'lq4-3-14', conceptId: 'pku', statement: 'PKU can be caused by failure to regenerate tetrahydrobiopterin.', answer: true, explanation: 'Slide 20.' }),
  tf({ id: 'lq4-3-15', conceptId: 'pku', statement: 'PKU is treated by giving extra phenylalanine.', answer: false, explanation: 'Phenylalanine is restricted.' }),
];
