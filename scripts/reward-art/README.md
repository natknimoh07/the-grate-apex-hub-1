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

Browsers keep these files for a long time. After changing a picture, save it under a new name (`-v2`)
in `export.py` and `reward-art.tsx`.
