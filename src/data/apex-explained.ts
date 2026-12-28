// Apex Explained: the GrAte Apex Team's YouTube lessons, shown on the Explore page
// and in the video library (data/video-library.ts, /explore/videos).
//
// Videos stay on YouTube (public, embeddable) and play inside the app: nothing is
// stored in the app or on Cloudinary. To add a video, add one entry to APEX_VIDEOS
// with its 11-character YouTube id (the part after "watch?v=").

export type ApexSubjectId = 'physiology' | 'biochemistry' | 'anatomy' | 'chemistry' | 'genetics' | 'psychology' | 'statistics';

export const APEX_SUBJECTS: readonly { id: ApexSubjectId; label: string }[] = [
  { id: 'physiology', label: 'Physiology' },
  { id: 'biochemistry', label: 'Biochemistry' },
  { id: 'anatomy', label: 'Anatomy' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'genetics', label: 'Cells and genetics' },
  { id: 'psychology', label: 'Psychology' },
  { id: 'statistics', label: 'Statistics' },
];

export type ApexChapter = { at: string; label: string };
export type ApexVideo = {
  id: string;
  subject: ApexSubjectId;
  title: string;
  /** Running time as shown on YouTube, e.g. "21:13". */
  length: string;
  summary?: string;
  chapters?: readonly ApexChapter[];
};

export const APEX_VIDEOS: readonly ApexVideo[] = [
  {
    id: '7eq3_OIhgIM',
    subject: 'physiology',
    title: 'Cardiovascular Physiology | Part 1',
    length: '21:13',
    summary: 'Video 1 of the Cardiovascular Physiology series: the heart, its conduction system, the Wiggers diagram and ventricular filling.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:56', label: 'Route of blood' },
      { at: '2:37', label: 'The heart' },
      { at: '5:28', label: 'The electrical trigger' },
      { at: '9:19', label: 'The conduction system' },
      { at: '10:16', label: 'A heartbeat' },
      { at: '13:33', label: 'Wiggers diagram' },
      { at: '15:47', label: 'Ventricular refill' },
      { at: '18:50', label: 'Atrial kick' },
      { at: '20:34', label: 'Conclusion' },
    ],
  },
  {
    id: 'XunkDIYuvM0',
    subject: 'physiology',
    title: 'Cardiac Cycle Explained: Pressures, Valves and Wiggers Diagram',
    length: '33:11',
    summary: 'Video 2 of the Cardiovascular Physiology series: isovolumetric contraction, ejection and relaxation, the heart volumes and their formulas, and the heart sounds.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:07', label: 'Recap' },
      { at: '1:42', label: 'Isovolumetric contraction' },
      { at: '5:29', label: 'Ejection' },
      { at: '8:45', label: 'Relaxation' },
      { at: '11:44', label: 'Volumes' },
      { at: '13:38', label: 'Formulas and practice' },
      { at: '17:45', label: 'Left vs right' },
      { at: '22:37', label: 'Auscultation' },
      { at: '23:39', label: 'Heart sounds' },
      { at: '29:46', label: 'Check yourself' },
      { at: '32:56', label: 'Conclusion' },
    ],
  },
  {
    id: '2ER-_917nJM',
    subject: 'biochemistry',
    title: 'Fatty Acid Synthesis Part 1 | Biochemistry',
    length: '30:47',
    summary: 'Fatty acids built from the start, one step at a time: the enzymes, the citrate shuttle, the mechanism and palmitate.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '1:54', label: 'Why make fat?' },
      { at: '2:59', label: 'Cast' },
      { at: '5:00', label: 'Synthase vs synthetase' },
      { at: '5:32', label: 'Enzymes' },
      { at: '6:58', label: 'When and where' },
      { at: '9:43', label: 'Citrate shuttle' },
      { at: '12:10', label: 'Step 1: mechanism and regulation' },
      { at: '15:45', label: 'Acetyl-CoA synthetase' },
      { at: '17:22', label: 'Step 2: the transfer' },
      { at: '18:58', label: 'Condensation, reduction, dehydration, reduction' },
      { at: '21:21', label: 'Palmitate synthesis' },
      { at: '22:55', label: 'Beta oxidation vs fatty acid synthesis' },
      { at: '24:23', label: 'Other fatty acid synthesis' },
      { at: '25:35', label: 'Clinical significance' },
      { at: '26:14', label: 'Exam traps' },
      { at: '27:27', label: 'Summary' },
    ],
  },
  {
    id: 'kCBGpzSFuBo',
    subject: 'biochemistry',
    title: 'Fatty Acid Synthesis Part 2 | Cholesterol Biosynthesis',
    length: '24:26',
    summary: 'Cholesterol and bile salts built one step at a time: what cholesterol is for, the pathway, statins, regulation and the enterohepatic loop.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:52', label: 'Analogy' },
      { at: '1:36', label: 'Roadmap' },
      { at: '2:08', label: 'Functions of cholesterol' },
      { at: '3:07', label: 'The process' },
      { at: '7:52', label: 'The whole pathway' },
      { at: '8:48', label: 'Statins' },
      { at: '9:47', label: 'Regulation' },
      { at: '15:15', label: 'Fate of cholesterol' },
      { at: '16:22', label: 'Bile salt biosynthesis' },
      { at: '18:17', label: 'Enterohepatic loop' },
      { at: '19:21', label: 'Clinical significance' },
      { at: '20:24', label: 'Quiz' },
      { at: '24:15', label: 'Conclusion' },
    ],
  },
  {
    id: 'wVVD1kkRMu0',
    subject: 'biochemistry',
    title: 'Amino Acid Metabolism Part 1',
    length: '21:57',
    summary: 'Part 1 of the Amino Acid Metabolism series: the amino acid core, how amino acids are grouped, and their general reactions.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:56', label: 'Origin of amino acids' },
      { at: '2:33', label: 'Amino acid core' },
      { at: '4:54', label: 'Groupings of amino acids' },
      { at: '9:52', label: 'Decarboxylation' },
      { at: '11:47', label: 'Transamination' },
      { at: '15:40', label: 'Oxidative deamination' },
      { at: '17:59', label: 'Transdeamination' },
      { at: '19:20', label: 'Recap' },
      { at: '20:43', label: 'Quiz' },
      { at: '21:43', label: 'Conclusion' },
    ],
  },
  {
    id: 'FGhtnYTIGTA',
    subject: 'biochemistry',
    title: 'Glucogenic vs Ketogenic Amino Acids Made Easy',
    length: '37:30',
    summary: 'Video 2 of the Amino Acid series: the carbon skeletons, how each group of amino acids is broken down, and the diseases that follow when a step fails.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:07', label: 'Carbon skeleton' },
      { at: '3:29', label: 'Branched-chain amino acids' },
      { at: '4:34', label: 'BCAA catabolism' },
      { at: '9:00', label: 'Maple syrup urine disease' },
      { at: '12:19', label: 'Aromatic amino acids' },
      { at: '13:57', label: 'PKU' },
      { at: '18:00', label: 'Tyrosine metabolism' },
      { at: '20:00', label: 'Tyrosinaemia' },
      { at: '22:25', label: 'Alkaptonuria' },
      { at: '24:05', label: 'Melanin and albinism' },
      { at: '26:47', label: 'Catecholamines' },
      { at: '29:04', label: 'Histidine metabolism' },
      { at: '30:56', label: 'Tryptophan' },
      { at: '33:13', label: 'Serine and glycine' },
      { at: '34:59', label: 'Recap' },
    ],
  },
  {
    id: 'DSU28vOg6PU',
    subject: 'biochemistry',
    title: 'Transport of Ammonia and Urea Cycle',
    length: '39:28',
    summary: 'How ammonia is carried safely around the body, why it is toxic, and the urea cycle step by step, with its regulation and clinical side.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:07', label: 'Nitrogen problem' },
      { at: '1:30', label: 'Ammonia assimilation' },
      { at: '5:49', label: 'Glutamine' },
      { at: '15:05', label: 'Ammonia toxicity' },
      { at: '17:14', label: 'Nitrogen excretion' },
      { at: '18:32', label: 'Urea cycle' },
      { at: '27:58', label: 'Link to the citric acid cycle' },
      { at: '29:33', label: 'Summary' },
      { at: '31:04', label: 'Regulation' },
      { at: '32:35', label: 'Clinical correlation' },
      { at: '35:56', label: 'Amino acid derivatives' },
      { at: '36:26', label: 'Recap' },
      { at: '37:57', label: 'Quiz' },
    ],
  },
  {
    id: '81hQmQ9nuJk',
    subject: 'anatomy',
    title: 'The Cardiac Cycle (Part 1): Conduction, Filling & the Wiggers Diagram | Gross Anatomy',
    length: '27:03',
    summary: 'The cardiovascular system in gross anatomy: the circulatory system, the mediastinum, the pericardium and the outside of the heart.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:44', label: 'Roadmap' },
      { at: '1:16', label: 'Compact organs' },
      { at: '3:09', label: 'Parenchyma arrangement' },
      { at: '4:18', label: 'Tubular organ coats' },
      { at: '6:52', label: 'Circulatory system' },
      { at: '8:54', label: 'Mediastinum' },
      { at: '14:31', label: 'Pericardium' },
      { at: '19:31', label: 'The heart: outside' },
      { at: '25:22', label: 'The heart: landmarks' },
    ],
  },
  {
    id: '7anBJpPubA0',
    subject: 'anatomy',
    title: 'Heart Anatomy: Chambers, Valves and SA Node',
    length: '30:23',
    summary: 'Inside the heart: the wall, the four chambers, the valves and cardiac skeleton, the conduction system, the coronary arteries and the venous drainage.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:07', label: 'The wall of the heart' },
      { at: '1:45', label: 'The chambers' },
      { at: '3:32', label: 'Right atrium' },
      { at: '6:02', label: 'Right ventricle' },
      { at: '8:07', label: 'Left atrium and ventricle' },
      { at: '11:50', label: 'Valves and cardiac skeleton' },
      { at: '13:47', label: 'Valves on the chest wall' },
      { at: '14:52', label: 'Heart sounds' },
      { at: '15:42', label: 'Conduction system' },
      { at: '18:57', label: 'Routes of circulation' },
      { at: '20:37', label: 'Coronary arteries' },
      { at: '23:31', label: 'Venous drainage' },
      { at: '25:16', label: 'Clinical notes' },
      { at: '27:28', label: 'Exam traps' },
      { at: '28:38', label: 'Quiz' },
    ],
  },
  {
    id: 'f6IggA9kXCk',
    subject: 'chemistry',
    title: 'Alkenes and Alkynes (Part 1): Markovnikov’s Rule and Rearrangements',
    length: '27:06',
    summary: 'The double bond, why alkenes react and how to predict the products: Markovnikov’s rule, regioselectivity, hydration, rearrangement, anti-Markovnikov and the radical chain mechanism.',
  },
  {
    id: 'UOAI90OJKpc',
    subject: 'chemistry',
    title: 'Alkenes and Alkynes (Part 2): Reactions of Alkenes and Alkynes',
    length: '26:36',
    summary: 'Halogenation and oxidation of alkenes, then the alkynes: their bond, hydrogenation, keto-enol tautomerism, the acetylide ion and oxidative cleavage.',
    chapters: [
      { at: '0:00', label: 'Intro' },
      { at: '0:54', label: 'Recap' },
      { at: '2:20', label: 'Halogenation' },
      { at: '8:58', label: 'Oxidation' },
      { at: '10:46', label: 'Alkynes: the bond' },
      { at: '12:07', label: 'Hydrogenation' },
      { at: '13:50', label: 'Halogens and hydrogen halides' },
      { at: '15:00', label: 'Keto-enol tautomerism' },
      { at: '16:36', label: 'Terminal alkynes' },
      { at: '18:35', label: 'Acetylide ion' },
      { at: '19:45', label: 'Oxidative cleavage' },
      { at: '20:22', label: 'Summary of reactions' },
      { at: '22:18', label: 'Memory hooks' },
      { at: '23:43', label: 'Practice question' },
      { at: '26:08', label: 'Conclusion' },
    ],
  },
];

export const isYoutubeId = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id);

/** "1:02:03" or "2:37" to seconds; 0 when it can't be read. */
export function chapterSeconds(at: string): number {
  const parts = at.split(':').map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some((n) => !Number.isInteger(n) || n < 0)) return 0;
  return parts.reduce((total, n) => total * 60 + n, 0);
}

/** The in-app player address (YouTube's privacy-friendly embed, no related videos from other channels). `start`/`end` are seconds. */
export const embedUrl = (id: string, start = 0, end = 0) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&autoplay=1&enablejsapi=1${start > 0 ? `&start=${Math.floor(start)}` : ''}${end > 0 ? `&end=${Math.floor(end)}` : ''}`;
export const watchUrl = (id: string, start = 0) => `https://www.youtube.com/watch?v=${id}${start > 0 ? `&t=${Math.floor(start)}s` : ''}`;
export const thumbnailUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** The subjects that have at least one video, in the order above, each with its videos. */
export function videosBySubject(videos: readonly ApexVideo[] = APEX_VIDEOS) {
  return APEX_SUBJECTS.map((subject) => ({ ...subject, videos: videos.filter((video) => video.subject === subject.id) })).filter((group) => group.videos.length > 0);
}

// ─── Videos inside Study lessons ───────────────────────────────────────────
// A lesson that matches a video (or part of one) plays that part on its videos page
// (src/components/learning/lesson-videos.tsx, src/app/learn/lesson-videos.tsx). Each part plays from `start` to `end`
// (m:ss); a part with no `end` plays to the end of the video. Times come from the
// chapters in the video's YouTube description. A lesson can have more than one of our videos: list them in
// the order to watch them.

export type VideoPart = { label: string; start: string; end?: string };
export type LessonVideo = { videoId: string; parts?: readonly VideoPart[] };

export const LESSON_VIDEOS: Readonly<Record<string, readonly LessonVideo[]>> = {
  // Biochemistry → Fatty Acid Biosynthesis (2ER-_917nJM)
  'fatty-acid-biosynthesis-1': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Synthase vs synthetase', start: '5:00', end: '5:32' },
    { label: 'Enzymes', start: '5:32', end: '6:58' },
  ] }],
  'fatty-acid-biosynthesis-2': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Why make fat?', start: '1:54', end: '2:59' },
    { label: 'When and where', start: '6:58', end: '9:43' },
  ] }],
  'fatty-acid-biosynthesis-3': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Citrate shuttle', start: '9:43', end: '12:10' },
    { label: 'Step 1: mechanism and regulation', start: '12:10', end: '15:45' },
  ] }],
  'fatty-acid-biosynthesis-4': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Cast', start: '2:59', end: '5:00' },
    { label: 'Step 2: the transfer', start: '17:22', end: '18:58' },
  ] }],
  'fatty-acid-biosynthesis-5': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Condensation, reduction, dehydration, reduction', start: '18:58', end: '21:21' },
    { label: 'Palmitate synthesis', start: '21:21', end: '22:55' },
  ] }],
  'fatty-acid-biosynthesis-6': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Beta oxidation vs fatty acid synthesis', start: '22:55', end: '24:23' },
  ] }],
  'fatty-acid-biosynthesis-7': [{ videoId: '2ER-_917nJM', parts: [
    { label: 'Other fatty acid synthesis', start: '24:23', end: '25:35' },
  ] }],

  // Physiology → Cardiovascular Physiology, lesson 1 (7eq3_OIhgIM)
  'cardiovascular-physiology-1': [{ videoId: '7eq3_OIhgIM', parts: [
    { label: 'Route of blood', start: '0:56', end: '2:37' },
    { label: 'The heart', start: '2:37', end: '5:28' },
    { label: 'The electrical trigger', start: '5:28', end: '9:19' },
    { label: 'The conduction system', start: '9:19', end: '10:16' },
    { label: 'A heartbeat', start: '10:16', end: '13:33' },
    { label: 'Wiggers diagram', start: '13:33', end: '15:47' },
    { label: 'Ventricular refill', start: '15:47', end: '18:50' },
    { label: 'Atrial kick', start: '18:50', end: '20:34' },
  ] }, { videoId: 'XunkDIYuvM0', parts: [
    { label: 'Isovolumetric contraction', start: '1:42', end: '5:29' },
    { label: 'Ejection', start: '5:29', end: '8:45' },
    { label: 'Relaxation', start: '8:45', end: '11:44' },
    { label: 'Volumes', start: '11:44', end: '13:38' },
    { label: 'Formulas and practice', start: '13:38', end: '17:45' },
    { label: 'Left vs right', start: '17:45', end: '22:37' },
  ] }],

  // Anatomy → Cardiovascular System (gross), lessons 1 to 3 (81hQmQ9nuJk)
  'cardiovascular-system-gross-1': [{ videoId: '81hQmQ9nuJk', parts: [
    { label: 'Circulatory system', start: '6:52', end: '8:54' },
    { label: 'Mediastinum', start: '8:54', end: '14:31' },
  ] }],
  'cardiovascular-system-gross-2': [{ videoId: '81hQmQ9nuJk', parts: [
    { label: 'Pericardium', start: '14:31', end: '19:31' },
  ] }],
  'cardiovascular-system-gross-3': [{ videoId: '81hQmQ9nuJk', parts: [
    { label: 'The heart: outside', start: '19:31', end: '25:22' },
    { label: 'The heart: landmarks', start: '25:22' },
  ] }, { videoId: '7anBJpPubA0', parts: [
    { label: 'The wall of the heart', start: '0:07', end: '1:45' },
  ] }],

  // HB1 → Alkenes (f6IggA9kXCk): the whole video, its description has no chapters
  'bmc-05': [{ videoId: 'f6IggA9kXCk' }, { videoId: 'UOAI90OJKpc', parts: [
    { label: 'Halogenation', start: '2:20', end: '8:58' },
    { label: 'Oxidation', start: '8:58', end: '10:46' },
  ] }],

  // Biochemistry → Cholesterol and Bile Biosynthesis (kCBGpzSFuBo)
  'cholesterol-and-bile-biosynthesis-1': [{ videoId: 'kCBGpzSFuBo', parts: [
    { label: 'Functions of cholesterol', start: '2:08', end: '3:07' },
  ] }],
  'cholesterol-and-bile-biosynthesis-2': [{ videoId: 'kCBGpzSFuBo', parts: [
    { label: 'The process', start: '3:07', end: '7:52' },
  ] }],
  'cholesterol-and-bile-biosynthesis-3': [{ videoId: 'kCBGpzSFuBo', parts: [
    { label: 'The process', start: '3:07', end: '7:52' },
    { label: 'The whole pathway', start: '7:52', end: '8:48' },
  ] }],
  'cholesterol-and-bile-biosynthesis-4': [{ videoId: 'kCBGpzSFuBo', parts: [
    { label: 'Statins', start: '8:48', end: '9:47' },
    { label: 'Regulation', start: '9:47', end: '15:15' },
  ] }],
  'cholesterol-and-bile-biosynthesis-5': [{ videoId: 'kCBGpzSFuBo', parts: [
    { label: 'Fate of cholesterol', start: '15:15', end: '16:22' },
    { label: 'Bile salt biosynthesis', start: '16:22', end: '18:17' },
    { label: 'Enterohepatic loop', start: '18:17', end: '19:21' },
  ] }],

  // Biochemistry → Amino Acid Metabolism (wVVD1kkRMu0, FGhtnYTIGTA, DSU28vOg6PU)
  'amino-acid-metabolism-1': [{ videoId: 'wVVD1kkRMu0', parts: [
    { label: 'Origin of amino acids', start: '0:56', end: '2:33' },
    { label: 'Amino acid core', start: '2:33', end: '4:54' },
  ] }],
  'amino-acid-metabolism-2': [{ videoId: 'wVVD1kkRMu0', parts: [
    { label: 'Groupings of amino acids', start: '4:54', end: '9:52' },
  ] }, { videoId: 'FGhtnYTIGTA', parts: [
    { label: 'Carbon skeleton', start: '0:07', end: '3:29' },
  ] }],
  'amino-acid-metabolism-3': [{ videoId: 'wVVD1kkRMu0', parts: [
    { label: 'Decarboxylation', start: '9:52', end: '11:47' },
    { label: 'Transamination', start: '11:47', end: '15:40' },
    { label: 'Oxidative deamination', start: '15:40', end: '17:59' },
    { label: 'Transdeamination', start: '17:59', end: '19:20' },
  ] }],
  'amino-acid-metabolism-4': [{ videoId: 'DSU28vOg6PU', parts: [
    { label: 'Nitrogen problem', start: '0:07', end: '1:30' },
    { label: 'Ammonia assimilation', start: '1:30', end: '5:49' },
    { label: 'Glutamine', start: '5:49', end: '15:05' },
    { label: 'Ammonia toxicity', start: '15:05', end: '17:14' },
    { label: 'Nitrogen excretion', start: '17:14', end: '18:32' },
  ] }],
  'amino-acid-metabolism-5': [{ videoId: 'DSU28vOg6PU', parts: [
    { label: 'Urea cycle', start: '18:32', end: '27:58' },
    { label: 'Link to the citric acid cycle', start: '27:58', end: '29:33' },
    { label: 'Summary', start: '29:33', end: '31:04' },
    { label: 'Regulation', start: '31:04', end: '32:35' },
    { label: 'Clinical correlation', start: '32:35', end: '35:56' },
  ] }],
  'amino-acid-metabolism-6': [{ videoId: 'FGhtnYTIGTA', parts: [
    { label: 'Branched-chain amino acids', start: '3:29', end: '4:34' },
    { label: 'BCAA catabolism', start: '4:34', end: '9:00' },
    { label: 'Maple syrup urine disease', start: '9:00', end: '12:19' },
    { label: 'Aromatic amino acids', start: '12:19', end: '13:57' },
    { label: 'PKU', start: '13:57', end: '18:00' },
  ] }],
  'amino-acid-metabolism-7': [{ videoId: 'FGhtnYTIGTA', parts: [
    { label: 'Tyrosine metabolism', start: '18:00', end: '20:00' },
    { label: 'Tyrosinaemia', start: '20:00', end: '22:25' },
    { label: 'Alkaptonuria', start: '22:25', end: '24:05' },
    { label: 'Melanin and albinism', start: '24:05', end: '26:47' },
    { label: 'Catecholamines', start: '26:47', end: '29:04' },
    { label: 'Histidine metabolism', start: '29:04', end: '30:56' },
    { label: 'Tryptophan', start: '30:56', end: '33:13' },
    { label: 'Serine and glycine', start: '33:13', end: '34:59' },
  ] }],

  // Physiology → Cardiovascular Physiology, lesson 2 (XunkDIYuvM0)
  'cardiovascular-physiology-2': [{ videoId: 'XunkDIYuvM0', parts: [
    { label: 'Auscultation', start: '22:37', end: '23:39' },
    { label: 'Heart sounds', start: '23:39', end: '29:46' },
  ] }],

  // Anatomy → Cardiovascular System (gross), lessons 4 and 5 (7anBJpPubA0)
  'cardiovascular-system-gross-4': [{ videoId: '7anBJpPubA0', parts: [
    { label: 'The chambers', start: '1:45', end: '3:32' },
    { label: 'Right atrium', start: '3:32', end: '6:02' },
    { label: 'Right ventricle', start: '6:02', end: '8:07' },
    { label: 'Left atrium and ventricle', start: '8:07', end: '11:50' },
    { label: 'Valves and cardiac skeleton', start: '11:50', end: '13:47' },
    { label: 'Valves on the chest wall', start: '13:47', end: '14:52' },
    { label: 'Heart sounds', start: '14:52', end: '15:42' },
  ] }],
  'cardiovascular-system-gross-5': [{ videoId: '7anBJpPubA0', parts: [
    { label: 'Conduction system', start: '15:42', end: '18:57' },
    { label: 'Coronary arteries', start: '20:37', end: '23:31' },
    { label: 'Venous drainage', start: '23:31', end: '25:16' },
    { label: 'Clinical notes', start: '25:16', end: '27:28' },
  ] }],

  // HB1 → Alkynes (UOAI90OJKpc)
  'bmc-alkynes': [{ videoId: 'UOAI90OJKpc', parts: [
    { label: 'Alkynes: the bond', start: '10:46', end: '12:07' },
    { label: 'Hydrogenation', start: '12:07', end: '13:50' },
    { label: 'Halogens and hydrogen halides', start: '13:50', end: '15:00' },
    { label: 'Keto-enol tautomerism', start: '15:00', end: '16:36' },
    { label: 'Terminal alkynes', start: '16:36', end: '18:35' },
    { label: 'Acetylide ion', start: '18:35', end: '19:45' },
    { label: 'Oxidative cleavage', start: '19:45', end: '20:22' },
    { label: 'Summary of reactions', start: '20:22', end: '22:18' },
  ] }],
};

/** Our own videos for a lesson, in the order to watch them. */
export const ourVideosFor = (lessonId?: string): readonly LessonVideo[] => (lessonId ? LESSON_VIDEOS[lessonId] : undefined) ?? [];
/** The parts of one of our videos that a lesson needs; none means the whole video. */
export const videoPartsFor = (lessonId: string | undefined, videoId: string): readonly VideoPart[] => ourVideosFor(lessonId).find((video) => video.videoId === videoId)?.parts ?? [];
export const videoById = (id: string) => APEX_VIDEOS.find((video) => video.id === id);
