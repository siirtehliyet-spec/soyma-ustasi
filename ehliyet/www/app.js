(function(){
"use strict";
var KN={i:"İlk Yardım",t:"Trafik ve Çevre",m:"Motor ve Araç Tekniği",a:"Trafik Adabı"};
var KC={i:"#D7263D",t:"#004225",m:"#111111",a:"#0b5a35"};
var DIST={i:12,t:23,m:9,a:6};
var EXAM_N=50,EXAM_MIN=45,PASS=70;
var C=window.EC||{konu:{},signs:[],anims:[]};
/* --- sorular --- */
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36);}
var EVV=window.EV||{};var NEQ=(window.EQ||[]).length;var Q=(window.EQ||[]).concat(window.EQ2||[]).concat(window.EQ3||[]).map(function(r,ri){var x={id:ri<NEQ?hash(r[1]):hash(r[1]+"|"+r[2]+"|"+(r[7]||"")),k:r[0],q:r[1],o:[r[2],r[3],r[4],r[5]],a:0,e:r[6]||""};if(r[7]&&EVV[r[7]]){x.img=EVV[r[7]];x.fix=/^[A-D1-4] (noktası|numaralı)/.test(r[2])&&x.o.every(function(o){return/^[A-D1-4] /.test(o);});}return x;});
var SEENID={};Q.forEach(function(x){SEENID[x.id]=1;});(C.anims||[]).forEach(function(x,ai){var id=hash(x.q+x.o[0]);if(SEENID[id])id=hash(x.q+x.o[0]+"|"+(x.svg||"").length+"|"+ai);SEENID[id]=1;Q.push({id:id,k:x.k,q:x.q,o:x.o.slice(),a:0,e:x.e||"",anim:x.svg});});
var BYID={};Q.forEach(function(x){BYID[x.id]=x;});
/* --- kayit --- */
var KEY="ehliyet.v1";
var S=(function(){try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return{};}})();
S.hist=S.hist||[];S.wrong=S.wrong||[];S.st=S.st||{};S.day=S.day||{};S.goal=S.goal||20;if(S.remind===undefined)S.remind=true;S.n=S.n||0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function dayKey(off){var d=new Date();d.setDate(d.getDate()-off);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function streak(){var n=0;for(var i=0;i<400;i++){var c=S.day[dayKey(i)]||0;if(c>0)n++;else if(i>0)break;}return n;}
function mark(x,ok){var st=S.st[x.k]=S.st[x.k]||{ok:0,n:0};st.n++;if(ok)st.ok++;S.day[today()]=(S.day[today()]||0)+1;S.n++;
 var w=S.wrong.indexOf(x.id);if(ok&&w>-1)S.wrong.splice(w,1);if(!ok&&w<0)S.wrong.unshift(x.id);if(S.wrong.length>600)S.wrong.length=600;}
function ready(){var h=S.hist.slice(-5);if(!h.length)return null;var avg=h.reduce(function(s,x){return s+x.p;},0)/h.length;
 var cov=Math.min(1,S.n/1500);return Math.round(avg*.8+cov*20);}
function weakest(){var w=null,wr=2;Object.keys(KN).forEach(function(k){var s=S.st[k];if(!s||s.n<5)return;var r=s.ok/s.n;if(r<wr){wr=r;w=k;}});return w;}
/* --- yardimcilar --- */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function mix(x){var ix=x.fix?[0,1,2,3].sort(function(p,q){return x.o[p]<x.o[q]?-1:1;}):shuf([0,1,2,3]);return{id:x.id,k:x.k,q:x.q,e:x.e,anim:x.anim,img:x.img,sign:x.sign,o:ix.map(function(j){return x.o[j];}),a:ix.indexOf(x.a)};}
function mmss(s){return("0"+Math.floor(s/60)).slice(-2)+":"+("0"+s%60).slice(-2);}
var app=document.getElementById("app");
function toast(t){var e=document.getElementById("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on");},2200);}
function hap(){try{var H=window.Capacitor&&Capacitor.Plugins.Haptics;if(H)H.impact({style:"LIGHT"});}catch(e){}}
var I={
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5"/><path d="M8 7h7M8 11h7"/>',
sign:'<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
x:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
aid:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 10v6M9 13h6"/>',
road:'<path d="M5 21L9 3M19 21L15 3M12 5v2M12 11v2M12 17v2"/>',
engine:'<path d="M4 10h3l2-3h6l1 3h2v2h2v4h-2v2h-3l-2 2H9v-2H7v-2H4z"/>',
hand:'<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v7M16 9a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7c-3 0-4.5-1.5-6.5-4L4 13c-.8-1.2.7-2.6 1.9-1.6L7 13"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
play:'<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
fire:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/>',
chev:'<path d="M9 5l7 7-7 7"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>'
};
function ic(n,c){return'<svg viewBox="0 0 24 24" fill="none" stroke="'+(c||"currentColor")+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';}
var KI={i:"aid",t:"road",m:"engine",a:"hand"};
/* --- reklam (AdMob) --- */
var IS_AND=!!(window.Capacitor&&Capacitor.getPlatform&&Capacitor.getPlatform()==="android");
var AD=IS_AND?{banner:"ca-app-pub-9944945984155251/9022701511",inter:"ca-app-pub-9944945984155251/3739932742"}:{banner:"ca-app-pub-9944945984155251/5769086902",inter:"ca-app-pub-9944945984155251/8284016719"};
var AM=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.AdMob,adOK=false,interReady=false,examsSinceAd=0;
function askConsent(){/* AB/AEA kullanıcıları için Google izin formu (UMP) */
 if(!AM.requestConsentInfo)return Promise.resolve();
 return AM.requestConsentInfo().then(function(ci){if(ci&&ci.isConsentFormAvailable&&ci.status==="REQUIRED"&&AM.showConsentForm)return AM.showConsentForm();}).catch(function(){});}
var adStarting=false;
function startAds(){if(adOK||adStarting)return;adStarting=true;askConsent().then(function(){return AM.initialize({initializeForTesting:false,maxAdContentRating:"General"});}).then(function(){adOK=true;prepInter();syncB();}).catch(function(){adStarting=false;});}
var attTry=0;
function askATT(){/* iOS: izin penceresi ancak uygulama tamamen aktifken gösterilir; açılıştan sonra kısa bir gecikmeyle iste */
 if(!AM.trackingAuthorizationStatus||!AM.requestTrackingAuthorization)return Promise.resolve();
 return AM.trackingAuthorizationStatus().then(function(r){if(r&&r.status==="notDetermined"){attTry++;return AM.requestTrackingAuthorization().then(function(){return AM.trackingAuthorizationStatus();});}return r;}).catch(function(){return null;});}
function adInit(){if(!AM)return;
 function go(){if(document.visibilityState&&document.visibilityState!=="visible")return;document.removeEventListener("visibilitychange",go);
  setTimeout(function(){askATT().then(function(r){if(r&&r.status==="notDetermined"&&attTry<3){var again=function(){if(document.visibilityState==="visible"){document.removeEventListener("visibilitychange",again);setTimeout(function(){askATT().then(startAds);},800);}};document.addEventListener("visibilitychange",again);setTimeout(function(){askATT().then(startAds);},2500);}else startAds();});},1200);}
 if(document.readyState==="complete")go();else window.addEventListener("load",go);document.addEventListener("visibilitychange",go);}
function prepInter(){if(!adOK)return;AM.prepareInterstitial({adId:AD.inter}).then(function(){interReady=true;}).catch(function(){interReady=false;});}
function showInter(){if(!adOK||!interReady)return;examsSinceAd++;if(examsSinceAd<1)return;examsSinceAd=0;interReady=false;AM.showInterstitial().catch(function(){}).then(function(){setTimeout(prepInter,1000);});}
var bWant=false,bShown=false,bBusy=false;
/* reklam bandı sadece ana sayfada; sınav/çalışma ekranında asla görünmez */
function banner(on){bWant=!!on;syncB();}
function syncB(){if(!adOK||bBusy)return;
 if(bWant&&!bShown){bBusy=true;AM.showBanner({adId:AD.banner,adSize:"ADAPTIVE_BANNER",position:"BOTTOM_CENTER",margin:window.innerWidth>=768?0:84}).then(function(){bShown=true;}).catch(function(){}).then(function(){bBusy=false;if(bWant!==bShown)syncB();});}
 else if(!bWant&&bShown){bBusy=true;AM.removeBanner().catch(function(){}).then(function(){bShown=false;bBusy=false;if(bWant!==bShown)syncB();});}}
/* --- bildirim --- */
var LN=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;
var NB=["Bugün daha soru çözmedin. 10 soruluk hızlı test 2 dakika sürer.","Serini bozma! Bugünün hedefi seni bekliyor.","Sınava bir adım daha yaklaş: bir deneme çöz."];
function remind(){if(!LN)return;LN.cancel({notifications:[{id:201},{id:202},{id:203}]}).catch(function(){}).then(function(){
 if(!S.remind)return;var list=[];for(var i=1;i<=3;i++){var d=new Date();d.setDate(d.getDate()+i);d.setHours(19,0,0,0);list.push({id:200+i,title:"Ehliyet Çıkmış Sorular",body:NB[i-1],schedule:{at:d}});}
 return LN.checkPermissions().then(function(p){if(p.display==="granted")return LN.schedule({notifications:list});});}).catch(function(){});}
function askRemind(){if(!LN||S.askedN)return;S.askedN=1;save();LN.requestPermissions().then(function(){remind();}).catch(function(){});}
var BR=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Browser;
function openUrl(u){if(BR)BR.open({url:u});else window.open(u,"_blank");}
/* --- yonlendirme --- */
var cur={r:"home"};
function go(r,p){cur={r:r,p:p||{}};render();window.scrollTo(0,0);}
function tabs(on){var t=[["home","Ana sayfa","home"],["konular","Konular","book"],["isaret","İşaretler","sign"],["yanlis","Yanlışlarım","x"],["profil","Profil","user"]];
 return'<nav class="tabs">'+t.map(function(x){return'<button data-go="'+x[0]+'" class="'+(on===x[0]?"on":"")+'">'+ic(x[2])+'<span>'+x[1]+'</span></button>';}).join("")+'</nav>';}
function nav(t,back){return'<div class="nav"><button class="bk" data-go="'+(back||"home")+'" aria-label="Geri">'+ic("back")+'</button><h2>'+esc(t)+'</h2><span class="sp"></span></div>';}
/* --- ana sayfa --- */
function home(){var r=ready(),w=weakest(),st=streak(),td=S.day[today()]||0,gp=Math.min(100,Math.round(td/S.goal*100));
 var h='<div class="hd"><div class="deco"><span class="sign">50</span><span class="tri"></span></div><p>Hoş geldin</p><h1>Ehliyet<br>Çıkmış Sorular</h1></div><div class="wrap fade"><div class="home2"><div>';
 h+='<div class="card hero"><small>E-sınav provası</small><h3>Deneme sınavı</h3><div style="opacity:.7;font-size:14px;margin-bottom:14px">'+EXAM_N+' soru · '+EXAM_MIN+' dk · Geçme puanı '+PASS+'</div><button class="btn b-red" data-act="deneme">Sınava başla</button></div>';
 h+='<div class="grid" style="grid-template-columns:1fr 1fr"><button class="tile" data-act="hizli"><div class="ic" style="background:var(--r)">'+ic("bolt")+'</div><b>Hızlı 10 soru</b><span>2 dakikada</span></button>';
 h+='<button class="tile" data-go="anim"><div class="ic" style="background:var(--g)">'+ic("play")+'</div><b>Animasyonlu</b><span>Hareketli sorular</span></button></div>';
 h+='</div><div>';
 h+='<div class="card"><div class="row"><div class="ring" style="--p:'+(r||0)+'"><b>'+(r===null?"–":"%"+r)+'</b></div><div><b>Sınava hazırlık</b><div class="muted">'+(r===null?"Bir deneme çöz, hazırlık oranını görelim.":(r>=PASS?"Harika gidiyorsun, sınava hazır gibisin.":"Biraz daha çalışmalısın."))+'</div>'+(w?'<div style="margin-top:6px"><span class="pill r">En zayıf: '+KN[w]+'</span></div>':"")+'</div></div></div>';
 h+='<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px"><b>Günlük hedef</b><span class="pill">'+ic("fire").replace('<svg','<svg style="width:14px;height:14px;vertical-align:-2px"')+' '+st+' gün seri</span></div><div class="bar"><i style="width:'+gp+'%"></i></div><div class="muted" style="margin-top:6px">'+td+' / '+S.goal+' soru</div></div>';
 h+='</div></div><div class="sec">Konu testleri</div><div class="grid">'+Object.keys(KN).map(function(k){var n=Q.filter(function(x){return x.k===k;}).length;return'<button class="tile" data-act="konu" data-k="'+k+'"><div class="ic" style="background:'+KC[k]+'">'+ic(KI[k])+'</div><b>'+KN[k]+'</b><span>Konu testi</span></button>';}).join("")+'</div>';
 h+='<div id="adspace" style="height:'+(adOK?70:0)+'px"></div></div>'+tabs("home");return h;}
/* --- konular --- */
function konular(){var h='<div class="hd"><h1>Konular</h1><p>Konu çalış, sonra test çöz</p></div><div class="wrap fade">';
 Object.keys(KN).forEach(function(k){var list=(C.konu&&C.konu[k])||[];var st=S.st[k],pc=st&&st.n?Math.round(st.ok/st.n*100):null;
  h+='<div class="card"><div class="row" style="margin-bottom:6px"><div class="ic" style="background:'+KC[k]+'">'+ic(KI[k])+'</div><div style="flex:1"><b>'+KN[k]+'</b><div class="muted">'+DIST[k]+' soru sınavda'+(pc!==null?' · başarı %'+pc:"")+'</div></div></div>';
  list.forEach(function(t,i){h+='<button class="li" data-go="study" data-k="'+k+'" data-i="'+i+'"><span>'+esc(t.t)+'</span>'+ic("chev").replace('<svg','<svg style="width:18px;height:18px;opacity:.4"')+'</button>';});
  h+='<button class="btn b-ln" style="margin-top:10px" data-act="konu" data-k="'+k+'">'+KN[k]+' testi çöz (20 soru)</button></div>';});
 return h+'</div>'+tabs("konular");}
function study(){var k=cur.p.k,i=+cur.p.i,t=C.konu[k][i];var h=nav(KN[k],"konular")+'<div class="wrap fade study qwrap"><h2 style="margin:6px 0 4px">'+esc(t.t)+'</h2>'+t.h;
 var nx=C.konu[k][i+1];h+='<div style="margin-top:20px;display:grid;gap:10px"><button class="btn b-g" data-act="konu" data-k="'+k+'">Bu dersten 20 soru çöz</button>'+(nx?'<button class="btn b-ln" data-go="study" data-k="'+k+'" data-i="'+(i+1)+'">Sonraki konu: '+esc(nx.t)+'</button>':"")+'</div></div>';return h;}
/* --- isaretler --- */
function isaret(){var g={};(C.signs||[]).forEach(function(s,i){(g[s.g]=g[s.g]||[]).push([s,i]);});
 var h='<div class="hd"><h1>Trafik işaretleri</h1><p>'+(C.signs||[]).length+' levha · dokun, anlamını gör</p></div><div class="wrap fade"><button class="btn b-red" data-act="signquiz" style="margin-bottom:6px">Levha testi çöz</button>';
 Object.keys(g).forEach(function(n){h+='<div class="sec">'+esc(n)+'</div><div class="sg">'+g[n].map(function(p){return'<button class="tile" data-act="sign" data-i="'+p[1]+'">'+p[0].svg+'<span style="display:block;margin-top:4px">'+esc(p[0].n)+'</span></button>';}).join("")+'</div>';});
 return h+'</div>'+tabs("isaret");}
function signSheet(i){var s=C.signs[i];sheet('<div style="text-align:center">'+s.svg.replace('<svg','<svg style="width:120px;height:120px"')+'<h3 style="margin:10px 0 4px">'+esc(s.n)+'</h3><p class="muted" style="font-size:16px">'+esc(s.d)+'</p></div><button class="btn b-g" data-act="close">Tamam</button>');}
function signQuiz(){var all=C.signs||[];if(all.length<4)return;var list=shuf(all).slice(0,Math.min(15,all.length)).map(function(s){var gor={};gor[s.n]=1;var w=shuf(all).filter(function(x){if(gor[x.n])return false;gor[x.n]=1;return true;}).slice(0,3).map(function(x){return x.n;});
 return{id:"s"+hash(s.n),k:"t",q:"Şekildeki trafik işaretinin anlamı nedir?",sign:s.svg,o:[s.n].concat(w),a:0,e:s.d};}).map(mix);startList(list,"Levha testi","prac","isaret");}
/* --- yanlislar --- */
function yanlis(){var list=S.wrong.map(function(id){return BYID[id];}).filter(Boolean);
 var h='<div class="hd"><h1>Yanlışlarım</h1><p>'+list.length+' soru · doğru çözünce listeden çıkar</p></div><div class="wrap fade">';
 if(!list.length)return h+'<div class="card" style="text-align:center"><b>Yanlış soru yok</b><p class="muted">Test çözdükçe yanlış yaptıkların burada birikir.</p><button class="btn b-g" data-act="hizli">Hızlı 10 soru çöz</button></div></div>'+tabs("yanlis");
 h+='<button class="btn b-red" data-act="wrongtest" style="margin-bottom:12px">Yanlışlarımı tekrar çöz ('+Math.min(20,list.length)+')</button><div class="card">';
 list.slice(0,100).forEach(function(x){h+='<div class="li" style="display:block"><div class="qk" style="margin:0">'+KN[x.k]+'</div><div>'+esc(x.q)+'</div><div class="muted" style="margin-top:4px">Doğru: '+esc(x.o[x.a])+'</div></div>';});
 return h+'</div></div>'+tabs("yanlis");}
/* --- profil / ayarlar --- */
function profil(){var tot=S.hist.length,best=tot?Math.max.apply(null,S.hist.map(function(h){return h.p;})):0,pass=S.hist.filter(function(h){return h.p>=PASS;}).length;
 var h='<div class="hd"><h1>Profil</h1><p>İstatistiklerin ve ayarlar</p></div><div class="wrap fade"><div class="stat card" style="padding:10px"><div><b>'+tot+'</b><span>Deneme</span></div><div><b>'+(tot?best:"–")+'</b><span>En iyi puan</span></div><div><b>'+pass+'</b><span>Geçilen</span></div><div><b>'+S.n+'</b><span>Çözülen</span></div></div>';
 h+='<div class="card"><b>Konu başarısı</b>'+Object.keys(KN).map(function(k){var s=S.st[k],p=s&&s.n?Math.round(s.ok/s.n*100):0;return'<div style="margin-top:12px"><div class="row" style="justify-content:space-between;font-size:14px"><span>'+KN[k]+'</span><span>%'+p+'</span></div><div class="bar"><i style="width:'+p+'%;background:'+KC[k]+'"></i></div></div>';}).join("")+'</div>';
 if(S.hist.length){h+='<div class="card"><b>Son denemeler</b>'+S.hist.slice(-8).reverse().map(function(x){var d=new Date(x.t);return'<div class="li"><span>'+d.getDate()+'.'+(d.getMonth()+1)+'.'+d.getFullYear()+'</span><span class="pill'+(x.p>=PASS?"":" r")+'">'+x.p+' puan</span></div>';}).join("")+'</div>';}
 h+='<div class="sec">Ayarlar</div><div class="card"><div class="li"><span>Günlük hatırlatma (19:00)</span><button class="sw'+(S.remind?" on":"")+'" data-act="remind" aria-label="Hatırlatma"></button></div>';
 h+='<div class="li"><span>Günlük hedef</span><span><button class="pill" data-act="goal">'+S.goal+' soru</button></span></div>';
 h+='<button class="li" data-act="privacy"><span>Gizlilik politikası</span>'+ic("chev").replace('<svg','<svg style="width:18px;height:18px;opacity:.4"')+'</button>';
 h+='<button class="li" data-act="insta"><span>Lider Sürücü Kursu · Instagram</span>'+ic("chev").replace('<svg','<svg style="width:18px;height:18px;opacity:.4"')+'</button>';
 h+='<button class="li" data-act="reset"><span style="color:var(--r)">İstatistikleri sıfırla</span></button></div>';
 h+='<p class="muted" style="text-align:center;padding:4px 10px 10px">Bu uygulama Lider Sürücü Kursu katkısıyla hazırlanmıştır.<br>Uygulama MEB veya herhangi bir resmi kurumla bağlantılı değildir; sorular sınava hazırlık amaçlıdır.<br>Sürüm 1.0</p></div>'+tabs("profil");return h;}
/* --- test motoru --- */
var T=null;
var ANIM_EXAM={t:6,i:3,m:2,a:1};function pick(k,n,na){var a=na?shuf(Q.filter(function(x){return x.k===k&&x.anim;})).slice(0,na):[];return shuf(a.concat(shuf(Q.filter(function(x){return x.k===k&&!x.anim;})).slice(0,n-a.length)));}function pickAny(n,na){var a=shuf(Q.filter(function(x){return x.anim;})).slice(0,na);return shuf(a.concat(shuf(Q.filter(function(x){return !x.anim;})).slice(0,n-a.length)));}
function startExam(){var list=[];Object.keys(DIST).forEach(function(k){list=list.concat(pick(k,DIST[k],ANIM_EXAM[k]||0));});
 T={list:list.map(mix),i:0,ans:{},mode:"exam",title:"Deneme sınavı",back:"home",end:Date.now()+EXAM_MIN*60000};banner(false);go("test");tick();}
function startList(list,title,mode,back){if(!list.length){toast("Bu bölümde soru yok.");return;}T={list:list,i:0,ans:{},mode:mode||"prac",title:title,back:back||"home"};banner(false);go("test");}
function tick(){clearInterval(tick.h);tick.h=setInterval(function(){if(!T||T.mode!=="exam"||cur.r!=="test"){clearInterval(tick.h);return;}
 var s=Math.max(0,Math.round((T.end-Date.now())/1000));var e=document.getElementById("tm");if(e)e.textContent=mmss(s);if(s<=0){clearInterval(tick.h);finish();}},1000);}
function test(){var x=T.list[T.i],n=T.list.length,a=T.ans[T.i],ex=T.mode==="exam",shown=!ex&&a!==undefined;
 var h='<div class="nav"><button class="bk" data-act="quit" aria-label="Çık">'+ic("back")+'</button><h2>'+esc(T.title)+'</h2>'+(ex?'<button class="endb" data-act="finish">Sınavı bitir</button>':'<span class="sp"></span>')+'</div><div class="wrap qwrap fade">';
 h+='<div class="qtop"><span class="muted">Soru '+(T.i+1)+(n<=50?' / '+n:'')+'</span>'+(ex?'<span class="timer" id="tm" style="color:#fff">'+mmss(Math.max(0,Math.round((T.end-Date.now())/1000)))+'</span>':"")+'</div><div class="bar" style="margin:8px 0 16px"><i style="width:'+Math.round((T.i+1)/n*100)+'%"></i></div>';
 h+='<div class="qk">'+KN[x.k]+'</div>';
 if(x.anim)h+='<div class="anim">'+x.anim+'</div>';
 if(x.img){var vt=x.img.slice(0,x.img.indexOf('>'));if(/viewBox="0 0 (100 100|120 120|140 80)"/.test(vt))h+='<div class="qimg">'+x.img.replace('<svg','<svg style="width:'+(/140 80/.test(vt)?'170px;height:97px':'130px;height:130px')+'"')+'</div>';else h+='<div class="anim">'+x.img+'</div>';}
 if(x.sign)h+='<div style="text-align:center;margin-bottom:10px">'+x.sign.replace('<svg','<svg style="width:130px;height:130px"')+'</div>';
 h+='<p class="qt">'+esc(x.q)+'</p>';
 x.o.forEach(function(o,j){var c="";if(shown){if(j===x.a)c="ok";else if(j===a)c="no";}else if(a===j)c="sel";
  h+='<button class="op '+c+'" data-op="'+j+'"'+(shown?" disabled":"")+'><span class="l">'+"ABCD"[j]+'</span><span>'+esc(o)+'</span></button>';});
 if(shown&&x.e)h+='<div class="exp fade"><b>'+(a===x.a?"Doğru! ":"Doğru cevap: "+"ABCD"[x.a]+". ")+'</b>'+esc(x.e)+'</div>';
 h+='<div class="qnav"><button class="btn b-ln" data-act="prev"'+(T.i===0?' style="visibility:hidden"':"")+'>Önceki</button>';
 h+=(T.i===n-1)?'<button class="btn b-red" data-act="finish">'+(ex?"Sınavı bitir":"Bitir")+'</button>':'<button class="btn b-k" data-act="next">Sonraki</button>';h+='</div>';
 if(ex)h+='<div class="dots">'+T.list.map(function(q,k){return'<button data-jump="'+k+'" class="'+(T.ans[k]!==undefined?"a":"")+(k===T.i?" cur":"")+'">'+(k+1)+'</button>';}).join("")+'</div>';
 return h+'</div>';}
function finish(){if(!T)return;var ok=0,byk={};T.list.forEach(function(x,i){var c=T.ans[i]===x.a;if(c)ok++;var b=byk[x.k]=byk[x.k]||{ok:0,n:0};b.n++;if(c)b.ok++;
  if(T.ans[i]!==undefined&&!x.sign&&T.mode==="exam")mark(BYID[x.id]||x,c);});
 var p=Math.round(ok/T.list.length*100);T.res={ok:ok,p:p,byk:byk};
 if(T.mode==="exam"){S.hist.push({t:Date.now(),p:p,ok:ok});if(S.hist.length>200)S.hist.shift();}
 save();go("sonuc");askRemind();remind();setTimeout(showInter,600);}
function sonuc(){var r=T.res,ex=T.mode==="exam",pass=r.p>=PASS,n=T.list.length;
 var h=nav(ex?"Sınav sonucu":"Test sonucu",T.back)+'<div class="wrap qwrap fade"><div class="card hero" style="text-align:center"><div class="ring" style="--p:'+r.p+';--c:'+(pass?"#34c759":"var(--r)")+';margin:4px auto 10px;width:120px;height:120px"><b style="width:96px;height:96px;font-size:30px">'+r.p+'</b></div>';
 h+='<h3>'+(ex?(pass?"Tebrikler, geçtin!":"Bu sefer olmadı"):r.ok+" / "+n+" doğru")+'</h3><div style="opacity:.7">'+r.ok+' doğru · '+(n-r.ok)+' yanlış/boş'+(ex?' · Geçme puanı '+PASS:"")+'</div></div>';
 h+='<div class="card">'+Object.keys(r.byk).map(function(k){var b=r.byk[k],p=Math.round(b.ok/b.n*100);return'<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:14px"><span>'+KN[k]+'</span><span>'+b.ok+'/'+b.n+'</span></div><div class="bar"><i style="width:'+p+'%;background:'+KC[k]+'"></i></div></div>';}).join("")+'</div>';
 h+='<div style="display:grid;gap:10px"><button class="btn b-g" data-go="inceleme">Cevapları incele</button><button class="btn b-ln" data-act="'+(ex?"deneme":"again")+'">'+(ex?"Yeni deneme":"Tekrar çöz")+'</button></div></div>';return h;}
function inceleme(){var h=nav("Cevaplar","sonuc")+'<div class="wrap qwrap fade">';
 T.list.forEach(function(x,i){var a=T.ans[i],ok=a===x.a;h+='<div class="card"><div class="row" style="justify-content:space-between"><span class="qk" style="margin:0">'+(i+1)+'. '+KN[x.k]+'</span><span class="pill'+(ok?"":" r")+'">'+(ok?"Doğru":(a===undefined?"Boş":"Yanlış"))+'</span></div><p style="font-weight:600;margin:8px 0">'+esc(x.q)+'</p>';
  if(!ok&&a!==undefined)h+='<div style="color:var(--r);font-size:15px">Senin cevabın: '+esc(x.o[a])+'</div>';
  h+='<div style="color:#1f9d55;font-size:15px">Doğru cevap: '+esc(x.o[x.a])+'</div>'+(x.e?'<div class="exp" style="margin-top:8px">'+esc(x.e)+'</div>':"")+'</div>';});
 return h+'</div>';}
function anim(){var list=Q.filter(function(x){return x.anim;});var h=nav("Animasyonlu sorular")+'<div class="wrap fade qwrap"><div class="card"><b>E-sınavdaki gibi hareketli sorular</b><p class="muted">Animasyonu izle, sonra doğru davranışı seç. Kavşaklar, sollama, ilk yardım ve daha fazlası.</p><button class="btn b-red" data-act="animtest">Animasyonlu soruları çöz</button></div></div>';return h;}
/* --- sayfa --- */
function sheet(html){var o=document.createElement("div");o.className="ov";o.innerHTML='<div class="sheet fade">'+html+'</div>';o.addEventListener("click",function(e){if(e.target===o||e.target.closest('[data-act="close"]'))o.remove();});document.body.appendChild(o);}
var V={home:home,konular:konular,study:study,isaret:isaret,yanlis:yanlis,profil:profil,test:test,sonuc:sonuc,inceleme:inceleme,anim:anim};
function render(){app.innerHTML=(V[cur.r]||home)();banner(cur.r==="home");var as=app.querySelectorAll(".anim svg");for(var i=0;i<as.length;i++){try{as[i].setCurrentTime(0);as[i].unpauseAnimations();}catch(e){}}}
app.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;hap();var d=b.dataset;
 if(d.go){go(d.go,{k:d.k,i:d.i});return;}
 if(d.op!==undefined){var j=+d.op;if(T.mode!=="exam"){if(T.ans[T.i]!==undefined)return;T.ans[T.i]=j;var x=T.list[T.i];if(!x.sign)mark(BYID[x.id]||x,j===x.a);save();}else T.ans[T.i]=j;render();return;}
 if(d.jump!==undefined){T.i=+d.jump;render();return;}
 switch(d.act){
 case"deneme":startExam();break;
 case"hizli":startList(pickAny(10,2).map(mix),"Hızlı 10 soru");break;
 case"konu":startList(pick(d.k,20,3).map(mix),KN[d.k],"prac",cur.r==="study"?"konular":cur.r);break;
 case"wrongtest":startList(S.wrong.slice(0,20).map(function(id){return BYID[id];}).filter(Boolean).map(mix),"Yanlışlarım","prac","yanlis");break;
 case"animtest":startList(shuf(Q.filter(function(x){return x.anim;})).map(mix),"Animasyonlu sorular","prac","anim");break;
 case"signquiz":signQuiz();break;case"sign":signSheet(+d.i);break;
 case"again":startList(shuf(T.list.map(function(x){return BYID[x.id]||x;})).map(function(x){return x.sign?x:mix(x);}),T.title,T.mode,T.back);break;
 case"next":if(T.i<T.list.length-1){T.i++;render();window.scrollTo(0,0);}break;
 case"prev":if(T.i>0){T.i--;render();window.scrollTo(0,0);}break;
 case"finish":if(T.mode==="exam"){var bos=T.list.length-Object.keys(T.ans).length;if(bos>0){sheet('<h3 style="margin-top:0">Sınavı bitir?</h3><p class="muted">'+bos+' soru boş. Boş sorular yanlış sayılır.</p><div style="display:grid;gap:10px"><button class="btn b-red" data-act="finish2">Bitir</button><button class="btn b-ln" data-act="close">Devam et</button></div>');break;}}finish();break;
 case"finish2":var o=document.querySelector(".ov");if(o)o.remove();finish();break;
 case"quit":if(T&&T.mode==="exam"&&Object.keys(T.ans).length){sheet('<h3 style="margin-top:0">Sınavdan çık?</h3><p class="muted">Cevapların kaydedilmeyecek.</p><div style="display:grid;gap:10px"><button class="btn b-red" data-act="quit2">Çık</button><button class="btn b-ln" data-act="close">Devam et</button></div>');break;}T=null;go("home");break;
 case"quit2":var o2=document.querySelector(".ov");if(o2)o2.remove();T=null;go("home");break;
 case"remind":S.remind=!S.remind;save();if(S.remind){S.askedN=0;askRemind();}remind();render();break;
 case"goal":var gs=[10,20,30,50];S.goal=gs[(gs.indexOf(S.goal)+1)%gs.length];save();render();break;
 case"privacy":openUrl("https://siirtehliyet-spec.github.io/soyma-ustasi-site/ehliyet/privacy.html");break;
 case"insta":openUrl("https://instagram.com/lidersurucukursu56");break;
 case"reset":sheet('<h3 style="margin-top:0">İstatistikler sıfırlansın mı?</h3><p class="muted">Denemeler, yanlışlar ve seri silinir.</p><div style="display:grid;gap:10px"><button class="btn b-red" data-act="reset2">Sıfırla</button><button class="btn b-ln" data-act="close">Vazgeç</button></div>');break;
 case"reset2":var r2=S.remind;S={hist:[],wrong:[],st:{},day:{},goal:20,remind:r2,n:0,askedN:1};save();document.querySelector(".ov").remove();toast("Sıfırlandı");render();break;
 }});
document.addEventListener("click",function(ev){var b=ev.target.closest(".ov button");if(!b)return;var a=b.dataset.act;
 if(a==="finish2"||a==="quit2"||a==="reset2"){var f=document.createElement("button");f.dataset.act=a;app.appendChild(f);f.click();f.remove();}});
render();adInit();remind();
try{var SB=window.Capacitor&&Capacitor.Plugins.StatusBar;if(SB)SB.setStyle({style:"DARK"});var SP=window.Capacitor&&Capacitor.Plugins.SplashScreen;if(SP)SP.hide();}catch(e){}
})();
