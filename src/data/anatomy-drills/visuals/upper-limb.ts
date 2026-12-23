// Anatomy drill pictures: which 3D scene or lecture diagram each drill uses (../visual-types.ts).
// Checked by tests/drill-visuals.test.mjs, and by eye with scripts/drill-models/check.cjs.
import type { TopicVisuals } from '../visual-types';

export const visuals: TopicVisuals = {
  layers: {
    'proximal-carpals': { scene: 'carpus', how: 'trace', steps: ['scaphoid', 'lunate', 'triquetrum', 'pisiform'] },
    'distal-carpals': { scene: 'carpus', how: 'trace', steps: ['trapezium', 'trapezoid', 'capitate', 'hamate'] },
    'cubital-fossa': { scene: 'elbow', hide: ['cubitalVein', 'cephalicVein', 'basilicVein'], how: 'trace', steps: ['medianNerve', 'brachialArtery', 'biceps', 'radialNerve'] },
    'cubital-roof': { scene: 'elbow', how: 'peel', steps: [null, 'cubitalVein', null, ['brachialArtery', 'medianNerve']] },
    'forearm-flexor-layers': { scene: 'forearm-front', how: 'peel', steps: [['pronatorTeres', 'fcr', 'palmarisLongus', 'fcu'], 'fds', ['fdp', 'fpl', 'pronatorQuadratus']] },
    'extensor-compartments': { figure: 'extensor-compartments', how: 'trace', steps: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
    'arterial-stem': { scene: 'limb-arteries', how: 'trace', steps: ['subclavian', 'axillary', 'brachial', ['radial', 'ulnar']] },
    'axillary-parts': { figure: 'upper-limb-arteries', how: 'trace', steps: ['superior-thoracic-artery', 'thoracoacromial-artery', 'lateral-thoracic-artery', 'subscapular-artery'] },
    'radial-artery': { scene: 'limb-arteries', focus: ['radial', 'deepArch', 'superficialArch'], hide: ['superficialArch'], how: 'trace', steps: ['brachioradialis', '@wrist', '@snuffbox', '@webspace', 'deepArch'] },
  },
  cases: {
    'clavicle-fracture': { scene: 'shoulder', focus: ['clavicle'], zoom: 0.8, hide: ['deltoid', 'pectoralisMinor'], solid: ['clavicle'], hit: '@junction', wrong: ['@sternalEnd', '@acromialEnd', null] },
    'surgical-neck': {
      scene: 'limb-nerves', focus: ['axillary', 'musculocutaneous'], hit: 'axillary', wrong: ['radial', 'ulnar', 'musculocutaneous'], mark: { kind: 'break', at: '@surgicalNeck' },
      then: { q: 'What does the patient lose?', right: 'Deltoid strength and feeling over the lateral arm', wrong: ['Wrist extension and feeling over the back of the hand', 'Thumb opposition and feeling over the index finger'], why: 'The axillary nerve supplies deltoid and the skin over the lateral arm (the “regimental badge” area).' },
    },
    'anterior-dislocation': {
      scene: 'limb-nerves', focus: ['axillary', 'suprascapular', 'longThoracic'], hit: 'axillary', wrong: ['suprascapular', 'longThoracic', 'median'],
      then: { q: 'Which muscle would you test for weakness?', right: 'Deltoid', wrong: ['Serratus anterior', 'Supraspinatus'], why: 'The axillary nerve supplies deltoid, so its injury in a dislocation causes deltoid weakness.' },
    },
    nursemaid: { scene: 'elbow', hide: ['biceps', 'brachialis', 'pronatorTeres', 'brachioradialis', 'cubitalVein', 'cephalicVein', 'basilicVein', 'brachialArtery', 'medianNerve', 'radialNerve'], focus: ['annular'], zoom: 0.4, dir: [-0.7, 0.05, 0.8], hit: 'annular' },
    winging: {
      scene: 'limb-nerves', focus: ['longThoracic', 'thoracodorsal', 'suprascapular'], hit: 'longThoracic', wrong: ['thoracodorsal', 'medialPectoral', 'suprascapular'], mark: { kind: 'knife', at: '@chestWall' },
      then: { q: 'Which muscle has stopped holding the scapula?', right: 'Serratus anterior', wrong: ['Latissimus dorsi', 'Pectoralis minor'], why: 'The long thoracic nerve (C5–C7) runs down the lateral thoracic wall to serratus anterior.' },
    },
    quadrangular: { scene: 'shoulder-back', hit: ['axillaryNerve', 'circumflexHumeral'], wrong: ['radialNerve', 'circumflexScapular', 'suprascapularNerve'] },
    'midshaft-humerus': {
      scene: 'limb-nerves', focus: ['radial', 'musculocutaneous'], hit: 'radial', wrong: ['median', 'ulnar', 'axillary'], mark: { kind: 'break', at: '@midshaft' },
      then: { q: 'What does the patient lose?', right: 'Lifting the wrist (wrist drop)', wrong: ['Straightening the elbow', 'Bending the fingertips'], why: 'The radial nerve is hit in the spiral groove, after triceps has had its supply, so the wrist drops but the elbow still straightens.' },
    },
    'medial-epicondyle': {
      scene: 'limb-nerves', focus: ['anteriorInterosseous', '@epicondyle', '@midshaft'], hit: 'ulnar', wrong: ['median', 'radial', 'anteriorInterosseous'], mark: { kind: 'break', at: '@epicondyle' },
      then: { q: 'Which small muscles of the hand are lost, so that it claws?', right: 'The interossei and medial lumbricals', wrong: ['The thenar muscles and lateral lumbricals', 'The long extensors of the fingers'], why: 'The ulnar nerve supplies the interossei and the medial lumbricals; losing them gives the claw hand.' },
    },
    'carpal-tunnel': {
      scene: 'limb-nerves', focus: ['@wrist', '@epicondyle'], zoom: 0.8, hit: 'median', wrong: ['ulnar', 'radial', null],
      then: { q: 'Which movement of the hand gets weak?', right: 'Movements of the thumb made by the thenar muscles', wrong: ['Spreading the fingers with the interossei', 'Lifting the wrist with the extensors'], why: 'In the hand the median nerve supplies the thenar muscles, so long compression wastes the thenar eminence.' },
    },
    snuffbox: { scene: 'carpus', hit: 'scaphoid', wrong: ['lunate', 'hamate', 'pisiform'], mark: { kind: 'press', at: 'scaphoid', after: true } },
    'ok-sign': {
      scene: 'limb-nerves', focus: ['anteriorInterosseous', 'posteriorInterosseous', 'superficialRadial'], hit: 'anteriorInterosseous', wrong: ['posteriorInterosseous', 'ulnar', 'superficialRadial'],
      then: { q: 'Which muscles are weak?', right: 'Flexor pollicis longus and the lateral half of FDP', wrong: ['Extensor pollicis longus and extensor digitorum', 'Adductor pollicis and the interossei'], why: 'The AIN supplies FPL, pronator quadratus and the lateral half of FDP: they bend the thumb tip and the index fingertip.' },
    },
    'axillary-ligation': { scene: 'limb-arteries', focus: ['subclavian', 'thoracodorsal', 'suprascapular'], zoom: 0.8, hit: ['suprascapular', 'circumflexScapular', 'thoracodorsal'], mark: { kind: 'block', at: '@axillaryStart' } },
  },
  why: {
    'clavicle-strut': { scene: 'shoulder', hide: ['deltoid', 'pectoralisMinor'], show: ['clavicle'] },
    'scaphoid-avn': { scene: 'carpus', show: ['scaphoid'] },
    'shoulder-unstable': { scene: 'shoulder', hide: ['deltoid', 'pectoralisMinor', 'supraspinatus', 'subscapularis', 'axillaryArtery', 'ribs'], show: ['labrum', 'humerus'] },
    'ulna-tfcc': { scene: 'carpus', show: ['radius', 'ulna', 'scaphoid', 'lunate'] },
    'carrying-angle': { scene: 'skeleton', focus: ['humerus', 'ulna'], show: ['humerus', 'ulna'] },
    'pec-minor-landmark': { scene: 'shoulder', hide: ['deltoid'], show: ['pectoralisMinor', 'axillaryArtery'] },
    'supraspinatus-start': { scene: 'shoulder-back', show: ['supraspinatus'] },
    brachialis: { scene: 'elbow', hide: ['biceps', 'cubitalVein', 'cephalicVein', 'basilicVein', 'brachioradialis'], show: ['brachialis', 'ulna'] },
    'venepuncture-safe': { scene: 'elbow', show: ['cubitalVein', 'brachialArtery', 'medianNerve'] },
    'fds-fdp': { scene: 'forearm-front', hide: ['pronatorTeres', 'fcr', 'palmarisLongus', 'fcu'], show: ['fds', 'fdp'] },
    'median-arm': { scene: 'limb-nerves', focus: ['median', 'musculocutaneous'], show: ['median'] },
  },
};
