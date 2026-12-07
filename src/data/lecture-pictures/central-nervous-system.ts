// Central Nervous System → the lectures' own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in one of the lecture decks (Basal Ganglia, Cerebellum, Motor 1, Sensory
// continued), resized (at most 960 px) into public/figures/central-nervous-system/k<deck>-s<slide>-<image>.jpg.
// Photographs of people, clip art and the two PDF lectures (no pictures could be taken from them) are
// left out. Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `central-nervous-system-${n}`;
const LECTURE: Record<number, string> = { 1: 'Basal Ganglia', 3: 'Cerebellum', 4: 'Motor 1', 6: 'Sensory (continued)' };

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/central-nervous-system/k${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[deck]} (CNS Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const CNS_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(4)]: {
    'Pain control II: the brain’s analgesic (opiate) system': [
      pic(6, 6, 'image1', 675, 960, 'The brain’s pain-suppressing pathway: periaqueductal grey → raphe magnus nucleus → the dorsal horn.',
        'Read from the top down. Neurons in the periaqueductal grey of the midbrain excite enkephalin-releasing neurons in the brainstem; from the raphe magnus nucleus in the medulla, serotonin-releasing neurons descend to the spinal cord. There they act on the incoming pain fibres (presynaptic pain inhibition) so that the pain signal is switched off where it enters.'),
    ],
    'Referred pain, headache and dermatomes': [
      pic(6, 10, 'image4', 566, 960, 'Dermatomes: the skin areas supplied by each spinal nerve root, seen from the front and the back.',
        'Each band is one root, from C2 at the neck to S5 at the lowest point. The bands run around the trunk like stacked rings, but on the limbs they stretch along the length. Because an organ shares its segment with a skin area, pain from the organ is felt in the matching dermatome: that is referred pain.'),
    ],
  },
  [lesson(5)]: {
    'The laminae of the dorsal horn': [
      pic(6, 7, 'image2', 960, 662, 'A section of the dorsal horn with its layers (laminae I–VIII) and the entry of the pain fibres.',
        'Fast, sharp pain travels in the Aδ fibres and slow, chronic pain in the C fibres; both enter by the tract of Lissauer and end in the top layers: lamina I (the lamina marginalis) and lamina II (the substantia gelatinosa). Second neurons then cross and climb in the anterolateral pathway.'),
    ],
  },
  [lesson(6)]: {
    'The final common pathway': [
      pic(4, 13, 'image7', 960, 733, 'The motor control hierarchy, from the cortex down to the muscle fibres.',
        'Three levels: the highest (sensorimotor and association cortex), the middle (basal ganglia, thalamus and brainstem nuclei, with the cerebellum alongside) and the lowest (spinal cord and its motor neurons). Commands pass down the descending pathways; receptors in muscles, tendons, joints and skin send feedback up. Every command must end on the motor neurons: the final common pathway.'),
    ],
    'The motor areas': [
      pic(4, 4, 'image2', 960, 860, 'The motor areas of the frontal lobe, with the sensory cortex just behind.',
        'From front to back: prefrontal cortex (planning), premotor cortex and supplementary motor area (organising a movement), primary motor cortex (the command), then the primary somatic sensory cortex behind the central sulcus and the posterior parietal cortex.'),
      pic(4, 5, 'image3', 912, 772, 'The motor map of the body laid along the cortex: feet at the top, face and swallowing at the bottom.',
        'Each label is the body part controlled by that stretch of the primary motor cortex. The parts that need fine control (the hand, fingers, lips and tongue) take up the most space, just as in the sensory map.'),
    ],
    'Sending the motor signal': [
      pic(3, 15, 'image8', 550, 338, 'Control of a voluntary movement: idea, program, execution and feedback.',
        'An idea starts in the prefrontal cortex; the motor association cortices, basal ganglia and cerebellum build the program; the primary motor cortex executes it; and sensory input from the periphery returns through the feedback pathways so the cerebellum can compare plan and result.'),
    ],
    'The corticospinal (pyramidal) tracts': [
      pic(4, 10, 'image5', 755, 960, 'The corticospinal tract from the motor cortex to the spinal cord.',
        'Follow the purple line: primary motor cortex → internal capsule → brainstem → the pyramid of the medulla, where most fibres cross → lateral corticospinal tract (the crossed fibres) in the cord. The small uncrossed part runs down as the anterior corticospinal tract. Fibres end on motor neurons in the cervical and lumbar enlargements, which supply the arms and the legs.'),
    ],
    'The brainstem and posture': [
      pic(4, 12, 'image6', 960, 820, 'How the cortex, cerebellum and brainstem nuclei reach the lower motor neurons.',
        'Besides the pyramidal (corticospinal) tract, signals reach the lower motor neurons through the reticulospinal, rubrospinal and vestibulospinal tracts. The boxes show where each begins: the reticular formation, the red nucleus and the vestibular nucleus, all under the influence of the cortex, thalamus, basal nuclei and cerebellum.'),
    ],
  },
  [lesson(7)]: {
    'Anatomy of the cerebellum': [
      pic(3, 2, 'image1', 416, 350, 'The cerebellum on the underside of the back of the brain, in a side view.',
        'The cerebellum (“little brain”, in orange) sits behind the brainstem, under the occipital lobe, and is joined to the brainstem by three pairs of peduncles.'),
      pic(3, 3, 'image3', 960, 789, 'The cerebellum seen from behind: hemispheres, vermis, lobes and functional zones.',
        'The midline strip is the vermis; the zone beside it is the intermediate zone of each hemisphere; the outer part is the lateral zone. Anatomically there are three lobes: anterior, posterior and flocculonodular.'),
      pic(3, 4, 'image4', 675, 293, 'The cerebellum unfolded, with the job of each part colour-coded.',
        'The upper (pink) part regulates muscle tone and coordinates skilled movement; the large blue part plans and modulates voluntary activity and stores procedural memories; the small green part, at the bottom, maintains balance and controls eye movements.'),
    ],
    'Outputs': [
      pic(3, 9, 'image6', 780, 960, 'The loop through the intermediate zone of the cerebellum, the red nucleus and the descending tracts.',
        'The motor cortex sends the command down and a copy to the cerebellum; the intermediate zone also receives the spinocerebellar tract from the muscles. Its output goes through the red nucleus and thalamus back to the cortex and down the rubrospinal and corticospinal tracts to the muscles, correcting the movement.'),
    ],
    'Comparing intention with performance': [
      pic(3, 14, 'image7', 933, 490, 'Feedforward and feedback control of posture.',
        'When the brain starts a movement it also sends a feedforward signal that adjusts posture in advance (the dashed line). If the posture is still disturbed, feedback tells the system and a second correction follows.'),
    ],
  },
  [lesson(8)]: {
    'What the basal ganglia are': [
      pic(1, 3, 'image1', 960, 918, 'A coronal section of the brain showing the basal ganglia.',
        'Find the five structures: the caudate nucleus and the putamen (together the striatum), the globus pallidus, the subthalamic nucleus and, in the midbrain, the substantia nigra. The thalamus and hypothalamus lie between them and are not part of the basal ganglia.'),
      pic(1, 4, 'image2', 676, 803, 'Where the basal ganglia sit in the whole brain.',
        'They are masses of grey matter deep within each cerebral hemisphere, near the thalamus and the amygdala, which is why a disease there changes movement.'),
    ],
    'Two circuits': [
      pic(1, 5, 'image3', 960, 933, 'The caudate circuit.',
        'Fibres from the prefrontal, premotor and supplementary motor areas of the cortex reach the caudate nucleus. The loop goes through the globus pallidus and the ventroanterior and ventrolateral nuclei of the thalamus and returns to the cortex. This is the circuit for deciding what movement to make.'),
      pic(1, 5, 'image4', 960, 947, 'The putamen circuit.',
        'The cortex (mainly the premotor, supplementary and sensory areas) projects to the putamen; the loop again passes the globus pallidus and the thalamus and goes back to the primary motor cortex. This is the circuit for running learned, skilled movements.'),
    ],
    'Neurotransmitters': [
      pic(1, 6, 'image5', 703, 664, 'The transmitters of the basal ganglia pathways.',
        'Dopamine runs from the substantia nigra to the caudate and putamen. GABA runs from the caudate and putamen to the globus pallidus and substantia nigra. Acetylcholine is released within the striatum and by fibres from the cortex. Noradrenaline, serotonin and enkephalin come from the brainstem.'),
    ],
  },
};
