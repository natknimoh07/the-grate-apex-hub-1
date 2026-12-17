// Physiology → Endocrinology: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/endocrinology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 Why calcium matters ────────────────────────────────────────
  mcq('lq7-1-1', 'calcium-roles', 'What is the plasma calcium range?', '2.16–2.65 mmol/L', ['0.2–0.65 mmol/L', '3.5–5.0 mmol/L at rest', '135–145 mmol/L'], { explanation: 'Held in a narrow range.' }),
  mcq('lq7-1-2', 'calcium-roles', 'Which is NOT a role of calcium?', 'Carrying oxygen', ['Muscle contraction', 'Blood clotting', 'Synaptic transmission'], { explanation: 'Haemoglobin carries oxygen.' }),
  mcq('lq7-1-3', 'calcium-roles', 'What does extracellular calcium do to nerve membranes?', 'Stabilises them, making sodium channels harder to open', ['Makes channels easier to open', 'Blocks potassium channels', 'No effect in the majority of normal healthy adults at rest'], { explanation: 'Slide 2.' }),
  mcq('lq7-1-4', 'calcium-roles', 'What happens when calcium is low?', 'Nerves become hyperexcitable, causing tetany', ['Nerves become sluggish during quiet breathing', 'Muscles become weak', 'Reflexes are lost'], { explanation: 'Tingling, spasms and convulsions.' }),
  mcq('lq7-1-5', 'calcium-roles', 'What is Chvostek’s sign?', 'Facial twitching on tapping the facial nerve', ['Hand spasm with a cuff', 'Jaw jerk in the majority of normal healthy adults at rest', 'Knee jerk'], { explanation: 'A test of low calcium.' }),
  mcq('lq7-1-6', 'calcium-roles', 'What is Trousseau’s sign?', 'Hand spasm when a cuff is inflated on the arm', ['Facial twitching', 'Ankle clonus', 'Nystagmus in the majority of normal healthy adults at rest'], { explanation: 'Low calcium.' }),
  mcq('lq7-1-7', 'calcium-roles', 'What happens when calcium is high?', 'Nerves are less excitable: sluggish reflexes and muscle weakness', ['Tetany in the majority of normal healthy adults at rest in adults', 'Convulsions', 'Hyperreflexia'], { explanation: 'The opposite of low calcium.' }),
  // ─── S2 Hormones, organs and absorption ────────────────────────────
  mcq('lq7-2-1', 'calcium-handling', 'Which three organs are involved in calcium balance?', 'Gut, bone and kidney', ['Heart, lung and liver', 'Brain, spleen and gut', 'Skin, spleen and lung'], { explanation: 'Enter, store, leave.' }),
  mcq('lq7-2-2', 'calcium-handling', 'Which hormone mainly raises blood calcium?', 'Parathyroid hormone', ['Calcitonin', 'Insulin in most cases', 'Aldosterone'], { explanation: 'From the chief cells.' }),
  mcq('lq7-2-3', 'calcium-handling', 'Which hormone lowers blood calcium?', 'Calcitonin', ['PTH', 'Active vitamin D', 'Cortisol'], { explanation: 'From C cells of the thyroid.' }),
  mcq('lq7-2-4', 'calcium-handling', 'How is calcium mostly absorbed from the gut?', 'By vitamin D-helped active transport', ['By osmosis', 'By endocytosis', 'By simple diffusion only in most cases'], { explanation: 'Slide 6.' }),
  mcq('lq7-2-5', 'calcium-handling', 'What reduces calcium absorption?', 'Binding substances such as phosphate and oxalate', ['Vitamin D in the majority of normal healthy adults at rest', 'Proteins', 'Acid'], { explanation: 'Slide 6.' }),
  mcq('lq7-2-6', 'calcium-handling', 'Where is calcium mostly reabsorbed in the kidney?', 'The proximal tubule', ['The collecting duct', 'The loop of Henle only', 'The bladder'], { explanation: 'Slide 6.' }),
  // ─── S3 Bone ───────────────────────────────────────────────────────
  mcq('lq7-3-1', 'bone', 'What gives bone flexibility?', 'Type 1 collagen', ['Hydroxyapatite', 'Elastin in adults', 'Keratin'], { explanation: 'The mineral gives hardness.' }),
  mcq('lq7-3-2', 'bone', 'What gives bone hardness?', 'Hydroxyapatite mineral crystals of calcium and phosphate', ['Collagen', 'Cartilage', 'Water in the majority of normal healthy adults at rest at rest'], { explanation: 'Like reinforced concrete.' }),
  mcq('lq7-3-3', 'bone', 'What do osteoblasts do?', 'Build bone', ['Break down bone', 'Store calcium only', 'Make blood'], { explanation: 'Alkaline phosphatase reflects their activity.' }),
  mcq('lq7-3-4', 'bone', 'What do osteoclasts do?', 'Break down bone, releasing calcium', ['Build bone under normal resting conditions', 'Make collagen', 'Form cartilage'], { explanation: 'They dissolve mineral and matrix.' }),
  mcq('lq7-3-5', 'bone', 'What are osteocytes?', 'Osteoblasts buried in bone, able to move calcium out quickly', ['Cells that destroy bone', 'Cells of the marrow in the majority of normal healthy adults at rest', 'Cartilage cells'], { explanation: 'They line the internal surface.' }),
  mcq('lq7-3-6', 'bone', 'What causes rickets in children and osteomalacia in adults?', 'Failure of mineralisation, usually from vitamin D lack', ['Excess vitamin D', 'Excess collagen', 'Excess osteoclasts in the majority of normal healthy adults at rest'], { explanation: 'Soft bones.' }),
  mcq('lq7-3-7', 'bone', 'What is osteopetrosis?', 'Dense but brittle bone from defective osteoclasts', ['Soft bone in the majority of normal healthy adults at rest', 'Loss of bone matrix', 'Bone cysts'], { explanation: 'Slide text.' }),
  // ─── S4 Vitamin D ──────────────────────────────────────────────────
  mcq('lq7-4-1', 'vitamin-d', 'What is the main source of vitamin D?', 'Synthesis in the skin under UV light', ['Fruit', 'Dairy only under normal resting conditions', 'Sunlight on the eyes'], { explanation: 'From 7-dehydrocholesterol.' }),
  mcq('lq7-4-2', 'vitamin-d', 'What does the liver make from vitamin D?', '25-hydroxycholecalciferol', ['1,25-dihydroxycholecalciferol', '24,25-dihydroxycholecalciferol', 'Ergocalciferol'], { explanation: 'The main circulating form.' }),
  mcq('lq7-4-3', 'vitamin-d', 'What does the kidney make?', '1,25-dihydroxycholecalciferol, the active hormone', ['25-hydroxycholecalciferol', '7-dehydrocholesterol', 'Calcitonin in the majority of normal healthy adults at rest'], { explanation: 'This step is controlled.' }),
  mcq('lq7-4-4', 'vitamin-d', 'What stimulates the kidney step?', 'Parathyroid hormone, when calcium is low', ['Calcitonin under normal resting conditions', 'High calcium', 'Insulin'], { explanation: 'With plentiful calcium the inactive 24,25 form is made.' }),
  mcq('lq7-4-5', 'vitamin-d', 'What does active vitamin D do chiefly?', 'Increases calcium and phosphate absorption from the gut', ['Decreases absorption', 'Increases excretion in the majority of normal healthy adults at rest', 'Inhibits bone'], { explanation: 'Slide 14.' }),
  mcq('lq7-4-6', 'vitamin-d', 'Why does kidney failure cause bone disease?', 'The kidney cannot make active vitamin D', ['The kidney makes calcitonin', 'Vitamin D is lost in urine', 'The liver fails under normal resting conditions'], { explanation: 'Slide text.' }),
  // ─── S5 Parathyroid hormone ────────────────────────────────────────
  mcq('lq7-5-1', 'pth', 'Where are the parathyroid glands?', 'Behind the thyroid at its upper and lower poles', ['In front of the thyroid under normal resting conditions', 'On the kidneys', 'In the pituitary fossa'], { explanation: 'There are four.' }),
  mcq('lq7-5-2', 'pth', 'What stimulates PTH release?', 'A fall in plasma calcium', ['A rise in calcium', 'A fall in phosphate at rest', 'High vitamin D'], { explanation: 'The glands sense calcium directly.' }),
  mcq('lq7-5-3', 'pth', 'What does PTH do in bone?', 'Increases osteoclast resorption', ['Decreases resorption', 'Builds bone', 'No effect during quiet breathing'], { explanation: 'Releases calcium and phosphate.' }),
  mcq('lq7-5-4', 'pth', 'What does PTH do to phosphate in the kidney?', 'Reduces its reabsorption, so more is lost in urine', ['Increases its reabsorption under normal resting conditions', 'No effect', 'Converts it'], { explanation: 'Too much phosphate would drag calcium out of solution.' }),
  mcq('lq7-5-5', 'pth', 'What does PTH do to plasma calcium and phosphate?', 'Raises calcium and lowers phosphate', ['Lowers calcium and raises phosphate', 'Raises both', 'Lowers both'], { explanation: 'Slide 15.' }),
  mcq('lq7-5-6', 'pth', 'What does loss of the parathyroids cause?', 'Tetany from low calcium', ['High calcium', 'Kidney stones in most cases', 'Bone cysts'], { explanation: 'Often after thyroid surgery.' }),
  mcq('lq7-5-7', 'pth', 'What are features of excess PTH?', 'Kidney stones, bone cysts and raised alkaline phosphatase', ['Tetany and convulsions', 'Weight gain', 'Low blood pressure in the majority of normal healthy adults at rest'], { explanation: 'Calcium rises.' }),
  // ─── S6 Calcitonin ─────────────────────────────────────────────────
  mcq('lq7-6-1', 'calcitonin', 'Which cells make calcitonin?', 'Parafollicular (C) cells of the thyroid', ['Parathyroid chief cells in healthy adults', 'Follicular cells', 'Adrenal cells'], { explanation: 'Slide 19.' }),
  mcq('lq7-6-2', 'calcitonin', 'What does calcitonin do?', 'Lowers blood calcium by suppressing osteoclasts', ['Raises blood calcium', 'Increases bone resorption during quiet breathing', 'Reduces urinary calcium'], { explanation: 'It opposes PTH.' }),
  mcq('lq7-6-3', 'calcitonin', 'What does calcitonin do to urinary calcium?', 'Increases its excretion', ['Decreases it', 'No effect', 'Stops it in healthy adults'], { explanation: 'Slide 19.' }),
  mcq('lq7-6-4', 'calcitonin', 'How important is calcitonin in humans?', 'Minor; calcium stays normal after thyroidectomy', ['Essential for life under normal resting conditions', 'The main regulator', 'More important than PTH'], { explanation: 'PTH and vitamin D are major.' }),
  mcq('lq7-6-5', 'calcitonin', 'What is calcitonin given for?', 'Osteoporosis, to slow bone resorption', ['Rickets', 'Tetany under normal resting conditions', 'Goitre'], { explanation: 'Modest increases in bone mass.' }),
];
