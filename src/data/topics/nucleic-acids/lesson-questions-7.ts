// Biochemistry → Nucleic Acids: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 DNA damage ─────────────────────────────────────────────────
  mcq('lq7-1-1', 'dna-damage', 'Which internal process damages DNA?', 'Reactive oxygen species attacking bases', ['Protein folding in healthy people under normal conditions', 'Glycolysis', 'Lipid storage'], { explanation: 'Normal metabolism.' }),
  mcq('lq7-1-2', 'dna-damage', 'What is deamination?', 'Loss of an amino group from a base', ['Loss of a base from the backbone in the cell', 'Addition of a methyl group', 'Loss of a phosphate'], { explanation: 'Cytosine to uracil.' }),
  mcq('lq7-1-3', 'dna-damage', 'What is depurination?', 'Loss of a purine base from the backbone', ['Loss of an amino group', 'Addition of an alkyl group in most cells', 'Breaking of a strand'], { explanation: 'Caused by heat.' }),
  mcq('lq7-1-4', 'dna-damage', 'What does alkylation turn guanine into?', 'O⁶-methylguanine', ['8-oxoguanine under normal conditions', 'Xanthine', 'Uracil'], { explanation: 'Slide text.' }),
  mcq('lq7-1-5', 'dna-damage', 'What does UV light cause?', 'Thymine dimers', ['Strand breaks only', 'Depurination', 'Deamination'], { explanation: 'Neighbouring thymines join.' }),
  mcq('lq7-1-6', 'dna-damage', 'What do X-rays and γ-rays cause?', 'Strand breaks', ['Thymine dimers', 'Methylation', 'Base loss only'], { explanation: 'Ionising radiation.' }),
  mcq('lq7-1-7', 'dna-damage', 'Where does benzopyrene come from?', 'Tobacco smoke and burnt food', ['Salt', 'Fresh fruit in the fed state', 'Water'], { explanation: 'A polycyclic aromatic hydrocarbon.' }),
  mcq('lq7-1-8', 'dna-damage', 'What causes liver cancer from mouldy grains and nuts?', 'Aflatoxin', ['Nitrosamines', 'Benzopyrene', 'Cyclophosphamide'], { explanation: 'Slide 95.' }),
  mcq('lq7-1-9', 'dna-damage', 'Which compounds form from nitrites in preserved meat?', 'Nitrosamines', ['Aflatoxins', 'Benzopyrenes', 'Mustards'], { explanation: 'Slide text.' }),
  mcq('lq7-1-10', 'dna-damage', 'Which drug is an alkylating anticancer agent?', 'Cyclophosphamide', ['Rifampicin', 'Allopurinol in the liver', 'Colchicine'], { explanation: 'Slide 95.' }),
  tf({ id: 'lq7-1-11', conceptId: 'dna-damage', statement: 'Intercalators slip between the bases of DNA.', answer: true, explanation: 'Slide text.' }),
  // ─── S2 Mutations ──────────────────────────────────────────────────
  mcq('lq7-2-1', 'mutations', 'What is a mutation?', 'A permanent heritable change in DNA sequence', ['A temporary change in protein as part of the pathway', 'A change in RNA only', 'A change in chromatin'], { explanation: 'Slide 90.' }),
  mcq('lq7-2-2', 'mutations', 'What is a germ-line mutation?', 'One in an egg or sperm cell passed to the next generation', ['One in a skin cell', 'One in a liver cell', 'One that only affects one person at the same time in healthy people'], { explanation: 'Heritable.' }),
  mcq('lq7-2-3', 'mutations', 'What is a somatic mutation?', 'One in a body cell affecting only that person', ['One in a gamete', 'One passed to children', 'One in mitochondria only in most tissues in the cell'], { explanation: 'May lead to cancer.' }),
  mcq('lq7-2-4', 'mutations', 'Why are most mutations recessive?', 'Mutations usually destroy function, so one working copy is enough', ['Mutations add function', 'Mutations are always silent during the first step in most cells in the liver', 'Mutations occur on the X'], { explanation: 'Slide 90.' }),
  mcq('lq7-2-5', 'mutations', 'What is a tautomeric shift?', 'A base briefly switches to a rare form with altered pairing', ['A base is lost', 'A strand breaks', 'A base is methylated in healthy people under normal conditions'], { explanation: 'Slide 96.' }),
  mcq('lq7-2-6', 'mutations', 'What does a rare form of guanine pair with?', 'Thymine', ['Cytosine', 'Adenine', 'Guanine'], { explanation: 'Leads to a transition.' }),
  mcq('lq7-2-7', 'mutations', 'What is a silent mutation?', 'One that does not change the amino acid', ['One that changes the amino acid in the cell', 'One that creates a stop codon', 'One that deletes a gene'], { explanation: 'Point mutation.' }),
  mcq('lq7-2-8', 'mutations', 'What is a missense mutation?', 'One that changes an amino acid', ['One that creates a stop in most cells', 'One that is silent', 'One that deletes a base'], { explanation: 'E.g. sickle cell haemoglobin.' }),
  mcq('lq7-2-9', 'mutations', 'What is a nonsense mutation?', 'One that creates a stop codon', ['One that changes an amino acid', 'One that is silent', 'One that inserts a base'], { explanation: 'Truncates the protein.' }),
  mcq('lq7-2-10', 'mutations', 'What does an insertion or deletion do?', 'May shift the reading frame', ['Never changes anything', 'Only changes one amino acid', 'Always creates a stop'], { explanation: 'Changes every amino acid after.' }),
  mcq('lq7-2-11', 'mutations', 'What are transposons?', 'Jumping genes', ['Repair enzymes', 'Origins of replication', 'Histone variants'], { explanation: 'Can cause mutations.' }),
  mcq('lq7-2-12', 'mutations', 'What is the spontaneous mutation rate per gene per generation in eukaryotes?', '10⁻⁴ to 10⁻⁶', ['10⁻¹ to 10⁻²', '10⁻⁹ to 10⁻¹²', '1'], { explanation: 'Slide 97.' }),
  tf({ id: 'lq7-2-13', conceptId: 'mutations', statement: 'Mutations are also the raw material of evolution.', answer: true, explanation: 'Slide 94.' }),
  // ─── S3 Repair ─────────────────────────────────────────────────────
  mcq('lq7-3-1', 'dna-repair', 'What does base excision repair fix?', 'Damage to single bases', ['Large distortions', 'Double-strand breaks only', 'RNA damage'], { explanation: 'E.g. uracil.' }),
  mcq('lq7-3-2', 'dna-repair', 'What recognises and removes an abnormal base?', 'DNA glycosylase', ['DNA ligase under normal conditions', 'Helicase', 'Primase'], { explanation: 'Leaves an abasic site.' }),
  mcq('lq7-3-3', 'dna-repair', 'What does nucleotide excision repair fix?', 'Bulky distortions such as thymine dimers', ['Single deaminated bases in the fed state', 'Strand breaks only', 'Methylation'], { explanation: 'Cut on both sides.' }),
  mcq('lq7-3-4', 'dna-repair', 'What fills the gap in excision repair?', 'DNA polymerase using the undamaged strand', ['RNA polymerase in the liver in most tissues', 'Primase', 'Helicase'], { explanation: 'Ligase seals.' }),
  mcq('lq7-3-5', 'dna-repair', 'What does photolyase do?', 'Uses visible light to split thymine dimers', ['Cuts DNA', 'Joins DNA', 'Methylates DNA as part of the pathway during the first step'], { explanation: 'Photoreactivation.' }),
  mcq('lq7-3-6', 'dna-repair', 'Do placental mammals have photolyase?', 'No', ['Yes', 'Only humans', 'Only in the skin'], { explanation: 'Slide text.' }),
  mcq('lq7-3-7', 'dna-repair', 'How can a gap left by skipped damage be filled?', 'By recombination with the other DNA copy', ['By RNA', 'By proteins at the same time in healthy people', 'By lipids'], { explanation: 'Slide text.' }),
  mcq('lq7-3-8', 'dna-repair', 'What is defective in xeroderma pigmentosum?', 'Nucleotide excision repair', ['Base excision repair in most tissues', 'Mismatch repair', 'Photoreactivation'], { explanation: 'Slide 112.' }),
  mcq('lq7-3-9', 'dna-repair', 'What do patients with xeroderma pigmentosum have?', 'Extreme sun sensitivity and early skin cancers', ['Brittle bones during the first step in most cells', 'Bleeding', 'Joint pain'], { explanation: 'Must avoid sunlight.' }),
  tf({ id: 'lq7-3-10', conceptId: 'dna-repair', statement: 'Xeroderma pigmentosum patients also develop cataracts.', answer: true, explanation: 'Slide 112.' }),
];
