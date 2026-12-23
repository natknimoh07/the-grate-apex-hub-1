// Builds the small 3D models used by the Anatomy drills ("What gets hit?", "Stack the
// layers", "Find it"): one file per scene in public/sim3d/drills/, holding only the parts that
// scene needs, taken from the atlas's own models (Z-Anatomy, CC BY-SA 4.0). A scene is
// 0.1–1 MB instead of the atlas's 5 MB per body system, so it opens quickly on a phone.
//
//   node scripts/drill-models/build.mjs [scene …]
//
// Needs @gltf-transform/core, /extensions, /functions and meshoptimizer. They are only used
// here, so they are not app packages: install them anywhere and point DRILL_TOOLS at that
// folder (see docs/anatomy-drills-3d.md).
//
// The scenes are described in scenes.mjs. Writes:
//   public/sim3d/drills/<scene>.glb
//   src/data/anatomy-drills/scenes.ts   (names, sizes and part names for the app; generated)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MODEL_REVISION, SCENES } from './scenes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../..');
const OUT = path.join(ROOT, 'public/sim3d/drills');
const MANIFEST = path.join(ROOT, 'src/data/anatomy-drills/scenes.ts');
const tools = createRequire(path.join(process.env.DRILL_TOOLS || ROOT, 'package.json'));
const load = async (name) => import(pathToFileURL(tools.resolve(name)));
const { NodeIO, Document, Logger } = await load('@gltf-transform/core');
const { ALL_EXTENSIONS } = await load('@gltf-transform/extensions');
const { meshopt, weld } = await load('@gltf-transform/functions');
const { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } = await load('meshoptimizer');
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const quiet = new Logger(Logger.Verbosity.SILENT);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

const FILES = {
  bone: 'SkeletalSystem100', joint: 'Joints100', muscle: 'MuscularSystem100', nerve: 'NervousSystem100',
  vessel: 'CardioVascular41', viscera: 'VisceralSystem100', lymph: 'LymphoidOrgans100',
};

// ── Reading the atlas ───────────────────────────────────────────────────────

const clean = (text) => (text || '').replace(/_/g, ' ').trim();
const cache = new Map();
/** Every mesh of one atlas file: its name (its own, or its parent's when it has none) and its node. */
async function meshesOf(file) {
  if (cache.has(file)) return cache.get(file);
  const document = await io.read(path.join(ROOT, 'public/atlas/lite', `${file}.glb`));
  const list = [];
  const walk = (node, parentName, chain) => {
    const raw = clean((node.getExtras() || {}).name || node.getName());
    // "Humerus.r_1", or a bare mesh under "Humerus.r": both are the humerus itself.
    const name = raw || parentName;
    const mesh = node.getMesh();
    if (mesh) list.push({ name, base: name.replace(/ \d+$/, ''), chain: `${raw.toLowerCase()} / ${chain}`, node, mesh });
    for (const child of node.listChildren()) walk(child, raw || parentName, `${raw.toLowerCase()} / ${chain}`);
  };
  for (const scene of document.getRoot().listScenes()) for (const node of scene.listChildren()) walk(node, '', '');
  cache.set(file, list);
  return list;
}

/** A mesh as plain world-space triangles. */
function trianglesOf(entry) {
  const m = entry.node.getWorldMatrix();
  const out = { position: [], normal: [], index: [] };
  for (const primitive of entry.mesh.listPrimitives()) {
    const start = out.position.length / 3;
    const position = primitive.getAttribute('POSITION');
    const p = [0, 0, 0];
    for (let i = 0; i < position.getCount(); i++) {
      position.getElement(i, p);
      out.position.push(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]);
    }
    const index = primitive.getIndices();
    const count = index ? index.getCount() : position.getCount();
    // A mirrored part (negative scale) has its triangles inside out: turn them round.
    const det = m[0] * (m[5] * m[10] - m[6] * m[9]) - m[4] * (m[1] * m[10] - m[2] * m[9]) + m[8] * (m[1] * m[6] - m[2] * m[5]);
    for (let i = 0; i + 2 < count; i += 3) {
      const t = [0, 1, 2].map((k) => (index ? index.getScalar(i + k) : i + k) + start);
      if (det < 0) t.reverse();
      out.index.push(...t);
    }
  }
  return out;
}

/** Keeps what lies inside [axis, from, to]; triangles that cross an edge are cut, so the edge is clean. */
function clip(mesh, [axis, from, to]) {
  const a = 'xyz'.indexOf(axis);
  let { position, index } = mesh;
  for (const [limit, sign] of [[from, 1], [to, -1]]) {
    if (limit === null || limit === undefined) continue;
    const pos = [...position];
    const next = [];
    const cut = new Map();
    const inside = (v) => sign * (pos[v * 3 + a] - limit) >= 0;
    const between = (v, w) => {
      const id = v < w ? `${v}_${w}` : `${w}_${v}`;
      if (!cut.has(id)) {
        const t = (limit - pos[v * 3 + a]) / (pos[w * 3 + a] - pos[v * 3 + a]);
        for (let k = 0; k < 3; k++) pos.push(pos[v * 3 + k] + t * (pos[w * 3 + k] - pos[v * 3 + k]));
        cut.set(id, pos.length / 3 - 1);
      }
      return cut.get(id);
    };
    for (let i = 0; i < index.length; i += 3) {
      const tri = [index[i], index[i + 1], index[i + 2]];
      const poly = [];
      for (let k = 0; k < 3; k++) {
        const v = tri[k], w = tri[(k + 1) % 3];
        if (inside(v)) poly.push(v);
        if (inside(v) !== inside(w)) poly.push(between(v, w));
      }
      for (let k = 1; k + 1 < poly.length; k++) next.push(poly[0], poly[k], poly[k + 1]);
    }
    position = pos;
    index = next;
  }
  return { position, index };
}

/** Joins the same points, drops unused ones, thins the triangles, and works out smooth normals. */
function finish(mesh, detail) {
  const seen = new Map();
  const position = [];
  const index = [];
  for (const v of mesh.index) {
    const key = `${Math.round(mesh.position[v * 3] * 2e4)},${Math.round(mesh.position[v * 3 + 1] * 2e4)},${Math.round(mesh.position[v * 3 + 2] * 2e4)}`;
    if (!seen.has(key)) {
      seen.set(key, position.length / 3);
      position.push(mesh.position[v * 3], mesh.position[v * 3 + 1], mesh.position[v * 3 + 2]);
    }
    index.push(seen.get(key));
  }
  let kept = [];
  for (let i = 0; i < index.length; i += 3) if (index[i] !== index[i + 1] && index[i + 1] !== index[i + 2] && index[i] !== index[i + 2]) kept.push(index[i], index[i + 1], index[i + 2]);
  let triangles = new Uint32Array(kept);
  const points = new Float32Array(position);
  const target = Math.floor((triangles.length / 3) * detail.keep) * 3;
  if (triangles.length > 600 && target < triangles.length) [triangles] = MeshoptSimplifier.simplify(triangles, points, 3, Math.max(300, target), detail.error, ['ErrorAbsolute']);
  const map = new Map();
  const finalPosition = [];
  const finalIndex = Array.from(triangles, (v) => {
    if (!map.has(v)) { map.set(v, finalPosition.length / 3); finalPosition.push(points[v * 3], points[v * 3 + 1], points[v * 3 + 2]); }
    return map.get(v);
  });
  const normal = new Float32Array(finalPosition.length);
  for (let i = 0; i < finalIndex.length; i += 3) {
    const [a, b, c] = [finalIndex[i] * 3, finalIndex[i + 1] * 3, finalIndex[i + 2] * 3];
    const u = [0, 1, 2].map((k) => finalPosition[b + k] - finalPosition[a + k]);
    const v = [0, 1, 2].map((k) => finalPosition[c + k] - finalPosition[a + k]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (const at of [a, b, c]) for (let k = 0; k < 3; k++) normal[at + k] += n[k];
  }
  for (let i = 0; i < normal.length; i += 3) {
    const l = Math.hypot(normal[i], normal[i + 1], normal[i + 2]) || 1;
    for (let k = 0; k < 3; k++) normal[i + k] /= l;
  }
  // Thin nerves and vessels are drawn a little thicker than life, so they can be seen and tapped.
  if (detail.swell) for (let i = 0; i < normal.length; i++) finalPosition[i] += normal[i] * detail.swell;
  return { position: new Float32Array(finalPosition), normal, index: new Uint32Array(finalIndex) };
}

// ── One scene ───────────────────────────────────────────────────────────────

const landmarks = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/atlas/landmarks.json'), 'utf8'));
function landmark([name, side]) {
  for (const list of Object.values(landmarks)) for (const l of list) if (l[0] === name && (!side || String(l[1]).toUpperCase() === side)) return [l[2], l[3], l[4]];
  return null;
}

const matches = (wanted, entry) => (wanted instanceof RegExp ? wanted.test(entry.base) : wanted.toLowerCase() === entry.base.toLowerCase());

async function buildScene(id, scene) {
  const document = new Document().setLogger(quiet);
  const buffer = document.createBuffer();
  const root = document.createScene(id);
  const parts = {};
  const problems = [];
  for (const [key, part] of Object.entries(scene.parts)) {
    const merged = { position: [], index: [] };
    for (const wanted of part.from) {
      const found = (await meshesOf(FILES[part.file])).filter((entry) => matches(wanted, entry) && !(part.not && part.not.test(entry.chain)));
      if (!found.length) problems.push(`${id}.${key}: nothing called ${wanted} in ${part.file}`);
      for (const entry of found) {
        const mesh = trianglesOf(entry);
        const start = merged.position.length / 3;
        for (const value of mesh.position) merged.position.push(value);
        for (const value of mesh.index) merged.index.push(value + start);
      }
    }
    let mesh = merged;
    for (const band of [...(scene.clip || []), ...(part.clip || [])]) mesh = clip(mesh, band);
    if (!mesh.index.length) { problems.push(`${id}.${key}: nothing left after cutting`); continue; }
    const context = part.context !== undefined;
    const done = finish(mesh, { keep: part.keep ?? scene.keep ?? (context ? 0.5 : 0.8), error: part.error ?? scene.error ?? (context ? 0.0008 : 0.0003), swell: part.swell ?? 0 });
    const primitive = document.createPrimitive()
      .setIndices(document.createAccessor().setType('SCALAR').setArray(done.index).setBuffer(buffer))
      .setAttribute('POSITION', document.createAccessor().setType('VEC3').setArray(done.position).setBuffer(buffer))
      .setAttribute('NORMAL', document.createAccessor().setType('VEC3').setArray(done.normal).setBuffer(buffer));
    root.addChild(document.createNode(key).setMesh(document.createMesh(key).addPrimitive(primitive)));
    const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < done.position.length; i++) { low[i % 3] = Math.min(low[i % 3], done.position[i]); high[i % 3] = Math.max(high[i % 3], done.position[i]); }
    parts[key] = { triangles: done.index.length / 3, low: low.map((v) => +v.toFixed(3)), high: high.map((v) => +v.toFixed(3)) };
  }
  const points = {};
  for (const [key, where] of Object.entries(scene.points || {})) {
    const at = typeof where[0] === 'string' ? landmark(where) : where;
    if (at) points[key] = at;
    else problems.push(`${id}: no landmark called ${where.join(' ')}`);
  }
  root.setExtras({
    grateapex: {
      parts: Object.fromEntries(Object.entries(scene.parts).filter(([key]) => parts[key]).map(([key, part]) => [key, { color: part.color, context: part.context, ...(part.labelAt ? { labelAt: part.labelAt } : {}), ...(part.double ? { double: true } : {}) }])),
      points, view: scene.view || {},
    },
  });
  await document.transform(weld(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 8 }));
  const bytes = await io.writeBinary(document);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${id}.glb`), bytes);
  return { parts, problems, kb: Math.round(bytes.length / 1024) };
}

const only = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const listOnly = process.argv.includes('--list'); // only rewrite the app's list of scenes
let failed = false;
let total = 0;
const report = {};
for (const [id, scene] of Object.entries(SCENES)) {
  if (listOnly || (only.length && !only.includes(id))) continue;
  const { parts, problems, kb } = await buildScene(id, scene);
  report[id] = parts;
  total += kb;
  console.log(`${id}: ${kb} KB, ${Object.keys(parts).length} parts, ${Object.values(parts).reduce((sum, part) => sum + part.triangles, 0)} triangles`);
  for (const problem of problems) { failed = true; console.error(`  ! ${problem}`); }
}
console.log(`${total} KB in all`);
if (process.env.DRILL_REPORT && !listOnly) fs.writeFileSync(process.env.DRILL_REPORT, JSON.stringify(report, null, 1));
if (failed) process.exit(1);

// ── The app's list of scenes ────────────────────────────────────────────────

const size = (id) => { const file = path.join(OUT, `${id}.glb`); return fs.existsSync(file) ? Math.max(1, Math.round(fs.statSync(file).size / 1024)) : 0; };
const q = (value) => JSON.stringify(value);
const lines = Object.entries(SCENES).filter(([id]) => size(id)).map(([id, scene]) => {
  const named = Object.entries(scene.parts).filter(([, part]) => part.context === undefined).map(([key, part]) => `${/^[\w$]+$/.test(key) ? key : q(key)}: ${q(part.name)}`);
  const context = Object.entries(scene.parts).filter(([, part]) => part.context !== undefined).map(([key]) => q(key));
  return `  ${q(id)}: {\n    label: ${q(scene.label)}, kb: ${size(id)}${scene.fine ? ', fine: true' : ''}${Object.values(scene.parts).some((part) => part.swell) ? ', thickened: true' : ''},\n    parts: { ${named.join(', ')} },\n    context: [${context.join(', ')}],\n    points: [${Object.keys(scene.points || {}).map(q).join(', ')}],\n  },`;
});
fs.writeFileSync(MANIFEST, `// GENERATED by scripts/drill-models/build.mjs from scripts/drill-models/scenes.mjs. Do not edit by hand.
// The 3D scenes of the Anatomy drills: what each shows, how big its file is, and the parts a learner can tap.

export type DrillScene = {
  label: string;
  kb: number; // download size
  thickened?: true; // thin nerves or vessels are drawn thicker than life
  fine?: true; // small, crowded parts: easier to see on a computer
  parts: Readonly<Record<string, string>>; // part id → name; these can be tapped
  context: readonly string[]; // drawn faintly to show where you are; never tappable
  points: readonly string[]; // named places for an injury mark
};

/** Added to a model's address, so browsers fetch it again only when it has changed. */
export const DRILL_MODEL_REVISION = ${q(MODEL_REVISION)};

export const DRILL_SCENES: Readonly<Record<string, DrillScene>> = {
${lines.join('\n')}
};
`);
