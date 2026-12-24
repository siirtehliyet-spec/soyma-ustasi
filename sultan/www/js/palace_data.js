'use strict';
// Saray bölgeleri: görevler (m: maske elipsleri [x,y,rx,ry], 756x1344 görsel koordinatı),
// fx: animasyonlar (t: hangi görev bitince açılır). k: water|sway|bob (shader), glow|bfly|dove|fly|steam|ember|spark|mote|star|petal|bird (parçacık)
const V_ = 'Vezir', S_ = 'Sultan';
const PAL_AREAS = [
  { id: 'avlu', n: 'Saray Avlusu', pin: [330, 1050],
    intro: [[V_, 'Sultanım, saray yıllardır bakımsız kaldı. Avlu harabeye döndü!'], [S_, 'Vah vah... Hemen işe koyulalım Hasan Paşa. Önce avluyu eski ihtişamına kavuşturalım!']],
    tasks: [
      { id: 'cesme', n: 'Şadırvanı onar', c: 1, m: [[375, 790, 250, 265]], a: [[V_, 'İlk iş avludaki şadırvan, Sultanım. Suyu kesileli yıllar oldu.']], b: [[S_, 'Mâşallah! Suyun sesi gönlümü ferahlattı.'], [V_, 'Kubbesi de ışıl ışıl parlıyor efendim!']] },
      { id: 'lale', n: 'Lale tarhlarını ek', c: 1, m: [[135, 560, 200, 175], [120, 1005, 175, 195], [50, 1270, 140, 120]], a: [[V_, 'Tarhlar kupkuru, Sultanım. Lale soğanları hazır.']], b: [[S_, 'İşte Lale Devri dedikleri bu olsa gerek!'], [V_, 'Kelebekler bile geri döndü efendim.']] },
      { id: 'selvi', n: 'Selvileri dik', c: 2, m: [[600, 330, 175, 290]], a: [[S_, 'Selvisiz avlu olur mu Hasan Paşa?'], [V_, 'Olmaz Sultanım, hemen diktiriyorum.']], b: [[V_, 'Selviler dimdik, tıpkı devletimiz gibi!']] },
      { id: 'kandil', n: 'Saçağı onar, kandilleri as', c: 2, m: [[665, 560, 140, 250]], a: [[V_, 'Saçak çökmüş efendim. Akşamları avlu zifiri karanlık.']], b: [[S_, 'Kandiller yanınca avlu masal gibi oldu!']] },
      { id: 'kapi', n: 'Çini kapıyı ve kubbeleri yenile', c: 2, m: [[285, 205, 330, 240], [610, 90, 190, 120], [55, 180, 95, 95]], a: [[S_, 'Saray kapısının çinileri dökülmüş. Bu yakışmaz!'], [V_, 'İznikli ustaları çağırdım Sultanım.']], b: [[V_, 'Kubbeler altın gibi parlıyor!'], [S_, 'Misafirlerimiz kapıdan girer girmez hayran kalacak.']] },
      { id: 'sedir', n: 'Sedirleri kur', c: 3, m: [[525, 1150, 290, 230]], a: [[S_, 'Avluda oturup çay içecek bir köşe lazım.']], b: [[S_, 'Oh be! Şimdi bir de lokum olsa...'], [V_, 'Avlu tamamlandı Sultanım! Sırada Lale Bahçesi var.']] }
    ],
    fx: [
      { t: 'cesme', k: 'water', e: [380, 835, 185, 55] }, { t: 'cesme', k: 'water', e: [375, 770, 45, 70], a: .8 },
      { t: 'cesme', k: 'spark', e: [380, 830, 170, 50], n: 10, col: '200,240,255' },
      { t: 'lale', k: 'sway', e: [130, 620, 150, 70] }, { t: 'lale', k: 'sway', e: [60, 990, 100, 80] }, { t: 'lale', k: 'sway', e: [40, 1260, 110, 70] },
      { t: 'lale', k: 'bfly', e: [160, 800, 160, 300], n: 3 },
      { t: 'selvi', k: 'sway', e: [610, 300, 120, 250], a: .55 },
      { t: 'kandil', k: 'glow', p: [690, 570, 70], col: '255,190,90' }, { t: 'kandil', k: 'glow', p: [690, 665, 60], col: '255,190,90' },
      { t: 'sedir', k: 'petal', e: [380, 700, 380, 600], n: 6, col: '255,150,170' },
      { t: '*', k: 'dove', n: 1 }
    ] },

  { id: 'lale', n: 'Lale Bahçesi', pin: [170, 830],
    intro: [[V_, 'Sultanım, burası meşhur Lale Bahçesi... Ya da eskiden öyleydi.'], [S_, 'Kurumuş dallar, boş havuz... İçim sızladı. Hadi başlayalım!']],
    tasks: [
      { id: 'havuz', n: 'Fıskiyeli havuzu doldur', c: 2, m: [[200, 720, 210, 115]], a: [[V_, 'Havuzun suyu çoktan çekilmiş efendim.']], b: [[S_, 'Fıskiyeler dans ediyor sanki!']] },
      { id: 'tarh', n: 'Büyük yıldız tarhını ek', c: 2, m: [[330, 1150, 330, 195]], a: [[S_, 'Bu yıldız desenli tarh bahçenin kalbi.']], b: [[V_, 'Yüzlerce lale aynı anda açtı Sultanım!'], [S_, 'Kokusu ta saraya kadar gelir bu!']] },
      { id: 'tarh2', n: 'Yan tarhları canlandır', c: 2, m: [[620, 800, 150, 150], [60, 520, 90, 70]], a: [[V_, 'Yan tarhlar da susuzluktan kavrulmuş.']], b: [[V_, 'Mor, sarı, kırmızı... Tam bir renk cümbüşü.']] },
      { id: 'kosk', n: 'Altın kubbeli köşkü yenile', c: 3, m: [[550, 330, 175, 210]], a: [[S_, 'Köşkün kubbesi kararmış, minderleri yırtılmış.']], b: [[S_, 'İşte şimdi oturup şiir okunacak bir köşk!']] },
      { id: 'cini', n: 'Çini duvarları onar', c: 2, m: [[230, 150, 240, 160], [640, 80, 140, 90]], a: [[V_, 'Duvar çinilerinin yarısı dökülmüş efendim.']], b: [[V_, 'Mavi çiniler gökyüzü gibi parlıyor!']] },
      { id: 'tavus', n: 'Tavus kuşunu getir', c: 3, m: [[270, 545, 85, 95]], a: [[S_, 'Bahçeye bir de tavus kuşu yakışır Hasan Paşa.'], [V_, 'Hindistan\'dan geldi efendim, emrinizde!']], b: [[S_, 'Ne güzel kuş! Tüyleri zümrüt gibi.'], [V_, 'Lale Bahçesi tamam! Sırada Taht Odası var.']] }
    ],
    fx: [
      { t: 'havuz', k: 'water', e: [200, 735, 195, 95] }, { t: 'havuz', k: 'spark', e: [200, 730, 180, 80], n: 12, col: '210,245,255' },
      { t: 'tarh', k: 'sway', e: [330, 1150, 320, 185] }, { t: 'tarh', k: 'bfly', e: [330, 1080, 300, 200], n: 4 },
      { t: 'tarh2', k: 'sway', e: [620, 800, 135, 130] }, { t: 'tarh2', k: 'sway', e: [55, 520, 75, 55] },
      { t: 'kosk', k: 'glow', p: [520, 390, 30], col: '255,200,110' }, { t: 'kosk', k: 'glow', p: [590, 390, 30], col: '255,200,110' },
      { t: 'cini', k: 'glow', p: [124, 214, 38], col: '255,190,90' }, { t: 'cini', k: 'glow', p: [464, 206, 38], col: '255,190,90' },
      { t: 'tavus', k: 'bob', e: [270, 545, 60, 85] },
      { t: '*', k: 'petal', e: [380, 600, 380, 650], n: 7, col: '255,120,150' }
    ] },

  { id: 'taht', n: 'Taht Odası', pin: [480, 440],
    intro: [[S_, 'Taht Odası... Atalarımın oturduğu yer bu hale gelmiş!'], [V_, 'Merak buyurmayın Sultanım, eskisinden de görkemli olacak.']],
    tasks: [
      { id: 'taht', n: 'Mücevherli tahtı onar', c: 3, m: [[380, 820, 135, 175]], a: [[V_, 'Tahtın kadifesi yırtılmış, yakutları sökülmüş.']], b: [[S_, 'Ah, işte padişaha yakışır taht!']] },
      { id: 'avize', n: 'Kristal avizeyi as', c: 3, m: [[380, 250, 170, 175]], a: [[S_, 'Bu karanlıkta kimse yüzümü göremez!']], b: [[V_, 'Yüz mumlu avize, Sultanım! Gece gündüz oldu.']] },
      { id: 'perde', n: 'Kadife perdeleri değiştir', c: 2, m: [[380, 560, 270, 260]], a: [[V_, 'Perdeler güve yemiş efendim.']], b: [[S_, 'Kırmızı kadife... Tam istediğim gibi.']] },
      { id: 'vitray', n: 'Vitray pencereleri tak', c: 2, m: [[60, 430, 65, 115], [700, 430, 65, 115], [60, 800, 55, 110], [700, 800, 55, 110]], a: [[S_, 'Pencerelerin camları kırık, rüzgar giriyor.']], b: [[V_, 'Renkli camlardan süzülen ışığa bakın!']] },
      { id: 'buhur', n: 'Buhurdanları yak', c: 2, m: [[190, 915, 85, 85], [570, 915, 85, 85]], a: [[V_, 'Biraz ödağacı yakalım mı efendim?']], b: [[S_, 'Mis gibi kokuyor! Huzur verdi.']] },
      { id: 'hali', n: 'Altın işlemeli halıyı ser', c: 3, m: [[380, 1180, 220, 180]], a: [[S_, 'Elçiler bu yırtık halının üstünden mi yürüyecek?']], b: [[V_, 'Uşak\'tan gelen en güzel halı, Sultanım!'], [V_, 'Taht Odası tamam! Şimdi Harem\'e geçelim.']] }
    ],
    fx: [
      { t: 'avize', k: 'glow', p: [380, 260, 150], col: '255,215,140' }, { t: 'avize', k: 'spark', e: [380, 260, 140, 120], n: 14, col: '255,245,210' },
      { t: 'perde', k: 'sway', e: [380, 560, 260, 240], a: .35 },
      { t: 'vitray', k: 'mote', e: [380, 600, 340, 380], n: 26 },
      { t: 'taht', k: 'glow', p: [262, 760, 28], col: '255,190,90' }, { t: 'taht', k: 'glow', p: [498, 760, 28], col: '255,190,90' },
      { t: 'taht', k: 'spark', e: [380, 760, 90, 120], n: 6, col: '255,220,150' },
      { t: 'buhur', k: 'steam', e: [182, 880, 14, 10], n: 5, s: .6 }, { t: 'buhur', k: 'steam', e: [578, 880, 14, 10], n: 5, s: .6 }
    ] },

  { id: 'harem', n: 'Harem Bahçesi', pin: [600, 790],
    intro: [[V_, 'Harem bahçesi, Sultanım. Havuz kurumuş, güller ölmüş.'], [S_, 'Annem burada güvercinlere yem verirdi. Eski haline getirelim.']],
    tasks: [
      { id: 'havuz', n: 'Uzun havuzu doldur', c: 3, m: [[430, 1060, 310, 210]], a: [[V_, 'Önce havuzu temizleyip suyunu verelim.']], b: [[S_, 'Lotuslar bile açtı!']] },
      { id: 'gul', n: 'Gül bahçesini ek', c: 3, m: [[610, 1150, 170, 170], [60, 900, 85, 105]], a: [[S_, 'Harem bahçesi gülsüz olmaz.']], b: [[V_, 'Isparta gülleri efendim, kokusu baş döndürüyor.']] },
      { id: 'portakal', n: 'Portakal ağaçlarını dik', c: 2, m: [[300, 640, 65, 95], [440, 640, 65, 95], [40, 690, 65, 115]], a: [[V_, 'Saksılarda sadece kuru dallar kalmış.']], b: [[S_, 'Portakal çiçeği kokusu... Bahar geldi sanki!']] },
      { id: 'sedir', n: 'İpek minderleri yerleştir', c: 2, m: [[500, 690, 130, 70], [100, 720, 100, 70]], a: [[S_, 'Minderler toz içinde kalmış.']], b: [[V_, 'Bursa ipeği, Sultanım. Yumuşacık!']] },
      { id: 'kafes', n: 'Ahşap kafesleri yenile', c: 3, m: [[570, 280, 120, 120], [720, 300, 45, 110], [455, 290, 60, 100]], a: [[V_, 'Cumbanın kafesleri çürümüş efendim.']], b: [[S_, 'Ceviz oymalar ne ince işçilik!']] },
      { id: 'kemer', n: 'Kemerleri ve fenerleri onar', c: 3, m: [[330, 480, 330, 130], [330, 140, 330, 110]], a: [[S_, 'Kemerlerin çinileri dökülmüş, fenerler sönük.']], b: [[V_, 'Harem Bahçesi tamamlandı! Sırada Hazine Odası var Sultanım.'], [S_, 'Hazine mi? Ooo, merak ettim!']] }
    ],
    fx: [
      { t: 'havuz', k: 'water', e: [430, 1080, 300, 195] }, { t: 'havuz', k: 'spark', e: [430, 1060, 280, 170], n: 14, col: '215,245,255' },
      { t: 'gul', k: 'sway', e: [610, 1150, 160, 160] }, { t: 'gul', k: 'sway', e: [60, 900, 70, 90] }, { t: 'gul', k: 'bfly', e: [560, 1000, 200, 250], n: 3 },
      { t: 'portakal', k: 'sway', e: [300, 610, 55, 70], a: .6 }, { t: 'portakal', k: 'sway', e: [440, 610, 55, 70], a: .6 },
      { t: 'kemer', k: 'glow', p: [175, 545, 30], col: '255,190,90' }, { t: 'kemer', k: 'glow', p: [345, 520, 28], col: '255,190,90' }, { t: 'kemer', k: 'glow', p: [620, 515, 32], col: '255,190,90' },
      { t: 'havuz', k: 'dove', n: 2 },
      { t: 'gul', k: 'petal', e: [500, 900, 260, 400], n: 6, col: '255,110,140' }
    ] },

  { id: 'hazine', n: 'Hazine Odası', pin: [290, 380],
    intro: [[V_, 'Hazine Odası... Sultanım, korkarım yağmalanmış.'], [S_, 'Boş sandıklar, kırık testiler... Yeniden doldurmak bize düşer!']],
    tasks: [
      { id: 'altin', n: 'Altın yığınını topla', c: 3, m: [[330, 820, 230, 130], [620, 1140, 150, 150]], a: [[S_, 'Hazine dediğin altınla dolu olur!']], b: [[V_, 'Altın dağları, Sultanım! Gözlerim kamaştı.']] },
      { id: 'sandik', n: 'Sandıkları mücevherle doldur', c: 3, m: [[120, 1130, 140, 140], [620, 960, 115, 115], [220, 690, 95, 95]], a: [[V_, 'Sandıklar bomboş efendim.']], b: [[S_, 'Yakut, zümrüt, inci... Hepsi yerinde!']] },
      { id: 'kaftan', n: 'Kaftanları sergile', c: 3, m: [[80, 700, 75, 135], [610, 690, 115, 135]], a: [[S_, 'Dedelerimin kaftanları yırtık pırtık olmuş.']], b: [[V_, 'Sırma işlemeler yeniden parıldıyor.']] },
      { id: 'tac', n: 'Taç ve hançeri yerine koy', c: 3, m: [[550, 820, 75, 65], [90, 865, 85, 55], [440, 700, 50, 50]], a: [[V_, 'Meşhur zümrüt hançer burada dururdu...']], b: [[S_, 'Hançer de taç da yerinde. Şimdi oldu!']] },
      { id: 'kandil', n: 'Kandilleri yak', c: 3, m: [[220, 200, 70, 90], [640, 190, 70, 90], [200, 530, 60, 70], [650, 580, 55, 60], [80, 640, 55, 60], [380, 620, 50, 60]], a: [[S_, 'Bu karanlıkta altını nasıl göreceğiz?']], b: [[V_, 'Kandillerin ışığı altınlarda dans ediyor!']] },
      { id: 'kemer', n: 'Kemerleri ve çinileri onar', c: 3, m: [[380, 330, 360, 220]], a: [[V_, 'Kubbede çatlaklar var, Sultanım.']], b: [[V_, 'Hazine Odası tamam! Şimdi Dış Bahçe\'ye çıkalım.'], [S_, 'Biraz temiz hava iyi gelir.']] }
    ],
    fx: [
      { t: 'altin', k: 'spark', e: [330, 830, 220, 110], n: 22, col: '255,230,140' }, { t: 'altin', k: 'spark', e: [620, 1150, 140, 140], n: 14, col: '255,230,140' },
      { t: 'sandik', k: 'spark', e: [120, 1110, 110, 90], n: 10, col: '255,200,230' }, { t: 'sandik', k: 'spark', e: [620, 960, 90, 80], n: 8, col: '200,255,220' },
      { t: 'kandil', k: 'glow', p: [220, 210, 60], col: '255,190,90' }, { t: 'kandil', k: 'glow', p: [640, 195, 60], col: '255,190,90' }, { t: 'kandil', k: 'glow', p: [200, 530, 48], col: '255,190,90' }, { t: 'kandil', k: 'glow', p: [650, 580, 40], col: '255,190,90' },
      { t: 'kandil', k: 'glow', p: [80, 630, 34], col: '255,200,110' }, { t: 'kandil', k: 'glow', p: [380, 615, 34], col: '255,200,110' },
      { t: '*', k: 'mote', e: [380, 600, 380, 500], n: 22, col: '255,230,160' }
    ] },

  { id: 'bahce', n: 'Dış Bahçe', pin: [560, 215],
    intro: [[S_, 'Boğaz manzaralı bahçem! Ne hale gelmiş...'], [V_, 'Gölet kurumuş, kuğular göçmüş efendim.']],
    tasks: [
      { id: 'kosk', n: 'Seyir köşkünü yenile', c: 3, m: [[230, 250, 175, 185]], a: [[S_, 'Gün batımını bu köşkten seyrederdim.']], b: [[V_, 'Altın kubbe güneşte parıl parıl!']] },
      { id: 'golet', n: 'Göleti doldur, kuğuları getir', c: 3, m: [[520, 770, 210, 115], [70, 620, 90, 50]], a: [[V_, 'Gölet çatlamış, Sultanım.']], b: [[S_, 'Kuğular geri geldi! Ne zarif kuşlar.']] },
      { id: 'kopru', n: 'Taş köprüyü onar', c: 3, m: [[330, 690, 190, 95]], a: [[S_, 'Köprünün korkulukları yıkılmış.']], b: [[V_, 'Mermer köprü eskisinden sağlam!']] },
      { id: 'cesme', n: 'Üç katlı çeşmeyi çalıştır', c: 3, m: [[470, 1000, 145, 155]], a: [[V_, 'Çeşme taş kesilmiş efendim.']], b: [[S_, 'Su sesi kuş sesine karıştı!']] },
      { id: 'gul', n: 'Gül tarhlarını ek', c: 3, m: [[490, 1240, 220, 105], [200, 1050, 130, 125], [530, 895, 150, 45], [170, 1300, 160, 60]], a: [[S_, 'Biraz renk lazım bu bahçeye.']], b: [[V_, 'Kelebekler güllere üşüştü!']] },
      { id: 'agac', n: 'Ağaçları ve geyikleri getir', c: 3, m: [[690, 620, 110, 120], [70, 220, 80, 160], [370, 200, 70, 140], [60, 860, 80, 130]], a: [[V_, 'Bir zamanlar burada geyikler otlardı.']], b: [[S_, 'Bak, yavrusu da var!'], [V_, 'Dış Bahçe tamam! Sırada Hamam var Sultanım.']] }
    ],
    fx: [
      { t: 'golet', k: 'water', e: [520, 780, 200, 100] }, { t: 'golet', k: 'bob', e: [445, 760, 45, 35], a: .8 }, { t: 'golet', k: 'bob', e: [605, 760, 45, 35], a: .8 },
      { t: 'cesme', k: 'water', e: [470, 1040, 110, 55] }, { t: 'cesme', k: 'water', e: [470, 950, 45, 75], a: .7 }, { t: 'cesme', k: 'spark', e: [470, 1000, 110, 120], n: 10, col: '220,245,255' },
      { t: '*', k: 'water', e: [560, 270, 210, 60], a: .5 }, { t: '*', k: 'spark', e: [600, 230, 150, 30], n: 10, col: '255,230,180' },
      { t: 'gul', k: 'sway', e: [490, 1240, 210, 95] }, { t: 'gul', k: 'sway', e: [200, 1050, 115, 110] }, { t: 'gul', k: 'bfly', e: [400, 1050, 300, 250], n: 5 },
      { t: 'agac', k: 'sway', e: [70, 220, 60, 140], a: .5 }, { t: 'agac', k: 'sway', e: [690, 560, 80, 90], a: .6 }, { t: 'agac', k: 'bob', e: [685, 630, 60, 55], a: .6 },
      { t: '*', k: 'bird', e: [520, 160, 230, 80], n: 3 }
    ] },

  { id: 'hamam', n: 'Saray Hamamı', pin: [590, 960],
    intro: [[V_, 'Saray hamamı, Sultanım. Kurnalar kupkuru.'], [S_, 'Bir hamam keyfi yapmayalı yıllar oldu. Haydi!']],
    tasks: [
      { id: 'kubbe', n: 'Fil gözü kubbeyi temizle', c: 3, m: [[380, 250, 340, 235]], a: [[V_, 'Kubbedeki fil gözlerini toz kaplamış.']], b: [[S_, 'Yıldız yıldız ışık süzülüyor!']] },
      { id: 'gobek', n: 'Göbek taşını onar', c: 3, m: [[480, 1000, 240, 135]], a: [[S_, 'Göbek taşı çatlamış, mermeri kararmış.']], b: [[V_, 'Afyon mermeri, Sultanım. Sıcacık!']] },
      { id: 'kurna', n: 'Kurnalara su ver', c: 3, m: [[100, 830, 90, 90], [650, 830, 90, 90], [70, 780, 30, 40], [670, 780, 30, 40]], a: [[V_, 'Musluklar paslanmış efendim.']], b: [[S_, 'Şırıl şırıl! İşte hamam sesi bu.']] },
      { id: 'havuz', n: 'Sıcak havuzu doldur', c: 3, m: [[230, 1270, 220, 90]], a: [[S_, 'Havuz bomboş, içine çöp dolmuş.']], b: [[V_, 'Buharı tütüyor Sultanım!']] },
      { id: 'pestemal', n: 'Peştemal ve tasları yerleştir', c: 3, m: [[690, 1150, 75, 95], [460, 960, 70, 60], [80, 1180, 90, 60], [420, 1180, 60, 40]], a: [[S_, 'Peştemaller lime lime olmuş.']], b: [[V_, 'Bursa peştemalleri ve gümüş taslar hazır.']] },
      { id: 'cini', n: 'Çinileri ve fenerleri yenile', c: 3, m: [[100, 600, 85, 175], [650, 600, 85, 175], [380, 560, 70, 80]], a: [[V_, 'Çiniler dökülmüş, fenerler sönük.']], b: [[V_, 'Hamam tamam! Sırada Saray Mutfağı var.'], [S_, 'Mutfak mı? Karnım da acıktı zaten!']] }
    ],
    fx: [
      { t: 'kubbe', k: 'mote', e: [380, 520, 300, 300], n: 26 },
      { t: 'havuz', k: 'water', e: [230, 1285, 205, 70] }, { t: 'havuz', k: 'steam', e: [230, 1250, 180, 40], n: 9 },
      { t: 'gobek', k: 'steam', e: [480, 920, 200, 40], n: 8, s: .7 },
      { t: 'kurna', k: 'water', e: [100, 815, 70, 22] }, { t: 'kurna', k: 'water', e: [650, 815, 70, 22] }, { t: 'kurna', k: 'water', e: [107, 785, 8, 30], a: 1.4 }, { t: 'kurna', k: 'water', e: [643, 785, 8, 30], a: 1.4 },
      { t: 'cini', k: 'glow', p: [130, 545, 40], col: '255,190,90' }, { t: 'cini', k: 'glow', p: [380, 560, 40], col: '255,190,90' }, { t: 'cini', k: 'glow', p: [638, 545, 40], col: '255,190,90' }
    ] },

  { id: 'mutfak', n: 'Saray Mutfağı', pin: [250, 700],
    intro: [[S_, 'Saray mutfağı... Ocaklar sönmüş, tencereler boş.'], [V_, 'Aşçıbaşı geri dönmek için emrinizi bekliyor Sultanım!']],
    tasks: [
      { id: 'firin', n: 'Taş fırınları yak', c: 3, m: [[520, 560, 95, 90], [660, 560, 95, 90]], a: [[V_, 'Fırınlar soğuk, Sultanım.']], b: [[S_, 'Taze ekmek kokusu geldi bile!']] },
      { id: 'kazan', n: 'Bakır kazanları kaynat', c: 3, m: [[130, 680, 135, 100], [270, 640, 95, 90]], a: [[S_, 'Bu kazanlarda bir ordu doyardı.']], b: [[V_, 'Pilav da hoşaf da hazır efendim!']] },
      { id: 'tencere', n: 'Tencereleri kalaylat', c: 3, m: [[300, 330, 340, 90], [560, 330, 200, 90]], a: [[V_, 'Bakırlar kararmış, kalay lazım.']], b: [[S_, 'Ayna gibi parlıyorlar!']] },
      { id: 'tatli', n: 'Baklava ve lokum hazırla', c: 3, m: [[300, 900, 300, 105], [610, 790, 150, 80]], a: [[S_, 'Tatlısız sofra olmaz Hasan Paşa!']], b: [[V_, 'Fıstıklı baklava ve gül lokumu, Sultanım.'], [S_, 'Bir tane alayım... Belki iki.']] },
      { id: 'meyve', n: 'Meyve ve baharat getir', c: 3, m: [[80, 1230, 115, 115], [290, 1100, 200, 90], [50, 830, 60, 50]], a: [[V_, 'Kiler boşalmış efendim.']], b: [[S_, 'Nar, incir, ayva... Bereket geldi!']] },
      { id: 'kedi', n: 'Mutfağın kedisini getir', c: 2, m: [[600, 1070, 85, 60], [600, 1150, 90, 90]], a: [[S_, 'Her mutfağın bir kedisi olur.']], b: [[V_, 'Tekir efendi tabureye kuruldu bile!'], [V_, 'Mutfak tamam! Sırada Kütüphane var.']] }
    ],
    fx: [
      { t: 'firin', k: 'glow', p: [520, 575, 70], col: '255,140,50' }, { t: 'firin', k: 'glow', p: [660, 575, 70], col: '255,140,50' },
      { t: 'firin', k: 'ember', e: [520, 570, 40, 20], n: 7 }, { t: 'firin', k: 'ember', e: [660, 570, 40, 20], n: 7 },
      { t: 'kazan', k: 'glow', p: [125, 760, 60], col: '255,130,40' }, { t: 'kazan', k: 'glow', p: [270, 730, 50], col: '255,130,40' },
      { t: 'kazan', k: 'steam', e: [125, 630, 70, 15], n: 8 }, { t: 'kazan', k: 'steam', e: [270, 610, 50, 15], n: 6 }, { t: 'kazan', k: 'ember', e: [125, 760, 50, 15], n: 6 },
      { t: 'tencere', k: 'sway', e: [120, 320, 30, 80], a: .5 }, { t: 'tencere', k: 'sway', e: [740, 320, 25, 80], a: .5 }, { t: 'tencere', k: 'spark', e: [400, 330, 300, 60], n: 8, col: '255,210,170' },
      { t: 'kedi', k: 'bob', e: [600, 1070, 70, 45], a: .5 }
    ] },

  { id: 'kutuphane', n: 'Saray Kütüphanesi', pin: [400, 630],
    intro: [[V_, 'Kütüphane, Sultanım. Kitaplar yerlere saçılmış.'], [S_, 'İlim olmadan devlet olmaz. Burayı mutlaka kurtaralım!']],
    tasks: [
      { id: 'vitray', n: 'Vitray kubbeyi onar', c: 3, m: [[200, 60, 280, 115]], a: [[S_, 'Kubbe camları çatlamış.']], b: [[V_, 'Gökkuşağı gibi bir ışık yağıyor!']] },
      { id: 'raf', n: 'Rafları kitaplarla doldur', c: 3, m: [[110, 400, 115, 185], [640, 400, 115, 185], [380, 420, 80, 100], [60, 760, 70, 150], [700, 760, 60, 150]], a: [[V_, 'Raflar bomboş, kitaplar yerlerde.']], b: [[S_, 'Binlerce cilt! Hepsini okumaya ömür yetmez.']] },
      { id: 'kose', n: 'Okuma köşesini kur', c: 3, m: [[370, 870, 260, 125]], a: [[S_, 'Rahle ve minderler parçalanmış.']], b: [[V_, 'Oturup bir kitap açası geliyor insanın.']] },
      { id: 'masa', n: 'Hattat masasını hazırla', c: 3, m: [[480, 1190, 210, 105]], a: [[V_, 'Hattat masası tozdan görünmüyor.']], b: [[S_, 'Divit, hokka, kamış kalem... Hepsi tamam.']] },
      { id: 'kure', n: 'Usturlap ve küreyi getir', c: 3, m: [[80, 1060, 85, 105], [410, 1110, 75, 85]], a: [[S_, 'Gökleri ölçen aletlerimiz nerede?']], b: [[V_, 'Usturlap ve dünya küresi yerinde, Sultanım.']] },
      { id: 'baykus', n: 'Fenerleri yak, baykuşu çağır', c: 2, m: [[660, 450, 55, 65], [300, 350, 40, 50], [460, 350, 40, 50], [160, 650, 45, 55], [580, 640, 45, 55]], a: [[V_, 'Bilgeliğin kuşu baykuş da gitmiş...']], b: [[S_, 'Hoş geldin bilge baykuş!'], [V_, 'Kütüphane tamam! Sırada Divan Salonu var.']] }
    ],
    fx: [
      { t: 'vitray', k: 'mote', e: [300, 350, 220, 250], n: 30, col: '255,240,200' },
      { t: 'baykus', k: 'glow', p: [300, 350, 40], col: '255,190,90' }, { t: 'baykus', k: 'glow', p: [460, 350, 40], col: '255,190,90' }, { t: 'baykus', k: 'glow', p: [160, 650, 42], col: '255,190,90' }, { t: 'baykus', k: 'glow', p: [580, 640, 42], col: '255,190,90' },
      { t: 'baykus', k: 'bob', e: [660, 445, 40, 50], a: .6 },
      { t: 'kose', k: 'glow', p: [195, 880, 26], col: '255,200,110' }, { t: 'kose', k: 'glow', p: [215, 870, 22], col: '255,200,110' },
      { t: '*', k: 'spark', e: [380, 600, 340, 500], n: 10, col: '200,220,255' }
    ] },

  { id: 'divan', n: 'Divan Salonu', pin: [610, 560],
    intro: [[S_, 'Divan-ı Hümayun! Devlet işleri burada görüşülür.'], [V_, 'Vezirler toplanacak yer bile kalmamış efendim.']],
    tasks: [
      { id: 'kubbe', n: 'Altın kubbeyi yaldızla', c: 3, m: [[400, 150, 260, 155]], a: [[V_, 'Kubbe yaldızları dökülmüş.']], b: [[S_, 'Kubbe güneş gibi parlıyor!']] },
      { id: 'pencere', n: 'Altın kafesli pencereyi tak', c: 3, m: [[520, 560, 125, 205]], a: [[S_, 'Bu pencereden Sultan divanı izlerdi.']], b: [[V_, 'Işık süzülüyor efendim, harika!']] },
      { id: 'sedir', n: 'Kadife sedirleri döşe', c: 3, m: [[180, 850, 170, 95], [480, 810, 170, 65]], a: [[V_, 'Sedirler çürümüş, vezirler ayakta kalacak.']], b: [[S_, 'Şimdi rahat rahat müzakere ederiz.']] },
      { id: 'hali', n: 'Halıları ser', c: 3, m: [[550, 1030, 210, 115], [220, 1230, 230, 105]], a: [[S_, 'Halılar delik deşik.']], b: [[V_, 'Hereke halıları, Sultanım!']] },
      { id: 'saat', n: 'Kule saatini çalıştır', c: 3, m: [[670, 740, 75, 155]], a: [[V_, 'Saat yıllardır durmuş.']], b: [[S_, 'Tik tak... Zaman yeniden akıyor!']] },
      { id: 'sancak', n: 'Sancakları as, mangalı yak', c: 3, m: [[100, 580, 85, 205], [230, 700, 45, 105], [340, 570, 35, 85], [630, 1040, 75, 55]], a: [[S_, 'Sancaklarımız yırtılmış!']], b: [[V_, 'Sancaklar dalgalanıyor! Divan hazır Sultanım.'], [V_, 'Sırada Has Ahır var.']] }
    ],
    fx: [
      { t: 'pencere', k: 'mote', e: [500, 650, 200, 300], n: 24 }, { t: 'pencere', k: 'glow', p: [520, 520, 120], col: '255,235,180' },
      { t: 'kubbe', k: 'glow', p: [130, 310, 40], col: '255,190,90' }, { t: 'kubbe', k: 'glow', p: [600, 265, 40], col: '255,190,90' }, { t: 'kubbe', k: 'glow', p: [420, 360, 50], col: '255,200,110' },
      { t: 'sancak', k: 'sway', e: [90, 560, 60, 160], a: .7 }, { t: 'sancak', k: 'sway', e: [160, 580, 40, 120], a: .7 }, { t: 'sancak', k: 'sway', e: [230, 700, 30, 85], a: .7 },
      { t: 'sancak', k: 'glow', p: [630, 1035, 50], col: '255,130,40' }, { t: 'sancak', k: 'ember', e: [630, 1030, 35, 10], n: 6 }
    ] },

  { id: 'ahir', n: 'Has Ahır', pin: [140, 560],
    intro: [[V_, 'Has Ahır, Sultanım. Atlarımız yıllar önce dağıtılmış.'], [S_, 'Akıncıların torunu atsız kalmaz! Ahırı onaralım.']],
    tasks: [
      { id: 'cati', n: 'Kiremit çatıyı onar', c: 3, m: [[550, 430, 250, 65], [60, 460, 70, 40], [640, 140, 130, 70]], a: [[V_, 'Çatı çökmüş, yağmur içeri yağıyor.']], b: [[S_, 'Kiremitler yepyeni!']] },
      { id: 'kapi', n: 'Ahır kapılarını yenile', c: 3, m: [[530, 640, 265, 125], [60, 680, 70, 110]], a: [[S_, 'Kapılar menteşelerinden düşmüş.']], b: [[V_, 'Oymalı ceviz kapılar, Sultanım.']] },
      { id: 'cicek', n: 'Begonvilleri ek', c: 3, m: [[110, 200, 145, 185], [330, 370, 140, 95], [690, 380, 85, 85]], a: [[V_, 'Duvarlarda kuru dallar kalmış.']], b: [[S_, 'Mor mor çiçekler! Ne şen bir ahır oldu.']] },
      { id: 'cesme', n: 'Çeşme ve yalağı doldur', c: 3, m: [[390, 900, 85, 95], [150, 1120, 105, 60]], a: [[S_, 'Atlar neyle su içecek?']], b: [[V_, 'Buz gibi kaynak suyu efendim.']] },
      { id: 'at', n: 'Arap atlarını getir', c: 4, m: [[260, 820, 175, 190], [560, 860, 175, 210]], a: [[V_, 'Arabistan\'dan iki asil at geldi Sultanım!']], b: [[S_, 'Beyazın adı Rüzgar, kızılın adı Yıldırım olsun!']] },
      { id: 'tavuk', n: 'Tavukları ve el arabasını getir', c: 2, m: [[400, 1180, 190, 95], [630, 1230, 115, 85], [30, 880, 50, 50]], a: [[S_, 'Biraz da cıvıltı lazım.']], b: [[V_, 'Civcivler de geldi! Has Ahır tamam.'], [V_, 'Son durak: Rasathane, Sultanım!']] }
    ],
    fx: [
      { t: 'cesme', k: 'water', e: [390, 885, 60, 25] }, { t: 'cesme', k: 'water', e: [390, 850, 18, 35], a: 1.2 }, { t: 'cesme', k: 'water', e: [140, 1110, 70, 25] },
      { t: 'at', k: 'bob', e: [270, 830, 150, 170], a: .45 }, { t: 'at', k: 'bob', e: [560, 870, 150, 190], a: .45 },
      { t: 'tavuk', k: 'bob', e: [400, 1190, 180, 80], a: .9 },
      { t: 'cicek', k: 'sway', e: [110, 200, 130, 170] }, { t: 'cicek', k: 'sway', e: [330, 370, 120, 80] }, { t: 'cicek', k: 'bfly', e: [300, 350, 280, 200], n: 3 },
      { t: '*', k: 'bird', e: [450, 130, 280, 80], n: 3 }
    ] },

  { id: 'rasathane', n: 'Rasathane', pin: [160, 240],
    intro: [[S_, 'Takiyüddin\'in rasathanesi! Yıldızları buradan izlerdik.'], [V_, 'Bulutlar gökyüzünü kapatmış, aletler kırık Sultanım.']],
    tasks: [
      { id: 'gok', n: 'Gökyüzünü aç', c: 4, m: [[520, 220, 300, 230]], a: [[V_, 'Önce bu kara bulutları dağıtalım.']], b: [[S_, 'Ay ve yıldızlar! Kayan yıldızlar bile var!']] },
      { id: 'teleskop', n: 'Pirinç teleskobu onar', c: 4, m: [[520, 580, 175, 205]], a: [[S_, 'Teleskobun merceği kırılmış.']], b: [[V_, 'Ay\'ın kraterleri görünüyor Sultanım!']] },
      { id: 'usturlap', n: 'Usturlabı kur', c: 3, m: [[190, 840, 115, 125]], a: [[V_, 'Usturlabın halkaları paslanmış.']], b: [[S_, 'Gökleri ölçen alet yeniden dönüyor.']] },
      { id: 'harita', n: 'Yıldız haritalarını çiz', c: 3, m: [[520, 900, 185, 115]], a: [[S_, 'Haritalar yırtılmış, hesaplar kaybolmuş.']], b: [[V_, 'Bütün takımyıldızlar yerli yerinde.']] },
      { id: 'fener', n: 'Renkli fenerleri yak', c: 3, m: [[140, 330, 95, 145], [360, 330, 65, 95], [50, 520, 45, 60]], a: [[V_, 'Fenerler kırık efendim.']], b: [[S_, 'Rengarenk ışıklar! Ne güzel.']] },
      { id: 'yasemin', n: 'Yasemin ve ateşböceklerini getir', c: 3, m: [[80, 1090, 115, 135], [700, 800, 65, 95], [690, 1100, 75, 105], [430, 1160, 330, 90]], a: [[S_, 'Yasemin kokusu olmadan gece olmaz.']], b: [[V_, 'Ateşböcekleri dans ediyor Sultanım!'], [S_, 'Bütün saray eski ihtişamına kavuştu Hasan Paşa. Aferin sana!']] }
    ],
    fx: [
      { t: 'gok', k: 'star', e: [470, 200, 290, 200], n: 30 },
      { t: 'gok', k: 'water', e: [600, 710, 160, 45], a: .5 }, { t: 'gok', k: 'spark', e: [620, 700, 140, 30], n: 10, col: '255,230,170' },
      { t: 'fener', k: 'glow', p: [140, 345, 70], col: '255,180,90' }, { t: 'fener', k: 'glow', p: [360, 325, 55], col: '120,255,190' }, { t: 'fener', k: 'glow', p: [50, 520, 40], col: '255,190,90' },
      { t: 'yasemin', k: 'fly', e: [380, 900, 380, 400], n: 16 }, { t: 'yasemin', k: 'sway', e: [80, 1090, 100, 120] }, { t: 'yasemin', k: 'sway', e: [690, 1100, 65, 90] },
      { t: 'usturlap', k: 'spark', e: [190, 830, 90, 90], n: 6, col: '255,220,150' }
    ] }
];
