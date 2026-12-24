class_name FlowMap
extends Control
## A pathway as a map: substances and steps side by side, a chain as a snake and a cycle as a real
## ring, with lights that run along it. Used by Run it and Fix it.
## A cell's state: "" | picked | right | wrong | stopped | high | low.

signal tapped(cell: int)

const CELL_H := 58.0
const GAP := Vector2(24, 26)

var p: Dictionary
var cols := 2
var states: Dictionary = {}
var badges: Dictionary = {}
var seconds := 1.6          ## how long a light takes from one cell to the next
var stop_at := -1           ## the flow ends at this cell (a broken step just after it)
var can_tap: Callable = func(_i): return false

var _spots: Array = []      ## Vector2i(col, row) of each cell
var _edges: Array = []
var _cells: Array = []
var _t := 0.0


func _init(pathway: Dictionary) -> void:
	p = pathway
	size_flags_horizontal = Control.SIZE_EXPAND_FILL
	mouse_filter = Control.MOUSE_FILTER_PASS


func _ready() -> void:
	for i in (p["nodes"] as Array).size():
		var b := Button.new()
		b.text = String(p["nodes"][i]["n"])
		b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		b.clip_text = false
		var j := i
		b.pressed.connect(func(): tapped.emit(j))
		add_child(b)
		_cells.append(b)
	resized.connect(_place)
	_place()
	refresh()


## Every place of a chain (a snake) or of a chain that ends in a ring. Neighbours always touch.
static func layout(total: int, ring: int, columns: int) -> Dictionary:
	var lead := ring if ring >= 0 else total
	var spots: Array = []
	for i in lead:
		var row := i / columns
		var along := i % columns
		spots.append(Vector2i(columns - 1 - along if row % 2 == 1 else along, row))
	var edges: Array = []
	for i in total - 1:
		edges.append(Vector2i(i, i + 1))
	if ring >= 0:
		var count := total - lead
		var across := mini(columns, count / 2)
		var down := count / 2 - across + 2
		var top: int = spots[lead - 1].y + 1
		var start_col: int = spots[lead - 1].x
		var left := mini(start_col, columns - across)
		var loop: Array = []
		for c in across:
			loop.append(Vector2i(left + c, top))
		for r in range(1, down):
			loop.append(Vector2i(left + across - 1, top + r))
		for c in range(across - 2, -1, -1):
			loop.append(Vector2i(left + c, top + down - 1))
		for r in range(down - 2, 0, -1):
			loop.append(Vector2i(left, top + r))
		var first := start_col - left
		for i in count:
			spots.append(loop[(first + i) % count])
		edges.append(Vector2i(total - 1, lead))
	return {"spots": spots, "edges": edges}


func _place() -> void:
	if _cells.is_empty():
		return
	cols = 4 if size.x >= 720.0 else 2
	var l := layout(_cells.size(), int(p.get("ring", -1)), cols)
	_spots = l["spots"]
	_edges = l["edges"]
	var w := (size.x - GAP.x * (cols - 1)) / cols
	var rows := 0
	for i in _cells.size():
		var s: Vector2i = _spots[i]
		rows = maxi(rows, s.y + 1)
		var b: Button = _cells[i]
		b.position = Vector2(s.x * (w + GAP.x), s.y * (CELL_H + GAP.y))
		b.size = Vector2(w, CELL_H)
		b.pivot_offset = b.size * 0.5
	custom_minimum_size.y = rows * (CELL_H + GAP.y) - GAP.y + 10.0
	queue_redraw()


func cell(i: int) -> Button:
	return _cells[i]


func refresh() -> void:
	for i in _cells.size():
		_style(_cells[i], i)
	queue_redraw()


func _style(b: Button, i: int) -> void:
	var step := i % 2 == 1
	var acc := Style.c("accent")
	var state := String(states.get(i, ""))
	var bg := Style.c("surface2").lerp(acc, 0.14) if step else Style.c("surface")
	var border := Color(acc, 0.55) if step else Style.c("line")
	var fg := acc if step else Style.c("fg")
	var bw := 1
	match state:
		"picked":
			border = acc
			bw = 3
		"right":
			border = Style.c("good")
			bg = bg.lerp(Style.c("good"), 0.18)
			bw = 3
		"wrong", "stopped":
			border = Style.c("bad")
			bg = bg.lerp(Style.c("bad"), 0.16)
			bw = 3
		"high":
			border = Style.c("bad")
			bg = Style.c("surface").lerp(Style.c("bad"), 0.28)
			bw = 2
		"low":
			bg = Style.c("bg")
			fg = Style.c("muted")
	var open: bool = can_tap.call(i)
	var box := Style.box(bg, border, 29 if step else 10, bw, Vector4(8, 3, 8, 3))
	var hover := Style.box(bg, acc if open and state == "" else border, 29 if step else 10, maxi(bw, 2) if open else bw, Vector4(8, 3, 8, 3))
	b.add_theme_stylebox_override("normal", box)
	b.add_theme_stylebox_override("hover", hover)
	b.add_theme_stylebox_override("pressed", hover)
	b.focus_mode = Control.FOCUS_ALL if open else Control.FOCUS_NONE
	b.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND if open else Control.CURSOR_ARROW
	for k in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color", "font_hover_pressed_color"]:
		b.add_theme_color_override(k, fg)
	b.add_theme_font_override("font", Style.font("bold"))
	var text := String(p["nodes"][i]["n"])
	if state == "stopped":
		text += " · broken"
	elif state == "high":
		text += " · too much"
	elif state == "low":
		text += " · too little"
	b.text = text
	b.add_theme_font_size_override("font_size", 14 if text.length() <= 26 else (12 if text.length() <= 44 else 10))


func _process(delta: float) -> void:
	if not Style.reduced_motion():
		_t += delta / maxf(0.1, seconds)
		queue_redraw()


func _edge_ends(e: Vector2i) -> Array:
	var a: Button = _cells[e.x]
	var b: Button = _cells[e.y]
	var ca := a.position + a.size * 0.5
	var cb := b.position + b.size * 0.5
	var d := (cb - ca).sign()
	return [ca + d * a.size * 0.5, cb - d * b.size * 0.5]


func _draw() -> void:
	var acc := Style.c("accent")
	for k in _edges.size():
		var e: Vector2i = _edges[k]
		var ends := _edge_ends(e)
		var a: Vector2 = ends[0]
		var b: Vector2 = ends[1]
		var dead := stop_at >= 0 and e.x >= stop_at
		var col := Style.c("line") if dead else acc
		draw_line(a, b, col, 2.5, true)
		var dir := (b - a).normalized()
		var side := Vector2(-dir.y, dir.x) * 5.0
		draw_polyline(PackedVector2Array([b - dir * 7.0 + side, b, b - dir * 7.0 - side]), col, 2.5, true)
		if dead or Style.reduced_motion():
			continue
		draw_circle(a.lerp(b, fmod(_t, 1.0)), 4.5, Style.c("warn"))
	for i in badges.keys():
		var c: Button = _cells[i]
		var f := Style.font("mono")
		var text := String(badges[i])
		var w := f.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, 12).x + 14.0
		var at := Vector2(c.position.x + (c.size.x - w) * 0.5, c.position.y + c.size.y - 6.0)
		draw_style_box(Style.box(Style.c("warn"), Color.TRANSPARENT, 9, 0, Vector4.ZERO), Rect2(at, Vector2(w, 18)))
		draw_string(f, at + Vector2(7, 13), text, HORIZONTAL_ALIGNMENT_LEFT, -1, 12, Style.c("bg") if Style.dark else Color.WHITE)
