// Biochemistry → Oxygen Carriers: 50 more practice questions for lesson 5 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/oxygen-carriers/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 What thalassaemia is ───────────────────────────────────────
  mcq('lq5-1-1', 'thal-basics', 'What is thalassaemia?', 'An inherited disorder in which too little of one globin chain is made', ['An inherited disorder in which an abnormal globin chain is made at the same time', 'An acquired disorder caused by iron lack', 'An infection of red cells by a parasite'], { explanation: 'Slide 2.' }),
  mcq('lq5-1-2', 'thal-basics', 'How does it differ from sickle cell disease?', 'Too little of a normal chain rather than an abnormal chain', ['An abnormal chain rather than too little of a normal one in most tissues', 'Too much of a normal chain', 'No globin at all'], { explanation: 'Quantity, not quality.' }),
  mcq('lq5-1-3', 'thal-basics', 'What happens to unpaired chains?', 'They clump and precipitate inside developing red cells', ['They form normal haemoglobin', 'They are excreted in the urine during the first step in most cells', 'They bind iron in plasma'], { explanation: 'Damaging the membrane.' }),
  mcq('lq5-1-4', 'thal-basics', 'What is ineffective erythropoiesis?', 'Many red cells are destroyed in the marrow before release', ['Too many red cells are released', 'Red cells are made in the liver only in healthy people under normal conditions', 'Red cells never form'], { explanation: 'The marrow expands.' }),
  mcq('lq5-1-5', 'thal-basics', 'Where are thalassaemia genes commonest?', 'From the Mediterranean through Africa and the Middle East to Southeast Asia', ['Northern Europe and North America in the cell in the fed state at the same time', 'Australia and the Pacific only', 'The Arctic and Antarctic'], { explanation: 'Slide 3.' }),
  mcq('lq5-1-6', 'thal-basics', 'Why are the genes frequent there?', 'Carriers are partly protected against severe malaria', ['Carriers resist tuberculosis in most cells in the liver', 'Carriers resist cholera', 'Carriers have more iron'], { explanation: 'Like sickle cell.' }),
  mcq('lq5-1-7', 'thal-basics', 'What does β⁺ mean?', 'A gene that makes some but less β chain', ['A gene that makes extra β chain under normal conditions', 'A gene that makes no β chain', 'A gene that makes α chain'], { explanation: 'Slide 19.' }),
  mcq('lq5-1-8', 'thal-basics', 'What does β⁰ mean?', 'A gene that makes no β chain', ['A gene that makes some β chain', 'A gene that makes extra β chain', 'A gene that makes γ chain'], { explanation: 'Abolished.' }),
  tf({ id: 'lq5-1-9', conceptId: 'thal-basics', statement: 'The harm comes only from the missing chain.', answer: false, explanation: 'Also from the chain in excess.' }),
  tf({ id: 'lq5-1-10', conceptId: 'thal-basics', statement: 'Thalassaemia distribution matches that of falciparum malaria.', answer: true, explanation: 'Slide 3.' }),
  // ─── S2 Alpha thalassaemia ─────────────────────────────────────────
  mcq('lq5-2-1', 'alpha-thal', 'How many α-globin genes does a person have?', 'Four', ['Two', 'Six', 'Eight'], { explanation: 'Two on each chromosome 16.' }),
  mcq('lq5-2-2', 'alpha-thal', 'What usually causes alpha thalassaemia?', 'Gene deletions', ['Point mutations', 'Chromosome gain', 'Infection'], { explanation: 'Slide 29.' }),
  mcq('lq5-2-3', 'alpha-thal', 'What does loss of one gene cause?', 'No illness (silent carrier)', ['Mild anaemia', 'Moderate anaemia', 'Death before birth in the fed state'], { explanation: 'Slide 4.' }),
  mcq('lq5-2-4', 'alpha-thal', 'What does loss of two genes cause?', 'A mild trait with small red cells', ['No change at all in the liver in most tissues', 'HbH disease', 'Hydrops fetalis'], { explanation: 'Little anaemia.' }),
  mcq('lq5-2-5', 'alpha-thal', 'What does loss of three genes cause?', 'HbH disease', ['Silent carrier state', 'Hydrops fetalis', 'Cooley’s anaemia'], { explanation: 'Moderate anaemia.' }),
  mcq('lq5-2-6', 'alpha-thal', 'What is HbH?', 'A tetramer of four β chains', ['A tetramer of four γ chains', 'A tetramer of two α and two β chains', 'A tetramer of four α chains'], { explanation: 'Slide 15.' }),
  mcq('lq5-2-7', 'alpha-thal', 'What is wrong with HbH?', 'It holds oxygen too tightly and is unstable', ['It releases oxygen too fast and is stable as part of the pathway', 'It cannot bind oxygen and is stable', 'It is made of iron only'], { explanation: 'Cells break down.' }),
  mcq('lq5-2-8', 'alpha-thal', 'What does loss of all four genes cause?', 'Hydrops fetalis, with death in the womb', ['Mild anaemia in adults at the same time', 'A silent trait', 'Late-onset anaemia'], { explanation: 'Hb Barts.' }),
  mcq('lq5-2-9', 'alpha-thal', 'What is Hb Barts?', 'A tetramer of four γ chains', ['A tetramer of four β chains', 'A tetramer of two α and two γ chains', 'A tetramer of four δ chains'], { explanation: 'Slide 16.' }),
  mcq('lq5-2-10', 'alpha-thal', 'Why is Hb Barts lethal?', 'It binds oxygen so tightly it cannot release it to tissues', ['It releases oxygen too fast in most tissues in the cell in the fed state', 'It destroys the placenta', 'It precipitates iron'], { explanation: 'Severe swelling.' }),
  tf({ id: 'lq5-2-11', conceptId: 'alpha-thal', statement: 'HbH disease causes an enlarged liver and spleen.', answer: true, explanation: 'And jaundice.' }),
  tf({ id: 'lq5-2-12', conceptId: 'alpha-thal', statement: 'Hb Barts is made of four β chains.', answer: false, explanation: 'Four γ chains.' }),
  // ─── S3 Beta thalassaemia ──────────────────────────────────────────
  mcq('lq5-3-1', 'beta-thal', 'What usually causes beta thalassaemia?', 'Point mutations', ['Gene deletions', 'Chromosome loss', 'Infections'], { explanation: 'Slide 19.' }),
  mcq('lq5-3-2', 'beta-thal', 'How does beta thalassaemia trait present?', 'Mild anaemia with small red cells in a person who is usually well', ['Severe anaemia needing transfusion during the first step in most cells', 'No change at all', 'Hydrops in the fetus'], { explanation: 'Trait or minor form.' }),
  mcq('lq5-3-3', 'beta-thal', 'What can it be mistaken for?', 'Iron deficiency', ['Haemophilia', 'Leukaemia', 'Sickle cell disease'], { explanation: 'But iron is normal.' }),
  mcq('lq5-3-4', 'beta-thal', 'What is the key test for trait?', 'Raised HbA₂', ['Raised iron', 'Raised bilirubin', 'Raised ferritin'], { explanation: 'Two α and two δ chains.' }),
  mcq('lq5-3-5', 'beta-thal', 'What is the intermedia form?', 'Moderate anaemia not needing regular transfusion', ['Severe anaemia needing regular transfusion', 'No anaemia', 'Fatal in the womb'], { explanation: 'Two mildly reduced genes.' }),
  mcq('lq5-3-6', 'beta-thal', 'What is Cooley’s anaemia?', 'The major form, with almost no adult haemoglobin', ['The trait form', 'The silent carrier form in the cell in the fed state', 'The intermedia form'], { explanation: 'Two severe genes.' }),
  mcq('lq5-3-7', 'beta-thal', 'When does the major form become severe?', 'In the first year as fetal haemoglobin declines', ['At birth', 'In old age', 'During pregnancy in most cells in the liver in most tissues'], { explanation: 'Fetal Hb falls.' }),
  mcq('lq5-3-8', 'beta-thal', 'What happens to the marrow in the major form?', 'It expands enormously, thickening skull and facial bones', ['It shrinks and is replaced by fat under normal conditions', 'It stops making cells', 'It moves to the lungs'], { explanation: 'Blood is also made in liver and spleen.' }),
  mcq('lq5-3-9', 'beta-thal', 'What does lifelong transfusion cause?', 'Iron overload in the heart, liver and endocrine glands', ['Iron lack in the heart in the fed state at the same time', 'Excess vitamin D', 'Excess calcium'], { explanation: 'Heart failure, diabetes.' }),
  mcq('lq5-3-10', 'beta-thal', 'What is seen in Cooley’s anaemia blood?', 'HbA absent, HbF raised and hypochromic microcytic cells with target cells', ['HbA raised, HbF absent and large pale cells in the liver in most tissues in the cell', 'Normal cells with sickle forms', 'Large cells with Howell–Jolly bodies'], { explanation: 'Slides 24–25.' }),
  tf({ id: 'lq5-3-11', conceptId: 'beta-thal', statement: 'Beta thalassaemia trait has normal iron studies.', answer: true, explanation: 'Unlike iron deficiency.' }),
  tf({ id: 'lq5-3-12', conceptId: 'beta-thal', statement: 'In the major form the child needs no transfusion.', answer: false, explanation: 'Regular transfusion for life.' }),
  // ─── S4 Special variants ───────────────────────────────────────────
  mcq('lq5-4-1', 'thal-special', 'What is haemoglobin Lepore?', 'A δβ fusion chain from unequal crossing-over', ['An extra-long α chain as part of the pathway', 'A persistent γ chain', 'A four-β tetramer'], { explanation: 'Behaves like β thalassaemia.' }),
  mcq('lq5-4-2', 'thal-special', 'What is haemoglobin Constant Spring?', 'An α chain with 31 extra amino acids from a mutated stop codon', ['A β chain with a deleted end at the same time in healthy people', 'A γ chain from a fusion', 'A δ chain with extra iron'], { explanation: 'Behaves like α thalassaemia.' }),
  mcq('lq5-4-3', 'thal-special', 'Why is Constant Spring made in small amounts?', 'It is unstable', ['It is destroyed by iron', 'It is too short', 'It is not coded by DNA'], { explanation: 'So α chains are lacking.' }),
  mcq('lq5-4-4', 'thal-special', 'What happens in hereditary persistence of fetal haemoglobin?', 'The switch from γ to β does not happen, so adults keep making HbF', ['The switch from β to γ happens at birth in most tissues in the cell', 'No haemoglobin is made', 'HbF is destroyed'], { explanation: 'Usually harmless.' }),
  mcq('lq5-4-5', 'thal-special', 'What does it suggest about treatment?', 'Raising HbF can soften β thalassaemia', ['Lowering HbF can cure β thalassaemia during the first step', 'HbF is toxic', 'HbF causes α thalassaemia'], { explanation: 'It replaces missing β chains.' }),
  tf({ id: 'lq5-4-6', conceptId: 'thal-special', statement: 'Hb Lepore arises from unequal crossing-over between neighbouring genes.', answer: true, explanation: 'δ and β genes.' }),
  tf({ id: 'lq5-4-7', conceptId: 'thal-special', statement: 'Hereditary persistence of fetal haemoglobin is usually severe.', answer: false, explanation: 'Usually harmless.' }),
  // ─── S5 Tests, treatment and prevention ────────────────────────────
  mcq('lq5-5-1', 'thal-management', 'What does the blood film show?', 'Small pale red cells and target cells', ['Large red cells and spherocytes in healthy people', 'Sickle cells only', 'Normal cells'], { explanation: 'Slide 20.' }),
  mcq('lq5-5-2', 'thal-management', 'Why are iron studies done?', 'To rule out iron deficiency', ['To confirm sickle cell in the cell', 'To measure HbF', 'To find the gene'], { explanation: 'Iron is normal in thalassaemia.' }),
  mcq('lq5-5-3', 'thal-management', 'What suggests β thalassaemia trait?', 'Raised HbA₂', ['Raised HbF with no HbA', 'Raised HbH', 'Low HbA₂'], { explanation: 'Electrophoresis.' }),
  mcq('lq5-5-4', 'thal-management', 'What suggests the major form?', 'Very high HbF with no HbA', ['Raised HbA₂ alone', 'Normal HbF with HbA', 'No haemoglobin at all in most cells'], { explanation: 'Slide 20.' }),
  mcq('lq5-5-5', 'thal-management', 'What does regular transfusion achieve?', 'Normal growth and switching off the overactive marrow', ['Raised iron stores', 'Lowered HbF', 'Cure of the disease under normal conditions as part of the pathway'], { explanation: 'It keeps haemoglobin high.' }),
  mcq('lq5-5-6', 'thal-management', 'Why are chelating drugs given?', 'Transfused iron cannot be excreted', ['Iron is too low', 'Iron is toxic to red cells in the fed state', 'Iron blocks haem synthesis'], { explanation: 'Desferrioxamine.' }),
  mcq('lq5-5-7', 'thal-management', 'Which vitamin increases iron excretion with chelation?', 'Vitamin C', ['Vitamin K', 'Vitamin D', 'Vitamin A'], { explanation: 'Slide 20.' }),
  mcq('lq5-5-8', 'thal-management', 'What can cure the disease?', 'A matched bone marrow transplant', ['Iron supplements in the liver in most tissues', 'Folic acid alone', 'Antibiotics'], { explanation: 'Slide 28.' }),
  mcq('lq5-5-9', 'thal-management', 'What is the risk to a child when both parents carry β thalassaemia?', 'One in four for the major form', ['One in two', 'One in eight as part of the pathway', 'None'], { explanation: 'Autosomal recessive.' }),
  mcq('lq5-5-10', 'thal-management', 'How is it prevented?', 'Screening, genetic counselling and antenatal diagnosis', ['Iron supplements and vitamin C at the same time in healthy people', 'Antibiotics and vaccines', 'Diet changes only'], { explanation: 'Slide 28.' }),
  tf({ id: 'lq5-5-11', conceptId: 'thal-management', statement: 'Vitamin C helps excrete iron when chelators are given.', answer: true, explanation: 'Increases excretion.' }),
  tf({ id: 'lq5-5-12', conceptId: 'thal-management', statement: 'An overactive enlarged spleen may be removed.', answer: true, explanation: 'Treatment option.' }),
];
