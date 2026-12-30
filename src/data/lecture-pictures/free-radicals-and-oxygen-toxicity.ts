// Free Radicals and Oxygen Toxicity → the lectures' own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "FREE RADICAL AND OXYGEN TOXICITY- Prof FAY.ppt" (deck 1) or
// "Free Radical Human Biology 2021.pptx" (deck 2), resized (at most 960 px) into
// public/figures/free-radicals-and-oxygen-toxicity/f<deck>-s<slide>-<image>.jpg. Stock photographs,
// tables set as pictures and generic cell drawings are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `free-radicals-and-oxygen-toxicity-${n}`;
const LECTURE: Record<number, string> = { 1: 'Free Radical and Oxygen Toxicity', 2: 'Free Radical (Human Biology 2021)' };

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/free-radicals-and-oxygen-toxicity/f${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[deck]} (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** Owner, 2026-12-30: pictures the lesson text describes, cut from "Free radicals & ROS HB 26 (2).pptx" (f3). */
const cut = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/free-radicals-and-oxygen-toxicity/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Free Radicals and ROS (Human Biology 2026) (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const FREE_RADICAL_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    Sources: [
      cut('f3-s10', 10, 774, 494, 'Where free radicals are made inside a cell.',
        'Each label names a source and an arrow shows where it is. The endoplasmic reticulum has cytochrome P450; the mitochondrion has the respiratory chain; the peroxisome has oxidases; the cytoplasm has xanthine oxidase; the membrane has NADPH oxidase and the enzymes that act on arachidonic acid. The Fenton reaction, with iron or copper, can happen wherever these metals are free.'),
      cut('f3-s11', 11, 1090, 845, 'Free radicals from inside the body and from outside it.',
        'Blue: sources inside the body (endogenous). Green: sources outside it (exogenous), such as ultraviolet light, tobacco smoke and drugs. Both lead to the same radicals at the bottom, in two families: reactive oxygen species (superoxide, hydroxyl) and reactive nitrogen species (nitric oxide, nitrogen dioxide).'),
    ],
  },
  [lesson(2)]: {
    'Making the hydroxyl radical': [
      pic(2, 20, 'image3', 514, 316, 'From oxygen to the hydroxyl radical, and the enzymes that stop it.',
        'Oxygen gains an electron from NAD(P)H oxidases, xanthine oxidase or the mitochondria to become superoxide (O₂·⁻), which becomes hydrogen peroxide (H₂O₂). Catalase and the glutathione peroxidase systems turn H₂O₂ into water. If free iron (Fe²⁺) is present, as after ischaemia, the Fenton reaction makes the hydroxyl radical (·OH), which injures lipids, DNA and proteins. Superoxide and H₂O₂ are also signals.'),
      cut('f3-s9', 9, 910, 431, 'A metal ion goes round and round, making hydroxyl radicals.',
        'M is a metal such as iron. Along the bottom (red, Fenton), the reduced metal Mⁿ gives an electron to hydrogen peroxide, and ·OH appears. Along the top (blue), superoxide gives an electron back to the metal and becomes O₂, so the metal is ready again. Together they make the Haber–Weiss reaction. A trace of free iron is therefore enough to do much harm.'),
    ],
    'How radicals form': [
      cut('f3-s8', 8, 810, 545, 'Radiation splits water into two radicals.',
        'A bond is a shared pair of electrons. Here radiation breaks a bond of water evenly, and each side keeps one electron: this is homolytic fission. Count the electrons in the lists: the hydrogen radical has one, the hydroxyl radical nine, so each has one left unpaired. Neither has a charge. A radical is defined by its unpaired electron, not by a charge.'),
    ],
  },
  [lesson(3)]: {
    'Mechanisms of toxicity': [
      pic(1, 17, 'image5', 960, 440, 'What free radicals do to a cell.',
        'Compare the intact cell on the left with the cell under free-radical attack on the right. The labels give the damage: lipid oxidation disrupts the bilayer, DNA attack unravels strands and causes mis-reading of base pairs, oxidised LDL accumulates and can form a foam cell, enzymes such as protein kinases may be activated, and proteins are degraded.'),
    ],
    'Lipid peroxidation': [
      cut('f3-s18', 18, 1081, 778, 'The chain reaction of lipid peroxidation in a membrane.',
        'Go down the middle. A radical takes an H from the fatty acid; the double bonds shift; O₂ joins to make a lipid peroxyl radical. That radical takes an H from the next fatty acid, becoming a hydroperoxide and leaving a new radical behind. So one attack damages many lipids in turn. The line on the left is a short cut: singlet oxygen reacts directly.'),
    ],
    'What happens to damaged DNA': [
      cut('f3-s37b', 37, 905, 260, 'Two ways of repairing a damaged strand.',
        'In both rows the plan is the same: find the fault, cut out a stretch of that strand, and fill the gap (red) by copying the healthy strand. Excision repair removes a damaged base. Mismatch repair removes a normal base that was put in the wrong place. Both work only because the other strand still holds the correct copy.'),
      cut('f3-s37a', 37, 932, 990, 'One damaged base, several possible endings.',
        'At the top a C has become U (red). Route 1: it is repaired and nothing is lost. Route 2: the DNA is copied before repair, so the pair changes to T–A. Routes 3 and 4: the repair itself starts but goes wrong, leaving other mutations or breaks in both strands (DSBs). The picture is from an immunology textbook, where B cells use these same steps to vary their antibodies.'),
      cut('f3-s38', 38, 1052, 868, 'Types of mutation and their usual causes.',
        'Each row shows the DNA before and after, with the usual cause on the right. The lecturer has boxed the last two. Ultraviolet light joins two neighbouring thymines into a dimer. X-rays break the strands; the hydroxyl radicals they make from water do much of this harm.'),
    ],
  },
  [lesson(4)]: {
    'Stopping lipid peroxidation: antioxidants as a team': [
      pic(2, 30, 'image5', 499, 298, 'Vitamin E, vitamin C and glutathione working as a team in the cell membrane.',
        'A lipid peroxyl radical (LOO·) takes a hydrogen from vitamin E (VE–OH), becoming a lipid hydroperoxide (LOOH) and leaving a vitamin E radical (VE–O·). Vitamin C (VC) gives it a hydrogen back, becoming a vitamin C radical, which is restored by glutathione (GSH → GSSG). Glutathione reductase then uses NADPH to regenerate GSH.'),
      cut('f3-s22a', 22, 1200, 650, 'How vitamin E breaks the chain of lipid peroxidation.',
        'A lipid peroxyl radical (LO₂·) can attack another lipid (upper loop) or be stopped by vitamin E (lower loop). Compare the rates: about 10² for attack and 10⁶ for vitamin E, so vitamin E reacts some 10,000 times faster and wins although there is little of it. Its own radical (E·) is quiet, and vitamin C or ubiquinol restores it (bottom arrow).'),
      cut('f3-s22b', 22, 355, 343, 'GPx4 protects the cell from ferroptosis.',
        'GPx4 uses glutathione (GSH) to turn a lipid hydroperoxide (LOOH) into a harmless alcohol (LOH). If it is blocked, for example by the compounds in red, LOOH stays. Iron (Fe²⁺) then turns it into a lipid radical (LO·), and the cell dies by ferroptosis, a form of cell death that depends on iron.'),
      cut('f3-s30', 30, 1200, 627, 'Glutathione, vitamin C and vitamin E pass electrons along a line.',
        'Read from right to left to see who rescues whom. Vitamin E (α-tocopherol) stops a lipid radical and becomes a radical itself; vitamin C (ascorbate) restores it; glutathione restores vitamin C; and NAD(P)H restores glutathione through an enzyme. That is why these antioxidants protect better together than one of them alone.'),
    ],
    'Antioxidant enzymes': [
      cut('f3-s28', 28, 685, 459, 'The antioxidant enzymes working in order.',
        'Start at the top. Superoxide dismutase (SOD) turns superoxide into hydrogen peroxide. That is still harmful, so a second enzyme must remove it: catalase, glutathione peroxidase or peroxiredoxin, all of which make water. Follow the circles to the right and you reach NADPH, which recharges the glutathione and thioredoxin systems. Part B lists antioxidants that are not enzymes.'),
    ],
    'Protecting red cells: NADPH and glutathione': [
      cut('f3-s29', 29, 1200, 420, 'How a red cell protects its haemoglobin.',
        'Top left: when oxyhaemoglobin turns into methaemoglobin it lets go of superoxide. SOD makes this H₂O₂, which catalase, glutathione peroxidase (GPx) and peroxiredoxins then remove. Bottom: the pentose phosphate pathway (PPP) supplies the NADPH that recharges glutathione. Far left: methaemoglobin reductase (MR) turns methaemoglobin back into haemoglobin.'),
      cut('f3-s3b', 3, 916, 890, 'Why G6PD protects the red cell.',
        'Left: oxygen is changed step by step into superoxide, hydrogen peroxide and the hydroxyl radical, which does the damage. Right: glutathione (GSH) removes the peroxide before it goes that far. Then work downwards: used glutathione is recharged by NADPH, and NADPH comes from G6PD at the bottom. If G6PD is deficient the whole chain above it weakens.'),
      cut('f3-s3a', 3, 621, 579, 'Superoxide from the mitochondrion, and how it is dealt with.',
        'Red arrows are harm and blue arrows are defence. Electrons leak from coenzyme Q (Q) onto O₂ and make superoxide. SOD and then glutathione peroxidase turn it into water. At the bottom, oxidative stress joins two SH groups of an enzyme into S–S and switches it off; glutathione separates them and switches it on again. NADPH keeps the glutathione ready.'),
    ],
  },
  [lesson(5)]: {
    'Oxidative stress and disease': [
      pic(2, 60, 'image8', 373, 349, 'From the sources of reactive oxygen species to cancer.',
        'Reactive oxygen species come from inside the body (mitochondria, peroxisomes, cytochrome P450) and from outside it (ultraviolet light, ionising radiation, inflammatory cytokines, pathogens). Together they cause oxidative stress, which damages nucleic acids, proteins and lipids. The results are chromosomal instability, mutations, loss of organelle function and membrane damage, and ultimately cancer.'),
    ],
    'Cancer: p53 and the lung': [
      cut('f3-s47', 47, 1151, 765, 'p53 in three situations: mild damage, severe damage, and when p53 is mutated.',
        '(a) Little damage: p53 switches on antioxidant genes, ROS fall and the cell carries on. (b) Severe damage: a lot of p53 switches on pro-oxidant genes, ROS rise and the cell is made to die. (c) Mutant p53 does neither: ROS stay high, mutations collect and a tumour can form. The same protein protects the cell or removes it, according to the damage.'),
      cut('f3-s48', 48, 821, 877, 'From tobacco smoke to lung cancer.',
        'Follow the centre from top to bottom. Sources outside and inside the body raise ROS and RNS; the defences run out, and the result is oxidative stress. Inflammatory cells arrive and make still more oxidants. DNA is damaged and not repaired, damaged cells are not removed by apoptosis, and lung cancer follows. The inflammation in the middle feeds the process and keeps it going.'),
    ],
  },
  [lesson(6)]: {
    Atherosclerosis: [
      cut('f3-s42a', 42, 788, 443, 'The start of a plaque: monocytes enter the artery wall.',
        'The green cells are the endothelium, with the blood above them. Follow the yellow cell from left to right: a monocyte sticks to the endothelium, squeezes through, becomes a macrophage, fills itself with oxidised LDL and turns into a foam cell. A T cell joins in from the right. The wall is still smooth at this stage.'),
      cut('f3-s42b', 42, 680, 443, 'The plaque grows and is covered by a fibrous cap.',
        'The wall now bulges into the vessel. Smooth muscle cells (SMC, red) move up and divide, and lay down collagen as a cap over the top. Below it are foam cells, cholesterol crystals and dying macrophages. Small new vessels (vasa vasorum) grow in from below.'),
      cut('f3-s43a', 43, 486, 351, 'The cap breaks and a clot forms.',
        'Compare this with the previous picture. The cap over the lipid core has torn, blood touches what lies inside, and platelets gather into a thrombus. The clot can block the artery within minutes. That is why a plaque with a thin cap is dangerous even when it is not very large.'),
    ],
    'Ischaemia–reperfusion injury': [
      cut('f3-s43b', 43, 773, 755, 'Why oxygen does harm when the blood supply comes back.',
        'Two things happen while oxygen is short. Left: ATP is broken down to hypoxanthine. Right: xanthine dehydrogenase is changed into xanthine oxidase. Both are now waiting for oxygen. When the blood returns they meet it, and superoxide and hydrogen peroxide are made in a burst. Iron and copper released by the injured tissue turn these into ·OH.'),
      cut('f3-s44', 44, 1200, 826, 'A cell without oxygen, and the same cell when oxygen returns.',
        'Left, ischaemia: little O₂ and ATP, so the cell makes lactate and becomes acidic. H⁺ is exchanged for Na⁺, and Na⁺ for Ca²⁺, so calcium builds up. Right, reperfusion: O₂ and ATP return, but with a burst of ROS. The mitochondrial pore (mPTP) opens, cytochrome c escapes, and that can start the death of the cell.'),
    ],
    'Alzheimer’s, Parkinson’s and the brain': [
      cut('f3-s49', 49, 744, 395, 'How oxidative stress leads to Parkinson’s and Alzheimer’s disease.',
        'Start at the top: toxins raise ROS in the brain. Follow the left side down: proteins fold wrongly and are not cleared. α-Synuclein collects into Lewy bodies in Parkinson’s disease; amyloid beta and tau tangles collect in Alzheimer’s. On the right, damaged mitochondria trigger apoptosis. In the middle, inflammation adds to both. The routes meet in loss of nerve cells.'),
    ],
  },
};
