# Pathway Lab and Med Term Scramble: review and proposal (2026-12-24)

Both were played in a phone-sized browser and their Godot sources read. **Status:** the owner chose to improve the two games rather than replace them (2026-12-24): the ideas below were added to Pathway Lab (Run it, Fix it, One liver) and Med Term Scramble (Word Parts) themselves, in Godot. See “The two improved games” in `AGENTS.md`. Not built: branches drawn on a map, and coins (they need new database rules). Med Term Scramble's own rooms are as they were; races on the app's own referee are the Battles course “Medical terms”.

## Pathway Lab
Good: 70 pathways, Learn it first, weak steps remembered, clean layout.

| Problem | Seen in |
| --- | --- |
| Gaps can be filled by elimination: each says "enzyme" or "molecule", and decoys come from any other pathway (unconjugated bilirubin in glycolysis) | `pathway_data.gd` `decoys` |
| It asks names and order only: never the rate-limiting step, cofactor, ATP or NADH, regulation or disease | `data/pathways.json`, `pathway_round.gd` |
| Every pathway is a straight list, also the Krebs and urea cycles; no branches | `play_screen.gd` |
| Stars and streak stay on one device; no XP, reviews or link to the lesson | `save_data.gd` |

## Med Term Scramble
Good: quick, clear rules, explanations after answers, live rooms.

| Problem | Seen in |
| --- | --- |
| It trains rearranging letters, not meaning: 15-letter anagrams are the "Expert" level | `scramble.gd` |
| 112 terms (8 a subject), 20 with a clinical question, 3 cases: a keen learner repeats within days | `data/*.json` |
| American spellings (anemia, edema, esophagus); the course uses British ones | `data/terms.json` |
| Missed terms do not come back | `game_data.gd` `pick` |
| Own XP, ranks and name, apart from the app's | `save_data.gd` |
| Rooms use another Firebase database with no sign-in in the requests: scores are sent by the player's device, so they can be faked | `net.gd` |
| Start is below the screen on a phone | `setup_screen.gd` |

Both: about 36 MB of game engine is downloaded before the first play. The three games carry the same engine file but each downloads its own.

## The first proposal: rebuild both inside the app (not what was done)
Pages of the app open at once, work offline, use the lessons' text and count toward the streak, reviews and coins. Golden Hour stays in Godot (it is a 3D ward).

**Pathway Lab becomes "Run the cell".** The pathway is drawn as it is (cycles as circles, with branches). The learner places enzymes chosen from true look-alikes of the same pathway, then runs it: molecules flow, ATP and NADH are counted. Then faults: "lactate is rising, what broke?", "insulin arrives, which valve opens?". Levels: Build, Run, Fault, Boss (fed to starving across joined pathways). Steps missed return on later days.

**Med Term Scramble becomes "Med Term Builder".** Terms are built from meaningful parts (hyper + glyc + aemia), then used: meaning to term, term to meaning, a patient's sentence to term. Letters stay as a short warm-up. Terms come from the lessons' key words (every course, British spelling), missed ones return, and races use the app's own battle referee and friends.

Order: Pathway Lab first (its pathway data is ready), then Med Term. The old games stay until each new one is live.
