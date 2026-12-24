class_name SharpView
extends TextureRect
## Shows the 3D ward at the screen's own sharpness. (A SubViewportContainer draws at the size the
## layout uses, about 400 wide on a phone, and stretches that over a screen of 1,000 or more: blurry.)
## If the device can't keep up, the picture gets a little softer, step by step, and only the 3D.

const STEPS: Array[float] = [1.0, 0.85, 0.7, 0.55]   ## share of the screen's own pixels, each way
const MOST_PIXELS := 3200000.0   ## very large screens stop here
const SLOW := 1.0 / 26.0         ## a frame slower than this feels jerky
const SETTLE := 1.5              ## the first moments are always slow: nothing is judged then

var view := SubViewport.new()
var step := 0
var _warm := 0.0
var _time := 0.0
var _frames := 0


func _init() -> void:
	expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	stretch_mode = TextureRect.STRETCH_SCALE
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	mouse_filter = Control.MOUSE_FILTER_STOP
	view.own_world_3d = true
	view.msaa_3d = Viewport.MSAA_2X
	view.handle_input_locally = false
	view.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	add_child(view)
	texture = view.get_texture()


func _ready() -> void:
	resized.connect(fit)
	get_viewport().size_changed.connect(fit)
	fit()


## The size the 3D is drawn at, for a view of this size on the layout and this many screen pixels per unit.
static func pixels(layout: Vector2, density: float, at_step: int) -> Vector2i:
	var most := sqrt(MOST_PIXELS / maxf(layout.x * layout.y * density * density, 1.0))
	# never softer than the layout's own size, unless the screen itself has fewer pixels than that
	var px := layout * maxf(density * minf(1.0, most) * STEPS[at_step], minf(density, 1.0))
	return Vector2i(maxi(2, roundi(px.x)), maxi(2, roundi(px.y)))


func fit() -> void:
	if not is_inside_tree() or size.x < 2.0 or size.y < 2.0:
		return
	var want := pixels(size, get_viewport().get_screen_transform().get_scale().x, step)
	if view.size != want:
		view.size = want


## A point on the layout, as a point of the 3D picture.
func to_view(p: Vector2) -> Vector2:
	return p * Vector2(view.size) / size


func _process(delta: float) -> void:
	watch(delta)


## Softer by one step when a whole second or so was slow. It never goes back up, so it can't flicker.
func watch(delta: float) -> void:
	delta = minf(delta, 0.3)   # one long wait (another tab, something loading) is not a slow device
	_warm += delta
	if _warm < SETTLE:
		return
	_time += delta
	_frames += 1
	if _time < 1.2:
		return
	var slow := _time / _frames > SLOW
	_time = 0.0
	_frames = 0
	if slow and step < STEPS.size() - 1:
		step += 1
		_warm = 0.0
		fit()
