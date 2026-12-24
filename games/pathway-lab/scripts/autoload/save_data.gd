extends Node
## Everything the game remembers, in one file on this device (user://pathway_lab_save.json):
## settings, best score and stars per pathway and mode, which pathways were studied,
## the steps a learner keeps missing, recent rounds and the daily-pathway streak.

signal changed

const SAVE_PATH := "user://pathway_lab_save.json"
const VERSION := 2

var data: Dictionary = {}

var settings: Dictionary:
	get: return data["settings"]


func _ready() -> void:
	data = _defaults()
	_merge(data, _read())
	if int(data["version"]) < VERSION:
		# the full pathways took the place of shorter ones: their old step numbers mean nothing now
		for pid in data["missed"].keys():
			if PD.get_pathway(pid).get("full", false):
				data["missed"].erase(pid)
		data["version"] = VERSION
	AppLink.progress_received.connect(_take_in)


func _defaults() -> Dictionary:
	return {
		"version": 1,
		"settings": {"sfx": true, "music": false, "volume": 0.8, "music_volume": 0.3, "theme": "auto",
			"reduced_motion": false, "seen_help": false, "difficulty": "standard"},
		"best": {},        # "<pathway>:<mode>" -> best score
		"stars": {},       # "<pathway>:<mode>" -> best stars (0-3)
		"studied": {},     # pathway -> true once Learn mode was finished
		"missed": {},      # pathway -> {step index (as text): times missed}
		"recent": [],      # last rounds, newest first
		"rounds": 0,
		"repairs": {},     # "<pathway>|<step name>" -> {due, step, at}: comes back after 1, 3, 7, 21 days
		"day": 0,          # best stars of the liver challenge
		"owner": "",      # the account this copy belongs to
		"epoch": 0,        # when progress was last reset
		"daily": {"last": "", "streak": 0, "best_streak": 0},
	}


func _merge(base: Dictionary, incoming: Dictionary) -> void:
	for k in incoming.keys():
		if base.has(k) and base[k] is Dictionary and incoming[k] is Dictionary:
			_merge(base[k], incoming[k])
		else:
			base[k] = incoming[k]


func _read() -> Dictionary:
	if not FileAccess.file_exists(SAVE_PATH):
		return {}
	var f := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if f == null:
		return {}
	var parsed: Variant = JSON.parse_string(f.get_as_text())
	return parsed if parsed is Dictionary else {}


func save() -> void:
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(data))
	AppLink.progress_changed()
	changed.emit()


# ------------------------------------------------------------------ results

func best(pid: String, mode: String) -> int:
	return int(data["best"].get(pid + ":" + mode, 0))


func stars(pid: String, mode: String) -> int:
	return int(data["stars"].get(pid + ":" + mode, 0))


func best_any(pid: String) -> int:
	return PD.MODES.keys().reduce(func(n, m): return maxi(n, best(pid, m)), 0)


func stars_total() -> int:
	return PD.pathways.reduce(func(n, p): return n + stars_of(p), 0)


func stars_of(p: Dictionary) -> int:
	return PD.modes(p).reduce(func(n, m): return n + stars(String(p["id"]), m), 0)


## A pathway counts as complete once any mode has been won.
func completed(pid: String) -> bool:
	return PD.MODES.keys().any(func(m): return stars(pid, m) > 0)


func is_studied(pid: String) -> bool:
	return bool(data["studied"].get(pid, false))


func mark_studied(pid: String) -> void:
	data["studied"][pid] = true
	save()


## Saves one finished round. Returns {"new_best": bool, "daily": bool (the daily pathway was done today)}.
func record_round(r: Dictionary) -> Dictionary:
	var pid := String(r["pid"])
	var key := pid + ":" + String(r["mode"])
	var score := int(r["score"])
	var new_best := score > int(data["best"].get(key, 0))
	if new_best:
		data["best"][key] = score
	data["stars"][key] = maxi(int(data["stars"].get(key, 0)), int(r["stars"]))
	# steps missed this round are remembered; steps got right first time are slowly forgiven
	var m: Dictionary = data["missed"].get(pid, {})
	for i in r.get("missed", []):
		m[str(i)] = int(m.get(str(i), 0)) + 1
	for i in r.get("clean", []):
		if m.has(str(i)):
			m[str(i)] = int(m[str(i)]) - 1
			if int(m[str(i)]) <= 0:
				m.erase(str(i))
	data["missed"][pid] = m
	var nodes: Array = PD.get_pathway(pid)["nodes"]
	for i in r.get("missed", []):
		AppLink.missed(data["repairs"], "%s|%s" % [pid, nodes[int(i)]["n"]])
	for i in r.get("clean", []):
		AppLink.right(data["repairs"], "%s|%s" % [pid, nodes[int(i)]["n"]])
	data["rounds"] = int(data["rounds"]) + 1
	var recent: Array = data["recent"]
	recent.push_front({"pid": pid, "mode": r["mode"], "score": score, "stars": r["stars"], "win": r["win"], "day": today()})
	while recent.size() > 12:
		recent.pop_back()
	var daily := false
	if bool(r["win"]) and pid == PD.daily_id():
		daily = _mark_daily()
	save()
	if bool(r["win"]):
		AppLink.round_done(key, "%s, %s" % [PD.get_pathway(pid)["name"], String(PD.MODES[r["mode"]]["title"]).to_lower()])
	return {"new_best": new_best, "daily": daily}


## Step indexes the learner has missed more than once lately, most-missed first.
func weak_steps(pid: String) -> Array:
	var m: Dictionary = data["missed"].get(pid, {})
	var out: Array = []
	for k in m.keys():
		out.append([int(k), int(m[k])])
	out.sort_custom(func(a, b): return a[1] > b[1])
	return out.map(func(x): return x[0])


# ------------------------------------------------------------------ repairs, the liver, the account

## Steps waiting to be asked again today, the longest waiting first.
func due_steps() -> Array:
	return AppLink.due(data["repairs"]).filter(func(k):
		var parts := String(k).split("|")
		return parts.size() == 2 and PD.step_of(PD.get_pathway(parts[0]), parts[1]) >= 0)


func answer_repair(key: String, ok: bool) -> void:
	if ok:
		AppLink.right(data["repairs"], key)
	else:
		AppLink.missed(data["repairs"], key)
	save()


func record_day(n: int) -> void:
	data["day"] = maxi(int(data["day"]), n)
	save()
	AppLink.round_done("day", "one liver, from dinner to starvation")


## What the learner's account keeps (see AppLink).
func shared_progress() -> Dictionary:
	var n := {}
	for k in data["stars"].keys():
		n["s:" + String(k)] = int(data["stars"][k])
	for k in data["best"].keys():
		n["b:" + String(k)] = int(data["best"][k])
	for k in data["studied"].keys():
		n["t:" + String(k)] = 1
	if int(data["day"]) > 0:
		n["day"] = int(data["day"])
	return {"epoch": data["epoch"], "numbers": n, "repairs": data["repairs"]}


func _take_in(p: Dictionary) -> void:
	var epoch := float(p.get("epoch", 0))
	# another learner on this browser starts from their own account, not from the last one's stars
	var owner := String(p.get("owner", ""))
	if owner != "" and owner != String(data["owner"]):
		if String(data["owner"]) != "":
			_clear()
			data["epoch"] = epoch
		data["owner"] = owner
		save()
	AppLink.progress_changed()   # the account may lack what was done here
	if epoch < float(data["epoch"]):
		return
	var before := JSON.stringify(shared_progress())
	if epoch > float(data["epoch"]):
		_clear()
		data["epoch"] = epoch
	var n: Dictionary = p.get("numbers", {})
	for k in n.keys():
		var key := String(k)
		var v := int(n[k])
		if key.begins_with("s:"):
			data["stars"][key.substr(2)] = maxi(v, int(data["stars"].get(key.substr(2), 0)))
		elif key.begins_with("b:"):
			data["best"][key.substr(2)] = maxi(v, int(data["best"].get(key.substr(2), 0)))
		elif key.begins_with("t:"):
			data["studied"][key.substr(2)] = true
		elif key == "day":
			data["day"] = maxi(v, int(data["day"]))
	AppLink.merge_repairs(data["repairs"], p.get("repairs", {}))
	if JSON.stringify(shared_progress()) == before:
		return
	save()
	if Router.current_name == "home":
		Router.go("home", Router.current_params)


# ------------------------------------------------------------------ daily pathway

static func today() -> String:
	return Time.get_date_string_from_system()


func daily_done() -> bool:
	return String(data["daily"]["last"]) == today()


func daily_streak() -> int:
	var d: Dictionary = data["daily"]
	var last := String(d["last"])
	if last == today() or last == _yesterday():
		return int(d["streak"])
	return 0


func _mark_daily() -> bool:
	var d: Dictionary = data["daily"]
	if String(d["last"]) == today():
		return false
	d["streak"] = int(d["streak"]) + 1 if String(d["last"]) == _yesterday() else 1
	d["best_streak"] = maxi(int(d["best_streak"]), int(d["streak"]))
	d["last"] = today()
	return true


static func _yesterday() -> String:
	var t := Time.get_unix_time_from_system() - 86400.0
	return Time.get_date_string_from_unix_time(int(t) + _utc_offset())


static func _utc_offset() -> int:
	return int(Time.get_time_zone_from_system().get("bias", 0)) * 60


func reset_progress() -> void:
	_clear()
	data["epoch"] = AppLink.now_ms()
	save()


func _clear() -> void:
	var keep: Dictionary = settings.duplicate(true)
	var owner := String(data["owner"])
	data = _defaults()
	data["owner"] = owner
	data["version"] = VERSION
	data["settings"] = keep
