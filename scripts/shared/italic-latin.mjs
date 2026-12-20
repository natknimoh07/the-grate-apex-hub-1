// Italics for scientific names and Latin phrases (genus + species, "in vivo"…), in HB1 lessons (<i>…</i>)
// and HB2 teaching text (*…*). Owner, 2026-12-20: "bold, italics, paragraphs, numberings and bullets".
// node scripts/shared/italic-latin.mjs [--apply] [--list]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const apply = process.argv.includes('--apply');
const list = process.argv.includes('--list');

const GENERA = 'Anopheles Aedes Culex Mansonia Glossina Phlebotomus Lutzomyia Cimex Sarcoptes Plasmodium Leishmania Trypanosoma Drosophila Chrysops Culicoides Ornithodoros Argas Ixodes Rhodnius Triatoma Pulex Cordylobia Dermatobia Wohlfahrtia Chrysomya Oestrus Hypoderma Calliphora Lucilia Musca Sarcophaga Pediculus Pthirus Phthirus Tunga Simulium Onchocerca Wuchereria Brugia Mansonella Dracunculus Escherichia Salmonella Streptococcus Staphylococcus Vibrio Shigella Treponema Candida Bacillus Borrelia Rickettsia Coxiella Helicobacter Haemophilus Thermus Clostridium Mycobacterium Neisseria Klebsiella Giardia Entamoeba Balantidium Enterobius Trichuris Schistosoma Rhipicephalus Periplaneta Blattella Blatta Boophilus Hyalomma Amblyomma Otobius Anaplasma Francisella Babesia Bartonella Fannia Stomoxys Auchmeromyia Xenopsylla Ctenocephalides Echidnophaga Spilopsyllus Penicillium Phaseolus Colchicum Agrobacterium Saccharomyces Lactobacillus Chlamydia Moniliformis Cytauxzoon Strongyloides Ascaris Taenia Toxoplasma Cryptosporidium'.split(' ');
const EPITHETS = 'aquaticus influenzae thuringiensis sphaericus duttoni burgdorferi humanus sanguineus burnetii australasiae germanica orientalis aureus histolytica coli hominis falciparum pylori haematobium botulinum tetani infestans bancrofti malayi pubis prowazekii africae bacilliformis scabiei brucei perstans ricinus annulatus marginatum truncatum phagocytophilum tularensis microti felis variegatum megnini pneumoniae intestinalis vermicularis trichiura moniliformis domestica scalaris senegalensis sericata calcitrans barbata penetrans canis cheopis gallacea cuniculi damnosum volvulus glaucum vulgaris autumnale tumefaciens tuberculosis leprae recurrentis gambiae funestus arabiensis quinquefasciatus aegypti albopictus simpsoni africanus braziliensis tropica mexicana donovani congolense grahamii elegans vivax ovale malariae knowlesi timori uniformis africana quintana aethiopica infantum fusca palpalis morsitans simiae milnei streptocerca andersoni rufipes evertsi americana luteola cuprina croceipalpis vicina melanogaster pombe sapiens loa'.split(' ');
const NOT_ABBR = new Set(['coli', 'felis', 'canis', 'pubis', 'vulgaris', 'loa', 'sapiens']);
const LATIN = ['in vitro', 'in vivo', 'in situ', 'ex vivo', 'de novo', 'in utero', 'et al.', 'per se'];

const genus = GENERA.join('|');
const epi = EPITHETS.join('|');
// 1. "Genus epithet" or "Genus sp./spp."   2. a lone genus   3. "G. epithet" (initial + a known epithet)   4. Latin phrases
const RE = new RegExp(String.raw`\b(?:(?:${genus}) (?:${epi}|spp?\.)|(?:${genus})|(?:Ae|Cx|[A-Z])\. (?:${EPITHETS.filter((e) => !NOT_ABBR.has(e)).join('|')})|E\. coli|${LATIN.map((l) => l.replace('.', '\\.')).join('|')})(?![A-Za-z])`, 'g');

/** Wrap each match in `open`/`close` unless it is inside a tag, already italic or next to bold marks. */
export function italicise(text, mode) {
  const open = mode === 'html' ? '<i>' : '*';
  const close = mode === 'html' ? '</i>' : '*';
  let n = 0;
  const out = text.replace(RE, (hit, offset, whole) => {
    const before = whole.slice(0, offset);
    if (mode === 'html') {
      const lt = before.lastIndexOf('<');
      if (lt > before.lastIndexOf('>')) return hit; // inside a tag
      if ((before.match(/<i>/g) || []).length > (before.match(/<\/i>/g) || []).length) return hit;
      if (/<(term|frac)\b[^>]*>[^<]*$/.test(before)) return hit;
    } else {
      if (/[*=]$/.test(before) || /^[*]/.test(whole.slice(offset + hit.length))) return hit;
      if ((before.match(/(?<!\*)\*(?!\*)/g) || []).length % 2 === 1) return hit;
    }
    n += 1;
    return open + hit + close;
  });
  return [out, n];
}

const MAIN = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
const SKIP_KEYS = /(?:title|kicker|cap|note|credit|url|src|alt|id|k|tone|quizName|summary|source|lecture|section|label|name2|tag|n|l|w|h|side|num|lic|real):\s*$/;
let total = 0;
const samples = [];

function processFile(file, mode, region) {
  let text = fs.readFileSync(file, 'utf8');
  const crlf = text.includes('\r\n');
  if (crlf) text = text.replace(/\r\n/g, '\n');
  const from = region ? text.indexOf('sections') : 0;
  const to = region ? text.indexOf('\n  quiz:') : text.length;
  if (region && (from < 0 || to < 0)) return;
  const body = text.slice(from, to);
  let fileN = 0;
  const out = body.replace(/'((?:[^'\\\n]|\\.)*)'/g, (all, inner, offset) => {
    if (inner.length < 8) return all;
    const lead = body.slice(Math.max(0, offset - 24), offset);
    if (SKIP_KEYS.test(lead)) return all;
    const [res, n] = italicise(inner, mode);
    if (!n) return all;
    fileN += n;
    if (list && samples.length < 400) samples.push(`${path.basename(file)}: ${(res.match(mode === 'html' ? /<i>[^<]*<\/i>/g : /(?<!\*)\*[^*]+\*(?!\*)/g) || []).slice(0, 4).join(' · ')}`);
    return `'${res}'`;
  });
  total += fileN;
  if (apply && fileN) {
    let result = text.slice(0, from) + out + text.slice(to);
    if (crlf) result = result.replace(/\n/g, '\r\n');
    fs.writeFileSync(file, result);
  }
}

if (MAIN) {
  const HB1 = 'src/data/hb1-lessons';
  const SKIP = /^(abbreviations|fractions|index|pictures|practice-ids|bmc-figures|bmc-pictures)\.ts$/;
  for (const f of fs.readdirSync(HB1).sort()) if (f.endsWith('.ts') && !SKIP.test(f) && !/^anatomy-(atlas|reading)/.test(f)) processFile(path.join(HB1, f), 'html', true);
  const T = 'src/data/teaching';
  for (const f of fs.readdirSync(T).sort()) if (f.endsWith('.ts') && f !== 'types.ts' && f !== 'organology.ts') processFile(path.join(T, f), 'marks', false);
  if (list) console.log(samples.join('\n'));
  console.log(JSON.stringify({ italics: total }));
}
