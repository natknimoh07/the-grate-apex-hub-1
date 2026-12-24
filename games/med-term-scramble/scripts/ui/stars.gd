class_name Stars
extends Control
## Three small stars, `on` of them lit. Drawn, because the game's fonts have no star.

var on := 0


func _init(lit: int, size_px: float = 14.0) -> void:
	on = lit
	custom_minimum_size = Vector2(size_px * 4.0, size_px)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	size_flags_vertical = Control.SIZE_SHRINK_CENTER


func _draw() -> void:
	var r := custom_minimum_size.y * 0.5
	for i in 3:
		var pts := PackedVector2Array()
		for k in 10:
			var a := -PI / 2.0 + k * PI / 5.0
			pts.append(Vector2(r + i * r * 2.6, r) + Vector2(cos(a), sin(a)) * (r if k % 2 == 0 else r * 0.45))
		draw_colored_polygon(pts, Style.c("warn") if i < on else Style.c("line"))
