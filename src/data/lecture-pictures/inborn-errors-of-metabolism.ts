// Inborn Errors of Metabolism → the lecture's own pictures, shown in the lessons (owner, 2026-12-30).
// Taken from "Inborn Errors of Metabolism.pdf" into public/figures/inborn-errors-of-metabolism/i-s<page>.jpg.
// Left out: page 26 (a photograph of a real child) and page 29 (a picture marked as a commercial question bank's).
// Pages 3 and 21 are already shown as diagrams.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `inborn-errors-of-metabolism-${n}`;

const pic = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/inborn-errors-of-metabolism/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture page ${slide}, Inborn Errors of Metabolism (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const INBORN_ERRORS_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(4)]: {
    'Phenylketonuria (PKU)': [
      pic('i-s20', 20, 600, 459, 'Phenylketonuria: the reaction, the gene and the inheritance.',
        'Three pictures in one. Left: phenylalanine should become tyrosine by gaining an OH; this is the step that fails. Top right: the PAH gene is on the long arm of chromosome 12. Bottom right: two carrier parents (half blue) have a 25% chance of an affected child, 50% of a carrier and 25% of a child with two normal copies.'),
    ],
    'Methylmalonic aciduria (MMA)': [
      pic('i-s22', 22, 615, 435, 'Where the pathway stops in methylmalonic acidaemia.',
        'Four amino acids, odd-chain fatty acids and gut bacteria all feed into methylmalonyl-CoA. Normally methylmalonyl-CoA mutase, helped by vitamin B₁₂ (cobalamin), turns it into succinyl-CoA for energy. The red bars show the block. Methylmalonyl-CoA rises (red arrow), propionyl-CoA builds up behind it, and these slow the urea cycle and the citric acid cycle.'),
    ],
    'Tay-Sachs disease': [
      pic('i-s23', 23, 906, 572, 'Why GM2 ganglioside builds up in Tay-Sachs disease.',
        'Compare the two rows. Top: a normal lysosome has hexosaminidase A, so GM2 is digested and the remains leave the cell. Bottom: in Tay-Sachs only that one enzyme is missing. GM2 cannot be digested, nothing leaves, and the swollen vacuoles collect in the cell.'),
      pic('i-s24', 24, 1200, 762, 'Tay-Sachs disease from gene to eye: healthy above, affected below.',
        'Read each column as a pair. The HEXA gene is mutated; the enzyme β-hexosaminidase A is lacking, so GM2 ganglioside collects; the neurones swell and degenerate; and the retina shows a cherry-red spot at the macula. The spot is red because the macula has no swollen ganglion cells over it, while the retina around it turns pale.'),
    ],
    'Severe combined immunodeficiency (SCID)': [
      pic('i-s25', 25, 609, 486, 'How a missing enzyme, ADA, kills lymphocytes.',
        'Going right is the normal route: adenosine deaminase (ADA) removes the amino group (red box) and makes deoxyinosine, which is salvaged or becomes uric acid. Without ADA, deoxyadenosine goes down instead and is phosphorylated to dAMP, dADP and dATP. The dATP is toxic to lymphocytes, so the child cannot fight infection.'),
    ],
  },
  [lesson(5)]: {
    Thalassaemias: [
      pic('i-s28', 28, 744, 269, 'The genes behind β- and α-thalassaemia.',
        'A red cross is a gene that does not work. α side: there are four α genes, and the disease worsens as one, two, three (HbH disease) and four (Hb Barts, fatal) are lost. β side: there are two β genes. Check the two β labels on the left: one normal gene with one lost gene is usually called minor (trait), so the names “minor” and “intermedia” seem to have been exchanged.'),
    ],
    Cystinosis: [
      pic('i-s30', 30, 372, 302, 'Cystine trapped inside the lysosome.',
        'The orange circle is the lysosome. Cystine should leave through cystinosin, the blue transporter in its membrane, but the CTNS mutation (red crosses) stops it, so cystine builds up, as in the two small microscope pictures. The green arrows show the treatment: cysteamine enters, forms cysteamine–cysteine, and that can leave by another way.'),
    ],
    'Menkes syndrome': [
      pic('i-s31', 31, 589, 390, 'How ATP7A moves copper through and out of the cell.',
        'ATP7A is the yellow pump and the grey dots are copper. Above the dotted line (high copper), the pump travels from the Golgi to the cell membrane and pushes copper out. Below it (low copper), the pump returns to the Golgi. In Menkes syndrome ATP7A is faulty: copper stays in the gut lining and does not reach the rest of the body.'),
    ],
  },
  [lesson(6)]: {
    'Osteogenesis imperfecta': [
      pic('i-s33', 33, 500, 497, 'Making collagen: normal on the left, osteogenesis imperfecta on the right.',
        'Follow one row at a time. The dark mark on the right-hand chain is the mutation. It slows the winding of the triple helix, so the chains gain more sugars and OH groups than normal (compare step 2 on each side). Outside the cell the faulty molecules pack less neatly and carry mineral badly, which leaves the bone brittle.'),
    ],
    'Zellweger syndrome': [
      pic('i-s34', 34, 1131, 736, 'How a healthy cell builds a peroxisome.',
        'Start at the top. A small pre-peroxisome from the endoplasmic reticulum takes in membrane proteins (black squares), and can then import the matrix enzymes (green dots). It grows, divides and is finally broken down. In Zellweger syndrome this assembly fails: the enzymes never get in, so very long chain fatty acids cannot be broken down.'),
    ],
    'Haemophilia A': [
      pic('i-s36', 36, 594, 401, 'What happens after an injury, with and without factor VIII.',
        'Steps 1 and 2 are the same for everyone: the vessel bleeds, then narrows, and clotting begins. Then compare the columns. Normally a stable fibrin clot covers the platelet plug and bleeding stops. In haemophilia A the lack of factor VIII makes the fibrin clot late or incomplete, so bleeding goes on. The platelets themselves are normal; it is the fibrin that is missing.'),
    ],
  },
};
