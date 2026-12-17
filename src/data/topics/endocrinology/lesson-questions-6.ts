// Physiology → Endocrinology: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/endocrinology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 The islets of Langerhans ───────────────────────────────────
  mcq('lq6-1-1', 'islets', 'Which cells make insulin?', 'Beta cells', ['Alpha cells', 'Delta cells', 'F cells'], { explanation: 'The most numerous.' }),
  mcq('lq6-1-2', 'islets', 'Which cells make glucagon?', 'Alpha cells', ['Beta cells', 'Delta cells', 'F cells'], { explanation: 'It raises blood glucose.' }),
  mcq('lq6-1-3', 'islets', 'Which cells make somatostatin?', 'Delta cells', ['Alpha cells', 'Beta cells', 'F cells'], { explanation: 'It damps both hormones.' }),
  mcq('lq6-1-4', 'islets', 'Which cells make pancreatic polypeptide?', 'F cells', ['Alpha cells', 'Beta cells', 'Delta cells'], { explanation: 'Slide 2.' }),
  mcq('lq6-1-5', 'islets', 'About how many islets are in the pancreas?', 'About a million', ['About a hundred', 'About a thousand', 'About a billion'], { explanation: 'Scattered through it.' }),
  mcq('lq6-1-6', 'islets', 'Which nerves supply the islets?', 'Parasympathetic, sympathetic and peptidergic', ['Somatic motor only', 'Sensory only in the majority of normal healthy adults at rest', 'None'], { explanation: 'They adjust output.' }),
  // ─── S2 Insulin: structure and fate ────────────────────────────────
  mcq('lq6-2-1', 'insulin-synthesis', 'What is insulin made of?', 'Two chains, A and B, linked by disulphide bridges', ['A single chain', 'Three chains', 'A steroid ring in the majority of normal healthy adults at rest'], { explanation: 'Slide 3.' }),
  mcq('lq6-2-2', 'insulin-synthesis', 'What is the order of insulin’s synthesis?', 'Preproinsulin → proinsulin → insulin + C peptide', ['Insulin → proinsulin → preproinsulin in most cases', 'Proinsulin → preproinsulin → insulin', 'C peptide → insulin → proinsulin'], { explanation: 'The C peptide is cut out.' }),
  mcq('lq6-2-3', 'insulin-synthesis', 'Why is C peptide measured?', 'It shows how much insulin the person’s own pancreas makes', ['It shows blood glucose', 'It shows insulin injected in the majority of normal healthy adults at rest', 'It shows glucagon'], { explanation: 'It is absent from injected insulin.' }),
  mcq('lq6-2-4', 'insulin-synthesis', 'What is insulin’s half-life?', 'About 5–8 minutes', ['About 5–8 hours', 'About 5–8 days', 'About 5–8 seconds'], { explanation: 'Levels follow glucose closely.' }),
  mcq('lq6-2-5', 'insulin-synthesis', 'Where is insulin mostly broken down?', 'The liver and kidneys', ['The spleen', 'The brain', 'The pancreas in adults'], { explanation: 'By breaking disulphide bridges.' }),
  // ─── S3 Control of insulin secretion ───────────────────────────────
  mcq('lq6-3-1', 'insulin-secretion', 'What is the strongest signal for insulin release?', 'A rise in blood glucose', ['A rise in blood potassium', 'A fall in blood glucose', 'High cortisol'], { explanation: 'Beta cells take it up and metabolise it.' }),
  mcq('lq6-3-2', 'insulin-secretion', 'Why does oral glucose release more insulin than the same glucose by vein?', 'Gut hormones stimulate insulin release', ['Oral glucose is faster in healthy adults', 'The liver adds insulin', 'The brain stimulates it'], { explanation: 'Gastric inhibitory polypeptide, secretin and CCK.' }),
  mcq('lq6-3-3', 'insulin-secretion', 'Which nerve stimulates insulin during digestion?', 'The vagus', ['The phrenic', 'The trigeminal', 'The sympathetic chain'], { explanation: 'Slide text.' }),
  mcq('lq6-3-4', 'insulin-secretion', 'What inhibits insulin release?', 'Somatostatin and sympathetic α stimulation', ['Amino acids', 'Gut hormones under normal resting conditions', 'Vagal stimulation'], { explanation: 'It keeps glucose available during stress.' }),
  mcq('lq6-3-5', 'insulin-secretion', 'Why do thiazide diuretics raise blood glucose?', 'They cause potassium depletion, which reduces insulin release', ['They destroy beta cells', 'They block insulin receptors', 'They raise glucagon in the majority of normal healthy adults at rest'], { explanation: 'Slide 10.' }),
  mcq('lq6-3-6', 'insulin-secretion', 'How do sulphonylurea drugs work?', 'By stimulating beta cells to release insulin', ['By blocking glucose absorption in healthy adults', 'By raising insulin receptors', 'By replacing insulin'], { explanation: 'Used in type 2 diabetes.' }),
  // ─── S4 What insulin does ──────────────────────────────────────────
  mcq('lq6-4-1', 'insulin-actions', 'What is insulin the hormone of?', 'The fed state', ['Fasting', 'Stress at rest', 'Sleep'], { explanation: 'It tells the body to store food.' }),
  mcq('lq6-4-2', 'insulin-actions', 'What does insulin do to glucose in muscle and fat?', 'Increases uptake', ['Decreases uptake', 'Blocks use', 'Releases it'], { explanation: 'Slide 6.' }),
  mcq('lq6-4-3', 'insulin-actions', 'What does insulin do to the liver’s glycogen?', 'Promotes storage and stops breakdown', ['Promotes breakdown', 'Stops storage', 'No effect under normal resting conditions'], { explanation: 'It also stops gluconeogenesis.' }),
  mcq('lq6-4-4', 'insulin-actions', 'What does insulin do to fat?', 'Promotes storage as triglyceride and stops breakdown', ['Promotes lipolysis in the majority of normal healthy adults at rest', 'Promotes ketones', 'No effect'], { explanation: 'Slide text.' }),
  mcq('lq6-4-5', 'insulin-actions', 'What does insulin do to protein?', 'Promotes synthesis and reduces breakdown', ['Promotes breakdown', 'No effect under normal resting conditions', 'Promotes gluconeogenesis'], { explanation: 'Net storage of all fuels.' }),
  mcq('lq6-4-6', 'insulin-actions', 'How does insulin lower blood potassium?', 'By stimulating the Na⁺/K⁺ pump to move potassium into cells', ['By increasing urinary loss', 'By inhibiting the pump', 'By binding potassium in the majority of normal healthy adults at rest'], { explanation: 'Used in emergencies.' }),
  // ─── S5 Diabetes mellitus ──────────────────────────────────────────
  mcq('lq6-5-1', 'diabetes', 'What is diabetes mellitus?', 'A lack of insulin action', ['Excess insulin action at rest', 'Excess ADH', 'Lack of ADH'], { explanation: 'Insulin absent or tissues unresponsive.' }),
  mcq('lq6-5-2', 'diabetes', 'What are ketone bodies in diabetes?', 'Acids made by the liver from broken-down fat', ['Sugars', 'Proteins in the majority of normal healthy adults at rest', 'Hormones'], { explanation: 'They make the blood acidic.' }),
  mcq('lq6-5-3', 'diabetes', 'What is Kussmaul breathing?', 'Deep, rapid breathing to blow off acid', ['Slow breathing', 'Shallow breathing', 'Periodic breathing during quiet breathing'], { explanation: 'A response to ketoacidosis.' }),
  mcq('lq6-5-4', 'diabetes', 'Why does glucose appear in the urine?', 'Blood glucose exceeds the tubular maximum', ['The kidney secretes glucose in healthy adults', 'Insulin blocks reabsorption', 'The bladder produces it'], { explanation: 'It carries water with it.' }),
  mcq('lq6-5-5', 'diabetes', 'What are polyuria, polydipsia and polyphagia?', 'Excess urine, thirst and hunger', ['Excess sleep, sweat and pain', 'Low urine, thirst and appetite at rest', 'Excess urine, cold and thirst'], { explanation: 'Classic diabetic symptoms.' }),
  mcq('lq6-5-6', 'diabetes', 'What happens in type 1 diabetes?', 'Beta cells are destroyed, so there is no insulin', ['Tissues respond poorly to insulin', 'Insulin is excess', 'Glucagon is absent under normal resting conditions'], { explanation: 'Ketoacidosis develops.' }),
  mcq('lq6-5-7', 'diabetes', 'What happens in type 2 diabetes?', 'Insulin is present but tissues respond poorly', ['No insulin is made under normal resting conditions', 'Glucagon is absent', 'Ketosis is severe'], { explanation: 'Receptors are reduced.' }),
  mcq('lq6-5-8', 'diabetes', 'Why is ketosis uncommon in type 2 diabetes?', 'A little insulin action remains', ['No fat breakdown occurs', 'Glucagon is absent in most cases', 'Ketones are excreted'], { explanation: 'Slide text.' }),
  // ─── S6 Too much insulin ───────────────────────────────────────────
  mcq('lq6-6-1', 'hypoglycaemia', 'What does too much insulin cause?', 'Hypoglycaemia', ['Hyperglycaemia', 'Ketoacidosis', 'Hyperkalaemia'], { explanation: 'Glucose enters cells too quickly.' }),
  mcq('lq6-6-2', 'hypoglycaemia', 'What are the common causes?', 'An overdose of insulin or diabetes medicines, or an insulinoma', ['Fasting', 'A high carbohydrate meal', 'Exercise only in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide text.' }),
  mcq('lq6-6-3', 'hypoglycaemia', 'Why is the brain most at risk?', 'It depends almost entirely on glucose and cannot store it', ['It stores glucose in the majority of normal healthy adults at rest', 'It uses only fat', 'It has no blood supply'], { explanation: 'Confusion, seizures and coma follow.' }),
  mcq('lq6-6-4', 'hypoglycaemia', 'What causes the warning signs of nervousness and sweating?', 'Sympathetic and adrenaline release', ['Insulin', 'Cortisol under normal resting conditions', 'Glucagon'], { explanation: 'They also release glucose from the liver.' }),
  mcq('lq6-6-5', 'hypoglycaemia', 'What decides how severe a hypoglycaemic episode is?', 'How fast glucose falls relative to the body’s defences', ['The absolute weight', 'The age only', 'The meal size in the majority of normal healthy adults at rest'], { explanation: 'A rapid fall is more dangerous.' }),
  // ─── S7 Glucagon ───────────────────────────────────────────────────
  mcq('lq6-7-1', 'glucagon', 'What is glucagon the hormone of?', 'Fasting', ['The fed state', 'Growth', 'Stress only'], { explanation: 'It ensures fuel is available.' }),
  mcq('lq6-7-2', 'glucagon', 'What is glucagon’s half-life?', 'About 5–10 minutes', ['About 5–10 hours', 'About 5–10 days', 'About 5–10 seconds'], { explanation: 'Slide 28.' }),
  mcq('lq6-7-3', 'glucagon', 'What is glucagon’s main target?', 'The liver', ['Muscle', 'Fat', 'The brain'], { explanation: 'Glycogenolysis and gluconeogenesis.' }),
  mcq('lq6-7-4', 'glucagon', 'What does glucagon do to fat?', 'Breaks it down and promotes ketone formation', ['Stores it in the majority of normal healthy adults at rest', 'Makes it', 'No effect'], { explanation: 'Lipolytic and ketogenic.' }),
  mcq('lq6-7-5', 'glucagon', 'What stimulates glucagon release?', 'Low blood glucose, stress, exercise and a protein meal', ['High blood glucose', 'Insulin in the majority of normal healthy adults at rest', 'Somatostatin'], { explanation: 'Slide text.' }),
  mcq('lq6-7-6', 'glucagon', 'Why is glucagon released after a protein meal?', 'To stop insulin lowering blood glucose too far', ['To store protein', 'To make ketones', 'To raise insulin under normal resting conditions'], { explanation: 'Insulin stores amino acids; glucagon balances it.' }),
];
