// Physiology → Cardiovascular Physiology: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/cardiovascular-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 The arterial pulse ─────────────────────────────────────────
  mcq('lq2-1-1', 'arterial-pulse', 'What do we feel as the pulse?', 'A pressure wave expanding the arterial walls', ['The blood ejected in that beat arriving during the first step', 'The valves closing', 'The heart muscle contracting'], { explanation: 'It is independent of the blood’s velocity.' }),
  mcq('lq2-1-2', 'arterial-pulse', 'Why is the pulse felt at the wrist soon after the heartbeat?', 'The pressure wave travels much faster than the blood', ['Blood travels at the speed of sound in healthy people', 'The wrist is close to the heart', 'The arteries contract'], { explanation: 'Slide 24.' }),
  mcq('lq2-1-3', 'arterial-pulse', 'Why does the wave travel faster in older people?', 'Their arteries are stiffer', ['Their heart is stronger in the cell', 'Their blood is thicker', 'Their veins are wider'], { explanation: 'Stiff vessels conduct the wave faster.' }),
  mcq('lq2-1-4', 'arterial-pulse', 'Which is NOT one of the pulse’s characteristics listed?', 'Colour', ['Rate', 'Volume', 'Character'], { explanation: 'Rate, volume, strength, character and location.' }),
  mcq('lq2-1-5', 'arterial-pulse', 'What does the volume of the pulse reflect?', 'Stroke volume and pulse pressure', ['Heart rate only in most cells in the liver', 'Blood viscosity', 'Venous return'], { explanation: 'How much the artery expands.' }),
  mcq('lq2-1-6', 'arterial-pulse', 'What can alter the character of the pulse?', 'Valve disease', ['Hair colour', 'Skin colour', 'Gastric acid under normal conditions'], { explanation: 'The shape of the wave changes.' }),
  tf({ id: 'lq2-1-7', conceptId: 'arterial-pulse', statement: 'The pulse wave speeds up as it moves from the aorta to the smaller arteries.', answer: true, explanation: 'Slide 24.' }),
  // ─── S2 The jugular venous pulse ───────────────────────────────────
  mcq('lq2-2-1', 'jvp-waves', 'Why do atrial pressure changes show in the neck veins?', 'The jugular veins connect to the right atrium with no valves', ['The jugular veins are arteries in the fed state at the same time', 'The neck has a pump', 'The vagus transmits them'], { explanation: 'Slide 26.' }),
  mcq('lq2-2-2', 'jvp-waves', 'How is the JVP examined?', 'It is seen, not felt', ['It is felt like the arterial pulse', 'It is heard', 'It is measured by ECG only'], { explanation: 'A flickering pulsation.' }),
  mcq('lq2-2-3', 'jvp-waves', 'What happens to the level of the JVP in inspiration?', 'It falls', ['It rises', 'It stays the same', 'It disappears'], { explanation: 'Blood is drawn into the heart.' }),
  mcq('lq2-2-4', 'jvp-waves', 'What causes the a wave?', 'Atrial contraction', ['Ventricular contraction', 'Atrial filling', 'Opening of the tricuspid valve'], { explanation: 'Blood is pushed back into the veins.' }),
  mcq('lq2-2-5', 'jvp-waves', 'What causes the c wave?', 'The tricuspid valve bulging into the atrium at the start of ventricular systole', ['Atrial contraction in the liver in most tissues in the cell in the fed state', 'Atrial filling at the same time in healthy people under normal conditions as part of the pathway', 'Valve opening'], { explanation: 'Slide 27.' }),
  mcq('lq2-2-6', 'jvp-waves', 'What causes the v wave?', 'Atrial filling while the tricuspid valve is closed', ['Atrial contraction', 'Ventricular emptying as part of the pathway during the first step', 'Valve opening'], { explanation: 'During ventricular systole.' }),
  mcq('lq2-2-7', 'jvp-waves', 'What causes the y descent?', 'The tricuspid valve opening and blood flowing into the ventricle', ['Atrial relaxation', 'The valve closing', 'Atrial contraction at the same time in healthy people under normal conditions'], { explanation: 'Pressure falls again.' }),
  mcq('lq2-2-8', 'jvp-waves', 'What causes the x descent?', 'Atrial relaxation after contraction', ['Valve opening', 'Atrial filling', 'Ventricular contraction in most tissues'], { explanation: 'Pressure falls.' }),
  order('lq2-2-9', 'jvp-waves', 'Put the JVP waves in the order they occur.', ['a wave', 'c wave', 'v wave', 'y descent'], { explanation: 'Slide 27.' }),
  // ─── S3 The JVP in disease ─────────────────────────────────────────
  mcq('lq2-3-1', 'jvp-clinical', 'At what angle is the JVP examined?', 'The patient reclining at about 45°', ['Lying flat', 'Standing', 'Sitting at 90° always during the first step'], { explanation: 'Height measured from the sternal angle.' }),
  mcq('lq2-3-2', 'jvp-clinical', 'What does tricuspid incompetence produce?', 'Large waves during systole', ['Cannon a waves in healthy people', 'A low JVP', 'No waves'], { explanation: 'Blood is pushed back into the atrium.' }),
  mcq('lq2-3-3', 'jvp-clinical', 'What are cannon waves?', 'Very large a waves from atrial contraction against a shut tricuspid valve', ['Large v waves in systole in the cell in the fed state at the same time in healthy people', 'Small x descents', 'Absent waves'], { explanation: 'Seen in complete heart block.' }),
  mcq('lq2-3-4', 'jvp-clinical', 'What does a raised JVP in heart failure indicate?', 'Congestion in the venous system', ['A low cardiac output only in most cells', 'A normal finding', 'Low blood volume'], { explanation: 'The right heart cannot cope with the return.' }),
  mcq('lq2-3-5', 'jvp-clinical', 'Why do cannon waves occur in complete heart block?', 'Atria and ventricles beat independently', ['The valve is narrowed under normal conditions', 'The atria are absent', 'The SA node is fast'], { explanation: 'Sometimes the atrium contracts against a closed valve.' }),
  // ─── S4 Heart sounds ───────────────────────────────────────────────
  mcq('lq2-4-1', 'heart-sounds', 'What causes the first heart sound?', 'Closure of the mitral and tricuspid valves', ['Closure of the aortic and pulmonary valves', 'Rapid filling', 'Atrial contraction'], { explanation: 'At the start of ventricular systole.' }),
  mcq('lq2-4-2', 'heart-sounds', 'What causes the second heart sound?', 'Closure of the aortic and pulmonary valves', ['Closure of the mitral valve in the fed state', 'Rapid filling', 'Atrial contraction'], { explanation: 'At the start of diastole.' }),
  mcq('lq2-4-3', 'heart-sounds', 'When is S1 soft?', 'When the heart beats slowly', ['When the heart beats fast in the liver', 'When pressure is high', 'During inspiration'], { explanation: 'The valves float nearly closed before systole.' }),
  mcq('lq2-4-4', 'heart-sounds', 'When is S2 loud?', 'When aortic or pulmonary pressure is high', ['When the heart is slow as part of the pathway', 'During expiration only', 'When valves are open'], { explanation: 'Valves snap shut more forcefully.' }),
  mcq('lq2-4-5', 'heart-sounds', 'What is physiological splitting of S2?', 'Aortic valve closing before pulmonary in inspiration', ['Pulmonary before aortic in expiration at the same time', 'Two sounds in expiration', 'A murmur'], { explanation: 'Normal finding.' }),
  mcq('lq2-4-6', 'heart-sounds', 'What causes S3 and S4?', 'Blood rushing into the ventricles during filling', ['Valve closure', 'Atrial relaxation in most tissues in the cell in the fed state', 'Valve opening'], { explanation: 'Heard in diastole.' }),
  mcq('lq2-4-7', 'heart-sounds', 'How long does S1 last?', 'About 0.15 s', ['About 0.12 s', 'About 1 s', 'About 0.5 s'], { explanation: 'S2 lasts about 0.12 s.' }),
  tf({ id: 'lq2-4-8', conceptId: 'heart-sounds', statement: 'S2 is shorter and sharper than S1.', answer: true, explanation: 'Slide 33.' }),
  // ─── S5 Murmurs and bruits ─────────────────────────────────────────
  mcq('lq2-5-1', 'murmurs', 'What causes a murmur?', 'Turbulent flow', ['Laminar flow during the first step', 'Slow flow', 'Low pressure'], { explanation: 'Laminar flow is silent.' }),
  mcq('lq2-5-2', 'murmurs', 'What is a bruit?', 'A sound from turbulent flow in a blood vessel', ['A sound from the valves', 'A third heart sound', 'A venous hum in the heart in healthy people under normal conditions'], { explanation: 'In the heart it is a murmur.' }),
  mcq('lq2-5-3', 'murmurs', 'Which causes turbulence?', 'A narrowed valve', ['Wide vessels', 'Slow flow', 'Low viscosity only'], { explanation: 'Also fast flow and backflow.' }),
  mcq('lq2-5-4', 'murmurs', 'What is the murmur of aortic stenosis?', 'Systolic', ['Diastolic', 'Continuous', 'Absent'], { explanation: 'The valve is open in systole.' }),
  mcq('lq2-5-5', 'murmurs', 'What is the murmur of aortic incompetence?', 'Diastolic', ['Systolic', 'Continuous', 'Absent'], { explanation: 'Blood leaks back in diastole.' }),
  mcq('lq2-5-6', 'murmurs', 'What is the murmur of mitral stenosis?', 'Diastolic', ['Systolic', 'Continuous', 'Absent'], { explanation: 'The mitral valve is open in diastole.' }),
  mcq('lq2-5-7', 'murmurs', 'What is the murmur of mitral incompetence?', 'Systolic', ['Diastolic', 'Continuous', 'Absent'], { explanation: 'Blood is pushed back in systole.' }),
  mcq('lq2-5-8', 'murmurs', 'Why does anaemia cause a flow murmur?', 'Thinner blood flows faster', ['Thicker blood flows slower', 'The valves narrow', 'The heart is larger'], { explanation: 'Low viscosity.' }),
  mcq('lq2-5-9', 'murmurs', 'Which is a non-valvular cause of murmurs or bruits?', 'A patent ductus arteriosus', ['A normal pulmonary valve in the cell', 'A healthy aorta', 'A normal septum'], { explanation: 'Also aneurysm, AV fistula, goitre and VSD.' }),
  mcq('lq2-5-10', 'murmurs', 'Why does goitre cause a bruit?', 'The gland has an increased blood supply', ['It compresses the heart in most cells in the liver', 'It narrows the aorta', 'It affects viscosity'], { explanation: 'High flow.' }),
  // ─── S6 The pulse in different situations ──────────────────────────
  mcq('lq2-6-1', 'pulse-abnormalities', 'What pulse is found in aortic incompetence?', 'A collapsing (water-hammer) pulse', ['A small slow-rising pulse under normal conditions', 'Pulsus alternans', 'An absent pulse'], { explanation: 'Fills hard then empties suddenly.' }),
  mcq('lq2-6-2', 'pulse-abnormalities', 'What pulse is found in aortic stenosis?', 'Slow-rising and small', ['Collapsing in the fed state', 'Bounding', 'Absent'], { explanation: 'Blood squeezes out slowly.' }),
  mcq('lq2-6-3', 'pulse-abnormalities', 'What can a failing left ventricle produce?', 'Alternating stronger and weaker beats', ['A constant strong pulse in the liver in most tissues', 'An absent pulse', 'A collapsing pulse'], { explanation: 'Pulsus alternans.' }),
  mcq('lq2-6-4', 'pulse-abnormalities', 'What happens to the pulse in tamponade on inspiration?', 'It weakens markedly', ['It strengthens', 'It disappears permanently', 'It becomes collapsing'], { explanation: 'Pulsus paradoxus.' }),
  mcq('lq2-6-5', 'pulse-abnormalities', 'What is the pulse deficit?', 'The gap between the apex count and the radial count', ['The difference between arms', 'The difference between systolic and diastolic', 'The delay of the wave'], { explanation: 'Seen in atrial fibrillation.' }),
  mcq('lq2-6-6', 'pulse-abnormalities', 'What can comparing arm and leg pulses reveal?', 'Coarctation of the aorta', ['Aortic stenosis at the same time', 'Tamponade', 'Mitral stenosis'], { explanation: 'A narrowing.' }),
  mcq('lq2-6-7', 'pulse-abnormalities', 'What is the speed of the pressure wave in the aorta?', 'About 3–5 m/s', ['About 15–35 m/s', 'About 0.5 m/s', 'About 100 m/s'], { explanation: 'Faster in small arteries.' }),
  mcq('lq2-6-8', 'pulse-abnormalities', 'What is a normal adult resting heart rate?', '60–100 per minute', ['40–60 per minute', '100–140 per minute', '20–40 per minute'], { explanation: 'Above 100 is tachycardia.' }),
  tf({ id: 'lq2-6-9', conceptId: 'pulse-abnormalities', statement: 'The pressure wave moves far faster than the blood itself.', answer: true, explanation: 'Blood moves under 1 m/s.' }),
];
