// Splits the app's big shared script (__common, ~12 MB) into smaller scripts that each
// keep the same file name until their own code changes (owner, 2026-12-06: "after an
// update the whole app should not download again").
//
// Before: one deploy that changed one lesson renamed the whole __common file, so every
// learner downloaded all ~3.2 MB again. Now the libraries (React, Firebase…) and each
// topic's content are separate files. A deploy only renames the files whose code changed;
// the browser and the service worker (public/sw.js) keep the others.
//
// Two pieces make this work:
// - metro.config.js gives every module an id made from its file path, so adding a file
//   does not renumber every other module (and change every file).
// - scripts/patch-expo-chunks.mjs (run after npm install) makes Expo call this file
//   while it builds the web app.
//
// All the new scripts are ordinary <script defer> tags in each page, loaded before the
// entry script, exactly like __common. Nothing in the app needs to change.

const path = require('path');

// A group smaller than this stays in __common: hundreds of tiny files would cost more
// in requests than they save.
const MIN_GROUP_BYTES = 40 * 1024;

// Content folders whose files are named after a topic (teaching/<topic>.ts and so on).
const TOPIC_FILE_DIRS = [
  'question-why',
  'teaching',
  'textbook-notes',
  'textbook-refs',
  'key-words',
  'anatomy-drills',
  'figures/pictures',
  'figures/shapes',
  'figures/tips',
  'figures',
];

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

/** Which separate script a module goes to, or null to stay in __common. `rel` uses forward slashes. */
function bucketOf(rel) {
  if (/(^|\/)node_modules\//.test(rel)) {
    const inside = rel.split('node_modules/').pop();
    const parts = inside.split('/');
    const pkg = parts[0].startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
    if (pkg === 'firebase' || pkg.startsWith('@firebase/')) return 'vendor-firebase';
    if (pkg === 'react' || pkg === 'react-dom' || pkg === 'scheduler') return 'vendor-react';
    if (pkg === 'react-native-web') return 'vendor-rnw';
    return 'vendor';
  }
  const topic = rel.match(/^src\/data\/topics\/([^/]+)\//);
  if (topic) return `c-${slug(topic[1])}`;
  for (const dir of TOPIC_FILE_DIRS) {
    const file = rel.match(new RegExp(`^src/data/${dir}/([^/]+?)\\.(?:ts|tsx|js|json)$`));
    if (file) return `c-${slug(file[1])}`;
  }
  if (rel.startsWith('src/data/simulations/')) return 'c-simulations';
  return null;
}

function codeSize(module) {
  let size = 0;
  for (const output of module.output ?? []) size += output?.data?.code?.length ?? 0;
  return size;
}

/**
 * Moves groups of modules out of Expo's common chunk into their own chunks and returns
 * them. With `librariesOnly`, used on the entry script: only the libraries move (the entry
 * script also lists every page's file name, so it changes with almost every update). `Chunk` is Expo's chunk class (@expo/metro-config/build/serializer/serializeChunks.js).
 */
function splitCommonChunk(common, Chunk, graph, options, { librariesOnly = false, prefix = '' } = {}) {
  const root = options.projectRoot;
  const groups = new Map();
  for (const module of common.deps) {
    // A chunk's own entry modules (the entry script's start-up module) never move.
    if (common.entries instanceof Set && common.entries.has(module) && librariesOnly) continue;
    const rel = path.relative(root, module.path).split(path.sep).join('/');
    const key = bucketOf(rel);
    if (!key || (librariesOnly && !key.startsWith('vendor'))) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(module);
  }
  const parts = [];
  for (const key of [...groups.keys()].sort()) {
    const modules = groups.get(key);
    if (modules.reduce((sum, module) => sum + codeSize(module), 0) < MIN_GROUP_BYTES) continue;
    for (const module of modules) {
      common.deps.delete(module);
      if (common.entries instanceof Set && !librariesOnly) common.entries.delete(module);
    }
    // Not async and a "vendor" chunk like __common: loaded up front, never run on its own.
    parts.push(new Chunk(`/__${prefix}${key}.js`, new Set(modules), graph, options, false, true));
  }
  return parts;
}

/** A module id made from the file path, so it is the same in every build. */
function createStablePathIdFactory(projectRoot) {
  return () => {
    const byPath = new Map();
    const used = new Set();
    return (modulePath) => {
      const known = byPath.get(modulePath);
      if (known !== undefined) return known;
      const rel = modulePath == null ? 'MODULE_NOT_FOUND' : path.isAbsolute(modulePath)
        ? path.relative(projectRoot, modulePath).split(path.sep).join('/')
        : String(modulePath);
      // FNV-1a, kept within 31 bits; the rare clash moves to the next free number.
      let hash = 0x811c9dc5;
      for (let i = 0; i < rel.length; i++) {
        hash ^= rel.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193) >>> 0;
      }
      let id = hash & 0x7fffffff;
      while (used.has(id)) id = (id + 1) & 0x7fffffff;
      used.add(id);
      byPath.set(modulePath, id);
      return id;
    };
  };
}

module.exports = { bucketOf, splitCommonChunk, createStablePathIdFactory, MIN_GROUP_BYTES };
