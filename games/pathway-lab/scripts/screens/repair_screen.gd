extends Screen
## The steps missed on earlier days, asked again: after 1, 3, 7 and 21 days.

const MOST := 10
var keys: Array = []
var turn := 0
var right := 0
var answered := ""
var _options: Array = []
var _rng := RandomNumberGenerator.new()


func build() -> void:
	_rng.randomize()
	Style.set_accent(Style.DEFAULT_ACCENT)
	theme = Style.theme
	keys = SaveData.due_steps().slice(0, MOST)
	_show()


func _show() -> void:
	for c in content.get_children():
		content.remove_child(c)
		c.queue_free()
	if turn >= keys.size():
		_done()
		return
	var parts := String(keys[turn]).split("|")
	var p := PD.get_pathway(parts[0])
	var i := PD.step_of(p, parts[1])
	var nodes: Array = p["nodes"]
	var label := String(nodes[i]["n"])
	if answered == "":
		var others: Array = nodes.filter(func(n): return String(n["n"]) != label)
		PD.shuffle(others, _rng)
		# the same kind of thing first, so the answer is not given away by its type
		others.sort_custom(func(a, b): return int(a["t"] == nodes[i]["t"]) > int(b["t"] == nodes[i]["t"]))
		_options = [label] + others.slice(0, 3).map(func(n): return String(n["n"]))
		PD.shuffle(_options, _rng)
	top_bar("‹ Leave", "home")
	content.add_child(UI.eyebrow("%s · %d of %d" % [p["name"], turn + 1, keys.size()]))
	var q := "Where does this pathway start?"
	if i > 0:
		q = "What comes straight after %s?" % nodes[i - 1]["n"]
		if i + 1 < nodes.size():
			q = "What comes between %s and %s?" % [nodes[i - 1]["n"], nodes[i + 1]["n"]]
	content.add_child(UI.title(q, 26))
	for o in _options:
		var text := String(o)
		var b := UI.button(text, "ghost", 50)
		b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		if answered != "":
			b.disabled = true
			if text == label:
				UI.tint(b, "good")
			elif text == answered:
				UI.tint(b, "bad")
		b.pressed.connect(func():
			answered = text
			var ok := text == label
			right += int(ok)
			Audio.play("place" if ok else "wrong")
			SaveData.answer_repair(String(keys[turn]), ok)
			_show())
		content.add_child(b)
	if answered == "":
		return
	content.add_child(UI.label(String(nodes[i]["i"]), 15, "fg"))
	var next := UI.button("Next" if turn + 1 < keys.size() else "Finish", "primary", 50)
	next.pressed.connect(func():
		turn += 1
		answered = ""
		scroll.scroll_vertical = 0
		_show())
	content.add_child(next)


func _done() -> void:
	top_bar("‹ Pathways", "home")
	content.add_child(UI.eyebrow("Steps to repair"))
	content.add_child(UI.title("Nothing to repair today" if keys.is_empty() else "%d of %d right" % [right, keys.size()], 38))
	content.add_child(UI.label("Steps you miss come back after 1, 3, 7 and 21 days. The ones you miss again start over tomorrow.", 16, "muted"))
	var left := SaveData.due_steps().size()
	if left > 0:
		var more := UI.button("Do the next %d" % mini(MOST, left), "primary", 48)
		more.pressed.connect(func(): Router.go("repair"))
		content.add_child(more)
