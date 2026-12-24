# Run the Cell: the older Pathway Lab maps that have no full pathway in data/pathways, from the owner's
# prototype (games/pathway-lab/data/pathways.json), in the app's spelling. Writes src/data/run-the-cell/more-maps.json.
import json, re
FULL = {'gly1','gly2','tca','urea','gluco','glycogenolysis','ppp','fructose','galactose','boxid','fasyn','hemesyn','etc','coag'}
SPELL = [('hemoglobin','haemoglobin'),('Hemoglobin','Haemoglobin'),(r'\bheme\b','haem'),(r'\bHeme\b','Haem'),('Norepinephrine','Noradrenaline'),('norepinephrine','noradrenaline'),('Epinephrine','Adrenaline'),(r'\bepinephrine','adrenaline'),('Leukocyte','Leucocyte'),('leukocyte','leucocyte'),('Esophag','Oesophag'),('esophag','oesophag'),('edema','oedema'),('anemia','anaemia'),('ischemi','ischaemi'),('estrogen','oestrogen'),('Estrogen','Oestrogen'),('signaling','signalling')]
def fix(text):
    for a, b in SPELL: text = re.sub(a if a.startswith(r'\b') else r'(?<![a-zA-Z])' + a if a[0].islower() and a in ('edema','estrogen','esophag','hemoglobin') else a, b, text)
    return re.sub(r'\bAlpha-', 'α-', re.sub(r'\balpha-', 'α-', text))
maps = [{'id': p['id'], 'name': fix(p['name']), 'subject': p['subj'], 'intro': fix(p['blurb']), 'cells': [{'label': fix(n['n']), 'info': fix(n['i'])} for n in p['nodes']]}
        for p in json.load(open('games/pathway-lab/data/pathways.json', encoding='utf8'))['pathways'] if p['id'] not in FULL]
json.dump(maps, open('src/data/run-the-cell/more-maps.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(len(maps), 'maps', sum(len(m['cells']) for m in maps), 'cells')
