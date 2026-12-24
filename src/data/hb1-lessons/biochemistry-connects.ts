// Biochemistry 1 → How it all connects: fed, fasting and starved (owner, 2026-12-23: "one map of
// fed, fasting and starved states"). Nothing new is taught here: every fact is taken from the
// course's own lectures as they are already written in the Biochemistry 1 lessons — metabolism
// (biochemistry-01), glycolysis (03), gluconeogenesis (04), glycogen (08), the electron transport
// chain (09) and lipid oxidation and ketone bodies (10). It is the map that puts them together.
import type { Hb1Lesson } from '@/data/hb1-lessons';
import { numberFigures, ostx } from '@/data/hb1-lessons/pictures';

export const biochemistryConnects: Hb1Lesson = {
  id: 'biochemistry-connects',
  order: 10.5,
  title: 'How It All Connects: Fed, Fasting and Starved',
  summary: 'The whole course on one map: which pathway runs in the fed state, a few hours after a meal, after a day of fasting and in long starvation; what the liver, muscle, fat and brain each do; and how one ratio — glucagon to insulin — switches it all over',
  minutes: 24,
  source: 'The Biochemistry 1 lectures already taught in this course (Design of Metabolism, Glycolysis, Gluconeogenesis, Glycogen Metabolism, Electron Transport Chain, Lipid Oxidation and Ketone Bodies) and the course past questions',
  quizId: 'bcon',
  quizName: 'Quiz · How it all connects (lesson)',
  pastTopics: ['other'],
  sections: numberFigures([
    {
      id: 'bcon-stores',
      title: 'The three questions every state answers',
      kicker: 'Start here',
      blocks: [
        { k: 'p', x: 'Each of the lectures so far taught one pathway on its own. The exam, and the patient, ask a different question: <b>right now, which of them is running?</b> <mark>Three questions settle it every time: is glucose coming in, is there glycogen left, and what is the <b>glucagon-to-insulin ratio</b>?</mark>' },
        { k: 'ul', items: [
          '<b>Is glucose coming in?</b> If it is, the body stores; if it is not, the body must supply glucose itself.',
          '<b>Is there glycogen left?</b> The body stores about <b>190 g</b> of glucose as glycogen, <b>enough for about one day</b>, and only the liver’s share (about 75 g) can feed the blood; after that, glucose has to be made from something else.',
          '<b>Which hormone is winning?</b> A <b>high glucagon/insulin ratio</b> raises the capacity for gluconeogenesis and lowers that for glycolysis; insulin does the opposite.',
        ] },
        { k: 'p', x: 'Hold the numbers that decide everything: the body needs about <b>160 g of glucose a day</b> and the <b>brain uses about 120 g of it</b> — nearly <b>70% of the body’s glucose</b>. Glucose is the major fuel of the <b>brain, CNS, testes, red cells and kidney medulla</b>.' },
        { k: 'box', tone: 'info', title: 'Why the brain sets the rules', blocks: [{ k: 'p', x: 'Free fatty acids cannot cross the blood–brain barrier, and the brain has little capacity to oxidise them. So fat, however much of it there is, cannot feed the brain directly. Everything the liver does in a fast — break glycogen down, make new glucose, make ketone bodies — is aimed at keeping that brain supplied.' }] },
      ],
    },
    {
      id: 'bcon-fed',
      title: 'The fed (absorptive) state: store it',
      kicker: 'Insulin is winning',
      blocks: [
        { k: 'p', x: 'Glucose is pouring in from the gut, insulin is high, and the body’s job is to <b>put it away</b>. <mark>In the fed state the storage pathways run and the supply pathways are switched off: glycolysis, glycogenesis and fatty acid synthesis are on, gluconeogenesis and lipolysis are off.</mark>' },
        { k: 'table', head: ['Organ', 'What it does with the meal'], rows: [
          { c: ['Liver', 'Traps glucose with <b>glucokinase</b>, stores it as glycogen, and sends the excess down glycolysis to acetyl CoA for <b>fatty acid synthesis</b>. Insulin activates acetyl CoA carboxylase, so malonyl CoA rises — and malonyl CoA blocks carnitine acyltransferase I, so the liver cannot burn fat while it is making it.'] },
          { c: ['Muscle', 'Takes glucose up and fills its own glycogen (about <b>250 g</b> in total, more than the liver holds). It can never give any of it back, because muscle has no <b>glucose 6-phosphatase</b>.'] },
          { c: ['Fat', 'Lipoprotein lipase frees fatty acids from chylomicrons and lipoproteins; adipocytes rebuild them into triacylglycerol. Hormone-sensitive lipase is quiet.'] },
          { c: ['Brain', 'Burns glucose, as it does in every state. In well-fed people glucose is the main fuel of brain, red cells and retina.'] },
        ] },
        { k: 'p', x: 'Notice the pattern that runs through the whole course: <b>insulin switches on the enzymes that spend glucose and store fat, and switches off the enzymes that make glucose.</b> Short term it does this by dephosphorylating them — insulin activates a phosphoprotein phosphatase that restores PFK-2, so fructose 2,6-bisphosphate rises, PFK-1 speeds up and fructose 1,6-bisphosphatase is held down. Long term it represses PEPCK, fructose 1,6-bisphosphatase and glucose 6-phosphatase.' },
      ],
    },
    {
      id: 'bcon-post',
      title: 'The postabsorptive state: the first hours without food',
      kicker: 'Glycogen pays',
      blocks: [
        { k: 'p', x: '<mark>With no food coming in, the body draws on <b>glycogen</b> first, starts making glucose, and begins to burn fat.</mark> Glucagon is released when blood glucose falls, raises cAMP, activates protein kinase A — and from there everything follows.' },
        { k: 'ul', items: [
          'In the <b>liver</b>, protein kinase A switches <b>glycogen phosphorylase on</b> and glycogen synthase off, so glycogen is broken down to glucose 1-phosphate → glucose 6-phosphate → free glucose, which leaves for the blood.',
          'The same kinase <b>phosphorylates and inactivates PFK-2</b>, so fructose 2,6-bisphosphate falls: glycolysis slows and gluconeogenesis is freed.',
          'In <b>fat</b>, glucagon and adrenaline raise cAMP and activate <b>hormone-sensitive lipase</b>. Free fatty acids travel on albumin to muscle; <b>glycerol</b> goes to the liver, becomes DHAP, and feeds gluconeogenesis.',
          'In <b>muscle</b>, glycogen is broken down for the muscle’s own use only.',
        ] },
        { k: 'box', tone: 'warn', title: 'The same cascade, two different organs', blocks: [{ k: 'p', x: 'Adrenaline acts on both liver and muscle; glucagon acts on the liver (and fat), not on muscle. That is why a fright empties muscle glycogen into the muscle’s own glycolysis, while hunger empties liver glycogen into the blood.' }] },
      ],
    },
    {
      id: 'bcon-fasting',
      title: 'A day or more of fasting: the liver makes glucose',
      kicker: 'Gluconeogenesis takes over',
      blocks: [
        { k: 'p', x: '<mark>In a fast longer than about a day, in starvation or in intense exercise, glycogen runs out and glucose must be <b>made</b>: that is gluconeogenesis, and only the <b>liver, kidney cortex and intestinal mucosa</b> can do it, because only they have the four key enzymes.</mark> The kidney cortex has about a tenth of the liver’s capacity.' },
        { k: 'ul', items: [
          '<b>Where the carbon comes from:</b> <b>lactate</b> from muscle and red cells (the Cori cycle), <b>alanine</b> from muscle protein (the glucose–alanine cycle), <b>glycerol</b> from fat, and propionate. All amino acids are glucogenic except <b>leucine and lysine</b>, which are purely ketogenic.',
          '<b>What pushes it:</b> heavy lipolysis makes <b>acetyl CoA</b> pile up in the liver, and acetyl CoA allosterically <b>activates pyruvate carboxylase</b> — the fat being burned tells the liver to make glucose.',
          '<b>What it costs:</b> six high-energy phosphates per glucose, against the two that glycolysis earns. The ATP for it comes from burning fatty acids, which is why fasting gluconeogenesis and β-oxidation always run together.',
          '<b>What it clears:</b> lactate, glycerol and propionate, which would otherwise build up in the blood.',
        ] },
        { k: 'p', x: 'Fat cannot be turned into glucose. Fatty acids become <b>acetyl CoA</b>, and the pyruvate dehydrogenase step that made it cannot be reversed; only the <b>glycerol</b> backbone of a triacylglycerol can become glucose. This one fact explains why a long fast has to break down muscle protein, and why someone starving loses muscle as well as fat.' },
      ],
    },
    {
      id: 'bcon-starved',
      title: 'Starvation: ketone bodies spare the glucose',
      kicker: 'The liver changes fuel for everybody else',
      blocks: [
        { k: 'p', x: 'Gluconeogenesis draws <b>oxaloacetate</b> out of the liver’s citric acid cycle, so the acetyl CoA pouring in from β-oxidation has nothing to condense with. <mark>Liver mitochondria turn that surplus acetyl CoA into <b>acetoacetate and β-hydroxybutyrate</b> (and acetone), which are water-soluble, travel easily in blood, and — unlike fatty acids — can cross into the brain.</mark>' },
        { k: 'ul', items: [
          '<b>Early in fasting</b>, heart and skeletal muscle burn ketone bodies and so <b>spare glucose for the CNS</b>. Heart muscle and the renal cortex take acetoacetate in preference to glucose.',
          '<b>In prolonged starvation</b> the brain itself takes up more ketone bodies, sparing glucose further — which also spares the muscle protein that would have been turned into glucose.',
          '<b>The liver makes them but cannot use them</b>: it lacks the enzyme that reactivates acetoacetate, so it exports every one.',
          '<b>In the tissues</b> the route simply runs backwards: β-hydroxybutyrate → acetoacetate → acetoacetyl CoA → two acetyl CoA → citric acid cycle.',
        ] },
        ostx('1822-the-homostatic-regulation-of-blood-glucose-levels.jpg', 783, 1100, 'How blood glucose is held steady: insulin after a meal, glucagon between meals.', 'Follow the two loops separately. The insulin loop ends in storage (glycogen and fat); the glucagon loop ends in glucose leaving the liver for the blood. Every state in this lesson is one of these two loops winning.'),
        { k: 'box', tone: 'info', title: 'Ketosis is normal; ketoacidosis is not', blocks: [{ k: 'p', x: 'Ketone bodies are made at a low rate all the time, and the <b>supply of free fatty acids from adipose tissue largely sets the rate</b>. They are strong acids (pKa about 3.5), so when production outruns use they cause ketonaemia, ketonuria and ketoacidosis, which lowers blood pH and impairs haemoglobin’s binding of oxygen.' }] },
      ],
    },
    {
      id: 'bcon-map',
      title: 'The map: one table, four states',
      kicker: 'Learn this and the pathways fall into place',
      blocks: [
        { k: 'p', x: '<mark>Read the table across, not down: every column is one organ answering the same question — what do I do with fuel now?</mark> Every row is a state; the hormone at the top of the row drives the whole row.' },
        { k: 'table', head: ['State', 'Liver', 'Muscle', 'Fat', 'Brain'], rows: [
          { c: ['<b>Fed</b> (insulin high)', 'Glycogenesis, glycolysis, fatty acid synthesis', 'Takes up glucose, fills glycogen', 'Stores triacylglycerol', 'Glucose'] },
          { c: ['<b>Postabsorptive</b> (hours; glucagon rising)', 'Glycogenolysis, gluconeogenesis starting', 'Burns its own glycogen and fatty acids', 'Lipolysis starts: fatty acids and glycerol out', 'Glucose'] },
          { c: ['<b>Fasting</b> (a day or more)', 'Gluconeogenesis from lactate, alanine and glycerol; β-oxidation for the ATP it needs', 'Sends alanine and lactate to the liver; burns fatty acids', 'Heavy lipolysis', 'Glucose, some ketone bodies'] },
          { c: ['<b>Starvation</b>', 'Gluconeogenesis plus heavy <b>ketogenesis</b>; cannot use the ketones it makes', 'Burns ketone bodies and fatty acids, sparing glucose', 'Lipolysis at its highest', 'Many more ketone bodies, so less glucose'] },
        ] },
        { k: 'p', x: 'Two cycles carry the traffic between organs, and both exist because <b>muscle cannot make glucose</b>: the <b>Cori cycle</b> (muscle lactate → liver glucose → muscle) and the <b>glucose–alanine cycle</b> (muscle pyruvate is transaminated to alanine, which the liver uses for gluconeogenesis and whose nitrogen it puts into urea).' },
        { k: 'cards', items: [
          { title: 'If you are asked “which pathway?”', blocks: [{ k: 'p', x: 'Name the state first. Fed → storage pathways. Fasting → glycogenolysis then gluconeogenesis. Starved → add ketogenesis. The pathway follows from the state, every time.' }] },
          { title: 'If you are asked “which organ?”', blocks: [{ k: 'p', x: 'Ask whether the tissue has <b>glucose 6-phosphatase</b>. Liver and kidney do, so they can feed the body; muscle, brain and fat do not, so what they store is for themselves.' }] },
          { title: 'If you are asked “why does that build up?”', blocks: [{ k: 'p', x: 'Find the step that cannot run and look just behind it. That is the whole logic of the storage diseases, the porphyrias and the urea cycle defects.' }] },
        ] },
      ],
    },
    {
      id: 'bcon-wrong',
      title: 'When the switch sticks: diabetes and hypoglycaemia',
      kicker: 'The map in the clinic',
      blocks: [
        { k: 'p', x: '<mark>Untreated type 1 diabetes is the fasting state running at full speed <b>while the blood is full of glucose</b>: without insulin, glucose cannot get into cells, so the body behaves as though it were starving.</mark>' },
        { k: 'ul', items: [
          'Glucose use falls and fatty acid oxidation rises, so <b>acetyl CoA production outruns</b> the tissues’ ability to oxidise ketone bodies: <b>diabetic ketoacidosis</b>, with very high glucose, ketones, dehydration and shock.',
          'Muscle protein is broken down for glucogenic amino acids, which drives gluconeogenesis harder still.',
          'The three diabetic comas: <b>severe hypoglycaemia</b>; <b>DKA</b> (usually type 1); and <b>hyperosmolar non-ketotic coma</b> (usually type 2, glucose above about 600 mg/dL or 33.3 mmol/L, with glucose in the urine dragging water out).',
          'Treatment: intravenous fluids and insulin for hyperglycaemia and DKA, with sodium, potassium or phosphate replaced if low; <b>glucagon</b> for hypoglycaemia.',
        ] },
        { k: 'p', x: 'Hypoglycaemia is the opposite failure. The brain is about <b>1.4 kg of a 70 kg body but uses about 20% of the resting oxygen</b>, and it has been living on glucose; a sudden fall in blood glucose, for example from an insulin overdose or alcohol, starves it.' },
        { k: 'box', tone: 'info', title: 'Carry one sentence into the exam', blocks: [{ k: 'p', x: 'Insulin stores and spends glucose; glucagon makes and spares it. Most of the control enzymes in this course sit on one side of that sentence, and knowing which side usually answers the question.' }] },
      ],
    },
  ]),
  quiz: [
    ['About how much glucose does the body need each day, and how much of it does the brain use?', 'About 160 g a day, of which the brain uses about 120 g', ['About 60 g a day, of which the brain uses about 20 g, a third of the total', 'About 500 g a day, of which the brain uses about 100 g, a fifth of the total', 'About 160 g a day, of which the brain uses about 10 g, a sixteenth of it'], 'The gluconeogenesis lecture gives a daily requirement of about 160 g, with about 120 g used by the brain — nearly 70% of the body’s glucose.', 'other'],
    ['Roughly how long will the body’s stored glycogen keep blood glucose up?', 'About one day', ['About one hour, after which gluconeogenesis must start', 'About a week, which is why fasting is safe for that long', 'About a month, the length of a complete starvation fast'], 'About 190 g is stored as glycogen: enough for roughly one day. After that glucose must be made by gluconeogenesis.', 'other'],
    ['A high glucagon-to-insulin ratio does what to the two opposing pathways?', 'Raises the capacity for gluconeogenesis and lowers that for glycolysis', ['Raises the capacity for glycolysis and lowers that for gluconeogenesis', 'Raises the capacity for both, so the liver runs the two together', 'Lowers the capacity for both, so the liver stops handling glucose'], 'That is the bottom line of the reciprocal regulation: low blood glucose means glycolysis falls and gluconeogenesis rises.', 'other'],
    ['Why can fat not be turned into glucose, apart from one small part of it?', 'Fatty acids become acetyl CoA, and the pyruvate dehydrogenase step cannot be reversed; only the glycerol backbone can make glucose', ['Fatty acids cannot enter the mitochondria once gluconeogenesis has begun, so their carbon is stranded in the cytosol', 'Fatty acids become acetyl CoA, but the liver exports all of it as ketone bodies instead', 'Fatty acids are needed for the ATP of gluconeogenesis, so none is left to become glucose'], 'Only glycerol, which becomes DHAP, is glucogenic. This is why a long fast must break down muscle protein as well.', 'other'],
    ['Which enzyme decides whether a tissue can release glucose into the blood?', 'Glucose 6-phosphatase', ['Hexokinase, which traps glucose inside the cell', 'Phosphoglucomutase, which moves the phosphate to carbon 6', 'Glycogen phosphorylase, which frees glucose 1-phosphate'], 'It is present mainly in liver and kidney and absent from muscle, brain and adipose tissue, so only liver and kidney can feed the rest of the body.', 'other'],
    ['In starvation, what allosterically activates pyruvate carboxylase and so pushes gluconeogenesis?', 'Acetyl CoA accumulating from heavy lipolysis', ['Insulin binding its receptor on the hepatocyte membrane', 'Fructose 2,6-bisphosphate rising as the fast goes on', 'Lactate arriving from the muscle through the Cori cycle'], 'The fat being burned is itself the signal that tells the liver to make glucose.', 'other'],
    ['Why does the liver make ketone bodies in a fast?', 'Oxaloacetate is drawn off for gluconeogenesis, so acetyl CoA from β-oxidation cannot enter the Krebs cycle', ['The liver has run out of fatty acids and must build a new fuel from glucose', 'Insulin rises in a fast and directly stimulates the ketogenic enzymes', 'The Krebs cycle enzymes are broken down in a fast, so the acetyl CoA from β-oxidation has nowhere to go but ketogenesis'], 'With no oxaloacetate to condense with, the surplus acetyl CoA becomes acetoacetate and β-hydroxybutyrate.', 'other'],
    ['Why can ketone bodies feed the brain when fatty acids cannot?', 'They are water-soluble and cross the blood–brain barrier, which free fatty acids cannot', ['They are converted back into glucose once inside the brain', 'They are carried into the brain bound to albumin, which cannot carry free fatty acids across the barrier', 'The brain makes its own ketone bodies from the glucose it takes up'], 'Free fatty acids cannot cross the barrier and the brain has little capacity to oxidise them; ketone bodies travel easily in blood and are taken up readily.', 'other'],
    ['Why can the liver not use the ketone bodies it makes?', 'It lacks the enzyme that reactivates acetoacetate, so it exports them all', ['Its mitochondria are already too full of acetyl CoA to take any more', 'Ketone bodies cannot cross back into the hepatocyte once they have been exported into the blood', 'It converts every one of them straight into acetone and breathes it out'], 'Ketogenesis is a service the liver performs for muscle, heart and brain.', 'other'],
    ['Early in a fast, which tissues take up ketone bodies and what does that achieve?', 'Heart and skeletal muscle, which spares glucose for the central nervous system', ['Red blood cells and the kidney medulla, which spares glucose for the skeletal muscle and the heart', 'The liver itself, which spares the glycogen it still holds', 'Adipose tissue, which spares its own triacylglycerol store'], 'In prolonged starvation the brain also takes up more ketone bodies, sparing glucose further.', 'other'],
    ['What is the glucose–alanine cycle?', 'Muscle pyruvate is transaminated to alanine, which travels to the liver for gluconeogenesis', ['Muscle glycogen is turned into alanine, which the brain burns during a fast', 'Liver alanine is turned into glucose and then stored in the liver as fat', 'Alanine is made in the gut from dietary glucose and carried to the muscle, which burns it for energy'], 'During starvation amino acids travel continuously from muscle to liver, alanine most of all. The liver uses the carbon for glucose and the nitrogen for urea.', 'other'],
    ['Why does muscle send lactate to the liver rather than making glucose itself?', 'It lacks glucose 6-phosphatase and fructose 1,6-bisphosphatase, so it cannot make glucose', ['Lactate cannot cross the muscle cell membrane into the blood', 'Muscle has no lactate dehydrogenase, so it cannot use lactate', 'Lactate is made only in the liver and in red cells, never in working skeletal muscle itself'], 'The membrane is freely permeable to lactate, so it travels to the liver, becomes pyruvate and then glucose: the Cori cycle.', 'other'],
    ['Untreated type 1 diabetes mellitus behaves metabolically like which state?', 'Starvation, although the blood is full of glucose, because the cells cannot take it up', ['The fed state, because the blood glucose is high and insulin is working', 'The postabsorptive state, with glycogen breakdown and normal ketone production', 'None of these: without insulin, metabolism in the liver simply stops'], 'Glucose use falls and fatty acid oxidation rises, so acetyl CoA production exceeds the tissues’ capacity to oxidise ketone bodies: diabetic ketoacidosis.', 'other'],
    ['Which coma goes with a blood glucose above about 600 mg/dL and no ketones?', 'Hyperosmolar non-ketotic coma, usually in type 2 diabetes', ['Diabetic ketoacidosis, usually in type 1 diabetes, with heavy ketonuria', 'Severe hypoglycaemia after an insulin overdose or a heavy drinking bout', 'Hepatic coma from the hyperammonaemia of a failing urea cycle'], 'Glucose spilling into the urine drags water out, causing dangerous dehydration; DKA, by contrast, has high ketones.', 'other'],
    ['In the fed state, why can the liver not burn fat while it is making it?', 'Malonyl CoA, the product of acetyl CoA carboxylase, blocks carnitine acyltransferase I', ['The β-oxidation enzymes themselves are broken down whenever insulin is high', 'Newly made fatty acids cannot be released from the fatty acid synthase complex', 'The mitochondria are closed to every substrate while a meal is being absorbed'], 'Insulin activates acetyl CoA carboxylase, so malonyl CoA rises and the entry of fatty acids into the mitochondria is shut: synthesis and oxidation never run at once.', 'other'],
  ],
};
