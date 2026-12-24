import type { Pathway } from './types';

// The HB1 Biochemistry pathways, from the lessons in src/data/hb1-lessons/.

const glycolysis: Pathway = {
  id: 'glycolysis',
  name: 'Glycolysis',
  lessons: ['biochemistry-03'],
  intro: 'Ten steps turn one glucose into two pyruvate, with a net gain of 2 ATP and 2 NADH. Three steps cannot run backwards (1, 3 and 10), and those three are the control points.',
  per: 'one glucose',
  start: 'Glucose',
  steps: [
    { enzyme: 'Hexokinase (glucokinase in the liver)', to: 'Glucose 6-phosphate', energy: { ATP: -1 }, oneWay: true, does: 'Uses 1 ATP and traps the sugar in the cell. Irreversible.' },
    { enzyme: 'Phosphoglucose isomerase', to: 'Fructose 6-phosphate' },
    { enzyme: 'Phosphofructokinase (PFK)', to: 'Fructose 1,6-bisphosphate', energy: { ATP: -1 }, oneWay: true, does: 'Uses the second ATP. Irreversible, and the rate-limiting step.', block: { name: 'PFK switched off by plenty of ATP and citrate', up: ['Glucose 6-phosphate'], signs: ['A resting cell full of ATP and citrate stops burning glucose, and glucose 6-phosphate rises'], why: 'ATP and citrate say the cell has enough energy. As glucose 6-phosphate rises it also slows hexokinase, so no more glucose is trapped than is needed.' } },
    { enzyme: 'Aldolase', to: 'Glyceraldehyde 3-phosphate (+ DHAP)', does: 'Splits the six-carbon sugar in two. The isomerase turns DHAP into a second glyceraldehyde 3-phosphate, so all later steps happen twice.' },
    { enzyme: 'Glyceraldehyde 3-phosphate dehydrogenase', to: '1,3-Bisphosphoglycerate', energy: { NADH: 2 }, does: 'The one oxidation: adds inorganic phosphate and makes NADH.', block: { name: 'Iodoacetate or arsenate', down: ['NADH', 'ATP'], signs: ['Glycolysis stops just before its only oxidation, so it makes no NADH'], why: 'The pay-off half never starts. The cell has spent two ATP and gets nothing back.' } },
    { enzyme: 'Phosphoglycerate kinase', to: '3-Phosphoglycerate', energy: { ATP: 2 }, does: 'Makes ATP straight from the substrate.' },
    { enzyme: 'Phosphoglycerate mutase', to: '2-Phosphoglycerate' },
    { enzyme: 'Enolase', to: 'Phosphoenolpyruvate (PEP)', does: 'Takes out water and makes a high-energy compound.', block: { name: 'Fluoride in the blood tube', down: ['The ATP of the last step'], signs: ['In a tube kept for a glucose test, the blood cells stop using up the glucose'], why: 'Fluoride inhibits enolase. That is why blood for a glucose test goes in a fluoride tube: otherwise the result would read too low.' } },
    { enzyme: 'Pyruvate kinase', to: 'Pyruvate', energy: { ATP: 2 }, oneWay: true, does: 'Makes ATP. Irreversible.' },
  ],
  side: [
    { at: 'Pyruvate', enzyme: 'Without oxygen: lactate dehydrogenase', to: 'Lactate + NAD⁺', does: 'The point is the NAD⁺, which the oxidation step needs again.' },
    { at: 'Pyruvate', enzyme: 'With oxygen: pyruvate dehydrogenase', to: 'Acetyl CoA, for the Krebs cycle' },
  ],
  signals: [
    { id: 'meal', label: 'A meal (insulin high)', effect: 'faster', acts: 'Phosphofructokinase (PFK)', also: ['Hexokinase (glucokinase in the liver)', 'Pyruvate kinase'], why: 'Insulin raises fructose 2,6-bisphosphate, the strongest switch for PFK, and over time the cell makes more glucokinase, PFK and pyruvate kinase.' },
    { id: 'fast', label: 'Fasting (glucagon high)', effect: 'slower', acts: 'Phosphofructokinase (PFK)', also: ['Pyruvate kinase'], why: 'In the liver, glucagon raises cAMP. Protein kinase A switches off PFK-2, fructose 2,6-bisphosphate falls and PFK slows, so the liver saves glucose for the brain.' },
    { id: 'work', label: 'The cell is short of energy (AMP high)', effect: 'faster', acts: 'Phosphofructokinase (PFK)', why: 'AMP and ADP say ATP is being used up. They speed PFK.' },
    { id: 'acid', label: 'The cell turns acid', effect: 'slower', acts: 'Phosphofructokinase (PFK)', why: 'H⁺ inhibits PFK, which stops a hard-working muscle from making ever more acid.' },
  ],
  note: 'The three one-way steps (hexokinase, PFK, pyruvate kinase) are exactly the three that gluconeogenesis has to go round.',
};

const gluconeogenesis: Pathway = {
  id: 'gluconeogenesis',
  name: 'Gluconeogenesis',
  lessons: ['biochemistry-04'],
  intro: 'After about a day without food the glycogen is gone and the liver must make glucose. Most of glycolysis runs backwards, and four special enzymes go round its three one-way steps.',
  per: 'one glucose made, from two pyruvate',
  start: 'Pyruvate (from lactate or alanine)',
  steps: [
    { enzyme: 'Pyruvate carboxylase', to: 'Oxaloacetate', energy: { ATP: -2 }, where: 'Mitochondria', does: 'Uses 1 ATP for each pyruvate. Acetyl CoA switches it on.', block: { name: 'Pyruvate carboxylase missing', up: ['Lactate and alanine'], signs: ['Low glucose and high lactate when fasting; glycerol can still be made into glucose, but lactate and alanine cannot'], why: 'Lactate and alanine enter as pyruvate, so this block shuts them out. Glycerol joins further up, past the block.' } },
    { enzyme: 'PEP carboxykinase (PEPCK)', to: 'Phosphoenolpyruvate (PEP)', energy: { GTP: -2 }, does: 'Uses GTP. Glucagon makes the liver build more of it.' },
    { enzyme: 'Glycolysis steps in reverse', to: 'Fructose 1,6-bisphosphate', energy: { ATP: -2, NADH: -2 }, does: 'Glycerol joins here, as DHAP.' },
    { enzyme: 'Fructose 1,6-bisphosphatase', to: 'Fructose 6-phosphate', does: 'Goes round PFK.', block: { name: 'Fructose 1,6-bisphosphatase missing', up: ['Lactate and alanine'], signs: ['Low glucose and high lactate after a long fast; glycerol cannot be made into glucose either, but glycogen still releases it'], why: 'Everything that enters below this step is stuck. Glycogen joins above it, as glucose 6-phosphate, so it still works until it runs out.' } },
    { enzyme: 'Phosphoglucose isomerase', to: 'Glucose 6-phosphate' },
    { enzyme: 'Glucose 6-phosphatase', to: 'Free glucose for the blood', where: 'Liver and kidney', does: 'Muscle, brain and fat do not have it, so they cannot give glucose to the blood.', block: { name: 'Von Gierke disease (glycogen storage disease type I)', up: ['Glycogen', 'Lactate and alanine'], signs: ['Severe low glucose within hours of a meal, with a big liver full of glycogen'], why: 'Glycogen breakdown and gluconeogenesis both end at glucose 6-phosphatase. Lose it and the liver cannot release glucose from either.' } },
  ],
  signals: [
    { id: 'fast', label: 'Fasting (glucagon high)', effect: 'faster', acts: 'Fructose 1,6-bisphosphatase', also: ['PEP carboxykinase (PEPCK)', 'Glucose 6-phosphatase'], why: 'Glucagon lowers fructose 2,6-bisphosphate, which frees fructose 1,6-bisphosphatase. Over time the liver also makes more PEPCK and glucose 6-phosphatase.' },
    { id: 'fat', label: 'Fat is being burned, so acetyl CoA is high', effect: 'faster', acts: 'Pyruvate carboxylase', why: 'Acetyl CoA switches pyruvate carboxylase on. Burning fat gives the ATP and the signal to make glucose.' },
    { id: 'meal', label: 'A meal (insulin high)', effect: 'slower', acts: 'Fructose 1,6-bisphosphatase', also: ['PEP carboxykinase (PEPCK)', 'Glucose 6-phosphatase'], why: 'Insulin raises fructose 2,6-bisphosphate, which holds this enzyme back. Glucose is coming from the gut, so the liver need not make it.' },
  ],
  note: 'Glycolysis and gluconeogenesis are switched in opposite directions, so the liver does not run both at once and waste ATP.',
};

const galactose: Pathway = {
  id: 'galactose',
  name: 'Galactose',
  lessons: ['biochemistry-05'],
  intro: 'Galactose from milk is used only by turning it into glucose, in the liver. Block the first enzyme and the plain sugar leaks out. Block the second and a phosphorylated sugar is trapped in the cells.',
  per: 'one galactose',
  start: 'Galactose',
  steps: [
    { enzyme: 'Galactokinase', to: 'Galactose 1-phosphate', energy: { ATP: -1 }, block: { name: 'Galactokinase deficiency (galactosaemia type 2)', up: ['Galactitol'], signs: ['A baby with cataracts in the first weeks or months, but a healthy liver'], why: 'Galactose is not trapped, so the liver is spared. In the lens aldose reductase turns it into galactitol, which cannot leave and draws water in.' } },
    { enzyme: 'Galactose 1-phosphate uridyltransferase', to: 'Glucose 1-phosphate (+ UDP-galactose)', does: 'Swaps galactose for the glucose on UDP-glucose. An epimerase then turns UDP-galactose back into UDP-glucose.', block: { name: 'Classical galactosaemia', up: ['Galactose', 'Galactitol'], signs: ['A baby on milk who loses weight and becomes jaundiced, with a big liver and spleen'], why: 'Galactose 1-phosphate is trapped inside liver cells and damages them. The treatment is a diet free of galactose and lactose.' } },
    { enzyme: 'Phosphoglucomutase', to: 'Glucose 6-phosphate' },
  ],
  note: 'First enzyme blocked: mild. Second enzyme blocked: severe. The same pattern as fructose.',
};

const fructose: Pathway = {
  id: 'fructose',
  name: 'Fructose',
  lessons: ['biochemistry-05'],
  intro: 'The liver takes almost all the fructose we eat. It enters glycolysis below PFK, the rate-limiting step, so it is used faster than glucose.',
  per: 'one fructose',
  start: 'Fructose',
  steps: [
    { enzyme: 'Fructokinase', to: 'Fructose 1-phosphate', energy: { ATP: -1 }, does: 'Traps fructose in the liver.', block: { name: 'Essential fructosuria', signs: ['Fructose in the urine, and a perfectly well person'], why: 'Fructose is not trapped, so it simply passes into the blood and urine. No treatment is needed.' } },
    { enzyme: 'Aldolase B', to: 'DHAP + glyceraldehyde', does: 'Slower than fructokinase.', block: { name: 'Hereditary fructose intolerance', down: ['Free phosphate', 'ATP', 'Blood glucose'], short: 'Blood glucose', signs: ['Vomiting and severe low blood glucose after fruit or table sugar, with jaundice and a big liver'], why: 'Fructose 1-phosphate holds on to the liver’s phosphate. Without phosphate, glycogen breakdown and gluconeogenesis stop and ATP falls. The leftover ADP and AMP become uric acid.' } },
    { enzyme: 'Triokinase and triose phosphate isomerase', to: 'Glyceraldehyde 3-phosphate, for glycolysis', energy: { ATP: -1 } },
  ],
  note: 'Even in healthy people a very large fructose load ties up phosphate for a while and raises uric acid.',
};

const glycogen: Pathway = {
  id: 'glycogen',
  name: 'Glycogen breakdown',
  lessons: ['biochemistry-08'],
  intro: 'Liver glycogen feeds the blood; muscle glycogen feeds only the muscle. Each storage disease blocks one enzyme, and where that enzyme works tells you what the person shows.',
  start: 'Glycogen',
  steps: [
    { enzyme: 'Glycogen phosphorylase', to: 'Glucose 1-phosphate', does: 'Cuts with phosphate, not water. Stops four residues from a branch.', block: { name: 'McArdle disease (type V), when the muscle enzyme is missing', short: 'Fuel for the working muscle', signs: ['Cramps and weakness on exercise, and blood lactate that fails to rise'], why: 'The muscle cannot use its own glycogen, so it makes no lactate. The liver has a different phosphorylase; losing that one is Hers disease (type VI): a big liver and mild low glucose.' } },
    { enzyme: 'Debranching enzyme', to: 'A straight chain, which can be cut further', does: 'Moves three residues, then frees the one at the branch.', block: { name: 'Cori (Forbes) disease, type III', short: 'Blood glucose', signs: ['A big liver and mild low glucose, with stored glycogen that has very short branches'], why: 'Phosphorylase can trim only as far as the branches. Gluconeogenesis still works, so the low glucose is mild.' } },
    { enzyme: 'Phosphoglucomutase', to: 'Glucose 6-phosphate' },
    { enzyme: 'Glucose 6-phosphatase', to: 'Free glucose for the blood', where: 'Liver and kidney', block: { name: 'Von Gierke disease, type I', up: ['Glycogen', 'Lactate'], signs: ['Severe low glucose when fasting, a big liver and high lactate'], why: 'Both ways of feeding the blood end at this enzyme, so gluconeogenesis cannot help.' } },
  ],
  side: [{ at: 'Glycogen', enzyme: 'In lysosomes: acid maltase', to: 'Glucose', does: 'Missing in Pompe disease (type II): glycogen fills the lysosomes of every organ, with heart failure in infants.' }],
  signals: [
    { id: 'glucagon', label: 'Fasting (glucagon high), in the liver', effect: 'faster', acts: 'Glycogen phosphorylase', why: 'Glucagon → cAMP → protein kinase A → phosphorylase kinase → phosphorylase a. The same kinase switches glycogen synthase off.' },
    { id: 'glucagon-muscle', label: 'Adrenaline, in the muscle', effect: 'faster', acts: 'Glycogen phosphorylase', why: 'Adrenaline starts the same cAMP cascade in muscle. Glucagon cannot: muscle has no glucagon receptors.' },
    { id: 'insulin', label: 'A meal (insulin high)', effect: 'slower', acts: 'Glycogen phosphorylase', why: 'Insulin activates protein phosphatase 1, which removes the phosphates: phosphorylase goes off, glycogen synthase goes on, and glucose is stored.' },
  ],
  note: 'Liver enzyme missing: low glucose and a big liver. Muscle enzyme missing: cramps on exercise.',
};

const etc: Pathway = {
  id: 'etc',
  name: 'Electron transport chain',
  lessons: ['biochemistry-09'],
  intro: 'Electrons pass from NADH to oxygen. Complexes I, III and IV use the energy to pump H⁺ out, and the H⁺ flows back through ATP synthase to make ATP. Block one place and everything before it stays full of electrons.',
  per: 'one NADH',
  start: 'NADH',
  steps: [
    { enzyme: 'Complex I', to: 'Reduced coenzyme Q (QH₂)', energy: { 'H⁺ pumped': 4 }, does: 'Pumps 4 H⁺.', block: { name: 'Rotenone or amytal', signs: ['NADH cannot give up its electrons, but succinate still can, so some oxygen is used'], why: 'Succinate enters at Complex II, past the block, so part of the chain still runs.' } },
    { enzyme: 'Complex III', to: 'Reduced cytochrome c', energy: { 'H⁺ pumped': 4 }, does: 'Pumps 4 H⁺ (the Q cycle).', block: { name: 'Antimycin A', up: ['NADH'], signs: ['Neither NADH nor succinate can be used, and cytochrome c stays without electrons'], why: 'Both routes meet at coenzyme Q, before Complex III. What comes after the block is left oxidised.' } },
    { enzyme: 'Complex IV (cytochrome c oxidase)', to: 'H⁺ gradient (and water)', energy: { 'H⁺ pumped': 2 }, does: 'Gives the electrons to oxygen and pumps 2 H⁺.', block: { name: 'Cyanide or carbon monoxide', up: ['Reduced coenzyme Q (QH₂)', 'NADH'], signs: ['Cells stop using oxygen although the blood is full of it, and every carrier is full of electrons'], why: 'Cyanide binds the Fe³⁺ of haem a₃ and carbon monoxide its Fe²⁺. The last step stops, so the whole chain backs up.' } },
    { enzyme: 'ATP synthase', to: 'ATP', energy: { ATP: 2.5 }, does: 'H⁺ flows back through it and it makes ATP.', block: { name: 'Oligomycin', up: ['NADH'], signs: ['The H⁺ gradient is very steep, yet no ATP is made; adding an uncoupler makes oxygen use start again'], why: 'With its channel closed the H⁺ cannot flow back. The gradient becomes too steep to pump against, so electron flow stops too. An uncoupler lets the H⁺ back in by another way.' } },
  ],
  side: [{ at: 'Reduced coenzyme Q (QH₂)', enzyme: 'Complex II (succinate dehydrogenase)', to: 'Also makes QH₂, from succinate', does: 'It pumps no H⁺, which is why FADH₂ gives less ATP than NADH. Malonate blocks it.' }],
  signals: [
    { id: 'uncoupler', label: 'An uncoupler (dinitrophenol)', effect: 'faster', acts: 'Complex IV (cytochrome c oxidase)', also: ['Complex I', 'Complex III'], why: 'It carries H⁺ back across the membrane, so the pumps have nothing to push against: electrons flow and oxygen is used faster. But no ATP is made; the energy leaves as heat.' },
    { id: 'no-oxygen', label: 'No oxygen', effect: 'slower', acts: 'Complex IV (cytochrome c oxidase)', why: 'Oxygen takes the electrons at the end. Without it they have nowhere to go and the chain backs up to NADH.' },
  ],
  note: 'Inhibitor: oxygen use and ATP both stop. Uncoupler: oxygen use goes on or rises, ATP stops, heat rises.',
};

const krebs: Pathway = {
  id: 'krebs',
  name: 'The Krebs cycle',
  lessons: ['biochemistry-06'],
  intro: 'Eight reactions in the mitochondrial matrix take in two carbons as acetyl CoA, let two CO₂ go, and end where they began. One turn gives 3 NADH, 1 FADH₂ and 1 GTP, worth about 10 ATP.',
  per: 'one acetyl CoA (one turn)',
  start: 'Acetyl CoA + oxaloacetate',
  loop: { from: 0, back: 'Oxaloacetate takes the next acetyl CoA' },
  steps: [
    { enzyme: 'Citrate synthase', to: 'Citrate', does: 'Joins two carbons to four. Irreversible: the way into the cycle.' },
    { enzyme: 'Aconitase', to: 'Isocitrate', does: 'Moves the OH group so that it can be oxidised.', block: { name: 'Fluoroacetate, a rat poison', signs: ['Someone swallowed a rat poison that the first enzyme turns into fluorocitrate: the cycle halts and citrate accumulates'], why: 'Fluoroacetate joins CoA and is taken for acetyl CoA. The fluorocitrate made from it binds tightly to aconitase, so citrate cannot go on.' } },
    { enzyme: 'Isocitrate dehydrogenase', to: 'α-Ketoglutarate', energy: { NADH: 1 }, does: 'The first CO₂ leaves. A key control step.' },
    { enzyme: 'α-Ketoglutarate dehydrogenase complex', to: 'Succinyl CoA', energy: { NADH: 1 }, does: 'The second CO₂ leaves. It needs the same five coenzymes as pyruvate dehydrogenase, TPP (vitamin B₁) among them.', block: { name: 'Thiamine deficiency (beriberi)', up: ['Pyruvate'], signs: ['A malnourished man who drinks heavily, with nerve and heart disease; pyruvate is high in his blood'], why: 'Thiamine makes TPP, which this complex and pyruvate dehydrogenase both need. Pyruvate cannot get in, the cycle slows, and ATP falls.' } },
    { enzyme: 'Succinyl CoA synthetase', to: 'Succinate', energy: { GTP: 1 }, does: 'The only step that makes a high-energy phosphate directly.' },
    { enzyme: 'Succinate dehydrogenase', to: 'Fumarate', energy: { 'FADH₂': 1 }, does: 'Sits in the inner membrane: it is also Complex II of the electron transport chain.', block: { name: 'Malonate', signs: ['A molecule with nearly the shape of the real substrate takes its place, and no FADH₂ reaches the respiratory chain'], why: 'Malonate looks like succinate and competes for the same site, so succinate accumulates. More succinate would push the malonate out: that is competitive inhibition.' } },
    { enzyme: 'Fumarase', to: 'Malate', does: 'Adds water. It takes fumarate (trans) but not maleate (cis).' },
    { enzyme: 'Malate dehydrogenase', to: 'Oxaloacetate, ready again', energy: { NADH: 1 } },
  ],
  signals: [
    { id: 'exercise', label: 'A muscle contracts, so Ca²⁺ rises', effect: 'faster', acts: 'Isocitrate dehydrogenase', also: ['α-Ketoglutarate dehydrogenase complex'], why: 'Ca²⁺ activates isocitrate and α-ketoglutarate dehydrogenase. The signal that makes the muscle work also makes the ATP it will need.' },
    { id: 'rest', label: 'The cell rests: plenty of NADH and ATP', effect: 'slower', acts: 'Isocitrate dehydrogenase', also: ['Citrate synthase', 'α-Ketoglutarate dehydrogenase complex'], why: 'A high NADH/NAD⁺ ratio and high ATP hold back all three control enzymes: citrate synthase, isocitrate dehydrogenase and α-ketoglutarate dehydrogenase.' },
  ],
  note: 'Acetyl CoA cannot give net glucose: for the two carbons that come in, two leave as CO₂ in the same turn.',
};

const pentose: Pathway = {
  id: 'pentose',
  name: 'Pentose phosphate pathway',
  lessons: ['biochemistry-07'],
  intro: 'A side road off glycolysis, in the cytosol. It makes no ATP. It makes NADPH, which builds fat and protects red cells, and ribose 5-phosphate for DNA and RNA.',
  per: 'one glucose 6-phosphate',
  start: 'Glucose 6-phosphate',
  steps: [
    { enzyme: 'Glucose 6-phosphate dehydrogenase (G6PD)', to: '6-Phosphogluconolactone', energy: { NADPH: 1 }, does: 'The rate-limiting step. It works only with NADP⁺.', block: { name: 'G6PD deficiency', down: ['Reduced glutathione'], short: 'NADPH', signs: ['A man takes primaquine; within hours he is pale and breathless, with jaundice and tea-coloured urine'], why: 'Without NADPH glutathione cannot be kept reduced, so peroxides break the red cell’s membrane. Red cells suffer most because they have no mitochondria and no other source of NADPH.' } },
    { enzyme: 'Lactonase', to: '6-Phosphogluconate', does: 'Opens the ring with water.' },
    { enzyme: '6-Phosphogluconate dehydrogenase', to: 'Ribulose 5-phosphate', energy: { NADPH: 1 }, does: 'One carbon leaves as CO₂.' },
    { enzyme: 'Isomerase and epimerase', to: 'Ribose 5-phosphate and xylulose 5-phosphate', does: 'From here on the steps can run both ways.' },
    { enzyme: 'Transketolase and transaldolase', to: 'Fructose 6-phosphate + glyceraldehyde 3-phosphate', does: 'Swap two and three carbons between sugars, back to glycolysis. Transketolase needs TPP (vitamin B₁).', block: { name: 'Transketolase without its vitamin B₁ (TPP)', signs: ['NADPH is still made, but the leftover pentoses cannot be sent back to glycolysis'], why: 'Transketolase moves two-carbon units and needs TPP to hold them. The oxidative steps before it need NADP⁺, not TPP, so they go on.' } },
  ],
  signals: [
    { id: 'building', label: 'The liver builds fat and uses up NADPH, so NADP⁺ rises', effect: 'faster', acts: 'Glucose 6-phosphate dehydrogenase (G6PD)', why: 'NADP⁺ is the substrate that G6PD waits for. The more NADPH is spent, the more NADP⁺ there is and the faster it is replaced.' },
    { id: 'plenty', label: 'NADPH piles up unused', effect: 'slower', acts: 'Glucose 6-phosphate dehydrogenase (G6PD)', why: 'NADPH competes with NADP⁺ for G6PD, so the pathway turns itself down when there is enough.' },
  ],
  note: 'First half: one way, makes NADPH. Second half: both ways, makes ribose or sends the carbons back to glycolysis.',
};

const betaOxidation: Pathway = {
  id: 'beta-oxidation',
  name: 'β-Oxidation',
  lessons: ['biochemistry-10'],
  intro: 'A fatty acid is activated outside the mitochondrion, carried in by carnitine, then cut two carbons at a time: oxidise, hydrate, oxidise, split. The shorter chain goes round again.',
  per: 'getting in and one turn',
  start: 'Fatty acid',
  loop: { from: 2, back: 'The shorter chain goes round again' },
  steps: [
    { enzyme: 'Acyl CoA synthetase', to: 'Acyl CoA outside', where: 'Outer mitochondrial membrane', energy: { ATP: -2 }, does: 'ATP goes all the way to AMP, so it costs 2 ATP.' },
    { enzyme: 'CPT I, with carnitine', to: 'Acyl CoA in the matrix', where: 'Mitochondrial membranes', does: 'The chain rides in on carnitine and gets a CoA again inside (CPT II). The main control point.', block: { name: 'Malonyl CoA, made while the liver is making fat', signs: ['After a big meal the chains are activated, yet none of them reaches the matrix'], why: 'Malonyl CoA is the first product of fat synthesis and it blocks CPT I. So fat is not burned while it is being made.' } },
    { enzyme: 'Acyl CoA dehydrogenase', to: 'trans-Enoyl CoA', where: 'Matrix', energy: { 'FADH₂': 1 }, does: 'The first oxidation. There are three, for long, medium and short chains.', block: { name: 'MCAD deficiency', signs: ['Long chains start normally, but the shortening stops when the chain is of medium length'], why: 'Each length of chain has its own first enzyme. MCAD takes chains of 6 to 12 carbons, so chains of that length pile up. It is thought to be one of the commonest inborn errors.' } },
    { enzyme: 'Enoyl CoA hydratase', to: '3-Hydroxyacyl CoA', where: 'Matrix', does: 'Adds water.' },
    { enzyme: 'β-Hydroxyacyl CoA dehydrogenase', to: 'β-Ketoacyl CoA', where: 'Matrix', energy: { NADH: 1 }, does: 'The second oxidation.' },
    { enzyme: 'Thiolase', to: 'Acetyl CoA + a chain two carbons shorter', where: 'Matrix', does: 'A new CoA splits the chain.' },
  ],
  signals: [
    { id: 'meal', label: 'A meal (insulin high), so malonyl CoA rises', effect: 'slower', acts: 'CPT I, with carnitine', why: 'Insulin activates acetyl CoA carboxylase, which makes malonyl CoA, and that blocks the way into the mitochondrion.' },
    { id: 'energy', label: 'The cell is short of ATP, so AMP rises', effect: 'faster', acts: 'CPT I, with carnitine', why: 'AMP switches on AMPK, which switches acetyl CoA carboxylase off. Malonyl CoA falls and CPT I is free.' },
  ],
  note: 'FAD in the first oxidation, NAD⁺ in the second: the same order as in the Krebs cycle from succinate to oxaloacetate.',
};

export const HB1_PATHWAYS: readonly Pathway[] = [glycolysis, krebs, etc, gluconeogenesis, glycogen, pentose, galactose, fructose, betaOxidation];
