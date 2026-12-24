class_name Ward
extends Node3D
## The 3D ward for the Prove step: a real-looking ward (assets/ward/ward.glb with its light worked out
## beforehand, built by scripts/games/golden-hour-art/build_ward.py), Mr Amoah in his bed, Sister Rebecca,
## the curtain, the tools and the gold dots. Positions are in metres.

## Camera viewpoints: [camera position, look-at point].
const VIEWS := {
	"over": [Vector3(0.9, 2.6, 5.0), Vector3(0.5, 1.1, 0.0)],
	"sink": [Vector3(2.4, 2.1, 0.4), Vector3(3.2, 1.1, -2.3)],
	"wrist": [Vector3(0.3, 1.95, 2.0), Vector3(-0.15, 0.72, 0.3)],
	"arm": [Vector3(-0.15, 1.95, 2.05), Vector3(-0.4, 0.72, 0.3)],
	"head": [Vector3(-0.5, 1.7, 1.6), Vector3(-0.8, 0.8, 0.1)],
	"chest": [Vector3(-0.25, 1.95, 1.95), Vector3(-0.42, 0.8, 0.15)],
	"cur": [Vector3(0.9, 2.6, 5.0), Vector3(1.0, 1.2, 0.0)],
}
## Mr Amoah on his back, head on the pillow at the left, his right arm on the nurse's side.
const PATIENT_AT := Transform3D(Vector3(0, 0, -1), Vector3(-1, 0, 0), Vector3(0, 1, 0), Vector3(0.86, 0.935, 0))
const FOLDER := "res://assets/ward/"
const FANS := [Vector3(-1.65, 2.95, 1.0), Vector3(3.6, 2.95, 0.6)]

var camera: Camera3D
var yaw := -0.45
var view: Variant = "over"
var breathing_fast := false   ## True while the player counts breaths (24/min).
var pulse_rate := 0.0          ## Beats/min to flash on the wrist hotspot while counting.
var curtain_closed := false
var dignity := 100.0
var smile := 0.0               ## Seconds Mr Amoah keeps smiling (after a kind greeting).

var hotspots: Dictionary = {}  ## id -> MeshInstance3D
var tools: Dictionary = {}     ## cuff, clip, thermo
var patient: Figure
var mentor: Figure             ## Sister Rebecca, on the far side of the bed
var _people: Array = []        ## figures added as props (triage patients)
var _curtain: Node3D           ## hangs from its rail
var _props: Node3D
var _sets: Dictionary = {}     ## things only some shifts have: trolley, sharps, chair_a, chair_b
var _fans: Array = []
var _cam_pos := Vector3(0, 2.6, 5)
var _look := Vector3(0.5, 1.1, 0)
var _t := 0.0
static var _mats: Dictionary = {}
static var _looks: Dictionary = {}


func _ready() -> void:
	RenderingServer.directional_shadow_atlas_set_size(2048, true)
	RenderingServer.directional_soft_shadow_filter_set_quality(RenderingServer.SHADOW_QUALITY_SOFT_MEDIUM)
	_build_environment()
	_build_room()
	_props = Node3D.new()
	add_child(_props)


# ------------------------------------------------------------------ building

static func _tex(name: String) -> Texture2D:
	return load(FOLDER + name + ".webp")


## The look of one of the ward's materials (assets/ward/materials.json).
static func _surface(name: String) -> Material:
	if _mats.has(name):
		return _mats[name]
	if _looks.is_empty():
		_looks = JSON.parse_string(FileAccess.get_file_as_string(FOLDER + "materials.json"))
	var look: Dictionary = _looks[name]
	var out: Material
	if name in ["lamp", "outside", "screen", "glass", "fluid", "curtain", "fan"]:
		var m := StandardMaterial3D.new()
		m.albedo_color = Color(String(look["color"]))
		m.roughness = float(look["rough"])
		match name:
			"lamp", "outside", "screen":
				m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
				if name != "lamp":
					m.albedo_texture = _tex(name)
				m.albedo_color = Color(1.6, 1.55, 1.45) if name == "lamp" else Color(1.15, 1.15, 1.15)
			"glass", "fluid":
				m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
				m.albedo_color.a = 0.28 if name == "glass" else 0.45
				m.cull_mode = BaseMaterial3D.CULL_DISABLED
			"curtain":
				m.albedo_texture = _tex("linen")
				m.albedo_color = m.albedo_color.darkened(0.22)
				m.metallic_specular = 0.1
				m.cull_mode = BaseMaterial3D.CULL_DISABLED
				m.backlight_enabled = true
				m.backlight = Color(0.16, 0.22, 0.22)
		out = m
	else:
		var s := ShaderMaterial.new()
		s.shader = load("res://scripts/ward/ward_surface.gdshader")
		s.set_shader_parameter("color", Color(String(look["color"])))
		if String(look["pattern"]) != "":
			s.set_shader_parameter("pattern", _tex(look["pattern"]))
		s.set_shader_parameter("live", 0.4)
		s.set_shader_parameter("light_map", _tex("light"))
		s.set_shader_parameter("rough", float(look["rough"]))
		s.set_shader_parameter("shine", float(look["shine"]))
		out = s
	_mats[name] = out
	return out


## A plain material for the tools and other small things that move.
static func _plain(color: Color, rough: float = 0.6) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic_specular = 0.4
	return m


func _add(mesh: Mesh, color: Color, pos: Vector3, parent: Node3D = null, rough: float = 0.6) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = _plain(color, rough)
	mi.position = pos
	(parent if parent else self).add_child(mi)
	return mi


static func box(w: float, h: float, d: float) -> BoxMesh:
	var b := BoxMesh.new()
	b.size = Vector3(w, h, d)
	return b


static func sphere(r: float) -> SphereMesh:
	var s := SphereMesh.new()
	s.radius = r
	s.height = r * 2.0
	s.radial_segments = 20
	s.rings = 12
	return s


static func cylinder(r: float, h: float) -> CylinderMesh:
	var c := CylinderMesh.new()
	c.top_radius = r
	c.bottom_radius = r
	c.height = h
	c.radial_segments = 16
	return c


func _build_environment() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color("#6f674e")   # as the ceiling, for the corners the room does not reach
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("#f4efe4")
	env.ambient_light_energy = 0.50
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_white = 1.6
	env.tonemap_exposure = 1.05
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	# the one live light: it shapes the people and lays their shadows on the bed and the floor
	var key := DirectionalLight3D.new()
	key.light_color = Color("#fff3e0")
	key.light_energy = 0.62
	key.shadow_enabled = true
	key.shadow_blur = 1.6
	key.shadow_opacity = 0.85
	key.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	key.directional_shadow_max_distance = 11.0
	add_child(key)
	key.look_at_from_position(Vector3(-1.6, 5.0, 3.0), Vector3.ZERO)
	camera = Camera3D.new()
	camera.fov = 50.0
	camera.near = 0.1
	camera.far = 40.0
	add_child(camera)
	camera.position = _cam_pos
	camera.look_at(_look)


func _build_room() -> void:
	var room: Node3D = (load(FOLDER + "ward.glb") as PackedScene).instantiate()
	add_child(room)
	_curtain = Node3D.new()
	_curtain.position = Vector3(2, 2.4, 0)
	add_child(_curtain)
	for at in FANS:
		var fan := Node3D.new()
		fan.position = at
		add_child(fan)
		_fans.append(fan)
	# each mesh is called <group>-<material>
	for n in room.find_children("*", "MeshInstance3D", true, false):
		var mi: MeshInstance3D = n
		var group := String(mi.name).get_slice("-", 0)
		var mat := String(mi.name).get_slice("-", 1)
		mi.material_override = _surface(mat)
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF   # its shadows are already in the light
		match group:
			"room":
				pass
			"curtain":
				mi.reparent(_curtain, false)
				mi.position = Vector3(0, -2.4, 0)
				mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_DOUBLE_SIDED
			"fan":
				mi.material_override = _plain(Color("#a9a491"), 0.5)
				for f in _fans:
					f.add_child(mi.duplicate())
				mi.queue_free()
			_:
				if not _sets.has(group):
					_sets[group] = []
				_sets[group].append(mi)
				mi.visible = false
				mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
	patient = Figure.new()
	patient.model = "amoah"
	patient.pose = "lie"
	patient.transform = PATIENT_AT
	add_child(patient)
	mentor = Figure.new()
	mentor.model = "rebecca"
	mentor.position = Vector3(0.62, 0, -1.2)
	mentor.rotation.y = -0.12
	add_child(mentor)
	_build_tools()


## The tools shown while in use; they follow his arm, finger and forehead.
func _build_tools() -> void:
	var cuff := Node3D.new()
	add_child(cuff)
	var sleeve := cylinder(0.060, 0.13)
	sleeve.top_radius = 0.063
	sleeve.radial_segments = 28
	_add(sleeve, Color("#26436e"), Vector3.ZERO, cuff, 0.95)
	for y in [-0.066, 0.066]:
		var hem := TorusMesh.new()
		hem.inner_radius = 0.054
		hem.outer_radius = 0.064
		_add(hem, Color("#1b3254"), Vector3(0, y, 0), cuff, 0.95)
	_add(box(0.05, 0.05, 0.004), Color("#e8edf2"), Vector3(0, 0, 0.062), cuff)
	var hose := CapsuleMesh.new()
	hose.radius = 0.006
	hose.height = 0.16
	var h := _add(hose, Color("#23292e"), Vector3(0.05, -0.12, 0.03), cuff)
	h.rotation = Vector3(0.2, 0, 0.15)
	var clip := Node3D.new()
	add_child(clip)
	for y in [-0.011, 0.011]:
		var jaw := _add(box(0.026, 0.012, 0.05), Color("#e6eaee") if y < 0 else Color("#2d5bd6"), Vector3(0, y, 0), clip, 0.4)
		jaw.rotation.x = -y * 6.0
	_add(sphere(0.004), Color("#ff4b3a"), Vector3(0, 0.018, -0.01), clip)
	var thermo := Node3D.new()
	add_child(thermo)
	# a forehead scanner: head, handle, trigger and a small screen (its front is -Y)
	var barrel := CapsuleMesh.new()
	barrel.radius = 0.021
	barrel.height = 0.105
	_add(barrel, Color("#f3f5f6"), Vector3.ZERO, thermo, 0.35)
	_add(cylinder(0.012, 0.012), Color("#23292e"), Vector3(0, -0.053, 0), thermo, 0.3)
	var grip := CapsuleMesh.new()
	grip.radius = 0.016
	grip.height = 0.11
	var g := _add(grip, Color("#dfe5e8"), Vector3(0, 0.028, -0.055), thermo, 0.45)
	g.rotation.x = 1.25
	_add(box(0.008, 0.014, 0.012), Color("#2d5bd6"), Vector3(0, 0.0, -0.028), thermo)
	var glow := _add(box(0.022, 0.032, 0.003), Color("#8fd6a4"), Vector3(0, 0.022, 0.0205), thermo, 0.3)
	(glow.material_override as StandardMaterial3D).emission_enabled = true
	(glow.material_override as StandardMaterial3D).emission = Color("#4fae6c")
	tools = {"cuff": cuff, "clip": clip, "thermo": thermo}
	for t in tools.values():
		t.visible = false


## What a shift adds: {"shape": "set", "name": "trolley|sharps|chair_a|chair_b"} or a person.
func set_props(props: Array) -> void:
	for c in _props.get_children():
		c.queue_free()
	_people.clear()
	for s in _sets.values():
		for mi in s:
			mi.visible = false
	for p in props:
		if String(p["shape"]) == "person":
			_add_person(p)
		else:
			for mi in _sets[String(p["name"])]:
				mi.visible = true
	# with patients waiting in front, she stands back by the window
	mentor.position = Vector3(0.62, 0, -1.2)


## A waiting patient: {"shape": "person", "model": "kwame|esi|yaw", "pos": [...],
## "pose": "stand|clutch_chest|sit|sit_ankle|tripod", "mood", "sweat", "bandage", "breath", "turn"}.
func _add_person(p: Dictionary) -> void:
	var f := Figure.new()
	f.model = String(p["model"])
	f.pose = String(p.get("pose", "stand"))
	f.mood = String(p.get("mood", "neutral"))
	f.sweat = bool(p.get("sweat", false))
	f.bandage_ankle = bool(p.get("bandage", false))
	f.breath_rate = float(p.get("breath", 16))
	var pos: Array = p["pos"]
	f.position = Vector3(float(pos[0]), float(pos[1]), float(pos[2]))
	f.rotation.y = float(p.get("turn", 0.0))
	_props.add_child(f)
	_people.append(f)


## The person standing at a triage spot (for reactions).
func person_near(x: float) -> Figure:
	for f in _people:
		if is_instance_valid(f) and absf((f as Figure).position.x - x) < 0.3:
			return f
	return null


# ------------------------------------------------------------------ hotspots

func clear_hotspots() -> void:
	for h in hotspots.values():
		h.queue_free()
	hotspots.clear()


## `at` is a point in metres, or the name of a place on Mr Amoah's body ("head", "mouth", "forehead",
## "chest", "upper_arm", "forearm", "wrist", "hand", "finger", "shoulder", "feet"), so the dots
## always sit on him.
func add_hotspot(id: String, at: Variant, radius: float = 0.11) -> void:
	var anchor_name := ""
	if at is String:
		anchor_name = String(at)
		at = patient.anchor(anchor_name)
	var m := StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.albedo_color = Color(1.0, 0.784, 0.227, 0.8)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.no_depth_test = true
	m.render_priority = 10
	var mi := MeshInstance3D.new()
	mi.mesh = sphere(radius)
	mi.material_override = m
	mi.position = at
	mi.set_meta("radius", radius)
	mi.set_meta("anchor", anchor_name)   ## dots on his body ride along as he breathes
	add_child(mi)
	hotspots[id] = mi


func show_hotspot(id: String, on: bool) -> void:
	if hotspots.has(id):
		hotspots[id].visible = on


## Which visible hotspot is under this point of the 3D view (generous hit area for fingers).
func pick(screen_pos: Vector2) -> String:
	var origin := camera.project_ray_origin(screen_pos)
	var dir := camera.project_ray_normal(screen_pos)
	var best := ""
	var best_t := INF
	for id in hotspots.keys():
		var h: MeshInstance3D = hotspots[id]
		if not h.visible:
			continue
		var c := h.global_position
		var t := (c - origin).dot(dir)
		if t <= 0.0:
			continue
		var miss := (origin + dir * t).distance_to(c)
		var reach := float(h.get_meta("radius")) * 1.9 + 0.04
		if miss <= reach and t < best_t:
			best_t = t
			best = String(id)
	return best


func set_view(v: Variant) -> void:
	view = v


func show_tool(name: String, on: bool) -> void:
	if not tools.has(name):
		return
	var was: bool = tools[name].visible
	tools[name].visible = on
	if on and not was:
		# the tool is lowered into place and settles with a small bounce
		_tool_drop[name] = [0.22, 0.0]


## A gentle press on a gold dot: the dot squashes, and the body under it gives a little.
func poke(id: String) -> void:
	if _dot_vel.has(id):
		_dot_vel[id] = float(_dot_vel[id]) - 7.0
	if hotspots.has(id):
		var f := _figure_at(hotspots[id].global_position)
		if f:
			# Mr Amoah sinks a little into the mattress; a standing or seated patient sways back
			f.push(Vector3(0, 0, -0.25) if f == patient else Vector3(0, 0, -0.45))


func _figure_at(p: Vector3) -> Figure:
	var best: Figure = null
	var best_d := 0.9
	for f in [patient] + _people:
		if is_instance_valid(f):
			var g := (f as Figure).global_position
			# a standing or seated patient owns the dot above their head; Mr Amoah owns dots on his body
			var d := Vector2(g.x - p.x, g.z - p.z).length() if f != patient else (f as Figure).anchor("chest").distance_to(p)
			if d < best_d:
				best_d = d
				best = f
	return best


# ------------------------------------------------------------------ dragging the camera
# The view follows the finger exactly while dragging. Let go and it keeps turning with the speed
# of the swipe, slowing down with friction. Past the edges it resists (rubber band) and springs back.

const YAW_LIMIT := 1.3
const YAW_FRICTION := 4.5     ## how quickly a fling slows down (per second)
const YAW_EDGE := 40.0        ## spring stiffness pulling back from beyond the edge

var _dragging := false
var _drag_start_yaw := 0.0
var _drag_raw := 0.0          ## where the finger would put the camera, before the rubber band
var _yaw_vel := 0.0
var _vel_sample := 0.0
var _last_drag_yaw := 0.0


func drag_begin() -> void:
	_dragging = true
	_drag_start_yaw = yaw
	_drag_raw = yaw
	_yaw_vel = 0.0
	_vel_sample = 0.0
	_last_drag_yaw = yaw


func drag_to(dx_pixels: float) -> void:
	_drag_raw = _drag_start_yaw + dx_pixels * 0.006
	var over := absf(_drag_raw) - YAW_LIMIT
	if over > 0.0:
		# resistance: the further past the edge, the less it moves
		yaw = signf(_drag_raw) * (YAW_LIMIT + over / (1.0 + over * 3.0) * 0.6)
	else:
		yaw = _drag_raw


func drag_end() -> void:
	_dragging = false
	_yaw_vel = clampf(_vel_sample, -6.0, 6.0)


func _update_yaw(delta: float) -> void:
	var st := Motion.steps(delta)
	var h := float(st[1])
	if _dragging:
		# measure the swipe speed (smoothed so one jumpy event does not fling the camera)
		var inst := (yaw - _last_drag_yaw) / maxf(delta, 0.0001)
		_vel_sample = lerpf(_vel_sample, inst, 1.0 - exp(-delta * 25.0))
		_last_drag_yaw = yaw
		return
	if Style.reduced_motion():
		_yaw_vel = 0.0
		yaw = clampf(yaw, -YAW_LIMIT, YAW_LIMIT)
		return
	for i in int(st[0]):
		var over := absf(yaw) - YAW_LIMIT
		if over > 0.0:
			# past the edge: spring back, critically damped so it never wobbles
			var a := -signf(yaw) * over * YAW_EDGE - _yaw_vel * 2.0 * sqrt(YAW_EDGE)
			_yaw_vel += a * h
		else:
			_yaw_vel *= exp(-YAW_FRICTION * h)
		yaw += _yaw_vel * h
	if absf(_yaw_vel) < 0.002 and absf(yaw) <= YAW_LIMIT:
		_yaw_vel = 0.0


# ------------------------------------------------------------------ animation

var _look_vel := Vector3.ZERO
var _off := Vector3(0.4, 1.5, 5.0)   ## smoothed camera offset from the look point (before turning)
var _off_vel := Vector3.ZERO
var _cam_ready := false
var _turn := -0.45
var _curtain_vel := 0.0
var _tool_drop: Dictionary = {}      ## tool -> [height above its place, vertical speed]
var _dot_scale: Dictionary = {}
var _dot_vel: Dictionary = {}
var _last_beat := -1


func _process(delta: float) -> void:
	_t += delta
	var vp_size := get_viewport().get_visible_rect().size
	var aspect := vp_size.x / maxf(vp_size.y, 1.0)
	var v: Array = VIEWS[view] if view is String else view
	var look_at_pt: Vector3 = v[1]
	var o: Vector3 = v[0] - look_at_pt
	if aspect < 1.0:   # phones: a taller picture, with what matters above Sister Rebecca's words
		if view is String and view in ["over", "cur"]:
			o = Vector3(o.x, o.y + 0.25, o.z * 1.3)   # stays inside the room and under the ceiling
			look_at_pt.y -= 0.35
		elif not (view is String and view == "sink"):   # any further back and the curtain rail is in the way
			o *= 1.5
	camera.fov = 58.0 if aspect < 1.0 else 50.0
	# camera glides between views: it speeds up and slows down smoothly (critically damped spring)
	if not _cam_ready or Style.reduced_motion():
		_cam_ready = true
		_look = look_at_pt
		_off = o
		_look_vel = Vector3.ZERO
		_off_vel = Vector3.ZERO
	else:
		var r := Motion.spring_frame(_look, _look_vel, look_at_pt, 6.5, 1.0, delta)
		_look = r[0]
		_look_vel = r[1]
		r = Motion.spring_frame(_off, _off_vel, o, 6.5, 1.0, delta)
		_off = r[0]
		_off_vel = r[1]
	# turning is applied on top, so dragging stays locked to the finger
	_update_yaw(delta)
	var turn := yaw + (0.40 if view is String and view == "sink" else 0.0)   # the sink is seen past the curtain
	_turn = turn if Style.reduced_motion() else lerpf(_turn, turn, 1.0 if turn == yaw and absf(_turn - turn) < 0.05 else 1.0 - exp(-9.0 * delta))
	var c := cos(_turn)
	var s := sin(_turn)
	var turned := Vector3(_off.x * c + _off.z * s, _off.y, -_off.x * s + _off.z * c)
	_cam_pos = _look + turned
	camera.position = _cam_pos
	if turned.length() > 0.01:
		camera.look_at(_look)
	# breathing: 16/min at rest, 24/min (his real rate, deeper so it is easy to count) while counting
	patient.breath_rate = 24.0 if breathing_fast else 16.0
	patient.breath_depth = 2.2 if breathing_fast else 1.0
	if not Style.reduced_motion():
		for f in _fans:
			f.rotation.y = fmod(f.rotation.y + delta * 5.0, TAU)
	# in close-ups she would only be a uniform behind him, so she steps out of the picture
	mentor.visible = _off.length() > 2.9 * (1.5 if aspect < 1.0 else 1.0) or view is String and view in ["over", "cur"]
	# Sister Rebecca looks at whoever is being cared for, and at you while she speaks
	mentor.look_at_point = camera.position if mentor._talk > 0.0 else (patient.anchor("chest") if _people.is_empty() else Vector3(_look.x, 1.0, 1.9))
	_place_tools(delta)
	_update_dots(delta)
	_update_curtain(delta)
	smile = maxf(0.0, smile - delta)
	patient.mood = "happy" if smile > 0.0 else ("worried" if dignity < 80.0 else "neutral")


## Gold dots breathe gently, squash when pressed and kick with each heartbeat while counting.
func _update_dots(delta: float) -> void:
	var calm := Style.reduced_motion()
	var beat := int(floor(_t * pulse_rate / 60.0)) if pulse_rate > 0.0 else -1
	var new_beat := beat != _last_beat and beat >= 0
	_last_beat = beat
	for id in hotspots.keys():
		var h: MeshInstance3D = hotspots[id]
		var an := String(h.get_meta("anchor", ""))
		if an != "":
			h.position = patient.anchor(an)
		if not _dot_scale.has(id):
			_dot_scale[id] = 1.0
			_dot_vel[id] = 0.0
		if id == "pulse" and new_beat:
			_dot_vel[id] = float(_dot_vel[id]) + 14.0
		var target := 1.0 if calm else 1.0 + 0.06 * sin(_t * 4.0)
		var r := Motion.spring_frame(float(_dot_scale[id]), float(_dot_vel[id]), target, 22.0, 0.32, delta)
		_dot_scale[id] = clampf(r[0], 0.55, 2.2)
		_dot_vel[id] = r[1]
		var sc: float = _dot_scale[id]
		# squash and stretch keep the volume roughly the same
		h.scale = Vector3(sc, 1.0 / maxf(sc, 0.3) * 0.35 + sc * 0.65, sc)
	for id in _dot_scale.keys():
		if not hotspots.has(id):
			_dot_scale.erase(id)
			_dot_vel.erase(id)


## The curtain is pulled along its rail: it overshoots a touch and the fabric swings.
func _update_curtain(delta: float) -> void:
	var target := 1.0 if curtain_closed else 0.12
	if Style.reduced_motion():
		_curtain.scale.z = target
		_curtain_vel = 0.0
	else:
		var r := Motion.spring_frame(_curtain.scale.z, _curtain_vel, target, 7.0, 0.6, delta)
		_curtain.scale.z = clampf(r[0], 0.1, 1.06)
		_curtain_vel = r[1]
		if _curtain.scale.z >= 1.06 or _curtain.scale.z <= 0.1:
			_curtain_vel *= -0.3   # stops at the end of the rail
	_curtain.position.z = -1.3 * (1.0 - (_curtain.scale.z - 0.12) / 0.88)
	# the hem trails behind the movement and settles
	_curtain.rotation.x = clampf(-_curtain_vel * 0.12, -0.18, 0.18)


func _place_tools(delta: float = 0.0) -> void:
	var j := patient.joints
	if j.is_empty():
		return
	# tools fall the last few centimetres under gravity and bounce to a stop on the skin
	var st := Motion.steps(delta)
	for name in _tool_drop.keys():
		var d: Array = _tool_drop[name]
		for i in int(st[0]):
			d[1] -= 9.8 * float(st[1])
			d[0] += d[1] * float(st[1])
			if d[0] <= 0.0:
				d[0] = 0.0
				d[1] = -d[1] * 0.3 if absf(d[1]) > 0.35 else 0.0
		if Style.reduced_motion() or (d[0] == 0.0 and d[1] == 0.0):
			_tool_drop.erase(name)
		else:
			_tool_drop[name] = d
	var sh: Vector3 = patient.to_global(j["sh_r"])
	var el: Vector3 = patient.to_global(j["el_r"])
	var cuff: Node3D = tools["cuff"]
	cuff.position = sh.lerp(el, 0.55) + Vector3.UP * _drop("cuff")
	cuff.basis = _along((el - sh).normalized())
	var clip: Node3D = tools["clip"]
	clip.position = patient.anchor("finger") - Vector3.UP * 0.012 + Vector3.UP * _drop("clip")
	var point := (patient.to_global(j["wr_r"]) - clip.position).normalized()
	clip.basis = Basis(Vector3.UP.cross(point).normalized(), Vector3.UP, point).orthonormalized()
	# the scanner is held a few centimetres off his forehead
	var th: Node3D = tools["thermo"]
	var out := Vector3(-0.10, 0.75, 0.65).normalized()
	th.position = patient.anchor("forehead") + out * 0.10 + Vector3.UP * _drop("thermo")
	th.basis = _along(out)


func _drop(name: String) -> float:
	return float(_tool_drop[name][0]) if _tool_drop.has(name) else 0.0


static func _along(up: Vector3) -> Basis:
	var ref := Vector3(0, 0, 1) if absf(up.z) < 0.95 else Vector3(1, 0, 0)
	var x := up.cross(ref).normalized()
	return Basis(x, up, x.cross(up).normalized())


## True when the heart on screen should be "on" (for the pulse-counting game).
func beat_on(rate: float) -> bool:
	return rate > 0.0 and fmod(_t * rate / 60.0, 1.0) < 0.3
