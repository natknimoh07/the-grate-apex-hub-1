// Biochemistry → Nucleic Acids: more practice questions for lesson 13 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions13: Q[] = [
  // ─── S1 Cutting and joining DNA ────────────────────────────────────
  mcq('lq13-1-1', 'rdna-basics', 'Who developed recombinant DNA technology in 1973?', 'Boyer and Cohen', ['Watson and Crick', 'Sanger and Gilbert', 'Meselson and Stahl'], { explanation: 'Slide 2.' }),
  mcq('lq13-1-2', 'rdna-basics', 'What are restriction enzymes?', 'Molecular scissors that cut DNA at specific sequences', ['Enzymes that join DNA at the same time in healthy people', 'Enzymes that copy DNA', 'Enzymes that make RNA'], { explanation: 'From bacteria.' }),
  mcq('lq13-1-3', 'rdna-basics', 'Why do bacteria make restriction enzymes?', 'To cut up viral DNA in defence', ['To replicate DNA in most tissues', 'To make proteins', 'To store energy'], { explanation: 'Slide 5.' }),
  mcq('lq13-1-4', 'rdna-basics', 'What kind of sequences do they recognise?', 'Usually palindromes', ['Random sequences during the first step', 'Poly(A) tails', 'Promoters only'], { explanation: 'Read the same 5′→3′ on both strands.' }),
  mcq('lq13-1-5', 'rdna-basics', 'What are sticky ends?', 'Short single-stranded overhangs that can pair with matching ends', ['Blunt cuts', 'RNA primers', 'Poly(A) tails in healthy people under normal conditions as part of the pathway'], { explanation: 'Staggered cuts.' }),
  mcq('lq13-1-6', 'rdna-basics', 'Which enzyme joins the vector and insert?', 'DNA ligase', ['Restriction enzyme', 'Taq polymerase', 'Helicase'], { explanation: 'Seals the nicks.' }),
  mcq('lq13-1-7', 'rdna-basics', 'What is transformation?', 'Introducing recombinant DNA into host cells', ['Cutting DNA in the cell in the fed state at the same time', 'Joining DNA', 'Reading DNA'], { explanation: 'Slide 7.' }),
  mcq('lq13-1-8', 'rdna-basics', 'How are transformed cells selected?', 'By growing on antibiotic medium', ['By heat only', 'By light only in most cells in the liver', 'By size only'], { explanation: 'Resistance gene in vector.' }),
  order('lq13-1-9', 'rdna-basics', 'Put the cloning steps in order.', ['Cut vector and gene with same enzyme', 'Mix and ligate', 'Transform host cells', 'Select with antibiotic'], { explanation: 'Slide 7.' }),
  // ─── S2 Vectors ────────────────────────────────────────────────────
  mcq('lq13-2-1', 'vectors', 'What does a selectable marker usually confer?', 'Antibiotic resistance', ['Colour', 'Size', 'Fluorescence under normal conditions'], { explanation: 'Only cells with vector survive.' }),
  mcq('lq13-2-2', 'vectors', 'How can a gel show vector with insert?', 'Two bands of different sizes versus one for vector alone', ['One band for both', 'No bands for insert in the fed state at the same time in healthy people', 'Three bands always'], { explanation: 'E.g. 4 kb and 2 kb.' }),
  mcq('lq13-2-3', 'vectors', 'What is a gene gun?', 'Fires DNA on tiny metal particles into cells', ['A restriction enzyme in the liver in most tissues', 'A type of plasmid', 'An antibiotic'], { explanation: 'Particle gun.' }),
  mcq('lq13-2-4', 'vectors', 'What is electroporation?', 'Brief electric pulses opening pores in the membrane', ['Heat shock', 'Antibiotic selection as part of the pathway during the first step', 'Ligation'], { explanation: 'Slide 12.' }),
  mcq('lq13-2-5', 'vectors', 'How much DNA can a plasmid carry?', 'Up to about 10 kb', ['Up to about 1 million bases', 'Up to about 45 kb', 'Up to about 15 kb'], { explanation: 'Small circles.' }),
  mcq('lq13-2-6', 'vectors', 'How much can bacteriophage λ vectors carry?', 'Up to about 15 kb', ['Up to about 10 kb', 'Up to about 45 kb', 'Up to 1 Mb'], { explanation: 'Slide text.' }),
  mcq('lq13-2-7', 'vectors', 'How much can cosmids carry?', 'Up to about 45 kb', ['About 10 kb at the same time', 'About 15 kb', 'About 1 Mb'], { explanation: 'Plasmid-phage hybrids.' }),
  mcq('lq13-2-8', 'vectors', 'How much can YACs carry?', 'Up to about a million bases', ['About 10 kb', 'About 45 kb', 'About 100 bases in most tissues'], { explanation: 'Have centromere and telomeres.' }),
  mcq('lq13-2-9', 'vectors', 'What is a shuttle vector?', 'One that replicates in more than one organism', ['One that is toxic', 'One that is linear only during the first step', 'One that has no origin'], { explanation: 'E.g. bacteria and yeast.' }),
  tf({ id: 'lq13-2-10', conceptId: 'vectors', statement: 'A plasmid needs an origin of replication and unique restriction sites.', answer: true, explanation: 'Slide text.' }),
  // ─── S3 Products ───────────────────────────────────────────────────
  mcq('lq13-3-1', 'rdna-products', 'Why is cDNA used to make insulin in bacteria?', 'It has no introns, which bacteria cannot remove', ['It is shorter than RNA in healthy people under normal conditions', 'It is protein', 'It contains promoters'], { explanation: 'Slide 16–19.' }),
  mcq('lq13-3-2', 'rdna-products', 'Which host makes human insulin?', 'E. coli', ['Yeast only', 'Mouse cells', 'Plant cells'], { explanation: 'Transformed bacteria.' }),
  mcq('lq13-3-3', 'rdna-products', 'Which disease is treated with recombinant factor VIII?', 'Haemophilia A', ['Haemophilia B', 'Sickle cell disease', 'Cystic fibrosis'], { explanation: 'X-linked.' }),
  mcq('lq13-3-4', 'rdna-products', 'Why are recombinant factors safer?', 'No risk of transmitting HIV or hepatitis from donated blood', ['They are cheaper only in the cell in the fed state at the same time', 'They last longer', 'They are fresh'], { explanation: 'Slide 20.' }),
  mcq('lq13-3-5', 'rdna-products', 'Which enzyme treats cystic fibrosis by breaking down DNA?', 'DNase', ['RNase', 'Lipase', 'Amylase'], { explanation: 'Thins mucus.' }),
  mcq('lq13-3-6', 'rdna-products', 'Which recombinant product dissolves clots?', 'Tissue plasminogen activator', ['Growth hormone in most cells', 'DNase', 'PDGF'], { explanation: 'Slide 45.' }),
  mcq('lq13-3-7', 'rdna-products', 'What is the hepatitis B vaccine?', 'A recombinant vaccine', ['A live virus', 'A killed whole virus under normal conditions', 'A toxoid'], { explanation: 'Slide 46.' }),
  mcq('lq13-3-8', 'rdna-products', 'How are proteins made in milk?', 'By linking the gene to a mammary-gland promoter', ['By injecting protein in the fed state at the same time', 'By feeding enzymes', 'By heat'], { explanation: 'E.g. β-lactoglobulin promoter.' }),
  mcq('lq13-3-9', 'rdna-products', 'What did 1970s guidelines require?', 'Physical and biological containment', ['No research', 'Only animal studies in the liver in most tissues', 'Open labs'], { explanation: 'RAC 1974.' }),
  tf({ id: 'lq13-3-10', conceptId: 'rdna-products', statement: 'A malaria surface antigen made in E. coli is used in vaccine development.', answer: true, explanation: 'Slide 20.' }),
  // ─── S4 Libraries ──────────────────────────────────────────────────
  mcq('lq13-4-1', 'libraries', 'What is a DNA library?', 'A collection of cloned DNA fragments', ['A collection of proteins', 'A collection of RNAs only as part of the pathway', 'A database'], { explanation: 'Represents many genes.' }),
  mcq('lq13-4-2', 'libraries', 'What does a genomic library contain?', 'Fragments of the entire genome', ['Only expressed genes at the same time', 'Only introns', 'Only mRNA'], { explanation: 'Slide 77.' }),
  mcq('lq13-4-3', 'libraries', 'What does a cDNA library contain?', 'Copies of mRNAs present in a cell or tissue', ['The whole genome in most tissues in the cell', 'Introns', 'Proteins'], { explanation: 'Only expressed genes.' }),
  mcq('lq13-4-4', 'libraries', 'Why are cDNA clones free of introns?', 'They are made from mature mRNA', ['Introns are lost in cloning during the first step', 'Introns do not exist', 'RNase removes them'], { explanation: 'Slide 78.' }),
  mcq('lq13-4-5', 'libraries', 'What primer starts cDNA synthesis?', 'Oligo(dT)', ['Oligo(dA)', 'Random primer only', 'RNA primer'], { explanation: 'Binds the poly(A) tail.' }),
  mcq('lq13-4-6', 'libraries', 'What does reverse transcriptase make?', 'DNA from RNA', ['RNA from DNA', 'Protein from RNA', 'DNA from DNA'], { explanation: 'First strand.' }),
  mcq('lq13-4-7', 'libraries', 'What does RNase H do in cDNA synthesis?', 'Nicks the RNA, leaving fragments that act as primers', ['Joins the RNA', 'Makes the first strand in healthy people under normal conditions', 'Seals gaps'], { explanation: 'For second-strand synthesis.' }),
  mcq('lq13-4-8', 'libraries', 'Why are cDNA libraries useful for bacteria?', 'Bacteria cannot remove introns', ['Bacteria need caps', 'Bacteria need poly(A)', 'Bacteria need histones in the cell'], { explanation: 'Human proteins in bacteria.' }),
  tf({ id: 'lq13-4-9', conceptId: 'libraries', statement: 'Not all sequences are equally represented in a genomic library.', answer: true, explanation: 'Slide 80.' }),
];
