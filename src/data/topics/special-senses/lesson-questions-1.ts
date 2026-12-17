// Physiology → Special Senses: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/special-senses/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 The eye and light ──────────────────────────────────────────
  mcq('lq1-1-1', 'eye-coats', 'What range of wavelengths does the human eye detect?', 'About 400–700 nm', ['About 100–400 nm', 'About 700–1100 nm', 'About 40–70 nm'], { explanation: 'Violet to red.' }),
  mcq('lq1-1-2', 'eye-coats', 'About how wide is the eyeball?', 'About 24 mm', ['About 2.4 mm', 'About 240 mm', 'About 4 mm'], { explanation: 'Nearly spherical.' }),
  mcq('lq1-1-3', 'eye-coats', 'How many layers does the eye wall have?', 'Three', ['Two', 'Four at rest', 'Five'], { explanation: 'Sclera, choroid and retina.' }),
  mcq('lq1-1-4', 'eye-coats', 'What is the eye’s job?', 'Catch light, bend it to form an image and turn it into signals', ['Only bend light', 'Only make tears', 'Store light in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide text.' }),
  mcq('lq1-1-5', 'eye-coats', 'Which wavelength is seen as violet?', 'About 400 nm', ['About 700 nm', 'About 550 nm', 'About 1000 nm'], { explanation: 'Red is about 700 nm.' }),
  // ─── S2 The three coats ────────────────────────────────────────────
  mcq('lq1-2-1', 'eye-coats', 'What is the sclera?', 'The tough white outer coat', ['The middle vascular coat', 'The inner light-sensitive coat', 'The iris'], { explanation: 'It protects the eye and keeps its shape.' }),
  mcq('lq1-2-2', 'eye-coats', 'What is the cornea?', 'The clear front part of the outer coat', ['The coloured ring during quiet breathing', 'The lens', 'The retina'], { explanation: 'It does most of the focusing.' }),
  mcq('lq1-2-3', 'eye-coats', 'What does the choroid do?', 'Carries blood and absorbs stray light with melanin', ['Detects light', 'Makes tears in the majority of normal healthy adults at rest', 'Focuses light'], { explanation: 'Like the black inside of a camera.' }),
  mcq('lq1-2-4', 'eye-coats', 'What does the ciliary body do?', 'Holds the lens by ligaments and changes its shape', ['Makes tears', 'Detects light', 'Colours the eye in the majority of normal healthy adults at rest'], { explanation: 'Part of the middle coat.' }),
  mcq('lq1-2-5', 'eye-coats', 'What does the iris do?', 'Adjusts the size of the pupil', ['Focuses light in healthy adults', 'Makes humour', 'Detects light'], { explanation: 'It is the coloured ring.' }),
  mcq('lq1-2-6', 'eye-coats', 'What is the optic disc?', 'The blind spot where nerve fibres leave the eye', ['The fovea', 'The macula in the majority of normal healthy adults at rest', 'The pupil'], { explanation: 'No receptors there.' }),
  mcq('lq1-2-7', 'eye-coats', 'What is the fovea?', 'A pit packed with cones where vision is sharpest', ['The blind spot', 'The iris', 'The lens in the majority of normal healthy adults at rest'], { explanation: 'At the centre of the macula lutea.' }),
  // ─── S3 Cavities, lens and tears ───────────────────────────────────
  mcq('lq1-3-1', 'eye-cavities', 'What fills the cavity behind the lens?', 'Vitreous humour', ['Aqueous humour at rest', 'Tears', 'Blood'], { explanation: 'A clear jelly.' }),
  mcq('lq1-3-2', 'eye-cavities', 'What fills the cavity in front of the lens?', 'Aqueous humour', ['Vitreous humour', 'Tears', 'Plasma'], { explanation: 'A watery fluid.' }),
  mcq('lq1-3-3', 'eye-cavities', 'What separates the anterior and posterior chambers?', 'The iris', ['The lens', 'The cornea', 'The retina'], { explanation: 'Anterior is cornea to iris.' }),
  mcq('lq1-3-4', 'eye-cavities', 'What does the lens add?', 'Adjustable focusing power', ['Fixed power', 'Colour during quiet breathing', 'Protection'], { explanation: 'The cornea’s power is fixed.' }),
  mcq('lq1-3-5', 'eye-cavities', 'What is the conjunctiva?', 'A thin transparent membrane over the eye and inside the lids', ['A muscle', 'A gland', 'A nerve in the majority of normal healthy adults at rest at rest'], { explanation: 'It adds mucus to tears.' }),
  mcq('lq1-3-6', 'eye-cavities', 'Which gland makes tears?', 'The lacrimal gland', ['The thyroid', 'The ciliary body', 'The salivary gland'], { explanation: 'Under parasympathetic control.' }),
  mcq('lq1-3-7', 'eye-cavities', 'Why does crying make the nose run?', 'Tears drain through the nasolacrimal duct into the nose', ['Tears are made in the nose under normal resting conditions', 'The sinuses fill', 'The eyes leak'], { explanation: 'Slide 9.' }),
  // ─── S4 Aqueous humour and glaucoma ────────────────────────────────
  mcq('lq1-4-1', 'aqueous-humour', 'Why do the cornea and lens lack blood vessels?', 'Vessels would block light', ['They are too thin', 'They have no cells', 'They are supplied by tears'], { explanation: 'The aqueous humour feeds them.' }),
  mcq('lq1-4-2', 'aqueous-humour', 'Where is aqueous humour secreted?', 'By the ciliary body into the posterior chamber', ['By the lens', 'By the cornea in the majority of normal healthy adults at rest', 'By the retina'], { explanation: 'Slide 11.' }),
  mcq('lq1-4-3', 'aqueous-humour', 'Where does aqueous humour drain?', 'Through the trabecular meshwork into the canal of Schlemm', ['Through the optic nerve', 'Through the lacrimal duct', 'Through the lens in the majority of normal healthy adults at rest'], { explanation: 'Then into veins.' }),
  mcq('lq1-4-4', 'aqueous-humour', 'What sets the intraocular pressure?', 'The balance between production and drainage of aqueous humour', ['The vitreous volume in the majority of normal healthy adults at rest', 'The blood pressure alone', 'The tear flow'], { explanation: 'Slide 12.' }),
  mcq('lq1-4-5', 'aqueous-humour', 'What is glaucoma?', 'Raised eye pressure from blocked drainage damaging the optic nerve', ['Clouding of the lens', 'A refractive error in the majority of normal healthy adults at rest', 'Retinal detachment'], { explanation: 'It can cause blindness.' }),
  mcq('lq1-4-6', 'aqueous-humour', 'How is vision lost in glaucoma?', 'From the edges inwards, often unnoticed', ['From the centre outwards', 'Suddenly all at once', 'In dim light only during quiet breathing'], { explanation: 'Early treatment prevents blindness.' }),
  mcq('lq1-4-7', 'aqueous-humour', 'What does the vitreous humour do?', 'Keeps the eyeball firm', ['Makes tears in most cases', 'Focuses light', 'Absorbs light'], { explanation: 'Slide 14.' }),
];
