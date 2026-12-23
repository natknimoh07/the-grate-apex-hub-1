# Anatomy drills with 3D models and lecture diagrams

Owner, 2026-12-23: use the atlas and the app's labelled pictures in the Anatomy drills, for every topic, and tell learners what is better on a computer.

## What learners see

| Drill | With a picture |
| --- | --- |
| Stack the layers | Each part gets its number on the picture as it is placed. "Trace" drills can be ordered by tapping. After checking, the layers come off one by one ("peel") or the route lights up step by step ("trace"), with Back / Next / Play again. |
| What gets hit? | The injury is marked (needle, knife, break, block, pressure). Where at least three of the four options are on the picture, the learner may tap the answer; the list always works too. After checking, the part lights up, and some cases ask what the patient loses (extra practice, not recorded). |
| Find it | A name is given; tap the part. The options are never listed, because the names would give it away. |
| Why is it there? | The parts behind the reason are lit once the reason is shown. |

A drill with no honest picture stays as text. **Never draw in a structure that the model or the lecture picture does not have.**

Phones: the 3D model opens after one tap (its size is on the button), then by itself for the rest of the visit. The drills page says "Better on a computer" on phones, and a drill with small parts says so (`fine` on a scene, or pins closer than 30 px on a diagram).

## Files

* `src/data/anatomy-drills/visuals/<topic>.ts` — which picture each drill uses and what each option is on it (types: `visual-types.ts`).
* `src/data/anatomy-drills/scenes.ts` — generated: the 3D scenes and the names of their parts.
* `src/data/anatomy-drills/finds.ts` — generated: "Find it" on the 3D models. "Find it" on diagrams is made in `index.ts` from the topic's "what is the marked part?" questions.
* `public/sim3d/drill.html` — the 3D page (its messages are listed at the top of the file); `public/sim3d/drills/<scene>.glb` — small models cut from the atlas (Z-Anatomy, CC BY-SA 4.0; the credit link must stay).
* `src/components/learning/drill-stage.tsx` (the picture beside a drill), `drill-model.web.tsx` (the 3D frame), `FigureBoard` in `figure-view.tsx` (a diagram with its labels covered).

## Adding or changing a 3D scene

1. Edit `scripts/drill-models/scenes.mjs`. In the atlas the right side is −x, the left +x, y is up and z is forward, in metres.
2. Install the tools outside the project (`npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer`) and run `DRILL_TOOLS=<that folder> node scripts/drill-models/build.mjs [scene …]`. It stops if a mesh name is not in the atlas.
3. When a published model changes, raise `MODEL_REVISION` in `scenes.mjs`: browsers keep the files for a year.
4. `node scripts/drill-models/check.cjs <folder> [topic[:drill] …]` draws every 3D drill with its answer shown. **Look at each one.**
5. `node --import ./tests/register.mjs scripts/drill-models/finds.mjs` remakes "Find it": it tries every part in a browser at phone size and keeps those that can be seen and tapped.
6. `npm test` (`tests/drill-visuals.test.mjs`, `tests/anatomy-drills.test.mjs`).
