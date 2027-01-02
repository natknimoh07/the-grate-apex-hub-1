// Cover pictures for the HB1, HB2 and HB3 courses (owner, 2026-12-20: "new topic cards for anatomy, physiology and
// biochemistry HB2"). The files are web-sized copies of the pictures in
// content/topic cards/ (Physiology at its full size, sharpened; Biochemistry enlarged 2x and sharpened), kept in public/images/course-covers/. `width` / `height` are the file's own
// size: the card draws the picture in an SVG with that viewBox, filling its frame and cropping the
// edges of a tall or wide picture (owner, 2026-12-22; no blurred border).
//
// Rights: the Anatomy picture was supplied by the owner (2026-12-20, a 360 px original enlarged 3x and sharpened); the Biochemistry photo is
// marked CC0 in its own metadata (Rawpixel); the Physiology picture was supplied by the owner.
// The glassware photo "Basic Medical chemistry.jpeg" carries a photographer's watermark and
// credit, so it is not used.
// The eight pictures under 1,000 px wide were enlarged to 1,080 px and lightly sharpened on 2026-12-23, so
// they stay crisp across a whole card; they hold no more detail than before (bigger originals would).
// HB3 covers (added 2027-01-02): originals in content/topic cards/<course id>.jpg, web copies 1470x980. Every picture is
// free to use in an app without payment (Pexels licence: https://www.pexels.com/license/):
//   hb3micro: https://www.pexels.com/photo/19728524/ (wkandark), Pexels licence
//   hb3path1: https://www.pexels.com/photo/13949979/ (vladimirsrajber), Pexels licence
//   hb3comm1: https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg (John Snow, 1854), public domain; cropped
//   hb3beh1: https://www.pexels.com/photo/17483868/ (Novoto Studio for Google DeepMind), Pexels licence; cropped
//   hb3pharm1: https://www.pexels.com/photo/143654/ (freestocks), Pexels licence
//   hb3path2: https://commons.wikimedia.org/wiki/File:Histopathology_of_squamous_cell_carcinoma_of_the_urinary_bladder,_high_magnification.jpg, CC0
//   hb3haem: https://www.pexels.com/photo/5149400/ (roger-brown-3435524), Pexels licence; cropped
//   hb3comm2: https://www.pexels.com/photo/33303164/ (owoahene-photography), Pexels licence; cropped
//   hb3beh2: https://www.pexels.com/photo/7659869/ (thirdman), Pexels licence
//   hb3paravir: https://www.pexels.com/photo/7542650/ (daniel-dan), Pexels licence
//   hb3pharm2: https://www.pexels.com/photo/32210639/ (martabranco), Pexels licence
export type CourseCover = { src: string; width: number; height: number; alt: string;
  /** The part kept when the frame is shorter than the picture; the middle unless said. */
  focus?: 'top' };

const SIGN_LANGUAGE_COVER: CourseCover = { src: '/images/course-covers/hb1-sign-language-v1.jpg', width: 1184, height: 846, alt: 'A chart of drawn hand signs, each with its word' };

export const COURSE_COVERS: Readonly<Record<string, CourseCover>> = {
  'hb2-anatomy': { src: '/images/course-covers/hb2-anatomy-v2.jpg', width: 1080, height: 1080, alt: 'Layers of the human body: lymph vessels, blood vessels and heart, brain and nerves, muscles and the skeleton' },
  'hb2-physiology': { src: '/images/course-covers/hb2-physiology-v3.jpg', width: 1080, height: 1887, alt: 'A doctor holding a stethoscope in front of a glowing heartbeat trace' },
  // HB1 Semester 1 (owner, 2026-12-20: "new HB1 topic cards").
  'bmc': { src: '/images/course-covers/hb1-bmc-v3.jpg', width: 1080, height: 540, alt: 'Plastic molecule models over the periodic table' },
  'biolchem': { src: '/images/course-covers/hb1-biolchem-v2.jpg', width: 1472, height: 828, alt: 'A chemistry bench with glassware in front of a periodic table' },
  'cellstruct': { src: '/images/course-covers/hb1-cellstruct-v3.jpg', width: 1246, height: 832, alt: 'Gloved hands placing a tissue sample on a slide with tweezers' },
  'algebra': { src: '/images/course-covers/hb1-algebra-v3.jpg', width: 1080, height: 1080, alt: 'A page of printed algebra equations in close-up' },
  'compapp': { src: '/images/course-covers/hb1-compapp-v3.jpg', width: 1205, height: 832, alt: 'The Excel and PowerPoint logos on a starry background' },
  'commskills': { src: '/images/course-covers/hb1-commskills-v3.jpg', width: 1080, height: 1440, alt: 'English vocabulary and grammar books with a handwritten notebook' },
  'medgen': { src: '/images/course-covers/hb1-medgen-v2.jpg', width: 1472, height: 828, alt: 'A glowing blue DNA double helix' },
  'stats': { src: '/images/course-covers/hb1-stats-v2.jpg', width: 1242, height: 1240, alt: 'Handwritten normal distribution curves and a table of areas' },
  // HB1 Semester 2 (owner, 2026-12-21).
  'anatomy': { src: '/images/course-covers/hb1-anatomy-v2.jpg', width: 1080, height: 1919, alt: 'A collage of old anatomical plates: the torso with its organs, a heart, a brain, an ear and a spine' },
  'physiology': { src: '/images/course-covers/hb1-physiology-v2.jpg', width: 1080, height: 1920, focus: 'top', alt: 'A glowing transparent human figure half under water, ringed by heart, brain and DNA symbols' },
  'biochemistry': { src: '/images/course-covers/hb1-biochemistry-v2.jpg', width: 1080, height: 1545, alt: 'A hand-drawn DNA helix with flowers, flasks, molecules and safety goggles' },
  'behavioural': { src: '/images/course-covers/hb1-behavioural-v1.jpg', width: 1470, height: 980, alt: 'An illustrated thinking head made of puzzle pieces, holding up the last green piece' },
  'entomology': { src: '/images/course-covers/hb1-entomology-v2.jpg', width: 1080, height: 1080, alt: 'Trays of pinned beetles and other insect specimens' },
  // Ghanaian Sign Language, both semesters (owner's picture, 2026-12-24).
  'gsl1': SIGN_LANGUAGE_COVER,
  'gsl2': SIGN_LANGUAGE_COVER,
  'hb2-biochemistry': { src: '/images/course-covers/hb2-biochemistry-v2.jpg', width: 1470, height: 980, alt: 'A laboratory bench with flasks of coloured liquid and shelves of bottles' },
  // HB3, both semesters (2027-01-02); sources and licences at the top of this file.
  'hb3micro': { src: '/images/course-covers/hb3-hb3micro-v1.jpg', width: 1470, height: 980, alt: 'A hand holding a glowing orange agar plate streaked with dark bacterial colonies' },
  'hb3path1': { src: '/images/course-covers/hb3-hb3path1-v1.jpg', width: 1470, height: 980, alt: 'A white laboratory microscope lit against a dark background' },
  'hb3comm1': { src: '/images/course-covers/hb3-hb3comm1-v1.jpg', width: 1470, height: 980, alt: "John Snow's map of the 1854 London cholera outbreak, with deaths marked as black bars around the Broad Street pump" },
  'hb3beh1': { src: '/images/course-covers/hb3-hb3beh1-v1.jpg', width: 1470, height: 980, alt: 'A computer drawing of a purple brain made of fine woven lines' },
  'hb3pharm1': { src: '/images/course-covers/hb3-hb3pharm1-v1.jpg', width: 1470, height: 980, alt: 'A pile of colourful tablets and capsules' },
  'hb3path2': { src: '/images/course-covers/hb3-hb3path2-v1.jpg', width: 1470, height: 980, alt: 'A pink and purple stained tissue section of squamous cell carcinoma under the microscope' },
  'hb3haem': { src: '/images/course-covers/hb3-hb3haem-v1.jpg', width: 1470, height: 980, alt: 'Models of red blood cells on a white background' },
  'hb3comm2': { src: '/images/course-covers/hb3-hb3comm2-v1.jpg', width: 1470, height: 980, alt: 'Aerial view of Barekese, a town in the Ashanti Region of Ghana, with red roofs and a wide dirt road' },
  'hb3beh2': { src: '/images/course-covers/hb3-hb3beh2-v1.jpg', width: 1470, height: 980, alt: 'A patient explaining with open hands to a doctor holding a clipboard, faces not shown' },
  'hb3paravir': { src: '/images/course-covers/hb3-hb3paravir-v1.jpg', width: 1470, height: 980, alt: 'A computer drawing of green spiked virus particles on a dark background' },
  'hb3pharm2': { src: '/images/course-covers/hb3-hb3pharm2-v1.jpg', width: 1470, height: 980, alt: 'A blood pressure monitor, pill bottles and tablets on a printed heart tracing' },
};

/** The picture on the "Anatomy drills" button of the HB2 Anatomy course page: the old woodcut figure that was the course card before 2026-12-20 (owner's request, 2026-12-21). */
export const ANATOMY_DRILLS_COVER: CourseCover = { src: '/images/course-covers/anatomy-drills-v1.jpg', width: 464, height: 720, alt: 'Old woodcut of a standing figure with the blood vessels drawn on the body' };

/** The picture on Connect's XP battles card (owner's picture, 2026-12-24). */
export const BATTLE_COVER: CourseCover = { src: '/images/battles/xp-battle-v1.jpg', width: 626, height: 376, alt: 'VS between a blue podium and a red podium' };

/** The picture on Explore's Apex Explained card (owner's picture, 2026-12-24). */
export const APEX_EXPLAINED_COVER: CourseCover = { src: '/images/explore/apex-explained-v1.jpg', width: 480, height: 640, alt: 'Someone studying on a tablet by a desk lamp, with city lights at night outside' };

export const courseCover = (courseId: string | null | undefined): CourseCover | null => (courseId ? COURSE_COVERS[courseId] ?? null : null);
