// Physiology → Cardiovascular Physiology: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/cardiovascular-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 What the ECG records ───────────────────────────────────────
  mcq('lq9-1-1', 'ecg-basics', 'What does the ECG record?', 'Electrical currents from depolarisation and repolarisation spreading through the body', ['Heart sounds in the cell in the fed state at the same time in healthy people', 'Blood pressure during the first step in most cells in the liver in most tissues', 'Blood flow'], { explanation: 'Slide 2.' }),
  mcq('lq9-1-2', 'ecg-basics', 'What is the standard paper speed?', '25 mm per second', ['5 mm per second', '100 mm per second', '1 mm per second'], { explanation: 'Slide 2.' }),
  mcq('lq9-1-3', 'ecg-basics', 'What does 1 mV produce on standard calibration?', 'A 10 mm deflection', ['1 mm', '5 mm', '25 mm in healthy people'], { explanation: 'Slide 2.' }),
  mcq('lq9-1-4', 'ecg-basics', 'Which leads are bipolar?', 'The standard limb leads', ['The chest leads', 'The augmented leads in the cell', 'The V leads'], { explanation: 'Slides 3–5.' }),
  mcq('lq9-1-5', 'ecg-basics', 'Which leads are unipolar?', 'Augmented limb and chest leads', ['Standard limb leads in most cells', 'Lead I only', 'Lead II only'], { explanation: 'One electrode against a reference.' }),
  mcq('lq9-1-6', 'ecg-basics', 'How many standard leads are there?', 'Twelve', ['Three', 'Six', 'Twenty'], { explanation: 'Gives a three-dimensional view.' }),
  // ─── S2 Chest lead positions ───────────────────────────────────────
  mcq('lq9-2-1', 'ecg-basics', 'Where is V1 placed?', 'Fourth intercostal space, right of the sternum', ['Fourth intercostal space, left of the sternum under normal conditions', 'Fifth intercostal space, midclavicular line', 'Fifth space, anterior axillary line'], { explanation: 'Slide 5.' }),
  mcq('lq9-2-2', 'ecg-basics', 'Where is V2 placed?', 'Fourth intercostal space, left of the sternum', ['Right of the sternum', 'Fifth space, midclavicular in the fed state at the same time', 'Axilla'], { explanation: 'Slide 5.' }),
  mcq('lq9-2-3', 'ecg-basics', 'Where is V4 placed?', 'Fifth intercostal space, midclavicular line', ['Fourth space, left sternal edge', 'Fourth space, right sternal edge in the liver', 'Midaxillary line'], { explanation: 'Slide 5.' }),
  mcq('lq9-2-4', 'ecg-basics', 'Where is V3 placed?', 'Midway between V2 and V4', ['Midway between V1 and V2', 'Midway between V4 and V6', 'At the apex'], { explanation: 'Slide 5.' }),
  mcq('lq9-2-5', 'ecg-basics', 'Where is V6 placed?', 'Midaxillary line at the level of V4', ['Anterior axillary line as part of the pathway', 'Midclavicular line', 'Sternal edge'], { explanation: 'V5 is the anterior axillary line.' }),
  mcq('lq9-2-6', 'ecg-basics', 'Which leads look at the right ventricle and septum?', 'V1 and V2', ['V5 and V6', 'V3 and V4', 'Lead III'], { explanation: 'V3–V4 are anterior; V5–V6 lateral.' }),
  // ─── S3 Waves and intervals ────────────────────────────────────────
  mcq('lq9-3-1', 'ecg-waves', 'What does the P wave represent?', 'Atrial depolarisation', ['Ventricular depolarisation', 'Atrial repolarisation', 'Ventricular repolarisation'], { explanation: 'Slide 7.' }),
  mcq('lq9-3-2', 'ecg-waves', 'What does the PR interval include?', 'The AV node delay', ['Ventricular repolarisation', 'The T wave', 'The U wave'], { explanation: 'Lengthens if AV conduction slows.' }),
  mcq('lq9-3-3', 'ecg-waves', 'What does the QRS complex represent?', 'Ventricular depolarisation', ['Atrial depolarisation', 'Ventricular repolarisation', 'AV delay'], { explanation: 'Large and narrow.' }),
  mcq('lq9-3-4', 'ecg-waves', 'Why is the QRS narrow?', 'The Purkinje fibres spread the impulse quickly', ['The ventricles are small at the same time in healthy people', 'Conduction is slow', 'The atria are large'], { explanation: 'Slide text.' }),
  mcq('lq9-3-5', 'ecg-waves', 'Why is atrial repolarisation not seen?', 'It is buried in the QRS complex', ['It does not occur in most tissues', 'It is too slow', 'It is cancelled'], { explanation: 'Slide text.' }),
  mcq('lq9-3-6', 'ecg-waves', 'Why is the ST segment flat?', 'The whole ventricle is depolarised, so no current flows', ['The ventricle is at rest', 'The atria are contracting during the first step in most cells', 'There is no muscle'], { explanation: 'It matches the plateau.' }),
  mcq('lq9-3-7', 'ecg-waves', 'What does ST change suggest?', 'Myocardial ischaemia', ['Heart block', 'Atrial flutter in healthy people', 'Normal rhythm'], { explanation: 'Used to detect infarction.' }),
  mcq('lq9-3-8', 'ecg-waves', 'What does the T wave represent?', 'Ventricular repolarisation', ['Ventricular depolarisation', 'Atrial repolarisation', 'Atrial depolarisation'], { explanation: 'Slide 7.' }),
  mcq('lq9-3-9', 'ecg-waves', 'What does the QT interval cover?', 'Ventricular depolarisation and repolarisation', ['Atrial activity in the cell in the fed state at the same time', 'AV delay only', 'Rest'], { explanation: 'Shortens with rate.' }),
  // ─── S4 Reading the paper ──────────────────────────────────────────
  mcq('lq9-4-1', 'ecg-rate', 'How long is one small square at standard speed?', '0.04 s', ['0.2 s', '1 s', '0.4 s'], { explanation: 'Slide 15.' }),
  mcq('lq9-4-2', 'ecg-rate', 'How long is one large square?', '0.2 s', ['0.04 s', '1 s', '0.1 s'], { explanation: 'Five small squares.' }),
  mcq('lq9-4-3', 'ecg-rate', 'How is heart rate calculated from small squares?', '1500 ÷ squares between R waves', ['300 ÷ small squares in most cells', '60 ÷ squares', '1500 × squares'], { explanation: 'Slide 16.' }),
  mcq('lq9-4-4', 'ecg-rate', 'How is rate calculated from large squares?', '300 ÷ large squares between R waves', ['1500 ÷ large squares under normal conditions', '60 × large squares', '30 ÷ large squares'], { explanation: 'Slide 16.' }),
  mcq('lq9-4-5', 'ecg-rate', 'What is the rate if R waves are 22 small squares apart?', 'About 68 per minute', ['About 22 per minute', 'About 140 per minute', 'About 33 per minute'], { explanation: '1500 ÷ 22.' }),
  mcq('lq9-4-6', 'ecg-rate', 'What can the ECG show besides rhythm?', 'Ischaemic damage and electrolyte imbalance', ['Blood volume only in the fed state at the same time', 'Lung capacity', 'Blood glucose'], { explanation: 'Slide 17.' }),
  // ─── S5 Cardiac rhythms ────────────────────────────────────────────
  mcq('lq9-5-1', 'cardiac-rhythms', 'What is sinus rhythm?', 'Regular beating controlled by the SA node at about 70/min', ['Beating controlled by the AV node in the liver in most tissues', 'An irregular rhythm', 'Ventricular rhythm'], { explanation: 'Slide 18.' }),
  mcq('lq9-5-2', 'cardiac-rhythms', 'What is tachycardia?', 'A heart rate above 100 per minute', ['Below 60', 'Above 60', 'Exactly 70 as part of the pathway'], { explanation: 'Can be normal in exercise.' }),
  mcq('lq9-5-3', 'cardiac-rhythms', 'What is bradycardia?', 'A heart rate below 60 per minute', ['Above 100', 'Above 80', 'Exactly 70 at the same time in healthy people'], { explanation: 'Normal in trained athletes.' }),
  mcq('lq9-5-4', 'cardiac-rhythms', 'What is sinus arrhythmia?', 'Heart rate rising in inspiration and falling in expiration', ['A pathological rhythm in most tissues in the cell in the fed state', 'A fixed rate', 'Reverse of this'], { explanation: 'Normal, especially in the young.' }),
  mcq('lq9-5-5', 'cardiac-rhythms', 'What causes sinus arrhythmia?', 'Vagal activity changing with breathing', ['Sympathetic activity during the first step', 'Valve closure', 'Atrial stretch only'], { explanation: 'Parasympathetic outflow.' }),
  // ─── S6 Heart block ────────────────────────────────────────────────
  mcq('lq9-6-1', 'heart-block', 'What happens in first-degree heart block?', 'Every impulse passes but the PR interval is long', ['Some impulses fail in healthy people under normal conditions', 'No impulses pass', 'The QRS is wide'], { explanation: 'Rarely causes symptoms.' }),
  mcq('lq9-6-2', 'heart-block', 'What happens in second-degree block?', 'Some P waves are not followed by a QRS complex', ['All impulses pass', 'No impulses pass', 'The T wave is absent in the cell in the fed state'], { explanation: 'Slide 20.' }),
  mcq('lq9-6-3', 'heart-block', 'What is the Wenckebach pattern?', 'PR interval lengthening beat by beat until a beat is dropped', ['Constant PR with dropped beats in most cells in the liver in most tissues', 'No P waves', 'A wide QRS'], { explanation: 'Mobitz type I.' }),
  mcq('lq9-6-4', 'heart-block', 'What is Mobitz type II?', 'Constant PR interval with sudden dropped beats', ['Progressive PR lengthening under normal conditions', 'No beats pass', 'A fast rhythm'], { explanation: 'More dangerous.' }),
  mcq('lq9-6-5', 'heart-block', 'What happens in third-degree (complete) block?', 'No impulses pass; atria and ventricles beat independently', ['Slow but all pass in the fed state at the same time in healthy people', 'Some pass', 'Only atria stop'], { explanation: 'Ventricles at about 30–40/min.' }),
  mcq('lq9-6-6', 'heart-block', 'What is a Stokes–Adams attack?', 'Fainting due to inadequate brain flow in complete block', ['A seizure', 'A heart attack in the liver in most tissues in the cell', 'A stroke'], { explanation: 'Slide 20.' }),
  mcq('lq9-6-7', 'heart-block', 'How is complete heart block usually treated?', 'An artificial pacemaker', ['Antibiotics', 'Diuretics', 'Anticoagulants only as part of the pathway'], { explanation: 'Slide text.' }),
  // ─── S7 Limb leads and Einthoven’s triangle ────────────────────────
  mcq('lq9-7-1', 'limb-leads', 'What does Einthoven’s law state?', 'Lead II equals lead I plus lead III', ['Lead I equals lead II plus III at the same time', 'Lead III equals lead I plus II', 'All leads are equal'], { explanation: 'The triangle is a closed loop.' }),
  mcq('lq9-7-2', 'limb-leads', 'Which electrode is the ground?', 'The right leg', ['The left arm', 'The left leg', 'V1'], { explanation: 'Slide text.' }),
  mcq('lq9-7-3', 'limb-leads', 'In which plane do the limb leads view the heart?', 'The frontal (vertical) plane', ['The horizontal plane', 'The sagittal plane', 'The coronal oblique only during the first step'], { explanation: 'Six directions.' }),
  mcq('lq9-7-4', 'limb-leads', 'In which plane do the chest leads view the heart?', 'The horizontal plane', ['The frontal plane', 'The vertical plane in healthy people', 'The sagittal plane'], { explanation: 'Right to left.' }),
  mcq('lq9-7-5', 'limb-leads', 'What does left ventricular hypertrophy do to the axis?', 'Swings it left', ['Swings it right', 'No change', 'Abolishes it'], { explanation: 'Right hypertrophy swings it right.' }),
  mcq('lq9-7-6', 'limb-leads', 'What is the normal mean electrical axis?', 'About −30° to +90°', ['About +120° to +180°', 'About −90° to −120°', 'About 0° only'], { explanation: 'Slide 17.' }),
  // ─── S8 AP to ECG, ectopic beats and electrolytes ──────────────────
  mcq('lq9-8-1', 'ap-to-ecg', 'When does the electrode detect current?', 'When some cells are depolarised and others are not', ['When all cells are at rest in the cell in the fed state', 'When all are depolarised', 'Always'], { explanation: 'Otherwise the trace is flat.' }),
  mcq('lq9-8-2', 'ap-to-ecg', 'What does an atrial ectopic beat look like?', 'An early, abnormally shaped P wave', ['A wide QRS with no P wave in most cells', 'A flat line', 'A tall T wave'], { explanation: 'Slide 19.' }),
  mcq('lq9-8-3', 'ap-to-ecg', 'What does a ventricular ectopic beat look like?', 'An early, wide, bizarre QRS with no P wave', ['An early small P wave under normal conditions', 'A long PR', 'A flat ST'], { explanation: 'Followed by a compensatory pause.' }),
  mcq('lq9-8-4', 'ap-to-ecg', 'What does high potassium do to the T wave?', 'Makes it tall and peaked', ['Flattens it in the fed state', 'Inverts it', 'No effect'], { explanation: 'Also widens the QRS.' }),
  mcq('lq9-8-5', 'ap-to-ecg', 'What does low potassium do to the T wave?', 'Flattens it, with prominent U waves', ['Makes it tall', 'No effect', 'Removes the QRS in the liver in most tissues'], { explanation: 'Slide 12.' }),
  mcq('lq9-8-6', 'ap-to-ecg', 'What is idioventricular rhythm?', 'Ventricles beating at their own slow rate when higher pacemakers fail', ['Atrial rhythm as part of the pathway during the first step in most cells', 'A fast rhythm', 'Sinus rhythm'], { explanation: 'About 15–40/min.' }),
  // ─── S9 Flutter and fibrillation ───────────────────────────────────
  mcq('lq9-9-1', 'flutter-fibrillation', 'What mechanism underlies flutter and fibrillation?', 'Re-entry (circus movement)', ['Failure of the SA node at the same time', 'Valve disease', 'Heart block'], { explanation: 'An impulse keeps circling.' }),
  mcq('lq9-9-2', 'flutter-fibrillation', 'What favours re-entry?', 'A long pathway, slow conduction or a short refractory period', ['A short pathway', 'Fast conduction', 'A long refractory period in most tissues in the cell in the fed state'], { explanation: 'E.g. a dilated heart.' }),
  mcq('lq9-9-3', 'flutter-fibrillation', 'What is atrial flutter?', 'A single large loop driving the atria very fast and regularly', ['Chaotic wavelets in the atria during the first step in most cells', 'A ventricular rhythm', 'Heart block'], { explanation: 'The AV node passes a fraction.' }),
  mcq('lq9-9-4', 'flutter-fibrillation', 'What is atrial fibrillation?', 'The atria quiver with many small wavelets, giving an irregular pulse', ['A regular fast rhythm', 'Complete block', 'Ventricular standstill in healthy people under normal conditions as part of the pathway'], { explanation: 'Slide 28.' }),
  mcq('lq9-9-5', 'flutter-fibrillation', 'Why can people live with atrial fibrillation?', 'The ventricles still pump', ['The atria still pump in the cell', 'The AV node stops it', 'It has no effect'], { explanation: 'But clots may form in the atria.' }),
  mcq('lq9-9-6', 'flutter-fibrillation', 'What is ventricular fibrillation?', 'Cardiac arrest with no effective pumping', ['A harmless rhythm in most cells in the liver', 'Slow heart rate', 'A normal variant'], { explanation: 'The brain is damaged within minutes.' }),
  mcq('lq9-9-7', 'flutter-fibrillation', 'How is ventricular fibrillation treated?', 'Defibrillation to depolarise the whole heart at once', ['A pacemaker under normal conditions as part of the pathway', 'Antibiotics', 'Rest'], { explanation: 'Lets the SA node take over.' }),
];
