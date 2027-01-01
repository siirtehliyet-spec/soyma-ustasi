import json, random
random.seed(2027)
signs = json.load(open('/home/claude/eq2/signs.json'))
lamps = json.load(open('/home/claude/eq2/lamps.json'))
Q = []
def add(k, q, c, w, e, key):
    assert len(w) == 3 and c not in w and len(set(w)) == 3, (q, c, w)
    Q.append([k, q, c, w[0], w[1], w[2], e, key])

# ---------- 1) Levha anlamı ----------
for s in signs:
    same = [x['n'] for x in signs if x['g'] == s['g'] and x['n'] != s['n']]
    other = [x['n'] for x in signs if x['g'] != s['g']]
    pool = random.sample(same, min(2, len(same))) if same else []
    pool += random.sample([o for o in other if o not in pool], 3 - len(pool))
    q = random.choice(["Şekildeki trafik işaretinin anlamı nedir?", "Şekildeki levha neyi bildirir?", "Şekildeki trafik işareti aşağıdakilerden hangisidir?"])
    add('t', q, s['n'], pool, s['n'] + ': ' + s['d'], s['key'])

# ---------- 2) Levha grubu ----------
GROUPS = ["Tehlike uyarı işaretleri", "Trafik tanzim işaretleri", "Bilgi işaretleri", "Duraklama ve park etme işaretleri"]
park = {"Duraklamak ve park etmek yasak", "Park etmek yasak", "Park yeri", "Engelli araçları için park yeri", "Otobüs durağı", "Taksi durağı", "Tramvay durağı"}
bilgi_ok = {"Hastane", "Yaya geçidi", "Tek yönlü yol", "Çıkmaz yol", "Otoyol başlangıcı", "Akaryakıt istasyonu", "İlk yardım", "Telefon", "Lokanta", "Tamirhane", "Danışma (turizm bilgi)", "Otoyol sonu", "Yerleşim yeri başlangıcı", "Yerleşim yeri sonu", "Polis"}
for s in signs:
    if s['n'] in park: continue
    if s['g'] == 'Tehlike uyarı': g = 0
    elif s['g'] in ('Öncelik', 'Yasaklama', 'Zorunluluk'):
        if s['n'] in ('Karşıdan gelen araçlara göre öncelikli yol',): continue
        g = 1
    elif s['n'] in bilgi_ok and not (s['g'] == 'Tehlike uyarı'):
        if s['g'] == 'Bilgi': g = 2
        else: continue
    else: continue
    if random.random() < 0.45 and g != 2: continue  # çok tekrarı önle
    add('t', "Şekildeki trafik işareti hangi işaret grubundadır?", GROUPS[g], [x for x in GROUPS if x != GROUPS[g]],
        s['n'] + ' levhası ' + GROUPS[g].lower() + ' grubundadır.', s['key'])

# ---------- 3) Levhayı gören sürücü ne yapmalı ----------
ACT = {
 "Dikkat": ("Hızını azaltıp tehlikeye karşı dikkatli olmalıdır", ["Hızını artırarak bölgeyi çabuk geçmelidir", "Durup geri dönmelidir", "Uzun farlarını yakmalıdır"]),
 "Kontrolsüz kavşak": ("Yavaşlayıp sağdan gelen araçlara geçiş hakkı vermelidir", ["Kavşağa hızla girip öncelik almalıdır", "Soldan gelen araçlara yol vermelidir", "Korna çalarak kavşağa girmelidir"]),
 "Yaya geçidi": ("Hızını azaltıp geçitteki yayalara yol vermelidir", ["Korna çalıp yayaları uyarmalıdır", "Yayalar dursun diye hızlanmalıdır", "Selektör yapıp geçmelidir"]),
 "Okul geçidi": ("Hızını azaltıp çocuklara karşı çok dikkatli olmalıdır", ["Korna çalarak çocukları uzaklaştırmalıdır", "Hızını değiştirmeden geçmelidir", "Sadece okul saatlerinde yavaşlamalıdır"]),
 "Kaygan yol": ("Ani fren ve ani direksiyon hareketlerinden kaçınmalıdır", ["Hızını artırıp yolu çabuk geçmelidir", "Sert fren yaparak hızını kesmelidir", "El frenini kullanarak yavaşlamalıdır"]),
 "Kontrollü demiryolu geçidi": ("Işıklı ve sesli uyarılara, bariyerlere uymalıdır", ["Bariyer inerken hızlanıp geçmelidir", "Bariyerin kalkmasını beklemeden geçmelidir", "Korna çalarak geçmelidir"]),
 "DUR": ("Tam durup yolu kontrol etmeli, güvenliyse geçmelidir", ["Yavaşlayıp durmadan geçmelidir", "Sadece kavşakta araç varsa durmalıdır", "Korna çalıp geçmelidir"]),
 "Yol ver": ("Ana yoldaki araçlara geçiş hakkı vermelidir", ["Ana yoldaki araçlardan geçiş hakkı istemelidir", "Her durumda tam durmalıdır", "Sağdan gelen araçlara yol vermemelidir"]),
 "Ana yol": ("Kavşaklarda geçiş hakkının kendisinde olduğunu bilmelidir", ["Tali yoldan gelenlere yol vermelidir", "Kavşaklarda tam durmalıdır", "Sağdan gelen her araca yol vermelidir"]),
 "Karşıdan gelene yol ver": ("Dar yolda karşıdan gelen araca öncelik vermelidir", ["Karşıdan gelen araçtan önce geçmelidir", "Selektör yapıp öncelik almalıdır", "Korna çalarak geçmelidir"]),
 "Girişi olmayan yol": ("Bu yola girmemelidir", ["Yavaşlayarak girebilir", "Sadece gece girebilir", "Korna çalarak girebilir"]),
 "Öndeki taşıtı geçmek yasak": ("Levhanın geçerli olduğu kesimde sollama yapmamalıdır", ["Sadece kamyonları geçebilir", "Sadece gündüz sollama yapabilir", "Korna çalarak sollama yapabilir"]),
 "U dönüşü yapılmaz": ("Bu noktada geri dönüş yapmamalıdır", ["Yalnızca gece geri dönüş yapabilir", "Trafik azsa geri dönebilir", "Sağa dönemez"]),
 "Park etmek yasak": ("Park etmemeli, kısa süreli duraklayabilir", ["Hem duraklaması hem park etmesi yasaktır", "Sadece gece park edebilir", "Dörtlü flaşör yakarak park edebilir"]),
 "Duraklamak ve park etmek yasak": ("Bu kesimde duraklamamalı ve park etmemelidir", ["Kısa süreli duraklayabilir", "Dörtlü flaşörle park edebilir", "Sadece gündüz park edemez"]),
 "Korna çalmak yasak": ("Zorunlu haller dışında korna çalmamalıdır", ["Sürekli korna çalmalıdır", "Sadece gece korna çalabilir", "Selektör yapamaz"]),
 "Ada etrafında dönünüz": ("Ada etrafında ok yönünde dönmeli ve kavşak içindeki araçlara yol vermelidir", ["Ada etrafında ters yönde dönmelidir", "Kavşağa girerken öncelik almalıdır", "Adanın üzerinden geçebilir"]),
 "Asgari hız 30": ("En az 30 km/s hızla gitmelidir", ["En fazla 30 km/s hızla gitmelidir", "30 metre takip mesafesi bırakmalıdır", "30 dakikada bir mola vermelidir"]),
 "Hastane": ("Gereksiz yere korna çalmamalı ve hızını azaltmalıdır", ["Korna çalarak geçmelidir", "Hızını artırarak geçmelidir", "Ambulans geçmeden duramaz"]),
 "Tek yönlü yol": ("Sadece ok yönünde ilerlemelidir", ["Her iki yönde de ilerleyebilir", "Ok yönünün tersine gidebilir", "Sola dönemez"]),
 "Çıkmaz yol": ("Yolun devamı olmadığını bilmeli, gerekiyorsa yolunu değiştirmelidir", ["Yolun otoyola bağlandığını bilmelidir", "Sadece ileri gidebilir", "Hızını artırmalıdır"]),
 "Sağa tehlikeli devamlı virajlar": ("Virajlara girmeden hızını azaltmalı ve sollama yapmamalıdır", ["Virajlarda sollama yapmalıdır", "Viraj içinde sert fren yapmalıdır", "Uzun farlarla gitmelidir"]),
 "Tehlikeli eğim (iniş)": ("Küçük vitese geçip motor freninden yararlanmalıdır", ["Vitesi boşa alıp inmelidir", "Sürekli fren pedalına basarak inmelidir", "Hızını artırmalıdır"]),
 "Tehlikeli eğim (çıkış)": ("Uygun vitesi seçip yavaş giden ağır taşıtlara dikkat etmelidir", ["Vitesi boşa almalıdır", "Yokuşta sollama yapmalıdır", "Motoru durdurmalıdır"]),
 "Kaya düşebilir": ("Dikkatli olmalı ve bu kesimde durmamalıdır", ["Yol kenarında mola vermelidir", "Hızını artırarak kayaların arasından geçmelidir", "Korna çalmalıdır"]),
 "Gevşek malzemeli yol": ("Hızını azaltıp takip mesafesini artırmalıdır", ["Takip mesafesini azaltmalıdır", "Hızını artırmalıdır", "Sert fren yapmalıdır"]),
 "Evcil hayvanlar geçebilir": ("Hızını azaltmalı, hayvanları korna ile ürkütmemelidir", ["Korna çalarak hayvanları uzaklaştırmalıdır", "Hızını artırarak geçmelidir", "Uzun far yakmalıdır"]),
 "İki yönlü trafik": ("Karşıdan gelecek araçlara dikkat ederek yolun sağından gitmelidir", ["Yolun ortasından gitmelidir", "Sollama yapmalıdır", "Tek yönlü yol olduğunu bilmelidir"]),
 "Işıklı işaret cihazı": ("Hızını azaltıp ışıklara göre hareket etmelidir", ["Işık yeşilken durmalıdır", "Hızını artırmalıdır", "Korna çalmalıdır"]),
 "Kontrolsüz demiryolu geçidi": ("Yavaşlamalı, gerekirse durup tren gelmediğinden emin olarak geçmelidir", ["Hızla geçmelidir", "Bariyerin inmesini beklemelidir", "Raylar üzerinde durup beklemelidir"]),
 "Yandan rüzgâr": ("Direksiyonu sıkı tutup hızını azaltmalıdır", ["Hızını artırmalıdır", "Direksiyonu serbest bırakmalıdır", "Sollama yapmalıdır"]),
 "Tünel": ("Kısa huzmeli farlarını yakmalı ve tünelde sollama yapmamalıdır", ["Farlarını söndürmelidir", "Tünelde sollama yapmalıdır", "Tünelde park edebilir"]),
 "Dönel kavşak": ("Yavaşlamalı ve kavşak içindeki araçlara yol vermelidir", ["Kavşağa girerken öncelik almalıdır", "Kavşak içindeki araçlar ona yol vermelidir", "Hızını artırmalıdır"]),
 "Gizli buzlanma": ("Ani fren ve direksiyon hareketlerinden kaçınıp yavaş gitmelidir", ["Sert fren yaparak hızını kesmelidir", "Hızını artırmalıdır", "Lastik basıncını düşürmelidir"]),
 "Takip mesafesi sınırlaması": ("Öndeki taşıtla arasında en az 70 m mesafe bırakmalıdır", ["En fazla 70 km/s hızla gitmelidir", "70 m'de bir durmalıdır", "En az 70 km/s hızla gitmelidir"]),
 "Bütün yasaklamaların sonu": ("Daha önceki levhalarla getirilen yasaklamaların sona erdiğini bilmelidir", ["Yolun bittiğini bilmelidir", "Bütün kuralların kalktığını bilmelidir", "Park etmenin yasak olduğunu bilmelidir"]),
 "Ana yol sonu": ("Ana yol önceliğinin sona erdiğini, kavşaklarda genel kurallara uyması gerektiğini bilmelidir", ["Yine öncelikli olduğunu bilmelidir", "Yolun bittiğini bilmelidir", "Durmasının yasak olduğunu bilmelidir"]),
 "Karşıdan gelen araçlara göre öncelikli yol": ("Dar yol kesiminde geçiş önceliğinin kendisinde olduğunu bilmelidir", ["Karşıdan gelene yol vermelidir", "Her durumda durmalıdır", "Geri dönmelidir"]),
 "Yerleşim yeri başlangıcı": ("Yerleşim yeri içi hız sınırlarına ve kurallara uymalıdır", ["Şehirlerarası hız sınırını uygulamalıdır", "Korna çalarak girmelidir", "Uzun far yakmalıdır"]),
 "Asgari hız sınırlaması sonu": ("En düşük hız zorunluluğunun sona erdiğini bilmelidir", ["Azami hız sınırının bittiğini bilmelidir", "Durmasının yasak olduğunu bilmelidir", "Hızını artırması gerektiğini bilmelidir"]),
 "Kamyonlar için öndeki taşıtı geçmek yasaktır": ("Kamyon sürücüsü bu kesimde sollama yapmamalıdır", ["Hiçbir taşıt sollama yapamaz", "Otomobiller sollama yapamaz", "Kamyonlar yola giremez"]),
 "Yüksekliği 3,5 m'den fazla olan taşıt giremez": ("Yükü ile yüksekliği 3,5 m'yi aşan taşıt bu yola girmemelidir", ["3,5 ton üzeri taşıt giremez", "3,5 m takip mesafesi bırakılmalıdır", "Genişliği 3,5 m'yi aşan taşıt giremez"]),
}
for s in signs:
    if s['n'] in ACT:
        c, w = ACT[s['n']]
        add('t', "Şekildeki levhayı gören sürücü ne yapmalıdır?", c, w, s['n'] + ': ' + s['d'], s['key'])

# ---------- 4) Gösterge ışıkları ----------
LD = {l['key']: l['n'] for l in lamps}
LACT = {
 "d_yag": ("Aracı güvenli yerde hemen durdurup motoru kapatmalı, yağ seviyesini kontrol etmelidir", "Yağ basıncı düşükken sürmeye devam etmek motora ciddi zarar verir."),
 "d_aku": ("Şarj sisteminde (alternatör, kayış) arıza olabilir; en kısa sürede kontrol ettirmelidir", "Akü şarj lambası yanıyorsa akü şarj edilmiyordur; alternatör veya kayış kontrol edilmelidir."),
 "d_motor": ("Motor yönetim sisteminde arıza vardır; en kısa sürede servise başvurmalıdır", "Motor arıza lambası, motor yönetim sistemindeki bir arızayı gösterir."),
 "d_hararet": ("Aracı güvenli yerde durdurup motoru soğumaya bırakmalı, radyatör kapağını sıcakken açmamalıdır", "Hararette radyatör kapağı sıcakken açılırsa haşlanma tehlikesi vardır."),
 "d_fren": ("El frenini kontrol etmeli, indirilmişse fren hidroliğini kontrol ettirmelidir", "Bu lamba el freninin çekili olduğunu veya fren hidroliğinin azaldığını gösterir."),
 "d_abs": ("ABS devre dışıdır; normal fren çalışır ancak en kısa sürede kontrol ettirmelidir", "ABS lambası yanarken frenler çalışır ama tekerlek kilitlenmesini önleyen sistem devre dışıdır."),
 "d_airbag": ("Hava yastığı sisteminde arıza vardır; en kısa sürede servise başvurmalıdır", "Bu lamba yanıyorsa kaza anında hava yastıkları açılmayabilir."),
 "d_kemer": ("Sürücü ve yolcular emniyet kemerini takmalıdır", "Emniyet kemeri lambası, takılmamış kemer olduğunu gösterir."),
 "d_yakit": ("Yakıt azalmıştır; ilk uygun istasyonda yakıt almalıdır", "Yakıt lambası rezerv seviyesine inildiğini gösterir."),
 "d_kizdirma": ("Dizel motorda kızdırma bujileri ısınırken lambanın sönmesini bekleyip sonra çalıştırmalıdır", "Kızdırma lambası sönmeden marş yapılırsa soğuk dizel motor zor çalışır."),
 "d_esp": ("Yanıp sönüyorsa sistem kaymayı düzeltmeye çalışıyordur; hızını azaltmalıdır", "ESP, savrulmayı önlemek için tekerleklere ayrı ayrı fren uygular."),
 "d_lastik": ("Lastik basınçlarını kontrol edip uygun değere getirmelidir", "Lastik basıncı lambası, bir veya daha fazla lastiğin havasının düşük olduğunu gösterir."),
 "d_uzunfar": ("Karşıdan araç geldiğinde veya bir aracı izlerken kısa fara geçmelidir", "Uzun far karşıdaki sürücüyü kamaştırır; yerleşim yerlerinde ve karşılaşmalarda kısa far kullanılır."),
 "d_kisafar": ("Kısa hüzmeli farların yandığını gösterir; normal bir bilgi lambasıdır", "Yeşil lambalar bilgi amaçlıdır."),
 "d_onsis": ("Ön sis farlarının yandığını gösterir; sis kalkınca kapatılmalıdır", "Sis farları yalnızca sis, kar, yoğun yağış gibi görüşü azaltan durumlarda kullanılır."),
 "d_arkasis": ("Arka sis lambası yanıyordur; görüş düzelince kapatılmalıdır", "Arka sis lambası gereksiz kullanılırsa arkadaki sürücüleri kamaştırır."),
 "d_sinyal": ("Sinyal lambalarının çalıştığını gösterir", "Sinyal lambası hızlı yanıp sönüyorsa bir sinyal ampulü yanmış olabilir."),
 "d_direksiyon": ("Direksiyon yardım sisteminde arıza vardır; direksiyon ağırlaşabilir, servise başvurmalıdır", "Elektrikli direksiyon arızasında direksiyon çevirmek zorlaşır."),
 "d_servis": ("Periyodik bakım zamanı gelmiştir; aracı bakıma götürmelidir", "Servis lambası planlı bakım zamanını hatırlatır."),
}
keys = list(LD)
for k in keys:
    others = [LD[x] for x in keys if x != k]
    add('m', random.choice(["Gösterge panelinde yanan şekildeki ikaz lambası neyi ifade eder?", "Şekildeki gösterge lambası neyi gösterir?"]), LD[k], random.sample(others, 3), LACT[k][1], k)
    if k in LACT:
        wr = [LACT[x][0] for x in keys if x != k and x in LACT]
        add('m', "Şekildeki ikaz lambası yandığında sürücü ne yapmalıdır?", LACT[k][0], random.sample(wr, 3), LACT[k][1], k)
# renk anlamı
add('m', "Gösterge panelinde kırmızı yanan ikaz lambaları genellikle neyi ifade eder?", "Acil müdahale gerektiren ciddi bir arızayı veya tehlikeyi", ["Sadece bilgi amaçlı bir durumu", "Farların yandığını", "Bakım zamanının yaklaştığını"], "Kırmızı: tehlike/acil; sarı-turuncu: uyarı/kontrol; yeşil-mavi: bilgi.", "d_yag")
add('m', "Gösterge panelinde sarı (turuncu) yanan ikaz lambaları genellikle neyi ifade eder?", "Kontrol edilmesi gereken bir arıza veya uyarıyı", ["Aracın hemen durdurulması gerektiğini", "Sadece farların açık olduğunu", "Aracın yeni olduğunu"], "Sarı-turuncu lambalar uyarı niteliğindedir; en kısa sürede kontrol ettirilmelidir.", "d_motor")
add('m', "Gösterge panelinde yeşil veya mavi yanan lambalar genellikle neyi ifade eder?", "Bir sistemin çalıştığını bildiren bilgi lambalarıdır", ["Acil arızayı", "Motorun aşırı ısındığını", "Frenlerin bozulduğunu"], "Yeşil ve mavi lambalar bilgi amaçlıdır (far, sinyal vb.).", "d_uzunfar")

json.dump(Q, open('/home/claude/eq2/q_visual1.json', 'w'), ensure_ascii=False)
print(len(Q), {k: sum(1 for q in Q if q[0] == k) for k in 'itma'})
