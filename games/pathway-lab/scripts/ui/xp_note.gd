class_name XpNote
extends HBoxContainer
## "+10 XP in GrAte Apex": shown when the app says it has paid for this round. Empty until then.


func _ready() -> void:
	visible = false
	AppLink.xp_paid.connect(_paid)
	_paid(AppLink.unseen_xp)


func _paid(amount: int) -> void:
	if amount <= 0 or visible:
		return
	AppLink.unseen_xp = 0
	visible = true
	add_child(UI.pill("+%d XP in GrAte Apex" % amount, "good"))
	UI.fade_in(self, 0.3)
