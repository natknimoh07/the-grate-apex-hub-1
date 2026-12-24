class_name HowToPages
## What "How to play" says (shown by scripts/ui/how_to.gd).

const RIGHT_SOUND := "place"
const PAGES: Array = [
	{"title": "Learn it first", "text": "Open any pathway and choose Learn it first. It walks you through every step: what it does, and a line to remember it by."},
	{"title": "Fill the gaps", "text": "Some steps are missing. Drag a piece into its gap, or tap the piece, then the gap. The shape tells you what belongs there: diamonds are enzymes, rings are molecules.",
		"try": {"kind": "choose", "ask": "which enzyme fits the gap?", "chain": ["Glucose", "?", "Glucose-6-phosphate"], "options": ["Hexokinase", "Pyruvate kinase", "Aldolase"], "ok": "Right. Hexokinase adds the first phosphate.", "no": "That one works further down. Which one adds a phosphate to glucose?"}},
	{"title": "Arrange the order", "text": "Every step is shuffled. Drag them, or use the arrows, then press Check order.",
		"try": {"kind": "order", "ask": "tap these from first to last.", "parts": ["Glucose", "Pyruvate", "Acetyl-CoA"], "join": " › ", "ok": "That is the way glucose goes when there is oxygen."}},
	{"title": "Run it, then Fix it", "text": "Fifteen pathways have two more modes, marked Run · Fix.\n•  Run it: tap where energy is made and spent, then say what a signal does.\n•  Fix it: read the patient, find the broken step, then what piles up behind it.",
		"try": {"kind": "choose", "ask": "an enzyme is missing. What piles up?", "options": ["What comes before it", "What comes after it"], "ok": "Yes. It cannot move on, so it piles up behind the block.", "no": "Nothing gets past the missing enzyme. So where is the queue?"}},
	{"title": "Hints, stars and misses", "text": "You have 3 hints in a round, and tapping any piece explains it. Relaxed, Standard and Expert change the clock and the gaps.\n\nSteps you miss come back after 1, 3, 7 and 21 days. Signed in to GrAte Apex, your stars are kept on your account and earn XP."},
]
