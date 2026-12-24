extends Node
## The link with the GrAte Apex app when the game runs inside it (src/components/explore/game-player.tsx).
## The game sends its progress and finished rounds; the app keeps them on the learner's account, pays
## XP once per level and sends back what other devices did. On its own the game works without it.
##
## Progress is {epoch, numbers, repairs}: every number only grows (the larger one wins), a repair is
## {due, step, at} (the newer one wins), and a newer epoch (Reset progress) replaces everything.

signal progress_received(progress: Dictionary)
signal xp_paid(amount: int)

## What was missed comes back after these many days, then rests.
const REPAIR_DAYS := [1, 3, 7, 21]
const KEEP_REPAIRS := 200

var inside := false
var unseen_xp := 0          ## paid before the results screen was open to show it
var _callback: JavaScriptObject
var _wait := -1.0


func _ready() -> void:
	set_process(false)
	if not OS.has_feature("web"):
		return
	inside = bool(JavaScriptBridge.eval("window.parent !== window", true))
	if not inside:
		return
	_callback = JavaScriptBridge.create_callback(_on_message)
	JavaScriptBridge.get_interface("window").set("grateapexToGame", _callback)
	JavaScriptBridge.eval("window.addEventListener('message', function (e) { if (e.source === window.parent && e.origin === window.location.origin && e.data && e.data.to === 'grateapex-game') window.grateapexToGame(JSON.stringify(e.data)); });", true)
	send.call_deferred({"type": "ready"})


func send(message: Dictionary) -> void:
	if not inside:
		return
	message["from"] = "grateapex-game"
	JavaScriptBridge.eval("window.parent.postMessage(%s, window.location.origin)" % JSON.stringify(message), true)


## A finished round that counts for XP; `key` names the level.
func round_done(key: String, label: String) -> void:
	unseen_xp = 0
	send({"type": "round", "key": key, "label": label})


## Tells the app about new progress, at most once a second.
func progress_changed() -> void:
	if inside:
		_wait = 1.0
		set_process(true)


func _process(delta: float) -> void:
	_wait -= delta
	if _wait <= 0.0:
		set_process(false)
		send({"type": "progress", "progress": SaveData.shared_progress()})


func _on_message(args: Array) -> void:
	var data: Variant = JSON.parse_string(String(args[0])) if not args.is_empty() else null
	if not (data is Dictionary):
		return
	match String(data.get("type", "")):
		"progress":
			if data.get("progress") is Dictionary:
				progress_received.emit(data["progress"])
		"xp":
			unseen_xp = int(data.get("amount", 0))
			xp_paid.emit(unseen_xp)


# ------------------------------------------------------------------ repairs (the same in both games)

static func day(offset: int = 0) -> String:
	var bias := int(Time.get_time_zone_from_system().get("bias", 0)) * 60
	return Time.get_date_string_from_unix_time(int(Time.get_unix_time_from_system()) + bias + offset * 86400)


static func now_ms() -> float:
	return floorf(Time.get_unix_time_from_system() * 1000.0)


static func missed(repairs: Dictionary, key: String) -> void:
	repairs[key] = {"due": day(REPAIR_DAYS[0]), "step": 0, "at": now_ms()}
	if repairs.size() > KEEP_REPAIRS:
		var keys := repairs.keys()
		keys.sort_custom(func(a, b): return float(repairs[a]["at"]) < float(repairs[b]["at"]))
		repairs.erase(keys[0])


## A right answer moves it on (only when it was due); after the last day it rests, marked with no date.
static func right(repairs: Dictionary, key: String) -> void:
	if not repairs.has(key):
		return
	var old: Dictionary = repairs[key]
	if String(old["due"]) == "" or String(old["due"]) > day():
		return
	var step := int(old["step"]) + 1
	repairs[key] = {"due": "" if step >= REPAIR_DAYS.size() else day(REPAIR_DAYS[step]), "step": step, "at": now_ms()}


static func due(repairs: Dictionary) -> Array:
	var today := day()
	var keys := repairs.keys().filter(func(k): return String(repairs[k]["due"]) != "" and String(repairs[k]["due"]) <= today)
	keys.sort_custom(func(a, b): return float(repairs[a]["at"]) < float(repairs[b]["at"]))
	return keys


static func merge_repairs(mine: Dictionary, theirs: Dictionary) -> void:
	for k in theirs.keys():
		var r: Variant = theirs[k]
		if r is Dictionary and r.has("due") and r.has("at") and (not mine.has(k) or float(r["at"]) > float(mine[k]["at"])):
			mine[k] = {"due": String(r["due"]), "step": int(r.get("step", 0)), "at": float(r["at"])}
