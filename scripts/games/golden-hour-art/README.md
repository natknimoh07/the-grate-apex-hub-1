# Golden Hour: the people and the ward

Everything you see in the 3D ward is built by the scripts here and saved in `games/golden-hour/assets/`.
You only need them to change a person or the room. The game itself is built with `scripts/games/build.sh golden-hour`.

| Script | Makes |
|---|---|
| `build_people.py` | `assets/people/`: five people (Mr Amoah, Sister Rebecca, Kwame, Esi, Yaw) with skeletons and face shapes |
| `export_pose.gd` | the lying patient as an OBJ file, so the blanket and pillow can be fitted to him |
| `build_ward.py` (+ `ward_pictures.py`) | `assets/ward/`: the room, its patterns, and `light.webp`, the light worked out beforehand |
| `export_portrait.gd` | `rebecca_portrait.webp` (her face beside what she says) and `how_to.webp` (the How to play picture) |

## Order

1. `python build_people.py [names]` (needs `MH` and `MHD`, below).
2. In the game: `OUT=patient.obj godot --path games/golden-hour ...export_pose.gd` (only if the lying pose changed).
3. `PATIENT=patient.obj python build_ward.py --size 2048 --samples 48` (about 5 minutes on 4 cores; `--size 1024 --samples 48` is a quick look, `--view out.png` renders one picture).
4. `OUT=<folder> godot ...export_portrait.gd`, then copy the two pictures to `assets/ward/`.
5. `scripts/games/build.sh golden-hour`.

Python needs `pip install bpy numpy pillow oidn tbb`; `LD_LIBRARY_PATH` must hold the folder with `libtbb.so.12` (it comes with bpy).

## Where it comes from

* **People:** the MakeHuman base mesh, body shapes, skins and the clothes bundled with MakeHuman, all **CC0** (public domain). `MH` is the `makehuman/data` folder of the MakeHuman source; `MHD` is the `public/data` folder of the npm package `makehuman-data` 0.0.2. Only assets bundled with MakeHuman are used, never community ones (other licences). The hospital gown, nurse's uniform, cap, grey hair and short hair are our own. Nobody is modelled on a real person.
* **Ward:** our own work, modelled and painted by the scripts. No bought or downloaded models, photos or textures.
* **Tools:** Blender (as the Python module `bpy`), Intel Open Image Denoise. Neither is part of the game.
