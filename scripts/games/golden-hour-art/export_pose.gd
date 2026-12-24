extends Node
## Writes Mr Amoah, lying in his bed, as an .obj so that build_ward.py can lay the blanket and shape the pillow on him.
##   godot --headless --path games/golden-hour -s ... (see README.md): OUT=/path/patient.obj

func _ready() -> void:
	var f := Figure.new()
	f.model = "amoah"
	f.pose = "lie"
	f.transform = Ward.PATIENT_AT
	add_child(f)
	f.set_process(false)
	f._breath_phase = -f._seed
	f.update_pose(0.0)
	await get_tree().process_frame
	await get_tree().process_frame
	var out := FileAccess.open(OS.get_environment("OUT"), FileAccess.WRITE)
	var base := 1
	for n in f.find_children("*", "MeshInstance3D", true, false):
		var mi: MeshInstance3D = n
		if not (String(mi.name) in ["skin", "skin_body", "cloth"]):
			continue
		var m := mi.bake_mesh_from_current_skeleton_pose()
		out.store_line("o " + mi.name)
		for s in m.get_surface_count():
			var a := m.surface_get_arrays(s)
			for v in a[Mesh.ARRAY_VERTEX]:
				var w: Vector3 = mi.global_transform * v
				out.store_line("v %f %f %f" % [w.x, w.y, w.z])
			var idx: PackedInt32Array = a[Mesh.ARRAY_INDEX]
			for i in range(0, idx.size(), 3):
				out.store_line("f %d %d %d" % [idx[i] + base, idx[i + 2] + base, idx[i + 1] + base])
			base += (a[Mesh.ARRAY_VERTEX] as PackedVector3Array).size()
	out.close()
	get_tree().quit()
