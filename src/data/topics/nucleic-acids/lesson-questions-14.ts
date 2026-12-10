// Biochemistry → Nucleic Acids: more practice questions for lesson 14 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions14: Q[] = [
  // ─── S1 PCR ────────────────────────────────────────────────────────
  mcq('lq14-1-1', 'pcr', 'What does PCR do?', 'Makes millions of copies of a specific DNA stretch', ['Sequences whole genomes in most cells in the liver in most tissues', 'Cuts DNA', 'Makes protein'], { explanation: 'Hours.' }),
  mcq('lq14-1-2', 'pcr', 'What must be known to design primers?', 'The sequences flanking the target', ['The whole genome under normal conditions', 'The protein', 'The mRNA'], { explanation: 'Slide 48.' }),
  mcq('lq14-1-3', 'pcr', 'How long are PCR primers?', 'About 20–35 nucleotides', ['About 2–5 nucleotides', 'About 200 nucleotides', 'About 2000 nucleotides in the fed state'], { explanation: 'Two, one per strand.' }),
  mcq('lq14-1-4', 'pcr', 'Which polymerase is used?', 'Taq polymerase', ['DNA polymerase I', 'Reverse transcriptase', 'RNA polymerase'], { explanation: 'Thermostable.' }),
  mcq('lq14-1-5', 'pcr', 'Where does Taq come from?', 'Thermus aquaticus of hot springs', ['E. coli in the liver in most tissues', 'Yeast', 'Humans'], { explanation: 'Slide 50.' }),
  mcq('lq14-1-6', 'pcr', 'What temperature denatures DNA in PCR?', 'About 95 °C', ['About 50 °C', 'About 72 °C', 'About 37 °C'], { explanation: 'Strand separation.' }),
  mcq('lq14-1-7', 'pcr', 'What happens at 50–60 °C?', 'Primers anneal', ['DNA denatures as part of the pathway', 'Taq extends', 'Ligase seals'], { explanation: 'Annealing.' }),
  mcq('lq14-1-8', 'pcr', 'What happens at 72 °C?', 'Taq extends the primers', ['DNA denatures', 'Primers anneal at the same time', 'The tube cools'], { explanation: 'Extension.' }),
  mcq('lq14-1-9', 'pcr', 'How many copies after n cycles?', '2ⁿ', ['n²', '2n', 'n'], { explanation: 'Exponential.' }),
  mcq('lq14-1-10', 'pcr', 'How many cycles are usual?', '25–40', ['2–5', '100–200', '1000'], { explanation: 'Slide 53.' }),
  mcq('lq14-1-11', 'pcr', 'Which is a limitation of PCR?', 'Taq cannot proofread and contamination is amplified', ['It needs radioactivity', 'It needs large samples', 'It works only on long sequences in most tissues in the cell'], { explanation: 'Slide 55.' }),
  mcq('lq14-1-12', 'pcr', 'How does gel electrophoresis separate DNA?', 'By size, smaller fragments moving faster', ['By charge only during the first step in most cells', 'By colour', 'By sequence'], { explanation: 'Slide 58.' }),
  mcq('lq14-1-13', 'pcr', 'What stains DNA in a gel?', 'Ethidium bromide under UV', ['Iodine', 'Methylene blue only', 'Gram stain'], { explanation: 'Slide 59.' }),
  order('lq14-1-14', 'pcr', 'Put one PCR cycle in order.', ['Denaturation', 'Annealing', 'Extension'], { explanation: 'Slide 51.' }),
  // ─── S2 Genetic testing ────────────────────────────────────────────
  mcq('lq14-2-1', 'genetic-testing', 'What is the difference between testing and screening?', 'Testing targets those with symptoms or family history; screening covers populations', ['They are identical', 'Testing is for populations in the cell in the fed state at the same time in healthy people', 'Screening is for symptoms'], { explanation: 'Slide 24.' }),
  mcq('lq14-2-2', 'genetic-testing', 'Which samples allow prenatal diagnosis?', 'Cells from amniocentesis or chorionic villus sampling', ['Blood from the mother only in most cells in the liver', 'Hair', 'Saliva'], { explanation: 'Slide 26.' }),
  mcq('lq14-2-3', 'genetic-testing', 'What is a carrier?', 'A healthy person with one faulty copy of a recessive gene', ['A person with disease', 'A person with two faulty copies under normal conditions as part of the pathway', 'A person with a virus'], { explanation: 'Slide 27.' }),
  mcq('lq14-2-4', 'genetic-testing', 'What does RFLP analysis detect?', 'Loss or gain of a restriction site', ['Protein levels in the fed state at the same time', 'RNA levels', 'Cell size'], { explanation: 'Slide 28.' }),
  mcq('lq14-2-5', 'genetic-testing', 'Which enzyme site is lost in the sickle mutation?', 'DdeI', ['EcoRI', 'HindIII', 'BamHI'], { explanation: 'Slide 30.' }),
  mcq('lq14-2-6', 'genetic-testing', 'What change causes sickle cell disease?', 'Glutamate to valine at codon 6 of β-globin', ['Valine to glutamate at codon 1 in the liver', 'Glycine to alanine at codon 20', 'Loss of the β gene'], { explanation: 'A→T change.' }),
  mcq('lq14-2-7', 'genetic-testing', 'What detects the fragments in RFLP?', 'Southern blotting with a β-globin probe', ['Western blotting', 'Northern blotting as part of the pathway', 'ELISA'], { explanation: 'Slide 30.' }),
  mcq('lq14-2-8', 'genetic-testing', 'Why can tests miss mutations?', 'Many different mutations can cause the same disease', ['Mutations are always the same at the same time in healthy people', 'Tests are always complete', 'Genes are always known'], { explanation: 'E.g. BRCA1/2.' }),
  mcq('lq14-2-9', 'genetic-testing', 'What does ASO hybridisation use?', 'Short probes matching normal or mutant sequences', ['Antibodies', 'Restriction enzymes in most tissues in the cell in the fed state', 'Ligase'], { explanation: 'After PCR.' }),
  tf({ id: 'lq14-2-10', conceptId: 'genetic-testing', statement: 'Having a mutation does not always mean developing the disease.', answer: true, explanation: 'Slide 34.' }),
  // ─── S3 DNA typing ─────────────────────────────────────────────────
  mcq('lq14-3-1', 'dna-typing', 'What does DNA typing examine?', 'Highly variable regions of repeated sequences', ['Highly conserved genes during the first step in most cells', 'Protein sequences', 'RNA levels'], { explanation: 'Slide 35.' }),
  mcq('lq14-3-2', 'dna-typing', 'What are STRs?', 'Short tandem repeats of 2–4 bases', ['Long repeats', 'Restriction sites in healthy people', 'Plasmids'], { explanation: 'Microsatellites.' }),
  mcq('lq14-3-3', 'dna-typing', 'What are VNTRs?', 'Variable number tandem repeats with longer repeat units', ['Short repeats of 2–4 bases in the cell in the fed state', 'Plasmid vectors', 'Sticky ends'], { explanation: 'Minisatellites.' }),
  mcq('lq14-3-4', 'dna-typing', 'In paternity testing, whose alleles must a child’s non-maternal alleles match?', 'The father’s', ['The mother’s', 'The grandfather’s', 'A random person’s'], { explanation: 'Slide 38.' }),
  mcq('lq14-3-5', 'dna-typing', 'When is a man excluded?', 'When he shares none of the child’s paternal alleles', ['When he shares two alleles in most cells in the liver', 'When he is related', 'When he is tall'], { explanation: 'Slide 39.' }),
  mcq('lq14-3-6', 'dna-typing', 'How many matching loci give a convincing probability?', 'Five or more', ['One', 'Two', 'None under normal conditions'], { explanation: 'Slide 39.' }),
  mcq('lq14-3-7', 'dna-typing', 'Which is another use of DNA typing?', 'Forensic identification', ['Making insulin', 'Making vaccines in the fed state', 'Making proteins'], { explanation: 'Slide 40.' }),
  tf({ id: 'lq14-3-8', conceptId: 'dna-typing', statement: 'DNA typing can detect genetically modified organisms.', answer: true, explanation: 'Slide 40.' }),
  // ─── S4 Gene therapy ───────────────────────────────────────────────
  mcq('lq14-4-1', 'gene-therapy', 'What is somatic gene therapy?', 'Modifying body cells, not passed on to children', ['Modifying eggs or sperm in the liver in most tissues', 'Modifying embryos', 'Modifying viruses'], { explanation: 'Used in humans.' }),
  mcq('lq14-4-2', 'gene-therapy', 'Why is germ-line therapy not used?', 'For ethical reasons', ['It is too cheap', 'It works too well', 'It is illegal for animals only'], { explanation: 'Slide 41.' }),
  mcq('lq14-4-3', 'gene-therapy', 'What was the first successful gene therapy for?', 'ADA-deficient SCID', ['Cystic fibrosis', 'Haemophilia', 'Sickle cell disease'], { explanation: 'T cells.' }),
  mcq('lq14-4-4', 'gene-therapy', 'Which vector was used for ADA gene?', 'A retrovirus (Moloney murine leukaemia virus)', ['A plasmid as part of the pathway during the first step', 'A cosmid', 'A YAC'], { explanation: 'Slide 71.' }),
  mcq('lq14-4-5', 'gene-therapy', 'Which cells might be modified for thalassaemia?', 'Bone marrow cells', ['Skin cells', 'Neurons', 'Heart cells at the same time'], { explanation: 'Slide 42.' }),
  mcq('lq14-4-6', 'gene-therapy', 'Which limitation applies to retroviruses?', 'They insert only into dividing cells', ['They insert into any cell in most tissues', 'They carry large DNA', 'They never cause immunity'], { explanation: 'Slide 73.' }),
  mcq('lq14-4-7', 'gene-therapy', 'What can wrong insertion cause?', 'Disruption of other genes and occasionally cancer', ['Immune boost', 'Longer life', 'Better expression during the first step in most cells'], { explanation: 'Slide 43.' }),
  tf({ id: 'lq14-4-8', conceptId: 'gene-therapy', statement: 'Gene transfer into enough cells is inefficient.', answer: true, explanation: 'Slide 43.' }),
];
