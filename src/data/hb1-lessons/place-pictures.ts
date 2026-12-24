// Puts the drawn pictures (drawn-pictures.ts, scripts/hb1-figures/) into their HB1 lessons, so the
// lesson files stay as they are. Same rule as bmc-pictures.ts: `after` counts a section's blocks
// without its pictures.
import type { Hb1Lesson } from '@/data/hb1-lessons';
import type { LegacySection } from '@/data/legacy-study';
import { DRAWN_PICTURES } from '@/data/hb1-lessons/drawn-pictures';
import { numberFigures } from '@/data/hb1-lessons/pictures';

type Block = LegacySection['blocks'][number];
const CREDIT = 'drawn for GrAte Apex from the lecture';

export function withDrawnPictures(lesson: Hb1Lesson): Hb1Lesson {
  const places = DRAWN_PICTURES[lesson.id];
  if (!places?.length) return lesson;
  const sections = lesson.sections.map((section) => {
    const here = places.filter((place) => place.section === section.id);
    if (!here.length) return section;
    let index = -1;
    const blocks = section.blocks.flatMap((block): Block[] => {
      if (block.k === 'illus') return [block];
      index += 1;
      return [block, ...here.filter((place) => place.after === index).map((place) => ({ k: 'illus' as const, src: `/images/hb1/${place.id}.svg`, w: place.w, h: place.h, cap: place.cap, credit: CREDIT, url: '', note: place.note }))];
    });
    return { ...section, blocks };
  });
  return { ...lesson, sections: numberFigures(sections) };
}
