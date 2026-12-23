# Micrograph drills

Learners see a micrograph and say what it is. The idea (owner, 2026-12-23): learn the **tissue**, not the picture.
Page: `/learn/anatomy-drills?part=micro[&set=<set or topic id>]`, and a card on each Microanatomy topic page.

| Drill | What the learner does | Question id |
| --- | --- | --- |
| Name it | sees a micrograph, picks from four; the wrong three are its look-alikes | `micro:<picture>` (also the Spotter's stations) |
| Work it out | answers one clue at a time; tissues that no longer fit are crossed out until one is left | `micro:work:<picture>` |
| Same or not? | two pictures: one tissue on two slides, or two that only look alike | `micro:same:<a>~<b>` |
| Tap it | taps the goblet cell, lumen, basement membrane… | `micro:tap:<picture>:<part>` |

After an answer the clues light up on the picture, each with a number and what it is; a wrong choice is shown
beside its own picture. A tissue missed the last time comes back **in a different picture** (`comeBack`), at most
two fifths of a drill.

## Files

* `src/data/micrographs/tissues.ts`: the 11 sets, every tissue's name and what shows it, and the clue ladder of each set.
* `src/data/micrographs/pictures.ts`: the 220 pictures: tissue, three clues, a note, the slide it comes from (`group`), and the marks.
* `src/data/micrographs/questions.ts`: the questions, the lesson idea each tissue feeds, and `comeBack`. `hit.ts`: where a tap lands.
* `src/components/learning/micrograph-stage.tsx`: the pictures, the ladder, the tapping, the lit clues.
* `scripts/micrographs/clean-plan.json` + `clean.py`: crops or covers printed names, writes `public/figures/micrographs/` and `sizes.ts`.
* `tests/micrograph-drills.test.mjs`.

## Adding a picture

1. Be sure what it is. Leave out anything uncertain: a wrong picture teaches the wrong tissue.
2. If any name, arrow label or caption is printed on it, add a crop or cover to `clean-plan.json` and run
   `python3 -I scripts/micrographs/clean.py <id>`. Look at the result.
3. Add its row to `pictures.ts`. Give a second photo of the same slide the same `group`, so "Same or not?" never pairs them.
4. Marks are in % of the picture: `[x, y, rx, ry]` for a round part, `{ line, w }` for a band. Mark **every** place the
   part can be seen, or a right tap is marked wrong; a part that shows in too many places starts with `~` (it lights up but is never asked).
5. A new tissue goes in `TISSUES`, in one set's ladder, and in `TAUGHT_IN` if its lesson differs from its set's.

## More pictures are waiting

The lecture decks in `content/` (only on the owner's computer, not in Git) have more and sharper micrographs, many
without labels. When that computer is connected, start with the tissues that have only one or two pictures.

## Pictures left out: please check the lessons

These atlas pictures are not in the drills or the Spotter because their name looks wrong or two lessons disagree.
The lessons still show them unchanged.

| Picture | Named in the lesson | What it looks like |
| --- | --- | --- |
| bt057_3 | small intestine brush border | respiratory epithelium with cilia |
| bt057_4 | | long stereocilia, so probably epididymis |
| bt098 | skin glands | the zones of the adrenal cortex |
| bt122_3 | sublingual gland | all serous cells, so not sublingual |
| p2_308 | prostate | blood vessels |
| p2_302 and ma120 | endometrium in one, ejaculatory duct in the other | the same picture |
| ma092 | tubuli recti and rete testis | seminiferous tubules |
| fe033 and fe033_2 | unilaminar and multilaminar follicle | the two names look swapped |
| fe045 | secondary follicle | no antrum, so not yet secondary |
| p4_704 | tongue | a lip |

Also left out because they are marked "Check this" or cannot be told apart safely: fe062, ma165, bt035_2, p4_88, p4_M67A.
Others were skipped because they repeat a picture already used, are too small, or cannot be cleaned.
