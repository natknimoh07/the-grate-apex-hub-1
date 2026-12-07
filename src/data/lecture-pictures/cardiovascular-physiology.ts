// Cardiovascular Physiology → the lectures' own pictures, shown in the lessons (owner, 2026-12-07:
// "do the same for the other physiology topics including cardiovascular … including the images").
//
// Each picture is an image embedded in one of the five Circulation decks, resized (at most 960 px)
// into public/figures/cardiovascular-physiology/c<deck>-s<slide>-<image>.jpg, for study within the
// course, like the other lecture pictures (data/slide-pictures.ts). Patient photographs, clip art,
// video title frames and pasted AI-chat screenshots are left out; the pictures the topic already
// shows as tappable diagrams (heart, conduction, ECG, limb and chest leads, JVP, coronary arteries,
// Circle of Willis, fetal circulation, Starling curves) are not repeated. The caption says what the
// picture is; the "What to notice" note teaches how to read it, in our own words. Merged into
// SLIDE_PICTURES (data/slide-pictures.ts), credited to the lecture (lesson-references.ts).
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `cardiovascular-physiology-${n}`;

/** deck = the Circulation lecture number (1–5); image = the file's name inside the deck. */
const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/cardiovascular-physiology/c${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Circulation ${deck} (Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const CVS_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'What the heart does': [
      pic(1, 3, 'image2', 675, 960, 'The double circuit: the right heart sends blood to the lungs, the left heart sends it to the whole body.',
        'Blue is oxygen-poor blood, red is oxygen-rich. Follow one drop: right side of the heart → pulmonary arteries → lungs → pulmonary veins → left side → systemic arteries → every organ → systemic veins → back to the right side. The two pumps work one after the other, so each must move the same volume every minute.'),
      pic(1, 6, 'image4', 945, 960, 'Blood flowing through the four chambers and valves of the heart.',
        'Blue (right) side: blood arrives from the superior and inferior vena cava into the right atrium, crosses the right AV valve into the right ventricle and leaves by the pulmonary trunk. Red (left) side: pulmonary veins → left atrium → left AV valve → left ventricle → aorta. The interventricular septum keeps the two sides apart, and the valves keep every step one-way.'),
    ],
    'Volumes in the cycle': [
      pic(1, 21, 'image6', 651, 470, 'One cardiac cycle on a single time axis: pressures, ventricular volume, ECG and heart sounds.',
        'Read it as vertical slices. Top: aortic, atrial and ventricular pressure. Middle: ventricular volume (full at the top of the red curve, empty at the bottom). Bottom: the ECG and the heart sounds. Where the ventricular pressure crosses the aortic pressure the aortic valve opens (ejection); where it falls below the atrial pressure the AV valve opens (rapid inflow). The two flat stretches of volume are the isovolumic phases, when every valve is shut.'),
    ],
  },
  [lesson(2)]: {
    'The jugular venous pulse': [
      pic(1, 27, 'image9', 160, 112, 'The jugular venous pulse: waves a, c and v, with the descents x and y.',
        'Match each letter to an event. a = atrial contraction; x = atrial relaxation; c = the closed tricuspid valve bulging upwards as the ventricle starts to contract; v = the atrium filling while the valve is shut; y = the valve opening and blood falling into the ventricle.'),
    ],
    'The JVP in disease': [
      pic(1, 28, 'image11', 265, 190, 'Measuring the jugular venous pressure: a ruler held vertically from the sternal angle (angle of Louis).',
        'The patient reclines at about 45°. The height of the top of the neck-vein column is read as a vertical distance above the sternal angle, which sits about 5 cm above the right atrium. A raised height means a raised right atrial pressure.'),
    ],
    'Murmurs and bruits': [
      pic(1, 35, 'image14', 400, 118, 'Laminar flow in a smooth tube compared with turbulent flow past a narrowing.',
        'Smooth, parallel streamlines make no noise. A narrowing makes the stream speed up and swirl into eddies, and the eddies set the walls and the blood vibrating: that vibration is the murmur (over the heart) or the bruit (over a vessel).'),
      pic(1, 38, 'image16', 484, 546, 'The chest wall with the listening areas for each valve marked.',
        'The aortic area is at the second right intercostal space, the pulmonary area at the second left space, with the tricuspid area at the lower left sternal border and the mitral area at the apex, in the fifth left space. A valve is best heard where its sound is carried by the blood flow, not necessarily over the valve itself.'),
      pic(1, 39, 'image17', 687, 332, 'A table of the murmur patterns: which valve problem, in which part of the cycle.',
        'Say it as a rhythm: “lub-dub” is normal; the extra sound sits where the defect acts. A narrowed (stenotic) valve gives a whistle when it should be open: a semilunar valve in systole, an AV valve in diastole. A leaking (insufficient) valve gives a swish when it should be shut: an AV valve in systole, a semilunar valve in diastole.'),
    ],
  },
  [lesson(3)]: {
    'Cardiac output': [
      pic(1, 43, 'image18', 282, 179, 'The factors that control cardiac output, as a tree.',
        'Cardiac output splits into heart rate and stroke volume. Parasympathetic nerves slow the heart rate (−); sympathetic nerves speed it up and strengthen each beat (+). Stroke volume also depends on end-diastolic volume, which depends on venous return. Every control ends at one of these two branches.'),
    ],
    'Preload, afterload and Starling’s law': [
      pic(1, 45, 'image19', 317, 229, 'Ventricular performance rises as the ventricle is filled more (end-diastolic volume).',
        'The ventricle pumps out more the more it is stretched at the end of filling: that is Starling’s law. The dashed end of the curve shows that stretching has a limit: a heart overfilled far beyond its normal range starts to pump less.'),
    ],
    'Contractility': [
      pic(1, 46, 'image20', 238, 212, 'Stroke volume against end-diastolic volume at different contractile states.',
        'Each curve is one contractile state. Higher curves (normal during exercise) give a bigger stroke volume at the same filling; lower curves (heart failure, cardiogenic shock) give less. A change in contractility moves the whole curve; a change in filling only moves you along one curve.'),
      pic(1, 47, 'image21', 400, 255, 'Stroke volume against end-diastolic volume in a normal heart and a failing heart.',
        'The green curve is the normal heart. The failing heart without sympathetic help (red) needs a much larger end-diastolic volume to reach the same stroke volume. Sympathetic stimulation (purple) partly lifts the curve, which is why the body compensates in early failure by filling the heart more and driving it harder.'),
    ],
    'Cardiac output in exercise and other states': [
      pic(1, 55, 'image22', 577, 440, 'How exercise and other “crisis stressors” raise cardiac output.',
        'Follow the arrows to the two boxes at the bottom: heart rate and stroke volume. Exercise and low blood pressure raise sympathetic activity, which speeds the heart and strengthens its beat; the muscle and breathing pumps and venous constriction return more blood, so the heart fills more. Red arrows show effects that reduce.'),
      pic(1, 56, 'image23', 792, 612, 'A second summary: heart rate × stroke volume = cardiac output.',
        'The same idea in a tidier layout. Vagal (parasympathetic) activity lowers the heart rate; sympathetic activity, adrenaline and thyroxine raise it and increase contractility; venous return, helped by the skeletal-muscle and respiratory pumps, raises the filling.'),
    ],
  },
  [lesson(4)]: {
    'Structure and function of the vessels': [
      pic(1, 64, 'image24', 960, 488, 'The sizes and the wall layers of each type of vessel, from the aorta to the venules and vena cava.',
        'Compare two things going left to right. Diameter shrinks from the aorta (25 mm) to the capillary (8 µm) and then grows again to the vena cava (30 mm). Wall layers change with the job: the aorta is rich in elastic tissue, arterioles have thick smooth muscle (the resistance vessels), and capillaries are only a single layer of endothelium so that exchange is easy.'),
    ],
    'Laminar and turbulent flow': [
      pic(1, 35, 'image14', 400, 118, 'Laminar flow and turbulent flow side by side.',
        'In laminar flow the layers of blood slide smoothly, fastest in the centre and slowest at the wall. Turbulence appears when the flow is fast, the vessel narrows or the blood is thin; it wastes energy and makes noise.'),
    ],
    'Capacitance and distribution of blood': [
      pic(1, 80, 'image29', 524, 374, 'Pressure–volume curves of an artery and a vein.',
        'The same added volume produces a huge pressure rise in an artery (the steep red line) but only a small one in a vein (the flat blue line). Veins are therefore stretchy storage vessels: they hold most of the blood volume and can give some back when it is needed.'),
    ],
    'Arterial blood pressure': [
      pic(1, 83, 'image30', 470, 420, 'The elastic aorta in systole and in diastole.',
        'In systole the ejected blood stretches the arteries and the extra volume is stored. In diastole the elastic recoil squeezes it onward, so flow to the tissues continues while the ventricle is filling. This smoothing is why the pressure does not fall to zero between beats.'),
    ],
    'Measuring blood pressure': [
      pic(1, 88, 'image32', 400, 318, 'A cuff, a mercury manometer and a stethoscope: measuring blood pressure over the brachial artery.',
        'The cuff is pumped above the systolic pressure to stop the flow, then let down slowly. The first tapping sound heard through the stethoscope marks the systolic pressure; the point where the sounds vanish marks the diastolic pressure. Read the numbers on the column as the sounds begin and end.'),
    ],
  },
  [lesson(5)]: {
    'Capillary circulation': [
      pic(1, 92, 'image35', 556, 369, 'Mean pressure along the circulation, from the arteries to the veins.',
        'The pulsing line is the arterial pressure, near 100 mmHg. Most of the fall happens across the arterioles, the main resistance vessels; by the capillaries it is down to about 25 mmHg and to almost zero in the veins. That low capillary pressure protects the thin walls.'),
    ],
    'Starling’s forces': [
      pic(1, 94, 'image36', 300, 274, 'Filtration at the start of the capillary bed and absorption at its end.',
        'Fluid is pushed out at the arterial end, where the pressure is high, and drawn back at the venous end, where the pressure has fallen. The arrows beside the capillary change from filtration to absorption along its length.'),
      pic(1, 96, 'image38', 514, 309, 'The four Starling forces at the arterial end and the venous end of a capillary.',
        'Add the forces pushing out (blood hydrostatic pressure and interstitial osmotic pressure) and subtract those pulling in (blood osmotic pressure and interstitial hydrostatic pressure). Arterial end: 30 + 6 out against 28 + 0 in = +8 mmHg outwards. Venous end: 15 + 6 out against 28 in = −7 mmHg, so fluid returns.'),
    ],
    'Lymphatic drainage': [
      pic(4, 48, 'image27', 600, 442, 'A lymphatic capillary beside a blood capillary: the mini-valves, and the pressure gradient that moves lymph.',
        'Interstitial fluid enters the lymph capillary through flaps that open inwards when the pressure outside is higher and shut when the pressure inside is higher. Lymph then runs from the highest pressure (near the blood capillaries) to the lowest (the large veins).'),
      pic(4, 49, 'image28', 600, 900, 'The lymph nodes of the body and the thoracic duct draining into the veins.',
        'Lymph from the legs, the gut and the left side of the body gathers into the thoracic duct and empties into the left subclavian vein; the right side drains by the right lymphatic duct. On the way it passes through lymph nodes, which filter it and hold immune cells.'),
    ],
  },
  [lesson(6)]: {
    'The baroreceptor reflex': [
      pic(2, 23, 'image3', 720, 540, 'Baroreceptors in the carotid sinus and the aortic arch.',
        'The red dots mark the stretch receptors: carotid baroreceptors in the wall of the carotid sinus and aortic baroreceptors in the aortic arch. A rise in pressure stretches them, they fire more, and the brain slows the heart and widens the vessels to bring the pressure back down (the barostatic reflex).'),
    ],
  },
  [lesson(7)]: {
    'Orthostatic (postural) hypotension': [
      pic(3, 7, 'image3', 400, 452, 'A tilt table: the patient is strapped on and tilted upright while blood pressure and heart rate are watched.',
        'Standing normally pools blood in the legs, and the baroreceptor reflex quickly restores the pressure. On a tilt table the test is done safely and repeatably: if the pressure falls or the patient faints, the reflex is failing.'),
    ],
    'Acceleration': [
      pic(3, 9, 'image4', 451, 284, 'Positive G (head-to-foot force): blood pools in the legs.',
        'The numbers under the figures are the acceleration. At about 1–2.5 G blood begins to pool in the lower body; at 2.5–4 G vision fades to grey; at 4–4.5 G the pilot blacks out because too little blood reaches the brain and eyes.'),
      pic(3, 10, 'image5', 487, 319, 'Negative G (foot-to-head force): blood is driven towards the head.',
        'At 0–1 G blood pools in the head and the face feels flushed; at 1–2.5 G vision begins to redden; at about 2.5–3 G a “redout” occurs. The difference from positive G is the direction the blood is pushed.'),
    ],
    'The vicious cycle of irreversible shock': [
      pic(3, 21, 'image6', 361, 316, 'Shock feeds itself: falling output, pressure and tissue perfusion each worsen the other.',
        'Trace the loop: lower cardiac output lowers blood pressure, which lowers tissue perfusion, which damages the heart muscle and the small vessels, which lowers cardiac output again. Each arrow is a positive-feedback step.'),
      pic(3, 27, 'image7', 500, 311, 'The chain of events that makes shock irreversible.',
        'Inadequate perfusion → cell hypoxia → energy deficit → lactic acid and falling pH. The acidosis causes vasoconstriction and pooling of blood, failure of the sodium pump (potassium leaks out, sodium and water move in) and release of enzymes from lysosomes. The toxins that result damage the capillary lining and lead to cell death.'),
    ],
  },
  [lesson(8)]: {
    'Cerebral blood supply and the meninges': [
      pic(4, 4, 'image5', 430, 321, 'The arteries of the Circle of Willis, with the left and right sides labelled.',
        'The internal carotid arteries (front) and the basilar artery (back) join through the anterior and posterior communicating arteries. From the ring come the anterior, middle and posterior cerebral arteries. If one feeding artery is blocked, blood can often reach the brain by crossing the ring.'),
      pic(4, 5, 'image6', 800, 425, 'The layers between the scalp and the brain.',
        'From outside in: scalp, periosteum, skull bone, then the dura mater (an outer periosteal layer and an inner meningeal layer), the arachnoid, the subarachnoid space (which holds the cerebrospinal fluid) and the pia mater against the brain. The superior sagittal sinus runs inside the dura, and the arachnoid villi push into it.'),
    ],
    'Cerebrospinal fluid': [
      pic(4, 8, 'image8', 466, 438, 'The ventricles of the brain, from the side and from above.',
        'Two lateral ventricles (each with anterior, posterior and inferior horns) connect to the third ventricle through the foramen of Monro, then through the aqueduct of Sylvius to the fourth ventricle, which opens into the central canal of the spinal cord.'),
      pic(4, 9, 'image9', 515, 376, 'The path of the cerebrospinal fluid.',
        'Choroid plexuses make the fluid in the ventricles. It flows lateral ventricle → foramen of Monro → third ventricle → aqueduct → fourth ventricle → foramina of Luschka and Magendie → the subarachnoid space around the brain and cord → the arachnoid villi, where it is absorbed into the blood.'),
      pic(4, 12, 'image12', 854, 960, 'Where the fluid is made and where it drains, with the places it can go wrong.',
        'Production by the choroid plexus (inside the ventricles) and absorption through the arachnoid granulations into the dural sinus must balance. The subarachnoid space also surrounds the optic nerve, which is why raised pressure can swell the optic disc (papilloedema).'),
    ],
    'Supporting the brain, CSF taps and brain fuel': [
      pic(4, 17, 'image13', 960, 768, 'A lumbar puncture: a needle between two lumbar vertebrae collects cerebrospinal fluid.',
        'The spinal cord ends higher up, so a needle low in the back enters the fluid-filled subarachnoid space safely below it. The fluid collected is tested for infection, bleeding and pressure.'),
    ],
    'Splanchnic and liver circulation': [
      pic(4, 34, 'image20', 699, 900, 'The hepatic portal system: veins from the gut and spleen join to form the portal vein.',
        'Blood from the stomach, intestines and spleen does not go straight to the heart: it is collected by the splenic and mesenteric veins into the portal vein and passes through the liver first. The liver therefore processes what has just been absorbed before it reaches the general circulation.'),
      pic(4, 35, 'image21', 624, 352, 'A liver lobule: the hepatic triad at the corner, the sinusoids and the central vein.',
        'Branches of the portal vein and the hepatic artery (together with a bile ductule, the hepatic triad) at the edge of the lobule empty into sinusoids that run between plates of liver cells towards the central vein in the middle. Blood flows inwards while bile flows outwards.'),
      pic(4, 35, 'image22', 300, 366, 'Liver lobules drawn as hexagons, with the portal spaces at the corners and the acinus.',
        'Each hexagon is a lobule with a central vein (CV) in its middle and portal spaces (PS) at its corners. The dashed oval is the acinus, a unit centred on the portal space; its zones I, II and III are progressively farther from the blood supply.'),
    ],
  },
  [lesson(9)]: {
    'Limb leads and Einthoven’s triangle': [
      pic(5, 4, 'image3', 250, 413, 'The three augmented limb leads (aVR, aVL, aVF) and the six-axis reference.',
        'Each lead looks at the heart from one direction, like a camera at a fixed angle. aVR points to the right shoulder, aVL to the left shoulder and aVF to the feet; with leads I, II and III they give six views of the heart in the frontal plane, 30° apart.'),
    ],
    'Reading the paper': [
      pic(5, 14, 'image7', 350, 317, 'ECG paper with the normal timings for each wave and interval.',
        'Small square = 1 mm = 0.04 s; 10 mm up = 1 mV. Normal values: P wave 0.08–0.10 s, PR interval 0.12–0.20 s, QRS 0.06–0.10 s, QT corrected for heart rate up to about 0.44 s.'),
      pic(5, 15, 'image8', 480, 360, 'A labelled ECG tracing on a millivolt and millisecond scale.',
        'Find P (atrial depolarisation), the PR interval, the QRS complex (Q, R and S together) and the T wave (ventricular repolarisation). The scale at the side and the bottom lets you measure heights in millivolts and widths in milliseconds.'),
      pic(5, 16, 'image9', 650, 168, 'A rhythm strip with four numbered beats to analyse.',
        'Use the grid to measure the distance between beats. Beats 1 and 2 are evenly spaced, beat 3 comes early, and a longer pause follows it before beat 4. An early beat followed by a pause is the pattern of a premature beat; look at whether a P wave comes before it and whether its QRS looks normal to decide its origin.'),
    ],
  },
};
