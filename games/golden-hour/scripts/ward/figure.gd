class_name Figure
extends Node3D
## A person in the ward: a skinned human model (assets/people/<model>.glb, built by
## scripts/games/golden-hour-art/build_people.py) whose bones are placed every frame from a pose.
## Poses say how the body leans and where the hands and feet should be; two-bone IK does the rest,
## with that person's own bone lengths, so nothing stretches. Breathing, blinking, idle sway, nods,
## head shakes and gestures (clutching the chest, leaning forward to breathe...) are worked out in code.
## The figure faces +Z with its feet at the origin. Its right side is -X.

const FOLDER := "res://assets/people/"
## model -> [clothes normal map, shoes, hair, eyebrows]
const PEOPLE := {
	"amoah": ["male_casualsuit06_n", "", "", "eyebrow004"],
	"kwame": ["male_casualsuit06_n", "shoes01", "", "eyebrow006"],
	"esi": ["female_casualsuit01_n", "shoes05", "ponytail01", "eyebrow010"],
	"yaw": ["male_casualsuit06_n", "shoes06", "", "eyebrow006"],
	"rebecca": ["female_elegantsuit01_n", "shoes03", "", "eyebrow010"],
}
const BONES := ["hips", "spine", "chest", "neck", "head", "clav_l", "clav_r", "upper_l", "upper_r", "fore_l", "fore_r",
	"hand_l", "hand_r", "thigh_l", "thigh_r", "shin_l", "shin_r", "foot_l", "foot_r", "toes_l", "toes_r"]
const PARENT := {"spine": "hips", "chest": "spine", "neck": "chest", "head": "neck", "clav_l": "chest", "clav_r": "chest",
	"upper_l": "clav_l", "upper_r": "clav_r", "fore_l": "upper_l", "fore_r": "upper_r", "hand_l": "fore_l", "hand_r": "fore_r",
	"thigh_l": "hips", "thigh_r": "hips", "shin_l": "thigh_l", "shin_r": "thigh_r", "foot_l": "shin_l", "foot_r": "shin_r",
	"toes_l": "foot_l", "toes_r": "foot_r"}
const SEAT := 0.105          ## from the hip joint down to the seat

var model := "kwame"
var pose := "stand"           ## stand, clutch_chest, sit, sit_ankle, tripod, lie
var mood := "neutral"         ## neutral, happy, worried, pain
var breath_rate := 16.0
var breath_depth := 1.0
var sweat := false
var bandage_ankle := false
## Turn the eyes and head towards this point (world space), when it is not too far round.
var look_at_point: Variant = null

var joints: Dictionary = {}   ## last solved joint positions (figure-local)

var _skel: Skeleton3D
var _bone: Dictionary = {}    ## name -> index
var _rest_b: Dictionary = {}  ## name -> rest basis (skeleton space)
var _rest_p: Dictionary = {}  ## name -> rest position
var _turn: Dictionary = {}    ## name -> how far the bone is turned from rest (Basis)
var _at: Dictionary = {}      ## name -> where the bone starts now
var _info: Dictionary = {}    ## points on the skin at rest
var _faces: Array = []        ## [mesh, {shape: index}]
var _wear: Array = []
var _t := 0.0
var _seed := 0.0
var _next_blink := 2.0
var _blink := 0.0
var _talk := 0.0
var _react := ""
var _react_t := 0.0
var _breath_phase := 0.0
var _depth := 1.0
var _push_off := Vector3.ZERO
var _push_vel := Vector3.ZERO
var _head_rot := Vector3.ZERO
var _head_vel := Vector3.ZERO
var _shape: Dictionary = {}   ## face shapes, eased
var _posed := false

static var _mats: Dictionary = {}
static var _all_info: Dictionary = {}


func _ready() -> void:
	_seed = randf() * 10.0
	_next_blink = 1.0 + randf() * 3.0
	_build()
	update_pose(0.0)


# ------------------------------------------------------------------ building

static func _tex(name: String) -> Texture2D:
	return load(FOLDER + name + ".webp")


## The materials are shared between every person who wears the same thing.
static func _material(part: String, who: String, wet: bool) -> StandardMaterial3D:
	var look: Array = PEOPLE[who]
	var key := "%s|%s|%s" % [part, who, wet]
	if _mats.has(key):
		return _mats[key]
	var m := StandardMaterial3D.new()
	m.roughness = 0.85
	m.metallic_specular = 0.3
	match part:
		"skin", "skin_body":
			m.albedo_texture = _tex(who + "_skin")
			m.normal_enabled = true
			m.normal_texture = _tex(who + "_skin_n")
			m.normal_scale = 0.7
			m.roughness = 0.34 if wet else 0.56
			m.metallic_specular = 0.55 if wet else 0.42
			m.rim_enabled = true           # light catching the edge of the face, as skin does
			m.rim = 0.12
			m.rim_tint = 0.7
		"cloth":
			m.albedo_texture = _tex(who + "_cloth")
			m.normal_enabled = true
			m.normal_texture = _tex(look[0])
			m.roughness = 0.95
			m.metallic_specular = 0.15
			m.cull_mode = BaseMaterial3D.CULL_DISABLED
		"shoes":
			m.albedo_texture = _tex(look[1])
			m.roughness = 0.5
		"eyes":
			m.albedo_texture = _tex("eye")
			m.roughness = 0.12
			m.metallic_specular = 0.6
		"brows", "lashes":
			m.albedo_texture = _tex(look[3] if part == "brows" else "lashes")
			m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
			m.cull_mode = BaseMaterial3D.CULL_DISABLED
		"teeth":
			m.albedo_color = Color("#d9cfc0")
			m.roughness = 0.35
		"hair":
			m.albedo_texture = _tex(look[2])
			m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
			m.alpha_scissor_threshold = 0.45
			m.alpha_antialiasing_mode = BaseMaterial3D.ALPHA_ANTIALIASING_ALPHA_TO_COVERAGE
			m.cull_mode = BaseMaterial3D.CULL_DISABLED
			m.roughness = 0.6
		"bun":
			m.albedo_color = Color("#17120f")
			m.roughness = 0.7
		_:
			m.albedo_color = Color("#f2f4f6")
	_mats[key] = m
	return m


func _build() -> void:
	if _all_info.is_empty():
		_all_info = JSON.parse_string(FileAccess.get_file_as_string(FOLDER + "people.json"))
	for k in _all_info[model]:
		var a: Array = _all_info[model][k]
		_info[k] = Vector3(a[0], a[1], a[2])
	var body: Node3D = (load(FOLDER + model + ".glb") as PackedScene).instantiate()
	add_child(body)
	_skel = body.find_children("*", "Skeleton3D", true, false)[0]
	for b in BONES:
		var i := _skel.find_bone(b)
		_bone[b] = i
		var r := _skel.get_bone_global_rest(i)
		_rest_b[b] = r.basis.orthonormalized()
		_rest_p[b] = r.origin
		_turn[b] = Basis()
		_at[b] = r.origin
	for n in body.find_children("*", "MeshInstance3D", true, false):
		var mi: MeshInstance3D = n
		var part := String(mi.name)
		for i in mi.mesh.get_surface_count():
			mi.set_surface_override_material(i, _material(part, model, sweat and part == "skin"))
		if part in ["brows", "lashes", "eyes", "teeth"]:
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		mi.extra_cull_margin = 0.5
		var shapes := {}
		for s in ["blink", "open", "smile", "worry", "pain", "breath"]:
			var at := mi.find_blend_shape_by_name(s)
			if at >= 0:
				shapes[s] = at
		if not shapes.is_empty():
			_faces.append([mi, shapes])
	if bandage_ankle:
		_add_bandage()


## A crepe bandage, wound round the right ankle.
func _add_bandage() -> void:
	var hold := BoneAttachment3D.new()
	hold.bone_name = "shin_r"
	_skel.add_child(hold)
	var m := StandardMaterial3D.new()
	m.albedo_color = Color("#e6dcc6")
	m.roughness = 1.0
	var from: Vector3 = _rest_p["foot_r"]
	var up := ((_rest_p["shin_r"] as Vector3) - from).normalized()
	var undo := Transform3D(_rest_b["shin_r"], _rest_p["shin_r"]).affine_inverse()
	for i in 6:
		var ring := MeshInstance3D.new()
		var t := TorusMesh.new()
		t.inner_radius = 0.034
		t.outer_radius = 0.063 + i * 0.0012
		t.rings = 24
		t.ring_segments = 8
		ring.mesh = t
		ring.material_override = m
		var tilt := Basis(Vector3.RIGHT, 0.12 if i % 2 else -0.12)
		ring.transform = undo * Transform3D(tilt.scaled(Vector3(1.0, 1.4, 1.1)), from + up * (0.012 + i * 0.019) + Vector3(0, 0, -0.012))
		hold.add_child(ring)


# ------------------------------------------------------------------ public

## Briefly nod ("yes") or shake the head ("no").
func react(kind: String) -> void:
	_react = kind
	_react_t = 0.0


## Give the body a nudge (a speed, in metres per second, in the figure's own directions:
## +Z is the way they face). The body sways with it and springs back.
func push(impulse: Vector3) -> void:
	if Style.reduced_motion():
		return
	_push_vel += impulse


## Move the mouth as if talking for a moment.
func talk(seconds: float = 1.5) -> void:
	_talk = seconds


## Where a point on the resting skin is now, moved with one bone (figure-local).
func on_body(point: Vector3, bone: String) -> Vector3:
	return (_at[bone] as Vector3) + (_turn[bone] as Basis) * (point - (_rest_p[bone] as Vector3))


## A point on the body in world space (for gold dots, tools and camera views).
func anchor(name: String) -> Vector3:
	var p: Vector3
	var out := Vector3(0, 0, 0.055)
	match name:
		"head": p = on_body((_info["eyes"] as Vector3) + Vector3(0, -0.02, 0.03), "head")
		"forehead": p = on_body(_info["forehead"], "head")
		"mouth": p = on_body(_info["mouth"], "head")
		"chest": p = on_body(_info["chest"], "chest")
		"upper_arm": p = (joints["sh_r"] + joints["el_r"]) * 0.5 + out
		"forearm": p = (joints["el_r"] + joints["wr_r"]) * 0.5 + out * 0.9
		"wrist": p = joints["wr_r"] + out * 0.7
		"hand": p = (joints["wr_r"] as Vector3).lerp(on_body(_info["finger_r"], "hand_r"), 0.45) + out * 0.7
		"finger": p = on_body(_info["finger_r"], "hand_r") + Vector3(0, 0, 0.012)
		"shoulder": p = (joints["sh_r"] as Vector3).lerp(joints["el_r"], 0.18) + Vector3(-0.03, 0, 0.05)
		"feet": p = (joints["an_l"] + joints["an_r"]) * 0.5 + Vector3(0, 0.05, 0.22)
		_: p = joints.get("chest", Vector3.ZERO)
	return to_global(p)


# ------------------------------------------------------------------ bones

## Put a bone where its parent carries it, turned by `turn` from rest.
func _place(b: String, turn: Basis) -> void:
	var p: String = PARENT[b]
	_at[b] = (_at[p] as Vector3) + (_turn[p] as Basis) * ((_rest_p[b] as Vector3) - (_rest_p[p] as Vector3))
	_turn[b] = turn


static func _frame(dir: Vector3, side: Vector3) -> Basis:
	var s := (side - dir * side.dot(dir)).normalized()
	return Basis(dir, s, dir.cross(s))


static func _ik(root: Vector3, target: Vector3, l1: float, l2: float, pole: Vector3) -> Array:
	var d := target - root
	var dist := clampf(d.length(), 0.02, l1 + l2 - 0.002)
	var dir := d.normalized() if d.length() > 0.0001 else Vector3.DOWN
	var a := (l1 * l1 - l2 * l2 + dist * dist) / (2.0 * dist)
	var h := sqrt(maxf(0.0, l1 * l1 - a * a))
	var p := pole - dir * pole.dot(dir)
	if p.length() < 0.001:
		p = Vector3.FORWARD - dir * Vector3.FORWARD.dot(dir)
	p = p.normalized()
	return [root + dir * a + p * h, root + dir * dist, p]


## Bend an arm or a leg so that its end reaches `target`; the elbow or knee points towards `pole`.
func _limb(upper: String, lower: String, end: String, target: Vector3, pole: Vector3, rest_pole: Vector3) -> void:
	_place(upper, Basis())
	var a: Vector3 = _rest_p[upper]
	var b: Vector3 = _rest_p[lower]
	var c: Vector3 = _rest_p[end]
	var l1 := a.distance_to(b)
	var l2 := b.distance_to(c)
	var s := _ik(_at[upper], target, l1, l2, pole)
	var mid: Vector3 = s[0]
	# the hinge of the joint: at rest and now
	var rest_hinge := (c - a).normalized().cross(rest_pole).normalized()
	var hinge := ((s[1] as Vector3) - (_at[upper] as Vector3)).normalized().cross(s[2]).normalized()
	_turn[upper] = _frame((mid - (_at[upper] as Vector3)).normalized(), hinge) * _frame((b - a).normalized(), rest_hinge).transposed()
	_place(lower, Basis())
	_turn[lower] = _frame(((s[1] as Vector3) - mid).normalized(), hinge) * _frame((c - b).normalized(), rest_hinge).transposed()


## Turn a hand so the palm faces `palm` and the fingers point along `along`; the forearm takes half the twist.
func _hand(side: String, palm: Vector3, along: Vector3) -> void:
	var h := "hand_" + side
	var f := "fore_" + side
	_place(h, Basis())
	var rest_dir := ((_info["finger_" + side] as Vector3) - (_rest_p[h] as Vector3)).normalized()
	var want := _frame(along.normalized(), palm) * _frame(rest_dir, _info["palm_" + side]).transposed()
	var arm := ((_at[h] as Vector3) - (_at[f] as Vector3)).normalized()
	var q := (want * (_turn[f] as Basis).transposed()).get_rotation_quaternion()
	var twist := Quaternion(arm.x * arm.dot(Vector3(q.x, q.y, q.z)), arm.y * arm.dot(Vector3(q.x, q.y, q.z)), arm.z * arm.dot(Vector3(q.x, q.y, q.z)), q.w)
	if twist.length_squared() > 0.0001:
		_turn[f] = Basis(Quaternion.IDENTITY.slerp(twist.normalized(), 0.5)) * (_turn[f] as Basis)
	_turn[h] = want


# ------------------------------------------------------------------ animation

func _process(delta: float) -> void:
	update_pose(delta)


func update_pose(delta: float) -> void:
	delta = clampf(delta, 0.0, Motion.MAX_FRAME)
	_t += delta
	var t := _t + _seed
	var calm := Style.reduced_motion()
	# Breathing advances a phase, so changing the rate (16 -> 24 a minute) speeds the breath up
	# smoothly instead of jumping the chest to a new position. The depth eases in too.
	_breath_phase = fmod(_breath_phase + delta * TAU * breath_rate / 60.0, TAU)
	_depth = lerpf(_depth, breath_depth, 1.0 - exp(-delta * 2.5)) if _posed else breath_depth
	var br := sin(_breath_phase + _seed) * _depth
	# a push (being touched) moves the upper body on a soft spring, and it settles back
	if delta > 0.0:
		var pr := Motion.spring_frame(_push_off, _push_vel, Vector3.ZERO, 9.0, 0.35, delta)
		_push_off = (pr[0] as Vector3).limit_length(0.08)
		_push_vel = pr[1]
	var sway := 0.0 if calm else sin(t * 0.9)

	# how the trunk leans (degrees forward: hips, lower back, chest), and where the hips are
	var hips: Vector3 = _rest_p["hips"]
	var lean := Vector3(0, 0, 0)
	var roll := sway * 0.006
	var head_tilt := Vector3.ZERO  # x = nod down, y = turn, z = roll
	var shrug := 0.0
	var lying := pose == "lie"
	var sitting := pose in ["sit", "sit_ankle", "tripod"]
	var hip_y: float = (_rest_p["thigh_r"] as Vector3).y
	if sitting:
		hips.y += 0.42 + SEAT - hip_y
		hips.z = -0.02
	match pose:
		"stand":
			head_tilt = Vector3(0.02, sin(t * 0.35) * 0.12, 0)
			hips.x += sway * 0.006
		"clutch_chest":
			lean = Vector3(5, 10, 9)
			hips.z -= 0.03
			hips.y -= 0.012
			head_tilt = Vector3(0.2, 0.05, sin(t * 1.3) * 0.04)
			shrug = 0.12
		"sit":
			# upright, a little breathless: hands on the thighs, shoulders rising with each breath
			lean = Vector3(-6, 6, 8)
			shrug = 0.05 + br * 0.05
			head_tilt = Vector3(0.02, sin(t * 0.4) * 0.16, 0)
		"sit_ankle":
			lean = Vector3(4, 14, 16)
			head_tilt = Vector3(0.3, -0.12, 0)
		"tripod":
			# leaning forward, hands braced on knees, shoulders up: working hard to breathe
			lean = Vector3(14, 14, 10)
			shrug = 0.2 + br * 0.07
			head_tilt = Vector3(-0.05, 0, 0)
		"lie":
			lean = Vector3(0, 0, 0)
			head_tilt = Vector3(0.24, -0.42, 0)   # up on the pillow, turned to the nurse
	# the upper body carries the push; a hand's width at the shoulders
	var po := _push_off
	lean += Vector3(20, 40, 40) * po.z
	roll -= po.x * 0.8
	hips += po * (0.25 if not lying else 0.5)
	head_tilt.x += clampf(-_push_vel.z * 0.5, -0.25, 0.25)   # the head lags behind the body (whiplash)
	if look_at_point is Vector3 and _posed:
		var d := to_local(look_at_point) - (joints["head"] as Vector3)
		if d.z > 0.15:
			head_tilt.y = clampf(atan2(d.x, d.z), -0.75, 0.75)
			head_tilt.x = clampf(-atan2(d.y, Vector2(d.x, d.z).length()), -0.25, 0.4)

	# reactions
	if _react != "":
		_react_t += delta
		var k := clampf(1.0 - _react_t / 1.1, 0.0, 1.0)
		if _react == "yes":
			head_tilt.x += sin(_react_t * 14.0) * 0.18 * k
		elif _react == "no":
			head_tilt.y += sin(_react_t * 16.0) * 0.26 * k
		if _react_t > 1.1:
			_react = ""

	# trunk
	_at["hips"] = hips
	var bend := deg_to_rad(lean.x)
	_turn["hips"] = Basis(Vector3.BACK, roll) * Basis(Vector3.RIGHT, bend)
	bend += deg_to_rad(lean.y)
	_place("spine", Basis(Vector3.BACK, roll * 2.0) * Basis(Vector3.RIGHT, bend))
	bend += deg_to_rad(lean.z)
	_place("chest", Basis(Vector3.BACK, roll) * Basis(Vector3.RIGHT, bend))
	# the head turns with weight: it accelerates and settles instead of snapping to a new angle
	if not _posed or calm:
		_head_rot = head_tilt
		_head_vel = Vector3.ZERO
	elif delta > 0.0:
		var hr := Motion.spring_frame(_head_rot, _head_vel, head_tilt, 16.0, 0.85, delta)
		_head_rot = hr[0]
		_head_vel = hr[1]
	var head := Basis.from_euler(_head_rot)
	_place("neck", Basis((_turn["chest"] as Basis).get_rotation_quaternion().slerp(head.get_rotation_quaternion(), 0.45)))
	_place("head", head)

	# legs first: hands may rest on them
	for s in ["l", "r"]:
		var x := 1.0 if s == "l" else -1.0
		var ankle: Vector3 = _rest_p["foot_" + s]
		var pole := Vector3(0.12 * x, 0, 1)
		var foot := Basis()
		if sitting:
			ankle = Vector3(x * (0.115 if pose != "sit_ankle" or s == "l" else 0.10), ankle.y, 0.40)
			pole = Vector3(0.25 * x, 1, 0.6)
			if pose == "sit_ankle" and s == "r":
				ankle.z = 0.56        # the hurt foot is held out in front, off its sole
				ankle.y += 0.035
				foot = Basis(Vector3.RIGHT, -0.3)
			elif pose == "sit" and s == "l":
				ankle.z = 0.34
		elif lying:
			ankle += Vector3(x * -0.035, 0, 0)
			foot = Basis(Vector3.UP, x * 0.35) * Basis(Vector3.RIGHT, 0.45)
		elif pose == "clutch_chest":
			ankle += Vector3(x * 0.02, 0, 0.06 if s == "l" else -0.05)
		_limb("thigh_" + s, "shin_" + s, "foot_" + s, ankle, pole, Vector3(0, 0, 1))
		_place("foot_" + s, foot)
		_place("toes_" + s, foot)

	# arms
	for s in ["l", "r"]:
		var x := 1.0 if s == "l" else -1.0
		_place("clav_" + s, (_turn["chest"] as Basis) * Basis(Vector3.BACK, x * shrug))
		_place("upper_" + s, Basis())
		var sh: Vector3 = _at["upper_" + s]
		var hip: Vector3 = _at["thigh_" + s]
		var kn: Vector3 = _at["shin_" + s]
		var hand := sh + Vector3(x * 0.07, -0.515, 0.05 + sway * x * 0.008)
		var pole := Vector3(0.35 * x, 0, -1)
		var palm := Vector3(-x, 0, -0.15)
		var along := Vector3(-0.05 * x, -1, 0.12)
		match pose:
			"clutch_chest":
				# one hand flat on the breastbone, the other over it
				var spot := on_body((_info["chest"] as Vector3) + Vector3(0.02, 0.045 if s == "r" else 0.005, 0), "chest")
				var out := (_turn["chest"] as Basis) * Vector3(0, 0, 1)
				along = (_turn["chest"] as Basis) * Vector3(-x, 0.32, 0.0)
				hand = spot + out * (0.03 if s == "r" else 0.058) - along.normalized() * 0.115
				palm = -out
				pole = Vector3(x * 0.55, -1.0, -0.1)
			"sit":
				hand = hip.lerp(kn, 0.72) + Vector3(x * 0.012, 0.088, 0)
				palm = Vector3(0, -1, 0.1)
				along = Vector3(-0.25 * x, -0.12, 1)
				pole = Vector3(x, 0.0, -0.7)
			"tripod":
				hand = hip.lerp(kn, 0.86) + Vector3(x * 0.02, 0.095, 0)
				palm = Vector3(0, -1, 0)
				along = Vector3(-0.3 * x, -0.25, 1)
				pole = Vector3(x, 0.1, -0.3)
			"sit_ankle":
				# holding the hurt leg just below the knee
				var leg_top: Vector3 = _at["shin_r"]
				var leg_end: Vector3 = _at["foot_r"]
				if s == "r":
					hand = leg_top.lerp(leg_end, 0.02) + Vector3(-0.075, 0.05, -0.06)
					palm = Vector3(0.8, -0.6, 0)
					along = Vector3(0.25, -0.35, 1)
				else:
					hand = leg_top.lerp(leg_end, 0.10) + Vector3(0.10, 0.045, -0.02)
					palm = Vector3(-0.8, -0.5, -0.3)
					along = Vector3(-0.35, -0.5, 1)
				pole = Vector3(x, -0.1, -0.6)
			"lie":
				if s == "r":
					# straight by his side on the blanket, palm down: the arm the nurse works on
					hand = sh + Vector3(-0.17, -0.44, -0.045) + po * 0.4
					palm = Vector3(0.15, 0, -1)
					along = Vector3(0.05, -1, -0.04)
					pole = Vector3(-1, 0, -0.1)
				else:
					# resting on his belly, riding up and down as he breathes
					var belly := on_body(_info["belly"], "spine")
					along = Vector3(-1, -0.1, 0.0)
					hand = belly + Vector3(0.125, 0.02, 0.032 + br * 0.010)
					palm = Vector3(0, 0, -1)
					pole = Vector3(1, -0.4, -0.35)
			"stand":
				if _talk > 0.0 and s == "r" and not calm:
					# an open hand while explaining
					hand = sh + Vector3(-0.05, -0.27, 0.27 + sin(t * 3.1) * 0.02)
					palm = Vector3(0.6, 0.8, 0)
					along = Vector3(0.1, 0.25, 1)
		_limb("upper_" + s, "fore_" + s, "hand_" + s, hand, pole, Vector3(0, 0, -1))
		_hand(s, palm, along)

	# hand the turns to the skeleton
	_skel.set_bone_pose_position(_bone["hips"], _at["hips"])
	for b in BONES:
		var g: Basis = (_turn[b] as Basis) * (_rest_b[b] as Basis)
		if b != "hips":
			var p: String = PARENT[b]
			g = ((_turn[p] as Basis) * (_rest_b[p] as Basis)).transposed() * g
		_skel.set_bone_pose_rotation(_bone[b], g.get_rotation_quaternion())

	joints = {"pelvis": _at["hips"], "chest": ((_at["upper_l"] as Vector3) + (_at["upper_r"] as Vector3)) * 0.5, "neck": _at["neck"],
		"head": on_body((_info["eyes"] as Vector3) - Vector3(0, 0, 0.09), "head")}
	for s in ["l", "r"]:
		joints["sh_" + s] = _at["upper_" + s]
		joints["el_" + s] = _at["fore_" + s]
		joints["wr_" + s] = _at["hand_" + s]
		joints["hip_" + s] = _at["thigh_" + s]
		joints["kn_" + s] = _at["shin_" + s]
		joints["an_" + s] = _at["foot_" + s]
	_animate_face(delta, br)
	_posed = true


func _animate_face(delta: float, br: float) -> void:
	# blinking: the lids close and open quickly
	_next_blink -= delta
	if _next_blink <= 0.0:
		_blink = 0.2
		_next_blink = 2.0 + randf() * 3.5
	_blink = maxf(0.0, _blink - delta)
	var want := {"smile": 0.12, "worry": 0.0, "pain": 0.0, "open": 0.0}
	match mood:
		"happy": want["smile"] = 0.75
		"worried":
			want["smile"] = 0.0
			want["worry"] = 0.8
		"pain":
			want["smile"] = 0.0
			want["pain"] = 0.75
			want["worry"] = 0.35
			want["open"] = 0.12
	if _talk > 0.0:
		_talk -= delta
		want["open"] = 0.12 + 0.3 * absf(sin(_t * 9.0) * sin(_t * 5.3 + 1.0))
	elif pose == "tripod":
		want["open"] = 0.35 + br * 0.08
	elif pose == "sit":
		want["open"] = 0.2 + br * 0.06
	for k in want:
		_shape[k] = lerpf(float(_shape.get(k, want[k])), want[k], 1.0 - exp(-delta * (22.0 if k == "open" else 7.0)))
	_shape["blink"] = sin(_blink / 0.2 * PI) if _blink > 0.0 else 0.0
	_shape["breath"] = br * (0.62 if pose == "lie" else 0.4)
	for f in _faces:
		var mi: MeshInstance3D = f[0]
		for s in f[1]:
			mi.set_blend_shape_value(f[1][s], float(_shape[s]))
