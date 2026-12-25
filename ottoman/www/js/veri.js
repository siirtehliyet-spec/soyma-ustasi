// Ottoman Block - veriler: dil, şekiller, diyarlar, bölümler
const N=8;
let LANG=(()=>{try{const s=localStorage.getItem('ob_lang');if(s)return s}catch(e){}return /^tr/i.test(navigator.language||'')?'tr':'en'})();
const S_={
 adventure:['Macera','Adventure'],classic:['Klasik','Classic'],cont:['Devam','Continue'],stage:['Bölüm','Stage'],best:['Rekor','Best'],score:['Skor','Score'],goal:['Hedef','Goal'],
 daily:['Günün Bulmacası','Daily Puzzle'],tasks:['Günlük','Daily'],mosaics:['Mozaik','Mosaics'],week:['Haftalık','Weekly'],settings:['Ayarlar','Settings'],music:['Müzik','Music'],sound:['Ses','Sound'],voice:['Seslendirme','Voice'],vib:['Titreşim','Vibration'],lang:['Dil','Language'],
 home:['Ana Sayfa','Home'],map:['Harita','Map'],next:['Sonraki Bölüm','Next Stage'],retry:['Tekrar Dene','Try Again'],again:['Tekrar Oyna','Play Again'],resume:['Oyuna Dön','Resume'],restart:['Baştan Başla','Restart'],
 watchB:['İzle · bu 3 bloğu al','Watch · get these 3 blocks'],oner:['Tahtana uyan bloklar hazır','Blocks that fit your board'],blokGeldi:['Yeni bloklar geldi, devam!','New blocks are in, keep going!'],watch3:['İzle · 3 küçük blokla devam','Watch · go on with 3 small blocks'],dbl:['İzle · ödülü 2 katla','Watch · double reward'],watchTool:['İzle · +1 kazan','Watch · get +1'],buy:['Satın al','Buy'],
 hammer:['Çekiç','Hammer'],cannon:['Top','Cannon'],rotate:['Döndür','Rotate'],shuffle:['Yenile','Refresh'],
 hammerH:['Kırmak istediğin bloğa dokun','Tap a block to break it'],cannonH:['Patlatmak istediğin yere dokun','Tap where to blast 3x3'],rotateH:['Çevirmek istediğin parçaya dokun','Tap a piece to rotate it'],
 useTool:['Araç kullan','Use a tool'],left:['kaldı','left'],reach:['{n} puana ulaş','Reach {n} points'],gGem:['{n} elmas topla','Collect {n} diamonds'],gLock:['{n} kilitli taşı kır','Break {n} locked stones'],gChest:['{n} sandık aç','Open {n} chests'],gSaat:['{n} kum saatini durdur','Stop {n} hourglasses'],newMer:['Mermer kırılmaz ama satırı tamamlar','Marble never breaks but still fills lines'],newSaat:['Sayaç bitmeden kum saatini patlat','Clear hourglasses before time runs out'],newDemir:['Demir taş üç kez patlatılır','Iron stones need three clears'],gIvy:['{n} sarmaşığı temizle','Clear {n} ivy tiles'],gLine:['{n} satır patlat','Clear {n} lines'],
 newLock:['Kilitli taş iki kez patlatılır','Locked stones need two clears'],newChest:['Sandığın satırını patlat, içinden taş çıksın','Clear a chest line to open it'],newIce:['Buzun yanında satır patlat, çözülsün','Clear a line next to ice to melt it'],newIvy:['Dikkat! Sarmaşık temizlemezsen yayılır','Careful! Ivy spreads if you ignore it'],newGem:['Elmasların satırını patlat','Clear lines with diamonds'],
 noAd:['Reklam şu an hazır değil','No ad available right now'],coins:['Altın','Coins'],noCoin:['Altının yetmiyor','Not enough coins'],collected:['Topladın','Collected'],claim:['Al','Claim'],done:['Tamam','Done'],
 streak:['Seri: {n} gün','Streak: {n} days'],dayDone:['Bugünü çözdün! Yarın yenisi var','Solved! A new one tomorrow'],play:['Oyna','Play'],freeChest:['Bedava sandık','Free chest'],openIt:['Aç','Open'],tomorrow:['Yarın','Tomorrow'],allTasks:['Hepsini bitir, büyük sandığı al','Finish all for the big chest'],
 tLine:['{n} satır patlat','Clear {n} lines'],tCombo:['{n} kez 3\'lü kombo yap','Make {n} triple combos'],tBlock:['{n} parça yerleştir','Place {n} pieces'],tStage:['{n} bölüm geç','Win {n} stages'],tGem:['{n} elmas topla','Collect {n} diamonds'],tScore:['Bir oyunda {n} puan yap','Score {n} in one game'],
 thisWeek:['Bu hafta','This week'],weekLeft:['{n} gün kaldı','{n} days left'],weekNote:['En iyi 5 skorun toplanır, her pazartesi sıfırlanır','Your 5 best scores add up, resets every Monday'],lastWeeks:['Geçen haftalar','Past weeks'],none:['Henüz skor yok','No scores yet'],
 mosDone:['Mozaik tamamlandı!','Mosaic complete!'],piece:['parça','pieces'],newPiece:['Yeni mozaik parçası!','New mosaic piece!'],fever:['Saray canlandı!','The palace awakens!'],region:['Yeni diyar','New land'],
 promo:['Yeni oyunumuz: Sultan Match','Our new game: Sultan Match'],undoQ:['Bu oyun silinsin mi?','Discard this game?'],yes:['Evet','Yes'],no:['Vazgeç','Cancel'],newBest:['Yeni rekor!','New best!'],combo:['Kombo','Combo'],rowsGone:['Yol açıldı','Way cleared'],
 how1:['Parçayı tahtaya sürükle','Drag a piece onto the board'],how2:['Satır ya da sütunu doldur, patlasın','Fill a row or column to clear it']};
const t=(k,n)=>{const v=(S_[k]||[k,k])[LANG==='tr'?0:1];return n==null?v:v.replace('{n}',n)};
const fmt=n=>Math.round(n).toLocaleString(LANG==='tr'?'tr-TR':'en-US');
const SHAPES=[[[0,0]],[[0,0],[1,0]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0],[4,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],[[0,0],[0,1],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[1,0],[1,1],[1,2],[0,2]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[0,1],[0,2],[1,2],[2,2]],[[0,0],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]];
const rot=c=>{const h=Math.max(...c.map(q=>q[1]));return c.map(([x,y])=>[h-y,x])};
const W_=[3,7,9,8,5,10,4,10,7,7,8,5,5,5,3,5]; // çıkma ağırlığı
const REG=[{k:'bahce',n:['Lale Bahçesi','Tulip Garden'],a:'#ff9ab0'},{k:'carsi',n:['Kapalıçarşı','Grand Bazaar'],a:'#ffc25a'},{k:'bogaz',n:['Boğaz','Bosphorus'],a:'#7fd4ff'},{k:'kapadokya',n:['Kapadokya','Cappadocia'],a:'#ffb38a'},{k:'hazine',n:['Hazine Odası','Treasure Room'],a:'#ffe07a'},{k:'hamam',n:['Hamam','Hammam'],a:'#9fe0e0'},{k:'galata',n:['Galata','Galata'],a:'#ffb27a'},{k:'kervan',n:['Kervansaray','Caravanserai'],a:'#ffd08a'},{k:'kutup',n:['Kütüphane','Library'],a:'#e0b070'},{k:'yildiz',n:['Yıldız Bahçesi','Star Garden'],a:'#b0a0ff'}];
const regN=i=>REG[i].n[LANG==='tr'?0:1];
const ALV=500,LPR=50,MZS=20;
const rngF=seed=>{let q=(seed>>>0)||1;return()=>{q=(q+0x6D2B79F5)>>>0;let x=Math.imul(q^(q>>>15),1|q);x=(x+Math.imul(x^(x>>>7),61|x))^x;return((x^(x>>>14))>>>0)/4294967296}};
// hücre: null | {c:renk, t:tür}  türler: gold tugra lock crack chest ice ivy gem
const LTUNE=(typeof window!=="undefined"&&window.LTUNE)||{};
function genLevel(L){const R=rngF(L*7919+13),g=Array.from({length:N},()=>Array(N).fill(null));
 const put=(t,k)=>{let d=0;for(let q=0;q<400&&d<k;q++){const x=R()*N|0,y=R()*N|0;if(g[y][x])continue;g[y][x]={c:R()*6|0,t};if(t==='saat')g[y][x].n=13+(R()*6|0);if(g[y].every(Boolean)||g.every(r=>r[x])){g[y][x]=null;continue}d++}return d};
 const cyc=L%5,hard=L%10===0,k=LTUNE[L]||1,goals=[],f=L<=100?L/100:.62+.38*((L*37)%100)/100; // 100'den sonra boy dalgalanır, zorluğu ayar belirler
 const pool=['gem'];if(L>=6)pool.push('line');if(L>=11)pool.push('lock');if(L>=21)pool.push('chest');if(L>=41)pool.push('ivy');if(L>=151)pool.push('saat');
 let ty;if(L<=2)ty=['score'];else if(L===3)ty=['gem'];else if(L===11)ty=['lock'];else if(L===21)ty=['chest'];else if(L===31)ty=['gem'];else if(L===41)ty=['ivy'];else if(L===101)ty=['gem'];else if(L===151)ty=['saat'];else if(L===251)ty=['lock'];
 else{const a=cyc===1?'score':pool[(R()*pool.length)|0];ty=[a];if(L>12&&(cyc===3||hard)){const b=pool.filter(z=>z!==a);if(b.length)ty.push(b[(R()*b.length)|0]);if(L>200&&hard){const c=b.filter(z=>!ty.includes(z));ty.push(c[(R()*c.length)|0])}}}
 const z=(ty.length>2?.55:ty.length>1?.7:1)*k,q=n=>Math.max(1,Math.round(n));
 const mer=L===101?3:L>101&&R()<.34?2+(R()*4|0):0;if(mer)put('mer',mer);
 for(const a of ty){if(a==='score')goals.push({t:a,n:Math.round((300+(L<=100?L:55+f*60)*70)*z/50)*50});
  else if(a==='line')goals.push({t:a,n:q((5+f*17)*z)});
  else if(a==='gem')goals.push({t:a,n:put('gem',q((3+f*11)*z))});
  else if(a==='lock'){const n=q((3+f*7)*z),d=L>=251?Math.min(n,L===251?2:R()<.6?1+(R()*3|0):0):0;goals.push({t:a,n:put('demir',d)+put('lock',n-d)})}
  else if(a==='chest')goals.push({t:a,n:put('chest',q((2+f*4)*z))});
  else if(a==='saat')goals.push({t:a,n:put('saat',q((2+f*3)*z))});
  else if(a==='ivy')goals.push({t:a,n:put('ivy',q((2+f*4)*z))})}
 if(L>30&&(L===31||R()<.5))put('ice',q((2+f*5)*k));
 put(undefined,q((2+f*9)*k));
 const sum=goals.reduce((s,a)=>s+(a.t==='score'?a.n/75:a.t==='line'?a.n*2.6:a.t==='lock'?a.n*2.6:a.n*1.7),0);
 return{L,grid:g,goals,par:Math.round(sum+7),hard,r:Math.floor((L-1)/LPR),mz:Math.floor((L-1)/MZS)}}
const NEWT={3:'newGem',11:'newLock',21:'newChest',31:'newIce',41:'newIvy',101:'newMer',151:'newSaat',251:'newDemir'};
if(typeof module!=='undefined')module.exports={N,SHAPES,rot,W_,genLevel,rngF,LTUNE};
