extends Node
## Rules checks for every pathway: run with  godot --headless --path . res://tests/logic.tscn

var fails := 0


func check(ok: bool, what: String) -> void:
	if not ok:
		fails += 1
		printerr("FAIL ", what)


## Run it and Fix it: every question points at real cells, and every map is drawn with neighbours side by side.
func _full() -> void:
	var full := PD.pathways.filter(func(p): return p.get("full", false))
	check(full.size() == 15, "15 full pathways")
	for p in full:
		var n: int = (p["nodes"] as Array).size()
		var name := String(p["name"])
		check(PD.modes(p).has("fix"), "%s can be fixed" % name)
		for t in p["tasks"]:
			for c in (t["cells"] if t["kind"] == "tap" else t["accept"] + [t["cell"]]):
				check(int(c) % 2 == 1 and int(c) < n, "%s: task cell %s is a step" % [name, c])
		for f in p["faults"]:
			check(int(f["cell"]) % 2 == 1 and int(f["cell"]) < n and not (f["up"] as Array).is_empty(), "%s: fault %s" % [name, f["name"]])
			for u in f["up"]:
				check(int(u) % 2 == 0 and f["levels"][str(int(u))] == "high", "%s: what piles up is a substance shown as high" % name)
		for cols in [2, 4]:
			var l := FlowMap.layout(n, int(p["ring"]), cols)
			var seen := {}
			for s in l["spots"]:
				check(not seen.has(s) and s.x >= 0 and s.x < cols, "%s: one place each, %d columns" % [name, cols])
				seen[s] = true
			for e in l["edges"]:
				var d: Vector2i = (l["spots"][e.x] - l["spots"][e.y]).abs()
				check(d.x + d.y == 1, "%s: cells %d and %d are neighbours (%d columns)" % [name, e.x, e.y, cols])


## Plays Run it and Fix it to the end through the screen itself: once perfectly, once always wrong.
func _screens() -> void:
	var root := Control.new()
	add_child(root)
	Router.setup(root)
	var play := func(p: Dictionary, mode: String, right: bool) -> Dictionary:
		var s: Control = load("res://scripts/screens/flow_screen.gd").new()
		s.set("params", {"pid": p["id"], "mode": mode})
		s.size = Vector2(420, 780)
		add_child(s)
		var guard := 0
		while guard < 200:
			guard += 1
			var it: Dictionary = s.items[s.turn]
			var last: bool = s.turn + 1 >= s.items.size()
			match s.stage:
				"ask":
					var cells: Array = s._answers(it)
					if right:
						for c in cells:
							s._tap(c)
					else:
						s._tap(range(1, p["nodes"].size(), 2).filter(func(c): return not s._accepted(it).has(c))[0])
					if s.stage == "ask":
						s._check()
				"way":
					s._way(it["effect"])
				"find":
					s._tap(int(it["cell"]) if right else (3 if int(it["cell"]) == 1 else 1))
				"pile":
					s._tap(int(it["up"][0]) if right else range(0, p["nodes"].size(), 2).filter(func(c): return not (it["up"] as Array).has(float(c)))[0])
				"after":
					if last:
						break
					s._next()
		var out := {"misses": s.misses, "turns": s.turn + 1, "items": s.items.size(), "stage": s.stage}
		s.queue_free()
		return out
	for p in PD.pathways.filter(func(q): return q.get("full", false)):
		for mode in ["run", "fix"]:
			if not PD.modes(p).has(mode):
				continue
			var a: Dictionary = play.call(p, mode, true)
			check(a["stage"] == "after" and a["turns"] == a["items"] and a["misses"] == 0, "%s %s: played perfectly (%s)" % [p["name"], mode, a])
			var b: Dictionary = play.call(p, mode, false)
			check(b["stage"] == "after" and b["turns"] == b["items"] and b["misses"] >= b["items"], "%s %s: played badly still ends (%s)" % [p["name"], mode, b])
	await get_tree().process_frame


## Stars, repairs and what goes to the account.
func _progress() -> void:
	var keep := SaveData.data.duplicate(true)
	SaveData.reset_progress()
	var p := PD.get_pathway("full-glycolysis")
	SaveData.record_round({"pid": p["id"], "mode": "run", "score": 500, "stars": 2, "win": true, "missed": [1], "clean": [3]})
	var key := "full-glycolysis|" + String(p["nodes"][1]["n"])
	check(SaveData.stars_total() == 2 and SaveData.completed(p["id"]), "a run counts")
	check(SaveData.data["repairs"].has(key) and SaveData.due_steps().is_empty(), "a missed step waits until tomorrow")
	SaveData.data["repairs"][key]["due"] = AppLink.day(-1)
	check(SaveData.due_steps() == [key], "then it is due")
	SaveData.answer_repair(key, true)
	check(SaveData.data["repairs"][key]["due"] == AppLink.day(3) and SaveData.due_steps().is_empty(), "right: back in 3 days")
	var sent := SaveData.shared_progress()
	check(sent["numbers"]["s:full-glycolysis:run"] == 2, "stars go to the account")
	SaveData._take_in({"epoch": sent["epoch"], "numbers": {"s:tca:fix": 3, "s:full-glycolysis:run": 1}, "repairs": {}})
	check(SaveData.stars("tca", "fix") == 3 and SaveData.stars("full-glycolysis", "run") == 2, "the better stars of two devices")
	SaveData._take_in({"epoch": float(sent["epoch"]) + 1.0, "numbers": {}, "repairs": {}})
	check(SaveData.stars_total() == 0, "a reset on another device clears this one")
	# a second learner on the same browser does not get the first one's stars
	SaveData.data["owner"] = "first"
	SaveData._take_in({"owner": "first", "epoch": SaveData.data["epoch"], "numbers": {"s:tca:drop": 2}, "repairs": {}})
	check(int(SaveData.data["stars"].get("tca:drop", 0)) == 2, "the same learner keeps the stars")
	SaveData._take_in({"owner": "second", "epoch": 0, "numbers": {"s:tca:drop": 1}, "repairs": {}})
	check(SaveData.data["stars"] == {"tca:drop": 1} and SaveData.data["owner"] == "second", "another learner starts from their own account")
	SaveData.data = keep


func _ready() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	check(PD.pathways.size() == 73, "73 pathways loaded (%d)" % PD.pathways.size())
	var steps := 0
	for p in PD.pathways:
		var n: int = (p["nodes"] as Array).size()
		steps += n
		var name := String(p["name"])
		for diff in ["relaxed", "standard", "expert"]:
			# fill: right size, bank has every gap piece plus decoys from elsewhere, perfect play wins with 3 stars
			var r := PathwayRound.new(p, "fill", diff)
			r.setup_fill(rng)
			var k := maxi(3, int(round(n * float(PathwayRound.DIFFICULTY[diff]["gaps"]))))
			check(r.gaps.size() == mini(k, n), "%s %s: %d gaps (want %d)" % [name, diff, r.gaps.size(), k])
			var names := {}
			for nd in p["nodes"]:
				names[nd["n"]] = true
			var decoys := r.bank.filter(func(x): return r.home_of(x) < 0)
			check(decoys.size() <= int(PathwayRound.DIFFICULTY[diff]["decoys"]), "%s: decoy count" % name)
			for d in decoys:
				check(not names.has(d["n"]), "%s: decoy %s is not from this pathway" % [name, d["n"]])
			for i in r.gaps:
				check(r.bank.has(p["nodes"][i]), "%s: gap piece %d is in the bank" % [name, i])
			# one wrong try (if a decoy exists), then all right
			if not decoys.is_empty():
				var res := r.attempt(r.gaps[0], decoys[0])
				check(not res["ok"] and r.wrong == 1 and r.combo == 0, "%s: decoy rejected" % name)
			var total := 0
			for i in r.gaps.duplicate():
				var res2 := r.attempt(i, p["nodes"][i])
				check(res2["ok"], "%s: right piece accepted at %d" % [name, i])
				total += int(res2["points"])
			check(r.over and r.win, "%s %s: filling every gap wins" % [name, diff])
			check(r.stars() == 3, "%s: one slip still gives 3 stars" % name)
			if diff == "relaxed":
				check(not r.timed() and r.left_at_end == 0, "relaxed has no clock")
			else:
				check(r.left_at_end == int(PathwayRound.DIFFICULTY[diff]["time"]), "%s: time bonus counts the whole clock" % name)
			# arrange: shuffled, never already in order; sorting wins
			var a := PathwayRound.new(p, "arrange", diff)
			a.setup_arrange(rng)
			var same := true
			for i in n:
				if a.order[i] != p["nodes"][i]:
					same = false
			check(not same, "%s: arrange starts shuffled" % name)
			var c := a.check()
			check(not a.over and c < n and a.penalty == 30, "%s: a wrong check costs 30" % name)
			var h := a.hint()
			check(not h.is_empty() and a.hints_left == 2, "%s: arrange hint" % name)
			for target in n:
				var cur := a.order.find(p["nodes"][target])
				a.move(cur, target)
			check(a.check() == n and a.over and a.win, "%s %s: sorted order wins" % [name, diff])
			check(a.stars() == 3 if a.wrong + a.hints_used <= 1 else a.stars() == 2, "%s: arrange stars" % name)
		# every decoy: not in the pathway under another spelling
		for d in PD.decoys(p, ["e", "m", "s", "r"], 3, rng):
			for nd in p["nodes"]:
				check(PD.plain(d["n"]) != PD.plain(nd["n"]), "%s: decoy %s is really a step" % [name, d["n"]])
	_full()
	await _screens()
	_progress()
	# timing out
	var p0: Dictionary = PD.pathways[0]
	var t := PathwayRound.new(p0, "fill", "standard")
	t.setup_fill(rng)
	check(not t.tick(179.0), "clock still running at 1 s")
	check(t.tick(2.0) and t.over and not t.win and t.stars() == 0, "time running out ends the round")
	check(t.summary()["missed"].size() == t.gaps.size(), "unfilled gaps count as missed")
	# hints: cost, second-level hint gives letters, no hints after 3
	var hh := PathwayRound.new(p0, "fill", "standard")
	hh.setup_fill(rng)
	hh.score = 200
	var first := hh.hint()
	check(hh.score == 175, "fill hint costs 25")
	var second := hh.hint()
	check(String(second["text"]).find("starts with") >= 0, "second hint on the same gap gives the first letters")
	hh.hint()
	check(hh.hint().is_empty() and hh.hints_left == 0, "only 3 hints")
	# practising missed steps hides exactly those steps first
	var f := PathwayRound.new(p0, "fill", "standard")
	f.setup_fill(rng, [1, 3])
	check(f.gaps.has(1) and f.gaps.has(3), "focus steps are among the gaps")
	# combo scoring
	var cb := PathwayRound.new(p0, "fill", "standard")
	cb.setup_fill(rng)
	var pts: Array = []
	for i in cb.gaps.duplicate():
		pts.append(int(cb.attempt(i, p0["nodes"][i])["points"]))
	check(pts[0] == 100 and pts[1] == 120 and pts[2] == 140, "combo: 100, 120, 140 ... (%s)" % str(pts))
	# arrange: marks stay only on steps that did not move
	var m := PathwayRound.new(p0, "arrange", "standard")
	m.setup_arrange(rng)
	m.check()
	var before := m.marks.size()
	m.move(0, 1)
	check(m.marks.size() == before - 2, "moving one step clears the marks of the two steps that changed place")
	# daily pathway is stable
	check(PD.daily_id() == PD.daily_id() and PD.by_id.has(PD.daily_id()), "daily pathway")
	# search finds steps too
	check(PD.search("All", "pyruvate kinase").size() >= 1, "search matches step names")
	check(PD.search("Anatomy", "").size() == 17, "subject filter")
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
	print("LOGIC DONE steps=%d failures=%d" % [steps, fails])
	printerr("LOGIC DONE failures=", fails)
	get_tree().quit(1 if fails > 0 else 0)
