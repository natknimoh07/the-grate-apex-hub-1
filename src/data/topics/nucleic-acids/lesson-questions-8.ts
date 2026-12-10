// Biochemistry → Nucleic Acids: more practice questions for lesson 8 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions8: Q[] = [
  // ─── S1 Kinds of RNA ───────────────────────────────────────────────
  mcq('lq8-1-1', 'rna-types', 'What does mRNA carry?', 'Instructions for making a protein', ['Amino acids', 'Ribosome parts in healthy people under normal conditions', 'Energy'], { explanation: 'From DNA to ribosomes.' }),
  mcq('lq8-1-2', 'rna-types', 'What is the 5′ cap of eukaryotic mRNA?', 'A modified guanosine', ['A string of adenines', 'A modified uracil', 'A methyl cytosine'], { explanation: 'Protects the message.' }),
  mcq('lq8-1-3', 'rna-types', 'What is at the 3′ end of eukaryotic mRNA?', 'A poly(A) tail', ['A cap', 'A poly(U) tail', 'A hairpin'], { explanation: 'Protects and aids translation.' }),
  mcq('lq8-1-4', 'rna-types', 'What shape does tRNA fold into?', 'A cloverleaf', ['A straight rod', 'A ring', 'A sphere'], { explanation: 'With several arms.' }),
  mcq('lq8-1-5', 'rna-types', 'Which end of tRNA carries the amino acid?', 'The acceptor arm ending in CCA', ['The anticodon arm in the cell in the fed state', 'The D arm', 'The loop'], { explanation: '3′ end.' }),
  mcq('lq8-1-6', 'rna-types', 'What does the anticodon arm do?', 'Pairs with the mRNA codon', ['Carries the amino acid', 'Binds the ribosome only', 'Cuts mRNA'], { explanation: 'Three bases.' }),
  mcq('lq8-1-7', 'rna-types', 'What is the most abundant RNA?', 'Ribosomal RNA', ['mRNA', 'tRNA', 'microRNA under normal conditions'], { explanation: 'Forms ribosomes.' }),
  mcq('lq8-1-8', 'rna-types', 'What does rRNA catalyse?', 'Peptide bond formation', ['DNA replication in the fed state', 'Splicing', 'Methylation'], { explanation: 'A ribozyme.' }),
  mcq('lq8-1-9', 'rna-types', 'What do snRNAs do?', 'Take part in splicing', ['Carry amino acids in the liver', 'Make ribosomes', 'Cap mRNA'], { explanation: 'Spliceosome.' }),
  mcq('lq8-1-10', 'rna-types', 'What do microRNAs do?', 'Switch off expression of particular genes', ['Make proteins', 'Carry amino acids as part of the pathway during the first step', 'Replicate DNA'], { explanation: 'Regulatory.' }),
  mcq('lq8-1-11', 'rna-types', 'How large is a bacterial ribosome?', '70S', ['80S', '60S', '40S'], { explanation: '50S + 30S.' }),
  mcq('lq8-1-12', 'rna-types', 'How large is a eukaryotic ribosome?', '80S', ['70S', '50S', '30S'], { explanation: '60S + 40S.' }),
  tf({ id: 'lq8-1-13', conceptId: 'rna-types', statement: 'The S in 70S measures sedimentation, not mass.', answer: true, explanation: 'Svedberg units.' }),
  // ─── S2 Transcription in E. coli ───────────────────────────────────
  mcq('lq8-2-1', 'prokaryotic-transcription', 'What does RNA polymerase read?', 'The template strand of DNA', ['mRNA', 'Protein', 'The coding strand only at the same time'], { explanation: 'Builds complementary RNA.' }),
  mcq('lq8-2-2', 'prokaryotic-transcription', 'Does RNA polymerase need a primer?', 'No', ['Yes, DNA', 'Yes, RNA', 'Yes, protein'], { explanation: 'Starts from scratch.' }),
  mcq('lq8-2-3', 'prokaryotic-transcription', 'How many RNA polymerase types do bacteria have?', 'One', ['Two', 'Three', 'Five'], { explanation: 'Slide 134.' }),
  mcq('lq8-2-4', 'prokaryotic-transcription', 'What is the core enzyme composition?', 'α₂ββ′ω', ['αβγδ', 'α₂β₂', 'σββ′'], { explanation: 'Slide 132.' }),
  mcq('lq8-2-5', 'prokaryotic-transcription', 'What does the sigma factor do?', 'Lets the enzyme recognise promoters', ['Makes the RNA', 'Terminates transcription in most tissues', 'Proofreads'], { explanation: 'Holoenzyme.' }),
  mcq('lq8-2-6', 'prokaryotic-transcription', 'What is the closed complex?', 'Holoenzyme bound to the promoter before opening', ['DNA unwound into a bubble during the first step', 'Transcription finished', 'Core enzyme alone'], { explanation: 'Then open complex.' }),
  mcq('lq8-2-7', 'prokaryotic-transcription', 'What nucleotide does most RNA begin with?', 'A purine', ['A pyrimidine', 'Uracil', 'Thymine'], { explanation: 'Slide 136.' }),
  mcq('lq8-2-8', 'prokaryotic-transcription', 'What happens to sigma after initiation?', 'It is released', ['It stays on throughout', 'It becomes core', 'It degrades the RNA'], { explanation: 'After 6–10 nucleotides.' }),
  mcq('lq8-2-9', 'prokaryotic-transcription', 'How fast is elongation?', 'About 20–50 nucleotides per second', ['About 1 per second', 'About 500 per second', 'About 5000 per second in healthy people'], { explanation: 'Slide 142.' }),
  mcq('lq8-2-10', 'prokaryotic-transcription', 'What is the error rate?', 'About 1 per 10,000 bases', ['About 1 per 10', 'About 1 per 100', 'About 1 per billion in the cell'], { explanation: 'Slide 142.' }),
  mcq('lq8-2-11', 'prokaryotic-transcription', 'What characterises rho-independent termination?', 'A GC-rich hairpin followed by a run of U’s', ['A rho helicase in most cells in the liver in most tissues', 'A stop codon', 'A sigma factor'], { explanation: 'Weak A–U pairs.' }),
  mcq('lq8-2-12', 'prokaryotic-transcription', 'What is rho?', 'An ATP-dependent helicase', ['A sigma factor under normal conditions', 'A primase', 'A nuclease'], { explanation: 'Unwinds RNA–DNA hybrid.' }),
  tf({ id: 'lq8-2-13', conceptId: 'prokaryotic-transcription', statement: 'Topoisomerases relieve supercoiling during transcription.', answer: true, explanation: 'Slide 142.' }),
  // ─── S3 Eukaryotic transcription ───────────────────────────────────
  mcq('lq8-3-1', 'eukaryotic-transcription', 'Which polymerase makes most rRNA?', 'RNA polymerase I', ['RNA polymerase II', 'RNA polymerase III', 'DNA polymerase'], { explanation: 'In the nucleolus.' }),
  mcq('lq8-3-2', 'eukaryotic-transcription', 'Which polymerase makes mRNA?', 'RNA polymerase II', ['RNA polymerase I', 'RNA polymerase III', 'DNA polymerase α'], { explanation: 'Slide text.' }),
  mcq('lq8-3-3', 'eukaryotic-transcription', 'Which polymerase makes tRNA?', 'RNA polymerase III', ['RNA polymerase I', 'RNA polymerase II in the fed state', 'Primase'], { explanation: 'And other small RNAs.' }),
  mcq('lq8-3-4', 'eukaryotic-transcription', 'What do general transcription factors do?', 'Assemble at the promoter and recruit the polymerase', ['Cut the RNA', 'Cap the mRNA', 'Splice introns in the liver in most tissues in the cell'], { explanation: 'Slides 150–151.' }),
  mcq('lq8-3-5', 'eukaryotic-transcription', 'What does TFIID contain?', 'The TATA-binding protein', ['The sigma factor as part of the pathway', 'The spliceosome', 'The cap'], { explanation: 'Recognises the TATA box.' }),
  mcq('lq8-3-6', 'eukaryotic-transcription', 'Where is the Pribnow box?', 'About 10 bases before the start', ['About 100 bases after the start', 'At the 3′ end', 'In the intron'], { explanation: 'TATAAT at −10.' }),
  mcq('lq8-3-7', 'eukaryotic-transcription', 'What is the cap added to pre-mRNA?', '7-methylguanosine', ['Poly(A)', 'Pseudouridine at the same time', 'Inosine'], { explanation: '5′ end.' }),
  mcq('lq8-3-8', 'eukaryotic-transcription', 'What carries out splicing?', 'The spliceosome', ['The ribosome', 'RNA polymerase', 'Telomerase'], { explanation: 'snRNAs and proteins.' }),
  mcq('lq8-3-9', 'eukaryotic-transcription', 'What are exons?', 'Coding stretches joined after splicing', ['Non-coding stretches removed during the first step', 'Caps', 'Tails'], { explanation: 'Introns are removed.' }),
  mcq('lq8-3-10', 'eukaryotic-transcription', 'Which antibiotic blocks bacterial RNA polymerase?', 'Rifampicin', ['α-Amanitin', 'Actinomycin D', 'Zidovudine'], { explanation: 'Used for tuberculosis.' }),
  mcq('lq8-3-11', 'eukaryotic-transcription', 'Which toxin blocks RNA polymerase II?', 'α-Amanitin', ['Rifampicin', 'Actinomycin D', 'Colchicine'], { explanation: 'Death cap mushroom.' }),
  mcq('lq8-3-12', 'eukaryotic-transcription', 'What does actinomycin D do?', 'Slips between bases and blocks polymerase movement', ['Blocks the sigma factor in healthy people under normal conditions', 'Cuts RNA', 'Adds caps'], { explanation: 'An intercalator.' }),
  tf({ id: 'lq8-3-13', conceptId: 'eukaryotic-transcription', statement: 'The initial RNA transcript is about twice the size of the final mRNA.', answer: true, explanation: 'GE slides 5–7.' }),
];
