import json, difflib, re, unicodedata, subprocess
files = ['t1','t2','t3','t4','i1','i2','i3','m1','m2','a1','a2']
Q = []
for f in files:
    ns = {}; exec(open(f + '.py').read(), ns)
    for q, c, w, e in ns['D']:
        assert len(w) == 3 and c not in w and len(set(w)) == 3, (f, q)
        Q.append([ns['K'], q, c, w[0], w[1], w[2], e])
old = json.loads(subprocess.check_output(['node', '-e', "global.window=global;eval(require('fs').readFileSync('/home/claude/soyma-ustasi/ehliyet/www/questions.js','utf8'));process.stdout.write(JSON.stringify(EQ))"]))
def n(s): return re.sub(r'[^a-zçğıöşü0-9 ]', '', s.lower().replace('İ', 'i').replace('I', 'ı'))
oldn = [(n(o[1]), n(o[2])) for o in old]
keep, drop = [], []
seen = set()
for q in Q:
    qn, an = n(q[1]), n(q[2])
    if (qn, an) in seen: drop.append(('self', q[1])); continue
    bad = None
    for oq, oa in oldn:
        if qn == oq or (difflib.SequenceMatcher(None, qn, oq).ratio() > 0.86 and difflib.SequenceMatcher(None, an, oa).ratio() > 0.6):
            bad = oq; break
    if bad: drop.append((q[1], bad)); continue
    seen.add((qn, an)); keep.append(q)
json.dump(keep, open('q_text.json', 'w'), ensure_ascii=False)
print('toplam', len(Q), 'kalan', len(keep), 'düşen', len(drop))
for d in drop: print('  -', d[0][:80], '||', d[1][:80])
from collections import Counter
print(Counter(q[0] for q in keep))
