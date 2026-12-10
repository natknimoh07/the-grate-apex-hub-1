// Biochemistry → Free Radicals and Oxygen Toxicity: more practice questions for lesson 6 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/free-radicals-and-oxygen-toxicity/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 Atherosclerosis ────────────────────────────────────────────
  mcq('lq6-1-1', 'atherosclerosis-ros', 'What begins atherosclerosis?', 'Endothelial dysfunction', ['A lung infection', 'A low-fat diet', 'A fall in blood pressure'], { explanation: 'The lining stops working.' }),
  mcq('lq6-1-2', 'atherosclerosis-ros', 'What happens to LDL in the wall?', 'It is trapped and oxidised', ['It is cleared at once', 'It is made into HDL', 'It is converted to glucose'], { explanation: 'Exposed to oxidants.' }),
  mcq('lq6-1-3', 'atherosclerosis-ros', 'Which adhesion molecules catch monocytes?', 'VCAM-1 and ICAM-1', ['Integrins and cadherins', 'Albumin and globulin', 'Insulin and glucagon'], { explanation: 'Switched on by oxidised LDL.' }),
  mcq('lq6-1-4', 'atherosclerosis-ros', 'What do monocytes become in the wall?', 'Macrophages', ['Platelets', 'Red cells', 'Neutrophils'], { explanation: 'They swallow oxidised LDL.' }),
  mcq('lq6-1-5', 'atherosclerosis-ros', 'What gives early plaques yellow streaks?', 'Foam cells', ['Calcium', 'Iron', 'Fibrin'], { explanation: 'Lipid droplets.' }),
  mcq('lq6-1-6', 'atherosclerosis-ros', 'Which species most likely oxidises LDL?', 'Peroxynitrite (as ONOOH)', ['Superoxide', 'Hydrogen peroxide in the fed state', 'Nitric oxide'], { explanation: 'The others cannot do it directly.' }),
  mcq('lq6-1-7', 'atherosclerosis-ros', 'What forms the fibrous cap?', 'Collagen laid down by smooth muscle cells', ['Fibrin from platelets', 'Elastin from neutrophils in the liver in most tissues', 'Keratin from skin'], { explanation: 'Slide text.' }),
  mcq('lq6-1-8', 'atherosclerosis-ros', 'What do matrix metalloproteinases do?', 'Digest the fibrous cap', ['Build the cap', 'Remove lipid', 'Carry cholesterol as part of the pathway'], { explanation: 'Can cause rupture.' }),
  mcq('lq6-1-9', 'atherosclerosis-ros', 'What happens when the cap ruptures?', 'Platelets pile on the exposed core and a thrombus forms', ['The plaque heals at once at the same time in healthy people', 'The artery widens', 'LDL falls'], { explanation: 'Can block an artery.' }),
  mcq('lq6-1-10', 'atherosclerosis-ros', 'How do ROS affect hypertension?', 'They impair vessel relaxation', ['They lower blood pressure in most tissues', 'They clear salt', 'They strengthen vessels'], { explanation: 'Slide text.' }),
  tf({ id: 'lq6-1-11', conceptId: 'atherosclerosis-ros', statement: 'Foam cells release cytokines that keep inflammation going.', answer: true, explanation: '2026 slide 40.' }),
  // ─── S2 Ischaemia–reperfusion injury ───────────────────────────────
  mcq('lq6-2-1', 'iri-mechanism', 'What is ischaemia?', 'An inadequate blood supply', ['Excess blood supply', 'Excess oxygen', 'Low blood pressure only during the first step'], { explanation: 'Too little oxygen and nutrients.' }),
  mcq('lq6-2-2', 'iri-mechanism', 'What usually causes it in the heart and brain?', 'A ruptured plaque with a thrombus blocking an artery', ['A tumour', 'An infection', 'A fall in iron in healthy people under normal conditions'], { explanation: 'Slide text.' }),
  mcq('lq6-2-3', 'iri-mechanism', 'What does ATP break down to in ischaemia?', 'Hypoxanthine', ['Glucose', 'Urea', 'Pyruvate in the cell'], { explanation: 'Via adenosine and inosine.' }),
  mcq('lq6-2-4', 'iri-mechanism', 'How does xanthine dehydrogenase change?', 'It becomes xanthine oxidase, passing electrons to oxygen', ['It becomes catalase', 'It passes electrons to NAD⁺ more in most cells in the liver', 'It stops working'], { explanation: 'Oxidation or protease clipping.' }),
  mcq('lq6-2-5', 'iri-mechanism', 'What does xanthine oxidase release when oxygen returns?', 'Superoxide and hydrogen peroxide', ['Water only', 'Carbon dioxide only under normal conditions', 'Nitric oxide'], { explanation: 'Burst of ROS.' }),
  mcq('lq6-2-6', 'iri-mechanism', 'Which exchanger swaps H⁺ for Na⁺ in ischaemia?', 'The Na⁺/H⁺ exchanger', ['The Na⁺/K⁺ pump', 'The Cl⁻/HCO₃⁻ exchanger', 'The Ca²⁺ pump'], { explanation: 'To remove acid.' }),
  mcq('lq6-2-7', 'iri-mechanism', 'What then brings calcium in?', 'The Na⁺/Ca²⁺ exchanger', ['The Na⁺/H⁺ exchanger in the fed state', 'The K⁺ channel', 'The H⁺ pump'], { explanation: 'Calcium overload.' }),
  mcq('lq6-2-8', 'iri-mechanism', 'What opens in mitochondria on reperfusion?', 'The permeability transition pore', ['The calcium pump in the liver in most tissues', 'The ATP channel', 'The proton gate'], { explanation: 'Mitochondria swell.' }),
  mcq('lq6-2-9', 'iri-mechanism', 'What does mitochondrial cytochrome c release trigger?', 'Apoptosis', ['ATP synthesis', 'Glycolysis', 'DNA repair'], { explanation: 'Slide 44.' }),
  mcq('lq6-2-10', 'iri-mechanism', 'Which drug blocks xanthine oxidase?', 'Allopurinol', ['Aspirin as part of the pathway', 'Heparin', 'Insulin'], { explanation: 'Used to protect organs.' }),
  tf({ id: 'lq6-2-11', conceptId: 'iri-mechanism', statement: 'Restoring blood supply can add injury of its own.', answer: true, explanation: 'Reperfusion injury.' }),
  // ─── S3 Obesity and diabetes ───────────────────────────────────────
  mcq('lq6-3-1', 'obesity-diabetes-ros', 'What do enlarged fat cells and macrophages release?', 'Inflammatory cytokines', ['Antioxidants at the same time', 'Insulin', 'Haemoglobin'], { explanation: 'IL-1β, IL-6, MCP-1, TNF-α.' }),
  mcq('lq6-3-2', 'obesity-diabetes-ros', 'What does glutathione S-transferase A4 remove?', 'Toxic aldehydes such as 4-hydroxynonenal', ['Iron', 'Superoxide in most tissues in the cell in the fed state', 'Glucose'], { explanation: 'Lower in obesity.' }),
  mcq('lq6-3-3', 'obesity-diabetes-ros', 'How does high glucose raise ROS?', 'It increases mitochondrial electron flow and leakage', ['It removes oxygen', 'It adds antioxidants', 'It lowers temperature during the first step in most cells'], { explanation: 'Plus glycation products.' }),
  mcq('lq6-3-4', 'obesity-diabetes-ros', 'What are AGEs?', 'Advanced glycation end products', ['Antioxidant glycoproteins', 'Amino acid gene enzymes', 'Aldehyde glutathione esters in healthy people'], { explanation: 'They generate ROS.' }),
  mcq('lq6-3-5', 'obesity-diabetes-ros', 'Why are β-cells vulnerable?', 'They have low antioxidant enzyme levels', ['They have excess catalase in the cell in the fed state', 'They lack mitochondria', 'They make no insulin'], { explanation: '2026 slide 50.' }),
  mcq('lq6-3-6', 'obesity-diabetes-ros', 'How does the polyol pathway harm nerves?', 'It uses up NADPH, leaving less glutathione', ['It makes extra NADPH in most cells in the liver', 'It adds vitamin C', 'It blocks glucose'], { explanation: 'Plus osmotic damage.' }),
  mcq('lq6-3-7', 'obesity-diabetes-ros', 'What produces leaky new retinal vessels?', 'HIF-1α and VEGF activation', ['Insulin under normal conditions', 'Albumin', 'Iron'], { explanation: 'Reactive species and glycation products.' }),
  tf({ id: 'lq6-3-8', conceptId: 'obesity-diabetes-ros', statement: 'Oxidative stress and diabetes drive each other in a vicious circle.', answer: true, explanation: '2026 slide 54.' }),
  // ─── S4 Alzheimer’s, Parkinson’s and the brain ─────────────────────
  mcq('lq6-4-1', 'neurodegeneration-ros', 'About what fraction of resting oxygen does the brain use?', 'About a fifth', ['About 1%', 'About half in the fed state', 'About 90%'], { explanation: 'High mitochondrial activity.' }),
  mcq('lq6-4-2', 'neurodegeneration-ros', 'Why are brain membranes vulnerable?', 'They are rich in polyunsaturated fatty acids', ['They are rich in cholesterol only in the liver', 'They have no lipids', 'They are saturated'], { explanation: 'Easily peroxidised.' }),
  mcq('lq6-4-3', 'neurodegeneration-ros', 'Which neurotransmitter reacts with oxygen to make H₂O₂?', 'Dopamine', ['Acetylcholine', 'GABA', 'Glycine'], { explanation: 'Adds to the oxidant load.' }),
  mcq('lq6-4-4', 'neurodegeneration-ros', 'Which complex do reactive species inhibit?', 'Complex I', ['Complex IV', 'ATP synthase', 'Complex II'], { explanation: 'Then leaks more electrons.' }),
  mcq('lq6-4-5', 'neurodegeneration-ros', 'Which caspases are activated?', '3 and 9', ['1 and 2', '4 and 5', '7 and 10'], { explanation: 'Neuronal apoptosis.' }),
  mcq('lq6-4-6', 'neurodegeneration-ros', 'What is the ubiquitin–proteasome system for?', 'Destroying misfolded proteins', ['Making proteins as part of the pathway', 'Making ATP', 'Storing iron'], { explanation: 'When overwhelmed, proteins clump.' }),
  mcq('lq6-4-7', 'neurodegeneration-ros', 'Which protein forms Lewy bodies?', 'α-synuclein', ['Amyloid-β', 'Tau', 'Huntingtin at the same time'], { explanation: 'Parkinson’s disease.' }),
  mcq('lq6-4-8', 'neurodegeneration-ros', 'Which proteins form plaques and tangles in Alzheimer’s?', 'Amyloid-β and tau', ['α-synuclein and dopamine', 'Collagen and elastin', 'Albumin and globulin'], { explanation: 'Slide text.' }),
  mcq('lq6-4-9', 'neurodegeneration-ros', 'How may oxidation relate to rheumatoid arthritis?', 'It alters self proteins into neo-antigens', ['It lowers immunity', 'It protects joints', 'It repairs cartilage in most tissues in the cell'], { explanation: '2026 slide 64.' }),
  tf({ id: 'lq6-4-10', conceptId: 'neurodegeneration-ros', statement: 'Some brain regions are rich in iron, which catalyses hydroxyl radical formation.', answer: true, explanation: 'Slide text.' }),
  // ─── S5 Free radicals and ageing ───────────────────────────────────
  mcq('lq6-5-1', 'ageing-theory', 'Who proposed the free radical theory of ageing?', 'Denham Harman', ['Linus Pauling', 'Hans Krebs', 'Alexander Fleming'], { explanation: '1956.' }),
  mcq('lq6-5-2', 'ageing-theory', 'What does the theory propose?', 'Radicals cause cumulative damage that is never fully repaired', ['Radicals protect against ageing', 'Ageing has no cause', 'Ageing is caused by antioxidants during the first step in most cells'], { explanation: '2026 slide 51.' }),
  mcq('lq6-5-3', 'ageing-theory', 'What is senescence?', 'A permanent arrest of cell division', ['Rapid division in healthy people under normal conditions', 'Cell death', 'Cell fusion'], { explanation: 'Reactive species can drive it.' }),
  mcq('lq6-5-4', 'ageing-theory', 'What is hormesis?', 'A beneficial effect of a mild stress', ['A harmful effect of a mild stress in the cell', 'An effect of an antioxidant only', 'A type of cell death'], { explanation: 'Switches on defences.' }),
  mcq('lq6-5-5', 'ageing-theory', 'Why might antioxidant supplements not slow ageing?', 'Mild oxidative stress is useful and they may blunt it', ['They are poisonous', 'They are never absorbed in most cells in the liver in most tissues', 'They add radicals'], { explanation: 'Whereas exercise helps.' }),
  mcq('lq6-5-6', 'ageing-theory', 'What is health span?', 'The number of years lived in good health', ['The total lifespan', 'The years of exercise under normal conditions', 'The years of work'], { explanation: 'Distinct from lifespan.' }),
  tf({ id: 'lq6-5-7', conceptId: 'ageing-theory', statement: 'Ageing probably results from several effects acting together.', answer: true, explanation: 'Slide text.' }),
];
