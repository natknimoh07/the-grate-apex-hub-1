// Run after `npm install` (package.json "postinstall"), on this computer and on Vercel.
// Adds one line to Expo's web bundler so the big shared script is split into files that
// keep their names between updates (scripts/split-common-chunk.cjs explains why).
//
// If Expo is upgraded and the line it hooks into has changed, this prints a warning and the
// app is built the old way (one big shared script): it still works, updates are just bigger.
// tests/split-chunks.test.mjs fails in that case, so it is noticed.
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const MARK = '/* GRATEAPEX_SPLIT_COMMON v2 */';
const OLD_HOOK_LINE = /^.*GRATEAPEX_SPLIT_COMMON(?! v2).*\n/m;
const ANCHOR = '        deduplicateAgainstKnownChunks(chunks, entryChunk, commonChunk);\n';
const HOOK =
  `        ${MARK} { const split = require(require('path').join(options.projectRoot, 'scripts/split-common-chunk.cjs')).splitCommonChunk; const parts = [...(commonChunk ? split(commonChunk, Chunk, graph, options) : []), ...split(entryChunk, Chunk, graph, options, { librariesOnly: true, prefix: 'e-' })]; for (const part of parts) { entryChunk.requiredChunks.add(part); chunks.add(part); } }\n`;

let file;
try {
  file = require.resolve('@expo/metro-config/build/serializer/serializeChunks.js');
} catch {
  console.log('patch-expo-chunks: @expo/metro-config is not installed yet; skipped.');
  process.exit(0);
}

const source = fs.readFileSync(file, 'utf8').replace(OLD_HOOK_LINE, '');
if (source.includes(MARK)) {
  console.log('patch-expo-chunks: already applied.');
} else if (!source.includes(ANCHOR)) {
  console.warn(`patch-expo-chunks: WARNING could not find where to add the split in ${file}.\n` +
    'Expo has probably changed this file; the app will be built as one big shared script.\n' +
    'Update ANCHOR in scripts/patch-expo-chunks.mjs to split it again.');
} else {
  fs.writeFileSync(file, source.replace(ANCHOR, ANCHOR + HOOK));
  console.log('patch-expo-chunks: split of the shared script added.');
}
