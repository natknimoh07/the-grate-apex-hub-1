// Biochemistry → Haem Metabolism: 50 more practice questions for lesson 2 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/heme-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Step 1: ALA synthase ───────────────────────────────────────
  mcq('lq2-1-1', 'ala-formation', 'Which two molecules start haem synthesis?', 'Glycine and succinyl-CoA', ['Glycine and acetyl-CoA', 'Glutamate and succinyl-CoA', 'Serine and malonyl-CoA'], { explanation: 'Succinyl-CoA is a TCA cycle intermediate.' }),
  mcq('lq2-1-2', 'ala-formation', 'Which enzyme catalyses the first step?', 'δ-Aminolevulinate (ALA) synthase', ['ALA dehydratase in the fed state at the same time', 'PBG deaminase', 'Ferrochelatase'], { explanation: 'It joins glycine to the succinyl group.' }),
  mcq('lq2-1-3', 'ala-formation', 'What is lost from glycine in the first step?', 'Its carboxyl group, as CO₂', ['Its amino group, as ammonia', 'Its α-carbon, as formate', 'Its side chain, as water'], { explanation: 'Coenzyme A is also released.' }),
  mcq('lq2-1-4', 'ala-formation', 'What is the product of the first step?', 'δ-Aminolevulinic acid (ALA)', ['Porphobilinogen', 'Uroporphyrinogen III in the liver', 'Protoporphyrin IX'], { explanation: 'A five-carbon compound.' }),
  mcq('lq2-1-5', 'ala-formation', 'Where does ALA synthase work?', 'In the mitochondria', ['In the cytosol', 'In the nucleus', 'In the endoplasmic reticulum'], { explanation: 'Where succinyl-CoA is made.' }),
  mcq('lq2-1-6', 'ala-formation', 'Which cofactor does ALA synthase need?', 'Pyridoxal phosphate (vitamin B₆)', ['Thiamine pyrophosphate (vitamin B₁)', 'Biotin (vitamin B₇)', 'Tetrahydrofolate (folic acid)'], { explanation: 'So B₆ deficiency can cause anaemia.' }),
  mcq('lq2-1-7', 'ala-formation', 'Why is the first step the point of control?', 'It is the committed step: ALA can only go on to haem', ['It is the slowest enzyme in the cytosol', 'It is the only step that needs a vitamin as part of the pathway', 'It is the only step that releases CO₂'], { explanation: 'Once made, ALA continues towards haem.' }),
  mcq('lq2-1-8', 'ala-formation', 'What is the chemical name of ALA?', '5-Amino-4-oxopentanoic acid', ['3-Amino-2-oxobutanoic acid', '4-Amino-3-oxohexanoic acid', '2-Amino-5-oxopentanoic acid'], { explanation: 'A 4-oxo-pentanoic acid.' }),
  tf({ id: 'lq2-1-9', conceptId: 'ala-formation', statement: 'ALA synthase needs vitamin B₆ as a cofactor.', answer: true, explanation: 'Pyridoxal phosphate.' }),
  tf({ id: 'lq2-1-10', conceptId: 'ala-formation', statement: 'ALA synthase works in the cytosol.', answer: false, explanation: 'It is a mitochondrial enzyme.' }),
  fill('lq2-1-11', 'ala-formation', 'The amino acid that joins succinyl-CoA in the first step is ____.', ['glycine'], { explanation: 'Its carboxyl is lost as CO₂.' }),
  mcq('lq2-1-12', 'ala-formation', 'What is released with coenzyme A and CO₂?', 'ALA is formed', ['PBG is formed', 'Haem is formed', 'Biliverdin is formed'], { explanation: 'The first product.' }),
  // ─── S2 Where haem’s atoms come from ───────────────────────────────
  mcq('lq2-2-1', 'haem-atom-origins', 'Where do all four nitrogens of haem come from?', 'Glycine', ['Glutamine', 'Aspartate', 'Succinyl-CoA'], { explanation: 'Each was the amino group of a glycine.' }),
  mcq('lq2-2-2', 'haem-atom-origins', 'How many carbons does haem have?', '34', ['20', '27', '40'], { explanation: 'Eight from glycine, 26 from succinyl-CoA.' }),
  mcq('lq2-2-3', 'haem-atom-origins', 'How many of haem’s carbons come from glycine?', 'Eight, from its central α-carbon', ['Sixteen, from its carboxyl carbon', 'Four, from its α-carbon', 'None, glycine gives only nitrogen'], { explanation: 'Its carboxyl carbon is lost.' }),
  mcq('lq2-2-4', 'haem-atom-origins', 'How many of haem’s carbons come from succinyl-CoA?', '26', ['8', '16', '34'], { explanation: '34 − 8 = 26.' }),
  mcq('lq2-2-5', 'haem-atom-origins', 'Which part of glycine is never found in haem?', 'The carboxyl carbon', ['The α-carbon', 'The amino nitrogen at the same time', 'The hydrogens'], { explanation: 'It leaves as CO₂.' }),
  mcq('lq2-2-6', 'haem-atom-origins', 'Where do the carbons from succinyl-CoA ultimately come from?', 'Acetate, through the TCA cycle', ['Glucose directly, through glycolysis', 'Cholesterol, through the mevalonate pathway', 'Glycine, through the glycine cleavage system'], { explanation: 'Succinyl-CoA is made from acetyl-CoA in the TCA cycle.' }),
  tf({ id: 'lq2-2-7', conceptId: 'haem-atom-origins', statement: 'Haem synthesis is linked to energy metabolism through the TCA cycle.', answer: true, explanation: 'It supplies succinyl-CoA.' }),
  tf({ id: 'lq2-2-8', conceptId: 'haem-atom-origins', statement: 'Glycine’s carboxyl carbon is incorporated into haem.', answer: false, explanation: 'It is lost as CO₂.' }),
  fill('lq2-2-9', 'haem-atom-origins', 'All ____ nitrogens of haem come from glycine.', ['four', '4'], { explanation: 'One per pyrrole.' }),
  // ─── S3 Step 2: two ALA → porphobilinogen ──────────────────────────
  mcq('lq2-3-1', 'pbg-formation', 'What do two ALA molecules form?', 'Porphobilinogen (PBG)', ['Uroporphyrinogen III', 'Hydroxymethylbilane', 'Protoporphyrinogen IX'], { explanation: 'The first pyrrole.' }),
  mcq('lq2-3-2', 'pbg-formation', 'Which enzyme condenses two ALA?', 'ALA dehydratase (PBG synthase)', ['PBG deaminase', 'Uroporphyrinogen III synthase', 'ALA synthase'], { explanation: 'Also called ALA dehydrase.' }),
  mcq('lq2-3-3', 'pbg-formation', 'What is lost when two ALA condense?', 'Two molecules of water', ['Two molecules of CO₂', 'Two molecules of ammonia', 'Two molecules of ATP'], { explanation: 'Atoms rearrange to form the pyrrole.' }),
  mcq('lq2-3-4', 'pbg-formation', 'What side chains does PBG carry?', 'An acetate, a propionate and an aminomethyl group', ['Two acetates and a methyl group', 'A vinyl, a methyl and a propionate during the first step', 'Two propionates and an amino group'], { explanation: 'The aminomethyl will form the bridges.' }),
  mcq('lq2-3-5', 'pbg-formation', 'How many PBG molecules make a porphyrin ring?', 'Four', ['Two', 'Six', 'Eight'], { explanation: 'Four pyrroles.' }),
  mcq('lq2-3-6', 'pbg-formation', 'Where does ALA dehydratase work?', 'In the cytosol', ['In the mitochondrial matrix', 'On the inner mitochondrial membrane', 'In the nucleus'], { explanation: 'ALA must leave the mitochondria.' }),
  mcq('lq2-3-7', 'pbg-formation', 'Which metal does ALA dehydratase need?', 'Zinc', ['Iron', 'Copper', 'Magnesium'], { explanation: 'Lead can displace it.' }),
  mcq('lq2-3-8', 'pbg-formation', 'How does lead block ALA dehydratase?', 'It displaces zinc from the enzyme', ['It binds the ALA substrate directly', 'It destroys the pyridoxal phosphate', 'It removes the cysteine from the active site'], { explanation: 'A main effect of lead poisoning.' }),
  tf({ id: 'lq2-3-9', conceptId: 'pbg-formation', statement: 'PBG is the first pyrrole of the pathway.', answer: true, explanation: 'A five-membered ring.' }),
  fill('lq2-3-10', 'pbg-formation', 'ALA dehydratase needs the metal ____ to work.', ['zinc'], { explanation: 'The only enzyme of the pathway that needs a metal.' }),
  // ─── S4 Step 3: PBG deaminase builds a chain ───────────────────────
  mcq('lq2-4-1', 'pbg-deaminase', 'What does PBG deaminase do?', 'Joins four PBG into a linear tetrapyrrole', ['Joins two ALA into PBG', 'Closes the ring of hydroxymethylbilane in healthy people', 'Removes CO₂ from the acetate groups'], { explanation: 'Also called uroporphyrinogen I synthase.' }),
  mcq('lq2-4-2', 'pbg-deaminase', 'What is released as each PBG is added?', 'Ammonium (NH₄⁺)', ['CO₂', 'Water', 'Pyrophosphate in the cell'], { explanation: 'Hence “deaminase”.' }),
  mcq('lq2-4-3', 'pbg-deaminase', 'What does the enzyme carry as a primer?', 'A dipyrromethane attached through a cysteine sulphur', ['A tripyrrole attached through a serine oxygen', 'A haem group attached through a histidine nitrogen in most cells', 'A porphobilinogen attached through a lysine amine'], { explanation: 'It makes the primer itself from two PBG.' }),
  mcq('lq2-4-4', 'pbg-deaminase', 'How many pyrroles are in the chain before it is cut?', 'Six (a linear hexapyrrole)', ['Two', 'Four', 'Eight under normal conditions'], { explanation: 'Two primer pyrroles plus four new.' }),
  mcq('lq2-4-5', 'pbg-deaminase', 'What is released when the chain is cut?', 'Hydroxymethylbilane, a linear tetrapyrrole', ['Uroporphyrinogen III, a closed ring', 'Porphobilinogen, a single pyrrole', 'Protoporphyrinogen IX, a closed ring in the fed state'], { explanation: 'The four newest pyrroles.' }),
  mcq('lq2-4-6', 'pbg-deaminase', 'What happens to the two-pyrrole primer after the cut?', 'It stays on the enzyme for the next round', ['It is released with the tetrapyrrole in the liver', 'It is destroyed by hydrolysis', 'It is passed to the cosynthase'], { explanation: 'Ready for another round.' }),
  tf({ id: 'lq2-4-7', conceptId: 'pbg-deaminase', statement: 'PBG deaminase is also known as uroporphyrinogen I synthase.', answer: true, explanation: 'Slide 17.' }),
  tf({ id: 'lq2-4-8', conceptId: 'pbg-deaminase', statement: 'The enzyme builds the chain from ALA directly.', answer: false, explanation: 'It joins PBG units.' }),
  fill('lq2-4-9', 'pbg-deaminase', 'The linear tetrapyrrole released is called hydroxymethyl____.', ['bilane'], { explanation: 'It then closes into a ring.' }),
  order('lq2-4-10', 'pbg-deaminase', 'Put these in order.', ['Two ALA condense to PBG', 'Four PBG are joined in a chain', 'Hydroxymethylbilane is released', 'The ring is closed to uroporphyrinogen III'], { explanation: 'Steps 2 to 4.' }),
  // ─── S5 Step 4: closing the ring — III, not I ──────────────────────
  mcq('lq2-5-1', 'urogen-iii-synthase', 'What happens to hydroxymethylbilane without any enzyme?', 'It closes spontaneously to uroporphyrinogen I', ['It stays open as a linear chain', 'It closes spontaneously to uroporphyrinogen III', 'It is broken down into four PBG'], { explanation: 'The symmetrical isomer.' }),
  mcq('lq2-5-2', 'urogen-iii-synthase', 'Why is uroporphyrinogen I a problem?', 'It cannot be made into haem', ['It is toxic to the mitochondria itself', 'It is too small to be transported', 'It is made only in red cells'], { explanation: 'A dead end.' }),
  mcq('lq2-5-3', 'urogen-iii-synthase', 'What does uroporphyrinogen III synthase (cosynthase) do?', 'Closes the ring while flipping the last pyrrole over', ['Opens the ring while flipping the last pyrrole over', 'Closes the ring without changing the pyrrole order', 'Adds an iron atom to the ring while closing it'], { explanation: 'It reverses the order of that pyrrole’s side chains.' }),
  mcq('lq2-5-4', 'urogen-iii-synthase', 'What is the pattern of uroporphyrinogen III?', 'AP-AP-AP-PA', ['AP-AP-AP-AP', 'AP-PA-AP-PA', 'AA-PP-AA-PP'], { explanation: 'The asymmetrical pattern.' }),
  mcq('lq2-5-5', 'urogen-iii-synthase', 'Which intermediate is probably formed as the ring closes?', 'A spiro-shaped intermediate', ['A linear hexapyrrole', 'A zinc complex', 'A cyclic AMP derivative at the same time'], { explanation: 'Thought to allow the flip.' }),
  mcq('lq2-5-6', 'urogen-iii-synthase', 'What disease results from cosynthase deficiency?', 'Congenital erythropoietic porphyria', ['Acute intermittent porphyria in most tissues', 'Porphyria cutanea tarda', 'Lead poisoning'], { explanation: 'Type I isomer accumulates.' }),
  mcq('lq2-5-7', 'urogen-iii-synthase', 'How does uroporphyrinogen differ from uroporphyrin?', 'It has fewer double bonds and is colourless', ['It has more double bonds and is coloured', 'It has an extra iron atom and is coloured', 'It has an extra side chain and is colourless'], { explanation: 'The “-ogen” form.' }),
  tf({ id: 'lq2-5-8', conceptId: 'urogen-iii-synthase', statement: 'All intermediates of the pathway are colourless porphyrinogens until they are oxidised.', answer: true, explanation: 'They are coloured only as porphyrins.' }),
  tf({ id: 'lq2-5-9', conceptId: 'urogen-iii-synthase', statement: 'Uroporphyrinogen III synthase is also called PBG deaminase.', answer: false, explanation: 'It is called the cosynthase; PBG deaminase is uroporphyrinogen I synthase.' }),
  fill('lq2-5-10', 'urogen-iii-synthase', 'Uroporphyrinogen III synthase is also called the ____.', ['cosynthase'], { explanation: 'Slide 22.' }),
  mcq('lq2-5-11', 'urogen-iii-synthase', 'Which pair of names for the same enzyme is correct?', 'ALA dehydrase and PBG synthase', ['ALA synthase and PBG synthase during the first step', 'PBG deaminase and cosynthase', 'ALA dehydrase and cosynthase'], { explanation: 'Same enzyme, different names.' }),
];
