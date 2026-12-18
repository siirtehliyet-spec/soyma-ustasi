# gen3.py — Ehliyet ek görselli soru bankası (Aralık 2026, 2. paket)
# Çıktı: /home/claude/eq2/q3.json (sorular) + /home/claude/eq2/ev3.json (sahne SVG'leri)
import json, random, re
random.seed(20261218)
SRC = '/tmp/k10/ehliyet/_kaynak/'
signs = json.load(open('/home/claude/eq2/signs.json'))
lamps = json.load(open('/home/claude/eq2/lamps.json'))

# kavşak sahne yardımcılarını mevcut üreticiden al (SCN listesinden önceki kısım)
_src = open(SRC + 'gen_scenes_real.py', encoding='utf8').read()
_ns = {}
exec(_src[:_src.index('SCN = [')], _ns)
scene, rapp, sign_at, light_at, COLS = _ns['scene'], _ns['rapp'], _ns['sign_at'], _ns['light_at'], _ns['COLS']

Q, EV = [], {}
def add(k, q, c, w, e, key):
    assert len(w) == 3 and c not in w and len(set(w)) == 3, (q, c, w)
    Q.append([k, q, c, w[0], w[1], w[2], e, key])

# aynı adlı levhaları ayırt et
from collections import Counter
nc = Counter(s['n'] for s in signs)
def nm(s): return s['n'] + (' (' + s['g'].lower() + ')' if nc[s['n']] > 1 else '')
PARK = {"Duraklamak ve park etmek yasak", "Park etmek yasak", "Park yeri", "Engelli araçları için park yeri", "Otobüs durağı", "Taksi durağı", "Tramvay durağı"}
SIM = {  # birbirine çok benzeyip karıştırılmaması gerekenler aynı soruda yan yana gelmesin
}

FONT = 'font-family="-apple-system,system-ui,Segoe UI,Roboto,Arial"'
def grid(keys, labels, kind='sign', W=480, H=150):
    """4 görseli yan yana, altlarında numara ile çizer. Görseller %SIGN% yer tutucusuyla gömülür."""
    n = len(keys); cw = W / n; s = '<rect width="%d" height="%d" fill="#f4f5f2"/>' % (W, H)
    for i, (k, lab) in enumerate(zip(keys, labels)):
        cx = cw * i + cw / 2; sz = 92 if kind == 'sign' else 86
        s += '<rect x="%.0f" y="6" width="%.0f" height="%d" rx="12" fill="#fff" stroke="#d9dcd6"/>' % (cw * i + 6, cw - 12, H - 12)
        s += '<g transform="translate(%.0f,%.0f)">%%SIGN:%s:%d%%</g>' % (cx - sz / 2, 14, k, sz)
        s += '<circle cx="%.0f" cy="%d" r="13" fill="#004225"/><text x="%.0f" y="%d" text-anchor="middle" %s font-size="16" font-weight="800" fill="#fff">%s</text>' % (cx, H - 22, cx, H - 16.5, FONT, lab)
    return '<svg viewBox="0 0 %d %d" xmlns="http://www.w3.org/2000/svg">%s</svg>' % (W, H, s)

LAB = ['1', '2', '3', '4']
def numbered(correct_idx):
    c = '%s numaralı' % LAB[correct_idx]
    return c

# ---------- A) "Hangisi X levhasıdır?" ----------
cntA = 0
for s in signs:
    same = [x for x in signs if x['g'] == s['g'] and x['n'] != s['n']]
    other = [x for x in signs if x['g'] != s['g'] and x['n'] != s['n']]
    for v in range(2):
        if v == 0 and len(same) >= 3: ds = random.sample(same, 3)
        else: ds = random.sample(same, min(1, len(same))) + random.sample(other, 3 - min(1, len(same)))
        items = ds + [s]; random.shuffle(items); ci = items.index(s)
        key = 'g3s_%s_%d' % (s['key'], v)
        EV[key] = grid([x['key'] for x in items], LAB)
        c = '%s numaralı levha' % LAB[ci]
        w = ['%s numaralı levha' % LAB[j] for j in range(4) if j != ci]
        q = random.choice(['Şekildeki levhalardan hangisi "%s" levhasıdır?', 'Aşağıdakilerden hangisi "%s" anlamına gelen trafik işaretidir?']) % nm(s)
        add('t', q, c, w, nm(s) + ': ' + s['d'], key); cntA += 1

# ---------- B) "Hangisi ... grubundadır?" ----------
GQ = {'Tehlike uyarı': 'tehlike uyarı işaretidir', 'Yasaklama': 'yasaklama işaretidir', 'Zorunluluk': 'mecburiyet (zorunluluk) işaretidir', 'Bilgi': 'bilgi işaretidir'}
GE = {'Tehlike uyarı': 'Tehlike uyarı işaretleri genellikle beyaz zemin üzerine kırmızı kenarlı üçgen biçimindedir ve sürücüyü ileride bulunan bir tehlikeye karşı uyarır.',
      'Yasaklama': 'Yasaklama işaretleri genellikle kırmızı kenarlı daire biçimindedir; belirli bir hareketi veya taşıtı yasaklar.',
      'Zorunluluk': 'Mecburiyet işaretleri mavi zeminli daire biçimindedir; uyulması zorunlu bir yön, hız veya kullanım belirtir.',
      'Bilgi': 'Bilgi işaretleri genellikle mavi zeminli kare veya dikdörtgendir; sürücüye yol, tesis veya yer hakkında bilgi verir.'}
cntB = 0
for g, phrase in GQ.items():
    pool = [x for x in signs if x['g'] == g and x['n'] not in PARK and 'sonu' not in x['n']]
    rest = [x for x in signs if x['g'] not in (g, 'Öncelik') and x['n'] not in PARK and 'sonu' not in x['n']]
    for s in random.sample(pool, min(30, len(pool))):
        ds = []
        for gg in random.sample([x for x in GQ if x != g], 3):
            ds.append(random.choice([x for x in rest if x['g'] == gg]))
        items = ds + [s]; random.shuffle(items); ci = items.index(s)
        key = 'g3g_%s' % s['key']
        EV[key] = grid([x['key'] for x in items], LAB)
        add('t', 'Şekildeki trafik işaretlerinden hangisi %s?' % phrase, '%s numaralı levha' % LAB[ci],
            ['%s numaralı levha' % LAB[j] for j in range(4) if j != ci], GE[g] + ' (' + nm(s) + ')', key); cntB += 1

# ---------- C) Gösterge lambaları: "Hangisi X lambasıdır?" ----------
cntC = 0
for l in lamps:
    for v in range(2):
        ds = random.sample([x for x in lamps if x['key'] != l['key']], 3)
        items = ds + [l]; random.shuffle(items); ci = items.index(l)
        key = 'g3d_%s_%d' % (l['key'], v)
        EV[key] = grid([x['key'] for x in items], LAB, kind='lamp')
        add('m', 'Şekildeki gösterge lambalarından hangisi %s%s?' % (l['n'][0].lower() + l['n'][1:] if not l['n'].split()[0].isupper() and l['n'][:3] not in ('ABS', 'ESP') else l['n'], 'dır' if l['n'][-1] in 'aıou' else 'dir'),
            '%s numaralı lamba' % LAB[ci], ['%s numaralı lamba' % LAB[j] for j in range(4) if j != ci],
            l['n'] + ' gösterge panelinde bu sembolle gösterilir.', key); cntC += 1

# ---------- D) Yeni kavşak senaryoları ----------
SCN = [
 ([('S','straight','car'),('E','right','car')], {}, {}, 1, "Işık ve işaret olmayan kavşakta sağdan gelen araç önceliklidir; sağdan gelen araç sağa dönse de diğer araç ona yol verir."),
 ([('S','right','car'),('E','straight','car')], {}, {}, 1, "Kontrolsüz kavşakta her sürücü sağından gelen araca yol verir."),
 ([('S','straight','car'),('W','right','car')], {}, {}, 0, "Soldan gelen araç, sağında kalan araca yol vermelidir."),
 ([('S','left','car'),('N','right','car')], {}, {}, 1, "Sola dönecek araç, karşı yönden gelen ve sağa dönen ya da düz giden araçlara yol verir."),
 ([('S','straight','car'),('E','straight','car')], {}, {'S':'r','E':'g'}, 1, "Işıklı kavşakta yeşil ışıktaki araç geçer; kırmızı ışıktaki araç durma çizgisinde bekler."),
 ([('S','straight','car'),('E','straight','car')], {'E':'sg12'}, {}, 0, "DUR levhası bulunan yoldaki araç, sağdan gelse bile tam durup diğer yoldaki araçlara yol vermelidir."),
 ([('S','straight','car'),('E','straight','bus')], {'E':'sg13'}, {}, 0, "Yol ver levhası olan yoldan gelen araç, büyüklüğü ne olursa olsun diğer yoldaki araçlara yol verir."),
 ([('S','straight','car'),('W','straight','car')], {'S':'sg14','W':'sg13'}, {}, 0, "Ana yol üzerindeki araç önceliklidir; yol ver levhalı yoldaki araç bekler."),
 ([('S','right','car'),('W','straight','amb')], {}, {}, 1, "Işıklı ve sesli uyarı veren ambulans geçiş üstünlüğüne sahiptir; diğer sürücüler yol verir."),
 ([('S','straight','car'),('E','left','car')], {'E':'sg13'}, {}, 0, "Yol ver levhası olan yoldan gelen araç, kavşaktaki diğer araçlara geçiş hakkı vermelidir."),
 ([('S','left','car'),('N','straight','car')], {'S':'sg14','N':'sg14'}, {}, 1, "Aynı ana yol üzerinde sola dönecek araç, karşı yönden düz gelen araca yol verir."),
 ([('S','straight','car'),('E','straight','car')], {}, {'S':'g','E':'r'}, 0, "Yeşil ışık yanan yöndeki araç kavşağa girer; kırmızı ışıktaki araç bekler."),
]
QTXT = ["Şekildeki kavşakta ilk geçiş hakkı hangi aracındır?", "Şekildeki durumda kavşaktan ilk önce hangi araç geçmelidir?", "Şekle göre geçiş üstünlüğü hangi araçtadır?"]
QLOS = "Şekildeki durumda hangi araç diğerine yol vermelidir?"
cntD = 0
OLD = []  # mevcut iki araçlı senaryolar için "yol vermeli" sorusu
_o = _src[_src.index('SCN = ['):_src.index('QTXT')]
exec(_o, _ns); OLD = [x for x in _ns['SCN'] if len(x[0]) == 2]
for tag, lst, both in (('n', SCN, True), ('o', OLD, False)):
    for si, (vs, sg, lt, win, ex) in enumerate(lst):
        for r in range(4):
            cols = random.sample(COLS, len(vs)); labs = list(range(1, len(vs) + 1)); random.shuffle(labs)
            vv = [(rapp(a, r), mv, kind, cols[i], str(labs[i])) for i, (a, mv, kind) in enumerate(vs)]
            extras = [sign_at(rapp(a, r), k) for a, k in sg.items()] + [light_at(rapp(a, r), c) for a, c in lt.items()]
            key = "g3k_%s_%d_%d" % (tag, si, r)
            EV[key] = scene(vv, extras)
            if both:
                c = "%s numaralı araç" % labs[win]
                others = ["%s numaralı araç" % l for l in labs if l != labs[win]] + random.sample(["Kavşağa önce ulaşan araç", "Hızı yüksek olan araç", "Hepsi aynı anda geçebilir", "Büyük olan araç"], 2)
                add('t', QTXT[(si + r) % 3], c, others[:3], ex, key); cntD += 1
            if len(vs) == 2:
                lose = 1 - win
                c = "%s numaralı araç" % labs[lose]
                w = ["%s numaralı araç" % labs[win], "Her iki araç da durmalıdır", "Hiçbir araç yol vermek zorunda değildir"]
                add('t', QLOS, c, w, ex, key); cntD += 1

json.dump(Q, open('/home/claude/eq2/q3.json', 'w'), ensure_ascii=False)
json.dump(EV, open('/home/claude/eq2/ev3.json', 'w'), ensure_ascii=False)
print('A', cntA, 'B', cntB, 'C', cntC, 'D', cntD, 'toplam', len(Q), 'görsel', len(EV))
