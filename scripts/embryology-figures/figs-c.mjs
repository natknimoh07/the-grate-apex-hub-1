// Embryology pictures 21–29: the heart, the fetal circulation, the gut wall, the face,
// the diaphragm, sexual differentiation, the neural crest and the brain vesicles.
import { text, rect, circle, ellipse, line, path, arrow, box, title, chain, bullets, C, INK, MUTED, LINE } from './kit.mjs';
export const figs = [];
const fig = (f) => figs.push(f);
const panel = (x, y, w, h) => rect(x, y, w, h, { fill: '#f9fafb', stroke: '#e5e7eb' });
const head = (x, y, str, tone) => text(x, y, str, { size: 18, anchor: 'middle', b: true, fill: C[tone][0] });
const foot = (y, str) => text(500, y, str, { size: 14, anchor: 'middle', italic: true, fill: MUTED });

fig({
  id: 'heart-tube-looping', lesson: 'embryology-12', section: 'The heart tube and its looping', w: 1000, h: 600,
  caption: 'The five regions of the heart tube, and what rightward looping does to them.',
  note: 'Shows: on the left the single heart tube before looping, with blood entering at the bottom and leaving at the top: sinus venosus, primitive atrium, primitive ventricle, bulbus cordis and truncus arteriosus. On the right the same tube after it has bent to the right because it grows faster than the space around it. Look for: the atrium ending up behind and above the ventricle, which is why the venous end of the adult heart is at the back and the right ventricle at the front.',
  body: (w) => {
    let o = title(w, 'The heart tube and its looping');
    o += panel(25, 62, 440, 500) + panel(535, 62, 440, 500) + head(245, 94, 'Straight tube', 'blue') + head(755, 94, 'After looping to the right', 'red');
    const parts = [['truncus arteriosus', 'red', 70], ['bulbus cordis', 'amber', 92], ['primitive ventricle', 'purple', 112], ['primitive atrium', 'blue', 100], ['sinus venosus', 'teal', 80]];
    let y = 130;
    for (const [name, tone, wd] of parts) {
      o += rect(145 - wd / 2, y, wd, 70, { fill: C[tone][1], stroke: C[tone][0], r: 18, sw: 2.5 }) + line(145 + wd / 2, y + 35, 240, y + 35, { stroke: C[tone][0] }) + text(248, y + 40, name, { size: 16 });
      y += 76;
    }
    o += arrow(62, 500, 62, 150) + text(62, 530, 'blood', { size: 14, anchor: 'middle' });
    o += circle(690, 225, 70, { fill: C.blue[1], stroke: C.blue[0], sw: 3 }) + circle(655, 315, 42, { fill: C.teal[1], stroke: C.teal[0], sw: 3 }) + ellipse(760, 395, 105, 80, { fill: C.purple[1], stroke: C.purple[0], sw: 3 }) + ellipse(850, 295, 56, 75, { fill: C.amber[1], stroke: C.amber[0], sw: 3 }) + rect(790, 135, 62, 100, { fill: C.red[1], stroke: C.red[0], r: 24, sw: 3 });
    o += text(690, 222, 'atrium\n(behind, above)', { size: 13, anchor: 'middle', b: true }) + text(655, 320, 'sinus', { size: 13, anchor: 'middle' }) + text(760, 400, 'ventricle', { size: 15, anchor: 'middle', b: true }) + text(850, 295, 'bulbus\ncordis', { size: 13, anchor: 'middle' }) + text(821, 165, 'truncus', { size: 12, anchor: 'middle' });
    o += path('M 915 260 C 960 320 940 440 870 480', { stroke: INK, sw: 3 }) + arrow(885, 472, 852, 486) + text(755, 515, 'the tube bends to the right', { size: 14, anchor: 'middle' });
    o += foot(588, 'The sinus venosus later becomes the smooth-walled part of the right atrium.');
    return o;
  },
});

fig({
  id: 'outflow-and-arches', lesson: 'embryology-12', section: 'The outflow tract, the aortic arches and congenital defects', w: 1000, h: 590,
  caption: 'The spiral septum of the outflow tract, what aortic arches 3, 4 and 6 become, and the defects.',
  note: 'Shows: on the left the outflow tract being split by a spiral aorticopulmonary septum, formed with help from neural crest cells, so that the pulmonary trunk leaves the right ventricle and the aorta leaves the left. In the middle the three aortic arches that matter and their adult vessels. On the right the three defects of this septum. Look for: arch 6 giving the ductus arteriosus, and each defect named with the way the septum went wrong.',
  body: (w) => {
    let o = title(w, 'Outflow tract, aortic arches and defects');
    o += panel(25, 62, 280, 505) + panel(325, 62, 340, 505) + panel(685, 62, 290, 505);
    o += head(165, 94, 'Spiral septum', 'red') + head(495, 94, 'Aortic arches', 'blue') + head(830, 94, 'When it goes wrong', 'amber');
    o += rect(95, 130, 140, 270, { fill: C.red[1], stroke: C.red[0], r: 40, sw: 2.5 }) + path('M 130 395 C 130 320 200 300 200 260 C 200 220 130 200 130 135', { stroke: INK, sw: 6 });
    o += text(195, 165, 'aorta', { size: 14, anchor: 'middle' }) + text(138, 255, 'pulmo-\nnary', { size: 14, anchor: 'middle' }) + text(165, 430, 'neural crest cells help\nto build the septum', { size: 14, anchor: 'middle' }) + text(165, 495, 'aorta from the left ventricle,\npulmonary trunk from the right', { size: 13, anchor: 'middle', fill: MUTED });
    const rows = [['Arch 3', 'common carotid arteries'], ['Arch 4', 'arch of the aorta (left);\nroot of right subclavian'], ['Arch 6', 'pulmonary arteries and\nthe ductus arteriosus']];
    rows.forEach(([a, b], i) => {
      const y = 130 + i * 140;
      o += box(345, y, 90, 80, a, { tone: 'blue', size: 17, b: true }) + arrow(440, y + 40, 468, y + 40) + box(472, y, 178, 80, b, { tone: 'grey', size: 13 });
    });
    const defects = [['Transposition', 'the septum does not spiral:\nthe great arteries swap'], ['Tetralogy of Fallot', 'unequal division: pulmonary\nstenosis, septal defect,\noverriding aorta, thick\nright ventricle'], ['Persistent truncus', 'the septum fails to divide:\none common trunk']];
    let y = 120;
    for (const [a, b] of defects) {
      const hh = b.split('\n').length * 19 + 52;
      o += rect(700, y, 260, hh, { fill: C.amber[1], stroke: C.amber[0] }) + text(830, y + 26, a, { size: 16, anchor: 'middle', b: true }) + text(830, y + 50, b, { size: 13, anchor: 'middle' });
      y += hh + 16;
    }
    return o;
  },
});

fig({
  id: 'fetal-circulation', lesson: 'embryology-12', section: 'The fetal circulation and the changes at birth', w: 1000, h: 640,
  caption: 'The route of blood before birth, the three shunts, and what each fetal vessel leaves behind.',
  note: 'Shows: blood going from the placenta along the umbilical vein, past the liver through the ductus venosus to the right atrium, across the foramen ovale to the left side, with the ductus arteriosus taking pulmonary trunk blood into the aorta, and back to the placenta in two umbilical arteries. The table gives the adult remnant of each. Look for: the three shunts (marked in red) that bypass the liver and the lungs, and that the umbilical vein, not an artery, carries the most oxygenated blood.',
  body: (w) => {
    let o = title(w, 'The fetal circulation');
    o += box(25, 70, 150, 70, 'Placenta', { tone: 'pink', size: 17, b: true });
    o += chain(235, 70, ['ductus venosus\n(past the liver)', 'right atrium', 'left atrium\nand ventricle', 'aorta'], { w: 155, h: 70, gap: 46, tone: 'blue' });
    o += rect(235, 70, 155, 70, { stroke: C.red[0], sw: 4 });
    o += arrow(178, 105, 232, 105) + text(205, 58, 'umbilical vein (about 80% saturated)', { size: 13, anchor: 'middle' });
    o += text(614, 165, 'foramen ovale', { size: 14, anchor: 'middle', b: true, fill: C.red[0] }) + line(592, 140, 636, 140, { stroke: C.red[0], sw: 5 });
    o += box(436, 205, 155, 62, 'right ventricle,\npulmonary trunk', { tone: 'grey', size: 14 }) + arrow(514, 143, 514, 202) + arrow(595, 236, 870, 143, { stroke: C.red[0], sw: 4 }) + text(745, 215, 'ductus arteriosus', { size: 14, anchor: 'middle', b: true, fill: C.red[0] });
    o += path('M 915 143 L 915 300 L 100 300 L 100 146', { stroke: C.purple[0], sw: 3 }) + arrow(100, 170, 100, 143, { stroke: C.purple[0] }) + text(507, 322, 'two umbilical arteries, from the internal iliac arteries, take blood back to the placenta', { size: 14, anchor: 'middle' });
    o += head(500, 372, 'After birth', 'green');
    const rows = [['Fetal structure', 'Adult remnant'], ['Umbilical vein', 'Ligamentum teres of the liver'], ['Ductus venosus', 'Ligamentum venosum'], ['Foramen ovale', 'Fossa ovalis'], ['Ductus arteriosus', 'Ligamentum arteriosum'], ['Umbilical arteries', 'Medial umbilical ligaments']];
    rows.forEach(([a, b], i) => {
      const y = 388 + i * 40;
      const opt = i === 0 ? { tone: 'green', b: true, size: 15, r: 4 } : { tone: 'grey', size: 15, r: 4 };
      o += box(150, y, 340, 36, a, opt) + box(510, y, 340, 36, b, opt);
    });
    return o;
  },
});

fig({
  id: 'body-wall-meckel', lesson: 'embryology-13', section: 'Ventral body wall defects and Meckel’s diverticulum', w: 1000, h: 560,
  caption: 'Omphalocele, gastroschisis and Meckel’s diverticulum side by side.',
  note: 'Shows: three defects of the midline. In omphalocele the bowel stays in the base of the umbilical cord, covered by a sac of amnion, and other anomalies are common. In gastroschisis the bowel comes out beside the cord, usually on the right, with no covering. Meckel’s diverticulum is a pouch of the ileum where the vitelline duct persisted, about 2 feet from the ileocaecal valve, in about 2% of people. Look for: the sac, and where the cord sits.',
  body: (w) => {
    let o = title(w, 'Body wall defects and Meckel’s diverticulum');
    o += panel(25, 62, 300, 480) + panel(350, 62, 300, 480) + panel(675, 62, 300, 480);
    o += head(175, 94, 'Omphalocele', 'purple') + head(500, 94, 'Gastroschisis', 'red') + head(825, 94, 'Meckel’s diverticulum', 'amber');
    const loops = (x, y) => [[-28, -14], [20, -20], [-4, 16], [34, 14], [-36, 22]].map(([dx, dy]) => circle(x + dx, y + dy, 24, { stroke: '#e11d48', sw: 9 })).join('');
    for (const x of [175, 500]) o += ellipse(x, 215, 110, 95, { fill: '#fde6d8', stroke: '#c2846a', sw: 2.5 });
    o += circle(175, 265, 78, { fill: '#f5f3ff', stroke: C.purple[0], sw: 3 }) + loops(175, 265) + path('M 175 343 C 175 370 205 372 205 395', { stroke: C.purple[0], sw: 9 });
    o += circle(478, 240, 9, { fill: C.purple[0] }) + path('M 478 240 C 470 300 440 320 450 380', { stroke: C.purple[0], sw: 9 }) + loops(560, 275);
    o += bullets(48, 430, ['covered by amnion (a sac)', 'at the umbilical ring; the cord\narises from the sac', 'other anomalies common'], { size: 14, gap: 6 });
    o += bullets(373, 430, ['no covering', 'beside the cord, usually\non the right', 'other anomalies uncommon'], { size: 14, gap: 6 });
    o += path('M 700 190 C 760 150 900 160 930 240 C 950 300 880 330 830 345', { stroke: '#e11d48', sw: 34 }) + path('M 852 180 C 850 230 835 260 815 278', { stroke: '#e11d48', sw: 20 }) + rect(793, 345, 50, 50, { fill: '#fecdd3', stroke: '#e11d48' });
    o += text(815, 305, 'diverticulum', { size: 13, anchor: 'middle' }) + text(818, 415, 'caecum', { size: 13, anchor: 'middle' });
    o += bullets(698, 450, ['the persisting vitelline duct', 'about 2 feet from the\nileocaecal valve', 'in about 2% of people'], { size: 14, gap: 5 });
    return o;
  },
});

fig({
  id: 'hirschsprung', lesson: 'embryology-13', section: 'Hirschsprung’s disease and the neural crest', w: 1000, h: 560,
  caption: 'Neural crest cells migrate down the gut; where they stop short, the bowel stays contracted.',
  note: 'Shows: two colons. In the upper one neural crest cells have travelled the whole length of the gut and made ganglion cells (dots) to the anus, reaching the rectum last at about week 7. In the lower one they stopped early: the last segment has no ganglion cells, cannot relax and stays narrow, and the bowel above it swells (megacolon). Look for: the dots ending before the narrow segment, and that the swollen part is the normal bowel, not the diseased one.',
  body: (w) => {
    let o = title(w, 'Hirschsprung’s disease');
    const dots = (x1, x2, y) => { let s = ''; for (let x = x1; x <= x2; x += 38) s += circle(x, y, 7, { fill: C.purple[0] }); return s; };
    o += text(40, 85, 'Normal: the crest cells reach the anus', { size: 17, b: true, fill: C.green[0] });
    o += rect(60, 110, 820, 90, { fill: '#ffe4e6', stroke: '#e11d48', r: 40, sw: 3 }) + dots(90, 850, 155) + arrow(90, 225, 860, 225, { stroke: C.purple[0] }) + text(475, 250, 'migration from the foregut downwards', { size: 14, anchor: 'middle' }) + text(915, 160, 'anus', { size: 14, anchor: 'middle' });
    o += text(40, 300, 'Hirschsprung’s disease: migration stops short', { size: 17, b: true, fill: C.red[0] });
    o += path('M 100 330 C 250 300 500 300 600 370 L 880 370 L 880 405 L 600 405 C 500 475 250 475 100 445 C 60 430 60 345 100 330 Z', { fill: '#ffe4e6', stroke: '#e11d48', sw: 3 }) + dots(110, 560, 388) + text(915, 392, 'anus', { size: 14, anchor: 'middle' });
    o += text(320, 355, 'megacolon (dilated, has ganglia)', { size: 14, anchor: 'middle', b: true }) + text(740, 355, 'no ganglion cells: contracted', { size: 14, anchor: 'middle', b: true, fill: C.red[0] });
    o += box(120, 495, 760, 48, 'The newborn fails to pass meconium in the first 24–48 hours and the abdomen is distended', { tone: 'amber', size: 15 });
    return o;
  },
});

fig({
  id: 'face-and-palate', lesson: 'embryology-14', section: 'The face and palate: clefts', w: 1000, h: 580,
  caption: 'The prominences that make the face, the palatal shelves, and where clefts appear.',
  note: 'Shows: on the left the face around the mouth at weeks 5 to 7: the frontonasal prominence above, the paired maxillary prominences at the sides and the paired mandibular prominences below. On the right the palatal shelves seen from below, meeting in weeks 8 to 12. Look for: the red lines, a cleft lip where the maxillary prominence fails to fuse with the medial nasal prominence, and a cleft palate where the two shelves fail to meet in the midline.',
  body: (w) => {
    let o = title(w, 'The face and palate');
    o += panel(25, 62, 560, 495) + panel(605, 62, 370, 495) + head(305, 94, 'Prominences (weeks 5–7)', 'blue') + head(790, 94, 'Palate (weeks 8–12)', 'purple');
    o += path('M 170 260 C 170 110 440 110 440 260 L 370 260 C 360 215 340 215 335 262 L 275 262 C 270 215 250 215 240 260 Z', { fill: C.blue[1], stroke: C.blue[0], sw: 2.5 });
    o += ellipse(183, 325, 75, 58, { fill: C.green[1], stroke: C.green[0], sw: 2.5 }) + ellipse(427, 325, 75, 58, { fill: C.green[1], stroke: C.green[0], sw: 2.5 });
    o += path('M 150 395 C 210 500 400 500 460 395 C 380 425 230 425 150 395 Z', { fill: C.amber[1], stroke: C.amber[0], sw: 2.5 });
    o += text(305, 165, 'frontonasal\nprominence', { size: 15, anchor: 'middle', b: true }) + text(183, 325, 'maxillary', { size: 15, anchor: 'middle' }) + text(427, 325, 'maxillary', { size: 15, anchor: 'middle' }) + text(305, 455, 'mandibular', { size: 15, anchor: 'middle' });
    o += text(305, 285, 'medial nasal\nprominences', { size: 12, anchor: 'middle' });
    o += line(245, 262, 250, 355, { stroke: C.red[0], sw: 5, dash: '8 5' }) + line(365, 262, 360, 355, { stroke: C.red[0], sw: 5, dash: '8 5' });
    o += text(305, 530, 'cleft lip: on one side or both', { size: 15, anchor: 'middle', b: true, fill: C.red[0] }) + arrow(250, 510, 250, 362, { stroke: C.red[0] });
    o += path('M 660 360 C 650 120 930 120 920 360', { fill: '#fff1f2', stroke: '#be123c', sw: 14 });
    o += path('M 672 355 C 672 215 730 180 772 215 L 772 355 Z', { fill: C.purple[1], stroke: C.purple[0], sw: 2.5 }) + path('M 908 355 C 908 215 850 180 808 215 L 808 355 Z', { fill: C.purple[1], stroke: C.purple[0], sw: 2.5 });
    o += text(720, 300, 'palatal\nshelf', { size: 13, anchor: 'middle' }) + text(860, 300, 'palatal\nshelf', { size: 13, anchor: 'middle' }) + line(790, 215, 790, 355, { stroke: C.red[0], sw: 5, dash: '8 5' });
    o += text(790, 400, 'cleft palate: an opening\nbetween mouth and nose', { size: 15, anchor: 'middle', b: true, fill: C.red[0] }) + text(790, 465, 'problems with sucking and\nfeeding, speech and the ears', { size: 14, anchor: 'middle' });
    return o;
  },
});

fig({
  id: 'diaphragm-parts', lesson: 'embryology-14', section: 'The diaphragm', w: 1000, h: 580,
  caption: 'The four embryonic parts of the diaphragm and the usual site of a congenital hernia.',
  note: 'Shows: the diaphragm seen as a cross-section, coloured by origin: the septum transversum in front gives the central tendon, the two pleuroperitoneal membranes close the canals behind it in about week 8, the mesentery of the oesophagus gives the crura, and muscle grows in from the body wall all round. Look for: the gap on the left, back and side, where a membrane fails to close and bowel passes into the chest and compresses the lung (lung hypoplasia).',
  body: (w) => {
    let o = title(w, 'Where the diaphragm comes from');
    o += ellipse(370, 305, 300, 215, { fill: C.grey[1], stroke: C.grey[0], sw: 3 });
    o += ellipse(370, 305, 255, 175, { fill: '#ffffff', stroke: C.grey[0], sw: 1.5 });
    o += path('M 150 260 C 170 130 570 130 590 260 C 500 300 240 300 150 260 Z', { fill: C.blue[1], stroke: C.blue[0], sw: 2.5 });
    o += path('M 150 265 C 220 295 300 305 320 310 L 320 450 C 220 440 150 370 150 265 Z', { fill: C.green[1], stroke: C.green[0], sw: 2.5 });
    o += path('M 590 265 C 520 295 440 305 420 310 L 420 450 C 520 440 590 370 590 265 Z', { fill: C.green[1], stroke: C.green[0], sw: 2.5 });
    o += path('M 320 310 L 420 310 L 420 450 C 390 455 350 455 320 450 Z', { fill: C.amber[1], stroke: C.amber[0], sw: 2.5 });
    o += circle(370, 350, 24, { fill: '#ffffff', stroke: C.amber[0], sw: 3 }) + text(370, 355, 'oes.', { size: 12, anchor: 'middle' }) + circle(370, 415, 18, { fill: '#ffffff', stroke: C.red[0], sw: 3 }) + text(370, 420, 'Ao', { size: 12, anchor: 'middle' });
    o += circle(510, 385, 38, { fill: '#ffffff', stroke: C.red[0], sw: 4, dash: '8 5' });
    o += text(370, 215, 'septum transversum', { size: 17, anchor: 'middle', b: true }) + text(230, 350, 'pleuro-\nperitoneal\nmembrane', { size: 13, anchor: 'middle' });
    o += text(370, 70, 'front', { size: 14, anchor: 'middle', fill: MUTED }) + text(370, 545, 'back', { size: 14, anchor: 'middle', fill: MUTED }) + text(40, 312, 'right', { size: 14, fill: MUTED }) + text(700, 312, 'left', { size: 14, anchor: 'end', fill: MUTED });
    const key = [['blue', 'Septum transversum', 'the central tendon;\nphrenic nerve C3–5'], ['green', 'Pleuroperitoneal membranes', 'close the canals, about week 8'], ['amber', 'Mesentery of the oesophagus', 'forms the crura'], ['grey', 'Body wall', 'muscle grows in all round'], ['red', 'Hernia (usually left, posterolateral)', 'bowel in the chest;\nthe lung stays small']];
    let y = 85;
    for (const [tone, a, b] of key) {
      o += rect(715, y, 18, 18, { fill: C[tone][1], stroke: C[tone][0], r: 4 }) + text(743, y + 14, a, { size: 13, b: true }) + text(743, y + 34, b, { size: 13 });
      y += 88;
    }
    return o;
  },
});

fig({
  id: 'sexual-differentiation', lesson: 'embryology-15', section: 'Sexual differentiation', w: 1000, h: 600,
  caption: 'From the indifferent stage: the SRY pathway to the male, and the default female pathway.',
  note: 'Shows: both sexes start alike until week 7, with indifferent gonads, mesonephric (Wolffian) ducts and paramesonephric (Müllerian) ducts. With SRY the gonad becomes a testis: Sertoli cells make anti-Müllerian hormone, so the paramesonephric ducts regress; Leydig cells make testosterone, so the mesonephric ducts persist; dihydrotestosterone forms the male external genitalia. Without these signals the female pattern develops. Look for: which cell makes which signal, and what each signal does.',
  body: (w) => {
    let o = title(w, 'Sexual differentiation');
    o += box(200, 58, 600, 66, 'Until week 7: indifferent gonad + mesonephric (Wolffian) ducts\n+ paramesonephric (Müllerian) ducts', { tone: 'grey', size: 15, b: true });
    o += arrow(330, 126, 250, 165) + arrow(670, 126, 750, 165) + text(255, 143, 'SRY on the Y', { size: 14, anchor: 'end', b: true, fill: C.blue[0] }) + text(745, 143, 'no SRY', { size: 14, b: true, fill: C.pink[0] });
    o += box(40, 170, 420, 56, 'Testis', { tone: 'blue', size: 19, b: true }) + box(540, 170, 420, 56, 'Ovary', { tone: 'pink', size: 19, b: true });
    const male = [['Sertoli cells: anti-Müllerian hormone', 'paramesonephric ducts regress'], ['Leydig cells: testosterone', 'mesonephric ducts persist'], ['Dihydrotestosterone (skin and genital tissue)', 'male external genitalia']];
    male.forEach(([a, b], i) => (o += arrow(250, 232 + i * 100, 250, 252 + i * 100) + box(40, 256 + i * 100, 420, 70, `${a}\n→ ${b}`, { tone: 'blue', size: 15 })));
    const female = [['No anti-Müllerian hormone', 'paramesonephric ducts persist'], ['No testosterone', 'mesonephric ducts regress'], ['No dihydrotestosterone', 'female external genitalia']];
    female.forEach(([a, b], i) => (o += arrow(750, 232 + i * 100, 750, 252 + i * 100) + box(540, 256 + i * 100, 420, 70, `${a}\n→ ${b}`, { tone: 'pink', size: 15 })));
    o += foot(580, 'Female development is the default: it happens without these signals.');
    return o;
  },
});

fig({
  id: 'crest-and-vesicles', lesson: 'embryology-15', section: 'The neural crest and the brain vesicles', w: 1000, h: 590,
  caption: 'What the neural crest gives, and what the three brain vesicles become.',
  note: 'Shows: on the left the neural folds closing into the neural tube, with crest cells leaving its edges to become sensory and autonomic ganglia, Schwann cells, the adrenal medulla, melanocytes, parts of the aorticopulmonary septum and much of the facial skeleton. On the right the three vesicles at the top of the tube and their adult parts. Look for: ependymal cells, which come from the tube itself and not from the crest.',
  body: (w) => {
    let o = title(w, 'Neural crest and brain vesicles');
    o += panel(25, 62, 470, 505) + panel(505, 62, 470, 505) + head(260, 94, 'Neural crest', 'purple') + head(740, 94, 'Brain vesicles', 'teal');
    o += circle(120, 210, 55, { fill: C.teal[1], stroke: C.teal[0], sw: 4 }) + circle(120, 210, 22, { fill: '#ffffff', stroke: C.teal[0] });
    for (const [x, y] of [[82, 148], [102, 135], [140, 135], [160, 148]]) o += circle(x, y, 10, { fill: C.purple[1], stroke: C.purple[0] });
    o += text(120, 295, 'neural tube\n(ependymal cells\ncome from here)', { size: 13, anchor: 'middle' }) + text(120, 115, 'crest cells', { size: 13, anchor: 'middle', fill: C.purple[0], b: true }) + arrow(178, 150, 222, 165, { stroke: C.purple[0] });
    const gives = ['sensory (dorsal root) ganglia', 'sympathetic and\nparasympathetic ganglia', 'adrenal medulla', 'Schwann cells', 'melanocytes', 'aorticopulmonary septum', 'much of the skeleton and\nconnective tissue of face\nand neck'];
    o += bullets(235, 150, gives, { size: 15, gap: 16 });
    const rows = [['Forebrain\n(prosencephalon)', 'cerebrum and\ndiencephalon', 46], ['Midbrain\n(mesencephalon)', 'midbrain', 32], ['Hindbrain\n(rhombencephalon)', 'pons, cerebellum\nand medulla', 38]];
    let y = 180;
    rows.forEach(([a, b, r], i) => {
      o += circle(570, y, r, { fill: C.teal[1], stroke: C.teal[0], sw: 3 }) + text(630, y - 4, a, { size: 14, b: true }) + arrow(776, y, 806, y) + text(814, y - 4, b, { size: 14 });
      if (i < 2) o += line(570, y + r, 570, y + 120 - rows[i + 1][2], { stroke: C.teal[0], sw: 10 });
      y += 120;
    });
    o += line(570, 458, 570, 540, { stroke: C.teal[0], sw: 14 }) + text(590, 520, 'spinal cord end of the tube', { size: 13, fill: MUTED });
    return o;
  },
});
