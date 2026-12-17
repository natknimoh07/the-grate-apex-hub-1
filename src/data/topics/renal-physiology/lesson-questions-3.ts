// Physiology → Renal Physiology: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Reabsorption and its routes ────────────────────────────────
  mcq('lq3-1-1', 'reabsorption-routes', 'How much of the filtrate is reabsorbed?', 'About 99%', ['About 50%', 'About 10%', 'About 80%'], { explanation: '180 L filtered, 1.5 L excreted.' }),
  mcq('lq3-1-2', 'reabsorption-routes', 'How does reabsorption differ from filtration?', 'It is selective', ['It is non-selective', 'It is passive only', 'It is physical'], { explanation: 'The tubule takes back what the body needs.' }),
  mcq('lq3-1-3', 'reabsorption-routes', 'What is the transcellular route?', 'Through the cells of the tubule wall', ['Between the cells', 'Through the lumen during quiet breathing', 'Through the capillary'], { explanation: 'In, across and out.' }),
  mcq('lq3-1-4', 'reabsorption-routes', 'What is the paracellular route?', 'Between cells, through the junctions', ['Through the cells', 'Through the capillary', 'Through the glomerulus in healthy adults'], { explanation: 'Limited by tight junctions.' }),
  mcq('lq3-1-5', 'reabsorption-routes', 'Where are tight junctions relatively leaky?', 'The proximal tubule', ['The collecting duct', 'The distal tubule', 'The loop ascending limb'], { explanation: 'Much water slips between cells there.' }),
  mcq('lq3-1-6', 'reabsorption-routes', 'Where does reabsorbed material go?', 'Into the peritubular capillaries or vasa recta', ['Back to the glomerulus under normal resting conditions', 'Into the bladder', 'Into the lymph only'], { explanation: 'Slide 41.' }),
  // ─── S2 Sodium ─────────────────────────────────────────────────────
  mcq('lq3-2-1', 'sodium-reabsorption', 'How much of the kidney’s energy goes on sodium transport?', 'About 80%', ['About 8%', 'About 30%', 'About 99%'], { explanation: 'Slide 44.' }),
  mcq('lq3-2-2', 'sodium-reabsorption', 'Where is the Na⁺/K⁺-ATPase?', 'On the basolateral membrane', ['On the luminal membrane', 'In the nucleus in most cases', 'In the lumen'], { explanation: 'It faces the blood.' }),
  mcq('lq3-2-3', 'sodium-reabsorption', 'What does the pump do?', 'Pumps sodium out of the cell, keeping intracellular sodium low', ['Pumps sodium into the cell', 'Pumps water', 'Pumps glucose in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 45.' }),
  mcq('lq3-2-4', 'sodium-reabsorption', 'How does sodium enter the cell at the luminal side?', 'Passively, down its electrochemical gradient', ['By primary active transport in healthy adults', 'By endocytosis', 'By paracellular diffusion only'], { explanation: 'The pump creates the downhill slope.' }),
  mcq('lq3-2-5', 'sodium-reabsorption', 'Does sodium reabsorption have a transport maximum?', 'No', ['Yes, 100 mg/min', 'Yes, 1 g/min', 'Yes, same as glucose'], { explanation: 'The pump is not saturated in normal life.' }),
  // ─── S3 Glucose, amino acids and the tubular maximum ───────────────
  mcq('lq3-3-1', 'tm', 'How are glucose and amino acids reabsorbed?', 'By secondary active transport with sodium', ['By simple diffusion', 'By primary active transport with ATP directly', 'By osmosis'], { explanation: 'Sodium’s gradient drives them.' }),
  mcq('lq3-3-2', 'tm', 'How does glucose leave the cell on the blood side?', 'By carriers that need no energy', ['By the sodium pump', 'By aquaporins during quiet breathing', 'By ATP-driven carriers'], { explanation: 'Facilitated diffusion.' }),
  mcq('lq3-3-3', 'tm', 'What is the tubular maximum (Tm)?', 'The highest rate at which a substance can be reabsorbed', ['The highest filtration rate', 'The highest urine flow', 'The highest secretion rate under normal resting conditions'], { explanation: 'It reflects the number of carriers.' }),
  mcq('lq3-3-4', 'tm', 'Why does glucose appear in the urine in uncontrolled diabetes?', 'Its carriers are saturated', ['The kidney is damaged', 'Glucose is secreted', 'Insulin blocks reabsorption'], { explanation: 'The kidney itself is normal.' }),
  mcq('lq3-3-5', 'tm', 'What is the renal threshold?', 'The plasma level at which a substance begins to spill into urine', ['The level at which filtration stops under normal resting conditions', 'The level at which secretion starts', 'The GFR'], { explanation: 'Slide 47.' }),
  mcq('lq3-3-6', 'tm', 'Does normal urine contain glucose?', 'No', ['Yes, in small amounts', 'Yes, always', 'Only in the morning'], { explanation: 'All is reclaimed in the proximal tubule.' }),
  // ─── S4 Water, chloride and urea ───────────────────────────────────
  mcq('lq3-4-1', 'passive-reabsorption', 'How does water follow solute?', 'By osmosis through aquaporins', ['By active transport', 'By secondary transport at rest', 'By pinocytosis'], { explanation: 'Obligatory water reabsorption.' }),
  mcq('lq3-4-2', 'passive-reabsorption', 'Where does obligatory water reabsorption mainly occur?', 'In the proximal tubule', ['In the collecting duct', 'In the distal tubule', 'In the bladder'], { explanation: 'Wherever solute is reabsorbed and the wall is permeable.' }),
  mcq('lq3-4-3', 'passive-reabsorption', 'Why does chloride follow sodium?', 'Electrical attraction', ['Active transport', 'A carrier for chloride only', 'Osmosis'], { explanation: 'The lumen becomes slightly negative.' }),
  mcq('lq3-4-4', 'passive-reabsorption', 'How is urea reabsorbed?', 'Passively, down its gradient as water leaves', ['By active transport', 'By secondary transport', 'It is not reabsorbed under normal resting conditions'], { explanation: 'About half is reabsorbed.' }),
  mcq('lq3-4-5', 'passive-reabsorption', 'Why is urea reabsorption useful?', 'It helps build the medullary gradient', ['It lowers blood pressure in most cases', 'It makes bile', 'It feeds the cells'], { explanation: 'Used in concentrating urine.' }),
  // ─── S5 Segment by segment ─────────────────────────────────────────
  mcq('lq3-5-1', 'regional-reabsorption', 'What fraction of sodium and water is reabsorbed in the proximal tubule?', 'About two-thirds', ['About one-tenth', 'About one-half at rest', 'About all'], { explanation: 'Plus all glucose and amino acids.' }),
  mcq('lq3-5-2', 'regional-reabsorption', 'What is the fluid leaving the proximal tubule like?', 'Reduced in volume but with the same osmolarity as plasma', ['Very concentrated', 'Very dilute', 'Free of sodium in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  mcq('lq3-5-3', 'regional-reabsorption', 'What does the descending limb allow?', 'Water out but not salt', ['Salt out but not water', 'Both out', 'Neither'], { explanation: 'No solute is reabsorbed there.' }),
  mcq('lq3-5-4', 'regional-reabsorption', 'What does the thick ascending limb do?', 'Pumps out Na⁺, K⁺ and Cl⁻ while staying watertight', ['Lets water out in the majority of normal healthy adults at rest', 'Reabsorbs glucose', 'Secretes H⁺ only'], { explanation: 'Through the Na⁺-K⁺-2Cl⁻ co-transporter.' }),
  mcq('lq3-5-5', 'regional-reabsorption', 'What proportion of filtered sodium reaches the distal tubule and collecting duct?', 'About 10%', ['About 66%', 'About 25%', 'About 99%'], { explanation: 'Where the final amount is decided.' }),
  mcq('lq3-5-6', 'regional-reabsorption', 'Which hormone increases distal sodium reabsorption?', 'Aldosterone', ['ADH', 'PTH in adults', 'ANP'], { explanation: 'ANP increases excretion.' }),
  mcq('lq3-5-7', 'regional-reabsorption', 'Which hormone increases distal calcium reabsorption?', 'Parathyroid hormone', ['Aldosterone', 'ADH', 'ANP in healthy adults'], { explanation: 'Slide 55.' }),
  // ─── S6 Tubular secretion ──────────────────────────────────────────
  mcq('lq3-6-1', 'secretion', 'What is tubular secretion?', 'Movement of substances from the capillary into the tubular fluid', ['Movement from tubule to blood in the majority of normal healthy adults at rest', 'Filtration', 'Storage'], { explanation: 'Reabsorption in reverse.' }),
  mcq('lq3-6-2', 'secretion', 'Which are secreted by the tubule?', 'H⁺, K⁺, NH₄⁺, creatinine and some drugs', ['Glucose and amino acids', 'Albumin in the majority of normal healthy adults at rest', 'Sodium only'], { explanation: 'Slide 58.' }),
  mcq('lq3-6-3', 'secretion', 'Which drug is cleared partly by secretion?', 'Penicillin', ['Insulin', 'Aspirin only', 'Digoxin only'], { explanation: 'Slide 59.' }),
  mcq('lq3-6-4', 'secretion', 'How is potassium excretion regulated?', 'By how much the distal tubule and collecting ducts secrete', ['By filtration only', 'By proximal reabsorption', 'By the loop in the majority of normal healthy adults at rest'], { explanation: 'Early reabsorption is constant.' }),
  mcq('lq3-6-5', 'secretion', 'What does aldosterone do to potassium secretion?', 'Increases it, by adding Na⁺/K⁺ pumps and apical K⁺ channels', ['Decreases it in the majority of normal healthy adults at rest', 'No effect', 'Stops it'], { explanation: 'Slide 61.' }),
  mcq('lq3-6-6', 'secretion', 'What stimulates aldosterone in this loop?', 'High plasma potassium', ['Low plasma potassium', 'High sodium in most cases', 'Low renin'], { explanation: 'Closes the loop.' }),
];
