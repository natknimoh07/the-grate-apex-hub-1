// Hormones (Endocrine Biochemistry) → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['ACTH', 'adrenocorticotropic hormone'],
  ['CRF', 'corticotropin-releasing factor'],
  ['GTP', 'guanosine triphosphate'],
  ['GDP', 'guanosine diphosphate'],
  ['FSH', 'follicle-stimulating hormone'],
  ['LH', 'luteinising hormone'],
  ['TSH', 'thyroid-stimulating hormone'],
  ['TRH', 'thyrotropin-releasing hormone'],
  ['PTH', 'parathyroid hormone'],
  ['ADH', 'antidiuretic hormone'],
  ['DAG', 'diacylglycerol'],
  ['IP₃', 'inositol trisphosphate'],
  ['PIP₂', 'phosphatidylinositol bisphosphate'],
  ['LDL', 'low-density lipoprotein'],
  ['WAT', 'white adipose tissue'],
  ['BAT', 'brown adipose tissue'],
  ['ER', 'endoplasmic reticulum'],
  ['HPA', 'hypothalamic–pituitary–adrenal'],
  ['AMP', 'adenosine monophosphate'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: The endocrine system and hormones
  '1.0': { hl: [0, 2], bold: ['endocrine system', 'hormones', 'hypothalamus', 'pituitary'] },
  '1.1': { hl: [0, 2], bold: ['ductless', 'endocrine', 'leptin', 'adipose'] },
  '1.2': { hl: [0, 1], bold: ['receptors', 'target cells', 'adrenal cortex'] },
  '1.3': { hl: [0, 0], bold: ['reproduction', 'growth', 'stress', 'metabolism'] },
  // ── Lesson 2: Hormone classes and second messengers
  '2.0': {
    hl: [0, 0],
    teach: {
      1: 'Many hormones are **proteins or peptides**, chains of amino acids:\n- Some are large proteins, such as growth hormone, prolactin, insulin and parathyroid hormone.\n- Some are glycoproteins, proteins with sugar chains attached, such as FSH, LH and TSH.\n- Others are shorter polypeptides, such as oxytocin, antidiuretic hormone, calcitonin and glucagon.',
    },
  },
  '2.1': { hl: [2, 1], bold: ['membrane', 'enzymes', 'gene', 'second messenger'] },
  '2.2': {
    hl: [0, 1],
    teach: {
      1: 'The best known second messenger is **cyclic AMP (cAMP)**. Its production involves three components in the membrane:\n1. The **receptor** binds the hormone.\n2. A **G protein**, a protein that binds GTP, relays the signal: when the hormone binds, the G protein swaps GDP for GTP and becomes active, and it switches on the third component, the enzyme adenylate cyclase.\n3. **Adenylate cyclase** converts ATP into cAMP.\nThe G protein has a built-in timer: it slowly splits its GTP into GDP and phosphate, which switches it off, so the signal stops when the hormone leaves.',
    },
  },
  '2.3': { hl: [0, 2], bold: ['phospholipase C', 'diacylglycerol', 'inositol trisphosphate', 'protein kinase C', 'calcium'] },
  // ── Lesson 3: Steroid hormones
  '3.0': { hl: [0, 0], bold: ['cholesterol', 'sex hormones', 'corticosteroids', 'mineralocorticoids', 'glucocorticoids'] },
  '3.1': {
    hl: [1, 1],
    teach: {
      2: 'What happens next depends on which enzymes each zone of the cortex has:\n- The **middle zone (fasciculata)** and **inner zone (reticularis)** have the enzyme 17-hydroxylase. They add hydroxyl groups to progesterone at positions 17, 21 and 11, making **cortisol**.\n- The **outer zone (glomerulosa)** lacks 17-hydroxylase, so it cannot make cortisol. Instead, it adds hydroxyl groups at positions 21, 11 and 18, making **aldosterone**.',
    },
  },
  '3.2': { hl: [0, 1], bold: ['fat-soluble', 'receptor', 'nucleus', 'transcription'] },
  '3.3': {
    hl: [0, 0],
    teach: {
      1: '1. When cortisol levels fall, the hypothalamus releases corticotropin-releasing factor (CRF) into small blood vessels leading to the anterior pituitary.\n2. CRF stimulates the pituitary to release ACTH into the general circulation.\n3. ACTH travels to the adrenal cortex and stimulates it to make and release cortisol.',
    },
  },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
