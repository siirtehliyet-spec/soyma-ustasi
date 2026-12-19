from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import subprocess,os
pdfmetrics.registerFont(TTFont('DJ','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DJB','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
H1=ParagraphStyle('h1',fontName='DJB',fontSize=17,leading=22,textColor=colors.HexColor('#5a1a5a'),spaceAfter=6)
H2=ParagraphStyle('h2',fontName='DJB',fontSize=12,leading=16,textColor=colors.HexColor('#5a1a5a'),spaceBefore=10,spaceAfter=4)
P=ParagraphStyle('p',fontName='DJ',fontSize=9.5,leading=13.5)
S=ParagraphStyle('s',fontName='DJ',fontSize=8,leading=11,textColor=colors.HexColor('#555555'))
def git(d):
  f=subprocess.run(['git','-C','/tmp/kb','log','--reverse','--format=%ad','--date=short','--',d],capture_output=True,text=True).stdout.split()
  n=len(f);return (f[0] if f else '-',f[-1] if f else '-',n)
def tbl(rows,w=(130,330)):
  t=Table([[Paragraph(a,P),Paragraph(b,P)] for a,b in rows],colWidths=w)
  t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),.4,colors.HexColor('#c9a24a')),('BACKGROUND',(0,0),(0,-1),colors.HexColor('#fbf3dc')),('VALIGN',(0,0),(-1,-1),'TOP')]));return t
OWNER='Mahsun Hozan Çelepkolu'
def make(a):
  first,last,n=git(a['dir'])
  doc=SimpleDocTemplate(f"/tmp/telif/{a['file']}.pdf",pagesize=A4,leftMargin=50,rightMargin=50,topMargin=45,bottomMargin=45,title=a['name']+' – Sahiplik ve Lisans Dosyası',author=OWNER)
  st=[Paragraph(a['name']+' – Sahiplik ve Lisans Dosyası',H1),Paragraph('Hazırlanma tarihi: 20 Aralık 2026 · Hazırlayan: Claude (Anthropic), '+OWNER+' adına',S),Spacer(1,8)]
  st.append(Paragraph('1. Uygulama bilgileri',H2))
  st.append(tbl([('Sahip / geliştirici',OWNER+(' (Lider Eğitim Hizmetleri Ltd. Şti. ile bağlantılı)' if a.get('lider') else '')),('Paket kimliği',a['bundle']),('Platform',a['platform']),('App Store durumu',a['status']),('Geliştirme dönemi',f'{first} – {last} (git geçmişinde {n} kayıt)'),('Kaynak kod deposu','github.com/siirtehliyet-spec/soyma-ustasi, klasör: '+a['dir']+'/')]))
  st.append(Paragraph('2. Bize ait (özgün) olanlar',H2))
  st.append(tbl(a['own']))
  st.append(Paragraph('3. Lisanslı / üçüncü taraf bileşenler (bize ait değil, kullanım hakkımız var)',H2))
  st.append(tbl(a['lic']))
  if a.get('check'):
    st.append(Paragraph('4. Kontrol edilmesi gerekenler',H2))
    st.append(tbl(a['check']))
  st.append(Paragraph(('5.' if a.get('check') else '4.')+' Kanıt olarak saklanacaklar',H2))
  ev=['Git geçmişi: her değişiklik tarihli olarak depoda (yukarıdaki klasör).','Görsel üretim sohbetleri (Google Gemini hesabı) ve ElevenLabs üretim geçmişi.','Envato Elements lisans belgeleri (indirilen her parça için "Proje: '+a['name']+'" adına).','App Store Connect ve AdMob kayıtları.']+a.get('ev',[])
  for e in ev: st.append(Paragraph('• '+e,P))
  st.append(Spacer(1,10));st.append(Paragraph('Not: Bu belge hukuki görüş değildir; sahiplik ve lisans kayıtlarının özetidir. Yapay zekâ araçlarıyla üretilen içeriklerde kullanım hakları ilgili hizmetin (Google, ElevenLabs, Anthropic) kullanım koşullarına tabidir; bu koşullar üretilen çıktının kullanıcıya ait olduğunu belirtir.',S))
  doc.build(st)
CODE=('Oyun / uygulama kodu','Tamamı özgün; '+OWNER+' için Claude (Anthropic) ile birlikte yazıldı. Anthropic koşullarına göre çıktı kullanıcıya aittir.')
CAP=('Capacitor, eklentiler','Ionic Capacitor ve topluluk eklentileri (MIT lisansı) – uygulamayı iOS/Android paketine çevirmek için.')
ADM=('Google AdMob SDK','Google Mobile Ads SDK – reklam gösterimi; Google AdMob koşulları altında kullanılır.')
THREE=('three.js','3B çizim kütüphanesi, MIT lisansı.')
BARLOW=('Barlow yazı tipi','SIL Open Font License (OFL) – ticari kullanım serbest.')
apps=[
 dict(file='SultanMatch_Telif',name='Sultan Match: Saray Bulmaca',dir='sultan',bundle='com.hozancelepkolu.sultanmatch',platform='iOS (iPhone, iPad)',status='İlk sürüm hazırlanıyor (Aralık 2026)',
  own=[CODE,('Görseller','Tüm taşlar (44 simge), engeller, padişah pozları, logo, arka planlar, kurdele, KOMBO / MAŞALLAH / TAMAMLANDI / BÖLÜM yazıları, simgeler: Google Gemini ile bu proje için üretildi. Başka bir oyunun karakteri, logosu veya görseli kullanılmadı.'),('Bölüm tasarımı','Sınırsız bölüm üretici, 7 diyar, zorluk eğrisi, ödül sistemi – özgün.'),('Sesli "Kombo!" ve "Maşallah!"','ElevenLabs Creator (ücretli) plan ile üretildi, 20.12.2026 – ticari kullanım hakkı plan kapsamında.'),('Mağaza görselleri ve metinleri','Oyunun kendi ekranlarından üretildi; metinler özgün.')],
  lic=[('Müzik (12 parça)','Envato Elements aboneliği ile lisanslandı: Ottoman Palace V1, Ottoman Empire, Turkish Music (Short), Oriental and Eastern Culture, Action Arabic Trailer, Middle East Dubstep Full, The Arabic, Dubai Dream, Epic Cinematic Middle East, Dubai Full Version, The Turkish 3, The Turkish. Lisans belgeleri Envato hesabından indirilmeli.'),('Zincir kırılma sesi','Envato Elements – "Chain Snap Heavy Metal Impact".'),('Ses efektleri','ElevenLabs ile üretildi. Ücretsiz planda üretilenler ticari kullanım için Creator plan ile yeniden üretilip değiştirilecek.'),('Yazı tipleri','Baloo 2 ve Barlow – SIL Open Font License (OFL).'),CAP,ADM],
  check=[('Ses efektleri','Ücretsiz ElevenLabs planında üretilen efektler Creator planıyla yenilenecek (yayından önce yapılması önerilir).'),('Envato lisansları','12 müzik + zincir sesi için lisans belgeleri "Sultan Match" projesine kayıtlı indirilmeli.')],
  ev=['Gemini görsel dosyaları depoda: sultan/kayit/ (engel.png, t1.png, t2.png, k1.png, k2.png, ban.png, tatli/kahve/hazine/bahce/carsi/musiki sayfaları).']),
 dict(file='KelimeUstasi_Telif',name='Kelime Ustası: Kelime Avı',dir='kelime',bundle='com.hozancelepkolu.kelimeustasi',platform='iOS',status='1.0 – Apple bilgi istedi (Guideline 2.1), yeniden gönderilecek',
  own=[CODE,('Görseller ve logo','"KU" taçlı logo ve arayüz görselleri bu proje için üretildi.'),('Kelime listeleri ve bölümler','Özgün derleme.')],lic=[('Yazı tipleri','Uygulamadaki yazı tipleri OFL lisanslı.'),CAP,ADM],
  check=[('Ses efektleri','Envato\'dan seçilen sesler kullanıldıysa lisans belgeleri "Kelime Ustası" projesine kayıtlı indirilmeli.')]),
 dict(file='BlokMaster_Telif',name='Blok Master: Block Puzzle',dir='blok',bundle='com.hozancelepkolu.blokmaster',platform='iOS',status='1.0 – incelemede',
  own=[CODE,('Görseller','Blok şekilleri, logo ve arayüz: Gemini ile bu proje için üretildi / kodla çizildi. Block Blast benzeri tarz ama görseller özgün.')],lic=[('Yazı tipleri','OFL lisanslı yazı tipleri.'),('Ses efektleri','Envato Elements\'ten seçilen sesler (lisans belgeleri "Blok Master" projesine kayıtlı indirilmeli).'),CAP,ADM]),
 dict(file='BerberUstasi_Telif',name='Berber Ustası',dir='berber',bundle='com.hozancelepkolu.berberustasi',platform='iOS, Android',status='iOS 1.2 yayında',
  own=[CODE,('3B sahne ve görseller','Dükkan, karakterler ve arayüz kodla / bu proje için üretildi.')],lic=[THREE,CAP,ADM],
  check=[('AdMob doğrulama','App Store sayfasına Pazarlama URL\'si (siirtehliyet-spec.github.io) eklenmeli – sonraki sürümde.')]),
 dict(file='ParkUstasi_Telif',name='Park Ustası Direksiyon Sınavı',dir='park',bundle='com.hozancelepkolu.parkustasi',platform='iOS, Android',status='iOS 1.0.2 yayında',lider=True,
  own=[CODE,('Parkur tasarımları','Direksiyon sınavı parkurları yönetmeliğe göre bu proje için modellendi.')],lic=[('Seslendirme (113 dosya)','ElevenLabs ile üretildi (ses: Sadık Açıkgöz, ElevenLabs ses kütüphanesi).'),THREE,BARLOW,CAP,ADM],
  check=[('ElevenLabs planı','Seslendirmeler Aralık 2026 başında üretildi. O tarihte kullanılan ElevenLabs hesabı ücretsiz plandaysa, ticari kullanım için ücretli planla yeniden üretilmeli.')]),
 dict(file='EhliyetCikmisSorular_Telif',name='Ehliyet Çıkmış Sorular 2027',dir='ehliyet',bundle='com.hozancelepkolu.ehliyet',platform='iOS',status='iOS 1.0.2 yayında',lider=True,
  own=[CODE,('Görseller','Soru görselleri ve arka planlar Gemini / Canva ile bu proje için üretildi.')],lic=[('Soru içerikleri','MEB e-sınav konularına dayalı; soru metinleri kamuya açık sınav kaynaklarından derlendiyse kaynak belirtilmeli.'),CAP,ADM],
  check=[('Soru kaynakları','Hazır bir yayınevinin kitabından birebir alınan soru/görsel varsa çıkarılmalı veya yeniden yazılmalı.')]),
 dict(file='PDFUstasi_Telif',name='PDF Ustası',dir='pdf',bundle='com.hozancelepkolu.pdfustasi',platform='iOS',status='1.0 – Apple reddetti, sebebi incelenecek',
  own=[CODE,('Arayüz','Apple tarzı kutucuk tasarımı, özgün.')],lic=[('Yazı tipleri','OFL lisanslı.'),('PDF kütüphaneleri','Açık kaynak PDF/OCR kütüphaneleri – lisansları (MIT/Apache) depo içindeki paketlerde.'),CAP,ADM]),
 dict(file='ReefKeeper_Telif',name='Reef Keeper: Fish Tank Life',dir='reef',bundle='com.hozancelepkolu.reefkeeper',platform='iOS',status='1.1 incelemede',
  own=[CODE,('Görseller','Balıklar, akvaryum nesneleri ve arayüz: Gemini ile bu proje için üretildi. FishVille\'den ilham alındı ama görsel kopyalanmadı.')],lic=[THREE,BARLOW,CAP,ADM]),
 dict(file='ParcelRush_Telif',name='Parcel Rush: City Courier (Kargo Ustası)',dir='kargo',bundle='com.hozancelepkolu.parcelrush',platform='iOS, Android',status='1.0 incelemede',
  own=[CODE,('Görseller ve 3B şehir','Bu proje için üretildi / kodla modellendi.')],lic=[THREE,BARLOW,('Harita verisi','Gerçek şehir haritası kullanıldıysa OpenStreetMap (ODbL) – uygulamada "© OpenStreetMap katkıda bulunanlar" ibaresi olmalı.'),CAP,ADM],
  check=[('Harita atfı','OpenStreetMap verisi kullanılıyorsa atıf ekranı kontrol edilmeli.')]),
 dict(file='GridlockGetaway_Telif',name='Gridlock Getaway 3D (Trafik Kaçışı)',dir='trafik',bundle='com.hozancelepkolu.gridlockgetaway',platform='iOS',status='1.0 incelemede',
  own=[CODE,('Görseller ve bulmacalar','Gemini ile üretilen başlangıç tasarımı üzerinden geliştirildi; araç ve bölümler özgün.')],lic=[THREE,('Fredoka yazı tipi','SIL Open Font License (OFL).'),CAP,ADM]),
 dict(file='SoymaUstasi_Telif',name='Soyma Ustası',dir='www',bundle='com.hozancelepkolu.soymaustasi',platform='iOS, Android',status='iOS 1.1 yayında',
  own=[CODE,('Meyve/sebze ve soyma araçları','Bu proje için üretildi / kodla çizildi.')],lic=[THREE,('Ses efektleri (10 dosya)','www/snd klasöründeki seslerin kaynağı kayıtlarda yok – kontrol edilmeli.'),CAP,ADM],
  check=[('Ses kaynakları','snd klasöründeki 10 sesin nereden alındığı (üretim/Envato/ücretsiz site) belirlenip lisansı kaydedilmeli.')]),
]
for a in apps: make(a)
print('ok',len(apps))
