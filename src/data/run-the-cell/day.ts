// Run the Cell, the last level: one liver from dinner to starvation. The learner sets every valve for
// each state. From the lesson "How It All Connects" (biochemistry-connects): its table of four states.

export type Valve = { id: string; name: string; does: string };
export const VALVES: readonly Valve[] = [
  { id: 'glycolysis', name: 'Glycolysis', does: 'spends glucose' },
  { id: 'store', name: 'Glycogen making', does: 'stores glucose' },
  { id: 'fat', name: 'Fatty acid synthesis', does: 'stores the rest as fat' },
  { id: 'glycogen', name: 'Glycogen breakdown', does: 'gives glucose to the blood' },
  { id: 'make', name: 'Gluconeogenesis', does: 'makes new glucose' },
  { id: 'burn', name: 'β-Oxidation', does: 'burns fatty acids' },
  { id: 'ketones', name: 'Ketone body making', does: 'makes fuel that can enter the brain' },
];

export type Stage = {
  id: string;
  time: string;
  scene: string;
  hormone: string;
  /** The valves asked about here, and whether each is open. */
  open: Record<string, boolean>;
  why: Record<string, string>;
  ask: { q: string; right: string; wrong: string[]; why: string };
};

export const STAGES: readonly Stage[] = [
  {
    id: 'fed', time: 'An hour after dinner', hormone: 'Insulin is winning',
    scene: 'Glucose is pouring in from the gut. The liver’s job is to put it away.',
    open: { glycolysis: true, store: true, fat: true, glycogen: false, make: false, burn: false },
    why: {
      glycolysis: 'Glucose goes down glycolysis to acetyl CoA, the raw material for fat.',
      store: 'Insulin switches glycogen synthase on: the store is filled first.',
      fat: 'Insulin activates acetyl CoA carboxylase, so the excess becomes fat.',
      glycogen: 'No need to empty the store while it is being filled. Insulin switches phosphorylase off.',
      make: 'Glucose is arriving from the gut, so the liver need not make it.',
      burn: 'Malonyl CoA is high, and it blocks the way into the mitochondrion (CPT I).',
    },
    ask: { q: 'Muscle fills its glycogen too. Why can it never give that glucose back to the blood?', right: 'It has no glucose 6-phosphatase', wrong: ['It has no glycogen phosphorylase', 'It has no insulin receptors'], why: 'Without glucose 6-phosphatase the sugar stays phosphorylated and cannot leave the cell. Liver and kidney have the enzyme.' },
  },
  {
    id: 'night', time: 'The next morning, before breakfast', hormone: 'Glucagon is rising',
    scene: 'Nothing has come in for hours. The brain still needs glucose.',
    open: { glycolysis: false, store: false, fat: false, glycogen: true, make: true, burn: true },
    why: {
      glycolysis: 'Protein kinase A switches PFK-2 off, fructose 2,6-bisphosphate falls and the liver’s glycolysis slows.',
      store: 'The same kinase switches glycogen synthase off.',
      fat: 'Glucagon switches acetyl CoA carboxylase off.',
      glycogen: 'Glycogen pays first: phosphorylase is on and glucose leaves for the blood.',
      make: 'It is starting already, to be ready when the glycogen runs out.',
      burn: 'Fat cells have begun to release fatty acids, and burning them pays for the new glucose.',
    },
    ask: { q: 'Which tissue does glucagon not act on?', right: 'Muscle', wrong: ['Liver', 'Fat'], why: 'Muscle has no glucagon receptors. Adrenaline is what empties its glycogen, for its own use.' },
  },
  {
    id: 'fast', time: 'Two days without food', hormone: 'Glucagon is high, insulin is low',
    scene: 'The glycogen is gone. It held enough for about a day.',
    open: { glycolysis: false, store: false, fat: false, glycogen: false, make: true, burn: true, ketones: true },
    why: {
      glycolysis: 'The liver saves glucose for the brain and does not burn it.',
      store: 'There is nothing to store.',
      fat: 'Fat is being burned, not made.',
      glycogen: 'The signal says go, but the store is empty.',
      make: 'Now all the liver’s glucose is newly made, from lactate, alanine and glycerol.',
      burn: 'It pays the ATP for new glucose, and its acetyl CoA switches pyruvate carboxylase on.',
      ketones: 'Oxaloacetate is drawn off to make glucose, so acetyl CoA cannot enter the Krebs cycle and becomes ketone bodies.',
    },
    ask: { q: 'Fat is plentiful. Which part of it can become glucose?', right: 'The glycerol', wrong: ['The fatty acids', 'All of it, through acetyl CoA'], why: 'The step from pyruvate to acetyl CoA cannot be reversed, so fatty acids of ordinary (even) length cannot become glucose. That is why muscle protein is used.' },
  },
  {
    id: 'starved', time: 'Three weeks without food', hormone: 'Glucagon is high, insulin is very low',
    scene: 'If the brain kept using only glucose, the muscles would be used up to make it.',
    open: { glycolysis: false, glycogen: false, make: true, burn: true, ketones: true },
    why: {
      glycolysis: 'Glucose is too precious to burn in the liver.',
      glycogen: 'The store has been empty for weeks.',
      make: 'It goes on, because red cells can use only glucose, but less is needed now.',
      burn: 'Fat is the main fuel of the body by now.',
      ketones: 'At its highest: the brain now takes many more of them.',
    },
    ask: { q: 'What do the ketone bodies save?', right: 'Muscle protein, because the brain needs less glucose', wrong: ['Body fat, because less of it is burned', 'Liver glycogen, because it can fill up again'], why: 'Every gram of glucose the brain does not need is protein that need not be broken down to make it.' },
  },
  {
    id: 'diabetes', time: 'Another patient: type 1 diabetes, no insulin for days', hormone: 'No insulin at all',
    scene: 'The blood glucose is very high. But without insulin the body behaves as if it were starving.',
    open: { store: false, fat: false, make: true, burn: true, ketones: true },
    why: {
      store: 'Storing needs insulin.',
      fat: 'Acetyl CoA carboxylase needs the insulin signal too.',
      make: 'Nothing holds it back, so the liver pours glucose into blood that is already full of it.',
      burn: 'Fat cells release fatty acids at full speed.',
      ketones: 'More are made than the tissues can use. They are strong acids: this is diabetic ketoacidosis.',
    },
    ask: { q: 'What does this patient need first?', right: 'Fluids into a vein, and insulin', wrong: ['Glucagon', 'A meal rich in sugar'], why: 'Fluids and insulin, with sodium, potassium or phosphate replaced if low. Glucagon is for low blood glucose.' },
  },
];
