extends Control
## Renders Sister Rebecca's portrait (calm, blinking, speaking, side by side) and the picture on the
## "How to play" page to the folder in OUT. Run inside the game's project with a display (xvfb is enough).

func _ready() -> void:
	var out := OS.get_environment("OUT") + "/"
	var sv := SubViewport.new()
	sv.own_world_3d = true
	sv.transparent_bg = true
	sv.size = Vector2i(512, 512)
	sv.msaa_3d = Viewport.MSAA_8X
	sv.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	add_child(sv)
	var env := WorldEnvironment.new()
	env.environment = Environment.new()
	env.environment.background_mode = Environment.BG_COLOR
	env.environment.background_color = Color("#8fb3a2")
	env.environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.environment.ambient_light_color = Color("#f4efe4")
	env.environment.ambient_light_energy = 0.55
	env.environment.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.environment.tonemap_white = 1.6
	sv.add_child(env)
	var sun := DirectionalLight3D.new()
	sun.light_energy = 0.8
	sun.light_color = Color("#fff3e0")
	sv.add_child(sun)
	sun.look_at_from_position(Vector3(-1.4, 2.6, 2.4), Vector3(0, 1.5, 0))
	var f := Figure.new()
	f.model = "rebecca"
	f.mood = "happy"
	sv.add_child(f)
	f.rotation.y = 0.22
	var cam := Camera3D.new()
	cam.fov = 17
	sv.add_child(cam)
	for i in 60:
		f.update_pose(0.03)
	f.set_process(false)
	var face := f.anchor("head")
	cam.look_at_from_position(face + Vector3(0, 0.03, 1.15), face + Vector3(0, 0.0, 0))
	var strip := Image.create(768, 256, false, Image.FORMAT_RGB8)
	for i in 3:
		for entry in f._faces:
			for s in entry[1]:
				(entry[0] as MeshInstance3D).set_blend_shape_value(entry[1][s], {"smile": 0.6, "blink": 1.0 if i == 1 else 0.0, "open": 0.22 if i == 2 else 0.0}.get(s, 0.0))
		for n in 3:
			await get_tree().process_frame
		await RenderingServer.frame_post_draw
		var im := sv.get_texture().get_image()
		im.resize(256, 256, Image.INTERPOLATE_LANCZOS)
		im.convert(Image.FORMAT_RGB8)
		strip.blit_rect(im, Rect2i(0, 0, 256, 256), Vector2i(256 * i, 0))
	strip.save_webp(out + "rebecca_portrait.webp", true, 0.9)
	sv.queue_free()
	# the ward from beside the bed; the gold dot goes on his wrist
	sv = SubViewport.new()
	sv.own_world_3d = true
	sv.size = Vector2i(1280, 800)
	sv.msaa_3d = Viewport.MSAA_4X
	sv.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	add_child(sv)
	var w := Ward.new()
	sv.add_child(w)
	w.set_view([Vector3(0.75, 2.0, 3.0), Vector3(0.1, 0.98, -0.2)])
	w.yaw = -0.15
	w._turn = -0.15
	for i in 40:
		w._process(0.05)
		w.yaw = -0.15
	for n in 4:
		await get_tree().process_frame
	await RenderingServer.frame_post_draw
	var pic := sv.get_texture().get_image()
	var at := w.camera.unproject_position(w.patient.anchor("wrist"))
	pic.resize(960, 600, Image.INTERPOLATE_LANCZOS)
	pic.save_webp(out + "how_to.webp", true, 0.85)
	printerr("> the wrist is at ", at / Vector2(1280, 800))
	get_tree().quit()
