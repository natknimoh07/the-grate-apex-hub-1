// Biochemistry → Nucleic Acids: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 The double helix ───────────────────────────────────────────
  mcq('lq5-1-1', 'dna-double-helix', 'Whose X-ray photographs showed DNA was a helix?', 'Rosalind Franklin', ['Erwin Chargaff', 'Maurice Wilkins', 'James Watson'], { explanation: '1952.' }),
  mcq('lq5-1-2', 'dna-double-helix', 'Who built the double helix model in 1953?', 'Watson and Crick', ['Chargaff and Franklin', 'Meselson and Stahl', 'Sanger and Gilbert'], { explanation: 'With Wilkins’s group.' }),
  mcq('lq5-1-3', 'dna-double-helix', 'What did Chargaff discover?', 'A = T and G = C in any DNA', ['A = G and T = C', 'A = C and G = T', 'All bases are equal during the first step'], { explanation: 'Key clue to pairing.' }),
  mcq('lq5-1-4', 'dna-double-helix', 'What forms the backbone?', 'Alternating sugar and phosphate', ['Bases', 'Amino acids in healthy people under normal conditions', 'Fatty acids'], { explanation: 'Outside the helix.' }),
  mcq('lq5-1-5', 'dna-double-helix', 'What joins nucleotides in a strand?', 'Phosphodiester bonds between 3′ and 5′ carbons', ['Peptide bonds', 'Glycosidic bonds in the cell in the fed state at the same time', 'Hydrogen bonds'], { explanation: 'Slide 33.' }),
  mcq('lq5-1-6', 'dna-double-helix', 'Why is DNA negatively charged?', 'Its phosphate backbone', ['Its bases', 'Its sugars', 'Its histones in most cells'], { explanation: 'Slide 35.' }),
  mcq('lq5-1-7', 'dna-double-helix', 'What does antiparallel mean?', 'The two strands run in opposite directions', ['The two strands are identical under normal conditions', 'The strands do not touch', 'The strands run the same way'], { explanation: '5′→3′ and 3′→5′.' }),
  mcq('lq5-1-8', 'dna-double-helix', 'How many hydrogen bonds join A and T?', 'Two', ['One', 'Three', 'Four'], { explanation: 'G and C have three.' }),
  mcq('lq5-1-9', 'dna-double-helix', 'Which force contributes most to helix stability?', 'Base stacking', ['Hydrogen bonds between pairs', 'Phosphate repulsion', 'Peptide bonds'], { explanation: 'Van der Waals.' }),
  mcq('lq5-1-10', 'dna-double-helix', 'What do Mg²⁺ ions do?', 'Reduce repulsion between phosphates', ['Add more charges', 'Break hydrogen bonds in the fed state', 'Bind bases'], { explanation: 'Slide 38.' }),
  tf({ id: 'lq5-1-11', conceptId: 'dna-double-helix', statement: 'Each strand contains the information to make the other.', answer: true, explanation: 'Complementary pairing.' }),
  // ─── S2 RNA versus DNA ─────────────────────────────────────────────
  mcq('lq5-2-1', 'dna-rna-differences', 'Which sugar does RNA have?', 'Ribose', ['Deoxyribose', 'Glucose', 'Fructose'], { explanation: 'Has 2′ OH.' }),
  mcq('lq5-2-2', 'dna-rna-differences', 'Which base replaces thymine in RNA?', 'Uracil', ['Cytosine', 'Guanine', 'Adenine'], { explanation: 'Slide 31.' }),
  mcq('lq5-2-3', 'dna-rna-differences', 'Is RNA usually single- or double-stranded?', 'Single-stranded', ['Double-stranded', 'Triple-stranded', 'Circular only'], { explanation: 'Can fold back.' }),
  mcq('lq5-2-4', 'dna-rna-differences', 'What is thymine in relation to uracil?', 'Uracil with an extra methyl group', ['Uracil with an extra amino group in the liver', 'Uracil with a sugar', 'A purine'], { explanation: '5-methyluracil.' }),
  mcq('lq5-2-5', 'dna-rna-differences', 'What does cytosine deamination give?', 'Uracil', ['Thymine', 'Adenine', 'Guanine'], { explanation: 'Spontaneous damage.' }),
  mcq('lq5-2-6', 'dna-rna-differences', 'Why does DNA use thymine?', 'Any uracil found must be damage and can be repaired', ['Thymine is cheaper', 'Uracil is not a base', 'Thymine pairs with guanine as part of the pathway during the first step'], { explanation: 'Fidelity.' }),
  mcq('lq5-2-7', 'dna-rna-differences', 'Why can RNA use uracil?', 'It is short-lived and not repaired', ['It is double-stranded', 'It is stored in the nucleus at the same time', 'It is long-lived'], { explanation: 'Cheaper.' }),
  mcq('lq5-2-8', 'dna-rna-differences', 'What does DNA adenine pair with in RNA?', 'Uracil', ['Thymine', 'Guanine', 'Cytosine'], { explanation: 'Slide 32.' }),
  tf({ id: 'lq5-2-9', conceptId: 'dna-rna-differences', statement: 'Most RNA moves from the nucleus to the cytoplasm.', answer: true, explanation: 'Slide text.' }),
  // ─── S3 Absorbance and melting ─────────────────────────────────────
  mcq('lq5-3-1', 'dna-properties', 'At what wavelength do nucleic acids absorb maximally?', '260 nm', ['280 nm', '340 nm', '420 nm'], { explanation: 'Conjugated bases.' }),
  mcq('lq5-3-2', 'dna-properties', 'At what wavelength do proteins absorb most?', '280 nm', ['260 nm', '340 nm', '540 nm'], { explanation: 'Aromatic residues.' }),
  mcq('lq5-3-3', 'dna-properties', 'What is the A260/A280 ratio used for?', 'Checking the purity of a DNA sample', ['Measuring melting temperature in most tissues', 'Measuring length', 'Measuring GC content'], { explanation: 'Slide 41.' }),
  mcq('lq5-3-4', 'dna-properties', 'What precipitates DNA from solution?', 'Ethanol', ['Water', 'Salt only', 'Glucose'], { explanation: 'Slide text.' }),
  mcq('lq5-3-5', 'dna-properties', 'What is denaturation of DNA?', 'Separation of the two strands', ['Breaking of phosphodiester bonds', 'Cutting of bases', 'Methylation'], { explanation: 'Melting.' }),
  mcq('lq5-3-6', 'dna-properties', 'What happens to A260 on denaturation?', 'It rises', ['It falls', 'It stays the same', 'It vanishes'], { explanation: 'Unstacked bases absorb more.' }),
  mcq('lq5-3-7', 'dna-properties', 'What happens to viscosity on denaturation?', 'It falls', ['It rises', 'It stays the same', 'It doubles'], { explanation: 'Slide 43.' }),
  mcq('lq5-3-8', 'dna-properties', 'What is Tm?', 'The temperature at which half the DNA is single-stranded', ['The temperature of replication during the first step in most cells', 'The temperature of sequencing', 'The temperature of storage'], { explanation: 'Melting temperature.' }),
  mcq('lq5-3-9', 'dna-properties', 'Which DNA has a higher Tm?', 'DNA rich in G–C pairs', ['DNA rich in A–T pairs', 'DNA with no pairs', 'Single-stranded DNA'], { explanation: 'Three hydrogen bonds.' }),
  tf({ id: 'lq5-3-10', conceptId: 'dna-properties', statement: 'If cooled slowly, separated strands can pair again.', answer: true, explanation: 'Renaturation.' }),
  // ─── S4 Forms, supercoiling and chromatin ──────────────────────────
  mcq('lq5-4-1', 'dna-forms-packaging', 'Which form is the main one in cells?', 'B-form', ['A-form', 'Z-form', 'C-form'], { explanation: 'Right-handed Watson–Crick helix.' }),
  mcq('lq5-4-2', 'dna-forms-packaging', 'Which form is common for double-stranded RNA?', 'A-form', ['B-form', 'Z-form', 'None'], { explanation: 'Shorter and wider.' }),
  mcq('lq5-4-3', 'dna-forms-packaging', 'Which form is left-handed?', 'Z-form', ['A-form', 'B-form', 'None'], { explanation: 'Zigzag in G:C-rich regions.' }),
  mcq('lq5-4-4', 'dna-forms-packaging', 'What is bacterial DNA usually like?', 'A single circular supercoiled molecule', ['Linear with histones', 'Many linear chromosomes in healthy people', 'Single-stranded'], { explanation: 'Slide 50.' }),
  mcq('lq5-4-5', 'dna-forms-packaging', 'What does negative supercoiling do?', 'Makes strand separation easier', ['Makes strands stick in the cell', 'Destroys DNA', 'Adds histones'], { explanation: 'Underwinding.' }),
  mcq('lq5-4-6', 'dna-forms-packaging', 'What is a cruciform?', 'A cross-shaped structure at palindromic sequences', ['A circular plasmid in most cells in the liver in most tissues', 'A histone', 'A telomere'], { explanation: 'Slide 52.' }),
  mcq('lq5-4-7', 'dna-forms-packaging', 'About how long is the DNA in one human cell?', 'About 2 metres', ['About 2 millimetres', 'About 2 centimetres', 'About 2 kilometres'], { explanation: 'Slide 53.' }),
  mcq('lq5-4-8', 'dna-forms-packaging', 'What is a nucleosome?', 'DNA wound around a histone octamer', ['A free histone', 'A ribosome subunit under normal conditions', 'A telomere'], { explanation: 'Eight histones.' }),
  mcq('lq5-4-9', 'dna-forms-packaging', 'Which histones are in the core?', 'H2A, H2B, H3 and H4', ['H1 only', 'H1 and H2A only', 'H3 and H1 only'], { explanation: 'H1 is the linker.' }),
  mcq('lq5-4-10', 'dna-forms-packaging', 'Which method uses dideoxynucleotides?', 'Sanger sequencing', ['Maxam–Gilbert', 'Pyrosequencing in the liver', 'PCR only'], { explanation: 'Chain termination.' }),
  tf({ id: 'lq5-4-11', conceptId: 'dna-forms-packaging', statement: 'Eukaryotic DNA is linear and bound to proteins.', answer: true, explanation: 'Chromosomes.' }),
];
