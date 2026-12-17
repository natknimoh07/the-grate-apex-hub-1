// Physiology → Cardiovascular Physiology: more practice questions for lesson 8 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/cardiovascular-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions8: Q[] = [
  // ─── S1 Cerebral blood supply and the meninges ─────────────────────
  mcq('lq8-1-1', 'cerebral-supply', 'Which arteries supply the brain?', 'Internal carotid and vertebral arteries', ['External carotid and subclavian in most cells', 'Coronary and renal', 'Femoral and brachial'], { explanation: 'Slide 2.' }),
  mcq('lq8-1-2', 'cerebral-supply', 'What do the vertebral arteries form?', 'The basilar artery', ['The circle of Willis alone', 'The carotid sinus', 'The aortic arch'], { explanation: 'They join at the base of the brain.' }),
  mcq('lq8-1-3', 'cerebral-supply', 'What is the circle of Willis?', 'A ring of arteries at the base of the brain', ['A venous ring', 'A lymph ring', 'A ring of nerves under normal conditions as part of the pathway'], { explanation: 'Gives anterior, middle and posterior cerebral arteries.' }),
  mcq('lq8-1-4', 'cerebral-supply', 'Why does blockage of a cerebral artery cause stroke?', 'Each artery is almost the only supply to its region', ['They are very narrow in the fed state at the same time', 'They have no walls', 'They carry no oxygen'], { explanation: 'Few anastomoses beyond the circle.' }),
  mcq('lq8-1-5', 'cerebral-supply', 'Which is the outermost meningeal layer?', 'Dura mater', ['Arachnoid', 'Pia mater', 'Subarachnoid space'], { explanation: 'Tough and fibrous.' }),
  mcq('lq8-1-6', 'cerebral-supply', 'Where is CSF found among the meninges?', 'The subarachnoid space', ['The subdural space in the liver', 'The dura', 'The pia'], { explanation: 'Slide 5.' }),
  mcq('lq8-1-7', 'cerebral-supply', 'Which layer follows every sulcus?', 'Pia mater', ['Dura mater', 'Arachnoid', 'Falx'], { explanation: 'The thin innermost layer.' }),
  // ─── S2 Cerebrospinal fluid ────────────────────────────────────────
  mcq('lq8-2-1', 'csf', 'Where is CSF mainly made?', 'Choroid plexuses', ['Arachnoid villi as part of the pathway', 'Dura mater', 'Pia mater'], { explanation: 'In the ventricles.' }),
  mcq('lq8-2-2', 'csf', 'What is the correct order of CSF flow?', 'Lateral ventricles → third → aqueduct → fourth → subarachnoid space', ['Fourth → third → lateral', 'Subarachnoid space → ventricles at the same time in healthy people under normal conditions', 'Third → lateral → fourth'], { explanation: 'One direction.' }),
  mcq('lq8-2-3', 'csf', 'What is the narrow channel between third and fourth ventricles?', 'The cerebral aqueduct', ['The foramen of Monro', 'The foramen magnum', 'The central canal'], { explanation: 'Slide 7.' }),
  mcq('lq8-2-4', 'csf', 'Where is CSF absorbed into the blood?', 'Arachnoid villi into the venous sinuses', ['Choroid plexus during the first step in most cells', 'Pia mater', 'Spinal cord'], { explanation: 'Slide text.' }),
  order('lq8-2-5', 'csf', 'Put the CSF flow in order.', ['Lateral ventricle', 'Third ventricle', 'Fourth ventricle', 'Subarachnoid space'], { explanation: 'Then absorbed at the arachnoid villi.' }),
  // ─── S3 What CSF does ──────────────────────────────────────────────
  mcq('lq8-3-1', 'csf', 'About how much CSF is present?', 'About 150 mL', ['About 15 mL', 'About 1500 mL', 'About 5 L'], { explanation: 'Slide 14.' }),
  mcq('lq8-3-2', 'csf', 'About how much CSF is produced daily?', 'About 550 mL', ['About 50 mL in healthy people', 'About 5 L', 'About 20 mL'], { explanation: 'Renewed several times a day.' }),
  mcq('lq8-3-3', 'csf', 'How much does the brain effectively weigh in CSF?', 'About 50 g', ['About 1400 g', 'About 500 g', 'About 5 g'], { explanation: 'Buoyancy.' }),
  mcq('lq8-3-4', 'csf', 'Which is a function of CSF?', 'Cushioning the brain from injury', ['Making red cells', 'Producing hormones in the cell in the fed state', 'Storing glycogen'], { explanation: 'Also removes wastes.' }),
  mcq('lq8-3-5', 'csf', 'What is communicating hydrocephalus?', 'Reduced reabsorption of CSF at the arachnoid villi', ['Blockage in the aqueduct in most cells in the liver in most tissues', 'Overproduction only', 'Skull fracture'], { explanation: 'Slide 16.' }),
  mcq('lq8-3-6', 'csf', 'What is non-communicating hydrocephalus?', 'Obstruction of ventricular drainage, e.g. in the aqueduct', ['Failed absorption under normal conditions as part of the pathway', 'Overproduction', 'Low pressure'], { explanation: 'Internal hydrocephalus.' }),
  mcq('lq8-3-7', 'csf', 'How does CSF compare with plasma?', 'It has little protein and some glucose', ['It has much protein in the fed state at the same time', 'It has no glucose', 'It has red cells'], { explanation: 'Protein 20 mg/dL, glucose 64 mg/dL.' }),
  // ─── S4 Blood–brain barrier ────────────────────────────────────────
  mcq('lq8-4-1', 'blood-brain-barrier', 'What forms the blood–brain barrier?', 'Capillary endothelium with tight junctions', ['Thick basement membrane only in the liver in most tissues', 'Muscle cells', 'The dura mater'], { explanation: 'Slide 18.' }),
  mcq('lq8-4-2', 'blood-brain-barrier', 'Which substances cross the barrier easily?', 'Water, oxygen, carbon dioxide and steroid hormones', ['Proteins', 'Charged ions as part of the pathway during the first step', 'Large drugs'], { explanation: 'Small lipid-soluble substances.' }),
  mcq('lq8-4-3', 'blood-brain-barrier', 'How does glucose cross?', 'By a specific transporter', ['By simple diffusion only at the same time', 'Through tight junctions', 'It cannot cross'], { explanation: 'Slide 19.' }),
  mcq('lq8-4-4', 'blood-brain-barrier', 'Why is the barrier clinically important?', 'Many drugs cannot reach the brain', ['It lets all drugs in in most tissues', 'It stores drugs', 'It makes drugs toxic'], { explanation: 'Slide 20.' }),
  mcq('lq8-4-5', 'blood-brain-barrier', 'What can break down the barrier?', 'Infection, injury and tumours', ['Exercise during the first step', 'Sleep', 'Eating'], { explanation: 'Causing brain oedema.' }),
  // ─── S5 Cerebral blood flow ────────────────────────────────────────
  mcq('lq8-5-1', 'cerebral-flow', 'What fraction of cardiac output goes to the brain?', 'About 15%', ['About 2%', 'About 50%', 'About 30%'], { explanation: 'Though it is only 2% of body weight.' }),
  mcq('lq8-5-2', 'cerebral-flow', 'What does the Monro–Kellie doctrine say?', 'The volumes of brain, blood and CSF in the skull stay roughly constant', ['The skull expands', 'CSF is absorbed', 'The brain is compressible in healthy people under normal conditions as part of the pathway'], { explanation: 'Slide 22.' }),
  mcq('lq8-5-3', 'cerebral-flow', 'How long does occlusion take to cause unconsciousness?', 'About 10 seconds', ['About 10 minutes', 'About 1 hour', 'About 1 day'], { explanation: 'Slide 23.' }),
  mcq('lq8-5-4', 'cerebral-flow', 'How does the brain take up glucose?', 'Without needing insulin', ['Only with insulin in the cell', 'Not at all', 'Only as ketones'], { explanation: 'Slide 24.' }),
  mcq('lq8-5-5', 'cerebral-flow', 'What does hypoglycaemia cause?', 'Convulsions and coma', ['Hypertension', 'Fever', 'Bradycardia only in most cells'], { explanation: 'The brain has little stored energy.' }),
  mcq('lq8-5-6', 'cerebral-flow', 'What is a haemorrhagic stroke?', 'A burst vessel, often an aneurysm', ['A blocked artery under normal conditions', 'An embolus', 'A thrombus'], { explanation: 'Slide 25.' }),
  mcq('lq8-5-7', 'cerebral-flow', 'What is an ischaemic stroke?', 'A blockage by plaque, thrombus or embolus', ['A burst aneurysm', 'A ruptured vein', 'A bleed in the dura in the fed state at the same time'], { explanation: 'Slide 25.' }),
  // ─── S6 Coronary circulation ───────────────────────────────────────
  mcq('lq8-6-1', 'coronary-circulation', 'Where do the coronary arteries arise?', 'From the aorta just above the aortic valve', ['From the pulmonary artery in the liver in most tissues', 'From the left atrium', 'From the vena cava'], { explanation: 'Slide 27.' }),
  mcq('lq8-6-2', 'coronary-circulation', 'In what percentage is the right coronary dominant?', 'About 50%', ['About 20%', 'About 80%', 'About 5%'], { explanation: 'Left 20%, equal 30%.' }),
  mcq('lq8-6-3', 'coronary-circulation', 'When does the left coronary flow mostly occur?', 'In diastole', ['In systole', 'Equally in both', 'Only on exercise'], { explanation: 'Vessels are compressed in systole.' }),
  mcq('lq8-6-4', 'coronary-circulation', 'Which substances dilate the coronary arteries?', 'Adenosine, CO₂, H⁺, K⁺ and lactate', ['Angiotensin as part of the pathway', 'Serotonin', 'Oxygen'], { explanation: 'Metabolic control.' }),
  mcq('lq8-6-5', 'coronary-circulation', 'What is angina pectoris?', 'Chest pain from heart muscle short of oxygen on exercise', ['Death of heart muscle at the same time in healthy people under normal conditions', 'A fast heart rate', 'A murmur'], { explanation: 'Slide 29.' }),
  mcq('lq8-6-6', 'coronary-circulation', 'What causes myocardial infarction?', 'Sudden blockage, often by a clot on a plaque', ['Slow plaque narrowing at rest in most tissues', 'Valve disease', 'Arrhythmia only'], { explanation: 'The muscle dies.' }),
  mcq('lq8-6-7', 'coronary-circulation', 'Where does most coronary venous blood return?', 'The coronary sinus into the right atrium', ['The left atrium', 'The vena cava directly during the first step', 'The pulmonary vein'], { explanation: 'Plus anterior cardiac veins.' }),
  // ─── S7 Pulmonary circulation ──────────────────────────────────────
  mcq('lq8-7-1', 'pulmonary-circulation', 'What is the bronchial circulation?', 'A small supply from the aorta for lung tissue', ['The main gas-exchange circuit in healthy people', 'A venous system', 'A lymph system'], { explanation: 'Drains partly into pulmonary veins.' }),
  mcq('lq8-7-2', 'pulmonary-circulation', 'What are pulmonary capillary and oncotic pressures?', 'About 10 mmHg versus 25 mmHg', ['About 25 mmHg versus 10 mmHg', 'Both about 25 mmHg', 'Both about 10 mmHg'], { explanation: 'Keeps alveoli dry.' }),
  mcq('lq8-7-3', 'pulmonary-circulation', 'What is orthopnoea?', 'Breathlessness on lying flat', ['Breathlessness on standing in the cell', 'Fast breathing', 'Slow breathing'], { explanation: 'Left heart failure.' }),
  mcq('lq8-7-4', 'pulmonary-circulation', 'How much blood do the lungs add when lying down?', 'About 400 mL', ['About 40 mL', 'About 4 L', 'About 2 L'], { explanation: 'A reservoir.' }),
  mcq('lq8-7-5', 'pulmonary-circulation', 'What does hypoxia do to pulmonary vessels?', 'Constricts them, diverting blood to better-ventilated areas', ['Dilates them under normal conditions as part of the pathway during the first step', 'No effect', 'Stops flow'], { explanation: 'Unique to the lungs.' }),
  // ─── S8 Splanchnic and liver circulation ───────────────────────────
  mcq('lq8-8-1', 'splanchnic-circulation', 'Which arteries supply the gut?', 'Coeliac, superior and inferior mesenteric', ['Renal and gonadal in the fed state at the same time', 'Hepatic only', 'Iliac'], { explanation: 'Slide 34.' }),
  mcq('lq8-8-2', 'splanchnic-circulation', 'What is the portal vein pressure?', 'About 10 mmHg', ['About 90 mmHg', 'About 5 mmHg', 'About 120 mmHg'], { explanation: 'Low pressure.' }),
  mcq('lq8-8-3', 'splanchnic-circulation', 'What is the hepatic artery pressure?', 'About 90 mmHg', ['About 10 mmHg', 'About 5 mmHg', 'About 40 mmHg'], { explanation: 'Slide 35.' }),
  mcq('lq8-8-4', 'splanchnic-circulation', 'Which liver cells are most vulnerable to anoxia?', 'Those near the central vein', ['Those near the portal triad', 'Those at the capsule', 'Kupffer cells'], { explanation: 'Blood there has lost much oxygen.' }),
  mcq('lq8-8-5', 'splanchnic-circulation', 'How long does gut blood flow stay raised after a meal?', 'About 3 hours', ['About 10 minutes', 'About 24 hours', 'None'], { explanation: 'Slide 36.' }),
  mcq('lq8-8-6', 'splanchnic-circulation', 'What causes ascites in liver disease?', 'Raised sinusoidal pressure leaking protein-rich fluid', ['Low venous pressure', 'High oncotic pressure in the liver in most tissues in the cell', 'Lymph overdrainage'], { explanation: 'Sinusoids are leaky.' }),
  // ─── S9 Skin circulation ───────────────────────────────────────────
  mcq('lq8-9-1', 'skin-circulation', 'Why does the skin receive more blood than it needs?', 'It regulates body temperature', ['It stores blood', 'It makes red cells as part of the pathway', 'It filters plasma'], { explanation: 'Slide 39.' }),
  mcq('lq8-9-2', 'skin-circulation', 'What does the white reaction result from?', 'Contraction of precapillary sphincters', ['Capillary dilatation', 'Histamine release', 'Arteriolar dilatation at the same time'], { explanation: 'Lasts about 15 s.' }),
  mcq('lq8-9-3', 'skin-circulation', 'Which is part of the triple response?', 'Red line, wheal and flare', ['White line only in most tissues', 'Blue line', 'Blister'], { explanation: 'Histamine mediated.' }),
  mcq('lq8-9-4', 'skin-circulation', 'What causes the flare?', 'An axon reflex dilating nearby arterioles', ['Direct capillary dilatation during the first step', 'Fluid leakage', 'Sphincter contraction'], { explanation: 'Slide text.' }),
  mcq('lq8-9-5', 'skin-circulation', 'What causes the wheal?', 'Fluid leaking from permeable capillaries and venules', ['Arteriolar dilatation in healthy people under normal conditions', 'Sphincter contraction', 'Nerve reflex'], { explanation: 'Slide text.' }),
  // ─── S10 Fetal respiration ─────────────────────────────────────────
  mcq('lq8-10-1', 'fetal-circulation', 'Why does fetal haemoglobin have a higher oxygen affinity?', 'It binds 2,3-DPG less strongly', ['It binds 2,3-DPG more strongly', 'It has more iron', 'It lacks haem'], { explanation: 'Slide 45.' }),
  mcq('lq8-10-2', 'fetal-circulation', 'When does HbF largely disappear after birth?', 'By about 4 months', ['By 1 week', 'By 1 year', 'By 10 years in the cell'], { explanation: 'Replaced by adult Hb.' }),
  // ─── S11 Supporting the brain ──────────────────────────────────────
  mcq('lq8-11-1', 'brain-support-fuel', 'What helps hold the brain in the skull?', 'CSF buoyancy and arachnoid trabeculae', ['The pia mater alone in most cells in the liver', 'Muscle', 'Bone spikes'], { explanation: 'Slide 15.' }),
  mcq('lq8-11-2', 'brain-support-fuel', 'Why does a lumbar puncture cause a headache?', 'Less CSF buoyancy lets the brain sag and pull on pain-sensitive structures', ['The needle damages the brain under normal conditions as part of the pathway', 'Infection', 'High pressure'], { explanation: 'Worse on sitting up.' }),
  mcq('lq8-11-3', 'brain-support-fuel', 'What fuel does the brain use in prolonged fasting?', 'Ketone bodies', ['Only glucose', 'Fatty acids directly', 'Lactate only'], { explanation: 'Made by the liver.' }),
  // ─── S12 Coronary flow detail ──────────────────────────────────────
  mcq('lq8-12-1', 'coronary-flow-detail', 'Which layer of the left ventricle is squeezed most in systole?', 'The subendocardium', ['The epicardium', 'The pericardium in the fed state', 'The mid-wall'], { explanation: 'First to become ischaemic.' }),
  mcq('lq8-12-2', 'coronary-flow-detail', 'Why does the right ventricle receive flow throughout the cycle?', 'It generates lower pressures', ['It is thicker', 'It has more vessels in the liver', 'It has no muscle'], { explanation: 'Less compression.' }),
  mcq('lq8-12-3', 'coronary-flow-detail', 'What is resting coronary flow?', 'About 225–250 mL/min', ['About 25 mL/min as part of the pathway', 'About 2.5 L/min', 'About 1 L/min'], { explanation: 'About 4–5% of cardiac output.' }),
  mcq('lq8-12-4', 'coronary-flow-detail', 'How much O₂ does the heart extract at rest?', 'About 70–75%', ['About 25% at the same time', 'About 10%', 'About 95%'], { explanation: 'So it must raise flow for extra O₂.' }),
  // ─── S13 Fetal circulation ─────────────────────────────────────────
  mcq('lq8-13-1', 'fetal-shunts', 'Which vessel carries oxygenated blood from the placenta?', 'The umbilical vein', ['The umbilical arteries', 'The ductus arteriosus', 'The aorta'], { explanation: 'Slide 43.' }),
  mcq('lq8-13-2', 'fetal-shunts', 'What does the ductus venosus do?', 'Lets blood largely skip the liver', ['Joins the atria', 'Joins pulmonary artery and aorta', 'Closes the aorta'], { explanation: 'Into the IVC.' }),
  mcq('lq8-13-3', 'fetal-shunts', 'What is the foramen ovale?', 'An opening between the atria', ['An opening between the ventricles', 'A vessel to the lungs', 'A valve'], { explanation: 'Directs blood to the left heart.' }),
  mcq('lq8-13-4', 'fetal-shunts', 'What does the ductus arteriosus connect?', 'The pulmonary trunk and the aorta', ['The two atria', 'The two ventricles', 'The vena cava and aorta during the first step'], { explanation: 'Bypasses the lungs.' }),
  mcq('lq8-13-5', 'fetal-shunts', 'What closes the foramen ovale at birth?', 'Raised left atrial pressure', ['Raised right atrial pressure', 'Prostaglandins', 'Low oxygen'], { explanation: 'More blood flows through the lungs.' }),
  mcq('lq8-13-6', 'fetal-shunts', 'What makes the ductus arteriosus constrict?', 'Higher oxygen and falling prostaglandin levels', ['Low oxygen', 'High prostaglandins', 'Raised venous pressure in healthy people under normal conditions'], { explanation: 'Then it becomes fibrous.' }),
  mcq('lq8-13-7', 'fetal-shunts', 'What does a patent ductus arteriosus give?', 'A murmur and a collapsing pulse', ['No signs', 'A low pulse pressure in the cell in the fed state', 'A raised JVP only'], { explanation: 'Slide text.' }),
  // ─── S14 Renal and muscle circulations ─────────────────────────────
  mcq('lq8-14-1', 'renal-muscle-circulation', 'What fraction of cardiac output goes to the kidneys?', 'About a fifth', ['About 2%', 'About 50% in most cells', 'About 80%'], { explanation: 'More than their size suggests.' }),
  mcq('lq8-14-2', 'renal-muscle-circulation', 'How much can muscle blood flow rise in hard exercise?', 'More than fifteen-fold', ['Two-fold', 'No change', 'Fall by half under normal conditions'], { explanation: 'Metabolites open arterioles and capillaries.' }),
  mcq('lq8-14-3', 'renal-muscle-circulation', 'What does sympathetic action do to renal vessels in shock?', 'Constricts them to save blood for brain and heart', ['Dilates them', 'No effect', 'Raises filtration in the fed state at the same time'], { explanation: 'Kidney failure may follow.' }),
  // ─── S15 Skin blood flow ───────────────────────────────────────────
  mcq('lq8-15-1', 'skin-heat-shock', 'What are the arterio-venous channels in fingers and ears for?', 'Heat loss and conservation', ['Gas exchange', 'Nutrition', 'Storage of blood in the liver'], { explanation: 'Controlled by sympathetic nerves.' }),
  mcq('lq8-15-2', 'skin-heat-shock', 'What happens to sympathetic tone to the skin in heat?', 'It falls and the skin flushes', ['It rises', 'It stops completely as part of the pathway', 'It is unchanged'], { explanation: 'Slide 39.' }),
  mcq('lq8-15-3', 'skin-heat-shock', 'In haemorrhagic shock, what wins: temperature control or BP?', 'Blood pressure', ['Temperature', 'Neither', 'Both equally at the same time'], { explanation: 'Skin is pale and cold.' }),
  mcq('lq8-15-4', 'skin-heat-shock', 'Why is the skin warm and flushed in septic shock?', 'The vessels are dilated', ['Fever only', 'Low blood volume', 'Sympathetic activation in most tissues'], { explanation: 'Distributive shock.' }),
];
