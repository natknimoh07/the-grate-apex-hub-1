class_name WordParts
extends RefCounted
## The rules and questions of the word-part levels, separate from the screen so they can be tested.
## A question: {kind: "part" | "build" | "choose", item, prompt, ask, options, answer, why, tray}.

const LEVELS := {
	"parts": {"title": "Meet the parts", "about": "What does each piece of a word mean?"},
	"build": {"title": "Build it", "about": "You get the meaning. Put the parts in order."},
	"read": {"title": "Read it", "about": "You get the term. Work out what it means."},
	"bedside": {"title": "At the bedside", "about": "You get the patient. Name it."},
}
const SIZE := 10


static func stars_for(misses: int) -> int:
	return 3 if misses == 0 else (2 if misses <= 2 else 1)


static func _means(item: Dictionary) -> Array:
	return (item["parts"] as Array).map(func(p): return GameData.parts[p][0])


## The terms most easily confused with this one: those that share a part, then others of its pack.
static func look_alikes(item: Dictionary, count: int, rng: RandomNumberGenerator, leave: Array = []) -> Array:
	var mine := _means(item)
	var others: Array = []
	for t in GameData.terms:
		var o: Dictionary = t["build"]
		if o["term"] == item["term"] or leave.has(String(o["term"]).to_lower()) or o["means"] == item["means"]:
			continue
		var shared := _means(o).filter(func(x): return mine.has(x)).size()
		others.append([shared * 2.0 + (1.5 if o["pack"] == item["pack"] else 0.0) + rng.randf(), o])
	others.sort_custom(func(a, b): return a[0] > b[0])
	return others.slice(0, count).map(func(x): return x[1])


static func part_question(item: Dictionary, index: int, rng: RandomNumberGenerator) -> Dictionary:
	var part := String(item["parts"][index])
	var meaning := String(GameData.parts[part][0])
	var pool: Array = GameData.parts.keys().filter(func(p): return GameData.parts[p][1] == GameData.parts[part][1])
	GameData.shuffle(pool, rng)
	var seen := [meaning]
	var others: Array = []
	for p in pool:
		if others.size() < 3 and not seen.has(GameData.parts[p][0]):
			seen.append(GameData.parts[p][0])
			others.append(p)
	var why := "%s: %s" % [GameData.first_up(item["word"]), GameData.reading_of(item)]
	var options: Array
	if rng.randf() < 0.6:
		options = [meaning] + others.map(func(p): return GameData.parts[p][0])
		GameData.shuffle(options, rng)
		return {"kind": "part", "item": item, "prompt": GameData.first_up(item["word"]), "ask": "What does \"%s\" mean here?" % part, "options": options, "answer": meaning, "why": why}
	options = [part] + others
	GameData.shuffle(options, rng)
	return {"kind": "part", "item": item, "prompt": GameData.first_up(meaning), "ask": "Which part means this?", "options": options, "answer": part, "why": why}


static func build_question(item: Dictionary, rng: RandomNumberGenerator) -> Dictionary:
	var used := _means(item)
	var near: Array = []
	for o in look_alikes(item, 8, rng):
		near.append_array(o["parts"])
	var rest: Array = GameData.parts.keys()
	GameData.shuffle(rest, rng)
	var tray: Array = (item["parts"] as Array).duplicate()
	for p in near + rest:
		if tray.size() == (item["parts"] as Array).size() + 3:
			break
		if not used.has(GameData.parts[p][0]):   # never a part that means the same as a real one
			used.append(GameData.parts[p][0])
			tray.append(p)
	GameData.shuffle(tray, rng)
	return {"kind": "build", "item": item, "prompt": GameData.first_up(item["means"]), "ask": "Build the term.", "tray": tray, "answer": item["word"], "why": GameData.reading_of(item)}


static func choose_question(item: Dictionary, way: String, rng: RandomNumberGenerator) -> Dictionary:
	var leave: Array = []
	for g in GameData.together:
		if (g as Array).has(item["word"]):
			leave.append_array(g)
	var options: Array = [item] + look_alikes(item, 3, rng, leave)
	GameData.shuffle(options, rng)
	var why := GameData.first_up(item["means"]).trim_suffix(".") + "."
	if not (item["parts"] as Array).is_empty():
		why += " " + GameData.reading_of(item)
	if way == "read":
		return {"kind": "choose", "item": item, "prompt": GameData.first_up(item["word"]), "ask": "What does it mean?", "options": options.map(func(o): return GameData.first_up(o["means"]).trim_suffix(".")), "answer": GameData.first_up(item["means"]).trim_suffix("."), "why": why}
	return {"kind": "choose", "item": item, "prompt": item["clue"], "ask": "Which term fits?", "options": options.map(func(o): return GameData.first_up(o["word"])), "answer": GameData.first_up(item["word"]), "why": why}


## Missed terms first, then terms not asked lately, then the rest.
static func pick(items: Array, first: Array, last: Array, count: int, rng: RandomNumberGenerator) -> Array:
	var ranked := items.map(func(i): return [(0 if first.has(i["term"]) else (2 if last.has(i["term"]) else 1)) + rng.randf() * 0.9, i])
	ranked.sort_custom(func(a, b): return a[0] < b[0])
	return ranked.slice(0, count).map(func(x): return x[1])


static func level_questions(pack: Dictionary, level: String, missed: Array, recent: Array, rng: RandomNumberGenerator) -> Array:
	if level != "parts":
		return pick(pack["terms"], missed, recent, SIZE, rng).map(func(i): return build_question(i, rng) if level == "build" else choose_question(i, level, rng))
	# every part once, as far as there is room: the ones that open the most words first
	var count := {}
	for item in pack["terms"]:
		for m in _means(item):
			count[m] = int(count.get(m, 0)) + 1
	var items: Array = (pack["terms"] as Array).duplicate()
	GameData.shuffle(items, rng)
	var seen := {}
	var found: Array = []
	for item in items:
		for i in (item["parts"] as Array).size():
			var m: String = GameData.parts[item["parts"][i]][0]
			if not seen.has(m):
				seen[m] = true
				found.append([int(count[m]) + rng.randf() * 2.0, item, i])
	found.sort_custom(func(a, b): return a[0] > b[0])
	found = found.slice(0, SIZE)
	GameData.shuffle(found, rng)
	return found.map(func(x): return part_question(x[1], x[2], rng))


## Ten from everywhere: missed terms that are due, then others, each asked another way.
static func mix_questions(due: Array, recent: Array, rng: RandomNumberGenerator) -> Array:
	var items: Array = []
	for t in GameData.terms:
		if not (t["build"]["parts"] as Array).is_empty() or due.has(t["term"]):
			items.append(t["build"])
	var out: Array = []
	for item in pick(items, due, recent, SIZE, rng):
		var way := out.size() % 3
		out.append(build_question(item, rng) if way == 0 and not (item["parts"] as Array).is_empty() else choose_question(item, "read" if way == 2 else "bedside", rng))
	return out
