class_name BlockFx
extends Node2D
## A 2x2 / 3x3 giant wild on the board (Energoon or Gargantoon), drawn as one animated block (original design).

var kind := "G"        # "G" Gargantoon, "g" Energoon
var half := Vector2(50, 50)
var tex: Texture2D
var t := 0.0
var _box := StyleBoxFlat.new()
static var _font: Font = null


func setup(k: String, size_px: Vector2, wild: Texture2D) -> void:
	kind = k
	half = size_px * 0.5
	tex = wild
	var c1 := Color("8a3dff") if kind == "G" else Color("1fc5ff")
	_box.bg_color = Color(c1.r * 0.25, c1.g * 0.25, c1.b * 0.35, 0.96)
	_box.border_color = Color("ffe27a") if kind == "G" else Color("9ff6ff")
	_box.set_border_width_all(4)
	_box.set_corner_radius_all(int(minf(half.x, half.y) * 0.22))
	_box.shadow_color = Color(c1, 0.75)
	_box.shadow_size = int(minf(half.x, half.y) * 0.18)
	queue_redraw()


func _process(delta: float) -> void:
	t += delta
	queue_redraw()


func _draw() -> void:
	var r := Rect2(-half + Vector2(3, 3), half * 2.0 - Vector2(6, 6))
	var c1 := Color("c070ff") if kind == "G" else Color("3de8ff")
	var c2 := Color("ffe27a") if kind == "G" else Color("6dffb0")
	draw_style_box(_box, r)
	var R := minf(half.x, half.y)
	for k in 6:
		draw_circle(Vector2.ZERO, R * (0.95 - k * 0.13), Color(c1.r, c1.g, c1.b, 0.07))
	var step := TAU / 16.0
	for k in 16:
		if k % 2 == 0:
			var a0 := t * 1.2 + k * step
			draw_arc(Vector2.ZERO, R * 0.86, a0, a0 + step * 0.85, 6, c2, 3.0, true)
	for k in 24:
		if k % 3 == 0:
			var a1 := -t * 0.8 + k * TAU / 24.0
			draw_arc(Vector2.ZERO, R * 0.72, a1, a1 + TAU / 24.0, 4, Color(c1, 0.8), 2.0, true)
	if tex:
		var s := R * 1.35 * (1.0 + 0.04 * sin(t * 4.0))
		draw_texture_rect(tex, Rect2(Vector2(-s, -s) * 0.5, Vector2(s, s)), false, Color(1, 0.92, 1, 1) if kind == "G" else Color(0.9, 1, 1, 1))
	if _font == null:
		_font = load("res://assets/fonts/FiraSans-Black.ttf")
	var font: Font = _font if _font != null else ThemeDB.fallback_font
	var fs := int(R * (0.2 if half.x >= half.y * 0.9 else 0.18))
	var label := "GARGANTOON" if kind == "G" else "ENERGOON"
	draw_string_outline(font, Vector2(-half.x, half.y - fs * 0.55), label, HORIZONTAL_ALIGNMENT_CENTER, half.x * 2.0, fs, 6, Color(0, 0, 0, 0.9))
	draw_string(font, Vector2(-half.x, half.y - fs * 0.55), label, HORIZONTAL_ALIGNMENT_CENTER, half.x * 2.0, fs, c2)
