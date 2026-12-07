// Endocrinology → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['ACTH', 'adrenocorticotropic hormone'],
  ['ADH', 'antidiuretic hormone'],
  ['TSH', 'thyroid-stimulating hormone'],
  ['T3', 'triiodothyronine'],
  ['T4', 'thyroxine'],
  ['PTH', 'parathyroid hormone'],
  ['MSH', 'melanocyte-stimulating hormone'],
  ['TRH', 'thyrotropin-releasing hormone'],
  ['GH', 'growth hormone'],
  ['CRH', 'corticotropin-releasing hormone'],
  ['LH', 'luteinising hormone'],
  ['FSH', 'follicle-stimulating hormone'],
  ['GnRH', 'gonadotropin-releasing hormone'],
  ['GHRH', 'growth-hormone-releasing hormone'],
  ['SIADH', 'syndrome of inappropriate ADH secretion'],
  ['POMC', 'pro-opiomelanocortin'],
  ['IGFs', 'insulin-like growth factors'],
  ['VMA', 'vanillylmandelic acid'],
  ['BMR', 'basal metabolic rate'],
  ['CCK', 'cholecystokinin'],
  ['LDL', 'low-density lipoprotein'],
  ['IDDM', 'insulin-dependent diabetes mellitus'],
  ['NIDDM', 'non-insulin-dependent diabetes mellitus'],
  ['DI', 'diabetes insipidus'],
  ['TRF', 'thyrotropin-releasing factor'],
  ['BP', 'blood pressure'],
  ['ECF', 'extracellular fluid'],
  ['ACE', 'angiotensin-converting enzyme'],
  ['GABA', 'gamma-aminobutyric acid'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Principles of endocrinology
  '1.0': {
    hl: [0, 3],
    bold: ['autocrine', 'paracrine', 'exocrine', 'endocrine', 'hormone'],
    teach: {
      1: 'Chemical messengers are named by how far they travel:\n- An **autocrine** signal acts back on the very cell that released it.\n- A **paracrine** signal spreads through the fluid between cells to act on close neighbours, like a conversation across a table.\n- An **exocrine** secretion is not a signal to cells at all: it leaves a gland through a duct, like sweat or digestive juice.',
    },
  },
  '1.1': {
    hl: [0, 0],
    bold: ['peptide', 'steroid', 'amines'],
    teach: {
      1: '- **Peptide hormones** are chains of amino acids and make up the majority, including insulin, growth hormone and ADH. Like any protein, they are made on ribosomes, packaged into vesicles and stored until the cell is told to release them, so they can be released quickly. They dissolve in water but cannot cross cell membranes.',
      2: '- **Steroid hormones** are made from cholesterol, by the adrenal cortex, the gonads and the placenta: cortisol, aldosterone, oestrogen, progesterone and testosterone. Because they are fat-soluble, they cannot be stored in vesicles, which they would leak out of, so they are made on demand.',
      3: '- **Amines** are made from single amino acids, mainly tyrosine. They split between the other two families: the catecholamines of the adrenal medulla (adrenaline and noradrenaline) behave like peptides, dissolving in water, while the thyroid hormones T3 and T4 behave more like steroids, dissolving in fat.',
    },
  },
  '1.2': { hl: [2, 0], bold: ['water-soluble', 'fat-soluble', 'receptor', 'reservoir'] },
  '1.3': {
    hl: [2, 0],
    bold: ['negative feedback', 'parathyroid', 'insulin'],
    teach: {
      1: 'Glands are told what to do by **four kinds of input**:\n- **Minerals:** some respond directly to a mineral in the blood: the parathyroid glands sense calcium and release more parathyroid hormone when it falls.\n- **Nutrients:** some respond to nutrients: the pancreas releases insulin when blood glucose rises.\n- **Nerves:** some are driven by nerves, which is why drugs that act on nerves can change hormone secretion.\n- **Other hormones:** and many are driven by another hormone, as the thyroid is driven by TSH from the pituitary.',
    },
  },
  '1.4': { hl: [1, 0], bold: ['primary', 'secondary', 'trophic hormone'] },
  // ── Lesson 2: Hypothalamus and posterior pituitary
  '2.0': {
    hl: [0, 2],
    bold: ['supraoptic', 'paraventricular', 'releasing and inhibiting hormones', 'GnRH', 'GHRH'],
    teach: {
      1: 'It influences the pituitary in **two different ways**:\n- Some of its nerve cells, in the **supraoptic and paraventricular nuclei**, make hormones themselves, ADH and oxytocin, and send them down their own axons into the posterior pituitary.\n- Other hypothalamic neurons make **releasing and inhibiting hormones** that control the anterior pituitary.',
    },
  },
  '2.1': { hl: [1, 0], bold: ['anterior pituitary', 'adenohypophysis', 'posterior pituitary', 'neurohypophysis'] },
  '2.2': { hl: [1, 2], bold: ['oxytocin', 'positive feedback', 'myoepithelial cells'] },
  '2.3': { hl: [0, 1], bold: ['osmoreceptors', 'blood volume', 'Alcohol'] },
  '2.4': { hl: [0, 0], bold: ['diabetes insipidus', 'SIADH', 'sodium'] },
  // ── Lesson 3: Anterior pituitary
  '3.0': {
    hl: [0, 0],
    bold: ['master gland', 'trophic hormones', 'Growth hormone', 'Prolactin', 'MSH'],
    teach: {
      1: 'Four of them are **trophic hormones** that drive other endocrine glands:\n- **TSH** tells the thyroid to make T3 and T4.\n- **ACTH** tells the adrenal cortex to make cortisol.\n- The two **gonadotropins, FSH and LH,** act on the ovaries and testes, controlling both the production of eggs and sperm and the secretion of the sex hormones.',
      2: 'The other two act directly on tissues:\n- **Growth hormone** acts on nearly every cell, promoting growth and influencing metabolism, partly through growth factors it causes the liver to release.\n- **Prolactin** acts on the breast to develop it and to produce milk.\nA related hormone, MSH, acts on the pigment cells of the skin. So by understanding the anterior pituitary, you understand the hub of growth, metabolism, stress responses and reproduction.',
    },
  },
  '3.1': { hl: [0, 1], bold: ['amino acids', 'diabetogenic', 'growth plates', 'insulin-like growth factor'] },
  '3.2': { hl: [1, 0], bold: ['pulses', 'deep sleep', 'somatostatin'] },
  '3.3': { hl: [0, 1], bold: ['gigantism', 'acromegaly', 'pituitary dwarfism', 'Laron dwarfism'] },
  '3.4': { hl: [1, 1], bold: ['prolactin', 'dopamine', 'galactorrhoea'] },
  '3.5': { hl: [1, 1], bold: ['pro-opiomelanocortin', 'Addison’s disease'] },
  // ── Lesson 4: The thyroid gland
  '4.0': { hl: [1, 0], bold: ['T3', 'T4', 'parafollicular', 'calcitonin'] },
  '4.1': { hl: [1, 1], bold: ['follicles', 'colloid', 'iodide', 'thyroglobulin', 'goitre'] },
  '4.2': { hl: [0, 1], bold: ['basal metabolic rate', 'cholesterol', 'heat'] },
  '4.3': { hl: [0, 0], bold: ['ankle jerk', 'cretinism', 'β receptors'] },
  '4.4': { hl: [1, 1], bold: ['TRH', 'TSH', 'primary', 'secondary'] },
  '4.5': { hl: [0, 1], bold: ['hypothyroidism', 'myxoedema', 'hyperthyroidism', 'Graves’ disease', 'cretinism'] },
  // ── Lesson 5: The adrenal gland
  '5.0': {
    hl: [0, 1],
    bold: ['zona glomerulosa', 'zona fasciculata', 'zona reticularis', 'aldosterone', 'cortisol', 'androgens'],
    teach: {
      1: 'The cortex has **three layers**, each making a different class of steroid, and a simple memory aid runs from outside in: **“salt, sugar, sex”**.\n- The outer **zona glomerulosa** makes mineralocorticoids, mainly aldosterone, which controls salt.\n- The middle **zona fasciculata** makes glucocorticoids, mainly cortisol, which affects glucose.\n- The inner **zona reticularis** makes androgens, the weak male sex hormones that the body can convert to stronger androgens and oestrogens.',
    },
  },
  '5.1': { hl: [1, 0], bold: ['corticotropin-releasing hormone', 'ACTH', 'negative feedback', 'adrenal atrophy'] },
  '5.2': { hl: [0, 1], bold: ['gluconeogenesis', 'osteoporosis', 'collagen', 'anti-inflammatory'] },
  '5.3': { hl: [0, 1], bold: ['aldosterone', 'renin', 'angiotensin II', 'potassium'] },
  '5.4': { hl: [0, 0], bold: ['Addison’s disease', 'Cushing’s syndrome', 'moon face', 'Conn’s syndrome'] },
  '5.5': {
    hl: [0, 2],
    bold: ['catecholamines', 'fight-or-flight', 'phaeochromocytoma', 'vanillylmandelic acid'],
    teach: {
      2: 'Acting through α and β receptors, the catecholamines prepare the body for action:\n- The **heart** beats faster and more strongly.\n- **Blood vessels** in muscle and liver widen while those in the skin and gut narrow, redirecting blood to where it is needed.\n- **Fuel** is released: glycogen is broken down to glucose, fat to fatty acids, insulin release is reduced and glucagon increased, so blood sugar rises.',
    },
  },
  // ── Lesson 6: The endocrine pancreas
  '6.0': {
    hl: [0, 1],
    bold: ['islets of Langerhans'],
    teach: {
      1: 'Each islet contains several cell types, each making its own hormone:\n- **Beta (β) cells**, the most numerous, make **insulin**, which lowers blood glucose and stores fuel.\n- **Alpha (α) cells** make **glucagon**, which raises blood glucose and releases fuel.\n- **Delta (δ) cells** make **somatostatin**, which damps down the release of both.\n- **F cells** make **pancreatic polypeptide**.',
    },
  },
  '6.1': { hl: [2, 0], bold: ['preproinsulin', 'proinsulin', 'C peptide', 'half-life'] },
  '6.2': { hl: [0, 1], bold: ['glucose', 'amino acids', 'gut hormones', 'somatostatin'] },
  '6.3': { hl: [0, 0], bold: ['fed state', 'glycogen', 'triglycerides', 'potassium'] },
  '6.4': { hl: [0, 1], bold: ['ketone bodies', 'polyuria', 'type 1', 'type 2'] },
  '6.5': { hl: [1, 0], bold: ['hypoglycaemia', 'brain', 'adrenaline'] },
  '6.6': { hl: [0, 1], bold: ['glucagon', 'alpha cells', 'liver', 'ketone bodies'] },
  // ── Lesson 7: Calcium metabolism
  '7.0': { hl: [1, 1], bold: ['sodium channels', 'tetany', 'calcium'] },
  '7.1': {
    hl: [0, 0],
    bold: ['parathyroid hormone', '1,25-dihydroxycholecalciferol', 'calcitonin'],
    teach: {
      1: 'Each hormone has its own place in calcium balance:\n- **Parathyroid hormone**, from the chief cells of the parathyroid glands, is the main hormone that raises blood calcium.\n- **Vitamin D** in its active form (1,25-dihydroxycholecalciferol) also raises it, chiefly by increasing absorption from the gut.\n- **Calcitonin**, from the parafollicular cells of the thyroid, lowers it.',
    },
  },
  '7.2': {
    hl: [0, 2],
    bold: ['collagen', 'hydroxyapatite'],
    teach: {
      1: 'Bone is constantly being broken down and rebuilt, which lets it repair itself, reshape under load and act as a calcium store. **Three cells** share the work:\n- **Osteoblasts** build bone: they secrete collagen that then becomes mineralised, and their activity is reflected by the enzyme alkaline phosphatase in the blood.\n- **Osteoclasts** tear bone down: they dissolve the mineral and digest the matrix, releasing calcium.\n- **Osteocytes**, osteoblasts that have become buried in bone, line its huge internal surface and can quickly move calcium out into the blood.',
    },
  },
  '7.3': { hl: [1, 0], bold: ['7-dehydrocholesterol', '25-hydroxycholecalciferol', '1,25-dihydroxycholecalciferol', 'rickets', 'osteomalacia'] },
  '7.4': { hl: [0, 1], bold: ['parathyroid hormone', 'osteoclasts', 'tetany', 'hyperparathyroidism'] },
  '7.5': { hl: [0, 1], bold: ['calcitonin', 'osteoporosis'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
