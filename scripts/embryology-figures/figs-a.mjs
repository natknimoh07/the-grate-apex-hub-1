// Embryology pictures 1–10: overview, fertilization, twins, the tube and the decidua, teratogens.
import { svg, text, rect, circle, ellipse, line, path, arrow, box, title, pill, chain, bullets, C, INK, MUTED, LINE } from './kit.mjs';
export const figs = [];
const fig = (f) => figs.push(f);

// 1 ─────────────────────────────────────────────────────────────
fig({
  id: 'why-embryology', lesson: 'embryology-16', section: 'Why a doctor must learn embryology', w: 1000, h: 560,
  caption: 'What embryology explains: the shape and relations of organs, anomalies, vessels and nerves, and the clinical fields built on it.',
  note: 'Read the picture from the middle outwards. The centre is the idea of the lecture: without anatomy there is no medicine, and knowing how a structure develops explains its shape, position, relations, nerve and blood supply, its variations and how it can go wrong. The cards give the lecture\'s own examples. Look for: the pairs of organs whose relations only make sense by their development (liver and stomach, pancreas and the superior mesenteric artery, trachea and oesophagus); the three named anomalies; the left and right gonadal veins ending in different vessels; the clinical fields on the right.',
  body: (w, h) =>
    title(w, 'Why a doctor must learn embryology') +
    [[40, 70], [40, 215], [40, 360]].map(([x, y], i) => line(320, y + 55, 400, 300, { stroke: LINE2 })).join('') +
    [[680, 70], [680, 215], [680, 360]].map(([x, y]) => line(680, y + 55, 600, 300, { stroke: LINE2 })).join('') +
    ellipse(500, 300, 100, 62, { fill: C.blue[1], stroke: C.blue[0], sw: 3 }) +
    text(500, 295, 'Embryology', { size: 22, anchor: 'middle', b: true }) + text(500, 320, 'how it forms', { size: 14, anchor: 'middle', fill: MUTED }) +
    box(40, 70, 280, 110, 'Shape, position and relations\nliver and stomach;\npancreas and the superior\nmesenteric artery;\ntrachea and oesophagus', { tone: 'green', size: 14 }) +
    box(40, 215, 280, 110, 'Congenital anomalies\nimperforate anus, tongue-tie\n(ankyloglossia), polydactyly', { tone: 'red', size: 14 }) +
    box(40, 360, 280, 110, 'Nerves and vessels\nhead and neck muscles come from\npharyngeal arches, each with its\nown nerve and blood vessels', { tone: 'amber', size: 14 }) +
    box(680, 70, 280, 110, 'Variations of vessels\nleft gonadal vein drains into the\nleft renal vein; the right one\ninto the inferior vena cava', { tone: 'purple', size: 14 }) +
    box(680, 215, 280, 110, 'Clinical fields built on it\nobstetrics, paediatrics,\nneonatology, pathology,\ngenito-urinary surgery', { tone: 'teal', size: 14 }) +
    box(680, 360, 280, 110, 'Assisted reproduction\nIVF, ICSI, cryopreservation\nof gametes or pre-embryos,\nZIFT and GIFT', { tone: 'pink', size: 14 }) +
    text(500, 520, '“Without anatomy there is no medicine”: development explains the adult body.', { size: 15, anchor: 'middle', fill: MUTED, italic: true }),
});
const LINE2 = '#cbd5e1';

// 2 ─────────────────────────────────────────────────────────────
fig({
  id: 'three-stages', lesson: 'embryology-16', section: 'The three stages of human development', w: 1000, h: 520,
  caption: 'The germinal, embryonic and fetal stages on one timeline.',
  note: 'Shows: the nine months as one bar cut into the three stages of the lecture. The germinal (pre-embryonic) stage runs from the gametes to the end of week 2 and ends with the bilaminar disc; the embryonic stage is weeks 3 to 8 and starts with gastrulation, the change to a trilaminar disc, followed by organogenesis and the fetal membranes; the fetal stage is week 9 to birth at 38 ± 2 weeks. Look for: where each stage starts (fertilization, week 3, week 9); the one defining event under each; the sentence that human features are not obvious before week 9.',
  body: (w) =>
    title(w, 'The three stages of human development') +
    rect(40, 90, 200, 70, { fill: C.blue[1], stroke: C.blue[0] }) + text(140, 132, 'Germinal', { size: 20, anchor: 'middle', b: true }) +
    rect(240, 90, 300, 70, { fill: C.amber[1], stroke: C.amber[0] }) + text(390, 132, 'Embryonic', { size: 20, anchor: 'middle', b: true }) +
    rect(540, 90, 420, 70, { fill: C.green[1], stroke: C.green[0] }) + text(750, 132, 'Fetal', { size: 20, anchor: 'middle', b: true }) +
    line(40, 160, 40, 185, { stroke: INK }) + text(40, 205, 'fertilization', { size: 14, anchor: 'middle' }) +
    line(240, 160, 240, 185, { stroke: INK }) + text(240, 205, 'start of week 3', { size: 14, anchor: 'middle' }) +
    line(540, 160, 540, 185, { stroke: INK }) + text(540, 205, 'start of week 9', { size: 14, anchor: 'middle' }) +
    line(960, 160, 960, 185, { stroke: INK }) + text(960, 205, 'birth (38 ± 2 weeks)', { size: 14, anchor: 'end' }) +
    text(140, 255, 'Pre-embryonic', { size: 15, anchor: 'middle', fill: C.blue[0], b: true }) +
    bullets(50, 285, ['gametogenesis and\nfertilization', 'week 1: cleavage, morula,\nblastocyst', 'week 2: bilaminar disc'], { size: 14 }) +
    text(390, 255, 'Weeks 3 to 8', { size: 15, anchor: 'middle', fill: C.amber[0], b: true }) +
    bullets(260, 285, ['gastrulation: bilaminar\nbecomes trilaminar disc', 'organogenesis begins', 'fetal membranes develop'], { size: 14 }) +
    text(750, 255, 'Week 9 to birth', { size: 15, anchor: 'middle', fill: C.green[0], b: true }) +
    bullets(560, 285, ['human features appear;\nthey are not obvious before this', 'organs grow and mature', 'the fetus gains weight'], { size: 14 }) +
    box(240, 440, 500, 50, 'Teratogens do most harm in the embryonic stage, when the organs start to form.', { tone: 'grey', size: 14 }),
});

// 3 ─────────────────────────────────────────────────────────────
fig({
  id: 'fertilization-achieves', lesson: 'embryology-1', section: 'What fertilization achieves', w: 1000, h: 480,
  caption: 'The sperm and the oocyte each bring 23 chromosomes; the zygote has 46, a new mixture, a sex and the start of cleavage.',
  note: 'Shows: the arithmetic of fertilization on the left and its three results on the right. A sperm and an oocyte each carry 23 chromosomes (n), so the zygote has 46 (2n), half from each parent. Every oocyte carries an X, so the sperm decides the sex: X gives XX, a girl, and Y gives XY, a boy. Fertilization also starts cleavage; an oocyte that is not fertilized degenerates about 24 hours after ovulation. Look for: 23 + 23 = 46; the two possible sperm types; the 24-hour limit on the oocyte.',
  body: (w) =>
    title(w, 'What fertilization achieves') +
    circle(110, 170, 40, { fill: C.blue[1], stroke: C.blue[0] }) + text(110, 168, 'Sperm', { size: 15, anchor: 'middle', b: true }) + text(110, 188, '23 (n)', { size: 14, anchor: 'middle' }) +
    circle(110, 310, 55, { fill: C.pink[1], stroke: C.pink[0] }) + text(110, 306, 'Oocyte', { size: 15, anchor: 'middle', b: true }) + text(110, 326, '23 (n), X', { size: 14, anchor: 'middle' }) +
    arrow(165, 190, 235, 235) + arrow(170, 290, 235, 255) +
    circle(310, 245, 65, { fill: C.green[1], stroke: C.green[0], sw: 3 }) + text(310, 240, 'Zygote', { size: 17, anchor: 'middle', b: true }) + text(310, 262, '46 (2n)', { size: 15, anchor: 'middle' }) +
    arrow(385, 245, 450, 245) +
    box(460, 70, 500, 100, '1  Restores the diploid number\nhalf the chromosomes from each parent, a new\ncombination unlike either parent', { tone: 'green', size: 15 }) +
    box(460, 195, 500, 110, '2  Decides chromosomal sex\nX-bearing sperm + X oocyte = XX (female)\nY-bearing sperm + X oocyte = XY (male)', { tone: 'blue', size: 15 }) +
    box(460, 330, 500, 100, '3  Starts cleavage\nwithout fertilization the oocyte usually degenerates\nabout 24 hours after ovulation', { tone: 'amber', size: 15 }),
});

// 4 ─────────────────────────────────────────────────────────────
fig({
  id: 'arrival-not-fertilization', lesson: 'embryology-17', section: 'The case: arrival is not fertilization', w: 1000, h: 520,
  caption: 'Arrival of sperm is only the first step: every later step is a place where fertilization can fail.',
  note: 'Shows: the steps a sperm must complete, with the case from the lecture underneath. Reaching the oocyte is only "geographical success". After it come capacitation, recognition and signalling between sperm and oocyte, the acrosome reaction and penetration of the zona pellucida, and finally fusion of the sperm and oocyte membranes. A couple can have normal ovulation and a normal semen analysis and still fail at one of these steps. Look for: the bracket that marks arrival as the only step the usual tests check; the four boxes after it, each a possible failure point.',
  body: (w) =>
    title(w, 'Arrival is not fertilization') +
    chain(30, 130, ['Sperm arrive near\nthe oocyte', 'Capacitation of the\nmotile sperm', 'Recognition and\nsignalling between\nsperm and oocyte', 'Acrosome reaction,\nzona pellucida\npenetration', 'Sperm and oocyte\nmembranes fuse'], { w: 160, h: 90, gap: 36, size: 13 }) +
    path('M 30 112 L 30 100 L 190 100 L 190 112', { stroke: C.blue[0], sw: 2.5 }) + text(110, 90, 'geographical success', { size: 14, anchor: 'middle', fill: C.blue[0], b: true }) +
    path('M 250 112 L 250 100 L 950 100 L 950 112', { stroke: C.red[0], sw: 2.5 }) + text(600, 90, 'each of these can fail: this is fertilization success', { size: 14, anchor: 'middle', fill: C.red[0], b: true }) +
    rect(30, 260, 940, 200, { fill: '#f9fafb', stroke: LINE }) +
    text(50, 292, 'The case in the lecture', { size: 16, b: true }) +
    bullets(60, 325, ['A couple in their early thirties, married three years, no pregnancy', 'Ovulation is normal and the semen analysis is normal: count above 15 million,\nhigh motility, no erectile dysfunction', 'Infertility is called unexplained when the usual tests are all normal'], { size: 15 }) +
    text(500, 490, 'Fertilization is a molecular conversation between two specialised cells, not just a collision.', { size: 14, anchor: 'middle', fill: MUTED, italic: true }),
});

// 5 ─────────────────────────────────────────────────────────────
fig({
  id: 'ivf-bypass', lesson: 'embryology-17', section: 'Assisted reproduction: what IVF can bypass', w: 1000, h: 480,
  caption: 'The four steps of IVF, and the related techniques named in the overview lecture.',
  note: 'Shows: IVF as four steps that take the first stages of reproduction out of the body. Hormones (clomiphene citrate, gonadotropins) make several oocytes mature; the oocytes are harvested; they are fertilized with sorted sperm in a dish; the embryo is put into the uterus, which has been prepared hormonally. The pills underneath name the related techniques: ICSI (one sperm injected into the oocyte), cryopreservation, ZIFT and GIFT. Look for: the dish step in the middle, which is where the body is bypassed; the hormone preparation of the uterus at the end.',
  body: (w) =>
    title(w, 'What IVF takes out of the body') +
    chain(30, 90, [{ t: '1  Stimulate\nclomiphene citrate and\ngonadotropins make\noocytes mature', tone: 'amber' }, { t: '2  Harvest\nthe oocytes are\ncollected', tone: 'blue' }, { t: '3  Fertilize in a dish\noocytes + sorted\nsperm', tone: 'green' }, { t: '4  Transfer\nembryo placed in the\nhormone-prepared uterus', tone: 'pink' }], { w: 205, h: 120, gap: 40, size: 14 }) +
    text(500, 270, 'Related techniques named in the overview lecture', { size: 16, anchor: 'middle', b: true }) +
    box(40, 295, 215, 80, 'ICSI\none sperm injected\ninto the oocyte', { tone: 'teal', size: 14 }) +
    box(275, 295, 215, 80, 'Cryopreservation\nof gametes or\npre-embryos', { tone: 'blue', size: 14 }) +
    box(510, 295, 215, 80, 'ZIFT\n(zygote or embryo put\nin the tube)', { tone: 'purple', size: 14 }) +
    box(745, 295, 215, 80, 'GIFT\n(gametes put\nin the tube)', { tone: 'amber', size: 14 }) +
    text(500, 425, 'IVF is used more and more because reproduction is delayed, for example by professional training.', { size: 14, anchor: 'middle', fill: MUTED, italic: true }),
});

// 6 ─────────────────────────────────────────────────────────────
fig({
  id: 'twinning-factors', lesson: 'embryology-2', section: 'Twinning and what favours it', w: 1000, h: 560,
  caption: 'The factors that make twins more likely, each with its reason.',
  note: 'Shows: the lecture\'s table of twinning factors as eight cards around the word twins. Most work by making the ovaries release more than one egg: age over 30 (FSH rises), obesity with BMI over 30 (extra oestrogen overstimulates the ovaries), dairy (IGF makes the ovaries more sensitive to FSH), and ovulation-stimulating drugs or IVF (clomiphene gives 2 to 3 eggs a cycle; IVF returns several embryos). Look for: the numbers on the height and breastfeeding cards (164.8 against 161.8 cm; 11.4% against 1.1%); the reason on every card.',
  body: (w) => {
    const cards = [
      ['green', 'Family history', 'fraternal twins in\nthe family'],
      ['blue', 'Age over 30', 'FSH rises\nwith age'],
      ['amber', 'Race', 'African-American women\nmore often'],
      ['pink', 'BMI over 30', 'extra fat raises oestrogen,\noverstimulating the ovaries'],
      ['purple', 'Height', '164.8 cm women more\nlikely than 161.8 cm'],
      ['teal', 'Breastfeeding', 'twin rate 11.4% when\nconceiving, against 1.1%'],
      ['green', 'High dairy intake', 'IGF makes the ovaries\nmore sensitive to FSH'],
      ['red', 'Reproductive technology', 'clomiphene: 2–3 eggs a cycle;\nIVF returns several embryos'],
    ];
    let o = title(w, 'What favours twins');
    const hub = ellipse(500, 280, 90, 45, { fill: '#f3f4f6', stroke: LINE, sw: 2 }) + text(500, 287, 'Twins', { size: 22, anchor: 'middle', b: true });
    cards.forEach(([t, a, b], i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 25 + col * 242, y = row === 0 ? 70 : 380;
      o += rect(x, y, 228, 120, { fill: C[t][1], stroke: C[t][0], r: 10 }) + text(x + 114, y + 32, a, { size: 15, anchor: 'middle', b: true }) + text(x + 114, y + 62, b, { size: 13, anchor: 'middle' });
      o += line(x + 114, row === 0 ? y + 120 : y, 500, 280, { stroke: '#d1d5db', sw: 1.5 });
    });
    return o + hub;
  },
});

// 7 ─────────────────────────────────────────────────────────────
fig({
  id: 'mono-di-twins', lesson: 'embryology-2', section: 'Monozygotic and dizygotic twins', w: 1000, h: 560,
  caption: 'Identical (monozygotic) twins come from one zygote; fraternal (dizygotic) twins from two.',
  note: 'Shows: the two kinds of twins side by side, from the gametes down to the babies. On the left one oocyte and one sperm make one zygote that splits into two identical embryos: same sex, same blood group, one shared placenta or two. On the right two oocytes and two sperm make two zygotes: the twins may be of different sex, have different blood groups and have separate placentas. Look for: where the split happens on the left (after fertilization) against two separate fertilizations on the right; the rows of differences beneath.',
  body: (w) => {
    let o = title(w, 'Monozygotic and dizygotic twins');
    o += rect(25, 60, 470, 470, { fill: '#f8fafc', stroke: '#e5e7eb' }) + rect(505, 60, 470, 470, { fill: '#f8fafc', stroke: '#e5e7eb' });
    o += text(260, 92, 'Monozygotic (identical)', { size: 18, anchor: 'middle', b: true, fill: C.blue[0] }) + text(740, 92, 'Dizygotic (fraternal)', { size: 18, anchor: 'middle', b: true, fill: C.purple[0] });
    // left
    o += circle(210, 140, 22, { fill: C.pink[1], stroke: C.pink[0] }) + circle(310, 140, 12, { fill: C.blue[1], stroke: C.blue[0] }) + text(210, 177, '1 oocyte', { size: 12, anchor: 'middle' }) + text(310, 170, '1 sperm', { size: 12, anchor: 'middle' });
    o += arrow(260, 185, 260, 215) + circle(260, 245, 28, { fill: C.green[1], stroke: C.green[0] }) + text(260, 249, 'zygote', { size: 12, anchor: 'middle' });
    o += arrow(245, 276, 205, 320) + arrow(275, 276, 315, 320) + text(260, 306, 'splits', { size: 12, anchor: 'middle', fill: MUTED });
    o += circle(190, 345, 22, { fill: C.green[1], stroke: C.green[0] }) + circle(330, 345, 22, { fill: C.green[1], stroke: C.green[0] }) + text(190, 349, 'embryo', { size: 11, anchor: 'middle' }) + text(330, 349, 'embryo', { size: 11, anchor: 'middle' });
    // right
    o += circle(600, 140, 20, { fill: C.pink[1], stroke: C.pink[0] }) + circle(680, 140, 20, { fill: C.pink[1], stroke: C.pink[0] }) + circle(780, 140, 11, { fill: C.blue[1], stroke: C.blue[0] }) + circle(850, 140, 11, { fill: C.blue[1], stroke: C.blue[0] });
    o += text(640, 177, '2 oocytes', { size: 12, anchor: 'middle' }) + text(815, 170, '2 sperm', { size: 12, anchor: 'middle' });
    o += arrow(630, 185, 590, 215) + arrow(830, 185, 640, 215) + arrow(660, 185, 800, 215) + arrow(795, 185, 850, 215);
    o += circle(600, 245, 28, { fill: C.green[1], stroke: C.green[0] }) + circle(830, 245, 28, { fill: C.green[1], stroke: C.green[0] }) + text(600, 249, 'zygote', { size: 12, anchor: 'middle' }) + text(830, 249, 'zygote', { size: 12, anchor: 'middle' });
    o += arrow(600, 276, 600, 320) + arrow(830, 276, 830, 320);
    o += circle(600, 345, 22, { fill: C.green[1], stroke: C.green[0] }) + circle(830, 345, 22, { fill: C.green[1], stroke: C.green[0] }) + text(600, 349, 'embryo', { size: 11, anchor: 'middle' }) + text(830, 349, 'embryo', { size: 11, anchor: 'middle' });
    // facts
    o += bullets(50, 410, ['Same sex', 'Same blood group', 'Placenta shared (monochorionic)\nor separate (dichorionic)'], { size: 14 });
    o += bullets(530, 410, ['Same or different sex (different sperm)', 'Different blood groups', 'Separate placentas', 'More likely with fertility drugs,\nage and genetic predisposition'], { size: 14, gap: 5 });
    return o;
  },
});

// 8 ─────────────────────────────────────────────────────────────
fig({
  id: 'tubal-transport', lesson: 'embryology-18', section: 'Tubal transport and hatching', w: 1000, h: 500,
  caption: 'The conceptus travels from the ampulla to the uterus by muscle contractions and a ciliary current, then hatches.',
  note: 'Shows: the uterine tube as a channel from the ovary on the left to the uterine cavity on the right. The conceptus starts in the ampulla, where fertilization happens, and is moved on by two mechanisms: contractions of the smooth muscle of the tube wall (myosalpinx) and the ciliary escalator, the rhythmic beating of cilia that makes a fluid current. In the uterine cavity the blastocyst must hatch out of the zona pellucida, typically between days 6 and 9, so that the trophoblast can touch the endometrium. Look for: the two arrows for the two mechanisms; the empty shell of the zona after hatching.',
  body: (w) =>
    title(w, 'From the ampulla to the uterus') +
    ellipse(80, 250, 55, 75, { fill: C.pink[1], stroke: C.pink[0] }) + text(80, 254, 'Ovary', { size: 15, anchor: 'middle', b: true }) +
    path('M 135 215 C 230 160 330 190 430 235 L 600 235 L 600 285 L 430 285 C 330 320 230 330 135 285 Z', { fill: C.amber[1], stroke: C.amber[0], sw: 2.5 }) +
    text(260, 150, 'Ampulla', { size: 15, anchor: 'middle', b: true }) + text(260, 170, 'fertilization site', { size: 13, anchor: 'middle', fill: MUTED }) +
    text(520, 205, 'Isthmus', { size: 15, anchor: 'middle', b: true }) +
    path('M 600 150 C 700 140 880 150 920 250 C 900 360 700 380 600 350 Z', { fill: '#fef2f2', stroke: C.red[0], sw: 2.5 }) + text(760, 420, 'Uterine cavity', { size: 15, anchor: 'middle', b: true }) +
    circle(190, 255, 16, { fill: '#ffffff', stroke: C.green[0], sw: 3 }) + text(190, 300, 'zygote', { size: 12, anchor: 'middle' }) +
    arrow(225, 255, 520, 262, { stroke: C.blue[0], sw: 4 }) +
    text(375, 372, '1  Myosalpinx: contractions of the smooth\nmuscle in the tube wall', { size: 14, anchor: 'middle', fill: C.blue[0], b: true }) +
    text(375, 100, '2  Ciliary escalator: cilia beat rhythmically and\nmake a fluid current towards the uterus', { size: 14, anchor: 'middle', fill: C.teal[0], b: true }) +
    circle(740, 255, 40, { fill: '#ffffff', stroke: LINE, sw: 3, dash: '6 4' }) + circle(730, 255, 24, { fill: C.green[1], stroke: C.green[0], sw: 2.5 }) +
    arrow(752, 252, 800, 235, { stroke: C.red[0] }) + text(810, 215, 'blastocyst hatches from\nthe zona pellucida\n(days 6–9 after fertilization)', { size: 13, fill: C.red[0], b: true }) +
    text(500, 470, 'Pregnancy needs synchrony: embryo development, tubal transport and endometrial receptivity.', { size: 14, anchor: 'middle', fill: MUTED, italic: true }),
});

// 9 ─────────────────────────────────────────────────────────────
fig({
  id: 'three-deciduae', lesson: 'embryology-18', section: 'Decidualization, the three deciduae and the mucus plug', w: 1000, h: 560,
  caption: 'The decidua basalis, capsularis and parietalis around the implanted conceptus, with the chorion and the mucus plug.',
  note: 'Shows: a section of the pregnant uterus after implantation. The endometrium has become the decidua, rich in glycogen, lipid and fluid, and is named by where it lies: the decidua basalis under the conceptus at the implantation site, the decidua capsularis over it, separating it from the uterine cavity, and the decidua parietalis lining the rest of the uterus. The chorion frondosum grows into the basalis (the fetal part of the placenta) and the chorion laeve under the capsularis. A thick mucus plug seals the cervix. Look for: the three colours; the tufted chorion on the basalis side; the plug at the bottom.',
  body: (w) =>
    title(w, 'The three deciduae') +
    path('M 300 460 C 160 420 130 200 300 110 C 420 55 580 55 700 110 C 870 200 840 420 700 460 Z', { fill: C.green[1], stroke: C.green[0], sw: 3 }) +
    path('M 330 440 C 215 400 190 220 325 140 C 430 90 570 90 675 140 C 810 220 785 400 670 440 Z', { fill: '#ffffff', stroke: C.green[0], sw: 2 }) +
    path('M 395 118 C 470 95 540 95 610 118 L 610 150 C 540 130 470 130 395 150 Z', { fill: C.red[1], stroke: C.red[0], sw: 2.5 }) +
    ellipse(500, 215, 120, 85, { fill: '#e0f2fe', stroke: C.blue[0], sw: 3 }) + ellipse(500, 215, 95, 62, { fill: '#ffffff', stroke: C.blue[0], sw: 1.5 }) + circle(500, 225, 22, { fill: C.amber[1], stroke: C.amber[0], sw: 2 }) + text(500, 270, 'embryo in the amniotic sac', { size: 11, anchor: 'middle', fill: MUTED }) +
    path('M 385 150 C 440 165 560 165 615 150', { stroke: C.blue[0], sw: 6 }) +
    rect(448, 455, 104, 75, { fill: C.amber[1], stroke: C.amber[0], r: 14, sw: 2.5 }) + text(500, 497, 'mucus plug', { size: 13, anchor: 'middle', b: true }) +
    text(110, 190, 'Decidua parietalis', { size: 15, b: true, fill: C.green[0] }) + text(110, 212, 'the rest of the\nendometrium', { size: 13 }) + arrow(215, 240, 250, 285, { stroke: C.green[0] }) +
    text(740, 115, 'Decidua basalis', { size: 15, b: true, fill: C.red[0] }) + text(740, 137, 'next to the implantation\nsite; chorion frondosum\ngrows into it (placenta)', { size: 13 }) + arrow(740, 120, 605, 135, { stroke: C.red[0] }) +
    text(770, 300, 'Decidua capsularis', { size: 15, b: true, fill: C.blue[0] }) + text(770, 322, 'covers the conceptus,\nseparates it from the\nuterine cavity (chorion\nlaeve beneath it)', { size: 13 }) + arrow(765, 295, 640, 250, { stroke: C.blue[0] }),
});

// 10 ────────────────────────────────────────────────────────────
fig({
  id: 'week3-teratogens', lesson: 'embryology-4', section: 'Teratogens and gastrulation defects', w: 1000, h: 540,
  caption: 'Week 3 is a sensitive time: the teratogens of this period and what alcohol does to the midline.',
  note: 'Shows: why the start of week 3 is dangerous. At gastrulation the fate maps for organs such as the eyes and brain can already be drawn, so damage to those cells gives defects. The middle column lists the teratogens named in the lecture; on the right, high doses of alcohol kill cells in the anterior midline and cause holoprosencephaly. The bar at the bottom gives the timing: two weeks after fertilization is about four weeks after the last period. Look for: the three features of holoprosencephaly (small forebrain, one merged ventricle, eyes close together); the timing bar explaining why women often have not yet realised they are pregnant.',
  body: (w) =>
    title(w, 'Week 3: gastrulation and its teratogens') +
    rect(30, 70, 280, 300, { fill: C.amber[1], stroke: C.amber[0] }) + text(170, 100, 'Start of week 3', { size: 17, anchor: 'middle', b: true }) +
    ellipse(170, 170, 100, 30, { fill: C.blue[1], stroke: C.blue[0] }) + text(170, 175, 'bilaminar disc', { size: 13, anchor: 'middle' }) +
    arrow(170, 205, 170, 235) + text(170, 228, '', { size: 1 }) +
    ellipse(170, 280, 100, 38, { fill: C.green[1], stroke: C.green[0] }) + text(170, 275, 'trilaminar disc', { size: 13, anchor: 'middle' }) + text(170, 292, 'ectoderm, mesoderm, endoderm', { size: 10.5, anchor: 'middle', fill: MUTED }) +
    text(170, 345, 'cells for the eyes and brain are\nalready fixed on the fate map', { size: 12.5, anchor: 'middle' }) +
    rect(335, 70, 310, 300, { fill: C.red[1], stroke: C.red[0] }) + text(490, 100, 'Teratogens of this period', { size: 17, anchor: 'middle', b: true }) +
    bullets(355, 135, ['alcohol, caffeine, tobacco', 'thalidomide, temazepam,\nretinoic acid (vitamin A)', 'radiation', 'infections: rubella, herpes', 'folic acid deficiency and diabetes'], { size: 14, gap: 12 }) +
    rect(670, 70, 300, 300, { fill: C.purple[1], stroke: C.purple[0] }) + text(820, 100, 'High-dose alcohol', { size: 17, anchor: 'middle', b: true }) + text(820, 122, 'kills cells in the anterior midline', { size: 12.5, anchor: 'middle' }) +
    text(820, 150, 'Holoprosencephaly', { size: 16, anchor: 'middle', b: true, fill: C.purple[0] }) +
    bullets(690, 185, ['small forebrain', 'lateral ventricles often\nmerged into one', 'eyes close together\n(hypotelorism)', 'midline craniofacial defects'], { size: 14, gap: 10 }) +
    rect(30, 400, 940, 110, { fill: '#f9fafb', stroke: LINE }) + text(500, 428, 'Timing', { size: 15, anchor: 'middle', b: true }) +
    line(90, 470, 910, 470, { stroke: INK, sw: 3 }) + circle(90, 470, 7, { fill: C.pink[0] }) + circle(500, 470, 7, { fill: C.amber[0] }) + circle(910, 470, 7, { fill: C.blue[0] }) +
    text(90, 455, 'last period', { size: 13, anchor: 'middle' }) + text(500, 455, 'fertilization (~2 weeks later)', { size: 13, anchor: 'middle' }) + text(910, 455, 'week 3 begins', { size: 13, anchor: 'middle' }) +
    text(500, 497, '≈ 4 weeks after the last period: a woman may not yet know she is pregnant', { size: 13, anchor: 'middle', fill: C.red[0], b: true }),
});
