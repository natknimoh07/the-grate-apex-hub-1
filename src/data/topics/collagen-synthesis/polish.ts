// Collagen Synthesis → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['TGF', 'transforming growth factor'],
  ['RGD', 'the Arg-Gly-Asp sequence (arginine–glycine–aspartate)'],
  ['GAGs', 'glycosaminoglycans'],
  ['ER', 'endoplasmic reticulum'],
  ['Tm', 'melting temperature'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Structural proteins, the matrix and repair
  '1.0': { hl: [1, 1], bold: ['structural proteins', 'keratin', 'collagen'] },
  '1.1': { hl: [1, 0], bold: ['cytoskeleton', 'extracellular matrix', 'collagen', 'elastin'] },
  '1.2': { hl: [2, 0], bold: ['fibronectin', 'integrins', 'connective tissue'] },
  '1.3': { hl: [0, 0], bold: ['fibroblasts', 'mesenchymal cells', 'myofibroblasts'] },
  '1.4': {
    hl: [0, 0],
    teach: {
      1: '1. **Haemostasis** begins within seconds. The damaged vessels constrict, platelets gather and a fibrin clot forms, stopping the bleeding and providing a temporary framework. Platelets also release growth factors, such as TGF-β, which call other cells to the wound.\n2. **Inflammation** lasts hours to days. Neutrophils arrive first to kill bacteria, followed by macrophages, which engulf debris and bacteria and release more growth factors.',
      2: '3. **Proliferation** lasts days to about a week. Fibroblasts multiply and make new collagen and other matrix; new blood vessels grow into the area (angiogenesis), forming red, granular new tissue called granulation tissue; and the skin cells grow across to cover the wound.',
      3: '4. **Remodelling** lasts weeks to months. The collagen is reorganised and cross-linked, the scar matures and becomes paler and flatter, and the wound gradually gains strength, though a scar never becomes quite as strong as the original skin.',
    },
  },
  '1.5': {
    hl: [0, 0],
    teach: {
      1: '- A **hypertrophic scar** is raised because too much collagen was made, but it stays within the boundaries of the original wound and may flatten over time.\n- A **keloid** is a raised, firm growth of scar tissue that extends beyond the original wound and does not regress.\nBoth hypertrophic scars and keloids result from overactivity of myofibroblasts, which make excessive collagen.',
    },
  },
  // ── Lesson 2: Collagen types and the triple helix
  '2.0': { hl: [0, 1], bold: ['collagen', 'tensile strength', 'tendons'] },
  '2.1': {
    hl: [3, 0],
    teach: {
      1: '**Fibril-forming collagens** assemble into long fibres.\n- **Type I**, the most abundant (about 90% of the body’s collagen), is found in bone, skin, tendons, ligaments and the cornea; it has two α1(I) chains and one α2(I) chain.\n- **Type II** is found in cartilage, the intervertebral disc and the vitreous of the eye.\n- **Type III** is found in skin, blood vessels and internal organs, often alongside type I.\n- Types V and XI form fibrils together with types I and II respectively.',
      2: '- **Fibril-associated collagens**, such as types IX and XII, do not form fibrils themselves but attach to the surface of other fibrils, linking them to each other and to the matrix.\n- **Network-forming collagens** make sheets rather than fibres: type IV forms a mesh in the basal lamina (basement membrane) that underlies epithelia, and type VII forms anchoring fibrils that attach the epidermis to the tissue below.\n- Some collagens, such as type XVII, cross the cell membrane and help anchor cells.',
    },
  },
  '2.2': { hl: [2, 1], bold: ['tropocollagen', 'left-handed helix', 'right-handed', '3000 Å'] },
  '2.3': { hl: [2, 0], bold: ['glycine', 'proline', 'hydroxyproline', 'hydroxylysine'] },
  // ── Lesson 3: Making collagen
  '3.0': {
    hl: [0, 1],
    teach: {
      1: '**Inside the cell:**\n1. The individual chains are first made on ribosomes attached to the rough endoplasmic reticulum.\n2. While the chains are still separate, some proline and lysine residues are modified by adding hydroxyl groups (hydroxylation), and some of the new hydroxylysines receive sugar groups (glycosylation).\n3. The three chains then come together and wind into a triple helix. They are first held together by disulphide bonds between extra pieces at the C-terminal ends of the chains, which help the helix form correctly.\n4. The molecule at this stage, with extension pieces at both ends, is called procollagen, and it is secreted from the cell.',
      2: '**Outside the cell:**\n5. Enzymes cut off the extension pieces, turning procollagen into tropocollagen.\n6. The tropocollagen molecules then assemble themselves into fibrils near the cell surface.\n7. Finally, covalent cross-links form between the molecules, producing mature, strong collagen fibres.',
    },
  },
  '3.1': { hl: [1, 0], bold: ['hydroxyproline', 'hydroxylysine', 'genetic code', 'vitamin C'] },
  '3.2': { hl: [2, 1], bold: ['prolyl-4-hydroxylase', 'dioxygenase', 'α-ketoglutarate', 'ascorbate', 'ferrous', 'ferric'] },
  '3.3': { hl: [0, 1], bold: ['prolyl hydroxylase', 'lysyl hydroxylase', 'α,α′-bipyridyl'] },
  '3.4': { hl: [1, 1], bold: ['melting temperature', 'hydroxyproline', 'cooperate'] },
  '3.5': { hl: [0, 0], bold: ['hydroxylysine', 'galactose', 'glucose', 'type I'] },
  // ── Lesson 4: Fibre assembly and cross-links
  '4.0': { hl: [2, 0], bold: ['procollagen peptidases', 'extension pieces', 'Ehlers-Danlos'] },
  '4.1': { hl: [1, 1], bold: ['quarter', 'banding', 'calcium phosphate'] },
  '4.2': { hl: [1, 0], bold: ['lysyl oxidase', 'copper', 'allysine', 'aldol', 'cross-link'] },
  // ── Lesson 5: Collagen disorders
  '5.0': { hl: [1, 0], bold: ['scurvy', 'vitamin C', 'prolyl hydroxylase', 'ferrous'] },
  '5.1': { hl: [1, 0], bold: ['Ehlers-Danlos', 'type VII', 'joints', 'procollagen peptidase'] },
  '5.2': { hl: [0, 1], bold: ['dermatosparaxis', 'procollagen peptidases', 'cattle'] },
  '5.3': { hl: [1, 0], bold: ['lathyrism', 'β-aminopropionitrile', 'lysyl oxidase', 'cross-links'] },
  '5.4': { hl: [2, 0], bold: ['osteogenesis imperfecta', 'glycine', 'dominant', 'type I'] },
  // ── Lesson 6: Elastin
  '6.0': { hl: [2, 0], bold: ['elastin', 'aorta', 'network', 'recoil'] },
  '6.1': { hl: [0, 0], bold: ['glycine', 'hydroxyproline', 'hydroxylysine', 'non-polar'] },
  '6.2': { hl: [2, 0], bold: ['lysine', 'desmosine', 'lysinonorleucine', 'aldol'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
