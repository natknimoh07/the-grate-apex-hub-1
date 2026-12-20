// Medical Genetics → Apoptosis and Programmed Cell Death. New lesson (2026-12-20, owner: "if something was
// mentioned in a past question but was not taught in our lessons, fix them in the lessons"): the course's
// past questions on apoptosis (about 100) had no lesson. Written from Pandey, "Cytology, Genetics and
// Molecular Genetics" (apoptosis; molecular biology of ageing) and the facts the past questions test
// (C. elegans Ced genes, Bcl-2 family, caspases, Fas and TNF, AIF, DNA laddering, necrosis, paraptosis).
// Teaching text in our own words. Practises the past questions on apoptosis.
import type { Hb1Lesson } from '@/data/hb1-lessons';

export const medgenApoptosis: Hb1Lesson = {
  id: 'medgen-apoptosis',
  order: 3.5,
  title: 'Apoptosis and Programmed Cell Death',
  summary:
    'Apoptosis as genetically programmed, ATP-requiring cell suicide (Vogt, Kerr, Wyllie and Currie); how it differs from necrosis; the C. elegans genes Ced-3, Ced-4, Ced-9 and Egl-1 and their mammalian counterparts; caspases; the intrinsic (mitochondrial) and extrinsic (Fas, TNF) pathways; AIF; DNA laddering; where apoptosis is used in development and defence; and what goes wrong in cancer, AIDS and neurodegeneration.',
  minutes: 30,
  source: 'Pandey, Cytology, Genetics and Molecular Genetics (Apoptosis) and the course past questions',
  quizId: 'mgap',
  quizName: 'Quiz · Apoptosis and Programmed Cell Death (lesson)',
  pastTopics: ['apoptosis'],
  sections: [
    {
      id: 'ap-what',
      title: 'What apoptosis is',
      kicker: 'Cell suicide by design',
      blocks: [
        { k: 'p', x: '<mark><b>Apoptosis</b> is <b>programmed cell death</b>: a cell takes an active part in its own death by switching on a built-in, genetically controlled programme.</mark> It happens in the life cycle of <b>every multicellular organism</b>, and the genes that run it have been found in all of them. It is an <b>active</b> process that needs energy in the form of <b>ATP</b>; a cell that has lost its energy supply dies by necrosis instead.' },
        { k: 'ul', items: [
          'The idea was first described by <b>Carl Vogt (1842)</b>, who saw cells disappear during amphibian development.',
          'The word <b>apoptosis</b> was introduced by <b>Kerr, Wyllie and Currie (1972)</b> (from the Greek for “falling off”, as leaves fall from a tree).',
          'It is also called <b>active cell death</b> or <b>cell suicide</b>, because the dying cell uses its own genes and enzymes.',
          'It occurs during normal <b>cell turnover</b>, in <b>development</b> and in the <b>immune system</b>, and when a cell has become <b>mutated</b> and is close to turning cancerous.',
        ] },
        { k: 'h', x: 'The chief features of an apoptotic cell', l: 3 },
        { k: 'ul', items: [
          '<b>Cell shrinkage</b> and <b>blebbing</b> of the surface (the cell does not swell).',
          '<b>Chromatin condensation</b> and the nucleus breaking up.',
          '<b>DNA fragmentation</b> by endonucleases.',
          '<b>Organelles and the plasma membrane stay intact</b> until late.',
          'The cell breaks into membrane-bound pieces called <b>apoptotic bodies</b>, which neighbouring cells and <b>phagocytes</b> engulf quickly, so there is <b>no inflammation</b>.',
        ] },
      ],
    },
    {
      id: 'ap-vs-nec',
      title: 'Apoptosis compared with necrosis',
      kicker: 'Planned death and accidental death',
      blocks: [
        { k: 'p', x: '<mark><b>Necrosis</b> is the death of cells that are injured (by toxins, lack of oxygen, heat or trauma), while apoptosis is a tidy, controlled death that does not harm the surrounding tissue.</mark> The two share one thing: both end in <b>cell death</b>.' },
        { k: 'table', head: ['Feature', 'Apoptosis', 'Necrosis'], rows: [
          { c: ['Trigger', 'Internal or external <b>signals</b>; genetically programmed', 'Injury or toxins; <b>accidental</b>'] },
          { c: ['Energy', '<b>Needs ATP</b> (active process)', 'Passive; no ATP needed'] },
          { c: ['Cell size', 'Cell <b>shrinks</b>', 'Cell and organelles <b>swell</b> and burst'] },
          { c: ['Membrane', 'Stays <b>intact</b> until the cell is packed into apoptotic bodies', '<b>Breaks down</b>; contents leak out'] },
          { c: ['DNA', 'Cut in an orderly way into pieces of about <b>180 base pairs</b> and multiples', 'Broken at random into a smear'] },
          { c: ['Cells involved', 'Usually <b>single scattered cells</b>', 'Groups of neighbouring cells'] },
          { c: ['Inflammation', '<b>None</b>: the pieces are eaten quietly', '<b>Inflammation</b> and damage to neighbouring cells'] },
          { c: ['Genes needed', 'Yes: gene activity is required', 'No'] },
        ] },
        { k: 'ul', items: [
          '<b>Paraptosis</b> is another programmed death. It does <b>not</b> use caspases: the cell fills with <b>vacuoles</b> (from the swelling endoplasmic reticulum and mitochondria) and is not blocked by caspase inhibitors.',
          '<b>Autophagy</b> (“self-eating”) is the cell digesting its own parts in lysosomes; it can end in death but is a different process.',
        ] },
      ],
    },
    {
      id: 'ap-celegans',
      title: 'Lessons from the worm: the Ced genes',
      kicker: 'Ced-3, Ced-4, Ced-9',
      blocks: [
        { k: 'p', x: '<mark>The nematode <i>Caenorhabditis elegans</i> showed that apoptosis is run by a small set of genes, and every one of them has a human counterpart.</mark> In the worm’s development exactly <b>131</b> of the <b>1,090</b> somatic cells that are made die by programmed death, which is roughly <b>one cell in eight</b>. Horvitz, Brenner and Sulston received the Nobel Prize (2002) for this work.' },
        { k: 'table', head: ['Worm gene', 'Role', 'Mammalian counterpart'], rows: [
          { c: ['<b>Ced-3</b>', 'The <b>killer</b>: a cysteine protease that dismantles the cell', '<b>Caspases</b>'] },
          { c: ['<b>Ced-4</b>', 'Activates Ced-3', '<b>Apaf-1</b> (apoptotic protease-activating factor-1)'] },
          { c: ['<b>Ced-9</b>', '<b>Protects</b> the cell by holding Ced-4 and Ced-3 in check (anti-apoptotic)', '<b>Bcl-2</b>'] },
          { c: ['<b>Egl-1</b>', 'Switches off Ced-9, so death proceeds', 'BH3-only members of the Bcl-2 family (such as Bax-type activators)'] },
        ] },
        { k: 'p', x: 'So the activity of <b>Ced-3 and Ced-4</b> is controlled by <b>Ced-9</b>. In a cell that must live, Ced-9 is active; when the “die” signal comes, Egl-1 blocks Ced-9 and Ced-4 then switches on Ced-3. Caspases are therefore called <b>Ced-3 homologues</b>.' },
      ],
    },
    {
      id: 'ap-caspase',
      title: 'Caspases: the executioners',
      kicker: 'Cysteine proteases that cut after aspartate',
      blocks: [
        { k: 'p', x: '<mark><b>Caspases</b> are <b>cysteine proteases</b> that cut their target proteins <b>after aspartic acid</b> residues; the name comes from <b>c</b>ysteine-dependent <b>asp</b>artate-specific prote<b>ases</b>.</mark> Each is made as an inactive <b>procaspase</b> (zymogen) and is activated by being cut, which lets one caspase switch on the next in a <b>cascade</b>. Caspases are the hallmark of apoptosis. They are also called <b>ICE-like</b> proteases, because the first one found, caspase-1, is the <b>interleukin-1β converting enzyme (ICE)</b>.' },
        { k: 'ul', items: [
          '<b>Initiator caspases</b> (<b>caspase-8, -9, -10</b>) are activated first and start the cascade.',
          '<b>Executioner caspases</b> (<b>caspase-3, -6, -7</b>) are activated by the initiators and do the damage: they digest structural proteins of the cytoplasm and nucleus, activate a DNA-cutting enzyme (CAD) and cause the cell to shrink and fragment.',
          'Different caspases recognise <b>different target sequences</b> (different substrate specificity).',
          '<b>Inhibitors of apoptosis proteins (IAPs)</b> bind and block caspases. They were first found in <b>baculoviruses</b>, which use them to keep their host cell alive while the virus multiplies; the human <b>XIAP</b> is an example.',
        ] },
      ],
    },
    {
      id: 'ap-pathways',
      title: 'The two main pathways',
      kicker: 'Mitochondrial (intrinsic) and receptor (extrinsic)',
      blocks: [
        { k: 'h', x: 'Intrinsic (mitochondrial) pathway: internal signals', l: 3 },
        { k: 'p', x: '<mark>The <b>mitochondria</b> are the central regulators of the intrinsic pathway: damage inside the cell makes them release <b>cytochrome c</b>, which builds the apoptosome.</mark> Triggers include <b>DNA damage</b> (through <b>p53</b>), severe cell stress, loss of growth factors and oxidative stress.' },
        { k: 'ul', ol: 1, items: [
          'In a healthy cell, <b>Bcl-2</b> sits on the outer surface of the mitochondrion and <b>prevents apoptosis</b>.',
          'Internal damage makes the pro-apoptotic protein <b>Bax</b> move to the mitochondrion. It blocks the protective effect of Bcl-2 and inserts into the outer membrane, forming a pore.',
          '<b>Cytochrome c</b> leaks out of the intermembrane space into the cytoplasm.',
          'Cytochrome c binds <b>Apaf-1</b>; with <b>ATP</b> (the step needs energy) they form the <b>apoptosome</b>.',
          'The apoptosome binds and activates <b>procaspase-9</b>.',
          'Caspase-9 activates <b>caspase-3 and caspase-7</b>, the executioners, and the cell is digested and finally <b>phagocytosed</b>.',
        ] },
        { k: 'h', x: 'Extrinsic pathway: external signals', l: 3 },
        { k: 'ul', items: [
          '<b>Fas</b> (also called <b>CD95</b> or <b>Apo-1</b>) and the <b>TNF receptors</b> are <b>integral membrane proteins</b> with a receptor domain on the cell surface and a <b>death domain</b> inside.',
          'When <b>Fas ligand (FasL)</b> or <b>tumour necrosis factor (TNF)</b> binds, the receptors pass a signal to the cytoplasm that activates <b>caspase-8</b>, which activates the executioner caspases.',
          '<b>TNF</b> is made mainly by activated <b>macrophages</b>; human cells have <b>two</b> TNF receptors (TNFR1 and TNFR2). TNF also plays a key part in autoimmune disease.',
          '<b>Cytotoxic T cells and natural killer cells</b> kill infected or tumour cells this way (with <b>perforin</b> and <b>granzyme B</b>, a protease that activates caspases).',
        ] },
        { k: 'h', x: 'Caspase-independent: apoptosis-inducing factor', l: 3 },
        { k: 'ul', items: [
          '<b>Apoptosis-inducing factor (AIF)</b> is a <b>flavoprotein</b> kept in the <b>intermembrane space of the mitochondria</b>.',
          'On a death signal it is released, travels to the <b>nucleus</b>, binds the DNA and causes <b>large-scale DNA fragmentation</b> without needing caspases.',
          'Other proteins released by mitochondria include <b>cytochrome c, Smac/DIABLO</b> (which blocks IAPs) and <b>endonuclease G</b>.',
        ] },
      ],
    },
    {
      id: 'ap-bcl2',
      title: 'The Bcl-2 family and p53',
      kicker: 'A balance of life and death signals',
      blocks: [
        { k: 'p', x: '<mark>The <b>Bcl-2 family</b> decides whether the mitochondrion releases its death signals: some members protect the cell, others promote death.</mark> Their balance sits in the membranes of the <b>mitochondria</b>, the endoplasmic reticulum and the nuclear envelope.' },
        { k: 'table', head: ['Group', 'Members', 'Effect'], rows: [
          { c: ['Anti-apoptotic', '<b>Bcl-2</b>, Bcl-xL (worm Ced-9)', 'Stops the pore forming, so cytochrome c stays in; <b>prevents caspase activation</b>'] },
          { c: ['Pro-apoptotic pore-formers', '<b>Bax, Bak</b>', 'Make the hole in the outer mitochondrial membrane'] },
          { c: ['BH3-only sensors', 'Bid, Bad, Puma, Noxa (worm Egl-1)', 'Sense damage and switch off the protectors or turn on Bax and Bak'] },
        ] },
        { k: 'ul', items: [
          '<b>Bcl-2</b> is named for <b>B-cell lymphoma 2</b>: the gene was found at the <b>translocation break point</b> in B-cell leukaemias and lymphomas (chromosome 14;18), where an <b>excess of Bcl-2</b> keeps cancer cells from dying. It was the first known example of an <b>oncogene that blocks cell death</b> rather than driving division.',
          '<b>p53</b>, the main <b>tumour-suppressor</b>, senses DNA damage and either stops the cycle for repair or, if the damage is too great, switches on <b>Bax</b> and the other death genes. Tumour suppressors are the genes that stop cell division or trigger apoptosis when DNA is damaged.',
        ] },
      ],
    },
    {
      id: 'ap-where',
      title: 'Where apoptosis is used',
      kicker: 'Development, defence and daily upkeep',
      blocks: [
        { k: 'p', x: '<mark>In a multicellular body, apoptosis shapes tissues, removes dangerous or surplus cells and keeps cell numbers steady.</mark> About <b>50 to 70 billion</b> cells die by apoptosis every day in an adult human.' },
        { k: 'ul', items: [
          '<b>Shaping organs:</b> the fingers and toes separate because the cells <b>between</b> the digits die; a tadpole’s tail is lost at metamorphosis; the gonad starts as an undifferentiated organ and one of the two duct systems (Müllerian or Wolffian) is removed to make it male or female.',
          '<b>The nervous system:</b> about half of the neurons made are removed by apoptosis, so that those that remain make the correct synapses with their targets; neurons that fail to get enough <b>neurotrophic (survival) factors</b> die.',
          '<b>The immune system:</b> T cells that react against the body’s own antigens are removed; <b>neutrophils and eosinophils</b> are programmed to die by apoptosis within hours or days; infected cells are killed to stop viruses spreading, which makes apoptosis a <b>defence against viruses</b>.',
          '<b>Hormonal control:</b> in insects, cell death during metamorphosis is controlled by the steroid hormone <b>ecdysone</b> (so, in <i>Drosophila</i>, cell death is regulated by a steroid hormone); in mammals, the uterus and prostate shrink when their hormone falls.',
          '<b>Removing damaged cells:</b> cells with damaged DNA, or that have escaped their normal place, are eliminated.',
        ] },
        { k: 'p', x: 'An apoptotic cell shows <b>“eat me” signals</b> (such as <b>phosphatidylserine</b> turned out on to the surface of the membrane) and is cleared <b>without inflammation</b>, which makes apoptosis an <b>injury-limiting</b> way to dispose of cells.' },
      ],
    },
    {
      id: 'ap-detect',
      title: 'Seeing and measuring apoptosis',
      kicker: 'DNA ladders and stains',
      blocks: [
        { k: 'p', x: '<mark>The hallmark of apoptosis on a gel is the <b>DNA “ladder”</b>: an endonuclease cuts the DNA between nucleosomes, giving pieces of about <b>180 base pairs and multiples of 180</b>.</mark> Necrotic cells give a random smear instead.' },
        { k: 'ul', items: [
          '<b>TUNEL staining</b> labels the free ends of the cut DNA in tissue sections.',
          '<b>Annexin V</b> binds the phosphatidylserine that apoptotic cells show on their surface.',
          'The microscope shows shrunken cells with condensed chromatin and apoptotic bodies, with no inflammation around them.',
        ] },
      ],
    },
    {
      id: 'ap-disease',
      title: 'Too little and too much apoptosis',
      kicker: 'Cancer, AIDS and neurodegeneration',
      blocks: [
        { k: 'p', x: '<mark>There is a balance between cell death and cell division, and either too little or too much apoptosis causes disease.</mark> About <b>half of all cancers</b> carry a mutation in one of the key regulators of the apoptotic pathway.' },
        { k: 'table', head: ['Too little apoptosis', 'Too much apoptosis'], rows: [
          { c: ['<b>Cancer</b>: damaged cells survive and multiply (loss of p53, extra Bcl-2, loss of Fas)', '<b>Neurodegeneration</b>: Parkinson’s, Huntington’s and Alzheimer’s diseases (and stroke)'] },
          { c: ['<b>Autoimmune disease</b>: self-reacting lymphocytes are not removed', '<b>AIDS</b>: loss of CD4 T cells; HIV-infected lymphocytes show high levels of <b>Fas/Apo-1</b> on their surface'] },
          { c: ['<b>Viral infection persists</b>: some viruses make proteins that block apoptosis (such as IAPs and Bcl-2-like proteins)', '<b>Heart attack and stroke</b>: cells die after the blood supply is cut'] },
        ] },
        { k: 'p', x: 'In general, <b>excessive apoptosis</b> causes atrophy and tissue loss, while <b>defective apoptosis</b> lets cells multiply without control. Cancer is therefore a disease of too little apoptosis (it is <b>not</b> caused by too much). Anticancer drugs and radiation work largely by pushing cancer cells into apoptosis.' },
        { k: 'h', x: 'Ageing', l: 3 },
        { k: 'ul', items: [
          '<b>Ageing</b> is the set of changes that make a person progressively more likely to die. It is complex and <b>multifactorial</b>, shaped by genes and the environment.',
          'With age there is a rise in <b>oxidative stress</b>, activation of inflammatory mediators, a fall in the number of post-mitotic cells and a fall in hormone levels; old age is the main risk factor for cancer, heart disease and neurodegeneration.',
        ] },
        { k: 'box', title: 'Lesson summary', tone: 'recall', blocks: [{ k: 'ul', items: [
          'Apoptosis: programmed, active (ATP), no inflammation, shrinkage, apoptotic bodies; Vogt 1842, Kerr–Wyllie–Currie 1972.',
          'Necrosis: accidental, passive, swelling, bursting, inflammation.',
          'C. elegans: Ced-3 (caspase), Ced-4 (Apaf-1), Ced-9 (Bcl-2, protects), Egl-1; 131 of 1,090 cells die.',
          'Caspases: cysteine proteases cut after aspartate; initiators 8, 9; executioners 3, 6, 7; IAPs block them (first found in baculoviruses).',
          'Intrinsic: Bax, cytochrome c, Apaf-1, apoptosome, caspase-9. Extrinsic: Fas (CD95) or TNF, caspase-8. AIF from the intermembrane space goes to the nucleus.',
          'DNA ladder of 180 bp; used in development, nervous system, immunity; cancer = too little, neurodegeneration and AIDS = too much.',
        ] }] },
      ],
    },
  ],
  quiz: [
    ['Programmed cell death in which the cell takes an active part in its own death is called', 'Apoptosis', ['Necrosis', 'Autolysis', 'Phagocytosis'], 'A genetically controlled process.', 'Basics'],
    ['The principle of apoptosis was first described by', 'Carl Vogt (1842)', ['Kerr (1972) alone', 'Flemming (1882)', 'McClintock (1950)'], 'Kerr, Wyllie and Currie later named it.', 'Basics'],
    ['The word “apoptosis” was introduced by', 'Kerr, Wyllie and Currie (1972)', ['Vogt, Horvitz and Sulston (1842)', 'Horvitz and Brenner (1990)', 'Prusiner and Gajdusek (1982)'], 'From the Greek for “falling off”.', 'Basics'],
    ['Which energy source does apoptosis need?', 'ATP', ['None: it is passive', 'Only light', 'Only NADH'], 'It is an active process.', 'Basics'],
    ['Which of these is NOT a feature of apoptosis?', 'Inflammation', ['Cell shrinkage', 'Chromatin condensation', 'Apoptotic bodies'], 'Neighbours clear the cell quietly.', 'Basics'],
    ['In apoptosis, the plasma membrane and organelles', 'Stay intact until late', ['Burst early', 'Swell and leak', 'Dissolve at once'], 'Unlike necrosis.', 'Basics'],
    ['Cells that die from injury, swell and burst are undergoing', 'Necrosis', ['Apoptosis', 'Paraptosis', 'Autophagy'], 'It causes inflammation.', 'Necrosis'],
    ['Apoptosis and necrosis both end in', 'Cell death', ['Inflammation', 'Apoptotic bodies', 'DNA laddering'], 'The one thing they share.', 'Necrosis'],
    ['Paraptosis differs from apoptosis because it does not involve', 'Caspases', ['Cell death', 'Vacuoles', 'Mitochondria'], 'Caspase inhibitors do not block it.', 'Necrosis'],
    ['Out of about every eight somatic cells made in C. elegans, the number that die by programmed death is', 'One', ['Four', 'None', 'All eight'], '131 of 1,090.', 'C. elegans'],
    ['The caspases are homologous to the C. elegans protein', 'Ced-3', ['Ced-9', 'Egl-1', 'Ced-1'], 'The worm’s killer protease.', 'C. elegans'],
    ['Ced-3 and Ced-4 activity is regulated by', 'Ced-9', ['Egl-1 only', 'Bax', 'FasL'], 'Ced-9 protects the cell.', 'C. elegans'],
    ['The mammalian homologue of Ced-9 is', 'Bcl-2', ['Bax', 'Apaf-1', 'Caspase-3'], 'An anti-apoptotic protein.', 'C. elegans'],
    ['The mammalian counterpart of Ced-4 is', 'Apaf-1', ['Bcl-2', 'Fas', 'AIF'], 'Part of the apoptosome.', 'C. elegans'],
    ['Caspases cut proteins after which amino acid?', 'Aspartic acid', ['Cysteine residue', 'Serine residue', 'Lysine residue'], 'Cysteine is in the active site; aspartate is the target.', 'Caspases'],
    ['Caspases are described as ICE-like because of similarity to', 'Interleukin-1β converting enzyme', ['Interferon-γ', 'Insulin-like growth factor', 'Integrin'], 'Caspase-1 was found first.', 'Caspases'],
    ['An executioner caspase is', 'Caspase-3', ['Caspase-8', 'Caspase-9', 'Caspase-10'], 'With caspase-6 and -7.', 'Caspases'],
    ['Inhibitors of apoptosis proteins (IAPs) were first found in', 'Baculoviruses', ['Yeast', 'Mammalian neurons', 'E. coli'], 'Viruses use them to keep the host alive.', 'Caspases'],
    ['Which protein leaks from the mitochondria to start the intrinsic pathway?', 'Cytochrome c', ['Catalase', 'Hexokinase', 'Fas ligand'], 'It binds Apaf-1.', 'Pathways'],
    ['Cytochrome c, Apaf-1, ATP and procaspase-9 form the', 'Apoptosome', ['Proteasome', 'Lysosome', 'Spliceosome'], 'It activates caspase-9.', 'Pathways'],
    ['The central regulators of the intrinsic pathway are the', 'Mitochondria', ['Golgi bodies', 'Ribosomes', 'Peroxisomes'], 'Where Bcl-2 and Bax act.', 'Pathways'],
    ['The protein that moves to the mitochondrion and forms a pore is', 'Bax', ['Bcl-2', 'Apaf-1', 'IAP'], 'It blocks Bcl-2’s protection.', 'Pathways'],
    ['CD95 is another name for', 'Fas', ['TNF', 'AIF', 'Bcl-2'], 'A death receptor (Apo-1).', 'Pathways'],
    ['Binding of FasL or TNF to its receptor first activates', 'Caspase-8', ['Caspase-9', 'Caspase-3 alone', 'Ced-9'], 'Extrinsic pathway.', 'Pathways'],
    ['Tumour necrosis factor is mainly made by', 'Macrophages', ['Erythrocytes', 'Neurons', 'Osteoblasts'], 'Activated macrophages.', 'Pathways'],
    ['Apoptosis-inducing factor is normally found in the', 'Intermembrane space of mitochondria', ['Nucleoplasm of the nucleus', 'Cytosol around the organelles', 'Lumen of the Golgi apparatus'], 'It moves to the nucleus when released.', 'Pathways'],
    ['After release, AIF travels to the', 'Nucleus', ['Ribosomes', 'Plasma membrane', 'Lysosome'], 'It causes DNA fragmentation.', 'Pathways'],
    ['The DNA ladder in apoptosis consists of fragments of about', '180 base pairs and multiples', ['10 base pairs', '1,000 base pairs only', 'random sizes'], 'Cuts between nucleosomes.', 'Detecting'],
    ['The gene Bcl-2 is named for', 'B-cell lymphoma 2', ['Bacterial cell lysis 2', 'Bone cell ligand 2', 'Basic cyclin locus 2'], 'Found at a translocation in B-cell tumours.', 'Detecting'],
    ['Bcl-2 suppresses apoptosis mainly by', 'Preventing caspase activation', ['Cutting DNA between nucleosomes', 'Making cytochrome c', 'Binding FasL'], 'It keeps the mitochondrial pore shut.', 'Bcl-2'],
    ['The tumour suppressor that triggers apoptosis after DNA damage is', 'p53', ['Ras', 'Myc', 'Src'], 'It switches on Bax.', 'Bcl-2'],
    ['Which cells are programmed to die by apoptosis constantly?', 'Neutrophils and eosinophils', ['Cardiac muscle cells', 'Mature neurons', 'Oocytes'], 'Short-lived blood cells.', 'Roles'],
    ['In Drosophila, cell death is regulated by the steroid hormone', 'Ecdysone', ['Insulin', 'Thyroxine', 'Oestrogen'], 'During metamorphosis.', 'Roles'],
    ['Separation of the fingers in the embryo is due to', 'Apoptosis of the cells between the digits', ['Mitosis of cells between the digits', 'Necrosis of the whole hand plate', 'Fusion of the digit bones'], 'Apoptosis sculpts tissue.', 'Roles'],
    ['Excessive apoptosis does NOT cause', 'Cancer', ['Neurodegeneration', 'Atrophy', 'Loss of CD4 cells in AIDS'], 'Cancer arises from too little.', 'Disease'],
    ['In AIDS, HIV-infected lymphocytes show increased surface levels of', 'Fas (Apo-1)', ['Bcl-2 protein', 'Ced-9 protein', 'IAP proteins'], 'More apoptosis of CD4 cells.', 'Disease'],
    ['Roughly how many cells die by apoptosis each day in an adult human?', '50 to 70 billion', ['50 to 70 thousand', '5 to 7 million', 'about 500 million'], 'Normal turnover.', 'Disease'],
  ],
};
