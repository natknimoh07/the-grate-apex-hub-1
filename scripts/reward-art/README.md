# Reward pictures

The 3D pictures of streak freezes, XP boosts, Apex Coins and quests in `public/images/rewards/`
(shown by `src/components/reward-art.tsx`). They are our own work: every shape is built and
lit by `reward_art.py` in Blender, and the coin carries the real GA logo from `assets/images/`.

## Make them again

    python3 -m venv blender && blender/bin/pip install bpy scikit-image scipy matplotlib pillow
    mkdir renders && cd renders
    SPP=200 RES=720 ../blender/bin/python ../scripts/reward-art/reward_art.py freeze coin
    ../blender/bin/python ../scripts/reward-art/export.py out ../public/images/rewards

`SPP` is how clean the light is and `RES` the size. `SPP=48 RES=440` is quick, for trying things out.

| Name | Picture |
|---|---|
| `freeze`, `freeze-empty`, `freeze-used` | the cryo vial: ready, an empty slot, broken open after saving a streak |
| `boost-15`, `boost-2`, `boost-25`, `boost-3` | the IV drip bags for each XP boost |
| `streak`, `revive` | the flame, and the flame brought back by a heartbeat |
| `bag`, `bag-open` | the doctor's bag for quests, closed and full of coins |
| `coin`, `coins` | one Apex Coin, and a small pile |

| `badge-01` to `badge-12`, `badge-empty` | the monthly badges (`badges.py`): DNA, heart, lungs, red blood cells, kidneys, brain, hand bones, digestive tract, rib cage, skull, spine, neuron; and a badge not earned yet |

The badges show real organs from the atlas's 3D models (Z-Anatomy, CC BY-SA 4.0), so these pictures are under the
same licence and the credit must stay wherever they are shown (`src/components/badge-shelf.tsx`). DNA, the blood
cells and the neuron are our own. First take the organs out of the models, then render (no names: all of them):

    npm i --prefix tools @gltf-transform/core @gltf-transform/extensions meshoptimizer
    node scripts/reward-art/organs.mjs tools organs
    ORGANS=organs SPP=110 RES=560 python scripts/reward-art/badges.py 01 02

The owner's rule (2026-12-30): an organ must look like the organ. Never draw one from flat shapes.

Browsers keep these files for a long time. After changing a picture, save it under a new name (`-v2`)
in `export.py` and `reward-art.tsx`.
