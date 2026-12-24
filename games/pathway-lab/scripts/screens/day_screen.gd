extends Screen
## The last challenge: one liver from dinner to starvation. Set every pathway on or off for each
## state, then answer one question about it. From the lesson "How It All Connects".

const KEY := "day"
var turn := 0
var chosen: Dictionary = {}
var checked := false
var answered := ""
var misses := 0
var _options: Array = []
var _rng := RandomNumberGenerator.new()


func build() -> void:
	_rng.randomize()
	Style.set_accent(Style.DEFAULT_ACCENT)
	theme = Style.theme
	_show()


func _show(keep: bool = false) -> void:
	var at := scroll.scroll_vertical
	for c in content.get_children():
		content.remove_child(c)
		c.queue_free()
	if turn >= PD.day["stages"].size():
		_done()
		return
	var st: Dictionary = PD.day["stages"][turn]
	var valves: Array = (PD.day["valves"] as Array).filter(func(v): return st["open"].has(v["id"]))
	top_bar("‹ Leave", "home")
	content.add_child(UI.eyebrow("One liver · %d of %d" % [turn + 1, PD.day["stages"].size()]))
	content.add_child(UI.title(String(st["time"]), 34))
	content.add_child(UI.label(String(st["scene"]), 16, "muted"))
	content.add_child(UI.pill(String(st["hormone"]), "warn"))
	content.add_child(UI.label("Which pathways run in the liver now?", 18, "fg", "bold"))
	for v in valves:
		_valve(v, st)
	if not checked:
		var b := UI.button("Check the liver" if chosen.size() == valves.size() else "Set every pathway first", "primary", 50)
		b.disabled = chosen.size() < valves.size()
		b.pressed.connect(func():
			checked = true
			var wrong := valves.filter(func(v): return chosen[v["id"]] != st["open"][v["id"]]).size()
			misses += wrong
			Audio.play("wrong" if wrong > 0 else "combo")
			_options = [st["ask"]["right"]] + (st["ask"]["wrong"] as Array)
			PD.shuffle(_options, _rng)
			_show())
		content.add_child(b)
	else:
		_question(st)
	if keep:
		_restore.call_deferred(at)


func _restore(at: int) -> void:
	await get_tree().process_frame
	scroll.scroll_vertical = at


func _valve(v: Dictionary, st: Dictionary) -> void:
	var id := String(v["id"])
	var open := bool(st["open"][id])
	var ok: bool = checked and chosen[id] == open
	var box := UI.card(content, 6, "" if not checked else ("good" if ok else "bad"))
	var row := UI.hbox(10)
	box.add_child(row)
	if checked:
		row.add_child(UI.mark(ok))
	var words := UI.vbox(0)
	row.add_child(words)
	words.add_child(UI.label(String(v["name"]), 16, "fg", "bold"))
	words.add_child(UI.label(String(v["does"]), 13, "muted"))
	if checked:
		row.add_child(UI.pill("On" if open else "Off", "good" if open else "muted"))
		box.add_child(UI.label(String(st["why"][id]), 14, "fg"))
		return
	for on in [true, false]:
		var b := Button.new()
		b.text = "On" if on else "Off"
		b.custom_minimum_size = Vector2(56, 42)
		UI._style_chip(b, chosen.has(id) and chosen[id] == on)
		b.pressed.connect(func():
			Audio.play("tap")
			chosen[id] = on
			_show(true))
		row.add_child(b)


func _question(st: Dictionary) -> void:
	var ask: Dictionary = st["ask"]
	content.add_child(UI.label(String(ask["q"]), 18, "fg", "bold"))
	for o in _options:
		var text := String(o)
		var b := UI.button(text, "ghost", 48)
		b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		if answered != "":
			b.disabled = true
			if text == String(ask["right"]):
				UI.tint(b, "good")
			elif text == answered:
				UI.tint(b, "bad")
		b.pressed.connect(func():
			answered = text
			if text != String(ask["right"]):
				misses += 1
			Audio.play("place" if text == String(ask["right"]) else "wrong")
			_show(true))
		content.add_child(b)
	if answered == "":
		return
	content.add_child(UI.label(String(ask["why"]), 15, "fg"))
	var next := UI.button("Next" if turn + 1 < PD.day["stages"].size() else "Finish", "primary", 50)
	next.pressed.connect(func():
		turn += 1
		chosen = {}
		checked = false
		answered = ""
		scroll.scroll_vertical = 0
		_show())
	content.add_child(next)


func _done() -> void:
	var stars := 3 if misses <= 1 else (2 if misses <= 5 else 1)
	SaveData.record_day(stars)
	Audio.play("win")
	top_bar("‹ Pathways", "home")
	content.add_child(UI.eyebrow("From dinner to starvation"))
	content.add_child(UI.title("The liver made it", 40))
	content.add_child(UI.stars(stars, 34))
	content.add_child(UI.label("Not one mistake." if misses == 0 else "%d of the settings and answers were off. Each one was explained as you went." % misses, 16, "muted"))
	content.add_child(XpNote.new())
	var again := UI.button("Play it again", "soft", 48)
	again.pressed.connect(func(): Router.go("day"))
	content.add_child(again)
	UI.burst(self, Vector2(size.x * 0.5, 220), [Style.c("accent"), Style.c("good"), Style.c("warn"), Color.WHITE], 70, 1.2)
