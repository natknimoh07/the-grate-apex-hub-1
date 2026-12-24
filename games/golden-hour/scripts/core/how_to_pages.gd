class_name HowToPages
## What "How to play" says (shown by scripts/ui/how_to.gd).

const RIGHT_SOUND := "correct"
const PAGES: Array = [
	{"title": "Six shifts on the ward", "text": "Every shift has four steps. Each one opens the next.\n•  Learn: Sister Rebecca shows you the skill.\n•  Drill: six quick questions against the clock. Five right opens Prove.\n•  Prove: look after Mr Amoah yourself.\n•  Do it for real: a hands-on checklist that a partner ticks."},
	{"title": "Tap the gold dots", "text": "In Prove you stand in the ward. A gold dot marks each thing you can do. Drag to look around the room.",
		"picture": "res://assets/ward/how_to.webp", "try": {"kind": "dot", "ask": "tap the gold dot to check his pulse.", "at": Vector2(0.45, 0.573), "ok": "That is how you start every task."}},
	{"title": "Order matters", "text": "Clean hands, a closed curtain and a kind word come before you touch a patient. Skip one and you lose points.",
		"try": {"kind": "order", "ask": "tap these from first to last.", "parts": ["Wash hands", "Close the curtain", "Greet him", "Take his pulse"], "join": " › ", "ok": "Now he is safe, covered and knows who you are."}},
	{"title": "Safety and Dignity", "text": "Both meters start at 100 and must stay at 80 or more. There is no game over: read the notes and play the shift again.",
		"try": {"kind": "choose", "ask": "he is awake as you arrive. What do you do?", "options": ["Greet him and ask if it is all right", "Start straight away to save time"], "ok": "Yes. Asking first keeps his dignity.", "no": "He would lose dignity. What would you want a nurse to do?"}},
	{"title": "Count like a nurse", "text": "For pulse and breathing, tap in time with what you see for 15 seconds. The game multiplies by 4 for you.\n\nWatch his chest rise and fall. Nothing starts until you press Start."},
]
