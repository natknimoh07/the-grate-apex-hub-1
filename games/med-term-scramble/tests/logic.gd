extends Node
## Checks for the terms and the word-part levels: godot --headless --path . res://tests/logic.tscn

var fails := 0


func check(ok: bool, what: String) -> void:
	if not ok:
		fails += 1
		printerr("FAIL ", what)


func _ready() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	check(GameData.terms.size() > 280 and GameData.packs.size() == 12, "terms and packs loaded (%d)" % GameData.terms.size())
	for t in GameData.terms:
		var w := String(t["term"])
		var letters := true
		for ch in w:
			letters = letters and ch >= "A" and ch <= "Z"
		check(letters and w.length() <= 24, "%s can be unscrambled" % w)
		check(GameData.CATEGORIES.has(t["category"]), "%s: category %s" % [w, t["category"]])
		check(String(t["definition"]) != "" and String(t["clue"]).to_upper().find(w) < 0, "%s: clue does not give it away" % w)
		check(GameData.by_id[t["id"]] == t, "%s: its own id" % w)
	for pack in GameData.packs:
		for level in WordParts.LEVELS:
			for go in 3:
				var qs := WordParts.level_questions(pack, level, [], [], rng)
				check(qs.size() == 10, "%s %s: ten questions (%d)" % [pack["id"], level, qs.size()])
				for q in qs:
					_question(q)
	var missed := ["FEMUR", "ANAEMIA"]
	var mix := WordParts.mix_questions(missed, [], rng)
	check(mix.size() == 10 and mix.filter(func(q): return missed.has(q["item"]["term"])).size() == 2, "missed terms come first, with or without parts")
	for q in mix:
		_question(q)
	await _rounds()
	_progress()
	await _screens()
	print("LOGIC DONE terms=%d failures=%d" % [GameData.terms.size(), fails])
	printerr("LOGIC DONE failures=", fails)
	get_tree().quit(1 if fails > 0 else 0)


func _question(q: Dictionary) -> void:
	var w := String(q["item"]["word"])
	if q["kind"] == "build":
		check("".join(PackedStringArray(q["item"]["parts"])) == w, "%s is its parts" % w)
		check(q["tray"].size() == q["item"]["parts"].size() + 3, "%s: three spare parts" % w)
		for p in q["item"]["parts"]:
			check(q["tray"].has(p), "%s: %s is in the tray" % [w, p])
		return
	var seen := {}
	for o in q["options"]:
		seen[o] = true
	check(seen.size() == 4 and seen.has(q["answer"]), "%s: four different options with the answer (%s)" % [w, q["options"]])


## Plays a level through the screen: all right, then all wrong.
func _rounds() -> void:
	var root := Control.new()
	add_child(root)
	Router.setup(root)
	for level in WordParts.LEVELS:
		for right in [true, false]:
			var s: Control = load("res://scripts/screens/parts_screen.gd").new()
			s.set("params", {"pack": "blood", "level": level})
			add_child(s)
			for i in s.items.size():
				var q: Dictionary = s.items[i]
				if q["kind"] == "build":
					var need: Array = q["item"]["parts"]
					var order: Array = []
					for p in need:
						for k in q["tray"].size():
							if q["tray"][k] == p and not order.has(k):
								order.append(k)
								break
					if not right:
						order.reverse()
					for round in (1 if right else 2):
						for k in order:
							s._place(k)
				else:
					s._choose(q["answer"] if right else q["options"].filter(func(o): return o != q["answer"])[0])
				check(s.picked != "" and s.results.size() == i + 1, "%s: question %d settled" % [level, i + 1])
				if i + 1 < s.items.size():
					s._next()
			check((s.misses == 0) == right and WordParts.stars_for(s.misses) == (3 if right else 1), "%s: stars (%d misses)" % [level, s.misses])
			s.queue_free()
	await get_tree().process_frame


func _progress() -> void:
	var keep := SaveData.data.duplicate(true)
	SaveData.reset_progress()
	var row := {"id": "anemia", "term": "ANAEMIA", "category": "Haematology", "correct": false, "time": 3.0, "points": 0, "wrong_tries": 1}
	SaveData.record_round({"mode": "parts", "mode_title": "Blood, read it", "pack": "blood", "level": "read", "stars": 2, "score": 300, "results": [row]})
	check(SaveData.pack_stars("blood", "read") == 2 and SaveData.due_terms().is_empty(), "stars saved, the missed term waits until tomorrow")
	SaveData.data["repairs"]["ANAEMIA"]["due"] = AppLink.day(-1)
	check(SaveData.due_terms() == ["ANAEMIA"], "then it is due")
	row["correct"] = true
	SaveData.record_round({"mode": "classic", "score": 100, "results": [row]})
	check(SaveData.due_terms().is_empty() and SaveData.data["repairs"]["ANAEMIA"]["due"] == AppLink.day(3), "solving it in a scramble counts too")
	SaveData._take_in({"epoch": SaveData.data["epoch"], "numbers": {"xp": 9000, "s:blood:read": 1, "a:first_diagnosis": 1}, "repairs": {}})
	check(int(SaveData.data["xp"]) == 9000 and SaveData.pack_stars("blood", "read") == 2, "the better of two devices")
	# a second learner on the same browser does not get the first one's stars
	SaveData.data["owner"] = "first"
	SaveData._take_in({"owner": "first", "epoch": SaveData.data["epoch"], "numbers": {"s:blood:parts": 2}, "repairs": {}})
	check(int(SaveData.data["stars"].get("blood:parts", 0)) == 2, "the same learner keeps the stars")
	SaveData._take_in({"owner": "second", "epoch": 0, "numbers": {"s:blood:parts": 1}, "repairs": {}})
	check(SaveData.data["stars"] == {"blood:parts": 1} and SaveData.data["owner"] == "second", "another learner starts from their own account")
	SaveData.data = keep
	# a room whose host leaves goes on with the next player
	Net.room = {"host": "b", "players": {"c": {}, "b": {}, "a": {}}}
	check(Net.next_hosts() == ["a", "c"], "who takes over from the host, in one order for everybody")
	Net.room = {"host": "b", "players": {"b": {}}}
	check(Net.next_hosts().is_empty(), "nobody left to take over")
	Net.room = {}


## Every screen opens, and the results of each kind of round.
func _screens() -> void:
	for id in Router.SCREENS:
		var script: Script = load(Router.SCREENS[id])
		check(script != null and script.can_instantiate(), "%s: the screen's script loads" % id)
	var row := {"id": "anemia", "term": "ANAEMIA", "category": "Haematology", "correct": false, "time": 3.0, "points": 50, "wrong_tries": 1}
	var parts := {"mode": "parts", "mode_title": "Blood, read it", "pack": "blood", "level": "read", "stars": 2, "score": 300, "best_streak": 1, "results": [row]}
	var mix := parts.duplicate()
	mix.merge({"pack": "", "level": "", "mode_title": "Ten from everywhere"}, true)
	var classic := mix.duplicate()
	classic.merge({"mode": "classic", "mode_title": "Classic"}, true)
	var outcome := {"xp_gained": 10, "achievements": [], "rank_up": false}
	# How to play: every page opens, and every try can be done
	var help_host := Control.new()
	add_child(help_host)
	var help := HowTo.open(help_host)
	for n in HowToPages.PAGES.size():
		var try_it: Dictionary = HowToPages.PAGES[n].get("try", {})
		for part in try_it.get("parts", [try_it["options"][0]] if try_it.has("options") else []):
			for b in help.find_children("*", "Button", true, false):
				if (b as Button).text == String(part) and not (b as Button).disabled:
					b.pressed.emit()
					break
		check(try_it.is_empty() or help.solved.has(n), "how to play, page %d can be solved" % (n + 1))
		help._go(1)
	check(bool(SaveData.settings["seen_help"]), "how to play closes at the end and is remembered")
	var visits: Array = [["menu", {}], ["modes", {}], ["packs", {}], ["setup", {"mode": "classic"}], ["cases", {}], ["multiplayer", {}], ["progress", {}], ["settings", {}]]
	for s in [parts, mix, classic]:
		visits.append(["results", {"summary": s, "outcome": outcome, "replay": {}}])
	for v in visits:
		if not Router.SCREENS.has(v[0]):
			continue
		await Router.go(v[0], v[1])
		await get_tree().process_frame
		check(Router.current_name == v[0], "%s opens" % v[0])
