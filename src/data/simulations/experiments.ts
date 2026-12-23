// "Try it" experiments, written by hand (owner, 2026-12-23: the automatic ones
// changed two things at once, watched the wrong number and never said why).
//
// Rules, checked by tests/simulation-guides.test.mjs:
//   - three per simulation, each changing ONE control;
//   - `start` sets the scene first and is told to the learner;
//   - `watch` is the number (or word) that the change is really about;
//   - `why` is the cause-and-effect chain, step → step → step. The learner says
//     it in their own words before it is shown.
// The right answer is never typed here: guide-activities.ts gets it from the model.
import type { SimulationId } from '@/data/lesson-types';
import type { SimValues } from '@/data/simulations/types';

export type Experiment = {
  control: string; // the one control that changes
  to: number;
  watch: string; // readout key
  why: string; // "cause → step → effect"
  start?: SimValues; // settings before the change, when they differ from the normal ones
};

const x = (control: string, to: number, watch: string, why: string, start?: SimValues): Experiment => ({ control, to, watch, why, start });

export const EXPERIMENTS: Record<SimulationId, Experiment[]> = {
  // ─── Cardiovascular ────────────────────────────────────────────────
  'cardiac-cycle': [
    x('hr', 150, 'diastoleShare', 'Heart rate rises → each beat is shorter → systole can only shorten a little → diastole gives up most of the time'),
    x('hr', 150, 'coronaryTime', 'Heart rate rises → less diastole in every minute → less time for the coronary arteries, which fill in diastole → a very fast heart can run short of blood'),
    x('hr', 55, 'diastole', 'Heart rate falls → each beat lasts longer → the extra time goes to diastole → more time to fill and to supply the heart muscle'),
  ],
  'sounds-jvp': [
    x('breath', 1, 's2Split', 'Breathing in → more blood returns to the right heart → the right ventricle takes longer to empty → the pulmonary valve shuts after the aortic valve'),
    x('lesion', 1, 'murmurPhase', 'The aortic valve is narrow → blood crosses it only while the ventricle ejects → the flow is turbulent in systole → a systolic murmur'),
    x('lesion', 2, 'murmurPhase', 'The aortic valve leaks → it should be shut while the ventricle relaxes → blood falls back into the ventricle in diastole → a diastolic murmur'),
  ],
  'pv-loop': [
    x('edv', 160, 'sv', 'More filling → heart muscle is stretched more → it contracts more strongly (Frank–Starling) → stroke volume rises'),
    x('afterload', 115, 'sv', 'Aortic pressure is higher → the valve opens later and shuts sooner → less blood is ejected → stroke volume falls'),
    x('c', 1.5, 'esv', 'Contractility rises → the ventricle squeezes harder against the same pressure → it empties further → less blood is left behind'),
  ],
  'vessel-flow': [
    x('r', 0.8, 'flow', 'The radius falls by a fifth → flow depends on radius to the fourth power → 0.8⁴ is about 0.4 → flow falls by more than half'),
    x('viscosity', 1.6, 'flow', 'More red cells make the blood thicker → layers of blood drag on each other → resistance rises → flow falls'),
    x('stenosis', 75, 'velocity', 'One segment is narrow → the same flow must pass through a smaller gap → it has to move faster there → the jet can turn turbulent and make a bruit'),
  ],
  'capillary-starling': [
    x('pc', 50, 'filtered', 'Venous pressure backs up → capillary pressure rises → more fluid is pushed out → more than the lymph can carry away'),
    x('pp', 15, 'reabsorbed', 'Plasma protein falls → less oncotic pull back into the capillary → less fluid returns at the venous end → oedema'),
    x('permeability', 1, 'oedema', 'Histamine opens gaps in the wall → protein escapes into the tissue → it holds water there → fluid builds up'),
  ],
  'baroreflex': [
    x('volume', -20, 'hr', 'Blood is lost → pressure falls → the baroreceptors fire less → more sympathetic and less vagal drive → the heart speeds up'),
    x('tone', 1.4, 'hr', 'Arterioles constrict → blood pressure rises → the baroreceptors fire more → the vagus slows the heart'),
    x('reflex', 0, 'map', 'The nerves are cut → the medulla never hears that pressure has fallen → no fast heart, no constriction → pressure drops further', { volume: -20 }),
  ],
  'shock': [
    x('type', 1, 'cvp', 'Blood is lost → the veins hold less → less pressure in the right atrium → the neck veins are flat'),
    x('type', 3, 'cvp', 'The pump fails → blood is not moved forward → it backs up behind the heart → the neck veins are full'),
    x('severity', 45, 'map', 'More blood is lost → venous return and output fall further → the reflexes can no longer make up for it → blood pressure falls', { type: 1, severity: 15 }),
  ],
  'cerebral-flow': [
    x('map', 75, 'flow', 'Blood pressure falls a little → the brain’s arterioles dilate → resistance falls to match → flow hardly changes (autoregulation)'),
    x('co2', 25, 'flow', 'Over-breathing washes out CO₂ → brain arterioles constrict → resistance rises → flow falls and you feel faint'),
    x('icp', 45, 'cpp', 'Pressure in the skull rises → it squeezes the vessels from outside → perfusion pressure is arterial minus intracranial pressure → less is left to drive flow'),
  ],
  'ecg': [
    x('hr', 120, 'squares', 'The SA node fires faster → beats are closer together → the paper moves at the same speed → fewer squares between R waves'),
    x('rhythm', 1, 'pr', 'The AV node conducts slowly → each P wave waits longer → every beat still gets through → a long PR interval'),
    x('rhythm', 4, 'ventricularRate', 'No impulse crosses the AV node → the ventricles are left to their own pacemaker → that pacemaker is slow → the ventricular rate falls'),
  ],
  // ─── Central nervous system ────────────────────────────────────────
  'receptor-adaptation': [
    x('strength', 90, 'frequency', 'A stronger stimulus → a bigger generator potential → threshold is reached sooner each time → the fibre fires faster'),
    x('t', 5, 'frequency', 'The touch is held still → the receptor adapts → the generator potential drops below threshold → firing stops'),
    x('receptor', 1, 'frequency', 'A blood pressure receptor adapts slowly → its generator potential lasts → it stays above threshold → it keeps reporting', { t: 5 }),
  ],
  'stretch-reflex': [
    x('gamma', 80, 'kick', 'More γ discharge → the ends of the spindle contract → its middle is already tight → the same tap fires Ia fibres harder → a brisker jerk'),
    x('tension', 95, 'alpha', 'Tension is very high → Golgi tendon organs fire → they inhibit the motor neuron → the muscle lets go before the tendon tears'),
    x('lesion', 2, 'ia', 'The ventral root carries only motor fibres → cutting it stops the muscle → but the spindle and its afferent are untouched → the spindle still fires'),
  ],
  'sensory-tracts': [
    x('lesion', 1, 'painL', 'Pain fibres from the left leg cross as they enter the cord → they climb on the right → the cut is on the right → the left leg loses pain'),
    x('lesion', 1, 'touchR', 'Vibration fibres climb on their own side → the right leg’s fibres are in the right cord → the cut catches them → the right leg loses vibration sense'),
    x('lesion', 5, 'touchL', 'Vibration fibres cross in the medulla → above that the left leg is carried on the right → they relay in the right thalamus → the left leg loses vibration sense'),
  ],
  'pain-gate': [
    x('t', 10, 'slow', 'C fibres are thin and slow → they release substance P → it builds up over seconds → slow, burning pain takes over'),
    x('rubbing', 80, 'felt', 'Rubbing fires large touch fibres → they excite inhibitory cells in the dorsal horn → fewer pain signals get through → it hurts less', { t: 10 }),
    x('analgesia', 80, 'felt', 'The brain’s analgesic system switches on → endorphins and enkephalins are released → the first pain synapse is blocked → less pain is felt', { t: 10 }),
  ],
  'dorsal-horn': [
    x('touch', 60, 'ns', 'Light touch arrives in Aβ fibres → nociceptive-specific cells take only C and Aδ input → nothing reaches them → they stay silent'),
    x('noxious', 60, 'wdr', 'A pinprick fires C and Aδ fibres → wide dynamic range cells take both kinds of input → it adds to the touch → they fire faster', { touch: 60 }),
    x('descending', 80, 'output', 'Brainstem fibres release inhibitors in the dorsal horn → the relay cells are held down → fewer signals leave → the pain signal falls', { noxious: 60 }),
  ],
  'motor-lesion': [
    x('lesion', 2, 'bulk', 'The femoral nerve is cut → the muscle loses its lower motor neuron → no trophic drive reaches it → it wastes'),
    x('lesion', 1, 'bulk', 'The stroke is above the motor neuron → the lower motor neuron is still alive → it still supplies the muscle → bulk is kept'),
    x('days', 30, 'reflex', 'At first spinal shock silences the cord below the cut → over weeks the reflex arc wakes up → no control comes from above → the jerk returns, too brisk', { lesion: 3, days: 3 }),
  ],
  'cerebellar-reach': [
    x('cerebellum', 10, 'overshoot', 'The cerebellum normally plans the braking → without it the brake comes late → the hand runs past the target → overshoot'),
    x('speed', 2, 'overshoot', 'A fast reach leaves no time for feedback → it depends on the cerebellum’s plan → that plan is missing → the overshoot is worse', { cerebellum: 30 }),
    x('speed', 0.5, 'overshoot', 'The cerebellum is damaged → the plan is poor → but a slow reach leaves time to look and correct → the overshoot is smaller', { cerebellum: 10 }),
  ],
  'basal-ganglia': [
    x('dopamine', 20, 'speed', 'Dopamine is lost → the striatum is overactive → the basal ganglia brake too hard → movement becomes slow'),
    x('striatum', 30, 'involuntary', 'Striatal neurons die → the brake is weak → unwanted movements slip through → chorea'),
    x('stn', 10, 'brake', 'The subthalamic nucleus drives the brake → damage removes that drive → the brake fails → limbs fling (hemiballismus)'),
  ],
  'brain-lesion': [
    x('region', 1, 'understand', 'Broca’s area plans speech → understanding is done in the temporal lobe → that area is intact → the patient follows what you say'),
    x('region', 3, 'understand', 'Wernicke’s area turns sounds into meaning → it is damaged → words are heard but not understood → speech is fluent but empty'),
    x('region', 7, 'recognise', 'The primary visual cortex is intact → the image is seen → the association area that names it is lost → she sees but cannot recognise'),
  ],
  // ─── Respiratory ───────────────────────────────────────────────────
  'breathing-mechanics': [
    x('effort', 200, 'intrapleural', 'The muscles pull harder → the chest expands more → the pleural space is stretched → intrapleural pressure falls further below atmospheric'),
    x('airway', 1, 'tidal', 'Bronchioles narrow → airway resistance rises → the same pressure difference moves less air → a smaller breath'),
    x('pleura', 1, 'tidal', 'Air enters the pleural space → its pressure becomes atmospheric → nothing holds the lung out → it recoils and takes in almost no air'),
  ],
  'spirometry': [
    x('posture', 1, 'vc', 'Lying down → the abdomen pushes the diaphragm up → less room to breathe in and out → vital capacity falls'),
    x('person', 2, 'vc', 'Scar tissue stiffens the lung → it cannot open fully → less air in a full breath → vital capacity falls'),
    x('tidal', 1000, 'irv', 'Each breath is bigger → the extra air comes from the space above it → that space is the inspiratory reserve → the reserve shrinks'),
  ],
  'lung-compliance': [
    x('surfactant', 10, 'compliance', 'Surfactant is missing → surface tension in the alveoli is high → they pull shut → the lung is hard to stretch'),
    x('condition', 1, 'tidal', 'Fibrous tissue is stiff → compliance falls → the same pressure opens the lung less → a smaller breath'),
    x('condition', 3, 'compliance', 'Elastic fibres are destroyed → the lung has less recoil → it stretches too easily → compliance rises, but breathing out is poor'),
  ],
  'alveolar-ventilation': [
    x('tidal', 250, 'perBreath', 'The breath is smaller → the dead space still takes 150 ml of it → little is left → fresh air per breath falls sharply'),
    x('rate', 24, 'alveolar', 'More breaths each minute → each still brings the same fresh air → the total rises → alveolar ventilation rises'),
    x('extra', 300, 'alveolar', 'The snorkel adds dead space → more of each breath only refills the tube → less reaches the alveoli → alveolar ventilation falls'),
  ],
  'o2-dissociation': [
    x('po2', 60, 'sat', 'PO₂ falls from 100 to 60 → this is the flat top of the curve → haemoglobin is still nearly full → saturation falls only a little'),
    x('ph', 7.2, 'p50', 'Blood becomes acid → H⁺ binds haemoglobin → it grips O₂ less → the curve shifts right and P50 rises (Bohr effect)'),
    x('hb', 8, 'sat', 'There is less haemoglobin → but each molecule still fills at the same PO₂ → saturation is a percentage → it does not change, though the O₂ content falls'),
  ],
  'vq-matching': [
    x('vq', 0, 'artO2', 'The airway is blocked → no fresh air reaches this alveolus → its gas settles at the venous level → the blood leaves without new O₂ (shunt)'),
    x('vq', 3.3, 'alvO2', 'Air is plentiful but blood flow is small → little O₂ is carried away → the alveolar gas stays close to fresh air → its PO₂ is high'),
    x('membrane', 1, 'artO2', 'The membrane is thicker → gas has further to go → O₂ diffuses less easily than CO₂ → blood O₂ falls first'),
  ],
  'breathing-control': [
    x('paco2', 50, 'ventilation', 'CO₂ rises → it crosses into the CSF and forms H⁺ → the central chemoreceptors fire → you breathe more'),
    x('pao2', 50, 'peripheral', 'PO₂ falls below about 60 → the carotid and aortic bodies fire → they drive the medulla → breathing rises'),
    x('carriage', 1, 'peripheral', 'Anaemia lowers the O₂ content → but the dissolved O₂ (PO₂) is normal → the carotid bodies sense PO₂ → they do not fire'),
  ],
  'altitude-hypoxia': [
    x('altitude', 5000, 'pao2', 'The barometric pressure falls → the PO₂ of the air falls with it → less O₂ enters the blood → hypoxic hypoxia'),
    x('days', 21, 'content', 'Low PO₂ at the kidney → erythropoietin is released → more red cells and haemoglobin → each decilitre carries more O₂', { altitude: 5000 }),
    x('problem', 4, 'sat', 'Cyanide stops cells using O₂ → the blood still loads it in the lungs → saturation is normal → the cells starve with O₂ all around them'),
  ],
  // ─── Renal ─────────────────────────────────────────────────────────
  'renal-vessels': [
    x('afferent', 40, 'gbhp', 'The vessel into the glomerulus narrows → less blood and pressure get through → glomerular pressure falls → less is filtered'),
    x('efferent', 30, 'gbhp', 'The vessel out of the glomerulus narrows → blood is held back → glomerular pressure rises'),
    x('afferent', 40, 'renin', 'Less filtrate is formed → less NaCl reaches the macula densa → it signals the granular cells → they release renin'),
  ],
  'glomerular-filtration': [
    x('map', 150, 'gfr', 'Pressure rises → the afferent arteriole constricts → the extra pressure is not passed on → GFR stays steady (autoregulation)'),
    x('map', 150, 'gfr', 'Pressure rises → with autoregulation lost the arteriole does not constrict → glomerular pressure climbs → GFR rises', { auto: 0 }),
    x('chp', 20, 'nfp', 'Pressure in the capsule rises (for example a stone) → it pushes back against filtration → 55 − 30 − 20 leaves only 5 mmHg → filtration falls'),
  ],
  'glucose-tm': [
    x('glucose', 140, 'excreted', 'Plasma glucose rises a little → more is filtered → the carriers still have room → all of it is reabsorbed and none is lost'),
    x('glucose', 400, 'excreted', 'Far more glucose is filtered → every carrier is busy (Tm) → the rest cannot be taken back → it spills into the urine'),
    x('pump', 1, 'reabsorbed', 'The Na⁺/K⁺ pump stops → Na⁺ builds up in the cell → there is no gradient to pull glucose in → reabsorption falls'),
  ],
  'urine-concentration': [
    x('adh', 100, 'flow', 'ADH rises → aquaporins open in the collecting duct → water leaves into the salty medulla → a small volume of urine'),
    x('drug', 1, 'peak', 'Furosemide blocks the Na⁺-K⁺-2Cl⁻ carrier → salt is no longer pumped into the medulla → the gradient washes out → urine cannot be concentrated'),
    x('drug', 3, 'urineOsm', 'Alcohol inhibits ADH → fewer aquaporins open → water stays in the duct → dilute urine'),
  ],
  'renal-clearance': [
    x('substance', 1, 'clearance', 'Creatinine is filtered like inulin → the tubule also secretes a little → slightly more is removed → clearance is a little above GFR'),
    x('substance', 2, 'clearance', 'Glucose is filtered → below Tm the tubule takes all of it back → none reaches the urine → clearance is zero'),
    x('plasma', 2, 'clearance', 'Plasma concentration doubles → the amount excreted doubles too → clearance is one divided by the other → it stays the same'),
  ],
  'micturition': [
    x('volume', 300, 'pressure', 'The bladder fills → sympathetic nerves relax the detrusor → the wall stretches to fit → pressure rises only a little'),
    x('volume', 300, 'urge', 'The wall is stretched → stretch receptors fire in the pelvic nerve → the cord and brain are told → you feel full'),
    x('wish', 1, 'after', 'You decide to go → the pontine centre switches the nerves over → the detrusor contracts and the sphincters open → the bladder empties', { volume: 450 }),
  ],
  'acid-base': [
    x('disorder', 3, 'ph', 'Acid is added → HCO₃⁻ is used up buffering it → the HCO₃⁻ : H₂CO₃ ratio falls below 20 : 1 → pH falls'),
    x('hours', 4, 'paco2', 'The blood is acid → H⁺ drives the chemoreceptors → breathing deepens within minutes → CO₂ is blown off', { disorder: 3 }),
    x('hours', 72, 'hco3', 'CO₂ stays high → the kidney secretes H⁺ and makes new HCO₃⁻ → this takes days → HCO₃⁻ climbs and pH moves back towards normal', { disorder: 1 }),
  ],
  // ─── Endocrinology ─────────────────────────────────────────────────
  'feedback-axis': [
    x('fault', 1, 'trophic', 'The gland fails → its hormone falls → negative feedback is lifted → the pituitary makes more trophic hormone'),
    x('fault', 2, 'hormone', 'The pituitary fails → no trophic hormone reaches the gland → a healthy gland has no orders → its hormone falls'),
    x('given', 100, 'own', 'Hormone tablets add to the blood level → feedback shuts the pituitary down → the gland is not driven → it makes less of its own'),
  ],
  'adh-water': [
    x('water', -2, 'adh', 'Water is lost → plasma becomes concentrated → osmoreceptors in the hypothalamus fire → more ADH is released'),
    x('alcohol', 1, 'flow', 'Alcohol inhibits ADH → the collecting duct keeps its water → more dilute urine passes → urine flow rises'),
    x('condition', 3, 'na', 'Too much ADH → the kidney keeps too much water → the Na⁺ in plasma is diluted → plasma Na⁺ falls'),
  ],
  'growth-hormone': [
    x('trigger', 1, 'gh', 'Blood sugar is low → the hypothalamus calls for GH → GH frees fat to burn → glucose is spared for the brain'),
    x('pituitary', 2, 'height', 'The tumour makes excess GH → the liver makes more IGF → open growth plates keep lengthening bone → the child grows too tall'),
    x('pituitary', 2, 'height', 'The adult has the same excess GH → but the growth plates have fused → bones cannot lengthen, only widen → height does not change', { age: 1 }),
  ],
  'thyroid-axis': [
    x('iodine', 0, 'tsh', 'Iodine is missing → less T4 is made → negative feedback weakens → TSH rises and the gland enlarges'),
    x('condition', 4, 'hr', 'T4 is high → heart cells make more β receptors → they answer adrenaline more strongly → the heart beats faster'),
    x('condition', 4, 'tsh', 'The gland pours out T4 on its own → strong negative feedback → the pituitary is switched off → TSH falls'),
  ],
  'adrenal-axis': [
    x('condition', 1, 'acth', 'The adrenal cortex fails → cortisol falls → nothing holds the pituitary back → ACTH rises (and darkens the skin)'),
    x('condition', 4, 'k', 'Too much aldosterone → the distal tubule keeps Na⁺ → it trades it for K⁺, which is lost in the urine → plasma K⁺ falls'),
    x('bleed', 1, 'aldosterone', 'Blood flow to the kidney falls → renin is released → angiotensin II is made → it makes the adrenal release aldosterone'),
  ],
  'glucose-insulin': [
    x('meal', 1, 'insulin', 'Glucose enters the blood → β cells sense it → they release insulin → glucose moves into muscle and fat', { meal: 0 }),
    x('diabetes', 1, 'glucose', 'There are no working β cells → no insulin → glucose is not taken up and the liver keeps releasing it → blood glucose climbs'),
    x('dose', 8, 'k', 'Insulin is injected → it speeds the Na⁺/K⁺ pump → K⁺ moves into cells along with glucose → plasma K⁺ falls', { diabetes: 1, time: 120 }),
  ],
  'calcium': [
    x('parathyroid', 1, 'ca', 'The parathyroids are gone → no PTH → less calcium from bone, kidney and gut → plasma Ca²⁺ falls and nerves become twitchy'),
    x('vitd', 0, 'pth', 'Vitamin D is low → less calcium is absorbed → plasma Ca²⁺ dips → the parathyroids answer with more PTH'),
    x('calcitonin', 1, 'resorption', 'Calcitonin acts on osteoclasts → they stop breaking down bone → less calcium is released → resorption falls'),
  ],
  // ─── Gastrointestinal ──────────────────────────────────────────────
  'gut-transit': [
    x('time', 6, 'absorbed', 'The meal leaves the stomach → it reaches the small intestine → villi give a huge surface → most absorption happens here'),
    x('meal', 1, 'absorbed', 'Fat reaches the duodenum → it signals the stomach to slow down → the meal arrives later → less is absorbed by four hours', { time: 4 }),
    x('fibre', 1, 'total', 'Fibre holds water and adds bulk → the colon is stretched → it contracts more strongly → the residue passes sooner'),
  ],
  'nutrient-digestion': [
    x('problem', 2, 'absorbed', 'There is no bile → fat stays in large drops → lipase works only on their surface and no micelles form → little fat is absorbed', { nutrient: 3 }),
    x('problem', 3, 'digested', 'There is no enterokinase → trypsinogen is never switched on → the other proteases stay asleep → protein is not digested', { nutrient: 2 }),
    x('problem', 5, 'digested', 'Stomach acid is missing → pepsin cannot work → but pepsin does only a small part → pancreatic proteases digest the protein anyway', { nutrient: 2 }),
  ],
  'gut-water': [
    x('drink', 3, 'small', 'More water is drunk → it follows the Na⁺ and nutrients taken up → the small intestine has capacity to spare → it absorbs more'),
    x('cholera', 1, 'faeces', 'Cholera toxin raises cAMP → CFTR channels stay open and Cl⁻ pours out → Na⁺ and water follow → watery diarrhoea'),
    x('ors', 1, 'faeces', 'Glucose and salt arrive together → SGLT1 carries both in, untouched by cholera → water follows → less is lost', { cholera: 1, drink: 4 }),
  ],
  'saliva': [
    x('stimulus', 2, 'flow', 'A sour taste is the strongest signal → the salivatory nuclei fire → parasympathetic nerves release ACh → saliva pours out'),
    x('stimulus', 2, 'na', 'Saliva flows fast → it spends less time in the ducts → less Na⁺ is taken back → more Na⁺ is left in it'),
    x('nerves', 1, 'flow', 'Atropine blocks ACh receptors → the nerves fire but the gland cannot hear them → it stops secreting → a dry mouth'),
  ],
  'pancreatic-secretion': [
    x('acid', 1, 'hco3', 'Acid reaches the duodenum → S cells release secretin → duct cells secrete HCO₃⁻ and water → the acid is neutralised', { phase: 3 }),
    x('fat', 1, 'enzymes', 'Fat and peptides reach the duodenum → I cells release CCK → acinar cells empty their granules → enzymes rise', { phase: 3 }),
    x('vagus', 1, 'enzymes', 'You smell food → the order travels in the vagus → it is cut → the pancreas never gets the message → enzymes fall', { phase: 1 }),
  ],
  'gastric-phases': [
    x('phase', 1, 'acid', 'You smell food → the brain fires the vagus → ACh drives the parietal cells, directly and through gastrin → acid rises before you eat'),
    x('phase', 4, 'acid', 'Acid and fat now fill the duodenum → the enterogastric reflex, secretin and CCK act on the stomach → acid is switched off', { phase: 2 }),
    x('drug', 2, 'acid', 'The drug blocks the proton pump → this is the last step for every stimulus → nothing can get round it → acid almost stops', { phase: 2 }),
  ],
  'gut-muscle': [
    x('input', 2, 'spikes', 'ACh depolarises the muscle → more of each slow wave is above threshold → more spikes fire → a stronger squeeze', { input: 0 }),
    x('input', 3, 'force', 'Noradrenaline hyperpolarises the muscle → slow waves stay under threshold → no spikes fire → no contraction'),
    x('duodenum', 2, 'emptying', 'Fat reaches the duodenum → hormones and nerves signal back → the stomach is slowed → fat is let through only as fast as it can be digested'),
  ],
  'defecation': [
    x('volume', 200, 'urge', 'Faeces stretch the rectum → stretch receptors fire → the internal sphincter relaxes by reflex → you feel the urge'),
    x('decide', 1, 'angle', 'You decide to go → the puborectalis sling relaxes → the bend between rectum and anus opens → faeces can pass straight down', { volume: 200 }),
    x('injury', 2, 'continent', 'The pudendal nerve is damaged → the external sphincter cannot be held shut → the internal one has already relaxed → leakage', { volume: 200 }),
  ],
  'bilirubin': [
    x('haemolysis', 6, 'unconjugated', 'Red cells break down fast → more bilirubin is made than the liver can conjugate → the unconjugated form builds up → pre-hepatic jaundice'),
    x('obstruction', 1, 'conjugated', 'A stone blocks the bile duct → the liver still conjugates bilirubin → it cannot drain → conjugated bilirubin leaks back into blood'),
    x('obstruction', 1, 'urobilinogen', 'No bile reaches the gut → bacteria have no bilirubin to work on → no urobilinogen is made → pale stools'),
  ],
  // ─── Reproductive ──────────────────────────────────────────────────
  'male-tract': [
    x('block', 1, 'testosterone', 'The ductus deferens is cut → sperm cannot get out → but Leydig cells release testosterone into the blood, not the duct → it stays normal'),
    x('block', 1, 'volume', 'Sperm are only 2–3% of semen → the seminal vesicles and prostate still add their fluid → the volume falls only slightly'),
    x('leydig', 0, 'count', 'Leydig cells are lost → testosterone falls → the tubules need it to make sperm → the count falls'),
  ],
  'spermatogenesis': [
    x('day', 40, 'chromosomes', 'The primary spermatocyte finishes meiosis I → chromosome pairs are separated → each daughter cell gets one of each pair → 46 becomes 23'),
    x('day', 90, 'motile', 'The sperm leaves the tubule → it spends up to two weeks in the epididymis → it matures there → it gains motility', { day: 60 }),
    x('hours', 7, 'capacitated', 'Fresh sperm cannot fertilise → fluids in the female tract strip its coat → this takes 5–7 hours → it is capacitated', { day: 96 }),
  ],
  'testis-control': [
    x('steroids', 1, 'lh', 'Steroids raise the androgen level in blood → negative feedback reaches the hypothalamus and pituitary → LH and FSH are shut down'),
    x('steroids', 1, 'inside', 'LH is shut down → the man’s own Leydig cells stop → the high level inside the tubules is lost → sperm production falls, even though blood levels are high'),
    x('warm', 1, 'count', 'The testes are at body temperature → sperm-forming cells need about 3 °C less → they fail → the count falls'),
  ],
  'androgens': [
    x('shbg', 2, 'free', 'More binding protein → it holds testosterone tightly → less is left unbound → the free, active part falls'),
    x('reductase', 0, 'dht', '5α-reductase turns testosterone into DHT → the enzyme is missing → DHT falls → the external genitalia do not form fully'),
    x('gonads', 1, 'lh', 'The testes fail → testosterone falls → negative feedback is lifted → the pituitary makes more LH'),
  ],
  'ovarian-cycle': [
    x('day', 13, 'size', 'FSH and estrogen drive one chosen follicle → it fills with fluid → it becomes the Graafian follicle → about 2 cm across'),
    x('day', 21, 'luteum', 'The follicle has ruptured → LH turns what is left into the corpus luteum → it makes progesterone → it peaks about a week after ovulation'),
    x('fertilised', 1, 'luteum', 'The embryo implants → it makes hCG → hCG does the job of LH → the corpus luteum is rescued', { day: 27 }),
  ],
  'menstrual-cycle': [
    x('day', 14, 'lh', 'Estrogen stays high for about two days → feedback flips from negative to positive → the pituitary releases a surge of LH → ovulation', { day: 11 }),
    x('day', 21, 'temp', 'The corpus luteum makes progesterone → progesterone resets the hypothalamic thermostat → body temperature is slightly higher'),
    x('condition', 1, 'p4', 'The trophoblast makes hCG → the corpus luteum is kept alive → progesterone stays high → no period', { day: 28 }),
  ],
  'ovulation-disorders': [
    x('cause', 1, 'gnrh', 'Prolactin is very high → it suppresses the hypothalamus → GnRH pulses fall → FSH and LH fall and ovulation stops'),
    x('cause', 4, 'fsh', 'The ovary runs out of follicles → estrogen and inhibin fall → nothing holds the pituitary back → FSH rises'),
    x('cause', 2, 'bone', 'Too little energy → GnRH falls → the ovary makes little estrogen → bone is broken down faster'),
  ],
  'lifespan': [
    x('age', 12, 'gnrh', 'Kisspeptin neurons wake up → the hypothalamus releases GnRH in pulses → LH and FSH follow → puberty begins'),
    x('age', 55, 'fsh', 'Few follicles are left → estrogen and inhibin fall → the pituitary is released from feedback → FSH climbs', { age: 45 }),
    x('fat', 0, 'gnrh', 'There is very little body fat → little leptin is made → the hypothalamus reads this as too little energy → GnRH stays low and puberty is delayed', { age: 14 }),
  ],
  'fertilisation': [
    x('day', 4, 'place', 'Cilia and muscle move the embryo down the tube → it divides as it goes → after about four days it is a morula → it enters the uterus'),
    x('hcg', 0, 'luteum', 'The embryo makes no hCG → LH is already low → nothing supports the corpus luteum → it regresses and the lining is shed', { day: 10 }),
    x('count', 10, 'ampulla', 'Fewer sperm are deposited → only a tiny fraction ever reach the ampulla → very few meet the egg → fertilisation is less likely'),
  ],
  'labour-lactation': [
    x('hours', 6, 'oxytocin', 'The baby’s head stretches the cervix → nerves tell the hypothalamus → more oxytocin is released → stronger contractions stretch it more (positive feedback)'),
    x('pgBlock', 1, 'dilation', 'Prostaglandins raise Ca²⁺ in the uterine muscle → their synthesis is blocked → contractions are weak → the cervix opens slowly', { hours: 8 }),
    x('stress', 1, 'milk', 'Distress acts through higher centres → oxytocin release is inhibited → milk stays in the breast → the inhibitor in it slows further production', { mode: 1 }),
  ],
  // ─── Special senses ────────────────────────────────────────────────
  'aqueous-humour': [
    x('drainage', 40, 'iop', 'The meshwork is clogged → aqueous drains slowly → it is still made at the same rate → pressure builds up'),
    x('production', 60, 'iop', 'Less aqueous is made → drainage is unchanged → less fluid fills the eye → pressure falls'),
    x('angle', 1, 'iop', 'The iris closes the angle → aqueous cannot reach the drain at all → pressure climbs fast → the optic nerve is in danger'),
  ],
  'accommodation': [
    x('distance', 30, 'used', 'The object comes near → its light arrives spreading out → the ciliary muscle contracts and the zonules slacken → the lens rounds up and adds power'),
    x('eye', 1, 'focus', 'The eye is too long or too strong → distant light is bent too much → it meets before the retina → far things are blurred'),
    x('age', 60, 'defocus', 'The lens has stiffened with age → the ciliary muscle pulls but the lens cannot round up → near light is not focused → the print blurs', { distance: 30 }),
  ],
  'phototransduction': [
    x('light', 1.5, 'cgmp', 'Light hits rhodopsin → transducin switches on phosphodiesterase → it breaks down cGMP → cGMP falls'),
    x('light', 1.5, 'glutamate', 'cGMP falls → its Na⁺ channels close → the rod becomes more negative → it releases less glutamate'),
    x('vitaminA', 0, 'response', 'Vitamin A is needed to rebuild rhodopsin → there is less pigment to catch light → dim light has little effect → night blindness', { light: 1 }),
  ],
  'visual-fields': [
    x('lesion', 2, 'defect', 'Fibres from both nasal retinas cross at the chiasm → they carry the outer (temporal) fields → they are cut → both temporal fields go'),
    x('lesion', 3, 'lostLeft', 'The right tract carries the left half of the view from both eyes → it is cut → the left eye loses its left half'),
    x('lesion', 1, 'lostLeft', 'The right optic nerve carries only the right eye → the left eye has its own nerve → the left eye’s field is not touched'),
  ],
  'pupil-reflex': [
    x('light', 1, 'left', 'Light enters the right eye → the pretectal nucleus signals both Edinger–Westphal nuclei → both oculomotor nerves fire → the left pupil shrinks too'),
    x('lesion', 1, 'left', 'The right optic nerve is cut → no signal leaves the lit eye → neither side is told to constrict → the left pupil stays wide', { light: 1 }),
    x('lesion', 2, 'left', 'The right oculomotor nerve is cut → the signal still reaches the midbrain → the left oculomotor nerve is intact → the left pupil still shrinks', { light: 1 }),
  ],
  'sound-transmission': [
    x('ear', 4, 'atCochlea', 'The ossicles match air to fluid → they are fixed → most sound bounces off → less reaches the cochlea'),
    x('freq', 6, 'place', 'High notes vibrate the stiff, narrow base of the membrane → the base is next to the oval window → the peak is closer to the start'),
    x('level', 120, 'danger', 'The sound is far above 85 dB → hair cells are bent too hard → they are damaged and do not grow back → hearing loss'),
  ],
  'hearing-loss': [
    x('condition', 1, 'gap', 'Wax blocks sound in air → bone conduction goes straight to the cochlea → air is worse than bone → an air–bone gap (conductive loss)'),
    x('condition', 3, 'gap', 'Noise kills hair cells in the cochlea → air and bone conduction both end there → both are equally reduced → no gap (sensorineural loss)'),
    x('condition', 6, 'air', 'Sound from each ear reaches both sides of the brain → one cortex is lost → the other still hears that ear → thresholds hardly change'),
  ],
  'vestibular': [
    x('phase', 1, 'right', 'The head turns right → fluid in the canal lags behind → the cupula bends towards the kinocilium on that side → the right canal fires faster'),
    x('phase', 2, 'right', 'Turning is steady → the fluid catches up with the head → the cupula springs straight → firing returns to rest', { phase: 1 }),
    x('phase', 3, 'right', 'The head stops → the fluid keeps moving → the cupula bends the other way → the right canal goes quiet and you feel you are turning left', { phase: 2 }),
  ],
  'taste': [
    x('block', 1, 'firing', 'Sweet works through gustducin, PLC and TRPM5 → that pathway is blocked → no ATP is released → the nerve goes quiet'),
    x('block', 1, 'firing', 'Salt enters through an Na⁺ channel → it does not use gustducin → blocking that pathway changes nothing → the nerve still fires', { taste: 0 }),
    x('place', 1, 'nerve', 'The front two-thirds uses the facial nerve → the back third has a different supply → its taste travels in the glossopharyngeal nerve'),
  ],
  'smell': [
    x('odour', 5, 'firing', 'More odour molecules → more receptors are bound → more cAMP opens more channels → faster firing'),
    x('cold', 1, 'firing', 'Mucus is thick → odour molecules must cross it to reach the cilia → few arrive → receptors fire less'),
    x('fracture', 1, 'firing', 'The nerves are torn at the cribriform plate → the receptors below it are unharmed → they still fire → but the brain never hears them'),
  ],
};
