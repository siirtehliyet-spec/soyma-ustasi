import json, random, math
random.seed(77)
R = "#D7263D"; Y = "#f2c200"; GR = "#7fb069"; AS = "#55585c"
EVX = {}   # yeni sahne svg'leri
Q = []
def add(k, q, c, w, e, key):
    assert len(w) == 3 and c not in w and len(set(w)) == 3, (q, c, w)
    Q.append([k, q, c, w[0], w[1], w[2], e, key])

CX, CY = 160, 100
def rot(p, n):
    x, y = p
    for _ in range(n):
        x, y = CX - (y - CY), CY + (x - CX)
    return (x, y)
ORDER = ['S', 'W', 'N', 'E']   # saat yönünde 90° döndürme eşlemesi
def rapp(a, n): return ORDER[(ORDER.index(a) + n) % 4]
BASEANG = {'S': 0, 'W': 90, 'N': 180, 'E': 270}
WAIT = {'S': (173, 152)}
def wait_pos(a):
    n = ORDER.index(a)
    return rot(WAIT['S'], n)
PATH = {'straight': [(173, 136), (173, 60)], 'left': [(173, 136), (173, 104), (150, 88), (110, 87)], 'right': [(173, 136), (176, 118), (200, 113), (214, 113)]}
def path_d(a, mv):
    n = ORDER.index(a)
    pts = [rot(p, n) for p in PATH[mv]]
    if len(pts) == 2: return "M%.0f %.0f L%.0f %.0f" % (pts[0] + pts[1])
    return "M%.0f %.0f L%.0f %.0f Q%.0f %.0f %.0f %.0f" % (pts[0] + pts[1] + pts[2] + pts[3])
DEF = '<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10z" fill="#fff"/></marker></defs>'
def base():
    s = '<rect width="320" height="200" fill="%s"/>' % GR
    s += '<rect x="0" y="74" width="320" height="52" fill="%s"/><rect x="134" y="0" width="52" height="200" fill="%s"/>' % (AS, AS)
    for d in ["M0 100H134", "M186 100H320", "M160 0V74", "M160 126V200"]:
        s += '<path d="%s" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/>' % d
    return s
def veh(x, y, a, c, lab, kind):
    if kind == 'amb':
        body = '<rect x="-10" y="-18" width="20" height="36" rx="4" fill="#fff" stroke="#999"/><path d="M-5 2h10M0 -3v10" stroke="%s" stroke-width="3"/><rect x="-7" y="-16" width="6" height="4" fill="#2f7dff"/><rect x="1" y="-16" width="6" height="4" fill="%s"/>' % (R, R)
    elif kind == 'bus':
        body = '<rect x="-11" y="-24" width="22" height="48" rx="4" fill="%s"/><rect x="-8" y="-20" width="16" height="7" fill="#cde"/>' % c
    else:
        body = '<rect x="-9" y="-16" width="18" height="32" rx="5" fill="%s"/><rect x="-7" y="-11" width="14" height="7" rx="2" fill="#cde"/>' % c
    s = '<g transform="translate(%.0f,%.0f) rotate(%d)">%s</g>' % (x, y, a, body)
    lx, ly = x + 18, y - 14
    s += '<circle cx="%.0f" cy="%.0f" r="10" fill="#fff" stroke="#222" stroke-width="1.5"/><text x="%.0f" y="%.0f" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#222">%s</text>' % (lx, ly, lx, ly + 4, lab)
    return s
def sign_at(a, key):
    n = ORDER.index(a); cx, cy = rot((215, 157), n)
    return '<g transform="translate(%.0f,%.0f)">%%SIGN:%s:26%%</g>' % (cx - 13, cy - 13, key)
def light_at(a, col):
    n = ORDER.index(a); cx, cy = rot((214, 152), n)
    x, y = cx - 7, cy - 18
    c = lambda k, on: on if col == k else '#333'
    return '<rect x="%.0f" y="%.0f" width="14" height="36" rx="3" fill="#111"/><circle cx="%.0f" cy="%.0f" r="4.5" fill="%s"/><circle cx="%.0f" cy="%.0f" r="4.5" fill="%s"/><circle cx="%.0f" cy="%.0f" r="4.5" fill="%s"/>' % (x, y, x + 7, y + 7, c('r', R), x + 7, y + 18, c('y', Y), x + 7, y + 29, c('g', '#2db34a'))
COLS = ['#2db34a', R, '#2f7dff', '#f2a900', '#8e44ad']
def scene(vs, extras):
    s = DEF + base()
    for e in extras: s += e
    for (a, mv, kind, col, lab) in vs:
        s += '<path d="%s" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah)"/>' % path_d(a, mv)
    for (a, mv, kind, col, lab) in vs:
        x, y = wait_pos(a)
        s += veh(x, y, BASEANG[a], col, lab, kind)
    return '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>'

# senaryo: araçlar [(yaklaşım, hareket, tür)], işaretler {yaklaşım: levha}, ışıklar {yaklaşım: renk}, kazanan indeks, açıklama
SCN = [
 ([('S','straight','car'),('E','straight','car')], {}, {}, 1, "İşaret ve ışık bulunmayan kavşakta sağdan gelen araca geçiş hakkı verilir."),
 ([('S','straight','car'),('W','straight','car')], {}, {}, 0, "Kontrolsüz kavşakta her sürücü sağından gelene yol verir; soldan gelen araç, sağındaki araca yol vermelidir."),
 ([('S','left','car'),('N','straight','car')], {}, {}, 1, "Sola dönecek araç, karşı yönden düz gelen araca yol verir."),
 ([('S','right','car'),('N','left','car')], {}, {}, 0, "Sola dönen araç karşı yönden gelen araca yol verir."),
 ([('S','straight','car'),('W','straight','car')], {'S':'sg13'}, {}, 1, "Yol ver levhası bulunan yoldaki sürücü, kavşaktaki diğer yoldan gelen araçlara geçiş hakkı vermelidir."),
 ([('S','straight','car'),('E','straight','car')], {'S':'sg12'}, {}, 1, "DUR levhası bulunan yoldaki sürücü tam durur ve diğer yoldaki araçlara geçiş hakkı verir."),
 ([('S','straight','car'),('E','straight','car')], {'S':'sg14','E':'sg13'}, {}, 0, "Ana yoldaki araç önceliklidir; yol ver levhalı tali yoldaki araç sağdan gelse bile yol verir."),
 ([('S','straight','car'),('W','straight','amb')], {}, {}, 1, "Geçiş üstünlüğü olan araç (ışıklı ve sesli uyarı veren ambulans) her durumda önceliklidir."),
 ([('S','straight','car'),('E','straight','car')], {}, {'S':'g','E':'r'}, 0, "Işıklı işaretle yönetilen kavşakta yeşil ışıktaki araç geçer, kırmızıdaki durur."),
 ([('S','left','car'),('N','straight','car')], {}, {'S':'g','N':'g'}, 1, "Yeşil ışıkta sola dönecek araç, karşı yönden düz gelen araca yol vermelidir."),
 ([('S','straight','car'),('E','straight','car'),('N','straight','car')], {}, {}, 2, "Her araç sağından gelene yol verir: 1'in sağında 2, 2'nin sağında 3 var; 3'ün sağı boş olduğundan ilk o geçer."),
 ([('S','straight','car'),('W','straight','car'),('E','straight','car')], {}, {}, 2, "Sağı boş olan araç ilk geçer: soldan gelen 2, 1'e; 1 de sağındaki 3'e yol verir."),
 ([('S','straight','car'),('E','straight','bus')], {}, {}, 1, "Kontrolsüz kavşakta aracın büyüklüğü değil yönü önemlidir; sağdan gelen otobüs önceliklidir."),
 ([('S','straight','car'),('E','straight','car')], {'S':'sg13','N':'sg13'}, {}, 1, "Yol ver levhası olan yoldaki araç, kavşağı kesen ana yoldaki araçlara yol verir."),
 ([('S','straight','amb'),('E','straight','car')], {'S':'sg13'}, {}, 0, "Görevli ve ışıklı-sesli uyarı veren geçiş üstünlüğüne sahip araç, levhalara rağmen önceliklidir; diğer sürücüler ona yol verir."),
]
QTXT = ["Şekildeki kavşakta ilk geçiş hakkı hangi aracındır?", "Şekildeki durumda kavşaktan ilk önce hangi araç geçmelidir?", "Şekle göre geçiş üstünlüğü hangi araçtadır?"]
cnt = 0
for si, (vs, sg, lt, win, ex) in enumerate(SCN):
    for r in range(4):
        cols = random.sample(COLS, len(vs))
        labs = list(range(1, len(vs) + 1)); random.shuffle(labs)
        vv = []
        for i, (a, mv, kind) in enumerate(vs):
            vv.append((rapp(a, r), mv, kind, cols[i], str(labs[i])))
        extras = [sign_at(rapp(a, r), k) for a, k in sg.items()] + [light_at(rapp(a, r), c) for a, c in lt.items()]
        key = "k_%d_%d" % (si, r)
        EVX[key] = scene(vv, extras)
        c = "%s numaralı araç" % labs[win]
        others = ["%s numaralı araç" % l for l in labs if l != labs[win]]
        others += ["Kavşağa önce ulaşan araç", "Hızı yüksek olan araç", "Hepsi aynı anda geçebilir", "Büyük olan araç"]
        w = others[:len(vs) - 1] + random.sample(others[len(vs) - 1:], 3 - (len(vs) - 1))
        add('t', QTXT[(si + r) % 3], c, w, ex, key)
        cnt += 1

# ---------- Dönel kavşak ----------
def donel(lab_in, lab_out, ang):
    s = DEF + '<rect width="320" height="200" fill="%s"/>' % GR
    s += '<rect x="0" y="74" width="320" height="52" fill="%s"/><rect x="134" y="0" width="52" height="200" fill="%s"/>' % (AS, AS)
    s += '<circle cx="160" cy="100" r="62" fill="%s"/><circle cx="160" cy="100" r="26" fill="%s" stroke="#fff" stroke-width="3"/>' % (AS, GR)
    s += '<path d="M114 72a54 54 0 0 0 26 76" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="5 4" marker-end="url(#ah)"/>'
    x, y = 160 + 44 * math.cos(math.radians(ang)), 100 + 44 * math.sin(math.radians(ang))
    s += veh(x, y, ang, '#2f7dff', lab_in, 'car')
    s += veh(173, 176, 0, '#2db34a', lab_out, 'car')
    return '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>'
for i, (a, b, ang) in enumerate([("1", "2", 150), ("2", "1", 160), ("1", "2", 140), ("2", "1", 155)]):
    key = "k_donel_%d" % i
    EVX[key] = donel(a, b, ang)
    add('t', "Şekildeki dönel kavşakta ilk geçiş hakkı hangi aracındır?", "%s numaralı araç" % a,
        ["%s numaralı araç" % b, "Kavşağa önce ulaşan araç", "Hızı yüksek olan araç"],
        "Dönel kavşağa girmek isteyen sürücü, kavşak içinde dönmekte olan araçlara ilk geçiş hakkını vermek zorundadır.", key)

# ---------- Yol çizgileri ----------
L = [
 ("l_kesik", "Şekildeki yol çizgisi için hangisi doğrudur?", "Kesik yol çizgisi; güvenli olduğunda şerit değiştirilebilir ve geçiş yapılabilir", ["Hiçbir şekilde üzerinden geçilemez", "Sadece park etmek için kullanılır", "Yaya geçidini gösterir"], "Kesik (aralıklı) çizgiler, güvenli olmak şartıyla geçilebilen şerit çizgileridir."),
 ("l_duz", "Şekildeki devamlı yol çizgisinin anlamı nedir?", "Üzerinden geçilmez, sollama yapılmaz", ["Dikkatli olmak şartıyla sollama yapılabilir", "Sadece gece geçilebilir", "Park edilebilir alanı gösterir"], "Devamlı yol çizgisi üzerine basılmaz ve geçilmez."),
 ("l_cift", "Şekildeki çift devamlı yol çizgisi için hangisi doğrudur?", "Hiçbir şekilde üzerinden geçilmez ve sollama yapılmaz", ["Kontrollü şekilde sollama yapılabilir", "Sadece sola dönerken geçilebilir", "Motosikletler geçebilir"], "Çift devamlı çizgi, karşı yönlerdeki şeritleri kesin olarak ayırır."),
 ("l_kesik_duz_bizde_kesik", "Şekildeki yeşil araç için hangisi doğrudur?", "Kendi tarafındaki çizgi kesik olduğundan güvenli ise sollama yapabilir", ["Kesinlikle sollama yapamaz", "Sadece karşı yöndeki araçlar sollayabilir", "Durması zorunludur"], "Biri kesik biri devamlı çizgilerde, sürücü kendi tarafındaki çizgiye göre hareket eder; kendi tarafı kesikse geçebilir."),
 ("l_kesik_duz_bizde_duz", "Şekildeki yeşil araç için hangisi doğrudur?", "Kendi tarafındaki çizgi devamlı olduğundan sollama yapamaz", ["Güvenli ise sollama yapabilir", "Sadece kamyonları sollayabilir", "Korna çalarak sollayabilir"], "Sürücü kendi tarafındaki çizgiye uyar; devamlı çizgi tarafında olan sollama yapamaz."),
 ("l_uyari", "Uzun parçalı ve aralığı kısa olan şekildeki çizgi neyi ifade eder?", "Devamlı çizginin yaklaştığını bildiren uyarı çizgisidir", ["Yolun bittiğini gösterir", "Park yeri çizgisidir", "Yaya geçidi çizgisidir"], "Uyarı çizgisi, ileride devamlı çizgi başlayacağını ve sollamanın bitirilmesi gerektiğini bildirir."),
 ("l_yaya", "Şekildeki yaya geçidine yaklaşan yeşil araç ne yapmalıdır?", "Yavaşlamalı, gerekirse durarak yayaya geçiş hakkı vermelidir", ["Korna çalıp hızla geçmelidir", "Yaya geçmeden önce hızlanmalıdır", "Selektör yapıp geçmelidir"], "Yaya geçitlerinde geçiş hakkı yayalarındır."),
 ("l_serit_ok", "Şekildeki şerit oklarına göre sola dönmek isteyen sürücü hangi şeridi kullanmalıdır?", "1 numaralı şerit", ["2 numaralı şerit", "3 numaralı şerit", "Herhangi bir şerit"], "Şerit üzerindeki yön okları o şeritten hangi yöne gidileceğini gösterir."),
 ("l_serit_ok", "Şekildeki şerit oklarına göre sağa dönmek isteyen sürücü hangi şeridi kullanmalıdır?", "3 numaralı şerit", ["1 numaralı şerit", "2 numaralı şerit", "Herhangi bir şerit"], "Sağa dönüş için sağa ok bulunan şerit kullanılır."),
 ("l_serit_ok", "Şekildeki kavşak yaklaşımında şerit değiştirmek neden yasaktır?", "Kavşağa yakın kesimde şeritler devamlı çizgiyle ayrılmıştır", ["Yol tek yönlüdür", "Yaya geçidi vardır", "Hız sınırı düşüktür"], "Kavşak yaklaşımında devamlı çizgiyle ayrılmış şeritlerde şerit değiştirilmez; doğru şeride önceden geçilir."),
 ("l_zigzag", "Yol kenarındaki şekildeki sarı zikzak çizgi neyi gösterir?", "Duraklama ve park etmenin yasak olduğu durak alanını", ["Bisiklet yolunu", "Hız kesiciyi", "Yaya geçidini"], "Toplu taşıma duraklarındaki zikzak çizgili alanda duraklanmaz ve park edilmez."),
 ("l_durma_cizgisi", "Şekildeki durumda yeşil araç nerede durmalıdır?", "Durma çizgisinin gerisinde", ["Kavşağın ortasında", "Durma çizgisini geçerek kavşak ağzında", "Hiç durmadan geçmeli"], "DUR levhası ve durma çizgisi olan yerde araç çizgiyi geçmeden tam durur."),
]
for key, q, c, w, e in L:
    add('t', q, c, w, e, key)

# ---------- Trafik polisi ----------
add('t', "Şekildeki trafik görevlisi işareti neyi ifade eder?", "Görevlinin önünden ve arkasından gelenler durur, yanlarından gelenler geçer", ["Tüm yönler geçebilir", "Sadece sağa dönülebilir", "Önünden gelenler geçer, yanlarından gelenler durur"], "Görevlinin yüzü ve sırtı dönük olan yönler kapalı; yanları (omuzları) dönük yönler açıktır.", "p_yan")
add('t', "Trafik görevlisinin kolunu şekildeki gibi dikey olarak yukarı kaldırması ne anlama gelir?", "Dikkat; kavşaktakiler hariç tüm yönlerdeki trafik durmalıdır", ["Tüm yönler geçebilir", "Sadece yayalar durmalıdır", "Hızınızı artırın"], "Kolun dikey kaldırılması ışıklı işaretteki sarı ışığa benzer: kavşağa girilmez, içindekiler kavşağı boşaltır.", "p_yukari")
add('t', "Görevli şekildeki gibi kollarını yana açmışsa, görevlinin göğsüne doğru gelen sürücü ne yapmalıdır?", "Durmalıdır", ["Düz devam etmelidir", "Sağa dönmelidir", "Korna çalıp geçmelidir"], "Görevlinin yüzünün dönük olduğu yönden gelenler durur.", "p_yan")
add('t', "Trafik görevlisinin işaretleri ile trafik ışıkları farklı bir şey gösterirse sürücü hangisine uymalıdır?", "Trafik görevlisinin işaretine", ["Trafik ışığına", "Levhaya", "Yol çizgisine"], "Görevli işaretleri ışıklı işaretlerden, ışıklı işaretler levhalardan önce gelir.", "p_yan")

# ---------- İlk yardım görselleri ----------
FA = [
 ("f_koma", "Şekildeki pozisyon hangisidir?", "Koma (derlenme / yan yatış) pozisyonu", ["Şok pozisyonu", "Yarı oturur pozisyon", "Sırtüstü düz yatış"], "Bilinci kapalı, solunumu olan kazazedeye koma pozisyonu verilir; dil geriye kaçmaz, kusmuk solunum yoluna girmez."),
 ("f_koma", "Şekildeki pozisyon hangi kazazedeye verilir?", "Bilinci kapalı ancak solunumu olan kazazedeye", ["Solunumu olmayan kazazedeye", "Göğüs yaralanması olan bilinçli kazazedeye", "Omurga yaralanması şüphesi olan kazazedeye"], "Koma pozisyonu, solunumu olan bilinçsiz kazazedenin hava yolunu açık tutar."),
 ("f_sok", "Şekildeki pozisyon hangi durumda kullanılır?", "Şok durumunda (bacaklar yaklaşık 30 cm yükseltilerek)", ["Göğüs yaralanmasında", "Burun kanamasında", "Bilinci kapalı, solunumu olan kazazedede"], "Şokta kişi sırtüstü yatırılır, kırık yoksa bacakları 30 cm kadar yükseltilir, üstü örtülür."),
 ("f_sok", "Şekildeki gibi bacakların yükseltilmesinin amacı nedir?", "Kanın hayati organlara (beyin, kalp) yönlenmesini sağlamak", ["Kazazedenin rahat uyumasını sağlamak", "Bacaklardaki kırığı tespit etmek", "Kusmayı önlemek"], "Bacakların yükseltilmesi kanın beyin ve kalbe yönelmesine yardım eder."),
 ("f_yarioturur", "Şekildeki yarı oturur pozisyon en çok hangi durumda tercih edilir?", "Göğüs yaralanması ve solunum güçlüğünde", ["Şokta", "Bilinç kaybında", "Omurga kırığında"], "Göğüs yaralanması ve nefes darlığında yarı oturur pozisyon solunumu kolaylaştırır."),
 ("f_kalpmasaji", "Şekildeki uygulama nedir?", "Temel yaşam desteğinde göğüs basısı (kalp masajı)", ["Heimlich manevrası", "Rautek manevrası", "Koma pozisyonu"], "Kollar dik, eller göğüs kemiğinin ortasında, yetişkinde dakikada 100-120 bası yapılır."),
 ("f_kalpmasaji", "Şekildeki uygulamada yetişkinde göğüs basısı ile suni solunum oranı nasıl olmalıdır?", "30 göğüs basısı, 2 suni solunum", ["15 göğüs basısı, 2 suni solunum", "5 göğüs basısı, 1 suni solunum", "30 göğüs basısı, 5 suni solunum"], "Yetişkinde temel yaşam desteği 30:2 oranıyla yapılır."),
 ("f_heimlich", "Şekildeki uygulama hangi durumda yapılır?", "Solunum yolu tam tıkanmış, bilinci açık yetişkinde", ["Bilinci kapalı ve solunumu olmayan kişide", "Burun kanamasında", "Bayılmada"], "Öksüremeyen, konuşamayan ve nefes alamayan bilinçli yetişkine Heimlich manevrası uygulanır."),
 ("f_rautek", "Şekildeki uygulamanın adı nedir?", "Rautek manevrası", ["Heimlich manevrası", "Koma pozisyonu", "Turnike uygulaması"], "Rautek manevrası, kazazedeyi araçtan çıkarmak için baş-boyun-gövde ekseni korunarak yapılır."),
 ("f_rautek", "Şekildeki Rautek manevrası ne zaman uygulanır?", "Araç içindeki kazazedenin hayati tehlike nedeniyle hemen çıkarılması gerektiğinde", ["Her kazada rutin olarak", "Kazazede kendi kendine çıkabiliyorsa", "Sadece ambulans geldikten sonra"], "Yangın, patlama gibi tehlike varsa ve kazazede çıkarılmalıysa Rautek manevrası yapılır."),
 ("f_burun", "Burun kanamasında şekildeki gibi başın öne eğilmesinin nedeni nedir?", "Kanın yutulmasını ve solunum yoluna kaçmasını önlemek", ["Kanamayı hızlandırmak", "Kişinin bayılmasını önlemek", "Kırığı tespit etmek"], "Burun kanamasında baş öne eğilir, burun kanatları 5 dakika kadar sıkılır."),
 ("f_turnike", "Şekildeki uygulama hangisidir?", "Turnike", ["Atel", "Bandaj", "Kalp masajı"], "Turnike; uzuv kopması gibi başka yolla durdurulamayan kanamalarda son çare olarak uygulanır."),
 ("f_turnike_abcd", "Koldaki kanamada turnike şekildeki hangi noktaya uygulanmalıdır?", "B noktası", ["A noktası", "C noktası", "D noktası"], "Turnike yaranın kalbe yakın tarafına, yaranın 4-5 parmak üstüne uygulanır; yaranın tam üstüne uygulanmaz."),
 ("f_kalp_abcd", "Yetişkinde göğüs basısı şekildeki hangi noktaya uygulanır?", "B noktası", ["A noktası", "C noktası", "D noktası"], "Göğüs basısı göğüs kemiğinin ortasına, iki meme başını birleştiren hattın ortasına uygulanır."),
 ("f_heimlich_abcd", "Heimlich manevrasında bası şekildeki hangi noktaya uygulanır?", "B noktası", ["A noktası", "C noktası", "D noktası"], "Bası, göbek ile göğüs kemiğinin alt ucu arasındaki bölgeye, içe ve yukarı doğru yapılır."),
 ("f_atel", "Şekildeki uygulamanın amacı nedir?", "Kırık bölgeyi hareketsiz hâle getirmek (tespit)", ["Kanamayı durdurmak", "Yanığı soğutmak", "Solunumu sağlamak"], "Kırıkta atel, kırığın altındaki ve üstündeki eklemleri de içine alacak şekilde uygulanır."),
 ("f_atel", "Şekildeki gibi atel uygulanırken hangisi doğrudur?", "Kırığın altındaki ve üstündeki eklemler de tespit edilir", ["Kırık kemik yerine oturtulur", "Atel sıkıca bağlanıp dolaşım kesilir", "Sadece kırık noktası sarılır"], "Kırık yerine oturtulmaya çalışılmaz; eklemlerle birlikte tespit edilir, dolaşım kontrol edilir."),
 ("f_sabitleme", "Omurga yaralanması şüphesi olan kazazedede şekilde gösterilen ilk yardımın amacı nedir?", "Baş-boyun-gövde eksenini korumak", ["Kazazedeyi hızla ayağa kaldırmak", "Başı göğse doğru eğmek", "Bacakları yükseltmek"], "Omurga yaralanması şüphesinde kazazede hareket ettirilmez, baş-boyun-gövde ekseni korunur."),
 ("f_kanama_bas", "Dış kanamada şekildeki gibi ilk yapılacak uygulama nedir?", "Temiz bir bezle kanayan yere doğrudan bası uygulamak", ["Hemen turnike uygulamak", "Yarayı suyla ovmak", "Yaraya merhem sürmek"], "Dış kanamada ilk uygulama, kanayan yere temiz bezle doğrudan basıdır."),
 ("f_kanama_bas", "Şekildeki uygulama sırasında bez kanla ıslanırsa ne yapılmalıdır?", "Bez kaldırılmadan üzerine yeni bez konup basıya devam edilir", ["Islak bez kaldırılıp yenisi konur", "Bası bırakılır", "Yara suyla yıkanır"], "Islanan bez kaldırılırsa oluşan pıhtı bozulur; üstüne yenisi eklenir."),
]
for key, q, c, w, e in FA:
    add('i', q, c, w, e, key)

json.dump(Q, open('/home/claude/eq2/q_visual2.json', 'w'), ensure_ascii=False)
json.dump(EVX, open('/home/claude/eq2/ev_scenes.json', 'w'), ensure_ascii=False)
print(len(Q), {k: sum(1 for q in Q if q[0] == k) for k in 'itma'}, len(EVX))
