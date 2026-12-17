// Physiology → Special Senses: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Image formation ────────────────────────────────────────────
  mcq('lq2-1-1', 'refraction', 'What is refraction?', 'Bending of light on entering a medium of different speed', ['Reflection of light', 'Absorption of light in the majority of normal healthy adults at rest', 'Scattering'], { explanation: 'Slide 15.' }),
  mcq('lq2-1-2', 'refraction', 'Which structure does most of the bending?', 'The cornea, about 80%', ['The lens, about 80%', 'The vitreous, about 80%', 'The aqueous, about 80%'], { explanation: 'Biggest change in speed from air to cornea.' }),
  mcq('lq2-1-3', 'refraction', 'What does the lens contribute?', 'About 20%, adjustable', ['About 80%, fixed', 'About 50%', 'None in healthy adults'], { explanation: 'It is the adjustable part.' }),
  mcq('lq2-1-4', 'refraction', 'Why can we not see clearly underwater?', 'Water and cornea bend light similarly, so the cornea loses power', ['The lens flattens in the majority of normal healthy adults at rest', 'The pupil closes', 'The retina fails'], { explanation: 'Slide text.' }),
  mcq('lq2-1-5', 'refraction', 'What is the retinal image like?', 'Real, inverted, reversed and smaller', ['Virtual and upright', 'Real and upright during quiet breathing', 'Enlarged'], { explanation: 'The brain interprets it as upright.' }),
  mcq('lq2-1-6', 'refraction', 'Which is NOT a refractive medium of the eye?', 'The sclera', ['The cornea', 'The aqueous humour', 'The vitreous humour'], { explanation: 'The lens is the fourth.' }),
  // ─── S2 Accommodation ──────────────────────────────────────────────
  mcq('lq2-2-1', 'accommodation', 'What is accommodation?', 'Changing the lens’s power to focus at different distances', ['Changing pupil size', 'Moving the eyeball', 'Producing tears in the majority of normal healthy adults at rest'], { explanation: 'Slide 18.' }),
  mcq('lq2-2-2', 'accommodation', 'What is the lens like for distant vision?', 'Thin and weak, with ciliary muscle relaxed', ['Round and strong under normal resting conditions', 'Thin and strong', 'Round and weak'], { explanation: 'The ligaments are tight.' }),
  mcq('lq2-2-3', 'accommodation', 'What happens for near vision?', 'The ciliary muscle contracts, the ligaments slacken and the lens rounds', ['The muscle relaxes and the lens flattens', 'The ligaments tighten in the majority of normal healthy adults at rest at rest', 'The lens moves forward'], { explanation: 'Its power increases.' }),
  mcq('lq2-2-4', 'accommodation', 'What holds the lens flattened?', 'Tension in the suspensory ligaments (zonules)', ['The vitreous', 'The iris', 'The cornea in the majority of normal healthy adults at rest'], { explanation: 'The lens is naturally round.' }),
  mcq('lq2-2-5', 'accommodation', 'What makes up the near response?', 'Accommodation, convergence and pupil constriction', ['Accommodation, divergence and dilation in most cases', 'Convergence only', 'Pupil dilation only'], { explanation: 'Slides 22–23.' }),
  mcq('lq2-2-6', 'accommodation', 'What is presbyopia?', 'Age-related loss of accommodation', ['Short-sightedness', 'Long-sightedness from a short eyeball', 'Clouding of the lens'], { explanation: 'Corrected with reading glasses.' }),
  mcq('lq2-2-7', 'accommodation', 'What is the near point often taken to be?', 'About 25 cm', ['About 2.5 cm', 'About 2.5 m', 'About 250 cm'], { explanation: 'It moves further with age.' }),
  // ─── S3 Refractive errors ──────────────────────────────────────────
  mcq('lq2-3-1', 'refractive-errors', 'What is myopia?', 'Short-sightedness: focus falls in front of the retina', ['Long-sightedness', 'Uneven curvature in the majority of normal healthy adults at rest', 'Clouded lens'], { explanation: 'The eye is too long or too strong.' }),
  mcq('lq2-3-2', 'refractive-errors', 'How is myopia corrected?', 'Concave (diverging) lenses', ['Convex lenses', 'Cylindrical lenses', 'Bifocals during quiet breathing'], { explanation: 'They spread light out.' }),
  mcq('lq2-3-3', 'refractive-errors', 'What is hyperopia?', 'Long-sightedness: focus falls behind the retina', ['Short-sightedness under normal resting conditions', 'Astigmatism', 'Cataract'], { explanation: 'The eyeball is too short or the cornea too flat.' }),
  mcq('lq2-3-4', 'refractive-errors', 'How is hyperopia corrected?', 'Convex (converging) lenses', ['Concave lenses', 'Cylindrical lenses in adults', 'No correction'], { explanation: 'They add focusing power.' }),
  mcq('lq2-3-5', 'refractive-errors', 'What is astigmatism?', 'Uneven curvature of the cornea or lens', ['Too long an eyeball', 'Too short an eyeball', 'Cloudy lens under normal resting conditions'], { explanation: 'No single sharp focus forms.' }),
  mcq('lq2-3-6', 'refractive-errors', 'In a normal eye, where does distant light focus?', 'On the retina with the ciliary muscle relaxed', ['In front of the retina under normal resting conditions', 'Behind the retina', 'On the lens'], { explanation: 'Slide text.' }),
  mcq('lq2-3-7', 'refractive-errors', 'Why do young hyperopes strain?', 'They accommodate to compensate, which is tiring', ['They squint', 'They close their pupils under normal resting conditions', 'They blink more'], { explanation: 'Near objects become hard to see.' }),
  // ─── S4 Cataract ───────────────────────────────────────────────────
  mcq('lq2-4-1', 'refractive-errors', 'What is a cataract?', 'Clouding of the lens', ['Raised eye pressure', 'A retinal tear', 'Corneal scarring at rest'], { explanation: 'Crystallin proteins clump.' }),
  mcq('lq2-4-2', 'refractive-errors', 'Which proteins make the lens transparent?', 'Crystallins', ['Keratin at rest', 'Collagen', 'Rhodopsin'], { explanation: 'Highly ordered packing.' }),
  mcq('lq2-4-3', 'refractive-errors', 'What is the commonest cause of cataract?', 'Ageing', ['Glaucoma', 'Poor diet', 'Myopia'], { explanation: 'Also UV, trauma, diabetes and smoking.' }),
  mcq('lq2-4-4', 'refractive-errors', 'What symptoms does cataract cause?', 'Blurred dim vision, glare and faded colours', ['Tunnel vision', 'Double vision only under normal resting conditions', 'Flashing lights'], { explanation: 'Light is scattered.' }),
  mcq('lq2-4-5', 'refractive-errors', 'Why do glasses not fix cataract?', 'The problem is clouding, not focus', ['The eye is too long', 'The cornea is flat', 'The pupil is small in healthy adults'], { explanation: 'Slide text.' }),
  mcq('lq2-4-6', 'refractive-errors', 'What is the treatment?', 'Surgery replacing the lens with an artificial one', ['Eye drops only in the majority of normal healthy adults at rest', 'Glasses', 'Laser to the retina'], { explanation: 'Slide 31.' }),
];
