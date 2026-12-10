// Biochemistry → Haem Metabolism: 50 more practice questions for lesson 3 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/heme-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Step 5: uroporphyrinogen decarboxylase ─────────────────────
  mcq('lq3-1-1', 'urogen-decarboxylase', 'What does uroporphyrinogen decarboxylase remove?', 'CO₂ from the four acetate side chains', ['CO₂ from the four propionate side chains', 'Water from the four acetate side chains', 'Ammonia from the four aminomethyl groups'], { explanation: 'Each acetate becomes a methyl.' }),
  mcq('lq3-1-2', 'urogen-decarboxylase', 'What does each acetate become?', 'A methyl group', ['A vinyl group', 'A propionate group', 'A hydroxyl group'], { explanation: 'Decarboxylation.' }),
  mcq('lq3-1-3', 'urogen-decarboxylase', 'What is the product of this step?', 'Coproporphyrinogen III', ['Protoporphyrinogen IX in healthy people', 'Uroporphyrinogen I', 'Protoporphyrin IX'], { explanation: 'One methyl and one propionate per pyrrole.' }),
  mcq('lq3-1-4', 'urogen-decarboxylase', 'Where does this enzyme work?', 'In the cytosol', ['In the mitochondrial matrix', 'On the inner mitochondrial membrane', 'In the nucleus'], { explanation: 'Like steps 2 to 4.' }),
  mcq('lq3-1-5', 'urogen-decarboxylase', 'Which disease results from deficiency of this enzyme?', 'Porphyria cutanea tarda', ['Acute intermittent porphyria', 'Congenital erythropoietic porphyria', 'Lead poisoning'], { explanation: 'Described in a later lesson.' }),
  tf({ id: 'lq3-1-6', conceptId: 'urogen-decarboxylase', statement: 'The product of step 5 has one methyl and one propionate on each pyrrole.', answer: true, explanation: 'Coproporphyrinogen III.' }),
  tf({ id: 'lq3-1-7', conceptId: 'urogen-decarboxylase', statement: 'Uroporphyrinogen decarboxylase acts on the propionate side chains.', answer: false, explanation: 'It acts on the acetates.' }),
  fill('lq3-1-8', 'urogen-decarboxylase', 'The product of uroporphyrinogen decarboxylase is ____porphyrinogen III.', ['copro', 'coproporphyrinogen'], { explanation: 'Step 5.' }),
  // ─── S2 Step 6: coproporphyrinogen oxidase ─────────────────────────
  mcq('lq3-2-1', 'coprogen-oxidase', 'Where does coproporphyrinogen oxidase work?', 'In the mitochondria', ['In the cytosol', 'In the nucleus', 'In the endoplasmic reticulum'], { explanation: 'Coproporphyrinogen moves back in.' }),
  mcq('lq3-2-2', 'coprogen-oxidase', 'Which side chains does it act on?', 'The propionates at positions 2 and 4', ['The acetates at positions 1 and 3', 'The methyls at positions 5 and 8', 'The propionates at positions 6 and 7'], { explanation: 'Two of the four propionates.' }),
  mcq('lq3-2-3', 'coprogen-oxidase', 'What does each of these propionates become?', 'A vinyl group', ['A methyl group', 'An acetate group', 'A hydroxyl group'], { explanation: 'Loss of CO₂ and two hydrogens.' }),
  mcq('lq3-2-4', 'coprogen-oxidase', 'What kind of reaction is it?', 'An oxidative decarboxylation', ['A reductive carboxylation in the cell', 'A hydrolysis', 'A transamination'], { explanation: 'Decarboxylation plus oxidation.' }),
  mcq('lq3-2-5', 'coprogen-oxidase', 'What is the product?', 'Protoporphyrinogen IX', ['Protoporphyrin IX', 'Uroporphyrinogen III in most cells', 'Haem'], { explanation: 'Still a porphyrinogen.' }),
  mcq('lq3-2-6', 'coprogen-oxidase', 'Which propionates stay in finished haem?', 'Those at positions 6 and 7', ['Those at positions 2 and 4', 'Those at positions 1 and 3', 'All four stay'], { explanation: 'They are the long side chains.' }),
  tf({ id: 'lq3-2-7', conceptId: 'coprogen-oxidase', statement: 'The two vinyl groups of haem are made in this step.', answer: true, explanation: 'Positions 2 and 4.' }),
  fill('lq3-2-8', 'coprogen-oxidase', 'The side chain –CH=CH₂ made here is called ____.', ['vinyl'], { explanation: 'Two are in haem.' }),
  // ─── S3 Steps 7–8: protoporphyrin IX, then iron ────────────────────
  mcq('lq3-3-1', 'ferrochelatase-step', 'What does protoporphyrinogen oxidase do?', 'Removes six hydrogens, making protoporphyrin IX', ['Adds six hydrogens, making protoporphyrinogen IX', 'Removes two CO₂, making coproporphyrinogen', 'Adds an iron atom, making haem'], { explanation: 'Creates the full system of double bonds.' }),
  mcq('lq3-3-2', 'ferrochelatase-step', 'What is the colour change in step 7?', 'The colourless porphyrinogen becomes an intensely coloured porphyrin', ['The coloured porphyrin becomes a colourless porphyrinogen under normal conditions', 'The colourless porphyrinogen stays colourless', 'The red porphyrin becomes a green porphyrin'], { explanation: 'Alternating double bonds absorb light.' }),
  mcq('lq3-3-3', 'ferrochelatase-step', 'What does ferrochelatase do?', 'Inserts ferrous iron into protoporphyrin IX', ['Inserts ferric iron into protoporphyrinogen IX', 'Removes iron from haem', 'Adds zinc to coproporphyrin'], { explanation: 'It makes haem.' }),
  mcq('lq3-3-4', 'ferrochelatase-step', 'Where does ferrochelatase sit?', 'On the inner mitochondrial membrane', ['In the cytosol', 'On the outer mitochondrial membrane', 'In the endoplasmic reticulum'], { explanation: 'Also called haem synthase.' }),
  mcq('lq3-3-5', 'ferrochelatase-step', 'When is the iron added?', 'Only at the very end, after the ring is fully built', ['At the start, before the first pyrrole forms', 'In the middle, after the ring closes', 'Never, it binds after haem leaves the cell'], { explanation: 'Step 8.' }),
  mcq('lq3-3-6', 'ferrochelatase-step', 'What builds up in red cells if iron is lacking or ferrochelatase is blocked?', 'Protoporphyrin', ['Coproporphyrin', 'ALA only', 'Biliverdin'], { explanation: 'As in lead poisoning.' }),
  mcq('lq3-3-7', 'ferrochelatase-step', 'What can be inserted instead of iron?', 'Zinc, making zinc protoporphyrin', ['Copper, making copper protoporphyrin', 'Magnesium, making chlorophyll', 'Cobalt, making cobalamin'], { explanation: 'A useful laboratory marker.' }),
  tf({ id: 'lq3-3-8', conceptId: 'ferrochelatase-step', statement: 'Ferrochelatase is also called haem synthase.', answer: true, explanation: 'Slide 25.' }),
  order('lq3-3-9', 'ferrochelatase-step', 'Put the end of the pathway in order.', ['Coproporphyrinogen III', 'Protoporphyrinogen IX', 'Protoporphyrin IX', 'Haem'], { explanation: 'Steps 6 to 8.' }),
  fill('lq3-3-10', 'ferrochelatase-step', 'The enzyme that inserts iron is ____.', ['ferrochelatase'], { explanation: 'Step 8.' }),
  // ─── S4 Two compartments ───────────────────────────────────────────
  mcq('lq3-4-1', 'compartments', 'Where does haem synthesis start?', 'In the mitochondria', ['In the cytosol', 'In the nucleus', 'In the lysosome in the liver'], { explanation: 'ALA synthase.' }),
  mcq('lq3-4-2', 'compartments', 'How many enzymes act in the cytosol?', 'Four', ['Two', 'Three', 'Five'], { explanation: 'ALA dehydratase, PBG deaminase, cosynthase and uroporphyrinogen decarboxylase.' }),
  mcq('lq3-4-3', 'compartments', 'Which three enzymes finish the pathway in the mitochondria?', 'Coproporphyrinogen oxidase, protoporphyrinogen oxidase and ferrochelatase', ['PBG deaminase, cosynthase and ferrochelatase', 'ALA dehydratase, coproporphyrinogen oxidase and ferrochelatase as part of the pathway', 'ALA synthase, protoporphyrinogen oxidase and ferrochelatase'], { explanation: 'The last three.' }),
  mcq('lq3-4-4', 'compartments', 'Why can mature red cells not make haem?', 'They have lost their mitochondria', ['They have lost their cytosol', 'They have lost their cell membrane', 'They have too much iron already'], { explanation: 'The first and last steps are mitochondrial.' }),
  mcq('lq3-4-5', 'compartments', 'What do mature red cells still contain?', 'The four cytosolic enzymes', ['The three final mitochondrial enzymes', 'ALA synthase only', 'No enzymes of the pathway at all'], { explanation: 'So some can be measured in red cells.' }),
  mcq('lq3-4-6', 'compartments', 'Which enzyme of the pathway needs a metal?', 'ALA dehydratase, which needs zinc', ['ALA synthase, which needs iron', 'Ferrochelatase, which needs copper', 'PBG deaminase, which needs magnesium'], { explanation: 'Only PBG synthase.' }),
  mcq('lq3-4-7', 'compartments', 'Why does haem need to be made in the mitochondria?', 'The cytochromes there need haem and the last step happens there', ['The cytosol has no glycine to start with at the same time in healthy people', 'The nucleus needs it for gene expression', 'The cell membrane cannot make it'], { explanation: 'Compartmentalisation.' }),
  tf({ id: 'lq3-4-8', conceptId: 'compartments', statement: 'The pathway leaves the mitochondrion and returns to it.', answer: true, explanation: 'Mito, cytosol, mito.' }),
  tf({ id: 'lq3-4-9', conceptId: 'compartments', statement: 'All eight enzymes of the pathway are in the cytosol.', answer: false, explanation: 'Four are in the cytosol, four in the mitochondria.' }),
  multi('lq3-4-10', 'compartments', 'Which enzymes act in the cytosol? Select all that apply.', ['ALA dehydratase', 'PBG deaminase', 'Uroporphyrinogen III synthase', 'Uroporphyrinogen decarboxylase'], ['ALA synthase', 'Ferrochelatase'], { explanation: 'Those two are mitochondrial.' }),
  fill('lq3-4-11', 'compartments', 'The first step and the last ____ steps of the pathway are mitochondrial.', ['three', '3'], { explanation: 'Slide 24.' }),
];
