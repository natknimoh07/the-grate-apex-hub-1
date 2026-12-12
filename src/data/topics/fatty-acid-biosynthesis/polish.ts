// Fatty Acid Biosynthesis → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['CoA', 'coenzyme A'],
  ['ACP', 'acyl carrier protein'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate, the cell’s electron donor for building'],
  ['NADP⁺', 'the oxidised form of NADPH'],
  ['NADH', 'reduced nicotinamide adenine dinucleotide'],
  ['NAD⁺', 'the oxidised form of NADH'],
  ['FAD', 'flavin adenine dinucleotide'],
  ['FADH₂', 'the reduced form of FAD'],
  ['TCA', 'tricarboxylic acid'],
  ['PPi', 'pyrophosphate'],
  ['AMP', 'adenosine monophosphate'],
  ['H₂O', 'water'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Recap: β-oxidation and enzyme names
  '1.0': { hl: [2, 1], bold: ['fatty acid', 'β-oxidation', 'acetyl-CoA'] },
  '1.1': { hl: [0, 1], bold: ['kinase', 'synthase', 'hydrolase', 'hydratase'] },
  '1.2': { hl: [1, 1], bold: ['synthetase', 'synthase', 'fatty acid synthase'] },
  '1.3': { hl: [1, 0], bold: ['hydratase', 'dehydratase'] },
  '1.4': { hl: [0, 1], bold: ['carboxylase', 'transacylase', 'reductase', 'dehydratase', 'dehydrogenase', 'thioesterase'] },
  // ── Lesson 2: The big picture
  '2.0': { hl: [0, 2], bold: ['anabolic', 'catabolic', 'fed state'] },
  '2.1': { hl: [0, 2], bold: ['malonyl-CoA', 'NADPH', 'cytosol'] },
  '2.2': {
    hl: [0, 1],
    teach: {
      1: 'Each turn has **five stages**:\n1. **Transfer:** the building blocks, an acetyl group (to start the chain) and a malonyl group (to extend it), are loaded onto the synthase enzyme.\n2. **Elongation:** the two are joined together, and the chain becomes two carbons longer.',
      2: 'The joining step leaves a keto (C=O) group in the chain, which a finished fatty acid does not have. The next three stages remove it:\n3. **Reduction** turns the keto group into an alcohol (–OH) using NADPH.\n4. **Dehydration** removes water to create a double bond.\n5. A **second reduction**, again with NADPH, removes the double bond, leaving a saturated chain.',
    },
  },
  // ── Lesson 3: Activating acetyl-CoA
  '3.0': { hl: [2, 0], bold: ['acetyl-CoA carboxylase', 'malonyl-CoA', 'insulin'] },
  '3.1': { hl: [2, 0], bold: ['biotin', 'bicarbonate', 'one ATP'] },
  '3.2': { hl: [0, 1], bold: ['carboxyl group', 'decarboxylation'] },
  // ── Lesson 4: The synthase complex
  '4.0': { hl: [0, 1], bold: ['ACP₁', 'ACP₂', 'phosphopantetheine'] },
  '4.1': {
    hl: [0, 0],
    teach: {
      1: '1. **Acetyl-CoA:ACP transacylase** transfers an acetyl group from CoA to the cysteine –SH of ACP₁. This acetyl group is the starting point, or **primer**, of the chain: its two carbons will end up at the far end of the finished fatty acid.',
      2: '2. **Malonyl-CoA:ACP transacylase** transfers a malonyl group from CoA to the –SH at the end of the phosphopantetheine arm of ACP₂. Now the acetyl and malonyl groups are held side by side, ready to be joined.',
    },
  },
  '4.2': { hl: [0, 1], bold: ['ketoacyl-ACP synthase', 'carbon dioxide', 'keto group'] },
  // ── Lesson 5: Reduce, dehydrate, reduce
  '5.0': { hl: [1, 0], bold: ['reduction', 'dehydration', 'saturated'] },
  '5.1': {
    hl: [0, 1],
    teach: {
      1: '1. **β-Ketoacyl-ACP reductase (KR)** reduces the keto group to an alcohol (–OH), using NADPH as the electron donor. The product is **D-β-hydroxybutyryl-ACP**. Note the “D”: the synthesis pathway makes the D form, whereas β-oxidation makes the L form, a sign that different enzymes are involved.',
      2: '2. **β-Hydroxyacyl-ACP dehydratase (DH)** removes a molecule of water, taking the –OH group and a hydrogen from the neighbouring carbon. This creates a double bond between the second and third carbons, in the trans configuration, giving **crotonyl-ACP** (trans-Δ²-butenoyl-ACP).',
      3: '3. **Enoyl-ACP reductase (ER)** reduces the double bond, again using NADPH, adding two hydrogen atoms to make a saturated chain: **butyryl-ACP**. In β-oxidation, the corresponding double bond was created by an FAD-linked enzyme; here, NADPH provides the electrons to remove it. Each round therefore uses **two NADPH**.',
    },
  },
  '5.2': { hl: [1, 0], bold: ['acyltransferase', 'ACP₁', 'ACP₂'] },
  '5.3': { hl: [1, 0], bold: ['palmitate', 'thioesterase', '16 carbons'] },
  '5.4': {
    hl: [2, 1],
    teach: {
      0: 'It is useful to be able to add up what is needed to make one molecule of palmitate:\n- The chain is started by **one acetyl group** (from acetyl-CoA), which provides two carbons.\n- The remaining fourteen carbons come from **seven malonyl-CoA**, two carbons each.\n- So **seven turns** of the cycle are needed: the first worked example (acetyl to butyryl, four carbons), then six more turns to reach sixteen.',
      1: '- Each turn has two reductions, and each uses one NADPH, so making palmitate uses **fourteen NADPH**.\n- Each turn also releases one carbon dioxide during condensation, so **seven carbon dioxides** are released, the same seven that were added when the malonyl-CoA was made.',
    },
  },
  // ── Lesson 6: Synthesis vs β-oxidation
  '6.0': { hl: [0, 1], bold: ['acyl-CoA dehydrogenase', 'enoyl-CoA hydratase', 'thiolase'] },
  '6.1': { hl: [2, 1], bold: ['separate machinery', 'FAD', 'NADPH'] },
  '6.2': { hl: [1, 2], bold: ['cytosol', 'mitochondria', 'NADPH', 'D-hydroxy'] },
  '6.3': { hl: [0, 1], bold: ['NADPH', 'NAD⁺', 'phosphate'] },
  '6.4': { hl: [0, 2], bold: ['partly', 'malonyl-CoA', 'NADPH'] },
  // ── Lesson 7: Beyond palmitate
  '7.0': { hl: [1, 0], bold: ['palmitate', 'elongation'] },
  '7.1': { hl: [0, 0], bold: ['endoplasmic reticulum', 'stearoyl-CoA', 'oleate'] },
  '7.2': { hl: [1, 1], bold: ['cis', 'kinked', 'unsaturated'] },
  '7.3': { hl: [1, 2], bold: ['omega-3', 'omega-6', 'essential fatty acids'] },
  '7.4': { hl: [1, 0], bold: ['mitochondrial matrix', 'enoyl-CoA reductase'] },
  '7.5': { hl: [1, 0], bold: ['stearoyl-CoA desaturase', 'sphingolipids'] },
  // ── Lesson 8: The pyruvate–malate cycle
  '8.0': { hl: [1, 1], bold: ['pyruvate–malate cycle', 'citrate shuttle', 'citrate', 'NADPH'] },
  '8.1': { hl: [1, 2], bold: ['ATP-citrate lyase', 'malate dehydrogenase', 'malic enzyme', 'pyruvate carboxylase'] },
  '8.2': {
    hl: [3, 0],
    teach: {
      1: 'In the **mitochondria**, three enzymes act:\n- **Pyruvate dehydrogenase** turns pyruvate into acetyl-CoA, releasing carbon dioxide and producing NADH.\n- **Pyruvate carboxylase** turns pyruvate into oxaloacetate, using ATP.\n- **Citrate synthase** joins acetyl-CoA and oxaloacetate to form citrate.',
      2: 'In the **cytosol**, three more enzymes act:\n- **ATP-citrate lyase** splits citrate into acetyl-CoA and oxaloacetate, using ATP.\n- **Malate dehydrogenase** turns oxaloacetate into malate, using NADH.\n- **Malic enzyme** turns malate into pyruvate, releasing carbon dioxide and making NADPH.',
    },
  },
  '8.3': { hl: [1, 1], bold: ['NADH', 'NADPH', 'malic enzyme', 'pentose phosphate pathway'] },
  '8.4': { hl: [1, 0], bold: ['compartment problem', 'NADPH', 'glucose'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
