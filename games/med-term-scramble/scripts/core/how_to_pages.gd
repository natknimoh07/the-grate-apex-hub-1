class_name HowToPages
## What "How to play" says (shown by scripts/ui/how_to.gd).

const RIGHT_SOUND := "correct"
const PAGES: Array = [
	{"title": "Unscramble the term", "text": "You get a clue and jumbled letters. Tap the letters in order, or type them, then press Check. Answer fast and in a row for more points.",
		"try": {"kind": "order", "ask": "a blood clot that has travelled and blocks a vessel.", "parts": ["E", "M", "B", "O", "L", "U", "S"], "ok": "EMBOLUS. That is a whole round."}},
	{"title": "Stuck?", "text": "Shuffle mixes the letters again, and tapping a letter you have placed takes it back. When time runs out you see the answer and what it means. A term you miss comes back on later days until it sticks."},
	{"title": "Word Parts: read words you never met", "text": "Most medical words are built from a few parts. Learn the parts, build terms, read new ones, then name what the patient has.",
		"try": {"kind": "order", "ask": "build the word for low blood sugar.", "parts": ["hypo", "glyc", "aemia"], "ok": "hypo (low) + glyc (sugar) + aemia (blood)."}},
	{"title": "Pick how you play", "text": "Single player has four modes:\n•  Word Parts: best place to start.\n•  Classic Scramble: against the clock.\n•  Medical Rush: each term also asks a quick clinical question.\n•  Case Mode: solve a patient, one term at a time.\n\nPractice has no clock."},
	{"title": "Play with friends", "text": "Multiplayer: one person creates a room and shares the code, the others choose Join a room. Everyone gets the same words at the same time.\n\nSigned in to GrAte Apex, your stars are kept on your account and levels earn XP."},
]
