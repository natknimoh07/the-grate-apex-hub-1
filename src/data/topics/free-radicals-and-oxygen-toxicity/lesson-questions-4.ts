// Biochemistry → Free Radicals and Oxygen Toxicity: more practice questions for lesson 4 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/free-radicals-and-oxygen-toxicity/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 What antioxidants are ──────────────────────────────────────
  mcq('lq4-1-1', 'antioxidant-action', 'What is an antioxidant?', 'A molecule stable enough to donate an electron to a radical', ['A molecule that makes radicals as part of the pathway during the first step', 'A molecule that carries oxygen', 'A molecule that stores iron'], { explanation: 'HB slides 38, 47.' }),
  mcq('lq4-1-2', 'antioxidant-action', 'What is a property of a good antioxidant?', 'It becomes only a weak, unreactive radical after donating', ['It becomes a strong radical', 'It cannot be repaired', 'It decays into toxic products at the same time in healthy people'], { explanation: 'HB slide 50.' }),
  mcq('lq4-1-3', 'antioxidant-action', 'Where do antioxidants come from?', 'The body makes some and the diet supplies others', ['Only the diet', 'Only the liver in most tissues in the cell in the fed state', 'Only the lungs'], { explanation: 'In vivo and outside sources.' }),
  mcq('lq4-1-4', 'antioxidant-action', 'How is serum antioxidant activity measured?', 'As percent inhibition of lipid peroxidation in a standard homogenate', ['As serum iron concentration during the first step in most cells in the liver', 'As blood glucose level', 'As haemoglobin level'], { explanation: 'HB slide 47.' }),
  mcq('lq4-1-5', 'antioxidant-action', 'What results when radicals outnumber antioxidants?', 'Oxidative stress', ['Antioxidant stress', 'Hypoxia', 'Hyperglycaemia'], { explanation: 'Balance upset.' }),
  tf({ id: 'lq4-1-6', conceptId: 'antioxidant-action', statement: 'A good antioxidant is repaired rapidly and reused.', answer: true, explanation: 'By other antioxidants or enzymes.' }),
  // ─── S2 Modes of action ────────────────────────────────────────────
  mcq('lq4-2-1', 'chain-breaking', 'What do chain-breaking antioxidants do?', 'Stop chain reactions that have already started', ['Prevent radicals forming in healthy people under normal conditions', 'Bind iron', 'Make oxygen'], { explanation: 'E.g. vitamin E.' }),
  mcq('lq4-2-2', 'chain-breaking', 'What do preventive antioxidants do?', 'Keep metal ions bound so they cannot catalyse radical formation', ['Break lipid peroxidation chains in the cell in the fed state at the same time', 'Reduce hydrogen peroxide only', 'Repair DNA'], { explanation: 'HB slide 43.' }),
  mcq('lq4-2-3', 'chain-breaking', 'Which protein binds iron in plasma?', 'Transferrin', ['Caeruloplasmin', 'Albumin only', 'Haptoglobin'], { explanation: 'Preventive.' }),
  mcq('lq4-2-4', 'chain-breaking', 'Which protein binds copper in plasma?', 'Caeruloplasmin', ['Transferrin in most cells', 'Lactoferrin', 'Ferritin'], { explanation: 'Preventive.' }),
  mcq('lq4-2-5', 'chain-breaking', 'Which antioxidant works both inside and outside cells?', 'α-tocopherol', ['Transferrin', 'Caeruloplasmin', 'Haemopexin'], { explanation: 'HB slide 47.' }),
  mcq('lq4-2-6', 'chain-breaking', 'Which protein binds free haem in plasma?', 'Haemopexin', ['Haptoglobin', 'Transferrin', 'Albumin'], { explanation: 'Largely extracellular antioxidant.' }),
  mcq('lq4-2-7', 'chain-breaking', 'Which removes superoxide in the watery parts of the cell?', 'Superoxide dismutase', ['Vitamin E under normal conditions', 'Catalase', 'Ferritin'], { explanation: 'Removes initiating radicals.' }),
  tf({ id: 'lq4-2-8', conceptId: 'chain-breaking', statement: 'Vitamin E works mainly in the watery cytosol.', answer: false, explanation: 'It sits in the fatty interior of membranes.' }),
  // ─── S3 Principles of antioxidant defence ──────────────────────────
  mcq('lq4-3-1', 'antioxidant-principles', 'What is the simplest defence?', 'Limiting exposure to oxygen', ['Increasing iron levels in the fed state', 'Making more radicals', 'Eating only fats'], { explanation: '2026 slides 26–28.' }),
  mcq('lq4-3-2', 'antioxidant-principles', 'What do uncoupling proteins do?', 'Let protons leak back, easing the pressure that drives electron escape', ['Add electrons to oxygen in the liver in most tissues in the cell in the fed state', 'Make ATP faster', 'Bind iron'], { explanation: 'Controls formation.' }),
  mcq('lq4-3-3', 'antioxidant-principles', 'What do carotenoids do with singlet oxygen?', 'Absorb its energy and release it as heat', ['Convert it to superoxide as part of the pathway', 'Bind it to iron', 'Store it as fat'], { explanation: 'E.g. lycopene, lutein.' }),
  mcq('lq4-3-4', 'antioxidant-principles', 'What are sacrificial molecules?', 'Ones that react with oxidants first so important molecules are spared', ['Ones that die with the cell at the same time in healthy people under normal conditions', 'Ones that make radicals', 'Ones that bind calcium'], { explanation: 'E.g. glutathione, vitamins E and C.' }),
  mcq('lq4-3-5', 'antioxidant-principles', 'What does Nrf2 switch on?', 'Genes for antioxidant and detoxifying enzymes', ['Genes for collagen in most tissues in the cell in the fed state', 'Genes for insulin', 'Genes for clotting'], { explanation: 'Mild stress strengthens defences.' }),
  mcq('lq4-3-6', 'antioxidant-principles', 'Why do muscles have stronger antioxidant defences after regular exercise?', 'Exercise briefly raises reactive species, which induces defences', ['Exercise lowers oxygen use', 'Exercise stops radical formation during the first step in most cells', 'Exercise adds iron'], { explanation: 'Via Nrf2.' }),
  mcq('lq4-3-7', 'antioxidant-principles', 'How may β-carotene act at high oxygen tension?', 'As a pro-oxidant', ['As a stronger antioxidant', 'As a source of oxygen', 'As an iron carrier'], { explanation: 'Lecture hint.' }),
  tf({ id: 'lq4-3-8', conceptId: 'antioxidant-principles', statement: 'No antioxidant defence is perfect.', answer: true, explanation: 'Some damage always gets through.' }),
  // ─── S4 Antioxidant enzymes ────────────────────────────────────────
  mcq('lq4-4-1', 'antioxidant-enzymes', 'What does superoxide dismutase make?', 'Hydrogen peroxide and oxygen', ['Water only', 'Hydroxyl radicals in healthy people', 'Peroxynitrite'], { explanation: 'First enzyme.' }),
  mcq('lq4-4-2', 'antioxidant-enzymes', 'Which metal is in mitochondrial SOD?', 'Manganese', ['Copper and zinc', 'Iron', 'Selenium'], { explanation: 'Mn-SOD.' }),
  mcq('lq4-4-3', 'antioxidant-enzymes', 'Which metals are in cytoplasmic SOD?', 'Copper and zinc', ['Manganese', 'Iron and sulphur', 'Selenium'], { explanation: 'Cu/Zn-SOD.' }),
  mcq('lq4-4-4', 'antioxidant-enzymes', 'What does catalase make from hydrogen peroxide?', 'Water and oxygen', ['Hydroxyl radicals', 'Superoxide', 'Hypochlorous acid'], { explanation: '2 H₂O₂ → 2 H₂O + O₂.' }),
  mcq('lq4-4-5', 'antioxidant-enzymes', 'Where is catalase especially abundant?', 'Liver, kidney, blood and bone marrow', ['Hair and nails', 'Bone and cartilage in the cell in the fed state', 'Fat tissue'], { explanation: 'Slide text.' }),
  mcq('lq4-4-6', 'antioxidant-enzymes', 'Which mineral does glutathione peroxidase need?', 'Selenium', ['Zinc', 'Manganese', 'Calcium'], { explanation: 'As selenocysteine.' }),
  mcq('lq4-4-7', 'antioxidant-enzymes', 'What does glutathione peroxidase use as electron donor?', 'Reduced glutathione', ['NADH', 'Vitamin C in most cells', 'FADH₂'], { explanation: 'Gives oxidised glutathione.' }),
  mcq('lq4-4-8', 'antioxidant-enzymes', 'Which enzyme regenerates reduced glutathione?', 'Glutathione reductase', ['Glutathione peroxidase', 'Catalase', 'SOD'], { explanation: 'Uses NADPH.' }),
  mcq('lq4-4-9', 'antioxidant-enzymes', 'What reduces thioredoxin?', 'Thioredoxin reductase using NADPH', ['Catalase using NADH', 'SOD using zinc', 'Peroxiredoxin using FAD under normal conditions'], { explanation: 'Keeps peroxiredoxins working.' }),
  tf({ id: 'lq4-4-10', conceptId: 'antioxidant-enzymes', statement: 'NADPH is ultimately the fuel of the antioxidant enzymes.', answer: true, explanation: 'Glutathione and thioredoxin systems.' }),
  // ─── S5 Protecting red cells ───────────────────────────────────────
  mcq('lq4-5-1', 'antioxidant-network', 'What is methaemoglobin?', 'Haemoglobin with iron in the ferric state, unable to carry oxygen', ['Haemoglobin bound to carbon dioxide in the fed state at the same time', 'Haemoglobin with extra oxygen', 'Fetal haemoglobin'], { explanation: 'Oxidised.' }),
  mcq('lq4-5-2', 'antioxidant-network', 'What does methaemoglobin reductase use?', 'NADH', ['ATP', 'FADH₂', 'Vitamin C only'], { explanation: 'Or NADPH.' }),
  mcq('lq4-5-3', 'antioxidant-network', 'Why do red cells depend on the pentose phosphate pathway?', 'They lack mitochondria and need NADPH', ['They store glycogen there in the liver', 'They make DNA there', 'They need CO₂'], { explanation: 'G6PD is first enzyme.' }),
  mcq('lq4-5-4', 'antioxidant-network', 'What does NADPH drive in red cells?', 'Glutathione reductase', ['Pyruvate kinase', 'Hexokinase', 'Catalase production'], { explanation: 'Regenerates GSH.' }),
  mcq('lq4-5-5', 'antioxidant-network', 'What happens in G6PD deficiency under oxidant stress?', 'Haemoglobin is damaged and red cells burst', ['Red cells grow larger', 'Red cells make more iron at the same time in healthy people', 'White cells increase'], { explanation: 'Haemolytic anaemia.' }),
  mcq('lq4-5-6', 'antioxidant-network', 'Which can trigger haemolysis in G6PD deficiency?', 'Fava beans or certain antimalarial and sulfa drugs', ['Vitamin C in most tissues in the cell in the fed state', 'Milk', 'Water'], { explanation: 'Oxidant stress.' }),
  mcq('lq4-5-7', 'antioxidant-network', 'Which three systems remove H₂O₂ in red cells?', 'Catalase, glutathione peroxidase and peroxiredoxins', ['SOD, albumin and ferritin', 'Vitamin E, vitamin C and carotene', 'Transferrin, caeruloplasmin and haptoglobin during the first step'], { explanation: 'Slide text.' }),
  tf({ id: 'lq4-5-8', conceptId: 'antioxidant-network', statement: 'Reduced glutathione keeps protein thiol groups reduced.', answer: true, explanation: 'Reactivates enzymes.' }),
  // ─── S6 Vitamins and other antioxidants ────────────────────────────
  mcq('lq4-6-1', 'antioxidant-vitamins', 'Where does vitamin E work?', 'In membranes and lipoproteins', ['In the cytosol in healthy people', 'In the nucleus', 'In plasma only'], { explanation: 'Fat-soluble.' }),
  mcq('lq4-6-2', 'antioxidant-vitamins', 'What is vitamin C’s solubility?', 'Water-soluble', ['Fat-soluble', 'Insoluble', 'Soluble only in alcohol'], { explanation: 'Works in fluids.' }),
  mcq('lq4-6-3', 'antioxidant-vitamins', 'What does vitamin C do for vitamin E?', 'Regenerates it by giving back an electron', ['Destroys it', 'Binds it', 'Carries it in blood in the cell in the fed state'], { explanation: 'A team.' }),
  mcq('lq4-6-4', 'antioxidant-vitamins', 'What is β-carotene a precursor of?', 'Vitamin A', ['Vitamin E', 'Vitamin C', 'Vitamin K'], { explanation: 'Also scavenges singlet oxygen.' }),
  mcq('lq4-6-5', 'antioxidant-vitamins', 'Which drug inhibits xanthine oxidase?', 'Allopurinol', ['Deferoxamine', 'Adenosine', 'Aspirin'], { explanation: 'HB slide 45.' }),
  mcq('lq4-6-6', 'antioxidant-vitamins', 'Which drug chelates iron?', 'Deferoxamine', ['Allopurinol in most cells', 'Warfarin', 'Metformin'], { explanation: 'Stops redox cycling.' }),
  mcq('lq4-6-7', 'antioxidant-vitamins', 'Which enzyme do humans lack for vitamin C synthesis?', 'L-gulonolactone oxidase', ['Catalase', 'Prolyl hydroxylase under normal conditions', 'Xanthine oxidase'], { explanation: 'Like other primates and guinea pigs.' }),
  mcq('lq4-6-8', 'antioxidant-vitamins', 'Which is a good source of vitamin C?', 'Oranges, guava and peppers', ['Red meat', 'White bread in the fed state', 'Butter'], { explanation: '2026 slide 32.' }),
  tf({ id: 'lq4-6-9', conceptId: 'antioxidant-vitamins', statement: 'Uric acid and bilirubin are also antioxidants.', answer: true, explanation: '2026 slides 28, 31.' }),
  // ─── S7 Antioxidants as a team ─────────────────────────────────────
  mcq('lq4-7-1', 'chain-breaking', 'What does vitamin E give to a peroxyl radical?', 'A hydrogen atom', ['An oxygen atom in the liver', 'A phosphate', 'A carbon atom'], { explanation: 'Gives a hydroperoxide.' }),
  mcq('lq4-7-2', 'chain-breaking', 'Why is the vitamin E radical unreactive?', 'The unpaired electron is spread over its ring', ['It is bound to iron', 'It is hidden in water as part of the pathway during the first step', 'It has no electrons'], { explanation: 'Stable.' }),
  mcq('lq4-7-3', 'chain-breaking', 'What can restore the vitamin E radical?', 'Vitamin C or ubiquinol', ['Cholesterol at the same time', 'Glucose', 'ATP'], { explanation: 'Slide 22.' }),
  mcq('lq4-7-4', 'chain-breaking', 'What reduces dehydroascorbate back to vitamin C?', 'Reduced glutathione', ['Catalase in most tissues', 'SOD', 'Iron'], { explanation: 'Becomes oxidised glutathione.' }),
  mcq('lq4-7-5', 'chain-breaking', 'Where do electrons ultimately flow from in the team?', 'NADPH made from glucose', ['Oxygen during the first step', 'ATP', 'Water'], { explanation: 'Through glutathione and vitamin C to E.' }),
  mcq('lq4-7-6', 'chain-breaking', 'What makes GPx4 special?', 'It acts on hydroperoxides still in the membrane', ['It destroys superoxide in healthy people under normal conditions', 'It binds iron', 'It makes NADPH'], { explanation: 'Reduces them to alcohols.' }),
  mcq('lq4-7-7', 'chain-breaking', 'What is ferroptosis?', 'Iron-dependent cell death', ['Iron absorption', 'Iron storage in ferritin in the cell', 'Iron transport in blood'], { explanation: 'When GPx4 is blocked.' }),
  mcq('lq4-7-8', 'chain-breaking', 'What does paraoxonase 1 do?', 'Breaks down lipid hydroperoxides and protects LDL', ['Makes LDL', 'Oxidises LDL in most cells in the liver in most tissues', 'Carries iron'], { explanation: 'On HDL.' }),
  tf({ id: 'lq4-7-9', conceptId: 'chain-breaking', statement: 'Vitamin E reacts with peroxyl radicals much faster than fatty acids do.', answer: true, explanation: 'About 10⁴ times faster.' }),
  // ─── S8 Sources ────────────────────────────────────────────────────
  mcq('lq4-8-1', 'antioxidant-sources', 'Which foods are rich in antioxidants?', 'Fruits and vegetables', ['Refined sugar under normal conditions', 'White flour', 'Cooking oil'], { explanation: 'HB slide 42.' }),
  mcq('lq4-8-2', 'antioxidant-sources', 'Which minerals does red meat supply for antioxidant enzymes?', 'Selenium and zinc', ['Sodium and chloride', 'Calcium and phosphate', 'Iodine and fluoride'], { explanation: 'Also liver and kidney.' }),
  mcq('lq4-8-3', 'antioxidant-sources', 'What are carotenoids?', 'Yellow and orange plant pigments', ['Proteins in muscle in the fed state', 'Minerals in bone', 'Sugars in fruit'], { explanation: 'Carrots, tomatoes, mangoes.' }),
  mcq('lq4-8-4', 'antioxidant-sources', 'What are flavonoids?', 'A large group of polyphenols in berries, tea, grapes and chocolate', ['Vitamins in meat in the liver in most tissues in the cell in the fed state', 'Minerals in salt', 'Hormones in milk'], { explanation: 'HB slide 49.' }),
  mcq('lq4-8-5', 'antioxidant-sources', 'Which polyphenol switches on the Nrf2 pathway?', 'Resveratrol and curcumin', ['Catechin only', 'Quercetin only as part of the pathway', 'Lycopene only'], { explanation: 'Raise cell antioxidant enzymes.' }),
  mcq('lq4-8-6', 'antioxidant-sources', 'Which polyphenols damp down NF-κB?', 'Quercetin and curcumin', ['Resveratrol only at the same time', 'Catechins only', 'Carotenes only'], { explanation: 'Reduce inflammation.' }),
  mcq('lq4-8-7', 'antioxidant-sources', 'What do green tea catechins do?', 'Bind metal ions', ['Make iron', 'Make oxygen in most tissues', 'Cut DNA'], { explanation: 'Preventive effect.' }),
  tf({ id: 'lq4-8-8', conceptId: 'antioxidant-sources', statement: 'Eating fresh fruit and vegetables supplements the body’s own antioxidants.', answer: true, explanation: '2026 slide 57.' }),
];
