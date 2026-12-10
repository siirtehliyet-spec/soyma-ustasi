// Türkçe arayüz katmanı: cihaz dili Türkçe ise görünen İngilizce metinleri çevirir.
(function(){
if(!/^tr/i.test(navigator.language||''))return;
document.documentElement.lang='tr';
// Uzun ifadeler önce gelir (alt dize değişimi). Kısa tek kelimeler yalnızca tam eşleşmede değişir.
var P=[
['Saltwater fish like clownfish, tangs, rays and jellies live in the Coral Reef tank. ','Palyaço balığı, cerrah balıkları, vatozlar ve denizanaları gibi tuzlu su canlıları Mercan Resifi akvaryumunda yaşar. '],
['Babies grow in real time — feeding them makes them grow faster. Adults sell for the most.','Yavrular gerçek zamanlı büyür — beslemek büyümeyi hızlandırır. En çok para yetişkinlerden kazanılır.'],
['Two adults of the same species lay an egg. Babies can inherit better stars from their parents.','Aynı türden iki yetişkin yumurta bırakır. Yavrular ebeveynlerinden daha yüksek yıldız alabilir.'],
['Tip: tap any decoration in the tank to move, rotate or sell it.','İpucu: Taşımak, çevirmek ya da satmak için akvaryumdaki bir dekora dokun.'],
['Wallpapers you buy can be used in every tank.','Aldığın duvar kağıtları tüm akvaryumlarda kullanılabilir.'],
['Each tank has its own fish, decor and wallpaper.','Her akvaryumun kendi balıkları, dekoru ve duvar kağıdı vardır.'],
['Every new species you discover gives you a pearl.','Keşfettiğin her yeni tür sana bir inci kazandırır.'],
['Your grown-up fish kept earning while you were away.','Sen yokken büyük balıkların para kazanmaya devam etti.'],
['Your tank is clean, warm and ready.','Akvaryumun temiz, sıcak ve hazır.'],
['Buy your first fish to bring it to life.','Canlansın diye ilk balığını satın al.'],
['Welcome to Reef Keeper!','Reef Keeper\'a hoş geldin!'],
['Buy your first fish','İlk balığını al'],
['Rotate your phone to landscape','Telefonunu yatay çevir'],
['Sparkling clean! +25 🪙 Your fish are happier ✨','Pırıl pırıl! +25 🪙 Balıkların daha mutlu ✨'],
['The glass is already sparkling clean ✨','Cam zaten pırıl pırıl ✨'],
['Swipe across the glass to clean it 🧽','Temizlemek için parmağını camda gezdir 🧽'],
['An egg was laid! It hatches in 90 seconds 🥚','Bir yumurta bırakıldı! 90 saniyede çatlayacak 🥚'],
['New species in your collection! +1 pearl 📖','Koleksiyonunda yeni tür! +1 inci 📖'],
['Task complete! Claim your reward 📋','Görev tamam! Ödülünü al 📋'],
['New wallpaper unlocked! 🖼️','Yeni duvar kağıdı açıldı! 🖼️'],
['Drag it where you like, then tap ✓','İstediğin yere sürükle, sonra ✓ simgesine dokun'],
['Come back tomorrow for another gift','Yeni hediye için yarın tekrar gel'],
['Buy or breed this fish to discover it.','Keşfetmek için bu balığı satın al ya da üret.'],
['Your tank is full! 🐠','Akvaryumun dolu! 🐠'],
['Not enough coins 🪙','Yeterli altının yok 🪙'],
['Not enough pearls','Yeterli incin yok'],
['loved that snack!','bu atıştırmalığa bayıldı!'],
['Tap to feed 🍤','Beslemek için dokun 🍤'],
['Say hi to','Merhaba de:'],
['An egg hatched!','Bir yumurta çatladı!'],
['Level up! You are now level','Seviye atladın! Yeni seviye:'],
['Looks great! ✨ Beauty','Harika görünüyor! ✨ Güzellik'],
['Feed your fish 5 times','Balıklarını 5 kez besle'],
['Buy a decoration','Bir dekor satın al'],
['Clean the glass','Camı temizle'],
['Breed a pair','Bir çift üret'],
['Sell a fish','Bir balık sat'],
['New tasks every day.','Her gün yeni görevler.'],
["Today's tasks",'Bugünün görevleri'],
['Ready to open!','Açılmaya hazır!'],
['Daily gift','Günlük hediye'],
['Tap again to sell','Satmak için tekrar dokun'],
['needs 2 adults','2 yetişkin gerekli'],
['✓ You are here','✓ Buradasın'],
['✓ Opened','✓ Açıldı'],
['Hatch now · 1','Hemen çıkar · 1'],
['Claim +100','Al +100'],
['Open · +150','Aç · +150'],
['Welcome home,','Yeni evine hoş geldin,'],
['Welcome back!','Tekrar hoş geldin!'],
['Unlocks at level','Açılma seviyesi:'],
['Reach level','Şu seviyeye ulaş:'],
['to open','açmak için'],
['New tank:','Yeni akvaryum:'],
['adult in ~','yetişkinliğe ~'],
['hatches in','çatlamasına'],
['grows in','büyüme'],
['adults','yetişkin'],
['adult','yetişkin'],
['species','tür'],
['🐟 Fish Shop','🐟 Balık Dükkanı'],
['🐠 My Tanks','🐠 Akvaryumlarım'],
['📖 Collection','📖 Koleksiyon'],
['🖼️ Wallpaper','🖼️ Duvar Kağıdı'],
['🥚 Breeding','🥚 Üretme'],
['📋 Daily','📋 Günlük'],
['🪸 Decor','🪸 Dekor'],
['🌊 Saltwater','🌊 Tuzlu su'],
['💧 Freshwater','💧 Tatlı su'],
['🎟️ Income / day','🎟️ Gelir / gün'],
['💰 Sell','💰 Sat'],
['⟳ Rotate','⟳ Çevir'],
['Visit →','Git →'],
['Home Tank','Ev Akvaryumu'],
['Coral Reef','Mercan Resifi'],
['Tank ','Akvaryum '],
['Sold','Satıldı:'],['Sell +','Sat +'],
// balıklar
['Spotted Eagle Ray','Benekli Kartal Vatozu'],['Powder Blue Tang','Toz Mavisi Cerrah'],['Moon Jellyfish','Ay Denizanası'],['Crystal Jelly','Kristal Denizanası'],
['Cownose Ray','İnek Burunlu Vatoz'],['Fancy Guppy','Süslü Lepistes'],['Wild Guppy','Yabani Lepistes'],['Neon Tetra','Neon Tetra'],['Yellow Tang','Sarı Cerrah'],
['Blue Tang','Mavi Cerrah'],['Clownfish','Palyaço Balığı'],['Goldfish','Japon Balığı'],['Angelfish','Melek Balığı'],['Seahorse','Denizatı'],
// dekor ve duvar kağıtları
['Big Boulder','Büyük Kaya'],['Brain Coral','Beyin Mercanı'],['Golden Tubes','Altın Tüpler'],['Kelp Forest','Yosun Ormanı'],['Old Diver','Eski Dalgıç'],
['Pebble Rock','Çakıl Kaya'],['Purple Sea Fan','Mor Deniz Yelpazesi'],['Red Sea Fan','Kırmızı Deniz Yelpazesi'],['Ruby Ludwigia','Yakut Ludwigia'],
['Sand Castle','Kum Kalesi'],['Sea Grass','Deniz Çayırı'],['Sunken City','Batık Şehir'],['Sunken Ship','Batık Gemi'],['Tall Kelp','Uzun Yosun'],
['Treasure Chest','Hazine Sandığı'],['Tropical Lagoon','Tropik Lagün'],['Tube Coral','Tüp Mercan'],['Violet Coral','Mor Mercan'],['Coral Sunset','Mercan Gün Batımı'],
['Night Glow','Gece Işıltısı'],['Deep Blue','Derin Mavi'],
// bilgiler
['Goldfish can recognise their owners and live for over 10 years.','Japon balıkları sahiplerini tanıyabilir ve 10 yıldan fazla yaşayabilir.'],
['Neon tetras glow so they can find each other in dark rivers.','Neon tetralar karanlık nehirlerde birbirlerini bulabilmek için parlar.'],
['Angelfish come from the Amazon and pair up for life.','Melek balıkları Amazon\'dan gelir ve ömür boyu eş olur.'],
['Clownfish live safely inside stinging sea anemones.','Palyaço balıkları yakıcı deniz şakayıklarının içinde güvenle yaşar.'],
['Yellow tangs graze on algae and keep reefs clean.','Sarı cerrahlar yosunla beslenir ve resifleri temiz tutar.'],
['Blue tangs can change their colour to a paler shade when stressed.','Mavi cerrahlar stres altındayken rengini soldurabilir.'],
['Koi can live for more than 50 years and recognise the person who feeds them.','Koi balıkları 50 yıldan uzun yaşayabilir ve onları besleyeni tanır.'],
['Betta males build bubble nests at the water surface to protect their eggs.','Erkek beta balıkları yumurtalarını korumak için su yüzeyinde köpük yuva yapar.'],
['Fancy guppies come in hundreds of colour varieties bred by hobbyists.','Süslü lepistesler meraklıların ürettiği yüzlerce renk çeşidinde olur.'],
['Wild guppies are much plainer than fancy ones so predators notice them less.','Yabani lepistesler çok daha sadedir, böylece avcılar onları daha az fark eder.'],
['Powder blue tangs graze on algae all day and help keep reefs clean.','Toz mavisi cerrahlar gün boyu yosun yer ve resiflerin temiz kalmasına yardım eder.'],
['Seahorse fathers carry the eggs in a pouch until the babies hatch.','Erkek denizatları yavrular çıkana kadar yumurtaları bir kesede taşır.'],
['Moon jellyfish have no brain, heart or bones and are about 95% water.','Ay denizanalarının beyni, kalbi ve kemiği yoktur; yaklaşık %95\'i sudur.'],
['Crystal jellies glow green, and their glowing protein is used in medical research.','Kristal denizanaları yeşil parlar; bu parlayan protein tıbbi araştırmalarda kullanılır.'],
['Cownose rays travel in big groups and flap their fins like wings.','İnek burunlu vatozlar büyük gruplar halinde dolaşır ve yüzgeçlerini kanat gibi çırpar.'],
['Spotted eagle rays can leap right out of the water.','Benekli kartal vatozları sudan dışarı sıçrayabilir.']
];
var EX={'Feed':'Besle','Shop':'Dükkan','Breed':'Üret','Decor':'Dekor','Clean':'Temizle','Collection':'Koleksiyon','Collect':'Topla','Sell':'Sat','Rename':'Ad ver',
 'Hunger':'Açlık','Growth':'Büyüme','Beauty':'Güzellik','Item':'Eşya','Claimed':'Alındı','Incubating':'Kuluçkada','Pairs':'Çiftler','Plants':'Bitkiler','Corals':'Mercanlar',
 'Rocks':'Kayalar','Ornaments':'Süsler','Baby':'Yavru','Juvenile':'Genç','Adult':'Yetişkin','COMMON':'YAYGIN','UNCOMMON':'SEYREK','RARE':'NADİR','LEGENDARY':'EFSANEVİ',
 'Playful':'Oyuncu','Shy':'Utangaç','Greedy':'Obur','Curious':'Meraklı','Calm':'Sakin','min':'dk','Sold 🪙':'Satıldı 🪙'};
var EXW={'Baby':'Yavru','Juvenile':'Genç','Adult':'Yetişkin','Playful':'Oyuncu','Shy':'Utangaç','Greedy':'Obur','Curious':'Meraklı','Calm':'Sakin','min':'dk','little':'minik'};
P.sort(function(a,b){return b[0].length-a[0].length});
function tr(t){var s=t.trim();if(!s)return t;if(EX[s])return t.replace(s,EX[s]);var o=t;
 for(var i=0;i<P.length;i++){if(o.indexOf(P[i][0])>=0)o=o.split(P[i][0]).join(P[i][1])}
 o=o.replace(/\b(Baby|Juvenile|Adult|Playful|Shy|Greedy|Curious|Calm|min|little)\b/g,function(w){return EXW[w]||w});
 o=o.replace(/Welcome, (\d+) minik (.+?)s! 🐟/,'Hoş geldiniz, $1 minik $2! 🐟');
 return o}
var busy=false;
function walk(n){if(n.nodeType===3){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE')return;for(var c=n.firstChild;c;c=c.nextSibling)walk(c)}
function run(root){if(busy)return;busy=true;try{walk(root)}finally{busy=false}}
var mo=new MutationObserver(function(ms){if(busy)return;busy=true;try{for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')walk(m.target);else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}}finally{busy=false}});
function start(){run(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
