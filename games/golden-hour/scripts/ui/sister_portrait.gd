class_name SisterPortrait
extends Control
## Sister Rebecca's face: a round picture of her own model, rendered by
## scripts/games/golden-hour-art/export_portrait.gd as three frames (calm, blinking, speaking).
## She blinks, and speaks for a moment when she first appears.

const STRIP := "res://assets/ward/rebecca_portrait.webp"
const ROUND := "shader_type canvas_item;
uniform vec4 ring : source_color = vec4(0.2, 0.25, 0.25, 1.0);
uniform float cell = 0.0;
void fragment() {
	float d = distance(UV, vec2(0.5)) * 2.0;
	float w = fwidth(d);
	COLOR = texture(TEXTURE, vec2((UV.x * 0.996 + 0.002 + cell) / 3.0, UV.y));
	COLOR.rgb = mix(COLOR.rgb, ring.rgb, smoothstep(0.93 - w, 0.93, d));
	COLOR.a = 1.0 - smoothstep(1.0 - w, 1.0, d);
}"

static var _strip: Texture2D   ## kept here: a picture nobody holds is freed as soon as it is drawn

var talk_time := 1.6
var _t := 0.0
var _blink := 0.0
var _next_blink := 1.5
var _mat := ShaderMaterial.new()


func _init(size_px: int = 42) -> void:
	custom_minimum_size = Vector2(size_px, size_px)
	size_flags_vertical = Control.SIZE_SHRINK_BEGIN
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_next_blink = 0.8 + randf() * 2.5
	_mat.shader = Shader.new()
	_mat.shader.code = ROUND
	material = _mat


func _ready() -> void:
	if _strip == null:
		_strip = load(STRIP)
	_mat.set_shader_parameter("ring", Style.c("hero"))


func _process(delta: float) -> void:
	_t += delta
	talk_time = maxf(0.0, talk_time - delta)
	_next_blink -= delta
	if _next_blink <= 0.0:
		_blink = 0.13
		_next_blink = 2.2 + randf() * 3.0
	_blink = maxf(0.0, _blink - delta)
	var cell := 0.0
	if _blink > 0.0:
		cell = 1.0
	elif talk_time > 0.0 and not Style.reduced_motion() and fmod(_t, 0.30) < 0.15:
		cell = 2.0
	_mat.set_shader_parameter("cell", cell)


func _draw() -> void:
	draw_texture_rect(_strip, Rect2(Vector2.ZERO, custom_minimum_size), false)
