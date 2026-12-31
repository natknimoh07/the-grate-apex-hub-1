# The battle arena: pictures, music and font

Everything here is our own work or free to use, and is built by script, so it can be changed and made again.

| What | Script | Result |
| --- | --- | --- |
| Arena, VS, cup, six tier badges | `battle_art.py` (Blender's Python, `pip install bpy`), then `export.py` | `public/images/battles/<name>-v1.webp` |
| Music (three layers) and sound effects | `battle_music.py` (numpy, scipy, ffmpeg) | `public/audio/battle-*-v1.mp3`, `src/data/battle-sound-map.ts` |
| Lettering | a small part of Russo One (Latin capitals, small letters, figures) | `public/fonts/arena-display-v1.woff2` |

Each script's own notes at the top say how to run it.

* **Pictures:** render to a folder of PNGs, then `python export.py <that folder> public/images/battles`.
* **Music:** an original piece (never copy a film's music: it is copyrighted). The instruments are
  samples from **VSCO 2: Community Edition** by Versilian Studios, **CC0** (no credit needed). The three
  layers are the same length to the sample, so they can be turned up and down while they play:
  `pulse` (the waiting room), `drums` (the race) and `glory` (a run of right answers, the last questions).
* **Font:** Russo One by Jovanny Lemonad, **SIL Open Font License**; the licence is beside the font and
  must stay there. The licence reserves the original name, so the cut-down copy is called "Arena Display".
* Browsers keep these files for a year (`vercel.json`): **a changed file needs a new name** (`-v2`).
