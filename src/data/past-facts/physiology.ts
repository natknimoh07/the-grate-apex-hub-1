import { fact, type PastFactsByLesson, type PastSkips } from '@/data/past-facts/types';

export const PHYSIOLOGY_FACTS: PastFactsByLesson = {
  // ── Cardiovascular ────────────────────────────────────────
  'cardiovascular-physiology-1': [
    fact('7268a3', 'Excitation of the ventricles starts in the interventricular septum (the left side of the septum depolarises first) and spreads through the bundle branches and Purkinje fibres. It does not travel through the chordae tendineae, which are only mechanical.'),
    fact('b995cc dae201', 'The ventricular muscle action potential lasts about 0.3 s and has a plateau, which is produced mainly by the slow inward flow of Ca²⁺ through L-type calcium channels.'),
    fact('64044b', 'The absolute refractory period of the ventricles covers the depolarisation and the plateau (about 0.25–0.3 s), so the heart cannot be tetanised and it fills between beats.'),
    fact('a6ea44 a6ea4b 4f17d1 45fa4b', 'The length of the cardiac cycle depends on the heart rate: cycle time (s) = 60 ÷ heart rate. At 60 beats per minute it is 1 s and at 75 beats per minute it is 0.8 s.'),
    fact('48a6ae 077032', 'Asynchronous contraction is the first, very short phase of ventricular systole, when the different muscle fibres begin to contract at slightly different times, before the isovolumetric contraction.'),
    fact('c311a8 303435', 'At rest the end-diastolic volume of a ventricle is about 140 ml and the stroke volume about 70 ml, so about 70 ml (the end-systolic volume) stays behind.'),
    fact('e066fd', 'The tricuspid valve lies between the right atrium and the right ventricle; the mitral (bicuspid) valve is on the left.'),
  ],
  'cardiovascular-physiology-2': [
    fact('0b2fe8', 'The first heart sound belongs to systole: it comes from the closing of the atrioventricular valves together with the start of ventricular contraction. The second sound is from the closing of the semilunar valves.'),
  ],
  'cardiovascular-physiology-3': [
    fact('3fb360 780ca2 745b12 9d1ee6', 'Cardiac output is the volume pumped per minute by each ventricle and equals heart rate × stroke volume; in a steady state it is the same as the flow through the systemic circuit, so the right and left outputs are equal (100%). With a heart rate of 70 beats per minute and a stroke volume of about 75 ml it is about 5.25 l/min.'),
    fact('d3cdd2', 'The vagus nerve slows the heart all the time (vagal tone), so if it is blocked the heart rate rises (the SA node alone fires at about 100 per minute).'),
  ],
  'cardiovascular-physiology-4': [
    fact('72bc41', 'Blood flow in the arteries is continuous, not only while the ventricle ejects: the elastic arteries are stretched by each systole and their recoil keeps pushing blood onward during diastole.'),
    fact('bd8611', 'The systolic pressure in the pulmonary artery (about 25 mmHg) is lower than the diastolic pressure in the aorta (about 80 mmHg), because the pulmonary circuit has a low resistance.'),
    fact('fd9754', 'At rest the arterial diastolic pressure is about 60–90 mmHg (usually near 80).'),
  ],
  'cardiovascular-physiology-5': [
    fact('dd1753', 'A rise in arteriolar resistance lowers the pressure in the capillaries downstream, so less fluid is filtered and oedema does not occur. Oedema follows a raised capillary pressure, low plasma proteins or blocked lymph flow.'),
    fact('1f3ef5', 'Fenestrated capillaries have pores (fenestrations) in their walls, which make them very permeable; they are found in the kidney glomerulus, the intestinal mucosa and endocrine glands.'),
  ],
  'cardiovascular-physiology-6': [
    fact('47972c', 'Blood volume is monitored by the low-pressure (volume) receptors in the atria and great veins; the arterial baroreceptors monitor blood pressure.'),
    fact('6818b6', 'The flow through an arteriole rises when the activity of its sympathetic nerves falls, because the smooth muscle relaxes and the vessel widens.'),
    fact('852acd', 'In the heart, as in the brain, local metabolic activity (oxygen lack, adenosine, CO₂) is the main determinant of blood flow.'),
  ],
  'cardiovascular-physiology-7': [
    fact('bfdbe2', 'After blood loss the body constricts the veins (to return blood to the heart) and the skin vessels (so skin flow falls), and the cardiac output falls because of the lower venous return. The spleen also contracts.'),
  ],
  'cardiovascular-physiology-8': [
    fact('bccd05', 'The head and brain receive their blood mainly through the carotid arteries (the vertebral arteries add a smaller share).'),
    fact('ad5668', 'In the pulmonary circulation the mean arterial pressure (about 15 mmHg) is only about one-sixth of the systemic mean arterial pressure, but the whole cardiac output flows through it.'),
  ],
  'cardiovascular-physiology-9': [
    fact('24947c', 'An ECG is useful for finding blockage of conduction between the atria and the ventricles (heart block) and other disturbances of rhythm; it does not show stroke volume, cardiac output or murmurs.'),
    fact('47785c', 'The T wave of the ECG is ventricular repolarisation (the P wave is atrial depolarisation and the QRS complex ventricular depolarisation).'),
  ],

  // ── Respiratory ───────────────────────────────────────────
  'respiratory-physiology-1': [
    fact('4e27e0 39f608 7f8ec4', 'Sympathetic stimulation acts on β₂-adrenergic receptors to dilate the bronchi (and constricts the pulmonary vessels), which is why β-adrenoceptor stimulants relieve bronchial asthma. Parasympathetic activity constricts the bronchi.'),
    fact('e77e98', 'Pulmonary ventilation is the movement of air in and out of the lungs: inspiration and expiration.'),
    fact('3740e3', 'The intrapleural pressure is about −4 mmHg at the end of quiet expiration and falls to about −6 mmHg at the end of a quiet inspiration (lower still in a deep breath), because the chest wall expands against the lung’s recoil.'),
  ],
  'respiratory-physiology-3': [
    fact('5a0bc3 741f32', 'Surfactant reduces the surface tension of the fluid lining the alveoli, so it raises the compliance of the lungs and stops small alveoli from collapsing.'),
    fact('93d0de', 'During most of a forced expiration the flow rate is limited by compression of the airways: the effort that raises the pleural pressure also squeezes the airways shut, so extra effort does not increase flow (the flow is effort-independent).'),
  ],
  'respiratory-physiology-6': [
    fact('8ade28', 'Haemoglobin gives up more oxygen when the surroundings are more acidic (and warmer, with more CO₂ and 2,3-DPG): the Bohr effect shifts the curve to the right.'),
    fact('fc49a6', 'Most CO₂ (about 70%) is carried in the blood as bicarbonate; the rest is dissolved or carried as carbamino compounds on haemoglobin.'),
  ],
  'respiratory-physiology-7': [
    fact('6a2c18', 'In the interstitial fluid of the peripheral tissues the partial pressures are about PCO₂ 46 mmHg and PO₂ 40 mmHg, which is why O₂ diffuses in and CO₂ diffuses out of the blood there.'),
  ],
  'respiratory-physiology-8': [
    fact('2ce979 ec4224', 'The peripheral chemoreceptors are the carotid bodies and the aortic bodies (near the aortic arch). They are excited chiefly when the arterial PO₂ falls, and also when PCO₂ or H⁺ rises.'),
  ],
  'respiratory-physiology-9': [
    fact('aa27b6', 'When the metabolic rate rises in exercise, oxygen consumption rises in proportion; doubling the rate at least doubles the oxygen consumption (the ventilation and cardiac output rise to meet it).'),
  ],

  // ── Central nervous system ────────────────────────────────
  'central-nervous-system-9': [
    fact('acdba9 64a120', 'The EEG records the electrical activity of the cortex through scalp electrodes. In a relaxed adult with the eyes closed, the occipital leads show alpha waves (8–13 Hz); theta and delta waves belong to drowsiness and deep sleep.'),
    fact('94b30c', 'REM sleep is also called paradoxical sleep: the EEG looks like that of an alert person (fast, low-voltage waves) while the person is deeply asleep, with rapid eye movements and loss of muscle tone. Delta waves belong to deep slow-wave sleep.'),
    fact('a3b104', 'The medulla oblongata contains the vital centres: the vasomotor and respiratory centres, and the centres for vomiting (emesis), coughing and sneezing.'),
  ],
  'central-nervous-system-10': [
    fact('6e33ce', 'Circadian rhythms are set by the hypothalamus (the suprachiasmatic nucleus) and the light–dark cycle. Melatonin from the pineal gland is high at night and low by day, and a shift worker takes several days, not 48 hours, to adapt.'),
  ],

  // ── Endocrinology, metabolism, reproduction, senses ───────
  'endocrinology-3': [
    fact('3af051', 'Removing the pituitary gland lowers menstrual frequency (no FSH/LH), axillary hair (ACTH is lost, so adrenal androgens fall), libido and breast size (prolactin, oestrogen) together.'),
  ],
  'endocrinology-5': [
    fact('9ff135', 'Glucocorticoids given as injections increase bone resorption (and lower lymphoid tissue, fibroblast activity, protein synthesis in muscle and inflammation).'),
  ],
  'metabolism-and-temperature-1': [
    fact('b8155b', 'Metabolism means all the chemical reactions of the body, both anabolism (building complex molecules from simpler ones) and catabolism (breaking them down).'),
  ],
  'metabolism-and-temperature-3': [
    fact('81e32d', 'Sweating is controlled by sympathetic nerves that release acetylcholine (cholinergic sympathetic fibres), which is why atropine reduces sweating.'),
  ],
  'reproductive-physiology-10': [
    fact('1a0c77', 'Compared with the adult, a newborn is less able to excrete bilirubin (so physiological jaundice is common), to keep a constant body temperature, to make antibodies, and to dilute or concentrate the urine.'),
  ],
  'special-senses-5': [
    fact('d86d53', 'Atropine blocks the muscarinic receptors, so the pupil dilates (mydriasis) and accommodation is paralysed; it can also reduce the drainage of aqueous humour, which can raise the eye pressure in an eye predisposed to glaucoma.'),
  ],

  // ── Gastrointestinal ──────────────────────────────────────
  'gastrointestinal-physiology-1': [
    fact('0a172c', 'Carbohydrates are the main source of energy in food (fats are the most concentrated).'),
    fact('526edf', 'The gut-associated lymphoid tissue (MALT, such as the Peyer’s patches) protects against pathogens and keeps bacteria from entering the bloodstream.'),
  ],
  'gastrointestinal-physiology-2': [
    fact('012717 6c5d47', 'Digestion of carbohydrate (salivary amylase) begins in the mouth, and fat digestion (lingual lipase) also starts there, while protein digestion begins in the stomach with pepsin. Amylase is made by both the salivary glands and the pancreas.'),
    fact('732214 cd8317 69696e', 'The small intestine does most of the chemical and mechanical digestion and absorbs most nutrients, because it has the largest absorptive surface. The intestinal juice contains the brush-border enzymes that split disaccharides.'),
    fact('152bde', 'Glucose enters the blood by absorption from the enterocytes, by breakdown of liver glycogen, and by gluconeogenesis in the liver and kidney (renal proximal tubule cells).'),
  ],
  'gastrointestinal-physiology-3': [
    fact('7f121a', 'The ileum absorbs vitamin B12 (bound to intrinsic factor) and the bile salts, which return to the liver.'),
    fact('ed494b', 'Removal of 90% of the small intestine leads to loss of water and electrolytes, and so to a fall in extracellular fluid volume, as well as malabsorption of fat and vitamins.'),
  ],
  'gastrointestinal-physiology-4': [
    fact('33aae9', 'An infant’s gastric juice contains pepsinogen, gastric lipase and rennin (chymosin, which curdles milk). Maltase is a brush-border enzyme of the small intestine, not a gastric one.'),
    fact('440e07', 'The parietal cells make hydrochloric acid and intrinsic factor, so if they fail, vitamin B12 cannot be absorbed (pernicious anaemia).'),
  ],
  'gastrointestinal-physiology-5': [
    fact('9b55ed 00d39d 9dc0d3', 'The exocrine pancreas secretes digestive enzymes and a bicarbonate-rich fluid into the duodenum through the pancreatic duct; the bile duct and the pancreatic duct usually open together at the hepatopancreatic ampulla, so the duodenum receives both bile and pancreatic juice.'),
    fact('933fbb', 'Enterokinase (enteropeptidase) of the duodenal brush border changes trypsinogen into trypsin, and trypsin then activates the other pancreatic zymogens.'),
    fact('c54722', 'Without pancreatic juice in the duodenum, protein and fat are poorly digested, so undigested meat fibres and extra fat appear in the stools (steatorrhoea).'),
    fact('8d1638', 'Bile, pancreatic juice and intestinal juice are alkaline; gastric juice, with its hydrochloric acid, is strongly acidic.'),
  ],
  'gastrointestinal-physiology-6': [
    fact('9c3d05 a6fedd 4bdd6c', 'Acid chyme in the duodenum makes the S cells of the duodenal mucosa release secretin, which stimulates the pancreas and bile ducts to secrete a watery alkaline fluid. Cholecystokinin (from the I cells of the duodenum) stimulates enzyme-rich pancreatic juice and gallbladder contraction.'),
    fact('458701', 'Cholecystokinin (and secretin) slow gastric emptying; CCK, released by fat in the duodenum, is the best known of them.'),
    fact('ada07a 291eb0 c07001', 'Gastrin (made by G cells, released by vagal discharge, peptides and stomach distension) and histamine increase the amount of gastric juice that is highly acid but low in pepsin (proteolytic activity).'),
  ],
  'gastrointestinal-physiology-7': [
    fact('786156', 'Chewing breaks food into small pieces and so increases the surface area on which enzymes can act, and mixes it with saliva.'),
    fact('0e978e', 'The pyloric sphincter keeps the chyme in the stomach until it is the right consistency and lets it pass into the duodenum in small amounts.'),
    fact('8f726f', 'Swallowing is a reflex that is started voluntarily (the tongue pushes the bolus back) and then goes on automatically, with the airway closed and breathing briefly inhibited.'),
  ],
  'gastrointestinal-physiology-8': [
    fact('0519a1', 'Defaecation is a reflex coordinated by centres in the sacral part of the spinal cord and helped by the voluntary relaxation of the external anal sphincter.'),
    fact('601ef6', 'Constipation can follow psychological stress and a diet that leaves little residue (fibre) in the gut.'),
    fact('bcb207', 'The main job of the large intestine is to absorb water and electrolytes and to form and store faeces.'),
  ],
  'gastrointestinal-physiology-9': [
    fact('dfac2b', 'The liver makes bile (which has no digestive enzymes) and does many other jobs such as metabolism and detoxification. Digestive enzymes come from the salivary glands, stomach, pancreas and small intestine.'),
  ],

  // ── Renal ─────────────────────────────────────────────────
  'renal-physiology-1': [
    fact('0abc6f 182c02', 'The kidneys have a direct effect on blood pressure, on how much water is excreted, on blood volume and on pH, so “all of the above” is the answer.'),
    fact('e189e5', 'The juxtaglomerular apparatus senses sodium delivery and pressure and releases renin, so it helps regulate blood pressure and the glomerular filtration rate.'),
  ],
  'renal-physiology-2': [
    fact('9c5ede', 'Long-standing obstruction of the urethra raises the pressure in the urinary tract: the ureters dilate and the back pressure reduces the glomerular filtration rate.'),
  ],
  'renal-physiology-3': [
    fact('5db497', 'Glucose is reabsorbed in the proximal tubule (by SGLT2 and SGLT1, up to the tubular maximum).'),
    fact('4458fa', 'Water is reabsorbed in the proximal tubule while urea is only partly reabsorbed, so urea concentration in the fluid of the late proximal tubule is higher than in Bowman’s capsule.'),
    fact('fde222', 'In sodium depletion the extracellular fluid volume falls but the intracellular volume is less affected; in water depletion the loss is shared by all compartments, so the intracellular volume falls too.'),
    fact('398c9f cda5ad', 'Aldosterone increases the reabsorption of Na⁺ and the secretion (not reabsorption) of K⁺ in the distal and collecting tubules. A high plasma potassium stimulates aldosterone and so increases potassium excretion.'),
  ],
  'renal-physiology-4': [
    fact('44e567 55ac93', 'In the thick ascending limb of the loop of Henle Na⁺, K⁺ and Cl⁻ are reabsorbed (by the Na⁺–K⁺–2Cl⁻ cotransporter) and the limb is impermeable to water; the thin ascending limb is passive.'),
    fact('9e1be2', 'The descending limb of the loop of Henle is permeable to water and reabsorbs it passively, so the fluid becomes more concentrated.'),
    fact('f0bba9', 'The tubular fluid is most concentrated at the bend of the loop of Henle, in the inner medulla.'),
    fact('9dd4b6 b65313', 'The loop of Henle is the countercurrent multiplier: it builds the concentration gradient of the medulla.'),
    fact('a7b289', 'The vasa recta are countercurrent exchangers: they take up water and solutes without washing out the medullary gradient.'),
    fact('d54b3d', 'Vasopressin (ADH) acts mainly on the collecting duct, and its effect on water permeability is greatest in the medullary part of the duct.'),
  ],
  'renal-physiology-5': [
    fact('8b25d9', 'Oliguria is a urine output below about 500 ml in 24 hours (anuria is below about 100 ml).'),
    fact('8d2ca2', 'Urea is concentrated about 60 times in urine compared with plasma; glucose, which is fully reabsorbed, is absent from normal urine.'),
  ],
  'renal-physiology-7': [
    fact('21b8e4 3b343d', 'H⁺ is added to the tubular fluid by secretion (the H⁺ pump and the Na⁺–H⁺ exchanger). Bicarbonate reaches the tubular fluid by glomerular filtration, and most of it is then reabsorbed.'),
    fact('608a0e', 'Hyperkalaemia occurs in acute renal failure and after severe crush injuries (K⁺ leaks out of damaged cells). It can weaken the heart and cause death, and an infusion of insulin with glucose lowers it by moving K⁺ into cells.'),
  ],
};

export const PHYSIOLOGY_SKIPS: PastSkips = {};
