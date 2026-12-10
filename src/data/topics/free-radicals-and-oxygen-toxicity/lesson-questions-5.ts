// Biochemistry → Free Radicals and Oxygen Toxicity: more practice questions for lesson 5 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/free-radicals-and-oxygen-toxicity/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Oxidative stress and disease ───────────────────────────────
  mcq('lq5-1-1', 'ros-disease', 'What can oxidative stress do to cells?', 'Cause necrosis or apoptosis', ['Only make them divide during the first step', 'Only make them bigger', 'Nothing at all'], { explanation: 'HB slide 52.' }),
  mcq('lq5-1-2', 'ros-disease', 'Which disease is linked to radical reactions of lipids in the artery wall?', 'Atherosclerosis', ['Cystic fibrosis', 'Haemophilia', 'Scurvy'], { explanation: 'Peroxides damage the lining.' }),
  mcq('lq5-1-3', 'ros-disease', 'Why might high-fat diets raise some cancer deaths?', 'Possibly through lipid peroxidation', ['They lower oxidation', 'They add antioxidants in healthy people', 'They block radicals'], { explanation: 'Some studies.' }),
  mcq('lq5-1-4', 'ros-disease', 'Which is linked to chain reactions of free radicals?', 'Rheumatoid arthritis', ['Rickets', 'Colour blindness in the cell', 'Phenylketonuria'], { explanation: 'HB slide 31.' }),
  mcq('lq5-1-5', 'ros-disease', 'How does ionising radiation work partly?', 'By producing radicals', ['By adding antioxidants', 'By removing oxygen', 'By making iron'], { explanation: 'Like radical reactions in the body.' }),
  tf({ id: 'lq5-1-6', conceptId: 'ros-disease', statement: 'Oxidative stress is thought to accelerate ageing.', answer: true, explanation: 'HB slide 52.' }),
  // ─── S2 Cause or consequence ───────────────────────────────────────
  mcq('lq5-2-1', 'cause-or-consequence', 'In most diseases, is oxidative stress a cause or a consequence?', 'A consequence', ['Always the cause', 'Never present', 'Always protective'], { explanation: '2026 slide 35.' }),
  mcq('lq5-2-2', 'cause-or-consequence', 'What are DAMPs and PAMPs?', 'Danger signals from damaged cells and microbes that activate phagocytes', ['Antioxidant enzymes', 'Types of free radical in most cells in the liver in most tissues in the cell', 'Vitamins'], { explanation: 'Call in phagocytes.' }),
  mcq('lq5-2-3', 'cause-or-consequence', 'What does calcium entering injured cells activate?', 'Calpains and nucleases', ['Catalase', 'Superoxide dismutase under normal conditions', 'Ferritin'], { explanation: 'Destructive enzymes.' }),
  mcq('lq5-2-4', 'cause-or-consequence', 'Why does injury release more catalytic iron and copper?', 'Safe storage sites are broken down', ['Cells make more iron', 'Antioxidants release it in the fed state', 'Vitamin C produces it'], { explanation: 'Fenton chemistry.' }),
  mcq('lq5-2-5', 'cause-or-consequence', 'What happens to xanthine dehydrogenase in injury?', 'It is converted to xanthine oxidase', ['It is destroyed', 'It becomes catalase in the liver in most tissues', 'It binds iron'], { explanation: 'Makes superoxide.' }),
  mcq('lq5-2-6', 'cause-or-consequence', 'Which disease may sometimes be caused by oxidative stress?', 'Cancer', ['Scurvy', 'Haemophilia', 'Cystic fibrosis'], { explanation: '2026 slide 35.' }),
  tf({ id: 'lq5-2-7', conceptId: 'cause-or-consequence', statement: 'Injury feeds oxidative stress and oxidative stress feeds further injury.', answer: true, explanation: 'A vicious circle.' }),
  // ─── S3 Carcinogenesis ─────────────────────────────────────────────
  mcq('lq5-3-1', 'ros-cancer', 'How many stages does cancer development have in the lecture?', 'Three', ['Two', 'Four', 'Five'], { explanation: 'Initiation, promotion, progression.' }),
  mcq('lq5-3-2', 'ros-cancer', 'What happens in initiation?', 'Radicals damage DNA causing mutations', ['Cells become malignant immediately as part of the pathway', 'Tumours spread to other organs', 'Antioxidants are made'], { explanation: 'Irreversible genetic change.' }),
  mcq('lq5-3-3', 'ros-cancer', 'What happens in promotion?', 'Radicals activate chemicals that promote growth of the abnormal cell', ['DNA is repaired', 'Cells die', 'Cells stop dividing at the same time in healthy people under normal conditions'], { explanation: 'Premalignant growth.' }),
  mcq('lq5-3-4', 'ros-cancer', 'What happens in progression?', 'Cells become increasingly abnormal and escape controls', ['Cells revert to normal', 'Antioxidants win', 'The immune system clears all cells in most tissues in the cell'], { explanation: 'Clinical cancer.' }),
  mcq('lq5-3-5', 'ros-cancer', 'Which genes may become oncogenes?', 'Proto-oncogenes', ['Tumour suppressors', 'Housekeeping genes', 'Antioxidant genes'], { explanation: 'Drive cell division.' }),
  mcq('lq5-3-6', 'ros-cancer', 'How does radiation damage DNA indirectly?', 'By splitting water into hydroxyl radicals', ['By removing oxygen', 'By adding phosphates during the first step', 'By cooling it'], { explanation: '2026 slide 46.' }),
  mcq('lq5-3-7', 'ros-cancer', 'What do studies of antioxidant supplements and cancer show?', 'Mixed evidence, with diet favoured over high-dose supplements', ['Clear complete protection in healthy people under normal conditions', 'Clear harm in every case', 'No studies exist'], { explanation: 'Slide text.' }),
  tf({ id: 'lq5-3-8', conceptId: 'ros-cancer', statement: 'Early on, a transformed cell may revert if the immune system corrects it.', answer: true, explanation: 'HB slide 58.' }),
  order('lq5-3-9', 'ros-cancer', 'Put the stages of carcinogenesis in order.', ['Initiation', 'Promotion', 'Progression'], { explanation: 'HB slide 58.' }),
  // ─── S4 p53 and lung cancer ────────────────────────────────────────
  mcq('lq5-4-1', 'p53-lung-cancer', 'What is p53 often called?', 'The guardian of the genome', ['The oxidiser of the genome', 'The killer of genes', 'The cell’s energy source'], { explanation: 'Responds to DNA damage.' }),
  mcq('lq5-4-2', 'p53-lung-cancer', 'What does p53 switch on under mild stress?', 'Antioxidant enzyme genes and DNA repair', ['Genes for collagen', 'Genes for insulin', 'Genes for iron storage in the cell in the fed state'], { explanation: 'Cell recovers.' }),
  mcq('lq5-4-3', 'p53-lung-cancer', 'How can p53 itself be inactivated?', 'By oxidation of its cysteine residues', ['By phosphorylation of iron in most cells', 'By binding of vitamin C', 'By cutting of its DNA'], { explanation: '2026 slide 46.' }),
  mcq('lq5-4-4', 'p53-lung-cancer', 'Which transcription factors does oxidative stress activate in the lung?', 'NF-κB and AP-1', ['p53 only', 'Nrf2 only', 'HIF-1 only under normal conditions'], { explanation: 'Switch on cytokines.' }),
  mcq('lq5-4-5', 'p53-lung-cancer', 'What keeps neutrophils and macrophages in the lung?', 'Pro-inflammatory cytokines', ['Antioxidants in the fed state', 'Surfactant', 'Mucus'], { explanation: 'Chronic inflammation.' }),
  mcq('lq5-4-6', 'p53-lung-cancer', 'Which external source adds oxidants to the lung?', 'Tobacco smoke', ['Fresh air in the liver', 'Water', 'Vitamin C'], { explanation: '2026 slide 48.' }),
  mcq('lq5-4-7', 'p53-lung-cancer', 'What do ROS promote in an established tumour?', 'New vessels, invasion and immune evasion', ['Tumour shrinkage', 'DNA repair', 'Normal cell growth as part of the pathway during the first step'], { explanation: '2026 slide 63.' }),
  mcq('lq5-4-8', 'p53-lung-cancer', 'What does epithelial–mesenchymal transition involve?', 'Loss of cell–cell adhesion and more migration', ['Increased cell adhesion at the same time in healthy people', 'Cell death', 'DNA repair'], { explanation: 'Metastasis.' }),
  tf({ id: 'lq5-4-9', conceptId: 'p53-lung-cancer', statement: 'p53 has both antioxidant and pro-oxidant roles.', answer: true, explanation: '2026 slide 47.' }),
  // ─── S5 HIV ────────────────────────────────────────────────────────
  mcq('lq5-5-1', 'ros-hiv-pregnancy', 'How does oxidative stress affect HIV?', 'It activates NF-κB, increasing viral replication', ['It kills the virus directly in most tissues in the cell', 'It blocks viral entry', 'It stops cytokines'], { explanation: 'HB slide 54.' }),
  mcq('lq5-5-2', 'ros-hiv-pregnancy', 'Which ROS crosses membranes and promotes viral gene expression?', 'Hydrogen peroxide', ['Superoxide', 'Hydroxyl radical during the first step', 'Singlet oxygen'], { explanation: 'Crosses easily.' }),
  mcq('lq5-5-3', 'ros-hiv-pregnancy', 'How much lower is glutathione in people with HIV?', 'About 30%', ['About 3%', 'About 90%', 'No lower'], { explanation: 'HB slide 55.' }),
  mcq('lq5-5-4', 'ros-hiv-pregnancy', 'What did glutathione supplements do in infected cells in the laboratory?', 'Reduced HIV expression', ['Increased HIV expression', 'Killed the cells', 'Had no effect'], { explanation: 'HB slide 55.' }),
  tf({ id: 'lq5-5-5', conceptId: 'ros-hiv-pregnancy', statement: 'People with HIV have higher SOD and glutathione peroxidase activity.', answer: false, explanation: 'They are lower.' }),
  // ─── S6 Pregnancy, diabetic embryopathy and Down syndrome ──────────
  mcq('lq5-6-1', 'ros-hiv-pregnancy', 'What happens to radical production in pregnancy?', 'It increases', ['It falls', 'It stops', 'It is unchanged'], { explanation: 'Stress and rapid growth.' }),
  mcq('lq5-6-2', 'ros-hiv-pregnancy', 'How does the body respond in pregnancy?', 'Antioxidant levels rise progressively', ['Antioxidants fall in healthy people under normal conditions', 'Iron is lost', 'Oxygen use stops'], { explanation: 'Tocopherol, GPx, caeruloplasmin, transferrin.' }),
  mcq('lq5-6-3', 'ros-hiv-pregnancy', 'Do healthy pregnant women need antioxidant supplements?', 'No evidence that they do', ['Yes, always', 'Only vitamin K in the cell', 'Only iron'], { explanation: 'HB slide 51.' }),
  mcq('lq5-6-4', 'ros-hiv-pregnancy', 'What should be avoided in pregnancy?', 'Drugs that generate radicals', ['Fruit and vegetables in most cells', 'Vitamin C', 'Exercise'], { explanation: 'HB slide 51.' }),
  mcq('lq5-6-5', 'ros-hiv-pregnancy', 'Why is poorly controlled maternal diabetes risky for the embryo?', 'Glucose swings speed up mitochondrial electron leakage', ['It lowers radicals', 'It adds antioxidants under normal conditions as part of the pathway', 'It blocks glucose'], { explanation: 'HB slides 56–57.' }),
  mcq('lq5-6-6', 'ros-hiv-pregnancy', 'What increases with maternal age and may link to Down syndrome?', 'Oxidative damage', ['Antioxidant levels', 'Vitamin C', 'Oxygen supply'], { explanation: 'HB slide 58.' }),
  tf({ id: 'lq5-6-7', conceptId: 'ros-hiv-pregnancy', statement: 'The link between oxidative damage and Down syndrome is firmly established.', answer: false, explanation: 'It has been suggested, not established.' }),
  // ─── S7 Transplantation and measurement ────────────────────────────
  mcq('lq5-7-1', 'ros-transplant', 'Why do transplanted organs suffer ischaemia–reperfusion injury?', 'They lack blood for hours, then blood suddenly returns', ['They have too much oxygen', 'They contain too much iron in the fed state at the same time', 'They are cooled too little'], { explanation: 'Xanthine oxidase burst.' }),
  mcq('lq5-7-2', 'ros-transplant', 'Which drug improved heart contraction after bypass?', 'Allopurinol', ['Aspirin', 'Warfarin in the liver', 'Insulin'], { explanation: 'Blocks xanthine oxidase.' }),
  mcq('lq5-7-3', 'ros-transplant', 'What reduced acute renal failure after kidney transplants?', 'Superoxide dismutase', ['Catalase alone as part of the pathway', 'Vitamin K', 'Iron'], { explanation: 'HB slides 65–67.' }),
  mcq('lq5-7-4', 'ros-transplant', 'Which is a measure of oxidative damage?', 'Malondialdehyde', ['Total antioxidant capacity', 'Catalase activity', 'SOD activity'], { explanation: 'Lipid peroxidation product.' }),
  mcq('lq5-7-5', 'ros-transplant', 'Which ratio is a measure of antioxidant status?', 'Reduced to oxidised glutathione', ['Iron to copper', 'Sodium to potassium at the same time', 'Glucose to insulin'], { explanation: 'Slide text.' }),
  mcq('lq5-7-6', 'ros-transplant', 'What problem can stored blood cause?', 'Accumulated oxidative damage harming the recipient', ['Too much iron', 'Too much antioxidants in most tissues in the cell in the fed state', 'Too little plasma'], { explanation: '2026 slide 45.' }),
  tf({ id: 'lq5-7-7', conceptId: 'ros-transplant', statement: 'Reperfusion injury occurs only after transplantation.', answer: false, explanation: 'Also after heart attacks and strokes.' }),
  // ─── S8 Biomarkers ─────────────────────────────────────────────────
  mcq('lq5-8-1', 'oxidative-biomarkers', 'Why are marks on molecules measured instead of ROS?', 'ROS are too short-lived to measure in patients', ['ROS are too large', 'ROS are always absent', 'ROS cannot be detected by anyone during the first step'], { explanation: 'Biomarkers.' }),
  mcq('lq5-8-2', 'oxidative-biomarkers', 'What are isoprostanes?', 'Products of free-radical peroxidation of arachidonic acid', ['Enzymes of the antioxidant system in healthy people under normal conditions', 'Vitamins', 'Iron-binding proteins'], { explanation: 'Reliable lipid marker.' }),
  mcq('lq5-8-3', 'oxidative-biomarkers', 'Which sample can measure isoprostanes?', 'Urine or plasma', ['Hair only', 'Bone only', 'Saliva only in the cell'], { explanation: 'Slide text.' }),
  mcq('lq5-8-4', 'oxidative-biomarkers', 'Which DNA marker is used?', '8-hydroxydeoxyguanosine', ['Thymine dimers in most cells', 'Uracil only', 'Cytosine'], { explanation: 'In cells and urine.' }),
  mcq('lq5-8-5', 'oxidative-biomarkers', 'What protein marker is formed when amino acid side chains are oxidised?', 'Carbonyl groups', ['Phosphate groups', 'Methyl groups', 'Acetyl groups'], { explanation: 'Protein carbonyls.' }),
  mcq('lq5-8-6', 'oxidative-biomarkers', 'What does nitrotyrosine suggest?', 'Attack by peroxynitrite', ['Attack by catalase under normal conditions', 'Vitamin C action', 'Iron storage'], { explanation: 'Or halogenated tyrosine from HOCl.' }),
  tf({ id: 'lq5-8-7', conceptId: 'oxidative-biomarkers', statement: 'Measuring several biomarkers gives a fuller picture than one alone.', answer: true, explanation: 'Slide text.' }),
];
