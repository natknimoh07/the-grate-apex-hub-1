// Videos by other teachers on YouTube (not the GrAte Apex Team), shown on the lesson
// they match (src/components/learning/channel-videos.tsx). Our own videos are in
// apex-explained.ts.
//
// They play in YouTube's own player and are always credited to their channel. Never
// download, re-upload or cut one. To add a video: check on YouTube that it is by that
// channel, that embedding is allowed and that it fits the lesson, add it to
// CHANNEL_VIDEOS, then list its id under the lesson in CHANNEL_LESSON_VIDEOS.

export type ChannelVideo = {
  /** The 11-character YouTube id (the part after "watch?v="). */
  id: string;
  /** The title as it is on YouTube. */
  title: string;
  /** The channel's name as it is on YouTube. */
  channel: string;
};

export const CHANNEL_VIDEOS: readonly ChannelVideo[] = [
  { id: 'C-oZLY7a5EM', title: 'Mediastinum (anatomy)', channel: 'Sam Webster' },
  { id: '8i5eCEclQwI', title: 'Pericardium (anatomy)', channel: 'Sam Webster' },
  { id: '4Y8qKp9QUuM', title: 'Heart (anatomy)', channel: 'Sam Webster' },
  { id: '24geI-c8lSo', title: 'Anatomy inside the heart', channel: 'Sam Webster' },
  { id: 'IlHA-6S90jE', title: 'Coronary arteries & cardiac veins', channel: 'Sam Webster' },
  { id: 'mtqpyzS48zA', title: 'Larynx anatomy', channel: 'Sam Webster' },
  { id: 'qdNdJYg_qjM', title: 'Intercostal muscles', channel: 'Sam Webster' },
  { id: '0edPmmy3t4g', title: 'Pleura (anatomy)', channel: 'Sam Webster' },
  { id: '_RhUBoM85vo', title: 'Lungs (anatomy)', channel: 'Sam Webster' },
  { id: 'eF2i8wxyINE', title: 'Inguinal canal', channel: 'Sam Webster' },
  { id: 'PF3ymhBnAmo', title: 'Stomach (anatomy)', channel: 'Sam Webster' },
  { id: 'SxLHJQoKec0', title: 'Liver (anatomy) - love your liver', channel: 'Sam Webster' },
  { id: 'xgRFDFTHz7M', title: 'Urinary system anatomy introduction', channel: 'Sam Webster' },
  { id: 'ZIyWDAdNxNQ', title: 'Ureters (anatomy)', channel: 'Sam Webster' },
  { id: 'ubii6oApX5E', title: 'Rotator cuff muscles', channel: 'Sam Webster' },
  { id: 'jKS1Tm8awUA', title: 'Elbow muscles (anatomy)', channel: 'Sam Webster' },
  { id: 'e_N7VSawTgI', title: 'Brachial plexus anatomy', channel: 'Sam Webster' },
  { id: 'leNAjZIhI9I', title: 'Eye: cranial nerves of the extraocular muscles (anatomy)', channel: 'Sam Webster' },
  { id: 'QVhO1AtqIdw', title: 'Cranial nerves', channel: 'Sam Webster' },
  { id: 'GIjjfYUFsTE', title: 'Circle of Willis anatomy', channel: 'Sam Webster' },
  { id: 'ADtVFvxe03g', title: 'Histology of the stomach', channel: 'Sam Webster' },
  { id: 'Aa9-nh0Riss', title: 'Histology of the liver', channel: 'Sam Webster' },
  { id: '-7j3xNj6GIg', title: 'Shotgun Histology Heart', channel: 'WashingtonDeceit' },
  { id: 'RQP1LC5zYhA', title: 'Shotgun Histology Trachea', channel: 'WashingtonDeceit' },
  { id: 'H_Yo8Zv66tM', title: 'Shotgun Histology Small Intestine Jejunum', channel: 'WashingtonDeceit' },
  { id: 'M6zcmsy8c-o', title: 'Shotgun Histology Small Intestine Ileum', channel: 'WashingtonDeceit' },
  { id: 'WFQLFHbMMaM', title: 'Shotgun Histology Three Muscle Types', channel: 'WashingtonDeceit' },
  { id: 'xamYVlNF5Zo', title: 'Cardiovascular | Cardiac Cycle', channel: 'Ninja Nerd' },
  { id: '0O3FfHPE9PU', title: 'Cardiovascular | Cardiac Output', channel: 'Ninja Nerd' },
  { id: '2g7pFPXG2eE', title: 'Cardiovascular | Fundamentals of Blood Pressure', channel: 'Ninja Nerd' },
  { id: '791ZsLSmCjo', title: "Cardiovascular | ECG's", channel: 'Ninja Nerd' },
  { id: 'mNadr6bGEMU', title: 'Respiratory | Spirometry: Lung Volumes & Capacities', channel: 'Ninja Nerd' },
  { id: 'BTwgmMfqOW4', title: 'Respiratory | Compliance & Elasticity', channel: 'Ninja Nerd' },
  { id: 'bhJarMGNFw4', title: 'Respiratory | Oxygen-Hemoglobin Dissociation Curve', channel: 'Ninja Nerd' },
  { id: 'yUtngVm93-c', title: 'Respiratory | External Respiration: Ventilation Perfusion Coupling', channel: 'Ninja Nerd' },
  { id: 'SVqSqPOcahY', title: 'Renal | Glomerular Filtration', channel: 'Ninja Nerd' },
  { id: 'ISpVjQSlml4', title: 'Renal | Proximal Convoluted Tubule', channel: 'Ninja Nerd' },
  { id: 'uYu-zvCXiV4', title: 'Renal | Loop of Henle', channel: 'Ninja Nerd' },
  { id: 'NIbclTo3duU', title: 'Gastrointestinal | Gastric Secretion: The Cephalic & Gastric Phase', channel: 'Ninja Nerd' },
  { id: 'BeI0-xw_cSQ', title: 'Endocrinology | Synthesis of Thyroid Hormone', channel: 'Ninja Nerd' },
  { id: 'EfexbuyIqCY', title: 'Female Reproductive Cycle | Menstrual Cycle', channel: 'Ninja Nerd' },
  { id: 'Jk_9IhHVOTk', title: 'Neurology | Resting Membrane, Graded, Action Potentials', channel: 'Ninja Nerd' },
  { id: 'gggC9vctvBQ', title: 'Metabolism | Glycolysis', channel: 'Ninja Nerd' },
  { id: 'YpV96faQOZc', title: 'Metabolism | Gluconeogenesis', channel: 'Ninja Nerd' },
  { id: 'rr7IRYLqleg', title: 'Metabolism | The Krebs Cycle', channel: 'Ninja Nerd' },
  { id: 'eXXpUxg9vn4', title: 'Metabolism | Pentose Phosphate Pathway', channel: 'Ninja Nerd' },
  { id: 'zVGbd-df7Y8', title: 'Metabolism | Glycogenesis', channel: 'Ninja Nerd' },
  { id: 'AsD0hOkVZXU', title: 'Metabolism | Electron Transport Chain: Overview', channel: 'Ninja Nerd' },
  { id: 'OyQ1cgBw8HA', title: 'Metabolism | Fatty Acid Oxidation: Part 1', channel: 'Ninja Nerd' },
  { id: 'nurZ2nNovp8', title: 'Metabolism | Cholesterol Metabolism', channel: 'Ninja Nerd' },
  { id: 'XZEJ5PNvjkk', title: 'Metabolism | Urea Cycle', channel: 'Ninja Nerd' },
  { id: 'SGzp9wqeu84', title: 'Hematology | Hemostasis: Coagulation Cascade', channel: 'Ninja Nerd' },
  { id: 'LSYED-7riNY', title: 'Immunology Overview', channel: 'Armando Hasudungan' },
  { id: 'YcPicFL5Jnw', title: 'Endocrinology - Overview', channel: 'Armando Hasudungan' },
  { id: 'JlI5N2N4d-k', title: 'Endocrinology - Adrenal Glands', channel: 'Armando Hasudungan' },
  { id: '5jWAiE4dhHc', title: 'Endocrinology - Insulin', channel: 'Armando Hasudungan' },
  { id: 'EEM0iRJNhU8', title: 'Endocrinology - Calcium and Phosphate Regulation', channel: 'Armando Hasudungan' },
  { id: 'EwTZ1fypivg', title: 'Embrology - Day 0 7 Fertilization, Zygote, Blastocyst', channel: 'Armando Hasudungan' },
  { id: 'zTXmaVgobNw', title: 'Foetal (Fetal) Circulation', channel: 'Armando Hasudungan' },
];

/** Lesson id → video ids, best first. */
export const CHANNEL_LESSON_VIDEOS: Readonly<Record<string, readonly string[]>> = {
  'cardiovascular-system-gross-1': ['C-oZLY7a5EM'],
  'cardiovascular-system-gross-2': ['8i5eCEclQwI'],
  'cardiovascular-system-gross-3': ['4Y8qKp9QUuM'],
  'cardiovascular-system-gross-4': ['24geI-c8lSo'],
  'cardiovascular-system-gross-5': ['IlHA-6S90jE'],
  'respiratory-system-gross-2': ['mtqpyzS48zA'],
  'head-and-neck-10': ['mtqpyzS48zA'],
  'respiratory-system-gross-4': ['qdNdJYg_qjM'],
  'respiratory-system-gross-6': ['0edPmmy3t4g'],
  'respiratory-system-gross-7': ['_RhUBoM85vo'],
  'gastrointestinal-system-gross-3': ['eF2i8wxyINE'],
  'gastrointestinal-system-gross-5': ['PF3ymhBnAmo'],
  'gastrointestinal-system-gross-8': ['SxLHJQoKec0'],
  'urinary-system-gross-1': ['xgRFDFTHz7M'],
  'urinary-system-gross-3': ['ZIyWDAdNxNQ'],
  'upper-limb-3': ['ubii6oApX5E'],
  'upper-limb-4': ['jKS1Tm8awUA'],
  'upper-limb-6': ['e_N7VSawTgI'],
  'head-and-neck-3': ['leNAjZIhI9I'],
  'head-and-neck-8': ['QVhO1AtqIdw'],
  'head-and-neck-9': ['QVhO1AtqIdw'],
  'neuroanatomy-5': ['GIjjfYUFsTE'],
  'gastrointestinal-system-micro-4': ['ADtVFvxe03g'],
  'gastrointestinal-system-micro-6': ['Aa9-nh0Riss'],
  'cardiovascular-system-micro-1': ['-7j3xNj6GIg'],
  'respiratory-system-micro-2': ['RQP1LC5zYhA'],
  'gastrointestinal-system-micro-5': ['H_Yo8Zv66tM', 'M6zcmsy8c-o'],
  'anatomy-06': ['WFQLFHbMMaM'],
  'cardiovascular-physiology-1': ['xamYVlNF5Zo'],
  'cardiovascular-physiology-3': ['0O3FfHPE9PU'],
  'cardiovascular-physiology-4': ['2g7pFPXG2eE'],
  'cardiovascular-physiology-9': ['791ZsLSmCjo'],
  'respiratory-physiology-2': ['mNadr6bGEMU'],
  'respiratory-physiology-3': ['BTwgmMfqOW4'],
  'respiratory-physiology-5': ['bhJarMGNFw4'],
  'respiratory-physiology-7': ['yUtngVm93-c'],
  'renal-physiology-2': ['SVqSqPOcahY'],
  'renal-physiology-3': ['ISpVjQSlml4'],
  'renal-physiology-4': ['uYu-zvCXiV4'],
  'gastrointestinal-physiology-4': ['NIbclTo3duU'],
  'endocrinology-4': ['BeI0-xw_cSQ'],
  'reproductive-physiology-6': ['EfexbuyIqCY'],
  'physiology-03': ['Jk_9IhHVOTk'],
  'biochemistry-03': ['gggC9vctvBQ'],
  'biochemistry-04': ['YpV96faQOZc'],
  'biochemistry-06': ['rr7IRYLqleg'],
  'biochemistry-07': ['eXXpUxg9vn4'],
  'biochemistry-08': ['zVGbd-df7Y8'],
  'biochemistry-09': ['AsD0hOkVZXU'],
  'biochemistry-10': ['OyQ1cgBw8HA'],
  'cholesterol-and-bile-biosynthesis-1': ['nurZ2nNovp8'],
  'amino-acid-metabolism-5': ['XZEJ5PNvjkk'],
  'blood-coagulation-and-fibrinolysis-1': ['SGzp9wqeu84'],
  'immunology-2': ['LSYED-7riNY'],
  'endocrinology-1': ['YcPicFL5Jnw'],
  'endocrinology-5': ['JlI5N2N4d-k'],
  'endocrinology-6': ['5jWAiE4dhHc'],
  'endocrinology-7': ['EEM0iRJNhU8'],
  'embryology-1': ['EwTZ1fypivg'],
  'embryology-2': ['EwTZ1fypivg'],
  'embryology-12': ['zTXmaVgobNw'],
};

export function channelVideosFor(lessonId?: string): ChannelVideo[] {
  const ids = (lessonId && CHANNEL_LESSON_VIDEOS[lessonId]) || [];
  return ids.flatMap((id) => CHANNEL_VIDEOS.find((video) => video.id === id) ?? []);
}
