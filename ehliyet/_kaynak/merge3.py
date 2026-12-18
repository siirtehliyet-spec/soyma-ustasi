import json, difflib, re
files = ['t5', 'i4', 'm3', 'a3']
Q = []
for f in files:
    ns = {}; exec(open(f + '.py', encoding='utf8').read(), ns)
    for q, c, w, e in ns['D']:
        assert len(w) == 3 and c not in w and len(set(w)) == 3, (f, q)
        Q.append([ns['K'], q, c, w[0], w[1], w[2], e, ''])
old = json.load(open('/tmp/er/existing_text.json'))
def n(s): return re.sub(r'[^a-zçğıöşü0-9 ]', '', s.lower().replace('İ', 'i').replace('I', 'ı'))
oldn = [(n(o[1]), n(o[2])) for o in old]
keep, drop, seen = [], [], set()
for q in Q:
    qn, an = n(q[1]), n(q[2])
    if qn in seen: drop.append(('self', q[1])); continue
    bad = None
    for oq, oa in oldn:
        if qn == oq or (difflib.SequenceMatcher(None, qn, oq).ratio() > 0.86 and difflib.SequenceMatcher(None, an, oa).ratio() > 0.6):
            bad = oq; break
    if bad: drop.append((q[1], bad)); continue
    seen.add(qn); keep.append(q)
json.dump(keep, open('/home/claude/eq2/q3_text.json', 'w'), ensure_ascii=False)
from collections import Counter
print('toplam', len(Q), 'kalan', len(keep), 'düşen', len(drop), Counter(q[0] for q in keep))
for d in drop: print('  -', d[0][:70], '||', d[1][:70])
