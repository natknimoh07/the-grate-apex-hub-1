// The last short lines of the HB1 anatomy atlas lessons without bold (owner, 2026-12-20): a hand-picked key term in
// each line, and the topic of the di Fiore atlas chapter in each "Atlas: compare …" line. Only <b> tags are added.
//   node scripts/hb1-review/bold-atlas-rest.mjs [--apply] [--list]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/data/hb1-lessons';
const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');
// [start of the paragraph's text, the words to bold]
const PICKS = [
  ['Ischiocavernosus, bulbospongiosus, transverse perineal', 'Ischiocavernosus'],
  ['Annular, septate, cribriform and parous introitus.', 'introitus'],
  ['Upper and lower, inner and outer quadrants', 'quadrants'],
  ['The panel’s micrograph shows a duct lined by two rows of cuboidal cells.', 'cuboidal cells'],
  ['Many layers of rounded cells with large surface cells.', 'rounded cells'],
  ['Columnar cells and goblet cells line each villus.', 'Columnar cells'],
  ['Pale mucous columnar cells line the surface and pits.', 'mucous columnar cells'],
  ['Columnar cells, goblet cells, a lacteal (L)', 'Columnar cells'],
  ['Magenta goblet cells among columnar cells', 'goblet cells'],
  ['Goblet cells (arrow) and columnar cells cover the villus.', 'Goblet cells'],
  ['From the secretory end outward: mucous acinus', 'mucous acinus'],
  ['Duct profiles with tall lining', 'Duct profiles'],
  ['Duct profiles with tall cells', 'Duct profiles'],
  ['Several lobules, each with plates radiating from a central vein', 'central vein'],
  ['Lobules, an interlobular duct and pale islets.', 'islets'],
  ['Look at both pictures, find the deciding feature', 'deciding feature'],
];
const totals = { picks: 0, chapters: 0 };
for (const f of fs.readdirSync(DIR).filter((n) => /^anatomy-.*\.ts$/.test(n)).sort()) {
  const file = path.join(DIR, f);
  const orig = fs.readFileSync(file, 'utf8');
  const crlf = orig.includes('\r\n');
  let text = orig.replace(/\r\n/g, '\n');
  const before = text;
  const re = /(\{ ?(?:"k": "p"|k: 'p'), (?:lede: 1, |"lede": 1, )?"?x"?: )(['"])((?:\\.|(?!\2)[^\\])*)\2/g;
  text = text.replace(re, (all, pre, q, body) => {
    if (/<b>/.test(body)) return all;
    let r = body;
    // the Atlas line: bold the topic in the brackets after the chapter
    const ch = /^(<i>Atlas:<\/i> compare di Fiore’s Atlas of Histology \(Eroschenko\), (?:Chapter \d+(?:, Section \d+)?|Part [IVX]+) \()([^)]+)(\)\.?)$/.exec(body);
    if (ch) { r = `${ch[1]}<b>${ch[2]}</b>${ch[3]}`; totals.chapters++; }
    else {
      const vis = body.replace(/^<mark>/, '');
      for (const [start, term] of PICKS) {
        if (!vis.startsWith(start)) continue;
        const at = body.indexOf(term);
        if (at < 0) break;
        r = body.slice(0, at) + `<b>${term}</b>` + body.slice(at + term.length);
        totals.picks++;
        break;
      }
    }
    if (r === body) return all;
    if (list) console.log(`${f}: ${r.replace(/<(?!\/?b>)[^>]+>/g, '').slice(0, 140)}`);
    return pre + q + r + q;
  });
  if (apply && text !== before) fs.writeFileSync(file, crlf ? text.replace(/\n/g, '\r\n') : text);
}
console.log(JSON.stringify(totals));
