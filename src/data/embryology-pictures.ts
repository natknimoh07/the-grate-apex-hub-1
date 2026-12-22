// Embryology → the lecture's own pictures (owner, 2026-12-22: "build even better ones for … embryology").
// Pictures from the 2026-2027 Human Embryology deck "L1 Overview and Introduction", pulled out of the
// lecture PDF (content/…/Anatomy/Embryology/) and saved as JPEG in public/figures/embryology/s<slide>.jpg,
// for study within the course, like the other lecture pictures (data/slide-pictures.ts). Left out on
// purpose: textbook covers (copyrighted), clinical patient photographs, and stock pictures with a watermark.
// The note teaches how to read each picture, in our own words. Merged into SLIDE_PICTURES.
import type { Illustration } from '@/data/illustrations';

const pic = (slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/embryology/s${slide}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Human Embryology L1: Overview and Introduction (2026/2027)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const EMBRYOLOGY_PICTURES: Record<string, Record<string, Illustration[]>> = {
  'embryology-16': {
    'From two gametes to one zygote': [
      pic(29, 550, 382,
        'Spermatogenesis (left) and oogenesis (right), compared phase by phase.',
        'Read the two columns side by side. Both go through three phases: multiplication (the spermatogonium or oogonium divides by mitosis), growth (the primary spermatocyte or oocyte grows, then meiosis begins) and differentiation. The difference is the yield. One primary spermatocyte gives four spermatids, and each becomes a sperm. One primary oocyte gives only one large ovum, because each meiotic division throws off a tiny polar body that carries chromosomes but almost no cytoplasm.'),
      pic(30, 797, 772,
        'Oogenesis and spermatogenesis, with fertilization where they meet.',
        'Follow both pathways down to the bottom of the figure. On the left, a primary oocyte (2n) finishes its first division as a secondary oocyte plus the first polar body, about once a month, and stays arrested until a sperm enters. Only then does it finish meiosis II, releasing the second polar body and becoming the ovum. On the right, a primary spermatocyte divides into two secondary spermatocytes and then four spermatids, which mature into sperm. Fertilization joins an n sperm and an n ovum to make the 2n zygote.'),
      pic(27, 300, 264,
        'A human zygote photographed in the laboratory.',
        'The picture shows the cell soon after fertilization, before the first division. Two round pronuclei are visible, one from the sperm and one from the oocyte; they have not yet fused. The polar bodies (the small cells left over from the oocyte\u2019s meiosis) sit in the narrow space under the zona pellucida, the clear glycoprotein shell around the cell. Seeing two pronuclei is how an embryologist checks that fertilization has happened normally.'),
    ],
    'Same genome, different fates: differentiation and morphogens': [
      pic(41, 208, 181,
        'A cluster of early blastomeres inside the zona pellucida.',
        'Every cell in this early cluster looks the same and carries the same genome. Nothing yet labels one cell as a future neuron and another as a future liver cell. That is the puzzle of the section: identical cells must somehow become different, and the next picture shows one way that happens.'),
      pic(43, 685, 335,
        'A morphogen gradient: one source, one signal, several fates.',
        'On the left, a source at one end of the embryo (marked posterior) releases a signalling molecule that spreads outward. On the right, its concentration falls with distance from the source. Each cell reads the local concentration against thresholds: a high level switches on one fate, a medium level another, and a low level a third. That is how identical cells learn where they are, and why the molecule is called a morphogen: it gives the tissue its shape.'),
    ],
    'Induction, morphogenesis and emergence': [
      pic(26, 741, 301,
        'Folding of the flat embryo into a tube, at days 14, 21, 24 and 28.',
        'At day 14 the embryo is a flat disc lying on the yolk sac, with the amniotic cavity above it. Over the next two weeks the head and tail fold under and the sides fold in, so the disc becomes a tube and part of the yolk sac is pinched into the body as the gut: the foregut and hindgut at the two ends, with the midgut still open to the yolk sac through the vitelline duct. By day 28 the lung bud, the liver bud and the heart tube can already be seen. Folding is the shape change that puts the organs inside the body.'),
      pic(47, 850, 383,
        'The heart at 15, 21, 28 and 50 days.',
        'One organ shown at four ages. At 15 days it is a flat crescent. By 21 days it is a straight tube with its future parts in a row: the atria at the bottom, then the ventricles, and the outflow end (conotruncus and aortic sac) at the top. By 28 days the tube has looped and the atria and ventricles are in the right places. At 50 days there are four chambers and the great vessels are separate. This is morphogenesis: the same cells, rearranged by folding, looping and dividing, produce a complex organ.'),
    ],
  },
};
