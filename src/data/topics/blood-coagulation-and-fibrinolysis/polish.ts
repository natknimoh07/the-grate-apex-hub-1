// Blood Coagulation and Fibrinolysis → easier reading (owner, 2026-12-07). The engine and the rules
// are in src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching
// paragraph, sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['TPA', 'tissue plasminogen activator'],
  ['EDTA', 'ethylenediaminetetraacetic acid'],
  ['ADP', 'adenosine diphosphate'],
  ['ATP', 'adenosine triphosphate'],
  ['COX-1', 'cyclooxygenase-1'],
  ['HMW', 'high-molecular-weight'],
  ['FDPs', 'fibrin degradation products'],
  ['PDGF', 'platelet-derived growth factor'],
  ['vWF', 'von Willebrand factor'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: The clotting cascade
  '1.0': { hl: [1, 2], bold: ['inactive', 'serine proteases', 'cascade', 'amplified'] },
  '1.1': { hl: [0, 0], bold: ['haemostasis', 'platelets', 'fibrin'] },
  '1.2': {
    hl: [0, 0],
    teach: {
      1: '**The intrinsic pathway** is triggered when blood touches an abnormal surface, such as collagen exposed by damage.\n1. Factor XII (Hageman factor) is activated on the surface, helped by kallikrein and kininogen.\n2. Factor XIIa activates factor XI, which activates factor IX (Christmas factor).\n3. Factor IXa then activates factor X, but only effectively when it forms a complex with its partner, factor VIIIa, on a phospholipid surface in the presence of calcium.\nFactor VIII speeds this step about a thousand-fold, which is why its absence (haemophilia A) causes such severe bleeding.',
      2: '**The extrinsic pathway** is triggered by tissue damage.\n1. Damaged tissue exposes tissue factor (factor III), which binds factor VII and activates it.\n2. The tissue factor–VIIa complex then activates factor X directly.\nThis route is short and fast, and it is the main way clotting is started in the body.',
      3: '**The common pathway:** both pathways lead to activated factor X.\n1. Factor Xa, with its partner factor Va, converts prothrombin (factor II) into thrombin.\n2. Thrombin cuts fibrinogen (factor I) into fibrin, which forms the clot.\n3. Finally, factor XIIIa cross-links the fibrin, making the clot strong.\nNot every factor is an enzyme: factors V and VIII and tissue factor are helper proteins (cofactors) that speed up the enzymes.',
    },
  },
  '1.3': { hl: [0, 0], bold: ['factor XII', 'glass', 'kaolin', 'prekallikrein', 'kininogen'] },
  '1.4': {
    hl: [0, 0],
    teach: {
      1: '- Factor I is **fibrinogen**, the protein that becomes fibrin.\n- Factor II is **prothrombin**, the precursor of the enzyme thrombin.\n- Factor III is **tissue factor**, which starts the extrinsic pathway.\n- Factor IV is simply **calcium**.\n- Factors V (proaccelerin) and VIII (antihaemophilic factor) are **cofactors**.\n- Factors VII, IX (Christmas factor), X (Stuart–Prower factor), XI and XII (Hageman factor) are **serine proteases**.\n- Factor XIII (fibrin-stabilising factor) is a **transglutaminase** that cross-links fibrin.\n- There is no factor VI; that number turned out to be activated factor V.',
    },
  },
  // ── Lesson 2: Platelets, fibrinogen and fibrin
  '2.0': { hl: [2, 1], bold: ['megakaryocytes', 'dense granules', 'alpha granules', 'collagen', 'von Willebrand factor'] },
  '2.1': { hl: [1, 2], bold: ['six chains', 'thrombin', 'four specific peptide bonds'] },
  '2.2': { hl: [1, 0], bold: ['fibrinopeptides', 'fibrin monomer', 'negative charge', 'aspartate', 'glutamate'] },
  '2.3': { hl: [1, 0], bold: ['factor XIII', 'transglutaminase', 'covalent'] },
  // ── Lesson 3: Prothrombin, vitamin K and bleeding disorders
  '3.0': { hl: [0, 0], bold: ['prothrombin', 'serine protease', 'arginine'] },
  '3.1': { hl: [1, 0], bold: ['calcium', 'phospholipid', 'citrate', 'oxalate', 'EDTA'] },
  '3.2': { hl: [0, 0], bold: ['γ-carboxyglutamate', 'vitamin K', 'warfarin', 'dicoumarol'] },
  '3.3': { hl: [0, 0], bold: ['vitamin K', 'fat-soluble', 'obstructive jaundice', 'newborn'] },
  '3.4': {
    hl: [0, 1],
    teach: {
      1: '- **Haemophilia A**, the commonest, accounting for over **80%** of cases, is caused by a faulty factor VIII.\n- **Haemophilia B** (Christmas disease), about **15%**, is caused by lack of factor IX.\nSince both factors act together to activate factor X in the intrinsic pathway, both diseases have similar effects. Rarer conditions include haemophilia C, lack of factor XI, and congenital parahaemophilia, lack of factor V.',
    },
  },
  '3.5': { hl: [0, 1], bold: ['glycoprotein', 'von Willebrand disease', 'kallikreins', 'bradykinin'] },
  // ── Lesson 4: Controlling clotting
  '4.0': { hl: [0, 0], bold: ['thrombin', 'inhibitors', 'dilutes'] },
  '4.1': { hl: [0, 0], bold: ['antithrombin III', 'heparin', 'irreversible'] },
  '4.2': { hl: [0, 2], bold: ['fibrinolysis', 'plasmin', 'plasminogen', 'tissue plasminogen activator', 'fibrin degradation products'] },
  '4.3': { hl: [1, 0], bold: ['aspirin', 'thromboxane A₂', 'acetyl group', 'streptokinase', 'urokinase'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
