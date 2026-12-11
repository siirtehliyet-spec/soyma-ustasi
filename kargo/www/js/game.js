// Parcel Rush: City Courier — real OpenStreetMap streets, arcade delivery driving.
(()=>{'use strict';
const PI=Math.PI,$=id=>document.getElementById(id),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
// ---------- language ----------
const TR=/^tr/i.test(navigator.language||'');
const DICT={'Pick a city and deliver parcels on its real streets':'Bir şehir seç, gerçek sokaklarında kargo dağıt','Türkiye':'Türkiye','World':'Dünya','Garage':'Garaj','Real streets · tap to drive':'Gerçek sokaklar · sürmek için dokun','Loading map…':'Harita yükleniyor…','Could not load map':'Harita yüklenemedi',
 'Best trip':'En iyi','Deliver to':'Teslimat','the marked address':'işaretli adres','Return to the':'Geri dön:','depot':'depo','parcels loaded — go!':'paket yüklendi — yola çık!','Delivered!':'Teslim edildi!','All delivered! Back to the depot 🏁':'Hepsi teslim! Depoya dön 🏁',
 'Careful! −2s ⏱':'Dikkat! −2sn ⏱','Bump! 💥':'Çarptın! 💥','Watch out for pedestrians! −3s':'Yayalara dikkat! −3sn','Trip complete!':'Tur tamamlandı!','Time\'s up!':'Süre doldu!','Earned this shift':'Bu turda kazanç','Next trip ▶':'Sonraki tur ▶','Try again':'Tekrar dene','Cities':'Şehirler','Paused':'Duraklatıldı','Resume':'Devam',
 'Upgrade your delivery van':'Kargo minibüsünü geliştir','Company name':'Firma adı','Shown on your van':'Minibüsünün üzerinde yazar','Close':'Kapat','Not enough coins 🪙':'Yeterli altın yok 🪙','Engine':'Motor','Top speed and acceleration':'Hız ve ivmelenme','Cargo space':'Kargo alanı','More parcels per trip':'Tur başına daha çok paket','Handling':'Yol tutuş','Sharper steering and grip':'Daha keskin direksiyon','trip':'tur',
 'Rotate your phone to landscape':'Telefonunu yatay çevir','Drag the screen to look around':'Etrafa bakmak için ekranı sürükle'};
const T=s=>TR&&DICT[s]?DICT[s]:s;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));
const CSTYLE={newyork:{f:'🇺🇸',pal:['#8d8f95','#a7a49c','#6f7681','#b9b2a5','#5d6670','#c2b8a7'],sky:'#9cc4e6'},london:{f:'🇬🇧',pal:['#9a5b45','#b78a6b','#c9b79d','#8c4c3b','#d6cbb6','#7d6a5b'],sky:'#a9bfd2'},paris:{f:'🇫🇷',pal:['#e2d6bd','#d8cab0','#cfc2a6','#e9dfca','#c7b89b','#ddd0b4'],sky:'#a8cbe6'},
 tokyo:{f:'🇯🇵',pal:['#c9ccd1','#8f969f','#e3e1dc','#6e7883','#b3a89a','#d9d4cb'],sky:'#b2d1ea'},berlin:{f:'🇩🇪',pal:['#a9aaa5','#c6c1b4','#8b8f92','#d3cdbf','#777d82','#b8b2a3'],sky:'#a7c0d6'},
 _tr:{f:'🇹🇷',pal:['#e8dcc6','#d9c3a0','#f0e6d4','#c9a57f','#e2cfb2','#b7a48b','#efe9df','#d1b28e'],sky:'#9fc6e8'}};
const cstyle=c=>CSTYLE[c.k]||CSTYLE._tr;
// ---------- save ----------
const KEY='pr_save_v1';let ST=null;try{ST=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!ST)ST={coins:0,best:{},up:{eng:0,cap:0,hand:0},deliv:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const UPS=[['eng','🚀 '+T('Engine'),T('Top speed and acceleration'),[0,400,1000,2200]],['cap','📦 '+T('Cargo space'),T('More parcels per trip'),[0,500,1300,2800]],['hand','🛞 '+T('Handling'),T('Sharper steering and grip'),[0,350,900,2000]]];
// ---------- renderer ----------
const cv=$('c');const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene();const cam=new THREE.PerspectiveCamera(60,1,.3,1400);
const hemi=new THREE.HemisphereLight('#dfefff','#6b6457',.78);S.add(hemi);
const sun=new THREE.DirectionalLight('#fff3dc',1.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-70;sc.right=70;sc.top=70;sc.bottom=-70;sc.near=1;sc.far=400;sun.shadow.bias=-.0006;S.add(sun);S.add(sun.target);
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.5?68:58;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
// ---------- textures ----------
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
const winTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,h-10,w,10);
 for(const x of [14,72]){const gr=g.createLinearGradient(0,22,0,98);gr.addColorStop(0,'#5c7389');gr.addColorStop(1,'#2a3846');g.fillStyle=gr;g.fillRect(x,24,42,70);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.strokeRect(x,24,42,70);g.beginPath();g.moveTo(x+21,24);g.lineTo(x+21,94);g.stroke();g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x-3,94,48,5)}},true);
winTex.repeat.set(1/4.2,1/3.4);
const shopTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#d9d4cc';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,70,0,250);gr.addColorStop(0,'#3d5366');gr.addColorStop(1,'#1d2833');g.fillStyle=gr;g.fillRect(14,78,150,170);g.fillStyle='#2b2f33';g.fillRect(180,92,62,156);
 g.fillStyle='rgba(255,240,200,.35)';g.fillRect(24,150,130,40);g.fillStyle='#fff';g.fillRect(0,20,w,46);g.fillStyle='rgba(0,0,0,.25)';for(let x=0;x<w;x+=32)g.fillRect(x,20,16,46);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,66,w,6);
 g.strokeStyle='#9a9590';g.lineWidth=4;g.strokeRect(14,78,150,170)},true);
const groundTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const v=200+Math.random()*55|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=2;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}},true);groundTex.repeat.set(300,300);
const paveTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=2;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}for(let i=0;i<500;i++){const v=215+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}},true);
const asphTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#3a3d42';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=40+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v+3})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}},true);
const posterTex=ctex(128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffb21a');gr.addColorStop(1,'#e2541b');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='800 30px Barlow,Arial';g.textAlign='center';g.fillText('📦',w/2,90);g.fillText('PARCEL',w/2,150);g.fillText('RUSH',w/2,186)});
// ---------- world ----------
let city=null,CD=null,world=new THREE.Group();S.add(world);
let grid=new Map();const GC=24;const gkey=(i,j)=>i+','+j;let bpolys=[],drive=[],stops=[],busStops=[],peds=[],signalMats=[];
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
function accGeo(acc){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(acc.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(acc.U,2));g.setIndex(acc.I);const N=new Float32Array(acc.P.length);for(let i=1;i<N.length;i+=3)N[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g}
const A=()=>({P:[],I:[],U:[]});
function polyFill(pts,y){const sh=new THREE.Shape();for(let i=0;i<pts.length;i+=2)i?sh.lineTo(pts[i],-pts[i+1]):sh.moveTo(pts[i],-pts[i+1]);const g=new THREE.ShapeGeometry(sh);g.rotateX(-PI/2);g.translate(0,y,0);return g.index?g.toNonIndexed():g}
function mergeBufs(list,useColor){let np=0;for(const g of list)np+=g.attributes.position.count;const P=new Float32Array(np*3),N=new Float32Array(np*3),U=new Float32Array(np*2),C=useColor?new Float32Array(np*3):null;let o=0;
 for(const g of list){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);if(C){const c=g.userData.col;for(let i=0;i<g.attributes.position.count;i++){C[(o+i)*3]=c.r;C[(o+i)*3+1]=c.g;C[(o+i)*3+2]=c.b}}o+=g.attributes.position.count}
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)m.setAttribute('color',new THREE.BufferAttribute(C,3));return m}
function M(c,o){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{}))}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_s=new THREE.Vector3(),_p=new THREE.Vector3(),_e=new THREE.Euler(),_c=new THREE.Color();
function instanced(geo,mat,list,shadow){if(!list.length)return null;const im=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((o,i)=>{_e.set(0,o.ry||0,0);_q.setFromEuler(_e);_s.set(o.sx||1,o.sy||1,o.sz||1);_p.set(o.x,o.y||0,o.z);_m.compose(_p,_q,_s);im.setMatrixAt(i,_m);if(o.c){_c.set(o.c);im.setColorAt(i,_c)}});
 im.castShadow=!!shadow;im.receiveShadow=true;world.add(im);return im}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function nearestRoad(x,z,minW){let best=null,bd=1e9;for(const r of drive){if(minW&&r.w<minW)continue;const p=r.p;for(let i=0;i<p.length-2;i+=2){const ax=p[i],az=p[i+1],bx=p[i+2],bz=p[i+3],dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;const t=clamp(((x-ax)*dx+(z-az)*dz)/l2,0,1);const qx=ax+dx*t,qz=az+dz*t,d=Math.hypot(x-qx,z-qz);if(d<bd){bd=d;const L=Math.sqrt(l2);best={r,i:i/2,t,x:qx,z:qz,d,dx:dx/L,dz:dz/L}}}}return best}
// ---------- build city ----------
function buildCity(){world.children.slice().forEach(c=>world.remove(c));grid=new Map();bpolys=[];drive=[];stops=[];busStops=[];signalMats=[];seed=7;
 const C=cstyle(city);S.background=new THREE.Color(C.sky);S.fog=new THREE.Fog(C.sky,170,540);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),M(new THREE.Color('#8f8c86').multiplyScalar(.62),{map:groundTex,roughness:.95}));ground.rotation.x=-PI/2;ground.receiveShadow=true;world.add(ground);
 const gl=CD.g.map(p=>polyFill(p,.03)),wl=CD.w.map(p=>polyFill(p,.035));
 if(gl.length){const m=new THREE.Mesh(mergeBufs(gl),M('#5f8f4a',{roughness:1,side:THREE.DoubleSide}));m.receiveShadow=true;world.add(m)}
 if(wl.length)world.add(new THREE.Mesh(mergeBufs(wl),M('#4f86b0',{roughness:.2,metalness:.1,side:THREE.DoubleSide})));
 const ra=A(),pa=A(),la=A(),sw=A(),cb=A(),zb=A();const ends=new Map();
 for(const r of CD.r_){const ped=r.c==='pedestrian';if(ped){mergeInto(pa,stripGeo(r.p,r.w,.05));continue}drive.push(r);
  mergeInto(sw,stripGeo(r.p,r.w+6,.035));mergeInto(cb,stripGeo(r.p,r.w+.6,.045));mergeInto(ra,stripGeo(r.p,r.w,.06));const n=r.p.length/2;
  for(let i=0;i<n;i++){const x=r.p[i*2],z=r.p[i*2+1];mergeInto(sw,discGeo(x,z,r.w/2+3,.034));mergeInto(cb,discGeo(x,z,r.w/2+.3,.044));mergeInto(ra,discGeo(x,z,r.w/2,.061));if(i===0||i===n-1){const k=Math.round(x)+','+Math.round(z);ends.set(k,(ends.get(k)||0)+1)}}
  if(r.w>=9){let acc=0;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<.5)continue;const dx=(x1-x0)/L,dz=(z1-z0)/L;
   for(let t=(3-acc%6+6)%6;t<L-3;t+=6){if(t<7||t>L-7)continue;const ax=x0+dx*t,az=z0+dz*t;mergeInto(la,stripGeo([ax,az,ax+dx*3,az+dz*3],.18,.075))}acc+=L}}}
 for(const r of drive){if(r.w<7)continue;const n=r.p.length/2;for(const e of [0,n-1]){const x=r.p[e*2],z=r.p[e*2+1];if((ends.get(Math.round(x)+','+Math.round(z))||0)<2)continue;const o=e?n-2:1;const dx=r.p[o*2]-x,dz=r.p[o*2+1]-z,L=Math.hypot(dx,dz);if(L<14)continue;const ux=dx/L,uz=dz/L,nx=-uz,nz=ux;const cx=x+ux*(r.w/2+3),cz=z+uz*(r.w/2+3);
  for(let s=-r.w/2+.5;s<r.w/2-.4;s+=1.1){const px=cx+nx*s,pz=cz+nz*s;mergeInto(zb,stripGeo([px-ux*1.6,pz-uz*1.6,px+ux*1.6,pz+uz*1.6],.55,.076))}}}
 const am=M('#ffffff',{map:asphTex,roughness:.9,side:THREE.DoubleSide});const rm=new THREE.Mesh(accGeo(ra),am);rm.receiveShadow=true;world.add(rm);
 const pm=M('#c9c2b4',{map:paveTex,roughness:.95,side:THREE.DoubleSide});const swm=new THREE.Mesh(accGeo(sw),pm);swm.receiveShadow=true;world.add(swm);
 world.add(new THREE.Mesh(accGeo(cb),M('#8e8a83',{roughness:.9,side:THREE.DoubleSide})));
 if(pa.P.length){const m=new THREE.Mesh(accGeo(pa),pm);m.receiveShadow=true;world.add(m)}
 const lineM=new THREE.MeshBasicMaterial({color:'#f2efe4',side:THREE.DoubleSide});if(la.P.length)world.add(new THREE.Mesh(accGeo(la),lineM));if(zb.P.length)world.add(new THREE.Mesh(accGeo(zb),lineM));
 const caps=[],sides=[];const pal=C.pal.map(c=>new THREE.Color(c).convertSRGBToLinear());const roofs=[],tanks=[],domes=[],minarets=[];
 CD.b.forEach((b,i)=>{const p=b.p;bpolys.push(p);addToGrid(p,i);const sh=new THREE.Shape();for(let k=0;k<p.length;k+=2)k?sh.lineTo(p[k],-p[k+1]):sh.moveTo(p[k],-p[k+1]);
  let g;try{g=new THREE.ExtrudeGeometry(sh,{depth:b.h,bevelEnabled:false,steps:1})}catch(e){return}g.rotateX(-PI/2);
  const col=b.m?new THREE.Color('#ece6da').convertSRGBToLinear():pal[(rnd()*pal.length)|0].clone().multiplyScalar(.85+rnd()*.3);
  const ni=g.index?g.toNonIndexed():g;const pos=ni.attributes.position,nor=ni.attributes.normal,uv=ni.attributes.uv;
  for(const gr of g.groups){const sub=new THREE.BufferGeometry();const s=gr.start,c=gr.count;sub.setAttribute('position',new THREE.BufferAttribute(pos.array.slice(s*3,(s+c)*3),3));sub.setAttribute('normal',new THREE.BufferAttribute(nor.array.slice(s*3,(s+c)*3),3));sub.setAttribute('uv',new THREE.BufferAttribute(uv.array.slice(s*2,(s+c)*2),2));sub.userData.col=gr.materialIndex===0?col.clone().multiplyScalar(.55):col;(gr.materialIndex===0?caps:sides).push(sub)}
  let cx=0,cz=0,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const n=p.length/2;for(let k=0;k<p.length;k+=2){cx+=p[k];cz+=p[k+1];x0=Math.min(x0,p[k]);x1=Math.max(x1,p[k]);z0=Math.min(z0,p[k+1]);z1=Math.max(z1,p[k+1])}cx/=n;cz/=n;
  if(b.m){const rr=Math.min(x1-x0,z1-z0)*.36;domes.push({x:cx,y:b.h,z:cz,sx:rr,sy:rr*.85,sz:rr});
   let far=0,fx=0,fz=0;for(let k=0;k<p.length;k+=2){const d=Math.hypot(p[k]-cx,p[k+1]-cz);if(d>far){far=d;fx=p[k];fz=p[k+1]}}const mh=b.h+Math.max(18,rr*2.4);minarets.push({x:fx,z:fz,h:mh});if(rnd()<.8)minarets.push({x:2*cx-fx,z:2*cz-fz,h:mh})}
  else if(b.h>7&&!b.t&&(x1-x0)>6&&(z1-z0)>6){const cnt=1+(rnd()*2|0);for(let q=0;q<cnt;q++){const x=lerp(x0,x1,.25+rnd()*.5),z=lerp(z0,z1,.25+rnd()*.5);if(!pip(x,z,p))continue;if(city.tr&&rnd()<.6)tanks.push({x,y:b.h,z,ry:rnd()*PI});else roofs.push({x,y:b.h+.5,z,ry:rnd()*PI,sx:1+rnd(),sz:1+rnd()})}}});
 const wallM=M('#ffffff',{map:winTex,vertexColors:true,roughness:.8});wallM.onBeforeCompile=sh=>{sh.uniforms.shopMap={value:shopTex};sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D shopMap;')
  .replace('#include <color_fragment>',`#include <color_fragment>
  float hh=vUv.y*3.4; if(hh<4.0){ vec2 su=vec2(fract(vUv.x),hh/4.0); vec4 s=texture2D(shopMap,vec2(su.x,1.0-su.y)); float id=floor(vUv.x)+floor(vUv.x*0.37)*7.0; float hsh=fract(sin(id*12.9898)*43758.5453);
   vec3 aw=hsh<.2?vec3(.75,.12,.1):hsh<.4?vec3(.1,.35,.6):hsh<.6?vec3(.12,.45,.2):hsh<.8?vec3(.85,.55,.1):vec3(.35,.2,.45); float awm=step(.72,su.y)*step(su.y,.92);
   vec3 sc=s.rgb; sc=mix(sc,sc*aw*1.6,awm); diffuseColor.rgb=mix(sc*vec3(.95),sc*vColor*1.15,0.35*(1.0-awm)); }`)};
 if(sides.length){const m=new THREE.Mesh(mergeBufs(sides,true),wallM);m.castShadow=true;m.receiveShadow=true;world.add(m)}
 if(caps.length){const m=new THREE.Mesh(mergeBufs(caps,true),M('#ffffff',{vertexColors:true,roughness:.95}));m.castShadow=true;m.receiveShadow=true;world.add(m)}
 instanced(new THREE.SphereGeometry(1,24,12,0,PI*2,0,PI/2),M('#8e99a3',{roughness:.45,metalness:.35}),domes,true);
 if(minarets.length){const g=new THREE.Group();const shaftM=M('#efe9dd',{roughness:.7}),capM=M('#8e99a3',{roughness:.45,metalness:.35});for(const m of minarets){const s=new THREE.Mesh(new THREE.CylinderGeometry(.75,.95,m.h,10),shaftM);s.position.set(m.x,m.h/2,m.z);s.castShadow=true;g.add(s);
  for(const f of [.62,.82]){const b=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.1,.5,12),shaftM);b.position.set(m.x,m.h*f,m.z);g.add(b)}const c=new THREE.Mesh(new THREE.ConeGeometry(.85,4.5,10),capM);c.position.set(m.x,m.h+2.2,m.z);c.castShadow=true;g.add(c)}world.add(g)}
 instanced(new THREE.BoxGeometry(1.2,1,1),M('#b9bcbf',{roughness:.6,metalness:.3}),roofs,true);
 if(tanks.length){const tg=new THREE.CylinderGeometry(.45,.45,1.6,12);tg.rotateZ(PI/2);tg.translate(0,1.3,-.6);const pg=new THREE.BoxGeometry(1.9,.06,1.3);pg.rotateX(-.6);pg.translate(0,.75,.35);
  instanced(tg,M('#d8dadc',{metalness:.4,roughness:.4}),tanks,true);instanced(pg,M('#1f3550',{metalness:.5,roughness:.25}),tanks,false)}
 const cand=[];for(const r of drive){if(r.c==='service'&&rnd()<.6)continue;const n=r.p.length/2;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);for(let t=6;t<L-6;t+=18){const x=x0+(x1-x0)*t/L,z=z0+(z1-z0)*t/L;if(Math.hypot(x,z)>CD.r-30)continue;
   const nx=-(z1-z0)/L,nz=(x1-x0)/L;for(const s of [1,-1]){const bx=x+nx*s*(r.w/2+5),bz=z+nz*s*(r.w/2+5);const bi=hitBuilding(bx,bz);if(bi>=0){cand.push({x,z,bx,bz,bi,name:r.n});break}}}}}
 for(const p of CD.poi||[]){if(Math.hypot(p[0],p[1])>CD.r-30)continue;const nr=nearestRoad(p[0],p[1],5);if(!nr||nr.d>30)continue;cand.push({x:nr.x,z:nr.z,bx:p[0],bz:p[1],bi:-1,name:p[2],poi:1})}
 cand.sort((a,b)=>(b.poi||0)-(a.poi||0));for(const c of cand)if(stops.every(s=>Math.hypot(s.x-c.x,s.z-c.z)>35))stops.push(c);
 let best=null,bd=1e9;for(const r of drive){if(r.w<9)continue;for(let i=0;i<r.p.length;i+=2){const d=Math.hypot(r.p[i],r.p[i+1]);if(d<bd){bd=d;best={x:r.p[i],z:r.p[i+1],r,i:i/2}}}}
 if(!best){const r=drive[0];best={x:r.p[0],z:r.p[1],r,i:0}}depot=best;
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
 for(const s of (CD.ts||[]).slice(0,60)){const nr=nearestRoad(s[0],s[1],6);if(!nr)continue;const nx=-nr.dz,nz=nr.dx,off=nr.r.w/2+.9;const x=s[0]+nx*off,z=s[1]+nz*off;if(!free(x,z,4)||hitBuilding(x,z)>=0)continue;occupied.push([x,z]);sigs.push({x,z,ry:Math.atan2(nr.dx,nr.dz)})}
 const realTrees=(CD.tr||[]).filter(t=>hitBuilding(t[0],t[1])<0);for(const t of realTrees)trees.push({x:t[0],z:t[1],s:.8+rnd()*.5});
 const realLamps=CD.lp||[];for(const l of realLamps.slice(0,500))lamps.push({x:l[0],z:l[1],ry:0});
 for(const r of drive){if(r.c==='service'||r.w<6)continue;const n=r.p.length/2;let acc=rnd()*10;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<1)continue;const ux=(x1-x0)/L,uz=(z1-z0)/L,nx=-uz,nz=ux;
  for(let t=(acc%14);t<L;t+=14){if(t<6||t>L-6)continue;const k=Math.floor((acc+t)/14);const side=k%2?1:-1;const off=r.w/2+2.1;const x=x0+ux*t+nx*side*off,z=z0+uz*t+nz*side*off;if(Math.hypot(x,z)>CD.r+40)continue;if(hitBuilding(x,z)>=0||hitBuilding(x+nx*side*1.2,z+nz*side*1.2)>=0)continue;if(!free(x,z,3))continue;
   if(k%2===0&&realLamps.length<20)lamps.push({x,z,ry:Math.atan2(-nx*side,-nz*side)});else if(realTrees.length<40&&trees.length<900&&rnd()<.75)trees.push({x,z,s:.75+rnd()*.5});else if(rnd()<.25)benches.push({x,z,ry:Math.atan2(nx*side,nz*side)});else if(rnd()<.2)bins.push({x,z})}acc+=L}}
 const poleG=new THREE.CylinderGeometry(.08,.12,6,8);poleG.translate(0,3,0);const armG=new THREE.BoxGeometry(.08,.08,1.6);armG.translate(0,5.9,.7);const headG=new THREE.BoxGeometry(.35,.12,.6);headG.translate(0,5.85,1.45);
 const lampM=M('#3b4046',{metalness:.6,roughness:.4});instanced(poleG,lampM,lamps,true);instanced(armG,lampM,lamps,false);instanced(headG,M('#fff8e0',{emissive:'#fff1c0',emissiveIntensity:.6}),lamps,false);
 const trunkG=new THREE.CylinderGeometry(.14,.2,2.6,7);trunkG.translate(0,1.3,0);const crownG=new THREE.IcosahedronGeometry(1.9,1);crownG.translate(0,3.9,0);
 const tl=trees.map(t=>({x:t.x,z:t.z,sx:t.s,sy:t.s,sz:t.s,ry:rnd()*PI,c:['#5c8a3e','#4f7d39','#6b9446','#577f34','#79a04e'][(rnd()*5)|0]}));instanced(trunkG,M('#6b4d34',{roughness:.9}),tl,true);instanced(crownG,M('#ffffff',{roughness:.85,flatShading:true}),tl,true);
 const bG=new THREE.BoxGeometry(1.6,.08,.45);bG.translate(0,.48,0);instanced(bG,M('#7a5a3c'),benches,true);const bL=new THREE.BoxGeometry(1.5,.45,.06);bL.translate(0,.72,-.2);instanced(bL,M('#7a5a3c'),benches,false);
 const binG=new THREE.CylinderGeometry(.28,.24,.9,10);binG.translate(0,.45,0);instanced(binG,M('#2f6b3d',{roughness:.5}),bins,true);
 const tp=new THREE.CylinderGeometry(.09,.11,3.4,8);tp.translate(0,1.7,0);const th=new THREE.BoxGeometry(.38,1.05,.3);th.translate(0,3.5,0);instanced(tp,lampM,sigs,true);instanced(th,M('#1d2023'),sigs,true);
 const lg=y=>{const g=new THREE.SphereGeometry(.12,10,8);g.translate(0,y,.16);return g};
 signalMats=[['#ff2a2a',3.83],['#ffb000',3.5],['#25e05a',3.17]].map(([c,y])=>{const m=M(c,{emissive:c,emissiveIntensity:0});instanced(lg(y),m,sigs,false);return m})}
// ---------- pedestrians ----------
let pedMesh=null;const SHIRTS=['#d94b3d','#2f6fd1','#f2c14e','#3d9a5b','#ffffff','#222428','#8e44ad','#e67e22','#16a085','#c0392b'],PANTS=['#2c3e50','#1b1b1b','#4a5568','#5d4037','#2b4c7e'],SKIN=['#f1c7a5','#d9a37f','#b9825c','#8d5a3b','#f5d6bf'];
function spawnPeds(){if(pedMesh)pedMesh.forEach(m=>S.remove(m));pedMesh=null;peds=[];const sideRoads=drive.filter(r=>r.w>=6&&r.c!=='service'&&r.p.length>=4);if(!sideRoads.length)return;
 const N=Math.min(170,40+sideRoads.length);for(let i=0;i<N;i++){const r=sideRoads[(rnd()*sideRoads.length)|0];peds.push({r,seg:(rnd()*(r.p.length/2-1))|0,t:rnd(),dir:rnd()<.5?1:-1,side:rnd()<.5?1:-1,sp:1+rnd()*.7,ph:rnd()*6,x:0,z:0,yaw:0,hop:0,lane:1.4+rnd()*1.6,wait:0})}
 for(const b of busStops){const k=1+(rnd()*3|0);for(let i=0;i<k;i++)peds.push({stand:true,x:b.x+(rnd()-.5)*3+b.nx*.2,z:b.z+(rnd()-.5)*.6+b.nz*.3,yaw:Math.atan2(-b.nx,-b.nz),ph:rnd()*6,hop:0})}
 const n=peds.length;const torso=new THREE.BoxGeometry(.46,.62,.26);torso.translate(0,1.16,0);const head=new THREE.SphereGeometry(.14,10,8);head.translate(0,1.62,0);const leg=new THREE.BoxGeometry(.17,.8,.2);leg.translate(0,-.4,0);
 const mk=(g,arr)=>{const m=new THREE.InstancedMesh(g,M('#ffffff',{roughness:.8}),n);m.castShadow=true;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let i=0;i<n;i++){_c.set(arr[(i*7+3)%arr.length]);m.setColorAt(i,_c)}S.add(m);return m};
 pedMesh=[mk(torso,SHIRTS),mk(head,SKIN),mk(leg,PANTS),mk(leg,PANTS)]}
const _o=new THREE.Object3D();
function tickPeds(dt,t){if(!pedMesh)return;const [mT,mH,mL,mR]=pedMesh;
 peds.forEach((p,i)=>{let walk=0;if(!p.stand){const r=p.r,P=r.p,n=P.length/2;let sp=p.sp;if(p.wait>0){p.wait-=dt;sp=0}
   let x0=P[p.seg*2],z0=P[p.seg*2+1],x1=P[p.seg*2+2],z1=P[p.seg*2+3];const L=Math.hypot(x1-x0,z1-z0)||1;p.t+=p.dir*sp*dt/L;
   if(p.t>1){if(p.seg<n-2){p.seg++;p.t=0}else{p.dir=-1;p.t=1}}else if(p.t<0){if(p.seg>0){p.seg--;p.t=1}else{p.dir=1;p.t=0}}
   x0=P[p.seg*2];z0=P[p.seg*2+1];x1=P[p.seg*2+2];z1=P[p.seg*2+3];const L2=Math.hypot(x1-x0,z1-z0)||1;const nx=-(z1-z0)/L2,nz=(x1-x0)/L2;const off=r.w/2+p.lane;
   const x=lerp(x0,x1,p.t)+nx*p.side*off,z=lerp(z0,z1,p.t)+nz*p.side*off;if(hitBuilding(x,z)>=0)p.lane=Math.max(.6,p.lane-.4);
   if(p.hop<=0){p.x=x;p.z=z}p.yaw=Math.atan2((x1-x0)*p.dir,(z1-z0)*p.dir);walk=sp>0?1:0}
  const dx=p.x-van.x,dz=p.z-van.z,d=Math.hypot(dx,dz);if(d<1.9&&Math.abs(van.v)>2.5&&p.hop<=0){p.hop=1;p.hx=dx/(d||1);p.hz=dz/(d||1);if(game){SND.hit();job.time=Math.max(0,job.time-3);toast(T('Watch out for pedestrians! −3s'))}}
  let y=0;if(p.hop>0){p.hop-=dt*1.6;p.x+=p.hx*dt*5;p.z+=p.hz*dt*5;if(p.r)p.lane=clamp(p.lane+dt*2,.6,3.2);y=Math.sin((1-Math.max(0,p.hop))*PI)*.8}
  const sw=walk?Math.sin(t*7*(p.sp||1)+p.ph)*.5:0;const bob=walk?Math.abs(Math.sin(t*7*(p.sp||1)+p.ph))*.04:0;
  _o.position.set(p.x,y+bob,p.z);_o.rotation.set(0,p.yaw,0);_o.updateMatrix();mT.setMatrixAt(i,_o.matrix);mH.setMatrixAt(i,_o.matrix);
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw);for(const [m,sg] of [[mL,-1],[mR,1]]){_o.position.set(p.x+c*sg*.12,y+.86+bob,p.z-s*sg*.12);_o.rotation.set(sg*sw,p.yaw,0,'YXZ');_o.updateMatrix();m.setMatrixAt(i,_o.matrix)}});
 for(const m of pedMesh)m.instanceMatrix.needsUpdate=true}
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
function makeVan(){const g=new THREE.Group();const body=M('#f5f5f2',{roughness:.35,metalness:.1}),dark=M('#1b1e22',{roughness:.7}),glass=new THREE.MeshPhysicalMaterial({color:'#18232d',roughness:.05,metalness:.2,clearcoat:1});
 const livery=LIV.tex;
 const cargo=new THREE.Mesh(new THREE.BoxGeometry(2.05,2.05,3.4),[body,body,body,dark,new THREE.MeshStandardMaterial({map:livery,roughness:.4}),body]);cargo.position.set(0,1.45,.55);cargo.castShadow=true;g.add(cargo);
 const side=new THREE.MeshStandardMaterial({map:livery,roughness:.4});for(const s of [-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(3.3,1.65),side);d.position.set(s*1.031,1.45,.55);d.rotation.y=s*PI/2;g.add(d)}
 const cab=new THREE.Mesh(new THREE.BoxGeometry(2,1.5,1.5),body);cab.position.set(0,1.15,-1.9);cab.castShadow=true;g.add(cab);
 const hood=new THREE.Mesh(new THREE.BoxGeometry(1.96,.7,.7),body);hood.position.set(0,.8,-2.85);g.add(hood);
 const ws=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.9),glass);ws.position.set(0,1.55,-2.66);ws.rotation.x=-.35;ws.rotation.y=PI;g.add(ws);
 for(const s of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.7),glass);w.position.set(s*1.005,1.5,-1.95);w.rotation.y=s*PI/2;g.add(w)}
 const bump=new THREE.Mesh(new THREE.BoxGeometry(2.1,.35,.3),dark);bump.position.set(0,.45,-3.2);g.add(bump);const bump2=bump.clone();bump2.position.z=2.3;g.add(bump2);
 const hl=M('#fffbe8',{emissive:'#fff3c4',emissiveIntensity:.9});for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.BoxGeometry(.4,.2,.05),hl);h.position.set(s*.7,.95,-3.21);g.add(h)}
 van.tail=M('#7a0b10',{emissive:'#ff1a1a',emissiveIntensity:.3});for(const s of [-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(.2,.5,.05),van.tail);t.position.set(s*.9,1.1,2.27);g.add(t)}
 const tg=new THREE.CylinderGeometry(.42,.42,.3,18);tg.rotateZ(PI/2);const tm=M('#141414',{roughness:.9}),rimG=new THREE.CylinderGeometry(.24,.24,.32,12);rimG.rotateZ(PI/2);const rm=M('#c9ccd0',{metalness:.6,roughness:.3});
 van.wheels=[];van.fw=[];for(const [x,z] of [[-.92,-2.2],[.92,-2.2],[-.92,1.5],[.92,1.5]]){const p=new THREE.Group();p.position.set(x,.42,z);const w=new THREE.Group();w.add(new THREE.Mesh(tg,tm));w.add(new THREE.Mesh(rimG,rm));w.children[0].castShadow=true;p.add(w);g.add(p);van.wheels.push(w);if(z<0)van.fw.push(p)}
 van.grp=g;S.add(g)}
makeVan();drawLivery();
// ---------- traffic & buses ----------
let traffic=[];const CARS={};const carNames=['fairheaven','kiri','lasley','negotiator'];
const L=new THREE.GLTFLoader();let carsReady=Promise.all(carNames.map(n=>new Promise(res=>L.load('models/c_'+n+'.json',gl=>{const sc=gl.scene;const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());if(sz.x>sz.z)sc.rotation.y=PI/2;root.updateMatrixWorld(true);
  let hz=0,hn=0;sc.traverse(m=>{if(m.isMesh){m.castShadow=true;if(/Badges|Numberplate/.test(m.name+(m.material&&m.material.name)))m.visible=false;if(/Headlights_UCB_Lights_and_Glass_0/.test(m.name)){hz+=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).z;hn++}}});if(hn&&hz/hn>0){sc.rotation.y+=PI;root.updateMatrixWorld(true)}
  b=new THREE.Box3().setFromObject(root);sz=b.getSize(new THREE.Vector3());root.scale.setScalar(4.3/sz.z);root.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);
  const w=new THREE.Group();w.add(root);CARS[n]=w;res()},undefined,()=>res()))));
const PAINT=['#b5121b','#1f5fd1','#e8e8e8','#222428','#2f8f4a','#e08a1e','#7b8790','#6a2c91','#f2d230'];
function makeBus(col){const g=new THREE.Group();const winT=ctex(512,128,(q,w,h)=>{q.fillStyle=col;q.fillRect(0,0,w,h);q.fillStyle='#1d2a35';for(let x=10;x<w-10;x+=62)q.fillRect(x,14,54,60);q.fillStyle='rgba(255,255,255,.85)';q.fillRect(0,92,w,10)});
 const bm=M(col,{roughness:.4}),wm=new THREE.MeshStandardMaterial({map:winT,roughness:.35});const b=new THREE.Mesh(new THREE.BoxGeometry(2.5,2.9,11),[wm,wm,bm,bm,bm,bm]);b.position.y=1.75;b.castShadow=true;g.add(b);
 const ws=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.4),new THREE.MeshPhysicalMaterial({color:'#18232d',roughness:.05}));ws.position.set(0,2.2,-5.51);ws.rotation.y=PI;g.add(ws);
 const tg=new THREE.CylinderGeometry(.5,.5,.35,16);tg.rotateZ(PI/2);const tm=M('#141414');for(const [x,z] of [[-1.15,-3.6],[1.15,-3.6],[-1.15,3.4],[1.15,3.4]]){const w=new THREE.Mesh(tg,tm);w.position.set(x,.5,z);g.add(w)}
 const sign=ctex(256,64,(q,w,h)=>{q.fillStyle='#111';q.fillRect(0,0,w,h);q.fillStyle='#ffb000';q.font='700 36px Barlow,Arial';q.fillText(String(10+(Math.random()*80|0))+'  CENTER',14,46)});const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.4),new THREE.MeshBasicMaterial({map:sign}));sg.position.set(0,3.05,-5.52);sg.rotation.y=PI;g.add(sg);return g}
function spawnTraffic(){for(const c of traffic)S.remove(c.obj);traffic=[];carsReady.then(()=>{const rs=drive.filter(r=>r.w>=7&&r.p.length>=4);if(!rs.length)return;
 for(let i=0;i<18;i++){const r=rs[(rnd()*rs.length)|0];const n=carNames[i%4];if(!CARS[n])continue;const o=CARS[n].clone(true);const col=PAINT[(rnd()*PAINT.length)|0];
  o.traverse(m=>{if(m.isMesh&&/Bodymat/.test(m.material.name)){m.material=m.material.clone();m.material.map=null;m.material.color.set(col).convertSRGBToLinear()}});S.add(o);
  traffic.push({obj:o,r,seg:(rnd()*(r.p.length/2-1))|0,t:rnd(),dir:rnd()<.5?1:-1,sp:7+rnd()*4,x:0,z:0,yaw:0,wait:0,len:4.3})}
 const big=drive.filter(r=>r.w>=9&&r.p.length>=4);const bcol=city.tr?['#1f7a8c','#d33f49','#2a6fdb']:['#d32f2f','#1565c0','#2e7d32'];
 for(let i=0;i<Math.min(4,big.length);i++){const r=big[(rnd()*big.length)|0];const o=makeBus(bcol[i%bcol.length]);S.add(o);traffic.push({obj:o,r,seg:(rnd()*(r.p.length/2-1))|0,t:rnd(),dir:rnd()<.5?1:-1,sp:6.5,x:0,z:0,yaw:0,wait:0,bus:1,len:11,lastStop:null})}})}
function tickTraffic(dt,now){const phase=Math.floor(now/6)%3;signalMats.forEach((m,i)=>m.emissiveIntensity=i===[2,1,0][phase]?2.2:0);
 for(const c of traffic){const p=c.r.p,n=p.length/2;let sp=c.sp;
  const fx=Math.sin(c.yaw),fz=Math.cos(c.yaw),dx=van.x-c.x,dz=van.z-c.z,ahead=dx*-fx+dz*-fz,lat=Math.abs(dx*fz-dz*fx),gap=c.len/2+4;if(ahead>0&&ahead<gap+8&&lat<3)sp=Math.max(0,(ahead-gap)*1.5);
  for(const o of traffic){if(o===c)continue;const ox=o.x-c.x,oz=o.z-c.z,a=ox*-fx+oz*-fz,l=Math.abs(ox*fz-oz*fx);if(a>0&&a<(c.len+o.len)/2+5&&l<2.2)sp=Math.min(sp,Math.max(0,(a-(c.len+o.len)/2-1)*1.2))}
  if(c.bus){for(const b of busStops){if(b===c.lastStop)continue;if(Math.hypot(b.x-c.x,b.z-c.z)<7){c.lastStop=b;c.wait=4}}}
  if(c.wait>0){c.wait-=dt;sp=0}
  let i=c.seg,x0=p[i*2],z0=p[i*2+1],x1=p[i*2+2],z1=p[i*2+3];const Ls=Math.hypot(x1-x0,z1-z0)||1;c.t+=c.dir*sp*dt/Ls;
  if(c.t>1){if(c.seg<n-2){c.seg++;c.t=0}else{c.dir=-1;c.t=1;c.wait=.5}}else if(c.t<0){if(c.seg>0){c.seg--;c.t=1}else{c.dir=1;c.t=0;c.wait=.5}}
  i=c.seg;x0=p[i*2];z0=p[i*2+1];x1=p[i*2+2];z1=p[i*2+3];const L2=Math.hypot(x1-x0,z1-z0)||1;const nx=-(z1-z0)/L2,nz=(x1-x0)/L2,off=c.r.o?0:c.dir*Math.min(c.r.w/4,2.4);
  c.x=lerp(x0,x1,c.t)+nx*off;c.z=lerp(z0,z1,c.t)+nz*off;const ty=Math.atan2(-(x1-x0)*c.dir,-(z1-z0)*c.dir);let d=ty-c.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));c.yaw+=d*Math.min(1,dt*5);c.obj.position.set(c.x,0,c.z);c.obj.rotation.y=c.yaw;
  const rad=c.bus?4.5:3.4;const ddx=van.x-c.x,ddz=van.z-c.z,dd=Math.hypot(ddx,ddz);if(dd<rad&&dd>.01){const k=(rad-dd)/dd;van.x+=ddx*k*.6;van.z+=ddz*k*.6;if(Math.abs(van.v)>4){SND.hit();van.v*=-.25;job.time=Math.max(0,job.time-2);toast(T('Careful! −2s ⏱'))}}}}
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
const job={state:'idle',targets:[],cur:null,time:0,earned:0,trip:0};
function capOf(){return 3+ST.up.cap*2}
function newTrip(){const n=capOf();const pool=stops.filter(s=>Math.hypot(s.x-van.x,s.z-van.z)>60);job.targets=[];const named=pool.filter(s=>s.poi);
 for(let i=0;i<n&&pool.length;i++){const src=named.length&&Math.random()<.6?named:pool;const s=src[(Math.random()*src.length)|0];pool.splice(pool.indexOf(s),1);const ni=named.indexOf(s);if(ni>=0)named.splice(ni,1);job.targets.push(Object.assign({done:false},s))}
 let px=van.x,pz=van.z,tot=0;const ord=[];const left=job.targets.slice();while(left.length){left.sort((a,b)=>Math.hypot(a.x-px,a.z-pz)-Math.hypot(b.x-px,b.z-pz));const t=left.shift();tot+=Math.hypot(t.x-px,t.z-pz);px=t.x;pz=t.z;ord.push(t)}job.targets=ord;
 job.time=Math.round(25+tot/8.5*1.35+n*6);job.trip++;job.state='deliver';job.cur=job.targets[0];showTarget();$('hBox').textContent='📦 '+n;SND.load();toast('📦 '+n+' '+T('parcels loaded — go!'))}
function showTarget(){if(!job.cur){mk.visible=false;return}mk.visible=true;mk.position.set(job.cur.x,0,job.cur.z);mk.userData.label(job.cur.name||'')}
function deliver(){const t=job.cur;t.done=true;const bonus=Math.round(40+job.time*.8+ST.up.cap*5);ST.coins+=bonus;ST.deliv++;job.earned+=bonus;save();SND.coin();toast(T('Delivered!')+' +'+bonus+' 🪙');throwBox(t);
 const nx=job.targets.find(x=>!x.done);if(nx){job.cur=nx;job.time+=12;showTarget()}else{job.cur=null;job.state='return';mk.visible=false;toast(T('All delivered! Back to the depot 🏁'))}$('hBox').textContent='📦 '+job.targets.filter(t=>!t.done).length;updHud()}
function throwBox(t){const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.7),M('#c79a5b',{roughness:.8}));b.position.set(van.x,2,van.z);S.add(b);const sx=van.x,sz=van.z,tx=t.bx,tz=t.bz;let k=0;const iv=setInterval(()=>{k+=.05;b.position.x=lerp(sx,tx,k);b.position.z=lerp(sz,tz,k);b.position.y=2+Math.sin(k*PI)*2.5-k*1.6;b.rotation.y+=.2;if(k>=1){clearInterval(iv);setTimeout(()=>S.remove(b),4000)}},16)}
// ---------- input ----------
const IN={l:0,r:0,g:0,b:0};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')IN.l=1;if(k==='arrowright'||k==='d')IN.r=1;if(k==='arrowup'||k==='w')IN.g=1;if(k==='arrowdown'||k==='s')IN.b=1});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')IN.l=0;if(k==='arrowright'||k==='d')IN.r=0;if(k==='arrowup'||k==='w')IN.g=0;if(k==='arrowdown'||k==='s')IN.b=0});
for(const [id,key] of [['cL','l'],['cR','r'],['cG','g'],['cB','b']]){const el=$(id);const on=e=>{e.preventDefault();e.stopPropagation();IN[key]=1;el.classList.add('on');SND.unlock()},off=e=>{e.preventDefault();IN[key]=0;el.classList.remove('on')};
 el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('pointerleave',off)}
const CAMO={yaw:0,pitch:.42,dist:12,idle:9};const ptr=new Map();
cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});CAMO.idle=0;SND.unlock()});
addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;if(ptr.size===1){CAMO.yaw-=(e.clientX-p.x)*.008;CAMO.pitch=clamp(CAMO.pitch+(e.clientY-p.y)*.005,.08,1.25)}else if(ptr.size===2){const o=[...ptr.entries()].find(([id])=>id!==e.pointerId)[1];const d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);CAMO.dist=clamp(CAMO.dist*d0/(d1||1),6,40)}p.x=e.clientX;p.y=e.clientY;CAMO.idle=0});
const upP=e=>{ptr.delete(e.pointerId)};addEventListener('pointerup',upP);addEventListener('pointercancel',upP);
cv.addEventListener('wheel',e=>{CAMO.dist=clamp(CAMO.dist*(1+e.deltaY*.001),6,40);CAMO.idle=0},{passive:true});
// ---------- sound ----------
const SND=(()=>{let ctx=null,eng=null,eg=null,ef=null;function unlock(){if(ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();eng=ctx.createOscillator();eng.type='sawtooth';ef=ctx.createBiquadFilter();ef.type='lowpass';ef.frequency.value=500;eg=ctx.createGain();eg.gain.value=0;eng.connect(ef);ef.connect(eg);eg.connect(ctx.destination);eng.start()}catch(e){}}
 function tone(f,d,type,vol,slide){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,ctx.currentTime+d);g.gain.setValueAtTime(vol||.2,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+d);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)}
 return{unlock,engine(sp,gas){if(!ctx)return;eng.frequency.setTargetAtTime(38+Math.abs(sp)*3.2+(gas?14:0),ctx.currentTime,.1);eg.gain.setTargetAtTime(game?.045+(gas?.03:0):0,ctx.currentTime,.2);ef.frequency.setTargetAtTime(420+Math.abs(sp)*25,ctx.currentTime,.2)},
  coin(){tone(880,.12,'square',.08);setTimeout(()=>tone(1320,.2,'square',.07),90)},hit(){tone(120,.25,'sawtooth',.18,50)},load(){tone(440,.1,'triangle',.15);setTimeout(()=>tone(660,.15,'triangle',.15),100)},mute(){if(eg)eg.gain.value=0}}})();
// ---------- hud ----------
let toastT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),1700)}
function fmtT(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function updHud(){$('hCoins').textContent='🪙 '+ST.coins.toLocaleString('en-US');$('mCoins').textContent='🪙 '+ST.coins.toLocaleString('en-US')}
// ---------- menu ----------
let CITY_LIST=[],tab='tr';
fetch('data/cities.json').then(r=>r.json()).then(l=>{CITY_LIST=l;renderMenu()}).catch(()=>{});
function renderMenu(){$('tabs').innerHTML=`<button class="tab ${tab==='tr'?'on':''}" data-tab="tr">🇹🇷 ${T('Türkiye')}</button><button class="tab ${tab==='w'?'on':''}" data-tab="w">🌍 ${T('World')}</button>`;
 $('cities').innerHTML=CITY_LIST.filter(c=>tab==='tr'?c.tr:!c.tr).map(c=>`<div class="city" data-k="${c.k}"><div class="f">${cstyle(c).f}</div><b>${c.name}</b><small>${c.sub}</small><div class="st">${ST.best[c.k]?T('Best trip')+': 🪙 '+ST.best[c.k]:T('Real streets · tap to drive')}</div></div>`).join('');updHud()}
$('tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;renderMenu()};
$('cities').onclick=async e=>{const el=e.target.closest('.city');if(!el)return;SND.unlock();const c=CITY_LIST.find(x=>x.k===el.dataset.k);el.querySelector('.st').textContent=T('Loading map…');
 try{CD=await fetch('data/'+c.k+'.json').then(r=>r.json())}catch(err){el.querySelector('.st').textContent=T('Could not load map');return}city=c;setTimeout(startCity,30)};
$('garBtn').onclick=()=>openGarage();
function openGarage(){const b=$('mbox');b.innerHTML='<h2>🔧 '+T('Garage')+'</h2><div style="opacity:.75;margin-bottom:6px">'+T('Upgrade your delivery van')+'</div><div class="up"><div><b>🏷️ '+T('Company name')+'</b><small>'+T('Shown on your van')+'</small></div><div style="display:flex;gap:6px"><input id="coIn" maxlength="22" value="'+(ST.company||'').replace(/"/g,'&quot;')+'" placeholder="PARCEL RUSH" style="width:150px;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font:600 15px Barlow,system-ui"><button class="btn" id="coSave">✓</button></div></div>'+UPS.map(([k,n,d,pr])=>{const lv=ST.up[k],max=lv>=3,cost=max?0:pr[lv+1];return `<div class="up"><div><b>${n}</b><small>${d}</small><span class="lv">${[1,2,3].map(i=>`<i class="${i<=lv?'f':''}"></i>`).join('')}</span></div>${max?'<b>MAX</b>':`<button class="btn" data-up="${k}" ${ST.coins<cost?'style="opacity:.5"':''}>🪙 ${cost}</button>`}</div>`}).join('')+'<div class="row" style="justify-content:center;margin-top:10px"><button class="btn g" id="gClose">'+T('Close')+'</button></div>';
 $('modal').classList.remove('hide');$('gClose').onclick=()=>$('modal').classList.add('hide');
 $('coSave').onclick=()=>{const v=$('coIn').value.replace(/[<>]/g,'').trim().slice(0,22);ST.company=v;save();drawLivery();SND.coin();toast('🏷️ '+(v||'PARCEL RUSH'))};$('coIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('coSave').click()};$('coIn').onkeyup=e=>e.stopPropagation();
 b.querySelectorAll('[data-up]').forEach(x=>x.onclick=()=>{const k=x.dataset.up,u=UPS.find(u=>u[0]===k),cost=u[3][ST.up[k]+1];if(ST.coins<cost){toast(T('Not enough coins 🪙'));return}ST.coins-=cost;ST.up[k]++;save();SND.coin();updHud();openGarage()})}
let game=false;
function startCity(){$('menu').classList.add('hide');$('hud').classList.remove('hide');buildCity();
 van.x=depot.x;van.z=depot.z;const r=depot.r,i=Math.min(depot.i,r.p.length/2-2);van.yaw=Math.atan2(-(r.p[i*2+2]-r.p[i*2]),-(r.p[i*2+3]-r.p[i*2+1]));van.v=0;
 job.trip=0;job.earned=0;game=true;newTrip();updHud();camInit=true;setTimeout(()=>toast('👆 '+T('Drag the screen to look around')),2200)}
function endTrip(win){game=false;SND.mute();const b=$('mbox');const best=Math.max(ST.best[city.k]||0,job.earned);ST.best[city.k]=best;save();
 b.innerHTML=`<h2>${win?'🏁 '+T('Trip complete!'):'⏰ '+T('Time\'s up!')}</h2><div style="font-size:18px;margin:8px 0">${T('Earned this shift')}: <b>🪙 ${job.earned}</b></div><div style="opacity:.75">${city.name} · ${T('trip')} ${job.trip}</div><div class="row" style="justify-content:center;margin-top:12px;gap:10px"><button class="btn" id="eAgain">${win?T('Next trip ▶'):T('Try again')}</button><button class="btn g" id="eGar">🔧 ${T('Garage')}</button><button class="btn g" id="eMenu">${T('Cities')}</button></div>`;
 $('modal').classList.remove('hide');
 $('eAgain').onclick=()=>{$('modal').classList.add('hide');game=true;if(!win){job.earned=0;van.x=depot.x;van.z=depot.z;van.v=0}newTrip()};
 $('eGar').onclick=()=>{openGarage();$('gClose').onclick=()=>endTrip(win)};
 $('eMenu').onclick=()=>{$('modal').classList.add('hide');$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}}
$('pauseB').onclick=()=>{if(!game)return;game=false;SND.mute();const b=$('mbox');b.innerHTML='<h2>⏸ '+T('Paused')+'</h2><div class="row" style="justify-content:center;gap:10px;margin-top:10px"><button class="btn" id="pRes">'+T('Resume')+'</button><button class="btn g" id="pMenu">'+T('Cities')+'</button></div>';$('modal').classList.remove('hide');
 $('pRes').onclick=()=>{$('modal').classList.add('hide');game=true};$('pMenu').onclick=()=>{$('modal').classList.add('hide');$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}};
// ---------- physics ----------
let camInit=true;const camPos=new THREE.Vector3(),camLook=new THREE.Vector3();
function step(dt){const eng=ST.up.eng,hand=ST.up.hand;const vmax=17+eng*3,acc=7+eng*1.6,steerMax=.62+hand*.06;
 const gas=IN.g,brk=IN.b;if(gas)van.v+=acc*dt*(van.v<0?2.2:1);else if(brk)van.v-=(van.v>0?16:5)*dt;else van.v*=1-dt*.55;
 van.v=clamp(van.v,-6,vmax);if(!gas&&!brk&&Math.abs(van.v)<.15)van.v=0;
 const st=(IN.r?1:0)-(IN.l?1:0);van.steer=lerp(van.steer,st*steerMax,Math.min(1,dt*(st?5:8)));
 const turn=van.steer*van.v/4.6*(1-Math.min(.45,Math.abs(van.v)/60));van.yaw-=turn*dt;
 const fx=-Math.sin(van.yaw),fz=-Math.cos(van.yaw);let nx=van.x+fx*van.v*dt,nz=van.z+fz*van.v*dt;let hit=false;
 const probes=[[0,-3.3],[0,2.4],[1.05,-2.6],[-1.05,-2.6],[1.05,1.9],[-1.05,1.9]];const cs=Math.cos(van.yaw),sn=Math.sin(van.yaw);
 for(const [ox,oz] of probes){const px=nx+ox*cs+oz*sn,pz=nz-ox*sn+oz*cs;const bi=hitBuilding(px,pz);if(bi>=0){const o=pushOut(px,pz,bi);nx+=o.x-px;nz+=o.z-pz;hit=true}}
 if(hit){if(Math.abs(van.v)>6){SND.hit();toast(T('Bump! 💥'))}van.v*=.35}
 const rr=CD.r+40,d0=Math.hypot(nx,nz);if(d0>rr){nx*=rr/d0;nz*=rr/d0;van.v*=.5}
 van.x=nx;van.z=nz;van.grp.position.set(van.x,0,van.z);van.grp.rotation.y=van.yaw;van.grp.rotation.z=lerp(van.grp.rotation.z,-van.steer*Math.abs(van.v)/vmax*.05,.2);
 for(const w of van.wheels)w.rotation.x-=van.v*dt/.42;for(const p of van.fw)p.rotation.y=-van.steer*.9;van.tail.emissiveIntensity=brk&&van.v>0?2.2:.3;
 if(job.state!=='idle'){job.time-=dt;if(job.time<=0&&game){endTrip(false);return}
  if(job.cur&&Math.hypot(van.x-job.cur.x,van.z-job.cur.z)<5.5&&Math.abs(van.v)<3)deliver();
  if(job.state==='return'&&Math.hypot(van.x-depot.x,van.z-depot.z)<6&&Math.abs(van.v)<3){const bonus=Math.round(30+job.time*1.5);ST.coins+=bonus;job.earned+=bonus;save();updHud();job.state='idle';endTrip(true)}}}
function hud(){$('hTime').textContent='⏱ '+fmtT(job.time);$('hTime').style.color=job.time<15?'#ff6a5a':'#fff';$('speed').innerHTML=Math.round(Math.abs(van.v)*3.6)+'<small>km/h</small>';
 const tg=job.state==='return'?depot:job.cur;if(tg){const dx=tg.x-van.x,dz=tg.z-van.z,dist=Math.hypot(dx,dz);const ang=Math.atan2(dx,-dz);$('arrow').querySelector('svg').style.transform=`rotate(${ang+van.yaw}rad)`;$('dist').textContent=dist>999?(dist/1000).toFixed(1)+' km':Math.round(dist)+' m';
  $('task').innerHTML=job.state==='return'?'🏁 '+T('Return to the')+' <b>'+T('depot')+'</b>':`📍 ${T('Deliver to')}: <b>${tg.name||T('the marked address')}</b>`}
 drawMinimap()}
// ---------- loop ----------
let last=performance.now();function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
 if(game&&CD){step(dt);hud()}SND.engine(van.v,IN.g&&game);
 if(CD){tickTraffic(game?dt:0,t);tickPeds(dt,t);if(mk&&mk.visible){mk.userData.box.position.y=3+Math.sin(t*3)*.4;mk.userData.box.rotation.y=t;mk.children[1].scale.setScalar(1+Math.sin(t*4)*.06)}
  CAMO.idle+=dt;if(CAMO.idle>2&&Math.abs(van.v)>1){CAMO.yaw*=1-Math.min(1,dt*1.8);CAMO.pitch=lerp(CAMO.pitch,.42,dt*1.5)}
  const yaw=van.yaw+CAMO.yaw,fx=-Math.sin(yaw),fz=-Math.cos(yaw);const dist=CAMO.dist+Math.abs(van.v)*.1;const hd=Math.cos(CAMO.pitch)*dist,up=1.5+Math.sin(CAMO.pitch)*dist;
  const want=new THREE.Vector3(van.x-fx*hd,up,van.z-fz*hd);let k=1;while(hitBuilding(want.x,want.z)>=0&&k>.3){k-=.12;want.set(van.x-fx*hd*k,up+(1-k)*5,van.z-fz*hd*k)}
  if(camInit){camPos.copy(want);camInit=false}else camPos.lerp(want,Math.min(1,dt*(ptr.size?12:4)));cam.position.copy(camPos);camLook.set(van.x-Math.sin(van.yaw)*3,1.4,van.z-Math.cos(van.yaw)*3);cam.lookAt(camLook);
  sun.position.set(van.x+60,120,van.z+40);sun.target.position.set(van.x,0,van.z)}
 else{cam.position.set(Math.cos(t/4)*40,25,Math.sin(t/4)*40);cam.lookAt(0,0,0)}
 R.render(S,cam)}
requestAnimationFrame(loop);
window.PR={drawLivery,ST,IN,van,job,CAMO,start:k=>{tab=(CITY_LIST.find(c=>c.k===k)||{}).tr?'tr':'w';renderMenu();const el=document.querySelector('.city[data-k="'+k+'"]');el&&el.click()},stops:()=>stops,busStops:()=>busStops,peds:()=>peds.length,tp:(x,z,y)=>{van.x=x;van.z=z;if(y!=null)van.yaw=y}};
})();
