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
* `src/data/micrographs/pictures.ts`: the 238 pictures: tissue, three clues, a note, the slide it comes from (`group`), and the marks.
* `src/data/micrographs/questions.ts`: the questions, the lesson idea each tissue feeds, and `comeBack`. `hit.ts`: where a tap lands.
* `src/components/learning/micrograph-stage.tsx`: the pictures, the ladder, the tapping, the lit clues.
* `scripts/micrographs/clean-plan.json` + `clean.py`: crops or covers printed names, writes `public/figures/micrographs/` and `sizes.ts`.
* `scripts/micrographs/deck-plan.json` + `from-deck.ps1`: pictures cut straight out of the GIT lecture deck in `content/` (ids `gi<slide>`).
  `sizes.mjs` writes `sizes.ts` on a computer without Python.
* `tests/micrograph-drills.test.mjs`.

## Adding a picture

1. Be sure what it is. Leave out anything uncertain: a wrong picture teaches the wrong tissue.
2. If any name, arrow label or caption is printed on it, add a crop or cover to `clean-plan.json` and run
   `python3 -I scripts/micrographs/clean.py <id>`. Look at the result. A picture from the GIT deck goes in `deck-plan.json` instead:
   run `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/micrographs/from-deck.ps1 <id>`, add its row (step 3), then `node scripts/micrographs/sizes.mjs`.
3. Add its row to `pictures.ts`. Give a second photo of the same slide the same `group`, so "Same or not?" never pairs them.
4. Marks are in % of the picture: `[x, y, rx, ry]` for a round part, `{ line, w }` for a band. Mark **every** place the
   part can be seen, or a right tap is marked wrong; a part that shows in too many places starts with `~` (it lights up but is never asked).
5. A new tissue goes in `TISSUES`, in one set's ladder, and in `TAUGHT_IN` if its lesson differs from its set's.

## More pictures are waiting

Added on 2026-12-31 from the only histology deck in `content/`, `Microscopic Anatomy GIT` (369 slides): 18 pictures (tongue 6,
oesophagus 4, large intestine 4, liver 2, appendix 1, pancreas 1). The other lecturers' decks (Basic Tissues, connective tissue,
muscle, nervous tissue, female, male, cardiovascular, respiratory) are in the owner's Telegram downloads, not in `content/`.
Many tissues outside the digestive set still have one or two pictures. Not used from the GIT deck: labelled plates, slide 281
(squamous to glandular lining: anal canal or stomach entrance?), slide 112 (not surely all mucous).

## Pictures left out, and the names corrected in the lessons

These atlas pictures were left out of the drills and the Spotter because their name looked wrong or two lessons disagreed.

Checked on 2026-12-31 against the lecture slides and di Fiore's Atlas of Histology with Functional Correlations, 8th ed.
(Eroschenko, 1996; "dF", printed page numbers). **The owner approved the names, and the lessons, their quizzes, the old Spotter
rows and the HB2 pictures were corrected on 2027-01-02.** p2_302 moved to the male ducts lesson and p4_88 to the connective tissue lesson. p2_308 and p4_M67A carry a "Check this" box. The pictures are still not in the drills.

| Picture | Named before | Right name | Evidence |
| --- | --- | --- | --- |
| bt057_3 | small intestine brush border | pseudostratified ciliated columnar epithelium with goblet cells (airway) | dF Fig 1-6 p. 15; Basic Tissues slide 57 |
| bt057_4 | small intestine | pseudostratified columnar with stereocilia (epididymis) | dF Fig 18-6 p. 283; slides 56–57 |
| bt098 | skin glands | adrenal gland: capsule, three zones of the cortex, medulla | dF Fig 17-8 p. 273 |
| bt122_3 | sublingual gland | parotid gland, all serous | dF Fig 11-12 p. 165; slide 122 |
| p2_308 | prostate | not prostate: blood vessels in connective tissue; organ not known | compare dF Fig 18-10 p. 287, Fig 8-3 p. 115 |
| p2_302 and ma120 | endometrium; ejaculatory duct | ampulla of the ductus deferens (same plate) | dF Fig 18-8 p. 285; Male slides 120–121 |
| ma092 | tubuli recti and rete testis | seminiferous tubules with Leydig cells between | dF Fig 18-3 p. 281; Male slides 92–93 |
| fe033 | multilaminar follicle | primary unilaminar follicle (names swapped) | dF Fig 19-2 p. 299; Female slide 33 |
| fe033_2 | unilaminar follicle | multilaminar follicle (names swapped) | dF Fig 19-2 p. 299; Female slide 33 |
| fe045 | secondary follicle | multilaminar (late primary) follicle, no antrum | dF Fig 19-2 p. 299; Female slides 44–47 |
| p4_704 | tongue | lip, longitudinal section | dF Fig 11-1 p. 151 |
| p4_88 | cardiac muscle | wall of an elastic artery | dF Fig 8-4 p. 115 |
| p4_M67A | smooth muscle | left half smooth muscle; right half probably cardiac | dF Fig 6-1 p. 79, Fig 6-3 p. 81 |

Name right, but still left out: fe062 (no matching plate), ma165 (dF Fig 18-14 p. 291), bt035_2 (too small and labelled).
Also doubtful, and **in the drills now**: p4_89 (dense regular; may be elastic tissue) and p2_362a (large intestine; may be small
intestine). In the lesson, the left half of p4_M67B ("smooth muscle") looks like cardiac muscle; the drill uses the other half.

Others were skipped because they repeat a picture already used, are too small, or cannot be cleaned.
