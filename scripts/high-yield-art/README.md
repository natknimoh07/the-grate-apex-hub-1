# The Apex High Yield picture

The exam papers, highlighter and stopwatch at the top of Apex High Yield. Our own work: `high_yield_art.py`
models and renders them in Blender, with the building blocks of `scripts/battle-art/battle_art.py`.

    python3 -m venv blender && blender/bin/pip install bpy pillow
    SPP=96 OUTDIR=out blender/bin/python scripts/high-yield-art/high_yield_art.py papers-wide papers-tall
    ffmpeg -i out/papers-tall.png -quality 80 public/images/study/high-yield-tall-v1.webp   # and -wide

`SPP=16 SCALE=.4` is quick, for trying things out. The questions on the paper are ordinary facts written for the
picture, with the right answer circled: check them if you change them.

Browsers keep these files for a year: a changed picture needs a new name (`-v2`) here and in
`src/components/learning/high-yield.tsx`.
