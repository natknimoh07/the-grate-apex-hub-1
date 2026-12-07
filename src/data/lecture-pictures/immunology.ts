// Immunology → the lectures' own pictures, shown in the lessons (owner, 2026-12-07). Each is an image
// embedded in one of the lecture decks (Cells of the Immune System, Antibody / Monoclonal antibodies /
// Complement, Antigens, Immunity to Infectious Agents), resized (at most 960 px) into
// public/figures/immunology/i<deck>-s<slide>-<image>.jpg. Clip art, portraits and pictures that are only
// text are left out. Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const LECTURE: Record<number, string> = {
  4: 'Cells of the Immune System',
  5: 'Antibody, Monoclonal antibodies and Complement',
  6: 'Antigens',
  7: 'Immunity to Infectious Agents',
};

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/immunology/i${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[deck]} (Immunology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const IMMUNOLOGY_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  'immunology-4': {
    'NK and NKT cells': [
      pic(4, 57, 'image93', 504, 451, 'How an NK cell decides whether to kill: normal cell (a) and virus-infected cell (b).',
        'An NK cell weighs two kinds of signal. Inhibitory receptors (KIR, CD94/NKG2A) read the class I MHC on a healthy cell and switch killing off. An infected cell has lost class I MHC, so the inhibition is missing while the activating signals remain: the NK cell kills it.'),
      pic(4, 55, 'image92', 960, 355, 'Antibody-dependent cell-mediated cytotoxicity (ADCC) by an NK cell.',
        'Read from left to right: antibody binds antigens on the target cell; Fc receptors (FcγRIII, CD16) on the NK cell recognise the bound antibody; cross-linking of these receptors activates the NK cell; and the target cell dies by apoptosis or membrane damage.'),
    ],
  },
  'immunology-7': {
    'Structure': [
      pic(5, 6, 'image2', 942, 700, 'The domains of an immunoglobulin heavy and light chain.',
        'Each chain is a string of looped domains: the light chain has a variable domain (VL) and a constant domain (CL); the heavy chain has a variable domain (VH) and constant domains CH1, CH2 and CH3. Red bars are disulphide bonds, the hinge region lets the arms move, and the small circles are carbohydrate.'),
    ],
    'The five classes': [
      pic(5, 11, 'image9', 602, 556, 'IgM: five antibody units joined into a pentamer by a J chain.',
        'The five-armed shape is why IgM has ten antigen-binding sites and is such a strong activator of complement. The J chain at the centre holds the units together.'),
      pic(5, 12, 'image10', 960, 383, 'Secretory IgA: two units joined by a J chain and wrapped by the secretory component.',
        'IgA in secretions (tears, milk, mucus) is a dimer. The J chain joins the two units and the secretory component, added as it crosses the epithelium, protects it from digestion.'),
    ],
    'Binding antigen': [
      pic(5, 15, 'image13', 736, 296, 'Antibodies binding the epitopes of one antigen.',
        'Each antibody arm fits one epitope, a small part of the antigen. An antigen with several different epitopes can be bound by several different antibodies at once.'),
      pic(5, 16, 'image14', 855, 960, 'What the two ends of an antibody do.',
        'The Fab ends carry the specific binding sites that recognise the microbe. The Fc end is the working end: it binds to Fc receptors on phagocytes and it activates complement.'),
    ],
  },
  'immunology-8': {
    'Making monoclonals': [
      pic(5, 33, 'image15', 960, 502, 'The steps of making monoclonal antibodies with hybridomas.',
        'Steps 1–5: immunise a mouse; isolate its antibody-secreting plasma cells; fuse them with myeloma cells to make hybridomas; select the hybrids in HAT medium and screen them (ELISA); then grow the chosen clone so that it produces one pure antibody.'),
    ],
  },
  'immunology-6': {
    'Epitopes': [
      pic(6, 21, 'image21', 785, 383, 'How well an epitope fits the combining site of an antibody.',
        'From left to right: a close fit gives a specific interaction with high affinity; a partial fit gives cross-reaction with moderate affinity; a poor fit gives no specificity and negligible affinity.'),
      pic(6, 27, 'image24', 960, 720, 'T-cell epitopes and B-cell epitopes compared.',
        'T-cell epitopes are short peptides of 8–17 amino acids, linear, and can lie anywhere in the antigen. B-cell epitopes are proteins or polysaccharides of 5–15 amino acids (or 5–7 sugars), linear or conformational, and are mostly on the surface of the antigen.'),
    ],
  },
  'immunology-9': {
    'Three pathways': [
      pic(5, 45, 'image16', 960, 500, 'The three ways of starting complement activation and what they lead to.',
        'Classical pathway: starts with antigen–antibody complexes. Lectin pathway: starts when mannose-binding lectin binds pathogen surfaces. Alternative pathway: starts directly on pathogen surfaces. All three meet at complement activation, which brings in inflammatory cells, opsonises pathogens and kills them.'),
      pic(5, 47, 'image17', 436, 387, 'C1q, the part of C1 that binds antibody.',
        'C1q has six heads on a stalk, with C1r and C1s attached. The heads bind the Fc part of antibody that is already stuck to an antigen, and this starts the classical pathway.'),
      pic(5, 49, 'image20', 960, 577, 'The classical pathway: from C1 to the C3 convertase C4b2b.',
        'Activated C1 (C1r and C1s) cuts C4 into C4a and C4b, and then cuts C2 into C2a and C2b. C4b and C2b join on the surface to make C4b2b, the C3 convertase, which cleaves C3 into C3a and C3b.'),
      pic(5, 55, 'image24', 411, 668, 'The lectin pathway.',
        'The mannose-binding lectin (MBL) binds mannose on the microbe and brings in its enzyme MASP. From here the steps are the same as the classical pathway: C4 and C2 are cut to give C4b2b (the C3 convertase), then C3b joins to make the C5 convertase.'),
    ],
    'The membrane attack complex and other effects': [
      pic(5, 56, 'image25', 698, 433, 'Building the membrane attack complex.',
        'C5b is joined by C6, C7 and C8 on the membrane, and then many C9 molecules are added until they form a ring-shaped pore.'),
      pic(5, 59, 'image28', 960, 656, 'The three functions of the complement system.',
        '1: C3a, C4a and C5a recruit inflammatory cells and cause anaphylaxis. 2: C3b coats bacteria and immune complexes (opsonisation) and clears them. 3: C5b starts the membrane attack complex, which puts holes in the membrane.'),
    ],
  },
  'immunology-10': {
    'General principles': [
      pic(7, 12, 'image26', 724, 470, 'Protective mechanisms that do not need antigen-specific B or T cells.',
        'Bacterial products (lipoproteins, peptidoglycan, formyl peptides…) activate complement, phagocytes, NK cells and tissue cells. The results shown are increased vascular permeability, chemotaxis, activation of phagocytes, adhesion and activation of endothelium.'),
    ],
    'Viruses': [
      pic(7, 8, 'image22', 483, 450, 'How interferon protects a cell against viruses.',
        'IFN-α/β protects neighbouring uninfected cells. Inside them it switches on PKR (blocks viral protein synthesis, apoptosis), 2′5′-oligoadenylate synthetase (RNase L degrades viral mRNA) and Mx protein (blocks viral transcription).'),
      pic(7, 11, 'image25', 368, 357, 'Antigenic shift in influenza A virus.',
        'The virus has two surface antigens, haemagglutinin (H) and neuraminidase (N). A change of one of them gives a new strain (H₀N₁, H₁N₁, H₂N₂, H₃N₂…) that antibody from earlier infections no longer recognises.'),
    ],
    'Bacteria': [
      pic(7, 14, 'image28', 960, 452, 'How bacteria escape phagocytosis and complement.',
        'Top row: poor adherence, anti-phagocytic inhibitors or toxins, entry into a cell that does not phagocytose, and poor opsonisation by a capsule. Bottom row: ways to avoid complement, such as cleaving C3 products, diverting the attack away from the membrane, or a cell wall that the complex cannot enter.'),
      pic(7, 16, 'image31', 909, 543, 'Killing bacteria inside macrophages.',
        'Bacteria taken up in vesicles are killed in the phagolysosome when the macrophage is activated by IFN-γ from CD4 T cells. Bacteria that escape into the cytoplasm are killed by CD8 cytotoxic T cells, which kill the infected cell.'),
      pic(7, 17, 'image32', 571, 655, 'T-cell help against the tubercle bacillus (TB).',
        'CD4 T cells release IFN-γ that activates the macrophage, which then kills the TB inside it (a–b). Where this fails, CD4 and CD8 cells and NK cells kill the infected macrophage (cytotoxicity), and new, activated macrophages take up the released bacteria.'),
      pic(7, 18, 'image33', 895, 324, 'Three ways bacteria survive inside a phagocyte.',
        '1: stopping the lysosome from fusing with the phagosome. 2: resisting the oxidative and lysosomal attack. 3: escaping from the phagosome into the cytoplasm.'),
    ],
    'Fungi, protozoa and helminths': [
      pic(7, 20, 'image34', 297, 250, 'Trypanosomes among red blood cells, by scanning electron microscope.',
        'Trypanosomes are single-celled protozoa that live in the blood. Their long, flat shape with a wavy edge is easy to tell from the round red cells beside them.'),
      pic(7, 21, 'image36', 630, 427, 'A roundworm (nematode).',
        'Helminths are worms, too big to be taken up by a phagocyte, so the immune response to them is different from that to bacteria and viruses.'),
      pic(7, 21, 'image37', 450, 202, 'A tapeworm (cestode), with its chain of segments.',
        'Tapeworms are the flat, segmented helminths. Like roundworms they are large, and they live in the gut or in tissues.'),
    ],
  },
};
