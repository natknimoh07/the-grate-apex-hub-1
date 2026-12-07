// Special Senses → the lectures' own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in one of the three decks (1 = auditory and vestibular systems, 2 = chemical
// senses, 3 = visual system), resized (at most 960 px) into
// public/figures/special-senses/s<deck>-s<slide>-<image>.jpg. Slides that are only text and the colour-
// vision pencil pictures are left out. The four PDF study guides gave no pictures.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `special-senses-${n}`;
const DECK: Record<number, string> = { 1: 'Auditory and Vestibular Systems', 2: 'Chemical Senses', 3: 'Visual System' };

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/special-senses/s${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${DECK[deck]} (Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const SENSES_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Cavities, lens and tears': [
      pic(3, 10, 'image1', 680, 465, 'The eye cut open, with its chambers and parts labelled.',
        'Find the three coats (sclera, choroid, retina), the cornea at the front, the iris and pupil, the lens held by the suspensory ligament, the ciliary body, and the two cavities: the aqueous-filled anterior cavity (anterior and posterior chambers) in front of the lens and the vitreous chamber behind it. At the back are the fovea centralis, the optic disc (blind spot) and the optic nerve.'),
    ],
    'Aqueous humour and glaucoma': [
      pic(3, 13, 'image2', 219, 316, 'The route of the aqueous humour.',
        'The ciliary body makes the aqueous humour in the posterior chamber, behind the iris. It flows through the pupil into the anterior chamber and drains through the canal of Schlemm at the angle between the cornea and iris. If this drainage is blocked, the pressure in the eye rises: glaucoma.'),
    ],
  },
  [lesson(2)]: {
    'Image formation': [
      pic(3, 17, 'image3', 480, 322, 'Light from an object focused on the retina.',
        'Rays from the object are bent (refracted) mainly by the cornea and then by the lens so that they meet at a point on the retina. The image formed there is inverted and reversed, and the brain turns it the right way up.'),
    ],
    'Accommodation': [
      pic(3, 20, 'image4', 550, 351, 'The lens, ciliary muscle and suspensory ligaments.',
        'Top: ciliary muscle relaxed, so the suspensory ligaments are taut and pull the lens thin, for distant objects. Bottom: ciliary muscle contracted, so the ligaments slacken and the lens becomes thicker (rounder) for near objects.'),
      pic(3, 21, 'image5', 560, 330, 'Accommodation for a near target and a far target.',
        'For a near target the lens is thick and the near object is in focus; for a far target the lens is thin and the far object is in focus. The blue line shows rays from the near target and the orange from the far.'),
    ],
    'Refractive errors': [
      pic(3, 26, 'image6', 500, 538, 'A normal eye, myopia and hypermetropia, with their corrections.',
        'In myopia (short-sightedness) light is focused in front of the retina and a concave lens corrects it. In hypermetropia (long-sightedness) light is focused behind the retina and a convex lens corrects it.'),
      pic(3, 28, 'image7', 350, 197, 'An eye with astigmatism.',
        'The parallel rays do not come together at one focal point, because the cornea or lens is curved more in one direction than in the other.'),
      pic(3, 29, 'image8', 350, 229, 'Astigmatism corrected by a cylindrical lens.',
        'A sphero-cylinder lens in front of the eye bends the rays more in one direction than in the other, so they meet on the retina and the image is clear.'),
    ],
    'Cataract': [
      pic(3, 32, 'image9', 316, 139, 'A normal eye and an eye with cataract.',
        'In cataract the lens becomes cloudy, so the pupil looks grey or white instead of black and less light reaches the retina.'),
      pic(3, 33, 'image10', 518, 391, 'Vision with and without cataract.',
        'Top: a clear scene and the same scene blurred, as seen through a cataract. Bottom: with a clear lens the rays converge to a sharp focus; with a cloudy lens the light is scattered.'),
    ],
  },
  [lesson(3)]: {
    'Layers of the retina': [
      pic(3, 38, 'image11', 504, 360, 'The layers of the retina in a section and in a diagram.',
        'Light comes in from the bottom and must pass through the layers before it reaches the photoreceptors at the back, next to the pigment epithelium and the choroid. From the back to the front: the photoreceptor outer and inner segments, the outer nuclear layer, the outer plexiform layer, the inner nuclear layer (bipolar, horizontal and amacrine cells), the inner plexiform layer, the ganglion cell layer and the optic fibre layer.'),
      pic(3, 42, 'image13', 800, 704, 'The cells of the retina.',
        'The receptor cells (rods and cones) lie next to the pigmented epithelium. They connect to bipolar neurons, which connect to ganglion cells whose axons form the nerve fibres and leave as the optic nerve. Horizontal and amacrine cells connect the layer sideways.'),
    ],
    'Rods and cones': [
      pic(3, 46, 'image14', 512, 344, 'A rod and a cone compared.',
        'Both have an outer segment (rods: flat discs; cones: folded membrane), an inner segment with mitochondria, a nucleus and a synaptic ending. The rod’s outer segment is long and cylindrical, the cone’s is shorter and tapers.'),
    ],
    'In the dark': [
      pic(3, 50, 'image15', 419, 563, 'The current of a photoreceptor in the dark.',
        'In the dark, cGMP-gated channels in the outer segment are open, so Na⁺ flows in (and K⁺ leaks out through channels in the inner segment). This steady “dark current” keeps the cell partly depolarised, so it releases transmitter constantly.'),
    ],
    'In the light': [
      pic(3, 53, 'image16', 492, 384, 'The cycle of rhodopsin.',
        'Light turns 11-cis retinal into all-trans retinal, and rhodopsin passes through bathorhodopsin, lumirhodopsin, metarhodopsin I and metarhodopsin II (the active form) before it breaks into opsin and all-trans retinal. The retinal is then converted back to 11-cis in a cycle and rejoins opsin.'),
      pic(3, 54, 'image17', 700, 534, 'The phototransduction cascade.',
        'A photon activates rhodopsin, which activates transducin; transducin activates phosphodiesterase (PDE), which breaks down cGMP. With less cGMP the cation channels close, so Na⁺ entry stops and the cell hyperpolarises.'),
      pic(3, 55, 'image18', 500, 665, 'A photoreceptor in the dark and in the light.',
        'In the dark (left) cGMP holds the channels open and sodium enters; in the light (right) cGMP falls and the channels close, so sodium entry stops.'),
    ],
    'Recovery': [
      pic(3, 62, 'image20', 400, 365, 'How the cell adapts as light falls on it.',
        'Light lowers the calcium inside the cell, which, through recoverin, guanylate cyclase activating protein (GCAP) and calmodulin, speeds up the shut-off of rhodopsin and the making of cGMP. This restores the channels and lets the cell adapt to the light.'),
    ],
  },
  [lesson(4)]: {
    'Processing in the retina': [
      pic(3, 66, 'image21', 534, 442, 'The wiring of the retina.',
        'Vertical flow: rod or cone → bipolar cell → ganglion cell. Horizontal flow: the horizontal cells and amacrine cells spread signals sideways between neighbouring cells, sharpening the contrast.'),
      pic(3, 67, 'image22', 606, 345, 'What the cells do in the dark and in the light.',
        'In the dark the rod is depolarised and releases transmitter; the bipolar cell is hyperpolarised and the ganglion cell fires no action potential. In the light the rod hyperpolarises and stops releasing transmitter; the bipolar cell is depolarised and the ganglion cell fires.'),
    ],
    'The optic pathway': [
      pic(3, 70, 'image23', 627, 764, 'The visual pathway from the eye to the cortex.',
        'The optic nerves meet at the optic chiasm, where the fibres from the nasal half of each retina cross. The optic tract then carries the signal from both eyes for one visual field to the lateral geniculate nucleus, and the optic radiations take it to the visual cortex.'),
    ],
    'Visual field defects': [
      pic(3, 73, 'image24', 793, 486, 'Where a lesion lies decides the field defect.',
        'Each row shows a lesion on the pathway and the field defect it causes in the left and right eyes: a lesion in front of the chiasm blinds one eye; one at the chiasm gives loss of both temporal fields; one behind the chiasm gives loss of the same half of the field in both eyes.'),
    ],
  },
  [lesson(5)]: {
    'Colour vision': [
      pic(3, 75, 'image25', 798, 600, 'The sensitivity of the cones and of the rods to colour.',
        'Each type of cone absorbs light most strongly at a different wavelength: about 419 nm (blue), 531 nm (green) and 559 nm (red). The rods peak at about 496 nm.'),
      pic(3, 81, 'image31', 400, 320, 'Tests for colour blindness.',
        'In these plates a person with normal colour vision sees the number, while a person who is colour blind may see a different number or none at all.'),
    ],
    'Dark and light adaptation': [
      pic(3, 84, 'image32', 600, 424, 'Dark adaptation: how the threshold falls in the dark.',
        'Over the first few minutes in the dark the cones become more sensitive (the red line); then, at the rod–cone break, at about 10 minutes, the rods take over and keep gaining sensitivity until, after about 30 minutes, the eye is most sensitive.'),
    ],
    'The pupil': [
      pic(3, 89, 'image33', 218, 231, 'Direct and consensual light reflexes.',
        'Light on one eye makes the pupil of that eye constrict (direct), and the pupil of the other eye constrict too (consensual).'),
      pic(3, 90, 'image34', 913, 960, 'The pathway of the pupillary light reflex.',
        'The light is carried by the optic nerve to the pretectal nucleus, which signals both Edinger–Westphal nuclei; the efferent fibres run in the oculomotor (third cranial) nerve to the ciliary ganglion and the constrictor muscle of the pupil, of both eyes.'),
      pic(3, 91, 'image35', 500, 453, 'The reflex arc in steps.',
        'Light → eye → optic nerve → optic chiasm → optic tract → pretectal nucleus → Edinger–Westphal nucleus → oculomotor nerve → ciliary ganglion → the pupil constrictor of the same eye (direct) and of the other eye (consensual).'),
    ],
    'Eye movements': [
      pic(3, 96, 'image36', 763, 429, 'Kinds of eye movement.',
        'Saccades are quick jumps from one point to another; pursuit is smooth following of a moving object; vergence turns the two eyes inwards for near objects; the vestibulo-ocular reflex keeps the eyes steady as the head moves.'),
      pic(3, 98, 'image37', 336, 213, 'The muscles that move the eye.',
        'Four rectus muscles (superior, inferior, medial and lateral) and two oblique muscles (superior and inferior) move each eye; the superior oblique passes through the trochlea. The rectus muscles arise from the annulus of Zinn.'),
      pic(3, 100, 'image38', 483, 250, 'The direction in which each muscle pulls.',
        'The lateral rectus turns the eye outwards and the medial rectus inwards; the superior and inferior recti move it up and down, and the oblique muscles help with the vertical and rotating movements.'),
    ],
  },
  [lesson(6)]: {
    'Three parts of the ear': [
      pic(1, 8, 'image1', 610, 529, 'The three parts of the ear.',
        'Outer ear (pinna and external auditory canal), up to the eardrum; middle ear (eardrum, ossicles and the tube to the throat); inner ear (the cochlea for hearing and the vestibule and semicircular canals for balance).'),
      pic(1, 9, 'image2', 960, 633, 'The middle ear in detail.',
        'The eardrum (tympanic membrane) is joined to the malleus, which passes the vibration to the incus and then to the stapes, whose base sits in the oval window. The tensor tympani and stapedius muscles attach to the ossicles, and the auditory (Eustachian) tube joins the cavity to the throat.'),
      pic(1, 10, 'image3', 960, 822, 'The tympanic cavity and the ossicles, labelled.',
        'The tympanic membrane faces the external acoustic meatus; behind it the malleus, incus and stapes lead to the oval window. The tympanic cavity connects below to the pharynx by the pharyngotympanic tube and above to the epitympanic recess.'),
      pic(1, 11, 'image4', 960, 593, 'The inner ear: bony and membranous labyrinth.',
        'The bony labyrinth contains perilymph and the membranous labyrinth within it contains endolymph. It has the semicircular canals (anterior, posterior, lateral) with their ampullae, the utricle and saccule in the vestibule, and the cochlea, with the oval and round windows.'),
    ],
    'The cochlea': [
      pic(1, 15, 'image5', 800, 490, 'The structure and orientation of the cochlea.',
        'The cochlear duct runs inside the coiled cochlea. Fluid pressure travels from the oval window to the tip of the spiral (purple arrow) and back from the tip to the round window (orange arrow). The cochlear nerve joins the vestibular nerve to form the vestibulocochlear nerve (VIII).'),
      pic(1, 17, 'image7', 550, 370, 'The cochlea uncoiled, with its three channels.',
        'The stapes pushes on the oval window, which sets up waves in the perilymph of the scala vestibuli. The waves pass round the helicotrema into the scala tympani and end at the round window. Between them lies the cochlear duct, filled with endolymph and holding the organ of Corti on the basilar membrane.'),
      pic(1, 18, 'image8', 640, 537, 'A cross-section of the cochlear duct.',
        'Reissner’s (vestibular) membrane separates the scala vestibuli from the scala media (the cochlear duct); the stria vascularis makes the endolymph. The organ of Corti sits on the basilar membrane with the inner and outer hair cells under the tectorial membrane, and the scala tympani lies below.'),
      pic(1, 19, 'image9', 900, 587, 'The cochlea uncoiled to show the basilar membrane.',
        'The basilar membrane runs the full length of the cochlea between the scala vestibuli and the scala tympani. It is narrow and stiff at the base, near the oval window, and wide and floppy at the apex.'),
    ],
    'The organ of Corti': [
      pic(1, 21, 'image10', 960, 806, 'The organ of Corti.',
        'One row of inner hair cells (IHC) and three rows of outer hair cells (OHC) stand on the basilar membrane with Deiters’ cells supporting them. Their stereocilia are in the endolymph, which is high in K⁺, and the tips of the outer ones touch the tectorial membrane. The auditory nerve fibres run from their bases.'),
      pic(1, 23, 'image11', 334, 384, 'An inner hair cell.',
        'The hairs (stereocilia) are bathed in endolymph, which has a high positive charge, while the inside of the cell is highly negative. Neurotransmitter vesicles release chemicals that stimulate the nerve fibres to the brain.'),
      pic(1, 24, 'image12', 442, 509, 'Stereocilia seen with an electron microscope.',
        'The stereocilia of one hair cell are arranged in rows of increasing height like a staircase.'),
      pic(1, 25, 'image13', 444, 200, 'The tip link and the transduction channel.',
        'Neighbouring stereocilia are joined by tip links. When the bundle is bent towards the tallest ones, the tip link is pulled, which opens the mechanically gated transduction channel at its end.'),
      pic(1, 27, 'image14', 300, 367, 'The outer hair cell.',
        'Outer hair cells can change their length (electromotile response) when they are stimulated, which amplifies the movement of the basilar membrane.'),
    ],
    'Sound': [
      pic(1, 31, 'image15', 300, 167, 'Sound is a pressure wave.',
        'Sound travels as alternating regions of compression (C) and rarefaction (R). Plotted against time it looks like a sine wave.'),
    ],
    'Transmission of sound': [
      pic(1, 35, 'image16', 750, 380, 'How sound travels through the ear, and what it is like.',
        'Left: the stapes vibrates against the membrane behind the oval window, the fluid wave moves along the basilar membrane, and a particular region of it flexes in response to a particular frequency (high at the base, low at the apex). Right: pitch depends on frequency, loudness on amplitude, and timbre on the quality of the wave.'),
    ],
  },
  [lesson(7)]: {
    'Transduction': [
      pic(1, 39, 'image17', 960, 360, 'Bending the stereocilia opens the channels.',
        'As the bundle tilts, the tip link pulls on the channel and K⁺ and Ca²⁺ enter, and when it tilts the other way the channel closes again.'),
      pic(1, 40, 'image18', 893, 960, 'The hair cell at rest and when it is depolarised.',
        'At rest, some K⁺ channels are open and the cell is partly depolarised, releasing a little transmitter, so the nerve fires slowly. When the hairs bend towards the tallest cilia, more channels open, the cell depolarises, more Ca²⁺ enters and the nerve fires faster. Bending the other way does the opposite.'),
    ],
    'Pitch': [
      pic(1, 42, 'image19', 320, 158, 'The basilar membrane as a piano.',
        'The base responds to high frequencies (up to 20,000 Hz) and the apex to low frequencies (down to 20 Hz), so each frequency, such as 440 Hz, excites its own place on the membrane.'),
    ],
    'Central pathway': [
      pic(1, 45, 'image20', 486, 768, 'The auditory pathway in the brainstem and brain.',
        'The signals travel from the cochlea along the cochlear nerve to the cochlear nuclei, then through the superior olivary complex, the lateral lemniscus and the inferior colliculus, to the medial geniculate body of the thalamus and the auditory cortex.'),
      pic(1, 46, 'image21', 467, 616, 'A simpler map of the same pathway.',
        'Cochlea → cochlear nucleus → superior olive → inferior colliculus → medial geniculate body → auditory cortex. Each side sends signals to both sides of the brainstem, so each ear is represented on both sides.'),
    ],
  },
  [lesson(8)]: {
    'Overview': [
      pic(1, 53, 'image22', 444, 375, 'The membranous labyrinth: the balance organs and the cochlea.',
        'The three semicircular ducts (anterior, posterior, lateral) and their ampullae, the utricle and the saccule make up the vestibular part, joined to the cochlear duct of the cochlea.'),
    ],
    'Semicircular canals': [
      pic(1, 58, 'image23', 960, 413, 'The ampulla and its cupula.',
        'Each semicircular canal widens into an ampulla, where a crest (crista) carries hair cells whose hairs are embedded in a jelly-like cupula. The hair cells are connected to the vestibular nerve.'),
      pic(1, 59, 'image24', 505, 377, 'Bending the hair bundle changes the firing rate.',
        'The hair bundle has stereocilia and one long kinocilium. Bending towards the kinocilium raises the action-potential frequency (stimulated); bending away lowers it (inhibited).'),
      pic(1, 61, 'image26', 700, 312, 'The two sides of the head work as a pair.',
        'At rest both sides fire at the same rate. When the head turns, the receptors on one side are excited and those on the opposite side are inhibited, and the brain reads the difference as rotation.'),
    ],
    'Otolith organs': [
      pic(1, 65, 'image27', 487, 516, 'The macula and the otolithic membrane.',
        'With the head upright the otolithic membrane lies flat on the hair cells; when the head bends forward, gravity makes the otolithic membrane sag and bends the hairs, which stimulates the neurons.'),
      pic(1, 66, 'image28', 798, 960, 'The utricle and saccule lie in different planes.',
        'The macula of the utricle is roughly horizontal and detects forward–backward and side-to-side movement; that of the saccule is roughly vertical and detects up–down movement. Their hair cells point in many different directions.'),
      pic(1, 67, 'image29', 594, 368, 'The structure of a macula at rest.',
        'A blanket of calcium carbonate crystals (otoliths) rests on a gelatinous matrix, in which the hairs of type 1 and type 2 hair cells are embedded. The hair cells lie in the macula, and afferent neurons run from them.'),
      pic(1, 69, 'image30', 488, 519, 'Depolarisation and hyperpolarisation of a vestibular hair cell.',
        'When the hairs bend towards the kinocilium, K⁺ channels open, the cell depolarises (180 spikes/s: excitation); at rest it fires about 90 spikes/s; and bending the other way hyperpolarises it (10 spikes/s: inhibition).'),
      pic(1, 70, 'image31', 960, 923, 'Linear acceleration bends the hairs of the otolith organs.',
        'At rest, or in constant motion, the hair cells fire at a steady rate. During forward acceleration, the otoliths lag behind because of inertia and bend the hairs, which raises the firing rate.'),
    ],
    'Central connections': [
      pic(1, 73, 'image32', 640, 512, 'The vestibular pathways.',
        'Signals from the vestibular apparatus reach the vestibular nuclei in the brainstem. From there they go to the oculomotor nuclei (vestibulo-ocular pathways, through the medial longitudinal fasciculus) and down the cord (vestibulospinal pathways), and also to the cerebellum and the reticular formation.'),
      pic(1, 74, 'image33', 516, 335, 'The vestibular nuclei are a centre for balance.',
        'The vestibular nuclei receive input from the vestibular apparatus, the eyes, and joint, tendon, muscle and skin receptors, share signals with the cerebellum, and send commands to the oculomotor centre (eye movements) and the spinal cord (body movements).'),
    ],
  },
  [lesson(9)]: {
    'The chemical senses': [
      pic(2, 3, 'image1', 461, 439, 'Smell and taste detect chemicals.',
        'Smell: odour molecules reach the olfactory epithelium in the nose, where the cilia of the olfactory neurons carry the receptors, and the nerve fibres go to the olfactory bulb. Taste: food molecules reach the taste receptors in the taste buds of the tongue, and the signal goes to the taste and smell centre of the brain.'),
    ],
    'Five tastes': [
      pic(2, 7, 'image2', 850, 744, 'The receptors for the five tastes.',
        'Sweet: T1r2 + T1r3. Bitter: T2r receptors. Umami: T1r1 + T1r3. Salty: ENaC (a sodium channel). Sour: PKD2L1 + PKD1L3, ASICs and HCN channels.'),
    ],
    'Taste buds and papillae': [
      pic(2, 10, 'image3', 960, 540, 'The cells of a taste bud.',
        'Type I cells are supporting (glial-like) cells; type II cells are the taste receptor cells for sweet, bitter and umami; type III are presynaptic cells (sour); and type IV are basal precursor cells that replace the others.'),
      pic(2, 13, 'image4', 960, 552, 'The tongue and its papillae.',
        'Filiform papillae cover the front of the tongue and have no taste buds. Fungiform papillae (the front and sides), foliate papillae (the sides at the back) and vallate (circumvallate) papillae (in a row at the back) carry taste buds.'),
      pic(2, 14, 'image5', 600, 535, 'A taste bud and the map of tastes on the tongue.',
        'A taste bud has a taste pore at the top, taste receptor cells with microvilli and nerve fibres at the base. The five maps show that every taste, bitter, salty, sweet, umami and sour, can be detected over the whole tongue; the tongue map of four regions is a myth.'),
    ],
    'Transduction': [
      pic(2, 22, 'image6', 730, 960, 'How a taste cell is activated.',
        'Sweet, bitter and umami molecules bind G-protein-coupled receptors and trigger intracellular pathways that release Ca²⁺ from stores; sour (H⁺) and salt (Na⁺) enter through channels. The cell depolarises, voltage-gated Ca²⁺ channels open, neurotransmitter is released onto the sensory neuron, and action potentials are sent to the brain.'),
      pic(2, 23, 'image7', 512, 537, 'Signals inside the taste cell.',
        'A: sweet, bitter and umami tastants bind a taste receptor (GPCR), which acts through PLCβ2, IP₃ and DAG to release calcium and open TrpM5 and Panx1 channels, which release ATP. B: sour is sensed through a proton-sensitive channel. C: salt enters through ENaC.'),
    ],
    'Central pathway': [
      pic(2, 25, 'image8', 638, 479, 'The pathway of taste from the tongue to the cortex.',
        'The facial (VII), glossopharyngeal (IX) and vagus (X) nerves carry taste to the solitary nucleus in the medulla, then to the ventral posteromedial nucleus of the thalamus, and finally to the gustatory cortex.'),
    ],
  },
  [lesson(10)]: {
    'Olfactory transduction': [
      pic(2, 31, 'image9', 610, 285, 'How an odour is turned into a signal.',
        'An odorant molecule binds a receptor protein, which activates a G-protein (Golf) and adenylate cyclase. The cAMP made opens channels that let Na⁺ and Ca²⁺ in, and the Ca²⁺ in turn opens Cl⁻ channels, so the cell depolarises.'),
    ],
    'The olfactory pathway': [
      pic(2, 34, 'image10', 500, 501, 'The olfactory bulb.',
        'Olfactory receptor neurons with their cilia in the nasal passage send axons through the bone into the olfactory bulb, where those that carry the same receptor meet in a glomerulus. Mitral cells carry the signal on to the limbic system and the cerebral cortex.'),
      pic(2, 36, 'image12', 321, 274, 'Smell is linked to the limbic system.',
        'Aromatic substances reach the olfactory neurons in the nasal cavity; their signal passes through the olfactory bulb to the limbic system of the brain, which is why smells so strongly evoke memories and emotions.'),
    ],
  },
};
