extends Control
## Run it and Fix it: the finished pathway moves on a map (FlowMap).
## Run: tap the steps that make or spend energy, then the step each signal acts on and which way.
## Fix: read the patient, tap the broken step, then what piles up behind it.
## The questions come from data/full.json (the lessons' own facts). params: pid, mode.

const MOST_CASES := 5
const SPEED := {"faster": 0.6, "slower": 4.5}

var params: Dictionary = {}
var p: Dictionary
var pid := ""
var mode := "run"
var items: Array = []
var turn := 0
var stage := "ask"          ## run: ask, way, after. fix: find, pile, after.
var picked: Array = []
var misses := 0
var combo := 0
var best_combo := 0
var score := 0
var missed: Dictionary = {}
var show_energy := false

var _map: FlowMap
var _scroll: ScrollContainer
var _bar: ProgressBar
var _count: Label
var _sums: Label
var _tray: VBoxContainer
var _back: Button
var _armed := false


func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	pid = String(params.get("pid", ""))
	mode = String(params.get("mode", "run"))
	p = PD.get_pathway(pid)
	if p.is_empty() or not PD.modes(p).has(mode):
		Router.go.call_deferred("home")
		return
	if mode == "run":
		items = p["tasks"]
	else:
		var rng := RandomNumberGenerator.new()
		rng.randomize()
		items = (p["faults"] as Array).duplicate()
		PD.shuffle(items, rng)
		items = items.slice(0, MOST_CASES)
		stage = "find"
	Style.set_accent(PD.color(p))
	theme = Style.theme
	add_child(LabBackground.new())
	_build()
	resized.connect(_margins)
	_render()
	Audio.play("start")


var _margin: MarginContainer


func _margins() -> void:
	var side := int(maxf(14.0, (size.x - 1000.0) / 2.0))
	for k in ["margin_left", "margin_right"]:
		_margin.add_theme_constant_override(k, side)


func _build() -> void:
	_margin = MarginContainer.new()
	_margin.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_margin.add_theme_constant_override("margin_top", 10)
	_margin.add_theme_constant_override("margin_bottom", 10)
	add_child(_margin)
	_margins()
	var v := UI.vbox(10)
	_margin.add_child(v)
	var top := UI.hbox(10)
	v.add_child(top)
	_back = UI.button("‹ Leave", "ghost", 38)
	_back.pressed.connect(_leave)
	top.add_child(_back)
	var name_label := UI.label("%s: %s" % [p["name"], "run it" if mode == "run" else "fix it"], 19, "fg", "display")
	name_label.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	top.add_child(name_label)
	var row := UI.hbox(10)
	v.add_child(row)
	_bar = UI.progress_bar(0.0, "accent", 8)
	_bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	row.add_child(_bar)
	_count = UI.label("", 12, "muted", "mono", false)
	row.add_child(_count)
	_sums = UI.label("", 13, "warn", "mono")
	_sums.visible = false
	v.add_child(_sums)

	_scroll = ScrollContainer.new()
	_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	v.add_child(_scroll)
	add_child(TouchScroll.new(_scroll))
	var inner := MarginContainer.new()
	inner.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	inner.add_theme_constant_override("margin_left", 2)
	inner.add_theme_constant_override("margin_right", 10)
	inner.add_theme_constant_override("margin_top", 4)
	_scroll.add_child(inner)
	var iv := UI.vbox(8)
	inner.add_child(iv)
	_map = FlowMap.new(p)
	_map.can_tap = _can_tap
	_map.tapped.connect(_tap)
	iv.add_child(_map)
	if String(p.get("back", "")) != "":
		iv.add_child(UI.label(String(p["back"]), 13, "muted"))

	var bottom := PanelContainer.new()
	bottom.add_theme_stylebox_override("panel", Style.box(Style.c("surface"), Style.c("line"), 16, 1, Vector4(14, 12, 14, 12)))
	v.add_child(bottom)
	_tray = UI.vbox(10)
	bottom.add_child(_tray)


func _can_tap(i: int) -> bool:
	if mode == "run":
		return stage == "ask" and i % 2 == 1
	return (stage == "find" and i % 2 == 1) or (stage == "pile" and i % 2 == 0)


# ================================================================== drawing one turn

func _render(note: String = "", kind: String = "") -> void:
	var it: Dictionary = items[turn]
	_bar.value = float(turn) / items.size()
	_count.text = "%d of %d · %s" % [turn, items.size(), "no misses" if misses == 0 else ("1 miss" if misses == 1 else "%d misses" % misses)]
	_sums.visible = show_energy and String(p["sums"]) != ""
	_sums.text = "FOR %s: %s" % [String(p["per"]).to_upper(), p["sums"]]
	_map.badges.clear()
	if show_energy:
		for k in p["energy"].keys():
			_map.badges[int(k)] = p["energy"][k]
	_map.states = _states(it)
	_map.stop_at = -1
	_map.seconds = 1.6
	if mode == "fix" and stage != "find":
		_map.stop_at = int(it["cell"]) - 1
	if mode == "run" and stage == "after" and it["kind"] == "signal":
		_map.seconds = SPEED[it["effect"]]
	_map.refresh()

	for c in _tray.get_children():
		_tray.remove_child(c)
		c.queue_free()
	if note != "":
		_tray.add_child(UI.label(note, 15, "good" if kind == "good" else "bad", "body"))
	match stage:
		"ask":
			_tray.add_child(UI.label(String(it["q"]) if it["kind"] == "tap" else "%s. Tap the step it acts on." % it["label"], 17, "fg", "bold"))
			if it["kind"] == "tap" and (it["cells"] as Array).size() > 1:
				var b := UI.button("Check (%d of %d chosen)" % [picked.size(), (it["cells"] as Array).size()], "primary", 46)
				b.disabled = picked.is_empty()
				b.pressed.connect(_check)
				_tray.add_child(b)
		"way":
			_tray.add_child(UI.label("%s: does the step run faster or slower?" % it["label"], 17, "fg", "bold"))
			var row := UI.hbox(10)
			_tray.add_child(row)
			for way in ["faster", "slower"]:
				var b := UI.button(String(way).capitalize(), "soft", 46)
				b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
				var w := String(way)
				b.pressed.connect(func(): _way(w))
				row.add_child(b)
		"find":
			var who := UI.label("PATIENT %d" % (turn + 1), 11, "accent", "mono", false)
			_tray.add_child(who)
			_tray.add_child(UI.label(String(it["sign"]) + ".", 16, "fg"))
			_tray.add_child(UI.label("Which step is broken? Tap it.", 17, "fg", "bold"))
		"pile":
			_tray.add_child(UI.label(String(it["ask"]) + " Tap it on the map.", 17, "fg", "bold"))
		"after":
			var last := turn + 1 >= items.size()
			var b := UI.button("Finish" if last else ("Next" if mode == "run" else "Next patient"), "primary", 46)
			b.pressed.connect(_next)
			_tray.add_child(b)
			b.grab_focus.call_deferred()
	UI.fade_in(_tray, 0.15)


func _answers(it: Dictionary) -> Array:
	return (it["cells"] as Array).map(func(c): return int(c)) if it["kind"] == "tap" else [int(it["cell"])]


func _accepted(it: Dictionary) -> Array:
	return _answers(it) if it["kind"] == "tap" else (it["accept"] as Array).map(func(c): return int(c))


func _states(it: Dictionary) -> Dictionary:
	var s := {}
	if mode == "run":
		if stage == "after":
			for c in picked:
				if not _accepted(it).has(c):
					s[c] = "wrong"
			for c in _answers(it):
				s[c] = "right"
		else:
			for c in picked:
				s[c] = "picked"
		return s
	if stage == "after":
		for k in it["levels"].keys():
			s[int(k)] = it["levels"][k]
	elif stage == "find":
		for c in picked:
			s[c] = "wrong"
	if stage != "find":
		s[int(it["cell"])] = "stopped"
	return s


# ================================================================== answers

func _good(at: int) -> void:
	combo += 1
	best_combo = maxi(best_combo, combo)
	var pts := 100 + mini(80, 20 * (combo - 1))
	score += pts
	Audio.play("combo" if combo >= 3 else "place")
	_pop("+%d" % pts, at, "good")
	if combo >= 3:
		UI.burst(self, _center(at), [Style.c("accent"), Style.c("good"), Color.WHITE], 24, 0.6)


func _bad(at: int, cells: Array) -> void:
	combo = 0
	misses += 1
	score = maxi(0, score - 15)
	for c in cells:
		missed[int(c)] = true
	Audio.play("wrong")
	_pop("-15", at, "bad")
	UI.shake(_map.cell(at))


func _center(i: int) -> Vector2:
	return _map.cell(i).get_global_rect().get_center() - global_position


func _pop(text: String, i: int, color: String) -> void:
	UI.float_text(self, text, _center(i), color)


func _tap(i: int) -> void:
	if not _can_tap(i):
		return
	var it: Dictionary = items[turn]
	if mode == "fix":
		_tap_fix(i, it)
		return
	var cells := _answers(it)
	if it["kind"] == "tap" and cells.size() > 1:
		if picked.has(i):
			picked.erase(i)
		else:
			picked.append(i)
		Audio.play("tap")
		_render()
		return
	picked = [i]
	if it["kind"] == "tap":
		_settle(i == cells[0], i, cells, String(it["why"]))
	elif not _accepted(it).has(i):
		_settle(false, i, cells, "It acts on %s, which runs %s. %s" % [_name(cells[0]), it["effect"], it["why"]])
	else:
		Audio.play("tap")
		stage = "way"
		_render("Yes, it acts on %s. Which way?" % _name(i), "good")


func _name(i: int) -> String:
	return String(p["nodes"][i]["n"])


func _check() -> void:
	var it: Dictionary = items[turn]
	var cells := _answers(it)
	var ok := picked.size() == cells.size() and picked.all(func(c): return cells.has(c))
	_settle(ok, picked[0], cells.filter(func(c): return not picked.has(c)), String(it["why"]))


func _way(w: String) -> void:
	var it: Dictionary = items[turn]
	_settle(w == String(it["effect"]), picked[0], [int(it["cell"])], "It runs %s: watch the flow. %s" % [it["effect"], it["why"]])


func _settle(ok: bool, at: int, cells: Array, why: String) -> void:
	if ok:
		_good(at)
	else:
		_bad(at, cells)
	stage = "after"
	_render(("Right. " if ok else "Not quite. ") + why, "good" if ok else "bad")


func _tap_fix(i: int, it: Dictionary) -> void:
	var broken := int(it["cell"])
	if stage == "find":
		if i == broken:
			if picked.is_empty():
				_good(i)
			else:
				Audio.play("place")
			picked = []
			stage = "pile"
			_render("Found it: %s." % it["name"], "good")
			return
		_bad(i, [broken])
		if picked.is_empty():
			picked = [i]
			_render(("Not that one. The break is %s. %s" % ["earlier" if broken < i else "later", it["hint"]]).strip_edges(), "bad")
			return
		picked = []
		stage = "pile"
		_render("It is %s: %s." % [it["enzyme"], it["name"]], "bad")
		_scroll.ensure_control_visible(_map.cell(broken))
		return
	var up: Array = (it["up"] as Array).map(func(c): return int(c))
	var ok := up.has(i)
	if ok:
		_good(i)
	else:
		_bad(i, [broken])
	stage = "after"
	_render(("Right. " if ok else "No: %s, just behind the break. " % _name(up[0])) + String(it["why"]), "good" if ok else "bad")


func _next() -> void:
	if mode == "run" and items[turn]["kind"] == "tap" and (turn + 1 >= items.size() or items[turn + 1]["kind"] != "tap"):
		show_energy = true
	turn += 1
	if turn >= items.size():
		_finish()
		return
	picked = []
	stage = "ask" if mode == "run" else "find"
	_render()


func _finish() -> void:
	turn = items.size() - 1
	Audio.play("win")
	UI.burst(self, Vector2(size.x * 0.5, size.y * 0.4), [Style.c("accent"), Style.c("good"), Style.c("warn"), Color.WHITE], 70, 1.2)
	var total := items.size() * (1 if mode == "run" else 2)
	var tested: Array = []
	for it in items:
		for c in (_answers(it) if mode == "run" else [int(it["cell"])]):
			if not tested.has(c):
				tested.append(c)
	var s := {"pid": pid, "mode": mode, "difficulty": "relaxed", "score": score,
		"stars": 3 if misses == 0 else (2 if misses <= 2 else 1), "win": true,
		"accuracy": int(round(100.0 * total / (total + misses))), "time_used": 0, "timed": false, "hints_used": 0,
		"wrong": misses, "best_combo": best_combo, "missed": missed.keys(), "gaps": [],
		"clean": tested.filter(func(c): return not missed.has(c))}
	var saved := SaveData.record_round(s)
	await get_tree().create_timer(0.0 if Style.reduced_motion() else 0.6).timeout
	Router.go("results", {"summary": s, "new_best": saved["new_best"], "daily": saved["daily"]})


func _leave() -> void:
	if turn == 0 or _armed:
		Router.go("pathway", {"pid": pid})
		return
	_armed = true
	_back.text = "Leave this round?"
	get_tree().create_timer(3.0).timeout.connect(func():
		if is_instance_valid(_back):
			_armed = false
			_back.text = "‹ Leave")
