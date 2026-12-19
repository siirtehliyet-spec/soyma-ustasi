'use strict';
// ================= Honey Farm (prototype) =================
const TR=/^tr/i.test(navigator.language||'');
const L10N={'Shop':'Dükkan','Orders':'Siparişler','Pantry':'Kiler','Move':'Taşı','Tap an empty spot':'Boş bir yere dokun','Hives':'Kovanlar','Flowers':'Çiçekler','Land':'Arazi',
 'Beehive':'Arı Kovanı','Clover':'Yonca','Sunflower':'Ayçiçeği','Lavender':'Lavanta','Orange Blossom':'Portakal Çiçeği','Wildflower':'Kır Çiçeği',
 'Clover Honey':'Yonca Balı','Sunflower Honey':'Ayçiçeği Balı','Lavender Honey':'Lavanta Balı','Orange Blossom Honey':'Portakal Çiçeği Balı','Wildflower Honey':'Kır Çiçeği Balı',
 'Collect':'Topla','Upgrade':'Geliştir','Full!':'Doldu!','Level':'Seviye','Deliver':'Teslim et','Sell':'Sat','Sell all':'Hepsini sat','Your pantry is empty. Collect honey from your hives!':'Kiler boş. Kovanlardan bal topla!',
 'Not enough coins':'Yeterli altın yok','Hive':'Kovan','jars':'kavanoz','Fill now':'Hemen doldur','Playing video…':'Video oynatılıyor…','Reward earned! 🎉':'Ödül kazanıldı! 🎉','Demo ad':'Deneme reklamı',
 'Bees visit flowers near the hives. More flowers = faster honey, and each flower gives its own honey.':'Arılar kovanların yakınındaki çiçeklere gider. Daha çok çiçek = daha hızlı bal, her çiçek kendi balını verir.',
 'Deliver orders for big rewards. New orders arrive all the time.':'Siparişleri teslim et, büyük ödül kazan. Sürekli yeni siparişler gelir.',
 'Unlock this land':'Bu araziyi aç','Pick something to move':'Taşınacak şeyi seç','Now tap an empty spot':'Şimdi boş bir yere dokun','A wasp is after your honey! Tap it!':'Eşek arısı balına göz dikti! Dokun ona!',
 'Shoo! 🐝':'Kışt! 🐝','The wasp stole some honey 😠':'Eşek arısı biraz bal çaldı 😠','Level up!':'Seviye atladın!','Order delivered!':'Sipariş teslim edildi!','Need more honey':'Daha fazla bal lazım',
 'New order':'Yeni sipariş','Skip':'Geç','Unlocks at level':'Açılır: seviye','Welcome to your honey farm! Tap the hive to collect honey.':'Bal çiftliğine hoş geldin! Bal toplamak için kovana dokun.',
 'Production':'Üretim','per hour':'saatte','Capacity':'Kapasite','Daily gift':'Günlük hediye','Come back tomorrow!':'Yarın tekrar gel!','Remove':'Kaldır','Removed':'Kaldırıldı','Watch a video to fill this hive?':'Bu kovanı doldurmak için video izle?'};
const T=s=>TR&&L10N[s]?L10N[s]:s;
document.querySelectorAll('#dock span,#placeT').forEach(e=>e.textContent=T(e.textContent));
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=Math.random;
const fmt=n=>Math.floor(n).toLocaleString('en-US');

// ---------- data
const HONEY={wild:{n:'Wildflower Honey',p:8,c:'#e9a93a'},clover:{n:'Clover Honey',p:10,c:'#f3c85a'},sunflower:{n:'Sunflower Honey',p:15,c:'#ffb30f'},lavender:{n:'Lavender Honey',p:20,c:'#c99a5a'},orange:{n:'Orange Blossom Honey',p:28,c:'#ff8f1f'}};
const FLOWERS={clover:{n:'Clover',img:'f_clover',price:40,lv:1,h:.17},sunflower:{n:'Sunflower',img:'f_sunflower',price:90,lv:2,h:.30},lavender:{n:'Lavender',img:'f_lavender',price:160,lv:3,h:.19},orange:{n:'Orange Blossom',img:'f_orange',price:260,lv:5,h:.21}};
const SLOTS=[];{const back=[.2,.335,.47,.605,.74,.875],front=[.1,.25,.4,.56,.72,.88];back.forEach(x=>SLOTS.push({x,y:.585,s:.8}));front.forEach(x=>SLOTS.push({x,y:.745,s:1}))}
const START_OPEN=[1,2,3,7,8,9];
const KEY='hf_save_v1';
let ST;
function fresh(){const p=Array(12).fill(null);p[2]={t:'hive',lv:1,honey:2.2,last:Date.now()};p[1]={t:'f',k:'clover'};p[3]={t:'f',k:'clover'};p[8]={t:'f',k:'clover'};
 return{coins:150,lv:1,xp:0,plots:p,open:START_OPEN.slice(),jars:{},orders:[],daily:'',seen:Date.now(),tut:1}}
try{ST=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!ST||!ST.plots)ST=fresh();
function save(){ST.seen=Date.now();try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}

// ---------- images
const IMG={};const names=['bg','hive','bee','wasp','jar','dipper','f_clover','f_lavender','f_sunflower','f_orange'];
const ready=Promise.all(names.map(n=>new Promise(r=>{const im=new Image();im.onload=()=>{IMG[n]=im;r()};im.onerror=r;im.src='img/'+n+(n==='bg'?'.jpg':'.png')})));

// ---------- canvas
const cv=$('c'),cx=cv.getContext('2d');let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0)}
addEventListener('resize',resize);resize();
const U=()=>Math.min(H,W*.48);// unit size
function slotPos(i){const s=SLOTS[i];const tall=H/W>.55;const y=tall?(s.s<1?.64:.80):s.y;return{x:s.x*W,y:y*H,s:s.s}}

// ---------- production
function flowerCounts(){const c={};for(const p of ST.plots)if(p&&p.t==='f')c[p.k]=(c[p.k]||0)+1;return c}
function nFlowers(){let n=0;for(const p of ST.plots)if(p&&p.t==='f')n++;return n}
function capOf(h){return 4+2*h.lv}
function rateOf(h){// jars per hour
 return (8+3*(h.lv-1))*(1+.12*Math.min(nFlowers(),12))}
function tickHives(){const now=Date.now();for(const p of ST.plots)if(p&&p.t==='hive'){const dt=(now-(p.last||now))/3600000;p.honey=Math.min(capOf(p),(p.honey||0)+dt*rateOf(p));p.last=now}}
function pickHoney(){const c=flowerCounts();const tot=Object.values(c).reduce((a,b)=>a+b,0);if(!tot)return 'wild';let r=rnd()*(tot+1.2);for(const k in c){r-=c[k];if(r<0)return k}return 'wild'}
function totalJars(){return Object.values(ST.jars).reduce((a,b)=>a+b,0)}

// ---------- XP / level
function xpNeed(){return Math.round(30*Math.pow(ST.lv,1.45))}
function addXp(n){ST.xp+=n;while(ST.xp>=xpNeed()){ST.xp-=xpNeed();ST.lv++;ST.coins+=50*ST.lv;const nu=Object.values(FLOWERS).filter(f=>f.lv===ST.lv).map(f=>T(f.n));
 setTimeout(()=>{toast('⭐ '+T('Level up!')+' '+T('Level')+' '+ST.lv+' · +'+(50*ST.lv)+' 🪙'+(nu.length?' · 🌸 '+nu.join(', '):''));burst(W/2,H*.4,'⭐',14)},300)}hud()}

// ---------- HUD / toast
function hud(){$('coins').textContent=fmt(ST.coins);$('jars').textContent=fmt(totalJars());$('lv').textContent=T('Level').slice(0,TR?3:2)+' '+ST.lv;$('xpB').firstElementChild.style.width=(ST.xp/xpNeed()*100)+'%';
 const ready=ST.orders.filter(o=>canDeliver(o)).length;const ob=document.querySelector('#dock [data-m=orders]');let bd=ob.querySelector('.bd');if(ready){if(!bd){bd=document.createElement('span');bd.className='bd';ob.appendChild(bd)}bd.textContent=ready}else if(bd)bd.remove()}
let toastT;function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}

// ---------- sound (tiny synth)
let AC=null;function snd(f,d,type,v){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.value=v||.08;o.connect(g);g.connect(AC.destination);const t=AC.currentTime;g.gain.setValueAtTime(v||.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d)}catch(e){}}
const SND={pop:()=>{snd(660,.12,'sine',.1);setTimeout(()=>snd(990,.1,'sine',.08),60)},coin:()=>{snd(1320,.1,'square',.04);setTimeout(()=>snd(1760,.12,'square',.04),70)},buzz:()=>snd(180,.25,'sawtooth',.03),err:()=>snd(160,.18,'triangle',.08)};

// ---------- particles / floating text
const parts=[];function burst(x,y,ch,n){for(let i=0;i<n;i++)parts.push({x,y,vx:(rnd()-.5)*260,vy:-120-rnd()*220,life:1,ch,s:16+rnd()*10})}
function floatTxt(x,y,txt){parts.push({x,y,vx:0,vy:-60,life:1.4,txt})}

// ---------- bees
const bees=[];
function syncBees(){const hives=ST.plots.map((p,i)=>p&&p.t==='hive'?i:-1).filter(i=>i>=0);
 for(let i=bees.length-1;i>=0;i--)if(!hives.includes(bees[i].home))bees.splice(i,1);
 for(const h of hives){const want=3+ST.plots[h].lv;let have=bees.filter(b=>b.home===h).length;while(have<want){bees.push(newBee(h));have++}while(have>want){bees.splice(bees.findIndex(b=>b.home===h),1);have--}}}
function hiveMouth(i){const p=slotPos(i),u=U()*p.s;return{x:p.x-u*.02,y:p.y-u*.06}}
function newBee(h){const m=hiveMouth(h);return{home:h,x:m.x,y:m.y,tx:m.x,ty:m.y,st:'in',t:rnd()*3,ph:rnd()*6,dir:1}}
function flowerTop(i){const p=slotPos(i),f=FLOWERS[ST.plots[i].k],u=U()*p.s;return{x:p.x+(rnd()-.5)*u*.18,y:p.y-u*f.h*(.55+rnd()*.3)}}
function stepBees(dt){const fl=ST.plots.map((p,i)=>p&&p.t==='f'?i:-1).filter(i=>i>=0);
 for(const b of bees){b.t-=dt;b.ph+=dt;
  if(b.st==='in'){if(b.t<=0){b.st='out';const m=hiveMouth(b.home);b.x=m.x;b.y=m.y;
    if(fl.length){const near=fl.sort(()=>rnd()-.5).sort((a,c)=>Math.abs(SLOTS[a].x-SLOTS[b.home].x)-Math.abs(SLOTS[c].x-SLOTS[b.home].x)).slice(0,4);const f=near[(rnd()*near.length)|0];const t=flowerTop(f);b.tx=t.x;b.ty=t.y}
    else{b.tx=m.x+(rnd()-.5)*U()*.8;b.ty=m.y-U()*(.2+rnd()*.3)}}
   continue}
  const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy),sp=U()*.42;
  if(b.st==='out'||b.st==='back'){if(d<4){if(b.st==='out'){b.st='sip';b.t=1+rnd()*2}else{b.st='in';b.t=.6+rnd()*1.6}}
   else{const k=Math.min(1,sp*dt/d);b.x+=dx*k;b.y+=dy*k+Math.sin(b.ph*5)*.6;if(Math.abs(dx)>1)b.dir=dx>0?1:-1}}
  else if(b.st==='sip'){b.x+=Math.sin(b.ph*3)*.3;b.y+=Math.cos(b.ph*4)*.3;if(b.t<=0){b.st='back';const m=hiveMouth(b.home);b.tx=m.x;b.ty=m.y}}}}

// ---------- wasp
let wasp=null,waspT=60+rnd()*60;
function stepWasp(dt){if(!wasp){waspT-=dt;if(waspT<=0){waspT=120+rnd()*120;const hs=ST.plots.map((p,i)=>p&&p.t==='hive'&&p.honey>=1?i:-1).filter(i=>i>=0);
  if(hs.length&&!$('panel').classList.contains('open')){const h=hs[(rnd()*hs.length)|0];wasp={h,x:W+40,y:H*.3,t:9,ph:0};toast(T('A wasp is after your honey! Tap it!'));SND.buzz()}}return}
 wasp.t-=dt;wasp.ph+=dt;const m=hiveMouth(wasp.h);const k=clamp(1-wasp.t/9,0,1);const tx=lerp(W+40,m.x+U()*.05,Math.min(1,k*1.15)),ty=lerp(H*.3,m.y-U()*.25,k)+Math.sin(wasp.ph*4)*8;wasp.x=tx;wasp.y=ty;
 if(wasp.t<=0){const p=ST.plots[wasp.h];if(p&&p.t==='hive'){p.honey=Math.max(0,p.honey*.5);save()}toast(T('The wasp stole some honey 😠'));SND.err();wasp.flee=1;wasp=null}}

// ---------- render
let time=0,last=performance.now(),sel=-1,placing=null,moving=-1;
function drawImg(im,x,y,h,opt){if(!im)return;const w=h*im.width/im.height;cx.save();cx.translate(x,y);if(opt&&opt.rot)cx.rotate(opt.rot);if(opt&&opt.sx)cx.scale(opt.sx,opt.sy||1);if(opt&&opt.a!=null)cx.globalAlpha=opt.a;cx.drawImage(im,-w/2,-h,w,h);cx.restore();return w}
function render(){const bg=IMG.bg;if(bg){const s=Math.max(W/bg.width,H/bg.height);const bw=bg.width*s,bh=bg.height*s;cx.drawImage(bg,(W-bw)/2,H-bh,bw,bh)}else{cx.fillStyle='#9fd46b';cx.fillRect(0,0,W,H)}
 const u=U();
 // slots
const ovl=[]; const order=SLOTS.map((s,i)=>i).sort((a,b)=>SLOTS[a].y-SLOTS[b].y);
 for(const i of order){const p=slotPos(i),it=ST.plots[i],open=ST.open.includes(i);
  // dirt patch
  cx.save();cx.translate(p.x,p.y);cx.scale(1,.32);cx.beginPath();cx.arc(0,0,u*.13*p.s,0,7);cx.fillStyle=open?(it?'rgba(110,70,25,.28)':'rgba(120,80,30,.22)'):'rgba(60,60,40,.12)';cx.fill();
  if((placing||moving>=0)&&open&&!it){cx.lineWidth=5;cx.strokeStyle='rgba(255,255,255,'+(.55+.35*Math.sin(time*5))+')';cx.setLineDash([10,8]);cx.stroke()}cx.restore();
  if(!open&&!it){cx.font=(16*p.s|0)+'px Barlow';cx.textAlign='center';cx.fillStyle='rgba(60,40,10,.55)';cx.fillText('🔒',p.x,p.y-4);continue}
  if(!it)continue;
  if(it.t==='f'){const f=FLOWERS[it.k];drawImg(IMG[f.img],p.x,p.y+u*.01*p.s,u*f.h*p.s,{rot:Math.sin(time*1.6+i)*.035})}
  else if(it.t==='hive'){const hh=u*(.27+.02*(it.lv-1))*p.s;const sq=1+Math.sin(time*2+i)*.01;drawImg(IMG.hive,p.x,p.y+u*.01*p.s,hh,{sx:sq,sy:2-sq});
   ovl.push([i,p,hh,it]);}
  if(moving===i){cx.save();cx.translate(p.x,p.y);cx.scale(1,.32);cx.beginPath();cx.arc(0,0,u*.15*p.s,0,7);cx.lineWidth=6;cx.strokeStyle='#ffcf3f';cx.stroke();cx.restore()}}

 for(const [i,p,hh,it] of ovl){const u=U();const full=it.honey>=capOf(it)-.01,fr=it.honey/capOf(it);
   const bw=u*.16*p.s,by=p.y-hh-u*.05;cx.fillStyle='rgba(255,248,228,.95)';rr(p.x-bw/2-3,by-3,bw+6,12,6);cx.fill();cx.fillStyle=full?'#ff9a00':'#ffc23a';rr(p.x-bw/2,by,bw*fr,6,3);cx.fill();
   cx.font='700 '+(12*p.s+2|0)+'px Barlow';cx.textAlign='center';cx.fillStyle='#5a3a08';cx.fillText('Lv'+it.lv,p.x+bw/2+18,by+7);
   if(it.honey>=1){const bob=Math.sin(time*4+i)*4*(full?1:.4);const bx=p.x,byy=by-8+bob;cx.beginPath();cx.arc(bx,byy-u*.05,u*.05,0,7);cx.fillStyle=full?'#fff3c4':'rgba(255,255,255,.85)';cx.fill();cx.lineWidth=3;cx.strokeStyle=full?'#ff9a00':'#f2c14e';cx.stroke();
    drawImg(IMG.jar,bx,byy-u*.012,u*.07);if(full){cx.font='700 12px Barlow';cx.fillStyle='#ff6a00';cx.fillText(Math.floor(it.honey)+'',bx+u*.05,byy-u*.08)}}}
 // bees
 for(const b of bees){if(b.st==='in')continue;const flap=Math.abs(Math.sin(b.ph*38));drawImg(IMG.bee,b.x,b.y+u*.025,u*.055,{sx:b.dir*(1),sy:.92+flap*.1})}
 // wasp
 if(wasp)drawImg(IMG.wasp,wasp.x,wasp.y,u*.11,{sx:1,sy:.92+Math.abs(Math.sin(wasp.ph*34))*.1,rot:Math.sin(wasp.ph*3)*.1});
 // particles
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.life-=1/60;if(q.life<=0){parts.splice(i,1);continue}q.x+=q.vx/60;q.y+=q.vy/60;if(!q.txt)q.vy+=420/60;cx.globalAlpha=Math.min(1,q.life*2);
  if(q.txt){cx.font='700 18px Barlow';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#fff';cx.strokeText(q.txt,q.x,q.y);cx.fillStyle='#b8650a';cx.fillText(q.txt,q.x,q.y)}else{cx.font=q.s+'px sans-serif';cx.fillText(q.ch,q.x,q.y)}cx.globalAlpha=1}}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function loop(){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;tickHives();stepBees(dt);stepWasp(dt);render();posHiveP();requestAnimationFrame(loop)}

// ---------- input
function hitSlot(x,y){const u=U();let best=-1,bd=1e9;for(let i=0;i<SLOTS.length;i++){const p=slotPos(i),it=ST.plots[i];const h=it?(it.t==='hive'?u*.3:u*FLOWERS[it.k].h)*p.s:u*.12;const w=u*.15*p.s;
  if(x>p.x-w&&x<p.x+w&&y>p.y-h-u*.08&&y<p.y+u*.06){const d=Math.abs(y-(p.y-h/2))+Math.abs(x-p.x);if(d<bd){bd=d;best=i}}}return best}
cv.addEventListener('pointerdown',e=>{const x=e.clientX,y=e.clientY;
 if(wasp&&Math.hypot(x-wasp.x,y-(wasp.y-U()*.05))<U()*.12){burst(wasp.x,wasp.y,'💨',6);floatTxt(wasp.x,wasp.y-20,'+5 🪙');ST.coins+=5;addXp(2);wasp=null;toast(T('Shoo! 🐝'));SND.pop();save();hud();return}
 const i=hitSlot(x,y);
 if(placing){if(i>=0&&ST.open.includes(i)&&!ST.plots[i]){doPlace(i)}else SND.err();return}
 if(moving>=0){if(i>=0&&ST.open.includes(i)&&!ST.plots[i]){ST.plots[i]=ST.plots[moving];ST.plots[moving]=null;moving=-1;$('place').style.display='none';SND.pop();syncBees();bees.forEach(b=>{if(b.home>=0){const m=hiveMouth(b.home);b.st='in';b.x=m.x;b.y=m.y}});save()}else if(i>=0&&ST.plots[i]){moving=i;$('placeT').textContent=T('Now tap an empty spot')}return}
 if(mode==='move'){if(i>=0&&ST.plots[i]){moving=i;$('placeT').textContent=T('Now tap an empty spot');SND.pop()}return}
 closeHiveP();
 if(i<0)return;const it=ST.plots[i];
 if(!ST.open.includes(i)){askLand(i);return}
 if(!it)return;
 if(it.t==='hive'){if(it.honey>=1)collect(i);else openHiveP(i)}
 else{const p=slotPos(i);burst(p.x,p.y-U()*.1,'🌸',4);SND.pop();tip(p.x,p.y-U()*FLOWERS[it.k].h*p.s-8,T(FLOWERS[it.k].n)+' → '+T(HONEY[it.k].n))}});
function collect(i){const it=ST.plots[i];const n=Math.floor(it.honey);if(n<1)return;it.honey-=n;const got={};for(let k=0;k<n;k++){const t=pickHoney();got[t]=(got[t]||0)+1;ST.jars[t]=(ST.jars[t]||0)+1}
 const p=slotPos(i);burst(p.x,p.y-U()*.3,'🍯',Math.min(10,n+2));floatTxt(p.x,p.y-U()*.36,'+'+n+' 🍯');addXp(n);SND.coin();
 if(ST.tut===1){ST.tut=2;setTimeout(()=>toast(TR?'Siparişler hazır! 📋 Siparişler\'e bak':'Orders are waiting! Check 📋 Orders'),1800)}save();hud()}
let tipT;function tip(x,y,s){const t=$('tip');t.textContent=s;t.style.left=x+'px';t.style.top=y+'px';t.style.display='block';clearTimeout(tipT);tipT=setTimeout(()=>t.style.display='none',1800)}

// hive popup
let hpI=-1;function openHiveP(i){hpI=i;const it=ST.plots[i];const up=upCost(it);const hp=$('hiveP');
 hp.innerHTML=`<b>${T('Hive')} · Lv ${it.lv}</b><div style="font-size:12px;opacity:.8">${T('Production')}: ${rateOf(it).toFixed(1)} ${T('jars')} / ${T('per hour')} · ${T('Capacity')}: ${capOf(it)}</div><div id="bar"><i style="width:${it.honey/capOf(it)*100}%"></i></div>
 <div class="row"><button id="hpUp">⬆ ${T('Upgrade')} · ${fmt(up)} 🪙</button><button id="hpAd" class="r">▶ ${T('Fill now')}</button></div>`;hp.style.display='block';posHiveP();SND.pop();
 $('hpUp').onclick=()=>{if(ST.coins<up){toast(T('Not enough coins'));SND.err();return}ST.coins-=up;it.lv++;syncBees();addXp(5);SND.coin();const p=slotPos(i);burst(p.x,p.y-U()*.2,'✨',10);save();hud();openHiveP(i)};
 $('hpAd').onclick=()=>showRewarded(()=>{it.honey=capOf(it);save();closeHiveP()})}
function upCost(it){return Math.round(120*Math.pow(it.lv,1.7))}
function posHiveP(){if(hpI<0)return;const p=slotPos(hpI);const hp=$('hiveP');hp.style.left=clamp(p.x,120,W-120)+'px';hp.style.top=(p.y-U()*.32*p.s)+'px'}
function closeHiveP(){hpI=-1;$('hiveP').style.display='none'}

// land
function landCost(){const n=ST.open.length-START_OPEN.length;return Math.round(400*Math.pow(1.7,n))}
function askLand(i){const c=landCost();openPanel(`<div class="ph"><h2>🌱 ${T('Unlock this land')}</h2><span class="x" data-close>✕</span></div><div style="text-align:center;padding:10px"><div class="pr" data-land="${i}" style="font-size:18px;padding:8px 18px;cursor:pointer">🔓 ${fmt(c)} 🪙</div></div>`)}

// ---------- panels
let mode='';const panel=$('panel');
function openPanel(h){panel.innerHTML=h;panel.classList.add('open');closeHiveP()}
function closePanel(){panel.classList.remove('open');mode='';setDock()}
function setDock(){document.querySelectorAll('#dock button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode))}
document.querySelectorAll('#dock button').forEach(b=>b.onclick=()=>{const m=b.dataset.m;SND.pop();
 if(m==='move'){if(mode==='move'){mode='';moving=-1;$('place').style.display='none'}else{closePanel();mode='move';moving=-1;$('placeT').textContent=T('Pick something to move');$('place').style.display='flex'}setDock();return}
 if(mode===m&&panel.classList.contains('open')){closePanel();return}mode=m;setDock();if(m==='shop')openShop('hives');else if(m==='orders')openOrders();else if(m==='pantry')openPantry()});
$('placeX').onclick=()=>{placing=null;moving=-1;mode='';$('place').style.display='none';setDock()};
let shopTab='hives';
function hiveCost(){const n=ST.plots.filter(p=>p&&p.t==='hive').length;return Math.round(250*Math.pow(1.9,n-1))}
function openShop(tab){shopTab=tab||shopTab;let g='';
 if(shopTab==='hives'){g=`<div class="card" data-buy="hive"><img src="img/hive.png"><div class="nm">${T('Beehive')}</div><div class="sm">${2+1} 🐝 · ${T('Capacity')} 6</div><div class="pr">${fmt(hiveCost())} 🪙</div></div>`}
 else{g=Object.entries(FLOWERS).map(([k,f])=>{const lk=f.lv>ST.lv;return `<div class="card ${lk?'lock':''}" ${lk?'data-lock="'+f.lv+'"':'data-buy="'+k+'"'}><img src="img/${f.img}.png"><div class="nm">${T(f.n)}</div><div class="sm">🍯 ${T(HONEY[k].n)}</div>${lk?`<div class="pr off">🔒 ${T('Level')} ${f.lv}</div>`:`<div class="pr">${fmt(f.price)} 🪙</div>`}</div>`}).join('')}
 openPanel(`<div class="ph"><h2>🛒 ${T('Shop')}</h2><div class="tabs" style="margin:0"><span data-tab="hives" class="${shopTab==='hives'?'on':''}">${T('Hives')}</span><span data-tab="flowers" class="${shopTab==='flowers'?'on':''}">${T('Flowers')}</span></div><span class="x" data-close>✕</span></div><div class="grid">${g}</div><div class="hint">${T('Bees visit flowers near the hives. More flowers = faster honey, and each flower gives its own honey.')}</div>`)}
function startPlace(what){if(!ST.open.some(i=>!ST.plots[i])){toast(TR?'Boş yer yok. Yeni arazi aç 🔒':'No free spot. Unlock more land 🔒');SND.err();return false}placing=what;closePanel();$('placeT').textContent=T('Tap an empty spot');$('place').style.display='flex';return true}
function doPlace(i){const w=placing;let cost=w==='hive'?hiveCost():FLOWERS[w].price;if(ST.coins<cost){toast(T('Not enough coins'));SND.err();placing=null;$('place').style.display='none';return}
 ST.coins-=cost;ST.plots[i]=w==='hive'?{t:'hive',lv:1,honey:0,last:Date.now()}:{t:'f',k:w};addXp(w==='hive'?10:3);const p=slotPos(i);burst(p.x,p.y-30,w==='hive'?'🐝':'🌸',10);SND.coin();syncBees();
 if(w!=='hive'&&ST.coins>=FLOWERS[w].price&&ST.open.some(j=>!ST.plots[j])){placing=w}else{placing=null;$('place').style.display='none'}save();hud()}
panel.addEventListener('click',e=>{const t=e.target.closest('[data-close],[data-tab],[data-buy],[data-lock],[data-sell],[data-sellall],[data-deliver],[data-skip],[data-land],[data-daily]');if(!t)return;
 if(t.dataset.close!==undefined){closePanel();return}
 if(t.dataset.tab){SND.pop();openShop(t.dataset.tab);return}
 if(t.dataset.lock){toast(T('Unlocks at level')+' '+t.dataset.lock);SND.err();return}
 if(t.dataset.buy){const w=t.dataset.buy;const cost=w==='hive'?hiveCost():FLOWERS[w].price;if(ST.coins<cost){toast(T('Not enough coins'));SND.err();return}startPlace(w);return}
 if(t.dataset.sell){const k=t.dataset.sell;if(!ST.jars[k])return;ST.jars[k]--;ST.coins+=HONEY[k].p;SND.coin();save();hud();openPantry();return}
 if(t.dataset.sellall!==undefined){const k=t.dataset.sellall;const n=ST.jars[k]||0;ST.coins+=n*HONEY[k].p;ST.jars[k]=0;SND.coin();save();hud();openPantry();return}
 if(t.dataset.deliver){deliver(+t.dataset.deliver);return}
 if(t.dataset.skip){ST.orders.splice(+t.dataset.skip,1);fillOrders();save();openOrders();return}
 if(t.dataset.land){const c=landCost();if(ST.coins<c){toast(T('Not enough coins'));SND.err();return}ST.coins-=c;ST.open.push(+t.dataset.land);addXp(8);SND.coin();save();hud();closePanel();const p=slotPos(+t.dataset.land);burst(p.x,p.y,'🌱',10)}});

// pantry
function openPantry(){const ks=Object.keys(HONEY).filter(k=>ST.jars[k]>0);
 const g=ks.length?ks.map(k=>`<div class="card"><img src="img/jar.png" style="filter:hue-rotate(${({wild:0,clover:8,sunflower:-8,lavender:-25,orange:-15})[k]}deg)"><div class="nm">${T(HONEY[k].n)}</div><div class="sm">×${ST.jars[k]} · ${HONEY[k].p} 🪙</div><div class="pr" data-sell="${k}">${T('Sell')} +${HONEY[k].p}</div> <div class="pr g" data-sellall="${k}">${T('Sell all')}</div></div>`).join(''):`<div class="hint" style="grid-column:1/-1;font-size:15px">${T('Your pantry is empty. Collect honey from your hives!')}</div>`;
 openPanel(`<div class="ph"><h2>🍯 ${T('Pantry')}</h2><span class="x" data-close>✕</span></div><div class="grid">${g}</div>`)}

// orders
const WHO=['🐻','👵','🧑‍🍳','👨‍🌾','🦊','🧁','👧','🐰'];
function availTypes(){const t=['wild'];for(const k in FLOWERS)if(FLOWERS[k].lv<=ST.lv&&(flowerCounts()[k]||ST.lv>=FLOWERS[k].lv+1))t.push(k);if(nFlowers())t.push(...Object.keys(flowerCounts()));return [...new Set(t)]}
function newOrder(){const ts=availTypes().sort(()=>rnd()-.5).slice(0,1+(ST.lv>=3?(rnd()*2|0):0)+(ST.lv>=6&&rnd()<.4?1:0));const need={};let val=0;
 for(const k of ts){const q=1+((rnd()*(2+ST.lv*.6))|0);need[k]=q;val+=q*HONEY[k].p}return{who:WHO[(rnd()*WHO.length)|0],need,coins:Math.round(val*1.7+10),xp:Math.round(val*.25+4)}}
function fillOrders(){while(ST.orders.length<3)ST.orders.push(newOrder())}
function canDeliver(o){return Object.entries(o.need).every(([k,q])=>(ST.jars[k]||0)>=q)}
function openOrders(){fillOrders();const h=ST.orders.map((o,i)=>{const ok=canDeliver(o);return `<div class="ord"><div style="font-size:30px">${o.who}</div><div class="need">${Object.entries(o.need).map(([k,q])=>`<span class="${(ST.jars[k]||0)>=q?'ok':''}"><img src="img/jar.png">${T(HONEY[k].n)} ${Math.min(q,ST.jars[k]||0)}/${q}</span>`).join('')}</div>
 <div style="text-align:right"><div style="font-weight:700;font-size:13px">+${o.coins} 🪙 · +${o.xp} ⭐</div>${ok?`<div class="pr g" data-deliver="${i}">${T('Deliver')}</div>`:`<div class="pr off" data-skip="${i}">${T('Skip')} ✕</div>`}</div></div>`}).join('');
 openPanel(`<div class="ph"><h2>📋 ${T('Orders')}</h2><span class="x" data-close>✕</span></div>${h}<div class="hint">${T('Deliver orders for big rewards. New orders arrive all the time.')}</div>`);save();hud()}
function deliver(i){const o=ST.orders[i];if(!o||!canDeliver(o)){toast(T('Need more honey'));SND.err();return}for(const [k,q] of Object.entries(o.need))ST.jars[k]-=q;ST.coins+=o.coins;ST.orders.splice(i,1);fillOrders();toast('🚚 '+T('Order delivered!')+' +'+o.coins+' 🪙');SND.coin();burst(W/2,H/2,'🪙',14);addXp(o.xp);save();hud();openOrders()}

// ---------- rewarded ads (demo on web)
function showRewarded(cb){const ov=$('adov');let n=5;$('adT').textContent=n;$('adMsg').textContent=T('Playing video…');ov.classList.add('on');const it=setInterval(()=>{n--;$('adT').textContent=Math.max(n,0);if(n<=0){clearInterval(it);$('adMsg').textContent=T('Reward earned! 🎉');setTimeout(()=>{ov.classList.remove('on');cb()},700)}},1000)}

// ---------- boot
ready.then(()=>{resize();fillOrders();syncBees();hud();
 if(/[?&]test\b/.test(location.search)){ST.coins=Math.max(ST.coins,99999);ST.lv=Math.max(ST.lv,6);save();hud()}
 if(ST.tut===1)setTimeout(()=>toast(T('Welcome to your honey farm! Tap the hive to collect honey.')),800);
 loop()});
setInterval(save,15000);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
window.HF={get ST(){return ST},collect,openShop,openOrders,openPantry};
