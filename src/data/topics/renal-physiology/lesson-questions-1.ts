// Physiology → Renal Physiology: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 The urinary system ─────────────────────────────────────────
  mcq('lq1-1-1', 'urinary-system', 'What is the kidneys’ main task?', 'Keeping the composition of body fluids nearly constant', ['Storing urine', 'Digesting food in the majority of normal healthy adults at rest', 'Making bile'], { explanation: 'Water, ions, pH and waste.' }),
  mcq('lq1-1-2', 'urinary-system', 'How do the kidneys help set blood pressure?', 'By controlling water and salt loss, and so blood volume', ['By pumping blood', 'By constricting arteries directly', 'By making adrenaline in the majority of normal healthy adults at rest'], { explanation: 'Through blood volume.' }),
  mcq('lq1-1-3', 'urinary-system', 'What do the kidneys release when blood pressure or flow falls?', 'Renin', ['Erythropoietin', 'Aldosterone', 'Insulin'], { explanation: 'It starts a hormone chain that raises pressure.' }),
  mcq('lq1-1-4', 'urinary-system', 'What do the kidneys release when oxygen is low?', 'Erythropoietin', ['Renin in adults', 'ADH', 'Cortisol'], { explanation: 'It tells the marrow to make red cells.' }),
  mcq('lq1-1-5', 'urinary-system', 'What kidney step activates vitamin D?', 'The final hydroxylation', ['The first hydroxylation', 'Absorption', 'Storage'], { explanation: 'The gut needs active vitamin D to absorb calcium.' }),
  mcq('lq1-1-6', 'urinary-system', 'What is the bladder’s job?', 'Storing urine', ['Making urine', 'Filtering blood', 'Concentrating urine'], { explanation: 'The ureters transport and the urethra excretes.' }),
  // ─── S2 Gross structure ────────────────────────────────────────────
  mcq('lq1-2-1', 'kidney-structure', 'Where are the kidneys?', 'Retroperitoneal, on the posterior abdominal wall', ['Inside the peritoneum', 'In the pelvis in the majority of normal healthy adults at rest', 'In the thorax'], { explanation: 'On either side of the vertebral column.' }),
  mcq('lq1-2-2', 'kidney-structure', 'Which kidney is slightly lower?', 'The right, pushed down by the liver', ['The left, pushed down by the spleen', 'Both equal', 'The left, pushed down by the stomach'], { explanation: 'Slide 5.' }),
  mcq('lq1-2-3', 'kidney-structure', 'What is the hilum?', 'The dip on the inner side where vessels and ureter enter and leave', ['The outer capsule', 'The renal pelvis', 'A tubule segment in the majority of normal healthy adults at rest at rest'], { explanation: 'Renal artery, renal vein and ureter.' }),
  mcq('lq1-2-4', 'kidney-structure', 'Where are the filtering units?', 'The cortex', ['The medulla', 'The pelvis', 'The ureter'], { explanation: 'It looks granular.' }),
  mcq('lq1-2-5', 'kidney-structure', 'What shape are the medullary regions?', 'Cone-shaped pyramids', ['Spheres in most cases', 'Cubes', 'Cylinders'], { explanation: 'Their tips point inward.' }),
  order('lq1-2-6', 'kidney-structure', 'Put the urine collecting structures in order from the pyramid tip.', ['Minor calyx', 'Major calyx', 'Renal pelvis', 'Ureter'], { explanation: 'Slide text.' }),
  // ─── S3 Two kinds of nephron ───────────────────────────────────────
  mcq('lq1-3-1', 'nephron-types', 'What is the functional unit of the kidney?', 'The nephron', ['The pyramid', 'The calyx', 'The ureter'], { explanation: 'About a million per kidney.' }),
  mcq('lq1-3-2', 'nephron-types', 'What proportion are cortical nephrons?', 'About 85%', ['About 15%', 'About 50%', 'About 100%'], { explanation: 'Short loops.' }),
  mcq('lq1-3-3', 'nephron-types', 'What proportion are juxtamedullary nephrons?', 'About 15%', ['About 85%', 'About 50%', 'About 5%'], { explanation: 'Long loops.' }),
  mcq('lq1-3-4', 'nephron-types', 'What do juxtamedullary nephrons allow?', 'Concentrated urine', ['Filtration only', 'Secretion only at rest', 'Urine storage'], { explanation: 'Long loops build the medullary gradient.' }),
  mcq('lq1-3-5', 'nephron-types', 'Which blood supply accompanies juxtamedullary nephrons?', 'The vasa recta', ['The peritubular capillaries only', 'The arcuate arteries only', 'The portal system'], { explanation: 'Slide text.' }),
  // ─── S4 The vascular component ─────────────────────────────────────
  mcq('lq1-4-1', 'nephron-vessels', 'How many capillary beds does each nephron have in series?', 'Two', ['One', 'Three', 'None'], { explanation: 'Glomerulus and peritubular capillaries.' }),
  mcq('lq1-4-2', 'nephron-vessels', 'What drains the glomerulus?', 'The efferent arteriole', ['A venule', 'A lymph vessel', 'The afferent arteriole'], { explanation: 'An arteriole at both ends keeps pressure high.' }),
  mcq('lq1-4-3', 'nephron-vessels', 'What is the glomerulus’s function?', 'Filtration, not tissue supply', ['Reabsorption', 'Secretion', 'Concentration in healthy adults'], { explanation: 'Its walls are full of pores.' }),
  mcq('lq1-4-4', 'nephron-vessels', 'What do the peritubular capillaries do?', 'Take back reabsorbed water and solutes, and supply the tissue', ['Filter blood in the majority of normal healthy adults at rest at rest', 'Secrete hormones', 'Store urine'], { explanation: 'Low-pressure vessels.' }),
  mcq('lq1-4-5', 'nephron-vessels', 'What are the vasa recta?', 'Long hairpin capillaries running into the medulla and back', ['Branches of the ureter', 'Glomerular tufts in the majority of normal healthy adults at rest', 'Lymphatics'], { explanation: 'Beside long loops of juxtamedullary nephrons.' }),
  // ─── S5 The tubular component ──────────────────────────────────────
  order('lq1-5-1', 'nephron-tubule', 'Put the parts of the tubule in order.', ['Bowman’s capsule', 'Proximal convoluted tubule', 'Loop of Henle', 'Distal convoluted tubule', 'Collecting duct'], { explanation: 'Slide 15.' }),
  mcq('lq1-5-2', 'nephron-tubule', 'What forms the renal corpuscle?', 'Bowman’s capsule and the glomerulus', ['The loop and the vasa recta', 'The proximal tubule and capsule', 'The calyx and pelvis in healthy adults'], { explanation: 'The filtering unit.' }),
  mcq('lq1-5-3', 'nephron-tubule', 'Which segment does most of the reabsorption?', 'The proximal convoluted tubule', ['The distal tubule in most cases', 'The collecting duct', 'The loop of Henle'], { explanation: 'Water, salt and all nutrients.' }),
  mcq('lq1-5-4', 'nephron-tubule', 'What is the loop of Henle’s job?', 'Building the salty medulla', ['Filtering blood', 'Reabsorbing glucose at rest', 'Storing urine'], { explanation: 'It lets the kidney concentrate urine.' }),
  mcq('lq1-5-5', 'nephron-tubule', 'What controls the collecting duct’s final water decision?', 'ADH', ['Aldosterone', 'Insulin', 'Renin'], { explanation: 'Slide text.' }),
  // ─── S6 The juxtaglomerular apparatus ──────────────────────────────
  mcq('lq1-6-1', 'jga', 'What is the macula densa?', 'A patch of tubule cells monitoring NaCl in the fluid', ['A group of arteriole cells', 'A capillary tuft', 'A sensory nerve in the majority of normal healthy adults at rest'], { explanation: 'Part of the distal tubule.' }),
  mcq('lq1-6-2', 'jga', 'What do juxtaglomerular (granular) cells release?', 'Renin', ['Aldosterone', 'ADH', 'Erythropoietin'], { explanation: 'They are modified smooth muscle in the afferent arteriole.' }),
  mcq('lq1-6-3', 'jga', 'What triggers renin release?', 'Falling arteriolar pressure or low salt delivery to the macula densa', ['High arteriolar pressure in the majority of normal healthy adults at rest', 'High salt delivery', 'High plasma volume'], { explanation: 'Slide 20.' }),
  mcq('lq1-6-4', 'jga', 'Where is the juxtaglomerular apparatus?', 'Where the distal tubule touches the afferent arteriole', ['In the medulla', 'In the renal pelvis in the majority of normal healthy adults at rest', 'In the collecting duct'], { explanation: 'At the vascular pole.' }),
  mcq('lq1-6-5', 'jga', 'What are extraglomerular mesangial cells?', 'Cells linked by gap junctions that probably pass messages between tubule and arteriole', ['Cells that make renin', 'Cells that filter plasma', 'Cells of the ureter in the majority of normal healthy adults at rest during quiet breathing'], { explanation: 'Slide text.' }),
];
