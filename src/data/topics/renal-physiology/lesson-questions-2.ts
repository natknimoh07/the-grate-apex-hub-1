// Physiology → Renal Physiology: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/renal-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 The filtration barrier ─────────────────────────────────────
  order('lq2-1-1', 'filtration-barrier', 'Put the three steps of urine formation in order.', ['Glomerular filtration', 'Tubular reabsorption', 'Tubular secretion'], { explanation: 'Slide 23.' }),
  mcq('lq2-1-2', 'filtration-barrier', 'Is filtration selective?', 'No, it is passive and only limited by size and charge', ['Yes, it keeps useful substances', 'Yes, it is active in the majority of normal healthy adults at rest', 'Yes, by hormones'], { explanation: 'Reabsorption is the selective step.' }),
  mcq('lq2-1-3', 'filtration-barrier', 'What are fenestrations?', 'Pores in the glomerular capillary endothelium', ['Slits between podocytes', 'Gaps in the basement membrane', 'Tubule channels under normal resting conditions'], { explanation: 'They stop blood cells.' }),
  mcq('lq2-1-4', 'filtration-barrier', 'What holds back large proteins?', 'The basement membrane', ['The endothelium at rest', 'The podocytes only', 'The tubule'], { explanation: 'A mesh.' }),
  mcq('lq2-1-5', 'filtration-barrier', 'What are filtration slits?', 'Gaps between podocyte foot processes', ['Pores in the endothelium', 'Gaps in the tubule during quiet breathing', 'Gaps in the vasa recta'], { explanation: 'Podocytes are cells of Bowman’s capsule.' }),
  mcq('lq2-1-6', 'filtration-barrier', 'Why is albumin hardly filtered?', 'The barrier’s negative charges repel it', ['It is too small', 'It is fat-soluble', 'It is neutral under normal resting conditions'], { explanation: 'It is negatively charged.' }),
  mcq('lq2-1-7', 'filtration-barrier', 'What does protein in the urine signal?', 'Damage to the filtration barrier', ['Normal function in healthy adults', 'High GFR', 'Dehydration'], { explanation: 'Slide text.' }),
  // ─── S2 Net filtration pressure ────────────────────────────────────
  mcq('lq2-2-1', 'nfp', 'What is the glomerular capillary hydrostatic pressure?', 'About 55 mmHg', ['About 15 mmHg', 'About 30 mmHg', 'About 10 mmHg'], { explanation: 'The efferent arteriole is narrower.' }),
  mcq('lq2-2-2', 'nfp', 'What is the blood colloid osmotic pressure?', 'About 30 mmHg', ['About 55 mmHg', 'About 15 mmHg', 'About 10 mmHg'], { explanation: 'It pulls water back into the capillary.' }),
  mcq('lq2-2-3', 'nfp', 'What is the approximate value of the capsular hydrostatic pressure?', 'About 15 mmHg', ['About 55 mmHg', 'About 30 mmHg', 'About 45 mmHg'], { explanation: 'It resists filtration.' }),
  mcq('lq2-2-4', 'nfp', 'What is the net filtration pressure?', 'About 10 mmHg', ['About 40 mmHg', 'About 70 mmHg', 'About 0 mmHg'], { explanation: '55 − (30 + 15).' }),
  mcq('lq2-2-5', 'nfp', 'What happens if the ureter is blocked?', 'Capsule pressure rises and filtration can stop', ['Filtration rises', 'Colloid pressure falls under normal resting conditions', 'Nothing'], { explanation: 'The opposing force increases.' }),
  mcq('lq2-2-6', 'nfp', 'What does a fall in blood pressure do to filtration?', 'Lowers the pushing force and filtration', ['Raises filtration', 'No effect', 'Raises colloid pressure in healthy adults'], { explanation: 'Slide text.' }),
  tf({ id: 'lq2-2-7', conceptId: 'nfp', statement: 'A rise in plasma protein concentration strengthens the force pulling water back into the capillary.', answer: true, explanation: 'Colloid osmotic pressure rises.' }),
  // ─── S3 Glomerular filtration rate ─────────────────────────────────
  mcq('lq2-3-1', 'gfr', 'What is the normal GFR?', 'About 120–125 mL/min', ['About 12 mL/min at rest', 'About 1200 mL/min', 'About 1 mL/min'], { explanation: 'About 180 litres a day.' }),
  mcq('lq2-3-2', 'gfr', 'How many times a day is the plasma volume filtered?', 'About 60 times', ['About 6 times', 'About 600 times', 'Once'], { explanation: '180 L ÷ 3 L.' }),
  mcq('lq2-3-3', 'gfr', 'What is Kf?', 'The filtration coefficient: area and permeability of the barrier', ['The net filtration pressure', 'The renal blood flow in the majority of normal healthy adults at rest', 'The urine flow'], { explanation: 'GFR = Kf × NFP.' }),
  mcq('lq2-3-4', 'gfr', 'What is the best single measure of kidney function?', 'GFR', ['Urine colour', 'Urine volume', 'Blood pressure'], { explanation: 'Usually estimated from creatinine.' }),
  mcq('lq2-3-5', 'gfr', 'What happens to creatinine when GFR falls?', 'It rises in the blood', ['It falls', 'No change', 'It disappears in adults'], { explanation: 'Fewer working nephrons.' }),
  // ─── S4 Autoregulation ─────────────────────────────────────────────
  mcq('lq2-4-1', 'autoregulation', 'Over what pressure range is GFR held steady?', 'About 80–180 mmHg', ['About 20–60 mmHg', 'About 200–300 mmHg', 'About 0–40 mmHg'], { explanation: 'Slide 29.' }),
  mcq('lq2-4-2', 'autoregulation', 'What is autoregulation?', 'The kidney’s own control of GFR without outside nerves or hormones', ['Control by sympathetic nerves in the majority of normal healthy adults at rest', 'Control by hormones', 'Control by the brain'], { explanation: 'Intrinsic.' }),
  mcq('lq2-4-3', 'autoregulation', 'What is the myogenic response?', 'The afferent arteriole contracts when stretched by rising pressure', ['The arteriole dilates with high pressure', 'The efferent arteriole dilates in the majority of normal healthy adults at rest', 'The tubule contracts'], { explanation: 'Limits the pressure reaching the glomerulus.' }),
  mcq('lq2-4-4', 'autoregulation', 'What happens in tubuloglomerular feedback if GFR rises?', 'More NaCl reaches the macula densa, which constricts the afferent arteriole', ['The macula densa dilates the arteriole', 'Renin falls', 'The efferent arteriole dilates in the majority of normal healthy adults at rest'], { explanation: 'Through ATP and adenosine.' }),
  mcq('lq2-4-5', 'autoregulation', 'What happens if GFR falls?', 'Less NaCl reaches the macula densa and the afferent arteriole dilates', ['The arteriole constricts in the majority of normal healthy adults at rest', 'The tubule closes', 'GFR stays low'], { explanation: 'With nitric oxide and prostaglandins.' }),
  mcq('lq2-4-6', 'autoregulation', 'Which vessel width is the lever for both mechanisms?', 'The afferent arteriole', ['The efferent arteriole', 'The vasa recta', 'The renal vein'], { explanation: 'Slide text.' }),
  // ─── S5 Extrinsic control ──────────────────────────────────────────
  mcq('lq2-5-1', 'gfr-extrinsic', 'What does the sympathetic system do to GFR in haemorrhage?', 'Constricts afferent arterioles, lowering GFR', ['Dilates them, raising GFR', 'No effect in the majority of normal healthy adults at rest', 'Raises filtration'], { explanation: 'Saves fluid and protects the brain and heart.' }),
  mcq('lq2-5-2', 'gfr-extrinsic', 'What is the aim of extrinsic control?', 'To protect blood pressure and save fluid', ['To keep GFR constant', 'To raise GFR', 'To make dilute urine during quiet breathing'], { explanation: 'Not to keep GFR normal.' }),
  mcq('lq2-5-3', 'gfr-extrinsic', 'What converts angiotensin I to II?', 'Angiotensin-converting enzyme, mostly in the lungs', ['Renin in the majority of normal healthy adults at rest', 'Aldosterone', 'ADH'], { explanation: 'Slide text.' }),
  mcq('lq2-5-4', 'gfr-extrinsic', 'What does angiotensin II do?', 'Constricts arterioles, causes thirst, releases ADH and keeps sodium', ['Dilates arterioles', 'Lowers ADH in the majority of normal healthy adults at rest in adults', 'Increases sodium loss'], { explanation: 'Also stimulates aldosterone.' }),
  mcq('lq2-5-5', 'gfr-extrinsic', 'Which substances dilate renal vessels?', 'Prostaglandins and nitric oxide', ['Adenosine and endothelin', 'Noradrenaline', 'Angiotensin II in healthy adults'], { explanation: 'Adenosine and endothelin constrict.' }),
  mcq('lq2-5-6', 'gfr-extrinsic', 'Which substances constrict renal vessels?', 'Adenosine and endothelin', ['Prostaglandins and NO at rest', 'ANP', 'Dopamine'], { explanation: 'Slide 38.' }),
];
