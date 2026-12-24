extends Node
## The pathways: res://data/pathways.json (the first 70) and res://data/full.json, written from the
## app's own lessons by scripts/games/export-content.mjs. A full pathway takes the place of the
## shorter one with its id, and can also be run and fixed (energy, signals, patients).
## Each pathway: id, name, subj, blurb, color, nodes [{t: type, n: name, i: explanation, h: hint}].
## Types: e = enzyme, m = molecule, s = structure or event, r = protein or channel.

const TYPE_LABEL := {"e": "Enzyme", "m": "Molecule", "s": "Structure / event", "r": "Protein / channel"}
const TYPE_SLOT := {"e": "enzyme", "m": "molecule", "s": "step", "r": "protein"}
const PALETTE := ["#ff9a3c", "#2fc7b8", "#a78bfa", "#ff5d6c", "#f472b6", "#60a5fa", "#34d3ee", "#9acd32",
	"#f5d547", "#fb923c", "#4ade80", "#c084fc", "#38bdf8", "#fbbf24"]

var pathways: Array = []
var by_id: Dictionary = {}
var subjects: Array = []
var day: Dictionary = {}    ## the liver challenge: {valves, stages}

const MODES := {
	"fill": {"title": "Fill the gaps", "about": "Drag the missing enzymes and steps into the chain. Watch out for look-alikes."},
	"arrange": {"title": "Arrange the order", "about": "Every step is shuffled. Put them back in sequence, first to last."},
	"run": {"title": "Run it", "about": "The pathway starts to move. Tap where energy is made and spent, then answer the signals."},
	"fix": {"title": "Fix it", "about": "A patient comes in. Find the broken step, then what piles up behind it."},
}


func _ready() -> void:
	var f := FileAccess.open("res://data/pathways.json", FileAccess.READ)
	var parsed: Variant = JSON.parse_string(f.get_as_text()) if f else null
	if parsed is Dictionary:
		pathways = parsed.get("pathways", [])
	_add_full()
	for i in pathways.size():
		var p: Dictionary = pathways[i]
		if p.get("color") == null or String(p.get("color", "")) == "":
			p["color"] = PALETTE[i % PALETTE.size()]
		var nodes: Array = p["nodes"]
		for j in nodes.size():
			nodes[j]["id"] = String(p["id"]) + str(j)
		for j in p.get("decoys", []).size():
			p["decoys"][j]["id"] = String(p["id"]) + "x" + str(j)
		by_id[String(p["id"])] = p
		if not subjects.has(String(p["subj"])):
			subjects.append(String(p["subj"]))


func _add_full() -> void:
	var f := FileAccess.open("res://data/full.json", FileAccess.READ)
	var parsed: Variant = JSON.parse_string(f.get_as_text()) if f else null
	if not (parsed is Dictionary):
		return
	day = parsed["day"]
	var new_ones: Array = []
	for full in parsed["pathways"]:
		var at := -1
		for i in pathways.size():
			if pathways[i]["id"] == full["id"]:
				at = i
		if at >= 0:
			pathways[at] = full
		else:
			new_ones.append(full)
	pathways = new_ones + pathways


## The ways a pathway can be played.
func modes(p: Dictionary) -> Array:
	var out := ["fill", "arrange"]
	if (p.get("tasks", []) as Array).size() >= 2:
		out.append("run")
	if not (p.get("faults", []) as Array).is_empty():
		out.append("fix")
	return out


func stars_possible(list: Array) -> int:
	return list.reduce(func(n, p): return n + modes(p).size() * 3, 0)


func play(pid: String, mode: String, more: Dictionary = {}) -> void:
	var params := {"pid": pid, "mode": mode}
	params.merge(more)
	Router.go("flow" if mode in ["run", "fix"] else "play", params)


## The index of a step by its name, or -1 (progress is kept by name, so a changed pathway is safe).
func step_of(p: Dictionary, label: String) -> int:
	var nodes: Array = p.get("nodes", [])
	for i in nodes.size():
		if String(nodes[i]["n"]) == label:
			return i
	return -1


func get_pathway(pid: String) -> Dictionary:
	return by_id.get(pid, {})


func color(p: Dictionary) -> Color:
	return Color(String(p.get("color", "#ff9a3c")))


func enzyme_count(p: Dictionary) -> int:
	return (p["nodes"] as Array).filter(func(n): return n["t"] == "e").size()


static func plain(text: String) -> String:
	var out := ""
	for ch in text.to_lower().replace("phosphate", "p"):
		if ch == "(":
			break
		if ch != " " and ch != "-" and ch != "," and ch != "'":
			out += ch
	return out


static func _words(text: String) -> Array:
	return Array(text.to_lower().replace("-", " ").replace("(", " ").replace(")", " ").split(" ", false)).filter(func(w): return w.length() > 3)


## Decoy pieces for a round: real pieces that look as if they could belong. A full pathway has its
## own list, checked against its lesson; for the others they come from pathways of the same subject,
## the most alike names first. Never a piece this pathway has or talks about, under any spelling,
## and never one from a pathway that shares steps with this one (it could be right).
func decoys(p: Dictionary, types: Array, count: int, rng: RandomNumberGenerator) -> Array:
	var own: Array = (p.get("decoys", []) as Array).duplicate()
	if not own.is_empty() and types.has("e"):
		shuffle(own, rng)
		var near := own.filter(func(n): return bool(n["alike"]))
		return (near + own.filter(func(n): return not bool(n["alike"]))).slice(0, count)
	var text := plain(String(p["blurb"]))
	var names: Array = []
	var words := {}
	for n in p["nodes"]:
		names.append(plain(String(n["n"])))
		text += " " + (String(n["n"]) + String(n["i"]) + String(n["h"])).to_lower().replace("phosphate", "p").replace(" ", "").replace("-", "")
		for w in _words(String(n["n"])):
			words[w] = true
	var pool: Array = []
	var seen := {}
	for q in pathways:
		if q == p or String(q["subj"]) != String(p["subj"]):
			continue
		var shared := (q["nodes"] as Array).filter(func(n): return names.has(plain(String(n["n"])))).size()
		if shared >= 2:
			continue
		for n in q["nodes"]:
			var nm := plain(String(n["n"]))
			if seen.has(nm) or not types.has(n["t"]) or text.contains(nm) or names.any(func(x): return x.contains(nm) or nm.contains(x)):
				continue
			seen[nm] = true
			var piece: Dictionary = n.duplicate()
			piece["i"] = "%s It belongs to %s, not here." % [n["i"], q["name"]]
			piece["like"] = _words(String(n["n"])).filter(func(w): return words.has(w)).size() + rng.randf()
			pool.append(piece)
	pool.sort_custom(func(a, b): return a["like"] > b["like"])
	pool = pool.slice(0, count * 4)
	shuffle(pool, rng)
	return pool.slice(0, count)


## Today's pathway: the same for everyone on a given date.
func daily_id() -> String:
	if pathways.is_empty():
		return ""
	var d := Time.get_date_dict_from_system()
	var key := int(d["year"]) * 372 + int(d["month"]) * 31 + int(d["day"])
	var h := (key * 2654435761) % 4294967296
	return String(pathways[h % pathways.size()]["id"])


func search(subject: String, query: String) -> Array:
	var q := query.strip_edges().to_lower()
	return pathways.filter(func(p):
		if subject == "Run and fix":
			if not p.get("full", false):
				return false
		elif subject != "All" and String(p["subj"]) != subject:
			return false
		if q == "":
			return true
		var hay := (String(p["name"]) + " " + String(p["blurb"])).to_lower()
		if hay.find(q) >= 0:
			return true
		for n in p["nodes"]:
			if String(n["n"]).to_lower().find(q) >= 0:
				return true
		return false)


static func shuffle(a: Array, rng: RandomNumberGenerator) -> void:
	for i in range(a.size() - 1, 0, -1):
		var j := rng.randi_range(0, i)
		var t: Variant = a[i]
		a[i] = a[j]
		a[j] = t
