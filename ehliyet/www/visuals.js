/* Ehliyet Çıkmış Sorular – görsel kütüphanesi (levhalar, gösterge ışıkları, kavşak sahneleri, ilk yardım pozisyonları)
   window.EV[anahtar] = SVG metni. Sorular 8. alanda anahtar taşır. */
window.EV = window.EV || {};
window.EC = window.EC || {};
(function(){
var R="#D7263D",B="#1f5fae",K="#111",W="#fff",Y="#f2c200",G="#127a3d",O="#e8730c";
var EV=window.EV;
function sv(vb,b){return'<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg">'+b+'</svg>';}
function tri(s){return sv("0 0 100 100",'<path d="M50 8L95 88H5Z" fill="#fff" stroke="'+R+'" stroke-width="9" stroke-linejoin="round"/><g transform="translate(0,12)">'+s+'</g>');}
function ban(s,bar){return sv("0 0 100 100",'<circle cx="50" cy="50" r="42" fill="#fff" stroke="'+R+'" stroke-width="10"/>'+s+(bar?'<path d="M22 22L78 78" stroke="'+R+'" stroke-width="9"/>':''));}
function endS(s){return sv("0 0 100 100",'<circle cx="50" cy="50" r="44" fill="#fff" stroke="#888" stroke-width="3"/>'+s+'<path d="M20 80L80 20" stroke="#555" stroke-width="5"/><path d="M26 82L82 26M18 74L74 18" stroke="#555" stroke-width="2"/>');}
function must(s){return sv("0 0 100 100",'<circle cx="50" cy="50" r="46" fill="'+B+'"/>'+s);}
function info(s,c){return sv("0 0 100 100",'<rect x="6" y="6" width="88" height="88" rx="10" fill="'+(c||B)+'"/>'+s);}
function t(x,y,s,sz,c){return'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,Helvetica" font-weight="700" font-size="'+sz+'" fill="'+(c||K)+'">'+s+'</text>';}
var car='<path d="M28 58l5-12h34l5 12v10H28z" fill="'+K+'"/><circle cx="36" cy="70" r="5" fill="'+K+'"/><circle cx="64" cy="70" r="5" fill="'+K+'"/>';
function carAt(x,y,s,c){return'<g transform="translate('+x+','+y+') scale('+s+')"><path d="M-22 4l5-12h34l5 12v10h-44z" fill="'+(c||K)+'"/><circle cx="-14" cy="16" r="5" fill="'+(c||K)+'"/><circle cx="14" cy="16" r="5" fill="'+(c||K)+'"/></g>';}
var truck='<path d="M24 46h32v22H24z" fill="'+K+'"/><path d="M56 52h12l6 8v8H56z" fill="'+K+'"/><circle cx="32" cy="70" r="5" fill="'+K+'"/><circle cx="66" cy="70" r="5" fill="'+K+'"/>';
var bike='<circle cx="34" cy="64" r="10" fill="none" stroke="'+K+'" stroke-width="4"/><circle cx="66" cy="64" r="10" fill="none" stroke="'+K+'" stroke-width="4"/><path d="M34 64l12-18h14l6 18M46 46l8 18M58 40h8" stroke="'+K+'" stroke-width="4" fill="none"/>';
var moto='<circle cx="32" cy="64" r="9" fill="'+K+'"/><circle cx="68" cy="64" r="9" fill="'+K+'"/><path d="M32 64l14-14h16l6 14M44 48l-4-6h8M60 46l6-8" stroke="'+K+'" stroke-width="6" fill="none"/>';
var ped='<circle cx="50" cy="26" r="6" fill="'+K+'"/><path d="M50 34l-6 20 10 8 2 16M44 54l-10 22M48 40l-10 8M52 40l10 10" stroke="'+K+'" stroke-width="6" fill="none" stroke-linecap="round"/>';
function tractor(c){c=c||K;return'<circle cx="64" cy="62" r="12" fill="'+c+'"/><circle cx="34" cy="68" r="6" fill="'+c+'"/><path d="M30 58h26V40h14v12" stroke="'+c+'" stroke-width="6" fill="none"/>';}
var cow='<path d="M24 50h38l8-6 6 4-4 8v14h-6V60H36v10h-6V58z" fill="'+K+'"/>';
var arrowUp='<path d="M50 18L72 44H58V80H42V44H28Z" fill="#fff"/>';

/* ---------------- LEVHALAR ---------------- */
var S=[];
function L(key,g,n,d,s){S.push({key:key,g:g,n:n,d:d,svg:s});EV[key]=s;}
// Tehlike uyarı
L("s_devviraj_sag","Tehlike uyarı","Sağa tehlikeli devamlı virajlar","İlk viraj sağa olmak üzere birbirini izleyen virajlar var; hızını düşür, sollama yapma.",tri('<path d="M42 74V62q0-6 6-8l6-2q6-2 6-8v-6q0-4-4-6" fill="none" stroke="'+K+'" stroke-width="6"/><path d="M50 28l10-2-2 10z" fill="'+K+'"/>'));
L("s_devviraj_sol","Tehlike uyarı","Sola tehlikeli devamlı virajlar","İlk viraj sola olmak üzere birbirini izleyen virajlar var; hızını düşür, sollama yapma.",tri('<path d="M58 74V62q0-6-6-8l-6-2q-6-2-6-8v-6q0-4 4-6" fill="none" stroke="'+K+'" stroke-width="6"/><path d="M50 28l-10-2 2 10z" fill="'+K+'"/>'));
L("s_inis","Tehlike uyarı","Tehlikeli eğim (iniş)","İleride dik bir iniş var; vitesi küçült, motor freninden yararlan.",tri('<path d="M18 74L82 74L18 40Z" fill="'+K+'"/>'+t(60,58,"%10",16)));
L("s_cikis","Tehlike uyarı","Tehlikeli eğim (çıkış)","İleride dik bir yokuş var; uygun vitese geç, ağır araçlara dikkat et.",tri('<path d="M18 74L82 74L82 40Z" fill="'+K+'"/>'+t(40,58,"%10",16)));
L("s_daral_sag","Tehlike uyarı","Sağdan daralan kaplama","Yol sağ taraftan daralıyor; sol tarafa doğru güvenle yönel.",tri('<path d="M38 76V30" stroke="'+K+'" stroke-width="6"/><path d="M64 76q-2-16-6-22t-2-24" stroke="'+K+'" stroke-width="6" fill="none"/>'));
L("s_daral_sol","Tehlike uyarı","Soldan daralan kaplama","Yol sol taraftan daralıyor.",tri('<path d="M62 76V30" stroke="'+K+'" stroke-width="6"/><path d="M36 76q2-16 6-22t2-24" stroke="'+K+'" stroke-width="6" fill="none"/>'));
L("s_kaya","Tehlike uyarı","Kaya düşebilir","Yamaçtan yola kaya düşebilir; dikkatli ol, durma.",tri('<path d="M22 76L40 30l6 8 4-6v44z" fill="'+K+'"/><circle cx="58" cy="44" r="5" fill="'+K+'"/><circle cx="66" cy="58" r="6" fill="'+K+'"/><circle cx="58" cy="70" r="4" fill="'+K+'"/>'));
L("s_cakil","Tehlike uyarı","Gevşek malzemeli yol","Yolda gevşek malzeme (mıcır, çakıl) var; taş sıçrayabilir, yavaşla ve takip mesafesini artır.",tri(carAt(56,52,.62)+'<circle cx="26" cy="66" r="3" fill="'+K+'"/><circle cx="32" cy="58" r="2.5" fill="'+K+'"/><circle cx="24" cy="54" r="2" fill="'+K+'"/><circle cx="34" cy="70" r="2.5" fill="'+K+'"/>'));
L("s_bisiklet","Tehlike uyarı","Bisiklet geçebilir","Yola bisikletli çıkabilir ya da geçebilir; dikkatli ol.",tri('<g transform="translate(5,4) scale(.9)">'+bike+'</g>'));
L("s_evcil","Tehlike uyarı","Evcil hayvanlar geçebilir","Yola evcil hayvanlar çıkabilir; yavaşla, korna ile ürkütme.",tri('<g transform="translate(2,2)">'+cow+'</g>'));
L("s_ikiyon","Tehlike uyarı","İki yönlü trafik","Tek yönlü yoldan sonra iki yönlü yola giriliyor; karşıdan gelen trafiğe dikkat et.",tri('<path d="M40 76V40" stroke="'+K+'" stroke-width="6"/><path d="M32 44l8-12 8 12z" fill="'+K+'"/><path d="M60 32v36" stroke="'+K+'" stroke-width="6"/><path d="M52 64l8 12 8-12z" fill="'+K+'"/>'));
L("s_isikli","Tehlike uyarı","Işıklı işaret cihazı","İleride trafik ışığı var; hızını düşür ve ışıklara göre hareket et.",tri('<rect x="40" y="28" width="20" height="48" rx="4" fill="'+K+'"/><circle cx="50" cy="37" r="5" fill="'+R+'"/><circle cx="50" cy="52" r="5" fill="'+Y+'"/><circle cx="50" cy="67" r="5" fill="#2db34a"/>'));
L("s_kontrolsuzdemir","Tehlike uyarı","Kontrolsüz demiryolu geçidi","Bariyersiz demiryolu geçidi var; yavaşla, dur, bak, dinle; tren yoksa geç.",tri('<path d="M24 72h50v-14H58V40H40v18H24z" fill="'+K+'"/><rect x="28" y="32" width="8" height="12" fill="'+K+'"/><circle cx="34" cy="76" r="4" fill="'+K+'"/><circle cx="64" cy="76" r="4" fill="'+K+'"/>'));
L("s_ruzgar","Tehlike uyarı","Yandan rüzgâr","Yandan kuvvetli rüzgâr çıkabilir; direksiyonu sıkı tut, hızını düşür.",tri('<path d="M30 76V30" stroke="'+K+'" stroke-width="4"/><path d="M30 34l40 6v12l-40 6z" fill="'+R+'"/><path d="M42 36v20M54 38v16" stroke="#fff" stroke-width="4"/>'));
L("s_tunel","Tehlike uyarı","Tünel","İleride tünel var; kısa huzmeli farlarını yak, sollama yapma.",tri('<path d="M24 76V54a26 22 0 0 1 52 0v22H64V56a14 12 0 0 0-28 0v20z" fill="'+K+'"/>'));
L("s_tali_sag","Tehlike uyarı","Sağdan tali yol kavşağı","Ana yolda ilerliyorsun; sağdan tali yol bağlanıyor. Geçiş önceliği sendedir ama dikkatli ol.",tri('<path d="M46 76V28" stroke="'+K+'" stroke-width="10"/><path d="M50 50h20" stroke="'+K+'" stroke-width="5"/>'));
L("s_tali_sol","Tehlike uyarı","Soldan tali yol kavşağı","Ana yolda ilerliyorsun; soldan tali yol bağlanıyor.",tri('<path d="M54 76V28" stroke="'+K+'" stroke-width="10"/><path d="M50 50H30" stroke="'+K+'" stroke-width="5"/>'));
L("s_tali_iki","Tehlike uyarı","Ana yol – tali yol kavşağı","Bulunduğun ana yola her iki yandan tali yollar bağlanıyor.",tri('<path d="M50 76V28" stroke="'+K+'" stroke-width="10"/><path d="M28 52h44" stroke="'+K+'" stroke-width="5"/>'));
L("s_donel","Tehlike uyarı","Dönel kavşak","İleride dönel kavşak (ada) var; yavaşla, kavşak içindeki araçlara yol ver.",tri('<g transform="rotate(0 50 52)"><path d="M50 34a18 18 0 0 1 15.6 9" fill="none" stroke="'+K+'" stroke-width="5"/><path d="M60 38l10 8-11 4z" fill="'+K+'"/></g><g transform="rotate(120 50 52)"><path d="M50 34a18 18 0 0 1 15.6 9" fill="none" stroke="'+K+'" stroke-width="5"/><path d="M60 38l10 8-11 4z" fill="'+K+'"/></g><g transform="rotate(240 50 52)"><path d="M50 34a18 18 0 0 1 15.6 9" fill="none" stroke="'+K+'" stroke-width="5"/><path d="M60 38l10 8-11 4z" fill="'+K+'"/></g>'));
L("s_ucak","Tehlike uyarı","Alçak uçuş","Yakında havaalanı var; alçaktan uçan uçakların sesiyle irkilme.",tri('<path d="M50 28l4 14 22 10v6l-22-4-2 12 8 6v4l-10-3-10 3v-4l8-6-2-12-22 4v-6l22-10z" fill="'+K+'"/>'));
L("s_buz","Tehlike uyarı","Gizli buzlanma","Yolda gizli buzlanma olabilir; ani fren ve direksiyon hareketinden kaçın.",tri('<g stroke="'+K+'" stroke-width="5" stroke-linecap="round"><path d="M50 32v40M33 42l34 20M33 62l34-20"/></g>'));
L("s_yaya_gecebilir","Tehlike uyarı","Yaya geçebilir","Bu kesimde yayalar yola çıkabilir; dikkatli ol.",tri('<g transform="translate(0,6) scale(1)">'+ped.replace(/26/,'28')+'</g>'));
// Yasaklama / tanzim
L("s_yaya_giremez","Yasaklama","Yayaların giremeyeceği yol","Bu yola yayalar giremez.",ban('<g transform="translate(0,2)">'+ped+'</g>',1));
L("s_bisiklet_giremez","Yasaklama","Bisiklet giremez","Bu yola bisikletler giremez.",ban(bike,1));
L("s_motosiklet_giremez","Yasaklama","Motosiklet giremez","Bu yola motosikletler giremez.",ban(moto,1));
L("s_kamyon_giremez","Yasaklama","Kamyon giremez","Bu yola kamyonlar giremez.",ban(truck,1));
L("s_traktor_giremez","Yasaklama","Traktör giremez","Bu yola traktörler (lastik tekerlekli traktör) giremez.",ban(tractor(),1));
L("s_yukseklik","Yasaklama","Yüksekliği 3,5 m'den fazla olan taşıt giremez","Yükü ile birlikte yüksekliği levhada yazan değerden fazla olan taşıt giremez.",ban('<path d="M50 18l-8 10h16zM50 82l-8-10h16z" fill="'+K+'"/>'+t(50,60,"3,5m",22)));
L("s_genislik","Yasaklama","Genişliği 2,3 m'den fazla olan taşıt giremez","Genişliği levhada yazan değerden fazla olan taşıt giremez.",ban('<path d="M18 50l10-8v16zM82 50l-10-8v16z" fill="'+K+'"/>'+t(50,58,"2,3m",20)));
L("s_agirlik","Yasaklama","Ağırlığı 10 tondan fazla olan taşıt giremez","Yüklü ağırlığı levhada yazan değerden fazla olan taşıt giremez.",ban(t(50,62,"10t",32)));
L("s_uzunluk","Yasaklama","Uzunluğu 10 m'den fazla olan taşıt giremez","Uzunluğu levhada yazan değerden fazla olan taşıt giremez.",ban(truck.replace(/'+K+'/g,K).replace(/M24 46/,'M22 40')+t(50,38,"10m",16)));
L("s_kamyon_gecmek","Yasaklama","Kamyonlar için öndeki taşıtı geçmek yasaktır","Kamyonlar bu kesimde öndeki taşıtı geçemez; diğer taşıtlar için yasak yoktur.",ban('<g transform="translate(9,8) scale(.42)">'+truck.split(K).join(R)+'</g><g transform="translate(48,8) scale(.42)">'+car+'</g>'));
L("s_gecmek_sonu","Yasaklama","Öndeki taşıtı geçme yasağı sonu","Sollama yasağı burada sona erer.",endS('<g transform="translate(-8,4) scale(.55)">'+car+'</g><g transform="translate(28,4) scale(.55)">'+car+'</g>'));
L("s_hiz_sonu","Yasaklama","Azami hız sınırlaması sonu","50 km/s hız sınırlaması burada sona erer; genel hız kuralları geçerlidir.",endS(t(50,62,"50",34,"#555")));
L("s_tum_sonu","Yasaklama","Bütün yasaklamaların sonu","Daha önceki levhalarla getirilen tüm yasaklamalar burada sona erer.",endS(''));
L("s_hiz30","Yasaklama","Azami hız 30","Bu kesimde en fazla 30 km/s hızla gidilir.",ban(t(50,63,"30",34)));
L("s_hiz70","Yasaklama","Azami hız 70","Bu kesimde en fazla 70 km/s hızla gidilir.",ban(t(50,63,"70",34)));
L("s_hiz120","Yasaklama","Azami hız 120","Bu kesimde en fazla 120 km/s hızla gidilir.",ban(t(50,61,"120",28)));
L("s_takip70","Yasaklama","Takip mesafesi sınırlaması","Öndeki taşıtla aranda en az levhadaki kadar (70 m) mesafe bırakmalısın.",ban('<g transform="translate(0,-10) scale(1)">'+carAt(50,40,.55)+'</g>'+t(50,74,"70m",20)+'<path d="M30 58h40M30 54v8M70 54v8" stroke="'+K+'" stroke-width="3"/>'));
// Zorunluluk
L("s_sola_mecburi","Zorunluluk","Sola mecburi yön","Sadece sola dönülebilir.",must('<path d="M18 50L44 28V42H80V58H44V72Z" fill="#fff"/>'));
L("s_ileri_sag","Zorunluluk","İleri ve sağa mecburi yön","Sadece ileri ya da sağa gidilebilir; sola dönülmez.",must('<path d="M42 84V30h-10l12-14 12 14H46v24q0 6 6 6h14v-10l14 14-14 14V64H52q-10 0-10-10z" fill="#fff"/>'));
L("s_ileri_sol","Zorunluluk","İleri ve sola mecburi yön","Sadece ileri ya da sola gidilebilir; sağa dönülmez.",must('<path d="M58 84V30h10L56 16 44 30h10v24q0 6-6 6H34v-10L20 64l14 14V64h14q10 0 10-10z" fill="#fff"/>'));
L("s_sag_sol","Zorunluluk","Sağa veya sola mecburi yön","Sadece sağa ya da sola dönülebilir; düz gidilmez.",must('<path d="M44 84V52H30v10L16 48l14-14v10h40V34l14 14-14 14V52H56v32z" fill="#fff"/>'));
L("s_soldan","Zorunluluk","Soldan gidiniz","Engelin sol tarafından geçilir.",must('<path d="M70 30L40 60M34 44v22h22" stroke="#fff" stroke-width="10" fill="none"/>'));
L("s_bisiklet_yolu","Zorunluluk","Bisiklet yolu","Bu yolu sadece bisikletliler kullanır.",must(bike.replace(/#111/g,"#fff")));
L("s_yaya_bisiklet","Zorunluluk","Yaya ve bisiklet yolu","Bu yolu yayalar ve bisikletliler birlikte kullanır.",must('<path d="M50 16v68" stroke="#fff" stroke-width="3"/><g transform="translate(-4,10) scale(.75)">'+ped.replace(/#111/g,"#fff")+'</g><g transform="translate(40,20) scale(.55)">'+bike.replace(/#111/g,"#fff")+'</g>'));
L("s_asgari_sonu","Zorunluluk","Asgari hız sınırlaması sonu","Asgari (en düşük) hız zorunluluğu burada sona erer.",sv("0 0 100 100",'<circle cx="50" cy="50" r="46" fill="'+B+'"/>'+t(50,64,"30",36,"#fff")+'<path d="M22 78L78 22" stroke="'+R+'" stroke-width="8"/>'));
L("s_sagdan_veya_soldan","Zorunluluk","Sağdan veya soldan gidiniz","Engelin sağından veya solundan geçilebilir.",must('<path d="M50 28L30 62M50 28L70 62" stroke="#fff" stroke-width="9" fill="none"/><path d="M22 54l6 16 12-10zM78 54l-6 16-12-10z" fill="#fff"/>'));
// Bilgi
L("s_anayol_sonu","Öncelik","Ana yol sonu","Bulunduğun yolun ana yol özelliği sona erer; kavşaklarda geçiş önceliğin kalmaz.",sv("0 0 100 100",'<path d="M50 4L96 50 50 96 4 50Z" fill="#fff" stroke="#999" stroke-width="2"/><path d="M50 18L82 50 50 82 18 50Z" fill="'+Y+'"/><path d="M24 76L76 24" stroke="'+K+'" stroke-width="6"/>'));
L("s_karsi_oncelik","Öncelik","Karşıdan gelen araçlara göre öncelikli yol","Dar yol kesiminde geçiş önceliği sendedir; karşıdan gelen sana yol verir.",info('<path d="M38 30v40" stroke="'+R+'" stroke-width="6"/><path d="M31 66l7 12 7-12z" fill="'+R+'"/><path d="M62 70V30" stroke="#fff" stroke-width="6"/><path d="M55 34l7-12 7 12z" fill="#fff"/>'));
L("s_yerlesim","Bilgi","Yerleşim yeri başlangıcı","Yerleşim yeri başlıyor; şehir içi hız sınırları ve kurallar geçerli.",sv("0 0 140 80",'<rect x="3" y="3" width="134" height="74" rx="8" fill="#fff" stroke="'+K+'" stroke-width="4"/>'+'<text x="70" y="50" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26" fill="'+K+'">SİİRT</text>'));
L("s_yerlesim_sonu","Bilgi","Yerleşim yeri sonu","Yerleşim yeri bitiyor; yerleşim yeri dışı kuralları ve hız sınırları geçerli.",sv("0 0 140 80",'<rect x="3" y="3" width="134" height="74" rx="8" fill="#fff" stroke="'+K+'" stroke-width="4"/>'+'<text x="70" y="50" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26" fill="'+K+'">SİİRT</text><path d="M12 70L128 10" stroke="'+R+'" stroke-width="7"/>'));
L("s_otoyol_sonu","Bilgi","Otoyol sonu","Otoyol burada sona erer.",info('<path d="M20 82L42 22M80 82L58 22M50 30v8M50 48v8M50 66v10" stroke="#fff" stroke-width="7" fill="none"/><path d="M14 86L86 14" stroke="'+R+'" stroke-width="8"/>',G));
L("s_otobus","Bilgi","Otobüs durağı","Otobüs durağı; durak alanında duraklama ve park etmek yasaktır.",info('<rect x="24" y="24" width="52" height="40" rx="6" fill="#fff"/><rect x="30" y="30" width="40" height="16" fill="'+B+'"/><circle cx="34" cy="68" r="6" fill="#fff"/><circle cx="66" cy="68" r="6" fill="#fff"/>'));
L("s_taksi","Bilgi","Taksi durağı","Taksi durağı; başka taşıtlar duraklayamaz ve park edemez.",info(t(50,62,"TAKSİ",22,"#fff")));
L("s_tramvay","Bilgi","Tramvay durağı","Tramvay durağı; yolculara ve tramvaya dikkat et.",info('<path d="M38 18h24M50 18v10" stroke="#fff" stroke-width="4"/><rect x="30" y="28" width="40" height="44" rx="6" fill="#fff"/><rect x="36" y="34" width="28" height="14" fill="'+B+'"/><path d="M36 78l6-6M64 78l-6-6" stroke="#fff" stroke-width="4"/>'));
L("s_telefon","Bilgi","Telefon","Yakında telefon bulunan yer var.",info('<rect x="20" y="20" width="60" height="60" rx="6" fill="#fff"/><path d="M36 34q-6 6 2 18t20 16q6 2 8-4l-8-6-4 4q-8-4-12-12l4-4-6-8z" fill="'+K+'"/>'));
L("s_lokanta","Bilgi","Lokanta","İleride lokanta (yemek yeri) var.",info('<rect x="20" y="20" width="60" height="60" rx="6" fill="#fff"/><path d="M38 28v44M32 28v12q0 6 6 6t6-6V28M60 28q-8 6-8 20h8v24" stroke="'+K+'" stroke-width="4" fill="none"/>'));
L("s_tamir","Bilgi","Tamirhane","İleride araç tamirhanesi var.",info('<rect x="20" y="20" width="60" height="60" rx="6" fill="#fff"/><path d="M36 64l20-20M60 30a10 10 0 1 0 8 14l-8-2-2-8z" stroke="'+K+'" stroke-width="7" fill="none" stroke-linecap="round"/>'));
L("s_danisma","Bilgi","Danışma (turizm bilgi)","Danışma ve turizm bilgi noktası.",info('<rect x="20" y="20" width="60" height="60" rx="6" fill="#fff"/>'+t(50,70,"i",44,B)));
L("s_engelli_park","Bilgi","Engelli araçları için park yeri","Bu park yeri yalnızca engelli sürücülerin araçları içindir.",info(t(36,70,"P",48,"#fff")+'<circle cx="70" cy="34" r="4" fill="#fff"/><path d="M70 40v14h10l4 12M70 48h10M78 60a10 10 0 1 1-12-10" stroke="#fff" stroke-width="3" fill="none"/>'));
L("s_polis","Bilgi","Polis","Yakında polis (trafik) birimi var.",info('<rect x="20" y="20" width="60" height="60" rx="6" fill="#fff"/>'+t(50,58,"POLİS",16,B)));
window.EC.signs=(window.EC.signs||[]).concat(S.map(function(s){return{g:s.g,n:s.n,d:s.d,svg:s.svg};}));
// mevcut 41 levhayı da anahtarla erişilebilir yap
(window.EC.signs||[]).forEach(function(s,i){EV["sg"+i]=s.svg;});

/* ---------------- GÖSTERGE PANELİ IŞIKLARI ---------------- */
function lamp(c,b){return sv("0 0 120 120",'<rect x="4" y="4" width="112" height="112" rx="18" fill="#15181c"/><g fill="'+c+'" stroke="'+c+'">'+b+'</g>');}
var DL=[
["d_yag","Motor yağ basıncı uyarı lambası",R,'<path d="M24 62h50l12-8 22-4-20 18-8 14H30z" stroke="none"/><path d="M48 62v-8h12v8M44 54h20" stroke-width="5" fill="none"/><path d="M24 62l-10-6" stroke-width="6"/><path d="M104 74q5 9 0 12q-5-3 0-12z" stroke="none"/>'],
["d_aku","Akü şarj uyarı lambası",R,'<rect x="20" y="40" width="80" height="50" rx="4" fill="none" stroke-width="7"/><rect x="30" y="30" width="14" height="10" stroke="none"/><rect x="76" y="30" width="14" height="10" stroke="none"/><path d="M34 64h16M42 56v16M70 64h16" stroke-width="6"/>'],
["d_motor","Motor arıza (kontrol) lambası",O,'<path d="M24 46h12v-8h22v8h14l8 10h10v-8h8v34h-8v-8h-8v14H42l-8-10h-10z" stroke="none"/><path d="M16 56v20" stroke-width="6"/>'],
["d_hararet","Motor hararet (soğutma suyu sıcaklığı) uyarı lambası",R,'<path d="M60 20v52" stroke-width="10"/><circle cx="60" cy="80" r="12" stroke="none"/><path d="M66 32h14M66 46h14M66 60h14" stroke-width="5"/><path d="M26 98q8-8 17 0t17 0 17 0 17 0" fill="none" stroke-width="5"/>'],
["d_fren","Fren sistemi / el freni uyarı lambası",R,'<circle cx="60" cy="60" r="28" fill="none" stroke-width="7"/><path d="M26 34a40 40 0 0 0 0 52M94 34a40 40 0 0 1 0 52" fill="none" stroke-width="6"/><path d="M60 44v20" stroke-width="8"/><circle cx="60" cy="75" r="5" stroke="none"/>'],
["d_abs","ABS uyarı lambası",O,'<circle cx="60" cy="60" r="28" fill="none" stroke-width="6"/><path d="M26 34a40 40 0 0 0 0 52M94 34a40 40 0 0 1 0 52" fill="none" stroke-width="6"/><text x="60" y="70" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26" stroke="none">ABS</text>'],
["d_airbag","Hava yastığı uyarı lambası",R,'<circle cx="44" cy="30" r="9" stroke="none"/><path d="M44 42l-6 30h28l6 20M40 54l18 8" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="82" cy="54" r="16" stroke="none"/>'],
["d_kemer","Emniyet kemeri uyarı lambası",R,'<circle cx="54" cy="28" r="10" stroke="none"/><path d="M50 42l-8 40h30l6 18M44 60h24" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M70 38L40 80" stroke-width="5"/>'],
["d_yakit","Yakıt az (rezerv) uyarı lambası",O,'<rect x="30" y="28" width="38" height="64" rx="4" stroke="none"/><rect x="36" y="34" width="26" height="16" fill="#15181c" stroke="none"/><path d="M68 44h10v32a6 6 0 0 0 12 0V44l-8-10" stroke-width="5" fill="none"/>'],
["d_kizdirma","Kızdırma bujisi (ön ısıtma) lambası",O,'<path d="M30 40q0-10 10-10M30 80q0 10 10 10M90 40q0-10-10-10M90 80q0 10-10 10" stroke-width="0"/><path d="M28 60c0-30 64-30 64 0s-64 30-64 0" fill="none" stroke-width="0"/><path d="M34 40h52M34 80h52" stroke-width="0"/><path d="M36 46q6-8 12 0t12 0 12 0 12 0M36 60q6-8 12 0t12 0 12 0 12 0M36 74q6-8 12 0t12 0 12 0 12 0" fill="none" stroke-width="6"/><path d="M24 38v44M96 38v44" stroke-width="6"/>'],
["d_esp","ESP (elektronik denge programı) lambası",O,'<path d="M30 62l8-18h44l8 18v14H30z" stroke="none"/><circle cx="42" cy="80" r="7" stroke="none"/><circle cx="78" cy="80" r="7" stroke="none"/><path d="M30 96q10-8 20 0M58 96q10-8 20 0" fill="none" stroke-width="5"/>'],
["d_lastik","Lastik basıncı uyarı lambası",O,'<path d="M30 40q-8 26 2 46h56q10-20 2-46" fill="none" stroke-width="7"/><path d="M60 46v24" stroke-width="8"/><circle cx="60" cy="80" r="5" stroke="none"/><path d="M28 96h64" stroke-width="5" stroke-dasharray="8 6"/>'],
["d_uzunfar","Uzun hüzmeli far (uzun far) gösterge lambası","#2f7dff",'<path d="M64 30q26 0 26 30t-26 30z" stroke="none"/><path d="M20 36h36M20 52h36M20 68h36M20 84h36" stroke-width="7"/>'],
["d_kisafar","Kısa hüzmeli far (kısa far) gösterge lambası","#2db34a",'<path d="M64 30q26 0 26 30t-26 30z" stroke="none"/><path d="M54 36l-30 10M54 52l-30 10M54 68l-30 10M54 84l-30 10" stroke-width="7"/>'],
["d_onsis","Ön sis farı gösterge lambası","#2db34a",'<path d="M64 30q26 0 26 30t-26 30z" stroke="none"/><path d="M54 40l-30 8M54 60l-30 8M54 80l-30 8" stroke-width="6"/><path d="M40 28q-6 8 0 16t0 16 0 16 0 16" stroke-width="5" fill="none"/>'],
["d_arkasis","Arka sis lambası gösterge lambası",O,'<path d="M56 30q-26 0-26 30t26 30z" stroke="none"/><path d="M66 36h30M66 60h30M66 84h30" stroke-width="7"/><path d="M80 28q-6 8 0 16t0 16 0 16 0 16" stroke-width="5" fill="none"/>'],
["d_sinyal","Sinyal (dönüş) gösterge lambası","#2db34a",'<path d="M14 60l26-24v14h14v20H40v14z" stroke="none"/><path d="M106 60L80 36v14H66v20h14v14z" stroke="none"/>'],
["d_direksiyon","Elektrikli direksiyon (EPS) arıza lambası",O,'<circle cx="60" cy="58" r="26" fill="none" stroke-width="7"/><path d="M36 58h48M60 58v26" stroke-width="7"/><path d="M84 88l8 10M92 88l-8 10" stroke-width="0"/><text x="98" y="104" text-anchor="middle" font-family="Arial" font-weight="700" font-size="26" stroke="none">!</text>'],
["d_servis","Servis / bakım zamanı gösterge lambası",O,'<path d="M38 82l30-30M74 26a14 14 0 1 0 12 20l-12-2-2-12z" stroke-width="10" fill="none" stroke-linecap="round"/>']
];
DL.forEach(function(d){EV[d[0]]=lamp(d[2],d[3]);});
window.EC.lamps=DL.map(function(d){return{key:d[0],n:d[1]};});

/* ---------------- KAVŞAK / YOL SAHNELERİ (320x200) ---------------- */
var GR="#7fb069",AS="#55585c",LN="#fff";
function sc(b){return sv("0 0 320 200",'<rect width="320" height="200" fill="'+GR+'"/>'+b);}
function rdH(y){return'<rect x="0" y="'+(y-26)+'" width="320" height="52" fill="'+AS+'"/><path d="M0 '+y+'H320" stroke="'+LN+'" stroke-width="2" stroke-dasharray="12 10"/>';}
function rdV(x){return'<rect x="'+(x-26)+'" y="0" width="52" height="200" fill="'+AS+'"/><path d="M'+x+' 0V200" stroke="'+LN+'" stroke-width="2" stroke-dasharray="12 10"/>';}
function box(){return'<rect x="134" y="74" width="52" height="52" fill="'+AS+'"/>';}
// araç: x,y merkez, yön açısı (0=yukarı), renk, etiket
function veh(x,y,a,c,lab,kind){var body=kind==="amb"?'<rect x="-10" y="-18" width="20" height="36" rx="4" fill="#fff" stroke="#999"/><path d="M-5 0h10M0 -5v10" stroke="'+R+'" stroke-width="3"/><rect x="-7" y="-16" width="6" height="4" fill="#2f7dff"/><rect x="1" y="-16" width="6" height="4" fill="'+R+'"/>':kind==="bus"?'<rect x="-11" y="-26" width="22" height="52" rx="4" fill="'+c+'"/><rect x="-8" y="-22" width="16" height="7" fill="#cde"/>':'<rect x="-9" y="-16" width="18" height="32" rx="5" fill="'+c+'"/><rect x="-7" y="-11" width="14" height="7" rx="2" fill="#cde"/>';
 return'<g transform="translate('+x+','+y+') rotate('+a+')">'+body+'</g>'+(lab?'<g><circle cx="'+(x+16)+'" cy="'+(y-16)+'" r="10" fill="#fff" stroke="#222" stroke-width="1.5"/><text x="'+(x+16)+'" y="'+(y-12)+'" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#222">'+lab+'</text></g>':'');}
function arr(d){return'<path d="'+d+'" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah)"/>';}
var DEF='<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10z" fill="#fff"/></marker></defs>';
function mini(key,x,y,s){var g=EV[key];if(!g)return'';var inner=g.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');var vb=(g.match(/viewBox="([^"]+)"/)||[])[1]||"0 0 100 100";var w=+vb.split(" ")[2];return'<g transform="translate('+x+','+y+') scale('+(s/w)+')">'+inner+'</g>';}
function light(x,y,col){return'<rect x="'+x+'" y="'+y+'" width="14" height="36" rx="3" fill="#111"/><circle cx="'+(x+7)+'" cy="'+(y+7)+'" r="4.5" fill="'+(col==="r"?R:"#400")+'"/><circle cx="'+(x+7)+'" cy="'+(y+18)+'" r="4.5" fill="'+(col==="y"?Y:"#430")+'"/><circle cx="'+(x+7)+'" cy="'+(y+29)+'" r="4.5" fill="'+(col==="g"?"#2db34a":"#031")+'"/>';}
// Kenar konumları (sağdan trafik): alttan gelen kuzeye x=173 ; üstten gelen güneye x=147 ; soldan gelen doğuya y=113 ; sağdan gelen batıya y=87
var POS={S:[173,170,0],N:[147,30,180],W:[30,113,90],E:[290,87,270]};
var SC={};
function scene(key,b){EV[key]=sc(DEF+b);}
function cross4(){return rdH(100)+rdV(160)+box();}
function crossT(){return rdH(100)+'<rect x="134" y="100" width="52" height="100" fill="'+AS+'"/><path d="M160 126V200" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/>';}
window.EVscene={sc:sc,DEF:DEF,cross4:cross4,crossT:crossT,veh:veh,arr:arr,mini:mini,light:light,POS:POS,rdH:rdH,rdV:rdV,box:box};

/* ---------------- İLK YARDIM ÇİZİMLERİ (320x200) ---------------- */
var SK="#e0b48a",CL="#2f6fb5",CL2="#c0392b";
function fa(b){return sv("0 0 320 200",'<rect width="320" height="200" fill="#eef3f0"/><rect y="168" width="320" height="32" fill="#cfd8d3"/>'+b);}
function head(x,y,r){return'<circle cx="'+x+'" cy="'+y+'" r="'+(r||12)+'" fill="'+SK+'"/>';}
function limb(d,c,w){return'<path d="'+d+'" stroke="'+(c||CL)+'" stroke-width="'+(w||12)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';}
EV.f_koma=fa(head(84,148)+limb("M98 152H190",CL,18)+limb("M190 154L238 160L262 166",CL,11)+limb("M190 150L222 128L246 150",CL,11)+limb("M110 146L120 120L138 126",SK,8)+limb("M112 160L100 168",SK,8));
EV.f_sok=fa(head(60,150)+limb("M74 152H170",CL,18)+limb("M170 152L230 120L262 118",CL,11)+'<rect x="228" y="122" width="44" height="46" fill="#8a6b4f"/>'+limb("M96 150L110 166",SK,7)+'<path d="M196 104v-30M186 84l10-12 10 12" stroke="'+CL2+'" stroke-width="3" fill="none"/>');
EV.f_yarioturur=fa('<path d="M70 168L120 90h30" stroke="#8a6b4f" stroke-width="10" fill="none"/>'+head(140,64)+limb("M146 78L176 140",CL,18)+limb("M176 140L230 146L240 166",CL,11)+limb("M152 92L172 120L196 124",SK,8));
EV.f_kalpmasaji=fa(head(60,152)+limb("M74 154H232",CL,18)+limb("M232 154H282",CL,11)+head(140,52,11)+limb("M140 64L132 118",CL2,16)+limb("M132 118L170 130L178 166",CL2,12)+limb("M138 74L140 142M144 74L146 142",SK,7)+'<rect x="130" y="140" width="24" height="8" rx="3" fill="'+SK+'"/>');
EV.f_heimlich=fa(head(150,44)+limb("M150 58L148 130",CL,20)+limb("M148 130L138 168M150 130L160 168",CL,10)+head(186,48)+limb("M184 62L180 132",CL2,18)+limb("M180 132L176 168M182 132L196 168",CL2,10)+limb("M178 84L156 104L172 108",SK,7)+'<path d="M160 100l-12 -8" stroke="#222" stroke-width="0"/>');
EV.f_rautek=fa('<rect x="190" y="70" width="110" height="98" rx="10" fill="#9aa4ad"/><rect x="200" y="80" width="40" height="40" fill="#cde"/>'+head(120,64)+limb("M122 78L116 140L104 168M118 140L132 168",CL2,12)+head(170,92,11)+limb("M172 104L186 150L210 156",CL,16)+limb("M126 90L162 116L170 110",SK,7));
EV.f_burun=fa('<path d="M110 168V110h50" stroke="#8a6b4f" stroke-width="8" fill="none"/>'+head(176,74)+limb("M166 86L150 128",CL,18)+limb("M150 128L196 132L200 166",CL,11)+limb("M170 96L182 80",SK,7)+'<path d="M186 84q2 6 0 10" stroke="'+CL2+'" stroke-width="3" fill="none"/>');
EV.f_turnike=fa('<path d="M40 110H250" stroke="'+SK+'" stroke-width="34" stroke-linecap="round"/><rect x="104" y="88" width="16" height="44" rx="3" fill="#333"/><circle cx="188" cy="108" r="8" fill="'+CL2+'"/><path d="M188 120q-2 12 0 20" stroke="'+CL2+'" stroke-width="4"/>');
EV.f_sabitleme=fa(head(70,150)+limb("M84 152H210",CL,18)+limb("M210 152H270",CL,11)+'<rect x="44" y="128" width="16" height="44" rx="4" fill="#f4c20d"/><rect x="80" y="128" width="16" height="44" rx="4" fill="#f4c20d"/>');
EV.f_atel=fa('<path d="M40 110H270" stroke="'+SK+'" stroke-width="30" stroke-linecap="round"/><rect x="60" y="84" width="190" height="10" fill="#c49a5a"/><rect x="60" y="126" width="190" height="10" fill="#c49a5a"/><g fill="#fff" stroke="#999"><rect x="80" y="82" width="12" height="56"/><rect x="216" y="82" width="12" height="56"/></g><path d="M150 100l10 20" stroke="'+CL2+'" stroke-width="3"/>');
EV.f_kanama_bas=fa('<path d="M40 120H270" stroke="'+SK+'" stroke-width="34" stroke-linecap="round"/><rect x="140" y="96" width="50" height="28" rx="4" fill="#fff" stroke="#bbb"/><path d="M150 80l14 14M176 80l-12 14" stroke="#222" stroke-width="0"/>'+limb("M120 40L156 96",SK,10)+limb("M200 40L176 96",SK,10)+'');


function mk(x,y,l){return'<circle cx="'+x+'" cy="'+y+'" r="11" fill="#fff" stroke="#222" stroke-width="2"/><text x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" font-family="Arial" font-weight="700" font-size="13" fill="#222">'+l+'</text>';}
EV.f_turnike_abcd=fa('<path d="M30 110H290" stroke="'+SK+'" stroke-width="34" stroke-linecap="round"/><circle cx="200" cy="108" r="8" fill="'+CL2+'"/><path d="M200 120q-2 12 0 20" stroke="'+CL2+'" stroke-width="4"/><text x="20" y="60" font-family="Arial" font-size="12" font-weight="700" fill="#222">omuz</text><text x="262" y="60" font-family="Arial" font-size="12" font-weight="700" fill="#222">el</text><path d="M120 150v-20M164 150v-20M200 80v12M236 150v-20" stroke="#222" stroke-width="1.5"/>'+mk(120,160,"A")+mk(164,160,"B")+mk(200,68,"C")+mk(236,160,"D"));
EV.f_kalp_abcd=fa('<ellipse cx="160" cy="104" rx="64" ry="70" fill="'+CL+'"/><circle cx="160" cy="26" r="20" fill="'+SK+'"/><path d="M160 44v118" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><path d="M120 150h80" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>'+mk(160,62,"A")+mk(160,104,"B")+mk(160,150,"C")+mk(206,104,"D"));
EV.f_heimlich_abcd=fa('<ellipse cx="160" cy="104" rx="60" ry="74" fill="'+CL2+'"/><circle cx="160" cy="22" r="18" fill="'+SK+'"/><circle cx="160" cy="138" r="3" fill="#222"/><text x="232" y="142" font-family="Arial" font-size="12" font-weight="700" fill="#222">göbek</text><path d="M228 138H166" stroke="#222" stroke-width="1"/>'+mk(160,58,"A")+mk(160,110,"B")+mk(160,162,"C")+mk(118,96,"D"));

/* ---------------- TRAFİK POLİSİ ---------------- */
function cop(b,lab){return sv("0 0 320 200",'<rect width="320" height="200" fill="'+AS+'"/><path d="M0 100H320M160 0V200" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/>'+b+(lab||''));}
var CP="#1c2f5a";
EV.p_yan=cop('<g transform="translate(160,100)"><circle r="12" cy="-50" fill="'+SK+'"/><rect x="-11" y="-64" width="22" height="7" fill="#fff"/><path d="M0 -38V20M-48 -26H48" stroke="'+CP+'" stroke-width="14" stroke-linecap="round"/><path d="M0 20l-10 40M0 20l10 40" stroke="'+CP+'" stroke-width="12" stroke-linecap="round"/><rect x="-14" y="-38" width="28" height="10" fill="#f4c20d" opacity=".9"/></g><text x="10" y="20" font-family="Arial" font-size="13" font-weight="700" fill="#fff">Görevli önden görünüyor, kollar yana açık</text>');
EV.p_yukari=cop('<g transform="translate(160,108)"><circle r="12" cy="-50" fill="'+SK+'"/><rect x="-11" y="-64" width="22" height="7" fill="#fff"/><path d="M0 -38V20M8 -30V-84" stroke="'+CP+'" stroke-width="14" stroke-linecap="round"/><path d="M-8 -30l-10 34" stroke="'+CP+'" stroke-width="12" stroke-linecap="round"/><path d="M0 20l-10 40M0 20l10 40" stroke="'+CP+'" stroke-width="12" stroke-linecap="round"/></g><text x="10" y="20" font-family="Arial" font-size="13" font-weight="700" fill="#fff">Görevli kolunu dikey olarak yukarı kaldırmış</text>');

/* ---------------- YOL ÇİZGİLERİ (320x200, kuşbakışı) ---------------- */
function lane(center,extra){return sv("0 0 320 200",'<rect width="320" height="200" fill="'+GR+'"/><rect x="0" y="40" width="320" height="120" fill="'+AS+'"/><path d="M0 44H320M0 156H320" stroke="#fff" stroke-width="3"/>'+center+(extra||'')+'<g transform="translate(70,128) rotate(90)"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="#2db34a"/><rect x="-7" y="-11" width="14" height="7" rx="2" fill="#cde"/></g>');}
EV.l_kesik=lane('<path d="M0 100H320" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>');
EV.l_duz=lane('<path d="M0 100H320" stroke="#fff" stroke-width="4"/>');
EV.l_cift=lane('<path d="M0 96H320M0 104H320" stroke="#fff" stroke-width="4"/>');
EV.l_kesik_duz_bizde_kesik=lane('<path d="M0 104H320" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/><path d="M0 96H320" stroke="#fff" stroke-width="4"/>');
EV.l_kesik_duz_bizde_duz=lane('<path d="M0 104H320" stroke="#fff" stroke-width="4"/><path d="M0 96H320" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>');
EV.l_uyari=lane('<path d="M0 100H320" stroke="#fff" stroke-width="4" stroke-dasharray="40 10"/>');
EV.l_yaya=sv("0 0 320 200",'<rect width="320" height="200" fill="'+GR+'"/><rect x="0" y="40" width="320" height="120" fill="'+AS+'"/><g fill="#fff">'+[0,1,2,3,4,5,6].map(function(i){return'<rect x="180" y="'+(46+i*16)+'" width="56" height="9"/>';}).join("")+'</g><path d="M166 104V156" stroke="#fff" stroke-width="5"/><g transform="translate(110,128) rotate(90)"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="#2db34a"/><rect x="-7" y="-11" width="14" height="7" rx="2" fill="#cde"/></g><circle cx="258" cy="56" r="6" fill="'+SK+'"/><path d="M258 62v16M258 78l-6 12M258 78l6 12" stroke="#222" stroke-width="4"/>');
EV.l_serit_ok=sv("0 0 320 200",'<rect width="320" height="200" fill="'+AS+'"/><path d="M106 84V200M213 84V200" stroke="#fff" stroke-width="4" stroke-dasharray="18 12"/><path d="M0 0V200M320 0V200" stroke="#fff" stroke-width="6"/><path d="M0 84H320" stroke="#fff" stroke-width="6"/><g fill="#fff"><path d="M59 176v-40q0-10-10-10h-6v10l-16-16 16-16v10h6q20 0 20 22v40z"/><path d="M152 176v-50h-12l20-24 20 24h-12v50z"/><path d="M261 176v-40q0-22 20-22h6v-10l16 16-16 16v-10h-6q-10 0-10 10v40z"/></g><text x="53" y="40" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#fff">1</text><text x="160" y="40" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#fff">2</text><text x="266" y="40" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#fff">3</text>');
EV.l_zigzag=sv("0 0 320 200",'<rect width="320" height="200" fill="'+GR+'"/><rect x="0" y="40" width="320" height="120" fill="'+AS+'"/><path d="M0 100H320" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/><path d="M40 150 L60 140 L80 150 L100 140 L120 150 L140 140 L160 150 L180 140 L200 150 L220 140 L240 150" stroke="'+Y+'" stroke-width="4" fill="none"/><rect x="226" y="140" width="40" height="18" fill="'+Y+'" opacity=".4"/><text x="246" y="176" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="#222">DURAK</text>');
EV.l_durma_cizgisi=sv("0 0 320 200",'<rect width="320" height="200" fill="'+GR+'"/><rect x="134" y="0" width="52" height="200" fill="'+AS+'"/><rect x="0" y="74" width="320" height="52" fill="'+AS+'"/><path d="M160 126V200" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/><path d="M160 136H186" stroke="#fff" stroke-width="6"/>'+mini("sg12",196,138,34)+'<g transform="translate(173,166)"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="#2db34a"/><rect x="-7" y="-11" width="14" height="7" rx="2" fill="#cde"/></g>');
})();
