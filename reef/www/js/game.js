/* Reef Keeper — prototype v2: tanks, wallpapers, decor shop & placement */
(function(){
'use strict';
{const ss=THREE.Color.prototype.setStyle;THREE.Color.prototype.setStyle=function(v){ss.call(this,v);return this.convertSRGBToLinear()}}
const PI=Math.PI,TAU=PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,$=id=>document.getElementById(id);
let rnd=Math.random;
function seeded(s){let a=s>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const W=16,H=9,D=6;const VIS={x:6.5,lo:1.4,hi:7.4};
const cv=$('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene();
const FOG=new THREE.Color('#0a4d73');S.fog=new THREE.FogExp2(FOG.clone(),.045);S.background=FOG.clone();
const cam=new THREE.PerspectiveCamera(42,1,.1,100);
const U={t:{value:0}};

// ================= DATA =================
const WALLS={
 deep:{name:'Deep Blue',price:0,stops:['#2a9bd0','#0f5f8e','#073450'],hills:['rgba(8,60,90,.55)','rgba(6,48,74,.7)','rgba(5,38,60,.85)'],fog:'#0a4d73'},
 lagoon:{name:'Tropical Lagoon',price:800,stops:['#5fe0e6','#18a7c2','#0a6b8a'],hills:['rgba(20,140,150,.45)','rgba(14,110,130,.6)','rgba(8,84,110,.8)'],fog:'#127a92'},
 kelp:{name:'Kelp Forest',price:1200,stops:['#6fc39a','#1f7a62','#0b3b33'],hills:['rgba(20,80,50,.6)','rgba(14,64,42,.75)','rgba(8,46,34,.9)'],fog:'#145c4c',kelp:1},
 sunset:{name:'Coral Sunset',price:1500,stops:['#ff9e7a','#b4508f','#3a2466'],hills:['rgba(120,40,90,.5)','rgba(80,30,80,.7)','rgba(50,20,64,.85)'],fog:'#4b2c6e'},
 night:{name:'Night Glow',price:2500,stops:['#1b2f6b','#0b1640','#040818'],hills:['rgba(10,20,60,.6)','rgba(6,14,44,.75)','rgba(3,8,26,.9)'],fog:'#08123a',stars:1},
 ruins:{name:'Sunken City',price:3000,stops:['#3fb0c9','#1a6c8a','#0a3550'],hills:['rgba(10,70,95,.5)','rgba(8,56,80,.7)','rgba(6,42,64,.85)'],fog:'#0f5372',ruins:1}};
const CATS=['Plants','Corals','Rocks','Ornaments'];
const DECOR={
 grass:{name:'Sea Grass',cat:'Plants',price:120,beauty:1},
 kelp:{name:'Tall Kelp',cat:'Plants',price:250,beauty:2},
 redplant:{name:'Ruby Ludwigia',cat:'Plants',price:300,beauty:3},
 anemone:{name:'Anemone',cat:'Plants',price:800,beauty:5},
 brain:{name:'Brain Coral',cat:'Corals',price:600,beauty:4},
 brainp:{name:'Violet Coral',cat:'Corals',price:650,beauty:4},
 tube:{name:'Tube Coral',cat:'Corals',price:500,beauty:3},
 tubey:{name:'Golden Tubes',cat:'Corals',price:550,beauty:3},
 fan:{name:'Red Sea Fan',cat:'Corals',price:700,beauty:4},
 fanp:{name:'Purple Sea Fan',cat:'Corals',price:700,beauty:4},
 rock:{name:'Pebble Rock',cat:'Rocks',price:200,beauty:1},
 rockbig:{name:'Big Boulder',cat:'Rocks',price:450,beauty:2},
 drift:{name:'Driftwood',cat:'Rocks',price:350,beauty:2},
 star:{name:'Starfish',cat:'Ornaments',price:150,beauty:1},
 chest:{name:'Treasure Chest',cat:'Ornaments',price:1200,beauty:6},
 diver:{name:'Old Diver',cat:'Ornaments',price:1500,beauty:7},
 castle:{name:'Sand Castle',cat:'Ornaments',price:2500,beauty:9},
 ship:{name:'Sunken Ship',cat:'Ornaments',price:3000,beauty:10}};
const TANKS={
 home:{name:'Home Tank',water:'fresh',icon:'🏠',price:0,sand:[.9,.78,.56],wall:'deep',
  decor:[['rockbig',-5.6,-1.6],['rock',-4.1,-2.2],['rockbig',5.3,-1.8],['rock',6.6,-.6],['rock',1.2,-2.4],['kelp',-7,-1.8],['grass',-6.2,-.6],['kelp',-3.2,-2.4],['kelp',3.4,-2.3],['kelp',7.2,-2],['redplant',4.6,-.9],['redplant',-1.6,-2.5],['grass',1.9,.6],['brain',2.6,-1.5],['brainp',-2.4,.4],['tube',-1,-1.9],['tubey',4.3,.2],['fan',-3.4,-2.6],['fanp',5.9,-2.7],['chest',-2.3,-.9]],
  fish:[['clown',1.05,'Sunny'],['clown',.85,'Coral'],['tang',1.1,'Bluey'],['gold',1.15,'Mango'],['gold',.9,'Peach'],['angel',1.1,'Stripe'],['angel',.95,'Zebra'],['yellow',.95,'Lemon'],['neon',16]]},
 reef:{name:'Coral Reef',water:'salt',icon:'🪸',price:5000,need:4,sand:[.97,.93,.82],wall:'lagoon',
  decor:[['brain',-5.5,-1.8],['brainp',-3.5,-2.3],['fan',-6.6,-2.6],['fanp',6.4,-2.5],['tube',5,-1.6],['tubey',-1.2,-2.4],['anemone',1.6,-1.2],['anemone',-4.4,.3],['rock',3.4,-2.4],['star',.4,1.2],['star',-2.8,1.4],['grass',6.8,-.4],['brain',3.6,-1.0],['tube',-6,-.4],['fan',-1.8,-2.8],['kelp',7.3,-2.2],['kelp',-7.3,-2.1],['rockbig',-4.6,-2.5],['brainp',.6,-2.2],['redplant',2.6,-2.6]],
  fish:[['clown',1,'Pip'],['clown',.9,'Pop'],['yellow',1,'Sol'],['yellow',.9,'Luna'],['tang',1.05,'Skye'],['neon',10]]},
 };

// ================= SAVE =================
const KEY='rk_save_v4';
function defTank(id){const T=TANKS[id];return{fish:[],wall:T.wall,decor:T.decor.map((d,i)=>({t:d[0],x:d[1],z:d[2],r:d[0].startsWith('fan')?((i%3)-1)*.25:((i*2.39)%TAU),s:1000+i*77+id.length*13}))}}
let ST=null;try{ST=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!ST)ST={coins:400,pearls:3,lv:1,xp:0,cur:'home',walls:['deep'],tanks:{home:defTank('home')},col:[],seen:Date.now()};
for(const k of ['xp','col'])if(ST[k]===undefined)ST[k]=k==='xp'?0:[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}

// ================= SOUND (synthesized, no files) =================
const SND=(()=>{let ctx=null,master=null,amb=null,on=true;try{on=localStorage.getItem('rk_snd')!=='0'}catch(e){}
 function unlock(){if(ctx){if(ctx.state==='suspended')ctx.resume();return}try{ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=on?.8:0;master.connect(ctx.destination);startAmb()}catch(e){ctx=null}}
 function env(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
 function tone(f0,f1,dur,type,vol,delay){if(!ctx)return;const t=ctx.currentTime+(delay||0),o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);env(g,t,.008,dur,vol);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
 function noiseBuf(sec){const b=ctx.createBuffer(1,ctx.sampleRate*sec,ctx.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}return b}
 function nz(dur,f0,f1,q,vol,delay){if(!ctx)return;const t=ctx.currentTime+(delay||0),s=ctx.createBufferSource();s.buffer=noiseBuf(dur+.1);const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=ctx.createGain();env(g,t,.05,dur,vol);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.1)}
 function startAmb(){const s=ctx.createBufferSource();s.buffer=noiseBuf(4);s.loop=true;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;const g=ctx.createGain();g.gain.value=.22;s.connect(f);f.connect(g);g.connect(master);s.start();amb=g;
  (function blip(){if(ctx){const n=1+((Math.random()*3)|0);for(let i=0;i<n;i++){const b=300+Math.random()*500;tone(b,b*2.4,.07+Math.random()*.05,'sine',.035+Math.random()*.03,i*.09)}}setTimeout(blip,500+Math.random()*1600)})()}
 return{unlock,get on(){return on},toggle(){on=!on;try{localStorage.setItem('rk_snd',on?'1':'0')}catch(e){}if(master)master.gain.value=on?.8:0},
  tap(){tone(1400,900,.05,'sine',.08)},
  feed(){for(let i=0;i<4;i++)tone(700+Math.random()*300,220,.12,'sine',.09,i*.07)},
  eat(){tone(500+Math.random()*200,1100,.06,'sine',.06)},
  coin(){tone(1318,0,.12,'triangle',.12);tone(1760,0,.22,'triangle',.11,.08)},
  buy(){[784,988,1175,1568].forEach((f,i)=>tone(f,0,.16,'triangle',.1,i*.07))},
  thud(){tone(160,60,.22,'sine',.25);nz(.12,600,200,1,.1)},
  splash(){nz(.5,2400,500,.8,.18);for(let i=0;i<6;i++)tone(400+Math.random()*600,1400,.08,'sine',.05,.05+i*.05)},
  whoosh(){nz(.7,300,2200,.7,.16)},
  err(){tone(220,160,.18,'square',.05)}}})();

// ================= HELPERS =================
function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vnoise(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);return lerp(lerp(hash(ix,iy),hash(ix+1,iy),sx),lerp(hash(ix,iy+1),hash(ix+1,iy+1),sx),sy)}
function fbm(x,y){let v=0,a=.5,f=1;for(let i=0;i<4;i++){v+=a*vnoise(x*f,y*f);f*=2;a*=.5}return v}
const CAUS=`uniform float uT;varying vec3 vWp;
float caus(vec2 p,float t){p=p*1.6-250.;vec2 i=p;float c=1.;float inten=.005;
 for(int n=0;n<4;n++){float tt=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
 c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten)));}
 c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}`;
function addCaustics(mat,str){mat.onBeforeCompile=sh=>{sh.uniforms.uT=U.t;
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+CAUS).replace('#include <dithering_fragment>',
 `#include <dithering_fragment>
 float up=clamp(vNormal.y*.5+.6,0.,1.);float k=caus(vWp.xz*.55+vec2(vWp.y*.15,0.),uT*.45)*1.4;
 gl_FragColor.rgb+=vec3(.55,.85,1.)*clamp(k,0.,1.2)*${str.toFixed(2)}*up*smoothstep(9.,0.,vWp.y);`)};
 mat.customProgramCacheKey=()=>'caus'+str;return mat}
const sandH=(x,z)=>.35+fbm(x*.25+10,z*.25)*.9+Math.max(0,-z-1)*.35-Math.max(0,z-1.5)*.15;

// ================= LIGHTS =================
S.add(new THREE.HemisphereLight('#a6e6ff','#1d4a52',.75));
const sun=new THREE.DirectionalLight('#dff6ff',1.25);sun.position.set(3,16,4);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:8,bottom:-6,near:1,far:30});sun.shadow.bias=-.0008;S.add(sun);
const rim=new THREE.DirectionalLight('#3fc4ff',.5);rim.position.set(-6,4,-6);S.add(rim);

// ================= BACKDROP =================
const wallCache={};
const BGIMG={};const BG_READY=Promise.all(Object.keys(WALLS).map(k=>new Promise(res=>{const im=new Image();im.onload=()=>{BGIMG[k]=im;res()};im.onerror=()=>res();im.src='img/bg/'+k+'.jpg'})));
function paintBg(g,W2,H2,im){// Gemini art: centered, edges feathered into the gradient
 const bw=W2*.62,bh=H2*.86,bx=(W2-bw)/2;const c=document.createElement('canvas');c.width=Math.round(bw);c.height=Math.round(bh);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
 x.globalCompositeOperation='destination-in';let gr=x.createLinearGradient(0,0,c.width,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.12,'#000');gr.addColorStop(.88,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);
 gr=x.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,'#000');gr.addColorStop(.82,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);g.drawImage(c,bx,0)}
function wallTex(id){if(wallCache[id])return wallCache[id];const w=WALLS[id];const r=seeded(id.length*991+7);
 const t=ctex(2048,740,(g,W2,H2)=>{const gr=g.createLinearGradient(0,0,0,H2);gr.addColorStop(0,w.stops[0]);gr.addColorStop(.55,w.stops[1]);gr.addColorStop(1,w.stops[2]);g.fillStyle=gr;g.fillRect(0,0,W2,H2);
  if(w.stars)for(let i=0;i<160;i++){g.fillStyle='rgba(160,230,255,'+(r()*.8)+')';g.beginPath();g.arc(r()*W2,r()*H2*.8,r()*1.8+.3,0,TAU);g.fill()}
  if(w.ruins){g.fillStyle='rgba(8,50,72,.55)';for(let i=0;i<9;i++){const x=r()*W2,cw=30+r()*60,ch=80+r()*170;g.fillRect(x,H2*.75-ch,cw,ch);g.beginPath();g.arc(x+cw/2,H2*.75-ch,cw/2,PI,0);g.fill()}
   for(let i=0;i<6;i++){const x=r()*W2;g.fillRect(x,H2*.45,10,H2*.3);g.fillRect(x+40,H2*.45,10,H2*.3);g.fillRect(x-6,H2*.43,62,12)}}
  if(w.kelp){for(let i=0;i<26;i++){const x=r()*W2,hh=H2*(.4+r()*.5);g.strokeStyle='rgba(20,70,40,'+(.3+r()*.4)+')';g.lineWidth=6+r()*10;g.beginPath();g.moveTo(x,H2);
   for(let y=0;y<hh;y+=20)g.lineTo(x+Math.sin(y*.02+i)*16,H2-y);g.stroke()}}
  for(let l=0;l<3;l++){g.fillStyle=w.hills[l];g.beginPath();g.moveTo(0,H2);
   for(let x=0;x<=W2;x+=8){const y=H2*(.62+l*.09)-fbm(x*.006+l*7,l)*H2*(.32-l*.06);g.lineTo(x,y)}g.lineTo(W2,H2);g.fill()}
  if(w.stars)for(let i=0;i<40;i++){const c=['#6ff','#f6f','#ff8'][i%3];g.fillStyle=c;g.globalAlpha=.5;g.beginPath();g.arc(r()*W2,H2*(.55+r()*.4),r()*2.5+1,0,TAU);g.fill();g.globalAlpha=1}
  for(let i=0;i<40;i++){g.fillStyle='rgba(180,235,255,'+(r()*.05)+')';g.beginPath();g.arc(r()*W2,r()*H2*.6,r()*40+10,0,TAU);g.fill()}if(BGIMG[id])paintBg(g,W2,H2,BGIMG[id])});
 wallCache[id]=t;return t}
const back=new THREE.Mesh(new THREE.PlaneGeometry(W*2.8,H*1.8),new THREE.MeshBasicMaterial({fog:false}));back.position.set(0,H*.5,-D*.5-.2);S.add(back);
function setWall(id){back.material.map=wallTex(id);back.material.needsUpdate=true;const f=new THREE.Color(WALLS[id].fog);S.fog.color.copy(f);S.background.copy(f)}

// ================= SAND =================
const sandGeo=new THREE.PlaneGeometry(W+26,D+8,240,90);sandGeo.rotateX(-PI/2);sandGeo.translate(0,0,2);
{const p=sandGeo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,sandH(x,z)+(vnoise(x*3,z*3)-.5)*.05+Math.sin(x*2.2+Math.sin(z*1.3)*1.5)*.025)}
 sandGeo.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(p.count*3),3));sandGeo.computeVertexNormals()}
function setSand(rgb){const p=sandGeo.attributes.position,c=sandGeo.attributes.color,cc=new THREE.Color();
 for(let i=0;i<p.count;i++){const n=fbm(p.getX(i)*.9,p.getZ(i)*.9);cc.setRGB(rgb[0]+n*.08-.04,rgb[1]+n*.08-.04,rgb[2]+n*.06-.03).convertSRGBToLinear();c.setXYZ(i,cc.r,cc.g,cc.b)}c.needsUpdate=true}
const sand=new THREE.Mesh(sandGeo,addCaustics(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}),.6));sand.receiveShadow=true;S.add(sand);
{const pg=new THREE.IcosahedronGeometry(.08,1),pm=new THREE.MeshStandardMaterial({roughness:.8});const r=seeded(42);
 const pi=new THREE.InstancedMesh(pg,pm,220),M4=new THREE.Matrix4(),q=new THREE.Quaternion(),cc=new THREE.Color();
 for(let i=0;i<220;i++){const x=(r()-.5)*W*1.1,z=(r()-.5)*D*.9,s=.5+r()*1.6;M4.compose(new THREE.Vector3(x,sandH(x,z)+.02,z),q.setFromEuler(new THREE.Euler(r()*3,r()*3,0)),new THREE.Vector3(s,s*.6,s));
  pi.setMatrixAt(i,M4);pi.setColorAt(i,cc.setHSL(.07+r()*.05,.25+r()*.3,.35+r()*.35).convertSRGBToLinear())}pi.receiveShadow=pi.castShadow=true;S.add(pi)}

// ================= DECOR MAKERS (local space, base at y=0) =================
const swayMats={};
function swayHook(sh){sh.uniforms.uT=U.t;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;attribute float aPh;').replace('#include <begin_vertex>',
 `#include <begin_vertex>
 vec4 wp=modelMatrix*vec4(position,1.);float hh=max(position.y,0.);
 transformed.x+=sin(uT*1.1+wp.x*.7+aPh)*hh*hh*.06;transformed.z+=cos(uT*.8+wp.x*.5+aPh)*hh*hh*.035;`)}
function swayMat(color,emis){const k=color+(emis||'');if(swayMats[k])return swayMats[k];
 const m=new THREE.MeshStandardMaterial({color,roughness:.6,side:THREE.DoubleSide,emissive:emis||'#000',emissiveIntensity:.25});
 m.onBeforeCompile=swayHook;m.customProgramCacheKey=()=>'sway';swayMats[k]=m;return m}
function ribbon(h,w,bend){const g=new THREE.PlaneGeometry(w,h,1,14);g.translate(0,h/2,0);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const y=p.getY(i),t=y/h;p.setX(i,p.getX(i)*(1-t*.75)+Math.sin(t*2.2)*bend*t);p.setZ(i,Math.sin(t*3+p.getX(i)*6)*.04)}g.computeVertexNormals();return g}
function phAttr(g,ph){g.setAttribute('aPh',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(ph),1));return g}
function clump(r,n,hmin,hmax,color,emis){const grp=new THREE.Group(),mat=swayMat(color,emis);
 for(let i=0;i<n;i++){const g=phAttr(ribbon(hmin+r()*(hmax-hmin),.14+r()*.1,(r()-.5)*.6),r()*6);
  const m=new THREE.Mesh(g,mat);m.position.set((r()-.5)*.7,-.05,(r()-.5)*.5);m.rotation.y=r()*PI;m.castShadow=true;grp.add(m)}return grp}
function rockG(r,s,sy,hue){const g=new THREE.SphereGeometry(1,40,28),p=g.attributes.position,v=new THREE.Vector3(),col=[];const o=r()*50;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=fbm(v.x*1.3+o,v.y*1.3+v.z*1.1);v.multiplyScalar(.75+n*.55);v.y*=sy;if(v.y<-.3)v.y=-.3;p.setXYZ(i,v.x,v.y,v.z);
  const c=new THREE.Color().setHSL(hue,.22,.3+n*.22+Math.max(0,v.y)*.05).convertSRGBToLinear();col.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const m=new THREE.Mesh(g,addCaustics(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9}),.45));m.scale.setScalar(s);m.position.y=.1*s;m.castShadow=m.receiveShadow=true;const grp=new THREE.Group();grp.add(m);return grp}
function brainG(col,s){const g=new THREE.SphereGeometry(1,64,32,0,TAU,0,PI/2),p=g.attributes.position,v=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const rr=1+Math.sin(v.x*14+Math.sin(v.z*9)*2)*Math.cos(v.z*14)*.035;v.multiplyScalar(rr);p.setXYZ(i,v.x,v.y*.72,v.z)}
 g.computeVertexNormals();const m=new THREE.Mesh(g,addCaustics(new THREE.MeshStandardMaterial({color:col,roughness:.75,emissive:col,emissiveIntensity:.15}),.3));m.scale.setScalar(s);m.position.y=-.05;m.castShadow=m.receiveShadow=true;const grp=new THREE.Group();grp.add(m);return grp}
function tubeG(r,col){const grp=new THREE.Group(),mat=addCaustics(new THREE.MeshStandardMaterial({color:col,roughness:.6,emissive:col,emissiveIntensity:.18}),.25);
 for(let i=0;i<9;i++){const h=.5+r()*1.1,rr=.09+r()*.06;const c=new THREE.Mesh(new THREE.CylinderGeometry(rr*1.15,rr,h,14,1,true),mat);
  c.position.set((r()-.5)*.6,h/2-.05,(r()-.5)*.5);c.rotation.set((r()-.5)*.35,0,(r()-.5)*.35);c.castShadow=true;grp.add(c);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(rr*1.12,.025,8,18),mat);rim.rotation.x=PI/2;rim.position.y=h/2;c.add(rim)}return grp}
function fanG(r,col,s){const sh=new THREE.Shape();sh.moveTo(0,0);for(let a=0;a<=20;a++){const t=a/20*PI;const rr=1+Math.sin(a*1.7)*.08;sh.lineTo(Math.cos(t)*rr,Math.sin(t)*rr*1.15+.05)}sh.lineTo(0,0);
 const g=phAttr(new THREE.ShapeGeometry(sh,24),r()*6);const t=ctex(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;
  for(let i=0;i<60;i++){c.beginPath();c.moveTo(w/2,h);let px=w/2,py=h;for(let k=0;k<8;k++){px+=(r()-.5)*30+(i-30)*.9;py-=h/9;c.lineTo(px,py)}c.stroke()}});
 const mat=new THREE.MeshStandardMaterial({map:t,transparent:true,opacity:.92,roughness:.6,side:THREE.DoubleSide});mat.onBeforeCompile=swayHook;mat.customProgramCacheKey=()=>'sway';
 const m=new THREE.Mesh(g,mat);m.scale.setScalar(s);m.position.y=-.1;m.castShadow=true;const grp=new THREE.Group();grp.add(m);return grp}
function anemoneG(r){const grp=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(.32,.4,.25,18),new THREE.MeshStandardMaterial({color:'#b04a7a',roughness:.7}));base.position.y=.08;grp.add(base);
 const mat=swayMat('#ff8fc8','#a03070');for(let i=0;i<46;i++){const h=.35+r()*.45;const g=phAttr(new THREE.CylinderGeometry(.012,.03,h,5,6),r()*6);g.translate(0,h/2,0);
  const m=new THREE.Mesh(g,mat);const a=r()*TAU,rr=r()*.28;m.position.set(Math.cos(a)*rr,.2,Math.sin(a)*rr);m.rotation.set(Math.sin(a)*rr*1.5,0,-Math.cos(a)*rr*1.5);grp.add(m)}return grp}
function starG(){const sh=new THREE.Shape();for(let i=0;i<=10;i++){const a=i/10*TAU+PI/2,rr=i%2?.13:.34;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 const g=new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelThickness:.04,bevelSize:.03,bevelSegments:2});g.rotateX(-PI/2);
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#ff7a3a',roughness:.7}));m.position.y=.02;m.castShadow=true;const grp=new THREE.Group();grp.add(m);return grp}
function driftG(){const grp=new THREE.Group(),mat=addCaustics(new THREE.MeshStandardMaterial({color:'#6b4a2e',roughness:.95}),.35);
 const path=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.1,.05,0),new THREE.Vector3(-.4,.25,.1),new THREE.Vector3(.3,.35,-.1),new THREE.Vector3(.9,.9,0),new THREE.Vector3(1.1,1.4,.15)]);
 const m=new THREE.Mesh(new THREE.TubeGeometry(path,30,.12,8),mat);m.castShadow=true;grp.add(m);
 const p2=new THREE.CatmullRomCurve3([new THREE.Vector3(-.3,.22,.05),new THREE.Vector3(-.5,.7,.3),new THREE.Vector3(-.7,1.05,.2)]);const b=new THREE.Mesh(new THREE.TubeGeometry(p2,16,.06,6),mat);b.castShadow=true;grp.add(b);return grp}
function chestG(){const grp=new THREE.Group(),wood=new THREE.MeshStandardMaterial({color:'#7a4a24',roughness:.8}),gold=new THREE.MeshStandardMaterial({color:'#f2c14e',metalness:.8,roughness:.3});
 const b=new THREE.Mesh(new THREE.BoxGeometry(1,.55,.65),wood);b.position.y=.27;grp.add(b);
 const lid=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,1,20,1,false,0,PI),wood);lid.rotation.z=PI/2;
 const piv=new THREE.Group();piv.position.set(0,.55,-.32);lid.position.set(0,0,.32);piv.add(lid);piv.rotation.x=-.55;grp.add(piv);
 for(const x of [-.38,.38]){const s=new THREE.Mesh(new THREE.BoxGeometry(.08,.57,.67),gold);s.position.set(x,.27,0);grp.add(s)}
 const coins=new THREE.Mesh(new THREE.SphereGeometry(.42,20,10,0,TAU,0,PI/2),gold);coins.scale.set(1.1,.35,.7);coins.position.y=.52;grp.add(coins);
 const gl=new THREE.PointLight('#ffcf5a',.9,2.6);gl.position.set(0,.9,.2);grp.add(gl);grp.traverse(o=>{if(o.isMesh)o.castShadow=true});grp.position.y=-.05;const g2=new THREE.Group();g2.add(grp);return g2}
function diverG(){const grp=new THREE.Group(),brass=new THREE.MeshStandardMaterial({color:'#c8933a',metalness:.85,roughness:.35}),dark=new THREE.MeshStandardMaterial({color:'#2c3b44',roughness:.6});
 const glass=new THREE.MeshPhysicalMaterial({color:'#7fd6ff',roughness:.05,metalness:0,clearcoat:1,transparent:true,opacity:.55});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,.55,20),dark);body.position.y=.28;grp.add(body);
 const col=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.12,24),brass);col.position.y=.6;grp.add(col);
 const helm=new THREE.Mesh(new THREE.SphereGeometry(.48,28,20),brass);helm.position.y=1.02;grp.add(helm);
 for(const a of [0,PI/2,-PI/2]){const y=1.02;const w=new THREE.Mesh(new THREE.CircleGeometry(.17,20),glass);const rg=new THREE.Mesh(new THREE.TorusGeometry(.18,.035,8,24),brass);
  const p=new THREE.Vector3(Math.sin(a)*.47,y,Math.cos(a)*.47);w.position.copy(p);rg.position.copy(p);const lk=new THREE.Vector3(Math.sin(a)*2,y,Math.cos(a)*2);w.lookAt(lk);rg.lookAt(lk);grp.add(w,rg)}
 const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,1.48,-.1),new THREE.Vector3(.2,1.8,-.4),new THREE.Vector3(.6,1.7,-.8)]),16,.05,6),dark);grp.add(tube);
 grp.traverse(o=>{if(o.isMesh)o.castShadow=true});grp.rotation.z=.12;const g2=new THREE.Group();g2.add(grp);return g2}
function castleG(){const grp=new THREE.Group(),stone=addCaustics(new THREE.MeshStandardMaterial({color:'#d8c39a',roughness:.9}),.4),roof=new THREE.MeshStandardMaterial({color:'#c0533a',roughness:.7}),dark=new THREE.MeshBasicMaterial({color:'#1a1410'});
 const wall=new THREE.Mesh(new THREE.BoxGeometry(1.4,.7,.6),stone);wall.position.y=.35;grp.add(wall);
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.18,.14,.6),stone);m.position.set(-.6+i*.3,.77,0);grp.add(m)}
 for(const [x,h,r] of [[-.75,1.5,.28],[.75,1.25,.25],[0,1.9,.24]]){const z=x===0?-.25:0;const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.08,h,18),stone);t.position.set(x,h/2,z);grp.add(t);
  const c=new THREE.Mesh(new THREE.ConeGeometry(r*1.3,r*2,18),roof);c.position.set(x,h+r,z);grp.add(c);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(.09,.16),dark);win.position.set(x,h*.7,z+r+.005);grp.add(win)}
 const door=new THREE.Mesh(new THREE.CircleGeometry(.18,20,0,PI),dark);door.position.set(0,.18,.305);grp.add(door);const dr=new THREE.Mesh(new THREE.PlaneGeometry(.36,.18),dark);dr.position.set(0,.09,.305);grp.add(dr);
 grp.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});grp.position.y=-.08;const g2=new THREE.Group();g2.add(grp);return g2}
function shipG(){const grp=new THREE.Group(),wood=addCaustics(new THREE.MeshStandardMaterial({color:'#5a3a22',roughness:.9}),.35),dark=new THREE.MeshStandardMaterial({color:'#2a1a10',roughness:.9});
 const sh=new THREE.Shape();sh.moveTo(-1.5,.55);sh.lineTo(1.3,.55);sh.quadraticCurveTo(1.8,.6,1.9,.9);sh.lineTo(1.4,-.1);sh.quadraticCurveTo(0,-.45,-1.3,-.15);sh.lineTo(-1.6,.9);sh.lineTo(-1.5,.55);
 const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:true,bevelThickness:.08,bevelSize:.06,bevelSegments:2}),wood);hull.position.z=-.45;grp.add(hull);
 for(let i=0;i<6;i++){const pl=new THREE.Mesh(new THREE.BoxGeometry(3.1,.025,.03),dark);pl.position.set(.05,.05+i*.09,.5);grp.add(pl)}
 for(const x of [-.6,.1,.8]){const p=new THREE.Mesh(new THREE.CircleGeometry(.07,14),new THREE.MeshBasicMaterial({color:'#111'}));p.position.set(x,.3,.52);grp.add(p)}
 const deck=new THREE.Mesh(new THREE.BoxGeometry(3,.06,.85),wood);deck.position.set(.1,.55,0);grp.add(deck);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,1.6,10),wood);mast.position.set(-.1,1.3,0);mast.rotation.z=.35;grp.add(mast);
 const mast2=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.8,10),wood);mast2.position.set(.9,.95,0);mast2.rotation.z=-.6;grp.add(mast2);
 const sail=new THREE.Mesh(new THREE.PlaneGeometry(.7,.6,6,6),new THREE.MeshStandardMaterial({color:'#cdbb94',side:THREE.DoubleSide,transparent:true,opacity:.85,roughness:.9}));sail.position.set(-.3,1.55,.08);sail.rotation.z=.35;grp.add(sail);
 grp.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});grp.rotation.set(0,0,-.16);grp.position.y=.05;grp.scale.setScalar(.85);const g2=new THREE.Group();g2.add(grp);return g2}
function makeDecor(t,seed){const r=seeded(seed);switch(t){
 case 'grass':return clump(r,7,.6,1.3,'#5fcf6a','#0a3');
 case 'kelp':return clump(r,13,3,6.4,'#1f9a3e','#0a3');
 case 'redplant':return clump(r,8,1.3,2.8,'#c0392b','#600');
 case 'anemone':return anemoneG(r);
 case 'brain':return brainG('#e58fb2',.7);case 'brainp':return brainG('#b48cf0',.55);
 case 'tube':return tubeG(r,'#ff8a3d');case 'tubey':return tubeG(r,'#ffd23f');
 case 'fan':return fanG(r,'#d9435f',1.2);case 'fanp':return fanG(r,'#8a5cf0',1.1);
 case 'rock':return rockG(r,.9+r()*.4,.9,.08);case 'rockbig':return rockG(r,1.6+r()*.4,1.15,.07);
 case 'drift':return driftG();case 'star':return starG();case 'chest':return chestG();case 'diver':return diverG();case 'castle':return castleG();case 'ship':return shipG()}}

// ================= GOD RAYS / SURFACE / BUBBLES =================
const rays=[];{const t=ctex(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 const gx=g.createLinearGradient(0,0,w,0);gx.addColorStop(0,'rgba(0,0,0,1)');gx.addColorStop(.5,'rgba(0,0,0,0)');gx.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=gx;g.fillRect(0,0,w,h)});
 const r=seeded(5);for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.8+r()*1.6,12),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,color:'#bfefff',fog:false}));
  m.position.set(-8+i*2+r(),4.5,-1.5+r()*2);m.rotation.z=-.32+r()*.08;m.userData={ph:r()*6,sp:.3+r()*.4};S.add(m);rays.push(m)}}
const surf=new THREE.Mesh(new THREE.PlaneGeometry(W*3,D*2,1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uT:U.t},
 vertexShader:'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
 fragmentShader:CAUS.replace('varying vec3 vWp;','')+'\nvarying vec3 vW;void main(){float k=caus(vW.xz*.4,uT*.5);vec3 c=mix(vec3(.12,.5,.72),vec3(.75,.95,1.),k);gl_FragColor=vec4(c,.75);}'}));
surf.rotation.x=PI/2;surf.position.y=H;S.add(surf);
const bubTex=ctex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(w*.5,h*.5,w*.2,w*.5,h*.5,w*.5);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(.75,'rgba(220,250,255,.35)');gr.addColorStop(.92,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(w*.36,h*.34,w*.08,0,TAU);g.fill()});
const NB=90,bub=new THREE.BufferGeometry(),bp=new Float32Array(NB*3),bs=new Float32Array(NB),bd=[];const stone={x:6.2,z:-1.2};
{const r=seeded(9);for(let i=0;i<NB;i++){bd.push({ph:r()*6,sp:.9+r()*1.2,y:r()*H});bs[i]=8+r()*22}}
bub.setAttribute('position',new THREE.BufferAttribute(bp,3));bub.setAttribute('sz',new THREE.BufferAttribute(bs,1));
const bubMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:bubTex},pr:{value:1}},
 vertexShader:'attribute float sz;uniform float pr;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*pr*(10./-mv.z);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform sampler2D map;void main(){gl_FragColor=texture2D(map,gl_PointCoord);}'});
S.add(new THREE.Points(bub,bubMat));
{const st=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,.18,16),new THREE.MeshStandardMaterial({color:'#5b6b74',roughness:.9}));st.position.set(stone.x,sandH(stone.x,stone.z)+.05,stone.z);S.add(st)}
const ND=260,dust=new THREE.BufferGeometry(),dp=new Float32Array(ND*3);{const r=seeded(3);for(let i=0;i<ND;i++){dp[i*3]=(r()-.5)*W;dp[i*3+1]=r()*H;dp[i*3+2]=(r()-.5)*D}}
dust.setAttribute('position',new THREE.BufferAttribute(dp,3));
S.add(new THREE.Points(dust,new THREE.PointsMaterial({color:'#cfefff',size:.035,transparent:true,opacity:.5,depthWrite:false})));

// ================= FISH =================
const SPECIES={
 clown:{name:'Clownfish',rar:'RARE',len:1.0,h:.55,w:.32,tail:'round',draw:(g,w,h)=>{g.fillStyle='#ff7a1a';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(120,30,0,.35)');gr.addColorStop(.6,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(255,220,160,.35)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(const [x,bw] of [[.78,.09],[.5,.11],[.18,.07]]){g.fillStyle='#111';g.fillRect(w*x-w*bw/2-6,0,w*bw+12,h);g.fillStyle='#fff';g.fillRect(w*x-w*bw/2,0,w*bw,h)}},fin:'#ff7a1a',finEdge:'#111'},
 tang:{name:'Blue Tang',rar:'RARE',len:1.25,h:.8,w:.22,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1240c8');gr.addColorStop(1,'#2d7bff');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#0a0f2a';g.beginPath();g.moveTo(w*.75,h*.32);g.bezierCurveTo(w*.55,h*.08,w*.3,h*.2,w*.12,h*.45);g.bezierCurveTo(w*.3,h*.38,w*.35,h*.5,w*.5,h*.62);g.bezierCurveTo(w*.42,h*.42,w*.62,h*.36,w*.75,h*.32);g.fill();
  g.fillStyle='#ffd21a';g.fillRect(0,h*.3,w*.07,h*.4)},fin:'#1747d6',finEdge:'#0a0f2a',tailCol:'#ffd21a'},
 gold:{name:'Goldfish',rar:'COMMON',len:.85,h:.62,w:.44,fancy:1,tail:'veil',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#e0560f');gr.addColorStop(.6,'#ffa22e');gr.addColorStop(1,'#ffe0a6');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const r=seeded(11);for(let i=0;i<260;i++){g.strokeStyle='rgba(255,240,200,.18)';g.beginPath();g.arc(r()*w,r()*h,6,PI*.2,PI*.8);g.stroke()}},fin:'#ff7a1a',finEdge:'#ffc070',tailCol:'#ff8c2a'},
 angel:{name:'Angelfish',rar:'UNCOMMON',len:.9,h:1.35,w:.16,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#c9d4dc');gr.addColorStop(.5,'#f4f7f9');gr.addColorStop(1,'#d8dde0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(20,20,25,.85)';for(const x of [.72,.48,.22])g.fillRect(w*x,0,w*.045,h);g.fillStyle='rgba(255,200,80,.25)';g.fillRect(w*.75,0,w*.25,h*.35)},fin:'#e8eef2',finEdge:'#222',tall:1},
 neon:{name:'Neon Tetra',rar:'COMMON',len:.42,h:.16,w:.1,tail:'fork',draw:(g,w,h)=>{g.fillStyle='#c9d6e6';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#19e3ff');gr.addColorStop(1,'#2a7bff');
  g.fillStyle=gr;g.fillRect(w*.08,h*.38,w*.8,h*.16);g.fillStyle='#ff2a3a';g.fillRect(w*.05,h*.55,w*.5,h*.3)},fin:'#d8e6f2',finEdge:'#fff'},
 yellow:{name:'Yellow Tang',rar:'UNCOMMON',len:1.0,h:.85,w:.2,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffd400');gr.addColorStop(1,'#ffe95a');g.fillStyle=gr;g.fillRect(0,0,w,h)},fin:'#ffd400',finEdge:'#ffef9a'}};
Object.assign(SPECIES,{
 koi:{name:'Koi',rar:'RARE',len:2.0,h:.4,w:.35,model:'koi',rot:[0,0,0],fin:'#fff'},
 betta:{name:'Betta',rar:'UNCOMMON',len:.9,h:.6,w:.2,model:'betta',rot:[0,PI/2,0],hide:/^Root$/,fin:'#2aa'},
 guppy:{name:'Fancy Guppy',rar:'COMMON',len:.6,h:.25,w:.1,model:'guppy',rot:[0,-PI/2,0],fin:'#48f'},
 wguppy:{name:'Wild Guppy',rar:'COMMON',len:.45,h:.18,w:.1,model:'guppyf',rot:[0,PI/2,0],fin:'#aab'},
 powder:{name:'Powder Blue Tang',rar:'RARE',len:1.1,h:.7,w:.2,model:'powder',rot:[0,PI/2,0],fin:'#36f'},
 seahorse:{name:'Seahorse',rar:'RARE',len:.5,h:1,w:.2,model:'seahorse',rot:[0,PI/2,0],mode:'upright',fin:'#f90'},
 moonjelly:{name:'Moon Jellyfish',rar:'UNCOMMON',len:1.1,h:1.4,w:1,model:'moonjelly',rot:[0,0,0],mode:'jelly',hide:/^material_0$/,fin:'#ccf'},
 crystal:{name:'Crystal Jelly',rar:'LEGENDARY',len:1,h:1.5,w:1,model:'crystal',rot:[0,0,PI/2],mode:'jelly',fin:'#cff'},
 cownose:{name:'Cownose Ray',rar:'RARE',len:2.4,h:.3,w:1.5,model:'cownose',rot:[0,0,0],mode:'ray',fin:'#c96'},
 eagle:{name:'Spotted Eagle Ray',rar:'LEGENDARY',len:2.8,h:.3,w:2,model:'eagle',rot:[0,0,0],mode:'ray',fin:'#556'}});
SPECIES.neon.model='neon';SPECIES.neon.rot=[0,PI/2,0];
const WATER={gold:'fresh',neon:'fresh',angel:'fresh',koi:'fresh',betta:'fresh',guppy:'fresh',wguppy:'fresh',clown:'salt',yellow:'salt',tang:'salt',powder:'salt',seahorse:'salt',moonjelly:'salt',crystal:'salt',cownose:'salt',eagle:'salt'};

Object.assign(SPECIES,{
 molly:{name:'Black Molly',rar:'COMMON',len:.7,h:.38,w:.2,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#05070c');gr.addColorStop(.55,'#1a1f2b');gr.addColorStop(1,'#3a4252');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(180,200,230,.12)';g.fillRect(0,h*.35,w,h*.1)},fin:'#11151d',finEdge:'#ffc23a'},
 platy:{name:'Red Platy',rar:'COMMON',len:.55,h:.3,w:.16,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#c8160f');gr.addColorStop(.6,'#ff4d1f');gr.addColorStop(1,'#ffb38a');g.fillStyle=gr;g.fillRect(0,0,w,h)},fin:'#ff3b14',finEdge:'#ffd0b0'},
 danio:{name:'Zebra Danio',rar:'COMMON',len:.55,h:.18,w:.1,tail:'fork',draw:(g,w,h)=>{g.fillStyle='#e9eef2';g.fillRect(0,0,w,h);g.fillStyle='#1d3f9a';for(const y of [.28,.46,.64,.8])g.fillRect(0,h*y,w,h*.07);g.fillStyle='rgba(255,230,150,.35)';g.fillRect(0,h*.37,w,h*.05)},fin:'#d8e2ea',finEdge:'#1d3f9a'},
 gourami:{name:'Dwarf Gourami',rar:'UNCOMMON',len:.8,h:.5,w:.16,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1e5fd8');gr.addColorStop(1,'#46b4ff');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#ff3d2e';for(let i=0;i<9;i++){g.save();g.translate(w*i/8,0);g.rotate(.25);g.fillRect(0,-h*.1,w*.045,h*1.3);g.restore()}},fin:'#2e7de8',finEdge:'#ff6a4a'},
 discus:{name:'Discus',rar:'RARE',len:1.0,h:1.0,w:.16,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#13a6a0');gr.addColorStop(1,'#46e0c8');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='#ff4a3a';g.lineWidth=h*.035;for(let k=0;k<7;k++){g.beginPath();for(let x=0;x<=w;x+=w/40){const y=h*(.12+k*.13)+Math.sin(x/w*12+k)*h*.025;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}},fin:'#18b3a8',finEdge:'#ff5a40'},
 damsel:{name:'Blue Damsel',rar:'COMMON',len:.6,h:.38,w:.16,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a3fd8');gr.addColorStop(1,'#29a3ff');g.fillStyle=gr;g.fillRect(0,0,w,h)},fin:'#1756ec',finEdge:'#8fd6ff',tailCol:'#ffd21a'},
 gramma:{name:'Royal Gramma',rar:'UNCOMMON',len:.7,h:.35,w:.15,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(w,0,0,0);gr.addColorStop(0,'#8a2be2');gr.addColorStop(.5,'#b04bff');gr.addColorStop(.55,'#ffc81a');gr.addColorStop(1,'#ffdc3a');g.fillStyle=gr;g.fillRect(0,0,w,h)},fin:'#a040f0',finEdge:'#ffd21a',tailCol:'#ffd21a'},
 butterfly:{name:'Butterflyfish',rar:'UNCOMMON',len:.9,h:.85,w:.14,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffd400');gr.addColorStop(.5,'#fff3c0');gr.addColorStop(1,'#ffffff');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#111';g.fillRect(w*.8,0,w*.07,h);g.fillStyle='#1a1a1a';g.beginPath();g.arc(w*.2,h*.4,h*.09,0,7);g.fill()},fin:'#ffd400',finEdge:'#222'},
 mandarin:{name:'Mandarinfish',rar:'RARE',len:.8,h:.45,w:.2,tail:'round',draw:(g,w,h)=>{g.fillStyle='#1764e8';g.fillRect(0,0,w,h);g.strokeStyle='#ff8a1a';g.lineWidth=h*.06;const r=seeded(21);for(let i=0;i<26;i++){g.beginPath();let x=r()*w,y=r()*h;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*w*.18;y+=(r()-.5)*h*.3;g.lineTo(x,y)}g.stroke()}g.strokeStyle='#2ad0c0';g.lineWidth=h*.025;for(let i=0;i<14;i++){g.beginPath();g.arc(r()*w,r()*h,h*.08,0,4);g.stroke()}},fin:'#ff7a1a',finEdge:'#1764e8'}});
Object.assign(WATER,{molly:'fresh',platy:'fresh',danio:'fresh',gourami:'fresh',discus:'fresh',damsel:'salt',gramma:'salt',butterfly:'salt',mandarin:'salt'});
const MODELS={},MODEL_FIX={};
function loadModels(){if(!THREE.GLTFLoader)return Promise.resolve();const L=new THREE.GLTFLoader();const ks=[...new Set(Object.values(SPECIES).map(s=>s.model).filter(Boolean))];
 return Promise.all(ks.map(k=>new Promise(res=>L.load('models/rk_'+k+'.glb',gl=>{MODELS[k]=gl;res()},undefined,()=>res())))).then(()=>{})}
function modelBody(kind,L){const sp=SPECIES[kind],gl=MODELS[sp.model];const src=gl.scene;const o=THREE.SkeletonUtils?THREE.SkeletonUtils.clone(src):src.clone(true);
 const pv=new THREE.Group(),inner=new THREE.Group();inner.add(o);pv.add(inner);o.rotation.set(sp.rot[0],sp.rot[1],sp.rot[2]);
 o.traverse(m=>{if(m.isMesh){if(sp.hide&&sp.hide.test(m.material&&m.material.name||'')){m.visible=false;return}m.castShadow=true;m.frustumCulled=false;if(m.material){m.material=m.material.clone();if(sp.mode==='jelly'){m.material.transparent=true;m.material.depthWrite=false;m.material.opacity=Math.max(m.material.opacity,.6);if(m.material.emissive)m.material.emissive.set('#223344')}}}});
 let mixer=null;if(gl.animations.length){mixer=new THREE.AnimationMixer(o);const a=mixer.clipAction(gl.animations[0]);a.play();a.time=Math.random()*gl.animations[0].duration;mixer.update(0)}
 pv.updateMatrixWorld(true);
 let k0=MODEL_FIX[kind];if(!k0){const b=new THREE.Box3(),v=new THREE.Vector3();o.traverse(m=>{if(!m.isMesh||!m.visible)return;const pa=m.geometry.attributes.position,st=Math.max(1,Math.floor(pa.count/1500));for(let i=0;i<pa.count;i+=st){if(m.isSkinnedMesh)m.boneTransform(i,v);else v.fromBufferAttribute(pa,i);v.applyMatrix4(m.matrixWorld);b.expandByPoint(v)}});const sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
  const ext=sp.mode==='upright'||sp.mode==='jelly'?Math.max(sz.y,.0001):Math.max(sz.x,.0001);k0=MODEL_FIX[kind]={s:1/ext*(sp.fix||1),c}}
 inner.scale.setScalar(k0.s*L);inner.position.copy(k0.c).multiplyScalar(-k0.s*L);
 return {pv,mixer}}
const PERS=['Playful','Shy','Greedy','Curious','Calm'];
const FSHOP=[{k:'gold',price:100,grow:180,base:240},{k:'guppy',price:120,grow:150,pack:3,base:70},{k:'neon',price:150,grow:120,pack:5,base:60},{k:'wguppy',price:90,grow:140,pack:3,base:55},{k:'betta',price:350,grow:260,base:480},{k:'angel',price:400,grow:300,base:520},{k:'molly',price:80,grow:130,pack:3,base:55},{k:'platy',price:100,grow:130,pack:3,base:60},{k:'danio',price:110,grow:110,pack:5,base:45},{k:'gourami',price:300,grow:240,base:420},{k:'discus',price:900,grow:420,base:1000},{k:'koi',price:1500,grow:600,base:1600},
 {k:'damsel',price:300,grow:200,base:350},{k:'clown',price:600,grow:360,base:850},{k:'gramma',price:550,grow:300,base:700},{k:'butterfly',price:800,grow:380,base:900},{k:'mandarin',price:2200,grow:660,base:2400},{k:'yellow',price:700,grow:360,base:640},{k:'powder',price:950,grow:420,base:1000},{k:'tang',price:1200,grow:480,base:1200},{k:'seahorse',price:1400,grow:540,base:1500},{k:'moonjelly',price:1800,grow:600,base:1900},{k:'cownose',price:2600,grow:720,base:2800},{k:'crystal',price:3500,grow:780,base:3900},{k:'eagle',price:5000,grow:900,base:5600}];
const FS={};for(const x of FSHOP)FS[x.k]=x;
const LVREQ={molly:1,gold:1,platy:1,wguppy:1,danio:2,guppy:2,neon:2,gourami:3,betta:3,angel:4,discus:6,koi:8,damsel:3,clown:4,gramma:5,yellow:5,butterfly:6,powder:7,tang:8,seahorse:9,moonjelly:10,mandarin:11,cownose:12,crystal:14,eagle:16};
Object.assign(SPECIES,{
 ryukin:{name:'Calico Ryukin',rar:'UNCOMMON',len:.85,h:.72,w:.44,fancy:1,tail:'veil',draw:(g,w,h)=>{g.fillStyle='#fff4ea';g.fillRect(0,0,w,h);const r=seeded(31);const cs=['#ff5a1f','#e8320c','#1b1b22','#ff9a3c'];for(let i=0;i<34;i++){g.fillStyle=cs[i%4];g.globalAlpha=.75;g.beginPath();g.ellipse(r()*w,r()*h,8+r()*22,6+r()*14,r()*3,0,TAU);g.fill()}g.globalAlpha=1},fin:'#ffe2cc',finEdge:'#ff6a2a',tailCol:'#fff0e2'},
 moor:{name:'Black Moor',rar:'UNCOMMON',len:.85,h:.66,w:.46,fancy:1,bigEye:1.7,tail:'veil',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#050507');gr.addColorStop(.6,'#16161d');gr.addColorStop(1,'#2c2c38');g.fillStyle=gr;g.fillRect(0,0,w,h);const r=seeded(7);for(let i=0;i<200;i++){g.strokeStyle='rgba(160,170,200,.10)';g.beginPath();g.arc(r()*w,r()*h,6,PI*.2,PI*.8);g.stroke()}},fin:'#101016',finEdge:'#3d3d52'},
 oranda:{name:'Red Cap Oranda',rar:'RARE',len:.9,h:.7,w:.46,fancy:1,cap:'#e3180f',tail:'veil',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f4f4f6');gr.addColorStop(1,'#ffffff');g.fillStyle=gr;g.fillRect(0,0,w,h);const r=seeded(3);for(let i=0;i<260;i++){g.strokeStyle='rgba(200,210,225,.35)';g.beginPath();g.arc(r()*w,r()*h,6,PI*.2,PI*.8);g.stroke()}},fin:'#ffffff',finEdge:'#dfe6f0'},
 tigerbarb:{name:'Tiger Barb',rar:'COMMON',len:.5,h:.3,w:.14,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#c98a2a');gr.addColorStop(1,'#ffe2a0');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#101014';for(const x of [.12,.38,.62,.85])g.fillRect(w*x,0,w*.07,h)},fin:'#ff4a1a',finEdge:'#111'},
 rainbow:{name:'Boeseman Rainbow',rar:'UNCOMMON',len:.7,h:.36,w:.14,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#ff8a1a');gr.addColorStop(.45,'#ffb43a');gr.addColorStop(.55,'#4c6fd8');gr.addColorStop(1,'#2a3fa8');g.fillStyle=gr;g.fillRect(0,0,w,h)},fin:'#ff7a1a',finEdge:'#ffd27a'},
 swordtail:{name:'Red Swordtail',rar:'COMMON',len:.65,h:.26,w:.13,tail:'sword',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#d0140c');gr.addColorStop(1,'#ff7a50');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(30,0,0,.6)';g.fillRect(0,h*.55,w,h*.06)},fin:'#ff2a14',finEdge:'#2a0000'},
 oscar:{name:'Tiger Oscar',rar:'RARE',len:1.15,h:.7,w:.3,tail:'round',draw:(g,w,h)=>{g.fillStyle='#24252b';g.fillRect(0,0,w,h);const r=seeded(17);for(let i=0;i<14;i++){g.fillStyle=i%3?'#ff6a1a':'#ff9a2a';g.beginPath();g.ellipse(r()*w,h*.45+r()*h*.5,10+r()*20,6+r()*10,r()*3,0,TAU);g.fill()}g.fillStyle='#ff5a10';g.beginPath();g.arc(w*.08,h*.4,12,0,TAU);g.fill();g.fillStyle='#111';g.beginPath();g.arc(w*.08,h*.4,6,0,TAU);g.fill()},fin:'#2a2b33',finEdge:'#ff7a2a'},
 ram:{name:'Blue Ram',rar:'UNCOMMON',len:.5,h:.36,w:.14,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a6fd8');gr.addColorStop(.6,'#ffd04a');gr.addColorStop(1,'#ff8a2a');g.fillStyle=gr;g.fillRect(0,0,w,h);const r=seeded(5);for(let i=0;i<90;i++){g.fillStyle='rgba(120,220,255,.7)';g.beginPath();g.arc(r()*w,r()*h*.7,2.5,0,TAU);g.fill()}g.fillStyle='#111';g.fillRect(w*.72,h*.05,w*.06,h*.55)},fin:'#3a7ae8',finEdge:'#ff4a3a'},
 flameangel:{name:'Flame Angelfish',rar:'RARE',len:.7,h:.5,w:.16,tail:'round',draw:(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ff2a0a');gr.addColorStop(.6,'#ff6a10');gr.addColorStop(1,'#ffae2a');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#16080a';for(const x of [.3,.48,.66])g.fillRect(w*x,h*.15,w*.03,h*.7)},fin:'#ff3a0a',finEdge:'#1a40ff'},
 regal:{name:'Regal Angelfish',rar:'RARE',len:.85,h:.6,w:.16,tail:'round',draw:(g,w,h)=>{g.fillStyle='#ffb21a';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle='#f4f6ff';g.fillRect(w*(.08+i*.1),0,w*.045,h);g.fillStyle='#2a3a9a';g.fillRect(w*(.08+i*.1)-2,0,2,h);g.fillRect(w*(.125+i*.1),0,2,h)}},fin:'#ffc21a',finEdge:'#2a3aa8'},
 firegoby:{name:'Firefish Goby',rar:'UNCOMMON',len:.6,h:.2,w:.12,tail:'fork',draw:(g,w,h)=>{const gr=g.createLinearGradient(w,0,0,0);gr.addColorStop(0,'#fff6e8');gr.addColorStop(.5,'#ffd2b0');gr.addColorStop(.8,'#ff3a1a');gr.addColorStop(1,'#a0140a');g.fillStyle=gr;g.fillRect(0,0,w,h)},fin:'#ff2a14',finEdge:'#3a0a40'}
});
FSHOP.push({k:'tigerbarb',price:130,grow:150,pack:3,base:65},{k:'swordtail',price:140,grow:170,pack:3,base:70},{k:'ryukin',price:260,grow:230,base:360},{k:'moor',price:320,grow:240,base:420},{k:'ram',price:280,grow:200,base:340},{k:'rainbow',price:380,grow:260,pack:3,base:220},{k:'oranda',price:1100,grow:380,base:1300},{k:'oscar',price:1700,grow:480,base:1900},{k:'firegoby',price:420,grow:240,base:480},{k:'flameangel',price:1000,grow:360,base:1150},{k:'regal',price:2000,grow:450,base:2300});
for(const x of FSHOP)FS[x.k]=x;
Object.assign(WATER,{ryukin:'fresh',moor:'fresh',oranda:'fresh',tigerbarb:'fresh',rainbow:'fresh',swordtail:'fresh',oscar:'fresh',ram:'fresh',flameangel:'salt',regal:'salt',firegoby:'salt'});
Object.assign(LVREQ,{tigerbarb:2,swordtail:2,ryukin:3,moor:4,ram:4,rainbow:5,oranda:7,oscar:9,firegoby:5,flameangel:8,regal:12});


// ---- Gemini illustrated sprites (animated in shader)
const SPIMG={};const SP_KEYS=['gold','crab','octopus'];
const SP_READY=Promise.all(SP_KEYS.map(k=>new Promise(res=>{const im=new Image();im.onload=()=>{SPIMG[k]=im;res()};im.onerror=()=>res();im.src='img/sp/'+k+'.png'})));
const spTex={};function spriteTex(k){if(spTex[k])return spTex[k];const t=new THREE.Texture(SPIMG[k]);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;t.needsUpdate=true;return spTex[k]=t}
function buildSprite(L,key,style){const im=SPIMG[key];const ar=im?im.height/im.width:.66;const w=L*1.35,h=w*ar;
 const geo=new THREE.PlaneGeometry(w,h,28,10);const u={uT:U.t,uPh:{value:Math.random()*6},uW:{value:w},uH:{value:h},uSt:{value:style==='fish'?0:style==='octo'?1:2},uMv:{value:0}};
 const mat=new THREE.MeshBasicMaterial({map:im?spriteTex(key):null,transparent:true,alphaTest:.04,side:THREE.DoubleSide,depthWrite:true,color:new THREE.Color(.95,.97,1)});
 mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u);sh.vertexShader='uniform float uT,uPh,uW,uH,uSt,uMv;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  float nx=position.x/uW+.5, ny=position.y/uH+.5;
  if(uSt<.5){float tl=clamp((.62-nx)/.62,0.,1.);transformed.y+=sin(uT*(6.+uMv*6.)+uPh-nx*7.)*tl*tl*uH*.07;transformed.x+=sin(uT*(6.+uMv*6.)+uPh)*tl*uW*.012;
   float fin=smoothstep(.55,1.,ny)*smoothstep(.2,.6,nx);transformed.y+=sin(uT*3.+uPh+nx*4.)*fin*uH*.02;}
  else if(uSt<1.5){float lo=clamp((.48-ny)/.48,0.,1.);transformed.x+=sin(uT*2.4+uPh+ny*6.+position.x*1.5)*lo*lo*uW*.06;transformed.y+=sin(uT*2.2+uPh)*uH*.025*(1.-lo);
   transformed.x*=1.+sin(uT*2.2+uPh)*.03*(1.-lo);}
  else{float side=sign(position.x);float lo=clamp((.5-ny)/.5,0.,1.);transformed.y+=abs(sin(uT*9.+uPh+side*1.6))*lo*uH*.035*uMv;float up=smoothstep(.6,1.,ny)*smoothstep(.25,.5,abs(nx-.5));transformed.y+=sin(uT*2.+uPh+side)*up*uH*.03;}`)};
 const mesh=new THREE.Mesh(geo,mat);mesh.renderOrder=2;const root=new THREE.Group();root.add(mesh);
 if(style==='octo')mesh.position.y=h*.32;if(style==='crab')mesh.position.y=h*.42;
 return{root,anim:(t,f)=>{u.uMv.value=Math.min(1,f.vel.length()*2.5);
  if(style==='fish'){const dir=f.vel.x>=0?1:-1;f._fx=lerp(f._fx==null?dir:f._fx,dir,.12);root.scale.x=f._fx;root.rotation.z=clamp(f.vel.y*.5,-.35,.35)*Math.sign(f._fx)}
  else if(style==='crab'){root.rotation.z=Math.sin(t*9+u.uPh.value)*.05*u.uMv.value}
  else{root.rotation.z=clamp(-f.vel.x*.25,-.2,.2)}}}}
// ---- critters (crab, octopus, starfish)
function phys(c,r){return new THREE.MeshPhysicalMaterial({color:c,roughness:r==null?.45:r,clearcoat:.5,clearcoatRoughness:.35})}
function critEyes(root,x,y,z,s){const em=new THREE.MeshPhysicalMaterial({color:'#06080b',roughness:.05,clearcoat:1}),wm=new THREE.MeshBasicMaterial({color:'#fff'});
 for(const k of [-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(s,14,10),new THREE.MeshStandardMaterial({color:'#fff',roughness:.3}));w.position.set(x,y,z+k*s*1.3);root.add(w);
  const e=new THREE.Mesh(new THREE.SphereGeometry(s*.62,12,8),em);e.position.set(x+s*.45,y,z+k*s*1.3);root.add(e);const h=new THREE.Mesh(new THREE.SphereGeometry(s*.18,6,5),wm);h.position.set(x+s*.85,y+s*.25,z+k*s*1.3);root.add(h)}}
function buildCrab(L,col){const g=new THREE.Group(),m=phys(col),m2=phys(new THREE.Color(col).multiplyScalar(.75));
 const b=new THREE.Mesh(new THREE.SphereGeometry(.5,28,18),m);b.scale.set(L*.62,L*.32,L*.5);g.add(b);
 const legs=[];for(const sd of [-1,1])for(let i=0;i<3;i++){const lg=new THREE.Group();lg.position.set((i-1)*L*.18,0,sd*L*.2);const a=new THREE.Mesh(new THREE.CylinderGeometry(L*.03,L*.04,L*.32,6),m2);a.position.y=-L*.12;a.rotation.x=sd*.9;lg.add(a);g.add(lg);legs.push({lg,sd,i})}
 const claws=[];for(const sd of [-1,1]){const c=new THREE.Group();c.position.set(L*.3,L*.02,sd*L*.22);const arm=new THREE.Mesh(new THREE.CylinderGeometry(L*.04,L*.05,L*.22,6),m2);arm.rotation.z=-1.1;arm.position.set(L*.06,0,0);c.add(arm);
  const p=new THREE.Mesh(new THREE.SphereGeometry(.5,16,12),m);p.scale.set(L*.22,L*.15,L*.12);p.position.set(L*.2,L*.06,0);c.add(p);const t=new THREE.Mesh(new THREE.ConeGeometry(L*.04,L*.14,8),m);t.rotation.z=-PI/2;t.position.set(L*.3,L*.11,0);c.add(t);g.add(c);claws.push({c,sd})}
 for(const sd of [-1,1]){const st=new THREE.Mesh(new THREE.CylinderGeometry(L*.015,L*.02,L*.16,6),m2);st.position.set(L*.16,L*.2,sd*L*.08);g.add(st)}
 const eg=new THREE.Group();critEyes(eg,L*.17,L*.3,0,L*.055);g.add(eg);
 const root=new THREE.Group();g.rotation.y=-PI/2;root.add(g);
 return{root,anim:(t,f)=>{const sp=Math.min(1,Math.abs(f.vel.x)*3);for(const l of legs)l.lg.rotation.z=Math.sin(t*14+l.i*2+l.sd)*.45*sp;for(const c of claws)c.c.rotation.z=Math.sin(t*2+c.sd)*.12+.08;eg.position.y=Math.max(0,Math.sin(t*.7))*L*.02}}}
function buildOcto(L,col){const g=new THREE.Group(),m=phys(col,.5),ms=phys('#ffd0e0',.6);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.5,30,22),m);head.scale.set(L*.55,L*.68,L*.55);head.position.y=L*.32;g.add(head);
 const r=seeded(5);for(let i=0;i<14;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(L*.03,8,6),phys(new THREE.Color(col).offsetHSL(0,0,.12)));const a=r()*TAU,y=r()*.6;d.position.set(Math.cos(a)*L*.27*(1-y*.4),L*(.25+y*.42),Math.sin(a)*L*.27*(1-y*.4));g.add(d)}
 const tents=[];for(let k=0;k<8;k++){const a=k/8*TAU;let par=new THREE.Group();par.position.set(Math.cos(a)*L*.18,L*.05,Math.sin(a)*L*.18);par.rotation.y=-a;g.add(par);const segs=[];
  for(let j=0;j<9;j++){const rr=L*.07*(1-j/10);const sgm=new THREE.Group();const sph=new THREE.Mesh(new THREE.SphereGeometry(rr,10,8),m);sph.scale.set(1.25,1,1);sph.position.x=rr*.9;sgm.add(sph);if(j%2){const su=new THREE.Mesh(new THREE.SphereGeometry(rr*.4,6,5),ms);su.position.set(rr*.9,-rr*.8,0);sgm.add(su)}
   sgm.position.x=j?L*.07*(1-(j-1)/10)*1.9:0;par.add(sgm);segs.push(sgm);par=sgm}tents.push({segs,k})}
 critEyes(g,L*.24,L*.4,0,L*.075);g.rotation.y=-PI/2;
 const root=new THREE.Group();root.add(g);
 return{root,anim:(t,f)=>{const pulse=Math.sin(t*2.2+f.fu.uPh.value);head.scale.set(L*.55*(1+pulse*.05),L*.68*(1-pulse*.04),L*.55*(1+pulse*.05));
  for(const tt of tents)tt.segs.forEach((s2,j)=>{s2.rotation.z=(j===0?-1.05:.1)+Math.sin(t*2.4-j*.7+tt.k)*.22*(j?1:.3);s2.rotation.y=Math.sin(t*1.3+tt.k+j*.4)*.12})}}}
function buildStar(L,col){const g=new THREE.Group(),m=phys(col,.7);const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+PI/2,rr=i%2?L*.2:L*.5;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?sh.lineTo(x,y):sh.moveTo(x,y)}
 const geo=new THREE.ExtrudeGeometry(sh,{depth:L*.06,bevelEnabled:true,bevelThickness:L*.06,bevelSize:L*.05,bevelSegments:4,curveSegments:4});geo.rotateX(-PI/2);const st=new THREE.Mesh(geo,m);g.add(st);
 const r=seeded(4);const dm=phys(new THREE.Color(col).offsetHSL(.04,0,.18),.6);for(let i=0;i<26;i++){const a=r()*TAU,d=r()*L*.38;const b=new THREE.Mesh(new THREE.SphereGeometry(L*.025,6,5),dm);b.position.set(Math.cos(a)*d,L*.13,Math.sin(a)*d);g.add(b)}
 critEyes(g,0,L*.17,L*.0,L*.045);g.children.slice(-6).forEach(o=>{o.rotation.y=PI/2;const p=o.position;o.position.set(p.z,p.y,-p.x+L*.05)});
 const root=new THREE.Group();root.add(g);return{root,anim:(t,f)=>{g.rotation.y=Math.sin(t*.3+f.fu.uPh.value)*.4}}}
Object.assign(SPECIES,{
 crab:{name:'Red Crab',rar:'UNCOMMON',len:1.3,h:1.1,w:.4,mode:'crab',build:L=>buildSprite(L,'crab','crab')},
 octopus:{name:'Octopus',rar:'LEGENDARY',len:1.7,h:1.5,w:.4,mode:'octo',build:L=>buildSprite(L,'octopus','octo')}});
FSHOP.push({k:'crab',price:450,grow:260,base:520},{k:'octopus',price:3000,grow:520,base:3300});
for(const x of FSHOP)FS[x.k]=x;
Object.assign(WATER,{crab:'salt',octopus:'salt'});
Object.assign(LVREQ,{crab:5,octopus:13});
SPECIES.gold.build=L=>buildSprite(L,'gold','fish');SPECIES.gold.mode='sfish';
const MTIER=[5,15,40];function mastery(k){const n=(ST.sold&&ST.sold[k])||0;return n>=MTIER[2]?3:n>=MTIER[1]?2:n>=MTIER[0]?1:0}
function mastTxt(k){const m=mastery(k),n=(ST.sold&&ST.sold[k])||0;return 'Mastery '+'★'.repeat(m)+'☆'.repeat(3-m)+(m<3?' · '+n+'/'+MTIER[m]:'')}const CAP_BASE=30;function capOf(){return Math.min(80,CAP_BASE+5*Math.max(0,(ST.lv||1)-1))}
const NAMES=['Sunny','Mango','Peach','Bubbles','Coco','Kiwi','Luna','Pip','Nemo2','Skye','Ziggy','Olive','Biscuit','Mochi','Jelly','Pebble','Finn','Rosie','Toffee','Blu','Sprinkle','Waffles','Zuzu','Marlo'].filter(n=>n!=='Nemo2');
function growP(rec){return clamp(((Date.now()-rec.b)/1000+(rec.fb||0))/FS[rec.k].grow,0,1)}
function fishValue(rec){return Math.round(FS[rec.k].base*(.25+.75*growP(rec))*(.7+rec.st*.15)*(1+.1*mastery(rec.k)))}
function finShape(type){const s=new THREE.Shape();
 if(type==='fork'){s.moveTo(0,0);s.quadraticCurveTo(-.25,.15,-.5,.55);s.quadraticCurveTo(-.32,.1,-.35,0);s.quadraticCurveTo(-.32,-.1,-.5,-.55);s.quadraticCurveTo(-.25,-.15,0,0)}
 else if(type==='veil'){s.moveTo(0,.06);s.bezierCurveTo(-.25,.45,-.75,.85,-1.1,.55);s.bezierCurveTo(-1.0,.3,-.92,.12,-.78,0);s.bezierCurveTo(-.92,-.12,-1.0,-.3,-1.1,-.55);s.bezierCurveTo(-.75,-.85,-.25,-.45,0,-.06);s.lineTo(0,.06)}
 else if(type==='sword'){s.moveTo(0,0);s.bezierCurveTo(-.2,.4,-.5,.45,-.55,.1);s.lineTo(-1.25,-.32);s.lineTo(-1.2,-.42);s.bezierCurveTo(-.7,-.42,-.2,-.35,0,0)}
 else{s.moveTo(0,0);s.bezierCurveTo(-.2,.35,-.55,.45,-.55,0);s.bezierCurveTo(-.55,-.45,-.2,-.35,0,0)}return s}
let fishList=[];const texCache={};
const WIG=`#include <begin_vertex>
float tl=clamp((uHead-position.x)/uLen,0.,1.);transformed.z+=sin(uT*uSp+uPh-position.x*uK)*tl*tl*uAmp;`;
function fishMat(base,fu){base.onBeforeCompile=sh=>{Object.assign(sh.uniforms,fu,{uT:U.t});
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT,uSp,uPh,uK,uAmp,uHead,uLen;').replace('#include <begin_vertex>',WIG)};base.customProgramCacheKey=()=>'fish';return base}
function makeFish(kind,scale,name,rec){const sp=SPECIES[kind],L=sp.len*scale,Hh=sp.h*scale,Ww=sp.w*scale;
 const fu={uSp:{value:7+rnd()*2},uPh:{value:rnd()*6},uK:{value:2.4/scale},uAmp:{value:.16*scale},uHead:{value:L*.5},uLen:{value:L*1.4}};
 const grp=new THREE.Group();
 if(sp.model&&MODELS[sp.model]){const mb=modelBody(kind,sp.mode==='upright'||sp.mode==='jelly'?Hh:L);grp.add(mb.pv);
  const hb=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),new THREE.MeshBasicMaterial({visible:false}));hb.scale.set(Math.max(L,.5),Math.max(Hh,.45),Math.max(Ww,.4));grp.add(hb);grp.rotation.order='YZX';
  const f={grp,body:hb,kind,L,fu,mixer:mb.mixer,mode:sp.mode||'fish',name:name||'',pers:PERS[(rnd()*5)|0],stars:2+((rnd()*3)|0),hunger:60+rnd()*35,happy:70+rnd()*28,
   pos:new THREE.Vector3((rnd()-.5)*12,2+rnd()*5,(rnd()-.5)*3),vel:new THREE.Vector3(rnd()-.5,0,0).setLength(.6),tgt:new THREE.Vector3(),tt:0,speed:(sp.mode==='jelly'?.25:sp.mode==='upright'?.3:sp.mode==='ray'?.55:.7)+rnd()*.4,school:null};
  if(rec){f.rec=rec;f.stars=rec.st;f.pers=rec.p;f.name=rec.n;f.baseL=L;applyGrowth(f)}
  hb.userData.fish=f;newTarget(f);S.add(grp);fishList.push(f);return f}
 if(sp.build){const b=sp.build(L);grp.add(b.root);b.root.traverse(m=>{if(m.isMesh)m.castShadow=true});const hb=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),new THREE.MeshBasicMaterial({visible:false}));hb.scale.set(Math.max(L,.6),Math.max(Hh,.5),Math.max(Ww,.5));hb.position.y=sp.mode==='octo'?L*.45:sp.mode==='crab'?L*.35:0;grp.add(hb);
  const f={grp,body:hb,kind,L,fu,anim:b.anim,mode:sp.mode,name:name||'',pers:PERS[(rnd()*5)|0],stars:2+((rnd()*3)|0),hunger:60+rnd()*35,happy:70+rnd()*28,
   pos:new THREE.Vector3((rnd()-.5)*10,1+rnd()*3,(rnd()-.5)*2),vel:new THREE.Vector3(.2,0,0),tgt:new THREE.Vector3(),tt:0,speed:sp.mode==='crab'?.55:sp.mode==='star'?.08:sp.mode==='sfish'?.7+rnd()*.4:.35,school:null};
  if(rec){f.rec=rec;f.stars=rec.st;f.pers=rec.p;f.name=rec.n;f.baseL=L;applyGrowth(f)}
  hb.userData.fish=f;newTarget(f);S.add(grp);fishList.push(f);return f}
 const g=new THREE.SphereGeometry(1,40,24);g.rotateZ(-PI/2);const p=g.attributes.position,uv=g.attributes.uv,v=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const t=v.x;const k=t<0?1+t*.62:1-Math.pow(t,3)*.15;
  let y=v.y*k;let z=v.z*k;if(sp.tall)y*=1+(1-Math.abs(t))*.2;if(sp.fancy){const b=1+.28*Math.max(0,1-Math.abs(t+.05)*1.3);y*=b*(y<0?1.12:1);z*=b}v.set(t*L*.5,y*Hh*.5,z*Ww*.5);p.setXYZ(i,v.x,v.y,v.z);uv.setXY(i,(t+1)/2,(v.y/(Hh*.5))*.5+.5)}
 g.computeVertexNormals();
 const tex=texCache[kind]||(texCache[kind]=ctex(256,128,sp.draw));
 const body=new THREE.Mesh(g,fishMat(new THREE.MeshPhysicalMaterial({map:tex,roughness:.35,clearcoat:.6,clearcoatRoughness:.3}),fu));body.castShadow=true;grp.add(body);
 const finT=texCache[kind+'f']||(texCache[kind+'f']=ctex(256,256,(c,w,h)=>{const gr=c.createLinearGradient(w,0,0,0);gr.addColorStop(0,sp.tailCol||sp.fin);gr.addColorStop(.55,sp.tailCol||sp.fin);gr.addColorStop(1,sp.finEdge||'#fff');c.fillStyle=gr;c.fillRect(0,0,w,h);
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2.2;for(let i=0;i<26;i++){c.beginPath();c.moveTo(w,h/2);c.quadraticCurveTo(w*.5,h/2+(i/25-.5)*h*.6,0,i/25*h);c.stroke()}
  c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=1;for(let i=0;i<26;i++){c.beginPath();c.moveTo(w,h/2+2);c.quadraticCurveTo(w*.5,h/2+(i/25-.5)*h*.6+2,0,i/25*h+2);c.stroke()}
  const a=c.createLinearGradient(w,0,0,0);a.addColorStop(0,'rgba(0,0,0,1)');a.addColorStop(.7,'rgba(0,0,0,.92)');a.addColorStop(1,'rgba(0,0,0,.45)');c.globalCompositeOperation='destination-in';c.fillStyle=a;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'}));
 const fm=fishMat(new THREE.MeshPhysicalMaterial({map:finT,side:THREE.DoubleSide,transparent:true,opacity:.95,roughness:.35,clearcoat:.4,depthWrite:false}),fu);
 const tsx=sp.fancy?L*.95:L*.55,tsy=Hh*(sp.fancy?.95:.6)*(sp.tall?.8:1);
 const mkTail=(ry)=>{const tg=new THREE.ShapeGeometry(finShape(sp.tail),24);tg.scale(tsx,tsy,1);{const tp=tg.attributes.position,tuv=tg.attributes.uv;for(let i=0;i<tp.count;i++){tuv.setXY(i,1+tp.getX(i)/tsx,tp.getY(i)/tsy*.5+.5);if(sp.fancy){const x=tp.getX(i),y=tp.getY(i);tp.setY(i,y*(1+Math.sin(x/tsx*9)*.06));tp.setZ(i,Math.sin(y/tsy*7+x/tsx*5)*tsy*.05)}}}
  tg.rotateX(ry);tg.translate(-L*.42,0,0);grp.add(new THREE.Mesh(tg,fm))};
 if(sp.fancy){mkTail(.42);mkTail(-.42)}else mkTail(0);
 const ds=new THREE.Shape();const dh=sp.fancy?.95:sp.tall?1.1:.55;ds.moveTo(.3,0);ds.quadraticCurveTo(.1,dh,-.45,sp.tall?.9:sp.fancy?.55:.25);ds.lineTo(-.5,0);ds.lineTo(.3,0);
 const dg=new THREE.ShapeGeometry(ds,10);dg.scale(L*.5,Hh*.55,1);dg.translate(0,Hh*.38,0);grp.add(new THREE.Mesh(dg,fm));
 const ag=dg.clone();ag.scale(.8,-.8,1);ag.translate(-L*.05,-Hh*.05,0);grp.add(new THREE.Mesh(ag,fm));
 for(const s of [-1,1]){const pg=new THREE.ShapeGeometry(finShape('round'),6);pg.scale(L*.22,Hh*.22,1);pg.rotateY(s*.9);pg.translate(L*.12,-Hh*.12,s*Ww*.42);grp.add(new THREE.Mesh(pg,fm))}
 const em=new THREE.MeshPhysicalMaterial({color:'#05070a',roughness:.05,clearcoat:1}),wm=new THREE.MeshBasicMaterial({color:'#fff'});
 for(const s of [-1,1]){const es=sp.bigEye||1;const e=new THREE.Mesh(new THREE.SphereGeometry((Hh*.085+.01)*es,14,10),em);e.position.set(L*.33,Hh*.08,s*Ww*(.36+(es-1)*.25));grp.add(e);
  const ring=new THREE.Mesh(new THREE.SphereGeometry((Hh*.11+.012)*(sp.bigEye||1),14,10),new THREE.MeshStandardMaterial({color:kind==='neon'?'#9ff':'#ffe8b0',roughness:.4}));ring.position.copy(e.position);ring.position.z-=s*.01;ring.scale.z=.5;grp.add(ring);
  const hl=new THREE.Mesh(new THREE.SphereGeometry(Hh*.025+.004,8,6),wm);hl.position.copy(e.position).add(new THREE.Vector3(Hh*.03,Hh*.035,s*Hh*.06));grp.add(hl)}
 if(sp.cap){const cm=new THREE.MeshPhysicalMaterial({color:sp.cap,roughness:.6,clearcoat:.3});const r=seeded(9);for(let i=0;i<16;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(Hh*(.1+r()*.06),10,8),cm);const u=r(),v=(r()-.5);b.position.set(L*(.16+u*.24),Hh*(.3-u*.12)+r()*Hh*.05,v*Ww*.75);grp.add(b)}}
 grp.rotation.order='YZX';
 const f={grp,body,kind,L,fu,name:name||'',pers:PERS[(rnd()*5)|0],stars:2+((rnd()*3)|0),hunger:60+rnd()*35,happy:70+rnd()*28,
  pos:new THREE.Vector3((rnd()-.5)*12,2+rnd()*5,(rnd()-.5)*3),vel:new THREE.Vector3(rnd()-.5,0,0).setLength(.6),tgt:new THREE.Vector3(),tt:0,speed:.7+rnd()*.5,school:null};
 if(rec){f.rec=rec;f.stars=rec.st;f.pers=rec.p;f.name=rec.n;f.baseL=L;applyGrowth(f)}
 body.userData.fish=f;newTarget(f);S.add(grp);fishList.push(f);return f}
function applyGrowth(f){if(!f.rec)return;const g=.42+.58*growP(f.rec);f.grp.scale.setScalar(g);f.L=f.baseL*g}
function newTarget(f){if(f.mode==='crab'||f.mode==='star'){const x=(rnd()*2-1)*Math.max(1,VIS.x-1),z=-1.6+rnd()*1.9;f.tgt.set(x,sandH(x,z),z);f.tt=(f.mode==='star'?14:4)+rnd()*6;return}if(f.mode==='octo'){const x=(rnd()*2-1)*Math.max(1,VIS.x-1.2);f.tgt.set(x,Math.max(1.6,VIS.lo)+rnd()*2.6,(rnd()-.5)*2.4);f.tt=6+rnd()*6;return}let lo=Math.max(f.mode==='ray'?1.1:1.4,VIS.lo),hi=Math.min(f.mode==='ray'?3.6:7.4,VIS.hi);if(hi<lo+.6)hi=lo+.6;const m=Math.min(1.2,(f.L||1)*.5);f.tgt.set((rnd()*2-1)*Math.max(1,VIS.x-m),lo+rnd()*(hi-lo),(rnd()-.5)*3.4);f.tt=(f.mode==='jelly'?8:3)+rnd()*5}
const leader={pos:new THREE.Vector3(-2,5,0),tgt:new THREE.Vector3(),tt:0};

// ================= TANK BUILD =================
let decorObjs=[];
function placeObj(o,d){o.position.set(d.x,sandH(d.x,d.z),d.z);o.rotation.y=d.r}
function addDecorInst(d){const o=makeDecor(d.t,d.s);o.userData.inst=d;placeObj(o,d);o.traverse(m=>{if(m.isMesh)m.userData.root=o});S.add(o);decorObjs.push(o);return o}
function disposeObj(o){S.remove(o);o.traverse(m=>{if(m.isMesh)m.geometry.dispose()})}
function buildTank(id){const T=TANKS[id];if(!ST.tanks[id])ST.tanks[id]=defTank(id);const tk=ST.tanks[id];
 for(const o of decorObjs)disposeObj(o);decorObjs=[];for(const f of fishList)S.remove(f.grp);fishList=[];
 setWall(tk.wall);setSand(T.sand);
 for(const d of tk.decor)addDecorInst(d);
 for(const rec of tk.fish){const f=makeFish(rec.k,FS[rec.k].pack?1:(rec.sc||1),rec.n,rec);if(FS[rec.k].pack){f.school=true;f.speed=1.2+Math.random()*.3;f.off=new THREE.Vector3((Math.random()-.5)*2.2,(Math.random()-.5)*1.1,(Math.random()-.5)*1.4)}}
 for(const e of eggs)S.remove(e);eggs=[];if(!tk.eggs)tk.eggs=[];for(const r of tk.eggs)makeEgg(r);for(const d of drops.slice())collectCoin(d,false);cleaning=false;
 ST.cur=id;save();updateHud();checkWelcome();paintDirt(dirtLevel())}

// ================= HUD =================
function fmt(n){return Math.round(n).toLocaleString('en-US')}
function beauty(){const tk=ST.tanks[ST.cur];return tk.decor.reduce((a,d)=>a+(DECOR[d.t]?DECOR[d.t].beauty:0),0)}
function starsOf(b){return clamp(Math.floor(b/14)+1,1,5)}
function updateHud(){$('coins').textContent=fmt(ST.coins);$('pearls').textContent=fmt(ST.pearls);const T=TANKS[ST.cur],s=starsOf(beauty());
 $('tankName').textContent=T.name;$('tankIco').textContent=T.icon;$('lvTxt').textContent='Lv '+ST.lv;$('xpB').style.width=Math.min(100,ST.xp/xpNeed()*100)+'%';$('beauty').textContent='★'.repeat(s)+'☆'.repeat(5-s)}
let toastT=0;function toast(msg){const t=$('toast');t.textContent=msg;t.style.opacity=1;toastT=2.4}
function spend(n){if(ST.coins<n){toast('Not enough coins 🪙');SND.err();return false}ST.coins-=n;save();updateHud();return true}

// ================= THUMBNAILS =================
const thumbs={};
function makeThumbs(){const tr=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});tr.setSize(160,160);tr.outputEncoding=THREE.sRGBEncoding;tr.toneMapping=THREE.ACESFilmicToneMapping;
 const ts=new THREE.Scene();ts.add(new THREE.HemisphereLight('#dff4ff','#38505a',1.1));const dl=new THREE.DirectionalLight('#fff',1.3);dl.position.set(2,4,3);ts.add(dl);
 const tc=new THREE.PerspectiveCamera(35,1,.1,50);
 for(const k in DECOR){const o=makeDecor(k,777);ts.add(o);o.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(o),c=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());const m=Math.max(sz.x,sz.y,sz.z);
  tc.position.set(c.x+m*.7,c.y+m*.45,c.z+m*1.55);tc.lookAt(c);tr.render(ts,tc);thumbs[k]=tr.domElement.toDataURL();ts.remove(o)}
 for(const x of FSHOP){const f=makeFish(x.k,x.pack?2.2:1,'');S.remove(f.grp);fishList.pop();const o=f.grp;o.rotation.set(f.mode==='ray'?.85:0,-.5,0);ts.add(o);o.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(f.mixer?f.body:o),c=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());const m=Math.max(sz.x,sz.y);
  tc.position.set(c.x+m*.15,c.y+m*.1,c.z+m*1.7);tc.lookAt(c);tr.render(ts,tc);thumbs['f_'+x.k]=tr.domElement.toDataURL();ts.remove(o)}
 for(const k of SP_KEYS)if(SPIMG[k])thumbs['f_'+k]='img/sp/'+k+'.png';
 for(const k in WALLS)thumbs['w_'+k]=wallTex(k).image.toDataURL('image/jpeg',.7);
 tr.dispose()}

// ================= PANELS =================
let mode='feed',sel=null,drag=false,placing=false,decCat='Plants',decTab='decor';
const panel=$('panel');
function closePanel(){panel.classList.remove('open')}
function openDecor(){mode='decor';setDock();renderDecor();panel.classList.add('open');$('info').style.display='none'}
function renderDecor(){const tabs=`<div class="ptabs"><span class="${decTab==='decor'?'on':''}" data-tab="decor">🪸 Decor</span><span class="${decTab==='walls'?'on':''}" data-tab="walls">🖼️ Wallpaper</span><span class="x" data-close>✕</span></div>`;
 let body='';
 if(decTab==='decor'){body=`<div class="cats">${CATS.map(c=>`<span class="${c===decCat?'on':''}" data-cat="${c}">${c}</span>`).join('')}</div><div class="grid">`+
  Object.entries(DECOR).filter(([k,d])=>d.cat===decCat).map(([k,d])=>`<div class="card" data-buy="${k}"><img src="${thumbs[k]}"><div class="nm">${d.name}</div><div class="meta">✨ +${d.beauty} beauty</div><div class="pr ${ST.coins<d.price?'no':''}"><i class="ico coin"></i>${fmt(d.price)}</div></div>`).join('')+'</div>'}
 else{body='<div class="grid walls">'+Object.entries(WALLS).map(([k,w])=>{const own=ST.walls.includes(k),cur=ST.tanks[ST.cur].wall===k;
  return `<div class="card wall ${cur?'cur':''}" data-wall="${k}"><img src="${thumbs['w_'+k]}"><div class="nm">${w.name}</div><div class="pr ${!own&&ST.coins<w.price?'no':''}">${cur?'✓ In use':own?'Use':'<i class="ico coin"></i>'+fmt(w.price)}</div></div>`}).join('')+'</div>'}
 panel.innerHTML=tabs+body+`<div class="hint">${decTab==='decor'?'Tip: tap any decoration in the tank to move, rotate or sell it.':'Wallpapers you buy can be used in every tank.'}</div>`}
panel.addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-cat],[data-buy],[data-wall],[data-close],[data-tank]');if(!t)return;
 if(t.dataset.close!==undefined){closePanel();if(!sel){mode='feed';setDock()}return}
 if(t.dataset.tab){decTab=t.dataset.tab;renderDecor()}
 else if(t.dataset.cat){decCat=t.dataset.cat;renderDecor()}
 else if(t.dataset.buy){const k=t.dataset.buy;if(!spend(DECOR[k].price))return;const d={t:k,x:0,z:.8,r:0,s:(Math.random()*1e9)|0};ST.tanks[ST.cur].decor.push(d);
  addXp(4);task('decor');const o=addDecorInst(d);save();updateHud();closePanel();select(o);placing=true;SND.buy();SND.thud();toast('Drag it where you like, then tap ✓')}
 else if(t.dataset.wall){const k=t.dataset.wall;if(!ST.walls.includes(k)){if(!spend(WALLS[k].price))return;ST.walls.push(k);toast('New wallpaper unlocked! 🖼️')}
  ST.tanks[ST.cur].wall=k;setWall(k);save();renderDecor();SND.whoosh()}
 else if(t.dataset.tank){const id=t.dataset.tank,T=TANKS[id];if(T.lock){toast('Unlocks at level '+T.lock+' 🔒');return}
  if(id===ST.cur){closePanel();return}
  if(!ST.tanks[id]&&T.need&&ST.lv<T.need){toast('Reach level '+T.need+' to open '+T.name+' 🔒');SND.err();return}
  if(!ST.tanks[id]){if(!spend(T.price))return;addXp(20);ST.tanks[id]=defTank(id);toast('New tank: '+T.name+'! 🎉')}
  closePanel();mode='feed';setDock();SND.whoosh();fade(()=>buildTank(id))}});
function openTanks(){panel.innerHTML=`<div class="ptabs"><span class="on">🐠 My Tanks</span><span class="x" data-close>✕</span></div><div class="grid tanks">`+Object.keys(TANKS).map(id=>{const T=TANKS[id],own=!!ST.tanks[id],cur=ST.cur===id;
  const st=(!own&&T.need&&ST.lv<T.need)?`<div class="pr lock">🔒 Level ${T.need}</div>`:cur?'<div class="pr">✓ You are here</div>':own?'<div class="pr">Visit →</div>':`<div class="pr ${ST.coins<T.price?'no':''}"><i class="ico coin"></i>${fmt(T.price)}</div>`;
  return `<div class="card tank ${cur?'cur':''} ${T.lock?'locked':''}" data-tank="${id}"><div class="tico">${T.icon}</div><div class="nm">${T.name}</div>${st}</div>`}).join('')+'</div><div class="hint">Each tank has its own fish, decor and wallpaper.</div>';panel.classList.add('open')}
function fade(fn){const f=$('fade');f.style.opacity=1;setTimeout(()=>{fn();f.style.opacity=0},380)}

// ================= SELECTION / TOOLBAR =================
const ringM=new THREE.Mesh(new THREE.RingGeometry(.9,1.02,48),new THREE.MeshBasicMaterial({color:'#ffcf3d',transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide,fog:false}));ringM.rotation.x=-PI/2;ringM.visible=false;S.add(ringM);
function select(o){sel=o;mode='decor';setDock();o.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(o),sz=box.getSize(new THREE.Vector3());ringM.scale.setScalar(clamp(Math.max(sz.x,sz.z)*.6,.4,2.2));ringM.visible=true;
 const d=DECOR[o.userData.inst.t];$('tbName').textContent=d.name;$('tbSell').textContent='Sell +'+fmt(d.price*.5);$('tool').classList.add('on')}
function deselect(){sel=null;placing=false;ringM.visible=false;$('tool').classList.remove('on')}
$('tbRot').onclick=()=>{if(!sel)return;sel.userData.inst.r=(sel.userData.inst.r+PI/4)%TAU;placeObj(sel,sel.userData.inst);save()};
$('tbSell').onclick=()=>{if(!sel)return;const d=sel.userData.inst,tk=ST.tanks[ST.cur];tk.decor.splice(tk.decor.indexOf(d),1);ST.coins+=Math.round(DECOR[d.t].price*.5);
 disposeObj(sel);decorObjs.splice(decorObjs.indexOf(sel),1);deselect();save();updateHud();SND.coin();toast('Sold 🪙')};
$('tbOk').onclick=()=>{SND.thud();deselect();save();updateHud();toast('Looks great! ✨ Beauty '+beauty())};

// ================= DOCK =================
function dockShow(on){const d=$('dock');d.classList.toggle('hid',!on);$('dockTab').classList.toggle('on',!on);try{localStorage.setItem('rk_dock',on?'1':'0')}catch(e){}setTimeout(()=>{try{resize();for(const f of fishList)newTarget(f)}catch(e){}},380)}
$('dockHide').onclick=e=>{e.stopPropagation();SND.tap();closePanel();if(mode!=='clean'){mode='feed'}dockShow(false)};$('dockTab').onclick=()=>{SND.tap();dockShow(true)};
try{if(localStorage.getItem('rk_dock')==='0')setTimeout(()=>dockShow(false),50)}catch(e){}
function setDock(){document.querySelectorAll('#dock .btn').forEach(b=>b.classList.toggle('on',b.dataset.m===mode&&(mode!=='feed'||FEED.on)));if(mode!=='feed'&&FEED.on)feedOn(false)}
const FEED={on:false,t:0};function feedOn(v){FEED.on=v;FEED.t=7;const h=$('feedHint');if(h)h.classList.toggle('on',v);document.querySelectorAll('#dock .btn').forEach(b=>{if(b.dataset.m==='feed')b.classList.toggle('on',v)});if(v)SND.tap()}
setInterval(()=>{if(FEED.on){FEED.t-=1;if(FEED.t<=0)feedOn(false)}},1000);
function nearFish(e){const r=cv.getBoundingClientRect();let best=null,bd=46;const v=new THREE.Vector3();for(const f of fishList){v.copy(f.pos).project(cam);const x=(v.x+1)/2*r.width,y=(1-v.y)/2*r.height;const d=Math.hypot(x-(e.clientX-r.left),y-(e.clientY-r.top));const lim=bd+Math.min(40,(f.L||1)*18);if(d<lim&&(!best||d<best.d))best={f,d}}return best&&best.f}
document.querySelectorAll('#dock .btn').forEach(b=>b.onclick=()=>{const m=b.dataset.m;
 if(m==='decor'){deselect();openDecor()}
 else if(m==='feed'){deselect();const was=mode==='feed'&&FEED.on;closePanel();mode='feed';setDock();feedOn(!was)}
 else if(m==='shop'){deselect();openShop()}
 else if(m==='breed'){deselect();openBreed()}else if(m==='clean'){deselect();closePanel();startClean()}else if(m==='col'){deselect();openCol()}});
$('tank').onclick=()=>{deselect();openTanks()};
$('snd').onclick=()=>{SND.toggle();$('snd').firstChild.textContent=SND.on?'🔊':'🔇'};$('snd').firstChild.textContent=SND.on?'🔊':'🔇';
function fishCount(){return ST.tanks[ST.cur].fish.reduce((a,r)=>a+(FS[r.k]&&FS[r.k].pack?.5:1),0)}
function freeLeft(){return 3-(ST.fa&&ST.fa.d===today()?ST.fa.n:0)}
function freeRow(){const l=freeLeft();return `<div class="brow gift"><div class="eggi">🎬</div><div class="bt"><b>Free coins</b><span>${l>0?'Watch a short video · '+l+' left today':'Come back tomorrow for more'}</span></div>${l>0?'<div class="pr adp" data-freead>▶ +120 <i class="ico coin"></i> +1 <i class="ico pearl"></i></div>':'<div class="pr lock">✓ Done</div>'}</div>`}
function openShop(){mode='feed';setDock();const n=fishCount();
 panel.innerHTML=`<div class="ptabs"><span class="on">🐟 Fish Shop</span><span class="cap">${(TANKS[ST.cur].water||'fresh')==='salt'?'🌊 Saltwater':'💧 Freshwater'} · Tank ${Math.ceil(n)}/${capOf()}</span><span class="x" data-close>✕</span></div>${freeRow()}<div class="grid">`+FSHOP.filter(x=>WATER[x.k]===(TANKS[ST.cur].water||'fresh')).map(x=>{const sp=SPECIES[x.k];
  const lk=(LVREQ[x.k]||1)>(ST.lv||1);if(lk)return `<div class="card lockd" data-locked="${LVREQ[x.k]}"><img src="${thumbs['f_'+x.k]}"><div class="nm">${sp.name}${x.pack?' ×'+x.pack:''}</div><div class="meta"><span class="rar r-${sp.rar}">${sp.rar}</span></div><div class="pr lock">🔒 Level ${LVREQ[x.k]}</div></div>`;
  return `<div class="card" data-fish="${x.k}"><img src="${thumbs['f_'+x.k]}"><div class="nm">${sp.name}${x.pack?' ×'+x.pack:''}</div><div class="meta"><span class="rar r-${sp.rar}">${sp.rar}</span> · grows in ${Math.round(x.grow/60)} min</div><div class="pr ${ST.coins<x.price?'no':''}"><i class="ico coin"></i>${fmt(x.price)}</div></div>`}).join('')+
  '</div><div class="hint">'+((TANKS[ST.cur].water||'fresh')==='fresh'?'Saltwater fish like clownfish, tangs, rays and jellies live in the Coral Reef tank. ':'')+'Babies grow in real time — feeding them makes them grow faster. Adults sell for the most.</div>';panel.classList.add('open')}
panel.addEventListener('click',e=>{const lk=e.target.closest('[data-locked]');if(lk){toast('Unlocks at level '+lk.dataset.locked+' 🔒');SND.err();return}const t=e.target.closest('[data-fish]');if(!t)return;const k=t.dataset.fish,x=FS[k],tk=ST.tanks[ST.cur];
 const add=x.pack||1;if(fishCount()+(x.pack?add*.5:add)>capOf()){toast('Your tank is full! 🐠');SND.err();return}
 if(!spend(x.price)){SND.err();return}
 const made=[];for(let i=0;i<add;i++){const rec={k,n:x.pack?SPECIES[k].name.split(' ').pop():NAMES[(Math.random()*NAMES.length)|0],b:Date.now(),fb:0,st:2+((Math.random()*3)|0),p:PERS[(Math.random()*5)|0],sc:.9+Math.random()*.25};
  tk.fish.push(rec);const f=makeFish(k,x.pack?1:rec.sc,rec.n,rec);f.pos.set((Math.random()-.5)*4,H-1.2,.8);f.vel.set(0,-1.2,0);
  if(x.pack){f.school=true;f.speed=1.2+Math.random()*.3;f.off=new THREE.Vector3((Math.random()-.5)*2.2,(Math.random()-.5)*1.1,(Math.random()-.5)*1.4)}made.push(f)}
 addXp(5);discover(k);save();updateHud();closePanel();SND.splash();SND.buy();hideWelcome();setTimeout(()=>NOTI.ask(),2500);
 toast(add>1?'Welcome, '+add+' little '+SPECIES[k].name+'s! 🐟':'Welcome home, '+made[0].name+'! Tap to feed 🍤');});

// ================= INPUT =================
const ray=new THREE.Raycaster(),mv=new THREE.Vector2(),fp=new THREE.Plane(new THREE.Vector3(0,0,1),-.6),gp=new THREE.Plane(new THREE.Vector3(0,1,0),-.9),hit=new THREE.Vector3();
function setRay(e){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,cam)}
function groundHit(){gp.constant=-.9;if(!ray.ray.intersectPlane(gp,hit))return null;for(let i=0;i<3;i++){gp.constant=-sandH(hit.x,hit.z);if(!ray.ray.intersectPlane(gp,hit))return null}return hit}
addEventListener('pointerdown',()=>SND.unlock(),{capture:true});
cv.addEventListener('pointerdown',e=>{setRay(e);
 if(mode==='clean'){scrubbing=true;scrub(e);return}
 {const ch=ray.intersectObjects(drops);if(ch.length){collectCoin(ch[0].object,true);return}}
 if(mode==='decor'){const hits=ray.intersectObjects(decorObjs,true);
  if(sel&&hits.length&&hits[0].object.userData.root===sel){drag=true;return}
  if(placing&&sel){const h=groundHit();if(h)moveSel(h);drag=true;return}
  if(hits.length){select(hits[0].object.userData.root);drag=true;return}
  if(sel){deselect();return}closePanel();mode='feed';setDock();return}
 {const chs=decorObjs.filter(o=>o.userData.inst&&o.userData.inst.t==='chest');const hc=chs.length?ray.intersectObjects(chs,true):[];if(hc.length){openChest();return}}
 if(FEED.on){if(ray.ray.intersectPlane(fp,hit)){dropFood(clamp(hit.x,-7,7));FEED.t=7}return}
 const fh=ray.intersectObjects(fishList.map(f=>f.body));if(fh.length){showInfo(fh[0].object.userData.fish);return}
 {const nf=nearFish(e);if(nf){showInfo(nf);return}}
 if(!FEED.hinted){FEED.hinted=1;toast('Tap 🍤 Feed, then tap the water to drop food')}});
function moveSel(h){const d=sel.userData.inst;d.x=clamp(h.x,-7.4,7.4);d.z=clamp(h.z,-2.6,1.9);placeObj(sel,d)}
let scrubbing=false;addEventListener('pointerup',()=>{scrubbing=false});cv.addEventListener('pointermove',e=>{if(scrubbing&&mode==='clean'){scrub(e);return}if(!drag||!sel)return;setRay(e);const h=groundHit();if(h)moveSel(h)});
addEventListener('pointerup',()=>{if(drag){drag=false;save();updateHud()}});
let infoT=0,infoF=null,sellArm=0;function showInfo(f){infoF=f;sellArm=0;SND.tap();const sp=SPECIES[f.kind];$('info').style.display='block';infoT=8;
 const g=f.rec?growP(f.rec):1,stage=g>=1?'Adult':g>.5?'Juvenile':'Baby';const left=f.rec?Math.max(0,Math.ceil((1-g)*FS[f.kind].grow/60)):0;
 $('iName').textContent=(f.name||sp.name);$('iTag').textContent=sp.rar;$('iSub').textContent=sp.name+' · '+stage+(g<1?' (adult in ~'+left+' min)':'')+' · '+'★'.repeat(f.stars)+'☆'.repeat(5-f.stars)+' · '+f.pers;
 $('iHun').textContent=Math.round(f.hunger)+'%';$('iHunB').style.width=f.hunger+'%';$('iHap').textContent=Math.round(g*100)+'%';$('iHapB').style.width=(g*100)+'%';
 const v=f.rec?fishValue(f.rec):0;$('iSell').textContent=fmt(v);$('iInc').textContent=fmt(v*.14);$('iSellBtn').textContent='Sell +'+fmt(v);$('iAdBtn').style.display=(f.rec&&g<1)?'':'none'}
$('iAdBtn').onclick=()=>{const f=infoF;if(!f||!f.rec)return;const rec=f.rec;showRewarded(()=>{rec.fb=(rec.fb||0)+FS[rec.k].grow*.5;save();toast('🎬 Growth boosted! 🐟⚡');if(infoF===f)showInfoQuiet(f)})};
$('iSellBtn').onclick=()=>{const f=infoF;if(!f||!f.rec)return;if(!sellArm){sellArm=1;$('iSellBtn').textContent='Tap again to sell';infoT=8;return}
 const tk=ST.tanks[ST.cur];const v=fishValue(f.rec);tk.fish.splice(tk.fish.indexOf(f.rec),1);S.remove(f.grp);fishList.splice(fishList.indexOf(f),1);ST.coins+=v;const g0=growP(f.rec);addXp(Math.max(3,Math.round(FS[f.kind].base*.03*(.4+.6*g0))));task('sell');
 ST.sold=ST.sold||{};const m0=mastery(f.kind);ST.sold[f.kind]=(ST.sold[f.kind]||0)+1;const m1=mastery(f.kind);save();updateHud();SND.coin();
 if(m1>m0){ST.pearls+=m1*2;save();updateHud();setTimeout(()=>{toast(SPECIES[f.kind].name+' mastery '+'★'.repeat(m1)+'! +'+(m1*2)+' pearls · sells +'+(m1*10)+'%');SND.buy()},900)}
 toast('Sold '+f.name+' for '+fmt(v)+' 🪙');$('info').style.display='none';infoF=null;checkWelcome()};
$('iBreedBtn').onclick=()=>{$('info').style.display='none';openBreed()};$('iRenBtn').onclick=()=>{if(!infoF||!infoF.rec)return;const i=$('iRen');i.value=infoF.name;$('iRenRow').style.display='flex';i.focus();infoT=60};
$('iRenOk').onclick=()=>{const v=$('iRen').value.trim().slice(0,14);if(v&&infoF&&infoF.rec){infoF.rec.n=infoF.name=v;save();SND.tap()}$('iRenRow').style.display='none';showInfo(infoF)};
$('iClose').onclick=()=>{$('info').style.display='none'};

// ================= FOOD =================
const flakes=[];const flakeG=new THREE.PlaneGeometry(.09,.07);const flakeMats=['#c8531a','#e88d2a','#7a3b12','#d4a24a'].map(c=>new THREE.MeshStandardMaterial({color:c,side:THREE.DoubleSide,roughness:.8}));
function dropFood(x){if(fishList.length&&fishList.every(f=>f.hunger>=90)&&Date.now()-fullWarnT>15000){fullWarnT=Date.now();toast('Your fish are full! Extra food sinks and dirties the water 🤢')}SND.feed();addXp(1);task('feed');for(let i=0;i<10;i++){const m=new THREE.Mesh(flakeG,flakeMats[i%4]);m.position.set(x+(Math.random()-.5)*.9,H-.3,(Math.random()-.5)*1.6+.6);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);m.userData={ph:Math.random()*6,vy:.35+Math.random()*.25};S.add(m);flakes.push(m)}}

// ================= RESIZE =================
const camBase=new THREE.Vector3();
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;
 const dist=Math.max(W*.98/2/Math.tan(cam.fov*PI/360)/cam.aspect,H*.55/Math.tan(cam.fov*PI/360));
 cam.position.set(0,H*.5,D*.5+dist*.86);cam.lookAt(0,H*.47,0);cam.updateProjectionMatrix();{const dz=cam.position.z,hh=dz*Math.tan(cam.fov*PI/360),hx=hh*cam.aspect,dockF=(document.getElementById('dock')&&document.getElementById('dock').classList.contains('hid'))?.06:Math.min(.3,((document.getElementById('dock')||{}).offsetHeight||70)/h+.03),topF=Math.min(.22,90/h);VIS.x=Math.max(3,Math.min(7.4,hx-1.1));VIS.lo=H*.47-hh+2*hh*dockF+.35;VIS.hi=Math.min(H-.6,H*.47+hh-2*hh*topF-.45)}bubMat.uniforms.pr.value=R.getPixelRatio()*h/400;camBase.copy(cam.position);try{fitGlass()}catch(e){}}
addEventListener('resize',resize);resize();

// ================= LOOP =================
let growT=0;function showInfoQuiet(f){const t=infoT;const pt=SND.tap;SND.tap=()=>{};showInfo(f);SND.tap=pt;infoT=t}
const tmp=new THREE.Vector3(),des=new THREE.Vector3();let last=performance.now()/1000,eatCount=0;
function step(dt){U.t.value+=dt;try{hungerBubbles(dt);chestGlow(dt)}catch(e){}const t=U.t.value;
 cam.position.set(camBase.x+Math.sin(t*.12)*.35,camBase.y+Math.sin(t*.09)*.12,camBase.z);cam.lookAt(0,H*.47,0);
 for(const r of rays)r.material.opacity=.05+.06*(.5+.5*Math.sin(t*r.userData.sp+r.userData.ph));
 for(let i=0;i<NB;i++){const b=bd[i];b.y+=b.sp*dt*(1+b.y*.05);if(b.y>H-.3)b.y=0;const wob=Math.sin(t*3+b.ph)*.06*b.y*.2;
  bp[i*3]=stone.x+wob+(b.ph-3)*.02*b.y;bp[i*3+1]=sandH(stone.x,stone.z)+.15+b.y;bp[i*3+2]=stone.z+Math.cos(t*2.5+b.ph)*.05}
 bub.attributes.position.needsUpdate=true;
 for(let i=0;i<ND;i++){dp[i*3+1]+=Math.sin(t*.4+i)*.002;dp[i*3]+=Math.cos(t*.3+i*.7)*.0015}dust.attributes.position.needsUpdate=true;
 if(ringM.visible&&sel){ringM.position.set(sel.position.x,sel.position.y+.08,sel.position.z);ringM.material.opacity=.6+.35*Math.sin(t*5)}
 for(let i=flakes.length-1;i>=0;i--){const m=flakes[i],u=m.userData;const floor=sandH(m.position.x,m.position.z)+.05;
  if(m.position.y>floor){m.position.y-=u.vy*dt*(m.position.y>H-1?.4:1);m.position.x+=Math.sin(t*2+u.ph)*.004;m.rotation.x+=dt*1.5;m.rotation.y+=dt}
  else{u.life=(u.life||0)+dt;if(u.life>3&&!u.rot){u.rot=1;m.material=rotMat}if(u.life>40){S.remove(m);flakes.splice(i,1);foulWater(.012)}}}
 leader.tt-=dt;if(leader.tt<=0||leader.pos.distanceTo(leader.tgt)<.5){leader.tgt.set((Math.random()*2-1)*Math.max(1,VIS.x-1.2),Math.max(2.5,VIS.lo+.3)+Math.random()*Math.max(.5,Math.min(7,VIS.hi)-Math.max(2.5,VIS.lo+.3)),(Math.random()-.5)*2);leader.tt=5+Math.random()*4}
 tmp.subVectors(leader.tgt,leader.pos).setLength(Math.min(1.1*dt,leader.pos.distanceTo(leader.tgt)));leader.pos.add(tmp);
 for(const f of fishList){f.tt-=dt;let goal=null;f.hunger=Math.max(0,f.hunger-dt*.15);
  if(flakes.length&&f.hunger<90){let b2=1e9;for(const m of flakes){const d=m.position.distanceToSquared(f.pos);if(d<b2&&d<36){b2=d;goal=m}}}
  if(goal){des.subVectors(goal.position,f.pos);if(des.length()<f.L*.45+.05){S.remove(goal);flakes.splice(flakes.indexOf(goal),1);f.hunger=Math.min(100,f.hunger+12);f.happy=Math.min(100,f.happy+3);if(f.rec){f.rec.fb=(f.rec.fb||0)+6;applyGrowth(f)}SND.eat();
    if(!f.school){eatCount++;if(eatCount%3===1){ST.coins+=5;save();updateHud();SND.coin();toast('+5 🪙  '+f.name+' loved that snack!')}}}}
  else if(f.school){des.copy(leader.pos).add(f.off).sub(f.pos)}
  else{if(f.tt<=0||f.pos.distanceTo(f.tgt)<.6)newTarget(f);des.subVectors(f.tgt,f.pos)}
  const sp=(goal?1.9:1)*f.speed;const dl=des.length();if(dl>.001)des.multiplyScalar(sp/dl*Math.min(1,dl/.8+.25));
  f.vel.lerp(des,clamp(dt*(goal?2.5:1.1),0,1));
  for(const o of fishList)if(o!==f){tmp.subVectors(f.pos,o.pos);const d=tmp.length(),r=(f.L+o.L)*.45;if(d<r&&d>.001)f.vel.addScaledVector(tmp,(r-d)/d*2*dt*10)}
  f.pos.addScaledVector(f.vel,dt);f.pos.x=clamp(f.pos.x,-VIS.x-.4,VIS.x+.4);f.pos.z=clamp(f.pos.z,-2.2,2.4);
  if(f.mode==='crab'||f.mode==='star'){f.vel.y=0;f.pos.y=sandH(f.pos.x,f.pos.z)+(f.mode==='star'?.04:.02)}else f.pos.y=clamp(f.pos.y,sandH(f.pos.x,f.pos.z)+(f.mode==='octo'?.1:.5),Math.max(VIS.hi+.3,2.5));
  f.grp.position.copy(f.pos);if(f.mixer)f.mixer.update(dt*(f.mode==='jelly'?.8:.6+f.vel.length()*.6));const hv=Math.hypot(f.vel.x,f.vel.z);
  if(f.mode==='jelly'){f.grp.rotation.y+=dt*.1;continue}
  if(f.anim){f.anim(U.t.value,f);f.grp.rotation.set(0,0,0);continue}
  if(hv>.02){const yaw=Math.atan2(-f.vel.z,f.vel.x);let d=yaw-f.grp.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));f.grp.rotation.y+=d*clamp(dt*4,0,1)}
  f.grp.rotation.z=lerp(f.grp.rotation.z,clamp(Math.atan2(f.vel.y,hv+.001),-.5,.5)*(f.mode==='upright'?.25:f.mode==='ray'?.6:1),clamp(dt*3,0,1));
  f.fu.uSp.value=lerp(f.fu.uSp.value,(f.school?14:7)+f.vel.length()*5,dt*2)}
 gameTick(dt,t);
 growT+=dt;if(growT>2){growT=0;for(const f of fishList)applyGrowth(f);if(infoF&&infoT>0&&!sellArm)showInfoQuiet(infoF)}
 if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}
 if(infoT>0){infoT-=dt;if(infoT<=0)$('info').style.display='none'}
 if(panel.classList.contains('open')){RSKIP=(RSKIP+1)%6;if(RSKIP)return}R.render(S,cam)}
// ================= GAMEPLAY: XP, coins, breed, clean, collection, gift, tasks =================
function xpNeed(){return Math.round(40*Math.pow(ST.lv,1.45))}
function addXp(n){ST.xp+=n;let up=false;while(ST.xp>=xpNeed()){ST.xp-=xpNeed();ST.lv++;ST.pearls+=2;up=true}if(up){const nu=Object.keys(LVREQ).filter(k=>LVREQ[k]===ST.lv).map(k=>SPECIES[k].name);setTimeout(()=>{toast('Level up! You are now level '+ST.lv+' 🎉 +2 pearls · Tank space +5 🐠');SND.buy()},300);if(nu.length)setTimeout(()=>toast('New fish in the shop: '+nu.join(', ')+' 🐟'),3200)}save();updateHud()}
function discover(k){if(!ST.col.includes(k)){ST.col.push(k);ST.pearls+=1;setTimeout(()=>toast('New species in your collection! +1 pearl 📖'),1200)}}
// --- coin drops from adult fish ---
const coinTex=ctex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(w*.38,h*.35,2,w/2,h/2,w/2);gr.addColorStop(0,'#fff6c2');gr.addColorStop(.5,'#f6b511');gr.addColorStop(1,'#a86a00');g.fillStyle=gr;g.beginPath();g.arc(w/2,h/2,w/2-2,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.beginPath();g.arc(w/2,h/2,w/2-9,0,TAU);g.stroke()});
const coinMat=new THREE.SpriteMaterial({map:coinTex,depthWrite:false});const drops=[];
function spawnCoin(f){const v=Math.max(1,Math.round(FS[f.kind].base*.015*(.7+f.stars*.15)));const sp=new THREE.Sprite(coinMat);sp.scale.setScalar(.42);sp.position.copy(f.pos);sp.userData={v,age:0};S.add(sp);drops.push(sp)}
function collectCoin(sp,manual){ST.coins+=sp.userData.v;S.remove(sp);drops.splice(drops.indexOf(sp),1);if(manual){SND.coin();addXp(1)}save();updateHud()}
function gameTick(dt,t){
 for(const f of fishList){if(!f.rec||growP(f.rec)<1)continue;f.cd=(f.cd===undefined?20+Math.random()*40:f.cd)-dt;if(f.cd<=0){f.cd=45+Math.random()*45;if(f.hunger>25)spawnCoin(f)}}
 for(let i=drops.length-1;i>=0;i--){const sp=drops[i];sp.userData.age+=dt;sp.position.y+=dt*.35;sp.position.x+=Math.sin(t*2+i)*.003;sp.material.rotation=Math.sin(t*3+i)*.2;if(sp.position.y>H-.5||sp.userData.age>25)collectCoin(sp,false)}
 for(let i=eggs.length-1;i>=0;i--){const e=eggs[i],left=e.userData.rec.t-Date.now();e.rotation.z=Math.sin(t*6+i)*(left<15000?.25:.06);if(left<=0)hatch(e)}
 cleanTick(dt)}
// --- eggs / breeding ---
let eggs=[];const eggMat=new THREE.MeshPhysicalMaterial({color:'#fff3d6',roughness:.3,clearcoat:.6,emissive:'#3a2a10',emissiveIntensity:.2});
function makeEgg(rec){const m=new THREE.Mesh(new THREE.SphereGeometry(.22,20,14),eggMat);m.scale.set(1,1.25,1);m.position.set(rec.x,sandH(rec.x,rec.z)+.25,rec.z);m.userData.rec=rec;m.castShadow=true;S.add(m);eggs.push(m);return m}
function hatch(e){const tk=ST.tanks[ST.cur],rec=e.userData.rec;tk.eggs.splice(tk.eggs.indexOf(rec),1);S.remove(e);eggs.splice(eggs.indexOf(e),1);
 const fr={k:rec.k,n:NAMES[(Math.random()*NAMES.length)|0],b:Date.now(),fb:0,st:rec.st,p:PERS[(Math.random()*5)|0],sc:.9+Math.random()*.25};tk.fish.push(fr);
 const f=makeFish(fr.k,FS[fr.k].pack?1:fr.sc,fr.n,fr);f.pos.set(rec.x,sandH(rec.x,rec.z)+.6,rec.z);if(FS[fr.k].pack){f.school=true;f.speed=1.3;f.off=new THREE.Vector3((Math.random()-.5)*2,(Math.random()-.5),(Math.random()-.5))}
 save();SND.splash();addXp(8);toast('An egg hatched! Say hi to '+fr.n+' 🐣')}
function adultsOf(k){return fishList.filter(f=>f.kind===k&&f.rec&&growP(f.rec)>=1)}
function openBreed(){mode='breed';setDock();const tk=ST.tanks[ST.cur];
 const rows=FSHOP.filter(x=>WATER[x.k]===(TANKS[ST.cur].water||'fresh')).map(x=>{const a=adultsOf(x.k).length,cost=Math.round(x.price*.4),ok=a>=2;return `<div class="brow ${ok?'':'dim'}"><img src="${thumbs['f_'+x.k]}"><div class="bt"><b>${SPECIES[x.k].name}</b><span>${a} adult${a===1?'':'s'}${ok?'':' · needs 2 adults'}</span></div><div class="pr ${ok&&ST.coins<cost?'no':''}" ${ok?`data-breed="${x.k}"`:''}>🥚 <i class="ico coin"></i>${fmt(cost)}</div></div>`}).join('');
 const eg=tk.eggs.map((e,i)=>`<div class="brow"><div class="eggi">🥚</div><div class="bt"><b>${SPECIES[e.k].name} egg</b><span>hatches in ${Math.max(0,Math.ceil((e.t-Date.now())/1000))}s</span></div><div class="pr ${ST.pearls<1?'no':''}" data-hatch="${i}">Hatch now · 1 <i class="ico pearl"></i></div><div class="pr adp" data-hatchad="${i}">▶ Free</div></div>`).join('');
 panel.innerHTML=`<div class="ptabs"><span class="on">🥚 Breeding</span><span class="x" data-close>✕</span></div>${eg?'<div class="sub">Incubating</div>'+eg:''}<div class="sub">Pairs</div>${rows}<div class="hint">Two adults of the same species lay an egg. Babies can inherit better stars from their parents.</div>`;panel.classList.add('open')}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-breed],[data-hatch],[data-hatchad],[data-claim],[data-gift],[data-freead]');if(!b)return;const tk=ST.tanks[ST.cur];
 if(b.dataset.breed){const k=b.dataset.breed,x=FS[k];if(fishCount()+(x.pack?.5:1)+tk.eggs.length>capOf()){toast('Your tank is full! 🐠');SND.err();return}if(!spend(Math.round(x.price*.4)))return;
  const ps=adultsOf(k).sort((a,b)=>b.stars-a.stars);const st=Math.min(5,ps[0].stars+(Math.random()<.35?1:0));const rec={k,st,t:Date.now()+90000,x:(Math.random()-.5)*6,z:.6+Math.random()*.8};tk.eggs.push(rec);makeEgg(rec);addXp(10);task('breed');save();SND.thud();toast('An egg was laid! It hatches in 90 seconds 🥚');openBreed()}
 else if(b.dataset.hatchad!==undefined){const rec=tk.eggs[+b.dataset.hatchad];showRewarded(()=>{const e=eggs.find(m=>m.userData.rec===rec);if(e){hatch(e);toast('🎬 Your egg hatched! 🐣')}updateHud();openBreed()})}
 else if(b.dataset.freead!==undefined){if(freeLeft()<1){toast('Come back tomorrow for more free gifts');SND.err();return}showRewarded(()=>{ST.fa={d:today(),n:(ST.fa&&ST.fa.d===today()?ST.fa.n:0)+1};ST.coins+=120;ST.pearls+=1;save();updateHud();SND.buy();toast('🎬 +120 coins +1 pearl');if(mode==='feed')openShop()})}
 else if(b.dataset.hatch!==undefined){if(ST.pearls<1){toast('Not enough pearls');SND.err();return}ST.pearls--;const rec=tk.eggs[+b.dataset.hatch];const e=eggs.find(m=>m.userData.rec===rec);if(e)hatch(e);updateHud();openBreed()}
 else if(b.dataset.claim){claimTask(b.dataset.claim)}else if(b.dataset.gift!==undefined){claimGift()}});
// --- cleaning the glass ---
const dirtC=document.createElement('canvas');dirtC.width=512;dirtC.height=288;const dctx=dirtC.getContext('2d');const dirtTex=new THREE.CanvasTexture(dirtC);dirtTex.encoding=THREE.sRGBEncoding;
const glass=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:dirtTex,transparent:true,depthWrite:false,fog:false}));glass.renderOrder=10;S.add(glass);
let cleaning=false,cleanChk=0,lastDirt=-1;setTimeout(()=>fitGlass(),0);
const rotMat=new THREE.MeshStandardMaterial({color:'#5a4a2a',roughness:.9});
let dirtWarnT=0,fullWarnT=0;
function foulWater(a){const tk=ST.tanks[ST.cur];const was=tk.dirt||0;tk.dirt=clamp(was+a,0,1);save();paintDirt(dirtLevel());
 if(tk.dirt>=.3&&(was<.3||Date.now()-dirtWarnT>90000)){dirtWarnT=Date.now();toast('The water is getting dirty! Tap 🧽 Clean');const b=document.querySelector('#dock [data-m=clean]');if(b){b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),8000)}}}
function updateMurk(lv){const m=$('murk');if(m)m.style.opacity=Math.min(.55,lv*.6).toFixed(3)}
function dirtLevel(){const tk=ST.tanks[ST.cur];return clamp(tk.dirt||0,0,1)}
function paintDirt(lv){updateMurk(lv);dctx.clearRect(0,0,512,288);if(lv<.04){dirtTex.needsUpdate=true;return}const r=seeded(77);
 for(let i=0;i<900*lv;i++){const x=r()*512,y=Math.pow(r(),.6)*288,rad=6+r()*22;const gr=dctx.createRadialGradient(x,y,0,x,y,rad);const a=(.18+r()*.25)*Math.min(1,lv*1.6);gr.addColorStop(0,`rgba(70,120,40,${a})`);gr.addColorStop(1,'rgba(70,120,40,0)');dctx.fillStyle=gr;dctx.fillRect(x-rad,y-rad,rad*2,rad*2)}
 dirtTex.needsUpdate=true;lastDirt=lv}
function fitGlass(){const d=cam.position.z-2.95,h=2*d*Math.tan(cam.fov*PI/360);glass.position.set(0,H*.47,2.95);glass.scale.set(h*cam.aspect*1.1,h*1.1,1)}
function startClean(){const lv=dirtLevel();if(lv<.08){toast('The glass is already sparkling clean ✨');mode='feed';setDock();return}mode='clean';setDock();cleaning=true;paintDirt(lv);toast('Swipe across the glass to clean it 🧽')}
window.RK_scrub=e=>scrub(e);function scrub(e){const u=e.clientX/innerWidth,v=e.clientY/innerHeight;const sx=(u-.5)/1.1+.5,sy=(v-.5)/1.1+.5;dctx.save();dctx.globalCompositeOperation='destination-out';const gr=dctx.createRadialGradient(sx*512,sy*288,0,sx*512,sy*288,34);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');dctx.fillStyle=gr;dctx.fillRect(sx*512-34,sy*288-34,68,68);dctx.restore();dirtTex.needsUpdate=true;if(Math.random()<.25)SND.eat()}
function cleanTick(dt){if(!cleaning){cleanChk+=dt;if(cleanChk>30){cleanChk=0;const lv=dirtLevel();if(Math.abs(lv-lastDirt)>.05)paintDirt(lv)}return}
 cleanChk+=dt;if(cleanChk<.5)return;cleanChk=0;const d=dctx.getImageData(0,0,512,288).data;let s=0;for(let i=3;i<d.length;i+=64)s+=d[i];if(s/(d.length/64)<4){cleaning=false;ST.tanks[ST.cur].dirt=0;for(let i=flakes.length-1;i>=0;i--)if(flakes[i].userData.rot){S.remove(flakes[i]);flakes.splice(i,1)}paintDirt(0);ST.coins+=25;addXp(10);task('clean');save();updateHud();SND.buy();toast('Sparkling clean! +25 🪙 Your fish are happier ✨');mode='feed';setDock()}}
// --- collection book ---
function openCol(){mode='col';setDock();panel.innerHTML=`<div class="ptabs"><span class="on">📖 Collection</span><span class="cap">${ST.col.length}/${FSHOP.length} species</span><span class="x" data-close>✕</span></div><div class="grid">`+FSHOP.map(x=>{const sp=SPECIES[x.k],got=ST.col.includes(x.k);
 return `<div class="card ${got?'':'unk'}"><img src="${thumbs['f_'+x.k]}"><div class="nm">${got?sp.name:'???'}</div><div class="meta"><span class="rar r-${sp.rar}">${sp.rar}</span></div><div class="fact">${got?FACTS[x.k]:'Buy or breed this fish to discover it.'}</div>${got?'<div class="mast">'+mastTxt(x.k)+'</div>':''}</div>`}).join('')+'</div><div class="hint">Every new species you discover gives you a pearl.</div>';panel.insertAdjacentHTML('beforeend','<div class="hint" style="font-size:11px;opacity:.65">3D models (CC BY 4.0, via Sketchfab): Koi Fish by 7PLUS · Betta Splendens, Guppy Fish, Tetra Neon by BlueMesh · Guppy by NestaEric · Blue Powder Tang by Major · Seahorse, Cownose Ray, Eagle Stingray by kenchoo · Moon Jellyfish, Crystal Jellyfish by n-. Game © Hozan Çelepkolu.</div>');panel.classList.add('open')}
const FACTS={molly:'Black mollies can live in fresh and slightly salty water.',platy:'Platies give birth to live babies instead of laying eggs.',danio:'Zebra danios are fast, tough little fish that love to swim in groups.',gourami:'Gouramis can breathe air from the surface with a special organ.',discus:'Discus parents feed their babies with a special skin secretion.',damsel:'Blue damsels are tiny but bravely defend their own patch of reef.',gramma:'Royal grammas often swim upside down under rocky ledges.',butterfly:'The dark spot near a butterflyfish tail looks like an eye to confuse predators.',mandarin:'Mandarinfish are among the most colourful fish in the sea.',koi:'Koi can live for more than 50 years and recognise the person who feeds them.',betta:'Betta males build bubble nests at the water surface to protect their eggs.',guppy:'Fancy guppies come in hundreds of colour varieties bred by hobbyists.',wguppy:'Wild guppies are much plainer than fancy ones so predators notice them less.',powder:'Powder blue tangs graze on algae all day and help keep reefs clean.',seahorse:'Seahorse fathers carry the eggs in a pouch until the babies hatch.',moonjelly:'Moon jellyfish have no brain, heart or bones and are about 95% water.',crystal:'Crystal jellies glow green, and their glowing protein is used in medical research.',cownose:'Cownose rays travel in big groups and flap their fins like wings.',eagle:'Spotted eagle rays can leap right out of the water.',gold:'Goldfish can recognise their owners and live for over 10 years.',neon:'Neon tetras glow so they can find each other in dark rivers.',angel:'Angelfish come from the Amazon and pair up for life.',clown:'Clownfish live safely inside stinging sea anemones.',yellow:'Yellow tangs graze on algae and keep reefs clean.',tang:'Blue tangs can change their colour to a paler shade when stressed.'};
Object.assign(FACTS,{crab:'Crabs walk sideways because their legs bend best to the side.',octopus:'An octopus has three hearts and blue blood.'});
Object.assign(FACTS,{ryukin:'Ryukins have a tall hump behind the head and a flowing double tail.',moor:'Black moors have big bulging telescope eyes.',oranda:'The red cap on an oranda\'s head is called a wen and keeps growing for years.',tigerbarb:'Tiger barbs are playful and love to chase each other in groups.',rainbow:'Boeseman rainbowfish get brighter colours as they grow up.',swordtail:'Only male swordtails grow the long sword on their tail.',oscar:'Oscars are smart fish that can recognise the person who feeds them.',ram:'Blue rams are tiny cichlids that guard their eggs together as a pair.',flameangel:'Flame angelfish glow bright red-orange with dark blue fin edges.',regal:'Regal angelfish have bright stripes edged with thin blue lines.',firegoby:'Firefish gobies flick their tall front fin to talk to each other.'});
// --- daily gift & tasks ---
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
const TASKS=[['feed','Feed your fish 5 times',5],['decor','Buy a decoration',1],['sell','Sell a fish',1],['clean','Clean the glass',1],['breed','Breed a pair',1]];
function ensureTasks(){if(!ST.tasks||ST.tasks.d!==today()){const pick=[TASKS[0]].concat(TASKS.slice(1).sort(()=>Math.random()-.5).slice(0,2));ST.tasks={d:today(),l:pick.map(t=>({id:t[0],txt:t[1],g:t[2],p:0,c:0}))};save()}}
function task(id){ensureTasks();const t=ST.tasks.l.find(x=>x.id===id);if(t&&t.p<t.g){t.p++;if(t.p>=t.g)setTimeout(()=>toast('Task complete! Claim your reward 📋'),900);save();badges()}}
function claimTask(id){const t=ST.tasks.l.find(x=>x.id===id);if(!t||t.p<t.g||t.c)return;t.c=1;ST.coins+=100;addXp(10);SND.buy();save();updateHud();badges();openTasks()}
function openTasks(){ensureTasks();const g=ST.gift!==today();panel.innerHTML=`<div class="ptabs"><span class="on">📋 Daily</span><span class="x" data-close>✕</span></div>
 <div class="brow gift"><div class="eggi">🎁</div><div class="bt"><b>Daily gift</b><span>${g?'Ready to open!':'Come back tomorrow for another gift'}</span></div>${g?'<div class="pr" data-gift>Open · +150 <i class="ico coin"></i> +1 <i class="ico pearl"></i></div>':'<div class="pr lock">✓ Opened</div>'}</div><div class="sub">Today's tasks</div>`+
 ST.tasks.l.map(t=>`<div class="brow"><div class="eggi">${t.c?'✅':'📌'}</div><div class="bt"><b>${t.txt}</b><span>${Math.min(t.p,t.g)}/${t.g}</span><div class="bar"><i style="width:${Math.min(100,t.p/t.g*100)}%;background:#46e08a"></i></div></div>${t.c?'<div class="pr lock">Claimed</div>':t.p>=t.g?`<div class="pr" data-claim="${t.id}">Claim +100 <i class="ico coin"></i></div>`:'<div class="pr lock">+100 <i class="ico coin"></i></div>'}</div>`).join('')+'<div class="hint">New tasks every day.</div>';panel.classList.add('open')}
function claimGift(){if(ST.gift===today())return;ST.gift=today();ST.coins+=150;ST.pearls+=1;SND.buy();save();updateHud();badges();openTasks()}
function badges(){ensureTasks();const n=(ST.gift!==today()?1:0)+ST.tasks.l.filter(t=>t.p>=t.g&&!t.c).length;const d=$('taskDot');d.textContent=n;d.style.display=n?'block':'none'}
$('taskBtn').onclick=()=>{SND.tap();deselect();openTasks()};
// --- cute local notifications (native only) ---
const NOTI=(()=>{const LN=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;const tr=/^tr/i.test(navigator.language||'');
 const M=tr?[['Balıkların acıktı 🐟','Bir tutam yem atar mısın? Seni özlediler!'],['Günlük hediyen hazır 🎁','Bugünün hediyesini ve görevlerini kaçırma.'],['Akvaryumun seni bekliyor 🐠','Yavru balıklar büyüdü, gel bir bak!'],['Camda biraz yosun var 🧽','Akvaryumu temizle, balıkların mutlu olsun.']]
  :[['Your fish are hungry 🐟','Drop in a pinch of food — they miss you!'],['Your daily gift is ready 🎁','Open today\'s gift and finish your tasks.'],['Your tank misses you 🐠','The little ones have grown — come and see!'],['A little algae on the glass 🧽','Give your tank a quick clean to keep your fish happy.']];
 function plan(){if(!LN||!ST||!ST.notiOk)return;const ids=[301,302,303,304];LN.cancel({notifications:ids.map(id=>({id}))}).catch(()=>{}).then(()=>{const now=Date.now(),list=[];
  const at=(d,h)=>{const x=new Date(now);x.setDate(x.getDate()+d);x.setHours(h,0,0,0);return x};
  list.push({id:301,title:M[0][0],body:M[0][1],schedule:{at:new Date(now+5*3600e3)}});
  list.push({id:302,title:M[1][0],body:M[1][1],schedule:{at:at(1,18)}});
  list.push({id:303,title:M[2][0],body:M[2][1],schedule:{at:at(2,18)}});
  list.push({id:304,title:M[3][0],body:M[3][1],schedule:{at:at(4,18)}});
  return LN.schedule({notifications:list})}).catch(()=>{})}
 function ask(){if(!LN||!ST||ST.notiAsked)return;ST.notiAsked=1;save();LN.requestPermissions().then(r=>{ST.notiOk=r&&r.display==='granted'?1:0;save();plan()}).catch(()=>{})}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')plan()});
 return{ask,plan}})();
// --- offline earnings ---
setInterval(()=>{ST.seen=Date.now();save()},60000);document.addEventListener('visibilitychange',()=>{if(document.hidden){ST.seen=Date.now();save()}else{offline();paintDirt(dirtLevel())}});
function bubbleTex(col){return ctex(128,128,(g,w,h)=>{g.fillStyle='rgba(255,255,255,.95)';g.strokeStyle=col;g.lineWidth=8;g.beginPath();g.arc(64,56,44,0,TAU);g.fill();g.stroke();
 g.beginPath();g.arc(34,108,9,0,TAU);g.fill();g.stroke();g.beginPath();g.arc(20,122,5,0,TAU);g.fill();g.font='52px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('🍤',64,58)})}
let BUBM=null;function hungerBubbles(dt){if(!BUBM)BUBM={y:new THREE.SpriteMaterial({map:bubbleTex('#ffb020'),depthTest:false,transparent:true}),r:new THREE.SpriteMaterial({map:bubbleTex('#ff3b3b'),depthTest:false,transparent:true})};
 const t=U.t.value;for(const f of fishList){const need=f.hunger<35;if(need&&!f.hb){f.hb=new THREE.Sprite(BUBM.y);f.hb.renderOrder=20;S.add(f.hb)}
  if(!f.hb)continue;if(!need||!f.grp.parent){S.remove(f.hb);f.hb=null;continue}
  f.hb.material=f.hunger<15?BUBM.r:BUBM.y;const s=.75+Math.min(.4,(f.L||1)*.15);f.hb.scale.setScalar(s);f.hb.position.set(f.pos.x+.3,f.pos.y+.45+(f.L||1)*.3,f.pos.z);f.hb.visible=f.hunger>=6||Math.sin(t*10)>-.2}}
// --- hourly treasure chest (pick a bubble)
const CHEST_CD=3600e3;function chestReady(){return Date.now()>=(ST.chestT||0)}
let chestSp=null;function chestGlow(dt){const c=decorObjs.find(o=>o.userData.inst&&o.userData.inst.t==='chest');if(!c||!chestReady()){if(chestSp)chestSp.visible=false;return}
 if(!chestSp){chestSp=new THREE.Sprite(new THREE.SpriteMaterial({map:ctex(128,128,(g)=>{const r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(255,240,170,1)');r.addColorStop(.35,'rgba(255,210,80,.55)');r.addColorStop(1,'rgba(255,200,60,0)');g.fillStyle=r;g.fillRect(0,0,128,128);g.font='54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('✨',64,64)}),depthTest:false,transparent:true}));chestSp.renderOrder=19;S.add(chestSp)}
 chestSp.visible=true;const t=U.t.value;c.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c);chestSp.position.set((b.min.x+b.max.x)/2,b.max.y+.45+Math.sin(t*2.4)*.12,(b.min.z+b.max.z)/2);chestSp.scale.setScalar(1.1+Math.sin(t*3)*.12)}
function chestRewards(){const lv=ST.lv||1,c=Math.round((60+lv*30)*(1+Math.random()*1.6));const pool=[{t:'coin',v:c,txt:'+'+fmt(c)+' 🪙'},{t:'pearl',v:1+(Math.random()<.35?1:0)},{t:'food',txt:'Super Food 🍤⚡'},{t:'coin',v:Math.round(c*1.8),txt:'+'+fmt(Math.round(c*1.8))+' 🪙'}];
 for(const r of pool)if(r.t==='pearl')r.txt='+'+r.v+' 🫧 pearl'+(r.v>1?'s':'');return pool.sort(()=>Math.random()-.5).slice(0,3)}
function giveChest(r){if(r.t==='coin')ST.coins+=r.v;else if(r.t==='pearl')ST.pearls+=r.v;else{for(const id in ST.tanks)for(const rec of ST.tanks[id].fish)if(growP(rec)<1)rec.fb=(rec.fb||0)+FS[rec.k].grow*.3}save();updateHud();SND.buy()}
function openChest(){const p=$('chestPop');SND.tap();
 if(!chestReady()){const m=Math.ceil(((ST.chestT||0)-Date.now())/60000);$('chestTitle').textContent='Treasure Chest';$('chestSub').textContent='Next treasure in '+m+' min';$('chestBubs').innerHTML='';$('chestAd').style.display='';p.classList.add('on');return}
 const rw=chestRewards();$('chestTitle').textContent='Treasure Chest!';$('chestSub').textContent='Pick a bubble';$('chestAd').style.display='none';
 $('chestBubs').innerHTML=rw.map((r,i)=>`<button class="cb" data-i="${i}">?</button>`).join('');p.classList.add('on');
 $('chestBubs').onclick=e=>{const b=e.target.closest('.cb');if(!b||$('chestBubs').dataset.done==='1')return;$('chestBubs').dataset.done='1';const i=+b.dataset.i;
  [...$('chestBubs').children].forEach((el,j)=>{el.classList.add(j===i?'win':'miss');el.textContent=rw[j].txt});ST.chestT=Date.now()+CHEST_CD;giveChest(rw[i]);
  if(rw[i].t==='food')toast('Super Food! Babies grew 30% 🐟⚡');setTimeout(()=>{p.classList.remove('on');$('chestBubs').dataset.done=''},1800)}}
let AWAY_EARN=0;let RSKIP=0;function offline(){const away=(Date.now()-(ST.seen||Date.now()))/1000;ST.seen=Date.now();if(away>12*3600){for(const id in ST.tanks){const tk=ST.tanks[id];tk.dirt=clamp((tk.dirt||0)+(away-12*3600)/(36*3600),0,1)}save();try{paintDirt(dirtLevel())}catch(e){}}if(away<120)return;let rate=0;
 for(const id in ST.tanks)for(const r of ST.tanks[id].fish){if(growP(r)>=1)rate+=FS[r.k].base*.015*(.7+r.st*.15)/67.5}
 const earn=Math.round(rate*Math.min(away,8*3600)*.35);if(earn<1)return;ST.coins+=earn;save();updateHud();
 $('awayTxt').textContent='+'+fmt(earn);AWAY_EARN=earn;$('away2x').style.display='';$('away').classList.add('on')}
$('awayOk').onclick=()=>{$('away').classList.remove('on');SND.coin()};
$('chestX').onclick=()=>{$('chestPop').classList.remove('on')};$('chestAd').onclick=()=>{showRewarded(()=>{ST.chestT=0;save();$('chestPop').classList.remove('on');setTimeout(openChest,300)})};
$('away2x').onclick=()=>{const e=AWAY_EARN;showRewarded(()=>{ST.coins+=e;AWAY_EARN=0;save();updateHud();$('awayTxt').textContent='+'+fmt(e*2);$('away2x').style.display='none';SND.buy();toast('🎬 Doubled! +'+fmt(e)+' coins');setTimeout(()=>$('away').classList.remove('on'),900)})};
setInterval(()=>{ST.seen=Date.now();save()},15000);document.addEventListener('visibilitychange',()=>{ST.seen=Date.now();save()});
function checkWelcome(){const empty=ST.tanks[ST.cur].fish.length===0;$('welcome').classList.toggle('on',empty);document.querySelector('#dock [data-m=shop]').classList.toggle('pulse',empty)}
function hideWelcome(){$('welcome').classList.remove('on');document.querySelector('#dock [data-m=shop]').classList.remove('pulse')}
$('wBtn').onclick=()=>{SND.tap();hideWelcome();openShop()};
// ---- Rewarded ads (AdMob in app, 5s demo on web)
const CAPP=window.Capacitor,AMB=CAPP&&CAPP.isNativePlatform&&CAPP.isNativePlatform()&&CAPP.Plugins&&CAPP.Plugins.AdMob;
const ADU={reward:'ca-app-pub-9944945984155251/1840918328'};
const ADS={ok:false,ready:false,busy:false};
function adPrep(){if(!AMB||!ADS.ok||ADS.ready||ADS.busy)return;ADS.busy=true;AMB.prepareRewardVideoAd({adId:ADU.reward}).then(()=>{ADS.ready=true}).catch(()=>{}).finally(()=>{ADS.busy=false})}
function adInit(){if(!AMB)return;setTimeout(()=>{Promise.resolve(AMB.trackingAuthorizationStatus?AMB.trackingAuthorizationStatus():{status:'authorized'}).then(r=>(r&&r.status==='notDetermined'&&AMB.requestTrackingAuthorization?AMB.requestTrackingAuthorization():0)).catch(()=>{})
 .then(()=>AMB.initialize({maxAdContentRating:'General'})).then(()=>{ADS.ok=true;adPrep()}).catch(()=>{})},2500)}
function showRewarded(onReward){SND.tap();
 if(AMB){if(!ADS.ok||!ADS.ready){adPrep();toast('Video not ready yet, try again in a moment');return}ADS.ready=false;
  AMB.showRewardVideoAd().then(r=>{onReward()}).catch(()=>{}).finally(()=>setTimeout(adPrep,800));return}
 const ov=$('adov');let n=5;$('adT').textContent=n;$('adMsg').textContent='Playing video…';ov.classList.add('on');
 const it=setInterval(()=>{n--;$('adT').textContent=Math.max(n,0);if(n<=0){clearInterval(it);$('adMsg').textContent='Reward earned! 🎉';setTimeout(()=>{ov.classList.remove('on');onReward()},700)}},1000)}
adInit();window.RK_ad=showRewarded;window.RK_ageFlakes=()=>{for(const m of flakes){m.position.y=sandH(m.position.x,m.position.z);m.userData.life=45}return flakes.length};window.RK_dbg={openChest,mastery,freeLeft,growP,VIS,get W(){return typeof W!=="undefined"?W:null}};
window.RK_ready=false;Promise.all([loadModels(),BG_READY,SP_READY]).then(()=>{if(/[?&]test\b/.test(location.search)&&!AMB){ST.coins=Math.max(ST.coins,999999);ST.pearls=Math.max(ST.pearls,999);ST.lv=Math.max(ST.lv||1,20);ST.xp=0;for(const k of ['home'])0;save()}for(const k in wallCache)delete wallCache[k];makeThumbs();buildTank(TANKS[ST.cur]?ST.cur:'home');ensureTasks();badges();offline();last=performance.now()/1000;window.RK_ready=true;NOTI.plan();
(function loop(){requestAnimationFrame(loop);const now=performance.now()/1000;step(Math.min(.05,now-last));last=now})()});
window.RK_FIX=MODEL_FIX;window.RK={testAway:()=>{ST.seen=Date.now()-3*3600e3;offline()},openShop,dropFood,ST,buildTank,openDecor,openTanks,select:i=>select(decorObjs[i]),fishList:()=>fishList,showInfo:i=>showInfo(fishList[i]),
 setTab:(t,c)=>{decTab=t;if(c)decCat=c;renderDecor()},addCoins:n=>{ST.coins+=n;save();updateHud()},clickTank:id=>panel.querySelector('[data-tank="'+id+'"]').click()};
})();
