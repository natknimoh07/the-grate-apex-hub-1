// Our own teaching diagrams for the five HB2 Biochemistry topics whose lectures leave no
// diagram the app can use (owner, 2026-12-23). Every part drawn here is taught in the
// lesson section the figure is placed in; nothing is added.
import { Board } from './board.mjs';
import { at, BLUE, GREEN, INK, line, mol, MUTED, ORANGE, P, PURPLE, rect, ring, text } from '../bmc-figures/kit.mjs';

const leader = (b, p, q, color = '#94a3b8') => b.line(p, q, { color, width: 1.3 });

// ───────────────────────── 1. Free radicals: oxygen to water ─────────────────────────
const rosChain = {
  id: 'free-radicals-and-oxygen-toxicity:ros-chain',
  topic: 'free-radicals-and-oxygen-toxicity',
  file: 'ros-chain',
  w: 980,
  h: 620,
  title: 'From oxygen to water: the reactive species on the way',
  caption: 'Follow the top row: oxygen picks up electrons one at a time. Green boxes are the enzymes that clear each species; red boxes are where the damage starts. Our own drawing.',
  refs: '[...hb([5, 6, 8, 11, 12, 20]), ...sg([4, 5, 7, 11])]',
  draw() {
    const b = new Board();
    const y = 180;
    const o2 = b.box(95, y, 'Oxygen', { id: 'o2', w: 130, sub: 'O₂', note: 'O₂ has two unpaired electrons, so it takes electrons one at a time.' });
    const sup = b.box(320, y, 'Superoxide', { id: 'superoxide', tone: 'sub', w: 150, sub: 'O₂·⁻', note: 'O₂ plus one electron: the first reactive species on the way.' });
    const per = b.box(570, y, 'Hydrogen peroxide', { id: 'peroxide', tone: 'sub', w: 170, sub: 'H₂O₂', note: 'A reactive species but not a radical: it has no unpaired electron. It becomes dangerous when it meets free iron.' });
    const oh = b.box(850, y, 'Hydroxyl radical', { id: 'hydroxyl', tone: 'bad', w: 170, sub: '·OH', note: 'The most dangerous one. It injures lipids, proteins and DNA directly.' });
    b.right(o2, sup, { above: '+ e⁻' });
    b.right(sup, per);
    b.right(per, oh);
    // Fenton: iron acts on the peroxide → hydroxyl step.
    const fenton = b.box(705, 100, 'Fenton reaction', { id: 'fenton', tone: 'bad', sub: 'Fe²⁺ → Fe³⁺', note: 'Fe²⁺ (or Cu⁺) gives an electron to H₂O₂, which splits into ·OH and OH⁻. This is why the body keeps iron tightly bound.' });
    b.arrow(P(705, fenton.bottom), P(705, y - 6), { color: ORANGE });
    // Haber–Weiss: superoxide and peroxide, over the top.
    const hw = b.box(500, 34, 'Haber–Weiss reaction', { id: 'haber-weiss', tone: 'bad', note: 'Superoxide and H₂O₂ together give ·OH, OH⁻ and O₂. Very slow without iron: superoxide turns Fe³⁺ back into Fe²⁺, so the iron can be used again.' });
    b.line(P(320, sup.top), P(320, 34), { color: ORANGE });
    b.line(P(320, 34), P(hw.left, 34), { color: ORANGE });
    b.line(P(570, per.top), P(570, hw.bottom), { color: ORANGE });
    b.line(P(hw.right, 34), P(850, 34), { color: ORANGE });
    b.arrow(P(850, 34), P(850, oh.top - 4), { color: ORANGE });
    // The enzymes.
    const sod = b.box(448, 275, 'Superoxide dismutase', { id: 'sod', tone: 'enz', size: 15, note: 'Turns superoxide into H₂O₂ and O₂. Manganese form in the mitochondria; copper–zinc form in the cytoplasm.' });
    b.arrow(P(440, sod.top), P(440, y + 6), { color: GREEN });
    const water = b.box(570, 480, 'Water', { id: 'water', w: 130, sub: 'H₂O', note: 'The safe end of the chain.' });
    b.down(per, water);
    const cat = b.box(425, 345, 'Catalase', { id: 'catalase', tone: 'enz', size: 15, note: '2 H₂O₂ → 2 H₂O + O₂. Plentiful in liver, kidney, blood and bone marrow.' });
    b.arrow(P(cat.right, 345), P(564, 345), { color: GREEN });
    const gpx = b.box(705, 345, 'Glutathione peroxidase', { id: 'gpx', tone: 'enz', size: 15, note: 'Uses reduced glutathione to clear H₂O₂ and also lipid peroxides. Needs selenium. NADPH then restores the glutathione.' });
    b.arrow(P(gpx.left, 345), P(576, 345), { color: GREEN });
    // Nitric oxide branch.
    const no = b.box(95, 330, 'Nitric oxide', { id: 'nitric-oxide', tone: 'sub', w: 140, sub: 'NO·', note: 'A radical the body makes on purpose, as a signal.' });
    const onoo = b.box(205, 480, 'Peroxynitrite', { id: 'peroxynitrite', tone: 'bad', w: 150, sub: 'ONOO⁻', note: 'Made at once when NO· meets superoxide. Not a radical, but a strong oxidant; with a proton it falls apart into ·OH and ·NO₂.' });
    b.arrow(P(148, no.bottom), P(148, onoo.top - 4));
    b.arrow(P(262, sup.bottom), P(262, onoo.top - 4));
    const dam = b.box(570, 585, 'Damage to lipids, proteins and DNA', { id: 'damage', tone: 'bad', note: 'Lipid peroxidation of membranes, oxidised proteins and damaged DNA.' });
    b.line(P(880, oh.bottom), P(880, 585), { color: ORANGE });
    b.arrow(P(880, 585), P(dam.right + 6, 585), { color: ORANGE });
    b.line(P(205, onoo.bottom), P(205, 585), { color: ORANGE });
    b.arrow(P(205, 585), P(dam.left - 6, 585), { color: ORANGE });
    return b;
  },
};

// ───────────────────────── 2. The urea cycle ─────────────────────────
const ureaCycle = {
  id: 'amino-acid-metabolism:urea-cycle',
  topic: 'amino-acid-metabolism',
  file: 'urea-cycle',
  w: 940,
  h: 680,
  title: 'The urea cycle: two steps in the mitochondrion, three in the cytosol',
  caption: 'Start with ammonia at the top left and go down the middle. Ornithine goes back up the left side for the next turn. The two nitrogens of urea come from ammonia and from aspartate. Our own drawing.',
  refs: 'a3([22, 23, 24, 25, 26, 29, 30])',
  draw() {
    const b = new Board();
    b.add(rect(24, 24, 892, 276, { fill: '#f8fafc', stroke: '#94a3b8', r: 18, dash: '7 6' }));
    b.text(44, 46, 'Mitochondrion', { anchor: 'start', weight: 700 });
    b.text(896, 324, 'Cytosol', { anchor: 'end', weight: 700 });
    const mx = 430;
    const nh3 = b.box(150, 150, 'Ammonia + HCO₃⁻', { id: 'ammonia', tone: 'sub', note: 'The first nitrogen of urea.' });
    const cp = b.box(mx, 150, 'Carbamoyl phosphate', { id: 'carbamoyl-phosphate', tone: 'sub', note: 'Made from ammonia and bicarbonate using 2 ATP.' });
    b.right(nh3, cp, { below: '2 ATP' });
    const cps = b.box(268, 84, 'Carbamoyl phosphate synthetase I', { id: 'cps1', tone: 'enz', size: 14, note: 'The main control point. It cannot work without N-acetylglutamate.' });
    b.arrow(P(268, cps.bottom), P(268, 144), { color: GREEN });
    const nag = b.box(620, 84, 'N-acetylglutamate', { id: 'nag', tone: 'note', note: 'Switches the first enzyme on. Made when protein intake is high.' });
    b.arrow(P(nag.left, 84), P(cps.right + 6, 84), { color: MUTED, above: 'activates' });
    const cit = b.box(mx, 250, 'Citrulline', { id: 'citrulline', tone: 'sub', note: 'Made in the mitochondrion, then leaves for the cytosol.' });
    b.down(cp, cit);
    const otc = b.box(690, 212, 'Ornithine transcarbamoylase', { id: 'otc', tone: 'enz', size: 14, note: 'Joins carbamoyl phosphate to ornithine. Its deficiency is hyperammonaemia type II, the X-linked one.' });
    b.arrow(P(otc.left, 212), P(mx + 8, 212), { color: GREEN });
    const asn = b.box(mx, 390, 'Argininosuccinate', { id: 'argininosuccinate', tone: 'sub', note: 'Citrulline joined to aspartate.' });
    b.down(cit, asn);
    const ass = b.box(690, 340, 'Argininosuccinate synthetase', { id: 'ass', tone: 'enz', size: 14, note: 'Uses ATP. Its deficiency is citrullinaemia type I.' });
    b.arrow(P(ass.left, 340), P(mx + 8, 340), { color: GREEN });
    const asp = b.box(215, 340, 'Aspartate', { id: 'aspartate', tone: 'sub', note: 'Brings in the second nitrogen of urea.' });
    b.arrow(P(asp.right, 340), P(mx - 8, 340));
    const arg = b.box(mx, 510, 'Arginine', { id: 'arginine', tone: 'sub', note: 'Made when fumarate is split off.' });
    b.down(asn, arg);
    const asl = b.box(690, 450, 'Argininosuccinate lyase', { id: 'asl', tone: 'enz', size: 14, note: 'Splits argininosuccinate into arginine and fumarate. Its deficiency is argininosuccinic aciduria.' });
    b.arrow(P(asl.left, 450), P(mx + 8, 450), { color: GREEN });
    const fum = b.box(215, 450, 'Fumarate', { id: 'fumarate', tone: 'note', note: 'Leaves here. It links the urea cycle to the citric acid cycle.' });
    b.arrow(P(mx - 8, 450), P(fum.right + 6, 450));
    const urea = b.box(mx, 640, 'Urea', { id: 'urea', w: 110, note: 'The end product: one nitrogen from ammonia, one from aspartate.' });
    b.down(arg, urea);
    const arginase = b.box(690, 575, 'Arginase', { id: 'arginase', tone: 'enz', size: 14, note: 'Cuts arginine into urea and ornithine. Its deficiency is hyperargininaemia.' });
    b.arrow(P(arginase.left, 575), P(mx + 8, 575), { color: GREEN });
    const orn = b.box(215, 575, 'Ornithine', { id: 'ornithine', tone: 'sub', note: 'Goes back into the mitochondrion to start the next turn.' });
    b.arrow(P(mx - 8, 575), P(orn.right + 6, 575));
    // Ornithine back into the mitochondrion, to the OTC step.
    b.line(P(orn.left, 575), P(80, 575), { color: BLUE });
    b.line(P(80, 575), P(80, 212), { color: BLUE });
    b.arrow(P(80, 212), P(mx - 8, 212), { color: BLUE });
    b.text(90, 262, 'back for the next turn', { anchor: 'start', color: BLUE });
    return b;
  },
};

// ───────────────────────── 3. A nucleotide ─────────────────────────
const nucleotide = {
  id: 'nucleic-acids:nucleotide',
  topic: 'nucleic-acids',
  file: 'nucleotide',
  w: 940,
  h: 590,
  title: 'Base, sugar and phosphate: what makes a nucleoside and a nucleotide',
  caption: 'Adenosine monophosphate (AMP), taken apart. Base + sugar is a nucleoside; add a phosphate and it is a nucleotide. Our own drawing.',
  refs: '[...na([12, 15, 16, 21, 22]), ...nm([5, 8, 9])]',
  draw() {
    const b = new Board();
    // The two brackets first, behind everything.
    b.add(rect(60, 64, 820, 500, { fill: '#f8fafc', stroke: BLUE, r: 18, dash: '4 6' }));
    b.add(rect(346, 106, 516, 440, { fill: '#ffffff', stroke: PURPLE, r: 14, dash: '7 5' }));
    b.label(80, 40, 'Nucleotide = base + sugar + phosphate', { id: 'nucleotide', anchor: 'start', color: BLUE, note: 'One, two or three phosphates on a nucleoside: AMP, ADP, ATP.' });
    b.label(376, 86, 'Nucleoside = base + sugar', { id: 'nucleoside', anchor: 'start', color: PURPLE, note: 'No phosphate. Purine nucleosides end in -osine, pyrimidine ones in -idine.' });
    // Ribose: ring O at the top, C1′ on the right.
    const c = P(480, 400);
    const [c1, o4, c4, c3, c2] = ring(c, 70, 18, 5);
    const c5 = at(c4, 125, 56);
    const op = at(c5, 180, 62);
    const o3 = at(c3, 270, 50);
    const o2 = at(c2, 270, 50);
    const pc = at(op, 180, 66);
    b.add(mol({
      c1: { ...c1, label: '' }, o4: { ...o4, label: 'O' }, c4: { ...c4, label: '' }, c3: { ...c3, label: '' }, c2: { ...c2, label: '' },
      o3: { ...o3, label: 'OH' }, o2: { ...o2, label: 'OH' }, c5: { ...c5, label: '' }, op: { ...op, label: 'O' },
      p: { ...pc, label: 'P', weight: 700 }, pa: { x: pc.x, y: pc.y - 56, label: 'O' }, pb: { x: pc.x, y: pc.y + 56, label: 'O⁻' }, pd: { x: pc.x - 60, y: pc.y, label: '⁻O' },
    }, [['c1', 'o4'], ['o4', 'c4'], ['c4', 'c3'], ['c3', 'c2'], ['c2', 'c1'], ['c3', 'o3'], ['c2', 'o2'], ['c4', 'c5'], ['c5', 'op'], ['op', 'p'], ['p', 'pa', 2], ['p', 'pb'], ['p', 'pd']], { size: 17 }));
    // Adenine, five-ring on the left with N9 just above C1′.
    const r6 = 46;
    const side = r6; // a regular hexagon's side equals its radius
    const n9 = P(c1.x + 6, c1.y - 92);
    const shape = (h) => {
      const hex = ring(h, r6, 90, 6); // top, upper left, lower left, bottom, lower right, upper right
      const [c6, c5r, c4r, n3, c2r, n1] = hex;
      const mx = c5r.x;
      const apo = side / (2 * Math.tan(Math.PI / 5));
      const rad = side / (2 * Math.sin(Math.PI / 5));
      const o = P(mx - apo, h.y);
      return { c6, c5: c5r, c4: c4r, n3, c2: c2r, n1, n9: at(o, 252 + 36 - 0, rad), n9b: at(o, 252, rad), c8: at(o, 180, rad), n7: at(o, 108, rad) };
    };
    const probe = shape(P(0, 0));
    const a = shape(P(n9.x - probe.n9b.x, n9.y - probe.n9b.y));
    b.add(mol({
      c6: { ...a.c6, label: '' }, c5: { ...a.c5, label: '' }, c4: { ...a.c4, label: '' }, n3: { ...a.n3, label: 'N' }, c2: { ...a.c2, label: '' }, n1: { ...a.n1, label: 'N' },
      n9: { ...a.n9b, label: 'N' }, c8: { ...a.c8, label: '' }, n7: { ...a.n7, label: 'N' }, nh2: { ...at(a.c6, 90, 48), label: 'NH₂' },
    }, [['c6', 'c5'], ['c5', 'c4', 2, { side: 'l' }], ['c4', 'n3'], ['n3', 'c2', 2, { side: 'l' }], ['c2', 'n1'], ['n1', 'c6', 2, { side: 'l' }], ['c4', 'n9'], ['n9', 'c8'], ['c8', 'n7', 2, { side: 'r' }], ['n7', 'c5'], ['c6', 'nh2']], { size: 17 }));
    b.line(P(c1.x, c1.y), P(n9.x - 1, n9.y + 13), { color: PURPLE, width: 3.4 });
    // Labels.
    b.label(720, 210, 'Base (adenine)', { id: 'base', anchor: 'start', note: 'Adenine is a purine: two fused rings. Guanine is the other purine; cytosine, thymine and uracil are pyrimidines, with one ring.' });
    leader(b, P(714, 210), P(a.n1.x + 16, a.n1.y + 8));
    b.label(640, 336, 'N-glycosidic bond', { id: 'glycosidic', anchor: 'start', color: PURPLE, note: 'Joins carbon 1′ of the sugar to N9 of a purine, or to N1 of a pyrimidine.' });
    leader(b, P(634, 336), P((c1.x + n9.x) / 2 + 6, (c1.y + n9.y) / 2 + 4));
    b.label(640, 400, 'Sugar (ribose)', { id: 'sugar', anchor: 'start', note: 'A five-carbon sugar: ribose in RNA, deoxyribose in DNA. Its carbons are numbered with primes.' });
    leader(b, P(634, 400), P(c1.x - 6, c1.y + 22));
    b.label(640, 470, '2′-OH', { id: 'two-prime', anchor: 'start', note: 'Present in ribose, missing in deoxyribose. That is what “deoxy” means.' });
    leader(b, P(634, 470), P(o2.x + 18, o2.y - 2));
    b.label(358, 446, '3′ carbon', { id: 'three-prime', anchor: 'start', size: 14, note: 'Carbon 3′ of the sugar. In a chain, the next nucleotide is joined here.' });
    b.label(376, 250, '5′ carbon', { id: 'five-prime', anchor: 'start', note: 'Carbon 5′ of the sugar: where the phosphate is usually attached.' });
    leader(b, P(400, 262), P(c5.x, c5.y - 6));
    b.label(pc.x, 210, 'Phosphate', { id: 'phosphate', note: 'One here (monophosphate). With two it is ADP, with three ATP.' });
    leader(b, P(pc.x, 222), P(pc.x, pc.y - 70));
    return b;
  },
};

// ───────────────────────── 4. An antibody ─────────────────────────
const HEAVY = { fill: '#e2e8f0', stroke: '#475569' };
const LIGHT = { fill: '#dbeafe', stroke: '#2563eb' };
const VAR = { heavy: { fill: '#ddd6fe', stroke: '#475569' }, light: { fill: '#ddd6fe', stroke: '#2563eb' } };
const antibody = {
  id: 'immunology:antibody',
  topic: 'immunology',
  file: 'antibody',
  w: 960,
  h: 640,
  title: 'The antibody molecule: chains, domains, Fab and Fc',
  caption: 'Two heavy chains (grey outline) and two light chains (blue outline) make a Y. The purple domains at the tips vary from antibody to antibody; the rest stay the same within a class. Our own drawing of an IgG.',
  refs: '[...ab([4, 5, 6, 7]), ...ig22([4, 8, 10, 11, 12, 14, 27, 29, 32])]',
  draw() {
    const b = new Board();
    const cx = 480;
    const domain = (x, y, deg, name, tone) => {
      const [w, h] = [84, 38];
      b.add(`<g transform="rotate(${deg} ${x} ${y})">${rect(x - w / 2, y - h / 2, w, h, { ...tone, r: 17, width: 2.4 })}</g>${text(x, y, name, { size: 15, weight: 700 })}`);
      return P(x, y);
    };
    const S = 0.7071;
    const place = {};
    for (const side of [-1, 1]) {
      const foot = P(cx + side * 30, 372);
      const along = (d, out) => P(foot.x + side * (d * S + out * S), foot.y - d * S + out * S);
      const deg = side * -45;
      // The chain itself, behind its domains.
      b.line(P(cx + side * 25, 560), P(cx + side * 25, 385), { color: HEAVY.stroke, width: 4 });
      b.line(P(cx + side * 25, 385), along(204, 0), { color: HEAVY.stroke, width: 4 });
      b.line(along(76, 48), along(204, 48), { color: LIGHT.stroke, width: 4 });
      b.line(along(74, 4), along(74, 44), { color: ORANGE, width: 4 });
      place[side] = {
        ch1: domain(...Object.values(along(112, 0)), deg, 'CH1', HEAVY), vh: domain(...Object.values(along(204, 0)), deg, 'VH', VAR.heavy),
        cl: domain(...Object.values(along(112, 48)), deg, 'CL', LIGHT), vl: domain(...Object.values(along(204, 48)), deg, 'VL', VAR.light),
        ss: along(62, 26), tip: along(256, 24), lo: along(66, 86), hi: along(246, 86), out: along(156, 90),
      };
      domain(cx + side * 25, 460, 90, 'CH2', HEAVY);
      domain(cx + side * 25, 552, 90, 'CH3', HEAVY);
    }
    for (const y of [388, 402]) b.line(P(cx - 23, y), P(cx + 23, y), { color: ORANGE, width: 4 });
    const l = place[-1];
    const r = place[1];
    // Brackets for Fab and Fc.
    b.add(`<path d="M 566 418 L 578 418 L 578 596 L 566 596" fill="none" stroke="${INK}" stroke-width="2"/>`);
    b.label(592, 508, 'Fc', { id: 'fc', anchor: 'start', note: 'The stem: the lower constant domains of both heavy chains. It binds to cells and activates complement, but does not bind antigen.' });
    b.line(r.lo, r.hi, { color: INK, width: 2 });
    b.label(r.out.x + 14, r.out.y + 8, 'Fab', { id: 'fab', anchor: 'start', note: 'One whole arm: a light chain with VH and CH1. Papain gives two of these, each with one binding site.' });
    // Right side.
    b.label(cx, 60, 'Antigen-binding site', { id: 'paratope', note: 'Formed by VH and VL together. The hypervariable regions (CDRs) touch the antigen here. Also called the paratope.' });
    leader(b, P(cx + 40, 74), P(r.tip.x - 6, r.tip.y + 4));
    leader(b, P(cx - 40, 74), P(l.tip.x + 6, l.tip.y + 4));
    b.label(760, 120, 'Variable domains', { id: 'variable', anchor: 'start', note: 'VH and VL, at the tips of the arms. They differ between antibodies and give each one its specificity.' });
    leader(b, P(754, 124), P(r.vl.x + 26, r.vl.y - 24));
    b.label(288, 552, 'Constant domains', { id: 'constant', anchor: 'end', note: 'CL, CH1, CH2 and CH3 here. The same within one class.' });
    leader(b, P(296, 552), P(cx - 50, 552));
    // Left side.
    b.label(200, 120, 'Heavy chain', { id: 'heavy-chain', anchor: 'end', note: 'Two identical ones. The type of heavy chain (γ, α, μ, δ, ε) sets the class: IgG, IgA, IgM, IgD or IgE.' });
    leader(b, P(206, 120), P(l.vh.x + 6, l.vh.y - 24));
    b.label(150, 270, 'Light chain', { id: 'light-chain', anchor: 'end', note: 'Two identical ones, 23 kDa each: one variable and one constant domain.' });
    leader(b, P(156, 270), P(l.cl.x - 34, l.cl.y + 6));
    b.label(288, 377, 'Papain cuts here', { id: 'papain', anchor: 'end', color: GREEN, note: 'Papain cuts at the hinge into two Fab and one Fc. Pepsin leaves the two arms joined, as F(ab′)₂.' });
    b.add(line(P(296, 377), P(664, 377), { color: GREEN, width: 2, dash: '8 6' }));
    b.label(288, 425, 'Hinge', { id: 'hinge', anchor: 'end', note: 'A flexible stretch that lets the two arms move.' });
    leader(b, P(296, 423), P(cx - 34, 396));
    b.label(288, 475, 'Disulphide bonds', { id: 'disulfide', anchor: 'end', color: ORANGE, note: 'They hold light to heavy and heavy to heavy. There are more inside each chain.' });
    leader(b, P(296, 473), P(cx - 14, 408));
    return b;
  },
};

// ───────────────────────── 5. The visual cascade ─────────────────────────
const visualCycle = {
  id: 'vitamin-a-and-vision:visual-cycle',
  topic: 'vitamin-a-and-vision',
  file: 'visual-cycle',
  w: 960,
  h: 640,
  title: 'The visual cycle, and the signal it starts',
  caption: 'Left: the loop that uses up and remakes rhodopsin. Right: the signal that activated rhodopsin sends, which ends with less glutamate released. Our own drawing.',
  refs: '[{ sourceId: \'guyton-hall-14e\' }]',
  draw() {
    const b = new Board();
    const [ax, bx, cx] = [160, 460, 790];
    b.add(rect(40, 452, 540, 150, { fill: '#fffbeb', stroke: '#fcd34d', r: 16, dash: '7 6' }));
    b.text(60, 584, 'Pigment epithelium', { anchor: 'start', weight: 700 });
    const off = b.box(bx, 45, 'Rhodopsin kinase + arrestin', { id: 'switch-off', tone: 'enz', size: 15, note: 'They switch the signal off: the kinase adds phosphates to activated rhodopsin, then arrestin binds it and blocks transducin.' });
    const y0 = 150;
    const rho = b.box(ax, y0, 'Rhodopsin', { id: 'rhodopsin', tone: 'sub', w: 180, sub: 'opsin + 11-cis-retinal', note: 'The pigment of the rods. The retinal is joined to opsin by a Schiff base.' });
    const meta = b.box(bx, y0, 'Metarhodopsin II', { id: 'metarhodopsin', tone: 'sub', w: 190, sub: 'activated rhodopsin', note: 'The active form. Light has turned 11-cis-retinal into all-trans-retinal and the opsin has changed shape.' });
    b.right(rho, meta, { above: 'light' });
    b.arrow(P(bx, off.bottom), P(bx, meta.top - 4), { color: GREEN });
    const trans = b.box(bx, 275, 'All-trans-retinal', { id: 'all-trans', w: 190, sub: 'leaves the opsin', note: 'The Schiff base is broken and the pigment loses its colour: bleaching.' });
    b.down(meta, trans);
    const rol = b.box(bx, 390, 'All-trans-retinol', { id: 'retinol', w: 190, note: 'Retinal is reduced to retinol, which goes to the pigment epithelium.' });
    b.down(trans, rol);
    const iso = b.box(310, 525, 'Retinal isomerase', { id: 'isomerase', tone: 'enz', note: 'Turns the all-trans form back into the 11-cis form.' });
    b.line(P(bx, rol.bottom), P(bx, 525));
    b.arrow(P(bx, 525), P(iso.right + 6, 525));
    b.line(P(iso.left, 525), P(ax, 525));
    const cis = b.box(ax, 330, '11-cis-retinal', { id: 'cis', tone: 'sub', w: 180, note: 'Goes back to the rod and joins opsin to make rhodopsin again.' });
    b.arrow(P(ax, 525), P(ax, cis.bottom + 6));
    b.arrow(P(ax, cis.top), P(ax, rho.bottom + 6));
    const vita = b.box(268, 390, 'Vitamin A', { id: 'vitamin-a', tone: 'note', size: 15, note: 'Vitamin A from the blood replaces the retinal that is lost. Too little of it means too little rhodopsin.', w: 96 });
    b.arrow(P(vita.right, 390), P(rol.left - 6, 390));
    b.text(268, 422, 'from the blood');
    // The signal.
    const trd = b.box(cx, y0, 'Transducin', { id: 'transducin', tone: 'enz', w: 210, sub: 'takes GTP for GDP', note: 'A G protein. One activated rhodopsin can switch on hundreds of them.' });
    b.right(meta, trd, { above: 'activates' });
    const pde = b.box(cx, 250, 'Phosphodiesterase', { id: 'pde', tone: 'enz', w: 210, note: 'Switched on by α-transducin carrying GTP. It destroys cGMP.' });
    b.down(trd, pde);
    const cgmp = b.box(cx, 340, 'cGMP falls', { id: 'cgmp', tone: 'sub', w: 210, note: 'In the dark cGMP holds the channels open. Light lowers it.' });
    b.down(pde, cgmp);
    const chan = b.box(cx, 430, 'Na⁺ channels close', { id: 'channels', w: 210, note: 'Na⁺ and Ca²⁺ stop entering: the dark current stops.' });
    b.down(cgmp, chan);
    const hyp = b.box(cx, 520, 'Rod hyperpolarises', { id: 'hyperpolarise', w: 210, note: 'The inside becomes more negative, from about −40 to −70 mV.' });
    b.down(chan, hyp);
    const glu = b.box(cx, 605, 'Less glutamate released', { id: 'glutamate', w: 210, note: 'This fall is the message passed to the bipolar cells.' });
    b.down(hyp, glu);
    return b;
  },
};

export default [rosChain, ureaCycle, nucleotide, antibody, visualCycle];
