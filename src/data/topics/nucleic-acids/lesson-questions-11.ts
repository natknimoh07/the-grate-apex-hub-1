// Biochemistry → Nucleic Acids: more practice questions for lesson 11 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions11: Q[] = [
  // ─── S1 Many control points ────────────────────────────────────────
  mcq('lq11-1-1', 'eukaryotic-control-levels', 'Do eukaryotes use operons?', 'No', ['Yes, always', 'Only in the liver', 'Only in embryos'], { explanation: 'Slide 74.' }),
  mcq('lq11-1-2', 'eukaryotic-control-levels', 'Why can transcription and translation not be coupled?', 'The nuclear membrane separates them', ['There are no ribosomes as part of the pathway', 'mRNA is too short', 'DNA is circular'], { explanation: 'Slide 62.' }),
  mcq('lq11-1-3', 'eukaryotic-control-levels', 'What fraction of genes do cells usually use?', 'About 5–10%', ['About 50%', 'About 90%', 'All of them'], { explanation: 'Slide 79.' }),
  mcq('lq11-1-4', 'eukaryotic-control-levels', 'What do Hox genes control?', 'Which body parts develop where', ['Energy metabolism at the same time', 'Blood clotting', 'Sugar transport'], { explanation: 'Master genes.' }),
  mcq('lq11-1-5', 'eukaryotic-control-levels', 'What do Hox genes encode?', 'Homeodomain regulatory proteins', ['Histones', 'Enzymes of glycolysis in most tissues', 'Ribosomal proteins'], { explanation: 'Slide 79.' }),
  tf({ id: 'lq11-1-6', conceptId: 'eukaryotic-control-levels', statement: 'Eukaryotic expression can be controlled at many points from chromatin to protein breakdown.', answer: true, explanation: 'Slide 61.' }),
  // ─── S2 Chromatin and methylation ──────────────────────────────────
  mcq('lq11-2-1', 'chromatin-epigenetics', 'What do histones generally do to genes?', 'Repress them by blocking access', ['Activate them during the first step', 'Copy them', 'Splice them'], { explanation: 'Tightly packed DNA is inaccessible.' }),
  mcq('lq11-2-2', 'chromatin-epigenetics', 'What does DNase I digest readily?', 'Active genes', ['Inactive genes covered by histones', 'RNA', 'Protein'], { explanation: 'Open chromatin.' }),
  mcq('lq11-2-3', 'chromatin-epigenetics', 'What does acetylation of histones do?', 'Loosens their grip on DNA, allowing transcription', ['Tightens their grip in healthy people under normal conditions', 'Destroys histones', 'Methylates DNA'], { explanation: 'Slide 67.' }),
  mcq('lq11-2-4', 'chromatin-epigenetics', 'What does DNA methylation at CG sequences do?', 'Switches genes off', ['Switches genes on in the cell', 'Cuts DNA', 'Copies DNA'], { explanation: 'Slide 68.' }),
  mcq('lq11-2-5', 'chromatin-epigenetics', 'Which disease follows silencing of FMR-1 by methylation?', 'Fragile X syndrome', ['Down syndrome', 'Cystic fibrosis', 'Sickle cell disease'], { explanation: 'Intellectual disability.' }),
  mcq('lq11-2-6', 'chromatin-epigenetics', 'What is euchromatin?', 'Loosely packed chromatin with active genes', ['Tightly packed chromatin in most cells in the liver', 'A type of RNA', 'A histone'], { explanation: 'Diffuse.' }),
  mcq('lq11-2-7', 'chromatin-epigenetics', 'What is heterochromatin?', 'Tightly packed chromatin with inactive genes', ['Loosely packed chromatin under normal conditions', 'A type of DNA', 'A ribosome'], { explanation: 'Condensed.' }),
  mcq('lq11-2-8', 'chromatin-epigenetics', 'What is X chromosome inactivation?', 'One X in each female cell is condensed and switched off', ['The loss of the X', 'Both X chromosomes active in the fed state at the same time', 'Doubling of the X'], { explanation: 'Equalises dosage.' }),
  tf({ id: 'lq11-2-9', conceptId: 'chromatin-epigenetics', statement: 'Phosphorylation of histones can also loosen chromatin.', answer: true, explanation: 'Slide 67.' }),
  // ─── S3 Transcription control ──────────────────────────────────────
  mcq('lq11-3-1', 'eukaryotic-control-levels', 'What is an enhancer?', 'A DNA sequence that can increase transcription from far away', ['A part of the polymerase in the liver in most tissues in the cell', 'An RNA primer', 'A histone tail'], { explanation: 'Slide 65.' }),
  mcq('lq11-3-2', 'eukaryotic-control-levels', 'How do enhancers act at a distance?', 'DNA loops to bring activators to the promoter', ['They move along RNA as part of the pathway during the first step', 'They cut DNA', 'They splice mRNA'], { explanation: 'Co-activators help.' }),
  mcq('lq11-3-3', 'eukaryotic-control-levels', 'What is combinatorial control?', 'Many shared regulators combine to control each gene precisely', ['One regulator per gene at the same time in healthy people under normal conditions', 'No regulators', 'Only one promoter'], { explanation: 'Slide 37.' }),
  mcq('lq11-3-4', 'eukaryotic-control-levels', 'How do steroid hormones act?', 'Bind receptors that bind hormone response elements in DNA', ['Bind ribosomes', 'Cut mRNA', 'Bind membrane channels only in most tissues in the cell in the fed state'], { explanation: 'Slide 80.' }),
  mcq('lq11-3-5', 'eukaryotic-control-levels', 'How do other signals alter transcription factors?', 'By phosphorylation', ['By cutting', 'By splicing', 'By dimerising only'], { explanation: 'Changes activity.' }),
  tf({ id: 'lq11-3-6', conceptId: 'eukaryotic-control-levels', statement: 'The TATA box helps decide where transcription starts.', answer: true, explanation: 'Slide 64.' }),
  // ─── S4 After transcription ────────────────────────────────────────
  mcq('lq11-4-1', 'post-transcriptional', 'What is alternative splicing?', 'Joining different combinations of exons to make different mRNAs', ['Removing all exons during the first step in most cells in the liver', 'Cutting DNA', 'Adding caps'], { explanation: 'One gene, many mRNAs.' }),
  mcq('lq11-4-2', 'post-transcriptional', 'Which gene gives calcitonin in the thyroid and a neuropeptide in nerves?', 'The calcitonin (CALC) gene', ['The insulin gene in healthy people', 'The Hox gene', 'The FMR-1 gene'], { explanation: 'Alternative processing.' }),
  mcq('lq11-4-3', 'post-transcriptional', 'How are stored egg mRNAs activated?', 'Their poly(A) tails are lengthened after fertilisation', ['Their caps are removed in the cell in the fed state at the same time', 'They are spliced', 'They are methylated'], { explanation: 'About 150 As.' }),
  mcq('lq11-4-4', 'post-transcriptional', 'What shortens mRNA life?', 'AU-rich elements and deadenylation', ['A long poly(A) tail in most cells in the liver', 'A 5′ cap', 'Histones'], { explanation: 'Slide 71.' }),
  mcq('lq11-4-5', 'post-transcriptional', 'Which RNAs are very stable?', 'tRNA and rRNA', ['mRNA', 'microRNA under normal conditions', 'pre-mRNA'], { explanation: 'Slide 71.' }),
  mcq('lq11-4-6', 'post-transcriptional', 'What happens to ferritin mRNA when iron is scarce?', 'Iron regulatory proteins block its translation', ['It is translated faster in the fed state at the same time', 'It is spliced', 'It is destroyed'], { explanation: 'Less storage.' }),
  mcq('lq11-4-7', 'post-transcriptional', 'What happens to transferrin receptor mRNA when iron is scarce?', 'It is stabilised so more receptor is made', ['It is degraded in the liver in most tissues', 'It is blocked', 'It is spliced'], { explanation: 'More uptake.' }),
  mcq('lq11-4-8', 'post-transcriptional', 'What tags proteins for destruction?', 'Ubiquitin', ['Phosphate', 'Methyl groups', 'Caps'], { explanation: 'Slide 72.' }),
  mcq('lq11-4-9', 'post-transcriptional', 'Which N-terminal amino acids give a short protein life?', 'Arginine, lysine, phenylalanine, leucine, tryptophan', ['Methionine, alanine, serine as part of the pathway during the first step', 'Glycine and valine only', 'Proline and cysteine only'], { explanation: '≤3 minutes.' }),
  tf({ id: 'lq11-4-10', conceptId: 'post-transcriptional', statement: 'About half of primary transcripts never leave the nucleus.', answer: true, explanation: 'Slide 6.' }),
  // ─── S5 Measuring expression ───────────────────────────────────────
  mcq('lq11-5-1', 'expression-measurement', 'What can DNA microarrays measure?', 'Levels of thousands of mRNAs at once', ['One protein only', 'DNA sequence only at the same time in healthy people', 'Protein folding'], { explanation: 'Expression profile.' }),
  mcq('lq11-5-2', 'expression-measurement', 'Which method is more sensitive for single genes?', 'Real-time PCR', ['Microarray', 'Gel electrophoresis', 'Western blot only'], { explanation: 'More accurate.' }),
  mcq('lq11-5-3', 'expression-measurement', 'What does reverse transcriptase make?', 'cDNA from mRNA', ['mRNA from DNA', 'Protein from mRNA', 'RNA from RNA'], { explanation: 'Slide 40.' }),
  mcq('lq11-5-4', 'expression-measurement', 'Why does cDNA lack introns?', 'It is made from mature mRNA', ['Introns are methylated in most tissues', 'Introns are too long', 'PCR removes them'], { explanation: 'Spliced already.' }),
  tf({ id: 'lq11-5-5', conceptId: 'expression-measurement', statement: 'Microarrays give only a rough measure of expression.', answer: true, explanation: 'Slide 38.' }),
];
