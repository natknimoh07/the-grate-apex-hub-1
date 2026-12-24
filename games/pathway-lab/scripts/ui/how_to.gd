class_name HowTo
extends Control
## "How to play": a few short pages over the current screen, most with something to try.
## The same file is used by all three games; what each page says is in scripts/core/how_to_pages.gd.
##
## A page: {"title", "text", "picture"?, "try"?}. A try is one of
##   {"kind": "order", "ask", "parts": [...in the right order], "ok"}          tap the parts in order
##   {"kind": "choose", "ask", "chain"?, "options": [first one is right], "ok"}   fill the gap
##   {"kind": "dot", "ask", "at": Vector2 (0-1 on the picture), "ok"}          tap the gold dot

var pages: Array = []
var page := 0
var solved: Dictionary = {}
var _box: VBoxContainer
var _scroll: ScrollContainer
var _panel: PanelContainer
var _next: Button


## Opens the pages. They open by themselves once, the first time the game is played.
static func open(host: Control) -> HowTo:
	var h := HowTo.new()
	h.pages = HowToPages.PAGES
	host.add_child(h)
	return h


static func first_time(host: Control) -> void:
	if not bool(SaveData.settings.get("seen_help", false)):
		open(host)


func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	theme = Style.theme
	z_index = 50
	var shade := ColorRect.new()
	shade.color = Color(0, 0, 0, 0.62)
	shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	shade.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(shade)
	_panel = PanelContainer.new()
	_panel.add_theme_stylebox_override("panel", Style.box(Style.c("surface"), Style.c("line"), 20, 1, Vector4(20, 18, 20, 18)))
	add_child(_panel)
	_scroll = ScrollContainer.new()
	_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_panel.add_child(_scroll)
	_box = UI.vbox(14)
	_scroll.add_child(_box)
	resized.connect(_fit)
	_show()


func _fit() -> void:
	var w := minf(520.0, size.x - 24.0)
	_box.custom_minimum_size.x = w - 40.0
	var h := minf(_box.get_combined_minimum_size().y, size.y - 72.0)
	_scroll.custom_minimum_size = Vector2(w - 40.0, h)
	_panel.reset_size()
	_panel.position = ((size - _panel.size) / 2.0).round()


func _show() -> void:
	for c in _box.get_children():
		_box.remove_child(c)
		c.queue_free()
	var p: Dictionary = pages[page]
	var top := UI.hbox(8)
	_box.add_child(top)
	top.add_child(UI.label("How to play · %d of %d" % [page + 1, pages.size()], 13, "muted", "bold", false))
	top.add_child(UI.spacer())
	var skip := UI.button("Close", "ghost", 36)
	skip.pressed.connect(close)
	top.add_child(skip)
	_box.add_child(UI.label(String(p["title"]), 26, "fg", "display"))
	_box.add_child(UI.label(String(p["text"]), 16, "fg"))
	if p.has("picture"):
		_box.add_child(_picture(p))
	if p.has("try") and p["try"]["kind"] != "dot":
		_try(p["try"])
	var row := UI.hbox(10)
	_box.add_child(row)
	if page > 0:
		var back := UI.button("Back", "ghost", 48)
		back.pressed.connect(func(): _go(-1))
		row.add_child(back)
	row.add_child(UI.spacer())
	_next = UI.button("", "primary", 48)
	_next.pressed.connect(func(): _go(1))
	row.add_child(_next)
	_label_next()
	_scroll.scroll_vertical = 0
	_settle()
	UI.fade_in(_box)


## The words wrap only once they know their width, so the card is measured again after a frame or two.
func _settle() -> void:
	_fit()
	for i in 2:
		await get_tree().process_frame
		if not is_inside_tree():
			return
		_fit()


func _label_next() -> void:
	var last := page == pages.size() - 1
	var waiting: bool = pages[page].has("try") and not solved.has(page)
	_next.text = "Start playing" if last else ("Skip this" if waiting else "Next")


func _go(by: int) -> void:
	if page + by >= pages.size():
		close()
		return
	page = maxi(0, page + by)
	_show()


func close() -> void:
	SaveData.settings["seen_help"] = true
	SaveData.save()
	queue_free()


func _solve(note: Label, text: String) -> void:
	solved[page] = true
	Audio.play(HowToPages.RIGHT_SOUND)
	note.text = text
	note.add_theme_color_override("font_color", Style.c("good"))
	_label_next()
	UI.pulse(_next, 1.08)
	_settle()


func _again(note: Label, text: String) -> void:
	Audio.play("wrong")
	note.text = text
	note.add_theme_color_override("font_color", Style.c("bad"))
	_settle()


# ------------------------------------------------------------------ things to try

func _try(t: Dictionary) -> void:
	var v := UI.vbox(10)
	var frame := PanelContainer.new()
	frame.add_theme_stylebox_override("panel", Style.box(Style.c("surface2"), Style.c("line"), 14, 1, Vector4(14, 12, 14, 14)))
	_box.add_child(frame)
	frame.add_child(v)
	v.add_child(UI.label("Try it: " + String(t["ask"]), 16, "fg", "bold"))
	if t["kind"] == "order":
		_try_order(v, t)
	else:
		_try_choose(v, t)


func _try_order(v: VBoxContainer, t: Dictionary) -> void:
	var parts: Array = t["parts"]
	var built := UI.label(" ", 26, "fg", "mono")
	v.add_child(built)
	var tray := UI.flow(8)
	v.add_child(tray)
	var note := UI.label("", 15, "muted", "bold")
	var order := range(parts.size())
	while order[0] == 0:   # never already in the right order
		order.shuffle()
	var at := [0]
	for i in order:
		var b := UI.button(String(parts[i]), "ghost", 50)
		b.focus_mode = Control.FOCUS_NONE
		tray.add_child(b)
		b.pressed.connect(func():
			if solved.has(page):
				return
			if String(parts[i]) != String(parts[at[0]]):
				_again(note, "Not yet. Which one comes %s?" % ("first" if at[0] == 0 else "next"))
				return
			at[0] += 1
			b.disabled = true
			built.text = String(t.get("join", "")).join(PackedStringArray(parts.slice(0, at[0])))
			if at[0] == parts.size():
				_solve(note, String(t["ok"])))
	v.add_child(note)


func _try_choose(v: VBoxContainer, t: Dictionary) -> void:
	var gap: Label = null
	if t.has("chain"):
		for s in t["chain"]:
			var l := UI.label("· · ·" if s == "?" else String(s), 17, "fg", "mono")
			l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
			var cell := PanelContainer.new()
			cell.add_theme_stylebox_override("panel", Style.box(Style.c("surface"), Style.c("line"), 10, 1 if s != "?" else 2, Vector4(10, 8, 10, 8)))
			cell.add_child(l)
			v.add_child(cell)
			if s == "?":
				gap = l
	var note := UI.label("", 15, "muted", "bold")
	var tray := UI.flow(8)
	v.add_child(tray)
	var right := String(t["options"][0])
	var shown: Array = t["options"].duplicate()
	shown.shuffle()
	for o in shown:
		var b := UI.button(String(o), "ghost", 48)
		b.focus_mode = Control.FOCUS_NONE
		tray.add_child(b)
		b.pressed.connect(func():
			if solved.has(page):
				return
			if String(o) != right:
				_again(note, String(t.get("no", "Not that one. Try another.")))
				return
			if gap:
				gap.text = right
			_solve(note, String(t["ok"])))
	v.add_child(note)


## A picture, with a gold dot to tap when the page asks for one.
func _picture(p: Dictionary) -> Control:
	var v := UI.vbox(10)
	var pic := TextureRect.new()
	pic.texture = load(String(p["picture"]))
	pic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	pic.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	pic.custom_minimum_size.y = 230
	pic.clip_contents = true
	v.add_child(pic)
	var t: Dictionary = p.get("try", {})
	if t.get("kind", "") != "dot":
		return v
	var note := UI.label("Try it: " + String(t["ask"]), 16, "fg", "bold")
	v.add_child(note)
	var dot := Button.new()
	dot.focus_mode = Control.FOCUS_NONE
	dot.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	dot.tooltip_text = String(t["ask"])
	dot.size = Vector2(52, 52)
	dot.pivot_offset = Vector2(26, 26)
	for k in ["normal", "hover", "pressed", "focus"]:
		dot.add_theme_stylebox_override(k, Style.box(Color(1.0, 0.784, 0.227, 0.9), Color.WHITE, 99, 3, Vector4.ZERO))
	pic.add_child(dot)
	# the dot stays on its place in the picture however wide the page is (the picture covers its frame)
	var place := func():
		var ts := pic.texture.get_size()
		var k := maxf(pic.size.x / ts.x, pic.size.y / ts.y)
		dot.position = (pic.size - ts * k) / 2.0 + (t["at"] as Vector2) * ts * k - dot.size / 2.0
	pic.resized.connect(place)
	place.call_deferred()
	if not Style.reduced_motion():
		var tw := dot.create_tween().set_loops()
		tw.tween_property(dot, "scale", Vector2(1.15, 1.15), 0.5)
		tw.tween_property(dot, "scale", Vector2.ONE, 0.5)
	dot.pressed.connect(func():
		dot.visible = false
		_solve(note, String(t["ok"])))
	return v
