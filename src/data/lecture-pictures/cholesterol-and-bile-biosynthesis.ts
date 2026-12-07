// Cholesterol and Bile Biosynthesis → the lecture's own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "Cholesterol Biosynthesis.ppt", resized (at most 960 px) into
// public/figures/cholesterol-and-bile-biosynthesis/c1-s<slide>-<image>.jpg. Pictures already shown as
// diagrams (the steroid nucleus and the summary of the pathway) are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `cholesterol-and-bile-biosynthesis-${n}`;

const pic = (slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/cholesterol-and-bile-biosynthesis/c1-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Cholesterol Biosynthesis (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const CHOLESTEROL_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Every carbon comes from acetate': [
      pic(5, 'image2', 360, 252, 'Where each carbon of cholesterol comes from.',
        'Every carbon is from acetate: the green carbons come from its methyl group and the red carbons from its carbonyl group (the C of the carboxyl). The acetate molecule is drawn at the bottom right so that you can match the two colours.'),
    ],
    'Supplying the cytosol: the Pyruvate–Malate cycle': [
      pic(6, 'image3', 638, 512, 'Carrying acetyl units out of the mitochondrion as citrate.',
        'Left, the mitochondrial matrix; right, the cytosol. In the matrix, pyruvate becomes oxaloacetate (pyruvate carboxylase) and then citrate (citrate synthase). Citrate crosses to the cytosol, where ATP-citrate lyase splits it into acetyl-CoA and oxaloacetate. The oxaloacetate returns as malate and then pyruvate; the malic enzyme step makes the NADPH that the pathway needs.'),
    ],
  },
  [lesson(2)]: {
    'HMG-CoA at a crossroads': [
      pic(8, 'image4', 504, 396, 'Two fates of HMG-CoA: ketone bodies in the mitochondrion, mevalonate in the cytosol.',
        'The same molecule, 3-hydroxy-3-methylglutaryl-CoA, is made from acetoacetyl-CoA, acetyl-CoA and water. In the mitochondria, a cleavage enzyme splits it into acetoacetate and acetyl-CoA (the ketone-body route). In the cytosol, HMG-CoA reductase turns it into mevalonate, the first step of cholesterol synthesis.'),
    ],
  },
  [lesson(3)]: {
    'Stage 3: mevalonate → isopentenyl pyrophosphate': [
      pic(9, 'image5', 684, 468, 'Mevalonate is phosphorylated three times and loses carbon dioxide to give isopentenyl pyrophosphate.',
        'Follow the arrows to the right. Mevalonate takes a phosphate from ATP to become 5-phosphomevalonate, then a second to become 5-pyrophosphomevalonate. A third ATP drives the loss of CO₂ and the phosphate on carbon 3, leaving the five-carbon isopentenyl pyrophosphate, the isoprene building block.'),
    ],
    'Stage 4: joining isoprene units': [
      pic(10, 'image6', 540, 522, 'Joining isoprene units: isopentenyl pyrophosphate attacks an allylic substrate.',
        'An allylic pyrophosphate loses its pyrophosphate to form a reactive carbonium ion. The double bond of isopentenyl pyrophosphate attacks it, and the condensation lengthens the chain by one five-carbon unit, giving geranyl (10 carbons) and then farnesyl (15 carbons) pyrophosphate.'),
    ],
    'Stage 5: squalene → cholesterol': [
      pic(11, 'image7', 576, 216, 'Squalene (30 carbons) is folded and cyclised into cholesterol (27 carbons).',
        'The long squalene chain is shown coiled so that you can see the four rings that will form. Ring closure and the loss of three carbons give cholesterol, with its four-ring nucleus and its side chain.'),
    ],
  },
  [lesson(4)]: {
    'Phosphorylation switches HMGR off': [
      pic(17, 'image9', 640, 493, 'The phosphorylation switch on HMG-CoA reductase.',
        'HMG-CoA reductase is active when it is not phosphorylated and inactive when it carries a phosphate. AMP-activated kinase (itself switched on by phosphorylation, when ATP is low) adds the phosphate; a protein phosphatase removes it. Cholesterol itself and the cAMP–protein kinase A route (through inhibitor PPI-1) push the balance towards the inactive form.'),
    ],
  },
  [lesson(5)]: {
    'From cholesterol to bile acids': [
      pic(18, 'image10', 728, 536, 'From cholesterol to cholyl-CoA and chenodeoxycholyl-CoA.',
        'The first step is 7α-hydroxylase (with NADPH and O₂), which makes 7α-hydroxycholesterol. Several further steps shorten the side chain (losing propionyl-CoA) and add hydroxyl groups, giving the two primary bile acids as their CoA derivatives: cholyl-CoA (three hydroxyls) and chenodeoxycholyl-CoA (two).'),
    ],
    'Conjugation: glycine and taurine': [
      pic(19, 'image11', 750, 200, 'Glycocholic acid and taurocholic acid.',
        'Both are cholic acid joined by an amide bond to an amino acid: glycine (glycocholic acid, left) or taurine (taurocholic acid, right). The extra acid group, fully ionised, makes the bile salt a better detergent.'),
    ],
  },
};
