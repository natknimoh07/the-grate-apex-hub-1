class_name XpNote
extends PanelContainer
## "+10 XP in GrAte Apex": shown when the app says it has paid for this round. Hidden until then.


func _ready() -> void:
	visible = false
	size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	add_theme_stylebox_override("panel", Style.box(Color(Style.c("good"), 0.15), Color.TRANSPARENT, 999, 0, Vector4(12, 5, 12, 6)))
	AppLink.xp_paid.connect(_paid)
	_paid(AppLink.unseen_xp)


func _paid(amount: int) -> void:
	if amount <= 0 or visible:
		return
	AppLink.unseen_xp = 0
	visible = true
	add_child(UI.label("+%d XP in GrAte Apex" % amount, 15, "good", "bold", false))
	UI.fade_in(self, 0.3)
