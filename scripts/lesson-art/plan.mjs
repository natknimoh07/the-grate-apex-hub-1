// Which picture each HB1 lesson has: the name of a drawing (drawings-a.mjs, drawings-b.mjs), or an emoji
// where a drawing of our own would not be good enough (owner, 2026-12-24: draw only what comes out well;
// no drawn people or animals beyond the insects already checked).
export const PLAN = {
  'algebra-01': 'venn', 'algebra-numbers': 'numberLine', 'algebra-02': 'crossLines', 'algebra-03': 'expLog', 'algebra-04': 'sequence',
  'algebra-05': 'pascal', 'algebra-06': 'line', 'algebra-07': 'triangle', 'algebra-08': 'matrix', 'algebra-09': 'limitCurve', 'algebra-10': 'tangent',
  'algebra-diff-apps': 'peak', 'algebra-diff-business': '💰', 'algebra-11': 'areaUnder', 'algebra-int-apps': 'areaBetween', 'algebra-diffeq': 'dydx',

  'anatomy-01': '🧍', 'anatomy-02': '🦴', 'anatomy-03': 'joint', 'anatomy-03a': '🔬', 'anatomy-04': 'columnar', 'anatomy-04a': 'threeEpithelia',
  'anatomy-04b': 'stratified', 'anatomy-04c': 'acinus', 'anatomy-05': 'connective', 'anatomy-05a': 'fat', 'anatomy-05b': 'osteon', 'anatomy-06': '💪',
  'anatomy-06a': 'striated', 'anatomy-07': 'neuron', 'anatomy-07a': 'nerveSection', 'anatomy-07b': 'villi', 'anatomy-07c': 'skin', 'anatomy-08': 'uterus',
  'anatomy-08a': 'follicle', 'anatomy-08b': '🗓️', 'anatomy-08c': '🤱', 'anatomy-09': '♂️', 'anatomy-09a': 'sperm', 'anatomy-09b': 'duct',
  'anatomy-09c': '🔍', 'anatomy-10': 'blastocyst',

  'behavioural-01': 'psi', 'behavioural-02': '🛋️', 'behavioural-03': '🧠', 'behavioural-learning': 'bell', 'behavioural-memory': '🧩',
  'behavioural-personality': '🎭', 'behavioural-04': '🎯', 'behavioural-stress': '😰',

  'biochemistry-01': '🗺️', 'biochemistry-02': 'enzyme', 'biochemistry-03': 'glycolysis', 'biochemistry-04': 'gluconeogenesis', 'biochemistry-05': '🍯',
  'biochemistry-06': 'krebs', 'biochemistry-07': 'pentose', 'biochemistry-08': 'glycogen', 'biochemistry-09': 'etc', 'biochemistry-10': 'chainCut',
  'biochemistry-connects': 'network', 'biochemistry-prac-lab-skills': '🥼', 'biochemistry-prac-units': '⚖️', 'biochemistry-prac-blood-tubes': 'bloodTubes', 'biochemistry-prac-amylase': '👅',
  'biochemistry-prac-carbohydrates': 'colourTubes', 'biochemistry-prac-glucose': 'glucometer', 'biochemistry-prac-urinalysis': 'dipstick',

  'biolchem-01': 'elements', 'biolchem-02': '🐒', 'biolchem-03': 'atom', 'biolchem-thermodynamics': 'barrier', 'biolchem-04': 'sharedBond',
  'biolchem-05': '🍬', 'biolchem-06': 'dna', 'biolchem-07': 'protein', 'biolchem-08': 'enzyme', 'biolchem-09': 'network', 'biolchem-10': '🧈',

  'bmc-alkanes': 'propane', 'bmc-05': 'ethene', 'bmc-alkynes': 'ethyne', 'bmc-04': 'benzene', 'bmc-02': 'halide', 'bmc-alcohols': 'alcohol',
  'bmc-aldehydes-ketones': 'aldehyde', 'bmc-ketones': 'ketone', 'bmc-03': 'acid', 'bmc-acid-derivatives': 'ester', 'bmc-01': 'amine', 'bmc-stereochemistry': 'mirror',

  'cellstruct-01': 'lens', 'cellstruct-02': '🔬', 'cellstruct-03': 'cell', 'cellstruct-04': 'mitochondrion', 'cellstruct-05': 'membrane',

  'commskills-01': '🔤', 'commskills-02': '🤔', 'commskills-03': 'punctuation', 'commskills-04': '🤝', 'commskills-05': '📝', 'commskills-06': 'correction', 'commskills-writing': '✍️',

  'compapp-01': 'grid', 'compapp-02': 'formula', 'compapp-03': 'sum', 'compapp-04': '🎨', 'compapp-05': '🖨️', 'compapp-06': '📁', 'compapp-07': 'charts',
  'compapp-08': '📽️', 'compapp-09': '🖼️', 'compapp-10': '🎬',

  'entomology-01': '🪲', 'entomology-vector-control': '🛡️', 'entomology-02': 'mosquito', 'entomology-03': '🦟', 'entomology-04': '🛏️', 'entomology-fleas': '🐀',
  'entomology-05': 'mite', 'entomology-blackflies': '🏞️', 'entomology-06': '😴', 'entomology-07': 'tick', 'entomology-08': '🪳', 'entomology-09': '🧰',
  'entomology-10': '🪰', 'entomology-harm': '🐝',

  'medgen-history': '📜', 'medgen-01': 'cell', 'medgen-02': 'chromosome', 'medgen-microdeletion': 'deletion', 'medgen-03': 'mitosis', 'medgen-apoptosis': '🍂',
  'medgen-04': 'punnett', 'medgen-probability': '🎲', 'medgen-05': 'sexChromosomes', 'medgen-06': 'dna', 'medgen-genomics': 'gel', 'medgen-07': 'phage',
  'medgen-rdna': 'plasmid', 'medgen-08': 'toggle', 'medgen-cancer': '🎗️', 'medgen-prions': '🐄', 'medgen-immuno': 'antibody',

  'physiology-01': 'channel', 'physiology-02': '🌡️', 'physiology-03': 'actionPotential', 'physiology-04': 'sarcomere', 'physiology-05': 'heart',
  'physiology-06': 'spindleCells', 'physiology-07': 'synapse', 'physiology-ans': '⚖️', 'physiology-08': 'redCells',

  'stats-01': '📊', 'stats-02': '📋', 'stats-03': 'histogram', 'stats-04': '🎲', 'stats-05': 'lollipops', 'stats-06': 'normal',
};
