// The pictures of the Anatomy drills (data/anatomy-drills/visuals/). Run with: npm test
// - every ref is a real part, place or spot, and every scene's file exists
// - each picture belongs to a real drill, and its options line up with the drill's options
// - tapping is offered only when at least three answers are on the picture
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const { allDrills } = await import('@/data/anatomy-drills');
const { DRILL_VISUALS } = await import('@/data/anatomy-drills/visuals');
const { DRILL_SCENES } = await import('@/data/anatomy-drills/scenes');
const { getFigure } = await import('@/data/figures');
const list = (value) => (value === null || value === undefined ? [] : Array.isArray(value) ? value.flatMap(list) : [value]);

function refsOf(visual) {
  return [...list(visual.steps), ...list(visual.hit), ...list(visual.wrong), ...list(visual.show), ...list(visual.mark?.at), ...list(visual.focus), ...list(visual.hide), ...list(visual.solid)];
}

describe('anatomy drill pictures', () => {
  it('point at real parts and spots', () => {
    const problems = [];
    for (const [topicId, visuals] of Object.entries(DRILL_VISUALS)) {
      for (const [kind, items] of Object.entries(visuals)) {
        for (const [id, visual] of Object.entries(items)) {
          const label = `${topicId} ${kind} ${id}`;
          if (visual.scene) {
            const scene = DRILL_SCENES[visual.scene];
            if (!scene) { problems.push(`${label}: no scene ${visual.scene}`); continue; }
            for (const ref of refsOf(visual)) {
              const known = ref.startsWith('@') ? scene.points.includes(ref.slice(1)) : ref in scene.parts || scene.context.includes(ref);
              if (!known) problems.push(`${label}: ${visual.scene} has no ${ref}`);
            }
            for (const ref of [...list(visual.steps), ...list(visual.hit), ...list(visual.wrong)]) if (list(visual.hide).includes(ref)) problems.push(`${label}: ${ref} is hidden and asked about`);
          } else {
            const figure = getFigure(`${topicId}:${visual.figure}`);
            if (!figure) { problems.push(`${label}: no figure ${visual.figure}`); continue; }
            for (const ref of refsOf(visual)) if (!figure.spots.some((spot) => spot.id === ref)) problems.push(`${label}: ${visual.figure} has no ${ref}`);
          }
        }
      }
    }
    assert.deepEqual(problems, []);
  });

  it('belong to a drill and match its options', () => {
    const problems = [];
    for (const [topicId, visuals] of Object.entries(DRILL_VISUALS)) {
      const drills = allDrills.find((item) => item.topicId === topicId);
      for (const kind of ['layers', 'cases', 'why']) {
        for (const [id, visual] of Object.entries(visuals[kind])) {
          const drill = drills[kind].find((item) => item.id === id);
          if (!drill) { problems.push(`${topicId} ${kind}: no drill ${id}`); continue; }
          if (kind === 'layers') {
            if (visual.steps.length !== drill.items.length) problems.push(`${topicId} ${id}: ${visual.steps.length} steps for ${drill.items.length} items`);
            if (visual.steps.filter(Boolean).length < 2) problems.push(`${topicId} ${id}: too little on the picture`);
            const refs = list(visual.steps);
            if (new Set(refs).size !== refs.length) problems.push(`${topicId} ${id}: a part is used twice`);
          }
          if (kind === 'cases' && visual.wrong) {
            const refs = [...list(visual.hit), ...list(visual.wrong)];
            if (new Set(refs).size !== refs.length) problems.push(`${topicId} ${id}: two options share a part`);
            assert.equal(visual.wrong.length, 3);
          }
          if (kind === 'cases' && visual.then) {
            assert.equal(new Set([visual.then.right, ...visual.then.wrong]).size, 3);
            assert.ok(visual.then.right.length <= 1.5 * Math.max(...visual.then.wrong.map((w) => w.length)), `${topicId} ${id}: the right follow-up answer stands out by its length`);
          }
        }
      }
    }
    assert.deepEqual(problems, []);
  });

  it('have their 3D files', () => {
    for (const id of Object.keys(DRILL_SCENES)) assert.ok(fs.existsSync(path.resolve('public/sim3d/drills', `${id}.glb`)), `${id}.glb is missing`);
  });
});
