shader_type spatial;
// Everything that stands still in the ward. The light was worked out beforehand (Cycles, see
// scripts/games/golden-hour-art) and is read from one picture; the live light only adds the
// shadows of the people. A cheap reflection of floor, walls and lamps gives metal and tiles their shine.
render_mode ambient_light_disabled, cull_back;

uniform vec4 color : source_color = vec4(1.0);
uniform sampler2D pattern : source_color, repeat_enable, filter_linear_mipmap_anisotropic, hint_default_white;
uniform sampler2D light_map : repeat_disable, filter_linear;
uniform float rough = 0.8;
uniform float shine = 0.3;
uniform float live = 0.30;   // how much of the light is the live one

void fragment() {
	vec3 a = color.rgb * texture(pattern, UV).rgb;
	vec3 l = pow(texture(light_map, UV2).rgb, vec3(2.2)) * 2.0;
	ALBEDO = a * live;
	ROUGHNESS = rough;
	SPECULAR = 0.0;
	vec3 r = (INV_VIEW_MATRIX * vec4(reflect(-VIEW, NORMAL), 0.0)).xyz;
	vec3 room = mix(vec3(0.42, 0.40, 0.36), vec3(0.86, 0.85, 0.79), smoothstep(-0.35, 0.35, r.y));
	room += vec3(1.1, 1.05, 0.95) * smoothstep(0.80, 0.97, r.y);
	float gloss = (1.0 - rough) * (1.0 - rough);
	float edge = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 5.0);
	float f = gloss * mix(shine * shine * 0.55, 1.0, edge * 0.75);
	EMISSION = a * l * (1.0 - live * 0.8) * (1.0 - f) + room * f * clamp(dot(l, vec3(0.4)), 0.15, 1.3);
}
