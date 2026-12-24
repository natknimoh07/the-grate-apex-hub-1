extends Node
## Loads all medical content from res://data. Gameplay code never hard-codes terms.
## builder.json (word parts and packs) is written from the app's own list by
## scripts/games/export-content.mjs; its terms join the scramble pool too.

const CATEGORIES: Array[String] = [
	"Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology",
	"Microbiology", "Immunology", "Genetics", "Haematology", "Neurology",
	"Cardiology", "Respiratory", "Gastroenterology", "Endocrinology",
]
const DIFFICULTIES: Array[String] = ["Easy", "Medium", "Hard", "Expert"]

## Which category each pack of word-part terms belongs to in the scramble modes.
const PACK_CATEGORY := {"blood": "Haematology", "sugar-fat": "Biochemistry", "salts-acids": "Biochemistry", "heart": "Cardiology",
	"lungs": "Respiratory", "gut-liver": "Gastroenterology", "kidney-urine": "Physiology", "nerves-eyes": "Neurology",
	"bone-muscle": "Anatomy", "reproduction": "Physiology", "cells-tissues": "Pathology", "operations-tests": "Pathology"}

var terms: Array = []
var by_word: Dictionary = {}    ## TERM -> term, the word-part terms with their parts, meaning and pack
var packs: Array = []
var parts: Dictionary = {}      ## part -> [meaning, front | root | end]
var together: Array = []        ## groups of terms that can both be true of one patient
var by_id: Dictionary = {}
var cases: Array = []
var achievements: Array = []
var net_config: Dictionary = {}


func _ready() -> void:
	terms = _load_json("res://data/terms.json").get("terms", [])
	for t in terms:
		t["term"] = String(t.get("term", "")).to_upper()
		t["difficulty"] = clampi(int(t.get("difficulty", 2)), 1, 4)
		by_id[String(t.get("id", t["term"]))] = t
	_load_builder()
	cases = _load_json("res://data/cases.json").get("cases", [])
	for c in cases:
		for s in c.get("steps", []):
			s["term"] = String(s.get("term", "")).to_upper()
			s["difficulty"] = clampi(int(s.get("difficulty", 2)), 1, 4)
	achievements = _load_json("res://data/achievements.json").get("achievements", [])
	net_config = _load_json("res://data/net_config.json")


func _load_builder() -> void:
	for t in terms:
		by_word[t["term"]] = t
	var b := _load_json("res://data/builder.json")
	packs = b.get("packs", [])
	parts = b.get("parts", {})
	together = b.get("together", [])
	for pack in packs:
		for item in pack["terms"]:
			var word := String(item["word"]).to_upper()
			var t: Dictionary = by_word.get(word, {})
			item["term"] = word
			item["pack"] = pack["id"]
			var reading := reading_of(item)
			if t.is_empty():
				t = {"id": "w_" + word.to_lower(), "term": word, "category": PACK_CATEGORY[pack["id"]], "clue": item["clue"],
					"difficulty": 1 if word.length() <= 7 else (2 if word.length() <= 9 else (3 if word.length() <= 13 else 4)),
					"definition": first_up(item["means"]) + ".", "explanation": reading, "related": []}
				terms.append(t)
				by_word[word] = t
				by_id[t["id"]] = t
			else:
				t["explanation"] = String(t.get("explanation", "")) + " " + reading
			t["build"] = item
	# a term without parts can still be asked "which term fits?"
	for t in terms:
		if not t.has("build"):
			t["build"] = {"word": String(t["term"]).to_lower(), "term": t["term"], "parts": [], "means": t["definition"], "clue": t["clue"], "pack": t["category"]}


## "Hypo (too little, below) + glyc (sugar) + aemia (in the blood)."
func reading_of(item: Dictionary) -> String:
	return first_up(" + ".join(PackedStringArray((item["parts"] as Array).map(func(p): return "%s (%s)" % [p, parts[p][0]])))) + "."


static func first_up(text: String) -> String:
	return text.substr(0, 1).to_upper() + text.substr(1)


func pack_by_id(id: String) -> Dictionary:
	for p in packs:
		if p["id"] == id:
			return p
	return {}


func _load_json(path: String) -> Dictionary:
	if not FileAccess.file_exists(path):
		push_error("Missing data file: " + path)
		return {}
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if parsed is Dictionary:
		return parsed
	push_error("Invalid JSON in " + path)
	return {}


func difficulty_name(d: int) -> String:
	return DIFFICULTIES[clampi(d, 1, 4) - 1]


func count_in(category: String) -> int:
	return pool(category, 0).size()


func pool(category: String, difficulty: int) -> Array:
	var out: Array = []
	for t in terms:
		if category != "All" and String(t.get("category", "")) != category:
			continue
		if difficulty > 0 and int(t.get("difficulty", 0)) != difficulty:
			continue
		out.append(t)
	return out


## Picks `count` terms. Falls back to nearby pools when a filter is too narrow.
func pick(category: String, difficulty: int, count: int, prefer_rush: bool, rng: RandomNumberGenerator) -> Array:
	var primary := pool(category, difficulty)
	if prefer_rush:
		var with_rush: Array = []
		var without: Array = []
		for t in primary:
			if t.has("rush"):
				with_rush.append(t)
			else:
				without.append(t)
		shuffle(with_rush, rng)
		shuffle(without, rng)
		primary = with_rush + without
	else:
		shuffle(primary, rng)
	var chosen: Array = primary.slice(0, count)
	if chosen.size() < count:
		var fallbacks: Array = [pool(category, 0), pool("All", difficulty), pool("All", 0)]
		for fb in fallbacks:
			shuffle(fb, rng)
			for t in fb:
				if chosen.size() >= count:
					break
				if not chosen.has(t):
					chosen.append(t)
	shuffle(chosen, rng)
	return chosen


func random_term(category: String, difficulty: int, avoid_ids: Array) -> Dictionary:
	var p := pool(category, difficulty)
	if p.is_empty():
		p = pool(category, 0)
	if p.is_empty():
		return {}
	var fresh: Array = p.filter(func(t): return not avoid_ids.has(t.get("id", "")))
	if fresh.is_empty():
		fresh = p
	return fresh[randi() % fresh.size()]


func case_by_id(id: String) -> Dictionary:
	for c in cases:
		if String(c.get("id", "")) == id:
			return c
	return {}


func shuffle(arr: Array, rng: RandomNumberGenerator) -> void:
	for i in range(arr.size() - 1, 0, -1):
		var j := rng.randi_range(0, i)
		var tmp: Variant = arr[i]
		arr[i] = arr[j]
		arr[j] = tmp
