import type { OrganFrame } from './organ-3d-types';

// Plain names of the parts a simulation lights up (scene groups in public/sim3d/scenes.js),
// for the "Lit up now" line: colour alone does not say what is glowing.
export const PART_NAMES: Record<string, string> = {
  acral: 'hands, feet and jaw', adrenals: 'adrenal glands', airways: 'airways', ampulla: 'ampulla of the uterine tube', amygdala: 'amygdala', anterior: 'anterior pituitary', arteries: 'arteries', atria: 'atria', bileduct: 'bile duct', bladder: 'bladder', body: 'skeleton', bones: 'bones', brainstem: 'brainstem',
  broca: 'Broca’s area', callosum: 'corpus callosum', carotid: 'carotid bodies', caudate: 'caudate', cerebellum: 'cerebellum', cervix: 'cervix', chamber: 'anterior chamber', chiasm: 'optic chiasm', cnIII: 'oculomotor nerve (III)', cochlea: 'cochlea', cochleaL: 'left cochlea', cochleaR: 'right cochlea', cochlearNerve: 'cochlear nerve', colliculi: 'inferior colliculi',
  colon: 'colon', cornea: 'cornea', cortexL: 'left cortex', cortexR: 'right cortex', cordLesion: 'injured cord', cordLesionR: 'injured half of the cord', cs: 'corticospinal tract', csL: 'left corticospinal tract', csR: 'right corticospinal tract', dc: 'dorsal columns', dcL: 'left dorsal column', dcR: 'right dorsal column', diaphragm: 'diaphragm', dorsal: 'dorsal horn', drum: 'eardrum',
  ducts: 'milk ducts', duodenum: 'duodenum', ejaculatory: 'ejaculatory ducts', epididymis: 'epididymis', ew: 'Edinger–Westphal nucleus', external: 'external anal sphincter', eyeL: 'left eye', eyeR: 'right eye', femoral: 'femoral nerve', floor: 'pelvic floor', frontal: 'frontal lobe', gallbladder: 'gallbladder', gut: 'gut', hams: 'hamstrings', heart: 'heart', hippocampi: 'hippocampus',
  hippocampus: 'hippocampus', hypothalamus: 'hypothalamus', ijv: 'internal jugular vein', insula: 'taste cortex (insula)', iris: 'iris', ix: 'glossopharyngeal nerve (IX)', jejunum: 'small intestine', kidneys: 'kidneys', la: 'left atrium', leftLung: 'left lung', lens: 'lens', lesion: 'injured segment', lesionR: 'injured half', lgn: 'lateral geniculate nucleus', liver: 'liver', lobes: 'milk-making lobes', lungs: 'lungs', lungsAll: 'lungs',
  lv: 'left ventricle', medulla: 'medulla', mgb: 'medial geniculate body', midbrain: 'substantia nigra (midbrain)', mouth: 'mouth', mucosa: 'olfactory mucosa', nerve: 'nerve', nerveL: 'left nerve', nerveR: 'right nerve', nerves: 'olfactory nerves', nts: 'nucleus of the solitary tract', nuclei: 'cochlear nuclei', occipital: 'occipital lobe', oesophagus: 'oesophagus', ossicles: 'ossicles', ovaries: 'ovaries', ovaryL: 'left ovary', ovaryR: 'right ovary',
  pallidus: 'globus pallidus', pancreas: 'pancreas', parahippocampal: 'parahippocampal cortex', parathyroids: 'parathyroid glands', parietal: 'parietal lobe', parietalL: 'left parietal area', parietalR: 'right parietal area', pelvis: 'renal pelvis', penis: 'penis', pharynx: 'pharynx', phrenic: 'phrenic nerves', pituitary: 'pituitary', pleura: 'pleural space', pons: 'pons', posterior: 'posterior pituitary', precentral: 'motor cortex', precentralL: 'left motor cortex', prefrontal: 'prefrontal cortex', prostate: 'prostate', pudendal: 'pudendal nerve', puborectalis: 'puborectalis',
  putamen: 'putamen', quads: 'quadriceps', ra: 'right atrium', retina: 'retina', rightLung: 'right lung', rv: 'right ventricle', salivary: 'salivary glands', semilunar: 'aortic and pulmonary valves', seminal: 'seminal vesicles', sigmoid: 'sigmoid colon and rectum', sinus: 'carotid sinus', st: 'spinothalamic tract', stL: 'left spinothalamic tract', stR: 'right spinothalamic tract', stapes: 'stapes', stomach: 'stomach', subthalamic: 'subthalamic nucleus', sympathetic: 'sympathetic nerves',
  temporal: 'temporal lobe', testes: 'testes', thalamus: 'thalamus', thyroid: 'thyroid', tongue: 'tongue', tractL: 'left optic tract', tractR: 'right optic tract', tubes: 'uterine tubes', ureters: 'ureters', urethra: 'urethra', uterus: 'uterus', v1: 'primary visual cortex', vagina: 'vagina', vagus: 'vagus nerve (X)', valves: 'heart valves', vas: 'vas deferens', veins: 'veins', ventral: 'ventral horn', ventricles: 'ventricles', vestibularNerve: 'vestibular nerve', vestibule: 'vestibule and semicircular canals', vii: 'facial nerve (VII)', visual: 'visual association area', wernicke: 'Wernicke’s area', zonules: 'lens fibres (zonules)',
};

/** The parts glowing now, brightest first, at most three. */
export function litParts(frame: OrganFrame): string[] {
  const names = Object.entries(frame.glow ?? {})
    .filter(([key, glow]) => glow >= 0.25 && PART_NAMES[key])
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => PART_NAMES[key]);
  return [...new Set(names)].slice(0, 3);
}
