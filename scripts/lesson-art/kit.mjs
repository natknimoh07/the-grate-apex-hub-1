// The drawing kit of the lesson pictures (owner, 2026-12-23: "custom drawings"). Every picture is a
// 96 x 96 tile on its course's colour, lit from the top left, with one subject that still reads at 48 px.
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
export const light = (c, t = 0.45) => mix(c, '#ffffff', t);
export const dark = (c, t = 0.35) => mix(c, '#0a1030', t);

export const GROUND = {
  bmc: ['#5b8c2a', '#1f4a1c'], algebra: ['#6a6cf0', '#312e91'], anatomy: ['#3f6fd8', '#14235c'],
  behavioural: ['#a35be8', '#4c1d95'], biochemistry: ['#17a57c', '#064e46'], compapp: ['#1f9fdc', '#0b4371'],
  entomology: ['#eda52f', '#9a4c0b'], medgen: ['#e0559b', '#741345'], physiology: ['#ee5a6f', '#7f1530'],
  biolchem: ['#1bb3a3', '#0c4f55'], cellstruct: ['#13aecb', '#0b4a63'], commskills: ['#f58338', '#94320c'],
  stats: ['#8f68ee', '#43209a'],
  hb3path1: ['#be123c', '#5f0f2a'], hb3path2: ['#c2410c', '#5c1d08'], hb3haem: ['#dc2626', '#5f0a0a'], hb3micro: ['#0f9f6e', '#064e3b'],
  hb3paravir: ['#0891b2', '#0b3f56'], hb3comm1: ['#4f7cd6', '#1c2f6b'], hb3comm2: ['#3b82a0', '#123c4d'], hb3beh1: ['#a35be8', '#4c1d95'],
  hb3beh2: ['#c04ac0', '#5b1560'], hb3pharm1: ['#d99a1c', '#7a4a08'], hb3pharm2: ['#b9891f', '#5e3f08'],
};

export function picture(ground, draw) {
  const defs = [];
  const add = (make) => { const id = `d${defs.length}`; defs.push(make(id)); return id; };
  const stops = (list) => list.map((c, i) => { const [col, op] = Array.isArray(c) ? c : [c, 1]; return `<stop offset="${(i / (list.length - 1)).toFixed(2)}" stop-color="${col}"${op < 1 ? ` stop-opacity="${op}"` : ''}/>`; }).join('');
  const k = {
    /** Top-to-bottom gradient ('h': left to right, 'd': diagonal). */
    lin: (list, way = 'v') => `url(#${add((id) => `<linearGradient id="${id}" x1="0" y1="0" x2="${way === 'v' ? 0 : 1}" y2="${way === 'h' ? 0 : 1}">${stops(list)}</linearGradient>`)})`,
    rad: (list, cx = 0.35, cy = 0.3, r = 0.8) => `url(#${add((id) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(list)}</radialGradient>`)})`,
    lit: (c) => k.rad([light(c, 0.6), c, dark(c, 0.4)]),
    path: (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`,
    line: (d, color, w = 2, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" ${/linecap/.test(more) ? '' : 'stroke-linecap="round" '}stroke-linejoin="round" ${more}/>`,
    oval: (x, y, rx, ry, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`,
    box: (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`,
    ball: (x, y, r, c) => k.oval(x, y, r, r, k.lit(c)) + k.oval(x - r * 0.34, y - r * 0.42, r * 0.26, r * 0.17, '#fff', `opacity=".75" transform="rotate(-35 ${x - r * 0.34} ${y - r * 0.42})"`),
    bond: (x1, y1, x2, y2, w = 5) => k.line(`M${x1} ${y1}L${x2} ${y2}`, '#8d9bb8', w) + k.line(`M${x1} ${y1}L${x2} ${y2}`, '#eef2fb', w * 0.5),
    /** A round tube: dark edge, body, shine. */
    tube: (d, c, w) => k.line(d, dark(c, 0.45), w) + k.line(d, c, w - 2) + k.line(d, light(c, 0.6), w * 0.22, `transform="translate(${-w * 0.13} ${-w * 0.13})" opacity=".85"`),
    text: (x, y, s, size, fill = '#fff', more = '') => `<text x="${x}" y="${y}" font-family="IBM Plex Sans,Segoe UI,Arial,sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${fill}" ${more}>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`,
    raise: (body) => { const id = add((i) => `<filter id="${i}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#050a20" flood-opacity=".38"/></filter>`); return `<g filter="url(#${id})">${body}</g>`; },
    glow: (x, y, r, c, o = 0.6) => k.oval(x, y, r, r, k.rad([[c, o], [c, 0]], 0.5, 0.5, 0.5)),
    clip: (shape, body) => { const id = add((i) => `<clipPath id="${i}">${shape}</clipPath>`); return `<g clip-path="url(#${id})">${body}</g>`; },
  };
  const [a, b] = GROUND[ground];
  const back = k.box(0, 0, 96, 96, 0, k.lin([a, b], 'd')) + k.glow(26, 16, 56, '#ffffff', 0.26);
  const body = draw(k);
  // An attribute written twice makes the whole file unreadable to a browser.
  for (const tag of (defs.join('') + back + body).match(/<[a-zA-Z][^>]*>/g)) {
    const names = [...tag.matchAll(/\s([\w-]+)="/g)].map((m) => m[1]);
    if (new Set(names).size !== names.length || /NaN|undefined/.test(tag)) throw new Error(`Broken tag: ${tag}`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs>${defs.join('')}</defs>${back}${body}</svg>\n`;
}
