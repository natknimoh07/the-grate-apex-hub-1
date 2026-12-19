// Cholesterol and Bile Biosynthesis → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['CoA', 'coenzyme A'],
  ['HMG-CoA', '3-hydroxy-3-methylglutaryl-CoA'],
  ['HMGR', 'HMG-CoA reductase'],
  ['IPP', 'isopentenyl pyrophosphate'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate, the cell’s electron donor for building'],
  ['NADP⁺', 'the oxidised form of NADPH'],
  ['NADH', 'reduced nicotinamide adenine dinucleotide'],
  ['NAD⁺', 'the oxidised form of NADH'],
  ['AMP', 'adenosine monophosphate'],
  ['AMPK', 'AMP-activated protein kinase'],
  ['AMPKK', 'AMPK kinase, the enzyme that switches AMPK on'],
  ['PKA', 'protein kinase A'],
  ['PPI-1', 'phosphoprotein phosphatase inhibitor-1'],
  ['LDL', 'low-density lipoprotein'],
  ['HDL', 'high-density lipoprotein'],
  ['ACAT', 'acyl-CoA:cholesterol acyltransferase'],
  ['SSD', 'sterol-sensing domain'],
  ['PPi', 'pyrophosphate'],
  ['H₂O', 'water'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Cholesterol: structure, sites and raw materials
  '1.0': { hl: [1, 0], bold: ['cholesterol', 'mevalonate pathway', 'steroid hormones'] },
  '1.1': { hl: [0, 1], bold: ['steroid nucleus', 'cyclopentanoperhydrophenanthrene', 'benzene'] },
  '1.2': { hl: [1, 0], bold: ['hydroxyl', 'sterol', '27 carbon atoms', 'carbons 5 and 6'] },
  '1.3': { hl: [1, 0], bold: ['liver', 'intestine', 'acetyl-CoA'] },
  '1.4': { hl: [0, 0], bold: ['27', 'acetate', 'acetyl-CoA'] },
  '1.5': { hl: [0, 2], bold: ['pyruvate–malate cycle', 'citrate', 'NADPH'] },
  // ── Lesson 2: Acetyl-CoA to mevalonate
  '2.0': {
    hl: [3, 0],
    bold: ['five stages', 'carbon'],
    teach: {
      1: 'The pathway has **five stages**:\n1. In **stage 1**, three acetyl-CoA molecules are joined to make a six-carbon compound, HMG-CoA (3-hydroxy-3-methylglutaryl-CoA).\n2. In **stage 2**, HMG-CoA is reduced to mevalonate.\n3. In **stage 3**, mevalonate is converted into a five-carbon building block, isopentenyl pyrophosphate (IPP), losing one carbon as carbon dioxide; IPP is an “isoprene” unit, the basic building block of a huge family of natural compounds.',
      2: '4. In **stage 4**, six of these five-carbon isoprene units are joined to make squalene, a 30-carbon chain.\n5. In **stage 5**, squalene folds up and closes into the four rings of the steroid nucleus, and after a series of trimming steps that remove three carbons, cholesterol is formed.',
    },
  },
  '2.1': { hl: [0, 1], bold: ['acetoacetyl-CoA', 'thiolase', 'HMG-CoA'] },
  '2.2': { hl: [0, 1], bold: ['acetoacetate', 'ketone body', 'HMG-CoA reductase', 'isozyme'] },
  '2.3': { hl: [1, 0], bold: ['committed', 'rate-limiting', 'two molecules of NADPH', 'mevalonate'] },
  // ── Lesson 3: Mevalonate to cholesterol
  '3.0': { hl: [0, 1], bold: ['three steps', 'isopentenyl pyrophosphate', 'dimethylallyl pyrophosphate'] },
  '3.1': { hl: [2, 0], bold: ['leaving group', 'carbocation', 'geranyl pyrophosphate', 'farnesyl pyrophosphate', 'squalene'] },
  '3.2': { hl: [0, 1], bold: ['squalene', 'lanosterol', 'cyclase', '30 carbons'] },
  '3.3': { hl: [1, 1], bold: ['prenylation', 'farnesyl pyrophosphate', 'statins'] },
  // ── Lesson 4: Regulating cholesterol synthesis
  '4.0': { hl: [1, 1], bold: ['HMG-CoA reductase', 'ACAT', 'LDL receptors', 'HDL'] },
  '4.1': { hl: [2, 2], bold: ['VLDL', 'lipoprotein lipase', 'IDL', 'LDL receptor'] },
  '4.2': {
    hl: [0, 0],
    teach: {
      1: 'HMG-CoA reductase is controlled in **four ways**:\n1. **Feedback inhibition:** cholesterol and related products reduce the activity of the enzyme molecules already present.\n2. **Gene expression:** the cell can increase or decrease how much new enzyme it makes.\n3. **Degradation:** the cell can change how quickly existing enzyme molecules are destroyed.\n4. **Covalent modification:** adding a phosphate group to the enzyme switches it off, and removing it switches it back on.',
    },
  },
  '4.3': { hl: [0, 1], bold: ['proteasome', 'ubiquitin', 'sterol-sensing domain', 'statins'] },
  '4.4': { hl: [1, 1], bold: ['AMP-activated protein kinase', 'phosphatase', 'dephosphorylated'] },
  '4.5': { hl: [0, 1], bold: ['insulin', 'glucagon', 'adrenaline', 'cyclic AMP', 'PPI-1'] },
  // ── Lesson 5: Bile acids
  '5.0': { hl: [0, 1], bold: ['7α-hydroxylase', 'rate-limiting', 'cholic acid', 'chenodeoxycholic acid'] },
  '5.1': { hl: [0, 1], bold: ['conjugation', 'glycine', 'taurine', 'bile salts'] },
  '5.2': {
    teach: {
      0: '==Bile acids have **four important functions**:==\n1. **They remove cholesterol.** They are the body’s only significant way of getting rid of excess cholesterol. Cholesterol cannot be broken down for energy, since animal cells cannot break its rings. Instead, the liver converts it into bile acids, and those that are lost in the faeces each day carry cholesterol out of the body. This is why drugs that bind bile acids in the gut and stop them being reabsorbed lower blood cholesterol: the liver must use more cholesterol to replace them.',
      1: '2. **They keep cholesterol dissolved in the bile.** Cholesterol itself is almost insoluble in water, but together with phospholipids, bile acids form tiny particles that hold it in solution. If there is too much cholesterol for the bile acids to keep dissolved, it crystallises in the gallbladder, forming **gallstones**.',
      2: '3. **They are detergents.** In the intestine, they coat droplets of dietary fat and break them into very small droplets (**emulsification**), creating a large surface on which pancreatic lipase can work.\n4. **They help absorb fats and vitamins.** They help absorb the products of fat digestion and the fat-soluble vitamins A, D, E and K, by carrying them in **micelles** to the intestinal lining.',
    },
  },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
