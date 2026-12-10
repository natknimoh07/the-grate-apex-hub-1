// Biochemistry → Nucleic Acids: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 Charging tRNA ──────────────────────────────────────────────
  mcq('lq9-1-1', 'trna-charging', 'Which enzymes attach amino acids to tRNA?', 'Aminoacyl-tRNA synthetases', ['Peptidyl transferases in the cell', 'Ligases', 'Helicases'], { explanation: 'One per amino acid.' }),
  mcq('lq9-1-2', 'trna-charging', 'Why is charging crucial for accuracy?', 'The ribosome checks only the codon–anticodon match', ['The ribosome checks the amino acid in most cells in the liver', 'tRNA is always correct', 'mRNA corrects errors'], { explanation: 'A wrong amino acid would be incorporated.' }),
  mcq('lq9-1-3', 'trna-charging', 'What does the first step produce?', 'Aminoacyl-AMP and pyrophosphate', ['Aminoacyl-tRNA', 'ADP and phosphate under normal conditions', 'Peptidyl-tRNA'], { explanation: 'Activation by ATP.' }),
  mcq('lq9-1-4', 'trna-charging', 'What does the second step produce?', 'Aminoacyl-tRNA and AMP', ['Aminoacyl-AMP in the fed state', 'Peptide bond', 'GTP'], { explanation: 'Charged tRNA.' }),
  mcq('lq9-1-5', 'trna-charging', 'What drives the reaction forward?', 'Hydrolysis of pyrophosphate', ['Hydrolysis of GTP in the liver', 'Oxidation of NADH', 'Methylation'], { explanation: 'Pyrophosphatase.' }),
  mcq('lq9-1-6', 'trna-charging', 'Where do synthetases recognise tRNA?', 'The acceptor stem and anticodon loop', ['The D arm only', 'The 5′ cap', 'The poly(A) tail as part of the pathway'], { explanation: 'Identity elements.' }),
  mcq('lq9-1-7', 'trna-charging', 'How are synthetases grouped?', 'Class I and class II', ['Type A and B', 'Group 1 and 2 only', 'Prokaryotic and eukaryotic only'], { explanation: '2′ or 3′ OH.' }),
  tf({ id: 'lq9-1-8', conceptId: 'trna-charging', statement: 'The bond joining amino acid to tRNA provides energy for the peptide bond.', answer: true, explanation: 'Slide text.' }),
  // ─── S2 On the ribosome ────────────────────────────────────────────
  mcq('lq9-2-1', 'translation-steps', 'What is the A site?', 'Where each new charged tRNA enters', ['Where the chain is held at the same time', 'Where tRNA exits', 'Where mRNA binds'], { explanation: 'Aminoacyl.' }),
  mcq('lq9-2-2', 'translation-steps', 'What is the P site?', 'Holds the tRNA carrying the growing chain', ['Where tRNA enters in most tissues in the cell', 'Where tRNA exits', 'Where mRNA is cut'], { explanation: 'Peptidyl.' }),
  mcq('lq9-2-3', 'translation-steps', 'What is the E site?', 'Where empty tRNAs leave', ['Where tRNAs enter', 'Where peptide bonds form', 'Where mRNA binds'], { explanation: 'Exit.' }),
  mcq('lq9-2-4', 'translation-steps', 'What does the initiator tRNA carry?', 'Methionine', ['Glycine', 'Alanine', 'Serine'], { explanation: 'AUG.' }),
  mcq('lq9-2-5', 'translation-steps', 'Where does the eukaryotic small subunit bind mRNA?', 'The 5′ cap, then scans', ['The poly(A) tail during the first step', 'The stop codon', 'An intron'], { explanation: 'Slide 161.' }),
  mcq('lq9-2-6', 'translation-steps', 'When does the large subunit join?', 'When the initiator anticodon pairs with AUG', ['Before mRNA binds', 'At the stop codon', 'After translocation in healthy people under normal conditions'], { explanation: 'Initiator sits in P site.' }),
  mcq('lq9-2-7', 'translation-steps', 'What happens in elongation?', 'A peptide bond forms and the ribosome moves three nucleotides', ['The stop codon is read in the cell in the fed state at the same time', 'The subunits separate', 'The mRNA is capped'], { explanation: 'Translocation.' }),
  mcq('lq9-2-8', 'translation-steps', 'What is translocation?', 'The ribosome moves one codon along the mRNA', ['The tRNA is charged', 'The protein is folded in most cells in the liver', 'The mRNA is spliced'], { explanation: 'Three nucleotides.' }),
  mcq('lq9-2-9', 'translation-steps', 'What reads a stop codon?', 'A release factor', ['A tRNA', 'An elongation factor', 'A synthetase'], { explanation: 'No tRNA matches.' }),
  mcq('lq9-2-10', 'translation-steps', 'Which are the stop codons?', 'UAA, UGA and UAG', ['AUG, GUG and UUG', 'AAA, GGG and CCC', 'UUU, CCC and AAA'], { explanation: 'Slide 165.' }),
  mcq('lq9-2-11', 'translation-steps', 'What happens in bacteria that does not in eukaryotes?', 'Transcription and translation are coupled', ['Splicing occurs', 'mRNA is capped', 'mRNA is exported under normal conditions as part of the pathway'], { explanation: 'No nucleus.' }),
  tf({ id: 'lq9-2-12', conceptId: 'translation-steps', statement: 'Ribosomal RNA catalyses peptide bond formation.', answer: true, explanation: 'GE slide 11.' }),
  order('lq9-2-13', 'translation-steps', 'Put the stages of translation in order.', ['Initiation', 'Elongation', 'Termination'], { explanation: 'Slide text.' }),
  // ─── S3 The genetic code ───────────────────────────────────────────
  mcq('lq9-3-1', 'genetic-code', 'How long is a codon?', 'Three bases', ['Two bases', 'Four bases', 'One base'], { explanation: 'Triplet.' }),
  mcq('lq9-3-2', 'genetic-code', 'How many possible codons are there?', '64', ['16', '20', '61'], { explanation: '4 × 4 × 4.' }),
  mcq('lq9-3-3', 'genetic-code', 'How many code for amino acids?', '61', ['64', '20', '3'], { explanation: 'Three are stops.' }),
  mcq('lq9-3-4', 'genetic-code', 'What does AUG code for?', 'Methionine and the start', ['Only stop in the liver in most tissues', 'Glycine', 'Alanine'], { explanation: 'Start codon.' }),
  mcq('lq9-3-5', 'genetic-code', 'What does degenerate mean?', 'Most amino acids have more than one codon', ['Codons overlap', 'Codons have no meaning', 'Each codon codes for many amino acids as part of the pathway'], { explanation: 'Usually differ in third base.' }),
  mcq('lq9-3-6', 'genetic-code', 'What is wobble?', 'The third base pairs loosely, so one tRNA reads several codons', ['The first base is variable', 'tRNAs wobble on the ribosome at the same time in healthy people under normal conditions', 'mRNA unwinds'], { explanation: 'Fewer tRNAs needed.' }),
  mcq('lq9-3-7', 'genetic-code', 'Is the code overlapping?', 'No, it is non-overlapping', ['Yes, fully', 'Only in bacteria in most tissues', 'Only in viruses'], { explanation: 'Read continuously.' }),
  mcq('lq9-3-8', 'genetic-code', 'Why does the reading frame matter?', 'Reading starts at a fixed point three bases at a time', ['The frame is random', 'Only the first codon matters during the first step in most cells', 'The frame is irrelevant'], { explanation: 'Frameshifts.' }),
  mcq('lq9-3-9', 'genetic-code', 'Which anticodon pairs with codon AUG?', 'UAC', ['AUG', 'TAC', 'CAU'], { explanation: 'Complementary and antiparallel.' }),
  mcq('lq9-3-10', 'genetic-code', 'About how many tRNAs do mammalian cells make?', 'More than 150', ['About 20 in healthy people', 'About 31', 'About 61'], { explanation: 'Slide 179.' }),
  tf({ id: 'lq9-3-11', conceptId: 'genetic-code', statement: 'Similar codons usually code for similar amino acids.', answer: true, explanation: 'Limits the effects of mutation.' }),
  fill('lq9-3-12', 'genetic-code', 'The three stop codons are UAA, UGA and ____.', ['UAG'], { explanation: 'Nonsense codons.' }),
];
