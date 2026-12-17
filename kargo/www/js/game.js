// Parcel Rush: City Courier — real OpenStreetMap streets, arcade delivery driving.
(()=>{'use strict';
const PI=Math.PI,$=id=>document.getElementById(id),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
// ---------- language ----------
const TR=/^tr/i.test(navigator.language||'');
const DICT={'Pick a city and deliver parcels on its real streets':'Bir şehir seç, gerçek sokaklarında kargo dağıt','Türkiye':'Türkiye','World':'Dünya','Garage':'Garaj','Real streets · tap to drive':'Gerçek sokaklar · sürmek için dokun','Loading map…':'Harita yükleniyor…','Could not load map':'Harita yüklenemedi',
 'Best trip':'En iyi','Deliver to':'Teslimat','the marked address':'işaretli adres','Return to the':'Geri dön:','depot':'depo','parcels loaded — go!':'paket yüklendi — yola çık!','Delivered!':'Teslim edildi!','All delivered! Back to the depot 🏁':'Hepsi teslim! Depoya dön 🏁',
 'Careful! −2s ⏱':'Dikkat! −2sn ⏱','Bump! 💥':'Çarptın! 💥','Watch out for pedestrians! −3s':'Yayalara dikkat! −3sn','Trip complete!':'Tur tamamlandı!','Time\'s up!':'Süre doldu!','Earned this shift':'Bu turda kazanç','Next trip ▶':'Sonraki tur ▶','Try again':'Tekrar dene','Cities':'Şehirler','Paused':'Duraklatıldı','Resume':'Devam',
 'Upgrade your delivery van':'Kargo minibüsünü geliştir','Company name':'Firma adı','Shown on your van':'Minibüsünün üzerinde yazar','Close':'Kapat','Not enough coins 🪙':'Yeterli altın yok 🪙','Engine':'Motor','Top speed and acceleration':'Hız ve ivmelenme','Cargo space':'Kargo alanı','More parcels per trip':'Tur başına daha çok paket','Handling':'Yol tutuş','Sharper steering and grip':'Daha keskin direksiyon','trip':'tur',
 'Rotate your phone to landscape':'Telefonunu yatay çevir','Air Cargo':'Hava Kargo','Drag the screen to look around':'Etrafa bakmak için ekranı sürükle'};
Object.assign(DICT,{'Fragile parcel damaged! −50%':'Kırılgan paket hasar gördü! −%50','Express bonus ⚡ x1.5':'Ekspres bonus ⚡ x1.5','Express':'Ekspres','Fragile':'Kırılgan','Level up!':'Seviye atladın!','Red light! −3s':'Kırmızı ışık! −3sn','Stars':'Yıldız','XP gained':'Kazanılan XP','Level':'Seviye','Best streak':'En iyi seri','Honk!':'Korna!','Fragile parcel — drive gently!':'Kırılgan paket — yavaş sür!'});
const T=s=>TR&&DICT[s]?DICT[s]:s;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));
const CSTYLE={chicago:{f:'🇺🇸',pal:['#8b8f94', '#a3846d', '#6f7780', '#b7ab99', '#7a4f40', '#c3bcae'],sky:'#9dc3e3'},
 sanfrancisco:{f:'🇺🇸',pal:['#efe6d6', '#d8c6a9', '#c9d3d6', '#e6d3c3', '#b9a58c', '#d9dccf'],sky:'#a9cbe4'},
 losangeles:{f:'🇺🇸',pal:['#e2d2b4', '#d3bd98', '#c9c4b8', '#b98f6d', '#ece4d3', '#9aa0a3'],sky:'#8fc3ea'},
 miami:{f:'🇺🇸',pal:['#f6efe2', '#f7cfc4', '#bfe3dc', '#f9e3a8', '#c9ddf0', '#f3b9a3', '#ffffff'],sky:'#7fc4ee'},
 lasvegas:{f:'🇺🇸',pal:['#dcc39c', '#c9a87c', '#e7d8bd', '#b58c67', '#9c8f82', '#efe3cf'],sky:'#86bdea'},
 boston:{f:'🇺🇸',pal:['#8e4f3d', '#a3624b', '#7b4436', '#b98468', '#c9b79d', '#95897c'],sky:'#a3c4df'},
 washington:{f:'🇺🇸',pal:['#d9d2c2', '#c7bda9', '#b3aa9a', '#a5674f', '#e6e0d2', '#9a9c9c'],sky:'#a0c6e6'},
 seattle:{f:'🇺🇸',pal:['#8f979b', '#a79d90', '#6f7c83', '#9c6b54', '#c4beb1', '#7f8b8c'],sky:'#a9bfcd'},
 neworleans:{f:'🇺🇸',pal:['#c97f63', '#e3c27a', '#8fae9b', '#d9a58c', '#b4c3cf', '#efe0c0', '#a65f4c'],sky:'#9ccbe8'},
 newyork:{f:'🇺🇸',pal:['#8d8f95','#a7a49c','#6f7681','#b9b2a5','#5d6670','#c2b8a7'],sky:'#9cc4e6'},london:{f:'🇬🇧',pal:['#9a5b45','#b78a6b','#c9b79d','#8c4c3b','#d6cbb6','#7d6a5b'],sky:'#a9bfd2'},paris:{f:'🇫🇷',pal:['#e2d6bd','#d8cab0','#cfc2a6','#e9dfca','#c7b89b','#ddd0b4'],sky:'#a8cbe6'},
 tokyo:{f:'🇯🇵',pal:['#c9ccd1','#8f969f','#e3e1dc','#6e7883','#b3a89a','#d9d4cb'],sky:'#b2d1ea'},berlin:{f:'🇩🇪',pal:['#a9aaa5','#c6c1b4','#8b8f92','#d3cdbf','#777d82','#b8b2a3'],sky:'#a7c0d6'},
 _tr:{f:'🇹🇷',pal:['#f1e6cc','#f3f0ea','#f0d99a','#f0c39c','#d98d6a','#e7b6aa','#d0d0ca','#b8cad6','#c4d7bb','#dcc193','#d7a75c','#eadbc0','#f6ead2','#c98f73','#b5713d','#8fa3b8','#9c7b5b','#a8b59a','#c9a27a','#8a9496','#d4a373','#bc8a5f','#e3c36b','#7fa38f'],sky:'#9fc6e8'}};
const cstyle=c=>CSTYLE[c.k]||CSTYLE._tr;
// cephe stilleri: 0 iki pencere,1 balkon,2 cam kule,3 kemer,4 tuğla,5 taş+kepenk,6 bant pencere,7 panjurlu,8 ofis ızgara,9 ahşap cumbalı,10 koridorlu apartman,11 Fransız pencere
const STYP={_tr:{n:[0,1,1,1,3,6,7,8,5,0,1],t:[2,8,6,1,0]},istanbul:{n:[1,1,0,9,9,4,3,7,6,11],t:[2,8,6,1]},sultanahmet:{n:[9,9,9,5,3,4,0,1],t:[2,8,1]},kadikoy:{n:[1,1,9,7,0,6,4,3],t:[2,8,6,1]},
 izmir:{n:[7,7,1,1,0,3,6,8],t:[2,8,6,1]},antalya:{n:[7,7,5,1,1,0,3],t:[2,8,1]},siirt:{n:[5,5,5,1,1,0,7,6],t:[1,8,6,0]},diyarbakir:{n:[5,5,5,1,0,6,7],t:[1,8,6,0]},gaziantep:{n:[5,5,5,1,0,3,6],t:[1,8,6]},konya:{n:[5,1,1,0,6,8,3],t:[1,8,6,2]},
 trabzon:{n:[9,1,1,0,7,6,4],t:[1,8,6,2]},bursa:{n:[9,1,1,0,6,3,5,7],t:[1,8,2,6]},ankara:{n:[1,1,0,6,6,8,8,4],t:[2,8,6]},adana:{n:[1,1,0,6,7,8],t:[2,8,6,1]},
 london:{n:[4,4,4,0,3,6,11,8],t:[2,8,6]},newyork:{n:[4,4,4,0,8,6,3],t:[2,8,8,6]},chicago:{n:[4, 4, 0, 8, 6, 3],t:[2, 8, 8, 6]},sanfrancisco:{n:[0, 7, 3, 4, 9, 8, 6],t:[2, 8, 6]},losangeles:{n:[3, 0, 6, 8, 4],t:[2, 8, 6]},miami:{n:[6, 6, 1, 0, 7, 3],t:[2, 1, 10, 6]},lasvegas:{n:[0, 6, 8, 3],t:[2, 8, 6]},boston:{n:[4, 4, 4, 4, 3, 0],t:[2, 8, 6]},washington:{n:[8, 8, 3, 4, 6, 0],t:[8, 2, 6]},seattle:{n:[4, 0, 8, 6, 3],t:[2, 2, 8, 6]},neworleans:{n:[7, 7, 11, 11, 4, 3],t:[8, 6, 2]},paris:{n:[11,11,11,11,0,3,7],t:[11,2,8]},berlin:{n:[0,0,6,8,4,1,11,3],t:[2,8,6]},tokyo:{n:[10,10,10,6,8,0,2],t:[2,8,10,6]}};
// ---------- save ----------
const KEY='pr_save_v1';let ST=null;try{ST=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!ST)ST={coins:0,best:{},up:{eng:0,cap:0,hand:0},deliv:0};if(ST.xp==null)ST.xp=0;if(!ST.veh)ST.veh='van';if(!ST.own)ST.own={van:1};if(!ST.paint)ST.paint={};if(!ST.set)ST.set={vol:1,eng:1,fx:1,amb:.6,unit:'kmh',cam:1,gfx:'mid',horn:'std'};if(ST.name==null)ST.name='';if(!ST.set.unitV){ST.set.unitV=1;if(/^en-US/i.test(navigator.language||'')&&ST.set.unit==='kmh')ST.set.unit='mph'}if(!ST.set.gfxV){ST.set.gfxV=1;if(ST.set.gfx==='high')ST.set.gfx='mid'}
const LVL=x=>1+Math.floor(Math.sqrt(x/120));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const UPS=[['eng','🚀 '+T('Engine'),T('Top speed and acceleration'),[0,400,1000,2200]],['cap','📦 '+T('Cargo space'),T('More parcels per trip'),[0,500,1300,2800]],['hand','🛞 '+T('Handling'),T('Sharper steering and grip'),[0,350,900,2000]]];
// ---------- renderer ----------
const cv=$('c');const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene();const cam=new THREE.PerspectiveCamera(60,1,.3,760);
const hemi=new THREE.HemisphereLight('#dfefff','#6b6457',.78);S.add(hemi);
const sun=new THREE.DirectionalLight('#fff3dc',1.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-70;sc.right=70;sc.top=70;sc.bottom=-70;sc.near=1;sc.far=400;sun.shadow.bias=-.0006;sun.shadow.normalBias=.08;S.add(sun);S.add(sun.target);
let RSZ='';function resize(){const el=R.domElement;const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;if(!w||!h)return;RSZ=w+'x'+h;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.5?68:58;cam.updateProjectionMatrix()}addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,300));if(window.visualViewport)visualViewport.addEventListener('resize',resize);resize();
// ---------- textures ----------
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
const winTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,h-10,w,10);
 for(const x of [14,72]){const gr=g.createLinearGradient(0,22,0,98);gr.addColorStop(0,'#5c7389');gr.addColorStop(1,'#2a3846');g.fillStyle=gr;g.fillRect(x,24,42,70);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.strokeRect(x,24,42,70);g.beginPath();g.moveTo(x+21,24);g.lineTo(x+21,94);g.stroke();g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x-3,94,48,5)}},true);
winTex.repeat.set(1/4.2,1/3.4);
const shopTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#d9d4cc';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,70,0,250);gr.addColorStop(0,'#3d5366');gr.addColorStop(1,'#1d2833');g.fillStyle=gr;g.fillRect(14,78,150,170);g.fillStyle='#2b2f33';g.fillRect(180,92,62,156);
 g.fillStyle='rgba(255,240,200,.35)';g.fillRect(24,150,130,40);g.fillStyle='#fff';g.fillRect(0,20,w,46);g.fillStyle='rgba(0,0,0,.25)';for(let x=0;x<w;x+=32)g.fillRect(x,20,16,46);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,66,w,6);
 g.strokeStyle='#9a9590';g.lineWidth=4;g.strokeRect(14,78,150,170)},true);
const groundTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#4a4843';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=58+Math.random()*34|0;g.fillStyle=`rgb(${v},${v-2},${v-6})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}for(let i=0;i<40;i++){g.fillStyle=`rgba(${70+Math.random()*20|0},${84+Math.random()*20|0},${52},.35)`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,6+Math.random()*16,0,7);g.fill()}},true);groundTex.repeat.set(220,220);
const paveTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=2;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}for(let i=0;i<500;i++){const v=215+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}},true);
const asphTex=ctex(512,512,(g,w,h)=>{g.fillStyle='#64676d';g.fillRect(0,0,w,h);for(let i=0;i<14000;i++){const v=78+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v+3})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
 for(let i=0;i<10;i++){g.fillStyle=`rgba(30,32,36,${.1+Math.random()*.12})`;const x=Math.random()*w,y=Math.random()*h;g.fillRect(x,y,30+Math.random()*90,20+Math.random()*60)}
 g.strokeStyle='rgba(20,20,24,.3)';g.lineWidth=1.2;for(let i=0;i<14;i++){let x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(Math.random()-.5)*40;y+=(Math.random()-.5)*40;g.lineTo(x,y)}g.stroke()}},true);
const TXL=new THREE.TextureLoader();const ptx=(n,rep,srgb)=>{const t=TXL.load('tex/'+n+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb!==false)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep)t.repeat.set(rep,rep);return t};
const PH={ground:ptx('ground',150),groundN:ptx('ground_n',150,false),asph:ptx('asph',1.4),asphN:ptx('asph_n',1.4,false),pave:ptx('pave',2.2),paveN:ptx('pave_n',2.2,false),grass:ptx('grass',1/7),grassN:ptx('grass_n',1/7,false),plaster:ptx('plaster'),rock:ptx('rock'),rockN:ptx('rock_n',null,false),sand:ptx('sand')};
const posterTex=ctex(128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffb21a');gr.addColorStop(1,'#e2541b');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='800 30px Barlow,Arial';g.textAlign='center';g.fillText('📦',w/2,90);g.fillText('PARCEL',w/2,150);g.fillText('RUSH',w/2,186)});
// ---------- world ----------
let BIRDS=[],city=null,CD=null,world=new THREE.Group(),SKY=null,LANDMARKS=[];S.add(world);
let SIGS=[];const sigState=(gp,now)=>{const t=now%14;return gp?(t<7?2:t<13?0:1):(t<6?0:t<7?1:2)};
let HOUSES=[],SIGNPL=[];let grid=new Map();const GC=24;const gkey=(i,j)=>i+','+j;let bpolys=[],drive=[],stops=[],busStops=[],peds=[],signalMats=[];
function addToGrid(poly,idx){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<poly.length;i+=2){x0=Math.min(x0,poly[i]);x1=Math.max(x1,poly[i]);z0=Math.min(z0,poly[i+1]);z1=Math.max(z1,poly[i+1])}
 for(let i=Math.floor(x0/GC);i<=Math.floor(x1/GC);i++)for(let j=Math.floor(z0/GC);j<=Math.floor(z1/GC);j++){const k=gkey(i,j);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(idx)}}
function pip(x,z,p){let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const xi=p[i],zi=p[i+1],xj=p[j],zj=p[j+1];if(((zi>z)!==(zj>z))&&(x<(xj-xi)*(z-zi)/(zj-zi)+xi))c=!c}return c}
function hitBuilding(x,z){const L=grid.get(gkey(Math.floor(x/GC),Math.floor(z/GC)));if(!L)return -1;for(const i of L)if(pip(x,z,bpolys[i]))return i;return -1}
function pushOut(x,z,i){const p=bpolys[i];let best=1e9,bx=0,bz=0;for(let a=0,b=p.length-2;a<p.length;b=a,a+=2){const ax=p[b],az=p[b+1],cx=p[a],cz=p[a+1];const dx=cx-ax,dz=cz-az,l2=dx*dx+dz*dz||1;let t=((x-ax)*dx+(z-az)*dz)/l2;t=clamp(t,0,1);const qx=ax+dx*t,qz=az+dz*t,d=(x-qx)**2+(z-qz)**2;if(d<best){best=d;bx=qx;bz=qz}}
 const d=Math.sqrt(best)||1e-3;return {x:bx+(bx-x)/d*.35,z:bz+(bz-z)/d*.35}}
function stripGeo(pts,w,y){const P=[],I=[],U=[];let acc=0;const n=pts.length/2;
 for(let i=0;i<n;i++){const x=pts[i*2],z=pts[i*2+1];let dx,dz;if(i===0){dx=pts[2]-x;dz=pts[3]-z}else if(i===n-1){dx=x-pts[i*2-2];dz=z-pts[i*2-1]}else{dx=pts[i*2+2]-pts[i*2-2];dz=pts[i*2+3]-pts[i*2-1]}
  const l=Math.hypot(dx,dz)||1;const nx=-dz/l*w/2,nz=dx/l*w/2;if(i>0)acc+=Math.hypot(x-pts[i*2-2],z-pts[i*2-1]);
  P.push(x+nx,y,z+nz,x-nx,y,z-nz);U.push(0,acc/4,w/4,acc/4);if(i>0){const a=(i-1)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}return {P,I,U}}
function discGeo(x,z,r,y){const P=[x,y,z],I=[],U=[.5,.5],seg=12;for(let s=0;s<=seg;s++){const a=s/seg*PI*2;P.push(x+Math.cos(a)*r,y,z+Math.sin(a)*r);U.push(.5+Math.cos(a)*r/4,.5+Math.sin(a)*r/4);if(s)I.push(0,s,s+1)}return {P,I,U}}
function mergeInto(acc,g){const base=acc.P.length/3;for(const v of g.P)acc.P.push(v);for(const v of g.U)acc.U.push(v);for(const i of g.I)acc.I.push(i+base)}
function accGeo(acc){{const P=acc.P,I=acc.I;for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;const ux=P[b]-P[a],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vz=P[c+2]-P[a+2];if(uz*vx-ux*vz<0){const k=I[t+1];I[t+1]=I[t+2];I[t+2]=k}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(acc.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(acc.U,2));g.setIndex(acc.I);const N=new Float32Array(acc.P.length);for(let i=1;i<N.length;i+=3)N[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g}
const A=()=>({P:[],I:[],U:[]});
function offPts(p,off){const o=[],n=p.length/2;for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1);let dx=p[b*2]-p[a*2],dz=p[b*2+1]-p[a*2+1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;o.push(p[i*2]-dz*off,p[i*2+1]+dx*off)}return o}
function polyFill(pts,y){const sh=new THREE.Shape();for(let i=0;i<pts.length;i+=2)i?sh.lineTo(pts[i],-pts[i+1]):sh.moveTo(pts[i],-pts[i+1]);const g=new THREE.ShapeGeometry(sh);g.rotateX(-PI/2);g.translate(0,y,0);return g.index?g.toNonIndexed():g}
function mergeBufs(list,useColor,useSt){let np=0;for(const g of list)np+=g.attributes.position.count;const P=new Float32Array(np*3),N=new Float32Array(np*3),U=new Float32Array(np*2),C=useColor?new Float32Array(np*3):null;let o=0;
 for(const g of list){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);if(C){const c=g.userData.col;for(let i=0;i<g.attributes.position.count;i++){C[(o+i)*3]=c.r;C[(o+i)*3+1]=c.g;C[(o+i)*3+2]=c.b}}o+=g.attributes.position.count}
 const m=new THREE.BufferGeometry();if(useSt){const A=new Float32Array(np);let q=0;for(const g of list){A.fill(g.userData.st||0,q,q+g.attributes.position.count);q+=g.attributes.position.count}m.setAttribute('bst',new THREE.BufferAttribute(A,1));const V=new Float32Array(np*4);q=0;for(const g of list){const v=g.userData.v||[.5,3.4,4.2,0];for(let i=0;i<g.attributes.position.count;i++)V.set(v,(q+i)*4);q+=g.attributes.position.count}m.setAttribute('bvar',new THREE.BufferAttribute(V,4))}m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)m.setAttribute('color',new THREE.BufferAttribute(C,3));return m}
function M(c,o){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{}))}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_s=new THREE.Vector3(),_p=new THREE.Vector3(),_e=new THREE.Euler(),_c=new THREE.Color();
function instanced(geo,mat,list,shadow){if(!list.length)return null;const im=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((o,i)=>{_e.set(0,o.ry||0,0);_q.setFromEuler(_e);_s.set(o.sx||1,o.sy||1,o.sz||1);_p.set(o.x,o.y||0,o.z);_m.compose(_p,_q,_s);im.setMatrixAt(i,_m);if(o.c){_c.set(o.c);im.setColorAt(i,_c)}});
 im.castShadow=!!shadow;im.receiveShadow=true;im.frustumCulled=false;world.add(im);return im}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function nearestRoad(x,z,minW){let best=null,bd=1e9;for(const r of drive){if(minW&&r.w<minW)continue;const p=r.p;for(let i=0;i<p.length-2;i+=2){const ax=p[i],az=p[i+1],bx=p[i+2],bz=p[i+3],dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;const t=clamp(((x-ax)*dx+(z-az)*dz)/l2,0,1);const qx=ax+dx*t,qz=az+dz*t,d=Math.hypot(x-qx,z-qz);if(d<bd){bd=d;const L=Math.sqrt(l2);best={r,i:i/2,t,x:qx,z:qz,d,dx:dx/L,dz:dz/L}}}}return best}
// ---------- build city ----------
function makeSky(){const fs=`uniform vec3 top,hor,sunD;uniform float tm;varying vec3 vP;
 float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
 void main(){vec3 d=normalize(vP);float h=clamp(d.y,0.,1.);vec3 col=mix(hor,top,pow(h,.5));
  float sd=max(dot(d,normalize(sunD)),0.);col+=vec3(1.,.9,.7)*(pow(sd,600.)*4.+pow(sd,12.)*.25);
  if(d.y>0.){vec2 uv=d.xz/(d.y+.12)*1.6+vec2(tm*.012,tm*.004);float c=fbm(uv);float c2=fbm(uv*2.3+vec2(4.1,1.3)+tm*.006);
   float m=smoothstep(.48,.78,c*.75+c2*.35)*smoothstep(.0,.18,d.y);vec3 cc=mix(vec3(.80,.83,.88),vec3(1.),smoothstep(.45,.9,c2))+vec3(1.,.95,.85)*pow(sd,6.)*.35;col=mix(col,cc,m*.92);}
  gl_FragColor=vec4(col,1.);}`;
  SKY=new THREE.Mesh(new THREE.SphereGeometry(1200,40,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color()},hor:{value:new THREE.Color()},sunD:{value:new THREE.Vector3(.7,.5,.45)},tm:{value:0}},vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:fs}));SKY.renderOrder=-10;S.add(SKY);
  // kuşlar: V düzeninde uçan sürüler
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.25,0,0,.3,1.1,0,.05],3));wg.computeVertexNormals();const bm=new THREE.MeshBasicMaterial({color:'#262a30',side:THREE.DoubleSide});const bodyG=new THREE.BoxGeometry(.18,.12,.8);
  BIRDS=[];for(let f=0;f<4;f++){const n=5+(f*3)%6,fl={r:55+f*30,h:30+f*7,sp:(f%2?1:-1)*(.12+f*.02),ph:f*1.7,birds:[]};for(let i=0;i<n;i++){const g=new THREE.Group();const b=new THREE.Mesh(bodyG,bm);g.add(b);const L=new THREE.Mesh(wg,bm),Rw=new THREE.Mesh(wg,bm);Rw.scale.x=-1;g.add(L);g.add(Rw);g.scale.setScalar(2.6);S.add(g);
   const row=Math.ceil(i/2),side=i%2?1:-1;fl.birds.push({g,L,R:Rw,ox:side*row*2.2,oz:row*2.4,fp:Math.random()*6,fs:9+Math.random()*3})}BIRDS.push(fl)}}
function buildCity(){world.children.slice().forEach(c=>world.remove(c));grid=new Map();bpolys=[];drive=[];stops=[];busStops=[];signalMats=[];seed=7;
 const C=cstyle(city);const hz=new THREE.Color(C.sky).lerp(new THREE.Color('#e9eef2'),.45);S.background=hz;S.fog=new THREE.Fog(hz,190,620);
 if(!SKY)makeSky();
 SKY.material.uniforms.top.value.set(C.sky).lerp(new THREE.Color('#2f6db5'),.6).convertSRGBToLinear();SKY.material.uniforms.hor.value.copy(hz).convertSRGBToLinear();
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),city.tr?M('#c9c4b8',{map:PH.ground,normalMap:PH.groundN,normalScale:new THREE.Vector2(.8,.8),roughness:1}):M('#b4bfd0',{map:(()=>{const t=PH.pave.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(600,600);return t})(),roughness:.95}));if(!city.tr)ground.material.color.multiplyScalar(1.9);ground.rotation.x=-PI/2;ground.receiveShadow=true;world.add(ground);
 const gl=CD.g.map(p=>polyFill(p,.03)),wl=CD.w.map(p=>polyFill(p,.035));
 if(gl.length){const m=new THREE.Mesh(mergeBufs(gl),M('#ffffff',{map:PH.grass,roughness:1,side:THREE.DoubleSide}));m.receiveShadow=true;world.add(m)}
 if(wl.length)world.add(new THREE.Mesh(mergeBufs(wl),M('#4f86b0',{roughness:.2,metalness:.1,side:THREE.DoubleSide})));
 const ra=A(),pa=A(),la=A(),ya=A(),sw=A(),cb=A(),zb=A();const ends=new Map();
 for(const r of CD.r_){const ped=r.c==='pedestrian';if(ped){mergeInto(pa,stripGeo(r.p,r.w,.05));continue}if(r.c==='service'&&r.w<6)continue;drive.push(r);
  mergeInto(sw,stripGeo(r.p,r.w+6,.035));mergeInto(cb,stripGeo(r.p,r.w+.6,.045));mergeInto(ra,stripGeo(r.p,r.w,.06));const n=r.p.length/2;
  for(let i=0;i<n;i++){const x=r.p[i*2],z=r.p[i*2+1];mergeInto(sw,discGeo(x,z,r.w/2+3,.034));mergeInto(cb,discGeo(x,z,r.w/2+.3,.044));mergeInto(ra,discGeo(x,z,r.w/2,.061));if(i===0||i===n-1){const k=Math.round(x)+','+Math.round(z);ends.set(k,(ends.get(k)||0)+1)}}
  if(r.w>=9){let acc=0;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<.5)continue;const dx=(x1-x0)/L,dz=(z1-z0)/L;
   for(let t=(3-acc%6+6)%6;t<L-3;t+=6){if(t<7||t>L-7)continue;const ax=x0+dx*t,az=z0+dz*t;mergeInto(city.us&&!r.o?ya:la,stripGeo([ax,az,ax+dx*3,az+dz*3],.18,.075))}acc+=L}
  for(const sg of [1,-1])mergeInto(la,stripGeo(offPts(r.p,sg*(r.w/2-.45)),.14,.074))}}
 for(const r of drive){if(r.w<7)continue;const n=r.p.length/2;for(const e of [0,n-1]){const x=r.p[e*2],z=r.p[e*2+1];if((ends.get(Math.round(x)+','+Math.round(z))||0)<2)continue;const o=e?n-2:1;const dx=r.p[o*2]-x,dz=r.p[o*2+1]-z,L=Math.hypot(dx,dz);if(L<14)continue;const ux=dx/L,uz=dz/L,nx=-uz,nz=ux;const cx=x+ux*(r.w/2+3),cz=z+uz*(r.w/2+3);
  for(let s=-r.w/2+.5;s<r.w/2-.4;s+=1.1){const px=cx+nx*s,pz=cz+nz*s;mergeInto(zb,stripGeo([px-ux*1.6,pz-uz*1.6,px+ux*1.6,pz+uz*1.6],.55,.076))}}}
 const am=M('#a8a8a8',{map:PH.asph,roughness:.92,side:THREE.DoubleSide});const rm=new THREE.Mesh(accGeo(ra),am);rm.receiveShadow=true;world.add(rm);
 const pm=M(city.tr?'#ffffff':'#d2dcec',{map:PH.pave,roughness:.9,side:THREE.DoubleSide});if(!city.tr)pm.color.multiplyScalar(1.9);const swm=new THREE.Mesh(accGeo(sw),pm);swm.receiveShadow=true;world.add(swm);
 world.add(new THREE.Mesh(accGeo(cb),M('#bdb7aa',{roughness:.85,side:THREE.DoubleSide})));
 if(pa.P.length){const m=new THREE.Mesh(accGeo(pa),pm);m.receiveShadow=true;world.add(m)}
 const lineM=new THREE.MeshBasicMaterial({color:'#f2efe4',side:THREE.DoubleSide});if(la.P.length)world.add(new THREE.Mesh(accGeo(la),lineM));if(ya.P.length)world.add(new THREE.Mesh(accGeo(ya),new THREE.MeshBasicMaterial({color:'#e8b21c',side:THREE.DoubleSide})));if(zb.P.length)world.add(new THREE.Mesh(accGeo(zb),lineM));
 const caps=[],sides=[];const pal=C.pal.map(c=>new THREE.Color(c).convertSRGBToLinear());const pent=[],acs=[],ROOFC=['#8a8780','#6d6a66','#9a948a','#7b5b4a','#5f666d','#a39d90'],roofs=[],tanks=[],domes=[],minarets=[],balc=[],pitched=[],mosques=[],corn=[],plin=[],band=[],rails=[],wtow=[],signs=[];const RCOL={paris:'#4c535c',london:'#5d4c43',newyork:'#56585b',chicago:'#54575b',sanfrancisco:'#6b6760',losangeles:'#8a857a',miami:'#b9b3a6',lasvegas:'#9c9283',boston:'#4d4a48',washington:'#66645f',seattle:'#50565a',neworleans:'#5c534c',berlin:'#5a5450',tokyo:'#6a6d70'}[city.k];
 const LMP=[];{const ce=CEN[city.k];if(ce)for(const L of (LMK[city.k]||[])){const W=MODL[L[0]];if(!W)continue;const kx=111320*Math.cos(ce[0]*PI/180);let x=(L[2]-ce[1])*kx,z=-(L[1]-ce[0])*110540;const d=Math.hypot(x,z);const s=L[3]/W.userData.size.y;let f=1,ex=1;if(d>CD.r-30){const D=Math.min(d,720);f=D/d;x*=f;z*=f;ex=Math.min(1/f,2.5)}
   const o=W.clone(true);o.scale.setScalar(s*f*ex);o.position.set(x,0,z);o.rotation.y=L[4]||0;if(f<1)o.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.fog=false;m.castShadow=false}});world.add(o);LMP.push({x,z,r:f<1?0:Math.max(W.userData.size.x,W.userData.size.z)*s*.55,k:L[0]})}}
 LANDMARKS=LMP;
 if(!CD._fx){CD._fx=1;const SG=16,sh=new Map(),sk=(i,j)=>i*100003+j;
  for(const r of CD.r_){if(r.c==='service'&&r.w<6)continue;const hw=r.c==='pedestrian'?r.w/2:r.w/2+(r.w<8?.5:1.2),p=r.p;for(let i=0;i<p.length-2;i+=2){const seg=[p[i],p[i+1],p[i+2],p[i+3],hw];const x0=Math.floor((Math.min(p[i],p[i+2])-hw)/SG),x1=Math.floor((Math.max(p[i],p[i+2])+hw)/SG),z0=Math.floor((Math.min(p[i+1],p[i+3])-hw)/SG),z1=Math.floor((Math.max(p[i+1],p[i+3])+hw)/SG);for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){const k=sk(a,b);let L=sh.get(k);if(!L)sh.set(k,L=[]);L.push(seg)}}}
  const onRd=(x,z)=>{const L=sh.get(sk(Math.floor(x/SG),Math.floor(z/SG)));if(!L)return false;for(const [ax,az,bx,bz,hw] of L){const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;const t=clamp(((x-ax)*dx+(z-az)*dz)/l2,0,1);if((x-ax-dx*t)**2+(z-az-dz*t)**2<hw*hw)return true}return false};
  const bad=p=>{for(let q=0;q<p.length;q+=2){const q2=(q+2)%p.length;for(const u of [0,.25,.5,.75])if(onRd(p[q]+(p[q2]-p[q])*u,p[q+1]+(p[q2+1]-p[q+1])*u))return true}return false};
  let drop=0,shr=0;CD.b=CD.b.filter(b=>{const p=b.p;let mx=0,mz=0;for(let q=0;q<p.length;q+=2){mx+=p[q];mz+=p[q+1]}mx/=p.length/2;mz/=p.length/2;if(onRd(mx,mz)){drop++;return false}
   if(!bad(p))return true;for(let it=1;it<=7;it++){const f=1-it*.07;const np=p.map((v,q)=>q%2?mz+(v-mz)*f:mx+(v-mx)*f);if(!bad(np)){b.p=np;shr++;return true}}drop++;return false});CD._fix=[drop,shr,CD.b.length]}
 CD.b.forEach((b,i)=>{const p=b.p;bpolys.push(p);addToGrid(p,i);
  {let mx=0,mz=0;for(let q=0;q<p.length;q+=2){mx+=p[q];mz+=p[q+1]}mx/=p.length/2;mz/=p.length/2;if(LMP.some(l=>l.r&&Math.hypot(l.x-mx,l.z-mz)<l.r))return;
   if(b.m&&MOSQ){let best=0,ang=0;for(let k=0;k<p.length;k+=2){const k2=(k+2)%p.length,L=Math.hypot(p[k2]-p[k],p[k2+1]-p[k+1]);if(L>best){best=L;ang=Math.atan2(p[k2+1]-p[k+1],p[k2]-p[k])}}const ux=Math.cos(ang),uz=Math.sin(ang);let a0=1e9,a1=-1e9,c0=1e9,c1=-1e9;for(let k=0;k<p.length;k+=2){const a=p[k]*ux+p[k+1]*uz,c=-p[k]*uz+p[k+1]*ux;a0=Math.min(a0,a);a1=Math.max(a1,a);c0=Math.min(c0,c);c1=Math.max(c1,c)}
    const sz=MOSQ.userData.size,fit=Math.min((a1-a0)/sz.x,(c1-c0)/sz.z),s=Math.min(Math.max(fit*1.3,46/sz.y),fit*2.4,70/sz.y),am=(a0+a1)/2,cm=(c0+c1)/2;const o=MOSQ.clone(true);o.scale.setScalar(s);o.position.set(am*ux-cm*uz,0,am*uz+cm*ux);o.rotation.y=-ang;world.add(o);return}}const sh=new THREE.Shape();for(let k=0;k<p.length;k+=2)k?sh.lineTo(p[k],-p[k+1]):sh.moveTo(p[k],-p[k+1]);
  if(b.h0===undefined)b.h0=b.h;b.h=b.h0;if(!b.m&&b.h0<40){b.h=Math.max(3.2,b.h0*(.8+rnd()*.45)+(rnd()<.12?3.4:0))}
  let g;try{g=new THREE.ExtrudeGeometry(sh,{depth:b.h,bevelEnabled:false,steps:1})}catch(e){return}g.rotateX(-PI/2);
  const col=b.m?new THREE.Color('#ece6da').convertSRGBToLinear():pal[(rnd()*pal.length)|0].clone().multiplyScalar(.85+rnd()*.3);
  const SP=STYP[city.k]||STYP._tr,sl=b.h>=24?SP.t:SP.n,st=b.m?3:sl[(rnd()*sl.length)|0];
  const bv=[rnd(),2.9+rnd()*.9,(st===2||st===8?2.2:3.2)+rnd()*2,(rnd()*4)|0];
  if(st===1&&balc.length<6500){for(let k=0;k<p.length-2;k+=2){const ax=p[k],az=p[k+1],bx=p[k+2],bz=p[k+3],L=Math.hypot(bx-ax,bz-az);if(L<6)continue;const ux=(bx-ax)/L,uz=(bz-az)/L;let nx=uz,nz=-ux;{let mx=0,mz=0;for(let q=0;q<p.length;q+=2){mx+=p[q];mz+=p[q+1]}mx/=p.length/2;mz/=p.length/2;if(((ax+bx)/2-mx)*nx+((az+bz)/2-mz)*nz<0){nx=-nx;nz=-nz}}const ry=Math.atan2(nx,nz);
    for(let fy=3.4;fy<b.h-1;fy+=3.4)for(let t=2.1;t<L-1.5;t+=4.2){if(rnd()<.22)continue;const cx2=ax+ux*t,cz2=az+uz*t;balc.push({x:cx2+nx*.55,y:fy,z:cz2+nz*.55,ry,fl:rnd()<.7})}}}
  if(!b.m&&b.h>=3.5&&corn.length<26000){let mx=0,mz=0;for(let q=0;q<p.length;q+=2){mx+=p[q];mz+=p[q+1]}mx/=p.length/2;mz/=p.length/2;const cc=st===2?'#c9ced3':'#'+col.clone().convertLinearToSRGB().lerp(new THREE.Color('#ffffff'),.35).getHexString();
   for(let k=0;k<p.length-2;k+=2){const ax=p[k],az=p[k+1],bx=p[k+2],bz=p[k+3],L=Math.hypot(bx-ax,bz-az);if(L<1.2)continue;const ux=(bx-ax)/L,uz=(bz-az)/L;let nx=uz,nz=-ux;if(((ax+bx)/2-mx)*nx+((az+bz)/2-mz)*nz<0){nx=-nx;nz=-nz}const ry=Math.atan2(-uz,ux),cx3=(ax+bx)/2,cz3=(az+bz)/2;
    corn.push({x:cx3+nx*.16,y:b.h-.2,z:cz3+nz*.16,ry,sx:L+.34,sy:.4,sz:.36,c:cc});
    if(b.h>=6)plin.push({x:cx3+nx*.06,y:.5,z:cz3+nz*.06,ry,sx:L+.1,sy:1,sz:.16});
    if(city.k==='paris'&&st!==2&&b.h>=10&&L>4){for(const yy of [7.1,b.h-4.2])rails.push({x:cx3+nx*.35,y:yy,z:cz3+nz*.35,ry,sx:L-.4,sy:.95,sz:.06})}
    if(city.k==='tokyo'&&k===0&&b.h>=9&&rnd()<.6){signs.push({x:ax+(bx-ax)*.15+nx*.55,y:5+rnd()*Math.min(10,b.h-8),z:az+(bz-az)*.15+nz*.55,ry:ry+PI/2,sx:.8,sy:3+rnd()*3,sz:.15,c:['#ff2e63','#08d9d6','#f9ed69','#ff9a3c','#a66cff','#3cff8b'][(rnd()*6)|0]})}
    if(st!==2&&b.h>=9)band.push({x:cx3+nx*.07,y:3.6,z:cz3+nz*.07,ry,sx:L+.12,sy:.22,sz:.16,c:cc})}}
  const ni=g.index?g.toNonIndexed():g;const pos=ni.attributes.position,nor=ni.attributes.normal,uv=ni.attributes.uv;
  for(const gr of g.groups){const sub=new THREE.BufferGeometry();const s=gr.start,c=gr.count;sub.setAttribute('position',new THREE.BufferAttribute(pos.array.slice(s*3,(s+c)*3),3));sub.setAttribute('normal',new THREE.BufferAttribute(nor.array.slice(s*3,(s+c)*3),3));sub.setAttribute('uv',new THREE.BufferAttribute(uv.array.slice(s*2,(s+c)*2),2));sub.userData.col=gr.materialIndex===0?(b.m?col.clone().multiplyScalar(.55):new THREE.Color(RCOL&&rnd()<.6?RCOL:ROOFC[(rnd()*ROOFC.length)|0]).convertSRGBToLinear().multiplyScalar(.85+rnd()*.3)):col;sub.userData.st=st;sub.userData.v=bv;(gr.materialIndex===0?caps:sides).push(sub)}
  let cx=0,cz=0,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const n=p.length/2;for(let k=0;k<p.length;k+=2){cx+=p[k];cz+=p[k+1];x0=Math.min(x0,p[k]);x1=Math.max(x1,p[k]);z0=Math.min(z0,p[k+1]);z1=Math.max(z1,p[k+1])}cx/=n;cz/=n;
  if(!b.m&&b.h<=8&&!b.f&&(x1-x0)<26&&(z1-z0)<26&&rnd()<.7){const wx=x1-x0,wz=z1-z0;pitched.push({x:cx,y:b.h,z:cz,ry:wx>wz?0:PI/2,sx:Math.max(wx,wz)*.5,sz:Math.min(wx,wz)*.5,sy:Math.min(wx,wz)*.35})}
  if(!b.m&&b.h>=15&&(x1-x0)>12&&(z1-z0)>12&&rnd()<.45&&pip(cx,cz,p)){pent.push({x:cx,y:b.h,z:cz,sx:(x1-x0)*(.25+rnd()*.2),sy:3,sz:(z1-z0)*(.25+rnd()*.2),c:'#'+col.clone().convertLinearToSRGB().multiplyScalar(.92).getHexString()})}
  if(!b.m&&st!==2&&st!==8&&b.h>=6&&acs.length<5000&&(city.tr||city.k==='tokyo'||city.us)){let mx=0,mz=0;for(let q=0;q<p.length;q+=2){mx+=p[q];mz+=p[q+1]}mx/=p.length/2;mz/=p.length/2;for(let k=0;k<p.length-2;k+=2){const ax=p[k],az=p[k+1],bx2=p[k+2],bz2=p[k+3],L=Math.hypot(bx2-ax,bz2-az);if(L<5)continue;const ux=(bx2-ax)/L,uz=(bz2-az)/L;let nx=uz,nz=-ux;if(((ax+bx2)/2-mx)*nx+((az+bz2)/2-mz)*nz<0){nx=-nx;nz=-nz}
   for(let fy=bv[1]+1.1;fy<b.h-1;fy+=bv[1])for(let t=1.5;t<L-1;t+=bv[2]){if(rnd()>.09)continue;acs.push({x:ax+ux*t+nx*.3,y:fy,z:az+uz*t+nz*.3,ry:Math.atan2(nx,nz)})}}}
  if(b.m){const rr=Math.min(x1-x0,z1-z0)*.36;mosques.push({x:cx,z:cz,y:b.h,r:rr});
   let far=0,fx=0,fz=0;for(let k=0;k<p.length;k+=2){const d=Math.hypot(p[k]-cx,p[k+1]-cz);if(d>far){far=d;fx=p[k];fz=p[k+1]}}const mh=b.h+Math.max(24,rr*3);minarets.push({x:fx,z:fz,h:mh});if(rr>6||rnd()<.6)minarets.push({x:2*cx-fx,z:2*cz-fz,h:mh})}
  else if(b.h>7&&!b.t&&(x1-x0)>6&&(z1-z0)>6){const cnt=1+(rnd()*2|0);for(let q=0;q<cnt;q++){const x=lerp(x0,x1,.25+rnd()*.5),z=lerp(z0,z1,.25+rnd()*.5);if(!pip(x,z,p))continue;if(city.tr&&rnd()<.6)tanks.push({x,y:b.h,z,ry:rnd()*PI});else if((city.k==='newyork'||city.k==='chicago')&&b.h>14&&b.h<90&&rnd()<.45)wtow.push({x,y:b.h,z,ry:rnd()*PI});else roofs.push({x,y:b.h+.5,z,ry:rnd()*PI,sx:1+rnd(),sz:1+rnd()})}}});
 const wallM=M('#ffffff',{map:winTex,vertexColors:true,roughness:.8});wallM.extensions={derivatives:true};wallM.onBeforeCompile=sh=>{sh.uniforms.shopMap={value:shopTex};sh.uniforms.plMap={value:PH.plaster};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float bst;\nattribute vec4 bvar;\nvarying float vSt;\nvarying vec4 vVar;\nvarying float vH;').replace('#include <uv_vertex>','#include <uv_vertex>\nvSt=bst;vVar=bvar;vH=position.y;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D shopMap;\nuniform sampler2D plMap;\nvarying float vSt;\nvarying vec4 vVar;\nvarying float vH;\nfloat hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\nfloat bx(vec2 f,vec4 r){return step(r.x,f.x)*step(f.x,r.z)*step(r.y,f.y)*step(f.y,r.w);}')
  .replace('#include <color_fragment>',`#include <color_fragment>
  vec2 mm=vec2(vUv.x*4.2,vH); vec2 gg=mm/vec2(vVar.z,vVar.y); vec2 f=fract(gg); vec2 cell=floor(gg); float sd=floor(vVar.x*997.+.5); float rr=hs(cell+vec2(sd,sd*.37)); vec3 base=vColor;
  float ti=vVar.w; vec3 trim=ti<.5?vec3(.93,.92,.9):ti<1.5?vec3(.33,.23,.15):ti<2.5?vec3(.13,.14,.15):vec3(.22,.36,.3);
  vec3 glass=mix(vec3(.16,.22,.3),vec3(.42,.55,.66),f.y*.6+rr*.25); float cu=step(.55,hs(cell+vec2(sd*.71+3.7,sd))); vec3 cuc=hs(cell+vec2(sd,sd*.53+1.3))<.5?vec3(.86,.8,.7):vec3(.72,.5,.4); glass=mix(glass,cuc*.8,cu*.42); if(rr>.92) glass=vec3(.95,.82,.5);
  float st=floor(vSt+.5); if(st>3.5&&st<4.5) base=mix(vec3(.30,.10,.06),vec3(.48,.22,.13),vVar.x); else if(st>4.5&&st<5.5) base=mix(vec3(.46,.37,.25),vec3(.66,.58,.44),vVar.x); else if(st>5.5&&st<6.5||st>7.5&&st<8.5) base=mix(base,vec3(.42,.43,.44),.45); vec3 col=base;
  if(st<.5){ float w=bx(f,vec4(.12,.3,.42,.85))+bx(f,vec4(.58,.3,.88,.85)); float fr=bx(f,vec4(.09,.27,.45,.88))+bx(f,vec4(.55,.27,.91,.88)); col=mix(col,trim,fr); col=mix(col,glass,w); col*=1.0-.12*step(f.y,.05); }
  else if(st<1.5){ float w=bx(f,vec4(.22,.38,.78,.9)); float door=bx(f,vec4(.62,.32,.78,.9)); col=mix(col,trim,bx(f,vec4(.19,.35,.81,.93))); col=mix(col,glass,w); col=mix(col,vec3(.35,.25,.18),door*.6);
    float rail=bx(f,vec4(.0,.06,1.0,.3))*step(.5,fract(f.x*14.0)); col=mix(col,vec3(.2,.2,.22),rail*.85); col=mix(col,base*.7,bx(f,vec4(0.,0.,1.,.06)));
    if(rr>.45){ float fl=bx(f,vec4(.05,.28,.95,.38))*step(.35,fract(f.x*9.0+rr)); col=mix(col,rr>.7?vec3(.92,.2,.35):vec3(.95,.55,.75),fl); col=mix(col,vec3(.2,.5,.2),bx(f,vec4(.05,.26,.95,.29))); } }
  else if(st<2.5){ col=mix(vec3(.18,.32,.4),vec3(.45,.62,.7),f.y*.7+rr*.2); if(vVar.x>.5) col=mix(vec3(.25,.27,.24),vec3(.55,.58,.5),f.y*.7+rr*.2); float m=step(.96,fract(f.x*2.0))+step(.95,f.y); col=mix(col,vec3(.75,.77,.8),min(1.,m)); }
  else if(st<3.5){ vec2 c=f-vec2(.5,.62); float arch=step(length(vec2(c.x,max(c.y,0.)*1.0)),.2)*step(-.32,c.y)*step(abs(c.x),.2); col=mix(col,col*.82,bx(f,vec4(0.,0.,1.,.04))); col=mix(col,trim,step(length(vec2(c.x,max(c.y,0.))),.24)*step(-.36,c.y)*step(abs(c.x),.24)); col=mix(col,glass,arch); }
  else if(st<4.5){ float by=mm.y/.26; float bxx=mm.x/.52+.5*step(.5,fract(by*.5)); float mort=max(step(.88,fract(by)),step(.93,fract(bxx)))*(1.-smoothstep(.25,.6,fwidth(by))); col=base*(.86+.22*hs(floor(vec2(bxx,by)))); col=mix(col,vec3(.72,.7,.66),mort*.7);
    float w=bx(f,vec4(.28,.22,.72,.84)); col=mix(col,vec3(.9,.88,.84),bx(f,vec4(.25,.84,.75,.92))); col=mix(col,trim,bx(f,vec4(.25,.2,.75,.86))-w); col=mix(col,glass,w); col=mix(col,trim,w*step(.47,f.x)*step(f.x,.53)); col=mix(col,trim,w*step(.53,f.y)*step(f.y,.57)); }
  else if(st<5.5){ float by=mm.y/.42; float bxx=mm.x/.75+.5*step(.5,fract(by*.5)); float mort=max(step(.92,fract(by)),step(.95,fract(bxx)))*(1.-smoothstep(.25,.6,fwidth(by))); col=base*(.8+.3*hs(floor(vec2(bxx,by))+sd))*vec3(1.,.97,.9); col=mix(col,col*.6,mort);
    float w=bx(f,vec4(.36,.32,.64,.78)); col=mix(col,col*1.15,bx(f,vec4(.33,.78,.67,.84))); col=mix(col,glass*.8,w);
    vec3 sh=ti<1.5?vec3(.42,.27,.16):ti<2.5?vec3(.2,.38,.3):vec3(.25,.35,.5); float sl=.75+.25*step(.5,fract(f.y*16.)); float shut=bx(f,vec4(.2,.32,.35,.78))+bx(f,vec4(.65,.32,.8,.78)); if(rr<.25){shut=bx(f,vec4(.36,.32,.64,.78));} col=mix(col,sh*sl,shut); }
  else if(st<6.5){ float strip=bx(f,vec4(0.,.38,1.,.82)); col=mix(base,base*.92,step(.5,fract(mm.y))); float mul=step(.97,fract(f.x*3.)); col=mix(col,glass,strip); col=mix(col,trim*.9,strip*mul); col=mix(col,base*.75,bx(f,vec4(0.,.82,1.,.86))); }
  else if(st<7.5){ float w=bx(f,vec4(.3,.28,.7,.86)); vec3 sh=ti<.5?vec3(.16,.42,.62):ti<1.5?vec3(.22,.5,.33):ti<2.5?vec3(.55,.3,.2):vec3(.82,.72,.45); float sl=.78+.22*step(.5,fract(f.y*18.));
    col=mix(col,vec3(.95),bx(f,vec4(.27,.86,.73,.92))); col=mix(col,glass,w); if(rr>.55) col=mix(col,sh*sl,w); col=mix(col,sh*sl,bx(f,vec4(.14,.28,.3,.86))+bx(f,vec4(.7,.28,.86,.86))); col=mix(col,vec3(.12),step(.6,rr)*bx(f,vec4(.28,.26,.72,.3))); }
  else if(st<8.5){ float pil=1.-bx(f,vec4(.1,0.,.9,1.)); float spd=1.-step(.22,f.y); col=mix(glass,base*1.05,max(pil,spd)); col=mix(col,base*.85,bx(f,vec4(0.,.2,1.,.23))); }
  else if(st<9.5){ vec3 wood=mix(base,vec3(.55,.38,.24),.55+.2*vVar.x); float pl=step(.9,fract(mm.x*2.6))*(1.-smoothstep(.25,.6,fwidth(mm.x*2.6))); col=mix(wood,wood*.7,pl); col*=.92+.12*hs(vec2(floor(mm.x*2.6),floor(mm.y*.5)));
    float w=bx(f,vec4(.16,.3,.42,.88))+bx(f,vec4(.58,.3,.84,.88)); col=mix(col,trim,bx(f,vec4(.13,.27,.45,.91))+bx(f,vec4(.55,.27,.87,.91))); col=mix(col,glass,w); col=mix(col,trim,w*step(.58,f.y)*step(f.y,.62)); col=mix(col,wood*.6,bx(f,vec4(0.,.0,1.,.08))); }
  else if(st<10.5){ float rail=bx(f,vec4(0.,.0,1.,.32)); col=mix(base,base*.8,bx(f,vec4(0.,.32,1.,.36))); float w=bx(f,vec4(.1,.42,.48,.9)); float door=bx(f,vec4(.6,.4,.82,.95)); col=mix(col,glass,w); col=mix(col,trim*.7,door);
    col=mix(col,mix(vec3(.82,.84,.86),vec3(.6,.62,.64),step(.5,fract(f.x*24.))),rail*.92); }
  else { float w=bx(f,vec4(.3,.12,.7,.9)); col=mix(col,base*1.08,bx(f,vec4(.26,.9,.74,.97))); col=mix(col,trim*.95,bx(f,vec4(.28,.1,.72,.92))-w); col=mix(col,glass,w); col=mix(col,trim,w*step(.48,f.x)*step(f.x,.52));
    float ir=bx(f,vec4(.28,.1,.72,.34)); col=mix(col,vec3(.1,.1,.11),ir*step(.55,fract(f.x*22.))); col=mix(col,vec3(.1),bx(f,vec4(.28,.32,.72,.35))); }
  if(st<1.5||st>2.5&&st<3.5||st>5.5&&st<7.5||st>8.5&&st<9.5||st>9.5){float pl=texture2D(plMap,vUv*vec2(.55,.7)).g;col*=mix(1.,pl/.62,.25);}
  col*=0.97+0.06*hs(floor(vUv*vec2(5.,3.))+sd); col*=mix(.84,1.,smoothstep(0.,2.,vH)); col*=mix(1.,.9+.1*hs(floor(vec2(vUv.x*.7,0.))+sd),.6);
  diffuseColor.rgb=col;
  float hh=vH; if(hh<4.0&&st!=2.&&st!=8.&&vVar.x>.3){ vec2 su=vec2(fract(vUv.x),hh/4.0); vec4 s=texture2D(shopMap,vec2(su.x,1.0-su.y)); float id=floor(vUv.x)+floor(vUv.x*0.37)*7.0; float hsh=fract(sin(id*12.9898)*43758.5453);
   vec3 aw=hsh<.2?vec3(.75,.12,.1):hsh<.4?vec3(.1,.35,.6):hsh<.6?vec3(.12,.45,.2):hsh<.8?vec3(.85,.55,.1):vec3(.35,.2,.45); float awm=step(.72,su.y)*step(su.y,.92);
   vec3 sc=s.rgb; sc=mix(sc,sc*aw*1.6,awm); diffuseColor.rgb=mix(sc*vec3(.95),sc*vColor*1.15,0.35*(1.0-awm)); if(hsh>.84&&su.y<.72){diffuseColor.rgb=vec3(.58,.6,.6)*(.82+.18*step(.5,fract(su.y*26.)));} }`)};

 if(sides.length){const m=new THREE.Mesh(mergeBufs(sides,true,true),wallM);m.castShadow=true;m.receiveShadow=true;world.add(m)}
 if(caps.length){const m=new THREE.Mesh(mergeBufs(caps,true),M('#ffffff',{vertexColors:true,roughness:.95}));m.castShadow=true;m.receiveShadow=true;world.add(m)}
 const lead=M('#7f8a94',{roughness:.4,metalness:.45}),stone=M('#efe9dd',{roughness:.75}),gold=M('#d9b24a',{roughness:.3,metalness:.8});
 for(const q of mosques){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);const r=q.r;
  const drum=new THREE.Mesh(new THREE.CylinderGeometry(r*.78,r*.8,r*.32,16),stone);drum.position.y=r*.16;g.add(drum);
  const dm=new THREE.Mesh(new THREE.SphereGeometry(r*.78,28,14,0,PI*2,0,PI/2),lead);dm.position.y=r*.32;dm.scale.y=.9;dm.castShadow=true;g.add(dm);
  for(let i=0;i<16;i++){const a=i/16*PI*2;const w=new THREE.Mesh(new THREE.BoxGeometry(r*.08,r*.16,.1),M('#2d3a44'));w.position.set(Math.cos(a)*r*.8,r*.17,Math.sin(a)*r*.8);w.rotation.y=-a+PI/2;g.add(w)}
  for(let i=0;i<4;i++){const a=i*PI/2;const hd=new THREE.Mesh(new THREE.SphereGeometry(r*.5,18,9,a-PI/2,PI,0,PI/2),lead);hd.position.set(Math.cos(a)*r*.62,0,Math.sin(a)*r*.62);hd.scale.y=.85;g.add(hd);
   const sd=new THREE.Mesh(new THREE.SphereGeometry(r*.2,14,7,0,PI*2,0,PI/2),lead);sd.position.set(Math.cos(a+PI/4)*r*1.05,0,Math.sin(a+PI/4)*r*1.05);g.add(sd);}
  const al=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,r*.25,6),gold);al.position.y=r*.32+r*.7+r*.12;g.add(al);const cr=new THREE.Mesh(new THREE.TorusGeometry(r*.07,r*.015,6,14,PI*1.5),gold);cr.position.y=r*.32+r*.7+r*.3;cr.rotation.z=PI*.75;g.add(cr);
  world.add(g)}
 if(minarets.length){const g=new THREE.Group();for(const m of minarets){const sh=new THREE.Mesh(new THREE.CylinderGeometry(.62,.8,m.h,16),stone);sh.position.set(m.x,m.h/2,m.z);sh.castShadow=true;g.add(sh);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,4,8),stone);base.position.set(m.x,2,m.z);g.add(base);
  for(const f of [.66,.84]){const b=new THREE.Mesh(new THREE.CylinderGeometry(1.25,.9,.6,16),stone);b.position.set(m.x,m.h*f,m.z);g.add(b);const rl=new THREE.Mesh(new THREE.TorusGeometry(1.25,.06,5,20),M('#c9c2b4'));rl.rotation.x=PI/2;rl.position.set(m.x,m.h*f+.6,m.z);g.add(rl)}
  const c=new THREE.Mesh(new THREE.ConeGeometry(.7,7,16),lead);c.position.set(m.x,m.h+3.5,m.z);c.castShadow=true;g.add(c);const a=new THREE.Mesh(new THREE.TorusGeometry(.35,.07,6,12,PI*1.5),gold);a.position.set(m.x,m.h+7.6,m.z);a.rotation.z=PI*.75;g.add(a)}world.add(g)}
 // korniş, kaide, kat bandı (binalar kutu gibi görünmesin)
 {const bx1=new THREE.BoxGeometry(1,1,1);instanced(bx1,M('#ffffff',{roughness:.7}),corn,true);instanced(bx1,M('#5b5852',{roughness:.85}),plin,false);instanced(bx1,M('#ffffff',{roughness:.75}),band,false)}
 // balkonlar ve çiçekler

 if(balc.length){const sl=new THREE.BoxGeometry(2.4,.14,1.0);sl.translate(0,0,0);const rl=new THREE.BoxGeometry(2.4,.85,.05);rl.translate(0,.48,.48);const pot=new THREE.BoxGeometry(2.1,.22,.22);pot.translate(0,.98,.42);const fl=new THREE.OctahedronGeometry(.19,0);
  instanced(sl,M('#d8d2c8',{roughness:.8}),balc,true);instanced(rl,M('#3b4046',{metalness:.5,roughness:.4,transparent:true,opacity:.85}),balc,false);const fb=balc.filter(b=>b.fl);instanced(pot,M('#b5562e',{roughness:.8}),fb,false);
  const fls=[];for(const b of fb){const c=Math.cos(b.ry),sn=Math.sin(b.ry);for(let k=-2;k<=2;k+=(fls.length>9000?4:1)){fls.push({x:b.x+c*k*.38+sn*.42,y:b.y+1.18,z:b.z-sn*k*.38+c*.42,c:['#e8365a','#ff7fb0','#ffd24d','#e8365a','#c13cff','#ffffff'][(Math.abs(k)+((b.x*7)|0))%6],sx:1,sy:.8,sz:1})}}
  instanced(fl,M('#ffffff',{roughness:.6}),fls,false);const lv=[];for(const b of fb)lv.push({x:b.x+Math.sin(b.ry)*.4,y:b.y+1.08,z:b.z+Math.cos(b.ry)*.4,ry:b.ry,sx:1.05,sy:.5,sz:1.2});instanced(pot,M('#3f8a3a'),lv.map(o=>Object.assign({},o,{y:o.y-.88})),false)}
 {const bx2=new THREE.BoxGeometry(1,1,1);bx2.translate(0,.5,0);instanced(bx2,M('#ffffff',{roughness:.85}),pent,true);const ac=new THREE.BoxGeometry(.85,.6,.45);instanced(ac,M('#e4e4e0',{roughness:.6}),acs,false)}
 if(pitched.length){const pg=new THREE.CylinderGeometry(1,1,2,3,1);pg.rotateZ(PI/2);pg.rotateX(-PI/2);pg.scale(1,1,1);pg.translate(0,.5,0);instanced(pg,M('#b5562e',{roughness:.85,flatShading:true}),pitched,true)}
 instanced(new THREE.BoxGeometry(1.2,1,1),M('#b9bcbf',{roughness:.6,metalness:.3}),roofs,true);
 if(rails.length)instanced(new THREE.BoxGeometry(1,1,1),M('#15171a',{roughness:.5,metalness:.6}),rails,false);
 if(signs.length){const sm=new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#ffffff',emissiveIntensity:.55,roughness:.4});const im=instanced(new THREE.BoxGeometry(1,1,1),sm,signs,false);}
 if(wtow.length){const tk=new THREE.CylinderGeometry(1.6,1.6,3.2,14);tk.translate(0,4.4,0);const cn=new THREE.ConeGeometry(1.8,1.4,14);cn.translate(0,6.7,0);const lg=new THREE.CylinderGeometry(.08,.08,2.8,5);
  instanced(tk,M('#7a5236',{roughness:.9}),wtow,true);instanced(cn,M('#4a3a2e',{roughness:.8}),wtow,true);for(const [ox,oz] of [[1.1,1.1],[-1.1,1.1],[1.1,-1.1],[-1.1,-1.1]]){const l=lg.clone();l.translate(ox,1.4,oz);instanced(l,M('#2b2b2b'),wtow,false)}}
 if(tanks.length){const tg=new THREE.CylinderGeometry(.45,.45,1.6,12);tg.rotateZ(PI/2);tg.translate(0,1.3,-.6);const pg=new THREE.BoxGeometry(1.9,.06,1.3);pg.rotateX(-.6);pg.translate(0,.75,.35);
  instanced(tg,M('#d8dadc',{metalness:.4,roughness:.4}),tanks,true);instanced(pg,M('#1f3550',{metalness:.5,roughness:.25}),tanks,false)}
 const cand=[];for(const r of drive){if(r.c==='service'&&rnd()<.6)continue;const n=r.p.length/2;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);for(let t=6;t<L-6;t+=18){const x=x0+(x1-x0)*t/L,z=z0+(z1-z0)*t/L;if(Math.hypot(x,z)>CD.r-30)continue;
   const nx=-(z1-z0)/L,nz=(x1-x0)/L;for(const s of [1,-1]){const bx=x+nx*s*(r.w/2+5),bz=z+nz*s*(r.w/2+5);const bi=hitBuilding(bx,bz);if(bi>=0){cand.push({x,z,bx,bz,bi,name:r.n});break}}}}}
 for(const p of CD.poi||[]){if(Math.hypot(p[0],p[1])>CD.r-30)continue;const nr=nearestRoad(p[0],p[1],5);if(!nr||nr.d>30)continue;cand.push({x:nr.x,z:nr.z,bx:p[0],bz:p[1],bi:-1,name:p[2],poi:1})}
 cand.sort((a,b)=>(b.poi||0)-(a.poi||0));for(const c of cand)if(hitBuilding(c.x,c.z)<0&&stops.every(s=>Math.hypot(s.x-c.x,s.z-c.z)>35))stops.push(c);
 let best=null,bd=1e9;for(const r of drive){if(r.w<9)continue;for(let i=0;i<r.p.length;i+=2){const d=Math.hypot(r.p[i],r.p[i+1]);if(d<bd&&[[0,0],[4,0],[-4,0],[0,4],[0,-4],[3,3],[-3,-3],[3,-3],[-3,3]].every(([a,b])=>hitBuilding(r.p[i]+a,r.p[i+1]+b)<0)){bd=d;best={x:r.p[i],z:r.p[i+1],r,i:i/2}}}}
 if(!best){const r=drive[0];best={x:r.p[0],z:r.p[1],r,i:0}}depot=best;
 {const HILLY={siirt:1.3,trabzon:1.2,bursa:1.15,ankara:.7,izmir:.9,antalya:1,gaziantep:.6,diyarbakir:.45,konya:.5,adana:.4,istanbul:.55,sultanahmet:.5,kadikoy:.55,tokyo:.35,berlin:.12,london:.18,paris:.2,newyork:.12,chicago:0.05,sanfrancisco:1.1,losangeles:0.9,miami:0.04,lasvegas:1.1,boston:0.2,washington:0.12,seattle:0.8,neworleans:0.04};const amp=HILLY[city.k]==null?.5:HILLY[city.k];
  const R0=CD.r+70,R1=1150,seg=96,rs=18,P=[],C=[],I=[],U=[];for(let j=0;j<=rs;j++){const rr=R0+(R1-R0)*Math.pow(j/rs,1.25);for(let i=0;i<=seg;i++){const a=i/seg*PI*2,x=Math.cos(a)*rr,z=Math.sin(a)*rr;let h=0,am=1,f=1/260;for(let o=0;o<4;o++){h+=am*vnoise(x*f+3,z*f+9);am*=.5;f*=2.1}const ramp=Math.min(1,(rr-R0)/520);h=Math.max(0,(h-.38))*300*amp*ramp*ramp;P.push(x,h-1.5,z);U.push(x/45,z/45);
   const c=h>300?[1.2,1.2,1.2]:h>140?[.82,.78,.72]:[.86,.84,.7];const hz=Math.min(.75,(rr-R0)/(R1-R0)*.9);C.push(lerp(c[0],.72,hz),lerp(c[1],.8,hz),lerp(c[2],.88,hz))}}
  for(let j=0;j<rs;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,a+1,b,a+1,b+1,b)}
  const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));hg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));hg.setAttribute('color',new THREE.Float32BufferAttribute(C,3));hg.setIndex(I);hg.computeVertexNormals();
  const ht=PH.rock.clone();ht.needsUpdate=true;ht.repeat.set(1,1);const hm=new THREE.Mesh(hg,M('#ffffff',{map:ht,vertexColors:true,roughness:1,fog:false}));hm.receiveShadow=true;world.add(hm)}
 dressStreets();buildMinimap();spawnTraffic();spawnPeds();placeMarkers()}
// ---------- street furniture ----------
function dressStreets(){const lamps=[],trees=[],sigs=[],benches=[],bins=[];const occupied=[];const free=(x,z,r)=>occupied.every(o=>Math.hypot(o[0]-x,o[1]-z)>r);
 let raw=(CD.bs||[]).slice(0,40);if(raw.length<6){for(const r of drive){if(r.w<10)continue;const n=r.p.length/2;for(let i=0;i<n-1&&raw.length<14;i++){const L=Math.hypot(r.p[i*2+2]-r.p[i*2],r.p[i*2+3]-r.p[i*2+1]);if(L>45&&rnd()<.35)raw.push([lerp(r.p[i*2],r.p[i*2+2],.5),lerp(r.p[i*2+1],r.p[i*2+3],.5),''])}}}
 const shelterG=new THREE.Group();const postM=M('#5d6268',{metalness:.6,roughness:.35}),roofM=M('#33475b',{metalness:.3,roughness:.4}),glassM=new THREE.MeshPhysicalMaterial({color:'#bcd6e6',transparent:true,opacity:.35,roughness:.05}),postr=M('#ffffff',{map:posterTex,emissive:'#331a00',emissiveIntensity:.2}),benchM=M('#7a5a3c',{roughness:.8}),signM=M('#1f6fd1',{roughness:.5});
 for(const s of raw){const nr=nearestRoad(s[0],s[1],6);if(!nr||nr.d>25)continue;const side=((s[0]-nr.x)*-nr.dz+(s[1]-nr.z)*nr.dx)>=0?1:-1;const nx=-nr.dz*side,nz=nr.dx*side;const off=nr.r.w/2+2.2;const x=nr.x+nx*off,z=nr.z+nz*off;if(hitBuilding(x,z)>=0||!free(x,z,12))continue;occupied.push([x,z]);
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(nx,nz);const add=(geo,m,px,py,pz)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,py,pz);o.castShadow=true;g.add(o);return o};
  for(const px of [-1.8,1.8])add(new THREE.BoxGeometry(.1,2.5,.1),postM,px,1.25,.7);add(new THREE.BoxGeometry(4,.12,1.8),roofM,0,2.55,.2);add(new THREE.BoxGeometry(3.6,1.9,.05),glassM,0,1.2,.75);add(new THREE.BoxGeometry(1.1,1.9,.08),postr,1.4,1.2,.7);
  add(new THREE.BoxGeometry(2.2,.08,.45),benchM,-.4,.5,.45);add(new THREE.BoxGeometry(.08,2.9,.08),postM,-2.4,1.45,-.4);add(new THREE.BoxGeometry(.55,.55,.06),signM,-2.4,2.75,-.4);
  shelterG.add(g);busStops.push({x,z,nx,nz,road:nr.r,name:s[2]})}
 world.add(shelterG);
 for(const s of (CD.ts||[]).slice(0,60)){const nr=nearestRoad(s[0],s[1],6);if(!nr)continue;const nx=-nr.dz,nz=nr.dx,off=nr.r.w/2+.9;const x=s[0]+nx*off,z=s[1]+nz*off;if(!free(x,z,4)||hitBuilding(x,z)>=0)continue;occupied.push([x,z]);sigs.push({x,z,ry:Math.atan2(nr.dx,nr.dz),r:nr.r,gp:Math.abs(nr.dx)>Math.abs(nr.dz)?1:0})}
 if(sigs.length<8){const nodes=new Map();for(const r of drive){if(r.w<7||r.c==='service')continue;const n=r.p.length/2;for(let i=0;i<n;i++){const k=Math.round(r.p[i*2]/2)+','+Math.round(r.p[i*2+1]/2);if(!nodes.has(k))nodes.set(k,[]);const L=nodes.get(k);if(!L.some(q=>q[0]===r))L.push([r,i])}}
  const cand=[...nodes.values()].filter(L=>L.length>=2).map(L=>({L,x:L[0][0].p[L[0][1]*2],z:L[0][0].p[L[0][1]*2+1]})).filter(c=>Math.hypot(c.x,c.z)<CD.r-20).sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z));const pick=[];
  for(const c of cand){if(pick.length>=22)break;if(pick.some(q=>Math.hypot(q.x-c.x,q.z-c.z)<45))continue;pick.push(c)}
  for(const c of pick)for(const [r,i] of c.L){const n=r.p.length/2;for(const o of [i-1,i+1]){if(o<0||o>=n)continue;const x=r.p[i*2],z=r.p[i*2+1],dx=r.p[o*2]-x,dz=r.p[o*2+1]-z,Ld=Math.hypot(dx,dz);if(Ld<12)continue;const ux=dx/Ld,uz=dz/Ld;
   const px=x+ux*(r.w/2+5)-uz*(r.w/2+.9),pz=z+uz*(r.w/2+5)+ux*(r.w/2+.9);if(hitBuilding(px,pz)>=0)continue;occupied.push([px,pz]);sigs.push({x:px,z:pz,ry:Math.atan2(-ux,-uz),r,gp:Math.abs(ux)>Math.abs(uz)?1:0})}}}
 SIGS=sigs;
 const realTrees=(CD.tr||[]).filter(t=>hitBuilding(t[0],t[1])<0);for(const t of realTrees)trees.push({x:t[0],z:t[1],s:.8+rnd()*.5});
 const realLamps=CD.lp||[];for(const l of realLamps.slice(0,500))lamps.push({x:l[0],z:l[1],ry:0});
 for(const r of drive){if(r.c==='service'||r.w<6)continue;const n=r.p.length/2;let acc=rnd()*10;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<1)continue;const ux=(x1-x0)/L,uz=(z1-z0)/L,nx=-uz,nz=ux;
  for(let t=(acc%14);t<L;t+=14){if(t<6||t>L-6)continue;const k=Math.floor((acc+t)/14);const side=k%2?1:-1;const off=r.w/2+2.1;const x=x0+ux*t+nx*side*off,z=z0+uz*t+nz*side*off;if(Math.hypot(x,z)>CD.r+40)continue;if(hitBuilding(x,z)>=0||hitBuilding(x+nx*side*1.2,z+nz*side*1.2)>=0)continue;if(!free(x,z,3))continue;
   if(k%2===0&&realLamps.length<20)lamps.push({x,z,ry:Math.atan2(-nx*side,-nz*side)});else if(realTrees.length<40&&trees.length<900&&rnd()<.75)trees.push({x,z,s:.75+rnd()*.5});else if(rnd()<.25)benches.push({x,z,ry:Math.atan2(nx*side,nz*side)});else if(rnd()<.2)bins.push({x,z})}acc+=L}}
 const poleG=new THREE.CylinderGeometry(.08,.12,6,8);poleG.translate(0,3,0);const armG=new THREE.BoxGeometry(.08,.08,1.6);armG.translate(0,5.9,.7);const headG=new THREE.BoxGeometry(.35,.12,.6);headG.translate(0,5.85,1.45);
 const lampM=M('#3b4046',{metalness:.6,roughness:.4});instanced(poleG,lampM,lamps,true);instanced(armG,lampM,lamps,false);instanced(headG,M('#fff8e0',{emissive:'#fff1c0',emissiveIntensity:.6}),lamps,false);
 const trunkG=new THREE.CylinderGeometry(.14,.2,2.6,7);trunkG.translate(0,1.3,0);const crownG=new THREE.IcosahedronGeometry(1.9,1);crownG.translate(0,3.9,0);
 // ---- boş arsalara küçük bahçeli evler ----
 {const RC=2,mask=new Set(),mk=(i,j)=>i*100003+j;for(const r of CD.r_){const pad=r.w/2+3.5,p=r.p;for(let i=0;i<p.length-2;i+=2){const ax=p[i],az=p[i+1],bx=p[i+2],bz=p[i+3],L=Math.hypot(bx-ax,bz-az);const n=Math.max(1,Math.ceil(L/RC));for(let k=0;k<=n;k++){const x=ax+(bx-ax)*k/n,z=az+(bz-az)*k/n;const c0=Math.floor((x-pad)/RC),c1=Math.floor((x+pad)/RC),r0=Math.floor((z-pad)/RC),r1=Math.floor((z+pad)/RC);for(let a=c0;a<=c1;a++)for(let b=r0;b<=r1;b++)mask.add(mk(a,b))}}}
  const roadNear=(x,z,rad)=>{const c0=Math.floor((x-rad)/RC),c1=Math.floor((x+rad)/RC),r0=Math.floor((z-rad)/RC),r1=Math.floor((z+rad)/RC);for(let a=c0;a<=c1;a++)for(let b=r0;b<=r1;b++)if(mask.has(mk(a,b)))return true;return false};
  const keep=[depot,...stops,...busStops].filter(Boolean),LM=LANDMARKS||[];const houses=[];const HS=7.1,lim=CD.r-20;
  for(let gx=-lim;gx<=lim;gx+=8)for(let gz=-lim;gz<=lim;gz+=8){if(houses.length>=420)break;const x=gx+(rnd()-.5)*4,z=gz+(rnd()-.5)*4;if(Math.hypot(x,z)>lim)continue;if(roadNear(x,z,HS+.5))continue;
   let ok=true;for(let a=-1;a<=1&&ok;a++)for(let b=-1;b<=1&&ok;b++)if(hitBuilding(x+a*(HS+1.5),z+b*(HS+1.5))>=0)ok=false;if(!ok)continue;
   if(keep.some(k=>Math.hypot(k.x-x,k.z-z)<18)||LM.some(l=>Math.hypot(l.x-x,l.z-z)<(l.r||0)+14)||houses.some(h=>Math.hypot(h.x-x,h.z-z)<15.2)||!free(x,z,7))continue;
   const nr=nearestRoad(x,z,0);if(!nr||nr.d>40)continue;const ry=Math.atan2(nr.x-x,nr.z-z);houses.push({x,z,ry})}
  HOUSES=houses;  const walls=[],roofs2=[],doors=[],wins=[],frames=[],chim=[],lawn=[],fence=[],path=[],flow=[],bush=[],fpost=[];
  const LN=h=>'#'+new THREE.Color(h).convertSRGBToLinear().getHexString();
  const PAST=['#f3d9b1','#f6e7c8','#e9c8c0','#cfe0d2','#d6e3ef','#f1e3a7','#efd2b2','#e4d6ee','#fbf3e4','#d9e8c6'],ROOF=['#b5562e','#a84a2a','#8f4f3a','#6d5b52','#c06a3a','#5e6b74'],FL=['#e8365a','#ff7fb0','#ffd24d','#c13cff','#ffffff','#ff8a3d'];
  for(const h of houses){const c=Math.cos(h.ry),sn=Math.sin(h.ry);const P=(ox,oz)=>[h.x+ox*c+oz*sn,h.z-ox*sn+oz*c];const at=(o,ox,oy,oz)=>{const [x,z]=P(ox,oz);return Object.assign({x,y:oy,z,ry:h.ry},o)};
   const two=rnd()<.45,w=7+rnd()*2.4,d=6.2+rnd()*1.6,hh=two?6.2+rnd()*.5:3.3+rnd()*.4,hz=-1.6;const wc=PAST[(rnd()*PAST.length)|0],rc=ROOF[(rnd()*ROOF.length)|0];
   walls.push(at({sx:w,sy:hh,sz:d,c:LN(wc)},0,0,hz));roofs2.push(at({sx:w/2+.35,sy:1.25+rnd()*.45,sz:(d/2+.5)/.866,c:LN(rc)},0,hh,hz));
   doors.push(at({sx:1.05,sy:2.15,sz:.08,c:LN(['#6b4226','#2f5d8a','#7a2f2f','#3d6b45'][(rnd()*4)|0])},w*.18,0,hz+d/2+.03));
   const FW=(wx,wy)=>{frames.push(at({sx:1.35,sy:1.35,sz:.06},wx,wy-.1,hz+d/2+.03));wins.push(at({sx:1.15,sy:1.15,sz:.07},wx,wy,hz+d/2+.04))};FW(-w*.27,1.05);FW(w*.4-.2,1.05);if(two){FW(-w*.27,4.1);FW(w*.12,4.1);FW(w*.38,4.1);frames.push(at({sx:w+.1,sy:.18,sz:.12},0,3.25,hz+d/2+.04))}
   for(const yy of two?[1.05,4.1]:[1.05]){for(const sd of [-1,1]){frames.push(at({sx:.06,sy:1.35,sz:1.35},sd*(w/2+.02),yy-.1,hz));wins.push(at({sx:.07,sy:1.15,sz:1.15},sd*(w/2+.03),yy,hz))}frames.push(at({sx:1.35,sy:1.35,sz:.06},0,yy-.1,hz-d/2-.03));wins.push(at({sx:1.15,sy:1.15,sz:.07},0,yy,hz-d/2-.04))}
   if(rnd()<.6)chim.push(at({sx:.6,sy:1.8,sz:.6,c:LN('#8a7f78')},w*.25,hh+.6,hz-d*.15));
   lawn.push(at({sx:14.2,sy:.06,sz:14.2,c:LN(['#5f8a3c','#6a9644','#56813a'][(rnd()*3)|0])},0,.02,0));
   const F=7,fc=LN(rnd()<.7?'#f4f1ea':'#8a6a4a');for(const [ox,oz,sx,sz] of [[0,-F,14,.08],[-F,0,.08,14],[F,0,.08,14],[-4.3,F,5.4,.08],[4.3,F,5.4,.08]]){fence.push(at({sx,sy:.15,sz,c:fc},ox,.55,oz));fence.push(at({sx,sy:.12,sz,c:fc},ox,.28,oz))}
   for(let k=-F;k<=F;k+=.9){fpost.push(at({c:fc},k,0,-F));fpost.push(at({c:fc},-F,0,k));fpost.push(at({c:fc},F,0,k));if(Math.abs(k)>1.6)fpost.push(at({c:fc},k,0,F))}
   for(let t=hz+d/2+.3;t<F;t+=.7)path.push(at({sx:.75,sy:.05,sz:.45,c:LN('#b9ae9b')},w*.18,.04,t));
   for(let k=-w/2+.4;k<w/2-.3;k+=.42){if(Math.abs(k-w*.18)<.8)continue;flow.push(at({c:LN(FL[(rnd()*FL.length)|0]),sx:1,sy:1,sz:1},k,.25,hz+d/2+.45))}
   for(let q=0;q<3;q++){const [x,z]=P((rnd()<.5?-1:1)*(w/2+1.2+rnd()*.8),-5+rnd()*10);bush.push({x,y:0,z,sx:.8+rnd()*.5,sy:.7+rnd()*.4,sz:.8+rnd()*.5,c:LN(['#4f7d39','#5c8a3e','#6b9446'][(rnd()*3)|0])})}
   if(rnd()<.8){const [x,z]=P(-5,5.2);trees.push({x,z,s:.6+rnd()*.3})}
   const poly=[];for(const [ox,oz] of [[-F,-F],[F,-F],[F,F],[-F,F]]){const [x,z]=P(ox,oz);poly.push(x,z)}bpolys.push(poly);addToGrid(poly,bpolys.length-1);occupied.push([h.x,h.z])}
  if(houses.length){const B=new THREE.BoxGeometry(1,1,1);B.translate(0,.5,0);const Bc=new THREE.BoxGeometry(1,1,1);
   instanced(B,M('#ffffff',{roughness:.85}),walls,true);
   const rg=new THREE.CylinderGeometry(1,1,2,3,1);rg.rotateZ(PI/2);rg.rotateX(-PI/2);rg.translate(0,.5,0);
   instanced(rg,M('#ffffff',{roughness:.8,flatShading:true}),roofs2,true);
   instanced(B,M('#ffffff',{roughness:.6}),doors,false);instanced(B,M('#f4f4f0',{roughness:.6}),frames,false);instanced(B,M('#9fc3dd',{roughness:.1,metalness:.2,emissive:'#2a3a44',emissiveIntensity:.25}),wins,false);instanced(B,M('#ffffff',{roughness:.8}),chim,true);
   instanced(B,M('#ffffff',{roughness:.95}),lawn,false);instanced(Bc,M('#ffffff',{roughness:.8}),fence,false);const pg=new THREE.BoxGeometry(.09,.8,.09);pg.translate(0,.4,0);instanced(pg,M('#ffffff',{roughness:.8}),fpost,false);
   instanced(B,M('#ffffff',{roughness:.9}),path,false);instanced(new THREE.IcosahedronGeometry(.17,0),M('#ffffff',{roughness:.6}),flow,false);const bg=new THREE.IcosahedronGeometry(.75,1);bg.translate(0,.55,0);instanced(bg,M('#ffffff',{roughness:.9,flatShading:true}),bush,false)}}
 // ---- işletme tabelaları (OSM'deki gerçek işletmenin türü) ----
 {const K={restaurant:['RESTORAN','RESTAURANT','#b3261e'],fast_food:['BÜFE','FAST FOOD','#d84315'],food_court:['YEMEK','FOOD COURT','#d84315'],cafe:['KAFE','CAFÉ','#6d4c41'],coffee:['KAHVECİ','COFFEE','#5d4037'],tea:['ÇAYCI','TEA SHOP','#2e7d32'],
  hotel:['OTEL','HOTEL','#1a237e'],motel:['MOTEL','MOTEL','#1a237e'],guest_house:['PANSİYON','GUEST HOUSE','#283593'],hostel:['HOSTEL','HOSTEL','#283593'],bar:['BAR','BAR','#4a148c'],pub:['PUB','PUB','#3e2723'],
  pharmacy:['ECZANE','PHARMACY','#c62828'],chemist:['ECZANE','CHEMIST','#c62828'],jewelry:['KUYUMCU','JEWELLER','#8d6e00'],watches:['SAATÇİ','WATCHES','#37474f'],gold_buyer:['KUYUMCU','GOLD','#8d6e00'],
  clothes:['GİYİM','CLOTHING','#ad1457'],boutique:['BUTİK','BOUTIQUE','#ad1457'],fashion_accessories:['AKSESUAR','ACCESSORIES','#ad1457'],shoes:['AYAKKABI','SHOES','#6a1b9a'],bag:['ÇANTA','BAGS','#6a1b9a'],leather:['DERİ','LEATHER','#5d4037'],
  hairdresser:['KUAFÖR','HAIR SALON','#00838f'],beauty:['GÜZELLİK SALONU','BEAUTY SALON','#c2185b'],cosmetics:['KOZMETİK','COSMETICS','#c2185b'],perfumery:['PARFÜMERİ','PERFUMERY','#7b1fa2'],
  convenience:['BAKKAL','MINI MARKET','#2e7d32'],grocery:['BAKKAL','GROCERY','#2e7d32'],general:['MARKET','STORE','#2e7d32'],variety_store:['TUHAFİYE','VARIETY STORE','#2e7d32'],supermarket:['SÜPERMARKET','SUPERMARKET','#1b5e20'],
  bakery:['FIRIN','BAKERY','#e65100'],pastry:['PASTANE','PATISSERIE','#d81b60'],confectionery:['ŞEKERCİ','SWEETS','#d81b60'],dessert:['TATLICI','DESSERTS','#d81b60'],chocolate:['ÇİKOLATA','CHOCOLATE','#4e342e'],ice_cream:['DONDURMA','ICE CREAM','#0288d1'],
  books:['KİTABEVİ','BOOKSHOP','#33691e'],stationery:['KIRTASİYE','STATIONERY','#0277bd'],newsagent:['GAZETE BAYİ','NEWSAGENT','#455a64'],kiosk:['BÜFE','KIOSK','#455a64'],tobacco:['TEKEL BAYİ','TOBACCO','#455a64'],
  optician:['OPTİK','OPTICIAN','#00695c'],gift:['HEDİYELİK EŞYA','GIFTS','#c2185b'],travel_agency:['TURİZM ACENTESİ','TRAVEL AGENCY','#0277bd'],theatre:['TİYATRO','THEATRE','#880e4f'],cinema:['SİNEMA','CINEMA','#b71c1c'],
  museum:['MÜZE','MUSEUM','#5d4037'],gallery:['SANAT GALERİSİ','ART GALLERY','#37474f'],art:['SANAT','ART SHOP','#37474f'],mobile_phone:['TELEFONCU','MOBILE PHONES','#1565c0'],electronics:['ELEKTRONİK','ELECTRONICS','#1565c0'],computer:['BİLGİSAYAR','COMPUTERS','#1565c0'],
  bank:['BANKA','BANK','#0d47a1'],bureau_de_change:['DÖVİZ','EXCHANGE','#1b5e20'],dentist:['DİŞ HEKİMİ','DENTIST','#00838f'],doctors:['MUAYENEHANE','DOCTOR','#00838f'],clinic:['KLİNİK','CLINIC','#00838f'],hospital:['HASTANE','HOSPITAL','#c62828'],
  post_office:['PTT','POST OFFICE','#f9a825'],butcher:['KASAP','BUTCHER','#b71c1c'],greengrocer:['MANAV','GREENGROCER','#2e7d32'],florist:['ÇİÇEKÇİ','FLORIST','#ad1457'],tailor:['TERZİ','TAILOR','#4e342e'],dry_cleaning:['KURU TEMİZLEME','DRY CLEANING','#0277bd'],laundry:['ÇAMAŞIRHANE','LAUNDRY','#0277bd'],
  copyshop:['FOTOKOPİ','PRINT SHOP','#455a64'],furniture:['MOBİLYA','FURNITURE','#6d4c41'],hardware:['HIRDAVAT','HARDWARE','#455a64'],doityourself:['YAPI MARKET','DIY STORE','#e65100'],pet:['PET SHOP','PET SHOP','#00897b'],toys:['OYUNCAK','TOYS','#f57c00'],
  sports:['SPOR','SPORTS','#1565c0'],tyres:['LASTİKÇİ','TYRES','#212121'],car_parts:['OTO YEDEK PARÇA','CAR PARTS','#212121'],car_wash:['OTO YIKAMA','CAR WASH','#0277bd'],car_rental:['ARAÇ KİRALAMA','CAR RENTAL','#0277bd'],driving_school:['SÜRÜCÜ KURSU','DRIVING SCHOOL','#c62828'],
  carpet:['HALICI','CARPETS','#8d1c1c'],carpet_store:['HALICI','CARPETS','#8d1c1c'],deli:['ŞARKÜTERİ','DELI','#6d4c41'],seafood:['BALIKÇI','FISHMONGER','#01579b'],spices:['BAHARATÇI','SPICES','#bf360c'],mall:['AVM','SHOPPING MALL','#283593'],department_store:['MAĞAZA','DEPARTMENT STORE','#283593'],
  marketplace:['PAZAR YERİ','MARKET','#2e7d32'],music:['MÜZİK MARKET','MUSIC','#4a148c'],musical_instrument:['MÜZİK ALETLERİ','INSTRUMENTS','#4a148c'],photo:['FOTOĞRAFÇI','PHOTO STUDIO','#37474f'],camera:['FOTOĞRAF','CAMERAS','#37474f'],photo_studio:['FOTOĞRAFÇI','PHOTO STUDIO','#37474f'],
  massage:['MASAJ SALONU','MASSAGE','#6a1b9a'],turkish_bath:['HAMAM','HAMMAM','#5d4037'],public_bath:['HAMAM','BATHS','#5d4037'],police:['POLİS','POLICE','#0d47a1'],fire_station:['İTFAİYE','FIRE STATION','#b71c1c'],library:['KÜTÜPHANE','LIBRARY','#33691e'],
  school:['OKUL','SCHOOL','#1565c0'],kindergarten:['ANAOKULU','NURSERY','#f57c00'],college:['KOLEJ','COLLEGE','#1565c0'],university:['ÜNİVERSİTE','UNIVERSITY','#0d47a1'],language_school:['DİL KURSU','LANGUAGE SCHOOL','#1565c0'],prep_school:['DERSHANE','TUTORING','#1565c0'],
  veterinary:['VETERİNER','VET','#00897b'],estate_agent:['EMLAKÇI','ESTATE AGENT','#e65100'],locksmith:['ANAHTARCI','LOCKSMITH','#455a64'],shoe_repair:['KUNDURACI','SHOE REPAIR','#4e342e'],fabric:['KUMAŞÇI','FABRICS','#6a1b9a'],interior_decoration:['DEKORASYON','INTERIORS','#6d4c41'],
  antiques:['ANTİKACI','ANTIQUES','#5d4037'],wine:['ŞARAP','WINE SHOP','#880e4f'],dairy:['SÜTÇÜ','DAIRY','#0277bd'],cheese:['PEYNİRCİ','CHEESE','#f9a825'],health_food:['ORGANİK','HEALTH FOOD','#2e7d32'],honey:['BALCI','HONEY','#f9a825'],olive_oil:['ZEYTİNYAĞI','OLIVE OIL','#558b2f'],
  internet_cafe:['İNTERNET KAFE','INTERNET CAFÉ','#1565c0'],hookah_lounge:['NARGİLE KAFE','SHISHA LOUNGE','#4e342e'],ferry_terminal:['İSKELE','FERRY','#01579b'],bus_station:['OTOGAR','BUS STATION','#0277bd'],tattoo:['DÖVME','TATTOO','#212121'],
  dancing_school:['DANS OKULU','DANCE SCHOOL','#ad1457'],music_school:['MÜZİK OKULU','MUSIC SCHOOL','#4a148c'],cinema_:0};
  const nameK=(n,c)=>{const t=(n||'').toLocaleLowerCase('tr');if(c==='hairdresser'&&/berber|barber/.test(t))return city.tr?'BERBER':'BARBER';if(city.tr&&(c==='restaurant'||c==='fast_food')){if(/büryan/.test(t))return 'BÜRYAN SALONU';if(/kebap|kebab/.test(t))return 'KEBAPÇI';if(/lokanta/.test(t))return 'LOKANTA';if(/pide/.test(t))return 'PİDECİ';if(/döner/.test(t))return 'DÖNERCİ';if(/balık/.test(t))return 'BALIK RESTORAN';if(/köfte/.test(t))return 'KÖFTECİ';if(/çorba/.test(t))return 'ÇORBACI'}if(city.tr&&c==='cafe'&&/pastane|pasta/.test(t))return 'PASTANE';return null};
  const sg=new Map();const placed=[];SIGNPL=placed;let cnt=0;const POI=(CD.poi||[]).slice().sort((a,b)=>Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1]));
  for(const q of POI){if(cnt>=520)break;const k=K[q[3]];if(!k)continue;const label=nameK(q[2],q[3])||(city.tr?k[0]:k[1]);const nr=nearestRoad(q[0],q[1],0);if(!nr||nr.d>45)continue;
   let dx=nr.x-q[0],dz=nr.z-q[1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;let x=q[0],z=q[1],bi=hitBuilding(x,z);
   if(bi<0){for(let t=1;t<14&&bi<0;t+=.5){x=q[0]-dx*t;z=q[1]-dz*t;bi=hitBuilding(x,z)}if(bi<0)continue}
   let ex=x,ez=z;for(let t=0;t<60;t+=.35){const tx=x+dx*t,tz=z+dz*t;if(hitBuilding(tx,tz)!==bi){ex=tx;ez=tz;break}}
   const bp=bpolys[bi];let best=1e9,nx=dx,nz=dz,BE=null;for(let a=0,b=bp.length-2;a<bp.length;b=a,a+=2){const ax=bp[b],az=bp[b+1],cx=bp[a],cz=bp[a+1],ux=cx-ax,uz=cz-az,l2=ux*ux+uz*uz||1;const tt=clamp(((ex-ax)*ux+(ez-az)*uz)/l2,0,1);const d=Math.hypot(ex-(ax+ux*tt),ez-(az+uz*tt));if(d<best){best=d;const l=Math.sqrt(l2);let mx=uz/l,mz=-ux/l;if(mx*dx+mz*dz<0){mx=-mx;mz=-mz}nx=mx;nz=mz;BE=[ax,az,ux/l,uz/l,l,tt*l]}}
   {const sw0=Math.max(2.2,Math.min(1024,label.length*60*.62+90)/104*.95)+.6;if(!BE||BE[4]<sw0)continue;const u=clamp(BE[5],sw0/2,BE[4]-sw0/2);ex=BE[0]+BE[2]*u;ez=BE[1]+BE[3]*u;if(hitBuilding(ex+nx*.8,ez+nz*.8)>=0)continue}
   if(placed.some(o=>Math.hypot(o[0]-ex,o[1]-ez)<4.5))continue;placed.push([ex,ez,nx,nz]);cnt++;
   if(!sg.has(label))sg.set(label,{c:(k[2]||'#333'),L:[]});const bh=(CD.b[bi]&&CD.b[bi].h)||8;sg.get(label).L.push({x:ex+nx*.16,y:Math.min(3.35,Math.max(2.5,bh-1.2)),z:ez+nz*.16,ry:Math.atan2(nx,nz)})}
  if(sg.size){const bk=new THREE.BoxGeometry(1,1,1);bk.translate(0,0,-.5);const RH=64,CW=1024,labels=[...sg.keys()],cols=2,rows=Math.ceil(labels.length/cols),AH=Math.min(4096,THREE.MathUtils.ceilPowerOfTwo(Math.max(64,rows*RH)));
   const cv=document.createElement('canvas');cv.width=CW*cols;cv.height=AH;const q=cv.getContext('2d');const info=new Map();
   labels.forEach((label,i)=>{const o=sg.get(label);const cx=(i%cols)*CW,cy=Math.floor(i/cols)*RH;if(cy+RH>AH)return;let f=40;q.font='800 '+f+'px Barlow,Arial';const tw=q.measureText(label).width;const w=Math.min(CW,Math.ceil(tw+60));
    q.fillStyle=o.c;q.fillRect(cx,cy,w,RH);q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=4;q.strokeRect(cx+5,cy+5,w-10,RH-10);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.fillText(label,cx+w/2,cy+RH/2+2);
    info.set(label,{u0:cx/cv.width,u1:(cx+w)/cv.width,v0:1-(cy+RH)/AH,v1:1-cy/AH,sw:Math.max(2.2,w/RH*.95)})});
   const tex=new THREE.CanvasTexture(cv);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;const P=[],U=[],I=[],back=[];let vi=0;
   for(const [label,o] of sg){const f=info.get(label);if(!f)continue;for(const e of o.L){const c=Math.cos(e.ry),sn=Math.sin(e.ry),hw=f.sw/2,hh=.95/2,zo=.015;
     const pt=(lx,ly)=>[e.x+lx*c+zo*sn,e.y+ly,e.z-lx*sn+zo*c];for(const [lx,ly,u,v] of [[-hw,-hh,f.u0,f.v0],[hw,-hh,f.u1,f.v0],[hw,hh,f.u1,f.v1],[-hw,hh,f.u0,f.v1]]){P.push(...pt(lx,ly));U.push(u,v)}I.push(vi,vi+1,vi+2,vi,vi+2,vi+3);vi+=4;back.push(Object.assign({},e,{sx:f.sw+.12,sy:1.07,sz:.12}))}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
   const sm=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex,roughness:.5,emissive:'#ffffff',emissiveMap:tex,emissiveIntensity:.25}));sm.receiveShadow=true;world.add(sm);instanced(bk,M('#2b2f33',{roughness:.6}),back,false)}}
 const tl=trees.map(t=>({x:t.x,z:t.z,sx:t.s,sy:t.s,sz:t.s,ry:rnd()*PI*2,v:(rnd()*3)|0,c:['#5c8a3e','#4f7d39','#6b9446','#577f34','#79a04e'][(rnd()*5)|0]}));
 if(TREEM.length){TREEM.forEach((parts,vi)=>{const L=tl.filter(t=>t.v%TREEM.length===vi).map(t=>Object.assign({},t,{c:null}));parts.forEach(([g,m])=>instanced(g,m,L,true))})}else{instanced(trunkG,M('#6b4d34',{roughness:.9}),tl,true);instanced(crownG,M('#ffffff',{roughness:.85,flatShading:true}),tl,true)}
 // sokak tabelaları (mavi Türk sokak levhası tarzı)
 {const seen=new Set();let cnt=0;const postM=M('#5d6268',{metalness:.5,roughness:.4});
  for(const r of drive){if(!r.n||r.w<6||seen.has(r.n)||cnt>=70)continue;const n=r.p.length/2;if(n<2)continue;const mi=Math.floor((n-1)/2);const x0=r.p[mi*2],z0=r.p[mi*2+1],x1=r.p[mi*2+2],z1=r.p[mi*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<4)continue;
   const ux=(x1-x0)/L,uz=(z1-z0)/L,nx=-uz,nz=ux;const x=(x0+x1)/2+nx*(r.w/2+1.4),z=(z0+z1)/2+nz*(r.w/2+1.4);if(hitBuilding(x,z)>=0)continue;seen.add(r.n);cnt++;
   const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(ux,uz)+PI/2;const post=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2.9,6),postM);post.position.y=1.45;g.add(post);
   const nm=r.n.length>26?r.n.slice(0,25)+'…':r.n;const t=ctex(512,128,(q,w,h)=>{q.fillStyle=city.tr?'#1f4fa8':'#1d5c3a';q.fillRect(0,0,w,h);q.strokeStyle='#fff';q.lineWidth=8;q.strokeRect(8,8,w-16,h-16);q.fillStyle='#fff';let fs=58;q.font='700 '+fs+'px Barlow,Arial';while(q.measureText(nm).width>w-40&&fs>24){fs-=3;q.font='700 '+fs+'px Barlow,Arial'}q.textAlign='center';q.textBaseline='middle';q.fillText(nm,w/2,h/2+3)});
   const pl=new THREE.Mesh(new THREE.BoxGeometry(2.2,.55,.05),[postM,postM,postM,postM,new THREE.MeshBasicMaterial({map:t}),new THREE.MeshBasicMaterial({map:t})]);pl.position.y=2.75;g.add(pl);world.add(g)}}
 const bG=new THREE.BoxGeometry(1.6,.08,.45);bG.translate(0,.48,0);instanced(bG,M('#7a5a3c'),benches,true);const bL=new THREE.BoxGeometry(1.5,.45,.06);bL.translate(0,.72,-.2);instanced(bL,M('#7a5a3c'),benches,false);
 const binG=new THREE.CylinderGeometry(.28,.24,.9,10);binG.translate(0,.45,0);instanced(binG,M('#2f6b3d',{roughness:.5}),bins,true);
 const tp=new THREE.CylinderGeometry(.09,.11,3.4,8);tp.translate(0,1.7,0);const th=new THREE.BoxGeometry(.38,1.05,.3);th.translate(0,3.5,0);instanced(tp,lampM,sigs,true);instanced(th,M('#1d2023'),sigs,true);
 const lg=y=>{const g=new THREE.SphereGeometry(.12,10,8);g.translate(0,y,.16);return g};
 signalMats=[0,1].map(gp=>[['#ff2a2a',3.83],['#ffb000',3.5],['#25e05a',3.17]].map(([c,y])=>{const m=M(c,{emissive:c,emissiveIntensity:0});instanced(lg(y),m,sigs.filter(s=>s.gp===gp),false);return m}))}
// ---------- pedestrians ----------
let pedMesh=null;const SHIRTS=['#d94b3d','#2f6fd1','#f2c14e','#3d9a5b','#ffffff','#222428','#8e44ad','#e67e22','#16a085','#c0392b'],PANTS=['#2c3e50','#1b1b1b','#4a5568','#5d4037','#2b4c7e'],SKIN=['#f1c7a5','#d9a37f','#b9825c','#8d5a3b','#f5d6bf'];
function spawnPeds(){if(pedMesh)pedMesh.forEach(m=>S.remove(m));pedMesh=null;peds=[];const sideRoads=drive.filter(r=>r.w>=6&&r.c!=='service'&&r.p.length>=4);if(!sideRoads.length)return;
 const N=Math.min(170,40+sideRoads.length);for(let i=0;i<N;i++){const r=sideRoads[(rnd()*sideRoads.length)|0];peds.push({r,seg:(rnd()*(r.p.length/2-1))|0,t:rnd(),dir:rnd()<.5?1:-1,side:rnd()<.5?1:-1,sp:1+rnd()*.7,ph:rnd()*6,x:0,z:0,yaw:0,hop:0,lane:1.4+rnd()*1.6,wait:0})}
 for(const b of busStops){const k=1+(rnd()*3|0);for(let i=0;i<k;i++)peds.push({stand:true,x:b.x+(rnd()-.5)*3+b.nx*.2,z:b.z+(rnd()-.5)*.6+b.nz*.3,yaw:Math.atan2(-b.nx,-b.nz),ph:rnd()*6,hop:0})}
 const n=peds.length;const torso=new THREE.BoxGeometry(.46,.62,.26);torso.translate(0,1.16,0);const head=new THREE.SphereGeometry(.14,10,8);head.translate(0,1.62,0);const leg=new THREE.BoxGeometry(.17,.8,.2);leg.translate(0,-.4,0);
 const mk=(g,arr)=>{const m=new THREE.InstancedMesh(g,M('#ffffff',{roughness:.8}),n);m.castShadow=true;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let i=0;i<n;i++){_c.set(arr[(i*7+3)%arr.length]);m.setColorAt(i,_c)}S.add(m);return m};
 pedMesh=[mk(torso,SHIRTS),mk(head,SKIN),mk(leg,PANTS),mk(leg,PANTS)];
 RIGPOOL.forEach(r=>S.remove(r.h));RIGPOOL=[];for(let i=0;i<Math.min(36,n);i++){const r=mkRig(i%2===1);if(!r)break;r.h.visible=false;S.add(r.h);RIGPOOL.push(r)}peds.forEach(p=>p.rig=null);pedT=0}
let pedT=0;
const _o=new THREE.Object3D();
function tickPeds(dt,t){if(!pedMesh)return;const [mT,mH,mL,mR]=pedMesh;
 pedT-=dt;if(pedT<=0&&RIGPOOL.length){pedT=.6;const order=peds.map((p,i)=>[Math.hypot(p.x-van.x,p.z-van.z),i]).sort((a,b)=>a[0]-b[0]).slice(0,RIGPOOL.length).map(a=>a[1]);const want=new Set(order);
  peds.forEach(p=>{if(p.rig&&!want.has(peds.indexOf(p))){p.rig.h.visible=false;p.rig.used=0;p.rig=null}});order.forEach(i=>{const p=peds[i];if(p.rig)return;const r=RIGPOOL.find(r=>!r.used);if(r){r.used=1;p.rig=r;r.h.visible=true}})}
 peds.forEach((p,i)=>{let walk=0;if(!p.stand){const r=p.r,P=r.p,n=P.length/2;let sp=p.sp;if(p.wait>0){p.wait-=dt;sp=0}
   let x0=P[p.seg*2],z0=P[p.seg*2+1],x1=P[p.seg*2+2],z1=P[p.seg*2+3];const L=Math.hypot(x1-x0,z1-z0)||1;p.t+=p.dir*sp*dt/L;
   if(p.t>1){if(p.seg<n-2){p.seg++;p.t=0}else{p.dir=-1;p.t=1}}else if(p.t<0){if(p.seg>0){p.seg--;p.t=1}else{p.dir=1;p.t=0}}
   x0=P[p.seg*2];z0=P[p.seg*2+1];x1=P[p.seg*2+2];z1=P[p.seg*2+3];const L2=Math.hypot(x1-x0,z1-z0)||1;const nx=-(z1-z0)/L2,nz=(x1-x0)/L2;const off=r.w/2+p.lane;
   const x=lerp(x0,x1,p.t)+nx*p.side*off,z=lerp(z0,z1,p.t)+nz*p.side*off;if(hitBuilding(x,z)>=0)p.lane=Math.max(.6,p.lane-.4);
   if(p.hop<=0){p.x=x;p.z=z}p.yaw=Math.atan2((x1-x0)*p.dir,(z1-z0)*p.dir);walk=sp>0?1:0}
  const dx=p.x-van.x,dz=p.z-van.z,d=Math.hypot(dx,dz);if(d<1.9&&Math.abs(van.v)>2.5&&p.hop<=0&&!VK().air){p.hop=1;p.hx=dx/(d||1);p.hz=dz/(d||1);if(game){SND.hit();job.time=Math.max(0,job.time-3);toast(T('Watch out for pedestrians! −3s'))}}
  let y=0;if(p.hop>0){p.hop-=dt*1.6;p.x+=p.hx*dt*5;p.z+=p.hz*dt*5;if(p.r)p.lane=clamp(p.lane+dt*2,.6,3.2);y=Math.sin((1-Math.max(0,p.hop))*PI)*.8}
  const sw=walk?Math.sin(t*7*(p.sp||1)+p.ph)*.5:0;const bob=walk?Math.abs(Math.sin(t*7*(p.sp||1)+p.ph))*.04:0;
  if(p.rig){p.rig.h.position.set(p.x,y,p.z);p.rig.h.rotation.y=p.yaw;poseWalk(p.rig,t*7*(p.sp||1)+p.ph,walk);_o.scale.set(0,0,0)}else _o.scale.set(1,1,1);
  _o.position.set(p.x,y+bob,p.z);_o.rotation.set(0,p.yaw,0);_o.updateMatrix();mT.setMatrixAt(i,_o.matrix);mH.setMatrixAt(i,_o.matrix);
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw);for(const [m,sg] of [[mL,-1],[mR,1]]){_o.position.set(p.x+c*sg*.12,y+.86+bob,p.z-s*sg*.12);_o.rotation.set(sg*sw,p.yaw,0,'YXZ');_o.updateMatrix();m.setMatrixAt(i,_o.matrix)}_o.scale.set(1,1,1)});
 for(const m of pedMesh)m.instanceMatrix.needsUpdate=true}

// ---------- CC0 3D modeller (Quaternius): ağaçlar ve yayalar ----------
const TREEM=[],PRIG={m:[],w:[]};
const ASSETS=(()=>{const Lg=new THREE.GLTFLoader();const ld=u=>new Promise(res=>Lg.load(u,g=>res(g),undefined,()=>res(null)));
 const tr=['CommonTree_1','CommonTree_2','CommonTree_4'].map(n=>ld('models/t_'+n+'.json').then(g=>{if(!g)return;g.scene.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g.scene),h=bb.max.y-bb.min.y,k=7/h;const parts=[];
   g.scene.traverse(m=>{if(m.isMesh){const geo=m.geometry.clone();geo.applyMatrix4(m.matrixWorld);geo.translate(0,-bb.min.y,0);geo.scale(k,k,k);const mt=m.material.clone();mt.flatShading=false;parts.push([geo,mt])}});TREEM.push(parts)}));
 const pr=[['m','Casual'],['m','Casual2'],['m','Suit'],['m','Worker'],['w','Casual'],['w','Formal'],['w','Worker']].map(([g,n])=>ld('models/p_'+g+'_'+n+'.json').then(gl=>{if(!gl)return;const sc=gl.scene;sc.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(sc);sc.userData.k=1.72/(bb.max.y-bb.min.y);sc.userData.y0=-bb.min.y;PRIG[g].push(sc)}));
 return Promise.all(tr.concat(pr))})();
// gerçek simge yapılar (Sketchfab, CC BY 4.0 — yazarlar models/CREDITS.txt)
const CEN={istanbul:[41.0378331,28.9850165],sultanahmet:[41.0065157,28.9759773],kadikoy:[40.9929083,29.0228684],newyork:[40.754,-73.99],london:[51.5135,-0.134],paris:[48.859,2.358],tokyo:[35.66,139.7005],berlin:[52.52,13.405]};
const BOS=['bogazkoprusu',41.0456,29.0343,165,1.39],GAL=['galata',41.0256,28.9742,67];
const LMK={paris:[['eiffel',48.8584,2.2945,330]],london:[['bigben',51.5007,-0.1246,96],['londoneye',51.5033,-0.1196,135],['towerbridge',51.5055,-0.0754,65]],newyork:[['liberty',40.6892,-74.0445,93]],tokyo:[['tokyotower',35.6586,139.7454,333]],berlin:[['tvturm',52.5208,13.4094,368],['brandenburg',52.5163,13.3777,26]],istanbul:[GAL,BOS],sultanahmet:[GAL,BOS],kadikoy:[BOS,GAL]};
const MODL={};let MOSQ=null,VANM=null;const VMOD={};
const VEH={scooter:{ic:'🛵',tr:'Moto Kurye',en:'Courier Scooter',m:'v_scooter',L:1.95,W:.8,cap:2,vmax:21,acc:10,steer:.6,cost:400,cam:7.5,col:'#9bd12a',rider:1,paint:/Material\.001/,wb:2.1},
 car:{ic:'🚗',tr:'Binek Araç',en:'Hatchback',m:'c_kiri',L:4.3,W:1.76,cap:3,vmax:23.5,acc:8.6,steer:.72,cost:900,cam:10,col:'#b5121b',paint:/Bodymat/i,wb:2.5},
 van:{ic:'🚐',tr:'Kargo Kamyoneti',en:'Delivery Van',m:'v_shvan',L:5.4,W:2.1,cap:5,vmax:18,acc:7,steer:.62,cost:0,cam:12,col:'#f4f4f1',liv:1,paint:/bodymat/i,wb:3.2},
 drone:{ic:'🚁',tr:'Kargo Helikopteri',en:'Cargo Helicopter',proc:1,L:1.7,W:1.7,cap:1,vmax:27,acc:9,steer:.55,cost:1800,cam:14,col:'#d8382a',air:1,wb:3},
 truck:{ic:'🚚',tr:'Kamyon',en:'Box Truck',m:'v_truck',L:7.2,W:2.45,cap:9,vmax:15.5,acc:5.2,steer:.52,cost:3000,cam:15.5,col:'#f2f2ee',liv:1,paint:/Bodymat/i,wb:4.2}};
const VK=()=>VEH[ST.veh]||VEH.van;
const PAINTS=['#f4f4f1','#1c1f24','#b5121b','#1f5fd1','#f2c230','#2f8f4a','#e0701e','#7b8790','#6a2c91','#9bd12a','#0e7c86','#d94b8a'];
const ldM=u=>new Promise(res=>new THREE.GLTFLoader().load(u,g=>res(g),undefined,()=>res(null)));
function norm(sc){const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);const b=new THREE.Box3();sc.traverse(m=>{if(m.isMesh){m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);b.union(bb);m.castShadow=true;m.receiveShadow=true}});
 const c=b.getCenter(new THREE.Vector3());sc.position.set(-c.x,-b.min.y,-c.z);const w=new THREE.Group();w.add(root);w.userData.size=b.getSize(new THREE.Vector3());return w}
async function loadExtras(c){const jobs=[];
 jobs.push(useVehicle(ST.veh));
 if(!MOSQ&&CD.b.some(b=>b.m))jobs.push(ldM('models/l_mosque.json').then(g=>{if(!g)return;g.scene.traverse(m=>{if(m.isMesh){m.material.transparent=false;m.material.alphaTest=.5;m.material.depthWrite=true;m.material.emissiveIntensity=.35}});MOSQ=norm(g.scene)}));
 for(const L of (LMK[c.k]||[]))if(!MODL[L[0]])jobs.push(ldM('models/l_'+L[0]+'.json').then(g=>{if(g){const w=norm(g.scene);if(L[0]==='galata'){w.children[0].position.y=-w.userData.size.y*.07;w.userData.size.y*=.93}if(L[0]==='eiffel')w.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.set('#6e5a44');m.material.metalness=.5;m.material.roughness=.5}});MODL[L[0]]=w}}));
 await Promise.all(jobs)}
function buildDrone(){const g=van.grp,bg=van.body;bg.children.slice().forEach(o=>bg.remove(o));g.children.slice().forEach(o=>{if(o!==bg)g.remove(o)});van.wheels=[];van.fw=[];van.rider=null;van.rotors=[];van.trot=null;
 const col=new THREE.Color(ST.paint.drone||VEH.drone.col).convertSRGBToLinear();const shell=M(col,{roughness:.28,metalness:.3}),dark=M('#22262b',{roughness:.5,metalness:.3}),stripe=M('#f4f4f2',{roughness:.4}),glass=M('#13283a',{roughness:.04,metalness:.7,transparent:true,opacity:.88}),steel=M('#9aa2ab',{roughness:.35,metalness:.8});van.paintMat=shell;
 const add=(geo,m,x,y,z,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;(p||bg).add(o);return o};
 // fuselage (front = -z)
 const fus=add(new THREE.SphereGeometry(1,32,20),shell,0,1.55,-.2);fus.scale.set(1.05,1.05,2.05);
 const nose=add(new THREE.SphereGeometry(1,28,16,0,PI*2,0,PI*.55),glass,0,1.62,-1.15);nose.scale.set(.98,.92,1.25);nose.rotation.x=-PI/2.25;
 add(new THREE.BoxGeometry(2.08,.16,2.6),stripe,0,1.3,-.1).scale.set(1,1,1);
 for(const sx of [-1,1]){const win=add(new THREE.BoxGeometry(.04,.5,.75),glass,sx*1.0,1.75,.15);win.rotation.z=sx*.12}
 const boom=add(new THREE.CylinderGeometry(.16,.36,4.6,16),shell,0,1.85,3.6);boom.rotation.x=PI/2-.06;
 const fin=add(new THREE.BoxGeometry(.1,1.5,.9),shell,0,2.55,5.75);fin.rotation.x=-.35;
 add(new THREE.BoxGeometry(1.5,.07,.45),shell,0,1.95,5.2);
 add(new THREE.BoxGeometry(.12,1.35,.82),stripe,0,2.58,5.78).rotation.x=-.35;
 // engine hump + mast
 const hump=add(new THREE.SphereGeometry(.7,20,12),shell,0,2.45,.35);hump.scale.set(.9,.55,1.6);
 add(new THREE.CylinderGeometry(.09,.12,.45,12),dark,0,2.9,.15);add(new THREE.CylinderGeometry(.22,.22,.14,16),dark,0,3.12,.15);
 // skids
 for(const sx of [-1,1]){const sk=add(new THREE.CylinderGeometry(.06,.06,3.6,10),steel,sx*.95,.08,-.1);sk.rotation.x=PI/2;
  for(const z of [-1,.8]){const st=add(new THREE.CylinderGeometry(.05,.05,.95,8),steel,sx*.82,.5,z);st.rotation.z=sx*.3}
  const tip=add(new THREE.CylinderGeometry(.06,.06,.4,10),steel,sx*.95,.2,-2);tip.rotation.x=PI/2+.6}
 // main rotor
 const rot=new THREE.Group();rot.position.set(0,3.2,.15);bg.add(rot);const bm=M('#2b2f35',{roughness:.45,metalness:.35});
 for(let b=0;b<4;b++){const bl=new THREE.Mesh(new THREE.BoxGeometry(3.7,.04,.26),bm);bl.position.x=1.9;const a=new THREE.Group();a.rotation.y=b*PI/2;a.add(bl);bl.castShadow=true;rot.add(a);
  const tipc=new THREE.Mesh(new THREE.BoxGeometry(.35,.045,.27),stripe);tipc.position.x=3.6;a.add(tipc)}
 const disc=new THREE.Mesh(new THREE.CircleGeometry(3.85,40),new THREE.MeshBasicMaterial({color:'#20242a',transparent:true,opacity:.12,depthWrite:false,side:THREE.DoubleSide}));disc.rotation.x=-PI/2;disc.position.y=.02;rot.add(disc);van.rotors.push(rot);van.rdisc=disc;
 // tail rotor
 const tr=new THREE.Group();tr.position.set(.16,2.75,5.95);bg.add(tr);for(let b=0;b<2;b++){const bl=new THREE.Mesh(new THREE.BoxGeometry(.03,1.05,.13),bm);bl.rotation.x=b*PI/2;tr.add(bl)}van.trot=tr;
 // lights
 for(const [x,y,z,c] of [[-1.03,1.55,-.3,'#ff2a2a'],[1.03,1.55,-.3,'#2aff5a'],[0,2.05,6.2,'#ffffff'],[0,.55,.2,'#ff3a2a']])add(new THREE.SphereGeometry(.07,10,8),M(c,{emissive:c,emissiveIntensity:2}),x,y,z);
 // hanging cargo
 const cab=add(new THREE.CylinderGeometry(.02,.02,1.1,6),dark,0,-.35,.2);const box=add(new THREE.BoxGeometry(1.1,.8,1.1),M('#c79a5b',{roughness:.85}),0,-1.25,.2);add(new THREE.BoxGeometry(1.12,.12,.25),M('#e8d7a8'),0,-.85,.2);van.dbox=box;
 bg.scale.setScalar(1);
 van.tail=M('#000');ST.veh='drone';SND.setVehicle('drone');CAMO.dist=VEH.drone.cam*(ST.set.cam||1)}
async function useVehicle(k){const V0=VEH[k];if(V0&&V0.proc){buildDrone();return}const V=VEH[k]||VEH.van;if(!VMOD[V.m])VMOD[V.m]=await ldM('models/'+V.m+'.json');if(VMOD[V.m])swapVehicle(k)}
function swapVehicle(k){const V=VEH[k]||VEH.van,G=VMOD[V.m];if(!G)return;const g=van.grp,bg=van.body;const sv=[g.position.clone(),g.rotation.clone(),bg.rotation.clone(),bg.position.clone()];g.position.set(0,0,0);g.rotation.set(0,0,0);bg.rotation.set(0,0,0);bg.position.set(0,0,0);g.updateMatrixWorld(true);bg.children.slice().forEach(o=>bg.remove(o));g.children.slice().forEach(o=>{if(o!==bg)g.remove(o)});van.wheels=[];van.fw=[];van.rider=null;
 const sc=G.scene.clone(true);const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());if(sz.x>sz.z){sc.rotation.y=PI/2;root.updateMatrixWorld(true)}
 let hz=0,hn=0;sc.traverse(m=>{if(m.isMesh&&/Headlights_UCB|Headlight_Glass|FrontLight/.test(m.name+'|'+(m.material&&m.material.name))){hz+=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).z;hn++}});if(hn&&hz/hn>0){sc.rotation.y+=PI;root.updateMatrixWorld(true)}
 b=new THREE.Box3().setFromObject(root);sz=b.getSize(new THREE.Vector3());root.scale.setScalar(V.L/sz.z);root.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);bg.add(root);root.updateMatrixWorld(true);
 const col=ST.paint[k]||V.col;const wheels=[];van.tail=new THREE.MeshStandardMaterial();sc.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;const nm=m.name+'|'+(m.material&&m.material.name||'');if(/Badges|Numberplate/.test(nm)){m.visible=false;return}
  if(V.paint.test(nm)){m.material=m.material.clone();m.material.map=null;m.material.color.set(col).convertSRGBToLinear();m.material.roughness=.28;m.material.metalness=.25;van.paintMat=m.material}
  if(/Brakelights|RedLight/.test(nm)){m.material=m.material.clone();m.material.emissive=new THREE.Color('#ff1a1a');m.material.emissiveIntensity=.3;van.tail=m.material}
  if(/Headlights_UCB_Lights_and_Glass_0|FrontLight/.test(nm)){m.material=m.material.clone();m.material.emissive=new THREE.Color('#fff3c4');m.material.emissiveIntensity=.8}
  if(/RB1c_Tire|WheelStock|Wheel_/.test(nm))wheels.push(m)});
 bg.updateMatrixWorld(true);for(const m of wheels){const ctr=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3());bg.worldToLocal(ctr);const pv=new THREE.Group();pv.position.copy(ctr);const sp=new THREE.Group();pv.add(sp);bg.add(pv);bg.updateMatrixWorld(true);sp.attach(m);van.wheels.push(sp);if(ctr.z<0)van.fw.push(pv)}
 if(V.liv){b=new THREE.Box3();sc.traverse(m=>{if(m.isMesh&&V.paint.test(m.name+'|'+m.material.name)&&/Body/.test(m.name))b.union(new THREE.Box3().setFromObject(m))});if(b.isEmpty())b.setFromObject(bg);bg.worldToLocal(b.min);bg.worldToLocal(b.max);const W=b.max.x-b.min.x,H=b.max.y-b.min.y,Lz=b.max.z-b.min.z;
  const side=new THREE.MeshStandardMaterial({map:LIV.tex,roughness:.35,polygonOffset:true,polygonOffsetFactor:-2});const big=k==='truck';for(const sx of [-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(Lz*(big?.6:.4),H*(big?.42:.3)),side);d.position.set(sx*(W/2+.015),b.min.y+H*(big?.6:.58),b.min.z+Lz*(big?.68:.62));d.rotation.y=sx*PI/2;bg.add(d)}}
 if(V.rider&&PRIG.m.length){const R=mkRig(false);if(R){R.h.position.set(0,-.2,.12);R.h.rotation.y=PI;bg.add(R.h);const B=R.bones;rotW(B.UpperLegL,R.sc,-1.35,.08);rotW(B.UpperLegR,R.sc,-1.35,-.08);rotW(B.LowerLegL,R.sc,1.25,0);rotW(B.LowerLegR,R.sc,1.25,0);rotW(B.UpperArmL,R.sc,-.8,-.9);rotW(B.UpperArmR,R.sc,-.8,.9);rotW(B.LowerArmL,R.sc,-.5,0);rotW(B.LowerArmR,R.sc,-.5,0);bg.updateMatrixWorld(true);
   const hm=new THREE.Mesh(new THREE.SphereGeometry(.14,16,10,0,PI*2,0,PI*.6),M(new THREE.Color(ST.paint.scooter||'#e0701e').convertSRGBToLinear(),{roughness:.25,metalness:.3}));if(B.Head){const p=new THREE.Vector3();B.Head.getWorldPosition(p);bg.worldToLocal(p);hm.position.copy(p).add(new THREE.Vector3(0,.06,0))}bg.add(hm);van.rider=R}}
 g.position.copy(sv[0]);g.rotation.copy(sv[1]);bg.rotation.copy(sv[2]);bg.position.copy(sv[3]);g.updateMatrixWorld(true);ST.veh=k;SND.setVehicle(k);CAMO.dist=V.cam*(ST.set.cam||1)}
const _qa=new THREE.Quaternion(),_qp=new THREE.Quaternion(),_qi=new THREE.Quaternion(),_qx=new THREE.Quaternion(),_qz=new THREE.Quaternion(),AXX=new THREE.Vector3(1,0,0),AXZ=new THREE.Vector3(0,0,1);
function scQ(n,sc,q){q.identity();while(n&&n!==sc){q.premultiply(n.quaternion);n=n.parent}return q}
function rotW(b,sc,ax,az){if(!b)return;scQ(b.parent,sc,_qp);_qi.copy(_qp).invert();_qx.setFromAxisAngle(AXX,ax||0);_qz.setFromAxisAngle(AXZ,az||0);_qa.copy(_qx).multiply(_qz);b.quaternion.copy(_qi).multiply(_qa).multiply(_qp).multiply(b.userData.r0)}
function mkRig(female){const set=female&&PRIG.w.length?PRIG.w:PRIG.m;if(!set.length)return null;const src=set[(Math.random()*set.length)|0];const sc=THREE.SkeletonUtils.clone(src);const k=src.userData.k;const h=new THREE.Group();h.add(sc);sc.scale.setScalar(k);sc.position.y=src.userData.y0*k;
 const bones={};sc.traverse(n=>{if(n.isBone){bones[n.name]=n;n.userData.r0=n.quaternion.clone()}if(n.isMesh){n.castShadow=true;n.frustumCulled=false;const tint=n.material&&!/skin|eye|hair|brow/i.test(n.material.name||'')&&/body/i.test(n.name+(n.parent?n.parent.name:''));if(tint){n.material=n.material.clone();n.material.color.set(SHIRTS[(Math.random()*SHIRTS.length)|0])}}});
 return {h,sc,bones}}
function poseWalk(R,ph,walk){const s=walk?Math.sin(ph):0,b=R.bones;rotW(b.UpperLegL,R.sc,-s*.5,0);rotW(b.UpperLegR,R.sc,s*.5,0);rotW(b.LowerLegL,R.sc,Math.max(0,s)*.6,0);rotW(b.LowerLegR,R.sc,Math.max(0,-s)*.6,0);rotW(b.UpperArmL,R.sc,s*.4,-1.32);rotW(b.UpperArmR,R.sc,-s*.4,1.32);rotW(b.LowerArmL,R.sc,-.2,0);rotW(b.LowerArmR,R.sc,-.2,0)}
let RIGPOOL=[];
// ---------- minimap ----------
const mmC=document.createElement('canvas');mmC.width=mmC.height=1024;
function buildMinimap(){const g=mmC.getContext('2d');const s=1024/(CD.r*2+120),o=512;g.fillStyle='#8f8c86';g.fillRect(0,0,1024,1024);
 g.fillStyle='#6b9a55';for(const p of CD.g){g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](o+p[i]*s,o+p[i+1]*s);g.fill()}
 g.fillStyle='#d4cec2';for(const p of CD.b){g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](o+p[i]*s,o+p[i+1]*s);g.fill()}
 g.strokeStyle='#2e3238';g.lineCap='round';g.lineJoin='round';for(const r of drive){g.lineWidth=Math.max(3,r.w*s);g.beginPath();for(let i=0;i<r.p.length;i+=2)g[i?'lineTo':'moveTo'](o+r.p[i]*s,o+r.p[i+1]*s);g.stroke()}
 mmC.userData={s,o}}
const mm=$('mm'),mg=mm.getContext('2d');
function drawMinimap(){const {s,o}=mmC.userData;const W=mm.width,zoom=2.2;mg.save();mg.fillStyle='#223';mg.fillRect(0,0,W,W);mg.translate(W/2,W/2);mg.rotate(van.yaw);mg.scale(zoom,zoom);mg.translate(-(o+van.x*s),-(o+van.z*s));mg.drawImage(mmC,0,0);
 const dot=(x,z,c,r)=>{mg.fillStyle=c;mg.beginPath();mg.arc(o+x*s,o+z*s,r,0,7);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=1.2;mg.stroke()};
 dot(depot.x,depot.z,'#3aa0ff',5);for(const b of busStops)dot(b.x,b.z,'#1f6fd1',2.2);for(const t of job.targets)if(!t.done)dot(t.x,t.z,t===job.cur?'#ffb21a':'#ff7a1a',t===job.cur?6:4);for(const c of traffic)dot(c.x,c.z,'#ddd',2);
 mg.restore();mg.fillStyle='#ffb21a';mg.beginPath();mg.moveTo(W/2,W/2-12);mg.lineTo(W/2+8,W/2+8);mg.lineTo(W/2,W/2+3);mg.lineTo(W/2-8,W/2+8);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=2;mg.stroke()}
// ---------- van livery (player's company name) ----------
const LIV=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;return{c,tex}})();
function drawLivery(){const name=(ST.company||'PARCEL RUSH').toLocaleUpperCase(TR?'tr-TR':'en-US');const q=LIV.c.getContext('2d'),w=1024,h=512;q.clearRect(0,0,w,h);q.fillStyle='#f5f5f2';q.fillRect(0,0,w,h);
 q.fillStyle='#ffb21a';q.fillRect(0,h*.62,w,h*.16);q.fillStyle='#13202d';q.fillRect(0,h*.78,w,h*.035);
 let fs=150;q.font='800 '+fs+'px Barlow,Arial';while(q.measureText(name).width>w-120&&fs>50){fs-=4;q.font='800 '+fs+'px Barlow,Arial'}
 const parts=name.split(' ');q.textBaseline='alphabetic';let x=60;const y=215+(150-fs)*.35;
 if(parts.length>1){const last=parts.pop(),first=parts.join(' ')+' ';q.fillStyle='#13202d';q.fillText(first,x,y);x+=q.measureText(first).width;q.fillStyle='#e8960a';q.fillText(last,x,y)}else{q.fillStyle='#13202d';q.fillText(name,x,y)}
 q.fillStyle='#13202d';q.font='600 52px Barlow,Arial';q.fillText(TR?'hızlı şehir içi teslimat · 📦':'fast city delivery · 📦',64,296);LIV.tex.needsUpdate=true;
 if(depotMk)depotMk.userData.label('🏢 '+name)}
// ---------- van ----------
const van={x:0,z:0,yaw:0,v:0,steer:0,grp:null,wheels:[]};let depot=null;
function makeVan(){const g=new THREE.Group();const bg=new THREE.Group();g.add(bg);van.body=bg;
 const body=M('#f5f5f2',{roughness:.28,metalness:.15}),dark=M('#1b1e22',{roughness:.7}),chrome=M('#d7dadd',{metalness:.9,roughness:.2}),glass=new THREE.MeshPhysicalMaterial({color:'#15202a',roughness:.04,metalness:.3,clearcoat:1});
 const add=(geo,m,x,y,z,par)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;(par||bg).add(o);return o};
 const rr=(w,h,r)=>{const sh=new THREE.Shape();sh.moveTo(-w/2+r,0);sh.lineTo(w/2-r,0);sh.quadraticCurveTo(w/2,0,w/2,r);sh.lineTo(w/2,h-r);sh.quadraticCurveTo(w/2,h,w/2-r,h);sh.lineTo(-w/2+r,h);sh.quadraticCurveTo(-w/2,h,-w/2,h-r);sh.lineTo(-w/2,r);sh.quadraticCurveTo(-w/2,0,-w/2+r,0);return sh};
 const cg=new THREE.ExtrudeGeometry(rr(3.4,2.05,.2),{depth:2.0,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:6});cg.rotateY(PI/2);cg.translate(-1.0,0,0);
 add(cg,body,0,.43,.55);
 const side=new THREE.MeshStandardMaterial({map:LIV.tex,roughness:.35});for(const sx of [-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(3.25,1.62),side);d.position.set(sx*1.04,1.45,.55);d.rotation.y=sx*PI/2;bg.add(d)}
 const back=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),new THREE.MeshStandardMaterial({map:LIV.tex,roughness:.35}));back.position.set(0,1.46,2.29);bg.add(back);
 add(new THREE.BoxGeometry(.03,1.85,.02),dark,0,1.46,2.3);
 const cab=new THREE.Shape();[[1.12,.45],[3.2,.45],[3.27,.92],[3.12,1.24],[2.62,1.34],[1.95,2.27],[1.12,2.32]].forEach(([x,y],i)=>i?cab.lineTo(x,y):cab.moveTo(x,y));
 const kg=new THREE.ExtrudeGeometry(cab,{depth:1.94,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:3,curveSegments:4});kg.rotateY(PI/2);kg.translate(-.97,0,0);add(kg,body,0,0,0);
 const th=Math.atan2(.67,.93),ws=new THREE.Mesh(new THREE.PlaneGeometry(1.78,1.06),glass);ws.rotation.set(th,PI,0);ws.position.set(0,1.80,-2.29).addScaledVector(new THREE.Vector3(0,Math.sin(th),-Math.cos(th)),.08);bg.add(ws);
 for(const sx of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(.78,.62),glass);w.position.set(sx*1.045,1.86,-1.58);w.rotation.y=sx*PI/2;bg.add(w);
  add(new THREE.BoxGeometry(.26,.05,.05),dark,sx*1.14,1.55,-2.3);const mr=add(new THREE.BoxGeometry(.07,.3,.2),dark,sx*1.29,1.6,-2.3);add(new THREE.BoxGeometry(.01,.24,.15),chrome,sx*1.33,1.6,-2.3);
  add(new THREE.BoxGeometry(.06,.05,.22),chrome,sx*1.07,1.25,-1.5);
  add(new THREE.BoxGeometry(.05,.12,5.4),dark,sx*1.06,.78,-.38);
  for(const wz of [-2.2,1.5])add(new THREE.BoxGeometry(.1,.16,1.15),dark,sx*1.04,.95,wz);
  add(new THREE.BoxGeometry(.3,.35,.03),dark,sx*.92,.4,2.05)}
 add(new THREE.BoxGeometry(1.3,.36,.06),dark,0,.76,-3.3);for(const y of [.66,.76,.86])add(new THREE.BoxGeometry(1.26,.025,.02),chrome,0,y,-3.34);
 add(new THREE.BoxGeometry(2.12,.32,.34),dark,0,.45,-3.24);add(new THREE.BoxGeometry(2.1,.3,.3),dark,0,.48,2.32);
 add(new THREE.BoxGeometry(.52,.12,.02),M('#ffffff',{roughness:.5}),0,.47,-3.42);add(new THREE.BoxGeometry(.52,.12,.02),M('#ffffff',{roughness:.5}),0,.75,2.48);
 const hl=M('#fffbe8',{emissive:'#fff3c4',emissiveIntensity:1.1,roughness:.1});for(const sx of [-1,1]){add(new THREE.BoxGeometry(.44,.2,.1),hl,sx*.74,1.0,-3.3);add(new THREE.BoxGeometry(.14,.09,.08),M('#ffb000',{emissive:'#ff9a00',emissiveIntensity:.6}),sx*.99,1.0,-3.27)}
 van.tail=M('#7a0b10',{emissive:'#ff1a1a',emissiveIntensity:.3});for(const sx of [-1,1])add(new THREE.BoxGeometry(.18,.55,.05),van.tail,sx*.92,1.0,2.31);
 const tg=new THREE.CylinderGeometry(.42,.42,.3,22);tg.rotateZ(PI/2);const tm=M('#141414',{roughness:.9}),rimG=new THREE.CylinderGeometry(.25,.25,.32,14);rimG.rotateZ(PI/2);const rm=M('#c9ccd0',{metalness:.7,roughness:.25}),hubG=new THREE.CylinderGeometry(.08,.08,.34,8);hubG.rotateZ(PI/2);
 van.wheels=[];van.fw=[];for(const [x,z] of [[-.92,-2.2],[.92,-2.2],[-.92,1.5],[.92,1.5]]){const p=new THREE.Group();p.position.set(x,.42,z);const w=new THREE.Group();w.add(new THREE.Mesh(tg,tm));w.add(new THREE.Mesh(rimG,rm));w.add(new THREE.Mesh(hubG,dark));w.children[0].castShadow=true;p.add(w);g.add(p);van.wheels.push(w);if(z<0)van.fw.push(p)}
 van.grp=g;S.add(g)}
makeVan();drawLivery();
// ---------- traffic & buses ----------
function mergeByMat(w){try{const groups=new Map(),keep=[];w.traverse(m=>{if(!m.isMesh||!m.visible)return;if(Array.isArray(m.material)||m.isSkinnedMesh){keep.push(m);return}const k=m.material.uuid;if(!groups.has(k))groups.set(k,{mat:m.material,list:[]});groups.get(k).list.push(m)});
 const out=new THREE.Group();for(const {mat,list} of groups.values()){const P=[],N=[],U=[],C=[];const hasC=!!mat.vertexColors;for(const m of list){let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);if(!g.attributes.normal)g.computeVertexNormals();const pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv;for(let i=0;i<pa.count;i++){P.push(pa.getX(i),pa.getY(i),pa.getZ(i));N.push(na.getX(i),na.getY(i),na.getZ(i));U.push(ua?ua.getX(i):0,ua?ua.getY(i):0);if(hasC){const ca=g.attributes.color;C.push(ca?ca.getX(i):1,ca?ca.getY(i):1,ca?ca.getZ(i):1)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));if(hasC)g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeBoundingSphere();const me=new THREE.Mesh(g,mat);me.castShadow=true;me.receiveShadow=true;out.add(me)}
 for(const m of keep){const c=m.clone();c.applyMatrix4(m.matrixWorld);out.add(c)}return out}catch(e){return w}}
let traffic=[],ADJ=new Map(),CID=0;const CARS={};const carNames=['fairheaven','kiri','lasley','negotiator'];
const L=new THREE.GLTFLoader();let carsReady=Promise.all(carNames.map(n=>new Promise(res=>L.load('models/c_'+n+'.json',gl=>{const sc=gl.scene;const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());if(sz.x>sz.z)sc.rotation.y=PI/2;root.updateMatrixWorld(true);
  let hz=0,hn=0;sc.traverse(m=>{if(m.isMesh){m.castShadow=true;if(/Badges|Numberplate/.test(m.name+(m.material&&m.material.name)))m.visible=false;if(/Headlights_UCB_Lights_and_Glass_0/.test(m.name)){hz+=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).z;hn++}}});if(hn&&hz/hn>0){sc.rotation.y+=PI;root.updateMatrixWorld(true)}
  b=new THREE.Box3().setFromObject(root);sz=b.getSize(new THREE.Vector3());root.scale.setScalar(4.3/sz.z);root.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);
  const w=new THREE.Group();w.add(root);w.updateMatrixWorld(true);CARS[n]=mergeByMat(w);res()},undefined,()=>res()))));
const PAINT=['#b5121b','#1f5fd1','#e8e8e8','#222428','#2f8f4a','#e08a1e','#7b8790','#6a2c91','#f2d230'];
function makeBus(col){const g=new THREE.Group();const winT=ctex(512,128,(q,w,h)=>{q.fillStyle=col;q.fillRect(0,0,w,h);q.fillStyle='#1d2a35';for(let x=10;x<w-10;x+=62)q.fillRect(x,14,54,60);q.fillStyle='rgba(255,255,255,.85)';q.fillRect(0,92,w,10)});
 const bm=M(col,{roughness:.4}),wm=new THREE.MeshStandardMaterial({map:winT,roughness:.35});const b=new THREE.Mesh(new THREE.BoxGeometry(2.5,2.9,11),[wm,wm,bm,bm,bm,bm]);b.position.y=1.75;b.castShadow=true;g.add(b);
 const ws=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.4),new THREE.MeshPhysicalMaterial({color:'#18232d',roughness:.05}));ws.position.set(0,2.2,-5.51);ws.rotation.y=PI;g.add(ws);
 const tg=new THREE.CylinderGeometry(.5,.5,.35,16);tg.rotateZ(PI/2);const tm=M('#141414');for(const [x,z] of [[-1.15,-3.6],[1.15,-3.6],[-1.15,3.4],[1.15,3.4]]){const w=new THREE.Mesh(tg,tm);w.position.set(x,.5,z);g.add(w)}
 const sign=ctex(256,64,(q,w,h)=>{q.fillStyle='#111';q.fillRect(0,0,w,h);q.fillStyle='#ffb000';q.font='700 36px Barlow,Arial';q.fillText(String(10+(Math.random()*80|0))+'  CENTER',14,46)});const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.4),new THREE.MeshBasicMaterial({map:sign}));sg.position.set(0,3.05,-5.52);sg.rotation.y=PI;g.add(sg);return g}
function spawnTraffic(){for(const c of traffic)S.remove(c.obj);traffic=[];carsReady.then(()=>{const rs=drive.filter(r=>r.w>=7&&r.p.length>=4);if(!rs.length)return;
 ADJ=new Map();for(const r of rs){const n=r.p.length/2;for(let i=0;i<n;i++){const k=Math.round(r.p[i*2]/2)+','+Math.round(r.p[i*2+1]/2);if(!ADJ.has(k))ADJ.set(k,[]);ADJ.get(k).push([r,i])}}
 for(let i=0;i<26;i++){const r=rs[(rnd()*rs.length)|0];const n=carNames[i%4];if(!CARS[n])continue;const o=CARS[n].clone(true);const col=PAINT[(rnd()*PAINT.length)|0];
  o.traverse(m=>{if(m.isMesh&&/Bodymat/.test(m.material.name)){m.material=m.material.clone();m.material.map=null;m.material.color.set(col).convertSRGBToLinear()}});S.add(o);
  traffic.push({obj:o,r,seg:(rnd()*(r.p.length/2-1))|0,t:rnd(),dir:r.o?1:rnd()<.5?1:-1,sp:7+rnd()*4,x:0,z:0,yaw:0,wait:0,len:4.3})}
 const wide=drive.filter(r=>r.w>=10&&r.p.length>=4&&r.c!=='service');for(let i=0;i<22&&wide.length;i++){const r=wide[(rnd()*wide.length)|0];const n=carNames[(i+1)%4];if(!CARS[n])continue;const si=(rnd()*(r.p.length/2-1))|0,t=.2+rnd()*.6;const x0=r.p[si*2],z0=r.p[si*2+1],x1=r.p[si*2+2],z1=r.p[si*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<14)continue;
  const ux=(x1-x0)/L,uz=(z1-z0)/L,sd=rnd()<.5?1:-1,off=r.w/2-1.15;const x=lerp(x0,x1,t)-uz*off*sd,z=lerp(z0,z1,t)+ux*off*sd;if(Math.hypot(x,z)>CD.r||hitBuilding(x,z)>=0||traffic.some(c=>c.parked&&Math.hypot(c.x-x,c.z-z)<7))continue;
  const o=CARS[n].clone(true);const col=PAINT[(rnd()*PAINT.length)|0];o.traverse(m=>{if(m.isMesh&&/Bodymat/.test(m.material.name)){m.material=m.material.clone();m.material.map=null;m.material.color.set(col).convertSRGBToLinear()}});const yaw=r.o?Math.atan2(-ux,-uz):Math.atan2(-ux*sd,-uz*sd);o.position.set(x,0,z);o.rotation.y=yaw;S.add(o);traffic.push({obj:o,parked:1,x,z,yaw,len:4.3,r})}
 const big=drive.filter(r=>r.w>=9&&r.p.length>=4);const bcol=city.tr?['#1f7a8c','#d33f49','#2a6fdb']:['#d32f2f','#1565c0','#2e7d32'];
 for(let i=0;i<Math.min(4,big.length);i++){const r=big[(rnd()*big.length)|0];const o=makeBus(bcol[i%bcol.length]);S.add(o);traffic.push({obj:o,r,seg:(rnd()*(r.p.length/2-1))|0,t:rnd(),dir:r.o?1:rnd()<.5?1:-1,sp:6.5,x:0,z:0,yaw:0,wait:0,bus:1,len:11,lastStop:null})}})}
function nextRoad(c,vi){const p=c.r.p;const k=Math.round(p[vi*2]/2)+','+Math.round(p[vi*2+1]/2);const L=(ADJ.get(k)||[]).filter(([r,i])=>r!==c.r&&(!r.o||i<r.p.length/2-1));if(!L.length)return false;const [r,i]=L[(Math.random()*L.length)|0];const n=r.p.length/2;
 let dir=r.o?1:i===0?1:i===n-1?-1:(Math.random()<.5?1:-1);c.r=r;c.dir=dir;if(dir>0){c.seg=Math.min(i,n-2);c.t=0}else{c.seg=Math.max(0,i-1);c.t=1}return true}
function respawnCar(c){const rs=drive.filter(r=>r.w>=7&&r.p.length>=4&&r.c!=='service'&&(!c.bus||r.w>=9));for(let k=0;k<20;k++){const r=rs[(Math.random()*rs.length)|0];const sg=(Math.random()*(r.p.length/2-1))|0,x=r.p[sg*2],z=r.p[sg*2+1];if(Math.hypot(x-van.x,z-van.z)<60)continue;c.r=r;c.seg=sg;c.t=0;c.dir=r.o?1:Math.random()<.5?1:-1;if(c.dir<0)c.t=1;c.yaw=Math.atan2(-(r.p[sg*2+2]-x)*c.dir,-(r.p[sg*2+3]-z)*c.dir);return}c.dir=1;c.t=0;c.seg=0}
function tickTraffic(dt,now){signalMats.forEach((ms,gp)=>{const st=sigState(gp,now);ms.forEach((m,i)=>m.emissiveIntensity=(i===2-st)?2.4:0)});
 const bump=(c)=>{const V=VK();if(V.air)return;const rx=van.x-c.x,rz=van.z-c.z;if(!(rx*rx+rz*rz<100)||!isFinite(c.yaw))return;const fx=-Math.sin(c.yaw),fz=-Math.cos(c.yaw),lon=rx*fx+rz*fz,lat=rx*-fz+rz*fx;const dy=van.yaw-c.yaw,ca=Math.abs(Math.cos(dy)),sa=Math.abs(Math.sin(dy));const hl=c.len/2+ca*V.L/2+sa*V.W/2-.15,hw=(c.bus?1.25:.92)+sa*V.L/2+ca*V.W/2-.1;const pl=hl-Math.abs(lon),pw=hw-Math.abs(lat);if(pl<=0||pw<=0)return;if(pl<pw){const k=Math.sign(lon)*pl;van.x+=fx*k;van.z+=fz*k}else{const k=Math.sign(lat)*pw;van.x+=-fz*k;van.z+=fx*k}if(Math.abs(van.v)>4&&now-(c._hit||0)>1.2){c._hit=now;SND.hit();van.v*=-.25;job.bumps++;job.time=Math.max(0,job.time-2);toast(T('Careful! −2s ⏱'))}else if(Math.abs(van.v)>4)van.v*=.5};
 for(const c of traffic){if(c.parked){bump(c);continue}if(c.id==null)c.id=CID++;if(!isFinite(c.x)||!isFinite(c.z)||!isFinite(c.yaw)||!c.r.p[c.seg*2+3]&&c.r.p[c.seg*2+3]!==0){respawnCar(c);c.x=c.r.p[c.seg*2];c.z=c.r.p[c.seg*2+1];if(!isFinite(c.yaw))c.yaw=0}const p=c.r.p,n=p.length/2;let sp=c.sp;
  const fx=Math.sin(c.yaw),fz=Math.cos(c.yaw),dx=van.x-c.x,dz=van.z-c.z,ahead=dx*-fx+dz*-fz,lat=Math.abs(dx*fz-dz*fx),gap=c.len/2+4;if(ahead>0&&ahead<gap+8&&lat<3)sp=Math.max(0,(ahead-gap)*1.5);
  for(const sg of SIGS){if(sg.r!==c.r)continue;const sx=sg.x-c.x,sz=sg.z-c.z,a=sx*-fx+sz*-fz;if(a<2||a>13)continue;const ss=sigState(sg.gp,now);if(ss===2||(ss===1&&a>6))sp=Math.min(sp,Math.max(0,(a-4)*1.3))}
  let block=0;for(const o of traffic){if(o===c||o.parked)continue;const ox=o.x-c.x,oz=o.z-c.z;if(Math.abs(ox)>20||Math.abs(oz)>20)continue;const a=ox*-fx+oz*-fz,l=Math.abs(ox*fz-oz*fx),dd=Math.hypot(ox,oz),rr=(c.len+o.len)/2;
   if(a>0&&a<rr+6&&l<2.4){sp=Math.min(sp,Math.max(0,(a-rr-1)*1.2));block=1}
   else if(dd<rr*.9+1&&(a>.3||(Math.abs(a)<=.3&&c.id>o.id))){sp=0;block=1}}
  for(const q of peds){const qx=q.x-c.x,qz=q.z-c.z;if(Math.abs(qx)>9||Math.abs(qz)>9)continue;const a=qx*-fx+qz*-fz;if(a>0&&a<c.len/2+4&&Math.abs(qx*fz-qz*fx)<1.6){sp=0;block=1}}
  c.stuck=sp<.2&&block?(c.stuck||0)+dt:0;if(c.stuck>7&&Math.hypot(van.x-c.x,van.z-c.z)>45){const rs=drive.filter(r=>r.w>=7&&r.p.length>=4&&r.c!=='service');const r=rs[(Math.random()*rs.length)|0];c.r=r;c.seg=(Math.random()*(r.p.length/2-1))|0;c.t=Math.random();c.dir=r.o?1:c.dir;c.stuck=0;continue}
  if(c.bus){for(const b of busStops){if(b===c.lastStop)continue;if(Math.hypot(b.x-c.x,b.z-c.z)<7){c.lastStop=b;c.wait=4}}}
  if(c.wait>0){c.wait-=dt;sp=0}
  let i=c.seg,x0=p[i*2],z0=p[i*2+1],x1=p[i*2+2],z1=p[i*2+3];const Ls=Math.hypot(x1-x0,z1-z0)||1;c.t+=c.dir*sp*dt/Ls;
  if(c.t>1){if(c.seg<n-2){c.seg++;c.t=0}else if(!nextRoad(c,n-1)){if(c.r.o){respawnCar(c);continue}c.dir=-1;c.t=1;c.wait=.5}}else if(c.t<0){if(c.seg>0){c.seg--;c.t=1}else if(!nextRoad(c,0)){if(c.r.o){respawnCar(c);continue}c.dir=1;c.t=0;c.wait=.5}}
  i=c.seg;x0=p[i*2];z0=p[i*2+1];x1=p[i*2+2];z1=p[i*2+3];const L2=Math.hypot(x1-x0,z1-z0)||1;const nx=-(z1-z0)/L2,nz=(x1-x0)/L2,off=c.r.o?0:c.dir*Math.min(c.r.w/4,2.4);
  c.x=lerp(x0,x1,c.t)+nx*off;c.z=lerp(z0,z1,c.t)+nz*off;const ty=Math.atan2(-(x1-x0)*c.dir,-(z1-z0)*c.dir);let d=ty-c.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));c.yaw+=d*Math.min(1,dt*5);c.obj.position.set(c.x,0,c.z);c.obj.rotation.y=c.yaw;
  bump(c)}}
// ---------- markers ----------
const beamMat=new THREE.MeshBasicMaterial({color:'#ffb21a',transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
const ringMat=new THREE.MeshBasicMaterial({color:'#ffb21a',transparent:true,opacity:.8,depthWrite:false});
function marker(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,40,24,1,true),beamMat.clone());b.material.color.set(col);b.position.y=20;g.add(b);const r=new THREE.Mesh(new THREE.RingGeometry(3.6,4.4,32),ringMat.clone());r.material.color.set(col);r.rotation.x=-PI/2;r.position.y=.12;g.add(r);
 const box=new THREE.Mesh(new THREE.BoxGeometry(1.1,.8,1.1),M('#c79a5b',{roughness:.8}));box.position.y=3;g.add(box);g.userData.box=box;
 const lc=document.createElement('canvas');lc.width=512;lc.height=96;const lt=new THREE.CanvasTexture(lc);lt.encoding=THREE.sRGBEncoding;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:lt,depthTest:false,transparent:true}));sp.scale.set(16,3,1);sp.position.y=8;sp.renderOrder=5;g.add(sp);
 g.userData.label=(txt)=>{const q=lc.getContext('2d');q.clearRect(0,0,512,96);if(!txt){sp.visible=false;return}sp.visible=true;q.font='700 40px Barlow,Arial';const tt=txt.length>22?txt.slice(0,21)+'…':txt;const w=Math.min(500,q.measureText(tt).width+40);q.fillStyle='rgba(12,22,34,.85)';q.fillRect(256-w/2,12,w,68);q.fillStyle='#fff';q.textAlign='center';q.fillText(tt,256,60);lt.needsUpdate=true};
 S.add(g);return g}
let mk=null;var depotMk=null;function placeMarkers(){if(mk)S.remove(mk);if(depotMk)S.remove(depotMk);mk=marker('#ffb21a');mk.visible=false;depotMk=marker('#3aa0ff');depotMk.position.set(depot.x,0,depot.z);depotMk.userData.box.visible=false;depotMk.userData.label('🏢 '+(ST.company?ST.company.toLocaleUpperCase(TR?'tr-TR':'en-US'):(TR?'DEPO':'DEPOT')))}
// ---------- jobs ----------
const job={state:'idle',targets:[],cur:null,time:0,earned:0,trip:0,bumps:0,legT:0,legEst:30,expT:0,streak:0,bestStreak:0,stars:[],xp:0};let redCD=0;
function capOf(){const V=VK();return V.cap+ST.up.cap*(V.cap>=5?2:1)}
function newTrip(){const n=capOf();const pool=stops.filter(s=>Math.hypot(s.x-van.x,s.z-van.z)>60);job.targets=[];const named=pool.filter(s=>s.poi);
 for(let i=0;i<n&&pool.length;i++){const src=named.length&&Math.random()<.6?named:pool;const s=src[(Math.random()*src.length)|0];pool.splice(pool.indexOf(s),1);const ni=named.indexOf(s);if(ni>=0)named.splice(ni,1);job.targets.push(Object.assign({done:false},s))}
 let px=van.x,pz=van.z,tot=0;const ord=[];const left=job.targets.slice();while(left.length){left.sort((a,b)=>Math.hypot(a.x-px,a.z-pz)-Math.hypot(b.x-px,b.z-pz));const t=left.shift();tot+=Math.hypot(t.x-px,t.z-pz);px=t.x;pz=t.z;ord.push(t)}job.targets=ord;
 job.targets.forEach(t=>{t.fr=Math.random()<.3});if(n>=2){const e=job.targets[1+(Math.random()*(n-1)|0)];e.exp=true;e.fr=false}
 job.time=Math.round(25+tot/8.5*1.35+n*6);job.trip++;job.e0=job.earned;job.x2=false;job.state='deliver';job.cur=job.targets[0];job.stars=[];job.xp=0;startLeg();showTarget();$('hBox').textContent='📦 '+n;SND.load();toast('📦 '+n+' '+T('parcels loaded — go!'))}
function startLeg(){const t=job.cur;if(!t)return;job.bumps=0;job.legT=0;job.legEst=Math.hypot(t.x-van.x,t.z-van.z)/8.5*1.35+8;job.expT=t.exp?Math.round(job.legEst*1.15):0;const m=t.exp?'⚡ '+T('Express')+': '+job.expT+'s':t.fr?'🥚 '+T('Fragile parcel — drive gently!'):'';if(m)setTimeout(()=>toast(m),job.stars.length?1900:2600)}
function showTarget(){if(!job.cur){mk.visible=false;return}mk.visible=true;mk.position.set(job.cur.x,0,job.cur.z);mk.userData.label((job.cur.exp?'⚡ ':job.cur.fr?'🥚 ':'')+(job.cur.name||''));mk.children[0].material.color.set(job.cur.exp?'#ff4fd8':job.cur.fr?'#7ad7ff':'#ffb21a')}
function deliver(){const t=job.cur;t.done=true;const st=job.legT<=job.legEst&&job.bumps===0?3:job.legT<=job.legEst*1.5&&job.bumps<=1?2:1;job.stars.push(st);
 job.streak=st===3?job.streak+1:0;job.bestStreak=Math.max(job.bestStreak,job.streak);const lv0=LVL(ST.xp);
 let mult=[0,.8,1,1.3][st]*(1+.1*Math.min(job.streak,5))*(1+.05*(lv0-1));let msg='';
 if(t.fr&&job.bumps>0){mult*=.5;msg=' · 🥚 '+T('Fragile parcel damaged! −50%')}if(t.exp&&job.expT>0){mult*=1.5;msg=' · '+T('Express bonus ⚡ x1.5')}
 const bonus=Math.round((40+job.time*.8+ST.up.cap*5)*mult);const xp=10*st+(t.exp&&job.expT>0?10:0);ST.xp+=xp;job.xp+=xp;
 ST.coins+=bonus;ST.deliv++;job.earned+=bonus;save();SND.coin();toast('⭐'.repeat(st)+' '+T('Delivered!')+' +'+bonus+' 🪙'+msg);throwBox(t);
 if(LVL(ST.xp)>lv0)setTimeout(()=>{SND.load();toast('🎉 '+T('Level up!')+' '+T('Level')+' '+LVL(ST.xp))},1800);
 const nx=job.targets.find(x=>!x.done);if(nx){job.cur=nx;job.time+=12;startLeg();showTarget()}else{job.cur=null;job.state='return';mk.visible=false;toast(T('All delivered! Back to the depot 🏁'))}$('hBox').textContent='📦 '+job.targets.filter(t=>!t.done).length;updHud()}
function throwBox(t){const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.7),M('#c79a5b',{roughness:.8}));const y0=(van.alt||0)+2;b.position.set(van.x,y0,van.z);S.add(b);const sx=van.x,sz=van.z,tx=t.bx,tz=t.bz;let k=0;const iv=setInterval(()=>{k+=.05;b.position.x=lerp(sx,tx,k);b.position.z=lerp(sz,tz,k);b.position.y=y0+Math.sin(k*PI)*2.5-k*(y0-.4);b.rotation.y+=.2;if(k>=1){clearInterval(iv);setTimeout(()=>S.remove(b),4000)}},16)}
// ---------- input ----------
const IN={l:0,r:0,g:0,b:0};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')IN.l=1;if(k==='arrowright'||k==='d')IN.r=1;if(k==='arrowup'||k==='w')IN.g=1;if(k==='arrowdown'||k==='s')IN.b=1});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')IN.l=0;if(k==='arrowright'||k==='d')IN.r=0;if(k==='arrowup'||k==='w')IN.g=0;if(k==='arrowdown'||k==='s')IN.b=0});
for(const [id,key] of [['cL','l'],['cR','r'],['cG','g'],['cB','b']]){const el=$(id);const on=e=>{e.preventDefault();e.stopPropagation();IN[key]=1;el.classList.add('on');SND.unlock()},off=e=>{e.preventDefault();IN[key]=0;el.classList.remove('on')};
 el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('pointerleave',off)}
{const hb=$('cH');if(hb)hb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();SND.unlock();SND.horn();hb.classList.add('on');setTimeout(()=>hb.classList.remove('on'),250);for(const p of peds){if(p.stand||!p.r)continue;if(Math.hypot(p.x-van.x,p.z-van.z)<14)p.lane=3.2}})}
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='h'&&game){SND.horn()}});
const CAMO={yaw:0,pitch:.42,dist:12,idle:9};const ACAM={yaw:0,pitch:.2,zoom:1,idle:9};const ptr=new Map();
cv.addEventListener('dblclick',()=>{if(AIR.on){ACAM.yaw=0;ACAM.pitch=.2;ACAM.zoom=1}});cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});CAMO.idle=0;SND.unlock()});
addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;if(AIR.on&&ptr.size===1){ACAM.yaw-=(e.clientX-p.x)*.008;ACAM.pitch=clamp(ACAM.pitch+(e.clientY-p.y)*.005,-.35,1.3);ACAM.idle=0}else if(AIR.on&&ptr.size===2){const o=[...ptr.entries()].find(([id])=>id!==e.pointerId)[1];const d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);ACAM.zoom=clamp(ACAM.zoom*d0/(d1||1),.45,2.6);ACAM.idle=0}else if(ptr.size===1){CAMO.yaw-=(e.clientX-p.x)*.008;CAMO.pitch=clamp(CAMO.pitch+(e.clientY-p.y)*.005,.08,1.25)}else if(ptr.size===2){const o=[...ptr.entries()].find(([id])=>id!==e.pointerId)[1];const d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);CAMO.dist=clamp(CAMO.dist*d0/(d1||1),6,40)}p.x=e.clientX;p.y=e.clientY;CAMO.idle=0});
const upP=e=>{ptr.delete(e.pointerId)};addEventListener('pointerup',upP);addEventListener('pointercancel',upP);
cv.addEventListener('wheel',e=>{if(AIR.on){ACAM.zoom=clamp(ACAM.zoom*(1+e.deltaY*.001),.45,2.6);ACAM.idle=0;return}CAMO.dist=clamp(CAMO.dist*(1+e.deltaY*.001),6,40);CAMO.idle=0},{passive:true});
// ---------- sound ----------
const SND=(()=>{let ctx=null,master=null,engBus=null,fxBus=null,ambBus=null,eng=null,road=null,wind=null,amb=null,prof=null,lastShift=0,gearRpm=0;
 const S0=()=>ST.set||{};
 // --- procedural engine loop buffers (one combustion cycle pattern, looped and pitched by rpm) ---
 const PROF={
  scooter:{cyl:1,two:1,base:3000,idle:2200,max:8500,gears:[9,15,22],tone:2600,body:.55,rough:.5,noise:.35,vol:.55},
  car:{cyl:4,base:1500,idle:850,max:6200,gears:[7,13,19,26,34],tone:1400,body:.8,rough:.18,noise:.18,vol:.7},
  van:{cyl:4,diesel:1,base:1200,idle:780,max:4300,gears:[6,11,16,22,30],tone:1100,body:.9,rough:.3,noise:.28,vol:.75},
  truck:{cyl:6,diesel:1,base:900,idle:620,max:2600,gears:[4,8,12,16,21,27],tone:700,body:1,rough:.32,noise:.3,vol:.85},
  drone:{cyl:0,jet:1,drone:1,base:1,idle:.55,max:1,gears:[1e9],tone:5000,body:1,rough:0,noise:1,vol:.5},
  plane:{cyl:0,jet:1,base:1,idle:.35,max:1,gears:[1e9],tone:3000,body:1,rough:0,noise:1,vol:.8}};
 const bufs={};
 function engBuf(k){if(bufs[k])return bufs[k];const p=PROF[k],sr=ctx.sampleRate,dur=2,n=sr*dur,b=ctx.createBuffer(1,n,sr),d=b.getChannelData(0);
  if(p.drone){let c=0;for(let i=0;i<n;i++){const t=i/sr,w=Math.random()*2-1;c=c*.7+w*.3;d[i]=Math.sin(2*PI*180*t)*.35+Math.sin(2*PI*362*t+.3)*.22+Math.sin(2*PI*545*t)*.12+Math.sin(2*PI*186*t)*.3+c*.25}}
  else if(p.jet){let a=0,c=0,e=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;a=a*.985+w*.015;c=c*.9+w*.1;e=e*.6+w*.4;d[i]=a*2.2+c*.5+e*.08+Math.sin(i/sr*2*PI*112)*.05+Math.sin(i/sr*2*PI*1870)*.012}}
  else{const rps=p.base/60,fire=p.two?rps:rps*p.cyl/2,period=sr/fire;let lp=0,lp2=0;let t=0,k2=0;
   while(t<n){const amp=(1-p.rough/2)+Math.random()*p.rough,len=Math.min(period*1.6,n-t),tau=period*(p.diesel?.18:.26);
    for(let j=0;j<len;j++){const x=j/tau;const env=Math.exp(-x)*(1-Math.exp(-x*6));const nz=Math.random()*2-1;
     const th=Math.sin(2*PI*j/period*(p.two?1.5:1))*.9+Math.sin(2*PI*j/period*2.0)*.35;const v=amp*env*(th*p.body+nz*(p.noise+(p.diesel?.25:0)));d[t+j]+=v;
     if(p.diesel&&j<sr*.0015)d[t+j]+=(Math.random()*2-1)*.5*amp}
    t+=Math.round(period*(1+(Math.random()-.5)*p.rough*.06));k2++}
   // body resonance lowpass
   const a=Math.exp(-2*PI*p.tone/sr);for(let i=0;i<n;i++){lp=lp*a+d[i]*(1-a);lp2=lp2*a+lp*(1-a);d[i]=lp2*1.6+d[i]*.12}}
  // normalize + crossfade loop seam
  let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]/=m||1;const xf=Math.floor(sr*.05);for(let i=0;i<xf;i++){const w=i/xf;d[i]=d[i]*w+d[n-xf+i]*(1-w)}
  return bufs[k]=b}
 function noiseBuf(){const sr=ctx.sampleRate,n=sr*2,b=ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let b0=0,b1=0,b2=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=(b0+b1+b2+w*.1848)*.18}return b}
 function loopSrc(buf,bus){const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=2000;const g=ctx.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(bus);s.start();return{s,f,g}}
 function unlock(){if(ctx){if(ctx.state==='suspended')ctx.resume();return}try{ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination);
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(master);
  engBus=ctx.createGain();fxBus=ctx.createGain();ambBus=ctx.createGain();engBus.connect(comp);fxBus.connect(comp);ambBus.connect(comp);applyVol();
  const nb=noiseBuf();road=loopSrc(nb,engBus);road.f.frequency.value=700;wind=loopSrc(nb,engBus);wind.f.type='bandpass';wind.f.frequency.value=900;wind.f.Q.value=.4;
  amb=loopSrc(nb,ambBus);amb.f.frequency.value=380;amb.g.gain.value=.5;setVehicle(ST.veh||'van');birdLoop()}catch(e){}}
 function applyVol(){if(!master)return;const s=S0();master.gain.value=s.vol==null?1:s.vol;engBus.gain.value=s.eng==null?1:s.eng;fxBus.gain.value=s.fx==null?1:s.fx;ambBus.gain.value=s.amb==null?.6:s.amb}
 let realBuf=null,realLoad=null;function loadReal(){if(realLoad)return realLoad;realLoad=fetch('snd/truck.ogg').then(r=>r.arrayBuffer()).then(a=>new Promise((res,rej)=>ctx.decodeAudioData(a,res,rej))).then(b=>{realBuf=b;if(eng&&(eng.k==='truck'||eng.k==='van'))setVehicle(eng.k)}).catch(()=>{});return realLoad}
 function setVehicle(k){if(!ctx)return;prof=PROF[k]||PROF.van;if(eng){try{eng.s.stop()}catch(e){}}const real=(k==='truck'||k==='van')&&realBuf;if((k==='truck'||k==='van')&&!realBuf)loadReal();eng=loopSrc(real?realBuf:engBuf(PROF[k]?k:'van'),engBus);eng.k=k;eng.real=!!real}
 function rpmFor(sp,gas){const p=prof,v=Math.abs(sp);if(p.jet)return p.idle+(gas?.65:.25)*(1-p.idle);let g=0;while(g<p.gears.length-1&&v>p.gears[g])g++;const lo=g?p.gears[g-1]:0,hi=p.gears[g];
  const f=Math.min(1,Math.max(0,(v-lo)/(hi-lo)));let r=g===0&&v<1.5?p.idle:p.idle+(p.max-p.idle)*(.32+.66*f);if(!gas)r=Math.max(p.idle,r*.86);return r}
 function tone(f,d,type,vol,slide,bus,delay){if(!ctx)return;const t0=ctx.currentTime+(delay||0),o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t0+d);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol||.2,t0+.008);g.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(g);g.connect(bus||fxBus);o.start(t0);o.stop(t0+d+.05)}
 function burst(dur,fc,q,vol,type,delay){if(!ctx)return;const t0=ctx.currentTime+(delay||0),s=ctx.createBufferSource();s.buffer=road.s.buffer;const f=ctx.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=fc;f.Q.value=q||1;const g=ctx.createGain();g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0008,t0+dur);s.connect(f);f.connect(g);g.connect(fxBus);s.start(t0,Math.random());s.stop(t0+dur+.05)}
 function birdLoop(){if(!ctx)return;setTimeout(birdLoop,2500+Math.random()*6000);if(!(S0().amb>0||S0().amb==null)||!game)return;const n=2+(Math.random()*4|0),f0=2600+Math.random()*1800;for(let i=0;i<n;i++){const o=ctx.createOscillator(),g=ctx.createGain(),t0=ctx.currentTime+i*.13;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f0*(1.25+Math.random()*.3),t0+.06);o.frequency.exponentialRampToValueAtTime(f0*.9,t0+.1);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.03,t0+.01);g.gain.exponentialRampToValueAtTime(.0005,t0+.11);o.connect(g);g.connect(ambBus);o.start(t0);o.stop(t0+.13)}}
 let skidCD=0;
 return{unlock,applyVol,setVehicle,
  engine(sp,gas,brk){if(!ctx||!eng)return;const t=ctx.currentTime,p=prof,on=game?1:0,v=Math.abs(sp);
   if(p.jet){const r=rpmFor(sp,gas);eng.s.playbackRate.setTargetAtTime(.55+r*.9,t,.4);eng.f.frequency.setTargetAtTime(900+r*5000,t,.3);eng.g.gain.setTargetAtTime(on*p.vol*(.35+r*.6),t,.3)}
   else{const r=rpmFor(sp,gas);eng.s.playbackRate.setTargetAtTime(eng.real?(r/(p.idle*1.25))*(eng.k==='van'?1.18:.95)*.62:r/p.base,t,.07);eng.f.frequency.setTargetAtTime(600+(gas?3800:1500)*(r/p.max),t,.08);eng.g.gain.setTargetAtTime(on*p.vol*(gas?.62:.42)*(.6+.4*r/p.max),t,.1)}
   road.g.gain.setTargetAtTime(on*Math.min(.22,v*.012),t,.2);road.f.frequency.setTargetAtTime(300+v*35,t,.2);wind.g.gain.setTargetAtTime(on*Math.max(0,(v-14)*.012),t,.3);
   amb.g.gain.setTargetAtTime(game?.5:0,t,.5);
   skidCD-=1/60;if(brk&&v>9&&skidCD<=0){skidCD=1.2;burst(.5,2400,6,.05,'bandpass');tone(2300,.45,'sine',.015,2150)}},
  horn(){if(!ctx)return;const k=ST.veh,h=(S0().horn)||'std';
   if(h==='melody'){[523,659,784,1047].forEach((f,i)=>tone(f,.16,'square',.05,0,fxBus,i*.14));return}
   if(k==='scooter'||h==='beep'){tone(560,.28,'square',.06);tone(565,.28,'sawtooth',.03);return}
   if(k==='truck'||h==='air'){[196,247,294].forEach(f=>{tone(f,.75,'sawtooth',.06);tone(f*1.005,.75,'sawtooth',.04)});return}
   tone(415,.42,'square',.055);tone(523,.42,'square',.045);tone(418,.42,'sawtooth',.02)},
  coin(){tone(988,.09,'square',.05);tone(1319,.25,'square',.045,0,fxBus,.08)},
  hit(){burst(.35,140,1,.5,'lowpass');burst(.18,1800,3,.12);tone(90,.3,'sine',.25,45)},
  load(){burst(.12,400,1,.25,'lowpass');burst(.1,300,1,.2,'lowpass',.15)},
  drop(){burst(.2,250,1,.35,'lowpass')},
  shift(){},
  mute(){if(eng)eng.g.gain.value=0;if(road)road.g.gain.value=0;if(wind)wind.g.gain.value=0},
  sus(on){try{if(ctx)on?ctx.suspend():ctx.resume()}catch(e){}}}})();


// ---------- reklam (AdMob) ----------
const CAPP=window.Capacitor,AMB=CAPP&&CAPP.isNativePlatform&&CAPP.isNativePlatform()&&CAPP.Plugins&&CAPP.Plugins.AdMob;
const ADU=CAPP&&CAPP.getPlatform&&CAPP.getPlatform()==='android'?{inter:'ca-app-pub-9944945984155251/8116816555',reward:'ca-app-pub-9944945984155251/3766508009'}:{inter:'ca-app-pub-9944945984155251/6340700452',reward:'ca-app-pub-9944945984155251/3091207239'};
const ADS={ok:false,ready:{},busy:{},last:Date.now(),on:false,n:0};
function adPrep(k){if(!AMB||!ADS.ok||ADS.ready[k]||ADS.busy[k])return;ADS.busy[k]=1;(k==='reward'?AMB.prepareRewardVideoAd({adId:ADU.reward}):AMB.prepareInterstitial({adId:ADU.inter})).then(()=>ADS.ready[k]=true).catch(()=>{}).finally(()=>ADS.busy[k]=0)}
function adInit(){if(!AMB)return;setTimeout(()=>{Promise.resolve(AMB.trackingAuthorizationStatus?AMB.trackingAuthorizationStatus():{status:'authorized'}).then(r=>r&&r.status==='notDetermined'&&AMB.requestTrackingAuthorization?AMB.requestTrackingAuthorization():0).catch(()=>{})
 .then(()=>AMB.requestConsentInfo?AMB.requestConsentInfo().then(i=>i&&i.isConsentFormAvailable&&i.status==='REQUIRED'?AMB.showConsentForm():i).then(i=>{ADS.can=!i||i.canRequestAds!==false}).catch(()=>{ADS.can=false}):(ADS.can=true))
 .then(()=>{if(!ADS.can)throw 0;return AMB.initialize({maxAdContentRating:'General'})}).then(()=>{ADS.ok=true;adPrep('inter');adPrep('reward')}).catch(()=>{})},1500)}
const rewardOK=()=>!AMB||!!ADS.ready.reward;
function showAd(k,done){if(!AMB){done(k==='reward');return}if(!ADS.ready[k]){adPrep(k);done(false);return}ADS.ready[k]=false;ADS.on=true;SND.sus(true);
 (k==='reward'?AMB.showRewardVideoAd():AMB.showInterstitial()).then(()=>done(true)).catch(()=>done(false)).finally(()=>{ADS.on=false;ADS.last=Date.now();SND.sus(false);setTimeout(()=>adPrep(k),800)})}
function maybeInter(){ADS.n++;if(AMB&&ADS.n>=2&&Date.now()-ADS.last>150000){ADS.n=0;showAd('inter',()=>{})}}
function x2Btn(id,amt,onDone){const e=$(id);if(!e)return;if(!(amt>0)){e.remove();return}if(!rewardOK()){adPrep('reward');e.disabled=true;e.style.opacity=.5;e.textContent='🎬 '+LL('Reklam hazır değil','Ad not ready')}
 e.onclick=()=>{e.disabled=true;showAd('reward',ok=>{if(ok){ST.coins+=amt;save();updHud();SND.coin();toast('🎬 +'+amt+' 🪙');e.textContent='✅ x2';onDone&&onDone()}else{e.disabled=false;toast(LL('Reklam yüklenemedi, sonra dene','Ad failed, try later'))}})}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&game&&!ADS.on&&$('pauseB'))$('pauseB').onclick()});
adInit();
$('resetB').onclick=e=>{e.stopPropagation();resetToRoad()};$('credit').onclick=()=>{const b=$('mbox');b.innerHTML=`<h2>ⓘ ${LL('Lisanslar ve katkıda bulunanlar','Credits & licenses')}</h2><div style="font-size:13px;line-height:1.5;opacity:.85;text-align:left">${$('credit').innerHTML}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn g" id="crClose">${T('Close')}</button></div>`;$('modal').classList.remove('hide');$('crClose').onclick=()=>$('modal').classList.add('hide')};
{const CN=[['Takip','Chase'],['Uzak takip','Far chase'],['Kanat','Wing'],['Sinematik','Cinematic']];$('camB').onclick=e=>{e.stopPropagation();ST.set.airCam=(((ST.set.airCam|0)%4)+1)%CN.length;ACAM.yaw=0;ACAM.pitch=.2;save();toast('🎥 '+LL(...CN[ST.set.airCam])+' · '+LL('ekranı sürükle: açı, iki parmak: yakınlaştır','drag to look around, pinch to zoom'))}}

// ---------- hud ----------
let toastT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),1700)}
function fmtT(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function updHud(){$('hCoins').textContent='🪙 '+ST.coins.toLocaleString('en-US');if($('hLv')){const l=LVL(ST.xp),a=120*(l-1)**2,b2=120*l*l;$('hLv').innerHTML='⭐ '+l+'<i style="display:inline-block;width:42px;height:6px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden;margin-left:4px"><i style="display:block;height:100%;width:'+Math.round((ST.xp-a)/(b2-a)*100)+'%;background:#ffd36a"></i></i>';$('hCombo').style.display=job.streak>=2?'':'none';$('hCombo').textContent='🔥 x'+job.streak}$('mCoins').textContent='🪙 '+ST.coins.toLocaleString('en-US')}
// ---------- menu ----------
const regOf=c=>c.tr?'tr':c.us?'us':'w',TABS=TR?['tr','us','w']:['us','w','tr'],TABN={tr:'🇹🇷 '+T('Türkiye'),us:'🇺🇸 '+(TR?'ABD':'USA'),w:'🌍 '+T('World')};let CITY_LIST=[],tab=TABS[0];
fetch('data/cities.json').then(r=>r.json()).then(l=>{CITY_LIST=l;renderMenu();if(!ST.name)setTimeout(()=>askName(),600)}).catch(()=>{});
function renderMenu(){const gr=$('greet');if(gr)gr.textContent=ST.name?LL('Merhaba ','Hi ')+ST.name+' 👋 · '+VK().ic+' '+LL(VK().tr,VK().en):'';{const ms=$('mStats');if(ms){const l=LVL(ST.xp),a0=120*(l-1)**2,b0=120*l*l,pc=Math.max(0,Math.min(100,(ST.xp-a0)/(b0-a0)*100));const nb=Object.keys(ST.best||{}).length;ms.innerHTML=`<div class="msr"><span>⭐ ${LL('Seviye','Level')} <b>${l}</b></span><span>📦 <b>${ST.deliv||0}</b> ${LL('teslimat','deliveries')}</span></div><div class="msb"><i style="width:${pc.toFixed(0)}%"></i></div><div class="msr" style="opacity:.75"><span>🏙️ ${nb} ${LL('şehirde oynandı','cities played')}</span><span>${VK().ic} ${LL(VK().tr,VK().en)}</span></div>`}}$('tabs').innerHTML=TABS.map(k=>`<button class="tab ${tab===k?'on':''}" data-tab="${k}">${TABN[k]}</button>`).join('');
 $('cities').innerHTML=CITY_LIST.filter(c=>regOf(c)===tab).map(c=>`<div class="city" data-k="${c.k}"><div class="f">${cstyle(c).f}</div><b>${c.name}</b><small>${c.sub}</small><div class="st">${ST.best[c.k]?T('Best trip')+': 🪙 '+ST.best[c.k]:T('Real streets · tap to drive')}</div></div>`).join('');updHud()}
$('tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;renderMenu()};
$('cities').onclick=async e=>{const el=e.target.closest('.city');if(!el)return;SND.unlock();const c=CITY_LIST.find(x=>x.k===el.dataset.k);el.querySelector('.st').textContent=T('Loading map…');
 try{CD=await fetch('data/'+c.k+'.json').then(r=>r.json());await ASSETS;await loadExtras(c)}catch(err){el.querySelector('.st').textContent=T('Could not load map');return}city=c;setTimeout(startCity,30)};
$('garBtn').onclick=()=>openGarage();$('setBtn').onclick=()=>openSettings();$('airBtn').onclick=()=>{SND.unlock();openAirMenu()};
const LL=(tr,en)=>TR?tr:en;let gTab='veh';
function bar(v,mx){return '<span style="display:inline-block;width:70px;height:6px;border-radius:3px;background:rgba(255,255,255,.18);vertical-align:middle;overflow:hidden"><i style="display:block;height:100%;width:'+Math.round(Math.min(1,v/mx)*100)+'%;background:#ffb21a"></i></span>'}
function openGarage(tab){if(tab)gTab=tab;const b=$('mbox');const tabs=[['veh','🚚 '+LL('Araçlar','Vehicles')],['up','🔧 '+LL('Yükseltme','Upgrades')],['me','🎨 '+LL('Kişiselleştir','Customize')]];
 let h='<h2>🏠 '+T('Garage')+'</h2><div class="row" style="justify-content:center;gap:6px;margin:4px 0 10px">'+tabs.map(([k,n])=>`<button class="tab ${gTab===k?'on':''}" data-gt="${k}">${n}</button>`).join('')+'</div>';
 if(gTab==='veh'){h+='<div class="vgrid">'+Object.entries(VEH).map(([k,V])=>{const own=ST.own[k],sel=ST.veh===k;return `<div class="vcard ${sel?'sel':''}"><div style="font-size:30px">${V.ic}</div><b>${LL(V.tr,V.en)}</b>
   <small>${LL('Hız','Speed')} ${bar(V.vmax,24)}<br>${LL('Kapasite','Cargo')} ${bar(V.cap,9)} ${V.cap}📦<br>${LL('Yol tutuş','Handling')} ${bar(V.steer,1)}</small>
   ${sel?'<div class="tagk">✓ '+LL('Kullanılıyor','In use')+'</div>':own?`<button class="btn" data-vsel="${k}">${LL('Seç','Select')}</button>`:`<button class="btn" data-vbuy="${k}" ${ST.coins<V.cost?'style="opacity:.55"':''}>🪙 ${V.cost}</button>`}</div>`}).join('')+'</div>'}
 else if(gTab==='up'){h+='<div style="opacity:.75;margin-bottom:6px">'+T('Upgrade your delivery van')+'</div>'+UPS.map(([k,n,d,pr])=>{const lv=ST.up[k],max=lv>=3,cost=max?0:pr[lv+1];return `<div class="up"><div><b>${n}</b><small>${d}</small><span class="lv">${[1,2,3].map(i=>`<i class="${i<=lv?'f':''}"></i>`).join('')}</span></div>${max?'<b>MAX</b>':`<button class="btn" data-up="${k}" ${ST.coins<cost?'style="opacity:.5"':''}>🪙 ${cost}</button>`}</div>`}).join('')}
 else{const inp=(id,v,ph)=>`<input id="${id}" maxlength="22" value="${(v||'').replace(/"/g,'&quot;')}" placeholder="${ph}" class="tin">`;
  h+=`<div class="up"><div><b>👤 ${LL('Kullanıcı adı','Player name')}</b><small>${LL('Oyunda seni böyle çağırırız','How we greet you')}</small></div>${inp('nmIn',ST.name,LL('Adın','Your name'))}</div>
  <div class="up"><div><b>🏷️ ${T('Company name')}</b><small>${T('Shown on your van')}</small></div>${inp('coIn',ST.company,'PARCEL RUSH')}</div>
  <div class="up" style="flex-wrap:wrap"><div style="flex-basis:100%"><b>🎨 ${LL('Araç rengi','Vehicle colour')} · ${LL(VK().tr,VK().en)}</b></div><div class="sw">${PAINTS.map(c=>`<i data-pc="${c}" style="background:${c}" class="${(ST.paint[ST.veh]||VK().col)===c?'on':''}"></i>`).join('')}</div></div>
  <div class="up"><div><b>📯 ${LL('Korna','Horn')}</b></div><select id="hnSel" class="tin">${[['std',LL('Standart','Standard')],['beep',LL('Bip','Beep')],['air',LL('Havalı (kamyon)','Air horn')],['melody',LL('Melodi','Melody')]].map(([v,n])=>`<option value="${v}" ${ST.set.horn===v?'selected':''}>${n}</option>`).join('')}</select></div>
  <div class="row" style="justify-content:center"><button class="btn" id="meSave">✓ ${LL('Kaydet','Save')}</button></div>`}
 h+='<div class="row" style="justify-content:center;margin-top:10px"><button class="btn g" id="gClose">'+T('Close')+'</button></div>';b.innerHTML=h;$('modal').classList.remove('hide');
 $('gClose').onclick=()=>$('modal').classList.add('hide');b.querySelectorAll('[data-gt]').forEach(x=>x.onclick=()=>openGarage(x.dataset.gt));
 b.querySelectorAll('input,select').forEach(x=>{x.onkeydown=e=>e.stopPropagation();x.onkeyup=e=>e.stopPropagation()});
 b.querySelectorAll('[data-vsel]').forEach(x=>x.onclick=async()=>{await useVehicle(x.dataset.vsel);save();SND.coin();toast(VEH[ST.veh].ic+' '+LL(VEH[ST.veh].tr,VEH[ST.veh].en));if(game&&job.state!=='idle'){}openGarage()});
 b.querySelectorAll('[data-vbuy]').forEach(x=>x.onclick=async()=>{const k=x.dataset.vbuy,V=VEH[k];if(ST.coins<V.cost){toast(T('Not enough coins 🪙'));return}ST.coins-=V.cost;ST.own[k]=1;await useVehicle(k);save();SND.coin();updHud();toast('🎉 '+V.ic+' '+LL(V.tr,V.en));openGarage()});
 b.querySelectorAll('[data-up]').forEach(x=>x.onclick=()=>{const k=x.dataset.up,u=UPS.find(u=>u[0]===k),cost=u[3][ST.up[k]+1];if(ST.coins<cost){toast(T('Not enough coins 🪙'));return}ST.coins-=cost;ST.up[k]++;save();SND.coin();updHud();openGarage()});
 b.querySelectorAll('[data-pc]').forEach(x=>x.onclick=()=>{ST.paint[ST.veh]=x.dataset.pc;if(van.paintMat)van.paintMat.color.set(x.dataset.pc).convertSRGBToLinear();save();openGarage()});
 if($('meSave'))$('meSave').onclick=()=>{ST.name=$('nmIn').value.replace(/[<>]/g,'').trim().slice(0,22);ST.company=$('coIn').value.replace(/[<>]/g,'').trim().slice(0,22);ST.set.horn=$('hnSel').value;save();drawLivery();SND.coin();SND.horn();toast('✓ '+LL('Kaydedildi','Saved'));renderMenu();openGarage()}}
function openSettings(back){const b=$('mbox'),s=ST.set;const sl=(id,v,mn,mx,st)=>`<input type="range" id="${id}" min="${mn}" max="${mx}" step="${st}" value="${v}" style="width:150px">`;
 b.innerHTML=`<h2>⚙️ ${LL('Ayarlar','Settings')}</h2>
 <div class="up"><div><b>🔊 ${LL('Ana ses','Master volume')}</b></div>${sl('sVol',s.vol,0,1,.05)}</div>
 <div class="up"><div><b>🚗 ${LL('Motor sesi','Engine')}</b></div>${sl('sEng',s.eng,0,1.5,.05)}</div>
 <div class="up"><div><b>✨ ${LL('Efektler','Effects')}</b></div>${sl('sFx',s.fx,0,1.5,.05)}</div>
 <div class="up"><div><b>🏙️ ${LL('Şehir sesleri','City ambience')}</b></div>${sl('sAmb',s.amb,0,1.2,.05)}</div>
 <div class="up"><div><b>🎥 ${LL('Kamera mesafesi','Camera distance')}</b></div>${sl('sCam',s.cam,.6,1.8,.05)}</div>
 <div class="up"><div><b>📏 ${LL('Hız birimi','Speed unit')}</b></div><select id="sUnit" class="tin"><option value="kmh" ${s.unit==='kmh'?'selected':''}>km/h</option><option value="mph" ${s.unit==='mph'?'selected':''}>mph</option></select></div>
 <div class="up"><div><b>🖼️ ${LL('Grafik kalitesi','Graphics')}</b><small>${LL('Düşük: daha akıcı, pil dostu','Low: smoother, saves battery')}</small></div><select id="sGfx" class="tin">${[['high',LL('Yüksek','High')],['mid',LL('Orta','Medium')],['low',LL('Düşük','Low')]].map(([v,n])=>`<option value="${v}" ${s.gfx===v?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="sOk">✓ ${LL('Tamam','Done')}</button></div>`;$('modal').classList.remove('hide');
 const upd=()=>{s.vol=+$('sVol').value;s.eng=+$('sEng').value;s.fx=+$('sFx').value;s.amb=+$('sAmb').value;s.cam=+$('sCam').value;s.unit=$('sUnit').value;s.gfx=$('sGfx').value;SND.applyVol();CAMO.dist=VK().cam*s.cam;applyGfx();save()};
 b.querySelectorAll('input,select').forEach(x=>{x.oninput=upd;x.onchange=upd});$('sOk').onclick=()=>{upd();if(back)back();else $('modal').classList.add('hide')}}
function applyGfx(){const g=ST.set.gfx||'high';R.setPixelRatio(Math.min(g==='high'?2:g==='mid'?1.5:1,devicePixelRatio||1));R.shadowMap.enabled=g!=='low';sun.castShadow=g!=='low';sun.shadow.mapSize.set(g==='high'?2048:1024,g==='high'?2048:1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}for(const fl of BIRDS)for(const bd of fl.birds)bd.g.visible=g!=='low';resize()}
function askName(cb){const b=$('mbox');b.innerHTML=`<h2>👋 ${LL('Hoş geldin!','Welcome!')}</h2><div style="opacity:.8;margin-bottom:8px">${LL('Kuryenin adı ne olsun?','What is your courier name?')}</div><input id="nmFirst" maxlength="22" class="tin" style="width:220px" placeholder="${LL('Adın','Your name')}"><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="nmGo">${LL('Başla','Start')} ▶</button></div>`;$('modal').classList.remove('hide');
 const i=$('nmFirst');i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('nmGo').click()};i.onkeyup=e=>e.stopPropagation();$('nmGo').onclick=()=>{ST.name=i.value.replace(/[<>]/g,'').trim().slice(0,22)||LL('Kurye','Courier');save();$('modal').classList.add('hide');renderMenu();cb&&cb()}}
let game=false;
function startCity(){$('menu').classList.add('hide');$('hud').classList.remove('hide');buildCity();
 van.x=depot.x;van.z=depot.z;const r=depot.r,i=Math.min(depot.i,r.p.length/2-2);van.yaw=Math.atan2(-(r.p[i*2+2]-r.p[i*2]),-(r.p[i*2+3]-r.p[i*2+1]));van.v=0;
 job.trip=0;job.earned=0;game=true;newTrip();updHud();camInit=true;setTimeout(()=>toast('👆 '+T('Drag the screen to look around')),2200)}
function endTrip(win){game=false;SND.mute();const b=$('mbox');const best=Math.max(ST.best[city.k]||0,job.earned);ST.best[city.k]=best;save();
 b.innerHTML=`<h2>${win?'🏁 '+T('Trip complete!'):'⏰ '+T('Time\'s up!')}</h2><div style="font-size:18px;margin:8px 0">${T('Earned this shift')}: <b>🪙 ${job.earned}</b></div><div style="font-size:22px;margin:4px 0">${job.stars.length?'⭐ '+(job.stars.reduce((a,b)=>a+b,0)/job.stars.length).toFixed(1)+' / 3':''}</div><div style="opacity:.85;margin:4px 0">${T('XP gained')}: <b>+${job.xp}</b> · ${T('Level')} <b>${LVL(ST.xp)}</b> · ${T('Best streak')}: <b>🔥 ${job.bestStreak}</b></div><div style="opacity:.75">${city.name} · ${T('trip')} ${job.trip}</div><div class="row btns" style="justify-content:center;margin-top:12px;gap:10px">${!job.x2&&job.earned-(job.e0||0)>0?`<button class="btn" id="eX2" style="background:#2fbf5a">🎬 x2 · +${job.earned-(job.e0||0)} 🪙</button>`:''}<button class="btn" id="eAgain">${win?T('Next trip ▶'):T('Try again')}</button><button class="btn g" id="eGar">🔧 ${T('Garage')}</button><button class="btn g" id="eMenu">${T('Cities')}</button></div>`;
 $('modal').classList.remove('hide');
 x2Btn('eX2',job.earned-(job.e0||0),()=>{job.earned+=job.earned-(job.e0||0);job.x2=true});
 $('eAgain').onclick=()=>{maybeInter();$('modal').classList.add('hide');game=true;if(!win){job.earned=0;van.x=depot.x;van.z=depot.z;van.v=0}newTrip()};
 $('eGar').onclick=()=>{openGarage();$('gClose').onclick=()=>endTrip(win)};
 $('eMenu').onclick=()=>{$('modal').classList.add('hide');$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}}
$('pauseB').onclick=(re)=>{if(!game&&re!=='re')return;game=false;SND.mute();const b=$('mbox');b.innerHTML='<h2>⏸ '+T('Paused')+'</h2><div class="row btns btns2" style="justify-content:center;gap:10px;margin-top:10px;flex-wrap:wrap"><button class="btn" id="pRes">'+T('Resume')+'</button><button class="btn g" id="pGar">🏠 '+T('Garage')+'</button><button class="btn g" id="pSet">⚙️ '+LL('Ayarlar','Settings')+'</button><button class="btn g" id="pMenu">'+T('Cities')+'</button></div>';$('modal').classList.remove('hide');$('pSet').onclick=()=>openSettings(()=>$('pauseB').onclick.call(null,'re'));$('pGar').onclick=()=>{openGarage();$('gClose').onclick=()=>{$('modal').classList.add('hide');game=true}};
 $('pRes').onclick=()=>{$('modal').classList.add('hide');game=true};$('pMenu').onclick=()=>{$('modal').classList.add('hide');if(AIR.on)leaveAir();$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}};
// ---------- physics ----------
let camInit=true;const camPos=new THREE.Vector3(),camLook=new THREE.Vector3();
function step(dt){const eng=ST.up.eng,hand=ST.up.hand,V=VK();const vmax=V.vmax+eng*2.6,acc=V.acc+eng*1.4,steerMax=V.steer+hand*.06;
 const gas=IN.g,brk=IN.b;if(gas)van.v+=acc*dt*(van.v<0?2.2:1);else if(brk)van.v-=(van.v>0?16:5)*dt;else van.v*=1-dt*.55;
 van.v=clamp(van.v,-6,vmax);if(!gas&&!brk&&Math.abs(van.v)<.15)van.v=0;
 const st=(IN.r?1:0)-(IN.l?1:0);van.steer=lerp(van.steer,st*steerMax,Math.min(1,dt*(V.rider?(st?3:5):(st?5:8))));
 const turn=van.steer*van.v/(V.wb+1.4)*(1-Math.min(.45,Math.abs(van.v)/60));van.yaw-=turn*dt;
 const fx=-Math.sin(van.yaw),fz=-Math.cos(van.yaw);let nx=van.x+fx*van.v*dt,nz=van.z+fz*van.v*dt;let hit=false;
 if(V.air){{const tgt=(job.cur&&Math.hypot(van.x-job.cur.x,van.z-job.cur.z)<16&&Math.abs(van.v)<6)?9:42;van.alt=(van.alt||0)+clamp(tgt-(van.alt||0),-8*dt,7*dt)}}else van.alt=0;
 const hl=V.L/2,hw=V.W/2;const probes=V.air?[]:[[0,-hl],[0,hl],[hw,-hl*.8],[-hw,-hl*.8],[hw,hl*.75],[-hw,hl*.75]];const cs=Math.cos(van.yaw),sn=Math.sin(van.yaw);
 for(const [ox,oz] of probes){const px=nx+ox*cs+oz*sn,pz=nz-ox*sn+oz*cs;const bi=hitBuilding(px,pz);if(bi>=0){const o=pushOut(px,pz,bi);nx+=o.x-px;nz+=o.z-pz;hit=true}}
 if(hit){if(Math.abs(van.v)>6){SND.hit();toast(T('Bump! 💥'));job.bumps++}van.v*=.35;van.stuckT=(van.stuckT||0)+dt}else van.stuckT=Math.max(0,(van.stuckT||0)-dt*2);
 const rr=CD.r+40,d0=Math.hypot(nx,nz);if(d0>rr){nx*=rr/d0;nz*=rr/d0;van.v*=.5}
 van.x=nx;van.z=nz;van.grp.position.set(van.x,(van.alt||0)+(V.air?Math.sin(performance.now()/420)*.15:0),van.z);if(van.rotors)for(const r of van.rotors)r.rotation.y+=dt*(30+Math.abs(van.v)*.6);if(van.trot)van.trot.rotation.x+=dt*60;if(van.dbox)van.dbox.visible=(van.alt||0)>2.5;van.grp.rotation.y=van.yaw;const accl0=(van.v-(van.pv||0))/Math.max(dt,.001);van.pv=van.v;van.acc=lerp(van.acc||0,clamp(accl0,-25,25),Math.min(1,dt*3));if(V.air){van.body.rotation.z=lerp(van.body.rotation.z,clamp(-Math.atan(turn*van.v/9.8)*.7,-.38,.38),Math.min(1,dt*2.5));van.body.rotation.x=lerp(van.body.rotation.x,-clamp(van.v/V.vmax,-.5,1)*.2+clamp(van.acc*.01,-.08,.08)*-1,Math.min(1,dt*2.5));van.body.position.y=0}else if(van.rider){const lean=clamp(-Math.atan(turn*van.v/9.8)*.8,-.3,.3);van.body.rotation.z=lerp(van.body.rotation.z,lean,Math.min(1,dt*3.5));van.body.rotation.x=lerp(van.body.rotation.x,clamp(van.acc*.0025,-.03,.02),Math.min(1,dt*4));van.body.position.y=0}else{van.body.rotation.x=lerp(van.body.rotation.x,clamp(van.acc*.004,-.04,.03),Math.min(1,dt*5));van.body.rotation.z=lerp(van.body.rotation.z,van.steer*Math.abs(van.v)/vmax*.07,Math.min(1,dt*5));van.body.position.y=Math.abs(van.body.rotation.x)*.4}
 for(const w of van.wheels)w.rotation.x-=van.v*dt/.42;for(const p of van.fw)p.rotation.y=-van.steer*.9;if(van.tail)van.tail.emissiveIntensity=brk&&van.v>0?2.2:.3;
 if(job.state!=='idle'){job.time-=dt;job.legT+=dt;if(job.expT>0)job.expT-=dt;if(job.time<=0&&game){endTrip(false);return}
  if(redCD>0)redCD-=dt;else if(Math.abs(van.v)>5&&!V.air){const now=performance.now()/1000;for(const sg of SIGS){const dx=sg.x-van.x,dz=sg.z-van.z;if(dx*dx+dz*dz>20)continue;const al=Math.abs(-Math.sin(van.yaw)*Math.sin(sg.ry)-Math.cos(van.yaw)*Math.cos(sg.ry));if(al>.8&&sigState(sg.gp,now)===2){redCD=6;job.time=Math.max(0,job.time-3);SND.hit();toast('🚦 '+T('Red light! −3s'));break}}}
  if(job.cur&&Math.hypot(van.x-job.cur.x,van.z-job.cur.z)<(V.air?7:5.5)&&Math.abs(van.v)<3&&(!V.air||van.alt<10))deliver();
  if(job.state==='return'&&Math.hypot(van.x-depot.x,van.z-depot.z)<(V.air?9:6)&&Math.abs(van.v)<3){const bonus=Math.round(30+job.time*1.5);ST.coins+=bonus;job.earned+=bonus;save();updHud();job.state='idle';endTrip(true)}}}
function resetToRoad(){if(!CD||AIR.on)return;const nr=nearestRoad(van.x,van.z,0);if(!nr)return;const fx=-Math.sin(van.yaw),fz=-Math.cos(van.yaw);const d=(nr.dx*fx+nr.dz*fz)>=0?1:-1;
 const side=nr.r.o?0:Math.min(nr.r.w/4,2.2)*d;van.x=nr.x+(-nr.dz)*side;van.z=nr.z+nr.dx*side;van.yaw=Math.atan2(-nr.dx*d,-nr.dz*d);van.v=0;van.pv=0;van.acc=0;van.steer=0;van.stuckT=0;
 for(const c of traffic){if(Math.hypot(c.x-van.x,c.z-van.z)<7&&!c.parked)respawnCar(c)}van.body.rotation.set(0,0,0);CAMO.yaw=0;toast('🔄 '+LL('Yola geri dönüldü','Back on the road'))}
const fmtD=m=>ST.set.unit==='mph'?(m>=305?(m/1609.34).toFixed(1)+' mi':Math.round(m*3.2808/10)*10+' ft'):m>999?(m/1000).toFixed(1)+' km':Math.round(m)+' m';
function hud(){{const rb=$('resetB');const stk=(van.stuckT||0)>2.2&&!!IN.g;if(rb&&rb.classList.contains('pulse')!==stk)rb.classList.toggle('pulse',stk)}$('hTime').textContent='⏱ '+fmtT(job.time);$('hTime').style.color=job.time<15?'#ff6a5a':'#fff';$('speed').innerHTML=(ST.set.unit==='mph'?Math.round(Math.abs(van.v)*2.237)+'<small>mph</small>':Math.round(Math.abs(van.v)*3.6)+'<small>km/h</small>');
 const tg=job.state==='return'?depot:job.cur;if(tg){const dx=tg.x-van.x,dz=tg.z-van.z,dist=Math.hypot(dx,dz);const ang=Math.atan2(dx,-dz);$('arrow').querySelector('svg').style.transform=`rotate(${ang+van.yaw}rad)`;$('dist').textContent=fmtD(dist);
  $('task').innerHTML=job.state==='return'?'🏁 '+T('Return to the')+' <b>'+T('depot')+'</b>':`📍 ${T('Deliver to')}: <b>${tg.name||T('the marked address')}</b>`+(tg.exp?(job.expT>0?` <span style="color:#ff8be8">⚡ ${Math.ceil(job.expT)}s</span>`:''):tg.fr?' 🥚':'')}
 drawMinimap();if(Math.random()<.1)updHud()}
// ---------- ✈️ HAVA KARGO ----------
const CCEN={istanbul:[41.0378,28.985],sultanahmet:[41.0065,28.976],kadikoy:[40.9929,29.0229],ankara:[39.921,32.854],izmir:[38.419,27.1286],bursa:[40.1838,29.0619],antalya:[36.886,30.706],konya:[37.8726,32.4922],adana:[36.984,35.3329],gaziantep:[37.0665,37.3832],trabzon:[41.0052,39.7308],diyarbakir:[37.9162,40.2352],siirt:[37.9251,41.9453],chicago:[41.882,-87.629],sanfrancisco:[37.79,-122.4075],losangeles:[34.048,-118.253],miami:[25.782,-80.133],lasvegas:[36.17,-115.143],boston:[42.351,-71.0775],washington:[38.8985,-77.027],seattle:[47.609,-122.337],neworleans:[29.958,-90.065],newyork:[40.754,-73.99],london:[51.5135,-0.134],paris:[48.859,2.358],tokyo:[35.66,139.7005],berlin:[52.52,13.405]};
const AIR={on:false,grp:null,plane:null,v:0,y:0,x:0,z:0,yaw:0,pitch:0,roll:0,phase:'idle',rings:[],ri:0,got:0,t:0,D:5000,from:null,to:null,crash:0,pmodel:null};
function kmBetween(a,b){const A=CCEN[a],B=CCEN[b];if(!A||!B)return 500;const R=6371,dl=(B[0]-A[0])*PI/180,dn=(B[1]-A[1])*PI/180;const h=Math.sin(dl/2)**2+Math.cos(A[0]*PI/180)*Math.cos(B[0]*PI/180)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
const airPay=km=>Math.round(300+Math.min(km,900)*1.1+Math.max(0,km-900)*.12),fmtKm=km=>ST.set.unit==='mph'?Math.round(km*.6214).toLocaleString('en-US')+' mi':Math.round(km).toLocaleString('en-US')+' km';
function openAirMenu(){const b=$('mbox');const all=CITY_LIST.filter(c=>!/sultanahmet|kadikoy/.test(c.k));const from=AIR.fromSel||(TR?'siirt':'newyork'),fr=regOf(all.find(c=>c.k===from)||all[0]);
 // bölge içi uçuşlar; New York ve İstanbul dünya şehirlerine de uçar
 const hub=k=>k==='newyork'||k==='istanbul';const dest=all.filter(c=>c.k!==from&&(regOf(c)===fr||(hub(from)&&(regOf(c)==='w'||hub(c.k)))||(fr==='w'&&hub(c.k))));
 const opts=dest.map(c=>{const km=kmBetween(from,c.k);return `<div class="vcard" style="cursor:pointer" data-to="${c.k}"><div style="font-size:24px">${cstyle(c).f}</div><b>${c.name}</b><small>${fmtKm(km)} · 🪙 ${airPay(km)}</small></div>`}).join('');
 b.innerHTML=`<h2>✈️ ${LL('Hava Kargo','Air Cargo')}</h2><div style="opacity:.8;margin-bottom:8px">${LL('Kargo uçağıyla şehirler arası taşıma. Kalk, halkalardan geç, hedef havalimanına in!','Fly cargo between cities. Take off, fly through the rings, land at the destination!')}</div>
 <div class="up"><div><b>🛫 ${LL('Kalkış','From')}</b></div><select id="afrom" class="tin">${TABS.map(g=>`<optgroup label="${TABN[g]}">${all.filter(c=>regOf(c)===g).map(c=>`<option value="${c.k}" ${c.k===from?'selected':''}>${c.name}</option>`).join('')}</optgroup>`).join('')}</select></div>
 <div class="vgrid" style="max-height:44vh;overflow:auto">${opts}</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn g" id="aClose">${T('Close')}</button></div>`;$('modal').classList.remove('hide');
 $('aClose').onclick=()=>$('modal').classList.add('hide');$('afrom').onchange=e=>{AIR.fromSel=e.target.value;openAirMenu()};
 b.querySelectorAll('[data-to]').forEach(x=>x.onclick=()=>{$('modal').classList.add('hide');startAir(from,x.dataset.to)})}
function noise2(x,z){const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s)}
function vnoise(x,z){const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf);return lerp(lerp(noise2(xi,zi),noise2(xi+1,zi),u),lerp(noise2(xi,zi+1),noise2(xi+1,zi+1),u),v)}
function terrH(x,z){let h=0,a=1,f=1/900;for(let i=0;i<5;i++){h+=a*vnoise(x*f+11,z*f-7);a*=.5;f*=2.05}h=(h-.44)*560;
 const d1=Math.max(0,Math.hypot(x*0.6,(z-0)*0.25)-260),d2=Math.max(0,Math.hypot(x*0.6,(z+AIR.D)*0.25)-260);const flat=Math.min(1,Math.min(d1,d2)/700);return h*flat*flat-1*(1-flat)}
const LNC=h=>'#'+new THREE.Color(h).convertSRGBToLinear().getHexString();let SKYM=null;
function skyM(){if(SKYM)return SKYM;const m=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.75,metalness:.05});m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvec4 wpp=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nwpp=instanceMatrix*wpp;\n#endif\nvWP=(modelMatrix*wpp).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}').replace('#include <color_fragment>','#include <color_fragment>\nif(abs(vWN.y)<.5){vec2 q=vec2(abs(vWN.x)>abs(vWN.z)?vWP.z:vWP.x,vWP.y);vec2 c=floor(q/vec2(4.,3.4));vec2 f=fract(q/vec2(4.,3.4));float w=step(.18,f.x)*step(f.x,.82)*step(.25,f.y)*step(f.y,.85);vec3 gl=mix(vec3(.12,.17,.24),vec3(.36,.48,.6),f.y*.7);float lit=step(.88,h1(c));gl=mix(gl,vec3(.95,.82,.5),lit*.8);diffuseColor.rgb=mix(diffuseColor.rgb,gl,w*.92);diffuseColor.rgb*=.9+.1*h1(floor(q/vec2(40.,30.)));}else diffuseColor.rgb*=.62;')};SKYM=m;return m}
function cargoAirport(name,z0,company){const g=new THREE.Group();g.position.set(0,0,z0);
 const asph=PH.asph.clone();asph.needsUpdate=true;asph.repeat.set(12,240);const rw=new THREE.Mesh(new THREE.PlaneGeometry(50,1900),M('#7d7d7d',{map:asph,roughness:.9}));rw.rotation.x=-PI/2;rw.position.y=.15;rw.receiveShadow=true;g.add(rw);
 const W=M('#f4f4f0',{roughness:.6}),Y=M('#f2c230',{roughness:.6});const strip=(w,l,x,z,m,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,l),m||W);o.rotation.x=-PI/2;o.rotation.z=ry||0;o.position.set(x,.2,z);g.add(o)};
 for(let z=-880;z<880;z+=60)strip(1.2,30,0,z);for(const sx of [-1,1])strip(.9,1900,sx*23.5,0);
 for(const e of [-1,1]){for(let i=0;i<8;i++)for(const sx of [-1,1])strip(1.8,30,sx*(4+i*2.4),e*920);strip(46,3,0,e*900);for(const sx of [-1,1])for(let k=0;k<3;k++)strip(1.8,22,sx*(10+k*2.6),e*(800-k*70));}
 const lg=new THREE.SphereGeometry(.35,8,6);const lw=[],lr=[],lgreen=[],la=[];for(let z=-940;z<=940;z+=30)for(const sx of [-1,1])lw.push({x:sx*26,y:.4,z});for(const sx of [-1,1])for(let i=-10;i<=10;i++){lgreen.push({x:i*2.4,y:.4,z:-952});lr.push({x:i*2.4,y:.4,z:952})}
 for(const e of [1,-1])for(let k=1;k<=12;k++)for(let i=-3;i<=3;i++)la.push({x:i*3,y:.6,z:e*(950+k*30)});
 const em=(c,i)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i});[[lw,'#fff6d8',1.6],[lgreen,'#38ff6a',1.8],[lr,'#ff3030',1.8],[la,'#fff1b0',2.2]].forEach(([L,c,i])=>{const im=new THREE.InstancedMesh(lg,em(c,i),L.length);L.forEach((o,k)=>{_m.makeTranslation(o.x,o.y,o.z);im.setMatrixAt(k,_m)});g.add(im)});
 const papi=new THREE.Group();for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(1.2,.8,.8),M('#333'));b.position.set(-34-i*2.2,.6,-760);papi.add(b);const l=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),em(i<2?'#ffffff':'#ff3030',2));l.position.set(-34-i*2.2,.8,-760.45);papi.add(l)}g.add(papi);
 const conc=M('#b9b6ae',{map:PH.pave,roughness:.95});const ap=new THREE.Mesh(new THREE.PlaneGeometry(260,420),M('#a7a59f',{roughness:.95}));ap.rotation.x=-PI/2;ap.position.set(190,.12,120);g.add(ap);
 const tw=new THREE.Mesh(new THREE.PlaneGeometry(26,150),M('#6e6e6e',{map:asph,roughness:.9}));tw.rotation.x=-PI/2;tw.rotation.z=PI/2;tw.position.set(85,.14,-60);g.add(tw);const tw2=tw.clone();tw2.position.z=300;g.add(tw2);
 for(const z of [-60,300])strip(.6,140,85,z,Y,PI/2);
 // kargo terminali / hangar
 const han=new THREE.Group();han.position.set(300,0,120);const hb=new THREE.Mesh(new THREE.BoxGeometry(70,24,180),M('#d9dde1',{roughness:.5,metalness:.3}));hb.position.y=12;hb.castShadow=true;han.add(hb);
 const roof=new THREE.Mesh(new THREE.CylinderGeometry(36,36,180,24,1,false,0,PI),M('#9aa3ab',{roughness:.4,metalness:.5}));roof.rotation.z=PI/2;roof.rotation.y=PI/2;roof.scale.set(1,1,.35);roof.position.y=24;han.add(roof);
 for(let i=0;i<3;i++){const d=new THREE.Mesh(new THREE.PlaneGeometry(2,1),M('#5e6870'));d.scale.set(1,1,1);d.geometry=new THREE.PlaneGeometry(40,18);d.position.set(-35.1,9,-55+i*55);d.rotation.y=-PI/2;han.add(d)}
 const sign=ctex(1024,192,(q,w,h)=>{q.fillStyle='#0d2238';q.fillRect(0,0,w,h);q.fillStyle='#ffb21a';q.font='800 96px Barlow,Arial';q.textAlign='center';q.fillText('✈ '+(company||'PARCEL RUSH')+' CARGO',w/2,128)});const sg=new THREE.Mesh(new THREE.PlaneGeometry(120,22),new THREE.MeshBasicMaterial({map:sign}));sg.position.set(-35.3,30,0);sg.rotation.y=-PI/2;han.add(sg);g.add(han);
 // kule
 const tower=new THREE.Group();tower.position.set(120,0,-300);const ts=new THREE.Mesh(new THREE.CylinderGeometry(4,5.5,46,16),M('#e8e6e0',{roughness:.6}));ts.position.y=23;ts.castShadow=true;tower.add(ts);const cab=new THREE.Mesh(new THREE.CylinderGeometry(9,7,8,8),new THREE.MeshPhysicalMaterial({color:'#2a4a62',roughness:.05,metalness:.4}));cab.position.y=50;tower.add(cab);const cr=new THREE.Mesh(new THREE.CylinderGeometry(9.6,9.6,1.6,8),M('#c9cdd2'));cr.position.y=54.6;tower.add(cr);const an=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,10,6),M('#d33'));an.position.y=60;tower.add(an);g.add(tower);
 // konteynerler, yükleyiciler
 const cg=new THREE.BoxGeometry(12,2.6,2.5),cl=['#c0392b','#1f6fb2','#2e8b57','#e67e22','#7f8c8d','#f1c40f'];const cs=[];for(let r=0;r<6;r++)for(let c=0;c<5;c++)for(let h=0;h<1+((r+c)%3);h++)cs.push({x:250+c*13,y:1.3+h*2.6,z:-40-r*3.1,c:cl[(r*5+c+h)%6]});const ci=new THREE.InstancedMesh(cg,M('#ffffff',{roughness:.6,metalness:.2}),cs.length);cs.forEach((o,k)=>{_m.makeTranslation(o.x,o.y,o.z);ci.setMatrixAt(k,_m);ci.setColorAt(k,_c.set(o.c))});ci.castShadow=true;g.add(ci);
 const ul=new THREE.BoxGeometry(3,1.6,3);const us=[];for(let i=0;i<14;i++)us.push({x:200+(i%7)*7,y:.8,z:230+Math.floor(i/7)*6});const ui=new THREE.InstancedMesh(ul,M('#b8bfc6',{metalness:.6,roughness:.35}),us.length);us.forEach((o,k)=>{_m.makeTranslation(o.x,o.y,o.z);ui.setMatrixAt(k,_m)});g.add(ui);
 for(let i=0;i<4;i++){const t=new THREE.Group();const b1=new THREE.Mesh(new THREE.BoxGeometry(2.4,2,5),M(i%2?'#f2c230':'#e8e8e8'));b1.position.y=1.3;t.add(b1);const cb=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.4,1.6),M('#333'));cb.position.set(0,2.6,-1.6);t.add(cb);t.position.set(170+i*14,0,40);t.rotation.y=i*.3;g.add(t)}
 // rüzgar tulumu
 const ws=new THREE.Group();ws.position.set(-60,0,-650);const wp=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,8,6),M('#ddd'));wp.position.y=4;ws.add(wp);const wc=new THREE.Mesh(new THREE.ConeGeometry(.9,5,12,1,true),M('#ff6a1a',{side:THREE.DoubleSide}));wc.rotation.z=PI/2;wc.position.set(2.5,7.6,0);ws.add(wc);g.add(ws);AIR.sock=wc;
 // çit ve isim
 const fz=[];for(let z=-1050;z<=1050;z+=6)for(const x of [-140,420])fz.push({x,z});const fp=new THREE.InstancedMesh(new THREE.BoxGeometry(.15,2.4,.15),M('#888'),fz.length);fz.forEach((o,k)=>{_m.makeTranslation(o.x,1.2,o.z);fp.setMatrixAt(k,_m)});g.add(fp);
 const nm=ctex(1024,160,(q,w,h)=>{q.fillStyle='rgba(13,34,56,.92)';q.fillRect(0,0,w,h);q.fillStyle='#fff';q.font='800 84px Barlow,Arial';q.textAlign='center';q.fillText(name.toLocaleUpperCase(TR?'tr-TR':'en-US')+' '+LL('HAVALİMANI','AIRPORT'),w/2,112)});const ns=new THREE.Mesh(new THREE.PlaneGeometry(60,9.4),new THREE.MeshBasicMaterial({map:nm,side:THREE.DoubleSide}));ns.position.set(120,64,-300);g.add(ns);AIR.labels.push(ns);
 // kentsel siluet
 const bs=[];for(let i=0;i<200&&bs.length<120;i++){const a=Math.random()*PI*2,r=1300+Math.random()*900;const bx=Math.cos(a)*r+600,bz=Math.sin(a)*r*0.6;if(Math.abs(bx)<520&&Math.abs(bz)<1300)continue;bs.push({x:bx,y:0,z:bz,sx:16+Math.random()*30,sy:12+Math.random()*60,sz:16+Math.random()*30,c:LNC(['#d9cbb0','#c98f73','#a9b8c6','#e8dcc2','#8fa3b8','#b5713d','#d4a373','#9aa5ad','#6f8fa8'][i%9])})}const bg=new THREE.BoxGeometry(1,1,1);bg.translate(0,.5,0);const bi=new THREE.InstancedMesh(bg,skyM(),bs.length);bs.forEach((o,k)=>{_m.compose(_p.set(o.x,terrH(o.x,o.z+z0)-2,o.z),_q.identity(),_s.set(o.sx,o.sy,o.sz));bi.setMatrixAt(k,_m);bi.setColorAt(k,_c.set(o.c))});g.add(bi);
 return g}
function buildAirWorld(){if(AIR.grp)S.remove(AIR.grp);const g=new THREE.Group();AIR.grp=g;AIR.labels=[];S.add(g);const D=AIR.D;
 const seg=180,size=9000;const geo=new THREE.PlaneGeometry(size,size,seg,seg);geo.rotateX(-PI/2);geo.translate(0,0,-D/2);const pos=geo.attributes.position;const col=new Float32Array(pos.count*3);
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);const h=terrH(x,z);pos.setY(i,h);const c=h<-10?[.85,.8,.62]:h<70?[.62,.78,.5]:h<170?[.8,.8,.66]:h<260?[.72,.68,.62]:[1.25,1.25,1.25];col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2]}
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();const gt=PH.ground.clone();gt.needsUpdate=true;gt.repeat.set(420,420);const tm=new THREE.Mesh(geo,M('#ffffff',{map:gt,vertexColors:true,roughness:1}));tm.receiveShadow=true;g.add(tm);
 const wat=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.MeshPhysicalMaterial({color:'#1d5677',roughness:.12,metalness:.2}));wat.rotation.x=-PI/2;wat.position.set(0,-14,-D/2);g.add(wat);
 const fromN=(CITY_LIST.find(c=>c.k===AIR.from)||{}).name||'',toN=(CITY_LIST.find(c=>c.k===AIR.to)||{}).name||'';const co=ST.company?ST.company.toLocaleUpperCase(TR?'tr-TR':'en-US'):'PARCEL RUSH';
 g.add(cargoAirport(fromN,0,co));const a2=cargoAirport(toN,-D,co);a2.rotation.y=0;g.add(a2);
 // halkalar
 AIR.rings=[];const n=8;for(let i=1;i<=n;i++){const z=-1100-(D-2400)*i/(n+1),x=Math.sin(i*1.7)*380,base=Math.max(terrH(x,z),0);const y=base+130+((i*53)%120);const r=new THREE.Mesh(new THREE.TorusGeometry(26,2.2,10,40),new THREE.MeshStandardMaterial({color:'#ffb21a',emissive:'#ff8a00',emissiveIntensity:.9,transparent:true,opacity:.9}));r.position.set(x,y,z);g.add(r);AIR.rings.push(r)}
 // bulut kümeleri
 const ct=ctex(256,256,(q,w,h)=>{const gr=q.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.5,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)});
 const cm=new THREE.SpriteMaterial({map:ct,transparent:true,depthWrite:false,opacity:.85});for(let i=0;i<70;i++){const cx=(Math.random()-.5)*3000,cz=-Math.random()*D*1.2+400,cy=320+Math.random()*260;for(let k=0;k<5;k++){const sp=new THREE.Sprite(cm);sp.position.set(cx+(Math.random()-.5)*160,cy+(Math.random()-.5)*40,cz+(Math.random()-.5)*160);const s=120+Math.random()*140;sp.scale.set(s,s*.55,1);g.add(sp)}}}
function planeModel(){const G=AIR.pmodel;const sc=G.scene.clone(true);const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());
 // gövde z ekseninde, burun -z
 if(sz.x>sz.z){sc.rotation.y=PI/2;root.updateMatrixWorld(true)}b=new THREE.Box3().setFromObject(root);sz=b.getSize(new THREE.Vector3());root.scale.setScalar(68/Math.max(sz.z,sz.x));root.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);
 const acc=new THREE.Color(ST.paint.van&&ST.paint.van!=='#f4f4f1'?ST.paint.van:'#ffb21a').convertSRGBToLinear();sc.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;if(/^747_|B747_400/.test(m.material.name)){m.material=m.material.clone();m.material.map=null;m.material.color.set('#f4f5f6').convertSRGBToLinear();m.material.roughness=.22;m.material.metalness=.45;m.material.envMapIntensity=1.2}if(/^wing$|vehicle_generic_detail2/.test(m.material.name)){m.material=m.material.clone();m.material.metalness=.6;m.material.roughness=.3}if(/glasswindows|jet_windows/.test(m.material.name)){m.material=m.material.clone();m.material.roughness=.05;m.material.metalness=.8}if(m.material.map)m.material.map.anisotropy=8;m.receiveShadow=true;if(/wingtip/.test(m.material.name)){m.material=m.material.clone();m.material.map=null;m.material.color.copy(acc)}});
 const g=new THREE.Group();g.add(root);const s=new THREE.MeshStandardMaterial({map:LIV.tex,roughness:.35,polygonOffset:true,polygonOffsetFactor:-2});for(const sx of [-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(22,3.4),s);d.position.set(sx*3.3,6.2,4);d.rotation.y=sx*PI/2;g.add(d)}
 const tail=new THREE.Mesh(new THREE.PlaneGeometry(7,6),new THREE.MeshStandardMaterial({color:acc,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));tail.rotation.y=PI/2;tail.position.set(0,15,30);g.add(tail);
 // burun -z mi kontrol: kanat ucu genelde ortadan geride; motorlar önde değilse çevir
 planeFx(g,root);return g}
async function startAir(from,to){AIR.from=from;AIR.to=to;const km=kmBetween(from,to);AIR.D=clamp(Math.round(km*4.2),3800,7600);AIR.pay=airPay(km);
 if(!AIR.pmodel)AIR.pmodel=await ldM('models/v_plane.json');$('menu').classList.add('hide');$('hud').classList.remove('hide');
 world.visible=false;for(const c of traffic)c.obj.visible=false;if(pedMesh)pedMesh.forEach(m=>m.visible=false);RIGPOOL.forEach(r=>r.h.visible=false);van.grp.visible=false;if(mk)mk.visible=false;if(depotMk)depotMk.visible=false;
 S.fog=new THREE.Fog(new THREE.Color('#cfdbe6'),1500,6500);S.background=new THREE.Color('#cfdbe6');if(!SKY)makeSky();SKY.material.uniforms.top.value.set('#3f7fc4').convertSRGBToLinear();SKY.material.uniforms.hor.value.set('#d4e0ea').convertSRGBToLinear();cam.far=9000;cam.updateProjectionMatrix();buildAirWorld();if(AIR.plane)S.remove(AIR.plane);AIR.plane=planeModel();S.add(AIR.plane);
 $('camB').classList.remove('hide');$('resetB').classList.add('hide');ACAM.yaw=0;ACAM.pitch=.2;ACAM.zoom=1;ACAM.idle=9;if(!ST.set.camHint){ST.set.camHint=1;save();setTimeout(()=>toast('🎥 '+LL('Ekranı sürükleyerek kamera açısını ayarla','Drag the screen to move the camera')),5200)}$('cH').classList.add('hide');AIR.x=0;AIR.z=900;AIR.y=0;AIR.yaw=0;AIR.pitch=0;AIR.roll=0;AIR.v=0;AIR.vy=0;AIR.phase='ground';AIR.ri=0;AIR.got=0;AIR.t=0;AIR.crash=0;AIR.on=true;game=true;SND.setVehicle('plane');
 job.time=Math.round(AIR.D/70+60);$('hBox').textContent='📦 '+LL('Hava','Air');toast('✈️ '+LL('▲ basılı tut: hızlan ve kalk!','Hold ▲ to accelerate and take off!'))}
function endAir(win,msg){setTimeout(layoutHud,50);$('toast').classList.remove('on');$('camB').classList.add('hide');$('resetB').classList.remove('hide');$('cH').classList.remove('hide');AIR.on=false;AIR._md=null;$('cG').textContent='▲';$('cB').textContent='⏴';game=false;SND.mute();const b=$('mbox');let stars=0,earn=0;if(win){const vs=Math.abs(AIR.touchVy||0);stars=vs<2.5?3:vs<5?2:1;earn=Math.round(AIR.pay*(1+.12*AIR.got)*[0,.8,1,1.3][stars]);ST.coins+=earn;ST.xp+=20+10*stars;save()}
 b.innerHTML=`<h2>${win?'🛬 '+LL('Teslim edildi!','Delivered!'):'💥 '+(msg||LL('Uçuş başarısız','Flight failed'))}</h2>${win?`<div style="font-size:22px">${'⭐'.repeat(stars)}</div><div style="margin:6px 0">${LL('Halkalar','Rings')}: <b>${AIR.got}/${AIR.rings.length}</b> · ${LL('Kazanç','Earned')}: <b>🪙 ${earn}</b></div>`:''}
 <div class="row btns" style="justify-content:center;gap:10px;margin-top:10px">${win&&earn>0?`<button class="btn" id="aX2" style="background:#2fbf5a">🎬 x2 · +${earn} 🪙</button>`:''}<button class="btn" id="aAgain">${win?LL('Yeni uçuş','New flight'):LL('Tekrar dene','Retry')}</button><button class="btn g" id="aMenu">${T('Cities')}</button></div>`;$('modal').classList.remove('hide');updHud();
 x2Btn('aX2',earn,()=>{});
 $('aAgain').onclick=()=>{maybeInter();$('modal').classList.add('hide');if(win)openAirMenu();else startAir(AIR.from,AIR.to)};$('aMenu').onclick=()=>{$('modal').classList.add('hide');leaveAir();$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}}
function leaveAir(){$('camB').classList.add('hide');$('resetB').classList.remove('hide');$('cH').classList.remove('hide');cam.up.set(0,1,0);TRAIL.pool.forEach(p=>{p.s.visible=false;p.age=9});AIR.on=false;AIR._md=null;$('cG').textContent='▲';$('cB').textContent='⏴';if(AIR.grp){S.remove(AIR.grp);AIR.grp=null}if(AIR.plane){S.remove(AIR.plane);AIR.plane=null}world.visible=true;for(const c of traffic)c.obj.visible=true;if(pedMesh)pedMesh.forEach(m=>m.visible=true);van.grp.visible=true;if(depotMk)depotMk.visible=true;cam.far=1400;cam.updateProjectionMatrix();SND.setVehicle(ST.veh);if(CD&&city){const hz=S.background;S.fog=new THREE.Fog(hz,190,620)}}
const _aq=new THREE.Quaternion(),_ae=new THREE.Euler(0,0,0,'YXZ');
function airTick(dt,t){const A=AIR;if(!A.plane||!game)return;const climb=IN.g?1:0,dive=IN.b?1:0,st=(IN.r?1:0)-(IN.l?1:0);A.t+=dt;
 if(game&&!A.crash){job.time-=dt;if(job.time<=0){endAir(false,LL('Süre doldu','Time\'s up'));return}}
 const gh=terrH(A.x,A.z),onRw=Math.abs(A.x)<26&&(Math.abs(A.z)<950||Math.abs(A.z+A.D)<950);
 if(A.phase==='ground'){if(climb)A.v+=dt*13;else A.v=Math.max(0,A.v-dt*6);A.yaw-=st*dt*.25*Math.min(1,A.v/20);A.pitch=lerp(A.pitch,A.v>72?.16:0,dt*2);A.roll=lerp(A.roll,0,dt*4);
  if(A.v>78&&climb){A.phase='air';A.vy=4;A.tko=A.t;toast('🛫 '+LL('Kalkış! ⬆ yüksel, ⬇ alçal — halkalardan geç','Airborne! ⬆ climb, ⬇ dive — fly through the rings'))}A.y=0}
 else if(A.phase==='air'){const tv=118;A.v=lerp(A.v,tv-(dive?-14:0),dt*.4);A.roll=lerp(A.roll,-st*.7,dt*2.2);A.yaw+=A.roll*dt*.45;const tp=climb?.28:dive?-.3:0;A.pitch=lerp(A.pitch,tp,dt*1.6);A.vy=lerp(A.vy,Math.sin(A.pitch)*A.v,dt*2);A.y+=A.vy*dt;
  if(A.y<gh+3&&(A.t-(A.tko||0)<6||(Math.abs(A.x)<26&&Math.abs(A.z)<950))&&!(onRw&&Math.abs(A.z+A.D)<950)){A.y=Math.max(A.y,gh+.01);if(A.vy<0)A.vy=0}
  else if(A.y<gh+3){if(onRw&&Math.abs(A.z+A.D)<950&&A.vy>-9&&Math.abs(A.roll)<.35){A.phase='landed';A.touchVy=A.vy;A.y=0;toast('🛬 '+LL('Teker koydun! ⏴ ile fren yap','Touchdown! Brake with ⏴'))}else{crashAir();return}}}
 else if(A.phase==='landed'){A.v=Math.max(0,A.v-dt*(dive?16:5));A.pitch=lerp(A.pitch,0,dt*3);A.roll=lerp(A.roll,0,dt*4);A.yaw-=st*dt*.2*Math.min(1,A.v/20);A.y=0;if(A.v<2){endAir(true);return}}
 if(A.phase==='crash'){A.crash-=dt;if(A.crash<=0){endAir(false,LL('Uçak düştü!','Crashed!'));return}}
 else{A.x-=Math.sin(A.yaw)*Math.cos(A.pitch)*A.v*dt;A.z-=Math.cos(A.yaw)*Math.cos(A.pitch)*A.v*dt}
 if(A.y>1400)A.y=1400;
 // halkalar
 const r=A.rings[A.ri];if(r){const dx=A.x-r.position.x,dy=A.y+6-r.position.y,dz=A.z-r.position.z;if(Math.abs(dz)<8){if(Math.hypot(dx,dy)<28){A.got++;SND.coin();toast('⭕ '+LL('Halka','Ring')+' '+A.got+'/'+A.rings.length+' +6s');job.time+=6;r.material.color.set('#3aff7a');r.material.emissive.set('#00c040')}else r.material.opacity=.25;A.ri++}else if(A.z<r.position.z-20){r.material.opacity=.25;A.ri++}}
 A.rings.forEach((q,i)=>{q.rotation.z=t*.6+i});if(AIR.sock)AIR.sock.rotation.x=Math.sin(t*1.3)*.15;
 _ae.set(A.pitch,A.yaw,A.roll,'YXZ');A.plane.quaternion.setFromEuler(_ae);A.plane.position.set(A.x,A.y+(A.phase==='crash'?0:0),A.z);
 // kamera (modlar: 0 takip, 1 uzak takip, 2 kanat, 3 sinematik) — ekranı sürükle: açı, iki parmak: yakınlaştır
 const cm=(ST.set.airCam|0)%4,_pq=A.plane.quaternion;let want,look;ACAM.idle+=dt;
 if(cm===2){want=new THREE.Vector3(24,9,14).applyQuaternion(_pq).add(A.plane.position);look=new THREE.Vector3(0,4,-70).applyQuaternion(_pq).add(A.plane.position)}
 else if(cm===3){const ang=A.t*.18+ACAM.yaw;want=new THREE.Vector3(A.x+Math.sin(ang)*105*ACAM.zoom,A.y+18+Math.sin(A.t*.3)*8,A.z+Math.cos(ang)*105*ACAM.zoom);look=new THREE.Vector3(A.x,A.y+5,A.z)}
 else{if(ACAM.idle>5){ACAM.yaw*=1-Math.min(1,dt*.8)}const d=(cm===1?140:78)*ACAM.zoom,py=ACAM.pitch,yw=A.yaw+ACAM.yaw;want=new THREE.Vector3(A.x+Math.sin(yw)*Math.cos(py)*d,A.y+8+Math.sin(py)*d,A.z+Math.cos(yw)*Math.cos(py)*d);look=new THREE.Vector3(A.x-Math.sin(A.yaw)*(ACAM.idle<5?0:25),A.y+7,A.z-Math.cos(A.yaw)*(ACAM.idle<5?0:25))}
 want.y=Math.max(want.y,terrH(want.x,want.z)+6);
 if(A.t<.1||A._cm!==cm){camPos.copy(want);A._cm=cm}else camPos.lerp(want,Math.min(1,dt*(cm===2?12:ACAM.idle<.3?10:3)));cam.position.copy(camPos);
 if(cm===2){cam.up.set(0,1,0).applyQuaternion(_pq)}else cam.up.set(0,1,0);cam.lookAt(look);
 {const fov=(cam.aspect<1.5?68:58)+(A.phase==='air'?Math.min(8,Math.max(0,(A.v-80)*.12)):0);if(Math.abs(cam.fov-fov)>.05){cam.fov=lerp(cam.fov,fov,Math.min(1,dt*2));cam.updateProjectionMatrix()}}
 if(SKY){SKY.position.copy(cam.position);SKY.material.uniforms.tm.value=t}
 airFx(dt,t);
 sun.position.set(A.x+80,A.y+200,A.z+60);sun.target.position.set(A.x,A.y,A.z);
 // HUD
 const tg=A.ri<A.rings.length&&A.phase==='air'?A.rings[A.ri].position:new THREE.Vector3(0,0,-A.D+800);const dx=tg.x-A.x,dz=tg.z-A.z;const ang=Math.atan2(dx,-dz);$('arrow').querySelector('svg').style.transform=`rotate(${ang+A.yaw}rad)`;const dist=Math.hypot(dx,dz);$('dist').textContent=fmtD(dist);
 $('hTime').textContent='⏱ '+fmtT(job.time);{const mph=ST.set.unit==='mph';$('speed').innerHTML=(mph?Math.round(A.v*2.237):Math.round(A.v*3.6))+`<small>${mph?'mph':'km/h'} · ⛰ ${mph?Math.round(Math.max(0,A.y)*3.281)+' ft':Math.round(Math.max(0,A.y))+' m'}</small>`}
 {const md=A.phase==='air'?'air':'gnd';if(A._md!==md){A._md=md;const lb=(ic,t)=>`<span style="display:flex;flex-direction:column;align-items:center;line-height:1">${ic}<small style="font-size:11px;font-weight:800;margin-top:3px;letter-spacing:.3px">${t}</small></span>`;if(md==='air'){$('cG').innerHTML=lb('⬆',LL('YÜKSEL','CLIMB'));$('cB').innerHTML=lb('⬇',LL('ALÇAL','DIVE'))}else{$('cG').innerHTML=lb('▲',LL('GAZ','GAS'));$('cB').innerHTML=lb('⏴',LL('FREN','BRAKE'))}}}
 const toN=(CITY_LIST.find(c=>c.k===A.to)||{}).name||'';$('task').innerHTML=A.phase==='ground'?'🛫 '+(A.v<1?LL('GAZ\'a basılı tut: hızlan, kalk','Hold GAS to take off'):LL('GAZ\'a basılı tut · kalkış hızı','Hold GAS · takeoff speed')+(ST.set.unit==='mph'?` <b>${Math.round(A.v*2.237)}/175</b> mph`:` <b>${Math.round(A.v*3.6)}/281</b> km/h`)):A.ri<A.rings.length&&A.phase==='air'?`⭕ ${LL('Halka','Ring')} <b>${A.ri+1}/${A.rings.length}</b> · ⬆ ${LL('yüksel','climb')} ⬇ ${LL('alçal','dive')}`:`🛬 <b>${toN}</b> ${LL('pistine in — hizalan, yavaşça alçal','runway — line up, descend gently')}`;
 SND.engine(A.v/5,climb||A.phase==='ground'&&climb,false);drawAirMap()}
const GLOWT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function glow(col,sz){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWT,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.scale.setScalar(sz);return m}
function planeFx(g,root){const b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());const hx=sz.x/2,wy=sz.y*.3,wz=7;
 const L=glow('#ff2a2a',5),Rr=glow('#2aff5a',5);L.position.set(-hx+.6,wy,wz);Rr.position.set(hx-.6,wy,wz);const tail=glow('#ffffff',4);tail.position.set(0,sz.y*.92,b.max.z-1.5);
 const sL=glow('#ffffff',9),sR=glow('#ffffff',9);sL.position.copy(L.position);sR.position.copy(Rr.position);const bea=glow('#ff3030',6);bea.position.set(0,sz.y*.62,-6);const bea2=glow('#ff3030',6);bea2.position.set(0,-.2,2);
 const land=glow('#fff6d8',10);land.position.set(0,1.5,-30);[L,Rr,tail,sL,sR,bea,bea2,land].forEach(o=>g.add(o));
 const gear=[];root.traverse(m=>{if(m.isMesh&&/^wheel$/.test(m.material&&m.material.name))gear.push(m)});
 g.userData.fx={sL,sR,Rr,bea,bea2,land,gear,tipL:new THREE.Vector3(-hx+1,wy,wz+1),tipR:new THREE.Vector3(hx-1,wy,wz+1)}}
const TRAIL={pool:[],i:0,acc:0};
function airFx(dt,t){const A=AIR;const fx=A.plane&&A.plane.userData.fx;if(!fx)return;
 const st=(t*1.1)%1;fx.sL.visible=fx.sR.visible=st<.06;const wingCam=(ST.set.airCam|0)%4===2;if(wingCam)fx.sR.visible=false;fx.Rr.visible=!wingCam;fx.bea.material.opacity=fx.bea2.material.opacity=.4+.6*Math.max(0,Math.sin(t*6.3));
 const gearDown=A.phase!=='air'||A.y<70;for(const m of fx.gear)m.visible=gearDown;fx.land.visible=A.y<300&&A.phase!=='crash';
 if(!TRAIL.pool.length){for(let i=0;i<70;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWT,color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));s.visible=false;S.add(s);TRAIL.pool.push({s,age:9})}}
 TRAIL.acc+=dt;const emit=A.phase==='air'&&A.v>95&&A.y>40;while(TRAIL.acc>.05){TRAIL.acc-=.05;if(!emit)continue;for(const tip of [fx.tipL,fx.tipR]){const p=TRAIL.pool[TRAIL.i++%TRAIL.pool.length];p.s.position.copy(tip).applyMatrix4(A.plane.matrixWorld);p.age=0;p.s.visible=true}}
 for(const p of TRAIL.pool){if(p.age>=1.7){p.s.visible=false;continue}p.age+=dt;p.s.material.opacity=Math.max(0,.55*(1-p.age/1.7));p.s.scale.setScalar(1.2+p.age*3.5)}}
function crashAir(){const A=AIR;A.phase='crash';A.crash=2.2;A.v=0;SND.hit();SND.hit();const f=new THREE.Mesh(new THREE.SphereGeometry(18,16,10),new THREE.MeshBasicMaterial({color:'#ff7a1a',transparent:true,opacity:.8}));f.position.set(A.x,A.y+5,A.z);AIR.grp.add(f);let k=0;const iv=setInterval(()=>{k+=.05;f.scale.setScalar(1+k*2);f.material.opacity=Math.max(0,.8-k);if(k>1)clearInterval(iv)},30)}
function drawAirMap(){const W=mm.width,A=AIR;mg.save();mg.fillStyle='#4d6b45';mg.fillRect(0,0,W,W);mg.translate(W/2,W/2);mg.rotate(A.yaw);const s=W/2/3200;mg.scale(s,s);mg.translate(-A.x,-A.z);mg.fillStyle='#333';mg.fillRect(-25,-950,50,1900);mg.fillRect(-25,-A.D-950,50,1900);mg.fillStyle='#ffb21a';A.rings.forEach((r,i)=>{if(i>=A.ri){mg.beginPath();mg.arc(r.position.x,r.position.z,60,0,7);mg.fill()}});mg.restore();mg.fillStyle='#fff';mg.beginPath();mg.moveTo(W/2,W/2-10);mg.lineTo(W/2+7,W/2+8);mg.lineTo(W/2-7,W/2+8);mg.fill()}

// ---------- loop ----------
let last=performance.now();function layoutHud(){const ar=$('arrow');if(!ar||!ar.offsetWidth)return;const tr=Math.max($('top').getBoundingClientRect().right,...[...$('top').children].filter(e=>e.offsetWidth).map(e=>e.getBoundingClientRect().right)),aw=ar.offsetWidth,L2=e=>e&&e.offsetWidth?e.getBoundingClientRect().left:1e9,ml=Math.min(L2($('mm')),L2($('pauseB')),L2($('camB')),L2($('resetB')));let x=Math.max(innerWidth/2,tr+aw/2+10);x=Math.min(x,ml-aw/2-10);ar.style.left=x+'px';const tb=$('top').getBoundingClientRect();if(x-aw/2<tb.right+4){ar.style.top=(tb.bottom+6)+'px';ar.style.left=(ml-aw/2-10)+'px'}else ar.style.top=''}let LH=0;
let PF={n:0,s:0,done:0};function loop(now){requestAnimationFrame(loop);if(++LH%6===0)layoutHud();{const el=R.domElement;if(el.clientWidth+'x'+el.clientHeight!==RSZ)resize()}const rdt=(now-last)/1000;const dt=Math.min(.05,rdt);last=now;const t=now/1000;
 if(game&&CD&&!PF.done&&rdt>0&&rdt<.5){PF.n++;PF.s+=rdt;if(PF.n>=150){const fps=PF.n/PF.s;PF.n=0;PF.s=0;const g=ST.set.gfx||'mid';if(fps<38&&g!=='low'){ST.set.gfx=g==='high'?'mid':'low';applyGfx();save()}else PF.done=1}}
 if(AIR.on){airTick(dt,t);R.render(S,cam);return}
 if(game&&CD){step(dt);hud()}SND.engine(van.v,IN.g&&game,IN.b&&game);
 if(CD){tickTraffic(game?dt:0,t);tickPeds(dt,t);if(mk&&mk.visible){mk.userData.box.position.y=3+Math.sin(t*3)*.4;mk.userData.box.rotation.y=t;mk.children[1].scale.setScalar(1+Math.sin(t*4)*.06)}
  CAMO.idle+=dt;if(CAMO.idle>2&&Math.abs(van.v)>1){CAMO.yaw*=1-Math.min(1,dt*1.8);CAMO.pitch=lerp(CAMO.pitch,.42,dt*1.5)}
  const yaw=van.yaw+CAMO.yaw,fx=-Math.sin(yaw),fz=-Math.cos(yaw);const dist=CAMO.dist+Math.abs(van.v)*.1;const hd=Math.cos(CAMO.pitch)*dist,up=1.5+(van.alt||0)+Math.sin(CAMO.pitch)*dist;
  const want=new THREE.Vector3(van.x-fx*hd,up,van.z-fz*hd);let k=1;if(!(van.alt>12)){for(let t=.12;t<=1.001;t+=.08){if(hitBuilding(van.x-fx*hd*t,van.z-fz*hd*t)>=0){k=Math.max(.22,t-.1);break}}if(k<1){const h=1.6+(van.alt||0)+(up-1.5-(van.alt||0))*k*.8;want.set(van.x-fx*hd*k,h,van.z-fz*hd*k)}}van._occ=k<1;
  if(camInit){camPos.copy(want);camInit=false}else camPos.lerp(want,Math.min(1,dt*(ptr.size||van._occ?12:4)));if(!(van.alt>12)){const cx=camPos.x,cz=camPos.z;if(hitBuilding(cx,cz)>=0)camPos.copy(want)}cam.position.copy(camPos);{const fv=(innerWidth/innerHeight<1.5?68:58)+Math.min(12,Math.abs(van.v)*.45);if(Math.abs(cam.fov-fv)>.05){cam.fov=lerp(cam.fov,fv,Math.min(1,dt*3));cam.updateProjectionMatrix()}}camLook.set(van.x-Math.sin(van.yaw)*3,1.4+(van.alt||0),van.z-Math.cos(van.yaw)*3);cam.lookAt(camLook);
  if(SKY){SKY.position.copy(cam.position);SKY.material.uniforms.tm.value=t}sun.position.set(van.x+60,120,van.z+40);
  for(const fl of BIRDS){const a=t*fl.sp+fl.ph,cx=van.x+Math.cos(a)*fl.r,cz=van.z+Math.sin(a)*fl.r,hd=Math.atan2(-Math.sin(a)*Math.sign(fl.sp),Math.cos(a)*Math.sign(fl.sp));const fx=Math.sin(hd),fz=Math.cos(hd);
   for(const b of fl.birds){const x=cx-fx*b.oz+fz*b.ox,z=cz-fz*b.oz-fx*b.ox;b.g.position.set(x,fl.h+Math.sin(t*.7+b.fp)*1.5,z);b.g.rotation.y=hd;const w=Math.sin(t*b.fs+b.fp)*.6;b.L.rotation.z=w;b.R.rotation.z=-w}}sun.target.position.set(van.x,0,van.z)}
 else{cam.position.set(Math.cos(t/4)*40,25,Math.sin(t/4)*40);cam.lookAt(0,0,0)}
 if(window.__FC){cam.position.set(...__FC[0]);cam.lookAt(...__FC[1]);if(SKY)SKY.position.copy(cam.position)}R.render(S,cam)}
requestAnimationFrame(loop);applyGfx();
window.PR={showTarget,ADS,x2Btn,endTrip,endAir,depot:()=>depot,cities:()=>CITY_LIST,game:()=>game,startAir,AIR,useVehicle,openGarage,openSettings,VEH,lmdbg:()=>{const o=world.children.filter(c=>c.userData&&c.userData.size);return o.map(c=>{const b=new THREE.Box3().setFromObject(c);return [c.position.toArray().map(Math.round),c.scale.x,b.min.toArray().map(Math.round),b.max.toArray().map(Math.round),c.visible]})},lm:()=>LANDMARKS,traffic:()=>traffic,drawLivery,ST,IN,van,job,CAMO,start:k=>{tab=(CITY_LIST.find(c=>c.k===k)||{}).tr?'tr':'w';renderMenu();const el=document.querySelector('.city[data-k="'+k+'"]');el&&el.click()},stops:()=>stops,busStops:()=>busStops,peds:()=>peds.length,tp:(x,z,y)=>{van.x=x;van.z=z;if(y!=null)van.yaw=y}};
})();
