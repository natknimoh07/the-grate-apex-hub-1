// The 3D scenes of the Anatomy drills, built by build.mjs. In the atlas the right side is −x,
// up is +y and the front is +z (metres; a standing body, palms forward).
//
//   parts    id → part(file, name, from, options). `from` names atlas meshes (text or a pattern).
//            options: labelAt [x, y, z], where its name sits; swell metres (thin nerves and vessels made thicker); clip [[axis, from, to]…] keeps a band; color; keep (share of triangles).
//   ctx(…)   a part drawn faintly to show where you are; it cannot be tapped.
//   points   named places: a landmark of the atlas (['Medial malleolus', 'R']) or [x, y, z].
//   view     dir: where the camera sits (x, y, z); fit: part ids to frame; zoom: 1 = framed.
//   fine     the parts are small or crowded, so the app says it is easier on a computer.
//
// Bump MODEL_REVISION after rebuilding, so browsers fetch the new files.
export const MODEL_REVISION = '1';

const SHADES = {
  bone: ['#ead9b6', '#d9c08f', '#f3e8cf', '#c9ad7c', '#e2cda6'],
  joint: ['#d8d3c4', '#bfc9cf'],
  muscle: ['#b5483f', '#cc6a55', '#963a38', '#d98570', '#a9553f'],
  nerve: ['#e8bd35', '#d99a26', '#f0d06a', '#c9a02c'],
  artery: ['#c2302c', '#dc5a48', '#a32228', '#e07a5f'],
  vein: ['#3f5fae', '#6b86c9', '#2f4688', '#5574b8'],
  viscera: ['#d98c80', '#c9707a', '#e2ac8c', '#b86a5c', '#d6a06a'],
  lymph: ['#7fae7a'],
};
const VEIN = /vein|vena|venous|sinus/i;
const list = (from) => (Array.isArray(from) ? from : [from]);
const part = (file, name, from = name, options = {}) => ({ file, name, from: list(from), ...options });
const ctx = (file, from, opacity = 0.18, options = {}) => ({ file, name: '', from: list(from), context: opacity, ...options });
const bone = (name, from, options) => part('bone', name, from, options);
const muscle = (name, from, options) => part('muscle', name, from, options);
const nerve = (name, from, options) => part('nerve', name, from, options);
const vessel = (name, from, options) => part('vessel', name, from, options);
const viscera = (name, from, options) => part('viscera', name, from, options);

const art = (name, from, options = {}) => part('vessel', name, from, { swell: 0.0013, ...options });

/** Gives each part a colour of its tissue, a little different from its neighbours. */
function scene(definition) {
  const used = {};
  for (const one of Object.values(definition.parts)) {
    if (one.color) continue;
    const kind = one.file === 'vessel' ? (VEIN.test(one.name || String(one.from[0])) ? 'vein' : 'artery') : one.file;
    used[kind] = used[kind] ?? 0;
    one.color = one.context !== undefined ? SHADES[kind][0] : SHADES[kind][used[kind]++ % SHADES[kind].length];
  }
  return definition;
}

const HAND = /^(\w+ metacarpal bone|(proximal|middle|distal) phalanx of \w+ finger of hand)\.r$/i;
const CARPALS = /^(scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate) bone\.r$/i;
const RIBS = /^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib\.(r|l)$/i;
const RIBS_R = /^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib\.r$/i;
const COSTAL = /^costal cartilage of \w+ rib\.(r|l)$/i;
const VERTEBRAE = /^(vertebra |atlas \(c1\)|axis \(c2\))/i;
const TARSALS = /^(talus|calcaneus|navicular bone|cuboid bone|(medial|intermediate|lateral) cuneiform bone)\.r$/i;
const SKULL = /^(frontal bone|occipital bone|sphenoid bone|ethmoid bone|(parietal|temporal|zygomatic|nasal|lacrimal|palatine) bone\.(r|l)|maxilla\.(r|l)|inferior nasal concha bone\.(r|l)|vomer)$/i;
const HEART = /^(left ventricle|right ventricle|left atrium|right atrium)$/i;
const LUNGS = /^(superior|middle|inferior) lobe of (right|left) lung$/i;

export const SCENES = {
  // ── Upper limb ─────────────────────────────────────────────────────────────
  carpus: scene({
    label: 'The bones of the right wrist, from the front',
    parts: {
      scaphoid: bone('Scaphoid', 'Scaphoid bone.r'), lunate: bone('Lunate', 'Lunate bone.r'), triquetrum: bone('Triquetrum', 'Triquetrum bone.r'), pisiform: bone('Pisiform', 'Pisiform bone.r'),
      trapezium: bone('Trapezium', 'Trapezium bone.r'), trapezoid: bone('Trapezoid', 'Trapezoid bone.r'), capitate: bone('Capitate', 'Capitate bone.r'), hamate: bone('Hamate', 'Hamate bone.r'),
      radius: bone('Radius', 'Radius.r', { clip: [['y', null, 0.93]] }), ulna: bone('Ulna', 'Ulna.r', { clip: [['y', null, 0.93]] }),
      hand: ctx('bone', HAND, 0.35, { clip: [['y', 0.775, null]] }),
    },
    view: { dir: [-0.25, 0, 1], fit: ['scaphoid', 'lunate', 'triquetrum', 'pisiform', 'trapezium', 'trapezoid', 'capitate', 'hamate'], zoom: 0.8 },
  }),
  elbow: scene({
    label: 'The right cubital fossa, from the front',
    clip: [['y', 0.98, 1.22]],
    parts: {
      medianNerve: nerve('Median nerve', 'Median nerve.r'), brachialArtery: vessel('Brachial artery', 'Brachial artery.r'),
      biceps: muscle('Biceps brachii', ['Long head of biceps brachii.r', 'Short head of biceps brachii.r']), radialNerve: nerve('Radial nerve', ['Radial nerve.r', 'Deep branch of radial nerve.r', 'Superficial branch of radial nerve.r']),
      ulnarNerve: nerve('Ulnar nerve', 'Ulnar nerve.r'), cubitalVein: vessel('Median cubital vein', 'Median cubital vein.r'), cephalicVein: vessel('Cephalic vein', 'Cephalic vein.r'), basilicVein: vessel('Basilic vein', 'Basilic vein.r'),
      brachialis: muscle('Brachialis', 'Brachialis muscle.r'), pronatorTeres: muscle('Pronator teres', ['Superficial head of pronator teres.r', 'Deep head of pronator teres.r']), brachioradialis: muscle('Brachioradialis', 'Brachioradialis muscle.r'),
      radius: bone('Radius', 'Radius.r'), ulna: bone('Ulna', 'Ulna.r'), humerus: bone('Humerus', 'Humerus.r'),
      annular: part('joint', 'Annular ligament of the radius', 'Annular ligament of radius.r', { color: '#4f8fa8' }),
    },
    points: { epicondyle: ['Medial epicondyle of humerus', 'R'], radialHead: ['Head of radius', 'R'], coronoid: ['Coronoid process of ulna', 'R'] },
    view: { dir: [-0.1, 0.05, 1] },
  }),
  'limb-nerves': scene({
    label: 'The nerves of the right upper limb',
    fine: true,
    parts: {
      axillary: nerve('Axillary nerve', [/^axillary nerve\.r$/i, 'Muscular branches of axillary nerve.r', 'Superior lateral brachial cutaneous nerve.r'], { color: '#e8bd35', swell: 0.0016 }),
      radial: nerve('Radial nerve', ['Radial nerve.r', 'Muscular branches of radial nerve.r', 'Deep branch of radial nerve.r'], { color: '#e2772e', swell: 0.0016 }),
      superficialRadial: nerve('Superficial branch of the radial nerve', 'Superficial branch of radial nerve.r', { color: '#f3b27a', swell: 0.0016 }),
      posteriorInterosseous: nerve('Posterior interosseous nerve', 'Posterior interosseous nerve of forearm.r', { color: '#b8551b', swell: 0.0016 }),
      median: nerve('Median nerve', ['Median nerve.r', 'Muscular branches of median nerve.r', 'Common palmar digital branches of median nerve.r', 'Proper palmar digital branches of median nerve.r', 'Palmar branch of median nerve.r'], { color: '#3f9d63', swell: 0.0016 }),
      anteriorInterosseous: nerve('Anterior interosseous nerve', 'Anterior interosseous nerve of forearm.r', { color: '#1f6b8f', swell: 0.0016 }),
      ulnar: nerve('Ulnar nerve', ['Ulnar nerve.r', 'Superficial branch of ulnar nerve.r', 'Deep branch of ulnar nerve.r', 'Muscular branches of ulnar nerve.r', 'Dorsal branch of ulnar nerve.r'], { color: '#7a5bc0', swell: 0.0016 }),
      musculocutaneous: nerve('Musculocutaneous nerve', ['Musculocutaneous nerve.r', 'Lateral antebrachial cutaneous nerve.r'], { color: '#c94f7c', swell: 0.0016 }),
      suprascapular: nerve('Suprascapular nerve', 'Suprascapular nerve.r', { color: '#4aa8b5', swell: 0.0016 }), longThoracic: nerve('Long thoracic nerve', 'Long thoracic nerve.r', { color: '#d8443c', swell: 0.0016 }),
      thoracodorsal: nerve('Thoracodorsal nerve', 'Thoracodorsal nerve.r', { color: '#4461c4', swell: 0.0016 }), medialPectoral: nerve('Medial pectoral nerve', 'Medial pectoral nerve.r', { color: '#8a9a2b', swell: 0.0016 }),
      bones: ctx('bone', [/^(humerus|scapula|clavicle|radius|ulna)\.r$/i], 0.32), hand: ctx('bone', [CARPALS, HAND], 0.3), ribs: ctx('bone', RIBS_R, 0.12, { keep: 0.35 }),
      plexus: ctx('nerve', /(trunk|cord|division).* of brachial plexus\.r$|^roots of brachial plexus\.r$/i, 0.8, { swell: 0.0012 }),
      retinaculum: ctx('muscle', 'Flexor retinaculum of wrist.r', 0.5, { color: '#d9d2c0' }),
    },
    points: { surgicalNeck: [-0.183, 1.36, -0.02], midshaft: [-0.2, 1.24, -0.033], epicondyle: ['Medial epicondyle of humerus', 'R'], wrist: [-0.24, 0.85, 0.02], chestWall: [-0.135, 1.25, 0.0] },
    view: { dir: [-0.35, 0.05, 1], fit: ['axillary', 'radial', 'median', 'ulnar', 'suprascapular'] },
  }),
  'shoulder-back': scene({
    label: 'The right shoulder from behind',
    clip: [['y', 1.17, null]],
    parts: {
      supraspinatus: muscle('Supraspinatus', 'Supraspinatus muscle.r'), infraspinatus: muscle('Infraspinatus', 'Infraspinatus muscle.r'), teresMinor: muscle('Teres minor', 'Teres minor muscle.r'), teresMajor: muscle('Teres major', 'Teres major muscle.r'),
      tricepsLong: muscle('Long head of triceps', 'Long head of triceps brachii.r'), tricepsLateral: muscle('Lateral head of triceps', 'Lateral head of triceps brachii.r'),
      axillaryNerve: nerve('Axillary nerve', [/^axillary nerve\.r$/i, 'Muscular branches of axillary nerve.r', 'Superior lateral brachial cutaneous nerve.r']), radialNerve: nerve('Radial nerve', 'Radial nerve.r', { color: '#e2772e' }),
      suprascapularNerve: nerve('Suprascapular nerve', 'Suprascapular nerve.r'), circumflexHumeral: vessel('Posterior circumflex humeral artery', 'Posterior circumflex humeral artery.r'),
      deepBrachial: vessel('Profunda brachii artery', 'Deep brachial artery.r'), circumflexScapular: vessel('Circumflex scapular artery', 'Circumflex scapular artery.r'), suprascapularArtery: vessel('Suprascapular artery', 'Suprascapular artery.r'),
      scapula: bone('Scapula', 'Scapula.r'), humerus: bone('Humerus', 'Humerus.r'), clavicle: bone('Clavicle', 'Clavicle.r'),
    },
    view: { dir: [-0.15, 0.08, -1], fit: ['scapula', 'teresMajor', 'humerus'] },
  }),
  shoulder: scene({
    label: 'The right shoulder girdle, from the front',
    parts: {
      clavicle: bone('Clavicle', 'Clavicle.r'), scapula: bone('Scapula', 'Scapula.r'), humerus: bone('Humerus', 'Humerus.r', { clip: [['y', 1.2, null]] }), sternum: bone('Manubrium of the sternum', 'Manubrium of sternum'),
      deltoid: muscle('Deltoid', /^(acromial|clavicular|scapular spinal) part of deltoid muscle\.r$/i), pectoralisMinor: muscle('Pectoralis minor', 'Pectoralis minor muscle.r'), subscapularis: muscle('Subscapularis', 'Subscapularis muscle.r'), supraspinatus: muscle('Supraspinatus', 'Supraspinatus muscle.r'),
      axillaryArtery: vessel('Axillary artery', 'Axillary artery.r'), labrum: part('joint', 'Glenoid labrum', 'Glenoid labrum.r', { color: '#4f8fa8' }),
      ribs: ctx('bone', RIBS_R, 0.2, { keep: 0.4, clip: [['y', 1.2, null]] }),
    },
    points: { sternalEnd: [-0.022, 1.402, 0.042], acromialEnd: [-0.147, 1.419, -0.042], junction: [-0.107, 1.414, -0.03] },
    view: { dir: [-0.3, 0.12, 1], fit: ['clavicle', 'scapula', 'humerus'] },
  }),
  'limb-arteries': scene({
    label: 'The arteries of the right upper limb',
    parts: {
      subclavian: art('Subclavian artery', 'Right subclavian artery'), axillary: art('Axillary artery', 'Axillary artery.r'), brachial: art('Brachial artery', 'Brachial artery.r'),
      radial: art('Radial artery', 'Radial artery.r'), ulnar: art('Ulnar artery', 'Ulnar artery.r'), deepArch: art('Deep palmar arch', 'Deep palmar arch.r'), superficialArch: art('Superficial palmar arch', 'Superficial palmar arch.r'),
      deepBrachial: art('Profunda brachii artery', 'Deep brachial artery.r'), subscapular: art('Subscapular artery', 'Subscapular artery.r'), circumflexScapular: art('Circumflex scapular artery', 'Circumflex scapular artery.r'), suprascapular: art('Suprascapular artery', 'Suprascapular artery.r'),
      thoracoacromial: art('Thoracoacromial artery', ['Thoraco-acromial artery.r', 'Pectoral branches of thoraco-acromial artery.r']), lateralThoracic: art('Lateral thoracic artery', 'Lateral thoracic artery.r'), thoracodorsal: art('Thoracodorsal artery', 'Thoracodorsal artery.r'),
      bones: ctx('bone', [/^(humerus|scapula|clavicle|radius|ulna)\.r$/i], 0.3), hand: ctx('bone', [CARPALS, HAND], 0.28), rib: ctx('bone', 'First rib.r', 0.35), teresMajor: ctx('muscle', 'Teres major muscle.r', 0.3),
      brachioradialis: ctx('muscle', 'Brachioradialis muscle.r', 0.2),
    },
    points: { axillaryStart: [-0.1, 1.4, 0.0], wrist: [-0.276, 0.885, 0.022], snuffbox: [-0.291, 0.85, 0.012], webspace: [-0.289, 0.838, 0.008] },
    view: { dir: [-0.3, 0.05, 1], fit: ['subclavian', 'radial', 'ulnar', 'deepArch'] },
  }),
  'forearm-front': scene({
    label: 'The front of the right forearm',
    clip: [['y', 0.79, 1.17]],
    parts: {
      pronatorTeres: muscle('Pronator teres', ['Superficial head of pronator teres.r', 'Deep head of pronator teres.r']), fcr: muscle('Flexor carpi radialis', 'Flexor carpi radialis.r'), palmarisLongus: muscle('Palmaris longus', 'Palmaris longus muscle.r'), fcu: muscle('Flexor carpi ulnaris', ['Humeral head of flexor carpi ulnaris.r', 'Ulnar head of flexor carpi ulnaris.r']),
      fds: muscle('Flexor digitorum superficialis', ['Humero-ulnar head of flexor digitorum superficialis.r', 'Radial head of flexor digitorum superficialis.r'], { color: '#d0805a' }),
      fdp: muscle('Flexor digitorum profundus', 'Flexor digitorum profundus.r', { color: '#7f3340' }), fpl: muscle('Flexor pollicis longus', 'Flexor pollicis longus.r', { color: '#a34a63' }), pronatorQuadratus: muscle('Pronator quadratus', 'Pronator quadratus.r', { color: '#c4665f' }),
      bones: ctx('bone', [/^(humerus|radius|ulna)\.r$/i], 0.9), hand: ctx('bone', [CARPALS, HAND], 0.7),
    },
    view: { dir: [0, 0, 1] },
  }),

  // ── General anatomy ────────────────────────────────────────────────────────
  spine: scene({
    label: 'The vertebral column from the right side',
    parts: {
      cervical: bone('Cervical region', [/^(atlas \(c1\)|axis \(c2\)|vertebra c\d)$/i], { color: '#e0a458' }), thoracic: bone('Thoracic region', /^vertebra t\d+$/i, { color: '#7fae8a' }), lumbar: bone('Lumbar region', /^vertebra l\d$/i, { color: '#6d94c9' }), sacral: bone('Sacral region', 'Sacrum', { color: '#c96f6f' }), coccygeal: bone('Coccygeal region', 'Coccyx', { color: '#9a76bd' }),
      skull: ctx('bone', SKULL, 0.12, { keep: 0.25 }), hips: ctx('bone', /^hip bone\.(r|l)$/i, 0.14, { keep: 0.3 }), discs: ctx('joint', /^intervertebral disc/i, 0.6, { keep: 0.5 }),
    },
    view: { dir: [-1, 0.02, 0.12], fit: ['cervical', 'coccygeal', 'thoracic'] },
  }),
  thorax: scene({
    label: 'The thoracic cage from the front',
    parts: {
      manubrium: bone('Manubrium', 'Manubrium of sternum'), body: bone('Body of the sternum', 'Body of sternum'), xiphoid: bone('Xiphoid process', 'Xiphoid process', { color: '#c96f6f' }),
      clavicles: bone('Clavicle', /^clavicle\.(r|l)$/i), trueRibs: bone('True ribs (1–7)', /^(first|second|third|fourth|fifth|sixth|seventh) rib\.(r|l)$/i, { color: '#cdb78a' }), falseRibs: bone('False ribs (8–12)', /^(eighth|ninth|tenth|eleventh|twelfth) rib\.(r|l)$/i, { color: '#a98f5f' }),
      cartilages: part('bone', 'Costal cartilages', COSTAL, { color: '#a9c6d2' }), vertebrae: ctx('bone', /^vertebra t\d+$/i, 0.4, { keep: 0.4 }),
    },
    view: { dir: [0.05, 0, 1] },
  }),
  'lower-limb': scene({
    label: 'The skeleton of the right lower limb',
    parts: {
      hip: bone('Hip bone', 'Hip bone.r'), femur: bone('Femur', 'Femur.r'), patella: bone('Patella', 'Patella.r'), tibia: bone('Tibia', 'Tibia.r'), fibula: bone('Fibula', 'Fibula.r', { color: '#b98f5a' }),
      talus: bone('Talus', 'Talus.r', { color: '#8fb0a0' }), calcaneus: bone('Calcaneus', 'Calcaneus.r', { color: '#6f9f94' }), otherTarsals: bone('Navicular, cuboid and cuneiforms', /^(navicular bone|cuboid bone|(medial|intermediate|lateral) cuneiform bone)\.r$/i, { color: '#a5c4b4' }),
      metatarsus: bone('Metatarsals', /^\w+ metatarsal bone\.r$/i, { color: '#7f97c4' }), phalanges: bone('Phalanges of the toes', /phalanx of \w+ finger of foot\.r$/i, { color: '#b183b8' }),
    },
    points: { medialMalleolus: ['Medial malleolus', 'R'], bigToe: [-0.05, 0.02, 0.1] },
    view: { dir: [-0.55, 0.05, 1] },
  }),
  ankle: scene({
    label: 'The bones of the right ankle and foot, from the inner side',
    clip: [['y', null, 0.2]],
    parts: {
      tibia: bone('Tibia', 'Tibia.r'), fibula: bone('Fibula', 'Fibula.r', { color: '#b98f5a' }), talus: bone('Talus', 'Talus.r', { color: '#8fb0a0' }), calcaneus: bone('Calcaneus', 'Calcaneus.r', { color: '#6f9f94' }),
      navicular: bone('Navicular', 'Navicular bone.r', { color: '#c4a5cf' }), cuboid: bone('Cuboid', 'Cuboid bone.r', { color: '#cf9f8a' }), cuneiforms: bone('Cuneiforms', /^(medial|intermediate|lateral) cuneiform bone\.r$/i, { color: '#a5b8d8' }),
      metatarsus: bone('Metatarsals', /^\w+ metatarsal bone\.r$/i, { color: '#e2cda6' }), phalanges: bone('Phalanges of the toes', /phalanx of \w+ finger of foot\.r$/i, { color: '#c9ad7c' }),
    },
    points: { medialMalleolus: ['Medial malleolus', 'R'] },
    view: { dir: [0.75, 0.2, 0.75] },
  }),
  skeleton: scene({
    label: 'The whole skeleton',
    keep: 0.3, error: 0.0012,
    parts: {
      skull: bone('Skull', [SKULL, 'Mandible']), vertebrae: bone('Vertebral column', [VERTEBRAE, 'Sacrum', 'Coccyx']), sternum: bone('Sternum', ['Manubrium of sternum', 'Body of sternum', 'Xiphoid process']), ribs: bone('Ribs', RIBS),
      clavicle: bone('Clavicle', /^clavicle\.(r|l)$/i), scapula: bone('Scapula', /^scapula\.(r|l)$/i), humerus: bone('Humerus', /^humerus\.(r|l)$/i), radius: bone('Radius', /^radius\.(r|l)$/i), ulna: bone('Ulna', /^ulna\.(r|l)$/i),
      hands: ctx('bone', /(metacarpal bone|of hand|(scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate) bone)\.(r|l)$/i, 0.95, { keep: 0.2 }),
      hip: bone('Hip bone', /^hip bone\.(r|l)$/i), femur: bone('Femur', /^femur\.(r|l)$/i), patella: bone('Patella', /^patella\.(r|l)$/i), tibia: bone('Tibia', /^tibia\.(r|l)$/i), fibula: bone('Fibula', /^fibula\.(r|l)$/i),
      feet: ctx('bone', /(metatarsal bone|of foot|talus|calcaneus|navicular bone|cuboid bone|cuneiform bone)\.(r|l)$/i, 0.95, { keep: 0.2 }), cartilages: ctx('bone', COSTAL, 0.8, { color: '#a9c6d2', keep: 0.2 }),
    },
    points: { femoralNeck: [-0.098, 0.868, 0.005] },
    view: { dir: [-0.25, 0.02, 1] },
  }),
  skull: scene({
    label: 'The bones of the skull',
    parts: {
      frontal: bone('Frontal bone', 'Frontal bone', { color: '#d9a679' }), parietal: bone('Parietal bone', /^parietal bone\.(r|l)$/i, { color: '#8fb0a0' }), temporal: bone('Temporal bone', /^temporal bone\.(r|l)$/i, { color: '#c98d8d' }), occipital: bone('Occipital bone', 'Occipital bone', { color: '#8c9fc9' }),
      sphenoid: bone('Sphenoid', 'Sphenoid bone', { color: '#d8c25e' }), zygomatic: bone('Zygomatic bone', /^zygomatic bone\.(r|l)$/i, { color: '#a98ac0' }), maxilla: bone('Maxilla', /^maxilla\.(r|l)$/i, { color: '#e2cda6' }), nasal: bone('Nasal bone', /^nasal bone\.(r|l)$/i, { color: '#6d94c9' }), mandible: bone('Mandible', 'Mandible', { color: '#c9ad7c' }),
      others: ctx('bone', /^(ethmoid bone|vomer|(lacrimal bone|palatine bone|inferior nasal concha bone)\.(r|l))$/i, 0.9), teeth: ctx('bone', /^(upper|lower) .*(tooth|premolar|incisor|canine)\.(r|l)$/i, 1, { color: '#f5f1e6', keep: 0.4 }),
    },
    view: { dir: [-0.85, 0.1, 0.8] },
  }),

  // ── Chest ──────────────────────────────────────────────────────────────────
  'heart-chest': scene({
    label: 'The heart behind the front of the chest',
    keep: 0.6,
    parts: {
      heart: vessel('Heart', HEART, { color: '#a5342f' }), sternum: bone('Sternum', ['Manubrium of sternum', 'Body of sternum', 'Xiphoid process']),
      thymus: part('lymph', 'Thymus', /^(right|left) lobe of thymus$/i, { color: '#e0b27a' }), aorta: vessel('Descending aorta', 'Thoracic aorta'), oesophagus: viscera('Oesophagus', 'Oesophagus', { color: '#d6a06a', clip: [['y', 1.13, 1.47]] }), vertebrae: bone('Vertebral column', /^vertebra t\d+$/i),
      ribs: ctx('bone', RIBS, 0.3, { keep: 0.35 }), cartilages: ctx('bone', COSTAL, 0.4, { color: '#a9c6d2' }), vessels: ctx('vessel', ['Ascending aorta', 'Aortic arch', 'Pulmonary trunk', 'Superior vena cava'], 0.85, { color: '#c2302c' }),
    },
    points: { r3: [-0.026, 1.325, 0.09], r6: [-0.026, 1.262, 0.105], apex: [0.068, 1.242, 0.06], l2: [0.027, 1.348, 0.085] },
    view: { dir: [0.08, 0, 1], fit: ['heart', 'sternum'], zoom: 0.85 },
  }),
  'mediastinum-side': scene({
    label: 'The mediastinum from the right side',
    keep: 0.6,
    parts: {
      sternum: bone('Sternum', ['Manubrium of sternum', 'Body of sternum', 'Xiphoid process']), thymus: part('lymph', 'Thymus', /^(right|left) lobe of thymus$/i, { color: '#e0b27a' }), heart: vessel('Heart', HEART, { color: '#a5342f' }),
      brachiocephalicVein: vessel('Left brachiocephalic vein', 'Left brachiocephalic vein'), arch: vessel('Arch of the aorta', ['Aortic arch', 'Brachiocephalic trunk'], { color: '#d1443a' }), trachea: viscera('Trachea', 'Trachea', { color: '#8fb8c4' }),
      oesophagus: viscera('Oesophagus', 'Oesophagus', { color: '#d6a06a', clip: [['y', 1.1, 1.5]] }), aorta: vessel('Descending aorta', 'Thoracic aorta', { color: '#a32228' }), vertebrae: bone('Vertebral column', /^vertebra t\d+$/i),
      ascending: ctx('vessel', 'Ascending aorta', 0.9),
    },
    view: { dir: [-1, 0.05, 0.25] },
  }),
  'heart-valves': scene({
    label: 'The heart valves inside the heart, from the front',
    fine: true,
    parts: {
      aortic: vessel('Aortic valve', ['Left coronary leaflet', 'Right coronary leaflet', 'Non-coronary leaflet'], { color: '#e0922f' }), pulmonary: vessel('Pulmonary valve', /semilunar leaflet of pulmonary valve$/i, { color: '#3f7fc4' }),
      mitral: vessel('Mitral valve', /leaflet of left atrioventricular valve$/i, { color: '#c2407a' }), tricuspid: vessel('Tricuspid valve', /leaflet of right atrioventricular valve$/i, { color: '#4a9d63' }),
      papillary: vessel('Papillary muscles', /papillary muscle/i, { color: '#8e3230' }),
      heart: ctx('vessel', HEART, 0.16), vessels: ctx('vessel', ['Ascending aorta', 'Pulmonary trunk'], 0.18), sternum: ctx('bone', ['Manubrium of sternum', 'Body of sternum'], 0.14), cartilages: ctx('bone', COSTAL, 0.14, { color: '#a9c6d2' }), ribs: ctx('bone', RIBS, 0.1, { keep: 0.3 }),
    },
    points: { r2space: [-0.028, 1.338, 0.085] },
    view: { dir: [0.12, 0.05, 1], fit: ['aortic', 'pulmonary', 'mitral', 'tricuspid', 'papillary'], zoom: 0.6 },
  }),
  coronaries: scene({
    label: 'The heart and its coronary arteries',
    parts: {
      rca: vessel('Right coronary artery', ['Right coronary artery', 'Right inferolateral branch of right coronary artery'], { color: '#e8432f' }), lca: vessel('Left coronary artery', 'Left coronary artery', { color: '#ef8a3a' }), lad: vessel('Anterior interventricular artery', 'Anterior interventricular artery', { color: '#f2b13f' }), circumflex: vessel('Circumflex artery', 'Circumflex artery of heart', { color: '#e06a8a' }),
      ra: vessel('Right atrium', 'Right atrium', { color: '#8c6a86' }), rv: vessel('Right ventricle', 'Right ventricle', { color: '#a5605a' }), la: vessel('Left atrium', 'Left atrium', { color: '#b98a6d' }), lv: vessel('Left ventricle', 'Left ventricle', { color: '#8f4540' }),
      aorta: ctx('vessel', ['Ascending aorta'], 0.85), pulmonary: ctx('vessel', ['Pulmonary trunk'], 0.6, { color: '#5574b8' }), svc: ctx('vessel', 'Superior vena cava', 0.7), veins: ctx('vessel', /^(left|right) (superior|inferior) pulmonary vein$/i, 0.6, { color: '#c2605a' }),
    },
    points: { origin: [-0.018, 1.292, 0.05] },
    view: { dir: [-0.35, 0.1, 1], fit: ['ra', 'rv', 'lv'] },
  }),
  'great-vessels': scene({
    label: 'The heart and the great vessels',
    parts: {
      ascendingAorta: vessel('Ascending aorta'), arch: vessel('Arch of the aorta', 'Aortic arch', { color: '#e8705c' }), thoracicAorta: vessel('Thoracic aorta', 'Thoracic aorta', { color: '#a32228' }), abdominalAorta: vessel('Abdominal aorta', 'Abdominal aorta', { color: '#d98a5f' }),
      brachiocephalicTrunk: vessel('Brachiocephalic trunk', undefined, { color: '#c2302c' }), leftCarotid: vessel('Left common carotid artery', undefined, { color: '#e0922f' }), leftSubclavian: vessel('Left subclavian artery', undefined, { color: '#c4507f' }), rightCarotid: vessel('Right common carotid artery', undefined, { color: '#d9b04a' }), rightSubclavian: vessel('Right subclavian artery', undefined, { color: '#b86ab0' }),
      jugular: vessel('Internal jugular vein', 'Internal jugular vein.r'), subclavianVein: vessel('Subclavian vein', 'Right subclavian vein'), rightBrachiocephalicVein: vessel('Right brachiocephalic vein'), leftBrachiocephalicVein: vessel('Left brachiocephalic vein'), svc: vessel('Superior vena cava'), ivc: vessel('Inferior vena cava', /^inferior vena cava/i),
      ra: vessel('Right atrium', undefined, { color: '#7f6f9f' }), rv: vessel('Right ventricle', undefined, { color: '#8a6a86' }), pulmonaryTrunk: vessel('Pulmonary trunk', ['Pulmonary trunk', 'Bifurcation of pulmonary trunk'], { color: '#4f86c9' }), rightPulmonary: vessel('Right pulmonary artery', undefined, { color: '#74a5dc' }), leftPulmonary: vessel('Left pulmonary artery', undefined, { color: '#3a6bb0' }),
      left: ctx('vessel', ['Left ventricle', 'Left atrium'], 0.55, { color: '#9a5a52' }),
    },
    view: { dir: [0.12, 0.05, 1], fit: ['arch', 'svc', 'rv', 'leftCarotid'], zoom: 0.95 },
  }),
  'chest-wall': scene({
    label: 'Two rib spaces of the right chest wall',
    fine: true,
    clip: [['x', null, -0.03], ['y', 1.2, 1.33], ['z', -0.05, null]],
    keep: 0.9,
    parts: {
      external: muscle('External intercostal', 'External intercostal muscles.r', { color: '#c65a49' }), internal: muscle('Internal intercostal', 'Internal intercostal muscles.r', { color: '#9c3f52' }), innermost: muscle('Innermost intercostal', 'Innermost intercostal muscles.r', { color: '#d98f6a' }),
      artery: vessel('Intercostal artery', 'Posterior intercostal arteries.r', { swell: 0.0005 }), nerve: nerve('Intercostal nerve', 'Intercostal nerves.r', { swell: 0.0005 }), pleura: viscera('Pleura', 'Pleura', { color: '#9cc7dc' }),
      ribs: bone('Rib', RIBS_R),
    },
    view: { dir: [-1, 0.05, 0.2] },
  }),
  diaphragm: scene({
    label: 'The diaphragm, seen from below and in front',
    parts: {
      rightHalf: muscle('Right half of the diaphragm', 'Diaphragm', { clip: [['x', null, 0]], color: '#c65a49' }), leftHalf: muscle('Left half of the diaphragm', 'Diaphragm', { clip: [['x', 0, null]], color: '#a8433f' }),
      ivc: vessel('Inferior vena cava', /^inferior vena cava/i, { clip: [['y', 1.05, 1.27]] }), oesophagus: viscera('Oesophagus', 'Oesophagus', { color: '#d6a06a', clip: [['y', 1.05, 1.32]] }), aorta: vessel('Aorta', ['Thoracic aorta', 'Abdominal aorta'], { clip: [['y', 1.02, 1.32]] }),
      ribs: ctx('bone', RIBS, 0.16, { keep: 0.3, clip: [['y', null, 1.33]] }), vertebrae: ctx('bone', /^vertebra (t\d+|l\d)$/i, 0.45, { keep: 0.4, clip: [['y', 1.02, 1.32]] }), externalIntercostals: muscle('Right external intercostal muscles', 'External intercostal muscles.r', { color: '#d98f6a', clip: [['y', null, 1.33]], keep: 0.3 }),
    },
    view: { dir: [0.15, -0.5, 1], fit: ['rightHalf', 'leftHalf'] },
  }),
  airway: scene({
    label: 'The airway from the nose to the lungs',
    parts: {
      nose: viscera('Nasal cavity', 'Mucosa of nasal cavity', { color: '#d98c8a' }), nasopharynx: viscera('Nasopharynx', undefined, { color: '#e0b06a' }), oropharynx: viscera('Oropharynx', undefined, { color: '#9fbf6f' }), laryngopharynx: viscera('Laryngopharynx', undefined, { color: '#6fb0a5' }),
      larynx: bone('Larynx', ['Thyroid cartilage', 'Cricoid cartilage', /^(arytenoid|corniculate) cartilage\.(r|l)$/i], { color: '#7f9fd0' }), trachea: viscera('Trachea', undefined, { color: '#8fc4d4' }), oesophagus: viscera('Oesophagus', undefined, { color: '#c98f6a' }),
      bronchi: viscera('Bronchi', /bronchus/i, { color: '#e2a24f' }), lungs: ctx('viscera', LUNGS, 0.16, { keep: 0.35 }), epiglottis: viscera('Epiglottis', undefined, { color: '#e6d07a' }),
      skull: ctx('bone', [SKULL, 'Mandible'], 0.1, { keep: 0.25 }), palate: viscera('Soft palate', undefined, { color: '#c96f8a' }),
    },
    view: { dir: [-0.8, 0.05, 0.75], fit: ['nose', 'bronchi', 'larynx'] },
  }),
  bronchi: scene({
    label: 'The bronchial tree inside the lungs',
    parts: {
      trachea: viscera('Trachea', undefined, { color: '#8fc4d4' }), rightMain: viscera('Right main bronchus', undefined, { color: '#e2a24f' }), leftMain: viscera('Left main bronchus', undefined, { color: '#8a7fc9' }),
      lobar: viscera('Lobar bronchi', [/^(right|left) (superior|inferior) lobar bronchus$/i, /^middle lobar bronchus/i, /^intermediate bronchus/i], { color: '#6fae7a' }), lingular: viscera('Lingular bronchus', /lingular segmental bronchus/i, { color: '#cf5f7a' }), segmental: viscera('Segmental bronchi', /(basal|apical|apicoposterior|anterior|posterior|lateral|medial|superior) segmental bronchus of (right|left) lung/i, { color: '#d3b35c' }),
      rightUpper: viscera('Superior lobe of the right lung', 'Superior lobe of right lung', { context: 0.13 }), rightMiddle: viscera('', 'Middle lobe of right lung', { context: 0.13, color: '#d6a06a' }), rightLower: viscera('', 'Inferior lobe of right lung', { context: 0.13 }), leftUpper: viscera('', 'Superior lobe of left lung', { context: 0.13 }), leftLower: viscera('', 'Inferior lobe of left lung', { context: 0.13, color: '#c9707a' }),
    },
    points: { carina: [0, 1.31, 0] },
    view: { dir: [0.1, 0.05, 1], fit: ['trachea', 'segmental'] },
  }),
  lungs: scene({
    label: 'The lobes of the lungs, from the front',
    keep: 0.5,
    parts: {
      rightUpper: viscera('Superior lobe of the right lung', 'Superior lobe of right lung', { color: '#d98c8a' }), rightMiddle: viscera('Middle lobe of the right lung', 'Middle lobe of right lung', { color: '#d6b06a' }), rightLower: viscera('Inferior lobe of the right lung', 'Inferior lobe of right lung', { color: '#8fa9c9' }), leftUpper: viscera('Superior lobe of the left lung', 'Superior lobe of left lung', { color: '#c9a0b8' }), leftLower: viscera('Inferior lobe of the left lung', 'Inferior lobe of left lung', { color: '#8fb89a' }),
      trachea: viscera('Trachea', undefined, { color: '#8fc4d4' }), diaphragm: muscle('Diaphragm', undefined, { color: '#a8433f' }), clavicles: bone('Clavicle', /^clavicle\.(r|l)$/i), ribs: ctx('bone', RIBS, 0.22, { keep: 0.35 }), cartilages: ctx('bone', COSTAL, 0.16, { color: '#a9c6d2' }),
    },
    points: { cupola: [-0.055, 1.43, -0.01], recess: [-0.13, 1.13, -0.02], fissure: [-0.13, 1.26, 0.0], twelfthRib: [-0.045, 1.13, -0.075] },
    view: { dir: [0.05, 0.03, 1] },
  }),
  'left-lung-root': scene({
    label: 'The root of the left lung, from the front',
    parts: {
      artery: vessel('Left pulmonary artery', undefined, { color: '#4f86c9' }), bronchus: viscera('Left main bronchus', undefined, { color: '#e2a24f' }), upperVein: vessel('Left superior pulmonary vein', undefined, { color: '#e07a5f' }), lowerVein: vessel('Left inferior pulmonary vein', undefined, { color: '#c2302c' }),
      aorta: ctx('vessel', ['Aortic arch', 'Ascending aorta', 'Thoracic aorta'], 0.3, { clip: [['y', 1.15, null]] }), trachea: ctx('viscera', ['Trachea', 'Right main bronchus'], 0.5, { color: '#8fc4d4' }), lung: ctx('viscera', /^(superior|inferior) lobe of left lung$/i, 0.14), atrium: ctx('vessel', 'Left atrium', 0.35),
    },
    view: { dir: [0.75, 0.05, 0.8], fit: ['artery', 'bronchus', 'lowerVein', 'upperVein'], zoom: 0.8 },
  }),

  // ── Abdomen and pelvis ─────────────────────────────────────────────────────
  gut: scene({
    label: 'The digestive organs of the abdomen, from the front',
    keep: 0.6,
    parts: {
      liver: viscera('Liver', undefined, { color: '#8f4032' }), gallbladder: viscera('Gallbladder', undefined, { color: '#5f9a55' }), stomach: viscera('Stomach', undefined, { color: '#d98c80' }), spleen: part('lymph', 'Spleen', 'Spleen', { color: '#7d3c5a' }), pancreas: viscera('Pancreas', undefined, { color: '#e7c08a' }),
      duodenum: viscera('Duodenum', undefined, { color: '#d3a24f' }), jejunum: viscera('Jejunum', undefined, { color: '#e2b4a0', keep: 0.25 }), caecum: viscera('Caecum', 'Ascending colon', { clip: [['y', null, 0.985]], color: '#6fa0a8' }), ascending: viscera('Ascending colon', undefined, { clip: [['y', 0.985, null]], color: '#8fb89a' }),
      transverse: viscera('Transverse colon', undefined, { color: '#7f9fd0' }), descending: viscera('Descending colon', undefined, { color: '#a98ac0' }), sigmoid: viscera('Sigmoid colon', undefined, { color: '#cf7f9a' }), appendix: viscera('Appendix', 'Vermiform appendix', { color: '#b79a4a' }),
      ribs: ctx('bone', RIBS, 0.12, { keep: 0.25, clip: [['y', null, 1.28]] }), hips: ctx('bone', [/^hip bone\.(r|l)$/i, 'Sacrum'], 0.16, { keep: 0.3 }), oesophagus: ctx('viscera', 'Oesophagus', 0.8, { clip: [['y', null, 1.27]] }),
    },
    points: { asis: ['Anterior superior iliac spine', 'R'], umbilicus: [0, 1.04, 0.11], splenic: [0.105, 1.13, 0.0] },
    view: { dir: [0, 0, 1], fit: ['liver', 'sigmoid', 'spleen', 'ascending'] },
  }),
  colon: scene({
    label: 'The large intestine, from the front',
    keep: 0.7,
    parts: {
      caecum: viscera('Caecum', 'Ascending colon', { clip: [['y', null, 0.985]], color: '#6fa0a8' }), ascending: viscera('Ascending colon', undefined, { clip: [['y', 0.985, null]], color: '#8fb89a' }), transverse: viscera('Transverse colon', undefined, { color: '#7f9fd0' }), descending: viscera('Descending colon', undefined, { color: '#a98ac0' }), sigmoid: viscera('Sigmoid colon', undefined, { color: '#cf7f9a' }), appendix: viscera('Appendix', 'Vermiform appendix', { color: '#e0503a' }),
      taeniae: viscera('Taeniae coli', ['Free taenia', 'Mesocolic taenia', 'Omental taenia'], { color: '#f0d06a' }),
      sma: ctx('vessel', ['Superior mesenteric artery', 'Middle colic artery', 'Right colic artery', 'Ileocolic artery', 'Appendicular artery', 'Marginal artery'], 0.9), ima: ctx('vessel', ['Inferior mesenteric artery', 'Left colic artery', 'Ascending branch of left colic artery', 'Descending branch of left colic artery', 'Sigmoid arteries', 'Superior anorectal artery'], 0.9, { color: '#e08a3a' }), aorta: ctx('vessel', 'Abdominal aorta', 0.6),
      hips: ctx('bone', [/^hip bone\.(r|l)$/i, 'Sacrum'], 0.14, { keep: 0.3 }),
    },
    points: { splenic: [0.105, 1.13, 0.0], caecumSite: [-0.09, 0.96, 0.02], ascendingSite: [-0.1, 1.04, 0.0], analCanal: [0, 0.84, -0.03] },
    view: { dir: [0, 0, 1], fit: ['caecum', 'transverse', 'sigmoid', 'descending'] },
  }),
  'upper-abdomen': scene({
    label: 'The duodenum, pancreas and vessels behind the stomach',
    parts: {
      d1: viscera('1st part of the duodenum', 'Duodenum', { color: '#e0b04f', clip: [['y', 1.118, null]] }), d2: viscera('2nd part of the duodenum', 'Duodenum', { color: '#c98f3a', clip: [['y', 1.066, 1.118], ['x', null, -0.02]] }), d3: viscera('3rd part of the duodenum', 'Duodenum', { color: '#e8c46a', clip: [['y', null, 1.066]] }), d4: viscera('4th part of the duodenum', 'Duodenum', { color: '#b9803a', clip: [['y', 1.066, 1.118], ['x', -0.02, null]] }), pancreas: viscera('Pancreas', undefined, { color: '#e7c9a0' }), spleen: part('lymph', 'Spleen', 'Spleen', { color: '#7d3c5a' }),
      gallbladder: viscera('Gallbladder', undefined, { color: '#5f9a55' }), bileDuct: viscera('Bile duct', undefined, { color: '#3f8a4f' }), pancreaticDuct: viscera('Pancreatic duct', undefined, { color: '#8fae3f' }),
      aorta: vessel('Abdominal aorta', undefined, { clip: [['y', 1.0, null]] }), coeliac: vessel('Coeliac trunk', undefined, { color: '#e0922f' }), sma: vessel('Superior mesenteric artery', undefined, { color: '#ef6a4a' }), leftGastric: vessel('Left gastric artery', undefined, { color: '#c4507f' }), splenicArtery: vessel('Splenic artery', undefined, { color: '#d9704f' }), commonHepatic: vessel('Common hepatic artery', ['Common hepatic artery', 'Proper hepatic artery'], { color: '#b8322f' }), gastroduodenal: vessel('Gastroduodenal artery', undefined, { color: '#f04a2a' }),
      ivc: vessel('Inferior vena cava', /^inferior vena cava \(abdominal/i, { clip: [['y', 1.0, null]] }), portal: vessel('Hepatic portal vein'), smv: vessel('Superior mesenteric vein'), splenicVein: vessel('Splenic vein'), leftRenalVein: vessel('Left renal vein', undefined, { color: '#7d6fd0' }), rightRenalVein: vessel('Right renal vein'),
      kidneys: viscera('Kidney', /^kidney\.(r|l)$/i, { color: '#9a5348' }), stomach: ctx('viscera', 'Stomach', 0.13), liver: ctx('viscera', 'Liver', 0.1), vertebrae: ctx('bone', /^vertebra (t1[12]|l[1-4])$/i, 0.3, { keep: 0.4 }),
    },
    view: { dir: [0.1, 0, 1], fit: ['d1', 'd3', 'pancreas', 'kidneys'] },
  }),
  'abdominal-aorta': scene({
    label: 'The abdominal aorta and its branches',
    parts: {
      aorta: vessel('Abdominal aorta', undefined, { color: '#a32228' }), coeliac: vessel('Coeliac trunk', ['Coeliac trunk', 'Splenic artery', 'Common hepatic artery', 'Left gastric artery'], { color: '#e0922f' }), sma: vessel('Superior mesenteric artery', undefined, { color: '#ef6a4a' }), renal: vessel('Renal arteries', /^(left|right) renal artery$/i, { color: '#c4507f' }), gonadal: vessel('Testicular arteries', /^(left|right) testicular artery/i, { color: '#d9b04a', swell: 0.0006 }),
      ima: vessel('Inferior mesenteric artery', ['Inferior mesenteric artery', 'Left colic artery', 'Superior anorectal artery'], { color: '#b86ab0' }), medianSacral: vessel('Median sacral artery', undefined, { color: '#4a9d8a', swell: 0.0008 }), commonIliac: vessel('Common iliac arteries', /^common iliac artery\.(r|l)$/i, { color: '#d9704f' }),
      kidneys: ctx('viscera', /^kidney\.(r|l)$/i, 0.45, { color: '#9a5348' }), vertebrae: ctx('bone', [/^vertebra (t1[12]|l\d)$/i, 'Sacrum'], 0.35, { keep: 0.4 }), hips: ctx('bone', /^hip bone\.(r|l)$/i, 0.12, { keep: 0.3 }),
    },
    view: { dir: [0.12, 0, 1], fit: ['aorta', 'commonIliac', 'renal', 'coeliac', 'medianSacral'] },
  }),
  'portal-veins': scene({
    label: 'The portal vein and the veins that feed it',
    parts: {
      portal: vessel('Hepatic portal vein', undefined, { color: '#3f5fae' }), smv: vessel('Superior mesenteric vein', undefined, { color: '#6b9ad4' }), splenic: vessel('Splenic vein', undefined, { color: '#7d6fd0' }), imv: vessel('Inferior mesenteric vein', undefined, { color: '#4aa8b5' }), liver: viscera('Liver', undefined, { context: 0.22, color: '#8f4032' }),
      pancreas: viscera('Pancreas', undefined, { context: 0.45, color: '#e7c08a' }), spleen: ctx('lymph', 'Spleen', 0.6, { color: '#7d3c5a' }), kidneys: ctx('viscera', /^kidney\.(r|l)$/i, 0.2, { color: '#9a5348' }), colon: ctx('viscera', ['Ascending colon', 'Descending colon', 'Sigmoid colon'], 0.16),
    },
    view: { dir: [0, 0, 1], fit: ['portal', 'splenic', 'imv', 'smv'] },
  }),
  'abdominal-wall': scene({
    label: 'The muscles of the front of the abdominal wall',
    keep: 0.6,
    parts: {
      external: muscle('External oblique', /^external abdominal oblique muscle\.(r|l)$/i, { color: '#c65a49', labelAt: [-0.12, 1.12, 0.06] }), internal: muscle('Internal oblique', /^internal abdominal oblique muscle\.(r|l)$/i, { color: '#9c3f52', labelAt: [-0.11, 1.02, 0.07] }), transversus: muscle('Transversus abdominis', /^transversus abdominis muscle\.(r|l)$/i, { labelAt: [-0.11, 1.07, 0.06], color: '#d98f6a' }), rectus: muscle('Rectus abdominis', /^rectus abdominis muscle\.(r|l)$/i, { color: '#a8433f' }), lineaAlba: muscle('Linea alba', undefined, { color: '#efe6d2' }), inguinalLigament: muscle('Inguinal ligament', /^inguinal ligament\.(r|l)$/i, { color: '#e6d7ae' }),
      epigastric: vessel('Inferior epigastric artery', /^inferior epigastric artery\.(r|l)$/i), ribs: ctx('bone', RIBS, 0.5, { keep: 0.35 }), cartilages: ctx('bone', COSTAL, 0.5, { color: '#a9c6d2' }), sternum: ctx('bone', ['Body of sternum', 'Xiphoid process', 'Manubrium of sternum'], 0.5), hips: ctx('bone', [/^hip bone\.(r|l)$/i, 'Sacrum'], 0.8, { keep: 0.5 }), spine: ctx('bone', /^vertebra (l\d|t1[012])$/i, 0.6, { keep: 0.4 }),
    },
    view: { dir: [-0.5, 0.05, 1], fit: ['external', 'inguinalLigament'] },
  }),
  groin: scene({
    label: 'The right groin, from the front',
    fine: true,
    clip: [['x', null, 0.05], ['y', 0.83, 1.08]],
    parts: {
      inguinalLigament: muscle('Inguinal ligament', 'Inguinal ligament.r', { color: '#efe0b4' }), epigastricArtery: vessel('Inferior epigastric artery', 'Inferior epigastric artery.r'), epigastricVein: vessel('Inferior epigastric vein', 'Inferior epigastric vein.r'),
      femoralArtery: vessel('Femoral artery', ['Femoral artery.r', 'External iliac artery.r']), femoralVein: vessel('Femoral vein', ['Femoral vein.r', 'External iliac vein.r']), femoralNerve: nerve('Femoral nerve', 'Femoral nerve.r'), rectus: muscle('Rectus abdominis', 'Rectus abdominis muscle.r'),
      hip: ctx('bone', [/^hip bone\.r$/i, 'Sacrum'], 0.9), femur: ctx('bone', 'Femur.r', 0.6), psoas: ctx('muscle', ['Psoas major.r', 'Iliacus muscle.r'], 0.35),
    },
    points: { hesselbach: [-0.042, 0.887, 0.06], deepRing: [-0.066, 0.9, 0.05], femoralRing: [-0.032, 0.845, 0.055], umbilicus: [0, 1.05, 0.105], tubercle: ['Pubic tubercle', 'R'] },
    view: { dir: [-0.15, 0.05, 1] },
  }),
  urinary: scene({
    label: 'The kidneys, ureters and bladder, from the front',
    parts: {
      rightKidney: viscera('Right kidney', 'Kidney.r', { color: '#9a5348' }), leftKidney: viscera('Left kidney', 'Kidney.l', { color: '#b0675a' }), suprarenals: viscera('Suprarenal glands', /^suprarenal gland\.(r|l)$/i, { color: '#e0b04f' }), pelvis: viscera('Renal pelvis', /^renal pelvis\.(r|l)$/i, { color: '#efd9a0' }), ureter: viscera('Ureter', /^ureter\.(r|l)$/i, { color: '#d9b45a', swell: 0.0008 }), bladder: viscera('Urinary bladder', undefined, { color: '#d99a8a' }), urethra: viscera('Urethra', undefined, { color: '#c4803f' }), prostate: viscera('Prostate', undefined, { color: '#a98ac0' }),
      aorta: vessel('Abdominal aorta'), ivc: vessel('Inferior vena cava', /^inferior vena cava \(abdominal/i), renalArtery: vessel('Renal artery', /^(left|right) renal artery$/i, { color: '#ef6a4a' }), leftRenalVein: vessel('Left renal vein', undefined, { color: '#6b9ad4' }), rightRenalVein: vessel('Right renal vein', undefined, { color: '#4f77c0' }), sma: vessel('Superior mesenteric artery', undefined, { clip: [['y', 1.04, null]], color: '#e0922f' }), iliac: vessel('Common iliac artery', /^common iliac artery\.(r|l)$/i, { color: '#d9704f' }),
      leftGonadalVein: vessel('Left testicular vein', undefined, { color: '#7d6fd0' }), vertebrae: ctx('bone', [/^vertebra (t1[12]|l\d)$/i, 'Sacrum'], 0.4, { keep: 0.5 }), hips: ctx('bone', /^hip bone\.(r|l)$/i, 0.3, { keep: 0.4 }), ribs: ctx('bone', /^(eleventh|twelfth) rib\.(r|l)$/i, 0.5),
    },
    points: { puj: [-0.036, 1.075, -0.012], brim: [-0.04, 0.955, -0.02], vuj: [-0.022, 0.865, -0.005] },
    view: { dir: [0, 0, 1], fit: ['rightKidney', 'leftKidney', 'bladder', 'suprarenals'] },
  }),
  'kidney-relations': scene({
    label: 'What lies in front of the kidneys',
    keep: 0.6,
    parts: {
      rightKidney: viscera('Right kidney', 'Kidney.r', { color: '#9a5348' }), leftKidney: viscera('Left kidney', 'Kidney.l', { color: '#b0675a' }), duodenum: viscera('Duodenum', undefined, { color: '#e0b04f' }), pancreas: viscera('Pancreas', undefined, { color: '#e7c9a0' }), jejunum: viscera('Jejunum', undefined, { color: '#e2b4a0', keep: 0.25 }), descending: viscera('Descending colon', undefined, { color: '#a98ac0' }), ascending: viscera('Ascending colon', undefined, { color: '#8fb89a' }), spleen: part('lymph', 'Spleen', 'Spleen', { color: '#7d3c5a' }),
      liver: viscera('Liver', undefined, { color: '#8f4032', context: 0.2 }), vertebrae: ctx('bone', /^vertebra (t1[12]|l\d)$/i, 0.35, { keep: 0.4 }), ribs: ctx('bone', RIBS, 0.12, { keep: 0.25, clip: [['y', null, 1.25]] }),
    },
    view: { dir: [0, 0, 1], fit: ['rightKidney', 'leftKidney', 'ascending', 'descending'] },
  }),

  // ── Head and neck ──────────────────────────────────────────────────────────
  larynx: scene({
    label: 'The larynx and trachea, from the front',
    clip: [['y', 1.35, null]],
    parts: {
      hyoid: bone('Hyoid bone', 'Hyoid bone', { color: '#e2cda6' }), thyrohyoid: part('joint', 'Thyrohyoid ligament', ['Median thyrohyoid ligament', /^lateral thyrohyoid ligament\.(r|l)$/i], { color: '#b8a5cf' }), thyroidCartilage: bone('Thyroid cartilage', 'Thyroid cartilage', { color: '#8fb8d4' }), cricothyroidMembrane: part('joint', 'Cricothyroid membrane (median cricothyroid ligament)', 'Median cricothyroid ligament', { color: '#e0703f' }), cricoid: bone('Cricoid cartilage', 'Cricoid cartilage', { color: '#6fa0c0' }),
      cricothyroid: muscle('Cricothyroid', /^(straight|oblique) part of cricothyroid muscle\.(r|l)$/i, { color: '#b5483f' }), trachea: viscera('Trachea', undefined, { color: '#9fd0d8' }), thyroidGland: viscera('Thyroid gland', undefined, { color: '#b5563f' }), epiglottis: viscera('Epiglottis', undefined, { color: '#e6d07a' }),
      posteriorCrico: muscle('Posterior cricoarytenoid', /^posterior crico-arytenoid muscle\.(r|l)$/i, { color: '#c96f8a' }), arytenoid: bone('Arytenoid cartilage', /^arytenoid cartilage\.(r|l)$/i, { color: '#7f9f5f' }),
      carotid: vessel('Common carotid artery', ['Right common carotid artery', 'Left common carotid artery']), jugular: vessel('Internal jugular vein', /^internal jugular vein\.(r|l)$/i), vagus: nerve('Vagus nerve', /^vagus nerve \(x\)\.(r|l)$/i, { clip: [['y', null, 1.55]] }), inferiorThyroid: vessel('Inferior thyroid artery', /^inferior thyroid artery\.(r|l)$/i, { color: '#ef6a4a' }),
      mandible: ctx('bone', 'Mandible', 0.2, { keep: 0.4 }),
    },
    view: { dir: [-0.35, 0.02, 1], fit: ['hyoid', 'cricoid', 'thyroidGland', 'thyroidCartilage'], zoom: 0.85 },
  }),
  orbit: scene({
    label: 'The right eye and orbit, from the outer side',
    fine: true,
    clip: [['x', -0.075, 0.012], ['z', -0.06, null]],
    parts: {
      eyeball: nerve('Eyeball', ['Sclera.r', 'Cornea.r'], { color: '#f1eee8' }), superiorRectus: muscle('Superior rectus', 'Superior rectus muscle.r'), inferiorRectus: muscle('Inferior rectus', 'Inferior rectus muscle.r'), lateralRectus: muscle('Lateral rectus', 'Lateral rectus muscle.r'), medialRectus: muscle('Medial rectus', 'Medial rectus muscle.r'), superiorOblique: muscle('Superior oblique', 'Superior oblique muscle.r'), inferiorOblique: muscle('Inferior oblique', 'Inferior oblique muscle.r'), levator: muscle('Levator palpebrae superioris', 'Levator palpebrae superioris.r', { color: '#e09a86' }),
      optic: nerve('Optic nerve (II)', 'Optic nerve (II).r', { color: '#f0d06a' }), oculomotor: nerve('Oculomotor nerve (III)', 'Oculomotor nerve (III).r', { color: '#3f9d63', swell: 0.0004 }), trochlear: nerve('Trochlear nerve (IV)', 'Trochlear nerve (IV).r', { color: '#4461c4', swell: 0.0004 }), abducens: nerve('Abducent nerve (VI)', 'Abducens nerve (VI).r', { color: '#c94f9c', swell: 0.0004 }), lacrimalGland: nerve('Lacrimal gland', 'Lacrimal gland.r', { color: '#c98a5e' }),
      skull: ctx('bone', SKULL, 0.12), brainstem: ctx('nerve', /^(pons|midbrain)\.(r|l)$/i, 0.5, { color: '#d8b8a8' }),
    },
    view: { dir: [-1, 0.35, 0.35], fit: ['eyeball', 'optic', 'abducens', 'oculomotor'] },
  }),
  tears: scene({
    label: 'The tear apparatus of the right eye, from the front',
    clip: [['x', -0.075, 0.012]],
    parts: {
      gland: nerve('Lacrimal gland', 'Lacrimal gland.r', { color: '#d98a5e' }), canaliculi: nerve('Lacrimal canaliculi', ['Lacrimal canaliculus.r', 'Ampulla of lacrimal canaliculus.r'], { color: '#3fa0c0' }), sac: nerve('Lacrimal sac', 'Lacrimal sac.r', { color: '#4461c4' }), duct: nerve('Nasolacrimal duct', 'Nasolacrimal duct.r', { color: '#7d6fd0' }), concha: bone('Inferior nasal concha', 'Inferior nasal concha bone.r', { color: '#c9ad7c' }), eyeball: nerve('Eyeball', ['Sclera.r', 'Cornea.r', 'Iris.r'], { color: '#f1eee8', context: 0.9 }),
      skull: ctx('bone', [SKULL], 0.25, { clip: [['z', 0.02, null]] }),
    },
    view: { dir: [-0.12, 0.05, 1], fit: ['gland', 'duct', 'sac', 'concha'] },
  }),
  ear: scene({
    label: 'The right middle and inner ear, from the front',
    fine: true,
    keep: 1,
    parts: {
      drum: nerve('Tympanic membrane', 'Tympanic membrane.r', { color: '#9cc7dc' }), malleus: bone('Malleus', 'Malleus.r', { color: '#e0a458' }), incus: bone('Incus', 'Incus.r', { color: '#7fae8a' }), stapes: bone('Stapes', 'Stapes.r', { color: '#c94f7c' }), cochlea: nerve('Cochlea', 'Cochlea.r', { color: '#8a7fc9' }), vestibule: nerve('Vestibule', 'Vestibule.r', { color: '#6d94c9' }),
      facial: nerve('Facial nerve (VII)', ['Facial nerve (VII).r'], { clip: [['x', -0.075, 0], ['y', 1.555, null]], color: '#e8bd35' }), eighth: nerve('Vestibulocochlear nerve (VIII)', ['Vestibulocochlear nerve (VIII).r', 'Vestibular nerve.r'], { color: '#d98f26' }), chorda: nerve('Chorda tympani', 'Chorda tympani.r', { color: '#f0d06a' }), tube: nerve('Auditory tube', 'Auditory tube.r', { color: '#cf9f8a' }),
      bone: ctx('bone', 'Temporal bone.r', 0.13), brainstem: ctx('nerve', /^pons\.(r|l)$/i, 0.5, { color: '#d8b8a8' }),
    },
    view: { dir: [-0.35, 0.25, 1], fit: ['drum', 'cochlea', 'malleus', 'stapes'], zoom: 0.8 },
  }),
  salivary: scene({
    label: 'The salivary glands and their nerves, from the right side',
    clip: [['x', null, 0.01]],
    parts: {
      parotid: viscera('Parotid gland', 'Parotid gland.r', { color: '#e0b06a' }), parotidDuct: viscera('Parotid duct', 'Parotid duct.r', { color: '#3f8a4f' }), submandibular: viscera('Submandibular gland', 'Submandibular gland.r', { color: '#cf7f5a' }), submandibularDuct: viscera('Submandibular duct', 'Submandibular duct.r', { color: '#4aa8b5' }), sublingual: viscera('Sublingual gland', 'Sublingual gland.r', { color: '#c96f8a' }),
      facial: nerve('Facial nerve (VII)', ['Facial nerve (VII).r'], { swell: 0.0005 }), chorda: nerve('Chorda tympani', 'Chorda tympani.r', { color: '#8a9a2b', swell: 0.0005 }), lingual: nerve('Lingual nerve', 'Lingual nerve.r', { color: '#e2772e', swell: 0.0005 }), glossopharyngeal: nerve('Glossopharyngeal nerve (IX)', 'Glossopharyngeal nerve (IX).r', { color: '#4461c4', swell: 0.0005 }),
      skull: ctx('bone', SKULL, 0.16), mandible: ctx('bone', 'Mandible', 0.28), tongue: ctx('viscera', 'Tongue', 0.35),
    },
    view: { dir: [-1, 0, 0.45], fit: ['parotid', 'submandibular', 'sublingual', 'facial'] },
  }),

  // ── Brain ──────────────────────────────────────────────────────────────────
  brain: scene({
    label: 'The left side of the brain',
    keep: 0.6,
    parts: {
      frontal: nerve('Frontal lobe', [/^(superior frontal|middle frontal|precentral) gyrus\.l$/i, /^(opercular|triangular|orbital) part of +inferior frontal gyrus\.l$/i, /^orbital gyri.*\.l$/i, /^transverse frontopolar gyrus.*\.l$/i, /^(superior|inferior) frontal sulcus\.l$/i, /^precentral sulcus.*\.l$/i, /^orbital sulci.*\.l$/i], { color: '#d99a6a' }),
      parietal: nerve('Parietal lobe', [/^(postcentral|supramarginal|angular) gyrus\.l$/i, 'Superior parietal lobule.l', 'Precuneus.l', 'Intraparietal sulcus.l', 'Postcentral sulcus.l', /^sulcus interm.*\.l$/i, 'Subparietal sulcus.l'], { color: '#8fb89a' }),
      temporal: nerve('Temporal lobe', [/^(superior|middle|inferior) temporal gyrus.*\.l$/i, 'Temporal pole.l', 'Temporal plane.l', 'Transverse temporal gyri.l', /^(superior|inferior) temporal sulcus\.l$/i], { color: '#7f9fd0' }),
      occipital: nerve('Occipital lobe', [/^(superior|lateral|inferior) occipital gyr.*\.l$/i, 'Occipital pole.l', 'Cuneus.l', 'Lingual gyrus.l', /^(anterior|transverse) occipital sulcus.*\.l$/i, 'Lunate sulcus.l', 'Calcarine sulcus.l'], { color: '#b98ac0' }),
      centralSulcus: nerve('Central sulcus', 'Central sulcus.l', { color: '#c2302c' }), parietoOccipital: nerve('Parieto-occipital sulcus', 'Parieto-occipital sulcus.l', { color: '#2f4688' }),
      insula: ctx('nerve', /^(insula.*|circular sulcus of insula|lat fis.*|subcentral.*|short gyri of insula|long gyrus of insula)\.l$/i, 1, { color: '#dcc3b8' }),
      cerebellum: nerve('Cerebellum', /^(anterior quadrangular lobule|posterior quadrangular lobule|superior semilunar lobule|inferior semilunar lobule|biventral lobule|gracile lobule|tonsil of cerebellum|flocculus|wing of central lobule)\.(r|l)$/i, { color: '#c9b07a' }), midbrain: nerve('Midbrain', /^midbrain\.(r|l)$/i, { color: '#e0b04f' }), pons: nerve('Pons', /^pons\.(r|l)$/i, { color: '#cf7f7a' }), medulla: nerve('Medulla oblongata', /^medulla oblongata\.(r|l)$/i, { color: '#6fa0a8' }),
    },
    view: { dir: [1, 0.12, 0.12] },
  }),
  'brain-areas': scene({
    label: 'Areas of the left cerebral hemisphere',
    keep: 0.6,
    parts: {
      broca: nerve('Broca’s area (inferior frontal gyrus)', /^(opercular|triangular) part of inferior frontal gyrus\.l$/i, { color: '#e0922f' }), wernicke: nerve('Wernicke’s area (superior temporal gyrus)', [/^superior temporal gyrus.*\.l$/i, 'Temporal plane.l'], { color: '#3f9d8a' }), angular: nerve('Angular gyrus', 'Angular gyrus.l', { color: '#8a6fc9' }), visual: nerve('Primary visual cortex (around the calcarine sulcus)', ['Occipital pole.l', 'Calcarine sulcus.l', 'Cuneus.l', 'Lingual gyrus.l'], { color: '#c94f7c' }),
      motor: nerve('Precentral gyrus', 'Precentral gyrus.l', { color: '#c2504a' }), sensory: nerve('Postcentral gyrus', 'Postcentral gyrus.l', { color: '#5f86c9' }), middleFrontal: nerve('Middle frontal gyrus', 'Middle frontal gyrus.l', { color: '#b8a24a' }),
      others: ctx('nerve', /^(superior frontal gyrus|orbital part of +inferior frontal gyrus|orbital gyri.*|transverse frontopolar gyrus.*|supramarginal gyrus|superior parietal lobule|precuneus|middle temporal gyrus|inferior temporal gyrus|temporal pole|(superior|lateral|inferior) occipital gyr.*|(superior|inferior) frontal sulcus|precentral sulcus.*|central sulcus|postcentral sulcus|intraparietal sulcus|(superior|inferior) temporal sulcus|sulcus interm.*|(anterior|transverse) occipital sulcus.*|lunate sulcus|orbital sulci.*|circular sulcus of insula|insula.*|lat fis.*)\.l$/i, 1, { color: '#dcc3b8' }),
      stem: ctx('nerve', [/^(midbrain|pons|medulla oblongata)\.(r|l)$/i, /^(anterior quadrangular lobule|posterior quadrangular lobule|superior semilunar lobule|inferior semilunar lobule|biventral lobule|gracile lobule|tonsil of cerebellum|flocculus|wing of central lobule)\.(r|l)$/i], 0.9, { color: '#cdb7a4', keep: 0.4 }),
    },
    view: { dir: [1, 0.12, -0.12] },
  }),
  'brain-deep': scene({
    label: 'The deep grey matter and the visual pathway, from the front and left',
    fine: true,
    parts: {
      caudate: nerve('Caudate nucleus', /^caudate nucleus\.(r|l)$/i, { color: '#e0922f' }), putamen: nerve('Putamen', /^putamen\.(r|l)$/i, { color: '#8a6fc9' }), pallidus: nerve('Globus pallidus', /^globus pallidus\.(r|l)$/i, { color: '#4a9d63' }), thalamus: nerve('Thalamus', /^thalamus\.(r|l)$/i, { color: '#5f86c9' }), hypothalamus: nerve('Hypothalamus', undefined, { color: '#d8443c' }),
      opticTract: nerve('Optic tract', /^optic tract\.(r|l)$/i, { color: '#e8bd35' }), chiasm: nerve('Optic chiasma', /^optic chiasm\.(r|l)$/i, { color: '#c9a02c' }), opticNerve: nerve('Optic nerve', /^optic nerve \(ii\)\.(r|l)$/i, { color: '#f0d06a' }), lgb: nerve('Lateral geniculate body', /^lateral geniculate body\.(r|l)$/i, { color: '#c94f9c' }), mgb: nerve('Medial geniculate body', /^medial geniculate body\.(r|l)$/i, { color: '#3fa0c0' }), visual: nerve('Visual cortex', /^calcarine sulcus\.(r|l)$/i, { color: '#c94f7c' }),
      pituitary: viscera('Pituitary gland', ['Adenohypophysis', 'Neurohypophysis'], { color: '#cf7f5a' }), brainstem: ctx('nerve', /^(midbrain|pons|medulla oblongata)\.(r|l)$/i, 0.35, { color: '#d8b8a8' }), cortex: ctx('nerve', /^(superior frontal gyrus|superior parietal lobule|precuneus|occipital pole|(superior|middle|inferior) temporal gyrus.*|middle frontal gyrus|temporal pole|precentral gyrus|postcentral gyrus)\.r$/i, 0.5, { keep: 0.4, color: '#dcc3b8' }),
    },
    view: { dir: [0.75, 0.25, 0.8], fit: ['caudate', 'thalamus', 'opticNerve', 'visual'] },
  }),
  sinuses: scene({
    label: 'The venous sinuses inside the skull',
    parts: {
      superiorSagittal: vessel('Superior sagittal sinus', undefined, { color: '#3f5fae' }), inferiorSagittal: vessel('Inferior sagittal sinus', undefined, { color: '#6b9ad4' }), straight: vessel('Straight sinus', undefined, { color: '#7d6fd0' }), transverse: vessel('Transverse sinus', /^transverse sinus\.(r|l)$/i, { color: '#4aa8b5' }), sigmoid: vessel('Sigmoid sinus', /^sigmoid sinus\.(r|l)$/i, { color: '#2f8a6a' }), cavernous: vessel('Cavernous sinus', /^cavernous sinus\.(r|l)$/i, { color: '#c94f9c' }), jugular: vessel('Internal jugular vein', /^internal jugular vein\.(r|l)$/i, { clip: [['y', 1.46, null]], color: '#2f4688' }), petrosal: vessel('Petrosal sinuses', /^(superior|inferior) petrosal sinus\.(r|l)$/i, { color: '#9a8ad4' }), meningeal: vessel('Middle meningeal artery', [/^middle meningeal artery\.(r|l)$/i, /^accessory branch of middle meningeal artery\.(r|l)$/i], { color: '#e0503a' }),
      skull: ctx('bone', SKULL, 0.16),
    },
    points: { mastoid: ['Mastoid process', 'R'], pterion: [-0.068, 1.6, 0.045] },
    view: { dir: [-0.9, 0.25, -0.45] },
  }),
  'lumbar-puncture': scene({
    label: 'The lower spine cut open down the middle, from the left side',
    clip: [['y', 0.88, 1.2]],
    parts: {
      cord: nerve('Spinal cord', 'White matter of spinal cord', { color: '#e8bd35' }), cauda: nerve('Cauda equina', undefined, { color: '#d99a26' }), dura: nerve('Dural sac', 'Spinal dura', { context: 0.35, color: '#9cc7dc' }),
      vertebrae: ctx('bone', [/^vertebra (t1[12]|l\d)$/i, 'Sacrum'], 1, { clip: [['x', null, -0.001]] }), discs: ctx('joint', /^intervertebral disc (l|t1[12])/i, 1, { clip: [['x', null, -0.001]] }),
    },
    points: { l34: [0.0, 1.0, -0.09] },
    view: { dir: [1, 0.05, -0.2] },
  }),
};
