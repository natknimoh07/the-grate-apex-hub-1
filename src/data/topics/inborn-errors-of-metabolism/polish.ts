// Inborn Errors of Metabolism → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['PKU', 'phenylketonuria'],
  ['CoA', 'coenzyme A'],
  ['CFTR', 'cystic fibrosis transmembrane conductance regulator'],
  ['G6PD', 'glucose-6-phosphate dehydrogenase'],
  ['GALT', 'galactose-1-phosphate uridyl transferase'],
  ['UDP', 'uridine diphosphate'],
  ['GM2', 'a ganglioside, a complex lipid of nerve-cell membranes'],
  ['ADA', 'adenosine deaminase'],
  ['SCID', 'severe combined immunodeficiency'],
  ['TSH', 'thyroid-stimulating hormone'],
  ['ACTH', 'adrenocorticotropic hormone'],
  ['CAH', 'congenital adrenal hyperplasia'],
  ['PAH', 'phenylalanine hydroxylase'],
  ['HbA', 'adult haemoglobin'],
  ['HbH', 'haemoglobin H'],
  ['LDL', 'low-density lipoprotein'],
  ['IEM', 'inborn error of metabolism'],
  ['MMA', 'methylmalonic aciduria'],
  ['ER', 'endoplasmic reticulum'],
  ['ENaC', 'epithelial sodium channel'],
  ['DNA', 'deoxyribonucleic acid'],
  ['RNA', 'ribonucleic acid'],
  ['ATP', 'adenosine triphosphate'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: What inborn errors are
  '1.0': { hl: [1, 0], bold: ['inborn error of metabolism', 'Archibald Garrod', 'enzyme'] },
  '1.1': { hl: [1, 1], bold: ['phenylketonuria', 'gout', 'trigger'] },
  '1.2': {
    hl: [0, 0],
    teach: {
      1: '1. **First**, the substrate of the missing enzyme accumulates, along with substances further upstream, and in high concentrations they may be toxic.\n2. **Second**, less of the product is formed, so the body is deficient in it.\n3. **Third**, the accumulating substrate may be diverted into alternative pathways that are normally minor, producing abnormal metabolites that may be harmful or appear in the urine, which can help diagnosis.',
    },
  },
  '1.3': { hl: [0, 1], bold: ['remote product', 'feedback', 'final product'] },
  // ── Lesson 2: Detection and newborn screening
  '2.0': { hl: [0, 0], bold: ['chromatography', 'urine', 'blood', 'enzyme'] },
  '2.1': { hl: [0, 0], bold: ['amniotic fluid', 'cultured', 'chorionic villus'] },
  '2.2': {
    hl: [0, 1],
    teach: {
      1: '- The disease should not yet be obvious at the time of testing, otherwise screening would add nothing, and it should be common enough to justify testing every baby.\n- It should be treatable, or early treatment should clearly improve the outcome; there is little point in finding a disease early if nothing can be done.',
      2: '- The results must be available in time to start treatment before permanent damage occurs.\n- The test must be simple, cheap and reliable, so that it can be done on large numbers of babies with few false results.\nPKU is the classic example: a simple blood test can detect it in the first days of life, and a special diet started early prevents brain damage.',
    },
  },
  '2.3': { hl: [0, 1], bold: ['heel', 'congenital hypothyroidism', 'phenylketonuria'] },
  // ── Lesson 3: Suspecting, investigating, managing
  '3.0': { hl: [0, 1], bold: ['persistent vomiting', 'hypoglycaemia', 'acidosis', 'hyperammonaemia'] },
  '3.1': { hl: [0, 1], bold: ['intellectual disability', 'long-term damage'] },
  '3.2': { hl: [0, 0], bold: ['full blood count', 'electrolytes', 'blood gases', 'lipid profile'] },
  '3.3': { hl: [0, 0], bold: ['amino acids', 'orotic acid', 'organic acids', 'enzyme'] },
  '3.4': {
    hl: [0, 1],
    teach: {
      1: '**Reduce the substrate.** Since the substrate builds up before the block, one strategy is to reduce the amount entering the pathway, by limiting the diet.\n- In PKU, a diet low in phenylalanine, providing just enough for growth, keeps its level down and prevents brain damage.\n- In galactosaemia, galactose (and so milk sugar) is removed from the diet.',
      2: '**Supply the product.** Since the product after the block is lacking, another strategy is to supply it. In congenital adrenal hyperplasia due to a defect of the 21-hydroxylase (CYP21A), cortisol is given; this replaces the missing hormone and also restores the feedback that suppresses ACTH.\n**Remove the accumulated substance.** A third strategy is to remove the accumulated substance, for example by drugs or dialysis that remove ammonia in urea cycle disorders.',
    },
  },
  // ── Lesson 4: Enzyme defects
  '4.0': { hl: [0, 1], bold: ['phenylalanine hydroxylase', 'Tay-Sachs', 'adenosine deaminase', 'hexosaminidase A'] },
  '4.1': { hl: [2, 2], bold: ['phenylalanine', 'tyrosine', 'autosomal recessive', 'one in ten thousand'] },
  '4.2': { hl: [1, 0], bold: ['galactose', 'lactose', 'galactose-1-phosphate', 'cataract'] },
  '4.3': { hl: [1, 0], bold: ['methylmalonyl-CoA', 'succinyl-CoA', 'vitamin B₁₂', 'mutase'] },
  '4.4': { hl: [1, 0], bold: ['lysosomes', 'ganglioside', 'hexosaminidase A', 'HEXA'] },
  '4.5': { hl: [1, 2], bold: ['adenosine deaminase', 'deoxyadenosine', 'dATP', 'lymphocyte'] },
  // ── Lesson 5: Transport protein defects
  '5.0': { hl: [0, 1], bold: ['transport', 'haemoglobin', 'cystic fibrosis'] },
  '5.1': { hl: [0, 1], bold: ['two α chains and two β chains', 'chromosome 16', 'four α genes'] },
  '5.2': { hl: [1, 1], bold: ['CFTR', 'chloride', 'sodium', 'sweat'] },
  '5.3': { hl: [1, 0], bold: ['cystine', 'cystinosin', 'lysosomes', 'photophobia'] },
  '5.4': { hl: [0, 1], bold: ['copper', 'ATP7A', 'Menkes'] },
  // ── Lesson 6: Structural, homeostatic and signalling defects
  '6.0': { hl: [0, 1], bold: ['type I collagen', 'spectrin'] },
  '6.1': { hl: [1, 0], bold: ['osteogenesis imperfecta', 'triple helix', 'glycine', 'COL1A1', 'sclerae'] },
  '6.2': { hl: [1, 0], bold: ['peroxisomes', 'very-long-chain fatty acids', 'Zellweger'] },
  '6.3': { hl: [0, 0], bold: ['complement', 'haemostasis', 'α1-antitrypsin'] },
  '6.4': { hl: [1, 0], bold: ['factor VIII', 'X-linked recessive', 'fibrin'] },
  '6.5': { hl: [1, 0], bold: ['tumour suppressor', 'rhodopsin', 'LDL receptor', 'resistance'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
