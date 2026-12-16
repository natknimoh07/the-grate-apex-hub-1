// Physiology → Cardiovascular Physiology: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/cardiovascular-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Capillary circulation ──────────────────────────────────────
  mcq('lq5-1-1', 'capillary-exchange', 'What fraction of blood is in the capillaries at any moment?', 'About 5%', ['About 50%', 'About 18%', 'About 2%'], { explanation: 'Slide 93.' }),
  mcq('lq5-1-2', 'capillary-exchange', 'How do oxygen and carbon dioxide cross the capillary wall?', 'Diffusing straight through the endothelial cells', ['Through vesicles only', 'Through fenestrations only in the fed state at the same time', 'By filtration only'], { explanation: 'They are fat-soluble.' }),
  mcq('lq5-1-3', 'capillary-exchange', 'How do glucose and salts cross?', 'Through gaps between cells or fenestrations', ['Through the cell membranes in the liver in most tissues', 'Only by vesicles', 'They cannot cross'], { explanation: 'Water-soluble molecules.' }),
  mcq('lq5-1-4', 'capillary-exchange', 'What is filtration across the capillary?', 'Fluid pushed through the wall by pressure carrying solutes', ['Diffusion of gases', 'Active pumping', 'Osmosis of water only as part of the pathway during the first step'], { explanation: 'Slide 93.' }),
  mcq('lq5-1-5', 'capillary-exchange', 'How are some large molecules carried across?', 'In small vesicles', ['By pumps', 'By channels', 'By filtration at the same time'], { explanation: 'Vesicular transport.' }),
  mcq('lq5-1-6', 'capillary-exchange', 'How is capillary pressure estimated?', 'By the external pressure needed to occlude it', ['By venous pressure', 'By cuff pressure at the arm in most tissues in the cell', 'By ECG'], { explanation: 'Slide 93.' }),
  // ─── S2 Starling’s forces ──────────────────────────────────────────
  mcq('lq5-2-1', 'starling-forces', 'Which force is the most important for pushing fluid out of the capillary?', 'Capillary hydrostatic pressure', ['Plasma oncotic pressure', 'Tissue hydrostatic pressure', 'Interstitial oncotic pressure during the first step'], { explanation: 'Blood pressure in the capillary.' }),
  mcq('lq5-2-2', 'starling-forces', 'Which force is the most important for pulling fluid in?', 'Plasma oncotic pressure', ['Capillary hydrostatic pressure', 'Tissue oncotic pressure', 'Venous pressure'], { explanation: 'Mainly albumin.' }),
  mcq('lq5-2-3', 'starling-forces', 'Which protein mainly provides the oncotic pressure?', 'Albumin', ['Globulin', 'Fibrinogen', 'Haemoglobin'], { explanation: 'It cannot cross the capillary wall easily.' }),
  mcq('lq5-2-4', 'starling-forces', 'What happens at the arterial end of the capillary?', 'Fluid filters out', ['Fluid is reabsorbed', 'No net movement', 'Proteins leave'], { explanation: 'Hydrostatic pressure exceeds the inward pull.' }),
  mcq('lq5-2-5', 'starling-forces', 'What happens at the venous end?', 'Oncotic pull draws fluid back in', ['Fluid filters out', 'Proteins enter tissues in healthy people', 'Pressure rises'], { explanation: 'Blood pressure has fallen.' }),
  mcq('lq5-2-6', 'starling-forces', 'About how much fluid is filtered daily?', 'About 24 litres', ['About 2 litres', 'About 240 litres', 'About 500 mL'], { explanation: 'Slide 97.' }),
  mcq('lq5-2-7', 'starling-forces', 'What fraction of the filtered fluid is reabsorbed into capillaries?', 'About 85%', ['About 15%', 'About 50%', 'About 100%'], { explanation: '15% returns via lymph.' }),
  mcq('lq5-2-8', 'starling-forces', 'Why are many capillaries collapsed in inactive tissue?', 'Intracapillary pressure is below the critical closing pressure', ['They are blocked by clots', 'They have no blood', 'They are constricted by nerves in the cell in the fed state at the same time'], { explanation: 'Slide 97.' }),
  // ─── S3 Oedema ─────────────────────────────────────────────────────
  mcq('lq5-3-1', 'oedema', 'What is oedema?', 'Excess fluid in the tissue spaces', ['Lack of fluid in tissues in most cells', 'High blood pressure', 'A clot'], { explanation: 'Slide 99.' }),
  mcq('lq5-3-2', 'oedema', 'Which causes oedema by raising capillary hydrostatic pressure?', 'Heart failure', ['Liver disease', 'Kidney protein loss', 'Malnutrition'], { explanation: 'Venous pressure rises.' }),
  mcq('lq5-3-3', 'oedema', 'Why do ankles swell in pregnancy?', 'The uterus presses on pelvic veins, raising venous pressure', ['Plasma protein rises', 'Lymph flow rises', 'Capillaries constrict under normal conditions as part of the pathway'], { explanation: 'Also prolonged standing.' }),
  mcq('lq5-3-4', 'oedema', 'How does inflammation cause oedema?', 'Histamine and bradykinin make capillaries leaky', ['It lowers venous pressure', 'It raises oncotic pressure in the fed state at the same time', 'It blocks lymphatics'], { explanation: 'Proteins leak out.' }),
  mcq('lq5-3-5', 'oedema', 'How does low plasma protein cause oedema?', 'It lowers oncotic pressure so less fluid is drawn back', ['It raises hydrostatic pressure in the liver in most tissues', 'It blocks lymph', 'It dilates arterioles'], { explanation: 'Liver, kidney disease or malnutrition.' }),
  mcq('lq5-3-6', 'oedema', 'Which can cause elephantiasis?', 'Filariasis blocking the lymphatics', ['Malnutrition', 'Heart failure', 'Liver cirrhosis as part of the pathway'], { explanation: 'Lymph obstruction.' }),
  mcq('lq5-3-7', 'oedema', 'Which is NOT a determinant of interstitial fluid amount?', 'Blood group', ['Filtration coefficient', 'Number of active capillaries', 'Hydrostatic and oncotic pressures'], { explanation: 'Slide 99.' }),
  mcq('lq5-3-8', 'oedema', 'Why may oedema follow breast cancer surgery?', 'Removal of lymph nodes impairs drainage', ['Low albumin', 'Venous valve failure at the same time in healthy people', 'High viscosity'], { explanation: 'Lymphatic obstruction.' }),
  // ─── S4 Lymphatic drainage ─────────────────────────────────────────
  mcq('lq5-4-1', 'lymphatics', 'What is lymph?', 'Excess tissue fluid collected by lymphatic vessels', ['Blood plasma in veins in most tissues in the cell in the fed state', 'Cerebrospinal fluid', 'Intracellular fluid'], { explanation: 'Returns to the blood.' }),
  mcq('lq5-4-2', 'lymphatics', 'Does the lymphatic system have a pump?', 'No', ['Yes, the heart', 'Yes, a dedicated lymph heart in humans', 'Yes, the aorta'], { explanation: 'Moved by muscles, breathing and wall contractions.' }),
  mcq('lq5-4-3', 'lymphatics', 'Which aids lymph flow?', 'Negative intrathoracic pressure', ['Positive intrathoracic pressure', 'Lack of valves', 'Low protein'], { explanation: 'And the skeletal muscle pump.' }),
  mcq('lq5-4-4', 'lymphatics', 'What do lymphatics absorb from the intestine?', 'Fat', ['Glucose', 'Amino acids', 'Salts'], { explanation: 'Fatty acids and cholesterol.' }),
  mcq('lq5-4-5', 'lymphatics', 'What do lymph nodes do?', 'Filter lymph and trap microbes', ['Pump lymph', 'Make red cells during the first step', 'Store blood'], { explanation: 'They allow immune responses.' }),
  mcq('lq5-4-6', 'lymphatics', 'Why does lymphoedema not pit?', 'The protein-rich fluid thickens and tissue becomes fibrous', ['It is watery', 'It is full of air in healthy people under normal conditions', 'It is blood'], { explanation: 'Slide 107.' }),
  // ─── S5 Venous circulation ─────────────────────────────────────────
  mcq('lq5-5-1', 'venous-circulation', 'Which helps return blood from the abdomen to the chest?', 'The fall in chest pressure on inspiration', ['Expiration', 'Arterial pressure in the cell in the fed state', 'Lymph flow'], { explanation: 'The thoracic pump.' }),
  mcq('lq5-5-2', 'venous-circulation', 'What makes valves important in the skeletal muscle pump?', 'They ensure blood moves only towards the heart', ['They pump blood', 'They dilate veins', 'They raise pressure in most cells in the liver in most tissues'], { explanation: 'Slide 109.' }),
  mcq('lq5-5-3', 'venous-circulation', 'What happens to venous pressure towards the heart?', 'It falls', ['It rises', 'It stays constant', 'It reverses'], { explanation: 'Slide 109.' }),
  mcq('lq5-5-4', 'venous-circulation', 'What is the CVP?', 'Pressure where the great veins enter the right atrium', ['Pressure in the portal vein', 'Pressure in the aorta', 'Pressure in the pulmonary artery under normal conditions'], { explanation: 'About 4–6 mmHg.' }),
  mcq('lq5-5-5', 'venous-circulation', 'Why do head veins collapse on standing?', 'Their pressure falls to about zero', ['Their walls are rigid', 'They are valved', 'Arteries compress them in the fed state'], { explanation: 'Gravity.' }),
  mcq('lq5-5-6', 'venous-circulation', 'Why do the dural venous sinuses stay open?', 'Their walls are rigid', ['They have high pressure', 'They are arteries', 'They have valves'], { explanation: 'Even at subatmospheric pressure.' }),
  mcq('lq5-5-7', 'venous-circulation', 'What is the danger of opening dural sinuses at surgery?', 'Air embolism', ['Haemorrhage only', 'Infection only', 'Clotting'], { explanation: 'Slide 110.' }),
  // ─── S6 How substances cross the capillary wall ────────────────────
  mcq('lq5-6-1', 'capillary-transport-routes', 'Why is gas exchange so fast?', 'O₂ and CO₂ dissolve in fat and cross anywhere on the surface', ['They use pumps', 'They need vesicles', 'They use fenestrations only in the liver in most tissues in the cell'], { explanation: 'Slide text.' }),
  mcq('lq5-6-2', 'capillary-transport-routes', 'Why do plasma proteins stay in the blood?', 'The gaps between cells are too small for albumin', ['They are fat soluble', 'They are actively retained as part of the pathway', 'They bind to red cells'], { explanation: 'So they generate oncotic pressure.' }),
  mcq('lq5-6-3', 'capillary-transport-routes', 'What does arteriolar constriction do to capillary pressure?', 'Lowers it, drawing fluid in', ['Raises it', 'No effect', 'Abolishes it at the same time'], { explanation: 'An autotransfusion in haemorrhage.' }),
  mcq('lq5-6-4', 'capillary-transport-routes', 'What does raised venous pressure do?', 'Pushes fluid out, causing oedema', ['Draws fluid in', 'No effect', 'Lowers hydrostatic pressure in most tissues'], { explanation: 'As in heart failure.' }),
  mcq('lq5-6-5', 'capillary-transport-routes', 'What do precapillary sphincters decide?', 'How many capillaries are open', ['Blood viscosity during the first step', 'Venous pressure', 'Heart rate'], { explanation: 'The surface area for exchange.' }),
  mcq('lq5-6-6', 'capillary-transport-routes', 'When does pulmonary oedema occur?', 'When left atrial pressure rises above about the oncotic pressure', ['When right pressure falls in healthy people under normal conditions', 'When viscosity falls', 'When lymph flow rises'], { explanation: 'Lung capillaries are at about 10 mmHg vs oncotic about 25.' }),
  // ─── S7 Venous pressure, posture and CVP ───────────────────────────
  mcq('lq5-7-1', 'venous-pressure-posture', 'How much does standing add to foot vein pressure?', 'About 90 mmHg', ['About 10 mmHg', 'About 200 mmHg', 'None'], { explanation: 'Weight of the blood column.' }),
  mcq('lq5-7-2', 'venous-pressure-posture', 'What does walking do to foot venous pressure?', 'Lowers it, as muscle contraction breaks up the column', ['Raises it', 'No change', 'Equals arterial in the cell in the fed state at the same time'], { explanation: 'Valves allow one-way flow.' }),
  mcq('lq5-7-3', 'venous-pressure-posture', 'What happens when valves fail?', 'Venous pressure stays high, causing varicose veins and oedema', ['Pressure falls', 'Arteries dilate in most cells in the liver in most tissues in the cell', 'The CVP falls'], { explanation: 'Stasis ulcers.' }),
  mcq('lq5-7-4', 'venous-pressure-posture', 'What raises the CVP?', 'Heart failure and fluid overload', ['Haemorrhage', 'Venodilatation under normal conditions', 'Dehydration'], { explanation: 'Also venoconstriction and tamponade.' }),
  mcq('lq5-7-5', 'venous-pressure-posture', 'What lowers the CVP?', 'Haemorrhage', ['Heart failure', 'Fluid overload', 'Tamponade'], { explanation: 'Also venodilatation.' }),
  mcq('lq5-7-6', 'venous-pressure-posture', 'What does sympathetic venoconstriction do?', 'Pushes stored blood towards the heart', ['Stores more blood', 'Lowers venous return in the fed state at the same time', 'Dilates veins'], { explanation: 'Raises venous return.' }),
];
