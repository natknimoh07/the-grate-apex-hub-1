// How to read each simulation's graph (owner, 2026-12-23: "explain the graphs and what they
// represent, why something is on the y axis and why another is on the x axis").
// Shown in the Learn tab ("The graph") one step at a time, with the part being explained lit up,
// and in short under the picture afterwards. Facts are the models' own (lecture slides, with
// textbook values labelled there); nothing here is a new number.
import type { SimulationId } from '@/data/lesson-types';
import { hormonesOn } from '@/data/simulations/menstrual-cycle';
import type { SimValues } from '@/data/simulations/types';

export type GraphAxis = {
  name: string; // with its unit
  what: string; // what the quantity is, and what up / right means
  why: string; // why it is on this axis
};

export type GraphPart = {
  id: string; // a <Part> or <Spotlight> in the drawing
  name: string;
  text: string;
  /** Controls to change so that this part can be seen (the rest stay normal). */
  try?: SimValues;
};

export type GraphGuide = {
  title: string;
  shows: string; // what one graph is, in plain words
  y: GraphAxis;
  y2?: GraphAxis; // a second graph sharing the x axis
  x: GraphAxis;
  parts: GraphPart[];
  /** One point read aloud, from the numbers on screen. */
  now: (readouts: Record<string, number>, values: SimValues) => string;
  mistake: string; // how the graph is often misread
  check: { question: string; options: [right: string, wrong: string, wrong: string]; because: string };
};

const CYCLE_DAYS = Array.from({ length: 55 }, (_, i) => 1 + i / 2);
const n = (value: number, decimals = 0) => value.toFixed(decimals);

export const GRAPH_GUIDES: Partial<Record<SimulationId, GraphGuide>> = {
  'pv-loop': {
    title: 'The pressure–volume loop',
    shows: 'One heartbeat of the left ventricle. Each point on the loop is one instant: how much blood the ventricle holds, and the pressure of that blood. The yellow dot goes round once a beat, anticlockwise.',
    y: {
      name: 'Pressure in the left ventricle (mmHg)',
      what: 'How hard the wall is squeezing the blood. Higher up means a harder squeeze.',
      why: 'Pressure is what the ventricle produces from the blood it was given, so it is the result, and results go up the side. It is also what opens and shuts the valves, so the height of each corner tells you when a valve moved.',
    },
    x: {
      name: 'Volume of the left ventricle (mL)',
      what: 'How much blood is inside. Further right means fuller.',
      why: 'The filling comes first: how far the wall is stretched decides how much pressure it can make. The starting condition goes along the bottom. It also turns the width of the loop into the stroke volume.',
    },
    parts: [
      { id: 'filling', name: 'The bottom edge: filling', text: 'The dot moves right. The mitral valve is open, blood runs in, and pressure hardly rises because the relaxed wall is soft.' },
      { id: 'squeeze', name: 'The right edge: isovolumetric contraction', text: 'The dot goes straight up. Every valve is shut, so volume cannot change and only the pressure rises. At the top corner it reaches aortic pressure and the aortic valve opens.' },
      { id: 'ejection', name: 'The top edge: ejection', text: 'The dot moves left. The aortic valve is open and blood leaves, so volume falls.' },
      { id: 'relaxing', name: 'The left edge: isovolumetric relaxation', text: 'The dot drops straight down. Every valve is shut again: the same volume, less and less pressure, until the mitral valve opens.' },
      { id: 'width', name: 'The width: stroke volume', text: 'The right edge is the volume before the beat, the left edge the volume left after it. The distance between them is the blood pumped by one beat.' },
      { id: 'contractility', name: 'The dotted line: contractility', text: 'The highest pressure the muscle can hold at each volume. The top left corner of the loop lies on it. A stronger muscle makes this line steeper, so the ventricle empties further. Here contractility is raised.', try: { c: 1.6 } },
      { id: 'curve', name: 'The green line: the filling curve', text: 'The pressure of the relaxed ventricle at each volume. It is flat at first, then rises: a very full ventricle is stiff.' },
    ],
    now: (r) => `The right edge is at ${n(r.esv + r.sv)} mL and the left edge at ${n(r.esv)} mL, so this beat pumps ${n(r.sv)} mL.`,
    mistake: 'Reading it from left to right as if time ran along the bottom. There is no time axis here: time goes round the loop.',
    check: {
      question: 'The left edge moves further left, but the right edge stays where it is. What has changed?',
      options: ['More blood is pumped out, so less is left behind', 'More blood has returned, so the ventricle is fuller', 'Each beat lasts longer, so the loop is stretched out'],
      because: 'The right edge is the filling, and it has not moved. The left edge is what remains after the beat: further left means a smaller remainder and a bigger stroke volume.',
    },
  },
  'cardiac-cycle': {
    title: 'The cardiac cycle',
    shows: 'Two graphs of the same heartbeat, one above the other. The top one shows three pressures, the bottom one the volume of the left ventricle. A line straight down through both is one instant.',
    y: {
      name: 'Pressure (mmHg), top graph',
      what: 'The pressure in the left ventricle, the aorta and the left atrium. Higher up means more pressure.',
      why: 'Pressure is what changes as the beat goes on, so it goes up the side. The three pressures share one scale on purpose: blood flows from the higher line to the lower one, so you can see which valve is open.',
    },
    y2: {
      name: 'Ventricular volume (mL), bottom graph',
      what: 'How much blood is in the left ventricle. Higher up means fuller.',
      why: 'It also changes with time, but in mL and not mmHg, so it needs a graph of its own. It sits right under the pressures so you can match them.',
    },
    x: {
      name: 'Time in the beat (s)',
      what: 'From the start of atrial systole to the start of the next one. Further right means later.',
      why: 'Time runs on whatever the heart does; nothing on the graph changes it. The quantity that everything else is followed against goes along the bottom.',
    },
    parts: [
      { id: 'phases', name: 'The coloured band at the top', text: 'The phases of the beat. The dark blocks are ventricular systole, the pale ones diastole.' },
      { id: 'ventricle', name: 'The blue line: left ventricle', text: 'Low while it fills, then a steep climb, a dome during ejection and a steep fall.' },
      { id: 'aorta', name: 'The dashed line: aorta', text: 'It never falls to zero: the stretched aorta keeps pushing blood on in diastole. It rises only while the ventricle ejects.' },
      { id: 'atrium', name: 'The gold line: left atrium', text: 'It stays low all through the beat, with a small bump when the atrium contracts.' },
      { id: 'valves', name: 'The crossings: valves opening and shutting', text: 'Each circle is where the ventricle line crosses another line, and a valve moves. Above the atrium: the mitral valve shuts. Above the aorta: the aortic valve opens. Below the aorta: it shuts. Below the atrium: the mitral valve opens.' },
      { id: 'volume', name: 'The green line: volume', text: 'It falls during ejection and rises during filling. In the two flat stretches at the top and bottom all the valves are shut.' },
    ],
    now: (r) => `This beat lasts ${n(r.systole + r.diastole, 2)} s: ${n(r.systole, 2)} s of systole and ${n(r.diastole, 2)} s of diastole. The volume line peaks at ${n(r.edv)} mL.`,
    mistake: 'Comparing heights between the two graphs. The top is in mmHg and the bottom in mL; only their time is shared, so compare them straight up and down.',
    check: {
      question: 'The ventricle’s pressure climbs steeply while its volume line is flat. What does that tell you?',
      options: ['All the valves are shut, so no blood can move', 'The aortic valve is open and blood is leaving', 'The mitral valve is open and blood is entering'],
      because: 'If blood were entering or leaving, the volume line would slope. A flat volume with a rising pressure is isovolumetric contraction.',
    },
  },
  'sounds-jvp': {
    title: 'Heart sounds and the neck vein pulse',
    shows: 'What you would hear with a stethoscope (top) and see in the neck (bottom) during the same heartbeat.',
    y: {
      name: 'Loudness of the sound, top graph',
      what: 'How far a mark reaches above and below the middle line. Taller means louder; a bare middle line is silence.',
      why: 'The loudness is what you hear change during the beat, so it goes up the side. It is drawn both ways because sound is a vibration, back and forth.',
    },
    y2: {
      name: 'Jugular venous pulse (JVP), bottom graph',
      what: 'How high the blood stands in the neck vein, which follows the pressure in the right atrium. Higher means more pressure.',
      why: 'No valve lies between the right atrium and the neck veins, so the vein shows the atrium’s pressure. That pressure changes during the beat, so it goes up the side.',
    },
    x: {
      name: 'Time in one beat (s)',
      what: 'Both graphs run over the same beat. Further right means later.',
      why: 'When something happens is the diagnosis: the same murmur means a different valve in systole and in diastole. Time therefore goes along the bottom, under both.',
    },
    parts: [
      { id: 'timing', name: 'The band at the top', text: 'Dark is ventricular systole, pale is diastole. Look up from any sound to see which one it falls in.' },
      { id: 'sounds', name: 'S1 and S2', text: 'S1 is the mitral and tricuspid valves shutting, where systole starts. S2 is the aortic and pulmonary valves shutting, where systole ends.' },
      { id: 'murmur', name: 'A murmur', text: 'The orange shape is noise from turbulent flow. Its position gives the timing and its shape shows how the loudness changes. This is aortic stenosis: it grows and fades between S1 and S2.', try: { lesion: 1 } },
      { id: 'waves', name: 'The waves of the JVP', text: 'a: the atrium contracts. c: the tricuspid valve bulges back. x: the fall after it. v: the atrium fills against a shut valve. y: the valve opens and the atrium empties.' },
    ],
    now: (r) => (r.s2Split > 20 ? `S2 is split: the pulmonary valve shuts ${n(r.s2Split)} ms after the aortic valve, so there are two marks instead of one.` : 'S2 is a single mark: the aortic and pulmonary valves shut together.'),
    mistake: 'Taking the height of a JVP wave for a sound. The top graph is heard and the bottom one is seen; only the time is shared.',
    check: {
      question: 'An orange shape lies between S2 and the next S1. What kind of murmur is it?',
      options: ['Diastolic, because the ventricles are filling then', 'Systolic, because the ventricles are ejecting then', 'It cannot be told without knowing how loud it is'],
      because: 'S2 ends systole, so everything after it until the next S1 is diastole. The position along the bottom decides it, not the height.',
    },
  },
  ecg: {
    title: 'The ECG strip',
    shows: 'The heart’s electrical activity, picked up at the skin and drawn on moving paper. Every bump is a wave of activity crossing the atria or the ventricles.',
    y: {
      name: 'Voltage (mV): 10 small squares up = 1 mV',
      what: 'How strong the electrical signal is at the skin. A taller wave means more muscle is active together.',
      why: 'The voltage is what the electrodes measure, so it goes up the side. The flat baseline means that nothing is changing at that moment.',
    },
    x: {
      name: 'Time: one small square = 0.04 s, one large square = 0.2 s',
      what: 'The paper runs at 25 mm a second, so distance along the strip is time.',
      why: 'The ECG machine pulls the paper past the pen at a steady speed. Time goes along the bottom because rate, rhythm and conduction delays are all read as widths.',
    },
    parts: [
      { id: 'p', name: 'The P wave', text: 'The atria depolarise. It is small because the atria are thin.' },
      { id: 'pr', name: 'The PR interval', text: 'From the start of P to the start of QRS: the time taken to pass through the AV node. Normal is 0.12–0.20 s, which is 3 to 5 small squares.' },
      { id: 'qrs', name: 'The QRS complex', text: 'The ventricles depolarise. It is tall because there is a lot of muscle, and narrow because the Purkinje fibres are fast.' },
      { id: 't', name: 'The T wave', text: 'The ventricles repolarise, ready for the next beat.' },
      { id: 'rr', name: 'R to R: the heart rate', text: 'The distance between two QRS complexes is one heartbeat. Rate = 1500 ÷ the number of small squares, because 1500 small squares pass in a minute.' },
    ],
    now: (r) => (r.rhythm <= 1 ? `There are ${n(r.squares, 1)} small squares from R to R: 1500 ÷ ${n(r.squares, 1)} = ${n(r.ventricularRate)} beats a minute.` : `The ventricles beat about ${n(r.ventricularRate)} times a minute while the atria beat ${n(r.atrialRate)}: count P waves and QRS complexes separately.`),
    mistake: 'Thinking the line shows the heart squeezing. It shows electricity; the squeeze follows it, and can fail even when the ECG looks normal.',
    check: {
      question: 'Two strips have the same waves, but on the second the QRS complexes are closer together. What is different?',
      options: ['The heart rate is faster, because less time passes between beats', 'The beats are stronger, because the signal is more crowded', 'The PR interval is longer, because conduction is slower'],
      because: 'Distance along the strip is time. A shorter R to R means less time per beat, so more beats a minute.',
    },
  },
  'cerebral-flow': {
    title: 'The autoregulation curve',
    shows: 'How much blood the brain receives at every perfusion pressure. The line is every possible pressure; the yellow dot is this patient now.',
    y: {
      name: 'Blood flow to the brain (% of normal)',
      what: '100 is the normal flow. Higher means more blood.',
      why: 'The flow is what we want to know and what responds, so it goes up the side.',
    },
    x: {
      name: 'Perfusion pressure = mean BP − ICP (mmHg)',
      what: 'The pressure left to push blood through the brain, after the pressure inside the skull has been taken away.',
      why: 'This is the push, and the push causes the flow. The cause goes along the bottom, and then you can ask what the flow does as it changes.',
    },
    parts: [
      { id: 'plateau', name: 'The flat part: autoregulation', text: 'Pressure changes but flow does not, because the arterioles adjust. They widen when pressure falls and narrow when it rises. The range drawn, 60–140 mmHg, is from the textbook.' },
      { id: 'low', name: 'The slope on the left', text: 'Below the range the arterioles are already as wide as they can go. From here flow falls together with pressure: dizziness, then fainting.' },
      { id: 'high', name: 'The slope on the right', text: 'Above the range the arterioles can no longer hold back the pressure, and flow rises with it.' },
      { id: 'co2', name: 'The whole curve moves: CO₂', text: 'High CO₂ dilates the vessels, so there is more flow at every pressure and the curve is lifted. The dashed line is the normal CO₂ of 40.', try: { co2: 55 } },
    ],
    now: (r) => `The perfusion pressure is ${n(r.cpp)} mmHg. Go up from there to the line, then across: flow is ${n(r.flow)}% of normal.`,
    mistake: 'Thinking the flat part means nothing is happening. The vessels work hardest there; it is their work that keeps the line flat.',
    check: {
      question: 'Perfusion pressure falls from 100 to 70 mmHg and flow does not change. Why?',
      options: ['The arterioles dilated, so resistance fell as the pressure did', 'The brain needs less blood when the pressure becomes lower', 'The change was too small to have any effect on the vessels'],
      because: 'Both pressures lie on the flat part. Flow stays the same because resistance falls by as much as the pressure does.',
    },
  },
  spirometry: {
    title: 'The spirogram',
    shows: 'The air in the lungs, second by second: quiet breaths, one breath in as deep as possible, one breath out as far as possible, then quiet breaths again.',
    y: {
      name: 'Air in the lungs (ml)',
      what: 'How full the lungs are. Up means breathing in, down means breathing out.',
      why: 'Volume is what the breathing changes, so it goes up the side. Every lung volume is then a height you can measure with a ruler.',
    },
    x: {
      name: 'Time (s)',
      what: 'Further right means later.',
      why: 'The breaths follow one another in time, and a spirometer records them on moving paper. The width of one wave is the time for one breath.',
    },
    parts: [
      { id: 'tidal', name: 'The small waves: tidal volume', text: 'Quiet breathing. The height of one wave, bottom to top, is the tidal volume: about 500 ml.' },
      { id: 'in', name: 'The big rise: inspiratory capacity', text: 'From the end of a quiet breath out to the deepest breath in: the tidal volume and the inspiratory reserve together.' },
      { id: 'vital', name: 'The big fall: vital capacity', text: 'From the very top to the lowest point you can reach: all the air you are able to move in one breath.' },
      { id: 'residual', name: 'Under the dashed line: residual volume', text: 'Air that stays however hard you blow. The line never goes below it.' },
    ],
    now: (r) => `From the highest point to the lowest is ${n(r.vc)} ml, the vital capacity; ${n(r.rv)} ml still stays in the lungs.`,
    mistake: 'Believing that a spirometer can draw the part under the dashed line. It only measures air that moves, so the residual volume, the FRC and the total capacity need another method.',
    check: {
      question: 'In lung fibrosis the big rise and the big fall are both smaller. Which measurement has gone down?',
      options: ['Vital capacity, the height from the top to the lowest point', 'Breathing rate, the number of waves along the bottom', 'Tidal volume, the height of a small wave in quiet breathing'],
      because: 'A height on this graph is a volume. The distance from the fullest to the emptiest point is the vital capacity.',
    },
  },
  'receptor-adaptation': {
    title: 'Adaptation of a receptor',
    shows: 'What a sense receptor does while something keeps pressing on it. On top is the electrical change in the receptor, below it the impulses that this sends up the nerve.',
    y: {
      name: 'Generator potential (mV), top graph',
      what: 'How strongly the receptor is responding. It can have any size: it is graded.',
      why: 'It is the receptor’s answer to the stimulus, and the answer goes up the side.',
    },
    y2: {
      name: 'Impulses in the nerve fibre, bottom graph',
      what: 'Every upright line is one action potential. All are the same height; what changes is how close together they are.',
      why: 'An action potential is all or nothing, so its height carries no message and needs no scale. The spacing along the time axis is the message.',
    },
    x: {
      name: 'Time since the stimulus began (s)',
      what: 'The stimulus starts at 0 and is held equally hard all the way across.',
      why: 'Adaptation means a change with time while the stimulus stays the same. Only time along the bottom can show that.',
    },
    parts: [
      { id: 'curve', name: 'The falling curve', text: 'The response is largest at the start and then fades, although the pressure is still there. That is adaptation.' },
      { id: 'threshold', name: 'The dashed line: threshold', text: 'Above it the fibre fires, and the higher the curve the faster it fires. Below it, silence.' },
      { id: 'impulses', name: 'Crowded, then empty', text: 'Look straight down from the curve: where it is high the lines are crowded, and once it falls below the threshold they stop.' },
      { id: 'tonic', name: 'A receptor that hardly adapts', text: 'This one senses blood pressure. The curve settles high and the impulses go on, because the brain must always know the pressure. Such receptors are called tonic; touch is phasic.', try: { receptor: 1 } },
    ],
    now: (r, v) => `${n(v.t ?? 0, 1)} s after the start the generator potential is ${n(r.generator, 1)} mV and the fibre fires ${n(r.frequency)} times a second.`,
    mistake: 'Thinking the curve falls because the stimulus is getting weaker. The stimulus is steady; it is the receptor that has changed.',
    check: {
      question: 'The upright lines are close together at first and far apart later. What does the brain learn from that?',
      options: ['The response was strong at first and is weaker now', 'Each impulse is getting smaller as the time goes by', 'The nerve is carrying its impulses more slowly now'],
      because: 'Impulses never change in size. A stronger response is sent as more impulses a second, so spacing is the code.',
    },
  },
  'pain-gate': {
    title: 'Fast and slow pain',
    shows: 'The pain felt in the seconds after one injury, split into the two kinds that make it up.',
    y: {
      name: 'Pain felt (0 to 100)',
      what: 'Higher means more pain. It is a scale for comparing, not a measured unit.',
      why: 'The pain is the result of the injury and of what happens to it in the spinal cord, so it goes up the side.',
    },
    x: {
      name: 'Seconds after the injury',
      what: 'The injury happens at 0, once. Further right means later.',
      why: 'The two kinds of pain differ in when they come and how long they last. Time along the bottom is what separates them.',
    },
    parts: [
      { id: 'fast', name: 'The blue line: fast pain', text: 'Highest at once, then gone within seconds. Sharp and pricking, carried by Aδ fibres.' },
      { id: 'slow', name: 'The orange line: slow pain', text: 'Starts from nothing, builds and lasts. Burning and aching, carried by C fibres. Substance P is slow to build up and slow to be destroyed, and that gives the line its shape.' },
      { id: 'gate', name: 'Both lines lower: closing the gate', text: 'Here the area is being rubbed. Touch fibres block some of the pain signal in the dorsal horn, so both lines drop. The dashed line is the total before.', try: { rubbing: 80, t: 10 } },
    ],
    now: (r, v) => `${n(v.t ?? 0, 1)} s after the injury: fast pain ${n(r.fast)}, slow pain ${n(r.slow)}. The one that is higher is the pain you notice.`,
    mistake: 'Reading the two lines as two injuries. It is one injury, reported by two sets of fibres at different speeds.',
    check: {
      question: 'Where the two lines cross, what is happening?',
      options: ['Slow pain is taking over from the fading fast pain', 'The injury has healed and both pains have stopped', 'The gate has shut and is blocking both of the pains'],
      because: 'Before the crossing the fast pain is higher, after it the slow pain is. That is why a sharp pain turns into an ache.',
    },
  },
  'o2-dissociation': {
    title: 'The oxygen–haemoglobin dissociation curve',
    shows: 'How full haemoglobin is at every oxygen pressure. Blood travels along this line: to the right in the lungs, to the left in the tissues.',
    y: {
      name: 'Haemoglobin filled with O₂: saturation (%)',
      what: 'The share of the oxygen places that are taken. 100 means every place is full.',
      why: 'Haemoglobin responds to the oxygen around it. The response goes up the side.',
    },
    x: {
      name: 'PO₂, the oxygen pressure around the blood (mmHg)',
      what: 'How much oxygen is pushing to get in. About 100 in arterial blood, about 40 in venous blood.',
      why: 'The lungs and the tissues set the PO₂; haemoglobin only follows. What is set from outside goes along the bottom.',
    },
    parts: [
      { id: 'flat', name: 'The flat top', text: 'Above about 60 mmHg the line is nearly level. Even if the PO₂ in the lungs falls a good deal, the blood still leaves almost full: a safety margin.' },
      { id: 'steep', name: 'The steep part', text: 'Below about 60 mmHg a small fall in PO₂ lets go of a lot of oxygen. This is where the tissues work.' },
      { id: 'unload', name: 'From lungs to tissues', text: 'Follow the dark line from the Lungs level down to the curve at Tissues. The drop is the share of the oxygen that is given up.' },
      { id: 'p50', name: 'P50: half full', text: 'Go across from 50% to the curve and down: about 26.6 mmHg. A higher P50 means haemoglobin holds oxygen more loosely.' },
      { id: 'shift', name: 'The curve moves right', text: 'Hot, acid muscle with a high CO₂. At the same PO₂ haemoglobin is less full, so it has let go of more. The dashed line is the normal curve.', try: { temp: 39, ph: 7.25, pco2: 55 } },
    ],
    now: (r, v) => `At a PO₂ of ${n(v.po2 ?? 0)} mmHg, go up to the line and across: haemoglobin is ${n(r.sat)}% full.`,
    mistake: 'Reading a shift to the right as “more oxygen carried”. The curve is lower at every PO₂, which means less is held and more is released.',
    check: {
      question: 'The curve shifts to the right. At the PO₂ of the tissues, what happens?',
      options: ['Haemoglobin is less full, so more oxygen is released', 'Haemoglobin is more full, so less oxygen is released', 'Nothing changes there, because only the lungs matter'],
      because: 'Go up from 40 mmHg: you meet the shifted curve lower down. Less oxygen is held, so more has gone to the tissue.',
    },
  },
  'menstrual-cycle': {
    title: 'The hormones of the cycle',
    shows: 'Four hormones over 28 days. The dashed lines come from the pituitary (FSH and LH), the solid ones from the ovary (estradiol and progesterone).',
    y: {
      name: 'Level of each hormone, % of its own peak',
      what: '100 is the highest that this hormone gets in this cycle.',
      why: 'The level is what goes up and down, so it goes up the side. The hormones are measured in different units, so each one is compared with its own highest value. The graph then shows when each one peaks.',
    },
    x: {
      name: 'Day of the cycle',
      what: 'Day 1 is the first day of bleeding, because that is a day everyone can date. Ovulation is about day 14.',
      why: 'The question is which hormone comes before which, so the days go along the bottom.',
    },
    parts: [
      { id: 'phases', name: 'The band at the top', text: 'What the lining of the uterus is doing: bleeding, growing (proliferative), then ready for an embryo (secretory). The dashed upright line is day 14.' },
      { id: 'estradiol', name: 'Estradiol, solid green', text: 'It rises as the follicle grows and peaks just before ovulation. It is this high level that sets off the LH surge.' },
      { id: 'lh', name: 'LH, dashed red', text: 'Low and flat, then one sharp spike: the surge. Ovulation follows it.' },
      { id: 'fsh', name: 'FSH, dashed blue', text: 'A little higher in the first days, when it starts follicles growing, with a peak at the time of the surge.' },
      { id: 'progesterone', name: 'Progesterone, solid orange', text: 'Almost nothing before ovulation, then a broad hill that peaks about day 21. It comes from the corpus luteum, so it proves that ovulation happened.' },
    ],
    now: (_r, v) => {
      const share = (key: 'e2' | 'p4') => (100 * hormonesOn(v.day, v.condition)[key]) / Math.max(...CYCLE_DAYS.map((day) => hormonesOn(day, v.condition)[key]));
      return `The yellow line is on day ${n(v.day)}: estradiol is at ${n(share('e2'))}% of its peak and progesterone at ${n(share('p4'))}% of its own.`;
    },
    mistake: 'Comparing the height of one hormone with another. Each has its own scale, so only the timing can be compared between them.',
    check: {
      question: 'In one cycle the orange progesterone hill is missing. What does that suggest?',
      options: ['There was no ovulation, so no corpus luteum was formed', 'There is a pregnancy, so progesterone is not needed', 'The LH surge was larger than it is in a normal cycle'],
      because: 'Progesterone comes from the corpus luteum, and that forms only from a follicle that has ovulated.',
    },
  },
  'gut-muscle': {
    title: 'Slow waves and spikes',
    shows: 'The voltage across the membrane of gut muscle over 40 seconds. It never rests at one level: it rolls up and down in slow waves.',
    y: {
      name: 'Membrane potential (mV)',
      what: 'How negative the inside of the cell is. The numbers are negative: up means less negative, which is closer to firing.',
      why: 'The voltage is what the pacemaker cells, the nerves and stretch all change, so it goes up the side.',
    },
    x: {
      name: 'Time (s)',
      what: 'Further right means later.',
      why: 'The slow waves are a rhythm, and you can only see a rhythm against time. Count the waves in 20 seconds and multiply by three: waves a minute.',
    },
    parts: [
      { id: 'waves', name: 'The rolling blue line: slow waves', text: 'Made by the interstitial cells of Cajal. On their own they hardly make the muscle contract; they only decide when it may.' },
      { id: 'threshold', name: 'The dashed line: threshold', text: 'Only a wave whose top reaches this line can carry spikes.' },
      { id: 'spikes', name: 'The red lines: spikes', text: 'Action potentials on the top of a wave. These cause the contraction: more spikes on a wave, a stronger squeeze.' },
      { id: 'quiet', name: 'The whole line moves down', text: 'Noradrenaline makes the inside more negative. The waves keep the same rhythm, but their tops miss the threshold: no spikes, no squeeze.', try: { input: 3 } },
    ],
    now: (r) => (r.spikes ? `There are ${n(r.freq)} slow waves a minute, and each top crosses the threshold and carries ${n(r.spikes)} spikes.` : `There are ${n(r.freq)} slow waves a minute, but the tops stay below the threshold, so there are no spikes.`),
    mistake: 'Counting every slow wave as a contraction. A wave without spikes gives almost none.',
    check: {
      question: 'ACh moves the whole blue line up. Why does the muscle squeeze harder?',
      options: ['The tops go further past threshold, so they carry more spikes', 'The slow waves come faster, so there are more of them', 'The threshold itself is lowered, so any wave will fire'],
      because: 'The rhythm belongs to the pacemaker cells and stays the same. A higher line means more of each wave is above threshold.',
    },
  },
  'glucose-insulin': {
    title: 'The glucose tolerance curve',
    shows: 'Blood glucose for four hours after a glucose drink. The solid line is the person on screen, the dashed one a healthy person after the same drink.',
    y: {
      name: 'Blood glucose (mmol/L)',
      what: 'How much glucose is in the blood. About 5 is a normal fasting level.',
      why: 'The glucose level is what the drink and the insulin change, so it goes up the side.',
    },
    x: {
      name: 'Minutes after the drink',
      what: 'The drink is taken at 0. Further right means later.',
      why: 'The test asks how fast the body clears the glucose, and fast or slow can only be read against time.',
    },
    parts: [
      { id: 'rise', name: 'The rise', text: 'Glucose is coming in from the gut faster than the cells take it up.' },
      { id: 'fall', name: 'The fall', text: 'Insulin has gone up: cells take in glucose and the liver stops releasing it. The steeper the fall, the better insulin is working.' },
      { id: 'urine', name: 'The dashed line at 10', text: 'Above about 10 mmol/L the kidney tubules cannot take all the glucose back, and it appears in the urine. The value is from the textbook.' },
      { id: 'type1', name: 'Without insulin: type 1 diabetes', text: 'The line starts high, climbs further and stays up, far from the healthy dashed line. The space between the two is what insulin normally does.', try: { diabetes: 1 } },
    ],
    now: (r, v) => `${n(v.time ?? 0)} minutes after the drink: up to the line and across, glucose is ${n(r.glucose, 1)} mmol/L.`,
    mistake: 'Looking only at the highest point. How long the line stays up matters as much: it is the slow return that shows insulin is not working.',
    check: {
      question: 'Two people start at 5 mmol/L and one is still at 11 after two hours. What is different in that person?',
      options: ['Glucose is leaving the blood slowly, so insulin is failing', 'Glucose was absorbed faster because the gut is healthier', 'The kidneys have added glucose back into the blood'],
      because: 'The late part of the curve shows clearance. It stays high when there is too little insulin or the cells do not respond to it.',
    },
  },
  'cerebellar-reach': {
    title: 'The path of the finger',
    shows: 'Where the finger is, moment by moment, as it reaches for a target: like the finger–nose test, drawn as a line.',
    y: {
      name: 'Where the finger is: from Start to Target',
      what: 'The distance moved. Above the Target band the finger has gone too far.',
      why: 'The position is what the movement changes, so it goes up the side. The target can then be drawn as a level that the line should stop at.',
    },
    x: {
      name: 'Time (s)',
      what: 'Further right means later in the same reach.',
      why: 'A tremor is a movement to and fro in time. With time along the bottom each swing becomes a wave that you can count.',
    },
    parts: [
      { id: 'reach', name: 'The line', text: 'Steep means the finger is moving fast, level means it has stopped. A healthy reach is one smooth rise that levels off.' },
      { id: 'target', name: 'The green band', text: 'On target, give or take 5%. A good reach enters the band and stays in it.' },
      { id: 'swings', name: 'Waves around the band', text: 'The cerebellum is damaged here. The finger goes past the target, comes back too far, and swings to and fro: overshoot, then intention tremor.', try: { cerebellum: 10 } },
    ],
    now: (r) => (r.overshoot >= 1 ? `The top of the line is ${n(r.overshoot)}% past the target, and it swings past ${n(r.swings)} times.` : 'The line rises to the green band and stays in it: no overshoot.'),
    mistake: 'Taking the waves for a sideways shake. Up and down on this graph is to and fro along the reach, beyond the target and back.',
    check: {
      question: 'The line climbs above the green band and then comes back to it. What did the finger do?',
      options: ['It went past the target and had to come back', 'It stopped short and then made a second reach', 'It arrived late because the movement was slow'],
      because: 'Above the band is beyond the target. Going past it is dysmetria, the past-pointing of the finger–nose test.',
    },
  },
  'basal-ganglia': {
    title: 'The path of the hand',
    shows: 'A person tries to move one hand smoothly from A to B. The line is where the hand really is.',
    y: {
      name: 'Where the hand is: from A to B',
      what: 'A is the start and B, the dashed level, is where it should end.',
      why: 'The position is what the brain is trying to control, so it goes up the side.',
    },
    x: {
      name: 'Time (s)',
      what: 'The person is told to move at 0. Further right means later.',
      why: 'Slow, late and jerky are all about time. Along the bottom they become a gentle slope, a flat start and a wavy line.',
    },
    parts: [
      { id: 'move', name: 'A normal movement', text: 'The line leaves A at once, rises smoothly and stays at B.' },
      { id: 'wait', name: 'A flat start: trouble starting', text: 'Dopamine is low here, as in Parkinson’s. The brake is too strong, so the line stays at A for a while, then climbs slowly (bradykinesia), with small ripples of tremor.', try: { dopamine: 20 } },
      { id: 'extra', name: 'Waves that were not asked for', text: 'Striatal neurons are lost here, as in Huntington’s. The brake is too weak and the hand wanders before, during and after the movement: chorea.', try: { striatum: 30 } },
    ],
    now: (r) => `The brake is ${n(r.brake)}% of normal and the movement runs at ${n(r.speed)}% speed; unwanted movement is ${n(r.involuntary)}%.`,
    mistake: 'Calling a gentle slope “weak”. Slope is speed, not strength: in Parkinson’s the muscles still have their power, but the movement is slow.',
    check: {
      question: 'The line stays flat at A for half a second and then rises gently. What is the problem?',
      options: ['The movement starts late and is slow: too much brake', 'The movement is too large and wild: too little brake', 'The hand reaches B and cannot be held still there'],
      because: 'Flat at the start means no movement yet, and a gentle slope means slow. Both come from too much brake, as in Parkinson’s.',
    },
  },
  'hearing-loss': {
    title: 'The audiogram',
    shows: 'The softest sound a person can hear at each pitch. It is drawn upside down compared with most graphs: the lower the line, the worse the hearing.',
    y: {
      name: 'Softest sound heard (dB HL)',
      what: 'How loud a tone must be before it is heard. 0 is at the top; further down the tone has to be louder.',
      why: 'The threshold is what the test measures, so it goes up the side. It is turned over so that good hearing is high and a loss looks like a fall.',
    },
    x: {
      name: 'Pitch of the sound (Hz)',
      what: 'Low notes on the left, high notes on the right. Each step is a doubling of the frequency.',
      why: 'The tester chooses the pitch and the person answers. What the tester chooses goes along the bottom.',
    },
    parts: [
      { id: 'normal', name: 'The green band: normal', text: 'Thresholds of 20 dB or less. Every point inside it is normal hearing (textbook value).' },
      { id: 'air', name: 'The circles: air conduction', text: 'Sound through headphones: it must pass the outer ear, the middle ear, the inner ear and the nerve. A fault in any of them lowers this line.' },
      { id: 'bone', name: 'The brackets: bone conduction', text: 'Sound from a vibrator on the skull goes straight to the inner ear. It skips the outer and middle ear.' },
      { id: 'gap', name: 'A gap between the two lines', text: 'Ear wax blocks the air route here, but the bone route is fine. The inner ear is healthy and the sound just cannot reach it: a conductive loss.', try: { condition: 1 } },
      { id: 'notch', name: 'Both lines fall together', text: 'Noise damage, with a dip at 4000 Hz. Air and bone are equally bad, so the fault is in the inner ear or the nerve: a sensorineural loss.', try: { condition: 3 } },
    ],
    now: (r) => `On average air conduction needs ${n(r.air)} dB and bone conduction ${n(r.bone)} dB: a gap of ${n(r.gap)} dB.`,
    mistake: 'Thinking a point near the bottom means louder or better hearing. It means the sound had to be made that loud before it was noticed.',
    check: {
      question: 'The circles are at 40 dB and the brackets at 5 dB. Where is the fault?',
      options: ['In the outer or middle ear, because bone conduction is normal', 'In the cochlea, because the air conduction is poor', 'In the auditory nerve, because the two lines differ'],
      because: 'Bone conduction tests the inner ear and nerve, and it is normal. Only the air route is blocked, so the loss is conductive.',
    },
  },
};
