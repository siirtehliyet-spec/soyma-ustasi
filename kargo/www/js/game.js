// Parcel Rush: City Courier — real OpenStreetMap streets, arcade delivery driving.
(()=>{'use strict';
const PI=Math.PI,$=id=>document.getElementById(id),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const CITIES=[
 {k:'newyork',f:'🇺🇸',name:'New York',sub:'Midtown Manhattan',pal:['#8d8f95','#a7a49c','#6f7681','#b9b2a5','#5d6670','#c2b8a7'],ground:'#8f8f8b',sky:'#9cc4e6'},
 {k:'london',f:'🇬🇧',name:'London',sub:'Soho & West End',pal:['#9a5b45','#b78a6b','#c9b79d','#8c4c3b','#d6cbb6','#7d6a5b'],ground:'#8e8b86',sky:'#a9bfd2'},
 {k:'paris',f:'🇫🇷',name:'Paris',sub:'Le Marais',pal:['#e2d6bd','#d8cab0','#cfc2a6','#e9dfca','#c7b89b','#ddd0b4'],ground:'#a39d92',sky:'#a8cbe6'},
 {k:'tokyo',f:'🇯🇵',name:'Tokyo',sub:'Shibuya',pal:['#c9ccd1','#8f969f','#e3e1dc','#6e7883','#b3a89a','#d9d4cb'],ground:'#97989a',sky:'#b2d1ea'},
 {k:'istanbul',f:'🇹🇷',name:'Istanbul',sub:'Beyoğlu',pal:['#d8b48d','#c98f6a','#e5d2b8','#b57e5c','#efe2cd','#a67b62'],ground:'#9a948a',sky:'#9fc6e8'},
 {k:'berlin',f:'🇩🇪',name:'Berlin',sub:'Mitte',pal:['#a9aaa5','#c6c1b4','#8b8f92','#d3cdbf','#777d82','#b8b2a3'],ground:'#8f8f8c',sky:'#a7c0d6'}];
// ---------- save ----------
const KEY='pr_save_v1';let ST=null;try{ST=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!ST)ST={coins:0,best:{},up:{eng:0,cap:0,hand:0},deliv:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const UPS=[['eng','🚀 Engine','Top speed and acceleration',[0,400,1000,2200]],['cap','📦 Cargo space','More parcels per trip',[0,500,1300,2800]],['hand','🛞 Handling','Sharper steering and grip',[0,350,900,2000]]];
// ---------- renderer ----------
const cv=$('c');const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene();const cam=new THREE.PerspectiveCamera(60,1,.3,1400);
const hemi=new THREE.HemisphereLight('#dfefff','#6b6457',.75);S.add(hemi);
const sun=new THREE.DirectionalLight('#fff3dc',1.55);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-70;sc.right=70;sc.top=70;sc.bottom=-70;sc.near=1;sc.far=400;sun.shadow.bias=-.0006;S.add(sun);S.add(sun.target);
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.5?68:58;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
// ---------- textures ----------
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
const winTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,h-10,w,10);
 for(const x of [14,72]){const gr=g.createLinearGradient(0,22,0,98);gr.addColorStop(0,'#5c7389');gr.addColorStop(1,'#2a3846');g.fillStyle=gr;g.fillRect(x,24,42,70);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.strokeRect(x,24,42,70);g.beginPath();g.moveTo(x+21,24);g.lineTo(x+21,94);g.stroke()}},true);
winTex.repeat.set(1/4.2,1/3.4);
const groundTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const v=200+Math.random()*55|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=2;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}},true);groundTex.repeat.set(300,300);
const asphTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#3a3d42';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=40+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v+3})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}},true);
// ---------- world state ----------
let city=null,CD=null,world=new THREE.Group();S.add(world);
let grid=new Map();const GC=24;const gkey=(i,j)=>i+','+j;
let roads=[],drive=[],stops=[];
function addToGrid(poly,idx){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<poly.length;i+=2){x0=Math.min(x0,poly[i]);x1=Math.max(x1,poly[i]);z0=Math.min(z0,poly[i+1]);z1=Math.max(z1,poly[i+1])}
 for(let i=Math.floor(x0/GC);i<=Math.floor(x1/GC);i++)for(let j=Math.floor(z0/GC);j<=Math.floor(z1/GC);j++){const k=gkey(i,j);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(idx)}}
let bpolys=[];
function pip(x,z,p){let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const xi=p[i],zi=p[i+1],xj=p[j],zj=p[j+1];if(((zi>z)!==(zj>z))&&(x<(xj-xi)*(z-zi)/(zj-zi)+xi))c=!c}return c}
function hitBuilding(x,z){const k=gkey(Math.floor(x/GC),Math.floor(z/GC));const L=grid.get(k);if(!L)return -1;for(const i of L)if(pip(x,z,bpolys[i]))return i;return -1}
function pushOut(x,z,i){const p=bpolys[i];let best=1e9,bx=0,bz=0;for(let a=0,b=p.length-2;a<p.length;b=a,a+=2){const ax=p[b],az=p[b+1],cx=p[a],cz=p[a+1];const dx=cx-ax,dz=cz-az,l2=dx*dx+dz*dz||1;let t=((x-ax)*dx+(z-az)*dz)/l2;t=clamp(t,0,1);const qx=ax+dx*t,qz=az+dz*t,d=(x-qx)**2+(z-qz)**2;if(d<best){best=d;bx=qx;bz=qz}}
 const d=Math.sqrt(best)||1e-3;return {x:bx+(bx-x)/d*.35,z:bz+(bz-z)/d*.35,nx:(bx-x)/d,nz:(bz-z)/d}}
// ---------- build city ----------
function stripGeo(pts,w,y){const P=[],I=[],U=[];let acc=0;const n=pts.length/2;
 for(let i=0;i<n;i++){const x=pts[i*2],z=pts[i*2+1];let dx,dz;if(i===0){dx=pts[2]-x;dz=pts[3]-z}else if(i===n-1){dx=x-pts[i*2-2];dz=z-pts[i*2-1]}else{dx=pts[i*2+2]-pts[i*2-2];dz=pts[i*2+3]-pts[i*2-1]}
  const l=Math.hypot(dx,dz)||1;const nx=-dz/l*w/2,nz=dx/l*w/2;if(i>0)acc+=Math.hypot(x-pts[i*2-2],z-pts[i*2-1]);
  P.push(x+nx,y,z+nz,x-nx,y,z-nz);U.push(0,acc/6,1,acc/6);if(i>0){const a=(i-1)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 return {P,I,U}}
function mergeInto(acc,g){const base=acc.P.length/3;acc.P.push(...g.P);acc.U.push(...g.U);for(const i of g.I)acc.I.push(i+base)}
function accGeo(acc,normalUp){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(acc.P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(acc.U,2));g.setIndex(acc.I);if(normalUp){const N=new Float32Array(acc.P.length);for(let i=1;i<N.length;i+=3)N[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(N,3))}else g.computeVertexNormals();return g}
function polyFill(pts,y){const sh=new THREE.Shape();for(let i=0;i<pts.length;i+=2)i?sh.lineTo(pts[i],-pts[i+1]):sh.moveTo(pts[i],-pts[i+1]);const g=new THREE.ShapeGeometry(sh);g.rotateX(-PI/2);g.translate(0,y,0);return g}
function mergeBufs(list,useColor){let np=0;for(const g of list)np+=g.attributes.position.count;const P=new Float32Array(np*3),N=new Float32Array(np*3),U=new Float32Array(np*2),C=useColor?new Float32Array(np*3):null;let o=0;
 for(const g of list){const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array;P.set(p,o*3);N.set(n,o*3);U.set(u,o*2);if(C){const c=g.userData.col;for(let i=0;i<g.attributes.position.count;i++){C[(o+i)*3]=c.r;C[(o+i)*3+1]=c.g;C[(o+i)*3+2]=c.b}}o+=g.attributes.position.count}
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)m.setAttribute('color',new THREE.BufferAttribute(C,3));return m}
function buildCity(){world.clear?world.clear():world.children.slice().forEach(c=>world.remove(c));grid=new Map();bpolys=[];roads=[];drive=[];stops=[];
 const C=city;S.background=new THREE.Color(C.sky);S.fog=new THREE.Fog(C.sky,180,560);
 const gm=new THREE.MeshStandardMaterial({map:groundTex,color:new THREE.Color(C.ground).multiplyScalar(.62),roughness:.95});const ground=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),gm);ground.rotation.x=-PI/2;ground.receiveShadow=true;world.add(ground);
 // parks & water
 const gl=[],wl=[];for(const p of CD.g)gl.push(polyFill(p,.03));for(const p of CD.w)wl.push(polyFill(p,.035));
 if(gl.length){const g=mergeBufs(gl.map(g=>g.index?g.toNonIndexed():g));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#5f8f4a',roughness:1,side:THREE.DoubleSide}));m.receiveShadow=true;world.add(m)}
 if(wl.length){const g=mergeBufs(wl.map(g=>g.index?g.toNonIndexed():g));world.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#4f86b0',roughness:.2,metalness:.1,side:THREE.DoubleSide})))}
 // roads
 const ra={P:[],I:[],U:[]},pa={P:[],I:[],U:[]},la={P:[],I:[],U:[]},ja={P:[],I:[],U:[]};
 for(const r of CD.r_){const ped=r.c==='pedestrian';const g=stripGeo(r.p,r.w,ped?.05:.06);mergeInto(ped?pa:ra,g);
  if(!ped){drive.push(r);const n=r.p.length/2;for(let i=0;i<n;i++){const x=r.p[i*2],z=r.p[i*2+1];const seg=10;const P=[],I=[],U=[];P.push(x,.061,z);U.push(.5,.5);for(let s=0;s<=seg;s++){const a=s/seg*PI*2;P.push(x+Math.cos(a)*r.w/2,.061,z+Math.sin(a)*r.w/2);U.push(.5,.5);if(s)I.push(0,s,s+1)}mergeInto(ja,{P,I,U})}
   if(r.w>=9){// dashed centre line
    let acc=0;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);if(L<.5)continue;const dx=(x1-x0)/L,dz=(z1-z0)/L;
     for(let t=(3-acc%6+6)%6;t<L-3;t+=6){const ax=x0+dx*t,az=z0+dz*t,bx=ax+dx*3,bz=az+dz*3;const g=stripGeo([ax,az,bx,bz],.18,.075);mergeInto(la,g)}acc+=L}}}}
 const am=new THREE.MeshStandardMaterial({map:asphTex,color:'#ffffff',roughness:.9,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
 const rm=new THREE.Mesh(accGeo(ra,true),am);rm.receiveShadow=true;world.add(rm);const jm=new THREE.Mesh(accGeo(ja,true),am);jm.receiveShadow=true;world.add(jm);
 if(pa.P.length){const pm=new THREE.Mesh(accGeo(pa,true),new THREE.MeshStandardMaterial({color:'#b9b2a3',roughness:.95,side:THREE.DoubleSide}));pm.receiveShadow=true;world.add(pm)}
 if(la.P.length)world.add(new THREE.Mesh(accGeo(la,true),new THREE.MeshBasicMaterial({color:'#f2efe4',side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})));
 // buildings
 const caps=[],sides=[];const pal=C.pal.map(c=>new THREE.Color(c).convertSRGBToLinear());let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 CD.b.forEach((b,i)=>{const p=b.p;bpolys.push(p);addToGrid(p,i);const sh=new THREE.Shape();for(let k=0;k<p.length;k+=2)k?sh.lineTo(p[k],-p[k+1]):sh.moveTo(p[k],-p[k+1]);
  let g;try{g=new THREE.ExtrudeGeometry(sh,{depth:b.h,bevelEnabled:false,steps:1})}catch(e){return}g.rotateX(-PI/2);
  const col=pal[(rnd()*pal.length)|0].clone().multiplyScalar(.85+rnd()*.3);
  // split groups: caps (0) / sides (1)
  const nonIdx=g.index?g.toNonIndexed():g;const grp=g.groups;const pos=nonIdx.attributes.position,nor=nonIdx.attributes.normal,uv=nonIdx.attributes.uv;
  for(const gr of grp){const sub=new THREE.BufferGeometry();const s=gr.start,c=gr.count;sub.setAttribute('position',new THREE.BufferAttribute(pos.array.slice(s*3,(s+c)*3),3));sub.setAttribute('normal',new THREE.BufferAttribute(nor.array.slice(s*3,(s+c)*3),3));sub.setAttribute('uv',new THREE.BufferAttribute(uv.array.slice(s*2,(s+c)*2),2));sub.userData.col=gr.materialIndex===0?col.clone().multiplyScalar(.55):col;(gr.materialIndex===0?caps:sides).push(sub)}});
 if(sides.length){const m=new THREE.Mesh(mergeBufs(sides,true),new THREE.MeshStandardMaterial({map:winTex,vertexColors:true,roughness:.8}));m.castShadow=true;m.receiveShadow=true;world.add(m)}
 if(caps.length){const m=new THREE.Mesh(mergeBufs(caps,true),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}));m.castShadow=true;m.receiveShadow=true;world.add(m)}
 // delivery stops: road points next to buildings, spread out
 const cand=[];for(const r of drive){if(r.c==='service'&&Math.random()<.6)continue;const n=r.p.length/2;for(let i=0;i<n-1;i++){const x0=r.p[i*2],z0=r.p[i*2+1],x1=r.p[i*2+2],z1=r.p[i*2+3],L=Math.hypot(x1-x0,z1-z0);for(let t=6;t<L-6;t+=18){const x=x0+(x1-x0)*t/L,z=z0+(z1-z0)*t/L;if(Math.hypot(x,z)>CD.r-30)continue;
   const nx=-(z1-z0)/L,nz=(x1-x0)/L;for(const s of [1,-1]){const bx=x+nx*s*(r.w/2+5),bz=z+nz*s*(r.w/2+5);const bi=hitBuilding(bx,bz);if(bi>=0){cand.push({x,z,bx,bz,bi,name:r.n});break}}}}}
 for(const c of cand)if(stops.every(s=>Math.hypot(s.x-c.x,s.z-c.z)>40))stops.push(c);
 // depot: road point closest to centre
 let best=null,bd=1e9;for(const r of drive){if(r.w<9)continue;for(let i=0;i<r.p.length;i+=2){const d=Math.hypot(r.p[i],r.p[i+1]);if(d<bd){bd=d;best={x:r.p[i],z:r.p[i+1],r,i:i/2}}}}
 if(!best){const r=drive[0];best={x:r.p[0],z:r.p[1],r,i:0}}depot=best;
 buildMinimap();spawnTraffic();placeMarkers()}
// ---------- minimap ----------
const mmC=document.createElement('canvas');mmC.width=mmC.height=1024;
function buildMinimap(){const g=mmC.getContext('2d');const s=1024/(CD.r*2+120),o=512;g.fillStyle=city.ground;g.fillRect(0,0,1024,1024);
 g.fillStyle='#6b9a55';for(const p of CD.g){g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](o+p[i]*s,o+p[i+1]*s);g.fill()}
 g.fillStyle='#c9c3b6';for(const p of CD.b){g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](o+p[i]*s,o+p[i+1]*s);g.fill()}
 g.strokeStyle='#2e3238';g.lineCap='round';g.lineJoin='round';for(const r of drive){g.lineWidth=Math.max(3,r.w*s);g.beginPath();for(let i=0;i<r.p.length;i+=2)g[i?'lineTo':'moveTo'](o+r.p[i]*s,o+r.p[i+1]*s);g.stroke()}
 mmC.userData={s,o}}
const mm=$('mm'),mg=mm.getContext('2d');
function drawMinimap(){const {s,o}=mmC.userData;const W=mm.width,zoom=2.2;mg.save();mg.fillStyle='#223';mg.fillRect(0,0,W,W);mg.translate(W/2,W/2);mg.rotate(-van.yaw-PI/2);mg.scale(zoom,zoom);mg.translate(-(o+van.x*s),-(o+van.z*s));mg.drawImage(mmC,0,0);
 const dot=(x,z,c,r)=>{mg.fillStyle=c;mg.beginPath();mg.arc(o+x*s,o+z*s,r,0,7);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=1.2;mg.stroke()};
 dot(depot.x,depot.z,'#3aa0ff',5);for(const t of job.targets)if(!t.done)dot(t.x,t.z,t===job.cur?'#ffb21a':'#ff7a1a',t===job.cur?6:4);for(const c of traffic)dot(c.x,c.z,'#ddd',2);
 mg.restore();mg.fillStyle='#ffb21a';mg.beginPath();mg.moveTo(W/2,W/2-12);mg.lineTo(W/2+8,W/2+8);mg.lineTo(W/2,W/2+3);mg.lineTo(W/2-8,W/2+8);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=2;mg.stroke()}
// ---------- van ----------
const van={x:0,z:0,yaw:0,v:0,steer:0,grp:null,wheels:[]};let depot=null;
function M(c,o){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5},o||{}))}
function makeVan(){const g=new THREE.Group();const body=M('#f5f5f2',{roughness:.35,metalness:.1}),dark=M('#1b1e22',{roughness:.7}),glass=new THREE.MeshPhysicalMaterial({color:'#18232d',roughness:.05,metalness:.2,clearcoat:1});
 const livery=ctex(512,256,(q,w,h)=>{q.fillStyle='#f5f5f2';q.fillRect(0,0,w,h);q.fillStyle='#ffb21a';q.fillRect(0,h*.62,w,h*.16);q.fillStyle='#13202d';q.font='800 70px Barlow,Arial';q.fillText('PARCEL',40,120);q.fillStyle='#ffb21a';q.fillText('RUSH',300,120);q.fillStyle='#13202d';q.font='600 26px Barlow,Arial';q.fillText('fast city delivery · 📦',44,160)});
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
 // parcels visible on roof rack? (count indicator)
 van.boxes=new THREE.Group();g.add(van.boxes);
 van.grp=g;S.add(g)}
makeVan();
// ---------- traffic ----------
let traffic=[];const CARS={};const carNames=['fairheaven','kiri','lasley','negotiator'];
const L=new THREE.GLTFLoader();let carsReady=Promise.all(carNames.map(n=>new Promise(res=>L.load('models/c_'+n+'.glb',gl=>{const sc=gl.scene;const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());if(sz.x>sz.z)sc.rotation.y=PI/2;root.updateMatrixWorld(true);
  let hz=0,hn=0;sc.traverse(m=>{if(m.isMesh){m.castShadow=true;if(/Badges|Numberplate/.test(m.name+(m.material&&m.material.name)))m.visible=false;if(/Headlights_UCB_Lights_and_Glass_0/.test(m.name)){hz+=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).z;hn++}}});if(hn&&hz/hn>0){sc.rotation.y+=PI;root.updateMatrixWorld(true)}
  b=new THREE.Box3().setFromObject(root);sz=b.getSize(new THREE.Vector3());root.scale.setScalar(4.3/sz.z);root.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);
  const w=new THREE.Group();w.add(root);CARS[n]=w;res()},undefined,()=>res()))));
const PAINT=['#b5121b','#1f5fd1','#e8e8e8','#222428','#2f8f4a','#e08a1e','#7b8790','#6a2c91'];
function spawnTraffic(){for(const c of traffic)S.remove(c.obj);traffic=[];carsReady.then(()=>{const rs=drive.filter(r=>r.w>=7&&r.p.length>=4);if(!rs.length)return;
 for(let i=0;i<16;i++){const r=rs[(Math.random()*rs.length)|0];const n=carNames[i%4];if(!CARS[n])continue;const o=CARS[n].clone(true);const col=PAINT[(Math.random()*PAINT.length)|0];
  o.traverse(m=>{if(m.isMesh&&/Bodymat/.test(m.material.name)){m.material=m.material.clone();m.material.map=null;m.material.color.set(col).convertSRGBToLinear()}});S.add(o);
  const c={obj:o,r,seg:0,t:Math.random(),dir:Math.random()<.5?1:-1,sp:7+Math.random()*4,x:0,z:0,yaw:0,wait:0};c.seg=(Math.random()*(r.p.length/2-1))|0;traffic.push(c)}})}
function tickTraffic(dt){for(const c of traffic){const p=c.r.p,n=p.length/2;let sp=c.sp;
  // slow if van is ahead
  const fx=Math.sin(c.yaw),fz=Math.cos(c.yaw),dx=van.x-c.x,dz=van.z-c.z,ahead=dx*-fx+dz*-fz,lat=Math.abs(dx*fz-dz*fx);if(ahead>0&&ahead<12&&lat<3)sp=Math.max(0,(ahead-6)*1.5);
  if(c.wait>0){c.wait-=dt;sp=0}
  let i=c.seg,x0=p[i*2],z0=p[i*2+1],x1=p[i*2+2],z1=p[i*2+3];const Ls=Math.hypot(x1-x0,z1-z0)||1;c.t+=c.dir*sp*dt/Ls;
  if(c.t>1){if(c.seg<n-2){c.seg++;c.t=0}else{c.dir=-1;c.t=1;c.wait=.5}}else if(c.t<0){if(c.seg>0){c.seg--;c.t=1}else{c.dir=1;c.t=0;c.wait=.5}}
  i=c.seg;x0=p[i*2];z0=p[i*2+1];x1=p[i*2+2];z1=p[i*2+3];const L2=Math.hypot(x1-x0,z1-z0)||1;const nx=-(z1-z0)/L2,nz=(x1-x0)/L2,off=c.r.o?0:c.dir*Math.min(c.r.w/4,2.4);
  const tx=lerp(x0,x1,c.t)+nx*off,tz=lerp(z0,z1,c.t)+nz*off;const ty=Math.atan2(-(x1-x0)*c.dir,-(z1-z0)*c.dir);
  c.x=tx;c.z=tz;let d=ty-c.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));c.yaw+=d*Math.min(1,dt*6);c.obj.position.set(c.x,0,c.z);c.obj.rotation.y=c.yaw;
  // bump with van
  const ddx=van.x-c.x,ddz=van.z-c.z,dd=Math.hypot(ddx,ddz);if(dd<3.4&&dd>.01){const k=(3.4-dd)/dd;van.x+=ddx*k*.6;van.z+=ddz*k*.6;if(Math.abs(van.v)>4){SND.hit();van.v*=-.25;job.time=Math.max(0,job.time-2);toast('Careful! −2s ⏱')}}}}
// ---------- markers ----------
const beamMat=new THREE.MeshBasicMaterial({color:'#ffb21a',transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
const ringMat=new THREE.MeshBasicMaterial({color:'#ffb21a',transparent:true,opacity:.8,depthWrite:false});
function marker(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,40,24,1,true),beamMat.clone());b.material.color.set(col);b.position.y=20;g.add(b);const r=new THREE.Mesh(new THREE.RingGeometry(3.6,4.4,32),ringMat.clone());r.material.color.set(col);r.rotation.x=-PI/2;r.position.y=.12;g.add(r);
 const box=new THREE.Mesh(new THREE.BoxGeometry(1.1,.8,1.1),M('#c79a5b',{roughness:.8}));box.position.y=3;g.add(box);g.userData.box=box;S.add(g);return g}
let mk=null,depotMk=null;function placeMarkers(){if(mk)S.remove(mk);if(depotMk)S.remove(depotMk);mk=marker('#ffb21a');mk.visible=false;depotMk=marker('#3aa0ff');depotMk.position.set(depot.x,0,depot.z);depotMk.userData.box.visible=false}
// ---------- jobs ----------
const job={state:'idle',targets:[],cur:null,time:0,earned:0,trip:0};
function capOf(){return 3+ST.up.cap*2}
function newTrip(){const n=capOf();const pool=stops.filter(s=>Math.hypot(s.x-van.x,s.z-van.z)>60);job.targets=[];
 for(let i=0;i<n&&pool.length;i++){const s=pool.splice((Math.random()*pool.length)|0,1)[0];job.targets.push(Object.assign({done:false},s))}
 // order by nearest-neighbour from depot for a fair timer
 let px=van.x,pz=van.z,tot=0;const ord=[];const left=job.targets.slice();while(left.length){left.sort((a,b)=>Math.hypot(a.x-px,a.z-pz)-Math.hypot(b.x-px,b.z-pz));const t=left.shift();tot+=Math.hypot(t.x-px,t.z-pz);px=t.x;pz=t.z;ord.push(t)}job.targets=ord;
 job.time=Math.round(25+tot/8.5*1.35+n*6);job.trip++;job.state='deliver';job.cur=job.targets[0];showTarget();updBoxes();SND.load();toast('📦 '+n+' parcels loaded — go!')}
function showTarget(){if(!job.cur){mk.visible=false;return}mk.visible=true;mk.position.set(job.cur.x,0,job.cur.z)}
function updBoxes(){van.boxes.clear?van.boxes.clear():van.boxes.children.slice().forEach(c=>van.boxes.remove(c));$('hBox').textContent='📦 '+job.targets.filter(t=>!t.done).length}
function deliver(){const t=job.cur;t.done=true;const bonus=Math.round(40+job.time*.8+ST.up.cap*5);ST.coins+=bonus;ST.deliv++;job.earned+=bonus;save();SND.coin();toast('Delivered! +'+bonus+' 🪙');throwBox(t);
 const nx=job.targets.find(x=>!x.done);if(nx){job.cur=nx;job.time+=12;showTarget()}else{job.cur=null;job.state='return';mk.visible=false;toast('All delivered! Back to the depot 🏁')}updBoxes();updHud()}
function throwBox(t){const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.7),M('#c79a5b',{roughness:.8}));b.position.set(van.x,2,van.z);S.add(b);const tx=t.bx,tz=t.bz;let k=0;const iv=setInterval(()=>{k+=.05;b.position.x=lerp(van.x,tx,k);b.position.z=lerp(van.z,tz,k);b.position.y=2+Math.sin(k*PI)*2.5-k*1.6;b.rotation.y+=.2;if(k>=1){clearInterval(iv);setTimeout(()=>S.remove(b),4000)}},16)}
// ---------- input ----------
const IN={l:0,r:0,g:0,b:0};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')IN.l=1;if(k==='arrowright'||k==='d')IN.r=1;if(k==='arrowup'||k==='w')IN.g=1;if(k==='arrowdown'||k==='s')IN.b=1});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')IN.l=0;if(k==='arrowright'||k==='d')IN.r=0;if(k==='arrowup'||k==='w')IN.g=0;if(k==='arrowdown'||k==='s')IN.b=0});
for(const [id,key] of [['cL','l'],['cR','r'],['cG','g'],['cB','b']]){const el=$(id);const on=e=>{e.preventDefault();IN[key]=1;el.classList.add('on');SND.unlock()},off=e=>{e.preventDefault();IN[key]=0;el.classList.remove('on')};
 el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('pointerleave',off)}
// ---------- sound ----------
const SND=(()=>{let ctx=null,eng=null,eg=null,ef=null;function unlock(){if(ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();eng=ctx.createOscillator();eng.type='sawtooth';ef=ctx.createBiquadFilter();ef.type='lowpass';ef.frequency.value=500;eg=ctx.createGain();eg.gain.value=0;eng.connect(ef);ef.connect(eg);eg.connect(ctx.destination);eng.start()}catch(e){}}
 function tone(f,d,type,vol,slide){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,ctx.currentTime+d);g.gain.setValueAtTime(vol||.2,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+d);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)}
 return{unlock,engine(sp,gas){if(!ctx)return;eng.frequency.setTargetAtTime(38+Math.abs(sp)*3.2+(gas?14:0),ctx.currentTime,.1);eg.gain.setTargetAtTime(game?.045+(gas?.03:0):0,ctx.currentTime,.2);ef.frequency.setTargetAtTime(420+Math.abs(sp)*25,ctx.currentTime,.2)},
  coin(){tone(880,.12,'square',.08);setTimeout(()=>tone(1320,.2,'square',.07),90)},hit(){tone(120,.25,'sawtooth',.18,50)},load(){tone(440,.1,'triangle',.15);setTimeout(()=>tone(660,.15,'triangle',.15),100)},tick(){tone(1000,.05,'square',.05)},
  mute(){if(eg)eg.gain.value=0}}})();
// ---------- hud ----------
let toastT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),1700)}
function fmtT(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function updHud(){$('hCoins').textContent='🪙 '+ST.coins.toLocaleString('en-US');$('mCoins').textContent='🪙 '+ST.coins.toLocaleString('en-US')}
// ---------- menu ----------
function renderMenu(){$('cities').innerHTML=CITIES.map(c=>`<div class="city" data-k="${c.k}"><div class="f">${c.f}</div><b>${c.name}</b><small>${c.sub}</small><div class="st">${ST.best[c.k]?'Best trip: 🪙 '+ST.best[c.k]:'Real streets · tap to drive'}</div></div>`).join('');updHud()}
$('cities').onclick=async e=>{const el=e.target.closest('.city');if(!el)return;SND.unlock();const c=CITIES.find(x=>x.k===el.dataset.k);el.querySelector('.st').textContent='Loading map…';
 try{CD=await fetch('data/'+c.k+'.json').then(r=>r.json())}catch(err){el.querySelector('.st').textContent='Could not load map';return}city=c;startCity()};
$('garBtn').onclick=()=>openGarage();
function openGarage(){const b=$('mbox');b.innerHTML='<h2>🔧 Garage</h2><div style="opacity:.75;margin-bottom:6px">Upgrade your delivery van</div>'+UPS.map(([k,n,d,pr])=>{const lv=ST.up[k],max=lv>=3,cost=max?0:pr[lv+1];return `<div class="up"><div><b>${n}</b><small>${d}</small><span class="lv">${[1,2,3].map(i=>`<i class="${i<=lv?'f':''}"></i>`).join('')}</span></div>${max?'<b>MAX</b>':`<button class="btn" data-up="${k}" ${ST.coins<cost?'style="opacity:.5"':''}>🪙 ${cost}</button>`}</div>`}).join('')+'<div class="row" style="justify-content:center;margin-top:10px"><button class="btn g" id="gClose">Close</button></div>';
 $('modal').classList.remove('hide');$('gClose').onclick=()=>$('modal').classList.add('hide');
 b.querySelectorAll('[data-up]').forEach(x=>x.onclick=()=>{const k=x.dataset.up,u=UPS.find(u=>u[0]===k),cost=u[3][ST.up[k]+1];if(ST.coins<cost){toast('Not enough coins 🪙');return}ST.coins-=cost;ST.up[k]++;save();SND.coin();updHud();openGarage()})}
let game=false,paused=false;
function startCity(){$('menu').classList.add('hide');$('hud').classList.remove('hide');buildCity();
 van.x=depot.x;van.z=depot.z;const r=depot.r,i=Math.min(depot.i,r.p.length/2-2);van.yaw=Math.atan2(-(r.p[i*2+2]-r.p[i*2]),-(r.p[i*2+3]-r.p[i*2+1]));van.v=0;
 job.trip=0;job.earned=0;game=true;paused=false;newTrip();updHud();camInit=true}
function endTrip(win){game=false;SND.mute();const b=$('mbox');const best=Math.max(ST.best[city.k]||0,job.earned);ST.best[city.k]=best;save();
 b.innerHTML=`<h2>${win?'🏁 Trip complete!':'⏰ Time\'s up!'}</h2><div style="font-size:18px;margin:8px 0">Earned this shift: <b>🪙 ${job.earned}</b></div><div style="opacity:.75">${city.name} · trip ${job.trip}</div><div class="row" style="justify-content:center;margin-top:12px;gap:10px"><button class="btn" id="eAgain">${win?'Next trip ▶':'Try again'}</button><button class="btn g" id="eGar">🔧 Garage</button><button class="btn g" id="eMenu">Cities</button></div>`;
 $('modal').classList.remove('hide');
 $('eAgain').onclick=()=>{$('modal').classList.add('hide');game=true;if(!win){job.earned=0;van.x=depot.x;van.z=depot.z;van.v=0}newTrip()};
 $('eGar').onclick=()=>{openGarage();const c=$('gClose');c.onclick=()=>endTrip(win)};
 $('eMenu').onclick=()=>{$('modal').classList.add('hide');$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}}
$('pauseB').onclick=()=>{if(!game)return;paused=true;game=false;SND.mute();const b=$('mbox');b.innerHTML='<h2>⏸ Paused</h2><div class="row" style="justify-content:center;gap:10px;margin-top:10px"><button class="btn" id="pRes">Resume</button><button class="btn g" id="pMenu">Cities</button></div>';$('modal').classList.remove('hide');
 $('pRes').onclick=()=>{$('modal').classList.add('hide');game=true;paused=false};$('pMenu').onclick=()=>{$('modal').classList.add('hide');paused=false;$('hud').classList.add('hide');$('menu').classList.remove('hide');renderMenu()}};
// ---------- physics ----------
let camInit=true;const camPos=new THREE.Vector3(),camLook=new THREE.Vector3();
function step(dt){const eng=ST.up.eng,hand=ST.up.hand;const vmax=17+eng*3,acc=7+eng*1.6,steerMax=.62+hand*.06;
 const gas=IN.g,brk=IN.b;if(gas)van.v+=acc*dt*(van.v<0?2.2:1);else if(brk)van.v-=(van.v>0?16:5)*dt;else van.v*=1-dt*.55;
 van.v=clamp(van.v,-6,vmax);if(!gas&&!brk&&Math.abs(van.v)<.15)van.v=0;
 const st=(IN.r?1:0)-(IN.l?1:0);van.steer=lerp(van.steer,st*steerMax,Math.min(1,dt*(st?5:8)));
 const turn=van.steer*van.v/4.6*(1-Math.min(.45,Math.abs(van.v)/60));van.yaw-=turn*dt;
 const fx=-Math.sin(van.yaw),fz=-Math.cos(van.yaw);let nx=van.x+fx*van.v*dt,nz=van.z+fz*van.v*dt;
 // collision against buildings with 4 probe points
 let hit=false;
 const probes=[[0,-3.3],[0,2.4],[1.05,-2.6],[-1.05,-2.6],[1.05,1.9],[-1.05,1.9]];const cs=Math.cos(van.yaw),sn=Math.sin(van.yaw);
 for(const [ox,oz] of probes){const px=nx+ox*cs+oz*sn,pz=nz-ox*sn+oz*cs;const bi=hitBuilding(px,pz);if(bi>=0){const o=pushOut(px,pz,bi);nx+=o.x-px;nz+=o.z-pz;hit=true}}
 if(hit){if(Math.abs(van.v)>6){SND.hit();toast('Bump! 💥')}van.v*=.35}
 const rr=CD.r+40,d0=Math.hypot(nx,nz);if(d0>rr){nx*=rr/d0;nz*=rr/d0;van.v*=.5}
 van.x=nx;van.z=nz;van.grp.position.set(van.x,0,van.z);van.grp.rotation.y=van.yaw;van.grp.rotation.z=lerp(van.grp.rotation.z,-van.steer*Math.abs(van.v)/vmax*.05,.2);
 for(const w of van.wheels)w.rotation.x-=van.v*dt/.42;for(const p of van.fw)p.rotation.y=-van.steer*.9;
 van.tail.emissiveIntensity=brk&&van.v>0?2.2:.3;
 // jobs
 if(job.state!=='idle'){job.time-=dt;if(job.time<=0&&game){endTrip(false);return}
  if(job.cur&&Math.hypot(van.x-job.cur.x,van.z-job.cur.z)<5.5&&Math.abs(van.v)<3)deliver();
  if(job.state==='return'&&Math.hypot(van.x-depot.x,van.z-depot.z)<6&&Math.abs(van.v)<3){const bonus=Math.round(30+job.time*1.5);ST.coins+=bonus;job.earned+=bonus;save();updHud();job.state='idle';endTrip(true)}}
 tickTraffic(dt)}
function hud(){$('hTime').textContent='⏱ '+fmtT(job.time);$('hTime').style.color=job.time<15?'#ff6a5a':'#fff';$('speed').innerHTML=Math.round(Math.abs(van.v)*3.6)+'<small>km/h</small>';
 const tg=job.state==='return'?depot:job.cur;if(tg){const dx=tg.x-van.x,dz=tg.z-van.z,dist=Math.hypot(dx,dz);const ang=Math.atan2(dx,-dz);const rel=ang+van.yaw;$('arrow').querySelector('svg').style.transform=`rotate(${rel}rad)`;$('dist').textContent=dist>999?(dist/1000).toFixed(1)+' km':Math.round(dist)+' m';
  $('task').innerHTML=job.state==='return'?'🏁 Return to the <b>depot</b>':`📍 Deliver to <b>${tg.name||'the marked address'}</b>`}
 drawMinimap()}
// ---------- loop ----------
let last=performance.now();function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;
 if(game&&CD){step(dt);hud()}SND.engine(van.v,IN.g&&game);
 if(CD){const t=now/1000;if(mk&&mk.visible){mk.userData.box.position.y=3+Math.sin(t*3)*.4;mk.userData.box.rotation.y=t;mk.children[1].scale.setScalar(1+Math.sin(t*4)*.06)}
  // chase camera
  const fx=-Math.sin(van.yaw),fz=-Math.cos(van.yaw);const back=11+Math.abs(van.v)*.12,up=5.2;const want=new THREE.Vector3(van.x-fx*back,up,van.z-fz*back);
  // keep camera out of buildings
  let bi=hitBuilding(want.x,want.z);let k=1;while(bi>=0&&k>.25){k-=.15;want.set(van.x-fx*back*k,up+(1-k)*6,van.z-fz*back*k);bi=hitBuilding(want.x,want.z)}
  if(camInit){camPos.copy(want);camInit=false}else camPos.lerp(want,Math.min(1,dt*4));cam.position.copy(camPos);camLook.set(van.x+fx*6,1.4,van.z+fz*6);cam.lookAt(camLook);
  sun.position.set(van.x+60,120,van.z+40);sun.target.position.set(van.x,0,van.z)}
 else{const t=now/4000;cam.position.set(Math.cos(t)*40,25,Math.sin(t)*40);cam.lookAt(0,0,0)}
 R.render(S,cam)}
renderMenu();requestAnimationFrame(loop);
window.PR={ST,IN,van,job,start:k=>{const el=document.querySelector('.city[data-k="'+k+'"]');el&&el.click()},stops:()=>stops,depot:()=>depot,tp:(x,z,y)=>{van.x=x;van.z=z;if(y!=null)van.yaw=y}};
})();
