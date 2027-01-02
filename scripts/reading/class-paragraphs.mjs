// Easy-reading text for the longer paragraphs of an HB1 or HB3 course (src/data/easy-reading/class-lessons.ts).
//   node --import ./tests/register.mjs scripts/reading/class-paragraphs.mjs <course> list <file>   the paragraphs still without one, numbered
//   node --import ./tests/register.mjs scripts/reading/class-paragraphs.mjs <course> add <file>    puts written ones in: "@<lesson id> <key>" lines,
//                                                                                                 each followed by its text
// `add` lists what a new text does not say that the paragraph does (every number, every longer word), and what is wrong with it.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');
const { paragraphKey, sentencesOf } = await import('@/data/easy-reading/class-lessons');
const { marksProblems } = await import('@/data/lesson-marks');

const [course, action, file] = process.argv.slice(2);
const out = `src/data/easy-reading/classes/${course}.ts`;
const { paragraphs } = existsSync(out) ? await import(`@/data/easy-reading/classes/${course}`) : { paragraphs: {} };
const bare = (text) => text.replace(/<[^>]+>/g, '');
const marks = (text) => text.replace(/<\/?b>/g, '**').replace(/<\/?i>/g, '*').replace(/<\/?mark>/g, '==');

/** Paragraphs over 220 letters, and single long sentences: the rest is set out on its own. */
const found = new Map();
const walk = (id, blocks) => {
  for (const block of blocks) {
    if (block.k === 'p') {
      const size = bare(block.x).length;
      if (size > 220 || (size > 170 && sentencesOf(block.x).length < 2)) found.set(`${id} ${paragraphKey(block.x)}`, block.x);
    }
    if (block.blocks) walk(id, block.blocks);
    if (block.k === 'cards') for (const item of block.items) walk(id, item.blocks);
  }
};
for (const lesson of HB1_LOCAL_LESSONS) if (lesson.id.split('-')[0] === course) for (const section of lesson.sections) walk(lesson.id, section.blocks);

if (action === 'list') {
  const missing = [...found].filter(([name]) => { const [id, key] = name.split(' '); return !paragraphs[id]?.[key]; });
  writeFileSync(file, missing.map(([name, text]) => `@${name}\n${marks(text)}`).join('\n'));
  console.log(`${missing.length} of ${found.size} paragraphs without an easy-reading text`);
} else {
  const plain = (text) => bare(text).toLowerCase().replace(/&[a-z]+;/g, ' ').replace(/[*=#|>@!?:“”"]/g, ' ').replace(/[–—−]/g, '-').replace(/’/g, "'");
  const stem = (word) => word.replace(/(?:ies|ied)$/, 'y').replace(/(?:ations?|ing|ions?|ed|es|ly|s|e)$/, '').slice(0, 6);
  const words = (text) => plain(text).split(/[^a-z0-9α-ω.%+]+/).map((word) => word.replace(/^\.|\.$/g, '')).filter(Boolean);
  const texts = new Map();
  let name = '';
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (/^@\S+-\S+ \w+$/.test(line)) { name = line.slice(1); texts.set(name, []); } else if (line.trim()) texts.get(name).push(line.trim());
  }
  for (const [at, lines] of texts) {
    const [id, key] = at.split(' ');
    const old = found.get(at);
    const text = lines.join('\n');
    if (!old) { console.log(`${at}: no such paragraph`); continue; }
    const have = new Set(words(text).map(stem));
    const flat = plain(text);
    const lost = [...new Set(words(old))].filter((word) => (/\d/.test(word) ? !flat.includes(word) : word.length >= 7 && !have.has(stem(word))));
    if (lost.length > 0) console.log(`${at}: ${lost.join(', ')}`);
    for (const problem of marksProblems(text)) console.log(`${at}: ${problem}`);
    if (/;/.test(text.replace(/&[a-z]+;/g, '')) && !/semicolon/i.test(old)) console.log(`${at}: a semicolon`);
    (paragraphs[id] ??= {})[key] = text;
  }
  // Only texts whose paragraph is still there.
  const kept = {};
  for (const [id, byKey] of Object.entries(paragraphs)) for (const [key, text] of Object.entries(byKey)) if (found.has(`${id} ${key}`)) (kept[id] ??= {})[key] = text;
  writeFileSync(out, `// Easy reading for the longer paragraphs of this course's lessons: lesson id → the paragraph's key → its text.\n// Made with scripts/reading/class-paragraphs.mjs. Line syntax: data/lesson-marks.ts.\nimport type { EasyParagraphs } from '@/data/easy-reading/class-lessons';\n\nexport const paragraphs: EasyParagraphs = ${JSON.stringify(kept, null, 2)};\n`);
  console.log(`${Object.values(kept).reduce((sum, byKey) => sum + Object.keys(byKey).length, 0)} of ${found.size} written`);
}
