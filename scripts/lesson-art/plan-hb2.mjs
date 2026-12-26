// The picture of every HB2 lesson: topic -> its colour, then lesson number -> drawing name or emoji (see plan.mjs).
const TOPICS = {
  'fatty-acid-biosynthesis': ['biochemistry', { 1: 'chainCut', 2: '🗺️', 3: 'addCarbon', 4: 'synthase', 5: 'threeSteps', 6: 'buildBreak', 7: 'chainGrow', 8: 'nadphCycle' }],
  'cholesterol-and-bile-biosynthesis': ['biochemistry', { 1: 'sterol', 2: 'sixCarbon', 3: 'chainToRings', 4: '🎚️', 5: 'micelle' }],
  'heme-metabolism': ['biochemistry', { 1: 'porphyrin', 2: 'pyrroles', 3: 'ironIn', 4: 'feedback', 5: 'lead', 6: 'colourDrops', 7: 'jaundiceEye' }],
  'oxygen-carriers': ['biochemistry', { 1: 'myoglobin', 2: 'ironSite', 3: 'haemoglobin', 4: 'bohr', 5: 'targetCells' }],
  'blood-coagulation-and-fibrinolysis': ['biochemistry', { 1: 'cascade', 2: 'clot', 3: 'vitaminK', 4: '✂️' }],
  'hormones-endocrine-biochemistry': ['biochemistry', { 1: 'hormoneTravel', 2: 'secondMessenger', 3: 'steroidToNucleus' }],
  'inborn-errors-of-metabolism': ['biochemistry', { 1: 'blockedPath', 2: 'bloodSpots', 3: '🩺', 4: 'wrongKey', 5: 'blockedChannel', 6: '🧱', 7: 'sickle' }],
  'collagen-synthesis': ['biochemistry', { 1: 'connective', 2: 'tripleHelix', 3: 'hydroxyChain', 4: 'fibrils', 5: '🍊', 6: 'springs' }],
  'free-radicals-and-oxygen-toxicity': ['biochemistry', { 1: 'radical', 2: 'rosSteps', 3: 'membraneHit', 4: '🛡️', 5: '🏥', 6: '⏳', 7: '🍊' }],
  'amino-acid-metabolism': ['biochemistry', { 1: 'aminoAcid', 2: 'aaGroups', 3: 'swapN', 4: 'ammonia', 5: 'ureaCycle', 6: 'branched', 7: 'phenol', 8: 'disulfide', 9: 'oneCarbon' }],
  'nucleic-acids': ['biochemistry', { 1: 'nucleotide', 2: 'purine', 3: '♻️', 4: 'pyrimidine', 5: 'dna', 6: 'fork', 7: 'dnaBreak', 8: 'transcription', 9: 'ribosome', 10: 'operon', 11: 'toggle', 12: '🎗️', 13: 'plasmid', 14: 'gel' }],
  immunology: ['biochemistry', { 1: '📜', 2: '🛡️', 3: '🦠', 4: 'whiteCells', 5: 'cytokines', 6: 'antigen', 7: 'antibody', 8: 'antibodyTrio', 9: 'complementPore', 10: 'phage', 11: '🤧' }],
  'vitamin-a-and-vision': ['biochemistry', { 1: '🥕', 2: 'rhodopsin', 3: 'rodCone' }],
  'biochemistry-practicals': ['biochemistry', { 1: '🧪', 2: '🩸', 3: 'membraneHit', 4: '🍋' }],

  'cardiovascular-physiology': ['physiology', { 1: 'heart', 2: '🩺', 3: 'starling', 4: 'vesselFlow', 5: 'capillaryBed', 6: '🎛️', 7: '📉', 8: '🗺️', 9: 'ecg' }],
  'respiratory-physiology': ['physiology', { 1: 'lungs', 2: 'spirogram', 3: 'loop', 4: 'alveolus', 5: 'o2Curve', 6: 'bohr', 7: 'gasExchange', 8: '🧠', 9: '🏔️' }],
  'central-nervous-system': ['physiology', { 1: 'neuron', 2: '🦵', 3: '🖐️', 4: '⚡', 5: 'cordSection', 6: '🏃', 7: '🤸', 8: '🚦', 9: '🧠', 10: '😨' }],
  endocrinology: ['physiology', { 1: 'hormoneTravel', 2: '💧', 3: '📏', 4: 'thyroid', 5: 'adrenal', 6: 'islet', 7: 'calcium', 8: '🌙' }],
  'gastrointestinal-physiology': ['physiology', { 1: 'gutWall', 2: 'villi', 3: '💧', 4: 'stomach', 5: 'acinus', 6: '🎛️', 7: 'peristalsis', 8: 'colon', 9: 'liver' }],
  'renal-physiology': ['physiology', { 1: 'kidney', 2: 'glomerulus', 3: 'tubule', 4: 'henle', 5: 'dipstick', 6: 'bladder', 7: 'phScale' }],
  'reproductive-physiology': ['physiology', { 1: 'testis', 2: 'sperm', 3: 'feedback', 4: '♂️', 5: 'follicle', 6: 'hormoneWaves', 7: '🗓️', 8: '🌱', 9: 'blastocyst', 10: '🤱' }],
  'special-senses': ['physiology', { 1: 'eye', 2: '👓', 3: 'rodCone', 4: '👁️', 5: 'colourMix', 6: '👂', 7: 'cochlea', 8: 'canals', 9: '👅', 10: '👃' }],
  'physiology-practicals': ['physiology', { 1: '🩸', 2: 'neuron', 3: '💉' }],
  'metabolism-and-temperature': ['physiology', { 1: '🔥', 2: '🍎', 3: '🌡️', 4: '🤒' }],

  organology: ['anatomy', { 1: 'liver', 2: 'gutWall', 3: '🔢', 4: '🔬', 5: '🔍' }],
  'general-anatomy': ['anatomy', { 1: '🧍', 2: '🦴', 3: '💀', 4: '🩻', 5: 'joint' }],
  'cardiovascular-system-gross': ['anatomy', { 1: 'mediastinum', 2: 'pericardium', 3: '🫀', 4: 'chambers', 5: 'heart', 6: 'vesselWall', 7: 'aorta' }],
  'respiratory-system-gross': ['anatomy', { 1: '👃', 2: '🗣️', 3: 'trachea', 4: 'ribs', 5: '🌬️', 6: 'pleura', 7: 'lungs' }],
  'gastrointestinal-system-gross': ['anatomy', { 1: 'gridNine', 2: 'rectus', 3: '🏋️', 4: 'vertebra', 5: 'stomach', 6: 'smallIntestine', 7: 'colon', 8: 'liver', 9: 'gutArteries', 10: 'portal' }],
  'urinary-system-gross': ['anatomy', { 1: 'kidneyPair', 2: 'kidney', 3: 'ureters', 4: 'bladder', 5: '🚻' }],
  'upper-limb': ['anatomy', { 1: '🦴', 2: 'shoulderJoint', 3: '💪', 4: '💉', 5: '✋', 6: 'plexus' }],
  'head-and-neck': ['anatomy', { 1: '🧣', 2: '🙂', 3: '👁️', 4: '💀', 5: '👃', 6: '👂', 7: '👅', 8: 'numerals', 9: 'numeralsTwo', 10: '🗣️' }],
  neuroanatomy: ['anatomy', { 1: '🧠', 2: '🗺️', 3: '📡', 4: '🌡️', 5: 'circleWillis', 6: 'meninges', 7: '🩸', 8: 'bleed' }],
  histology: ['anatomy', { 1: 'columnar', 2: 'connective', 3: 'osteon', 4: 'striated', 5: 'skin', 6: 'glomerulus', 7: 'duct' }],
  'cardiovascular-system-micro': ['anatomy', { 1: 'cardiacMuscle', 2: 'artery', 3: 'capillary', 4: 'vein' }],
  'respiratory-system-micro': ['anatomy', { 1: 'ciliated', 2: 'tracheaRing', 3: 'bronchiole', 4: 'alveoli' }],
  'gastrointestinal-system-micro': ['anatomy', { 1: 'stratified', 2: '👅', 3: 'tooth', 4: 'gutWall', 5: 'villi', 6: 'lobule' }],
  embryology: ['anatomy', { 1: 'fertilization', 2: 'cleavage', 3: 'bilaminar', 4: 'threeLayers', 5: 'neuralTube', 6: 'placenta', 7: 'cord', 8: 'duct', 9: 'follicle', 10: '🤰', 11: 'ivf', 12: 'chambers', 13: 'smallIntestine', 14: '👄', 15: 'kidneyPair', 16: '👶', 17: 'sperm', 18: 'blastocyst' }],
};

export const HB2_PLAN = Object.fromEntries(Object.entries(TOPICS).flatMap(([topic, [, lessons]]) => Object.entries(lessons).map(([n, what]) => [`${topic}-${n}`, what])));
/** The colour an HB2 lesson's picture is drawn on. */
export const HB2_GROUND = Object.fromEntries(Object.entries(TOPICS).flatMap(([topic, [ground, lessons]]) => Object.keys(lessons).map((n) => [`${topic}-${n}`, ground])));
