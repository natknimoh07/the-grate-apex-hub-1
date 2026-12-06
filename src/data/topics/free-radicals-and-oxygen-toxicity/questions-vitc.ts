// Biochemistry → Free Radicals and Oxygen Toxicity — bank questions for
// lesson 7, "Vitamin C: Antioxidant Roles and the DNPH Assay" (Telegram deck,
// 2026-12-04). Only what the lesson teaches. Slide claims the lesson flags as
// questionable (the serum/plasma wording, the MDA post-lab question, the
// clinical-use list and the RDA figures) are not asked.
// IDs: q7-xx.
import { fill, mcq, multi, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/free-radicals-and-oxygen-toxicity/sources';

type Q = QuestionDraft<ConceptId>;

const C = 'vitamin-c-antioxidant-assay' as const;

export const questionsVitC: Q[] = [
  mcq('q7-01', C, 'Which is the chemical name of vitamin C?', 'L-ascorbic acid', ['Retinoic acid', 'Folic acid', 'Pantothenic acid'], { explanation: 'Slide 2.', skill: 'terminology' }),
  mcq('q7-02', C, 'Vitamin C is classified as…', 'A water-soluble vitamin', ['A fat-soluble vitamin', 'A steroid hormone', 'A trace mineral'], { explanation: 'Slide 2.' }),
  mcq('q7-03', C, 'Which form of vitamin C is the oxidised form?', 'Dehydroascorbic acid', ['Ascorbic acid', 'L-gulonolactone', 'Ascorbyl palmitate'], { explanation: 'Slides 2–3: ascorbic acid is the reduced form.' }),
  mcq('q7-04', C, 'Why is vitamin C unstable in oxygen-containing solutions?', 'It is readily oxidised', ['It is a very large molecule that precipitates', 'It binds oxygen irreversibly as a haem group', 'It is a strong base that reacts with water'], { explanation: 'Slide 3.' }),
  mcq('q7-05', C, 'Humans cannot synthesise vitamin C because the liver lacks…', 'Active L-gulonolactone oxidase', ['Active glucose 6-phosphatase', 'Enough glutathione peroxidase', 'A functional catalase enzyme'], { explanation: 'Slide 4: the vitamin must come from the diet.' }),
  mcq('q7-06', C, 'What does complete deficiency of vitamin C cause?', 'Scurvy', ['Pellagra', 'Beriberi', 'Kwashiorkor'], { explanation: 'Slide 5.', clinical: true }),
  multi('q7-07', C, 'Which biological roles does the lecture give vitamin C? Select all that apply.', ['Antioxidant activity', 'Collagen manufacture', 'Neurotransmitter biosynthesis', 'Immune function'], ['Synthesis of clotting factors in the liver', 'Storage of iron in ferritin'], { explanation: 'Slide 5.' }),
  mcq('q7-08', C, 'How does vitamin C support vitamin E as an antioxidant?', 'It helps regenerate vitamin E', ['It converts vitamin E into vitamin K', 'It stores vitamin E in the liver', 'It carries vitamin E in plasma'], { explanation: 'Slide 6: water-soluble ascorbate protects against lipid peroxidation by restoring vitamin E.' }),
  mcq('q7-09', C, 'In the 2,4-DNPH assay, which reagent first removes plasma proteins?', 'Trichloroacetic acid (TCA)', ['Sulphuric acid at 65%', 'Thiourea solution', 'Sodium hydroxide'], { explanation: 'Slides 13–14.' }),
  mcq('q7-10', C, 'Which compound couples with 2,4-DNPH to form the red complex?', 'Dehydroascorbic acid', ['Ascorbic acid itself', 'Trichloroacetic acid', 'Thiourea'], { explanation: 'Slides 12–13: ascorbic acid is first oxidised.' }),
  mcq('q7-11', C, 'At what wavelength is the red complex read in the vitamin C assay?', '520 nm', ['280 nm', '340 nm', '595 nm'], { explanation: 'Slide 12.' }),
  tf({ id: 'q7-12', conceptId: C, statement: 'The vitamin C assay uses ice-cold 65% H₂SO₄, added after the 3-hour incubation at 37 °C, to develop the colour.', answer: true, explanation: 'Slide 14.' }),
  mcq('q7-13', C, 'Which law links the measured absorbance to the concentration of the coloured complex?', 'The Beer–Lambert law, A = εlc', ['Henry’s law of gas solubility', 'The Michaelis–Menten equation', 'Fick’s law of diffusion'], { explanation: 'Slide 15.' }),
  fill('q7-14', C, 'The molar extinction coefficient given for the vitamin C complex is 4.14 × 10⁴ L mol⁻¹ cm⁻¹, and the absorbance is read in nanometres at ____ nm.', ['520'], { explanation: 'Slides 12 and 15.' }),
];
