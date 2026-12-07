// Amino Acid Metabolism → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['CoA', 'coenzyme A'],
  ['ATP', 'adenosine triphosphate'],
  ['ADP', 'adenosine diphosphate'],
  ['GTP', 'guanosine triphosphate'],
  ['GDP', 'guanosine diphosphate'],
  ['DNA', 'deoxyribonucleic acid'],
  ['RNA', 'ribonucleic acid'],
  ['THF', 'tetrahydrofolate'],
  ['FH₄', 'tetrahydrofolate'],
  ['FH₂', 'dihydrofolate'],
  ['SAM', 'S-adenosylmethionine'],
  ['PKU', 'phenylketonuria'],
  ['GDH', 'glutamate dehydrogenase'],
  ['PLP', 'pyridoxal phosphate, the active form of vitamin B₆'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate'],
  ['NADH', 'reduced nicotinamide adenine dinucleotide'],
  ['NAD⁺', 'nicotinamide adenine dinucleotide'],
  ['FAD', 'flavin adenine dinucleotide'],
  ['NAG', 'N-acetylglutamate'],
  ['BCAA', 'branched-chain amino acid'],
  ['BCAAs', 'branched-chain amino acids'],
  ['ALT', 'alanine aminotransferase'],
  ['AST', 'aspartate aminotransferase'],
  ['PABA', 'para-aminobenzoic acid'],
  ['HMG-CoA', 'hydroxymethylglutaryl-CoA'],
  ['L-DOPA', 'L-dihydroxyphenylalanine'],
  ['DOPA', 'dihydroxyphenylalanine'],
  ['GABA', 'gamma-aminobutyric acid'],
  ['OTC', 'ornithine transcarbamoylase'],
  ['PAPS', '3′-phosphoadenosine 5′-phosphosulphate'],
  ['LDL', 'low-density lipoprotein'],
  ['HDL', 'high-density lipoprotein'],
  ['SSRIs', 'selective serotonin reuptake inhibitors'],
  ['LSD', 'lysergic acid diethylamide'],
  ['CNS', 'central nervous system'],
  ['MSUD', 'maple syrup urine disease'],
  ['MTHFR', 'methylenetetrahydrofolate reductase'],
  ['CPS', 'carbamoyl phosphate synthetase'],
  ['BUN', 'blood urea nitrogen'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Structure and properties
  '1.0': { hl: [0, 1], bold: ['α-carbon', 'chiral', 'L-amino acids'] },
  '1.1': { hl: [2, 0], bold: ['zwitterion', 'isoelectric point', 'amphoteric'] },
  '1.2': {
    hl: [0, 1],
    teach: {
      1: 'Proteins are described at **four levels of structure**:\n- The **primary** structure is simply the sequence of amino acids in the chain, held together by peptide bonds.\n- The **secondary** structure is the way short stretches of the chain fold locally into regular shapes, mainly the α-helix, a coil, and the β-pleated sheet, a zigzag. These are held by hydrogen bonds between the backbone atoms.',
    },
  },
  '1.3': { hl: [0, 1], bold: ['ornithine', 'citrulline', 'serine'] },
  // ── Lesson 2: Classifying
  '2.0': { hl: [0, 1], bold: ['aliphatic', 'polar uncharged', 'aromatic', 'acidic', 'basic'] },
  '2.1': { hl: [0, 1], bold: ['essential', 'conditionally essential', 'arginine', 'tyrosine'] },
  '2.2': { hl: [0, 1], bold: ['glucogenic', 'ketogenic', 'pyruvate', 'acetyl-CoA'] },
  // ── Lesson 3: General reactions
  '3.0': { hl: [0, 1], bold: ['amino acid pool', 'protease', 'proteasome'] },
  '3.1': { hl: [0, 0], bold: ['decarboxylation', 'histamine', 'serotonin', 'GABA'] },
  '3.2': { hl: [0, 0], bold: ['transamination', 'aminotransferase', 'pyridoxal phosphate', 'glutamate'] },
  '3.3': { hl: [2, 0], bold: ['glutamate dehydrogenase', 'oxidative deamination', 'transdeamination', 'ammonia'] },
  // ── Lesson 4: BCAAs and phenylalanine
  '4.0': {
    hl: [0, 1],
    teach: {
      2: 'Their breakdown begins with **three shared steps**:\n1. **Transamination** by a branched-chain aminotransferase transfers their amino group to α-ketoglutarate, making glutamate and turning each BCAA into its branched-chain α-keto acid.\n2. The **branched-chain α-keto acid dehydrogenase complex** removes a carbon as carbon dioxide and attaches coenzyme A; this complex resembles pyruvate dehydrogenase and is likewise switched off by phosphorylation and on by dephosphorylation.\n3. An **FAD-linked dehydrogenation** occurs.\nAfter that, the pathways diverge: valine gives succinyl-CoA (glucogenic), leucine gives acetyl-CoA and acetoacetate (ketogenic), and isoleucine gives both.',
    },
  },
  '4.1': { hl: [0, 1], bold: ['maple syrup urine disease', 'isovaleric acidaemia', 'branched-chain α-keto acid dehydrogenase'] },
  '4.2': { hl: [2, 0], bold: ['phenylalanine hydroxylase', 'tetrahydrobiopterin', 'autosomal recessive', 'chromosome 12'] },
  // ── Lesson 5: Tyrosine, tryptophan, histidine, serine
  '5.0': { hl: [0, 0], bold: ['catecholamines', 'melanin', 'thyroid hormones', 'fumarate', 'acetoacetate'] },
  '5.1': { hl: [1, 0], bold: ['tyrosinaemia type I', 'fumarylacetoacetase', 'alkaptonuria', 'homogentisic acid', 'albinism', 'tyrosinase'] },
  '5.2': { hl: [0, 0], bold: ['serotonin', 'melatonin', 'niacin', 'tryptophan hydroxylase'] },
  '5.3': { hl: [2, 0], bold: ['histidase', 'histidinaemia', 'serine', 'glycine', 'one-carbon'] },
  // ── Lesson 6: Ammonia
  '6.0': { hl: [0, 1], bold: ['ammonia', 'glutamine synthetase', 'astrocytes', 'glutamate dehydrogenase'] },
  '6.1': { hl: [0, 1], bold: ['glutamine', 'alanine', 'glucose–alanine cycle'] },
  '6.2': { hl: [0, 1], bold: ['α-ketoglutarate', 'astrocytes', 'cerebral oedema'] },
  '6.3': { hl: [1, 0], bold: ['ammonotelic', 'ureotelic', 'uricotelic', 'urea'] },
  // ── Lesson 7: Urea cycle
  '7.0': {
    hl: [0, 1],
    teach: {
      1: '**In the mitochondria (the first two steps):**\n- **Step 1:** carbamoyl phosphate synthetase I combines ammonia and carbon dioxide, using two ATP, to make carbamoyl phosphate. This enzyme only works when activated by N-acetylglutamate.\n- **Step 2:** ornithine transcarbamoylase transfers the carbamoyl group to ornithine, making citrulline. Citrulline then leaves the mitochondria for the cytosol.',
      2: '**In the cytosol (the remaining three steps):**\n- **Step 3:** argininosuccinate synthetase joins citrulline to aspartate, which brings in the second nitrogen, using ATP.\n- **Step 4:** argininosuccinate lyase splits argininosuccinate into arginine and fumarate.\n- **Step 5:** arginase splits arginine into urea and ornithine. The ornithine returns to the mitochondria to start another turn of the cycle, which is why it is a cycle.',
    },
  },
  '7.1': { hl: [1, 0], bold: ['fumarate', 'aspartate', 'citric acid cycle', 'oxaloacetate'] },
  '7.2': { hl: [0, 1], bold: ['N-acetylglutamate', 'carbamoyl phosphate synthetase I', 'glucagon'] },
  '7.3': { hl: [0, 1], bold: ['hyperammonaemia', 'lethargy', 'convulsions', 'low-protein diet'] },
  // ── Lesson 8: Sulfur amino acids
  '8.0': { hl: [2, 0], bold: ['methionine', 'S-adenosylmethionine', 'homocysteine', 'cysteine', 'vitamin B₁₂'] },
  '8.1': { hl: [0, 0], bold: ['homocystinuria', 'cystathionine β-synthase', 'autosomal recessive', 'cystathioninuria'] },
  '8.2': { hl: [0, 1], bold: ['cysteine', 'taurine', 'sulphite', 'glutathione'] },
  // ── Lesson 9: One-carbon metabolism
  '9.0': { hl: [1, 1], bold: ['tetrahydrofolate', 'S-adenosylmethionine', 'biotin'] },
  '9.1': { hl: [1, 0], bold: ['folate', 'dihydrofolate reductase', 'tetrahydrofolate'] },
  '9.2': { hl: [0, 1], bold: ['one-carbon pool', 'serine', 'glycine', 'formate'] },
  '9.3': { hl: [1, 0], bold: ['sulphonamide', 'PABA', 'trimethoprim', 'folate'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
