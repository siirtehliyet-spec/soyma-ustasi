'use strict';
// ================= Sultan Match — match-3 prototype =================
const $=id=>document.getElementById(id);
const rnd=Math.random,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sleep=ms=>new Promise(r=>setTimeout(r,ms/(window.SPEED||1)));
const COLS=8,ROWS=9,NC=5;
const KEY='sm_save_v2';
let SV;try{SV=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!SV||typeof SV!=='object'||Array.isArray(SV))SV={lvl:1,stars:0,coins:200,tasks:{},hammer:3,shuffle:2};
// eksik ya da bozuk alanlı eski kayıt oyunu düşürmesin
(()=>{const N=['lvl','stars','coins','hammer','shuffle','dagger','cannon'];N.forEach(k=>{if(SV[k]!=null){const n=Math.floor(+SV[k]);SV[k]=isFinite(n)&&n>0?n:0}});if(!SV.lvl)SV.lvl=1;SV.stars=SV.stars||0;SV.coins=SV.coins||0;['hammer','shuffle','dagger','cannon'].forEach(k=>SV[k]=SV[k]||0);['tasks','bc','seen'].forEach(k=>{if(k==='tasks'?(!SV[k]||typeof SV[k]!=='object'):(SV[k]!=null&&typeof SV[k]!=='object'))SV[k]={}})})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};

// ---------- sound
let AC=null;function snd(f,d,t,v){return tone(f,d,t,v);try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;o.connect(g);g.connect(AC.destination);const n=AC.currentTime;g.gain.setValueAtTime(v||.07,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.start(n);o.stop(n+d)}catch(e){}}
let combo=0;
// ---- synth audio engine (Hicaz makamı, ud tınısı)
const AU={buf:{},mv:.9};window.VOLM=(()=>{const v=localStorage.getItem('sm_vm');return v==null?60:+v})();window.VOLS=(()=>{const v=localStorage.getItem('sm_vs');return v==null?90:+v})();function ac(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();AU.out=AC.createDynamicsCompressor();AU.out.connect(AC.destination)}if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{});return AC}
const HZ=[293.66,311.13,369.99,392,440,466.16,523.25,587.33,622.25,739.99,783.99,880,932.33,1046.5,1174.66];
function pluck(f,v,dur,bright){try{const a=ac(),sr=a.sampleRate,N=Math.floor(sr*(dur||1)),key=f.toFixed(1)+'|'+(bright||0)+'|'+N;let b=AU.buf[key];if(!b){b=a.createBuffer(1,N,sr);const d=b.getChannelData(0),P=Math.max(2,Math.round(sr/f));const ring=new Float32Array(P);for(let i=0;i<P;i++)ring[i]=Math.random()*2-1;let idx=0,lp=0;const damp=bright?.996:.992;for(let i=0;i<N;i++){const x=ring[idx],nx=ring[(idx+1)%P];const y=damp*.5*(x+nx);ring[idx]=y;idx=(idx+1)%P;lp=lp*.3+y*.7;d[i]=(bright?y:lp)*(i<40?i/40:1)}AU.buf[key]=b}
 const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=(v||.4)*AU.mv;s.connect(g);g.connect(AU.out);s.start()}catch(e){}}
function tone(f,d,type,v,f2,delay){try{const a=ac(),t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((v||.1)*AU.mv,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(AU.out);o.start(t);o.stop(t+d+.05)}catch(e){}}
function noise(d,v,type,f0,f1,q,delay){try{const a=ac(),t=a.currentTime+(delay||0),N=Math.floor(a.sampleRate*d),b=a.createBuffer(1,N,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<N;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type=type||'bandpass';fl.frequency.setValueAtTime(f0||1000,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+d);fl.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime((v||.2)*AU.mv,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(fl);fl.connect(g);g.connect(AU.out);s.start(t)}catch(e){}}
function drum(v,delay){tone(160,.25,'sine',v||.35,55,delay);noise(.08,(v||.35)*.5,'highpass',2500,null,.7,delay)}
const SND={
 swap:()=>{noise(.18,.12,'bandpass',600,2400,1.2)},
 pop:()=>{const n=HZ[Math.min(HZ.length-1,4+combo)]||880;pluck(n,.45,.9,1);tone(n*2,.25,'sine',.05);noise(.05,.06,'highpass',5000)},
 bad:()=>{tone(220,.12,'triangle',.12,180);tone(207,.16,'triangle',.1,170,.09)},
 boom:()=>{tone(130,.6,'sine',.5,38);noise(.9,.45,'lowpass',1800,120,.8);noise(.25,.2,'bandpass',3000,800,1)},
 rocket:()=>{noise(.6,.25,'bandpass',500,4500,2);tone(300,.5,'sawtooth',.03,1200)},
 zap:()=>{for(let i=0;i<6;i++)tone(600+Math.random()*1800,.08,'square',.035,null,i*.045);noise(.5,.18,'highpass',3000,9000,.8);[0,2,4,7].forEach((k,i)=>tone(HZ[k+5]*2,.4,'sine',.05,null,.05+i*.05))},
 ice:()=>{noise(.25,.22,'highpass',4000,null,.8);[0,3,5].forEach((k,i)=>tone(2200+k*330,.35,'sine',.06,null,i*.03))},
 chain:()=>{[1,1.47,2.09].forEach((m,i)=>tone(900*m,.4,'triangle',.07,null,i*.02));noise(.12,.15,'bandpass',2500,null,3)},
 crack:(v)=>{noise(.2,.3,'bandpass',v?1400:700,v?500:250,1.5);noise(.06,.2,'highpass',3000);if(v)[0,1].forEach(i=>tone(1800+i*400,.2,'triangle',.04,null,.03+i*.04))},
 special:()=>{[0,2,4,7,9].forEach((k,i)=>setTimeout(()=>pluck(HZ[k+2],.3,.8,1),i*35));[0,2,4,7,9].forEach((k,i)=>tone(HZ[k+5]*2,.3,'sine',.05,null,i*.05));noise(.5,.08,'bandpass',800,6000,2)},
 combo:()=>{[0,1,2,3,4,5,7].forEach((k,i)=>setTimeout(()=>pluck(HZ[k+4],.3,.7,1),i*40))},
 click:()=>{tone(700,.07,'triangle',.1,500);noise(.03,.08,'bandpass',2000)},
 win:()=>{const mel=[4,7,9,11,9,11,14];mel.forEach((k,i)=>setTimeout(()=>{pluck(HZ[Math.min(14,k)],.5,1.2,1);if(i%2===0)drum(.3)},i*150));setTimeout(()=>{[7,11,14].forEach(k=>pluck(HZ[k],.4,1.6,1));drum(.45);noise(1.2,.06,'highpass',6000)},mel.length*150)},
 lose:()=>{[9,7,5,4,1,0].forEach((k,i)=>setTimeout(()=>pluck(HZ[k],.35,1.2),i*190))}};

// ---------- art (procedural 3D-shaded; Gemini art can replace SPRITE entries later)
const COLORS=['#ff3b3b','#2f7bff','#ffc21a','#2fcf5a','#a24dff','#ff9a2a','#ff6fb0','#f4f0ff'];const KG='RBYGPOKWKYROWBROOORGGBYPRWYRBWPGRYOWOBORYBGO';const GC={R:'#ff3b3b',B:'#2f7bff',Y:'#ffc21a',G:'#2fcf5a',P:'#a24dff',O:'#ff9a2a',K:'#ff6fb0',W:'#f4f0ff'};for(let i=8;i<44;i++)COLORS[i]=GC[KG[i]];
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const SPRITE={},SZ=160;
function makeSprite(key,draw){const c=document.createElement('canvas');c.width=c.height=SZ;const g=c.getContext('2d');g.translate(SZ/2,SZ/2);g.scale(SZ/128,SZ/128);draw(g);SPRITE[key]=c}
// glossy 3D body: path() must build a path; cols=[light,mid,dark,rim]
function gloss(g,path,cols,opt){opt=opt||{};
 g.save();g.shadowColor='rgba(20,0,40,.45)';g.shadowBlur=10;g.shadowOffsetY=7;path(g);g.fillStyle=cols[2];g.fill();g.restore();
 g.save();path(g);g.clip();
 let gr=g.createLinearGradient(-40,-50,40,50);gr.addColorStop(0,cols[0]);gr.addColorStop(.45,cols[1]);gr.addColorStop(1,cols[2]);g.fillStyle=gr;g.fillRect(-70,-70,140,140);
 // bottom bounce light
 gr=g.createRadialGradient(10,60,2,10,60,60);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(-70,-70,140,140);
 // rim shade
 path(g);g.lineWidth=14;g.strokeStyle='rgba(0,0,0,.22)';g.stroke();
 // top gloss band
 gr=g.createLinearGradient(0,-55,0,0);gr.addColorStop(0,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(-6,-26,(opt.bw||36),(opt.bh||20),-.25,0,7);g.fill();
 if(opt.inner)opt.inner(g);
 g.restore();
 g.save();path(g);g.lineWidth=3;g.strokeStyle=cols[3]||'rgba(255,255,255,.5)';g.stroke();g.restore();
 // specular
 g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(-20,-28,8,5,-.6,0,7);g.fill();g.beginPath();g.arc(-6,-34,2.6,0,7);g.fill()}
function buildSprites(){
 makeSprite('p0',g=>gloss(g,g=>rr(g,-44,-42,88,86,24),['#ffb0a8','#ff3b3b','#a8001a','#ffd0c8'],{inner:g=>{g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<30;i++){g.beginPath();g.arc(-38+((i*37)%76),-36+((i*53)%72),1.8,0,7);g.fill()}}}));
 makeSprite('p1',g=>gloss(g,g=>{g.beginPath();g.arc(0,0,46,0,7)},['#9cc6ff','#2f7bff','#0a2a8a','#cfe3ff'],{inner:g=>{g.fillStyle='#fff';g.beginPath();g.arc(2,4,27,0,7);g.fill();g.fillStyle='#62b8ff';g.beginPath();g.arc(2,4,19,0,7);g.fill();g.fillStyle='#071433';g.beginPath();g.arc(2,4,10,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(-3,-1,3.5,0,7);g.fill()}}));
 makeSprite('p2',g=>gloss(g,g=>{g.beginPath();g.arc(0,0,45,0,7)},['#fff6a8','#ffc21a','#b06a00','#fff2b0'],{inner:g=>{g.lineWidth=4;g.strokeStyle='rgba(255,240,160,.9)';g.beginPath();g.arc(0,0,35,0,7);g.stroke();g.fillStyle='#c98200';g.beginPath();g.arc(-2,3,21,0,7);g.fill();g.fillStyle='#ffd24a';g.beginPath();g.arc(6,0,18,0,7);g.fill();g.fillStyle='#c98200';star(g,18,4,8,3.5)}}));
 makeSprite('p3',g=>gloss(g,g=>{g.beginPath();g.moveTo(0,46);g.bezierCurveTo(-46,26,-48,-16,-32,-42);g.lineTo(-14,-20);g.lineTo(0,-48);g.lineTo(14,-20);g.lineTo(32,-42);g.bezierCurveTo(48,-16,46,26,0,46);g.closePath()},['#b8ffc0','#2fcf5a','#0a6a2a','#d8ffd8'],{bw:26,bh:16,inner:g=>{g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;g.beginPath();g.moveTo(0,40);g.lineTo(0,-24);g.moveTo(0,10);g.lineTo(-20,-14);g.moveTo(0,10);g.lineTo(20,-14);g.stroke()}}));
 makeSprite('p4',g=>gloss(g,g=>{g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;g.lineTo(Math.cos(a)*48,Math.sin(a)*48)}g.closePath()},['#e6c4ff','#a24dff','#4a0a8a','#f0dcff'],{inner:g=>{g.fillStyle='#fff';for(let i=0;i<6;i++){g.save();g.translate(2,4);g.rotate(i*Math.PI/3);g.beginPath();g.ellipse(0,-14,6,12,0,0,7);g.fill();g.restore()}g.fillStyle='#ffd24a';g.beginPath();g.arc(2,4,7,0,7);g.fill()}}));
 makeSprite('rh',g=>rocket(g));makeSprite('rv',g=>{g.rotate(Math.PI/2);rocket(g)});
 makeSprite('bomb',g=>{gloss(g,g=>{g.beginPath();g.arc(0,8,40,0,7)},['#9a9ab0','#3a3a50','#0a0a14','#b0b0c8']);g.fillStyle='#e0b04a';rr(g,-11,-38,22,14,4);g.fill();g.strokeStyle='#7a4a18';g.lineWidth=5;g.beginPath();g.moveTo(0,-38);g.quadraticCurveTo(12,-54,26,-50);g.stroke();g.fillStyle='#fff3a0';star(g,28,-52,13,5);g.fillStyle='#ff9a00';star(g,28,-52,7,3)});
 makeSprite('light',g=>{const gr=g.createRadialGradient(0,0,2,0,0,52);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#bfe9ff');gr.addColorStop(.75,'#3a6aff');gr.addColorStop(1,'rgba(40,60,255,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,52,0,7);g.fill();
  gloss(g,g=>{g.beginPath();g.arc(0,0,38,0,7)},['#e8f6ff','#5aa8ff','#1a2a9a','#fff'],{inner:g=>{for(let i=0;i<5;i++){g.fillStyle=COLORS[i];g.beginPath();g.arc(Math.cos(i*1.2566)*22,Math.sin(i*1.2566)*22,7,0,7);g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(0,0,12,0,7);g.fill();g.fillStyle='#0a1a5a';g.beginPath();g.arc(0,0,6,0,7);g.fill()}})});
 makeSprite('box1',g=>crate(g,'#f0bf74','#a8682a'));makeSprite('box2',g=>crate(g,'#c8904a','#6a3a12',1));
 makeSprite('spark',g=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?10:58;g.lineTo(Math.cos(a)*d,Math.sin(a)*d)}g.closePath();g.fill();const gr=g.createRadialGradient(0,0,0,0,0,30);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,30,0,7);g.fill()});
}
function star(g,x,y,R,r){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r:R;g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.closePath();g.fill()}
function rocket(g){gloss(g,g=>rr(g,-36,-17,64,34,15),['#ffb0a0','#ff3a2a','#8a0a0a','#ffd0c8'],{bw:30,bh:9,inner:g=>{g.fillStyle='#ffd24a';g.fillRect(-36,-17,9,34);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(-12,-17,7,34)}});
 g.fillStyle='#ffd24a';g.beginPath();g.moveTo(27,-15);g.quadraticCurveTo(52,0,27,15);g.fill();g.fillStyle='#fff6c0';g.beginPath();g.ellipse(34,-5,5,3,0,0,7);g.fill();
 g.fillStyle='#ff8a00';g.beginPath();g.moveTo(-36,-12);g.lineTo(-56,0);g.lineTo(-36,12);g.fill();g.fillStyle='#ffe066';g.beginPath();g.moveTo(-36,-6);g.lineTo(-46,0);g.lineTo(-36,6);g.fill()}
function crate(g,c1,c2,iron){gloss(g,g=>rr(g,-52,-52,104,104,14),[c1,c1,c2,'#ffe0b0'],{bw:40,bh:14,inner:g=>{g.strokeStyle=c2;g.lineWidth=8;rr(g,-44,-44,88,88,8);g.stroke();g.beginPath();g.moveTo(-40,-40);g.lineTo(40,40);g.moveTo(40,-40);g.lineTo(-40,40);g.stroke();
 if(iron){g.fillStyle='#c8ccd6';for(const [x,y] of [[-38,-38],[38,-38],[-38,38],[38,38]]){g.beginPath();g.arc(x,y,7,0,7);g.fill()}g.fillStyle='#8a8f9a';g.fillRect(-52,-6,104,12)}}})}


// Gemini art (high quality) — replaces procedural sprites when loaded
const SIMG={},FXI={};const pops=[];const fxs=[];let lastAct=performance.now(),hintT=0,hintMv=null;
['fx_boom','fx_spark','fx_orb','fx_smoke','fx_embers','fx_ring','fx_bolt','fx_rays'].forEach(k=>{const im=new Image();im.onload=()=>{FXI[k]=im;if(k==='fx_spark')SPRITE.spark=im};im.src='img/'+k+'.png?v=1'});
let DEL=0;const at=(d,fn)=>{if(d<=.008)return fn();const G=grid;setTimeout(()=>{if(G===grid)fn()},d*1000)};
function bfx(k,x,y,o){const f=Object.assign({k,x,y,t:0,dur:.5,s0:CS*.4,s1:CS*1.4,rot:Math.random()*6,vr:0,add:1,a0:1},o||{});if(DEL)f.delay=(f.delay||0)+DEL;fxs.push(f)}
const AV={cur:'sultan',prev:null,t:1,kick:0};function mood(k,ms){if(!SIMG[k])return;AVA.set(k);if(AV.cur!==k){AV.prev=AV.cur;AV.pt=AV.s;AV.cur=k;AV.t=0;AV.kick=1;AV.s=performance.now()/1000}clearTimeout(mood.t);if(k!=='sultan')mood.t=setTimeout(()=>mood('sultan'),Math.max(ms||0,4500))}
const SANI={},AMAP={sultan:'idle',sultan_win:'win',sultan_sad:'sad'};['idle','win','sad'].forEach(k=>{const im=new Image();im.onload=()=>{SANI[k]=im};im.src='img/an_'+k+'.webp?v=1'});
function aniFrame(g,k,f,x,y,w,h,a){const im=SANI[k];if(!im)return false;f=Math.max(0,Math.min(119,f|0));g.globalAlpha=a==null?1:a;g.drawImage(im,(f%12)*240,Math.floor(f/12)*240,240,240,x,y,w,h);g.globalAlpha=1;return true}
function aniDraw(g,k,t,x,y,w,h,a){return aniFrame(g,AMAP[k]||k,Math.floor(Math.max(0,t)*12)%120,x,y,w,h,a)}
function Anim(){return{k:'idle',p:0,dir:1,cyc:0,full:0,pk:null,pf:0,fa:1,last:0,
 set(m){const k=AMAP[m]||m;if(k==='idle'||k===this.k)return;this.pk=this.k;this.pf=this.p;this.fa=0;this.k=k;this.p=0},
 draw(g,x,y,w,h){const t=performance.now()/1000,dt=Math.min(.1,this.last?t-this.last:0);this.last=t;if(!SANI.idle)return false;
  if(this.k==='idle'){if(this.full){this.p+=dt*12;if(this.p>=119){this.p=0;this.full=0;this.cyc=0}}else{this.p+=dt*9*this.dir;if(this.p>=20){this.p=20;this.dir=-1}if(this.p<=0){this.p=0;this.dir=1;if(++this.cyc>=3)this.full=1}}}
  else{this.p+=dt*(this.k==='win'?18:16);if(this.p>=119){this.pk=this.k;this.pf=119;this.fa=0;this.k='idle';this.p=0;this.dir=1;this.cyc=0;this.full=0}}
  if(this.fa<1){this.fa=Math.min(1,this.fa+dt/.3);if(this.pk)aniFrame(g,this.pk,this.pf,x,y,w,h,1)}
  aniFrame(g,this.k,this.p,x,y,w,h,this.pk&&this.fa<1?this.fa:1);return true}}}
const AVA=Anim(),HMA=Anim();
(function msulLoop(){document.querySelectorAll('canvas[data-an]').forEach(c=>{if(!c.A){c.A=Anim();c.A.set(c.dataset.an)}const g=c.getContext('2d');g.clearRect(0,0,240,240);c.A.draw(g,0,0,240,240)});requestAnimationFrame(msulLoop)})();
function poseDraw(g,k,S,a,dy,sc){const im=SIMG[k];if(!im||a<=0)return;const ar=im.naturalWidth/im.naturalHeight;let h=S*sc,w=h*ar;if(w>S*.98){w=S*.98;h=w/ar}g.globalAlpha=a;g.drawImage(im,(S-w)/2,S-h+dy,w,h);g.globalAlpha=1}
(function avLoop(){const a=$('avatar');if(a&&$('game').classList.contains('on')){const g=a.getContext('2d'),t=performance.now()/1000;AV.t=Math.min(1,AV.t+1/60/.42);
 g.clearRect(0,0,148,148);const gr=g.createLinearGradient(0,0,0,148);gr.addColorStop(0,'#5aa0f0');gr.addColorStop(1,'#1c4c9a');g.fillStyle=gr;g.fillRect(0,0,148,148);
 const u=AV.t;let sx=1,sy=1,dy=0;if(u<.25){const q=u/.25;sy=1-.22*q;sx=1+.12*q}else{const q=(u-.25)/.75,sp=Math.exp(-4*q)*Math.cos(q*14);sy=1+.18*sp;sx=1-.1*sp;dy=-Math.max(0,Math.sin(q*Math.PI))*10*(1-q)}
 if(SANI.idle){AVA.draw(g,-6,2,160,160)}else{
 const k=(u<.25&&AV.prev)?AV.prev:AV.cur,br=1+Math.sin(t*2.4)*.015;g.save();g.translate(74,148);g.scale(sx*br,sy*br);g.translate(-74,-148);poseDraw(g,k,148,1,dy,1);g.restore()}}requestAnimationFrame(avLoop)})();
function findMove(){for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(!p||p.sp)continue;for(const [dr,dc] of [[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(!inB(r2,c2)||!grid[r2][c2]||grid[r2][c2].sp||locked(r,c)||locked(r2,c2))continue;swapRaw(r,c,r2,c2);const ok=findGroups().length>0;swapRaw(r,c,r2,c2);if(ok)return [r,c,r2,c2]}}return null}

// en iyi hamle: en büyük / özel taş çıkaran eşleşme; [r,c]=kayacak taş, [r2,c2]=gideceği yer
function bestHint(){let B=null,bs=-1;for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(!grid[r][c]||grid[r][c].sp)continue;for(const [dr,dc] of [[0,1],[1,0],[0,-1],[-1,0]]){const r2=r+dr,c2=c+dc;if(!inB(r2,c2)||!grid[r2][c2]||grid[r2][c2].sp||grid[r2][c2].k===grid[r][c].k||locked(r,c)||locked(r2,c2))continue;swapRaw(r,c,r2,c2);const g=findGroups().find(G=>G.cells.some(([y,x])=>y===r2&&x===c2));swapRaw(r,c,r2,c2);if(!g)continue;const sp=specialFor(g),sc=g.cells.length+(sp?3:0)+(sp==='light'?4:0)+r*.05;if(sc>bs){bs=sc;const m=[r,c,r2,c2];m.dr=dr;m.dc=dc;m.on=new Set(g.cells.filter(([y,x])=>!(y===r2&&x===c2)).map(([y,x])=>y*100+x));m.on.add(r*100+c);m.area=new Set(g.cells.map(([y,x])=>y*100+x));m.area.add(r*100+c);B=m}}}return B}
function loadArt(){const keys=['t_carpet','p5','p6','p7','ice1','ice2','chain','vase','vase2','marble','cin1','cin2','drop','bal','kafes1','kafes2','p0','p1','p2','p3','p4',...Array.from({length:36},(_,i)=>'p'+(i+8)),'rh','bomb','light','box1','box2','sultan','sultan_sad','sultan_win'];let n=0;
 keys.forEach(k=>{const im=new Image();im.onload=()=>{SIMG[k]=im;if(k==='sultan')$('sultan').classList.add('ok');
  if(k==='t_carpet'){const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(im,20,20,216,216);SPRITE.carpet=c}
  if(/^(p\d+|rh|bomb|light|box\d|ice\d|chain|vase2?|marble|cin\d|drop|bal|kafes\d)$/.test(k)){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const pad=/^(box|ice|marble|vase|chain|cin|bal|kafes)/.test(k)?0:(k==='light'?3:/^p/.test(k)?5:7);g.drawImage(im,pad,pad,256-2*pad,256-2*pad);SPRITE[k]=c;
   if(k==='rh'){const v=document.createElement('canvas');v.width=v.height=256;const q=v.getContext('2d');q.translate(128,128);q.rotate(-Math.PI/2);q.drawImage(c,-128,-128);SPRITE.rv=v}}
  if(++n===keys.length)artReady()};im.onerror=()=>{if(++n===keys.length)artReady()};im.src='img/'+k+'.png?v=4'})}
function artReady(){$('sultan').classList.add('ok');const a=$('avatar').getContext('2d');a.clearRect(0,0,148,148);a.fillStyle='#2a6fb4';a.fillRect(0,0,148,148);drawSultan(a,148);if(typeof goals!=='undefined'&&goals&&goals.length)try{goals.forEach((g,i)=>{const c=$('gI'+i).getContext('2d');c.clearRect(0,0,72,72);{const sp=goalSpr(g);if(sp)c.drawImage(sp,4,4,64,64)}})}catch(e){}}
// sultan portrait (procedural fallback)
function drawSultan(g,S,blink){const si=SIMG.sultan;if(si&&si.complete&&si.naturalWidth){const h=S,w=h*si.naturalWidth/si.naturalHeight;g.drawImage(si,(S-w)/2,S-h,w,h);return}return;g.save();g.scale(S/520,S/520);
 g.fillStyle='#2a5fb5';g.beginPath();g.ellipse(260,560,230,170,0,0,7);g.fill();g.fillStyle='#f5c04a';g.fillRect(240,400,40,160);
 g.fillStyle='#f2b98a';g.beginPath();g.ellipse(260,290,120,130,0,0,7);g.fill();
 g.fillStyle='#e8a070';g.beginPath();g.ellipse(145,300,22,32,0,0,7);g.fill();g.beginPath();g.ellipse(375,300,22,32,0,0,7);g.fill();
 // beard
 g.fillStyle='#5a3a22';g.beginPath();g.moveTo(150,320);g.quadraticCurveTo(160,450,260,470);g.quadraticCurveTo(360,450,370,320);g.quadraticCurveTo(330,380,260,382);g.quadraticCurveTo(190,380,150,320);g.fill();
 // mustache
 g.fillStyle='#4a2a14';g.beginPath();g.moveTo(260,330);g.bezierCurveTo(220,300,170,320,160,350);g.bezierCurveTo(200,340,230,350,260,345);g.bezierCurveTo(290,350,320,340,360,350);g.bezierCurveTo(350,320,300,300,260,330);g.fill();
 g.fillStyle='#8a2a2a';g.beginPath();g.ellipse(260,365,22,10,0,0,Math.PI);g.fill();
 // nose, eyes
 g.fillStyle='#e29a6a';g.beginPath();g.ellipse(260,300,20,26,0,0,7);g.fill();
 for(const x of [215,305]){if(blink){g.strokeStyle='#3a2210';g.lineWidth=7;g.beginPath();g.moveTo(x-16,264);g.quadraticCurveTo(x,272,x+16,264);g.stroke();continue}g.fillStyle='#fff';g.beginPath();g.ellipse(x,262,20,22,0,0,7);g.fill();g.fillStyle='#3a2210';g.beginPath();g.arc(x+3,265,11,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+7,260,4,0,7);g.fill()}
 g.strokeStyle='#4a2a14';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(190,228);g.quadraticCurveTo(215,214,238,228);g.moveTo(282,228);g.quadraticCurveTo(305,214,330,228);g.stroke();
 // turban
 const tg=g.createLinearGradient(0,60,0,220);tg.addColorStop(0,'#ffffff');tg.addColorStop(1,'#e8dcc8');g.fillStyle=tg;g.beginPath();g.ellipse(260,175,150,92,0,0,7);g.fill();
 g.strokeStyle='#d8c8a8';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.ellipse(260,180+i*6,140-i*8,70-i*10,0,Math.PI*1.05,Math.PI*1.95);g.stroke()}
 g.fillStyle='#c2185b';g.beginPath();g.ellipse(260,110,52,34,0,Math.PI,0);g.fill();
 g.fillStyle='#f5c04a';g.beginPath();g.arc(260,170,26,0,7);g.fill();g.fillStyle='#e53935';g.beginPath();g.arc(260,170,15,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(254,164,5,0,7);g.fill();
 g.strokeStyle='#ffffff';g.lineWidth=10;g.beginPath();g.moveTo(260,148);g.quadraticCurveTo(280,90,262,40);g.stroke();g.fillStyle='#4fc3f7';g.beginPath();g.ellipse(262,48,12,26,.3,0,7);g.fill();
 g.restore()}

// ---------- levels
const HOLE=99;
const MASKS=[null,
 ['xxx..xxx','x......x','........','........','........','........','........','........','........'],
 ['x.x..x.x','........','........','........','........','........','x......x','xx....xx','xxx..xxx'],
 ['xxxx....','xxx.....','xx......','x.......','........','........','........','........','........'],
 ['....xxxx','.....xxx','......xx','.......x','........','........','........','........','........'],
 ['........','........','........','x......x','xx....xx','x......x','........','........','........'],
 ['x......x','........','........','........','........','........','........','........','xx.xx.xx'],
 ['xx....xx','x......x','........','........','........','........','........','x......x','xx....xx'],
 ['xxx..xxx','xx....xx','x......x','........','........','........','x......x','xx....xx','xxx..xxx'],
 ['........','........','........','...xx...','...xx...','...xx...','........','........','........'],
 ['x..xx..x','........','........','........','........','x......x','xx....xx','xxx..xxx','xxxxxxxx'],
 ['........','........','x......x','xx....xx','xx....xx','xx....xx','x......x','........','........'],
 ['........','........','........','.x....x.','.x....x.','.x....x.','........','........','........'],
 ['x.x..x.x','........','........','........','........','........','........','........','x.x..x.x'],
 ['xx....xx','xx....xx','........','........','........','........','........','xx....xx','xx....xx'],
 ['x......x','.x....x.','........','........','...xx...','........','........','.x....x.','x......x'],
 ['........','.xx..xx.','.xx..xx.','........','........','........','.xx..xx.','.xx..xx.','........'],
 ['xxx..xxx','xx....xx','x......x','........','........','........','........','........','........'],
 ['........','........','........','........','........','x......x','xx....xx','xxx..xxx','xxx..xxx'],
 ['...xx...','..x..x..','........','........','x......x','........','........','..x..x..','...xx...'],
 ['x......x','x......x','........','...xx...','...xx...','........','........','x......x','x......x'],
 ['.x.x.x.x','........','........','........','........','........','........','........','x.x.x.x.']];
// Bölüm zorluğu tablosu (js/zorluk.js): [hamle, renk hedefi]; her bölüm botla defalarca oynatılarak ayarlandı.
// 1-1000: her bölümün kendi düzeni var; hamle ve hedefler simülatörde binlerce el oynatılarak ayarlandı (window.LV2). 1000'den sonra 201-1000 yeniden döner.
function levelDef(n){const Z=window.LV2;if(Z&&Z.length){const m=n<=Z.length?n:201+(n-201)%(Z.length-200),D=levelDef0(m),q=Z[m-1];return ltFit(D,q)}
 const T=window.LT;if(!T)return levelDef0(n);if(n<=150)return ltFit(levelDef0(n),T[n]);const m=51+(n-51)%100,k=Math.floor((n-51)/100),D=ltFit(levelDef0(m),T[m]),C=c=>k%2?COLS-1-c:c,K=q=>(q+k*(1+(m%2)))%6;['boxes','ices','chains','vases','cinis','bals','kafes'].forEach(z=>{D[z]=D[z].map(q=>[q[0],C(q[1]),...q.slice(2)])});if(D.mask&&k%2)D.mask=D.mask.map(w=>[...w].reverse().join(''));D.pal=D.pal.map(K);D.goals=D.goals.map(g=>typeof g.k==='number'?{...g,k:K(g.k)}:g);return D}
function ltFit(D,q){if(q){D.moves=q[0];if(q[2])D.goals.forEach(g=>{if(g.t&&q[2][g.t])g.n=q[2][g.t]});const cg=D.goals.filter(g=>typeof g.k==='number');cg.forEach((g,i)=>{g.n=Math.max(8,q[1]+(cg.length>1?(i%2?-1:1)*Math.min(3,Math.floor(q[1]*.06)):0))})}return D}
function levelDef0(n){const r=k=>{let x=Math.sin(n*99.13+k*7.7)*10000;return x-Math.floor(x)};
 const mask=n<3||[17,19,21,32,34,90].includes(n)?null:MASKS[(n*7+Math.floor(n/16))%MASKS.length];const hole=(R,C)=>!!(mask&&mask[R][C]==='x');
 const occ=new Set();const free=(R,C)=>inB(R,C)&&!hole(R,C)&&!occ.has(R*COLS+C);const take=(R,C)=>occ.add(R*COLS+C);
 let pal=realmPal(n,r).slice(0,6).map((_,i)=>(i+n)%6);
 const boxes=[],ices=[],chains=[],vases=[];const g=[];
 const TH=[['box'],['ice'],['chain','box'],['vase'],['ice','vase'],['color'],['box','ice'],['chain'],['vase','box'],['ice','chain'],['marble','box'],['color','ice'],['cini'],['drop','box'],['bal','box'],['kafes'],['cini','ice'],['drop','chain'],['kafes','vase'],['bal'],['cini','drop'],['kafes','box']];const FIRST={13:['cini'],16:['drop','box'],19:['bal','box'],23:['kafes']};let th=FIRST[n]||(n<8?null:TH[(n*5+Math.floor(n/12))%(n<24?12:TH.length)]);const want=k=>!th||th.includes(k);
 const heavy=(n>=4&&(n%3===1||n>=11)&&want('ice'))+(n>=7&&n%2===1&&want('chain'))+(n>=9&&n%3!==1&&want('vase'));if(n>=3&&(want('box')||want('marble'))&&!(n>=16&&th&&th.includes('drop'))){const rowsB=n<45||heavy>=2?1:2;for(let i=0;i<rowsB;i++){let row=ROWS-1-i;while(row>0&&[...Array(COLS).keys()].every(c=>hole(row,c)))row--;for(let c=0;c<COLS;c++)if(((n%2&&heavy<2)||c%2===i%2)&&free(row,c)&&(row>0&&free(row-1,c))){const hp=(th&&th.includes('marble')&&i===0&&n>=30)?3:n>=60&&i===0&&n%3===0?3:n>=22&&i===0&&n%2===0?2:1;boxes.push([row,c,hp]);take(row,c)}}}
 if(n>=4&&(n%3===1||n>=11)&&want('ice')){const cnt=Math.min(heavy>=2?8:12,5+Math.floor(n/8));const pat=Math.floor(r(30)*3);let k=0;
  for(let R=1;R<ROWS-1&&k<cnt;R++)for(let C=0;C<COLS&&k<cnt;C++){const ok=pat===0?(R>=3&&R<=5):pat===1?((R+C)%2===0&&R>=2&&R<=6):((C===1||C===6||C===3||C===4)&&R>=2&&R<=6);if(ok&&free(R,C)){ices.push([R,C,n>=28&&(R+C)%3===0?2:1]);take(R,C);k++}}}
 if(n>=7&&(n%2===1||th)&&want('chain')){const cnt=Math.min(heavy>=2?5:8,3+Math.floor(n/6));let k=0,t=0;while(k<cnt&&t<300){t++;const R=1+Math.floor(r(40+t)*(ROWS-3)),C=Math.floor(r(80+t)*COLS);if(free(R,C)){chains.push([R,C]);take(R,C);k++}}}
 if(n>=9&&(n%3!==1||th)&&want('vase')){const cnt=Math.min(heavy>=2?4:6,2+Math.floor(n/8));let k=0,t=0;while(k<cnt&&t<300){t++;const R=2+Math.floor(r(140+t)*(ROWS-4)),C=Math.floor(r(180+t)*COLS);if(free(R,C)){vases.push([R,C]);take(R,C);k++}}}
 const cinis=[],bals=[],kafes=[];let drops=0;
 if(n>=13&&th&&th.includes('cini')){const pat=Math.floor(r(51)*3);for(let R=0;R<ROWS;R++)for(let C=0;C<COLS;C++){const ok=pat===0?(R>=2&&R<=5&&C>=1&&C<=6):pat===1?((R+C)%2===0&&R<=6):(R===C||R+C===COLS-1||R===3||R===4);if(ok&&!hole(R,C)&&!boxes.some(b=>b[0]===R&&b[1]===C)&&!vases.some(b=>b[0]===R&&b[1]===C))cinis.push([R,C])}}
 if(n>=16&&th&&th.includes('drop'))drops=Math.min(5,2+Math.floor(n/30));
 if(n>=19&&th&&th.includes('bal')){const cnt=Math.min(7,3+Math.floor(n/25));let k=0,t=0;while(k<cnt&&t<300){t++;const R=2+Math.floor(r(220+t)*4),C=1+Math.floor(r(260+t)*6);if(free(R,C)){bals.push([R,C]);take(R,C);k++}}}
 if(n>=23&&th&&th.includes('kafes')){const cnt=Math.min(8,3+Math.floor(n/15));let k=0,t=0;while(k<cnt&&t<300){t++;const R=1+Math.floor(r(320+t)*(ROWS-3)),C=Math.floor(r(360+t)*COLS);if(free(R,C)){kafes.push([R,C]);take(R,C);k++}}}
 const obst=[cinis.length&&{t:'cini',n:cinis.length},drops&&{t:'drop',n:drops},bals.length&&{t:'bal',n:bals.length},kafes.length&&{t:'kafes',n:kafes.length},boxes.length&&{t:'box',n:boxes.length},ices.length&&{t:'ice',n:ices.length},chains.length&&{t:'chain',n:chains.length},vases.length&&{t:'vase',n:vases.length}].filter(Boolean);
 const ncol=Math.max(0,Math.min(n<5?1:(th&&th.includes('color')?3:2),3-obst.length));const used=new Set();for(let i=0;i<ncol;i++){let k=pal[Math.floor(r(i)*pal.length)];while(used.has(k))k=pal[(pal.indexOf(k)+1)%pal.length];used.add(k);g.push({k,n:Math.min(obst.length?50:70,Math.round(((obst.length?10:12)+Math.floor(n*1.3)+Math.floor(r(i+3)*6))*(n<=4?1.5:n<=12?1.8:1.5)))})}
 g.push(...obst.slice(0,3));if(!g.length)g.push({k:pal[0],n:20});
 const hard=n>=10&&n%10===0?2:n>=5&&n%5===0?1:0;const ease=n>10&&n%10===1;const RG=1+Math.min(.45,Math.floor((n-1)/20)*.07);g.forEach(x=>{if(typeof x.k==='number')x.n=Math.round(x.n*RG)});if(hard)g.forEach(x=>{if(typeof x.k==='number')x.n=Math.round(x.n*(hard===2?1.3:1.15))});if(ease)g.forEach(x=>{if(typeof x.k==='number')x.n=Math.round(x.n*.85)});
 return{moves:Math.max(22,(n<=3?-4:-6)+clamp(30-Math.floor(n/4),22,30)+obst.length*3-(hard?2:0)+(n>=20?2:0)+(n>=40?2:0)+(ease?3:0)),ease,goals:g,boxes,ices,chains,vases,cinis,bals,kafes,drops,pal,mask,hard}}


// ---------- board state
const cv=$('board'),cx=cv.getContext('2d');let CS=48,BW=0,BH=0,DPR=1;
let ice=[],chn=[],vas=[],grid=[],box=[],goals=[],moves=0,busy=false,lvl=null,over=false,uid=0;
const parts=[],beams=[];
function P(k,sp){return{k,sp:sp||null,id:++uid,x:0,y:0,s:1,die:0}}
function inB(r,c){return r>=0&&r<ROWS&&c>=0&&c<COLS}

// ---- grafik kalitesi: önceden ölçeklenmiş net taş görselleri, hazır gölge, parlama süpürmesi
let SPRC={};
const SPGLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d'),r=g.createRadialGradient(48,48,2,48,48,48);r.addColorStop(0,'rgba(255,240,170,.92)');r.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=r;g.fillRect(0,0,96,96);return c})();
const SHADOW=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(0,0,15,1)');r.addColorStop(.55,'rgba(0,0,15,.45)');r.addColorStop(1,'rgba(0,0,15,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c})();
function sprC(img){if(!img||!img.naturalWidth)return img;const key=img.src;let c=SPRC[key];if(c)return c;
 const T=Math.max(16,Math.round(CS*1.1*DPR));let src=img,w=img.naturalWidth;
 while(w/2>=T){const h=document.createElement('canvas');h.width=h.height=Math.round(w/2);const g=h.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,h.width,h.height);src=h;w=h.width}
 c=document.createElement('canvas');c.width=c.height=T;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,T,T);
 // hafif netleştirme + canlılık
 try{const d=g.getImageData(0,0,T,T),a=d.data;for(let i=0;i<a.length;i+=4){const m=(a[i]+a[i+1]+a[i+2])/3;for(let j=0;j<3;j++){let v=m+(a[i+j]-m)*1.22;v=(v-128)*1.08+124;a[i+j]=v<0?0:v>255?255:v}}g.putImageData(d,0,0)}catch(e){}
 SPRC[key]=c;
 const fr=[];for(let f=0;f<10;f++){const sh=document.createElement('canvas');sh.width=sh.height=T;const h=sh.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-in';const m=-.3+f/9*1.6,gg=h.createLinearGradient(0,0,T,T);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(Math.max(0,Math.min(1,m-.12)),'rgba(255,255,255,0)');gg.addColorStop(Math.max(0,Math.min(1,m)),'rgba(255,255,245,1)');gg.addColorStop(Math.max(0,Math.min(1,m+.12)),'rgba(255,255,255,0)');gg.addColorStop(1,'rgba(255,255,255,0)');h.fillStyle=gg;h.fillRect(0,0,T,T);fr.push(sh)}SHEEN[key]=fr;return c}
const SHEEN={};
let shineT=performance.now()+2500;
function shineSweep(now){const k=(now-shineT)/1100;if(k<0)return;if(k>1){shineT=now+4500+Math.random()*3000;return}
 const W=BW,H=BH,x=-W*.6+k*(W*2.2);cx.save();cx.globalCompositeOperation='source-atop';
 const g=cx.createLinearGradient(x-H*.5-CS*.55,0,x-H*.5+CS*.55,H);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,248,220,.24)');g.addColorStop(1,'rgba(255,255,255,0)');
cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.restore()}
function layout(){DPR=Math.min(2,devicePixelRatio||1);SPRC={};for(const k in SHEEN)delete SHEEN[k];const wrap=$('boardWrap');const FB=window.FRM_FB||18;const W=Math.min(innerWidth>=700?660:480,innerWidth*.99)-FB*2,H=wrap.clientHeight-4-FB*2;CS=Math.floor(Math.min(W/COLS,H/ROWS));BW=CS*COLS;BH=CS*ROWS;
 cv.width=BW*DPR;cv.height=BH*DPR;cv.style.width=BW+'px';cv.style.height=BH+'px';cx.setTransform(DPR,0,0,DPR,0,0);requestAnimationFrame(()=>{const f=$('frameImg');if(!f)return;f.style.left=(cv.offsetLeft+18+BW/2-24)+'px';f.style.top=(cv.offsetTop-30)+'px'})}
addEventListener('resize',()=>{if($('game').classList.contains('on'))layout()});
function randK(){const pl=lvl&&lvl.pal||[0,1,2,3,4];return pl[(rnd()*pl.length)|0]}
let cin=[],bal=[],kfs=[];const HS={last:0,hit:0},DROPS={left:0};function locked(r,c){return inB(r,c)&&(ice[r][c]>0||chn[r][c]>0||(bal[r]&&bal[r][c]>0)||(kfs[r]&&kfs[r][c]>0))}
function isHole(r,c){return box[r]&&box[r][c]===HOLE}
function startLevel(n){tutOff();SCORE=0;AD.contUsed=0;AD.buys=0;window.CURL=n;setTimeout(scoreUI,50);lastAct=performance.now();hintMv=null;fxs.length=0;lvl=levelDef(n);moves=lvl.moves;over=false;busy=false;goals=lvl.goals.map(g=>({...g,left:g.n}));
 grid=[];box=[];ice=[];chn=[];vas=[];cin=[];bal=[];kfs=[];for(let r=0;r<ROWS;r++){grid.push(Array(COLS).fill(null));box.push(Array(COLS).fill(0));ice.push(Array(COLS).fill(0));chn.push(Array(COLS).fill(0));vas.push(Array(COLS).fill(0));cin.push(Array(COLS).fill(0));bal.push(Array(COLS).fill(0));kfs.push(Array(COLS).fill(0))}HS.last=lvl.moves;HS.hit=0;DROPS.left=(lvl.drops||0);
 if(lvl.mask)for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(lvl.mask[r][c]==='x')box[r][c]=HOLE;
 for(const [r,c,hp] of lvl.boxes)box[r][c]=hp;for(const [r,c] of lvl.vases){box[r][c]=2;vas[r][c]=1}for(const [r,c,hp] of lvl.ices)ice[r][c]=hp;for(const [r,c] of lvl.chains)chn[r][c]=1;for(const [r,c] of (lvl.cinis||[]))cin[r][c]=1;for(const [r,c] of (lvl.bals||[]))bal[r][c]=1;for(const [r,c] of (lvl.kafes||[]))kfs[r][c]=2;
 do{for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(box[r][c]){grid[r][c]=null;continue}let k;do{k=randK()}while((c>=2&&grid[r][c-1]&&grid[r][c-2]&&grid[r][c-1].k===k&&grid[r][c-2].k===k)||(r>=2&&grid[r-1][c]&&grid[r-2][c]&&grid[r-1][c].k===k&&grid[r-2][c].k===k)||(r>=1&&c>=1&&grid[r-1][c]&&grid[r][c-1]&&grid[r-1][c-1]&&grid[r-1][c].k===k&&grid[r][c-1].k===k&&grid[r-1][c-1].k===k));const p=P(k);p.x=c;p.y=r-ROWS-1-rnd();grid[r][c]=p}}while(!hasMove());
 window.__used=0;window.__mvL=null;$('lvlTag').textContent='Bölüm '+n+(lvl.hard===2?' · Süper Zor':lvl.hard?' · Zor':'');document.body.classList.toggle('hardLv',!!lvl.hard);document.body.classList.toggle('hardLv2',lvl.hard===2);show('game');layout();lvlBanner(n);setTimeout(()=>tutStart(n),1500);hudGoals();setMoves();$('bHammer').textContent=SV.hammer;boostUI();$('bShuffle').textContent=SV.shuffle}
function setMoves(){if(window.__mvL!=null&&moves<window.__mvL)window.__used=1;window.__mvL=moves;$('moves').textContent=moves;if(moves===3&&!over)mood('sultan_sad',1800);$('movesBox').classList.toggle('low',moves<=5)}
function goalSpr(g){return g.t?(SPRITE[{box:'box1',vase:'vase',ice:'ice1',chain:'chain',cini:'cin1',drop:'drop',bal:'bal',kafes:'kafes1'}[g.t]]||SPRITE.box1):SPRITE['p'+g.k]}
function hudGoals(){const el=$('goals');el.innerHTML='<img class="lbi" src="img/ttl_hedef.png">'+goals.map((g,i)=>`<div class="goal ${g.left<=0?'ok':''}"><canvas id="gI${i}" width="72" height="72"></canvas><span>${g.left<=0?'✔':g.left}</span></div>`).join('');
 goals.forEach((g,i)=>{const c=$('gI'+i).getContext('2d');{const sp=goalSpr(g);if(sp)c.drawImage(sp,4,4,64,64)}})}

// ---------- matching
function findGroups(){const mark=[];for(let r=0;r<ROWS;r++)mark.push(Array(COLS).fill(null));const runs=[];
 for(let r=0;r<ROWS;r++){let c=0;while(c<COLS){const p=grid[r][c];if(!p||p.k<0||p.die){c++;continue}let e=c+1;while(e<COLS&&grid[r][e]&&!grid[r][e].die&&grid[r][e].k===p.k)e++;if(e-c>=3)runs.push({h:1,r,c,len:e-c,k:p.k});c=e}}
 for(let c=0;c<COLS;c++){let r=0;while(r<ROWS){const p=grid[r][c];if(!p||p.k<0||p.die){r++;continue}let e=r+1;while(e<ROWS&&grid[e][c]&&!grid[e][c].die&&grid[e][c].k===p.k)e++;if(e-r>=3)runs.push({h:0,r,c,len:e-r,k:p.k});r=e}}
 // merge runs sharing cells
 const groups=[];for(const run of runs){const cells=[];for(let i=0;i<run.len;i++)cells.push(run.h?[run.r,run.c+i]:[run.r+i,run.c]);
  let g=groups.find(G=>G.k===run.k&&G.cells.some(([a,b])=>cells.some(([x,y])=>a===x&&b===y)));if(!g){g={k:run.k,cells:[],runs:[]};groups.push(g)}g.runs.push(run);for(const cc of cells)if(!g.cells.some(([a,b])=>a===cc[0]&&b===cc[1]))g.cells.push(cc)}
 for(let r=0;r<ROWS-1;r++)for(let c=0;c<COLS-1;c++){const a=grid[r][c];if(!a||a.k<0||a.die)continue;const sq=[[r,c],[r,c+1],[r+1,c],[r+1,c+1]];if(!sq.every(([y,x])=>grid[y][x]&&!grid[y][x].die&&grid[y][x].k===a.k))continue;let g=groups.find(G=>G.k===a.k&&G.cells.some(([y,x])=>sq.some(([yy,xx])=>yy===y&&xx===x)));if(!g){g={k:a.k,cells:[],runs:[]};groups.push(g)}g.sq=1;for(const cc of sq)if(!g.cells.some(([y,x])=>y===cc[0]&&x===cc[1]))g.cells.push(cc)}
 return groups}
function specialFor(g){const maxLen=g.runs.length?Math.max(...g.runs.map(r=>r.len)):0;if(g.sq&&maxLen<4)return'carpet';if(maxLen>=5)return'light';if(g.runs.some(r=>r.h)&&g.runs.some(r=>!r.h))return'bomb';if(maxLen===4){const r=g.runs.find(r=>r.len===4);return r.h?'rv':'rh'}return null}
function hasMove(){for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(!p)continue;if(p.sp&&!locked(r,c))return true;for(const [dr,dc] of [[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(!inB(r2,c2)||!grid[r2][c2]||locked(r,c)||locked(r2,c2))continue;swapRaw(r,c,r2,c2);const ok=findGroups().length>0;swapRaw(r,c,r2,c2);if(ok)return true}}return false}
function swapRaw(r,c,r2,c2){const t=grid[r][c];grid[r][c]=grid[r2][c2];grid[r2][c2]=t}

// ---------- clearing
function hitBox(r,c){if(!inB(r,c)||!box[r][c]||box[r][c]===HOLE)return false;box[r][c]--;const isV=vas[r][c];SND.crack(isV);burstAt(c,r,isV?'#d98a5a':'#d9a35a',8);if(isV)bfx('fx_smoke',(c+.5)*CS,(r+.5)*CS,{dur:.6,s0:CS*.4,s1:CS*1.4,add:0,a0:.6});if(!box[r][c]){vas[r][c]=0;goalTick(isV?'vase':'box',c,r);rings.push({x:(c+.5)*CS,y:(r+.5)*CS,t:0,R:CS*.9,col:'#ffd98a'})}return true}
function goalTick(kind,c,r){for(let i=0;i<goals.length;i++){const g=goals[i];if(g.left>0&&((typeof kind==='string'&&g.t===kind)||(typeof kind==='number'&&!g.t&&g.k===kind))){g.left--;if(c!=null)flyToGoal(c,r,goalSpr(g),i);break}}}
const POP=.11,HOP=.036;// tas kuculme suresi, etkinin bir hucre ilerleme suresi
async function clearCells(list,fromMatch,merge){// list: [r,c,gecikme]; merge: hucre -> ozel tasin yeri
 const q=list.map(a=>[a[0],a[1],a[2]||0]),seen=new Set(),hitB=new Set();let end=0,snd=-1;
 while(q.length){let mi=0;for(let i=1;i<q.length;i++)if(q[i][2]<q[mi][2])mi=i;const [r,c,d,hl]=q.splice(mi,1)[0];const key=r*COLS+c;if(seen.has(key))continue;seen.add(key);end=Math.max(end,d);
  if(box[r][c]){if(!hitB.has(key)){hitB.add(key);at(d,()=>hitBox(r,c))}continue}
  const p=grid[r][c];if(!p||p.die)continue;
  if(locked(r,c)){at(d,()=>{const X=(c+.5)*CS,Y=(r+.5)*CS;if(ice[r][c]>0){ice[r][c]--;burstAt(c,r,'#cfeeff',12);bfx('fx_ring',X,Y,{dur:.4,s0:CS*.3,s1:CS*1.3});SND.ice();if(!ice[r][c])goalTick('ice',c,r)}else if(chn[r][c]>0){chn[r][c]=0;burstAt(c,r,'#9aa0aa',10);SND.chain();goalTick('chain',c,r)}else if(kfs[r][c]>0){kfs[r][c]--;burstAt(c,r,'#8a8f9a',12);bfx('fx_spark',X,Y,{dur:.4});SND.chain();if(!kfs[r][c])goalTick('kafes',c,r)}else if(bal[r][c]>0){hitBal(r,c)}p.jig=1});continue}
  if(p.dr)continue;
  if(fromMatch&&!p.sp)for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const R=r+dr,C=c+dc,k2=R*COLS+C;if(inB(R,C)&&box[R][C]&&!hitB.has(k2)){hitB.add(k2);at(d+POP*.8,()=>hitBox(R,C))}if(inB(R,C)&&bal[R][C]>0&&!hitB.has(k2+1e4)){hitB.add(k2+1e4);at(d+POP*.8,()=>hitBal(R,C))}}
  if(cin[r][c]>0){cin[r][c]=0;at(d,()=>{goalTick('cini',c,r);bfx('fx_ring',(c+.5)*CS,(r+.5)*CS,{dur:.5,s0:CS*.3,s1:CS*1.4});cinFx.push({r,c,t:0})})}
  let own=d;const mg=merge&&merge.get(key);p.die=1;p.mg=mg||null;p.hl=hl||0;
  if(p.sp){DEL=d;const L=blastCells(r,c,p.sp,p.tk);DEL=0;const st=p.sp;
   if(st==='light'){let i=0;for(const [a,b] of L)if(a!==r||b!==c)i++;const step=Math.min(.05,.6/Math.max(1,i)),all=d+i*step+.24;own=all;i=0;for(const [a,b] of L){if(a===r&&b===c)continue;q.push([a,b,all,d+i*step+.06]);i++}}
   else L.forEach(([a,b],i)=>{const m=Math.max(Math.abs(a-r),Math.abs(b-c));q.push([a,b,d+(st==='carpet'&&Math.abs(a-r)+Math.abs(b-c)>1?.58:st==='bomb'||st==='bomb3'||st==='all'?m*.03:m*HOP)])})}
  p.dt=-own;p.age=0;end=Math.max(end,own);if(!fromMatch)addScore(p.sp?40:15);const K=p.k,sp=p.sp;
  at(own+(mg?0:POP*.8),()=>{if(K>=0)goalTick(K,c,r);if(!mg)shatter(c,r,K,sp);const t=performance.now();if(own>0&&t-snd>70){snd=t;SND.pop()}})}
 if(end<.01)SND.pop();await sleep((end+(merge&&merge.size?.15:POP))*1000+20);
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&grid[r][c].die)grid[r][c]=null}
// tas kirilir: beyaz halka + tasin kendi resminden kopan parcalar yercekimiyle duser
function shatter(c,r,k,sp){const X=(c+.5)*CS,Y=(r+.5)*CS;puffs.push({x:X,y:Y,t:0});
 if(sp||k<0){burstAt(c,r,'#ffd24a',7);return}
 const im=sprC(SPRITE['p'+k]);const n=parts.length>150?2:5;for(let i=0;i<n;i++){const a=(i+rnd()*.7)/n*6.283,v=CS*(2.2+rnd()*3.4);parts.push({x:X+Math.cos(a)*CS*.14,y:Y+Math.sin(a)*CS*.14,vx:Math.cos(a)*v,vy:Math.sin(a)*v-CS*3.2,l:1,im,qx:i&1,qy:(i>>1)&1,s:CS*(.13+rnd()*.12),rot:rnd()*6,vr:(rnd()-.5)*14})}}
const puffs=[];
const carpets=[];
function carpetTarget(r0,c0){const want=new Set(goals.filter(g=>g.left>0).map(g=>g.t||('k'+g.k)));const C=[];
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(Math.abs(r-r0)+Math.abs(c-c0)<=1)continue;const b=box[r][c];
  if(b&&b!==HOLE&&(want.has(vas[r][c]?'vase':'box')))C.push([r,c,3]);else if(ice[r][c]>0&&want.has('ice'))C.push([r,c,3]);else if(chn[r][c]>0&&want.has('chain'))C.push([r,c,3]);else{const p=grid[r][c];if(p&&!p.die&&p.k>=0&&want.has('k'+p.k))C.push([r,c,1])}}
 if(!C.length){for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&!grid[r][c].die&&Math.abs(r-r0)+Math.abs(c-c0)>1)C.push([r,c,1])}
 if(!C.length)return null;const best=Math.max(...C.map(x=>x[2]));const L=C.filter(x=>x[2]===best);const t=L[(rnd()*L.length)|0];return[t[0],t[1]]}
function blastCells(r,c,sp,tk){const out=[];
 if(sp==='rh'){for(let i=0;i<COLS;i++)out.push([r,i]);rockets.push({x:c,y:r,dx:1,dy:0,t:-DEL},{x:c,y:r,dx:-1,dy:0,t:-DEL});at(DEL,()=>SND.rocket())}
 else if(sp==='rv'){for(let i=0;i<ROWS;i++)out.push([i,c]);rockets.push({x:c,y:r,dx:0,dy:1,t:-DEL},{x:c,y:r,dx:0,dy:-1,t:-DEL});at(DEL,()=>SND.rocket())}
 else if(sp==='bomb'){for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(inB(r+i,c+j))out.push([r+i,c+j]);at(DEL,()=>SND.boom());at(DEL,()=>{shake=7});boomFx(c,r,2.6)}
 else if(sp==='bomb3'){for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(inB(r+i,c+j))out.push([r+i,c+j]);at(DEL,()=>SND.boom());at(DEL,()=>{shake=11});boomFx(c,r,3.8)}
 else if(sp==='carpet'){for(const [dr,dc] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(inB(r+dr,c+dc))out.push([r+dr,c+dc]);const t=carpetTarget(r,c);if(t){out.push(t);carpets.push({x0:c,y0:r,x1:t[1],y1:t[0],t:-DEL*1.6})}at(DEL,()=>SND.rocket())}
 else if(sp==='cross'){for(let i=0;i<COLS;i++)out.push([r,i]);for(let i=0;i<ROWS;i++)out.push([i,c]);at(DEL,()=>SND.rocket());for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])rockets.push({x:c,y:r,dx,dy,t:-DEL})}
 else if(sp==='cross3'){for(let d=-1;d<=1;d++){for(let i=0;i<COLS;i++)if(inB(r+d,i))out.push([r+d,i]);for(let i=0;i<ROWS;i++)if(inB(i,c+d))out.push([i,c+d]);rockets.push({x:c,y:r+d,dx:1,dy:0,t:-DEL},{x:c,y:r+d,dx:-1,dy:0,t:-DEL},{x:c+d,y:r,dx:0,dy:1,t:-DEL},{x:c+d,y:r,dx:0,dy:-1,t:-DEL})}}
 else if(sp==='light'){at(DEL,()=>SND.zap());const k=tk!=null?tk:mostColor();const L=[];for(let i=0;i<ROWS;i++)for(let j=0;j<COLS;j++){const q=grid[i][j];if(q&&q.k===k&&!q.die)L.push([i,j])}for(let i=L.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[L[i],L[j]]=[L[j],L[i]]}const step=Math.min(.05,.6/Math.max(1,L.length)),all=L.length*step+.24;L.forEach(([i,j],n)=>{out.push([i,j]);zaps.push({c0:c,r0:r,c1:j,r1:i,t:-(DEL+n*step),e:all-n*step});bfx('fx_ring',(j+.5)*CS,(i+.5)*CS,{dur:.4,s0:CS*.2,s1:CS*1.2,delay:n*step+.05})});at(DEL+all,()=>{SND.boom();flash=.25;shake=5})}
 else if(sp==='all'){for(let i=0;i<ROWS;i++)for(let j=0;j<COLS;j++)out.push([i,j]);at(DEL,()=>{shake=12});at(DEL,()=>SND.boom())}
 return out}
function boomFx(c,r,R){if(DEL){const d=DEL;at(d,()=>{const k=DEL;DEL=0;boomFx(c,r,R);DEL=k});return}const X=(c+.5)*CS,Y=(r+.5)*CS;bfx('fx_rays',X,Y,{dur:.8,s0:CS,s1:CS*R*2.6,vr:1.5});bfx('fx_boom',X,Y,{dur:.55,s0:CS*.6,s1:CS*R*1.9,add:0});bfx('fx_smoke',X,Y,{dur:1.1,s0:CS*R,s1:CS*R*2.2,add:0,a0:.7,delay:.25});bfx('fx_ring',X,Y,{dur:.5,s0:CS*.5,s1:CS*R*2.4});rings.push({x:(c+.5)*CS,y:(r+.5)*CS,t:0,R:CS*R,col:'#ffb21a',fire:1},{x:(c+.5)*CS,y:(r+.5)*CS,t:-.08,R:CS*R*1.3,col:'#fff'});for(let i=0;i<30;i++)parts.push({x:(c+.5)*CS,y:(r+.5)*CS,vx:(rnd()-.5)*CS*16,vy:(rnd()-.5)*CS*16,l:1,col:['#ffb21a','#ff5a1a','#fff2a0','#6a6a7a'][i%4],s:3+rnd()*CS*.12,rot:rnd()*6,sq:1});flash=.35}
let flash=0;
function mostColor(){const n=Array(44).fill(0);for(const row of grid)for(const p of row)if(p&&p.k>=0&&!p.die)n[p.k]++;return n.indexOf(Math.max(...n))}
const zaps=[];let shake=0;
const fxc=$('fx'),fx=fxc.getContext('2d');function fxResize(){const d=Math.min(2,devicePixelRatio||1);fxc.width=innerWidth*d;fxc.height=innerHeight*d;fx.setTransform(d,0,0,d,0,0)}addEventListener('resize',fxResize);fxResize();
const flyers=[],confetti=[],rings=[],rockets=[],twinkles=[];
function boardXY(c,r){const b=cv.getBoundingClientRect();return{x:b.left+cv.clientLeft+(c+.5)*CS,y:b.top+cv.clientTop+(r+.5)*CS}}
function flyToGoal(c,r,img,gi){const el=$('gI'+gi);if(!el)return;const t=el.getBoundingClientRect(),s=boardXY(c,r);flyers.push({x:s.x,y:s.y,sx:s.x,sy:s.y,tx:t.left+t.width/2,ty:t.top+t.height/2,t:0,img,gi,d:.55+rnd()*.25})}

// ---------- gravity
// taslar her zaman kendi sutununda dumduz iner: sandik/buz altindaki bosluklar da engelin arkasindan, ayni sutundan dolar
// yukarıdan gelen taş her seferinde kendiliğinden patlamasın: 20. bölümden sonra bazen eşleşmeyen renk seçilir
function selfHit(r,c,k){const v=(a,b)=>inB(a,b)&&grid[a][b]&&!grid[a][b].die&&grid[a][b].k===k;let l=0,d=0;for(let j=1;v(r,c-j);j++)l++;for(let j=1;v(r,c+j);j++)l++;if(l>=2)return true;for(let j=1;v(r-j,c);j++)d++;for(let j=1;v(r+j,c);j++)d++;if(d>=2)return true;for(const a of [-1,1])for(const b of [-1,1])if(v(r+a,c)&&v(r,c+b)&&v(r+a,c+b))return true;return false}
async function gravity(){let any=0;
 const fresh=top=>{const p=top&&DROPS.left>0&&grid.flat().filter(q=>q&&q.dr).length<2&&rnd()<.6?(DROPS.left--,Object.assign(P(-2),{dr:1})):P(randK());return p};
 for(let c=0;c<COLS;c++){const segs=[];let seg=null,under=false;
  for(let r=0;r<ROWS;r++){if(box[r][c]===HOLE)continue;if(box[r][c]||(locked(r,c)&&grid[r][c])){seg=null;under=true;continue}if(!seg){seg={u:under,cells:[]};segs.push(seg)}seg.cells.push(r)}
  for(const g of segs){const ps=[];for(const r of g.cells)if(grid[r][c])ps.push(grid[r][c]);const need=g.cells.length-ps.length;if(!need)continue;any=1;
   for(let j=0;j<g.cells.length;j++)grid[g.cells[j]][c]=j<need?null:ps[j-need];
   let y=Math.min(g.cells[0]-1,ps.length?ps[0].y-1:99);for(let i=0;i<need;i++){const p=fresh(!g.u),gr=g.cells[need-1-i];if(p.k>=0&&(window.CURL|0)>20&&rnd()<.35)for(let t=0;t<4&&selfHit(gr,c,p.k);t++)p.k=randK();grid[gr][c]=p;p.x=c;p.y=y--;p.vy=0;if(g.u)p.cl=g.cells[0];ps.unshift(p)}
   g.cells.forEach((r,i)=>{grid[r][c]=ps[i]});let m=0;for(let i=ps.length-1;i>=0;i--)if(g.cells[i]-ps[i].y>.02&&!ps[i].vy)ps[i].wt=.014*m++}}
 if(!any)return;const t0=performance.now();await sleep(50);
 while(performance.now()-t0<1500){let up=0;for(let r=0;r<ROWS&&!up;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(p&&r-p.y>(p.dr?.03:.3)){up=1;break}}if(!up)break;await sleep(16)}await sleep(25)}
// dususte tas, bosluklarin ve tahtanin disinin ustunde gorunmez
let CLIPP=null,CLIPK='';function boardClip(){const k=CS+'|'+box.map(r=>r.map(v=>v===HOLE?1:0).join('')).join();if(k!==CLIPK){CLIPK=k;CLIPP=new Path2D();const on=(r,c)=>inB(r,c)&&box[r][c]!==HOLE,m=CS*.2;for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(on(r,c)){const u=on(r-1,c)?0:m,d=on(r+1,c)?0:m,l=on(r,c-1)?0:m,q=on(r,c+1)?0:m;CLIPP.rect(c*CS-l,r*CS-u,CS+l+q,CS+u+d)}}return CLIPP}
function blockedAbove(r,c){for(let i=r-1;i>=0;i--){if(box[i][c]||locked(i,c))return true;if(grid[i][c])return false}return false}

// ---------- turn
async function resolve(swapA,swapB){combo=0;VM={k:0,m:0};
 while(true){const groups=findGroups();if(!groups.length)break;combo++;if(combo===3)mood('sultan_win',1500);
  const spawns=[],mrg=new Map();let cells=[];
  for(const g of groups){{let sx=0,sy=0;g.cells.forEach(([a,b])=>{sx+=b;sy+=a});const n=g.cells.length;addScore(n*10*combo)}cells.push(...g.cells);const sp=specialFor(g);if(sp){let pos=g.cells[Math.floor(g.cells.length/2)];for(const s of [swapA,swapB])if(s&&g.cells.some(([a,b])=>a===s[0]&&b===s[1])){pos=s;break}spawns.push({pos,sp,k:g.k});for(const [a,b] of g.cells)mrg.set(a*COLS+b,pos)}}
  // keep spawn cells alive as new specials
  await clearCells(cells,true,mrg);
  for(const s of spawns){const [r,c]=s.pos;const p=P(-1,s.sp);p.x=c;p.y=r;p.s=1.45;grid[r][c]=p;for(let i=0;i<10;i++){const a=i/10*6.283;parts.push({x:(c+.5)*CS,y:(r+.5)*CS,vx:Math.cos(a)*CS*3,vy:Math.sin(a)*CS*3,l:.8,star:1,s:CS*.3})}bfx('fx_spark',(c+.5)*CS,(r+.5)*CS,{dur:.35,s0:CS*1.2,s1:CS*1.6,vr:3});bfx('fx_ring',(c+.5)*CS,(r+.5)*CS,{dur:.5,s0:CS*.3,s1:CS*2.2});SND.special()}
  if(combo>=2)SND.combo();if(window.BONUS);else if(combo===2&&!VM.k){VM.k=1;sayV('kombo')}else if(combo===3&&!VM.u){VM.u=1;sayV('muhtesem')}else if(combo>=4&&combo<6&&!VM.m){VM.m=1;sayV('masallah')}else if(combo>=6&&!VM.s){VM.s=1;sayV('sahane')}
  await gravity();swapA=swapB=null}
 if(!window.BONUS&&moves!==HS.last){if(!HS.hit)spreadBal();HS.last=moves;HS.hit=0}
 if(window.BONUS)return;
 hudGoals();
 if(goals.every(g=>g.left<=0)){await sleep(300);return sultanBonus()}
 if(moves<=0){await sleep(300);return lose()}
 if(!hasMove()){bigTtl('karistir');await sleep(500);shuffleBoard()}}
function shuffleBoard(){const ps=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&!locked(r,c))ps.push(grid[r][c]);let tries=0;
 do{ps.sort(()=>rnd()-.5);let i=0;for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]||(!box[r][c]&&false)){}for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&!locked(r,c))grid[r][c]=ps[i++]}while((findGroups().length||!hasMove())&&++tries<60)}
let NX=null;async function trySwap(r,c,r2,c2){if(busy&&!over&&inB(r2,c2)&&grid[r]&&grid[r][c]&&grid[r2][c2]){NX={r,c,r2,c2,a:grid[r][c].id,b:grid[r2][c2].id,t:performance.now()};return}if(busy||over||!inB(r2,c2)||!grid[r][c]||!grid[r2][c2])return;if(TUT.mv){const m=TUT.mv;const ok=(m[0]===r&&m[1]===c&&m[2]===r2&&m[3]===c2)||(m[0]===r2&&m[1]===c2&&m[2]===r&&m[3]===c);if(!ok){grid[r][c].jig=1;SND.bad();return}tutDone()}if(locked(r,c)||locked(r2,c2)){SND.bad();grid[r][c].jig=1;grid[r2][c2].jig=1;return}busy=true;const a=grid[r][c],b=grid[r2][c2];
 swapRaw(r,c,r2,c2);a.pop=1;b.pop=.5;SND.swap();await sleep(135);
 if(a.sp&&b.sp){moves--;setMoves();await comboSpecial(r2,c2,a,b);busy=false;return}
 if(a.sp==='light'||b.sp==='light'){moves--;setMoves();const L=a.sp==='light'?a:b,O=a.sp==='light'?b:a;L.tk=O.dr?mostColor():O.k;const pos=a.sp==='light'?[r2,c2]:[r,c];await clearCells([pos]);await gravity();await resolve();busy=false;return}
 const g=findGroups();
 if(!g.length&&!a.sp&&!b.sp){swapRaw(r,c,r2,c2);SND.bad();await sleep(160);busy=false;return}
 moves--;setMoves();
 if(a.sp||b.sp){const s=a.sp?[r2,c2]:[r,c];await clearCells([s]);await gravity()}
 await resolve([r2,c2],[r,c]);busy=false}
async function comboSpecial(r,c,a,b){const t=[a.sp,b.sp].sort().join('+');let sp;
 if(t==='light+light')sp='all';else if(t.includes('light')){const O=a.sp==='light'?b:a;const k=mostColor();const conv=[];for(let i=0;i<ROWS;i++)for(let j=0;j<COLS;j++){const q=grid[i][j];if(q&&q.k===k){q.sp=O.sp==='bomb'?'bomb':(rnd()<.5?'rh':'rv');q.k=-1;conv.push([i,j])}}a.die=b.die=1;a.dt=b.dt=0;for(const [i,j] of conv)zaps.push({c0:c,r0:r,c1:j,r1:i,t:0,e:.35}),grid[i][j].s=1.4;SND.zap();await sleep(520);for(let i=conv.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[conv[i],conv[j]]=[conv[j],conv[i]]}await clearCells(conv.map(([i,j],n)=>[i,j,n*.07]));await gravity();await resolve();return}
 else if(t==='bomb+bomb')sp='bomb3';else if(t.includes('bomb'))sp='cross3';else sp='cross';
 a.sp=sp;b.sp=null;b.k=-1;await clearCells([[r,c]]);await gravity();await resolve()}
async function tapSpecial(r,c){if(busy||over)return;const p=grid[r][c];if(!p||!p.sp)return;busy=true;moves--;setMoves();await clearCells([[r,c]]);await gravity();await resolve();busy=false}

// ---------- input
let down=null,tool=null;
cv.addEventListener('pointerdown',e=>{lastAct=performance.now();hintMv=null;const b=cv.getBoundingClientRect();const c=Math.floor((e.clientX-b.left-cv.clientLeft)/CS),r=Math.floor((e.clientY-b.top-cv.clientTop)/CS);if(!inB(r,c))return;
 if(tool==='dagger'||tool==='cannon'){if(busy||over)return;const t=tool;tool=null;setTool();useLine(t,r,c);return}
 if(tool==='hammer'){if(busy||over)return;if(!grid[r][c]&&!box[r][c])return;tool=null;setTool();SV.hammer--;save();$('bHammer').textContent=SV.hammer;busy=true;(async()=>{await hammerAnim(r,c);await clearCells([[r,c]]);await gravity();await resolve();busy=false})();return}
 down={r,c,x:e.clientX,y:e.clientY,moved:0}});
cv.addEventListener('pointermove',e=>{if(!down||down.moved)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;const ax=Math.abs(dx)>Math.abs(dy);down.ox=ax?Math.max(-CS*.3,Math.min(CS*.3,dx*.6)):0;down.oy=ax?0:Math.max(-CS*.3,Math.min(CS*.3,dy*.6));if(Math.max(Math.abs(dx),Math.abs(dy))<CS*.22)return;down.moved=1;down.ox=down.oy=0;
 const [dr,dc]=Math.abs(dx)>Math.abs(dy)?[0,Math.sign(dx)]:[Math.sign(dy),0];trySwap(down.r,down.c,down.r+dr,down.c+dc)});
addEventListener('pointercancel',()=>{down=null});addEventListener('pointerup',()=>{if(down&&!down.moved){const p=grid[down.r]&&grid[down.r][down.c];if(p&&p.sp)tapSpecial(down.r,down.c)}down=null});
function setTool(){document.querySelectorAll('#boosters button').forEach(b=>b.classList.toggle('on',b.dataset.b===tool));$('boardWrap').classList.toggle('toolOn',!!tool)}
document.querySelectorAll('#boosters button').forEach(b=>b.onclick=()=>{const t=b.dataset.b;
 if(t==='home'){if(!over){const used=!!window.__used;modal(`<img class="mttl" src="img/ttl_cikis.png"><p>${used?'Bu bölümdeki ilerlemen kaybolur ve <b>1 can</b> gider.':'Bu bölümdeki ilerlemen kaybolur.'}</p><button class="gray" onclick="closeModal()">Devam</button><button class="alt" onclick="closeModal();window.quitLv(${used?1:0})">Çık</button>`)}return}
 if(t==='hammer'||t==='dagger'||t==='cannon'){if((SV[t]||0)<=0){if(!buyBoost(t))return}tool=tool===t?null:t;setTool();bubbleTool(t);return}
 if(t==='shuffle'){if(busy||over)return;if(SV.shuffle<=0){toast('Karıştırma kalmadı');return}SV.shuffle--;save();$('bShuffle').textContent=SV.shuffle;shuffleBoard()}});

// ---------- fx + render
function burstAt(c,r,col,n){if(fxs.length<70){bfx('fx_spark',(c+.5)*CS,(r+.5)*CS,{dur:.45,s0:CS*.3,s1:CS*1.3,vr:4});if(Math.random()<.5)bfx('fx_embers',(c+.5)*CS,(r+.5)*CS,{dur:.6,s0:CS*.5,s1:CS*1.6})}for(let i=0;i<n;i++)parts.push({x:(c+.5)*CS,y:(r+.5)*CS,vx:(rnd()-.5)*CS*9,vy:(rnd()-.85)*CS*9,l:1,col,s:2+rnd()*CS*.09,rot:rnd()*6,sq:rnd()<.6});for(let i=0;i<2;i++)parts.push({x:(c+.5)*CS+(rnd()-.5)*CS*.6,y:(r+.5)*CS+(rnd()-.5)*CS*.6,vx:0,vy:-CS*.6,l:1,star:1,s:CS*.35*(.6+rnd()*.6)})}
let last=performance.now();
function frame(){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if($('game').classList.contains('on')){cx.save();cx.clearRect(0,0,BW,BH);if(shake>0){cx.translate((rnd()-.5)*shake,(rnd()-.5)*shake);shake*=.85;if(shake<.5)shake=0}
  // board bg
  boardBG(now);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(cin[r]&&cin[r][c]>0&&SPRITE.cin1)cx.drawImage(SPRITE.cin1,c*CS+1,r*CS+1,CS-2,CS-2);
  for(let i=cinFx.length-1;i>=0;i--){const f=cinFx[i];f.t+=dt*1.4;if(f.t>1){cinFx.splice(i,1);continue}if(SPRITE.cin2){cx.globalAlpha=Math.sin(f.t*Math.PI);cx.drawImage(SPRITE.cin2,f.c*CS+1,f.r*CS+1,CS-2,CS-2);cx.globalAlpha=1}}
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const b=box[r][c];if(!b||b===HOLE)continue;const im=vas[r][c]?SPRITE[b>1?'vase':'vase2']:SPRITE[b>2?'marble':b>1?'box2':'box1'];if(im)cx.drawImage(im,c*CS+1,r*CS+1,CS-2,CS-2)}
  let FALL=0;for(let r=0;r<ROWS&&!FALL;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(p&&p.y<r-.05){FALL=1;break}}if(FALL){cx.save();cx.clip(boardClip())}
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(!p)continue;
   const tx=p.mg&&p.dt>=0?p.mg[1]:c,ty=p.mg&&p.dt>=0?p.mg[0]:r;if(p.mg&&p.dt>=0){p.y+=(ty-p.y)*Math.min(1,dt*20);p.vy=0}p.x+=(tx-p.x)*Math.min(1,dt*22);if(p.y<ty-.001&&!p.die){if(p.wt>0)p.wt-=dt;else{p.vy=Math.min(27,(p.vy||1)+dt*70);p.y=Math.min(ty,p.y+p.vy*dt)}if(p.y>=ty&&p.vy>3){p.sq=1;p.vy=0}}else{p.y+=(ty-p.y)*Math.min(1,dt*22);p.vy=0}
   let sx=1,sy=1;
   if(p.die){p.dt=(p.dt||0)+dt;p.age=(p.age||0)+dt;p.s=p.dt<0?1:p.mg?Math.max(.55,1-p.dt*2.4):Math.max(0,1-p.dt/POP)}else p.s+=(1-p.s)*Math.min(1,dt*12);
   if(p.sq){p.sq=Math.max(0,p.sq-dt*5);const k=Math.sin(p.sq*Math.PI)*.13;sx=1+k;sy=1-k}if(p.bl>0){p.bl=Math.max(0,p.bl-dt*5);sy*=1-.75*Math.sin(p.bl*Math.PI)}
   const bob=p.sp?Math.sin(now/260+p.id)*.05:0;if(p.jig>0){p.jig=Math.max(0,p.jig-dt*1.6);const j=Math.sin(p.jig*26)*p.jig*.16;sx*=1+j;sy*=1-j}if(p.pop>0){p.pop=Math.max(0,p.pop-dt*4);sx*=1+p.pop*.22;sy*=1+p.pop*.22}if(down&&down.r===r&&down.c===c&&!down.moved){const k=1.07;sx*=k;sy*=k}const sz=CS*.97*p.s*(1+bob),img=SPRITE[p.dr?'drop':(p.sp||('p'+p.k))];if(!img)continue;let CLP=0;if(p.cl!=null){if(p.y>=p.cl)p.cl=null;else{CLP=1;cx.save();cx.beginPath();cx.rect(c*CS-CS*.1,p.cl*CS,CS*1.2,CS*ROWS);cx.clip()}}
   let wav=0;let hx=0,hy=0,hGl=down&&down.r===r&&down.c===c&&!down.moved?.32:0;if(p.die){if(p.mg)hGl=Math.min(.6,Math.max(0,p.dt)*4);else if(p.hl&&p.age>p.hl){hGl=.45;const k=.05*Math.sin(now/26+p.id);sx*=1+k;sy*=1-k}else if(p.sp&&p.dt<0)hGl=.3+.2*Math.sin(now/40)}if(hintMv&&!busy&&hintMv.on&&hintMv.on.has(r*100+c)){const ph=((now-hintT)/1000)%1.7,hk=ph<.9?Math.sin(ph/.9*Math.PI):0;hGl=.32*hk;wav+=.05*hk;if(hintMv[0]===r&&hintMv[1]===c){const q=ph<.9?Math.sin(ph/.9*Math.PI*2-Math.PI/2)*.5+.5:0;hx=hintMv.dc*q*CS*.24;hy=hintMv.dr*q*CS*.24}}sx*=1+wav;sy*=1+wav;const lift=CS*.012;const hold=down&&down.r===r&&down.c===c&&!down.moved;const px=(p.x+.5)*CS+hx+(hold?down.ox||0:0),py0=(p.y+.5)*CS+hy+CS*.46*(1-sy)*.5+(hold?down.oy||0:0),py=py0-lift;if(!p.die){const k=1-lift/(CS*.25);const sw=CS*.36*p.s*sx*(.75+.25*k),sh=CS*.1*p.s*(.75+.25*k);const sgy=py0+CS*.38*p.s;cx.globalAlpha=.55*k+.15;cx.drawImage(SHADOW,px-sw,sgy-sh,sw*2,sh*2);cx.globalAlpha=1}
   if(p.sp){cx.globalAlpha=.6+.27*Math.sin(now/180+p.id);cx.drawImage(SPGLOW,px-CS*.6,py-CS*.6,CS*1.2,CS*1.2);cx.globalAlpha=1}
   cx.save();cx.translate(px,py);if(p.sp==='light')cx.rotate(now/900);cx.scale(sx,sy);cx.drawImage(sprC(img),-sz/2,-sz/2,sz,sz);if(hGl>0){cx.globalCompositeOperation='lighter';cx.globalAlpha=hGl;cx.drawImage(sprC(img),-sz/2,-sz/2,sz,sz);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}if(!p.die){const sh=SHEEN[img.src];if(sh){const ph=((now/1000*.2-(c+r)*.03)%1+1)%1;if(ph<.1){cx.globalCompositeOperation='lighter';cx.globalAlpha=.7;cx.drawImage(sh[Math.min(9,(ph/.1*10)|0)],-sz/2,-sz/2,sz,sz);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}}}
   cx.restore();if(CLP)cx.restore()}
  if(FALL)cx.restore();
  // twinkles
  if(rnd()<dt*1.6){const r=(rnd()*ROWS)|0,c=(rnd()*COLS)|0;if(grid[r][c]&&!grid[r][c].die)twinkles.push({c,r,t:0,ox:(rnd()-.5)*.4,oy:(rnd()-.5)*.4})}
  for(let i=twinkles.length-1;i>=0;i--){const w=twinkles[i];w.t+=dt*1.8;if(w.t>1){twinkles.splice(i,1);continue}const p=grid[w.r][w.c];if(!p)continue;const a=Math.sin(w.t*Math.PI),sz=CS*.62*a;cx.globalAlpha=a;cx.globalCompositeOperation='lighter';cx.save();cx.translate((p.x+.5+w.ox-.12)*CS,(p.y+.5+w.oy-.18)*CS);cx.rotate(w.t*2);cx.drawImage(SPRITE.spark,-sz/2,-sz/2,sz,sz);cx.restore();cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(ice[r][c]>0){const im=SPRITE[ice[r][c]>1?'ice1':'ice2'];if(im){cx.globalAlpha=ice[r][c]>1?.72:.6;cx.drawImage(im,c*CS,r*CS,CS,CS);cx.globalAlpha=1}else{cx.fillStyle='rgba(190,235,255,.45)';cx.fillRect(c*CS+2,r*CS+2,CS-4,CS-4)}}if(chn[r][c]>0){const im=SPRITE.chain;if(im)cx.drawImage(im,c*CS-CS*.05,r*CS-CS*.05,CS*1.1,CS*1.1)}if(kfs[r]&&kfs[r][c]>0){const im=SPRITE[kfs[r][c]>1?'kafes1':'kafes2'];if(im)cx.drawImage(im,c*CS,r*CS,CS,CS)}if(bal[r]&&bal[r][c]>0&&SPRITE.bal){const w=1+Math.sin(performance.now()/500+r+c)*.03;cx.globalAlpha=.72;cx.drawImage(SPRITE.bal,c*CS+CS*(1-w)/2,r*CS+CS*(1-w)/2,CS*w,CS*w);cx.globalAlpha=1}}
  for(let i=beams.length-1;i>=0;i--){const b=beams[i];b.t+=dt*3;if(b.t>1){beams.splice(i,1);continue}cx.globalAlpha=(1-b.t)*.55;cx.fillStyle='#fff6b0';if(b.h)cx.fillRect(0,(b.r+.5)*CS-CS*.18,BW,CS*.36);else cx.fillRect((b.c+.5)*CS-CS*.18,0,CS*.36,BH);cx.globalAlpha=1}
  for(let i=zaps.length-1;i>=0;i--){const z=zaps[i];z.t+=dt;if(z.t<0)continue;if(z.t>z.e){zaps.splice(i,1);continue}const f=Math.min(1,z.t/.07),o=Math.min(1,(z.e-z.t)/.08),x0=(z.c0+.5)*CS,y0=(z.r0+.5)*CS,x1=x0+(z.c1-z.c0)*CS*f,y1=y0+(z.r1-z.r0)*CS*f,wb=.8+.2*Math.sin(now/38+i);cx.lineCap='round';cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.globalAlpha=.38*o;cx.strokeStyle='#7fdcff';cx.lineWidth=CS*.2*wb;cx.stroke();cx.globalAlpha=.95*o;cx.strokeStyle='#fff';cx.lineWidth=CS*.07*wb;cx.stroke();cx.globalAlpha=1}
  for(let i=rockets.length-1;i>=0;i--){const k=rockets[i];k.t+=dt;if(k.t<0)continue;const sp=1/HOP;k.x+=k.dx*sp*dt;k.y+=k.dy*sp*dt;if(k.x<-5||k.x>COLS+4||k.y<-5||k.y>ROWS+4){rockets.splice(i,1);continue}
   const px=(k.x+.5)*CS,py=(k.y+.5)*CS;{const n=Math.min(4.2,k.t*sp)*CS,gx=px-k.dx*n,gy=py-k.dy*n;if(n>4){const g=cx.createLinearGradient(gx,gy,px,py);g.addColorStop(0,'rgba(255,214,90,0)');g.addColorStop(.6,'rgba(255,236,160,.75)');g.addColorStop(1,'#fff');cx.lineCap='round';cx.strokeStyle=g;cx.lineWidth=CS*.26;cx.beginPath();cx.moveTo(gx,gy);cx.lineTo(px,py);cx.stroke()}}if(FXI.fx_orb){cx.globalCompositeOperation='lighter';cx.globalAlpha=.75;cx.drawImage(FXI.fx_orb,px-CS*.7,py-CS*.7,CS*1.4,CS*1.4);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}if(parts.length<160)for(let j=0;j<2;j++)parts.push({x:px-k.dx*CS*.4,y:py-k.dy*CS*.4,vx:(rnd()-.5)*CS*2-k.dx*CS*3,vy:(rnd()-.5)*CS*2-k.dy*CS*3,l:.6,col:j?'#ffb21a':'#fff2a0',s:2+rnd()*CS*.1});
   cx.save();cx.translate(px,py);cx.rotate(Math.atan2(k.dy,k.dx));cx.drawImage(SPRITE.rh,-CS*.55,-CS*.55,CS*1.1,CS*1.1);cx.restore()}
  for(let i=rings.length-1;i>=0;i--){const g=rings[i];g.t+=dt*2.6;if(g.t>1){rings.splice(i,1);continue}if(g.t<0)continue;const R=g.R*(.2+.8*Math.sqrt(g.t));
   if(g.fire){const gr=cx.createRadialGradient(g.x,g.y,0,g.x,g.y,R);gr.addColorStop(0,'rgba(255,255,220,'+(1-g.t)+')');gr.addColorStop(.5,'rgba(255,160,30,'+(.8*(1-g.t))+')');gr.addColorStop(1,'rgba(255,60,0,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(g.x,g.y,R,0,7);cx.fill()}
   else{cx.globalAlpha=1-g.t;cx.strokeStyle=g.col;cx.lineWidth=CS*.18*(1-g.t)+1;cx.beginPath();cx.arc(g.x,g.y,R,0,7);cx.stroke();cx.globalAlpha=1}}
  for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.t+=dt/.3;if(f.t>=1){puffs.splice(i,1);continue}const e=1-(1-f.t)*(1-f.t),R=CS*(.16+.4*e);cx.globalAlpha=(1-f.t)*.85;cx.strokeStyle='#fff';cx.lineWidth=CS*.11*(1-e)+.6;cx.beginPath();cx.arc(f.x,f.y,R,0,7);cx.stroke();cx.fillStyle='#fff';for(let k=0;k<5;k++){const a=k*1.257+f.x,d=R*(.55+.6*e);cx.beginPath();cx.arc(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,CS*.055*(1-f.t),0,7);cx.fill()}cx.globalAlpha=1}
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt*(q.star?1.6:q.im?1.35:1.8);if(q.l<=0){parts.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.star)q.vy+=CS*22*dt;cx.globalAlpha=Math.min(1,q.l*1.5);
   if(q.star){const s2=q.s*Math.sin(q.l*Math.PI*.9);cx.save();cx.translate(q.x,q.y);cx.rotate(q.l*3);cx.drawImage(SPRITE.spark,-s2/2,-s2/2,s2,s2);cx.restore()}
   else if(q.im){q.rot+=q.vr*dt;const w=(q.im.naturalWidth||q.im.width)/2,h=(q.im.naturalHeight||q.im.height)/2;cx.save();cx.translate(q.x,q.y);cx.rotate(q.rot);cx.drawImage(q.im,q.qx*w,q.qy*h,w,h,-q.s,-q.s,q.s*2,q.s*2);cx.restore()}
   else if(q.sq){q.rot+=dt*10;cx.save();cx.translate(q.x,q.y);cx.rotate(q.rot);cx.fillStyle=q.col;cx.fillRect(-q.s,-q.s*.6,q.s*2,q.s*1.2);cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(-q.s,-q.s*.6,q.s*2,q.s*.4);cx.restore()}
   else if(q.coin&&SPRITE.p2){cx.save();cx.translate(q.x,q.y);cx.scale(Math.cos(q.l*9),1);cx.drawImage(SPRITE.p2,-q.s*2,-q.s*2,q.s*4,q.s*4);cx.restore()}
   else{cx.fillStyle=q.col;cx.beginPath();cx.arc(q.x,q.y,q.s,0,7);cx.fill()}cx.globalAlpha=1}
  if(TUT.mv){const m=TUT.mv;cx.save();cx.fillStyle='rgba(10,0,25,.62)';cx.beginPath();cx.rect(0,0,BW,BH);const x0=Math.min(m[1],m[3])*CS,y0=Math.min(m[0],m[2])*CS,w=(Math.abs(m[3]-m[1])+1)*CS,h=(Math.abs(m[2]-m[0])+1)*CS;cx.rect(x0,y0,w,h);cx.fill('evenodd');cx.strokeStyle='rgba(255,230,120,'+(.6+.4*Math.sin(now/200))+')';cx.lineWidth=4;cx.strokeRect(x0+2,y0+2,w-4,h-4);cx.restore();
   const hd=$('tutHand');if(hd){const a=boardXY(m[1],m[0]),b=boardXY(m[3],m[2]);const q=(now/1400)%1,e=q<.15?0:q>.7?1:(q-.15)/.55,ee=e*e*(3-2*e);hd.style.left=(a.x+(b.x-a.x)*ee)+'px';hd.style.top=(a.y+(b.y-a.y)*ee)+'px';hd.style.opacity=q>.85?(1-q)/.15:1}}

  if(!busy&&rnd()<dt*.35){const r=(rnd()*ROWS)|0,c=(rnd()*COLS)|0;const q=grid[r][c];if(q&&!q.die)q.jig=1}
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t+=dt;if(q.t>1.1){pops.splice(i,1);continue}const e=q.t<.18?q.t/.18:1,sc=q.t<.18?.4+1.1*e*(1.2-.2*e):1;cx.save();cx.translate(q.x,q.y-q.t*CS*.9);cx.scale(sc,sc);cx.globalAlpha=q.t>.75?(1.1-q.t)/.35:1;cx.font='800 '+Math.round(CS*.48)+'px Barlow, sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=CS*.12;cx.strokeStyle='rgba(40,10,30,.85)';cx.strokeText(q.s,0,0);cx.fillStyle=q.col;cx.fillText(q.s,0,0);cx.restore();cx.globalAlpha=1}
  for(let i=bflies.length-1;i>=0;i--){const k=bflies[i];k.t+=dt*2.4;if(k.t>=1){bflies.splice(i,1);const p=grid[k.y1]&&grid[k.y1][k.x1];if(p&&!p.die&&!p.sp){p.sp=k.sp;p.pop=1}bfx('fx_rays',(k.x1+.5)*CS,(k.y1+.5)*CS,{dur:.6,s0:CS*.4,s1:CS*2.2,vr:3});bfx('fx_spark',(k.x1+.5)*CS,(k.y1+.5)*CS,{dur:.5,s0:CS*.5,s1:CS*1.8,vr:5});SND.special();continue}
   const e=k.t,x=(k.x0+(k.x1-k.x0)*e+.5)*CS,y=(k.y0+(k.y1-k.y0)*e+.5)*CS;{const b=Math.max(0,e-.42),gx=(k.x0+(k.x1-k.x0)*b+.5)*CS,gy=(k.y0+(k.y1-k.y0)*b+.5)*CS,g=cx.createLinearGradient(gx,gy,x,y);g.addColorStop(0,'rgba(255,230,140,0)');g.addColorStop(1,'#fff');cx.lineCap='round';cx.strokeStyle=g;cx.lineWidth=CS*.24;cx.beginPath();cx.moveTo(gx,gy);cx.lineTo(x,y);cx.stroke()}if(FXI.fx_orb){cx.globalCompositeOperation='lighter';cx.drawImage(FXI.fx_orb,x-CS*.45,y-CS*.45,CS*.9,CS*.9);cx.globalCompositeOperation='source-over'}for(let j=0;j<2;j++)parts.push({x,y,vx:(rnd()-.5)*CS*2,vy:(rnd()-.5)*CS*2,l:.5,col:j?'#ffb21a':'#fff6c0',s:2+rnd()*CS*.08,star:1})}
  for(let i=carpets.length-1;i>=0;i--){const k=carpets[i];k.t+=dt*1.6;if(k.t<0)continue;if(k.t>1){bfx('fx_ring',(k.x1+.5)*CS,(k.y1+.5)*CS,{dur:.45,s0:CS*.3,s1:CS*1.8});carpets.splice(i,1);continue}const e=k.t*k.t*(3-2*k.t),x=(k.x0+(k.x1-k.x0)*e+.5)*CS,y=(k.y0+(k.y1-k.y0)*e+.5)*CS-Math.sin(k.t*Math.PI)*CS*1.6,im=SPRITE.carpet;if(im){cx.save();cx.translate(x,y);cx.rotate(Math.sin(k.t*12)*.25);const z=CS*(1.1+Math.sin(k.t*Math.PI)*.5);cx.drawImage(im,-z/2,-z/2,z,z);cx.restore()}if(rnd()<.6)parts.push({x,y,vx:(rnd()-.5)*CS*2,vy:(rnd()-.5)*CS*2,l:.6,col:'#ffd24a',s:2+rnd()*CS*.08,star:1})}
  for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];if(f.delay>0){f.delay-=dt;continue}f.t+=dt/f.dur;if(f.t>=1){fxs.splice(i,1);continue}const im=FXI[f.k];if(!im)continue;const e=1-Math.pow(1-f.t,3),sz=f.s0+(f.s1-f.s0)*e;f.rot+=f.vr*dt;
   cx.globalAlpha=f.a0*(f.t<.15?f.t/.15:1-(f.t-.15)/.85);if(f.add)cx.globalCompositeOperation='lighter';cx.save();cx.translate(f.x,f.y);cx.rotate(f.rot);const ar=im.naturalHeight/im.naturalWidth;cx.drawImage(im,-sz/2,-sz*ar/2,sz,sz*ar);cx.restore();cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
  if(NX&&!busy){const n=NX;NX=null;if(!over&&!tool&&!$('modal').classList.contains('on')&&now-n.t<900&&grid[n.r][n.c]&&grid[n.r2][n.c2]&&grid[n.r][n.c].id===n.a&&grid[n.r2][n.c2].id===n.b)trySwap(n.r,n.c,n.r2,n.c2)}
  if(!busy&&!over&&now-lastAct>4500){if(!hintMv){hintMv=bestHint()||{};hintT=now}}else if(busy||now-lastAct<4500)hintMv=null;
  if(hintMv&&hintMv.area&&!busy)hintFrame(now);
  if(flash>0){cx.fillStyle='rgba(255,250,220,'+flash*.5+')';cx.fill(boardClip());flash=Math.max(0,flash-dt*3)}
  cx.restore()}
 drawFx(dt);requestAnimationFrame(frame)}

function hintFrame(now){const A=hintMv.area,has=(r,c)=>A.has(r*100+c),E=[];for(const v of A){const r=(v/100)|0,c=v%100,x=c*CS,y=r*CS;if(!has(r-1,c))E.push([x,y,x+CS,y]);if(!has(r,c+1))E.push([x+CS,y,x+CS,y+CS]);if(!has(r+1,c))E.push([x+CS,y+CS,x,y+CS]);if(!has(r,c-1))E.push([x,y+CS,x,y])}
 const a=Math.min(1,(now-hintT)/350);cx.save();cx.lineCap='round';cx.globalAlpha=a*(.75+.25*Math.sin(now/220));cx.strokeStyle='rgba(255,196,40,.55)';cx.lineWidth=CS*.13;cx.beginPath();for(const e of E){cx.moveTo(e[0],e[1]);cx.lineTo(e[2],e[3])}cx.stroke();cx.strokeStyle='#fff6c8';cx.lineWidth=CS*.045;cx.stroke();
 if(SPRITE.spark){cx.globalCompositeOperation='lighter';E.forEach((e,i)=>{for(let j=0;j<2;j++){const t=((now/900+i*.37+j*.5)%1),z=CS*.42*Math.sin(((now/500+i*.7+j)%1)*Math.PI);cx.drawImage(SPRITE.spark,e[0]+(e[2]-e[0])*t-z/2,e[1]+(e[3]-e[1])*t-z/2,z,z)}})}
 cx.restore()}

let fxDirty=1;function drawFx(dt){const bz=flyers.length||confetti.length;if(!bz&&!fxDirty)return;fxDirty=bz?1:0;fx.clearRect(0,0,innerWidth,innerHeight);
 for(let i=flyers.length-1;i>=0;i--){const f=flyers[i];f.t+=dt/f.d;if(f.t>=1){flyers.splice(i,1);const el=$('gI'+f.gi);if(el){const g=el.parentElement;g.classList.remove('bump');void g.offsetWidth;g.classList.add('bump')}snd(1200+rnd()*300,.05,'sine',.03);continue}
  const e=f.t*f.t*(3-2*f.t);const x=f.sx+(f.tx-f.sx)*e,y=f.sy+(f.ty-f.sy)*e-Math.sin(f.t*Math.PI)*80;const s=CS*(.9-.4*f.t);fx.globalAlpha=1;fx.drawImage(f.img,x-s/2,y-s/2,s,s)}
 for(let i=confetti.length-1;i>=0;i--){const q=confetti[i];q.l-=dt*.35;if(q.l<=0||q.y>innerHeight+20){confetti.splice(i,1);continue}q.vy+=300*dt;q.vx*=.99;q.x+=q.vx*dt;q.y+=q.vy*dt;q.rot+=q.vr*dt;
  fx.save();fx.translate(q.x,q.y);fx.rotate(q.rot);fx.scale(1,Math.cos(q.rot*1.7));fx.fillStyle=q.col;fx.fillRect(-5,-3,10,6);fx.restore()}}
function confettiBurst(){for(let i=0;i<160;i++)confetti.push({x:innerWidth/2+(rnd()-.5)*80,y:innerHeight*.45,vx:(rnd()-.5)*900,vy:-400-rnd()*700,rot:rnd()*6,vr:(rnd()-.5)*12,l:1+rnd(),col:['#ffc21a','#ff3b3b','#2f7bff','#2fcf5a','#a24dff','#fff'][i%6]})}
// ---------- screens / meta
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id))}
let toastT;function toast(s){const t=$('toast');t.innerHTML=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),1100)}
function modal(h){const tb=$('tutBub');if(tb)tb.classList.remove('on');tutOff();$('mbox').innerHTML=h;$('mbox').classList.toggle('sul',h.includes('msul'));$('modal').classList.add('on')}
window.closeModal=()=>$('modal').classList.remove('on');
function win(){over=true;SV.streak2=Math.min(3,(SV.streak2||0)+1);mood('sultan_win',4000);SND.win();const mv=window.LASTM!=null?window.LASTM:moves;window.LASTM=null;const th=starTh();const st=SCORE>=th[2]?3:SCORE>=th[1]?2:1;const coins=25+Math.min(30,mv*2);const RW=lvlRewards(SV.lvl,st);SV.lvl++;SV.stars++;SV.coins+=coins;save();
 confettiBurst();(window.TLX||TLW).forEach((_,i)=>setTimeout(()=>SND.click&&SND.click(),450+i*75+420));modal(`<canvas class="msul" width="240" height="240" data-an="win"></canvas><div class="ribbon"><div class="rbl" style="font-size:${rblS(window.CURL||SV.lvl-1)}em"><img src="img/ttl_bolum.png">${numImg(window.CURL||SV.lvl-1)}</div><div class="fall">${(window.TLX||TLW).map((w,i)=>`<img src="${window.TLP||'img/tl'}${i}.png" style="width:${(w/(window.TLXS||TLS)*100).toFixed(2)}%;animation-delay:${(.45+i*.075).toFixed(3)}s">`).join('')}</div></div><div class="stars2">${[0,1,2].map(i=>`<img src="img/i_star.png" class="${i<st?'on':''} s${i}" style="animation-delay:${.35+i*.3}s">`).join('')}</div><p>+1 <img class="ic" src="img/i_star.png"> yıldız · +${coins} <img class="ic" src="img/i_coin.png"></p>${RW}<button class="adb" id="ad2x" onclick="adDouble(${coins})">🎬 İzle · 2 kat altın</button><button onclick="closeModal();goHome()">Saraya Dön</button><button class="alt" onclick="closeModal();nextLevel()">Sonraki Bölüm</button>`)}
const adMv=()=>lvl&&lvl.hard?20:5; // reklam izleyince verilen hamle
function lose(){over=true;mood('sultan_sad',4000);SND.lose();modal(`<canvas class="msul" width="240" height="240" data-an="sad"></canvas><img class="mttl" src="img/ttl_hamlebitti.png">${loseInfo()}${AD.contUsed?'':`<button class="adb" onclick="adContinue()">🎬 İzle · +${adMv()} hamle</button>`}${lvl.hard&&!AD.contUsed&&(!AMB||ADS.ready.rw)?'':'<button class="alt" onclick="closeModal();extraMoves()">+5 hamle · 300 <img class="ic" src="img/i_coin.png"></button>'}<br><button class="gray" onclick="giveUp(1)">Tekrar Dene</button><button class="gray" onclick="giveUp(0)">Saray</button>`)}
window.extraMoves=()=>{if(SV.coins<300){toast('Altın yetmiyor');setTimeout(()=>lose(),900);return}SV.coins-=300;save();moves+=5;over=false;setMoves();bigTtl('plus5');SND.special()};
window.__sl0=startLevel;window.startLevel=startLevel;window.quitLv=u=>{if(u){try{SV.streak2=0;window.loseLife&&loseLife()}catch(e){}}window.__used=0;goHome()};window.goHome=goHome;
const TASKS=[{id:'fountain',n:'Avludaki çeşmeyi onar',c:1},{id:'carpet',n:'Taht odasına halı ser',c:2},{id:'lamps',n:'Kandilleri yak',c:2},{id:'tiles',n:'İznik çinilerini yenile',c:3},{id:'garden',n:'Lale bahçesini ek',c:3},{id:'coffee',n:'Kahve köşesini kur',c:3},{id:'throne',n:'Altın tahtı cilala',c:4},{id:'dome',n:'Kubbeyi altınla kapla',c:5},{id:'crown',n:'Sultanın tacını parlat',c:5},
 {id:'fountain2',img:'fountain',n:'Mermer havuzu doldur',c:5},{id:'tiles2',img:'tiles',n:'Harem duvarlarını süsle',c:6},{id:'lamps2',img:'lamps',n:'Bahçeye fenerler as',c:6},{id:'garden2',img:'garden',n:'Lale bayramı hazırla',c:7},{id:'carpet2',img:'carpet',n:'Divanhaneye halı ser',c:7},{id:'coffee2',img:'coffee',n:'Misafir odasını döşe',c:8},{id:'throne2',img:'throne',n:'Elçi kabul salonunu aç',c:8},{id:'dome2',img:'dome',n:'Minareleri onar',c:9},{id:'crown2',img:'crown',n:'Hazine odasını doldur',c:10},{id:'tiles3',img:'tiles',n:'Çini köşkü yenile',c:10},{id:'dome3',img:'dome',n:'Sarayın büyük açılışı',c:12}];
window.fmtN=n=>{n=+n||0;const en=window.LANG==='en';const f=(v,u)=>(v>=100?Math.floor(v):Math.floor(v*10)/10).toLocaleString(en?'en-US':'tr-TR')+u;return n>=1e6?f(n/1e6,'M'):n>=1e4?f(n/1e3,en?'K':'B'):n.toLocaleString(en?'en-US':'tr-TR')};
function goHome(){show('home');$('hStars').textContent=fmtN(SV.stars);$('hCoins').textContent=fmtN(SV.coins);$('play').textContent='Bölüm '+SV.lvl;
 $('tasks').innerHTML=TASKS.map(t=>{const d=SV.tasks[t.id];return `<div class="task ${d?'done':''}"><img class="ti" src="img/t_${t.img||t.id}.png"><span class="tn">${t.n}</span>${d?'<img class="tk" src="img/i_check.png">':`<button data-t="${t.id}" ${SV.stars<t.c?'disabled':''}>${SV.stars<t.c?'<img src="img/i_lock.png">':''}${t.c} <img src="img/i_star.png"></button>`}</div>`}).join('');
 const g=$('sultan').getContext('2d');g.clearRect(0,0,520,520);drawSultan(g,520)}
$('tasks').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b||b.disabled)return;const t=TASKS.find(x=>x.id===b.dataset.t);if(SV.stars<t.c)return;SV.stars-=t.c;SV.tasks[t.id]=1;const g=giveBoost(1+(t.c>=8?1:0));save();SND.win();goHome();modal(`<img class="mttl" src="img/ttl_gorev.png"><p>${t.n}</p><p>Sultan'ın hediyesi:</p>${rwHtml(g)}<button onclick="closeModal()">Teşekkürler</button>`)});
$('play').onclick=()=>{SND.click();startLevel(SV.lvl)};

buildSprites();loadArt();
goHome();frame();
$('sultan').addEventListener('pointerdown',()=>{window.SCEL=performance.now()/1000+1.4;snd(784,.12,'triangle',.06);setTimeout(()=>snd(1046,.15,'triangle',.06),110)});
(function homeAnim(){if($('home').classList.contains('on')){const g=$('sultan').getContext('2d');const t=performance.now()/1000;g.clearRect(0,0,520,520);if(SANI.idle){if((window.SCEL||0)>t){HMA.set('win');window.SCEL=0}HMA.draw(g,0,0,520,520);requestAnimationFrame(homeAnim);return}g.save();g.translate(0,Math.sin(t*2)*6);g.translate(260,260);g.rotate(Math.sin(t*1.3)*.03);g.translate(-260,-260);const HB=window.HB||(window.HB={pose:'sultan',t0:-9});const want=(window.SCEL||0)>t?'sultan_win':'sultan';if(want!==HB.pose&&t-HB.t0>.45){HB.prevPose=HB.pose;HB.pose=want;HB.t0=t}if(SIMG.sultan&&SIMG.sultan_win){const u=Math.min(1,(t-HB.t0)/.5);let sx=1,sy=1,dy=0;if(u<.22){const q=u/.22;sy=1-.2*q;sx=1+.1*q}else if(u<1){const q=(u-.22)/.78,sp=Math.exp(-4*q)*Math.cos(q*14);sy=1+.16*sp;sx=1-.08*sp;dy=-Math.max(0,Math.sin(q*Math.PI))*26*(1-q)}
 const cel=HB.pose==='sultan_win',br=1+Math.sin(t*2.2)*.012,wig=cel?Math.sin(t*10)*.03:0;g.translate(260,520);g.rotate(wig*.3);g.scale(sx*(1+(br-1)*.5),sy*br);g.translate(-260,-520);const k=(u<.22&&HB.prevPose)?HB.prevPose:HB.pose;poseDraw(g,k,520,1,dy+(cel?-Math.abs(Math.sin(t*7))*10:0),k==='sultan_win'?1.02:1)}else if((window.SCEL||0)>t){const im=SIMG.sultan_win;const k=1+Math.sin((window.SCEL-t)*14)*.03;g.translate(260,520);g.scale(k,k);g.translate(-260,-520-Math.abs(Math.sin((window.SCEL-t)*8))*18);if(im){const w=520*im.naturalWidth/im.naturalHeight;g.drawImage(im,(520-w)/2,0,w,520)}}else{const br=1+Math.sin(t*2.2)*.012;g.translate(260,520);g.scale(1+(br-1)*.5,br);g.translate(-260,-520);drawSultan(g,520,(t%3.4)<.13)}g.restore();if(SIMG.sultan){g.save();g.globalCompositeOperation='source-atop';const x=((t*.35)%2.4-.6)*520;const gr=g.createLinearGradient(x-80,0,x+80,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,240,200,.28)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,520,520);g.restore()}}requestAnimationFrame(homeAnim)})();
if(/[?&]lvl=(\d+)/.test(location.search))startLevel(+RegExp.$1);
window.SM={findMove,get goals(){return goals},get moves(){return moves},get over(){return over},get grid(){return grid},get busy(){return busy},startLevel,trySwap,tapSpecial,findGroups,hasMove};
// floating golden dust motes (ambient life)
(function(){const c=$('dust');if(!c)return;const g=c.getContext('2d');let W,H;const P=[];function rs(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}rs();addEventListener('resize',rs);
 for(let i=0;i<38;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.8+Math.random()*2.2,v:6+Math.random()*16,w:Math.random()*6,s:.5+Math.random()});
 let L=performance.now();(function f(){const n=performance.now(),dt=Math.min(.05,(n-L)/1000);L=n;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  for(const p of P){p.y-=p.v*dt;p.x+=Math.sin(n/1000*p.s+p.w)*8*dt;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}const a=.35+.35*Math.sin(n/400*p.s+p.w);
   const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);gr.addColorStop(0,'rgba(255,225,150,'+a+')');gr.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,p.r*4,0,7);g.fill()}
  requestAnimationFrame(f)})()})();
setInterval(()=>{if($('home').classList.contains('on')&&!document.hidden)window.SCEL=performance.now()/1000+1.2},7000);
// ---- fon müziği: Hicaz makamında ud + kanun + darbuka döngüsü (ElevenLabs müziği gelince değiştirilecek)
const MUS={on:localStorage.getItem('sm_mute')!=='1',playing:false,step:0,next:0};
const MEL=[[7,4,5,4,3,2,1,2],[3,4,5,7,5,4,3,-1],[7,9,8,7,5,4,5,7],[5,4,3,2,1,2,0,-1]];
const DRUM='D.t.D.t.D.ttD.t.';// düm-tek
function musTick(){if(!MUS.playing)return;const a=ac(),spb=60/104/2;while(MUS.next<a.currentTime+.15){const s=MUS.step,bar=Math.floor(s/8)%MEL.length,n=MEL[bar][s%8],dt=Math.max(0,(MUS.next-a.currentTime));const save=AU.mv;
  setTimeout(()=>{if(!MUS.playing)return;AU.mv=.42;if(n>=0)pluck(HZ[n],.38,.9,s%2===0?1:0);if(s%8===0)pluck(HZ[0]/2,.45,1.6);if(s%16===8)pluck(HZ[4]/2,.35,1.4);const d=DRUM[s%16];if(d==='D')drum(.22);else if(d==='t')noise(.06,.09,'highpass',3500);if(s%32===28)[7,9,11].forEach((k,i)=>setTimeout(()=>pluck(HZ[k],.18,.7,1),i*60));AU.mv=save},dt*1000);
  MUS.step++;MUS.next+=spb}setTimeout(musTick,60)}
// Envato fon müzikleri: sırayla, kısık sesle (sentez döngü sadece yedek)
const PL={n:12,i:+(localStorage.getItem('sm_trk')||0)%12,src:null,g:null,buf:{},tok:0,off:0,st:0};
function plGain(){const a=ac();if(!PL.g){PL.g=a.createGain();PL.g.gain.value=VOLM/100*.45;PL.g.connect(a.destination)}return PL.g}
function plGet(i){if(PL.pi===i&&PL.pp)return PL.pp;PL.pi=i;PL.pp=plLoad1(i);PL.pp.catch(()=>{PL.pi=-1});return PL.pp}
async function plLoad1(i){const r=await fetch('music/bg'+String(i+1).padStart(2,'0')+'.m4a');const d=await ac().decodeAudioData(await r.arrayBuffer());let out=d;try{const oc=new OfflineAudioContext(1,Math.ceil(d.duration*24000),24000);const s=oc.createBufferSource();s.buffer=d;s.connect(oc.destination);s.start();out=await oc.startRendering()}catch(e){}return out}
setTimeout(()=>{if(MUS.on)plGet(PL.i).catch(()=>{})},600);
function plPlay(){const tok=++PL.tok;plGet(PL.i).then(buf=>{if(tok!==PL.tok||!MUS.playing)return;const a=ac();if(PL.src){const o=PL.src;PL.src=null;try{o.stop()}catch(e){}}const s=a.createBufferSource();s.buffer=buf;s.connect(plGain());s.onended=()=>{if(PL.src!==s||!MUS.playing)return;PL.src=null;PL.i=(PL.i+1)%PL.n;PL.off=0;localStorage.setItem('sm_trk',PL.i);plPlay()};const off=(PL.off||0)%buf.duration;PL.src=s;try{const gg=plGain().gain,tv=VOLM/100*.45;gg.cancelScheduledValues(a.currentTime);gg.setValueAtTime(0,a.currentTime);gg.linearRampToValueAtTime(tv,a.currentTime+1.2)}catch(e){}s.start(0,off);PL.st=a.currentTime-off;PL.off=0}).catch(()=>{PL.i=(PL.i+1)%PL.n;PL.off=0;if(tok===PL.tok&&MUS.playing)setTimeout(plPlay,500)})}
function musStart(){if(!MUS.on||MUS.playing)return;MUS.playing=true;plPlay()}
function musStop(){MUS.playing=false;PL.tok++;if(PL.src){const o=PL.src;PL.src=null;try{PL.off=AC?(AC.currentTime-PL.st):0}catch(e){}try{o.stop()}catch(e){}}}
addEventListener('pointerdown',()=>{if(MUS.on)musStart()},{once:false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)musStop();else if(MUS.on&&AC)musStart()});
(function(){const b=document.createElement('button');b.id='musBtn';const set=()=>{b.textContent=MUS.on?'🔊':'🔇'};set();b.onclick=e=>{e.stopPropagation();MUS.on=!MUS.on;localStorage.setItem('sm_mute',MUS.on?'0':'1');AU.mv=MUS.on?VOLS/100:0;if(MUS.on)musStart();else musStop();set()};AU.mv=MUS.on?VOLS/100:0;document.body.appendChild(b)})();

// ---- ElevenLabs efekt sesleri (gerçek kayıtlar); yüklenene kadar sentez sesler çalar
const SFXB={},SFXK=['pop','swap','boom','rocket','zap','ice','chain','vase','crate','combo','win','lose','special','click','masallah','kombo','muhtesem','sahane','padisah','unlock','ins1','ins2','ins3','inb1','inb2','inb3','instas','inskal','inspar'],SFXW={};function sfxLoad(){const a=ac();SFXK.forEach(k=>{if(SFXB[k]||SFXW[k]>performance.now())return;SFXW[k]=performance.now()+8000;fetch('sfx/'+k+'.m4a?v=9').then(r=>r.arrayBuffer()).then(b=>a.decodeAudioData(b)).then(buf=>{SFXB[k]=buf}).catch(()=>{SFXW[k]=performance.now()+1500})})}
function sfx(k,v,rate){const b=SFXB[k];if(!b)return false;try{const a=ac(),s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=rate||1;g.gain.value=(v||1)*AU.mv*((typeof VLEN!=='undefined'&&!VLEN[k]&&performance.now()<VEND)?.45:1);s.connect(g);g.connect(AU.out);s.start();return true}catch(e){return false}}
addEventListener('pointerdown',function once(){sfxLoad();removeEventListener('pointerdown',once)});try{sfxLoad()}catch(e){}(function mw(){if(!window.INTRO_ON&&!document.getElementById('intro')){try{if(MUS.on)musStart()}catch(e){}}else setTimeout(mw,300)})&&0;setTimeout(function mw2(){if(!window.INTRO_ON&&!document.getElementById('intro')){try{if(MUS.on)musStart()}catch(e){}}else setTimeout(mw2,300)},1500);
(function(){const W={pop:k=>sfx('pop',.7,[1,1.06,1.19,1.26,1.41,1.5,1.59][Math.min(6,combo)]),swap:()=>sfx('swap',.6),boom:()=>sfx('boom',.9),rocket:()=>sfx('rocket',.7),zap:()=>sfx('zap',.75),ice:()=>sfx('ice',.8),chain:()=>sfx('chain',.8),crack:v=>sfx(v?'vase':'crate',.8),special:()=>sfx('special',.75),combo:()=>sfx('combo',.6),click:()=>sfx('click',.8),win:()=>sfx('win',.9),lose:()=>sfx('lose',.8),repair:()=>sfx('special',.75),unlock:()=>sfx('unlock',.85)};
 for(const k in W){const orig=SND[k];SND[k]=(...a)=>{if(!W[k](...a)&&orig)orig(...a)}}if(window.__introSfx)window.__introSfx.forEach(f=>{try{f()}catch(e){}})})();
Object.keys(SND).forEach(k=>{const f=SND[k];SND[k]=function(){if(window.INTRO_ON){if(k==='special'&&window.__introQ)window.__introQ.push(()=>f());return}return f.apply(this,arguments)}}); // giriş animasyonu sürerken oyun sesi araya girmez
// ---- öğretici (ilk bölümler)
const TUT={mv:null};
function bubble(html,ms,force){if(!force){SV.bc=SV.bc||{};const k=html.replace(/<[^>]+>/g,'').slice(0,40);if((SV.bc[k]||0)>=3)return;SV.bc[k]=(SV.bc[k]||0)+1;save()}let b=$('tutBub');if(!b){b=document.createElement('div');b.id='tutBub';document.body.appendChild(b)}b.innerHTML='<img src="img/sultan.png"><div>'+html+'</div>';b.classList.remove('on','top','mini');b.style.top='';b.style.bottom='';placeBub(b);void b.offsetWidth;b.classList.add('on');SND.click();clearTimeout(bubble.t);bubble.t=setTimeout(()=>b.classList.remove('on'),ms||7000);bubble.t0=performance.now()}
function placeBub(b){const bo=$('boosters');if(!bo||!$('game')||!$('game').classList.contains('on'))return;b.classList.add('mini');const r=bo.getBoundingClientRect();b.style.top='';b.style.bottom=Math.max(4,innerHeight-r.bottom)+'px'}
addEventListener('pointerdown',e=>{const b=$('tutBub');if(b&&b.classList.contains('on')&&performance.now()-(bubble.t0||0)>700)b.classList.remove('on')},true);

function tutStart(n){SV.seen=SV.seen||{};if(over)return;
 if(n===1&&!SV.seen.t1){const m=findMove();if(!m)return;TUT.mv=m;let h=$('tutHand');if(!h){h=document.createElement('div');h.id='tutHand';h.textContent='👆';document.body.appendChild(h)}h.style.display='block';TUT.stage='l1a';bubble('Merhaba! Ben Sultan. 👋<br>Parlayan taşı <b>parmağınla kaydır</b>, aynı <b>3 taşı</b> yan yana getir!',0,true);return}
 if(n===2&&!SV.seen.t2){if(tutRocket())return}
 const T=[['cini','t13','Eski <b>çinileri</b> parlat! Üstlerindeki taşları patlat ✨'],['drop','t16','<b>Hazine sandıklarını</b> en alta indir, topla! 💰'],['bal','t19','<b>Şerbet</b> her hamlede yayılır! Hamlende hiç şerbet temizlemezsen büyür 🍯'],['kafes','t23','<b>Kafesli</b> taşlar kaymaz. İki kez patlat, kafes kırılsın! 🔒'],['box','t3','Ahşap <b>sandıkları</b> kırmak için hemen yanlarında eşleşme yap! 📦'],['ice','t4','<b>Buzlu</b> taşlar hareket etmez. İçindeki taşı eşleştir, buz kırılsın! 🧊'],['chain','t7','<b>Zincirli</b> taşı kaydıramazsın ama eşleşmeye sokarsan zincir kopar! ⛓️'],['vase','t9','<b>Çömlekler</b> iki vuruşta kırılır. Yanında patlat! 🏺']];
 for(const [k,id,txt] of T)if(goals.some(g=>g.t===k)&&!SV.seen[id]){SV.seen[id]=1;save();bubble(txt,5200);return}
 if(lvl&&lvl.mask&&!SV.seen.shape){SV.seen.shape=1;save();bubble('Tahtanın şekli değişti! Taşlar boşlukların etrafından kayar. 😉',4500)}}
function tutHandOn(m){TUT.mv=m;let h=$('tutHand');if(!h){h=document.createElement('div');h.id='tutHand';h.textContent='👆';document.body.appendChild(h)}h.style.display='block'}
async function idle(){await sleep(400);while(busy)await sleep(120);await sleep(250)}
async function tutDone(){TUT.mv=null;const h=$('tutHand');if(h)h.style.display='none';SV.seen=SV.seen||{};const st=TUT.stage;TUT.stage=null;
 if(st==='l1a'){await idle();const m=findMove();if(m&&!over){TUT.stage='l1b';tutHandOn(m);bubble('Süper! 👏 Bir tane daha yap, sonra kendin oyna!',0,true);return}}
 if(st==='l1a'||st==='l1b'){SV.seen.t1=1;save();setTimeout(()=>bubble('Harika! 🎉 Üstteki <b>hedefleri</b> hamlelerin bitmeden topla! Elin alıştı, şimdi sıra sende 😉',5200,true),700);return}
 if(st==='l2a'){await idle();let rc=null;for(let r=0;r<ROWS&&!rc;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&grid[r][c].sp){rc=[r,c];break}
  if(rc&&!over){TUT.stage='l2b';tutHandOn([rc[0],rc[1],rc[0],rc[1]]);bubble('<b>Roket</b> oldu! 🚀 Şimdi rokete <b>dokun</b>, bütün sırayı temizlesin!',0,true);return}
  tutSpecialInfo()}}
function tutSpecialInfo(){SV.seen.t2=1;save();setTimeout(()=>modal(`<img class="mttl" src="img/ttl_ozel.png"><div class="tutRow"><img src="img/rh.png"><span><b>4'lü dizi</b> → Roket<br><small>Bütün sırayı temizler</small></span></div><div class="tutRow"><img src="img/bomb.png"><span><b>L ya da T şekli</b> → Bomba<br><small>Etrafını patlatır</small></span></div><div class="tutRow"><img src="img/light.png"><span><b>5'li dizi</b> → Nazar Küresi<br><small>Bir rengin hepsini siler</small></span></div><p><small>İki özel taşı birleştir, dev patlama!</small></p><button onclick="closeModal()">Anladım!</button>`),600)}
function tutRocket(){const K=[...new Set(grid.flat().filter(x=>x&&!x.sp).map(x=>x.k))];for(let tries=0;tries<60;tries++){const r=1+Math.floor(Math.random()*(ROWS-2)),c=Math.floor(Math.random()*(COLS-3));const cells=[[r,c],[r,c+1],[r,c+2],[r,c+3],[r-1,c+2]];if(cells.some(([a,b])=>!grid[a]||!grid[a][b]||grid[a][b].sp||locked(a,b)||isHole(a,b)))continue;
  const k=grid[r][c+3].k;const sv=cells.map(([a,b])=>grid[a][b].k);const o=K.find(x=>x!==k);grid[r][c].k=k;grid[r][c+1].k=k;grid[r][c+3].k=k;grid[r-1][c+2].k=k;grid[r][c+2].k=o;
  if(findGroups().length===0){swapRaw(r-1,c+2,r,c+2);const g=findGroups();swapRaw(r-1,c+2,r,c+2);if(g.length&&g.some(x=>specialFor(x))){TUT.stage='l2a';tutHandOn([r-1,c+2,r,c+2]);bubble('Şimdi <b>4 taşı</b> yan yana getir, <b>Roket</b> yap! 🚀',0,true);return true}}
  cells.forEach(([a,b],i)=>grid[a][b].k=sv[i])}tutSpecialInfo();return true}
(function(){const ts=tapSpecial;tapSpecial=async function(r,c){if(TUT.stage==='l2b'){if(!TUT.mv||TUT.mv[0]!==r||TUT.mv[1]!==c){SND.bad();return}TUT.mv=null;TUT.stage=null;const h=$('tutHand');if(h)h.style.display='none';await ts.apply(this,arguments);await idle();tutSpecialInfo();return}return ts.apply(this,arguments)};window.SM&&(window.SM.tapSpecial=tapSpecial)})();
// ---- bölüme göre değişen arka planlar (yumuşak geçiş)
const BGS=['bg_a','bg_b','bg_c','bg_d'];BGS.forEach(k=>{const i=new Image();i.src='img/'+k+'.jpg'});
function setBg(n){const k=n===0?'bg':BGS[(Math.max(1,n)-1)%BGS.length],L=$('bgL');if(!L||L.dataset.k===k)return;L.dataset.k=k;const d=document.createElement('div');d.className='bgImg2';d.style.backgroundImage='url(img/'+k+'.jpg)';L.insertBefore(d,L.querySelector('.lg'));requestAnimationFrame(()=>d.classList.add('on'));setTimeout(()=>{[...L.querySelectorAll('.bgImg2')].forEach(x=>{if(x!==d)x.remove()});const b=$('bgImg');if(b)b.style.opacity=0},1300)}
(function(){const sl=startLevel;window.startLevel=startLevel=function(n){setBg(n);return sl.apply(this,arguments)};const gh=goHome;window.goHome=goHome=function(){const r=gh.apply(this,arguments);setBg(0);return r}})();
setBg(0);
// ---- bölüm afişi
function lvlBanner(n){if(!lvl.hard)return;let b=$('lvlBan');if(!b){b=document.createElement('div');b.id='lvlBan';document.body.appendChild(b)}
 const hard=lvl.hard===2?'<img class="hdi" src="img/ttl_superzor.png">':lvl.hard?'<img class="hdi" src="img/ttl_zor.png">':'';
 b.innerHTML=hard+'<div class="ribbon rs"><div class="rbl big" style="font-size:'+rblS(n)+'em"><img src="img/ttl_bolum.png">'+numImg(n)+'</div></div><div class="g">'+goals.map((g,i)=>'<span><canvas id="bg'+i+'" width="72" height="72"></canvas><b>'+g.n+'</b></span>').join('')+'</div>';
 goals.forEach((g,i)=>{const sp=goalSpr(g);if(sp)$('bg'+i).getContext('2d').drawImage(sp,4,4,64,64)});
 b.classList.remove('on','out');void b.offsetWidth;b.classList.add('on');if(lvl.hard)SND.boom&&setTimeout(()=>drum(.35),200);else SND.special&&SND.special();clearTimeout(lvlBanner.t);lvlBanner.t=setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.classList.remove('on','out'),500)},1700)}
// ---- Sultan Bonusu: kalan hamleler havai fişeğe dönüşür
const bflies=[];
async function sultanBonus(){window.LASTM=moves;busy=true;over=true;let skip=0,fin=0;const end=()=>{if(fin)return;fin=1;off&&off();window.BONUS=0;busy=false;win()};
 {const ce=$('comboT');if(ce)ce.classList.remove('on')}mood('sultan_win',9000);SND.combo();setTimeout(()=>voice('masallah',true),Math.max(0,VEND-performance.now()));
 let owe=0;const off=window.fest&&window.fest.on(()=>{if(skip)return;skip=1;SV.coins+=moves+owe;moves=0;setMoves();bflies.length=0;end()});
 await sleep(2500);if(skip)return;window.fest&&window.fest.dim(0);await sleep(260);if(skip)return;
 if(moves<=0)return end();
 window.BONUS=1;const kinds=['rh','rv','bomb','rh','rv','carpet'],used=new Set();let k=0;window.fest&&window.fest.prize(0);let got=0;
 while(moves>0){moves--;setMoves();$('movesBox').classList.remove('bump');void $('movesBox').offsetWidth;$('movesBox').classList.add('bump');
  const C=[];if(++k<=12)for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(p&&!p.sp&&!p.dr&&!p.die&&!locked(r,c)&&!used.has(r*COLS+c))C.push([r,c])}
  if(!C.length){SV.coins+=1;window.fest&&window.fest.prize(++got);tone(900+k*10,.06,'triangle',.04);await sleep(35);if(skip)return;continue}
  const [r,c]=C[(rnd()*C.length)|0];used.add(r*COLS+c);owe+=2;bflies.push({x0:COLS-1.2,y0:-1.6,x1:c,y1:r,t:0,sp:kinds[(rnd()*kinds.length)|0]});tone(560+k*42,.16,'triangle',.05,1300);await sleep(80);if(skip)return}
 await sleep(880);if(skip)return;
 const sp=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const p=grid[r][c];if(p&&p.sp&&!p.die)sp.push([r,c])}sp.sort(()=>rnd()-.5);owe=sp.length*2;
 sp.forEach(([r,c],i)=>at(i*.09,()=>{if(skip)return;SV.coins+=2;owe-=2;const s=boardXY(c,r);for(let j=0;j<2;j++)setTimeout(()=>window.fest&&window.fest.coin(s.x+(rnd()-.5)*CS,s.y+(rnd()-.5)*CS,()=>window.fest.prize(++got)),j*70)}));
 await clearCells(sp.map(([r,c],i)=>[r,c,i*.09]));if(skip)return;await gravity();if(skip)return;await resolve();if(skip)return;await sleep(420);end()}
// ---- hedef tamamlandı efekti
(function(){const gt=goalTick;goalTick=function(kind,c,r){const before=goals.map(g=>g.left);gt.apply(this,arguments);goals.forEach((g,i)=>{if(before[i]>0&&g.left<=0){setTimeout(()=>{const el=$('gI'+i);if(!el)return;const b=el.getBoundingClientRect();const d=document.createElement('div');d.className='goalDone';d.style.left=(b.left+b.width/2)+'px';d.style.top=(b.top+b.height/2)+'px';d.innerHTML='<img src="img/i_check.png">';document.body.appendChild(d);setTimeout(()=>d.remove(),1200);SND.combo()},650)}})}})();
// ---- güçlendiriciler: çekiç (animasyonlu), hançer (satır), top (sütun)
if(SV.dagger==null)SV.dagger=2;if(SV.cannon==null)SV.cannon=2;
const BPRICE={hammer:300,dagger:450,cannon:450,shuffle:200};const BNAME={hammer:'Çekiç',dagger:'Hançer',cannon:'Top',shuffle:'Karıştır'};
function boostUI(){[['hammer','bHammer'],['dagger','bDagger'],['cannon','bCannon'],['shuffle','bShuffle']].forEach(([k,id])=>{const e=$(id);if(e)e.textContent=(SV[k]||0)>0?SV[k]:'+'})}
function buyBoost(t){if((AD.buys||0)>=2){toast('Bu bölümde en fazla 2 güçlendirici alınabilir');return false}if(SV.coins<BPRICE[t]){adBoostOffer(t);return false}AD.buys=(AD.buys||0)+1;SV.coins-=BPRICE[t];SV[t]=(SV[t]||0)+1;save();boostUI();buyFx(t);SND.special();return true}
function buyFx(t){const B={hammer:'bHammer',dagger:'bDagger',cannon:'bCannon',shuffle:'bShuffle'};const sb=$(B[t]);const slot=(sb&&sb.closest('button'))||sb||$('boosters');const r=slot.getBoundingClientRect();const e=document.createElement('div');e.className='buyfx';e.innerHTML='<img src="img/i_'+t+'.png"><b>+1</b>';e.style.left=(r.left+r.width/2)+'px';e.style.top=(r.top)+'px';document.body.appendChild(e);setTimeout(()=>e.remove(),1300)}
function bubbleTool(t){if(typeof bubble!=='function')return;if(tool===t)bubble(t==='hammer'?'<b>Çekiç</b>: kırmak istediğin taşa dokun! 🔨':t==='dagger'?'<b>Hançer</b>: bir taşa dokun, o <b>satırın tamamını</b> keser! 🗡️':'<b>Top</b>: bir taşa dokun, o <b>sütunun tamamını</b> vurur! 💣',2600)}
function ovImg(src,x,y,w,cls){const i=document.createElement('img');i.src=src;i.className='ovb '+(cls||'');i.style.cssText=`left:${x}px;top:${y}px;width:${w}px`;document.body.appendChild(i);return i}
async function hammerAnim(r,c){const p=boardXY(c,r);const im=ovImg('img/i_hammer.png',p.x,p.y,CS*2.4,'hm');SND.swap();await sleep(380);for(let q=0;q<14;q++){const ang=rnd()*6.28,v=CS*(4+rnd()*8);parts.push({x:(c+.5)*CS,y:(r+.5)*CS,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v-CS*3,l:1,col:['#d9a35a','#fff','#ffd24a'][q%3],s:3+rnd()*CS*.1,rot:rnd()*6,sq:1})}shake=14;flash=.35;bfx('fx_ring',(c+.5)*CS,(r+.5)*CS,{dur:.45,s0:CS*.3,s1:CS*2.4});bfx('fx_spark',(c+.5)*CS,(r+.5)*CS,{dur:.5,s0:CS*.6,s1:CS*2.2,vr:6});SND.boom();setTimeout(()=>im.remove(),400)}
async function useLine(t,r,c){SV[t]--;save();boostUI();busy=true;const cells=[],D=520;
 if(t==='dagger'){for(let i=0;i<COLS;i++)cells.push([r,i]);const a=boardXY(-1.2,r),b=boardXY(COLS+.2,r);const im=ovImg('img/i_dagger.png',a.x,a.y,CS*1.9,'dg');im.animate([{left:a.x+'px',transform:'translate(-50%,-50%) rotate(40deg) scale(.8)'},{left:b.x+'px',transform:'translate(-50%,-50%) rotate(40deg) scale(1.1)'}],{duration:D,easing:'cubic-bezier(.5,0,.5,1)'});setTimeout(()=>im.remove(),D);SND.swap();setTimeout(()=>SND.rocket(),60);
  cells.forEach(([y,x],k)=>setTimeout(()=>{bfx('fx_spark',(x+.5)*CS,(y+.5)*CS,{dur:.35,s0:CS*.4,s1:CS*1.5,vr:8});const p=grid[y][x];if(p)p.pop=1;for(let q=0;q<4;q++)parts.push({x:(x+.5)*CS,y:(y+.5)*CS,vx:(rnd()-.3)*CS*8,vy:(rnd()-.5)*CS*6,l:.6,col:'#e8f4ff',s:2+rnd()*CS*.06,star:1})},(k+1)/(COLS+1)*D));beams.push({r,c,h:1,t:-.6})}
 else{for(let i=0;i<ROWS;i++)cells.push([i,c]);const a=boardXY(c,-1);const im=ovImg('img/i_cannon.png',a.x,a.y-CS*.2,CS*2,'cn');await sleep(280);im.classList.add('fire');SND.boom();shake=12;flash=.25;bfx('fx_smoke',(c+.5)*CS,-CS*.2,{dur:.8,s0:CS*.6,s1:CS*2.2,add:0,a0:.7});bfx('fx_boom',(c+.5)*CS,0,{dur:.35,s0:CS*.4,s1:CS*1.6,add:0});setTimeout(()=>im.remove(),700);
  rockets.push({x:c,y:-1,dx:0,dy:1,t:0});cells.forEach(([y,x],k)=>setTimeout(()=>{bfx('fx_boom',(x+.5)*CS,(y+.5)*CS,{dur:.35,s0:CS*.3,s1:CS*1.3,add:0});const p=grid[y][x];if(p)p.pop=1;shake=Math.max(shake,4)},k*(D/ROWS)))}
 await sleep(D+40);await clearCells(cells);await gravity();await resolve();busy=false}
// ---- puan çubuğu ve yıldızlar
let SCORE=0;function starTh(){const M=(lvl&&lvl.moves)||25;return[0,M*95,M*165]}
function addScore(v){SCORE+=v;scoreUI(true)}
function scoreUI(bump){const el=$('scoreRow');if(!el)return;const th=starTh(),max=th[2]*1.08,pct=Math.min(100,SCORE/max*100);$('scFill').style.width=pct+'%';$('scTxt').textContent=SCORE.toLocaleString('tr-TR');
 [1,2,3].forEach(i=>{const s=$('st'+i);if(!s)return;const need=i===1?th[2]*.28:th[i-1];s.style.left=Math.min(97,need/max*100)+'%';const on=SCORE>=need&&(i>1||SCORE>0);if(on&&!s.classList.contains('on')){s.classList.add('on');if(bump){SND.special&&SND.special();const b=s.getBoundingClientRect();for(let k=0;k<1;k++){const d=document.createElement('div');d.className='goalDone';d.style.left=(b.left+b.width/2)+'px';d.style.top=(b.top+b.height/2)+'px';d.innerHTML='<img src="img/i_star.png">';document.body.appendChild(d);setTimeout(()=>d.remove(),1100)}}}if(!on)s.classList.remove('on')});
 if(bump){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}}
let VT=0,VEND=0,VM={k:0,m:0};const VLEN={kombo:950,masallah:1350,muhtesem:1200,sahane:1250,padisah:1850};window.sayV=k=>{const now=performance.now(),st=Math.max(now,VEND+90);if(st-now>1600)return;VEND=st+(VLEN[k]||1000);VT=st;setTimeout(()=>{try{comboImg(k)}catch(e){}sfx(k,1.25)},st-now)};function voice(k,force){const t=performance.now();if(t<VEND-50)return;if(!force&&t-VT<1400)return;VT=t;VEND=t+(VLEN[k]||1000);sfx(k,1.25)}
// ---- ödül sistemi
const BKEYS=['hammer','dagger','cannon','shuffle'];
function giveBoost(n,only){const g={};for(let i=0;i<n;i++){const k=(only||BKEYS)[Math.floor(Math.random()*(only||BKEYS).length)];SV[k]=(SV[k]||0)+1;g[k]=(g[k]||0)+1}return g}
function rwHtml(g,coins){return '<div class="rw">'+Object.entries(g).map(([k,v])=>`<span><img src="img/i_${k}.png">+${v}</span>`).join('')+(coins?`<span><img src="img/i_coin.png">+${coins}</span>`:'')+'</div>'}
function lvlRewards(n,st){let h='';
 if(n%5===0){h+='<p class="rwt">🎁 '+n+'. bölüm hediyesi</p>'+rwHtml(giveBoost(1))}
 if(n%20===0){SV.coins+=150;h+='<p class="rwt">👑 Diyar finali ödülü</p>'+rwHtml(giveBoost(3),150)}
 if(lvl&&lvl.hard===2){h+='<p class="rwt">⚔️ Zor bölüm ödülü</p>'+rwHtml(giveBoost(1,['dagger','cannon']))}
 SV.chest=(SV.chest||0)+st;
 if(SV.chest>=20){SV.chest-=20;SV.coins+=100;h+='<p class="rwt">💎 Yıldız sandığı açıldı!</p>'+rwHtml(giveBoost(1),100)}
 h+=`<div class="chestBar"><img src="img/i_chest.png"><div><i style="width:${SV.chest/20*100}%"></i></div><b>${SV.chest}/20</b></div>`;
 boostUI();return h}
function daily(){const d=new Date().toDateString();if(SV.day===d)return;const y=new Date(Date.now()-864e5).toDateString();SV.streak=SV.day===y?((SV.streak||0)%7)+1:1;SV.day=d;
 const n=SV.streak===7?3:1;const g=giveBoost(n);const c=SV.streak*10;SV.coins+=c;save();boostUI();
 setTimeout(()=>{modal(`<canvas class="msul" width="240" height="240" data-an="win"></canvas><img class="mttl" src="img/ttl_hediye.png"><div class="days">${[1,2,3,4,5,6,7].map(i=>`<span class="${i<=SV.streak?'on':''}">${i}</span>`).join('')}</div><p>${SV.streak}. gün${SV.streak===7?' · BÜYÜK HEDİYE!':''}</p>${rwHtml(g,c)}<button onclick="closeModal();goHome()">Al</button>`);SND.special()},900)}
setTimeout(daily,1200);
window.SMW=()=>win();window.TUTX=()=>TUT;window.TR=()=>tutRocket();
// ---- ayarlar ve nasıl oynanır
(function(){const g=document.createElement('button');g.id='setBtn';g.innerHTML='⚙️';g.onclick=e=>{e.stopPropagation();SND.click();openSet()};document.body.appendChild(g)})();
function contactUs(){let id='-';try{id=((JSON.parse(localStorage.getItem('sm_auth_v1')||'{}').user||{}).id||'-').replace(/-/g,'').slice(0,8).toUpperCase()}catch(e){}const en=window.LANG==='en'||document.documentElement.lang==='en';const b=(en?'Write your message here:':'Mesajını buraya yaz:')+'\n\n\n---\n'+(en?'Player code: ':'Oyuncu kodu: ')+id+'\n'+(en?'Level: ':'Bölüm: ')+SV.lvl;location.href='mailto:sultanmatch0@gmail.com?subject='+encodeURIComponent('Sultan Match - '+(en?'Support':'Destek'))+'&body='+encodeURIComponent(b)}
function openSet(){const on=MUS.on;modal(`<img class="mttl" src="img/ttl_ayarlar.png"><button class="setI" onclick="$('musBtn').click();openSet()">${on?'🔊 Ses ve müzik: Açık':'🔇 Ses ve müzik: Kapalı'}</button><div class="vols"><label><span>🎵 Müzik</span><input type="range" min="0" max="100" step="5" value="${VOLM}" oninput="setVol('m',this.value)" aria-label="Müzik sesi"><b id="vo_m">%${VOLM}</b></label><label><span>🔔 Efektler</span><input type="range" min="0" max="100" step="5" value="${VOLS}" oninput="setVol('s',this.value)" aria-label="Efekt sesi"><b id="vo_s">%${VOLS}</b></label></div><button class="setI" onclick="howTo(0)">📖 Nasıl Oynanır?</button><button class="setI" onclick="resetTut()">🎓 Eğitimi baştan göster</button><button class="setI" onclick="contactUs()">✉️ Bize Ulaş</button><button class="setI gray" onclick="if(window.confirm('Tüm ilerleme silinsin mi?'))resetAll()">🔄 Oyunu baştan başlat</button><p style="font-size:11px;opacity:.7;margin-top:12px">Müzik: Envato Elements · Ses efektleri: ElevenLabs<br>İletişim: sultanmatch0@gmail.com<br><a href="#" class="pvl" onclick="event.preventDefault();window.open('https://siirtehliyet-spec.github.io/soyma-ustasi-site/sultan/privacy.html','_blank')">Gizlilik Politikası</a><br>Sultan Match © 2026 Hozan Çelepkolu</p><button class="gray" onclick="closeModal()">Kapat</button>`)}
window.openSet=openSet;window.setVol=(k,v)=>{v=+v;if(k==='m'){VOLM=v;localStorage.setItem('sm_vm',v);if(PL.g){PL.g.gain.cancelScheduledValues(0);PL.g.gain.value=v/100*.45}}else{VOLS=v;localStorage.setItem('sm_vs',v);if(MUS.on)AU.mv=v/100;clearTimeout(window.__vt);window.__vt=setTimeout(()=>{try{SND.click()}catch(e){}},120)}const o=document.getElementById('vo_'+k);if(o)o.textContent='%'+v};window.$=window.$||$;
window.resetTut=()=>{SV.seen={};SV.bc={};save();closeModal();toast('Eğitim sıfırlandı')};
const HOW=[['Eşleştir','<div class="tutRow"><img src="img/p0.png"><img src="img/p0.png"><img src="img/p0.png"></div><p>Yan yana iki taşın yerini <b>parmağınla kaydırarak</b> değiştir. Aynı renkten <b>3 ya da daha fazla</b> taşı yan yana getirince patlarlar.</p><p>Üstteki <b>hedefleri</b> hamlelerin bitmeden topla!</p>'],
['Özel Taşlar','<div class="tutRow"><img src="img/rh.png"><span><b>4\'lü dizi</b> → Roket: bütün sırayı ya da sütunu temizler</span></div><div class="tutRow"><img src="img/bomb.png"><span><b>L / T şekli</b> → Bomba: etrafını patlatır</span></div><div class="tutRow"><img src="img/light.png"><span><b>5\'li dizi</b> → Nazar Küresi: bir rengin hepsini siler</span></div><div class="tutRow"><img src="img/t_carpet.png"><span><b>2×2 kare</b> → Uçan Halı: hedefe uçar</span></div><p><small>Özel taşa <b>dokun</b> ya da kaydır. <b>İki özel taşı birleştir</b>, dev patlama!</small></p>'],
['Engeller','<div class="tutRow"><img src="img/box1.png"><span><b>Sandık</b>: yanında eşleşme yap, kırılsın</span></div><div class="tutRow"><img src="img/ice1.png"><span><b>Buz</b>: içindeki taşı eşleştir</span></div><div class="tutRow"><img src="img/chain.png"><span><b>Zincir</b>: taş kaymaz, eşleşmeye sok</span></div><div class="tutRow"><img src="img/vase.png"><span><b>Çömlek</b>: iki vuruşta kırılır</span></div><div class="tutRow"><img src="img/marble.png"><span><b>Mermer</b>: üç vuruşta kırılır</span></div><div class="tutRow"><img src="img/cin1.png"><span><b>Çini</b>: üstündeki taşı patlat, parlasın</span></div><div class="tutRow"><img src="img/drop.png"><span><b>Hazine</b>: en alt sıraya indir, topla</span></div><div class="tutRow"><img src="img/bal.png"><span><b>Şerbet</b>: yayılır! Her hamlede temizle</span></div><div class="tutRow"><img src="img/kafes1.png"><span><b>Kafes</b>: iki vuruşta kırılır</span></div>'],
['Güçlendiriciler','<div class="tutRow"><img src="img/i_hammer.png"><span><b>Çekiç</b>: tek taşı kırar</span></div><div class="tutRow"><img src="img/i_dagger.png"><span><b>Hançer</b>: bir satırı keser</span></div><div class="tutRow"><img src="img/i_cannon.png"><span><b>Top</b>: bir sütunu vurur</span></div><div class="tutRow"><img src="img/i_shuffle.png"><span><b>Karıştır</b>: tahtayı karıştırır</span></div>'],
['Ödüller','<div class="tutRow"><img src="img/i_star.png"><span>Puanın arttıkça <b>3 yıldıza</b> kadar kazan</span></div><div class="tutRow"><img src="img/i_chest.png"><span><b>20 yıldızda</b> sandık açılır</span></div><div class="tutRow"><img src="img/i_coin.png"><span>Her gün gir, <b>günlük hediyeni</b> al</span></div><div class="tutRow"><img src="img/t_throne.png"><span>Yıldızlarla <b>sarayı onar</b>, hediye kazan</span></div><p><small>Bölüm bitince kalan hamleler <b>Sultan Bonusu</b> olarak patlar!</small></p>']];
window.howTo=i=>{const [t,h]=HOW[i];modal(`<img class="mttl" src="img/ttl_nasil.png"><img class="hsubi" src="img/ttl_h${i}.png" alt="${t}"><div class="how">${h}</div><div class="dots">${HOW.map((_,j)=>`<span class="${j===i?'on':''}"></span>`).join('')}</div>${i>0?`<button class="gray" onclick="howTo(${i-1})">‹ Geri</button>`:''}${i<HOW.length-1?`<button onclick="howTo(${i+1})">İleri ›</button>`:'<button onclick="closeModal()">Anladım!</button>'}`)};
// ---- diyarlar (her 20 bölümde yeni simge seti)
const REALMS=[{n:'Saray Avlusu',p:[0,1,2,3,4,5,6,7]},{n:'Saray Tatlıhanesi',p:[8,9,10,11,12,13,1,3]},{n:'Saray Kahvehanesi',p:[14,15,16,17,18,19,13,12,6]},{n:'Hazine Odası',p:[20,21,22,23,24,25,7]},{n:'Lale Bahçesi',p:[26,27,28,29,30,31,4]},{n:'Kapalıçarşı',p:[32,33,34,35,36,37,3]},{n:'Mehter Meydanı',p:[38,39,40,41,42,43,21,4]}];
function realmOf(n){const i=Math.floor((n-1)/20);if(i<REALMS.length)return{...REALMS[i],i};const all=[...Array(44).keys()];return{n:['Büyük Divan','Has Bahçe','Topkapı','Dolmabahçe','Yıldız Köşkü'][(i-REALMS.length)%5],p:all,i}}
function realmPal(n,r){const R=realmOf(n);const want=5;const pool=R.p.map((k,j)=>[r(40+j),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const out=[],gs=new Set();for(const k of pool){if(out.length>=want)break;if(gs.has(KG[k]))continue;gs.add(KG[k]);out.push(k)}return out}
(function(){const sl=startLevel;window.startLevel=startLevel=function(n){const R=realmOf(n);SV.realmSeen=SV.realmSeen||0;const r=sl.apply(this,arguments);if(n>1&&(n-1)%20===0&&SV.realmSeen<R.i+1){SV.realmSeen=R.i+1;save();setTimeout(()=>realmIntro(R),900)}const t=$('lvlTag');if(t&&lvl){if(lvl.ease)t.textContent+=' · Kolay';if(n%20===0)t.textContent='Bölüm '+n+' · Diyar Finali'}return r}})();
function realmIntro(R){const show=R.p.slice(0,6);modal(`<img class="mttl" src="img/ttl_diyar.png"><img class="mttl rn" src="img/ttl_r${REALMS.indexOf(R)}.png" alt="${R.n}"><div class="rset">${show.map((k,i)=>`<img src="img/p${k}.png" style="animation-delay:${.15+i*.12}s">`).join('')}</div><p>Yeni şekerler seni bekliyor!</p><button onclick="closeModal()">Hadi Başla!</button>`);SND.win&&SND.win();typeof voice==='function'&&voice('masallah',true)}

window.levelDefX=levelDef;
// ---- yeni engeller: çini, hazine, şerbet, kafes
const cinFx=[];
function hitBal(r,c){if(!bal[r][c])return;bal[r][c]=0;HS.hit=1;goalTick('bal',c,r);burstAt(c,r,'#ffb21a',14);bfx('fx_smoke',(c+.5)*CS,(r+.5)*CS,{dur:.5,s0:CS*.4,s1:CS*1.3,add:0,a0:.5});SND.ice&&SND.ice()}
function spreadBal(){const src=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(bal[r][c])src.push([r,c]);if(!src.length)return;const opts=[];for(const [r,c] of src)for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const R=r+dr,C=c+dc;if(inB(R,C)&&grid[R][C]&&!grid[R][C].sp&&!grid[R][C].dr&&!box[R][C]&&!locked(R,C))opts.push([R,C])}if(!opts.length)return;const [R,C]=opts[(rnd()*opts.length)|0];bal[R][C]=1;const g=goals.find(g=>g.t==='bal');if(g&&g.left>0)g.left++;bfx('fx_ring',(C+.5)*CS,(R+.5)*CS,{dur:.5,s0:CS*.2,s1:CS*1.1});bigTtl('serbet')}
function bottomRow(c){for(let r=ROWS-1;r>=0;r--)if(!box[r][c]||box[r][c]!==HOLE)return r;return ROWS-1}
function collectDrops(){let n=0;for(let c=0;c<COLS;c++){const r=bottomRow(c);const p=grid[r][c];if(p&&p.dr&&!p.die&&Math.abs(p.y-r)<.12){p.die=1;p.dt=0;goalTick('drop',c,r);burstAt(c,r,'#ffd24a',16);bfx('fx_rays',(c+.5)*CS,(r+.5)*CS,{dur:.7,s0:CS*.4,s1:CS*2});SND.special();n++}}return n}
(function(){const gv=gravity;gravity=async function(){await gv.apply(this,arguments);let k=0;while(collectDrops()&&k++<6){await sleep(260);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(grid[r][c]&&grid[r][c].die)grid[r][c]=null;await gv.apply(this,arguments)}}})();
(function(){const sl=startLevel;startLevel=function(n){const r=sl.apply(this,arguments);if(DROPS.left>0){let put=0;for(let c=1;c<COLS&&put<Math.min(2,DROPS.left);c+=3){if(grid[0][c]&&!box[0][c]&&!locked(0,c)){const p=Object.assign(P(-2),{dr:1});p.x=c;p.y=grid[0][c].y;grid[0][c]=p;put++}}DROPS.left-=put}return r};window.startLevel=startLevel})();
window.SM&&(window.SM.startLevel=(...a)=>window.startLevel(...a));
// ---- reklamlar (web'de test reklamı; uygulamada AdMob)
const AD={contUsed:0,wins:0,lastRw:0};
const CAPP=window.Capacitor,AMB=CAPP&&CAPP.isNativePlatform&&CAPP.isNativePlatform()&&CAPP.Plugins&&CAPP.Plugins.AdMob;
const ADID=(CAPP&&CAPP.getPlatform&&CAPP.getPlatform()==='android')?{rw:'ca-app-pub-9944945984155251/2444365627',in:'ca-app-pub-9944945984155251/2351857126'}:{rw:'ca-app-pub-9944945984155251/1411322304',in:'ca-app-pub-9944945984155251/6440966324'};
const ADS={ok:false,ready:{},busy:{}};
function adPrep(k){if(!AMB||!ADS.ok||ADS.ready[k]||ADS.busy[k])return;ADS.busy[k]=1;(k==='rw'?AMB.prepareRewardVideoAd({adId:ADID.rw}):AMB.prepareInterstitial({adId:ADID.in})).then(()=>{ADS.ready[k]=true}).catch(()=>{}).finally(()=>{ADS.busy[k]=0})}
function adInit(){if(!AMB)return;setTimeout(()=>{Promise.resolve(AMB.trackingAuthorizationStatus?AMB.trackingAuthorizationStatus():{status:'authorized'}).then(r=>(r&&r.status==='notDetermined'&&AMB.requestTrackingAuthorization?AMB.requestTrackingAuthorization():0)).catch(()=>{}).then(()=>AMB.initialize({maxAdContentRating:'General'})).then(()=>{ADS.ok=true;adPrep('rw');adPrep('in')}).catch(()=>{})},2500)}
adInit();
function adNative(){return AMB}
function adDay(){const d=new Date().toDateString();if(SV.adDay!==d){SV.adDay=d;SV.adBoost=0}return SV}
async function showRewarded(){if(!AMB)return fakeAd(true);if(!ADS.ready.rw){adPrep('rw');toast('Reklam hazırlanıyor, birazdan tekrar dene');return false}ADS.ready.rw=false;musStop&&musStop();window.__rek=1;try{await AMB.showRewardVideoAd();AD.lastRw=Date.now();return true}catch(e){return false}finally{window.__rek=0;MUS.on&&musStart&&musStart();window.sesBak&&setTimeout(sesBak,350);setTimeout(()=>adPrep('rw'),800)}}
async function showInter(){if(!AMB)return fakeAd(false);if(!ADS.ready.in){adPrep('in');return}ADS.ready.in=false;musStop&&musStop();window.__rek=1;try{await AMB.showInterstitial()}catch(e){}finally{window.__rek=0;MUS.on&&musStart&&musStart();window.sesBak&&setTimeout(sesBak,350);setTimeout(()=>adPrep('in'),800)}}
function fakeAd(rw){return new Promise(res=>{musStop&&musStop();const o=document.createElement('div');o.id='fakeAd';let t=rw?5:3;o.innerHTML=`<div class="fa"><div class="fat">TEST REKLAMI</div><div class="fab">${rw?'Ödüllü reklam':'Geçiş reklamı'}</div><div class="fac" id="fac">${t}</div><small>Uygulamada burada gerçek reklam çıkacak</small></div>`;document.body.appendChild(o);const iv=setInterval(()=>{t--;const e=document.getElementById('fac');if(e)e.textContent=t>0?t:'✓';if(t<=0){clearInterval(iv);setTimeout(()=>{o.remove();MUS.on&&musStart&&musStart();AD.lastRw=rw?Date.now():AD.lastRw;res(true)},350)}},1000)})}
window.adDouble=async c=>{const b=$('ad2x');if(b)b.disabled=true;const ok=await showRewarded();if(ok){SV.coins+=c;save();if(b){b.innerHTML='✓ +'+c+' <img class="ic" src="img/i_coin.png"> eklendi';}SND.special();coinRain&&coinRain()}else if(b)b.disabled=false};
window.adContinue=async()=>{if(AMB&&!ADS.ready.rw){adPrep('rw');const b=document.querySelector('.adb');if(b){b.disabled=true;b.textContent='Reklam şu an yok, biraz sonra dene';setTimeout(()=>{b.disabled=false;b.textContent='🎬 İzle · +'+adMv()+' hamle'},4000)}return}closeModal();const ok=await showRewarded();if(ok){const k=adMv();AD.contUsed=1;moves+=k;over=false;setMoves();bigTtl('plus'+k);SND.special()}else lose()};
function adBoostOffer(t){adDay();if((SV.adBoost||0)>=3){toast('Altın yetmiyor ('+BPRICE[t]+' <img class="ic" src="img/i_coin.png">)');return}modal(`<h2>${BNAME[t]}</h2><img src="img/i_${t}.png" style="width:90px"><p>Altının yetmiyor (${BPRICE[t]} <img class="ic" src="img/i_coin.png">)</p><button class="adb" onclick="adBoost('${t}')">🎬 Reklam izle · 1 bedava ${BNAME[t]}</button><br><button class="gray" onclick="closeModal()">Vazgeç</button><p style="font-size:12px;opacity:.7">Bugün ${3-(SV.adBoost||0)} hakkın kaldı</p>`)}
window.adBoost=async t=>{if(AMB&&!ADS.ready.rw){adPrep('rw');toast('Reklam şu an yok, biraz sonra dene');return}closeModal();const ok=await showRewarded();if(ok){adDay();SV.adBoost=(SV.adBoost||0)+1;SV[t]=(SV[t]||0)+1;save();boostUI();bigTtl('bedava');buyFx(t);SND.special()}};
window.nextLevel=async()=>{AD.wins++;if(AD.wins%3===0&&Date.now()-(AD.lastIn||0)>60000&&Date.now()-AD.lastRw>60000){AD.lastIn=Date.now();await showInter()}startLevel(SV.lvl)};
function coinRain(){for(let i=0;i<40;i++)confetti.push({x:innerWidth/2+(rnd()-.5)*200,y:innerHeight*.4,vx:(rnd()-.5)*600,vy:-300-rnd()*500,rot:rnd()*6,vr:(rnd()-.5)*12,l:1.2,col:'#ffc21a'})}
window.resetAll=()=>{if(!confirm||true){localStorage.removeItem(KEY);location.reload()}};
window.SML=()=>lose();
// ---- oyun sesi 'ambient': iOS 'Şimdi Çalınıyor' / Dinamik Ada'da müzik çalar gibi görünmez; arka planda ses tamamen durur
try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
document.addEventListener('visibilitychange',()=>{try{if(!AC)return;if(document.hidden)AC.suspend().catch(()=>{});else AC.resume().catch(()=>{})}catch(e){}});
// Ses bekçisi: iOS arama/reklam/arka plan sonrası ses motorunu dondurabiliyor (durum "running" olsa bile saat ilerlemez). Donmuşsa motor yeniden kurulur, müzik kaldığı yerden sürer.
(function(){let sonT=-1,sonAC=null,kotu=0,bekle=0,ara=2500,sessiz=0;
 function yeniMotor(){const e=AC;if(PL.src){try{PL.off=Math.max(0,e.currentTime-PL.st)}catch(x){}PL.src.onended=null;try{PL.src.stop()}catch(x){}}PL.src=null;PL.g=null;PL.tok++;AC=null;AU.out=null;try{e&&e.close().catch(()=>{})}catch(x){}try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(x){}ac();sonT=-1;kotu=0;window.__motor=(window.__motor|0)+1;if(MUS.on&&MUS.playing)plPlay()}
 window.sesBak=function(){if(document.hidden||window.__rek||!AC)return;const n=performance.now();
  if(AC!==sonAC){sonAC=AC;sonT=AC.currentTime;kotu=0;return}
  if(AC.state==='running'&&AC.currentTime>sonT){sonT=AC.currentTime;kotu=0;ara=2500;sfxLoad();
   if(MUS.on&&!MUS.playing&&!window.INTRO_ON&&!document.getElementById('intro')&&!document.getElementById('fakeAd'))musStart();
   if(MUS.on&&MUS.playing&&!PL.src){if(!sessiz)sessiz=n;else if(n-sessiz>7000){sessiz=0;PL.pi=-1;PL.off=0;plPlay()}}else sessiz=0;return}
  sonT=AC.currentTime;if(AC.state!=='running')AC.resume().catch(()=>{});if(!kotu)kotu=n;
  if(n-kotu>1400&&n>bekle){bekle=n+ara;ara=Math.min(30000,ara*2);yeniMotor()}};
 setInterval(()=>{try{sesBak()}catch(e){}},800);
 addEventListener('pointerdown',()=>{window.__rek=0;ara=2500;if(kotu)bekle=0},{capture:true,passive:true});
})();
(function(){let unlocked=false;const wake=()=>{try{const a=ac();if(a.state!=='running')a.resume().catch(()=>{});if(!unlocked){const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0);unlocked=true}if(MUS.on&&MUS.playing&&!PL.src)plPlay()}catch(e){}};['touchstart','touchend','pointerdown','click','keydown'].forEach(ev=>addEventListener(ev,wake,{capture:true,passive:true}));document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})})();
(function(){const t=$('lvlTag'),sr=$('scoreRow');if(t&&sr)sr.insertBefore(t,sr.firstChild)})();
const TLW=[90,99,108,99,108,73,99,90,92,53,54];const TLS=TLW.reduce((a,b)=>a+b,0);
function rblS(n){const l=String(n).length;return l<=1?1:l===2?.95:l===3?.84:.74}
function numImg(n){return '<span class="rnum2">'+String(n).split('').map(d=>'<img src="img/dg'+d+'.png">').join('')+'</span>'}
function bigTtl(k){comboImg(k)}
function comboImg(k){let e=$('comboT');if(!e){e=document.createElement('img');e.id='comboT';document.body.appendChild(e)}const r=$('boardWrap').getBoundingClientRect();e.src='img/ttl_'+k+'.png';e.className=k;e.style.left=(r.left+r.width/2)+'px';e.style.top=(r.top+r.height*.42)+'px';e.style.width=Math.min(r.width*(k==='masallah'?.55:k==='kombo'?.43:k==='padisah'?.62:k==='sahane'?.6:k==='muhtesem'?.62:.6),k==='masallah'?312:k==='kombo'?240:k==='padisah'?330:320)+'px';e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function tutOff(){if(typeof TUT!=='undefined'){TUT.mv=null;TUT.stage=null}const h=document.getElementById('tutHand');if(h)h.style.display='none'}
(function(){const gh=window.goHome;window.goHome=goHome=function(){tutOff();return gh.apply(this,arguments)}})();
// ---- kazanma serisi: art arda kazandıkça bölüme hazır özel taşla başla; bağlayıcı kaybetme ekranı
function streakStart(){const k=SV.streak2||0;if(!k||!grid.length)return;const want=['rh','bomb','light'].slice(0,k);const C=[];for(let r=2;r<ROWS-1;r++)for(let c=1;c<COLS-1;c++){const p=grid[r][c];if(p&&!p.sp&&!p.dr&&!locked(r,c)&&!box[r][c])C.push([r,c])}
 want.forEach((sp,i)=>{if(!C.length)return;const [r,c]=C.splice((rnd()*C.length)|0,1)[0];const p=P(-1,sp);p.x=c;p.y=grid[r][c].y;grid[r][c]=p});setTimeout(()=>streakBan(k),2300)}
function streakBan(k){const ban=$('lvlBan')||document.createElement('div');if(!ban.id){ban.id='lvlBan';document.body.appendChild(ban)}const ic=['sp_rh','sp_bomb','sp_light'].slice(0,k);ban.innerHTML='<img class="tim" src="img/ttl_seri.png"><div class="g"><span style="font-size:17px">'+k+' galibiyet serisi! Hediye taşlarla başla</span></div>';ban.classList.remove('on','out');void ban.offsetWidth;ban.classList.add('on');SND.special&&SND.special();setTimeout(()=>{ban.classList.add('out');setTimeout(()=>ban.classList.remove('on','out'),500)},1900)}
(function(){const sl=window.startLevel;window.startLevel=startLevel=function(n){const r=sl.apply(this,arguments);if(n>3)streakStart();return r}})();
function closeness(){let tot=0,done=0;goals.forEach(g=>{tot+=g.n;done+=Math.max(0,g.n-Math.max(0,g.left))});return tot?done/tot:0}
function loseInfo(){const c=Math.round(closeness()*100);const left=goals.filter(g=>g.left>0).map(g=>{const sp=goalSpr(g);const src=g.t?({box:'box1',vase:'vase',ice:'ice1',chain:'chain',cini:'cin1',drop:'drop',bal:'bal',kafes:'kafes1'}[g.t]):'p'+g.k;return `<span><img src="img/${src}.png">${g.left}</span>`}).join('');
 const st=SV.streak2||0;return `<p style="margin:2px 0 4px!important">${c>=80?'Çok yaklaştın! 😱':c>=55?'Az kaldı!':'Biraz daha!'}</p><div class="lbar"><i style="width:${c}%"></i><b>%${c}</b></div><div class="lleft">${left}</div>${st?`<p class="lst">🔥 ${st} galibiyet serin var! Vazgeçersen kaybolur.</p>`:''}`}
window.giveUp=again=>{SV.streak2=0;save();closeModal();if(again)startLevel(SV.lvl);else goHome()};
