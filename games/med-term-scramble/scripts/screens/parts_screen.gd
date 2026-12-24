extends Screen
## One round of the word-part levels (WordParts). params: {pack, level} or {mix: true}.

var pack: Dictionary = {}
var level := ""
var items: Array = []
var turn := 0
var picked := ""            ## the option chosen, or "done" once a build is settled
var built: Array = []       ## indexes of the tray, in the order placed
var tries := 0
var misses := 0
var score := 0
var streak := 0
var best_streak := 0
var results: Array = []
var _started := 0
var _note := ""
var _ok := false


func build() -> void:
	var rng := RandomNumberGenerator.new()
	rng.randomize()
	if bool(params.get("mix", false)):
		items = WordParts.mix_questions(SaveData.due_terms(), SaveData.data["recent"], rng)
	else:
		pack = GameData.pack_by_id(String(params.get("pack", "")))
		level = String(params.get("level", "parts"))
		items = WordParts.level_questions(pack, level, SaveData.data["repairs"].keys(), SaveData.data["recent"], rng)
	Audio.play("start")
	_ask()


func _ask() -> void:
	picked = ""
	built = []
	tries = 0
	_note = ""
	_started = Time.get_ticks_msec()
	scroll.scroll_vertical = 0
	_show()


func _show() -> void:
	for c in content.get_children():
		content.remove_child(c)
		c.queue_free()
	var q: Dictionary = items[turn]
	var bar := top_bar("‹ Leave", "packs")
	bar.add_child(UI.label("%d of %d" % [turn + 1, items.size()], 14, "muted", "mono", false))
	content.add_child(UI.progress_bar(float(turn) / items.size(), "eosin", 8))
	var row := UI.hbox(10)
	content.add_child(row)
	row.add_child(UI.eyebrow("Ten from everywhere" if pack.is_empty() else "%s · %s" % [pack["title"], WordParts.LEVELS[level]["title"]]))
	row.add_child(UI.spacer())
	row.add_child(UI.label(("streak ×%d · " % streak if streak >= 2 else "") + str(score), 16, "hema", "mono", false))
	var qc := UI.card(content, 8, "hema")
	var text := String(q["prompt"])
	qc.add_child(UI.label(text, 34 if text.length() < 18 else (26 if text.length() < 34 else 19), "fg", "display"))
	qc.add_child(UI.label(String(q["ask"]), 16, "muted", "bold"))
	if q["kind"] == "build":
		_tray(q)
	else:
		_options(q)
	if _note != "":
		content.add_child(UI.label(_note, 17, "good" if _ok else "bad", "bold"))
	if picked == "":
		return
	var why := UI.card(content, 6)
	why.add_child(UI.label(String(q["item"]["term"]), 22, "hema", "display"))
	if q["kind"] == "part":
		why.add_child(UI.label(GameData.first_up(q["item"]["means"]) + ".", 15))
	why.add_child(UI.label(String(q["why"]), 15, "muted" if q["kind"] == "part" else "fg"))
	var next := UI.button("Next" if turn + 1 < items.size() else "Finish", "primary", 52)
	next.pressed.connect(_next)
	content.add_child(next)
	_reveal(next)


func _reveal(c: Control) -> void:
	await get_tree().process_frame
	await get_tree().process_frame
	if is_instance_valid(c) and c.is_inside_tree():
		c.grab_focus()
		scroll.ensure_control_visible(c)


func _options(q: Dictionary) -> void:
	for o in q["options"]:
		var text := String(o)
		var b := UI.button(text, "ghost", 52)
		b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		if picked != "":
			b.disabled = true
			if text == String(q["answer"]):
				UI.tint(b, "good")
			elif text == picked:
				UI.tint(b, "bad")
		b.pressed.connect(func(): _choose(text))
		content.add_child(b)


func _choose(text: String) -> void:
	if picked != "":
		return
	picked = text
	_settle(text == String(items[turn]["answer"]))


# ------------------------------------------------------------------ building from parts

func _tray(q: Dictionary) -> void:
	var place := UI.flow(6, true)
	place.custom_minimum_size.y = 58
	content.add_child(place)
	if built.is_empty():
		place.add_child(UI.label("Tap the parts in order", 15, "muted", "body", false))
	for k in built.size():
		var b := UI.button(String(q["tray"][built[k]]), "primary", 52)
		b.add_theme_font_size_override("font_size", 20)
		if picked != "":
			UI.tint(b, "good" if _ok else "bad")
		var at := k
		b.disabled = picked != ""
		b.pressed.connect(func():
			built.remove_at(at)
			_show())
		place.add_child(b)
	var tray := UI.flow(8, true)
	content.add_child(tray)
	for i in (q["tray"] as Array).size():
		var b := UI.button(String(q["tray"][i]), "ghost", 52)
		b.add_theme_font_size_override("font_size", 19)
		b.disabled = built.has(i) or picked != ""
		if picked != "" and (q["item"]["parts"] as Array).has(q["tray"][i]) and not _ok:
			UI.tint(b, "good")
		var j := i
		b.pressed.connect(func(): _place(j))
		tray.add_child(b)


func _place(i: int) -> void:
	if picked != "" or built.has(i):
		return
	built.append(i)
	_note = ""
	var q: Dictionary = items[turn]
	if built.size() < (q["item"]["parts"] as Array).size():
		Audio.play("letter")
		_show()
		return
	var word := "".join(PackedStringArray(built.map(func(k): return q["tray"][k])))
	if word == String(q["answer"]):
		picked = "done"
		_settle(tries == 0)
		return
	tries += 1
	if tries == 1:
		misses += 1
		streak = 0
		Audio.play("wrong")
		_ok = false
		_note = "%s is not it. One more try." % GameData.first_up(word)
		built = []
		_show()
		return
	picked = "done"
	_settle(false)


# ------------------------------------------------------------------ one answer, the end

func _settle(right_first: bool) -> void:
	var q: Dictionary = items[turn]
	var gave := 0
	_ok = right_first or (q["kind"] == "build" and tries == 1)
	if right_first:
		streak += 1
		best_streak = maxi(best_streak, streak)
		gave = int(Scoring.score(2, 0.0, 1.0, streak)["total"])
	elif _ok:
		gave = 50
	else:
		streak = 0
		if tries == 0:
			misses += 1
	score += gave
	_note = "Right. +%d" % gave if right_first else ("Right the second time. +%d" % gave if _ok else ("Not that one. It is %s." % String(q["answer"]) if q["kind"] == "build" else "Not that one."))
	Audio.play(("streak" if streak in [3, 5, 10] else "correct") if _ok else "wrong")
	var t: Dictionary = GameData.by_word[q["item"]["term"]]
	results.append({"id": t["id"], "term": t["term"], "category": t["category"], "correct": right_first, "points": gave,
		"time": (Time.get_ticks_msec() - _started) / 1000.0, "wrong_tries": 0 if right_first else 1})
	_show()


func _next() -> void:
	turn += 1
	if turn < items.size():
		_ask()
		return
	turn -= 1
	var stars := WordParts.stars_for(misses)
	var summary := {"mode": "parts", "mode_title": "Ten from everywhere" if pack.is_empty() else "%s, %s" % [pack["title"], String(WordParts.LEVELS[level]["title"]).to_lower()],
		"score": score, "results": results, "best_streak": best_streak, "stars": stars, "pack": pack.get("id", ""), "level": level}
	var outcome := SaveData.record_round(summary)
	Router.go("results", {"summary": summary, "outcome": outcome, "replay": params})
