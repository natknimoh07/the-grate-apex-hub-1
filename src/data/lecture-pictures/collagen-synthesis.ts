// Collagen Synthesis → the lecture's own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "Collagen.ppt", resized (at most 960 px) into
// public/figures/collagen-synthesis/k1-s<slide>-<image>.jpg. Scanned textbook pages, portraits and
// photographs of patients (the scurvy deck) are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `collagen-synthesis-${n}`;

const pic = (slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/collagen-synthesis/k1-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Collagen (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** Owner, 2026-12-30: pictures the lesson text describes, cut from the slide. */
const cut = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/collagen-synthesis/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Collagen (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const COLLAGEN_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Cells and the extracellular matrix': [
      pic(7, 'image3', 760, 513, 'Fibronectin, a long matrix protein with a binding site for each partner.',
        'The chain is drawn as a string of domains, each labelled with what it binds: collagen, heparin, cells, and other fibronectin molecules (self-association). The enlarged part on the right shows the cell-binding domain, where the three amino acids Arg–Gly–Asp (the RGD sequence) are the part that the cell’s integrins recognise.'),
      pic(8, 'image4', 554, 726, 'Integrins link the matrix outside the cell to the actin filaments inside it.',
        'Top: two views of cells under the microscope, with the matrix fibres in green and the actin stress fibres in red. Bottom: an integrin has an α and a β subunit that cross the cell membrane. Outside, they bind matrix proteins; inside, they connect through talin, vinculin and α-actinin to the actin filaments.'),
    ],
    'The four phases of wound healing': [
      pic(11, 'image6', 708, 501, 'The four phases of acute wound healing.',
        'Read across the top: haemostasis (seconds to hours), the inflammatory phase (hours to days), the proliferative phase (days to a week) and remodelling (weeks to months). The coloured boxes list what happens in each phase, from vasoconstriction and platelet aggregation, through neutrophils and macrophages, to fibroblasts making collagen and finally the remodelled, stronger scar. Growth factors act throughout.'),
      cut('k1-s9', 9, 1200, 548, 'TGF-β1 from platelets calls the cells that heal a wound.',
        'Start with the platelets on the left, which release TGF-β1. The wedge shows its two effects: first it attracts cells (chemoattraction), then, where there is more of it, it activates them. Above, monocytes become macrophages, which release further signals and help new vessels to grow. Below, fibroblasts make more matrix and break down less.'),
    ],
  },
  [lesson(2)]: {
    Collagen: [
      pic(14, 'image7', 445, 555, 'Collagen fibrils seen in the electron microscope.',
        'Each layer is a sheet of collagen fibrils cut in a different direction: some lie along the plane of the section and show their regular cross-banding, and others are cut across and look like dots. The layers run at right angles to one another, a plywood-like arrangement that resists pulling in many directions. The scale bar is 5 µm.'),
    ],
  },
  [lesson(3)]: {
    'Overview of collagen synthesis': [
      cut('k1-s34', 34, 1200, 698, 'Early steps in making procollagen.',
        '(A) Three chains are being made on ribosomes. While they grow, prolyl and lysyl hydroxylase add OH groups. (B) The three finished chains wind together into a triple helix. Look at the red ends: they are extra segments that do not wind, and the C-terminal ones are joined by their SH groups, which lines the chains up. The ends are cut off later.'),
    ],
  },
  [lesson(4)]: {
    'Cross-links': [
      cut('k1-s28', 28, 1076, 1121, 'Cross-links inside one collagen molecule and between molecules.',
        'Each column is one collagen molecule, a triple helix. The dashed lines are covalent cross-links. One kind joins chains within the same molecule (intramolecular); the other joins neighbouring molecules (intermolecular). Notice that the molecules are staggered, not level. These links give collagen its strength when it is pulled.'),
    ],
  },
  [lesson(5)]: {
    'Ehlers-Danlos syndrome': [
      cut('k1-s67', 67, 765, 1170, 'Collagen chains in Ehlers–Danlos syndrome type VII and in a healthy person.',
        'Each peak is one kind of chain; heavier chains move less and lie further left. The healthy sample (bottom) has two peaks, α1 and α2. The patient’s (top) has two extra ones, pro-α1 and pro-α2: chains whose end pieces were never cut off. Collagen that keeps its ends cannot pack into strong fibres, so the joints are loose.'),
    ],
  },
  [lesson(6)]: {
    'Where elastin is and what it does': [
      pic(6, 'image2', 463, 468, 'An elastin network at rest and stretched.',
        'Each green strand is one elastin molecule, a loose random coil. The red bars are cross-links between molecules. When the tissue is stretched, the coils straighten out; when it relaxes, they spring back to the tangled coil, which is how elastin gives tissue its recoil.'),
    ],
    'Cross-links in elastin': [
      pic(80, 'image37', 902, 960, 'Making lysinonorleucine from two lysines.',
        'Read from the top. A lysine residue in the chain is turned into an aldehyde (allysine) by lysyl oxidase. The aldehyde reacts with the amino group of another lysine to form a Schiff base (C=N), and when that bond is reduced the result is lysinonorleucine, a cross-link between the two chains.'),
      pic(81, 'image38', 953, 953, 'Desmosine, the cross-link found only in elastin.',
        'Four lysine side chains meet at one ring (a pyridinium ring, with the N⁺ at the centre), tying up to four elastin chains together. Desmosine is unique to elastin.'),
    ],
  },
};
