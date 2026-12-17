// Physiology → Special Senses: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Layers of the retina ───────────────────────────────────────
  mcq('lq3-1-1', 'retina-layers', 'How thick is the retina?', '100–200 µm', ['1–2 mm', '10–20 µm at rest', '1–2 cm'], { explanation: 'It is part of the brain.' }),
  mcq('lq3-1-2', 'retina-layers', 'How many kinds of nerve cell does it have?', 'Five', ['Two', 'Three', 'Eight'], { explanation: 'Photoreceptors, bipolar, horizontal, amacrine and ganglion.' }),
  mcq('lq3-1-3', 'retina-layers', 'Where do the photoreceptors lie?', 'At the back, against the pigment epithelium', ['Nearest the vitreous', 'In the middle', 'In the optic nerve under normal resting conditions'], { explanation: 'Light crosses other layers first.' }),
  mcq('lq3-1-4', 'retina-layers', 'Which cells form the optic nerve?', 'Ganglion cell axons', ['Bipolar cell axons at rest', 'Rod axons', 'Amacrine axons'], { explanation: 'They run to the optic disc.' }),
  mcq('lq3-1-5', 'retina-layers', 'What does the pigment epithelium do?', 'Absorbs stray light and looks after the receptors', ['Detects light', 'Makes tears in the majority of normal healthy adults at rest', 'Forms the optic nerve'], { explanation: 'Slide text.' }),
  mcq('lq3-1-6', 'retina-layers', 'What is special at the fovea?', 'Cells in front are pushed aside and there are no vessels, so cones are reached directly', ['It has only rods', 'It is thickest', 'It is the blind spot in the majority of normal healthy adults at rest during quiet breathing'], { explanation: 'Why vision is sharp.' }),
  order('lq3-1-7', 'retina-layers', 'Put the path of the visual signal in order.', ['Photoreceptor', 'Bipolar cell', 'Ganglion cell', 'Optic nerve'], { explanation: 'The signal flows opposite to the light.' }),
  // ─── S2 Rods and cones ─────────────────────────────────────────────
  mcq('lq3-2-1', 'rods-cones', 'Which photoreceptor works in dim light?', 'Rods', ['Cones', 'Ganglion cells', 'Horizontal cells'], { explanation: 'They respond to single photons.' }),
  mcq('lq3-2-2', 'rods-cones', 'Why can rods not distinguish colours?', 'All contain the same pigment, rhodopsin', ['They have no pigment during quiet breathing', 'They have three pigments', 'They are in the fovea'], { explanation: 'The world looks grey at night.' }),
  mcq('lq3-2-3', 'rods-cones', 'What proportion of receptors are rods?', 'About 95%', ['About 5%', 'About 50%', 'About 20%'], { explanation: 'Of about 150 million.' }),
  mcq('lq3-2-4', 'rods-cones', 'Where are cones concentrated?', 'The fovea', ['The periphery', 'The optic disc', 'The ora serrata'], { explanation: 'They give sharp, detailed vision.' }),
  mcq('lq3-2-5', 'rods-cones', 'How many kinds of cone are there?', 'Three', ['One', 'Two at rest', 'Five'], { explanation: 'Each prefers a part of the spectrum.' }),
  mcq('lq3-2-6', 'rods-cones', 'What is 11-cis retinal made from?', 'Vitamin A', ['Vitamin C', 'Vitamin D', 'Vitamin K'], { explanation: 'It absorbs light.' }),
  mcq('lq3-2-7', 'rods-cones', 'What decides which wavelengths a pigment absorbs best?', 'The opsin protein', ['The retinal', 'The membrane', 'The cell size at rest'], { explanation: 'Slide text.' }),
  mcq('lq3-2-8', 'rods-cones', 'Why is a faint star easier to see slightly to one side?', 'Rods are concentrated away from the centre', ['Cones are in the periphery in healthy adults', 'The fovea is blind', 'The lens focuses better'], { explanation: 'Slide text.' }),
  // ─── S3 In the dark ────────────────────────────────────────────────
  mcq('lq3-3-1', 'phototransduction', 'When are photoreceptors most active?', 'In the dark', ['In the light', 'In dim light only', 'Only on the fovea'], { explanation: 'Light switches them off.' }),
  mcq('lq3-3-2', 'phototransduction', 'What holds the outer segment channels open?', 'Cyclic GMP', ['Cyclic AMP', 'Calcium', 'ATP'], { explanation: 'Cyclic nucleotide-gated channels.' }),
  mcq('lq3-3-3', 'phototransduction', 'What is the dark current?', 'Continuous inflow of sodium and calcium in the outer segment', ['Outflow of sodium', 'Inflow of chloride in the majority of normal healthy adults at rest', 'A nerve impulse'], { explanation: 'Potassium leaves through the inner segment.' }),
  mcq('lq3-3-4', 'phototransduction', 'What is the membrane potential in the dark?', 'About −30 mV', ['About −70 mV', 'About −90 mV', 'About 0 mV'], { explanation: 'Partly depolarised.' }),
  mcq('lq3-3-5', 'phototransduction', 'What does the photoreceptor release in the dark?', 'Glutamate continuously', ['Nothing', 'Dopamine', 'GABA during quiet breathing'], { explanation: 'Darkness is signalled by a stream of glutamate.' }),
  // ─── S4 In the light ───────────────────────────────────────────────
  mcq('lq3-4-1', 'phototransduction', 'What does a photon do to 11-cis retinal?', 'Converts it to all-trans retinal', ['Destroys it during quiet breathing', 'Makes it 13-cis', 'Binds it to calcium'], { explanation: 'It changes shape.' }),
  mcq('lq3-4-2', 'phototransduction', 'What is the active form of rhodopsin?', 'Metarhodopsin II', ['Bathorhodopsin', 'Opsin in most cases', 'Scotopsin'], { explanation: 'It activates transducin.' }),
  mcq('lq3-4-3', 'phototransduction', 'What does transducin activate?', 'Phosphodiesterase', ['Guanylyl cyclase', 'Adenylyl cyclase', 'Arrestin in adults'], { explanation: 'It breaks down cyclic GMP.' }),
  mcq('lq3-4-4', 'phototransduction', 'What happens to cyclic GMP in light?', 'It falls, so the channels close', ['It rises under normal resting conditions', 'It is unchanged', 'It opens channels'], { explanation: 'Sodium and calcium stop entering.' }),
  mcq('lq3-4-5', 'phototransduction', 'What happens to the membrane potential in light?', 'It hyperpolarises toward −90 mV', ['It depolarises', 'It stays at −30 mV in most cases', 'It reaches 0 mV'], { explanation: 'The cell becomes more negative.' }),
  mcq('lq3-4-6', 'phototransduction', 'What happens to glutamate release in light?', 'It decreases', ['It increases', 'It stops permanently', 'It is unchanged'], { explanation: 'Light is signalled by a fall in transmitter.' }),
  mcq('lq3-4-7', 'phototransduction', 'Which cone is most sensitive to long wavelengths?', 'The red cone', ['The blue cone', 'The green cone', 'The rod'], { explanation: 'Each has a different opsin.' }),
  // ─── S5 Recovery ───────────────────────────────────────────────────
  mcq('lq3-5-1', 'photopigment-recovery', 'What is bleaching?', 'Release of all-trans retinal from opsin so the pigment cannot absorb light', ['Darkening of the pigment', 'Binding of retinal', 'Production of rhodopsin in the majority of normal healthy adults at rest at rest'], { explanation: 'It is slowly reversed.' }),
  mcq('lq3-5-2', 'photopigment-recovery', 'Where is all-trans retinol turned back into 11-cis retinal?', 'In the pigment epithelium', ['In the lens in healthy adults', 'In the cornea', 'In the ganglion cells'], { explanation: 'It then returns to the photoreceptor.' }),
  mcq('lq3-5-3', 'photopigment-recovery', 'Does pigment regeneration need light?', 'No, it happens in the dark', ['Yes, bright light', 'Yes, dim light in most cases', 'Only at the fovea'], { explanation: 'Sensitivity recovers in the dark.' }),
  mcq('lq3-5-4', 'photopigment-recovery', 'What triggers electrical recovery?', 'A fall in intracellular calcium', ['A rise in sodium', 'A rise in calcium', 'A fall in potassium in most cases'], { explanation: 'Calcium keeps being pumped out.' }),
  mcq('lq3-5-5', 'photopigment-recovery', 'What do guanylyl cyclase-activating proteins do?', 'Switch on cyclic GMP production', ['Break down cyclic GMP in most cases', 'Close channels', 'Bind arrestin'], { explanation: 'Freed of calcium.' }),
  mcq('lq3-5-6', 'photopigment-recovery', 'What does arrestin do?', 'Binds and switches off activated rhodopsin', ['Activates transducin', 'Makes retinal under normal resting conditions', 'Opens channels'], { explanation: 'After rhodopsin kinase marks it.' }),
];
