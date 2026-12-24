extends Screen
## Word parts: twelve packs of terms, four levels each, and ten from everywhere.


func build() -> void:
	top_bar("‹ Back", "modes")
	content.add_child(UI.eyebrow("Word parts"))
	content.add_child(UI.title("Crack the code"))
	content.add_child(UI.label("Most medical words are built from a few parts. Learn the parts and you can read a term you have never seen.", 16, "muted"))
	var due := SaveData.due_terms().size()
	var mix := UI.card(content, 10, "eosin")
	mix.add_child(UI.label("Ten from everywhere", 22, "fg", "display"))
	mix.add_child(UI.label("Starts with the %d you missed before." % due if due > 0 else "A mixed round. Terms you miss, here or in a scramble, come back after 1, 3, 7 and 21 days.", 15, "muted"))
	var go := UI.button("Play ten", "primary", 48)
	go.pressed.connect(func(): Router.go("parts", {"mix": true}))
	mix.add_child(go)
	for p in GameData.packs:
		_pack(p)


func _pack(p: Dictionary) -> void:
	var id := String(p["id"])
	var v := UI.card(content, 8)
	var head := UI.hbox(10)
	v.add_child(head)
	head.add_child(UI.label(String(p["title"]), 21, "fg", "display"))
	var total := 0
	for l in WordParts.LEVELS:
		total += SaveData.pack_stars(id, l)
	head.add_child(UI.label("%d / 12" % total, 14, "eosin" if total > 0 else "muted", "mono", false))
	v.add_child(UI.label("%s. %d terms." % [p["about"], (p["terms"] as Array).size()], 14, "muted"))
	var grid := GridContainer.new()
	grid.columns = 4 if column_width() >= 620 else 2
	grid.add_theme_constant_override("h_separation", 8)
	grid.add_theme_constant_override("v_separation", 8)
	v.add_child(grid)
	for l in WordParts.LEVELS:
		var level := String(l)
		var n := SaveData.pack_stars(id, level)
		var b := UI.button(String(WordParts.LEVELS[level]["title"]), "ghost", 62)
		b.add_theme_font_size_override("font_size", 15)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.tooltip_text = String(WordParts.LEVELS[level]["about"])
		b.pressed.connect(func(): Router.go("parts", {"pack": id, "level": level}))
		grid.add_child(b)
		# the stars sit in the bottom of the button
		var s := Stars.new(n, 12)
		s.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
		s.position -= Vector2(24, 16)
		b.add_child(s)
