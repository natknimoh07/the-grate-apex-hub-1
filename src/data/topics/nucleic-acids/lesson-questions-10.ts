// Biochemistry → Nucleic Acids: more practice questions for lesson 10 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions10: Q[] = [
  // ─── S1 Genes and their expression ─────────────────────────────────
  mcq('lq10-1-1', 'gene-regulation-basics', 'Why do liver and nerve cells differ if they have the same DNA?', 'They express different genes', ['They have different chromosomes', 'They have different DNA', 'They have different ribosomes'], { explanation: 'Gene expression.' }),
  mcq('lq10-1-2', 'gene-regulation-basics', 'What is a gene?', 'A stretch of DNA coding for a polypeptide or functional RNA', ['A whole chromosome during the first step in most cells in the liver', 'A protein', 'A ribosome'], { explanation: 'Includes rRNA and tRNA.' }),
  mcq('lq10-1-3', 'gene-regulation-basics', 'What are constitutive genes?', 'Housekeeping genes expressed all the time', ['Genes expressed only in disease in healthy people', 'Genes switched on by hormones', 'Genes found only in bacteria'], { explanation: 'E.g. actin, tubulin.' }),
  mcq('lq10-1-4', 'gene-regulation-basics', 'What are inducible genes?', 'Genes switched on in response to a signal', ['Genes always on', 'Genes always off', 'Genes switched off by a signal in the cell'], { explanation: 'Versus repressible.' }),
  mcq('lq10-1-5', 'gene-regulation-basics', 'What are repressible genes?', 'Genes switched off in response to a signal', ['Genes switched on by a signal in most cells', 'Genes that are always on', 'Genes that are mutated'], { explanation: 'Slide 32.' }),
  mcq('lq10-1-6', 'gene-regulation-basics', 'What do glucocorticoids do to tyrosine aminotransferase?', 'Raise it in liver and lower it in fat cells', ['Raise it in both under normal conditions as part of the pathway', 'Lower it in both', 'Have no effect'], { explanation: 'Same signal, different effects.' }),
  mcq('lq10-1-7', 'gene-regulation-basics', 'What is negative regulation?', 'A repressor switches the gene off', ['An activator switches it on in the fed state', 'A mutation switches it off', 'A hormone destroys it'], { explanation: 'Even when a signal removes the repressor.' }),
  mcq('lq10-1-8', 'gene-regulation-basics', 'What is positive regulation?', 'An activator protein switches the gene on', ['A repressor binds', 'A promoter is deleted in the liver in most tissues', 'A ribosome stalls'], { explanation: 'Slide 35.' }),
  mcq('lq10-1-9', 'gene-regulation-basics', 'What is the main control point in bacteria?', 'Initiation of transcription', ['Splicing', 'Translation only as part of the pathway', 'mRNA export'], { explanation: 'Slide 29.' }),
  tf({ id: 'lq10-1-10', conceptId: 'gene-regulation-basics', statement: 'Multicellular eukaryotes have about 15,000–50,000 genes.', answer: true, explanation: 'Slide 44.' }),
  // ─── S2 Operons ────────────────────────────────────────────────────
  mcq('lq10-2-1', 'operon-parts', 'What is an operon?', 'A cluster of related genes under one promoter', ['A single gene at the same time in healthy people', 'A ribosome', 'A repressor'], { explanation: 'Bacteria.' }),
  mcq('lq10-2-2', 'operon-parts', 'What is a polycistronic mRNA?', 'One mRNA coding for several proteins', ['An mRNA with many caps in most tissues', 'An mRNA without a tail', 'An mRNA with introns'], { explanation: 'Made together.' }),
  mcq('lq10-2-3', 'operon-parts', 'What is the promoter?', 'The site where RNA polymerase binds', ['The site where the repressor binds during the first step', 'The structural gene', 'The terminator'], { explanation: 'Slide text.' }),
  mcq('lq10-2-4', 'operon-parts', 'What is the operator?', 'A short sequence where a regulatory protein binds', ['The RNA polymerase', 'The promoter', 'The structural gene in healthy people under normal conditions'], { explanation: 'Between promoter and genes.' }),
  mcq('lq10-2-5', 'operon-parts', 'Where does the repressor gene usually lie?', 'Elsewhere, with its own promoter', ['Inside the operon', 'Between operator and genes in the cell', 'In the terminator'], { explanation: 'Slide 28.' }),
  mcq('lq10-2-6', 'operon-parts', 'Where are operators found?', 'Only in bacteria', ['Only in eukaryotes', 'In both', 'In viruses only'], { explanation: 'Promoters occur in both.' }),
  mcq('lq10-2-7', 'operon-parts', 'What does an inducer do?', 'Pulls the repressor off the operator', ['Keeps the repressor on in most cells in the liver', 'Binds RNA polymerase', 'Cuts the operator'], { explanation: 'Switches the operon on.' }),
  mcq('lq10-2-8', 'operon-parts', 'What does a corepressor do?', 'Keeps the repressor on the operator', ['Pulls it off', 'Binds the promoter under normal conditions', 'Binds sigma'], { explanation: 'Switches the operon off.' }),
  tf({ id: 'lq10-2-9', conceptId: 'operon-parts', statement: 'Bacterial promoters have conserved −10 and −35 regions.', answer: true, explanation: 'Bind sigma.' }),
  // ─── S3 The lac operon ─────────────────────────────────────────────
  mcq('lq10-3-1', 'lac-operon', 'What does the lac operon let E. coli use?', 'Lactose', ['Glucose only', 'Tryptophan', 'Fatty acids'], { explanation: 'When available.' }),
  mcq('lq10-3-2', 'lac-operon', 'What does lacZ encode?', 'β-galactosidase', ['Permease', 'Transacetylase', 'Repressor'], { explanation: 'Splits lactose.' }),
  mcq('lq10-3-3', 'lac-operon', 'What does lacY encode?', 'Permease', ['β-galactosidase', 'Transacetylase', 'Repressor'], { explanation: 'Brings lactose in.' }),
  mcq('lq10-3-4', 'lac-operon', 'What does lacA encode?', 'Thiogalactoside transacetylase', ['Permease', 'β-galactosidase in the liver in most tissues', 'Repressor'], { explanation: 'Slide 52.' }),
  mcq('lq10-3-5', 'lac-operon', 'What does lacI encode?', 'The Lac repressor', ['β-galactosidase as part of the pathway', 'Permease', 'RNA polymerase'], { explanation: 'The i gene.' }),
  mcq('lq10-3-6', 'lac-operon', 'What happens with no lactose?', 'The repressor binds the operator and blocks transcription', ['The repressor falls off', 'The operon is transcribed at the same time in healthy people', 'Permease is made'], { explanation: 'No need for the enzymes.' }),
  mcq('lq10-3-7', 'lac-operon', 'What is the inducer?', 'Allolactose', ['Glucose', 'Tryptophan in most tissues', 'cAMP'], { explanation: 'Made from lactose.' }),
  mcq('lq10-3-8', 'lac-operon', 'How does the inducer work?', 'It changes the repressor’s shape so it releases the operator', ['It binds RNA polymerase', 'It destroys the operator during the first step in most cells', 'It makes more repressor'], { explanation: 'Slide 58.' }),
  mcq('lq10-3-9', 'lac-operon', 'When is the operon used mainly?', 'When glucose is scarce', ['When glucose is plentiful', 'When oxygen is absent', 'When tryptophan is scarce'], { explanation: 'Positive control by glucose.' }),
  tf({ id: 'lq10-3-10', conceptId: 'lac-operon', statement: 'The lac operon is an inducible operon.', answer: true, explanation: 'Slide text.' }),
  // ─── S4 The trp operon ─────────────────────────────────────────────
  mcq('lq10-4-1', 'trp-operon', 'What does the trp operon make?', 'Enzymes for tryptophan synthesis', ['Enzymes for lactose use in healthy people', 'Enzymes for glucose use', 'Ribosomes'], { explanation: 'Biosynthesis.' }),
  mcq('lq10-4-2', 'trp-operon', 'What kind of operon is it?', 'Repressible', ['Inducible', 'Constitutive', 'Absent'], { explanation: 'Normally on.' }),
  mcq('lq10-4-3', 'trp-operon', 'What is the corepressor?', 'Tryptophan', ['Allolactose', 'Glucose', 'cAMP'], { explanation: 'Binds the repressor.' }),
  mcq('lq10-4-4', 'trp-operon', 'What happens when tryptophan is abundant?', 'The repressor binds the operator and blocks transcription', ['The repressor releases', 'The operon is switched on in the cell in the fed state at the same time', 'More enzymes are made'], { explanation: 'Slide 56.' }),
  mcq('lq10-4-5', 'trp-operon', 'What is attenuation?', 'A finer control that stops transcription early', ['A mutation', 'A type of splicing', 'A type of replication in most cells in the liver'], { explanation: 'Leader sequence.' }),
  mcq('lq10-4-6', 'trp-operon', 'Why can attenuation work in bacteria?', 'Transcription and translation are coupled', ['mRNA is capped', 'Introns are spliced', 'The nucleus controls it under normal conditions'], { explanation: 'Ribosome follows the polymerase.' }),
  mcq('lq10-4-7', 'trp-operon', 'What happens in the leader when tryptophan is plentiful?', 'The ribosome moves quickly and a terminator hairpin forms', ['The ribosome stalls', 'The repressor releases in the fed state at the same time in healthy people', 'The operon is induced'], { explanation: 'Stops transcription early.' }),
  mcq('lq10-4-8', 'trp-operon', 'What happens in the leader when tryptophan is scarce?', 'The ribosome stalls and transcription continues', ['A terminator forms in the liver in most tissues', 'The operon is shut', 'No RNA is made'], { explanation: 'Waiting for charged tRNA.' }),
  tf({ id: 'lq10-4-9', conceptId: 'trp-operon', statement: 'The leader contains two tryptophan codons.', answer: true, explanation: 'Slide text.' }),
];
