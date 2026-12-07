// Nucleic Acids → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['DNA', 'deoxyribonucleic acid'],
  ['RNA', 'ribonucleic acid'],
  ['mRNA', 'messenger RNA'],
  ['tRNA', 'transfer RNA'],
  ['rRNA', 'ribosomal RNA'],
  ['AMP', 'adenosine monophosphate'],
  ['ADP', 'adenosine diphosphate'],
  ['ATP', 'adenosine triphosphate'],
  ['GMP', 'guanosine monophosphate'],
  ['GTP', 'guanosine triphosphate'],
  ['GDP', 'guanosine diphosphate'],
  ['IMP', 'inosine monophosphate'],
  ['XMP', 'xanthosine monophosphate'],
  ['CTP', 'cytidine triphosphate'],
  ['CMP', 'cytidine monophosphate'],
  ['UMP', 'uridine monophosphate'],
  ['UDP', 'uridine diphosphate'],
  ['UTP', 'uridine triphosphate'],
  ['OMP', 'orotidine monophosphate'],
  ['PRPP', '5-phosphoribosyl-1-pyrophosphate'],
  ['PPi', 'pyrophosphate'],
  ['PCR', 'polymerase chain reaction'],
  ['HGPRT', 'hypoxanthine-guanine phosphoribosyltransferase'],
  ['APRT', 'adenine phosphoribosyltransferase'],
  ['ADA', 'adenosine deaminase'],
  ['SCID', 'severe combined immunodeficiency'],
  ['ATCase', 'aspartate transcarbamoylase'],
  ['THF', 'tetrahydrofolate'],
  ['SAM', 'S-adenosylmethionine'],
  ['NAD⁺', 'nicotinamide adenine dinucleotide'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate'],
  ['FAD', 'flavin adenine dinucleotide'],
  ['CoA', 'coenzyme A'],
  ['UV', 'ultraviolet'],
  ['HIV', 'human immunodeficiency virus'],
  ['CAD', 'the multifunctional protein carbamoyl phosphate synthetase II, aspartate transcarbamoylase and dihydroorotase'],
  ['RFLP', 'restriction fragment length polymorphism'],
  ['STRs', 'short tandem repeats'],
  ['VNTRs', 'variable number tandem repeats'],
  ['CRISPR', 'clustered regularly interspaced short palindromic repeats'],
  ['YACs', 'yeast artificial chromosomes'],
  ['SSB', 'single-strand binding protein'],
  ['PCNA', 'proliferating cell nuclear antigen'],
  ['VEGF', 'vascular endothelial growth factor'],
  ['FGF', 'fibroblast growth factor'],
  ['PDGF', 'platelet-derived growth factor'],
  ['TGF', 'transforming growth factor'],
  ['HPV', 'human papillomavirus'],
  ['HTLV', 'human T-cell leukaemia virus'],
  ['NSAIDs', 'non-steroidal anti-inflammatory drugs'],
  ['ROS', 'reactive oxygen species'],
  ['GMO', 'genetically modified organism'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Nucleotides
  '1.0': { hl: [0, 1], bold: ['purines', 'pyrimidines', 'adenine', 'guanine', 'cytosine', 'thymine', 'uracil'] },
  '1.1': { hl: [0, 1], bold: ['nucleoside', 'nucleotide', 'pentose', 'phosphate'] },
  '1.2': { hl: [0, 1], bold: ['ATP', 'cyclic AMP', 'second messengers', 'coenzymes'] },
  '1.3': { hl: [0, 1], bold: ['drug target', 'rapidly dividing'] },
  // ── Lesson 2: De novo purine synthesis
  '2.0': { hl: [2, 0], bold: ['PRPP synthetase', 'committed step', 'glutamine phosphoribosyl amidotransferase', 'IMP'] },
  '2.1': { hl: [1, 0], bold: ['glycine', 'glutamine', 'aspartate', 'tetrahydrofolate'] },
  '2.2': { hl: [0, 1], bold: ['IMP dehydrogenase', 'mycophenolic acid', '6-mercaptopurine'] },
  '2.3': { hl: [0, 1], bold: ['PRPP synthetase', 'feedback', 'AMP', 'GMP'] },
  // ── Lesson 3: Purine salvage, degradation, disease
  '3.0': { hl: [0, 1], bold: ['salvage', 'APRT', 'HGPRT'] },
  '3.1': { hl: [2, 0], bold: ['xanthine oxidase', 'uric acid', 'purine nucleotide cycle'] },
  '3.2': { hl: [0, 1], bold: ['gout', 'uric acid', 'allopurinol', 'colchicine'] },
  '3.3': { hl: [0, 1], bold: ['Lesch–Nyhan syndrome', 'HGPRT', 'self-mutilation', 'adenosine deaminase'] },
  // ── Lesson 4: Pyrimidines and deoxyribonucleotides
  '4.0': {
    hl: [0, 1],
    teach: {
      1: '- **Step 1:** carbamoyl phosphate synthetase II, in the cytosol, makes carbamoyl phosphate from glutamine, bicarbonate and two ATP. (This is a different enzyme from carbamoyl phosphate synthetase I, which works in the mitochondria and makes carbamoyl phosphate for the urea cycle using free ammonia.)\n- **Step 2:** aspartate transcarbamoylase joins carbamoyl phosphate to aspartate.\n- **Step 3:** dihydroorotase closes the ring, forming dihydroorotate.',
      2: '- **Step 4:** dihydroorotate dehydrogenase, the only enzyme of the pathway located in the mitochondria, oxidises the ring to orotate.\n- **Step 5:** orotate phosphoribosyltransferase attaches the ring to ribose-phosphate from PRPP, forming orotidine monophosphate (OMP).\n- **Step 6:** OMP decarboxylase removes a carboxyl group, producing UMP, the first pyrimidine nucleotide, from which the others are made.',
    },
  },
  '4.1': { hl: [0, 1], bold: ['carbamoyl phosphate synthetase II', 'aspartate transcarbamoylase', 'CTP', 'UTP'] },
  '4.2': { hl: [1, 0], bold: ['orotic aciduria', 'orotic acid', 'uridine', 'cytidine'] },
  '4.3': { hl: [0, 1], bold: ['ribonucleotide reductase', 'thymidylate synthase', 'dTMP', 'fluorouracil', 'methotrexate'] },
  '4.4': { hl: [0, 1], bold: ['β-alanine', 'β-aminoisobutyrate', 'soluble'] },
  // ── Lesson 5: DNA and RNA structure
  '5.0': { hl: [2, 1], bold: ['double helix', 'Rosalind Franklin', 'adenine always pairs with thymine', 'Chargaff’s rules', 'antiparallel'] },
  '5.1': { hl: [0, 0], bold: ['ribose', 'uracil', 'single-stranded', 'thymine'] },
  '5.2': { hl: [0, 1], bold: ['260 nm', 'melting', 'hyperchromic', 'denaturation'] },
  '5.3': { hl: [0, 1], bold: ['B-form', 'supercoiling', 'chromatin', 'nucleosome', 'histones'] },
  // ── Lesson 6: DNA replication
  '6.0': { hl: [0, 1], bold: ['semiconservative', 'bidirectional', 'semidiscontinuous', 'origin of replication'] },
  '6.1': { hl: [1, 0], bold: ['helicase', 'primase', 'DNA polymerase III', 'Okazaki fragments', 'ligase'] },
  '6.2': { hl: [0, 1], bold: ['polymerase α', 'replication protein A', 'PCNA', 'origins'] },
  '6.3': { hl: [0, 1], bold: ['telomeres', 'telomerase', 'TTAGGG'] },
  // ── Lesson 7: DNA damage, mutation, repair
  '7.0': { hl: [0, 1], bold: ['ultraviolet light', 'thymine dimers', 'mutagens', 'deamination'] },
  '7.1': { hl: [0, 1], bold: ['mutation', 'tautomeric shift', 'point mutation', 'silent', 'frameshift'] },
  '7.2': { hl: [0, 1], bold: ['base excision repair', 'nucleotide excision repair', 'mismatch repair', 'xeroderma pigmentosum'] },
  // ── Lesson 8: RNA and transcription
  '8.0': { hl: [0, 1], bold: ['messenger RNA', 'transfer RNA', 'ribosomal RNA', 'microRNAs', '70S', '80S'] },
  '8.1': { hl: [0, 1], bold: ['RNA polymerase', 'sigma factor', 'promoter', 'rho-independent', 'rho-dependent'] },
  '8.2': { hl: [0, 1], bold: ['RNA polymerase II', 'TATA box', 'pre-mRNA', 'cap', 'poly(A) tail', 'splicing', 'rifampicin', 'α-amanitin'] },
  // ── Lesson 9: Translation and the genetic code
  '9.0': { hl: [0, 1], bold: ['aminoacyl-tRNA synthetase', 'charged', 'activated'] },
  '9.1': { hl: [0, 1], bold: ['A site', 'P site', 'E site', 'initiation', 'elongation', 'termination'] },
  '9.2': { hl: [1, 1], bold: ['codon', '64', '61', 'degenerate', 'anticodon', 'AUG'] },
  // ── Lesson 10: Gene regulation in bacteria
  '10.0': { hl: [0, 1], bold: ['constitutive', 'negative regulation', 'positive regulation', 'repressor'] },
  '10.1': { hl: [1, 0], bold: ['operon', 'promoter', 'operator', 'inducer', 'corepressor'] },
  '10.2': { hl: [0, 1], bold: ['lac operon', 'allolactose', 'repressor', 'inducible'] },
  '10.3': { hl: [0, 1], bold: ['trp operon', 'repressible', 'attenuation'] },
  // ── Lesson 11: Gene regulation in eukaryotes
  '11.0': { hl: [0, 1], bold: ['many more points', '5–10%'] },
  '11.1': { hl: [0, 0], bold: ['histones', 'acetylation', 'methylation', 'euchromatin', 'heterochromatin'] },
  '11.2': { hl: [0, 1], bold: ['enhancers', 'activator proteins', 'steroid hormones', 'transcription factors'] },
  '11.3': { hl: [0, 1], bold: ['alternative splicing', 'poly(A)', 'iron regulatory protein', 'ubiquitin'] },
  '11.4': { hl: [0, 1], bold: ['DNA microarrays', 'real-time PCR', 'cDNA'] },
  // ── Lesson 12: Genetics of cancer
  '12.0': { hl: [0, 1], bold: ['benign', 'malignant', 'carcinomas', 'sarcomas', 'metastasis'] },
  '12.1': { hl: [1, 0], bold: ['somatic mutations', 'initiation', 'promotion', 'progression', 'initiators', 'promoters'] },
  '12.2': { hl: [0, 1], bold: ['proto-oncogenes', 'oncogenes', 'tumour suppressor', 'p53', 'guardian of the genome'] },
  '12.3': { hl: [1, 0], bold: ['hallmarks of cancer', 'apoptosis', 'necrosis', 'CRISPR–Cas9'] },
  // ── Lesson 13: Recombinant DNA
  '13.0': { hl: [1, 0], bold: ['Boyer and Cohen', 'restriction enzymes', 'DNA ligase', 'vector'] },
  '13.1': { hl: [0, 1], bold: ['selectable marker', 'plasmids', 'bacteriophages', 'cosmids', 'YACs'] },
  '13.2': { hl: [0, 1], bold: ['human insulin', 'growth hormone', 'factor VIII', 'factor IX'] },
  '13.3': { hl: [0, 1], bold: ['DNA library', 'genomic library', 'cDNA library', 'reverse transcriptase'] },
  // ── Lesson 14: PCR, testing, gene therapy
  '14.0': {
    hl: [0, 1],
    teach: {
      2: 'Each cycle has **three steps**:\n1. First, the mixture is heated to about 95 °C to separate the DNA strands (**denaturation**).\n2. Then it is cooled to about 50–60 °C so that the primers can pair with the strands (**annealing**).\n3. Finally, it is warmed to 72 °C, the best temperature for Taq polymerase, which extends the primers, copying each strand (**extension**).\nEach cycle doubles the number of copies of the target, so after n cycles there are 2ⁿ copies; 25–40 cycles produce millions to billions of copies.',
    },
  },
  '14.1': { hl: [0, 1], bold: ['restriction site', 'sickle cell', 'Huntington', 'genetic testing'] },
  '14.2': { hl: [0, 1], bold: ['DNA typing', 'short tandem repeats', 'paternity', 'forensic'] },
  '14.3': { hl: [0, 1], bold: ['gene therapy', 'somatic', 'germ-line', 'ADA deficiency'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
