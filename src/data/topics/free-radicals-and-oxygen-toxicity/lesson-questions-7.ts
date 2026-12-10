// Biochemistry → Free Radicals and Oxygen Toxicity: more practice questions for lesson 7 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/free-radicals-and-oxygen-toxicity/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 Vitamin C: forms and properties ────────────────────────────
  mcq('lq7-1-1', 'vitamin-c-antioxidant-assay', 'What is vitamin C chemically?', 'L-ascorbic acid', ['Retinol', 'Tocopherol in the fed state', 'Calciferol'], { explanation: 'Slides 2–3.' }),
  mcq('lq7-1-2', 'vitamin-c-antioxidant-assay', 'What is the oxidised form?', 'Dehydroascorbic acid', ['Ascorbic acid', 'Ascorbate radical only', 'Gulonolactone'], { explanation: 'Slide 3.' }),
  mcq('lq7-1-3', 'vitamin-c-antioxidant-assay', 'What is vitamin C’s formula weight?', '176.13 g/mol', ['76.13 g/mol', '276.13 g/mol', '1176 g/mol'], { explanation: 'Slide 3.' }),
  mcq('lq7-1-4', 'vitamin-c-antioxidant-assay', 'Why do vitamin C solutions spoil in air?', 'It is readily oxidised', ['It is too concentrated', 'It is a gas', 'It binds iron'], { explanation: 'Gives up electrons easily.' }),
  mcq('lq7-1-5', 'vitamin-c-antioxidant-assay', 'Why can humans not make vitamin C?', 'The liver lacks active L-gulonolactone oxidase', ['The kidney lacks vitamin C in the liver in most tissues', 'The gut destroys it', 'The brain consumes it'], { explanation: 'Slide 4.' }),
  mcq('lq7-1-6', 'vitamin-c-antioxidant-assay', 'Where is vitamin C found in relation to vitamin E?', 'Vitamin C works in water; vitamin E sits in membranes', ['Both work in water', 'Both sit in membranes', 'Vitamin C sits in membranes as part of the pathway during the first step'], { explanation: 'Water-soluble versus fat-soluble.' }),
  tf({ id: 'lq7-1-7', conceptId: 'vitamin-c-antioxidant-assay', statement: 'The melting point of vitamin C is given as 190–192 °C.', answer: true, explanation: 'Slide 3.' }),
  // ─── S2 Biological roles and deficiency ────────────────────────────
  mcq('lq7-2-1', 'vitamin-c-antioxidant-assay', 'What is vitamin C chemically as an agent?', 'A reducing agent', ['An oxidising agent', 'A base', 'A chelator only'], { explanation: 'Donates electrons.' }),
  mcq('lq7-2-2', 'vitamin-c-antioxidant-assay', 'What does vitamin C do for the vitamin E radical?', 'Restores it by giving an electron', ['Destroys it at the same time in healthy people', 'Binds it', 'Oxidises it'], { explanation: 'Relay.' }),
  mcq('lq7-2-3', 'vitamin-c-antioxidant-assay', 'Which enzymes does it keep working?', 'Hydroxylases of proline and lysine in collagen', ['Catalase and SOD', 'Amylase and lipase', 'Kinases and phosphatases in most tissues in the cell'], { explanation: 'Iron- and copper-containing.' }),
  mcq('lq7-2-4', 'vitamin-c-antioxidant-assay', 'In how many biological processes is vitamin C said to be involved?', 'Over 300', ['About 3', 'About 30', 'About 3000'], { explanation: 'Slide 5.' }),
  mcq('lq7-2-5', 'vitamin-c-antioxidant-assay', 'What causes scurvy?', 'Complete deficiency of vitamin C', ['Too much vitamin C during the first step', 'Lack of vitamin A', 'Lack of iron'], { explanation: 'Slide 5.' }),
  mcq('lq7-2-6', 'vitamin-c-antioxidant-assay', 'Which skin infection with boils is shown with deficiency?', 'Furunculosis', ['Impetigo', 'Psoriasis in healthy people', 'Eczema'], { explanation: 'Slides 10–11.' }),
  tf({ id: 'lq7-2-7', conceptId: 'vitamin-c-antioxidant-assay', statement: 'Vitamin C also helps with iron absorption from food.', answer: true, explanation: 'Slide text.' }),
  // ─── S3 Clinical claims ────────────────────────────────────────────
  mcq('lq7-3-1', 'vitamin-c-antioxidant-assay', 'Which claim about vitamin C is well established?', 'It prevents and cures scurvy', ['It cures the common cold in the cell', 'It prevents cancer', 'It cures tuberculosis'], { explanation: 'The others are weak or mixed.' }),
  mcq('lq7-3-2', 'vitamin-c-antioxidant-assay', 'Why are cancer claims treated with caution?', 'They come from observation, which cannot show cause', ['They come from large randomised trials', 'They were disproved fully', 'They have no basis'], { explanation: 'Slide 7.' }),
  mcq('lq7-3-3', 'vitamin-c-antioxidant-assay', 'How does the app mark these slide statements?', 'As claims to check, not treatment advice', ['As proven facts', 'As forbidden content under normal conditions', 'As exam answers'], { explanation: 'Slide text.' }),
  tf({ id: 'lq7-3-4', conceptId: 'vitamin-c-antioxidant-assay', statement: 'The slides give doses and trial data for the clinical claims.', answer: false, explanation: 'They do not.' }),
  // ─── S4 Principle of the 2,4-DNPH method ───────────────────────────
  mcq('lq7-4-1', 'vitamin-c-antioxidant-assay', 'Why is trichloroacetic acid added to plasma?', 'To precipitate proteins', ['To oxidise vitamin C in the fed state', 'To colour the sample', 'To dilute the sample'], { explanation: 'Proteins would cloud the reaction.' }),
  mcq('lq7-4-2', 'vitamin-c-antioxidant-assay', 'What is the supernatant?', 'The clear liquid left after centrifuging', ['The pellet', 'The precipitate in the liver in most tissues', 'The reagent'], { explanation: 'Used in the assay.' }),
  mcq('lq7-4-3', 'vitamin-c-antioxidant-assay', 'What reacts with dehydroascorbic acid?', '2,4-dinitrophenylhydrazine', ['Sulphuric acid only', 'Thiourea only', 'Trichloroacetic acid as part of the pathway'], { explanation: 'Forms a red derivative.' }),
  mcq('lq7-4-4', 'vitamin-c-antioxidant-assay', 'What does sulphuric acid do?', 'Develops the red colour', ['Oxidises vitamin C', 'Precipitates proteins at the same time', 'Stops oxidation'], { explanation: 'After incubation.' }),
  mcq('lq7-4-5', 'vitamin-c-antioxidant-assay', 'At what wavelength is absorbance read?', '520 nm', ['260 nm', '340 nm', '700 nm'], { explanation: 'Slide 12.' }),
  mcq('lq7-4-6', 'vitamin-c-antioxidant-assay', 'What is thiourea used for?', 'Present during oxidation by 2,4-DNPH in the stated principle', ['To precipitate proteins', 'To bind iron', 'To make red colour alone in most tissues in the cell in the fed state'], { explanation: 'Slide 13.' }),
  mcq('lq7-4-7', 'vitamin-c-antioxidant-assay', 'What does a deeper red colour mean?', 'More vitamin C', ['Less vitamin C', 'No vitamin C', 'More protein'], { explanation: 'Proportional.' }),
  tf({ id: 'lq7-4-8', conceptId: 'vitamin-c-antioxidant-assay', statement: 'The assay first oxidises ascorbic acid to dehydroascorbic acid.', answer: true, explanation: 'Slide 12.' }),
  // ─── S5 Calculations and post-lab questions ────────────────────────
  mcq('lq7-5-1', 'vitamin-c-antioxidant-assay', 'What is the Beer–Lambert law?', 'A = ε × l × c', ['A = c ÷ l', 'A = ε + l + c', 'A = l ÷ ε'], { explanation: 'Absorbance is proportional to concentration.' }),
  mcq('lq7-5-2', 'vitamin-c-antioxidant-assay', 'What is the extinction coefficient given in the post-lab?', '4.14 × 10⁴ L mol⁻¹ cm⁻¹', ['4.14 × 10² L mol⁻¹ cm⁻¹', '4.14 × 10⁶ L mol⁻¹ cm⁻¹', '1.0 L mol⁻¹ cm⁻¹'], { explanation: 'Slide 15.' }),
  mcq('lq7-5-3', 'vitamin-c-antioxidant-assay', 'What is the usual path length?', '1 cm', ['0.1 cm', '10 cm', '100 cm'], { explanation: 'Standard cuvette.' }),
  mcq('lq7-5-4', 'vitamin-c-antioxidant-assay', 'How do you convert mol/L to g/L?', 'Multiply by the molar mass', ['Divide by the molar mass during the first step', 'Add the molar mass', 'Multiply by 1000 only'], { explanation: '176.13 g/mol.' }),
  mcq('lq7-5-5', 'vitamin-c-antioxidant-assay', 'How do you convert g/L to mg/L?', 'Multiply by 1000', ['Divide by 1000', 'Multiply by 100', 'Divide by 10'], { explanation: 'Slide 15.' }),
  mcq('lq7-5-6', 'vitamin-c-antioxidant-assay', 'Why can one measurement not show deficiency?', 'Sample storage, timing and recent intake all change the result', ['Measurements are always exact in the cell in the fed state at the same time', 'Deficiency has no signs', 'Plasma has no vitamin C'], { explanation: 'Compare with the reference range.' }),
  tf({ id: 'lq7-5-7', conceptId: 'vitamin-c-antioxidant-assay', statement: 'The slide provides enough data to calculate a patient’s concentration.', answer: false, explanation: 'It gives no absorbance result.' }),
  fill('lq7-5-8', 'vitamin-c-antioxidant-assay', 'The law that relates absorbance to concentration is the Beer–____ law.', ['Lambert'], { explanation: 'A = εlc.' }),
];
