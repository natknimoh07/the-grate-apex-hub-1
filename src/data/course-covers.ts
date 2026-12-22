// Cover pictures for the HB2 courses (owner, 2026-12-20: "new topic cards for anatomy, physiology and
// biochemistry HB2"). The files are web-sized copies of the pictures in
// content/topic cards/ (Physiology at its full size, sharpened; Biochemistry enlarged 2x and sharpened), kept in public/images/course-covers/. `width` / `height` are the file's own
// size: the card draws the picture in an SVG with that viewBox, filling its frame and cropping the
// edges of a tall or wide picture (owner, 2026-12-22; no blurred border).
//
// Rights: the Anatomy picture was supplied by the owner (2026-12-20, a 360 px original enlarged 3x and sharpened); the Biochemistry photo is
// marked CC0 in its own metadata (Rawpixel); the Physiology picture was supplied by the owner.
// The glassware photo "Basic Medical chemistry.jpeg" carries a photographer's watermark and
// credit, so it is not used.
export type CourseCover = { src: string; width: number; height: number; alt: string };

export const COURSE_COVERS: Readonly<Record<string, CourseCover>> = {
  'hb2-anatomy': { src: '/images/course-covers/hb2-anatomy-v2.jpg', width: 1080, height: 1080, alt: 'Layers of the human body: lymph vessels, blood vessels and heart, brain and nerves, muscles and the skeleton' },
  'hb2-physiology': { src: '/images/course-covers/hb2-physiology-v2.jpg', width: 618, height: 1080, alt: 'A doctor holding a stethoscope in front of a glowing heartbeat trace' },
  // HB1 Semester 1 (owner, 2026-12-20: "new HB1 topic cards").
  'bmc': { src: '/images/course-covers/hb1-bmc-v2.jpg', width: 960, height: 480, alt: 'Plastic molecule models over the periodic table' },
  'biolchem': { src: '/images/course-covers/hb1-biolchem-v2.jpg', width: 1472, height: 828, alt: 'A chemistry bench with glassware in front of a periodic table' },
  'cellstruct': { src: '/images/course-covers/hb1-cellstruct-v3.jpg', width: 1246, height: 832, alt: 'Gloved hands placing a tissue sample on a slide with tweezers' },
  'algebra': { src: '/images/course-covers/hb1-algebra-v2.jpg', width: 944, height: 944, alt: 'A page of printed algebra equations in close-up' },
  'compapp': { src: '/images/course-covers/hb1-compapp-v3.jpg', width: 1205, height: 832, alt: 'The Excel and PowerPoint logos on a starry background' },
  'commskills': { src: '/images/course-covers/hb1-commskills-v2.jpg', width: 736, height: 981, alt: 'English vocabulary and grammar books with a handwritten notebook' },
  'medgen': { src: '/images/course-covers/hb1-medgen-v2.jpg', width: 1472, height: 828, alt: 'A glowing blue DNA double helix' },
  'stats': { src: '/images/course-covers/hb1-stats-v2.jpg', width: 1242, height: 1240, alt: 'Handwritten normal distribution curves and a table of areas' },
  // HB1 Semester 2 (owner, 2026-12-21).
  'anatomy': { src: '/images/course-covers/hb1-anatomy-v1.jpg', width: 564, height: 1002, alt: 'A collage of old anatomical plates: the torso with its organs, a heart, a brain, an ear and a spine' },
  'physiology': { src: '/images/course-covers/hb1-physiology-v1.jpg', width: 720, height: 1280, alt: 'A glowing transparent human figure half under water, ringed by heart, brain and DNA symbols' },
  'biochemistry': { src: '/images/course-covers/hb1-biochemistry-v1.jpg', width: 736, height: 1053, alt: 'A hand-drawn DNA helix with flowers, flasks, molecules and safety goggles' },
  'behavioural': { src: '/images/course-covers/hb1-behavioural-v1.jpg', width: 1470, height: 980, alt: 'An illustrated thinking head made of puzzle pieces, holding up the last green piece' },
  'entomology': { src: '/images/course-covers/hb1-entomology-v1.jpg', width: 736, height: 736, alt: 'Trays of pinned beetles and other insect specimens' },
  'hb2-biochemistry': { src: '/images/course-covers/hb2-biochemistry-v2.jpg', width: 1470, height: 980, alt: 'A laboratory bench with flasks of coloured liquid and shelves of bottles' },
};

/** The picture on the "Anatomy drills" button of the HB2 Anatomy course page: the old woodcut figure that was the course card before 2026-12-20 (owner's request, 2026-12-21). */
export const ANATOMY_DRILLS_COVER: CourseCover = { src: '/images/course-covers/anatomy-drills-v1.jpg', width: 464, height: 720, alt: 'Old woodcut of a standing figure with the blood vessels drawn on the body' };

export const courseCover = (courseId: string | null | undefined): CourseCover | null => (courseId ? COURSE_COVERS[courseId] ?? null : null);
