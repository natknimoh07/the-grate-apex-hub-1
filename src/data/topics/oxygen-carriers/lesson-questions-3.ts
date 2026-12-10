// Biochemistry → Oxygen Carriers: 50 more practice questions for lesson 3 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/oxygen-carriers/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Haemoglobin A ──────────────────────────────────────────────
  mcq('lq3-1-1', 'haemoglobin-structure', 'How many chains does adult haemoglobin A have?', 'Four, two α and two β', ['Two, one α and one β', 'Six, three α and three β', 'One'], { explanation: 'α₂β₂.' }),
  mcq('lq3-1-2', 'haemoglobin-structure', 'How many amino acids does the α chain have?', '141', ['146', '153', '100'], { explanation: 'The β chain has 146.' }),
  mcq('lq3-1-3', 'haemoglobin-structure', 'How many amino acids does the β chain have?', '146', ['141', '153', '200'], { explanation: 'Slide 25.' }),
  mcq('lq3-1-4', 'haemoglobin-structure', 'How big is the haemoglobin molecule?', 'About 55 Å across', ['About 5.5 Å across', 'About 550 Å across', 'About 5 μm across'], { explanation: 'Roughly spherical.' }),
  mcq('lq3-1-5', 'haemoglobin-structure', 'Where do the four haems sit?', 'In pockets near the surface, far apart', ['Packed together in the centre in most tissues', 'Bonded to one another', 'Outside the protein'], { explanation: 'Slide 24.' }),
  mcq('lq3-1-6', 'haemoglobin-structure', 'Which chains does each α chain contact?', 'Both β chains', ['Only the other α chain', 'Only one β chain', 'No other chain'], { explanation: 'Slide 24.' }),
  mcq('lq3-1-7', 'haemoglobin-structure', 'What gives haemoglobin its special properties?', 'Four chains packed together influencing each other', ['A single very large chain', 'A very high content of iron during the first step in most cells', 'A coat of lipid'], { explanation: 'Compared with myoglobin.' }),
  tf({ id: 'lq3-1-8', conceptId: 'haemoglobin-structure', statement: 'Each haemoglobin chain folds much like myoglobin.', answer: true, explanation: 'Globin fold.' }),
  tf({ id: 'lq3-1-9', conceptId: 'haemoglobin-structure', statement: 'Adult haemoglobin A has the composition α₂γ₂.', answer: false, explanation: 'α₂β₂; α₂γ₂ is fetal.' }),
  // ─── S2 An allosteric protein ──────────────────────────────────────
  mcq('lq3-2-1', 'allostery', 'What is an allosteric interaction?', 'An interaction between two spatially separate sites on a protein', ['A bond between two haem iron atoms in healthy people under normal conditions', 'A reaction at the active site only', 'A reaction in the cell membrane'], { explanation: 'Slide 30.' }),
  mcq('lq3-2-2', 'allostery', 'What does the word allosteric mean?', 'Other shape', ['Same shape', 'Small shape', 'Broken shape'], { explanation: 'A bound molecule changes the shape.' }),
  mcq('lq3-2-3', 'allostery', 'Which molecules regulate haemoglobin’s oxygen binding?', 'H⁺, CO₂ and 2,3-BPG', ['Na⁺, K⁺ and glucose', 'Insulin, glucagon and cortisol', 'ATP, ADP and AMP'], { explanation: 'Slide 30.' }),
  mcq('lq3-2-4', 'allostery', 'Where do these molecules bind?', 'Far from the haems', ['At the iron atoms', 'At the proximal histidine', 'At the oxygen-binding site'], { explanation: 'Slide 31.' }),
  mcq('lq3-2-5', 'allostery', 'What is 2,3-BPG?', 'An organic phosphate made in red cells', ['A protein made in the liver in the cell in the fed state', 'A vitamin made in the gut', 'A lipid made in muscle'], { explanation: 'Also 2,3-DPG.' }),
  mcq('lq3-2-6', 'allostery', 'How does oxygen act allosterically?', 'Binding to one haem changes the affinity of the others', ['Binding to one haem blocks the others', 'Binding to one haem removes the iron', 'Binding to one haem destroys the globin'], { explanation: 'Cooperativity.' }),
  tf({ id: 'lq3-2-7', conceptId: 'allostery', statement: 'Haemoglobin is the classic allosteric protein.', answer: true, explanation: 'Slide 31.' }),
  tf({ id: 'lq3-2-8', conceptId: 'allostery', statement: 'Myoglobin shows allosteric effects from CO₂.', answer: false, explanation: 'It does not.' }),
  // ─── S3 T ↔ R switch ───────────────────────────────────────────────
  mcq('lq3-3-1', 'allostery', 'Which state is deoxyhaemoglobin in?', 'The tense (T) state', ['The relaxed (R) state', 'A halfway state', 'A denatured state'], { explanation: 'Low affinity.' }),
  mcq('lq3-3-2', 'allostery', 'Which state is oxyhaemoglobin in?', 'The relaxed (R) state', ['The tense (T) state under normal conditions', 'A halfway state', 'A denatured state'], { explanation: 'High affinity.' }),
  mcq('lq3-3-3', 'allostery', 'What holds the T state together?', 'Salt bridges and hydrogen bonds between chains', ['Disulphide bonds only', 'Covalent bonds to haem in the fed state at the same time', 'Peptide bonds'], { explanation: 'Slide 33.' }),
  mcq('lq3-3-4', 'allostery', 'Which contact is large and changes little?', 'α₁β₁', ['α₁β₂', 'α₁α₂', 'β₁β₂'], { explanation: 'Stabilising.' }),
  mcq('lq3-3-5', 'allostery', 'Which contact is the functional contact where the change happens?', 'α₁β₂', ['α₁β₁', 'α₂β₂ only', 'Within one chain'], { explanation: 'Slide 32.' }),
  mcq('lq3-3-6', 'allostery', 'How is the α₁β₂ interface described?', 'Dovetailed, like interlocking teeth', ['Smooth, like a ball joint in the liver', 'Covalent, like a staple', 'Flexible, like a hinge'], { explanation: 'Only two positions.' }),
  mcq('lq3-3-7', 'allostery', 'Which bond holds the T state at the α₁β₂ interface?', 'Tyr α₁ C7 to Asp β₂ G1', ['Asp α₁ G1 to Asn β₂ G4', 'Arg α₁ to Glu β₁', 'His α₁ to Lys β₁'], { explanation: 'Slide 33.' }),
  mcq('lq3-3-8', 'allostery', 'Which bond forms in the R state?', 'Asp α₁ G1 to Asn β₂ G4', ['Tyr α₁ C7 to Asp β₂ G1', 'Lys α₂ to Glu β₁', 'Arg α₂ to Asp α₁'], { explanation: 'Slide 33.' }),
  mcq('lq3-3-9', 'allostery', 'What happens when oxygen binds the iron?', 'The iron moves into the haem plane, pulling the proximal histidine and helix', ['The iron leaves the haem', 'The haem leaves the globin as part of the pathway during the first step in most cells', 'The globin unfolds'], { explanation: 'Triggers the change.' }),
  mcq('lq3-3-10', 'allostery', 'What happens to the salt bridges?', 'They break, pushing the molecule towards R', ['They form, pushing the molecule towards T at the same time', 'They move into the haem', 'They are unaffected'], { explanation: 'Slide 33.' }),
  tf({ id: 'lq3-3-11', conceptId: 'allostery', statement: 'There is no stable halfway state between T and R.', answer: true, explanation: 'The molecule snaps between them.' }),
  tf({ id: 'lq3-3-12', conceptId: 'allostery', statement: 'The R state has a lower oxygen affinity than the T state.', answer: false, explanation: 'Higher.' }),
  // ─── S4 Myoglobin vs haemoglobin binding ───────────────────────────
  mcq('lq3-4-1', 'mb-vs-hb-binding', 'What is cooperativity?', 'Binding one oxygen makes the next easier', ['Binding one oxygen makes the next harder', 'Binding one oxygen has no effect on the next', 'Binding one oxygen releases the others'], { explanation: 'Haemoglobin only.' }),
  mcq('lq3-4-2', 'mb-vs-hb-binding', 'Why does the first oxygen bind weakly?', 'It must bind the T state, which has low affinity', ['It binds the R state, which has low affinity in most tissues', 'It must break the haem apart', 'It must bind carbon dioxide first'], { explanation: 'Many bonds must be broken.' }),
  mcq('lq3-4-3', 'mb-vs-hb-binding', 'Why do later oxygens bind more easily?', 'Earlier ones break bonds and push the molecule towards R', ['Earlier ones add bonds and push the molecule towards T during the first step', 'Earlier ones make more haem', 'Earlier ones move the iron out of the plane'], { explanation: 'Slide 35.' }),
  mcq('lq3-4-4', 'mb-vs-hb-binding', 'Does myoglobin show cooperativity?', 'No, it has a single chain', ['Yes, it has four chains', 'Yes, but only at low pH', 'No, because it has no haem'], { explanation: 'Slide 37.' }),
  mcq('lq3-4-5', 'mb-vs-hb-binding', 'Which factors stabilise the T state of haemoglobin?', 'Low pH, carbon dioxide and 2,3-BPG', ['High pH, oxygen and glucose', 'Calcium, iron and zinc', 'Insulin, glucagon and cortisol'], { explanation: 'All three lower affinity.' }),
  mcq('lq3-4-6', 'mb-vs-hb-binding', 'Why does myoglobin suit its role?', 'It stores oxygen and holds it until the cell is very short', ['It loads oxygen in lungs and unloads in tissues in the cell', 'It carries carbon dioxide to the lungs', 'It buffers acid in the cell'], { explanation: 'Slide 35.' }),
  tf({ id: 'lq3-4-7', conceptId: 'mb-vs-hb-binding', statement: 'Myoglobin is regulated by 2,3-BPG.', answer: false, explanation: 'Only haemoglobin is.' }),
  tf({ id: 'lq3-4-8', conceptId: 'mb-vs-hb-binding', statement: 'Haemoglobin must load oxygen in the lungs and unload it in the tissues.', answer: true, explanation: 'Its role.' }),
  // ─── S5 The oxygen dissociation curve ──────────────────────────────
  mcq('lq3-5-1', 'dissociation-curve', 'What does the oxygen dissociation curve plot?', 'Saturation against the partial pressure of oxygen', ['Haemoglobin against time in most cells in the liver', 'Oxygen against pH', 'Iron against temperature'], { explanation: 'Slide 36.' }),
  mcq('lq3-5-2', 'dissociation-curve', 'What shape is myoglobin’s curve?', 'Hyperbolic', ['Sigmoid', 'Linear', 'Bell-shaped'], { explanation: 'Non-cooperative.' }),
  mcq('lq3-5-3', 'dissociation-curve', 'What shape is haemoglobin’s curve?', 'Sigmoid', ['Hyperbolic', 'Linear', 'Flat'], { explanation: 'Cooperative.' }),
  mcq('lq3-5-4', 'dissociation-curve', 'What is P50?', 'The oxygen pressure at which half the sites are occupied', ['The pressure at full saturation under normal conditions as part of the pathway', 'The pressure at zero saturation', 'The pressure in the lungs'], { explanation: 'Slide 38.' }),
  mcq('lq3-5-5', 'dissociation-curve', 'What is myoglobin’s P50?', 'About 1 torr', ['About 26 torr', 'About 100 torr', 'About 760 torr'], { explanation: 'Very high affinity.' }),
  mcq('lq3-5-6', 'dissociation-curve', 'What is haemoglobin’s P50?', 'About 26 torr', ['About 1 torr', 'About 100 torr', 'About 760 torr'], { explanation: 'Slide 38.' }),
  mcq('lq3-5-7', 'dissociation-curve', 'What is the pO₂ in the alveoli?', 'About 100 torr', ['About 20 torr', 'About 1 torr', 'About 760 torr'], { explanation: 'Loading.' }),
  mcq('lq3-5-8', 'dissociation-curve', 'What is the pO₂ in capillaries of active muscle?', 'About 20 torr', ['About 100 torr', 'About 1 torr', 'About 760 torr'], { explanation: 'Unloading.' }),
  mcq('lq3-5-9', 'dissociation-curve', 'Why would myoglobin not suit transport?', 'It would hold nearly all its oxygen even at tissue pressures', ['It would lose all its oxygen in the lungs in the fed state at the same time', 'It would bind carbon dioxide instead', 'It would be destroyed in plasma'], { explanation: 'Almost saturated at both.' }),
  mcq('lq3-5-10', 'dissociation-curve', 'Why does haemoglobin suit transport?', 'Its P50 lies between lung and tissue pressures, on the steep part of the curve', ['Its P50 lies far above lung pressure', 'Its curve is hyperbolic', 'Its affinity is higher than myoglobin’s in the liver in most tissues in the cell'], { explanation: 'Loads and unloads.' }),
  mcq('lq3-5-11', 'dissociation-curve', 'What can myoglobin do in muscle capillaries?', 'Take oxygen from haemoglobin', ['Give oxygen to haemoglobin as part of the pathway', 'Bind carbon dioxide', 'Destroy haemoglobin'], { explanation: 'Higher affinity at every pressure.' }),
  tf({ id: 'lq3-5-12', conceptId: 'dissociation-curve', statement: 'At every pO₂ above zero myoglobin is more saturated than haemoglobin.', answer: true, explanation: 'Slide 37.' }),
  tf({ id: 'lq3-5-13', conceptId: 'dissociation-curve', statement: 'Haemoglobin is nearly saturated at 20 torr.', answer: false, explanation: 'It is much less saturated, so it unloads.' }),
];
