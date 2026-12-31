// Takes real organs out of the atlas's 3D models (Z-Anatomy, CC BY-SA) for badges.py: every named part as
// plain points and triangles, in metres, y up. How to run it: README.md beside this file.
//   node scripts/reward-art/organs.mjs <tools folder> <output folder>
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [, , tools, out] = process.argv;
const need = createRequire(path.resolve(tools, 'package.json'));
const load = (name) => import(pathToFileURL(need.resolve(name)));
const { NodeIO } = await load('@gltf-transform/core');
const { ALL_EXTENSIONS } = await load('@gltf-transform/extensions');
const { MeshoptDecoder } = await load('meshoptimizer');
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const root = path.resolve(import.meta.dirname, '../../public');

// Picture → model file, and which of its parts (all of them without a list).
const WANTED = {
  brain: ['sim3d/drills/brain.glb'],
  lungs: ['sim3d/drills/lungs.glb', /upper|middle|lower|trachea/i],
  heart: ['sim3d/drills/great-vessels.glb'],
  coronaries: ['sim3d/drills/coronaries.glb'],
  kidneys: ['sim3d/drills/urinary.glb', /kidney|suprarenal|pelvis|ureter|aorta|ivc|renal|iliac/i],
  skull: ['sim3d/drills/skull.glb'],
  spine: ['sim3d/drills/spine.glb', /cervical|thoracic|lumbar|sacral|coccygeal|disc/i],
  gut: ['sim3d/drills/gut.glb', /^(?!ribs|hips)/],
  thorax: ['sim3d/drills/thorax.glb', /^(?!clavicles)/],
  hand: ['atlas/SkeletalSystem100.glb', /^(.* finger of hand|.* metacarpal bone|(scaphoid|lunate|triquetrum|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)\b.*)\.r$/i],
};

fs.mkdirSync(out, { recursive: true });
for (const [picture, [file, parts]] of Object.entries(WANTED)) {
  const document = await io.read(path.join(root, file));
  const list = [];
  const chunks = [];
  let at = 0;
  const add = (array) => { chunks.push(Buffer.from(array.buffer, array.byteOffset, array.byteLength)); const from = at; at += array.byteLength; return from; };
  for (const node of document.getRoot().listNodes()) {
    if (!node.getMesh()) continue;
    // Some meshes have no name of their own; the bone is the node above. (Muscle marks end in .er or .o1r.)
    const name = node.getName() || node.getParentNode()?.getName() || '';
    if (parts && !parts.test(name)) continue;
    const m = node.getWorldMatrix();
    for (const primitive of node.getMesh().listPrimitives()) {
      const position = primitive.getAttribute('POSITION');
      const points = new Float32Array(position.getCount() * 3);
      const p = [];
      for (let i = 0; i < position.getCount(); i += 1) {
        position.getElement(i, p);
        for (let k = 0; k < 3; k += 1) points[i * 3 + k] = m[k] * p[0] + m[4 + k] * p[1] + m[8 + k] * p[2] + m[12 + k];
      }
      const indices = Uint32Array.from(primitive.getIndices().getArray());
      list.push({ name, points: add(points), pointCount: points.length, indices: add(indices), indexCount: indices.length });
    }
  }
  fs.writeFileSync(path.join(out, `${picture}.bin`), Buffer.concat(chunks));
  fs.writeFileSync(path.join(out, `${picture}.json`), JSON.stringify(list));
  console.log(picture, list.length, 'parts');
}
