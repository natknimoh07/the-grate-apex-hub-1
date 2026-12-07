// Renal Physiology → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['GFR', 'glomerular filtration rate'],
  ['PAH', 'para-aminohippuric acid'],
  ['NFP', 'net filtration pressure'],
  ['GBHP', 'glomerular blood hydrostatic pressure'],
  ['CHP', 'capsular hydrostatic pressure'],
  ['BCOP', 'blood colloid osmotic pressure'],
  ['PCT', 'proximal convoluted tubule'],
  ['DCT', 'distal convoluted tubule'],
  ['ACE', 'angiotensin-converting enzyme'],
  ['RPF', 'renal plasma flow'],
  ['ANP', 'atrial natriuretic peptide'],
  ['ADH', 'antidiuretic hormone'],
  ['PTH', 'parathyroid hormone'],
  ['UTI', 'urinary tract infection'],
  ['BP', 'blood pressure'],
  ['SNS', 'sympathetic nervous system'],
  ['PaCO₂', 'arterial partial pressure of carbon dioxide'],
  ['NaHCO₃', 'sodium bicarbonate'],
  ['NaOH', 'sodium hydroxide'],
  ['Na₂HPO₄', 'disodium phosphate'],
  ['NaH₂PO₄', 'monosodium phosphate'],
  ['H₂O', 'water'],
  ['mOsm', 'milliosmoles'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: The kidney and the nephron
  '1.0': {
    hl: [0, 1],
    bold: ['kidneys', 'renin', 'erythropoietin', 'vitamin D'],
    teach: {
      2: 'The kidneys are also endocrine organs, and make **three hormone-related products**:\n- When blood pressure or flow to them falls they release **renin**, which starts a hormone chain that raises pressure.\n- When the blood carries too little oxygen they release **erythropoietin**, which tells the bone marrow to make more red cells.\n- And they perform the final step that turns **vitamin D** into its active form, which the gut needs to absorb calcium.',
    },
  },
  '1.1': { bold: ['cortex', 'medulla', 'pyramids', 'hilum', 'minor calyx', 'renal pelvis'], hl: [2, 3] },
  '1.2': {
    hl: [0, 0],
    bold: ['nephron', 'cortical nephrons', 'juxtamedullary nephrons', 'vasa recta'],
    teach: {
      1: 'Nephrons are not all alike, and the difference matters. There are **two kinds**:\n- Most, about **85%**, are **cortical nephrons**: their filters lie in the outer cortex and their tubes make only a short loop that barely dips into the medulla.\n- The remaining **15%** are **juxtamedullary nephrons**, whose filters lie deep in the cortex next to the medulla and whose loops plunge far down into the pyramids.',
    },
  },
  '1.3': { bold: ['two capillary beds', 'afferent arteriole', 'glomerulus', 'efferent arteriole', 'peritubular capillaries', 'vasa recta'], hl: [2, 3] },
  '1.4': {
    hl: [0, 1],
    bold: ['Bowman’s capsule', 'renal corpuscle', 'proximal convoluted tubule', 'loop of Henle', 'distal convoluted tubule', 'collecting duct'],
    teach: {
      1: 'The filtrate travels along the tube in a fixed order:\n1. It is first caught by **Bowman’s capsule**, a double-walled cup around the glomerulus; capsule and glomerulus together form the **renal corpuscle**.\n2. It then enters the **proximal convoluted tubule**, a coiled segment in the cortex whose cells do the heavy lifting, taking back most of the water, salt and all the useful nutrients.',
      2: '3. Next comes the **loop of Henle**, a U-shaped tube that dips down into the medulla and returns: a thin descending limb going down, then thin and thick parts of the ascending limb coming back. Its job is to build the salty environment in the medulla that later lets the kidney concentrate urine.\n4. The tube then coils again in the cortex as the **distal convoluted tubule**, where hormones fine-tune what is kept.',
      3: '5. Finally, several nephrons empty into one **collecting duct**, which runs down through a pyramid, giving it its stripes, to drain into the renal pelvis. The collecting duct makes the final decision about how much water stays in the body, under the control of ADH.',
    },
  },
  '1.5': { hl: [1, 0], bold: ['macula densa', 'renin'] },
  // ── Lesson 2: Glomerular filtration
  '2.0': {
    hl: [1, 1],
    bold: ['glomerular filtration', 'tubular reabsorption', 'tubular secretion', 'fenestrations', 'basement membrane', 'podocytes', 'negative charges'],
    teach: {
      0: 'Urine is made in **three steps**:\n1. **Glomerular filtration** pushes a large volume of plasma out of the blood into the tubule.\n2. **Tubular reabsorption** takes back what the body wants to keep.\n3. **Tubular secretion** adds a few extra substances from the blood into the tubule.\nWhat remains at the end is urine.',
    },
  },
  '2.1': { hl: [2, 0], bold: ['55 mmHg', '15 mmHg', 'net filtration pressure'] },
  '2.2': { hl: [1, 0], bold: ['glomerular filtration rate', 'filtration coefficient'] },
  '2.3': { hl: [0, 1], bold: ['autoregulation', 'myogenic', 'tubuloglomerular feedback', 'macula densa'] },
  '2.4': { hl: [0, 2], bold: ['sympathetic', 'renin', 'angiotensin II', 'angiotensin-converting enzyme', 'aldosterone'] },
  // ── Lesson 3: Tubular reabsorption and secretion
  '3.0': { hl: [0, 3], bold: ['selective', 'transcellular route', 'paracellular route'] },
  '3.1': { hl: [0, 0], bold: ['sodium–potassium pump', 'basolateral', '80%'] },
  '3.2': { hl: [0, 1], bold: ['tubular maximum', 'diabetes mellitus', 'sodium'] },
  '3.3': { hl: [1, 0], bold: ['obligatory', 'osmosis', 'urea'] },
  '3.4': { hl: [0, 1], bold: ['proximal convoluted tubule', 'loop of Henle', 'distal tubule', 'aldosterone', 'ADH'] },
  '3.5': { hl: [0, 1], bold: ['secretion', 'potassium', 'hydrogen ions'] },
  // ── Lesson 4: Concentrating the urine
  '4.0': { hl: [1, 2], bold: ['countercurrent', 'countercurrent multiplier', '300 mOsm'] },
  '4.1': { hl: [0, 0], bold: ['descending limb', 'thick ascending limb', 'urea'] },
  '4.2': { hl: [0, 2], bold: ['vasa recta', 'countercurrent exchange'] },
  '4.3': { hl: [0, 0], bold: ['ADH', 'principal cells', 'diabetes insipidus', 'osmoreceptors'] },
  '4.4': { hl: [0, 1], bold: ['diuretic', 'osmotic diuresis', 'furosemide', 'alcohol'] },
  // ── Lesson 5: Renal clearance and urine
  '5.0': { hl: [2, 0], bold: ['clearance'] },
  '5.1': { hl: [0, 2], bold: ['inulin', 'creatinine', '125 mL/min'] },
  '5.2': { hl: [0, 1], bold: ['PAH', 'haematocrit', 'renal plasma flow'] },
  '5.3': {
    hl: [0, 0],
    bold: ['95%', 'urea', 'specific gravity'],
    teach: {
      3: 'Abnormal findings point to disease:\n- **glucose** suggests diabetes mellitus\n- **protein** suggests a damaged filtration barrier\n- **blood or pus** suggests bleeding or infection\n- **bile pigments** suggest liver or bile duct disease\nCloudiness may come from cells, crystals, bacteria or mucus, and is a common sign of urinary infection.',
    },
  },
  // ── Lesson 6: Micturition
  '6.0': { hl: [0, 1], bold: ['micturition', 'transitional epithelium', 'detrusor', 'internal sphincter', 'external sphincter'] },
  '6.1': { hl: [0, 0], bold: ['hypogastric nerve', 'pelvic nerves', 'Onuf’s nucleus', 'sympathetic', 'parasympathetic', 'somatic'] },
  '6.2': { hl: [2, 1], bold: ['stretch receptors', 'storage centre', 'continence'] },
  '6.3': { hl: [2, 2], bold: ['periaqueductal grey', 'pontine micturition centre', 'positive feedback', '500 mL'] },
  // ── Lesson 7: Acid–base balance
  '7.0': { hl: [0, 2], bold: ['pH', 'Volatile acid', 'Non-volatile acids', 'chemical buffers'] },
  '7.1': { hl: [0, 0], bold: ['buffer', 'bicarbonate buffer', 'phosphate buffer', 'carbonic anhydrase', 'chloride shift'] },
  '7.2': { hl: [0, 0], bold: ['carbon dioxide', 'chemoreceptors'] },
  '7.3': { hl: [0, 0], bold: ['bicarbonate', 'intercalated cells', 'ammonium', 'glutamine'] },
  '7.4': {
    hl: [2, 2],
    bold: ['acidosis', 'alkalosis', 'compensate'],
    teach: {
      1: 'The four disorders each have their own causes:\n- **Respiratory acidosis** is caused by under-breathing, which lets carbon dioxide build up, as in lung disease, weakness of the breathing muscles or drugs that depress breathing.\n- **Respiratory alkalosis** is caused by over-breathing, most often from anxiety, which blows off carbon dioxide.\n- **Metabolic acidosis** results from too much acid, as in diabetic ketoacidosis or lactic acid from lack of oxygen, from kidneys that cannot excrete acid, or from losing bicarbonate, as in diarrhoea.\n- **Metabolic alkalosis** results from losing acid, as in repeated vomiting of stomach contents, or from gaining base.',
    },
  },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
