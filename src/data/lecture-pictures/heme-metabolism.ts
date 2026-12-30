// Heme Metabolism → the lectures' own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "Haem26.ppt" (deck 1) or "Haem Catabolism25C (1).ppt" (deck 2), resized (at most
// 960 px) into public/figures/heme-metabolism/h<deck>-s<slide>-<image>.jpg. Scanned textbook pages, a vitamin B₁₂
// drawing, tiny pictures and pictures already shown as diagrams are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `heme-metabolism-${n}`;
const LECTURE: Record<number, string> = { 1: 'Haem', 2: 'Haem catabolism' };

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/heme-metabolism/h${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[deck]} (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** Owner, 2026-12-30: pictures the lesson text describes, cut from the slide. */
const cut = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/heme-metabolism/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[Number(file[1])]} (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const HEME_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(2)]: {
    'Step 1: ALA synthase': [
      pic(1, 13, 'image8', 960, 471, 'The first step: succinyl-CoA and glycine make δ-aminolevulinate (ALA).',
        'Follow the arrows into the middle. Glycine (with its amino group) and succinyl-CoA come together; the enzyme ALA synthase releases coenzyme A (CoA-SH) and carbon dioxide, and what is left is ALA, a five-carbon molecule that still carries the amino group and a ketone.'),
    ],
    'Step 3: PBG deaminase builds a chain': [
      pic(1, 17, 'image12', 960, 665, 'A dipyrromethane: two pyrroles joined by one methene bridge, still attached to the enzyme.',
        'Each ring on the left and right is one pyrrole, with an acetate (COO⁻) and a propionate side chain. The bridge between them is the single CH₂ link. The enzyme (Enz–S) holds the growing chain by its own sulphur.'),
      pic(1, 19, 'image14', 960, 941, 'Hydroxymethylbilane, the linear four-pyrrole chain released by PBG deaminase.',
        'Four pyrroles in a row, A to D, joined by three CH₂ bridges, with an OH on the last ring. Because the chain is open, it is not yet a porphyrin: the ring has still to be closed in the next step.'),
    ],
    'Step 4: closing the ring — III, not I': [
      pic(1, 20, 'image15', 960, 471, 'Uroporphyrinogen III synthase turns hydroxymethylbilane into uroporphyrinogen III.',
        'Compare the two molecules. On the left, the open chain; on the right, a closed ring. The synthase flips the last ring (D) over before closing, so the side chains run in a different order from the type I isomer that would form on its own. Without the enzyme, the chain closes by itself into the useless type I.'),
    ],
  },
  [lesson(3)]: {
    'Two compartments': [
      pic(1, 25, 'image18', 699, 960, 'The enzymes of haem synthesis, from glycine and succinate down to haem.',
        'Read from top to bottom: ALA synthase, ALA dehydratase, PBG deaminase, then the branch point at uroporphyrinogen (type I or III), uroporphyrinogen decarboxylase, coproporphyrinogen oxidase, protoporphyrinogen oxidase and, last, ferrochelatase, which puts Fe²⁺ into protoporphyrin IX to make haem. Only the type III route leads on to haem.'),
      cut('h1-s24', 24, 1200, 796, 'Haem synthesis starts and ends in the mitochondrion.',
        'The large shape is the mitochondrion. At the top left, succinyl-CoA and glycine make ALA, which leaves for the cytosol. The middle steps run along the bottom, from left to right, and join four rings into one. The intermediate then goes back in on the right, and ferrochelatase adds the iron at the top. The side chains are lettered A (acetate), P (propionate), M (methyl) and V (vinyl).'),
    ],
  },
  [lesson(4)]: {
    'Hemin keeps haem and globin in step': [
      cut('h1-s29', 29, 1200, 809, 'Hemin controls both haem and globin.',
        'The dark bar separates mitochondria from cytosol. Start at hemin, the oxidised form of haem, at the lower middle; a circled minus means “blocks”. Upwards, hemin holds back ALA synthase: its making and its entry into the mitochondrion. To the right, it prevents eIF2 from being inactivated, so globin can be made. Plenty of haem therefore means less new haem and more globin to use it.'),
    ],
  },
  [lesson(5)]: {
    'Which enzyme, which porphyria': [
      pic(1, 40, 'image23', 900, 946, 'The haem pathway beside the porphyria caused by each enzyme.',
        'On the left is the pathway with each enzyme named; the boxes on the right name the porphyria that results when that step is deficient: ALA dehydratase porphyria, acute intermittent porphyria, congenital erythropoietic porphyria, porphyria cutanea tarda, hereditary coproporphyria, variegate porphyria and erythropoietic protoporphyria.'),
    ],
    'Lead poisoning': [
      pic(1, 37, 'image22', 652, 960, 'ALA and GABA side by side.',
        'The two molecules have a very similar shape (a carboxylate at one end, an amino group at the other). Lead blocks ALA dehydratase, so ALA builds up; it may then mimic GABA, the brain’s main inhibitory transmitter, which helps to explain the nervous symptoms of lead poisoning.'),
    ],
  },
  [lesson(6)]: {
    'Inside the macrophage': [
      pic(2, 12, 'image7', 595, 542, 'Old red cells are taken up by macrophages and the haem is broken down.',
        'Follow the red cell into the macrophage: it is digested in a phagolysosome, haem is split from globin, the globin goes to amino acids, the iron is stored (ferritin, haemosiderin) or released to transferrin, and the porphyrin becomes unconjugated bilirubin, which is carried away bound to albumin.'),
    ],
    'Haem oxygenase': [
      cut('h2-s20', 20, 1079, 857, 'From haem to bilirubin, with everything released on the way.',
        'Go down the centre. Haem oxygenase opens the ring using O₂ and NADPH (passed on by cytochrome P450 reductase). Three things come out: iron (Fe²⁺), carbon monoxide and biliverdin. Biliverdin reductase makes bilirubin; UGT adds glucuronic acid, giving the mono- and diglucuronide (BMG, BDG). Most is lost in the faeces, and some returns from the gut.'),
    ],
  },
  [lesson(7)]: {
    'Conjugation': [
      pic(2, 6, 'image3', 580, 444, 'UDP-glucuronate: glucuronic acid joined to uridine diphosphate.',
        'The glucuronic acid (left, red) is carried on UDP (uracil, ribose, two phosphates). The enzyme UGT moves the glucuronic acid onto a substrate (X–R, where X is NH, OH, COOH or SH), leaving UDP behind. This is how bilirubin is made water-soluble.'),
      pic(2, 7, 'image4', 623, 364, 'UGT in the endoplasmic reticulum membrane.',
        'UDP-glucuronate (UDPGA) arrives from the cytosol; the UGT enzyme sits in the membrane of the endoplasmic reticulum and attaches the glucuronic acid to the substrate, releasing UDP and the glucuronide into the lumen.'),
      pic(2, 10, 'image6', 464, 278, 'Bilirubin diglucuronide: bilirubin with two glucuronic acids.',
        'The long chain of four pyrroles is bilirubin. The two pink rings are glucuronic acids, one on each propionate side chain. These make the molecule soluble in water so that it can be excreted in bile.'),
    ],
  },
};
