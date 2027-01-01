/* Park Ustası 3D — Direksiyon Sınavı eğitim oyunu (Hozan Çelepkolu) */
(function(){
'use strict';
const PI=Math.PI,TAU=PI*2;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const adiff=(a,b)=>{let d=(a-b)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const rnd=(()=>{let s=1234567;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}})();
const TOD=(()=>{try{return localStorage.getItem('pu3tod3')||'o'}catch(e){return 'a'}})();
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const SET={body:(b=>['hb','ng','kr','ls','p9'].includes(b)&&LS.get('pu3bodyv5','')?b:(LS.set('pu3bodyv5','1'),LS.set('pu3body','hb'),'hb'))(LS.get('pu3body','hb')),color:(LS.get('pu3colv4','')?LS.get('pu3color','#eceff1'):(LS.set('pu3colv4','1'),LS.set('pu3color','#eceff1'),'#eceff1')),sens:LS.get('pu3sens','n'),voice:LS.get('pu3voice','1'),ctl:LS.get('pu3ctl','wheel'),cam:LS.get('pu3cam','chase'),gfx:'m',gfxs:LS.get('pu3gfxs','o'),snd:LS.get('pu3snd','1'),guide:LS.get('pu3guide','1')};
const lbar=$('lbar'),lmsg=$('lmsg');
const prog=(p,m)=>{lbar.style.width=(p*100|0)+'%';if(m)lmsg.textContent=m};

/* =================== RENDERER =================== */
const canvas=$('gl');
const R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.9;
/* ---- telefonu tanı, grafik seviyesini seç ---- */
// l düşük, m orta, h yüksek. gfxs: kullanıcının seçimi ('o' = otomatik), gfx: o an uygulanan seviye
function gpuSeviye(g,ram,cek,mobil){g=(g||'').toLowerCase();let m,s=null;
 if(/swiftshader|llvmpipe|softpipe|basic render/.test(g))return 'l';
 if(m=g.match(/adreno[^0-9]*(\d{3})/)){const n=+m[1];s=n<540?'l':n<600?'m':n<618?'l':n<650?'m':n<700?'h':n<725?'m':'h';if(n===642||n===643||n===644)s='m'}
 else if(m=g.match(/mali-t(\d+)/))s='l';
 else if(m=g.match(/mali-g(\d+)/)){const n=+m[1];s=n<68?(n===57?'m':'l'):n<77?'m':n<100?'h':n<700?'m':'h'}
 else if(/immortalis/.test(g))s='h';
 else if(m=g.match(/xclipse[^0-9]*(\d+)/))s=+m[1]>=900?'h':'m';
 else if(/powervr|img |videocore|vivante|tegra/.test(g))s=/dxt|d-series|bxm-8-256/.test(g)?'m':'l';
 else if(/apple/.test(g))s='h';
 if(!s)s=mobil?(cek<=4?'l':'m'):'h';
 if(mobil&&ram){if(ram<=3)s='l';else if(ram<=4&&s==='h')s='m'}
 return s}
const GPU=(()=>{try{const g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'')}catch(e){return ''}})();
const OTO0=gpuSeviye(GPU,navigator.deviceMemory||0,navigator.hardwareConcurrency||8,/Android|iPhone|iPad/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches);
let PRK=1;
function otoOku(){let o=null;try{o=JSON.parse(LS.get('pu3oto','null'))}catch(e){}if(o&&o.g===GPU&&/^[lmh]$/.test(o.s)&&o.p>=.6&&o.p<=1){PRK=o.p;return o.s}PRK=1;return OTO0}
function otoYaz(){LS.set('pu3oto',JSON.stringify({g:GPU,s:SET.gfx,p:PRK}))}
if(!/^[olmh]$/.test(SET.gfxs))SET.gfxs='o';SET.gfx=SET.gfxs==='o'?otoOku():SET.gfxs;
// seviye değişince çözünürlük, efektler ve gölge oyunu yeniden açmadan güncellenir
function grafikUygula(){resize();setupPost();resize();const g=SET.gfx!=='l';if(HAVA.gol!==undefined)HAVA.gol=g;if(sun&&!HAVA.on)sun.castShadow=g}
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(52,16/9,.25,1400);let SKYM=null;
const mcam=new THREE.PerspectiveCamera(60,3,.3,1400);
const mkMRT=()=>{const t=(R.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget)?new THREE.WebGLMultisampleRenderTarget(512,200,{stencilBuffer:true}):new THREE.WebGLRenderTarget(512,200,{stencilBuffer:true});t.texture.encoding=THREE.sRGBEncoding;t.texture.wrapS=THREE.RepeatWrapping;t.texture.repeat.x=-1;t.texture.offset.x=1;t.texture.generateMipmaps=false;t.texture.minFilter=THREE.LinearFilter;return t};const mRT=mkMRT(),MRTS={};
let mQuad;const mScene=new THREE.Scene(),oCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);mScene.add(mQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:mRT.texture,toneMapped:false,depthTest:false})));
function pr(){return PRK*Math.min(window.devicePixelRatio||1,SET.gfx==='h'?(matchMedia('(pointer:coarse)').matches?1.35:2):SET.gfx==='m'?1.25:1)}
let COMP=null,BLOOM=null,SSAO=null;const COARSE=matchMedia('(pointer:coarse)').matches;
const FinalShader={uniforms:{tDiffuse:{value:null},vig:{value:.26},hiz:{value:0},gol:{value:new THREE.Vector3(1,1,1)},sat:{value:1.16},con:{value:1.07},warm:{value:TOD==='a'?new THREE.Vector3(1.07,.99,.9):TOD==='w'?new THREE.Vector3(.98,1,1.03):new THREE.Vector3(1.02,1.0,.97)}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse;uniform float vig,sat,con,hiz;uniform vec3 warm,gol;varying vec2 vUv;vec3 toS(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}void main(){vec3 hc=texture2D(tDiffuse,vUv).rgb;if(hiz>.002){vec2 hv=vUv-vec2(.5,.52);float hk=hiz*smoothstep(.16,.62,length(hv*vec2(1.25,1.)));for(int i=1;i<7;i++)hc+=texture2D(tDiffuse,vUv-hv*hk*float(i)*.55).rgb;hc/=7.;}vec3 c=toS(clamp(hc,0.,1.))*warm;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c*=mix(gol,vec3(1.),smoothstep(0.,.6,l));c=(c-.5)*con+.5;vec2 d=vUv-.5;c*=1.-vig*dot(d,d)*1.8;gl_FragColor=vec4(clamp(c,0.,1.),1.);}'};
function setupPost(){if(COMP)try{for(const t of [COMP.renderTarget1,COMP.renderTarget2])t&&t.dispose();if(BLOOM&&BLOOM.dispose)BLOOM.dispose()}catch(e){}COMP=null;BLOOM=null;SSAO=null;if(SET.gfx==='l'||!THREE.EffectComposer)return;const w=innerWidth,h=innerHeight,p=R.getPixelRatio();
 let rt=null;if(R.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget){rt=new THREE.WebGLMultisampleRenderTarget(Math.round(w*p),Math.round(h*p),{format:THREE.RGBAFormat,type:THREE.HalfFloatType,stencilBuffer:true});rt.samples=SET.gfx==='h'?4:2}
 COMP=new THREE.EffectComposer(R,rt||undefined);
 COMP.addPass(new THREE.RenderPass(scene,cam));
 if(SET.gfx==='h'){BLOOM=new THREE.UnrealBloomPass(new THREE.Vector2(w,h),.32,.45,.9);COMP.addPass(BLOOM)}
 COMP.addPass(FPASS=new THREE.ShaderPass(FinalShader));
 if(!rt){const fx=new THREE.ShaderPass(THREE.FXAAShader);fx.uniforms.resolution.value.set(1/(w*p),1/(h*p));COMP.addPass(fx)}}
function resize(){const w=innerWidth,h=innerHeight;R.setPixelRatio(pr());R.setSize(w,h,false);if(COMP){COMP.setPixelRatio(R.getPixelRatio());COMP.setSize(w,h)}cam.aspect=w/h;cam.fov=w/h<1.2?68:52;cam.updateProjectionMatrix();
 $('rot').classList.toggle('on',h>w*1.05&&!rotDismissed&&('ontouchstart' in window)&&state.mode!=='menu')}
let rotDismissed=false;
addEventListener('resize',resize);

/* =================== TEXTURES =================== */
const ANI=R.capabilities.getMaxAnisotropy();
function ctex(w,h,draw,rx,ry,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=Math.min(8,ANI);if(srgb)t.encoding=THREE.sRGBEncoding;return t}
function noise(g,w,h,n,base,spread,alpha,sz){for(let i=0;i<n;i++){const v=base+(rnd()-.5)*spread;g.fillStyle=`rgba(${v|0},${v|0},${v|0},${alpha})`;const s=sz*(.5+rnd());g.fillRect(rnd()*w,rnd()*h,s,s)}}
const TX={};
function normalFrom(src,str,rx,ry){const c0=src.image,w=c0.width,h=c0.height,d=c0.getContext('2d').getImageData(0,0,w,h).data;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),o=g.createImageData(w,h),od=o.data;
 const L=(x,y)=>{x=(x+w)%w;y=(y+h)%h;const i=(y*w+x)*4;return (d[i]*.299+d[i+1]*.587+d[i+2]*.114)/255};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(L(x+1,y-1)+2*L(x+1,y)+L(x+1,y+1))-(L(x-1,y-1)+2*L(x-1,y)+L(x-1,y+1)),dy=(L(x-1,y+1)+2*L(x,y+1)+L(x+1,y+1))-(L(x-1,y-1)+2*L(x,y-1)+L(x+1,y-1));let nx=-dx*str,ny=-dy*str,nz=1;const l=Math.hypot(nx,ny,nz);const i=(y*w+x)*4;od[i]=(nx/l*.5+.5)*255;od[i+1]=(ny/l*.5+.5)*255;od[i+2]=(nz/l*.5+.5)*255;od[i+3]=255}
 g.putImageData(o,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.copy(src.repeat);t.anisotropy=Math.min(8,ANI);return t}
function makeTextures(){
 TX.asph=ctex(512,512,(g,w,h)=>{g.fillStyle='#5b5e63';g.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){const x=rnd()*w,y=rnd()*h,r=20+rnd()*70,gr=g.createRadialGradient(x,y,0,x,y,r);const d=rnd()<.5;gr.addColorStop(0,d?'rgba(40,42,46,.05)':'rgba(120,122,126,.04)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
  noise(g,w,h,26000,82,50,.45,1.4);noise(g,w,h,2200,130,50,.4,2);noise(g,w,h,2500,40,30,.5,2);
  g.strokeStyle='rgba(40,40,44,.35)';g.lineWidth=.8;for(let i=0;i<2;i++){let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<14;k++){x+=(rnd()-.5)*26;y+=(rnd()-.5)*26;g.lineTo(x,y)}g.stroke()}
 },22,16);
 TX.asphR=ctex(256,256,(g,w,h)=>{g.fillStyle='#e2e2e2';g.fillRect(0,0,w,h);noise(g,w,h,9000,200,90,.6,1.5)},22,16,false);
 TX.grass=ctex(512,512,(g,w,h)=>{g.fillStyle='#7c9447';g.fillRect(0,0,w,h);
  for(let i=0;i<30000;i++){const t=rnd();g.fillStyle=t<.45?`rgba(${85+rnd()*35|0},${125+rnd()*35|0},${50+rnd()*20|0},.6)`:t<.8?`rgba(${130+rnd()*40|0},${145+rnd()*30|0},${70+rnd()*20|0},.55)`:`rgba(${80+rnd()*20|0},${90+rnd()*20|0},${50|0},.6)`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2.5,1+rnd()*2.5)}},155,155);
 TX.conc=ctex(256,256,(g,w,h)=>{g.fillStyle='#bdb9b0';g.fillRect(0,0,w,h);noise(g,w,h,6000,175,50,.45,1.6);g.strokeStyle='rgba(90,88,84,.6)';g.lineWidth=2;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}},1,1);
 TX.wall=ctex(256,128,(g,w,h)=>{g.fillStyle='#c9c4b8';g.fillRect(0,0,w,h);noise(g,w,h,5000,190,50,.4,1.5);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,h-16,w,16)},1,1);
 TX.build=ctex(256,512,(g,w,h)=>{g.fillStyle='#e9dfc9';g.fillRect(0,0,w,h);noise(g,w,h,3000,220,40,.35,1.5);
  for(let y=24;y<h-20;y+=56)for(let x=18;x<w-30;x+=58){g.fillStyle='#5d7387';g.fillRect(x,y,36,30);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y,36,8);g.fillStyle='#d8cdb5';g.fillRect(x-4,y+30,44,5)}},1,1);
}

/* =================== SKY / ENV =================== */
const SUNV=TOD==='a'?new THREE.Vector3(-62,17,26):new THREE.Vector3(38,62,18);
function makeSky(){
 const geo=new THREE.SphereGeometry(1200,32,16);
 const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{top:{value:new THREE.Color(TOD==='a'?'#2c5a9e':TOD==='w'?'#7f95a8':'#3f86d6')},hor:{value:new THREE.Color(TOD==='a'?'#f4b27c':TOD==='w'?'#c9d0d4':'#d9e7ef')},sun:{value:SUNV.clone().normalize()},bul:{value:new THREE.Color(1,1,1)}},
  vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top;uniform vec3 hor;uniform vec3 sun;uniform vec3 bul;varying vec3 vP;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*ns(p);p*=2.03;a*=.5;}return v;}void main(){float h=max(vP.y,0.);vec3 c=mix(hor,top,pow(h,.55));float s=max(dot(vP,sun),0.);c+=vec3(1.,.9,.7)*pow(s,400.)*2.5+vec3(1.,.85,.6)*pow(s,12.)*.25;if(vP.y>0.){vec2 q=vP.xz/(vP.y+.12)*1.6;float cl=smoothstep(.52,.82,fb(q+vec2(3.,1.)));cl*=smoothstep(.02,.22,vP.y);if(bul.x<.2){vec2 g=vP.xz/(vP.y+.35)*150.;float st=step(.9965,hs(floor(g)));vec2 k=fract(g)-.5;c+=vec3(.75,.82,1.)*st*smoothstep(.45,.0,length(k))*(1.-cl);}c=mix(c,bul*(.92+.08*s),cl*.85);}if(vP.y<0.)c=mix(hor,vec3(.62,.58,.5)*bul,min(-vP.y*6.,1.));gl_FragColor=vec4(c,1.);}'});
 const sky=new THREE.Mesh(geo,mat);sky.renderOrder=-1;return sky}
function makeEnv(){const pm=new THREE.PMREMGenerator(R);const es=new THREE.Scene();es.add(makeSky());
 const p=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshBasicMaterial({color:'#6e6a60'}));p.rotation.x=-PI/2;p.position.y=-5;es.add(p);
 const rt=pm.fromScene(es,.04);pm.dispose();return rt.texture}

/* =================== WORLD & COLLISION =================== */
const OBST=[],CIRC=[],LINES=[];
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0},o||{}));
const MAT={};
function makeMats(){
 TX.asphN=normalFrom(TX.asph,2.2);TX.grassN=normalFrom(TX.grass,1.6);TX.concN=normalFrom(TX.conc,1.4);
 MAT.asph=new THREE.MeshStandardMaterial({map:TX.asph,roughnessMap:TOD==='w'?null:TX.asphR,normalMap:TX.asphN,normalScale:new THREE.Vector2(.35,.35),roughness:TOD==='w'?.32:.95,metalness:TOD==='w'?.08:0,color:TOD==='w'?'#9a9da2':'#ffffff',envMapIntensity:TOD==='w'?1.4:1});
 MAT.grass=new THREE.MeshStandardMaterial({map:TX.grass,normalMap:TX.grassN,normalScale:new THREE.Vector2(.7,.7),roughness:1,color:'#ffffff'});
 MAT.conc=new THREE.MeshStandardMaterial({map:TX.conc,normalMap:TX.concN,normalScale:new THREE.Vector2(.6,.6),roughness:.9,color:'#ffffff'});
 MAT.wall=new THREE.MeshStandardMaterial({map:TX.wall,roughness:.9,color:'#ffffff'});
 MAT.yel=M('#ffb300',{roughness:.5,emissive:'#4a3000',polygonOffset:true,polygonOffsetFactor:-2});
 MAT.red=M('#d23a2e',{roughness:.55,emissive:'#250600',polygonOffset:true,polygonOffsetFactor:-2});
 MAT.wht=M('#f4f4f0',{roughness:.5,emissive:'#2a2a2a',polygonOffset:true,polygonOffsetFactor:-2});
 MAT.orange=new THREE.MeshPhysicalMaterial({color:'#ff4a0c',roughness:.32,clearcoat:.6,clearcoatRoughness:.2,emissive:'#401000'});MAT.refl=M('#ffffff',{roughness:.18,metalness:.15,emissive:'#5a5a5a'});MAT.blk=M('#18191b',{roughness:.7});
 MAT.curbR=M('#c9302c',{roughness:.7});MAT.curbW=M('#eeeeea',{roughness:.7});
}
const world=new THREE.Group();
let BUILD=null,BLVL=null,SX=0,SZ=0;
function add(o){(BUILD||world).add(o);return o}
function box(w,h,d,mat,x,y,z,ry){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);b.position.set(x,y,z);if(ry)b.rotation.y=ry;b.castShadow=b.receiveShadow=true;return add(b)}
function solid(x1,z1,x2,z2,h,mat,kind,y0){const w=x2-x1,d=z2-z1;const b=box(w,h,d,mat,(x1+x2)/2,(y0||0)+h/2,(z1+z2)/2);OBST.push({cx:(x1+x2)/2,cz:(z1+z2)/2,hx:w/2,hz:d/2,rot:0,kind:kind||'wall',top:(y0||0)+h,lvl:BLVL});return b}
// ---- Rampa yüksekliği ----
const RAMP={x1:8,x2:14,zTop:30,zBot:46,H:1.92};
function hAt(x,z){const id=BLVL||(state.lvl&&state.lvl.id);{const r=typeof HR!=='undefined'&&HR[id];if(r){if(Math.abs(z-r.zc)>r.hw+.6||x<=r.a||x>=r.d)return 0;if(x<r.b)return r.H*(x-r.a)/(r.b-r.a);if(x<=r.c)return r.H;return r.H*(r.d-x)/(r.d-r.c)}}if(id!=='rampa')return 0;if(x<RAMP.x1-.6||x>RAMP.x2+.6||z<11.5||z>RAMP.zBot)return 0;if(z<=RAMP.zTop)return RAMP.H;return RAMP.H*(RAMP.zBot-z)/(RAMP.zBot-RAMP.zTop)}
// ---- Boya çizgileri ----
const PAINTS=[];function paint(x1,z1,x2,z2,mat,lvl,hit,w,dash){w=w||.14;PAINTS.push({x1,z1,x2,z2,lvl:BLVL,dash:!!dash,y:mat===MAT.yel});const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx);
 const y=hAt((x1+x2)/2,(z1+z2)/2)+.012;
 if(dash){const n=Math.floor(L/(dash*2));for(let i=0;i<n;i++){const t0=(i*2*dash+dash/2)/L;const cx=x1+dx*t0+dx/L*dash/2,cz=z1+dz*t0+dz/L*dash/2;const g=new THREE.PlaneGeometry(dash,w);g.rotateX(-PI/2);const m=new THREE.Mesh(g,mat);m.position.set(cx,y,cz);m.rotation.y=ang;m.receiveShadow=true;add(m)}}
 else{const g=new THREE.PlaneGeometry(L+w,w);g.rotateX(-PI/2);const m=new THREE.Mesh(g,mat);m.position.set((x1+x2)/2,y,(z1+z2)/2);m.rotation.y=ang;m.receiveShadow=true;add(m)}
 if(hit)LINES.push({x1,z1,x2,z2,w,lvl})}
function rectLines(x1,z1,x2,z2,mat,lvl,hit){paint(x1,z1,x2,z1,mat,lvl,hit);paint(x2,z1,x2,z2,mat,lvl,hit);paint(x2,z2,x1,z2,mat,lvl,hit);paint(x1,z2,x1,z1,mat,lvl,hit)}
function decal(text,x,z,w,h,rot,col){const t=ctex(512,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle=col||'#f2f2ee';let fs=190;g.font='800 '+fs+'px "Barlow Condensed",Arial';const mw=g.measureText(text).width;if(mw>W*.92){fs=fs*W*.92/mw;g.font='800 '+fs+'px "Barlow Condensed",Arial'}g.textAlign='center';g.textBaseline='middle';g.globalAlpha=.92;g.fillText(text,W/2,H/2+6)},1,1);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-3}));m.rotation.x=-PI/2;m.rotation.z=rot||0;m.position.set(x,hAt(x,z)+.015,z);m.receiveShadow=true;return add(m)}
// ---- Duba ve dikme ----
const coneGeo={};
function cone(x,z,lvl){if(!coneGeo.c){const H=.74,R0=.165,y0=.05,rr=y=>R0*(1-(y-y0)/H)+.004;coneGeo.c=new THREE.ConeGeometry(R0,H,24,1,true);coneGeo.c.translate(0,y0+H/2,0);
  const band=(a,b)=>{const g=new THREE.CylinderGeometry(rr(b),rr(a),b-a,24,1,true);g.translate(0,(a+b)/2,0);return g};coneGeo.b1=band(.38,.47);coneGeo.b2=band(.55,.61);
  coneGeo.base=new THREE.BoxGeometry(.42,.05,.42);coneGeo.base.translate(0,.025,0);coneGeo.lip=new THREE.CylinderGeometry(.19,.2,.03,24);coneGeo.lip.translate(0,.065,0);coneGeo.tip=new THREE.CylinderGeometry(.018,.03,.03,12);coneGeo.tip.translate(0,y0+H-.01,0)}
 if(!coneGeo.bir){coneGeo.bir=renkBirlestir([[coneGeo.c,'#ff4a0c'],[coneGeo.b1,'#ffffff'],[coneGeo.b2,'#ffffff'],[coneGeo.base,'#18191b'],[coneGeo.lip,'#ff4a0c'],[coneGeo.tip,'#ff4a0c']]);coneGeo.bm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.02});coneGeo.ao=new THREE.PlaneGeometry(.9,.9);coneGeo.aoM=new THREE.MeshBasicMaterial({map:ctex(64,64,(g2,W,H)=>{const r=g2.createRadialGradient(W/2,H/2,4,W/2,H/2,W/2);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=r;g2.fillRect(0,0,W,H)},1,1),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3})}
 const g=new THREE.Mesh(coneGeo.bir,coneGeo.bm);g.castShadow=true;{const ao=new THREE.Mesh(coneGeo.ao,coneGeo.aoM);ao.rotation.x=-PI/2;ao.position.set(x,hAt(x,z)+.018,z);ao.renderOrder=1;add(ao)}g.userData.guide=1;
 g.position.set(x,hAt(x,z),z);add(g);g.userData.home={par:g.parent,y:g.position.y};CIRC.push({x,z,r:.2,kind:'duba',mesh:g,lvl:lvl||BLVL});return g}
function dikme(x,z,lvl){if(!coneGeo.dk){const T=(g,y)=>{const q=g.clone();q.translate(0,y,0);return q};const a=new THREE.CylinderGeometry(.055,.065,.9,14),b=new THREE.CylinderGeometry(.068,.068,.07,14);coneGeo.dk=renkBirlestir([[T(a,.5),'#ff4a0c'],[T(b,.72),'#ffffff'],[T(b,.84),'#ffffff'],[T(new THREE.CylinderGeometry(.13,.15,.05,16),.025),'#18191b']]);coneGeo.bm2=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42})}{const g=new THREE.Mesh(coneGeo.dk,coneGeo.bm2);g.castShadow=true;g.userData.guide=1;g.position.set(x,0,z);add(g);CIRC.push({x,z,r:.1,kind:'dikme',mesh:g,lvl:lvl||BLVL});return g}if(!coneGeo.d){coneGeo.d=new THREE.CylinderGeometry(.055,.065,.9,14);coneGeo.db=new THREE.CylinderGeometry(.068,.068,.07,14);coneGeo.dbase=new THREE.CylinderGeometry(.13,.15,.05,16)}
 const g=new THREE.Group();const c=new THREE.Mesh(coneGeo.d,MAT.orange);c.position.y=.5;c.castShadow=true;g.add(c);for(const y of[.72,.84]){const b=new THREE.Mesh(coneGeo.db,MAT.refl);b.position.y=y;g.add(b)}const s=new THREE.Mesh(coneGeo.dbase,MAT.blk);s.position.y=.025;g.add(s);
 g.position.set(x,0,z);add(g);CIRC.push({x,z,r:.1,kind:'dikme',mesh:g,lvl:lvl||BLVL});return g}
// ---- Kaldırım ----
function sidewalk(x1,z1,x2,z2,edgeSide,lvl){const h=.16;const b=solid(x1,z1,x2,z2,h,MAT.conc,'curb');b.material=MAT.conc.clone();b.material.map=TX.conc.clone();b.material.map.needsUpdate=true;b.material.map.repeat.set((x2-x1)/2,(z2-z1)/2);
 OBST[OBST.length-1].lvl=lvl;
 if(edgeSide){const n=edgeSide==='s'||edgeSide==='n'?Math.floor((x2-x1)/1):Math.floor((z2-z1)/1);for(let i=0;i<n;i++){const m=i%2?MAT.curbR:MAT.curbW;
  if(edgeSide==='s')box(1,h+.02,.22,m,x1+.5+i,(h+.02)/2,z2-.11);else if(edgeSide==='n')box(1,h+.02,.22,m,x1+.5+i,(h+.02)/2,z1+.11);else if(edgeSide==='e')box(.22,h+.02,1,m,x2-.11,(h+.02)/2,z1+.5+i);else box(.22,h+.02,1,m,x1+.11,(h+.02)/2,z1+.5+i)}}}
// ---- Ağaç ----
const POSTS=[];
function mergeGroup(grp){if(grp.userData.oto!==undefined)return grp;grp.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(grp.matrixWorld).invert();const groups=new Map();const all=[];const vis=o=>{let p=o;while(p&&p!==grp){if(!p.visible)return false;p=p.parent}return true};grp.traverse(o=>{if(o.isMesh&&vis(o)&&!Array.isArray(o.material)&&o.geometry.attributes.uv&&o.geometry.attributes.normal&&!o.material.transparent){all.push(o)}});
 for(const o of all){const k=o.material.uuid;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o)}
 const out=new THREE.Group();out.position.copy(grp.position);out.rotation.copy(grp.rotation);
 for(const list of groups.values()){let n=0;const parts=list.map(o=>{const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone());g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));n+=g.attributes.position.count;return g});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;for(const g of parts){P.set(g.attributes.position.array,i*3);N.set(g.attributes.normal.array,i*3);U.set(g.attributes.uv.array,i*2);i+=g.attributes.position.count}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(P,3));mg.setAttribute('normal',new THREE.BufferAttribute(N,3));mg.setAttribute('uv',new THREE.BufferAttribute(U,2));mg.computeBoundingSphere();const m=new THREE.Mesh(mg,list[0].material);m.castShadow=true;m.receiveShadow=true;out.add(m)}
 grp.traverse(o=>{if(o.isMesh&&vis(o)&&o.material.transparent){const c=o.clone();o.updateMatrixWorld(true);c.matrix.multiplyMatrices(inv,o.matrixWorld);c.matrix.decompose(c.position,c.quaternion,c.scale);out.add(c)}});return out}
function mergeStatic(par){par=par||world;const groups=new Map();for(const o of par.children.slice()){if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.userData.guide)continue;const g=o.geometry;if(!g.attributes.uv||!g.attributes.normal)continue;const k=o.material.uuid+'|'+o.castShadow+'|'+o.receiveShadow;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o)}
 for(const list of groups.values()){if(list.length<2)continue;let n=0;const parts=list.map(o=>{o.updateMatrixWorld(true);const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone());g.applyMatrix4(o.matrixWorld);n+=g.attributes.position.count;return g});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;for(const g of parts){P.set(g.attributes.position.array,i*3);N.set(g.attributes.normal.array,i*3);U.set(g.attributes.uv.array,i*2);i+=g.attributes.position.count;g.dispose()}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(P,3));mg.setAttribute('normal',new THREE.BufferAttribute(N,3));mg.setAttribute('uv',new THREE.BufferAttribute(U,2));mg.computeBoundingSphere();
  const m=new THREE.Mesh(mg,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;for(const o of list)par.remove(o);par.add(m)}}
// ---- Metin tabelası ----
function signTex(lines,bg,fg,w,h){return ctex(w||512,h||256,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const n=lines.length;lines.forEach((l,i)=>{g.font=l[1]+' "Barlow Condensed",Arial';g.fillText(l[0],W/2,H*(i+.5)/n+4)})},1,1)}

const BAYS={
 aracbilgi:{n:2,v:'car',rect:[4,88,62,114],sh:[7,9],t:'ARAÇ BİLGİSİ'},
 rampa:{n:3,v:'car',rect:[4,4,28,66],sh:[5,0],t:'RAMPA'},
 lpark:{n:4,v:'car',rect:[34,4,86,36],sh:[-24,0],t:'L PARK'},
 paralel:{n:5,v:'car',rect:[92,4,142,30],sh:[73,1],t:'PARALEL PARK'},
 udonus:{n:6,v:'car',rect:[148,4,168,46],sh:[44,0],t:'U DÖNÜŞÜ'},
 geri25:{n:7,v:'car',rect:[34,42,112,60],sh:[8,-26],t:'25 M GERİ'},
 anifren:{n:8,v:'car',rect:[4,66,170,82],sh:[-2,8],t:'ANİ FREN'},
 yol:{n:1,v:'car',rect:[20,-300,280,-24],sh:[0,0],t:'YOL ETABI'},
 mslalom:{n:1,v:'moto',rect:[192,4,248,22],sh:[104,-88],t:'SLALOM'},
 msekiz:{n:2,v:'moto',rect:[254,4,292,36],sh:[133,-60],t:'SEKİZ'},
 mcizgi:{n:3,v:'moto',rect:[192,26,248,40],sh:[112,-55],t:'20 M ÇİZGİ'},
 mdonus:{n:4,v:'moto',rect:[261,64,282,100],sh:[122,-9],t:'DAR DÖNÜŞ'},
 mfren:{n:5,v:'moto',rect:[190,46,254,62],sh:[99,-55],t:'HIZLANMA · FREN'}
};
function bayBegin(id){const b=BAYS[id];BLVL=id;BUILD=new THREE.Group();if(b.v==='agir')BUILD.userData.agir=1;BUILD.position.set(b.sh[0],0,b.sh[1]);world.add(BUILD);b.g=BUILD}
const GUIDES=[];
const GP={};function guidePath(pts,id,col,closed){(GP[id]=GP[id]||[]).push({pts,col:col||'#22d3ee'});const w=.22;const pos=[],idx=[];const n=pts.length;let k=0;for(let i=0;i<n;i++){const p=pts[i],q=pts[Math.min(i+1,n-1)],o=pts[Math.max(i-1,0)];let dx=q[0]-o[0],dz=q[1]-o[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;pos.push(p[0]-dz*w,.03,p[1]+dx*w,p[0]+dz*w,.03,p[1]-dx*w);if(i<n-1&&(i>>1)%2===0){idx.push(k,k+1,k+2,k+1,k+3,k+2)}k+=2}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col||'#22d3ee',transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));m.renderOrder=3;m.visible=false;m.userData.lvl=id;m.userData.st=GSTEP;BUILD.add(m);GUIDES.push(m);return m}
function guideArrow(x,z,a,id){const sh=new THREE.Shape();sh.moveTo(0,.55);sh.lineTo(.38,-.1);sh.lineTo(.14,-.1);sh.lineTo(.14,-.5);sh.lineTo(-.14,-.5);sh.lineTo(-.14,-.1);sh.lineTo(-.38,-.1);sh.lineTo(0,.55);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:'#22d3ee',transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.rotation.z=-a;m.position.set(x,.04,z);m.renderOrder=3;m.visible=false;m.userData.lvl=id;m.userData.st=GSTEP;BUILD.add(m);GUIDES.push(m);return m}
let GSTEP=null;function gMark(m,id){m.userData.st=GSTEP;m.visible=false;m.userData.lvl=id;m.userData.guide=1;GUIDES.push(m);return m}
function guideText(t,x,z,w,h,rot,col,id){return gMark(decal(t,x,z,w,h,rot,col),id)}
function guideZone(x1,z1,x2,z2,col,id){const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));m.rotation.x=-PI/2;m.position.set((x1+x2)/2,.025,(z1+z2)/2);m.renderOrder=2;BUILD.add(m);return gMark(m,id)}
let _postTex=null;function hintPost(x,z,label,id){const g=new THREE.Group();if(!_postTex)_postTex=ctex(64,256,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffffff':'#1d6fe0';c.fillRect(0,i*H/8,W,H/8)}},1,1);
 const pm=new THREE.MeshStandardMaterial({map:_postTex,roughness:.45});const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.11,1.5,12),pm);p.position.y=.75;p.castShadow=true;g.add(p);
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.28,.3,.08,16),M('#1d6fe0'));b.position.y=.04;g.add(b);
 const t=ctex(256,128,(c,W,H)=>{c.fillStyle='#1d6fe0';c.beginPath();c.roundRect?c.roundRect(4,4,W-8,H-8,22):c.rect(4,4,W-8,H-8);c.fill();c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.fillStyle='#fff';let fs=74;c.font='800 '+fs+'px "Barlow Condensed",Arial';const mw=c.measureText(label).width;if(mw>W-30){fs*= (W-30)/mw;c.font='800 '+fs+'px "Barlow Condensed",Arial'}c.textAlign='center';c.textBaseline='middle';c.fillText(label,W/2,H/2+4)},1,1);
 const sm=new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide});const sp=new THREE.Mesh(new THREE.PlaneGeometry(.9,.45),sm);sp.position.y=1.72;g.add(sp);g.userData.bill=sp;
 g.position.set(x,0,z);BUILD.add(g);HINTP.push(g);return gMark(g,id)}
const HINTP=[],STOPM=[];
function stopMarker(x,z,label,id,col){col=col||'#ffc21a';const g=new THREE.Group();g.position.set(x,0,z);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.42,.6,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-PI/2;ring.position.y=.04;ring.renderOrder=4;g.add(ring);
 const ar=new THREE.Group();const am=new THREE.MeshBasicMaterial({color:col});const cone=new THREE.Mesh(new THREE.ConeGeometry(.28,.5,4),am);cone.rotation.x=PI;ar.add(cone);const st=new THREE.Mesh(new THREE.BoxGeometry(.14,.5,.14),am);st.position.y=.45;ar.add(st);ar.position.y=1.5;g.add(ar);
 const t=ctex(512,128,(c,W,H)=>{c.fillStyle='rgba(10,12,16,.88)';c.beginPath();c.roundRect?c.roundRect(4,4,W-8,H-8,26):c.rect(4,4,W-8,H-8);c.fill();c.strokeStyle=col;c.lineWidth=8;c.stroke();c.fillStyle='#fff';let fs=58;c.font='800 '+fs+'px "Barlow Condensed",Arial';const w=c.measureText(label).width;if(w>W-40){fs*=(W-40)/w;c.font='800 '+fs+'px "Barlow Condensed",Arial'}c.textAlign='center';c.textBaseline='middle';c.fillText(label,W/2,H/2+3)},1,1);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(2.6,.65,1);sp.position.y=2.55;sp.renderOrder=6;g.add(sp);
 g.userData.ar=ar;g.userData.ring=ring;g.userData.sp=sp;BUILD.add(g);STOPM.push(g);return gMark(g,id)}
function showGuides(){const L=state.lvl;const on=!!(L&&state.play==='egitim'&&SET.guide!=='0'&&state.run);for(const g of GUIDES)g.visible=on&&g.userData.lvl===L.id&&(!g.userData.st||g.userData.st.includes(L.si));{const tt=performance.now()/1000;for(const m of STOPM)if(m.visible){m.userData.ar.position.y=1.5+Math.abs(Math.sin(tt*3))*.35;{const d=Math.hypot(cam.position.x-(m.position.x+SX),cam.position.z-(m.position.z+SZ));m.userData.sp.visible=d>7;m.userData.ar.visible=d>3}const sc=1+.15*Math.sin(tt*5);m.userData.ring.scale.set(sc,sc,sc)}}if(on)for(const h of HINTP)if(h.visible){h.userData.bill.rotation.y=Math.atan2(cam.position.x-(h.position.x+SX),cam.position.z-(h.position.z+SZ))}}
function bayEnd(){mergeStatic(BUILD);BUILD=null;BLVL=null}
function bayDecor(){for(const id in BAYS){const b=BAYS[id],[x1,z1,x2,z2]=b.rect;
  // bölme kenar taşları (beyaz-gri)
  const cm=M('#d9d6cf',{roughness:.8});for(const [ax,az,bx,bz] of [[x1,z1,x2,z1],[x2,z1,x2,z2],[x2,z2,x1,z2],[x1,z2,x1,z1]]){const L=Math.hypot(bx-ax,bz-az);const m=new THREE.Mesh(new THREE.BoxGeometry(L+.3,.14,.3),cm);m.position.set((ax+bx)/2,.07,(az+bz)/2);m.rotation.y=-Math.atan2(bz-az,bx-ax);m.receiveShadow=true;add(m)}
  // numara + ad tabelası
  const col=b.v==='moto'?'#e3262e':b.v==='agir'?'#0f8a4b':'#0b57c6';const t=ctex(512,160,(g,W,H)=>{g.fillStyle=col;g.fillRect(0,0,W,H);g.fillStyle='#ffc21a';g.beginPath();g.arc(80,80,58,0,TAU);g.fill();g.fillStyle='#111';g.font='800 84px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(b.n,80,86);g.fillStyle='#fff';let fs=72;g.font='800 '+fs+'px "Barlow Condensed",Arial';const w=g.measureText(b.t).width;if(w>330){fs=fs*330/w;g.font='800 '+fs+'px "Barlow Condensed",Arial'}g.textAlign='left';g.fillText(b.t,160,86)},1,1);
  const sx=x1+3.2,sz=z1+.6;const sp=new THREE.Mesh(new THREE.PlaneGeometry(4,1.25),new THREE.MeshStandardMaterial({map:t,roughness:.5}));sp.position.set(sx,2.2,sz);add(sp);const bk=new THREE.Mesh(new THREE.BoxGeometry(4.1,1.35,.08),M('#2b2f35'));bk.position.set(sx,2.2,sz-.05);add(bk);
  for(const dx of [-1.6,1.6]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.6,8),M('#9aa1a8',{metalness:.6}));p.position.set(sx+dx,.8,sz-.06);p.castShadow=true;add(p)}
  // köşede büyük boyalı numara
  const nt=ctex(256,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.85)';g.font='800 220px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(b.n,W/2,H/2+10)},1,1);
  const nm=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshStandardMaterial({map:nt,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-3}));nm.rotation.x=-PI/2;nm.position.set(x2-2,.015,z2-2);add(nm)}}
/* =================== ŞEHİR (YOL ETABI) =================== */
const YOLX={bulbs:[],ped:null,cars:[],zone:[180.4,-227,185.2,-211]};
const YOL_AREA=[[56,-284,64,-36],[176,-284,184,-36],[26,-164,274,-156],[26,-54,274,-46],[26,-274,274,-266]];
for(const cx of [60,180])for(const cz of [-50,-160,-270])YOL_AREA.push([cx-7.5,cz-7.5,cx+7.5,cz+7.5]);
function buildSehir(){BLVL='yol';BUILD=new THREE.Group();world.add(BUILD);BAYS.yol.g=BUILD;
 const rm=MAT.asph.clone();for(const k of ['map','normalMap','roughnessMap'])if(rm[k]){rm[k]=rm[k].clone();rm[k].needsUpdate=true;rm[k].repeat.set(1,1);rm[k].wrapS=rm[k].wrapT=THREE.RepeatWrapping}rm.polygonOffset=true;rm.polygonOffsetFactor=-1;
 const road=(x1,z1,x2,z2,y)=>{const w=x2-x1,d=z2-z1,g=new THREE.PlaneGeometry(w,d);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/7,uv.getY(i)*d/7);const m=new THREE.Mesh(g,rm);m.rotation.x=-PI/2;m.position.set((x1+x2)/2,y||.012,(z1+z2)/2);m.receiveShadow=true;add(m)};
 buildSehir.rm=rm;buildSehir.road=road;tak(60,-105,true,0);tak(120,-160,false,1);tak(180,-210,true,1);
 for(const r of YOL_AREA)road(r[0],r[1],r[2],r[3],r[2]-r[0]===15?.016:.012);
 // şerit çizgileri
 const NS=[[-262.5,-167.5],[-152.5,-57.5]],EW=[[67.5,172.5],[30,52.5],[187.5,270]];
 for(const x of [60,180])for(const [a,b] of NS){paint(x,a,x,b,MAT.wht,null,false,.12,1);paint(x-3.85,a,x-3.85,b,MAT.wht,null,false,.1);paint(x+3.85,a,x+3.85,b,MAT.wht,null,false,.1)}
 for(const z of [-50,-160,-270])for(const [a,b] of EW){paint(a,z,b,z,MAT.wht,null,false,.12,1);paint(a,z-3.85,b,z-3.85,MAT.wht,null,false,.1);paint(a,z+3.85,b,z+3.85,MAT.wht,null,false,.1)}
 // kaldırımlar
 for(const x of [60,180])for(const [a,b] of NS)for(const s of [-1,1])box(2.2,.15,b-a,MAT.conc,x+s*5.1,.075,(a+b)/2);
 for(const z of [-50,-160,-270])for(const [a,b] of EW)for(const s of [-1,1])box(b-a,.15,2.2,MAT.conc,(a+b)/2,.075,z+s*5.1);
 // yaya geçidi + dur çizgisi
 for(let x=56.6;x<=63.5;x+=1)paint(x,-112,x,-109,MAT.wht,null,false,.5);
 for(let x=56.6;x<=63.5;x+=1)paint(x,-155.6,x,-153.4,MAT.wht,null,false,.5);
 paint(60.2,-152.6,63.8,-152.6,MAT.wht,null,false,.4);
 // binalar
 const bt=[['#c9b79c','#5f7f9c'],['#d9dfe6','#4d6a85'],['#e3d2bd','#6b879e'],['#b9c2cc','#3f5a73']].map(c=>M('#ffffff',{map:ctex(128,128,(g,W,H)=>{g.fillStyle=c[0];g.fillRect(0,0,W,H);g.fillStyle=c[1];for(let y=14;y<H;y+=42)for(let x=12;x<W;x+=42)g.fillRect(x,y,24,26)},3,3),roughness:.85}));
 let bi=0;const bld=(x,z,w,d,h)=>binaKutu(x,z,w,h,d,(bi++)%3,1);
 for(const z of [-75,-98,-128,-190,-215,-240]){bld(47,z,12,16,9+((bi*7)%8));bld(73,z,12,16,8+((bi*5)%9));bld(167,z,12,16,10+((bi*3)%8));bld(193,z,12,16,9+((bi*11)%7))}
 for(const x of [85,108,131,154,210,235,258]){if(x===131)box(26,7,12,M('#f1e2c4',{roughness:.85}),125.5,3.5,-147);else if(x!==108)bld(x,-147,16,12,9+((bi*7)%8));bld(x,-173,16,12,8+((bi*5)%9));bld(x,-63,16,12,10+((bi*3)%7));bld(x,-283,16,12,9+((bi*11)%7))}
 for(const x of [38,44])bld(x,-147,10,12,11);
 // ağaçlar
 YOLX.trees=[];for(let z=-262;z<=-58;z+=17){if(Math.abs(z+160)<12)continue;YOLX.trees.push([54.9,z],[65.1,z+8],[174.9,z+4],[185.1,z+11])}
 for(let x=70;x<=170;x+=17)YOLX.trees.push([x,-154.9],[x+8,-165.1]);
 // tabelalar
 const pm=M('#9aa1a8',{metalness:.6,roughness:.4});
 const sign=(x,z,tex,w,h,ry)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.5,8),pm);p.position.set(x,1.25,z);p.castShadow=true;add(p);const s=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:.5,side:THREE.DoubleSide}));s.position.set(x,2.55,z+.05);if(ry)s.rotation.y=ry;add(s)};
 sign(65,-84,ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.lineWidth=14;g.strokeStyle='#d92b2b';g.beginPath();g.arc(64,64,52,0,TAU);g.stroke();g.fillStyle='#14171c';g.font='800 58px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('50',64,68)},1,1),.8,.8);
 sign(65,-106,ctex(128,128,(g,W,H)=>{g.fillStyle='#0b57c6';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.moveTo(64,14);g.lineTo(114,104);g.lineTo(14,104);g.closePath();g.fill();g.fillStyle='#111';g.beginPath();g.arc(64,50,8,0,TAU);g.fill();g.fillRect(58,58,12,26);g.fillRect(52,82,8,16);g.fillRect(68,82,8,16)},1,1),.8,.8);
 sign(185.4,-209,signTex([['P',"800 150px"]],'#0b57c6','#fff',128,128),.8,.8);
 // okul bölgesi (2. etap): 30 levhası, kasis, okul geçidi
 const rnd=(txt)=>ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.lineWidth=14;g.strokeStyle='#d92b2b';g.beginPath();g.arc(64,64,52,0,TAU);g.stroke();g.fillStyle='#14171c';g.font='800 58px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,64,68)},1,1);
 const tri=(draw)=>ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#d92b2b';g.beginPath();g.moveTo(64,4);g.lineTo(124,116);g.lineTo(4,116);g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(64,28);g.lineTo(104,104);g.lineTo(24,104);g.closePath();g.fill();g.fillStyle='#14171c';draw(g)},1,1);
 sign(94,-154.9,rnd('30'),.8,.8,PI/2);sign(100,-154.9,tri(g=>{g.beginPath();g.arc(52,62,6,0,TAU);g.fill();g.fillRect(47,68,10,20);g.beginPath();g.arc(76,70,5,0,TAU);g.fill();g.fillRect(72,75,8,14)}),.85,.85,PI/2);
 sign(106,-154.9,tri(g=>{g.beginPath();g.ellipse(64,92,26,12,0,PI,0);g.fill()}),.85,.85,PI/2);sign(142,-154.9,rnd('50'),.8,.8,PI/2);
 box(.6,.07,7.4,M('#e9b520',{roughness:.7}),112,.045,-160);for(let z=-163.3;z<=-156.6;z+=1.1)box(.62,.075,.45,MAT.blk,112,.046,z);
 for(let z=-163.4;z<=-156.5;z+=1)paint(124,z,127,z,MAT.wht,null,false,.5);
 const okt=signTex([['OKUL',"800 92px"]],'#0b57c6','#fff',256,96);const okm=new THREE.Mesh(new THREE.PlaneGeometry(5,1.6),new THREE.MeshStandardMaterial({map:okt,roughness:.6}));okm.position.set(125.5,5.2,-152.95);okm.rotation.y=PI;add(okm);
 const okt2=ctex(256,64,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.9)';g.font='800 60px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('OKUL',W/2,H/2+4)},1,1);const okp=new THREE.Mesh(new THREE.PlaneGeometry(1.9,6),new THREE.MeshStandardMaterial({map:okt2,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-3}));okp.rotation.x=-PI/2;okp.rotation.z=-PI/2;okp.position.set(104,.02,-158.1);add(okp);
 // trafik ışığı direği
 const lp=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,3.6,10),MAT.blk);lp.position.set(65,1.8,-152.4);lp.castShadow=true;add(lp);box(.44,1.25,.34,MAT.blk,65,3.75,-152.4);
 // hedef alanı
 const Z=YOLX.zone;const zm=new THREE.Mesh(new THREE.PlaneGeometry(Z[2]-Z[0]-1.2,Z[3]-Z[1]),new THREE.MeshBasicMaterial({color:'#22c55e',transparent:true,opacity:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));zm.rotation.x=-PI/2;zm.position.set(182.4,.03,(Z[1]+Z[3])/2);add(zm);
 mergeStatic(BUILD);BUILD=null;BLVL=null;
 // hareketliler (birleştirilmez)
 [['#ff3b30',4.15],['#ffc400',3.75],['#3ddc84',3.35]].forEach(([c,y])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.135,14,10),new THREE.MeshStandardMaterial({color:'#222',emissive:c,emissiveIntensity:0}));b.position.set(65,y,-152.2);world.add(b);YOLX.bulbs.push(b)});
 const pg=new THREE.Group();const pb=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,1.1,10),M('#2f6fd0'));pb.position.y=.95;const ph=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),M('#e2b48c'));ph.position.y=1.68;const pl=new THREE.Mesh(new THREE.CylinderGeometry(.16,.14,.5,8),M('#2b2f35'));pl.position.y=.25;pg.add(pb,ph,pl);pg.traverse(o=>{if(o.isMesh)o.castShadow=true});pg.position.set(54.4,.15,-110.5);world.add(pg);YOLX.ped=pg;
 for(const [col,k] of [['#2d6cdf',0],['#e8e8e8',1],['#3a3d42',2]]){const c=decorCar(col);world.add(c);YOLX.cars.push({g:c,k})}
 agacEk(YOLX.trees.map((t,i)=>[t[0],t[1],i%3?.8:.78,i%3?2:1]),BAYS.yol.g);yolAnim(0);
}
function yolAssets(){if(!THREE.GLTFLoader)return;

}
function yolLight(t){const ph=(t+3)%24;return ph<10?2:ph<12?1:0}
function yolAnim(t){const lt=yolLight(t);YOLX.bulbs.forEach((b,i)=>b.material.emissiveIntensity=((i===0&&lt===0)||(i===1&&lt===1)||(i===2&&lt===2))?1.8:0);
 // yaya: 16 sn'lik döngü (5 sn karşıya geçer, 3 sn bekler)
 const p=YOLX.ped,c=t%16;let px;if(c<5)px=54.4+c/5*11.2;else if(c<8)px=65.6;else if(c<13)px=65.6-(c-8)/5*11.2;else px=54.4;p.position.x=px;p.position.y=(px>56&&px<64)?.02:.15;YOLX.pedOn=px>55.4&&px<64.6;
 {const c2=(t+6)%18;let z2,mv=0;if(c2<5){z2=-165.6+c2/5*11.2;mv=1}else if(c2<9)z2=-154.4;else if(c2<14){z2=-154.4-(c2-9)/5*11.2;mv=-1}else z2=-165.6;YOLX.p2={z:z2,mv};YOLX.ped2On=z2>-164.6&&z2<-155.4}
 if(YOLX.peds)for(const o of YOLX.peds){const dt=Math.max(0,Math.min(.1,t-o.lt));o.lt=t;if(o.k===0){const mv=c<5?1:(c>=8&&c<13?-1:0);o.g.rotation.y=mv>0?PI/2:mv<0?-PI/2:(px>60?-PI/2:PI/2);o.mx.update(mv?dt:0)}else if(o.k===2){const q=YOLX.p2;o.g.position.set(125.5,(q.z>-164&&q.z<-156)?.02:.15,q.z);o.g.rotation.y=q.mv>0?0:q.mv<0?PI:(q.z>-160?PI:0);o.mx.update(q.mv?dt:0)}else{const u=(t*1.25)%160,z=u<80?-66-u:-146+(u-80);o.g.position.set(66.9,.15,z);o.g.rotation.y=u<80?PI:0;o.mx.update(dt)}}
 // trafik: 0 = ana caddede batıya, 1 = ana caddede doğuya (uzakta), 2 = ikinci sokakta güneye
 for(const o of YOLX.cars){const g=o.g;if(o.k===0){const x=270-((t*9+60)%240);g.position.set(x,0,-162);g.rotation.y=PI/2;o.x=x;o.z=-162}else if(o.k===1){const x=30+((t*8+150)%240);g.position.set(x,0,-48);g.rotation.y=-PI/2;o.x=x;o.z=-48}else{const z=-280+((t*8+20)%240);g.position.set(178,0,z);g.rotation.y=PI;o.x=178;o.z=z}}
}

/* 3B panolar: kendi uygulamalarımız. Yeni pano için listeye satır ekle: resim, başlık, yazı, zemin, yazı rengi */
const PANO=[['img/pano_berber.webp','BERBER USTASI','Kendi dükkânını aç, tıraşa başla','#1f4f47','#fff3dc'],['img/pano_ehliyet.webp','EHLİYET ÇIKMIŞ SORULAR','Sınavdan önce çöz, hazır git','#ffffff','#13223f']];
const PANOM=[];
function panoMat(i){i%=PANO.length;if(PANOM[i])return PANOM[i];const [src,b,y,zem,yz]=PANO[i];const c=document.createElement('canvas');c.width=1024;c.height=288;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:'#fff',emissiveIntensity:.18,roughness:.5});
 const im=new Image();const ciz=()=>{const g=c.getContext('2d');g.fillStyle=zem;g.fillRect(0,0,1024,288);if(im.naturalWidth){g.save();g.beginPath();g.roundRect(28,28,232,232,48);g.clip();g.drawImage(im,28,28,232,232);g.restore()}const f=(x,w,s0,yy)=>{let s=s0;g.font=w+' '+s+'px "Barlow Condensed",Arial';const q=g.measureText(x).width;if(q>700){s*=700/q;g.font=w+' '+s+'px "Barlow Condensed",Arial'}g.fillText(x,292,yy)};g.fillStyle=yz;g.textBaseline='middle';g.textAlign='left';f(b,800,112,100);f(y,600,54,196);t.needsUpdate=true};im.onload=ciz;im.src=src;ciz();return PANOM[i]=m}
/* yolun üstünden geçen tak: iki yüzünde de pano */
function tak(x,z,ns,i){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ns?0:PI/2;const st=new THREE.MeshStandardMaterial({color:'#2b3138',metalness:.6,roughness:.42}),k=(w,h,d,a,b,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),st);m.position.set(a,b,c);m.castShadow=true;g.add(m)};
 for(const q of [-1,1]){k(.34,7.9,.34,q*6.5,3.95,0);k(.9,.3,.9,q*6.5,.15,0)}k(13.4,.22,.3,0,7.8,0);k(13.4,.22,.3,0,4.85,0);k(9.6,2.9,.16,0,6.32,0);
 for(const q of [0,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(9.3,2.62),panoMat(i+q));p.position.set(0,6.32,q?-.1:.1);p.rotation.y=q?PI:0;g.add(p)}add(g)}
function buildWorld(){
 scene.add(world);
 const sky=makeSky();scene.add(sky);SKYM=sky;
 scene.fog=new THREE.Fog('#cfdde6',320,1000);
 // zemin: çim + iki sınav alanı
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(1900,1900),MAT.grass);gr.rotation.x=-PI/2;gr.position.set(180,-.05,-20);gr.receiveShadow=true;add(gr);
 const pad=new THREE.Mesh(new THREE.PlaneGeometry(178,124),MAT.asph);pad.rotation.x=-PI/2;pad.position.set(86,0,58);pad.receiveShadow=true;add(pad);
 const pm2=MAT.asph.clone();pm2.map=TX.asph.clone();pm2.map.needsUpdate=true;pm2.map.repeat.set(13,14);const pad2=new THREE.Mesh(new THREE.PlaneGeometry(114,120),pm2);pad2.rotation.x=-PI/2;pad2.position.set(242,0,56);pad2.receiveShadow=true;add(pad2);
 // bağlantı yolu
 const road=new THREE.Mesh(new THREE.PlaneGeometry(12,8),MAT.asph);road.rotation.x=-PI/2;road.position.set(180.5,.006,95);road.material=MAT.asph.clone();road.material.polygonOffset=true;road.material.polygonOffsetFactor=-1;road.receiveShadow=true;add(road);
 // çevre bordürü + çit
 const fm=new THREE.MeshStandardMaterial({color:'#8a9199',metalness:.6,roughness:.4});
 for(const [x1,z1,x2,z2] of [[-4,-4,176,-3.4],[-4,120,176,120.6],[-4,-4,-3.4,120.6],[175.4,-4,176,90],[175.4,100,176,120.6],[184,-4,300,-3.4],[184,116,300,116.6],[184,-4,184.6,90],[184,100,184.6,116.6],[299.4,-4,300,116.6]]){const m=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,.18,z2-z1),MAT.conc);m.position.set((x1+x2)/2,.09,(z1+z2)/2);m.receiveShadow=true;add(m)}
 const net=ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='rgba(180,186,192,.95)';g.lineWidth=2;for(let i=-W;i<W*2;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke();g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.stroke()}},1,1);
 const nm=new THREE.MeshStandardMaterial({map:net,transparent:true,alphaTest:.3,side:THREE.DoubleSide,metalness:.5,roughness:.5});
 const fence=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),ang=-Math.atan2(z2-z1,x2-x1);const t=nm.clone();t.map=net.clone();t.map.needsUpdate=true;t.map.repeat.set(L/2,1);const p=new THREE.Mesh(new THREE.PlaneGeometry(L,1.9),t);p.position.set((x1+x2)/2,1.05,(z1+z2)/2);p.rotation.y=ang;add(p);
  for(let i=0;i<=L;i+=3){const k=i/L;POSTS.push([x1+(x2-x1)*k,z1+(z2-z1)*k])}};
 fence(-7,-7,303,-7);fence(-7,124,303,124);fence(-7,-7,-7,124);fence(303,-7,303,124);
 // ağaçlar (Siirt: kavak + söğüt)
 for(let x=-14;x<=310;x+=7){tree(x,-14-rnd()*4,.9+rnd()*.5,rnd()<.5?'p':'r');tree(x,130+rnd()*4,.9+rnd()*.5,rnd()<.5?'p':'r')}
 for(let z=0;z<=118;z+=8){tree(-15-rnd()*3,z,.9+rnd()*.5,'p');tree(311+rnd()*3,z,.9+rnd()*.5,rnd()<.6?'p':'r');if(z<84||z>106)tree(180+rnd()*2,z,.8+rnd()*.4,'p')}
 // binalar
 const bm=new THREE.MeshStandardMaterial({map:TX.build,roughness:.85});
 const BLD=[[-42,20,14,24,26],[-46,70,16,30,18],[-40,112,12,21,22],[340,14,16,33,20],[345,66,14,27,16],[336,108,18,36,22],[40,-27,20,24,16],[110,-28,24,30,14],[190,-27,18,27,16],[260,-28,22,30,16],[30,500,22,33,20],[140,505,26,39,18],[250,498,20,27,18]];BLD.forEach(([x,z,w,h,d],i)=>binaKutu(x,z,w,h,d,i%3));
 // ---- dekor: bariyerler, konteynerler, P levhaları, lastik izleri ----
 {const st=ctex(256,128,(g,W,H)=>{g.fillStyle='#ffc21a';g.fillRect(0,0,W,H);g.fillStyle='#151515';for(let i=-2;i<8;i++){g.beginPath();g.moveTo(i*48,H);g.lineTo(i*48+24,H);g.lineTo(i*48+24+64,0);g.lineTo(i*48+64,0);g.fill()}noise(g,W,H,1500,120,80,.12,2)},1,1);
  const pr=new THREE.Shape();pr.moveTo(-.3,0);pr.lineTo(.3,0);pr.lineTo(.3,.08);pr.lineTo(.12,.3);pr.lineTo(.1,.8);pr.lineTo(-.1,.8);pr.lineTo(-.12,.3);pr.lineTo(-.3,.08);pr.lineTo(-.3,0);
  const jg=new THREE.ExtrudeGeometry(pr,{depth:1.9,bevelEnabled:true,bevelThickness:.03,bevelSize:.02,bevelSegments:1});jg.translate(0,0,-.95);
  {const p=jg.attributes.position,uv=jg.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getZ(i)+.95)/1.9,p.getY(i)/.8)}
  const jm=new THREE.MeshStandardMaterial({map:st,roughness:.6});const J=[];
  const row=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.floor(L/2.05),a=Math.atan2(x2-x1,z2-z1);for(let i=0;i<n;i++){const t=(i+.5)/n;J.push([x1+(x2-x1)*t,z1+(z2-z1)*t,a])}};
  row(2,-1.6,30,-1.6);row(92,-1.6,170,-1.6);row(-1.6,4,-1.6,60);row(173.4,4,173.4,84);row(173.4,104,173.4,116);row(188,-1.6,250,-1.6);row(296.4,4,296.4,60);
  const jim=new THREE.InstancedMesh(jg,jm,J.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),one=new THREE.Vector3(1,1,1);J.forEach((j,i)=>{q.setFromAxisAngle(new THREE.Vector3(0,1,0),j[2]);m4.compose(new THREE.Vector3(j[0],0,j[1]),q,one);jim.setMatrixAt(i,m4)});jim.castShadow=true;jim.receiveShadow=true;add(jim);
  // konteynerler
  const ctx=(col)=>ctex(512,256,(g,W,H)=>{g.fillStyle=col;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=16){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,0,4,H);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x+6,0,3,H)}g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,10);g.fillRect(0,H-10,W,10);g.fillStyle='#fff';g.font='800 80px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('PARK USTASI',W/2,H/2+4);noise(g,W,H,2500,90,90,.1,2)},1,1);
  const cont=(x,z,y,a,col)=>{const t=ctx(col);const mm=new THREE.MeshStandardMaterial({map:t,roughness:.55,metalness:.3});const e=M(col,{roughness:.6,metalness:.3});const m=new THREE.Mesh(new THREE.BoxGeometry(6.06,2.59,2.44),[e,e,e,e,mm,mm]);m.position.set(x,y+1.295,z);m.rotation.y=a;m.castShadow=true;m.receiveShadow=true;add(m)};
  cont(179.5,8,0,PI/2,'#1f5fbf');cont(179.5,8,2.59,PI/2,'#c62d22');cont(182.2,24,0,PI/2,'#2f8f46');cont(179.5,48,0,PI/2,'#c62d22');cont(182.2,70,0,PI/2,'#1f5fbf');cont(179.5,70,2.59,PI/2,'#e0a21a');cont(240,-4.6,0,0,'#c62d22');cont(150,121.9,0,0,'#1f5fbf');
  // mavi P levhaları
  const pt=ctex(256,256,(g,W,H)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(W/2,4);g.lineTo(W-4,H/2);g.lineTo(W/2,H-4);g.lineTo(4,H/2);g.fill();g.fillStyle='#1d5fd0';g.beginPath();g.moveTo(W/2,18);g.lineTo(W-18,H/2);g.lineTo(W/2,H-18);g.lineTo(18,H/2);g.fill();g.fillStyle='#fff';g.font='800 120px Barlow,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('P',W/2,H/2+6)},1,1);
  const pm=new THREE.MeshStandardMaterial({map:pt,transparent:true,alphaTest:.5,side:THREE.DoubleSide,roughness:.4});
  for(const [x,z] of [[22,96],[62,90],[90,30],[176,90],[186,104],[60,38]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.6,8),M('#9aa1a8',{metalness:.7,roughness:.35}));p.position.set(x,1.3,z);p.castShadow=true;add(p);const sg=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),pm);sg.position.set(x,2.75,z);sg.rotation.y=.4;add(sg)}
  // lastik izleri
  const sk=ctex(512,64,(g,W,H)=>{g.clearRect(0,0,W,H);for(const y of [14,50]){for(let i=0;i<220;i++){g.fillStyle='rgba(15,15,15,'+(.08+rnd()*.12)+')';g.fillRect(rnd()*W,y-6+rnd()*12,3+rnd()*10,1+rnd()*2)}}},1,1);
  const skm=new THREE.MeshBasicMaterial({map:sk,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const skid=(cx,cz,r,a0,a1)=>{const n=20,pts=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;pts.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}const pos=[],uv=[],idx=[];const w=.9;let L=0;for(let i=0;i<=n;i++){const p=pts[i],q2=pts[Math.min(n,i+1)],o=pts[Math.max(0,i-1)];let dx=q2[0]-o[0],dz=q2[1]-o[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(i)L+=Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]);pos.push(p[0]-dz*w,.008,p[1]+dx*w,p[0]+dz*w,.008,p[1]-dx*w);uv.push(L/8,0,L/8,1);if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
   const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));gg.setIndex(idx);const m=new THREE.Mesh(gg,skm);m.renderOrder=1;m.userData.guide=1;add(m)};
  skid(50,12,6,0,2.2);skid(105,8,5,-.4,1.8);skid(66,48,9,3.4,4.6);skid(140,74,12,3.3,4.2);skid(25,76,14,4.9,5.7);skid(160,30,4,1,3.5);skid(215,30,6,.3,2.4);skid(270,90,5,2,4.4);
 }
 // reklam panoları (binaların cephesinde)
 {const spd=(g,cx,cy,r,n)=>{g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle='#e3262e';g.lineWidth=r*.18;g.beginPath();g.arc(cx,cy,r*.88,0,7);g.stroke();g.fillStyle='#111';g.font='900 '+r*1.05+'px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(n,cx,cy+r*.06)};
  const belt=(g,cx,cy,r)=>{g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle='#9aa7b8';g.beginPath();g.roundRect(cx-r*.46,cy-r*.62,r*.92,r*1.18,r*.2);g.fill();g.fillStyle='#1557d6';g.beginPath();g.arc(cx,cy-r*.36,r*.2,0,7);g.fill();g.beginPath();g.roundRect(cx-r*.32,cy-r*.12,r*.64,r*.62,r*.16);g.fill();g.strokeStyle='#f5b301';g.lineWidth=r*.13;g.lineCap='round';g.beginPath();g.moveTo(cx-r*.24,cy-r*.1);g.lineTo(cx+r*.26,cy+r*.44);g.stroke();g.fillStyle='#13223f';g.beginPath();g.roundRect(cx+r*.16,cy+r*.36,r*.2,r*.14,r*.04);g.fill()};
  const sig=(g,cx,cy,r)=>{g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle='#f5a300';for(const d of [-1,1]){g.beginPath();g.moveTo(cx+d*r*.78,cy);g.lineTo(cx+d*r*.22,cy-r*.42);g.lineTo(cx+d*r*.22,cy+r*.42);g.closePath();g.fill()}g.fillStyle='#13223f';g.beginPath();g.ellipse(cx,cy,r*.16,r*.26,0,0,7);g.fill()};
  const AD=[
  (g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);tri(g,0,H-36,W,36);puMark(g,40,110,120,false);fitT(g,'Direksiyon sınavına gerçek parkurlarda hazırlan','#13223f',700,46,44,212,W-80);fitT(g,'B · A2 · C · D · CE','#1557d6',800,40,44,256,W-80)},
  (g,W,H)=>{g.fillStyle='#1557d6';g.fillRect(0,0,W,H);tri(g,0,H-30,W,30);fitT(g,'EMNİYET KEMERİNİ TAK','#fff',800,100,40,100,W-300);fitT(g,'Kemer hayat kurtarır. Önce kemer, sonra kontak.','#cfe0ff',600,44,40,190,W-300);belt(g,W-140,140,105);puMark(g,40,248,44,true)},
  (g,W,H)=>{g.fillStyle='#d8262e';g.fillRect(0,0,W,H);tri(g,0,H-30,W,30);fitT(g,'SİNYAL VER, AYNANA BAK','#fff',800,96,40,100,W-300);fitT(g,'Her manevradan önce: ayna, sinyal, kör nokta.','#ffe3e3',600,44,40,190,W-300);sig(g,W-140,140,105);puMark(g,40,248,44,true)},
  (g,W,H)=>{g.fillStyle='#f5b301';g.fillRect(0,0,W,H);tri(g,0,H-30,W,30);fitT(g,'HIZ SINIRINA UY','#13223f',800,104,40,100,W-300);fitT(g,'Acele etme, hayat bekler.','#13223f',600,48,40,190,W-300);spd(g,W-140,140,105,'50');puMark(g,40,248,44,false,'#ffffff')}];
  const fitT=(g,t,c,w,fs,x,y,mw)=>{g.fillStyle=c;g.textAlign='left';g.textBaseline='middle';g.font=w+' '+fs+'px "Barlow Condensed",Arial';const m=g.measureText(t).width;if(m>mw){fs*=mw/m;g.font=w+' '+fs+'px "Barlow Condensed",Arial'}g.fillText(t,x,y)};
  const adM=AD.map(()=>new THREE.MeshStandardMaterial({color:'#fff',roughness:.55,emissive:'#ffffff',emissiveIntensity:.12})),mats=adM.slice();
  const paint=img=>AD.forEach((f,i)=>{const mats=adM;const c=document.createElement('canvas');c.width=1024;c.height=320;f(c.getContext('2d'),1024,320,img);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;mats[i].map=t;mats[i].emissiveMap=t;mats[i].needsUpdate=true});
  paint(null);
  mats.splice(1,0,panoMat(0));mats.splice(3,0,panoMat(1));
 const frame=M('#23272d',{metalness:.5,roughness:.5});let k=0;
  for(const [x,z,w,h,d] of BLD){let fx,fz,ry,fw;if(x<0){fx=x+w/2+.25;fz=z;ry=PI/2;fw=d}else if(x>300){fx=x-w/2-.25;fz=z;ry=-PI/2;fw=d}else if(z<0){fx=x;fz=z+d/2+.25;ry=0;fw=w}else{fx=x;fz=z-d/2-.25;ry=PI;fw=w}
   const bw=fw*.86,bh=bw/3.2,y=Math.min(h-bh/2-1.5,Math.max(bh/2+3,h*.62));
   const g=new THREE.Group();g.position.set(fx,y,fz);g.rotation.y=ry;
   const p=new THREE.Mesh(new THREE.PlaneGeometry(bw,bh),mats[k++%mats.length]);p.position.z=.12;g.add(p);
   const fr=new THREE.Mesh(new THREE.BoxGeometry(bw+.5,bh+.5,.2),frame);g.add(fr);
   for(const sx of [-.33,0,.33]){const l=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.6),M('#3a3f45',{emissive:'#fff4c0',emissiveIntensity:.6}));l.position.set(sx*bw,bh/2+.35,.45);g.add(l)}
   add(g)}}
 tepeler();
 // aydınlatma direkleri
 for(const [x,z] of [[-2,30],[-2,90],[60,-2],[130,-2],[174,40],[174,110],[60,118],[130,118],[186,30],[186,110],[240,-2],[298,50],[240,114]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.09,.14,9,8),fm);p.position.set(x,4.5,z);p.castShadow=true;add(p);box(.9,.18,.4,M('#dfe3e6',{emissive:'#555'}),x,9,z)}
 // park alanı tabelası (logo)
 const bt=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.45});const bb=new THREE.Mesh(new THREE.PlaneGeometry(16,5),bt);bb.position.set(120,6.2,-6.4);add(bb);box(16.6,5.6,.3,M('#2b2f35'),120,6.2,-6.65);box(.4,6,.4,fm,114,3,-6.7);box(.4,6,.4,fm,126,3,-6.7);
 {const c=document.createElement('canvas');c.width=1024;c.height=320;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1024,320);g.fillStyle='#1557d6';g.fillRect(0,0,1024,26);tri(g,0,290,1024,30);puMark(g,46,118,140,false);g.fillStyle='#1557d6';g.font='800 62px "Barlow Condensed",Arial';g.textBaseline='middle';g.textAlign='left';g.fillText('SÜRÜŞ EĞİTİM PARKURU',52,246);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;bt.map=t;bt.needsUpdate=true}
 // alan tabelaları
 const at=(txt,x,z,col)=>{const t=signTex([[txt,'800 92px']],col,'#fff',1024,160);const p=new THREE.Mesh(new THREE.PlaneGeometry(14,2.2),new THREE.MeshStandardMaterial({map:t,roughness:.5}));p.position.set(x,4.2,z);add(p);box(14.3,2.5,.2,M('#2b2f35'),x,4.2,z-.12);box(.25,4,.25,fm,x-6,2,z-.15);box(.25,4,.25,fm,x+6,2,z-.15)};
 at('OTOMOBİL (B) SINAV ALANI',60,121.5,'#0b57c6');at('MOTOSİKLET (A2) SINAV ALANI',242,117.5,'#e3262e');
 buildParkurlar();
 buildSehir();
 buildAgir();
 bayDecor();
 flushTrees();
 mergeStatic();
 {const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.04,.04,2.1,6),new THREE.MeshStandardMaterial({color:'#8a9199',metalness:.6,roughness:.4}),POSTS.length);const m4=new THREE.Matrix4();POSTS.forEach((p,i)=>{m4.makeTranslation(p[0],1.05,p[1]);im.setMatrixAt(i,m4)});im.castShadow=true;add(im)}
}

/* =================== PARKURLAR (geometri) =================== */
function buildParkurlar(){
 bayBegin('aracbilgi');
 const fm=new THREE.MeshStandardMaterial({color:'#8a9199',metalness:.6,roughness:.4});
 solid(2,92,12,100,3.1,MAT.wall,'build');box(11,.25,9,M('#7d8790'),7,3.2,96);
 const win=M('#4b6a82',{metalness:.4,roughness:.15});box(7,1.3,.06,win,7,1.9,100.04);box(.06,1.3,5,win,12.04,1.9,96);
 const st=signTex([['SINAV KOMİSYONU','800 70px'],['DİREKSİYON SINAV ALANI','700 44px']],'#0b57c6','#fff',512,200);const sp=new THREE.Mesh(new THREE.PlaneGeometry(6,2.3),new THREE.MeshStandardMaterial({map:st,roughness:.5}));sp.position.set(7,4.6,100.2);add(sp);box(.15,1.4,.15,fm,4.5,3.9,100.1);box(.15,1.4,.15,fm,9.5,3.9,100.1);
 [[24,92,0,'#2f5fa8'],[28,92,0,'#9aa1a8'],[32,92,0,'#7a1e22'],[36,92,0,'#e8e8e6'],[40,92,0,'#2c2f33']].forEach(([x,z,a,c])=>{const car=decorCar(c);car.position.set(x,0,z);car.rotation.y=-a;add(mergeGroup(car))});
 [[48,96,-PI/2],[48,99.5,-PI/2]].forEach(([x,z,a])=>{const c=decorCar('#a30c14');c.position.set(x,0,z);c.rotation.y=-a;add(mergeGroup(c))});
 for(let i=0;i<=6;i++)paint(22+i*4,89.5,22+i*4,94.5,MAT.wht,null,false,.12);
 bayEnd();
 // ---- RAMPA ----
 bayBegin('rampa');
 const H=RAMP.H,rw=RAMP.x2-RAMP.x1,rl=RAMP.zBot-RAMP.zTop,ra=Math.atan2(H,rl);
 const pm=MAT.asph.clone();pm.map=TX.asph.clone();pm.map.needsUpdate=true;pm.map.repeat.set(rw/7,18/7);pm.roughnessMap=null;
 const plat=new THREE.Mesh(new THREE.BoxGeometry(rw+1.2,H,18.5),[MAT.wall,MAT.wall,pm,MAT.wall,MAT.wall,MAT.wall]);plat.position.set((RAMP.x1+RAMP.x2)/2,H/2,(11.5+RAMP.zTop)/2);plat.castShadow=plat.receiveShadow=true;add(plat);
 const rm2=pm.clone();rm2.map=TX.asph.clone();rm2.map.needsUpdate=true;rm2.map.repeat.set(rw/7,Math.hypot(rl,H)/7);
 const rmp=new THREE.Mesh(new THREE.BoxGeometry(rw+1.2,.4,Math.hypot(rl,H)),[MAT.wall,MAT.wall,rm2,MAT.wall,MAT.wall,MAT.wall]);rmp.position.set((RAMP.x1+RAMP.x2)/2,H/2-.2*Math.cos(ra),(RAMP.zTop+RAMP.zBot)/2);rmp.rotation.x=ra;rmp.castShadow=rmp.receiveShadow=true;add(rmp);
 // dolgu altı (yan yüzler)
 const sideShape=new THREE.Shape();sideShape.moveTo(0,0);sideShape.lineTo(rl,0);sideShape.lineTo(0,H);sideShape.lineTo(0,0);
 for(const x of [RAMP.x1-.6,RAMP.x2+.6-.01]){const g=new THREE.ShapeGeometry(sideShape);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:TX.wall,side:THREE.DoubleSide,roughness:.9}));m.rotation.y=-PI/2;m.position.set(x,0,RAMP.zTop);add(m)}
 // korkuluk duvarları
 for(const x of [RAMP.x1-.55,RAMP.x2+.55]){const w=box(.3,.9,18.5,MAT.wall,x,H+.45,(11.5+RAMP.zTop)/2);const w2=box(.3,.9,Math.hypot(rl,H),MAT.wall,x,H/2+.45,(RAMP.zTop+RAMP.zBot)/2);w2.rotation.x=ra;
  OBST.push({cx:x,cz:(11.5+RAMP.zBot)/2,hx:.15,hz:(RAMP.zBot-11.5)/2,rot:0,kind:'wall',lvl:'rampa'})}
 box(rw+1.2,1,.4,MAT.wall,(RAMP.x1+RAMP.x2)/2,H+.5,11.6);OBST.push({cx:11,cz:11.6,hx:3.6,hz:.2,rot:0,kind:'wall',lvl:'rampa'});
 paint(RAMP.x1,15,RAMP.x2,15,MAT.yel,null,false,.18);paint(RAMP.x1,23,RAMP.x2,23,MAT.yel,null,false,.18);decal('DUR',11,19,3.4,1.7,0,'#ffc21a');
 paint(RAMP.x1+.1,46,RAMP.x1+.1,58,MAT.wht,'rampa',true);paint(RAMP.x2-.1,46,RAMP.x2-.1,58,MAT.wht,'rampa',true);
 for(let z=33;z<45;z+=3.2){const y=hAt(11,z)+.03;const ch=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.18),MAT.wht);ch.rotation.set(-PI/2+ra,0,.6);ch.position.set(10.3,y,z);add(ch);const ch2=ch.clone();ch2.rotation.z=-.6;ch2.position.x=11.7;add(ch2)}
 decal('%12',11,47.5,2.2,1.1,0,'#ffffff');
 const rs=signTex([['EĞİMDE','800 64px'],['KALKIŞ','800 80px']],'#ffc21a','#111',256,256);const rsm=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshStandardMaterial({map:rs}));rsm.position.set(15.6,1.9,50);rsm.rotation.y=-PI/2+.5;add(rsm);box(.08,1.4,.08,M('#888'),15.6,.7,50);
 bayEnd();
 // ---- PARALEL PARK ----
 bayBegin('paralel');
 sidewalk(20,9.5,64,14,'s','paralel');
 paint(38,14,38,16.5,MAT.yel,'paralel',true);paint(45.6,14,45.6,16.5,MAT.yel,'paralel',true);paint(38,16.5,45.6,16.5,MAT.yel,null,false);
 cone(37.6,16.9,'paralel');cone(46,16.9,'paralel');cone(37.6,14.35,'paralel');cone(46,14.35,'paralel');
 paint(20,23,64,23,MAT.wht,'paralel',true);paint(20,18.8,64,18.8,MAT.wht,null,false,.12,1.5);
 decal('P',42,15.2,1.6,1.6,0,'#ffc21a');
 {const id='paralel';const tracks=(P,col)=>{for(const side of [-.78,.78]){const p=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;p.push([P[i][0]-dz/l*side,P[i][1]+dx/l*side])}const q=[];for(let i=0;i<p.length-1;i++)for(let t=0;t<1;t+=.2)q.push([p[i][0]+(p[i+1][0]-p[i][0])*t,p[i][1]+(p[i+1][1]-p[i][1])*t]);q.push(p[p.length-1]);guidePath(q,id,col)}};
  GSTEP=[0,1];guidePath([[60,18.3],[36.4,18.3]],id,'#a3e635');guideArrow(50,18.3,-PI/2,id);guideArrow(42,18.3,-PI/2,id);guideZone(35.9,17.4,37,19.2,'#ef4444',id);
  GSTEP=[2,3];tracks([[36.37,18.3],[36.6,18.37],[37.09,18.48],[37.64,18.51],[38.21,18.46],[38.79,18.32],[39.22,18.14]],'#22d3ee');guideText('TAM SAĞ',37.6,19.7,2.4,.8,PI,'#22d3ee',id);
  GSTEP=[4,5];tracks([[39.22,18.14],[39.5,17.85],[39.84,17.49],[40.21,17.11]],'#facc15');guideText('DÜZ',40.4,18.5,1.6,.8,PI,'#facc15',id);
  GSTEP=[6];tracks([[40.21,17.11],[40.31,16.91],[40.52,16.56],[40.84,16.16],[41.24,15.78],[41.73,15.44],[42.18,15.22]],'#22d3ee');guideText('TAM SOL',43.6,17.6,2.4,.8,PI,'#22d3ee',id);
  GSTEP=null;guideZone(38.1,14.02,45.6,14.55,'#facc15',id);guideText('TEKERLER BURAYA (30–50 cm)',41.8,14.95,3.6,.45,PI,'#facc15',id);
  GSTEP=[1];stopMarker(37.6,16.9,'KELEBEK CAM HİZASI – DUR',id);
  GSTEP=[3];stopMarker(46,14.35,'SOL AYNADA 2. DUBA – DUR',id,'#ff5a3c');
  GSTEP=[5];stopMarker(37.6,16.9,'DUBA SAĞ ÖN ÇAMURLUKTA – DUR',id,'#ff5a3c');
  GSTEP=[6];stopMarker(42.2,14.3,'PARALEL OL – DUR',id,'#22c55e');
  GSTEP=[8];tracks([[41.8,15.2],[42.6,15.2],[43.4,15.2]],'#facc15');guideArrow(43.0,15.2,PI/2,id);guideText('DÜZ GERİ',41.8,17.6,2.2,.8,PI,'#facc15',id);stopMarker(46,14.35,'ARKA DUBAYA YAKLAŞ – DUR',id,'#ff5a3c');GSTEP=[9];guidePath([[43.2,15.4],[41.2,15.6],[39.6,16.4],[38.4,17.5],[36.9,18.2],[32,18.4]],id,'#a3e635');guideArrow(39.4,16.6,-PI/2-.55,id);guideText('SOLA SİNYAL · TAM SOL · İLERİ',36,20.4,4.2,.7,PI,'#a3e635',id);GSTEP=[10];stopMarker(37.6,16.9,'SAĞ AYNA DUBAYI GEÇİNCE SAĞA DÜZELT',id,'#22c55e');guidePath([[36.9,18.2],[27,18.4]],id,'#a3e635');guideArrow(30,18.3,-PI/2,id);GSTEP=null}
 bayEnd();
 // ---- L PARK (yol + dik cep) ----
 bayBegin('lpark');
 const LY=MAT.yel;paint(64,15,100,15,LY,'lpark',true);paint(64,21,78,21,LY,'lpark',true);paint(81.4,21,100,21,LY,'lpark',true);
 paint(78,21,78,27.5,LY,'lpark',true);paint(81.4,21,81.4,27.5,LY,'lpark',true);paint(78,27.5,81.4,27.5,LY,'lpark',true);paint(64,18,74,18,MAT.wht,null,false,.12,.8);
 for(const [x,z] of [[64,15],[64,21],[72,15],[90,15],[100,15],[100,21],[78,21],[81.4,21],[78,27.5],[81.4,27.5],[85.4,21.35],[75,17.5]])cone(x,z,'lpark');
 decal('L PARK',70,23.2,3.4,1.1,0,'#ffffff');decal('P',79.7,25.6,1.4,1.4,0,'#ffc21a');
 {const id='lpark';GSTEP=[0];
  // 1) ileri çıkış yolu + DUR
  guidePath([[66,18.9],[84.4,18.9]],id,'#a3e635');guideArrow(72,18.9,PI/2,id);guideArrow(78,18.9,PI/2,id);
  guideZone(84.0,16.2,84.9,21.6,'#ef4444',id);guideText('DUR',86.4,18.9,2.6,1.1,PI/2,'#ef4444',id);
  GSTEP=[0,1];hintPost(85.8,15.4,'1 · DUR',id);GSTEP=[1,2,3];
  // 2) geri dönüş: arka teker izleri
  const TR=[[84.48,18.9],[84.33,18.85],[84.07,18.78],[83.69,18.71],[83.17,18.67],[82.53,18.73],[81.8,18.93],[81.09,19.29],[80.46,19.78],[79.96,20.4],[79.72,20.9],[79.69,21.8],[79.69,23],[79.7,24.2],[79.7,25.1]];
  for(const side of [-.78,.78]){const p=[];for(let i=0;i<TR.length;i++){const a=TR[Math.max(0,i-1)],b=TR[Math.min(TR.length-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;p.push([TR[i][0]-dz/l*side,TR[i][1]+dx/l*side])}
   const q=[];for(let i=0;i<p.length-1;i++)for(let t=0;t<1;t+=.25)q.push([p[i][0]+(p[i+1][0]-p[i][0])*t,p[i][1]+(p[i+1][1]-p[i][1])*t]);q.push(p[p.length-1]);guidePath(q,id)}
  guideArrow(82.0,18.85,-PI/2-.5,id);guideArrow(80.0,20.4,-PI+.5,id);guideArrow(79.7,23.4,PI,id);
  guideText('TAM SAĞ',83.0,20.6,2.4,.8,0,'#22d3ee',id);
  GSTEP=[1,2];hintPost(83.3,23.6,'2 · AYNA',id);GSTEP=[2,3,4];
  // 3) 30–50 cm durma şeridi
  guideZone(78.15,26.65,81.25,27.38,'#22c55e',id);guideText('30–50 cm',79.7,26.2,1.9,.6,0,'#22c55e',id);hintPost(77.2,27.0,'3 · DUR',id);
  // 4) çıkış
  const ex=[[79.7,24],[79.7,21.2]];for(let t=0;t<=1.001;t+=1/14){const a=PI-t*PI/2;ex.push([83.3+Math.cos(a)*3.6,21.2-Math.sin(a)*3.6+0])}ex.push([96,17.6]);GSTEP=[0];stopMarker(85.4,21.35,'SAĞ AYNA DUBADA – DUR',id,'#ff5a3c');GSTEP=[2];stopMarker(78.0,21.4,'SAĞ AYNADA KÖŞE',id);GSTEP=[3];stopMarker(79.7,27.0,'30–50 cm – DUR',id,'#22c55e');GSTEP=[5];guidePath(ex,id,'#a3e635');guideArrow(88,17.6,PI/2,id);guideArrow(79.7,22.6,0,id);GSTEP=null}
 bayEnd();
 // ---- U DÖNÜŞÜ ----
 bayBegin('udonus');
 paint(108,10,108,40,MAT.yel,'udonus',true);paint(116,10,116,40,MAT.yel,'udonus',true);paint(108,10,116,10,MAT.yel,'udonus',true);paint(112,21.4,112,40,MAT.wht,null,false,.12,1);
 for(const [x,z] of [[108,10],[116,10],[108,19],[116,19],[112,26],[112,30],[112,32.5],[112,34],[112,38]])cone(x,z,'udonus');
 decal('8 m',112,11.3,2,1,0,'#ffc21a');decal('9 m',109.4,14.5,2,1,PI/2,'#ffc21a');
 bayEnd();
 // ---- ANİ FREN ----
 bayBegin('anifren');
 paint(26,63,152,63,MAT.wht,'anifren',true);paint(26,67,152,67,MAT.wht,'anifren',true);
 for(let x=40;x<150;x+=10)decal('▶',x,65,1.2,1,-PI/2,'#ffffff');
 decal('30',60,65,2.2,1.6,-PI/2,'#ffc21a');solid(152,62.5,153,67.5,1,MAT.wall,'wall');for(const z of [63.6,65,66.4])cone(151.2,z,'anifren');
 bayEnd();
 // ---- 25 m GERİ ----
 bayBegin('geri25');
 paint(28,75,94,75,MAT.wht,'geri25',true);paint(28,79,94,79,MAT.wht,'geri25',true);paint(47.95,75,47.95,79,MAT.yel,null,false,.22);decal('25 m',50.5,77,2.6,1.2,-PI/2,'#ffc21a');
 paint(73.07,75,73.07,79,MAT.wht,null,false,.18);decal('BAŞLA',70.6,77,2.4,1,-PI/2,'#ffffff');
 for(const x of [73.07,47.95])for(const z of [74.5,79.5])cone(x,z,'geri25');
 bayEnd();
 // ---- MOTOSİKLET ----
 bayBegin('mslalom');for(let i=0;i<6;i++)cone(104+i*5,100,'mslalom');{const p=[];for(let x=97;x<=133;x+=.25){const k=x<101.5?0:x>131.5?0:Math.sin((x-101.5)/5*PI)*1.45;const e=x<101.5?(x-97)/4.5:x>131.5?1-(x-131.5)/1.5:1;p.push([x,100-k*Math.min(1,Math.max(0,e))*(1)])}guidePath(p,'mslalom')}decal('SLALOM',100,103.6,3.6,1.1,0,'#ffffff');
 bayEnd();bayBegin('msekiz');paint(126,69.5,144,69.5,MAT.yel,'msekiz',true);paint(126,69.5,126,80.5,MAT.yel,'msekiz',true);paint(144,69.5,144,80.5,MAT.yel,'msekiz',true);paint(126,80.5,133,80.5,MAT.yel,'msekiz',true);paint(137,80.5,144,80.5,MAT.yel,'msekiz',true);
 {const LM=t=>{const d=1+Math.sin(t)**2;return [135+7.2*Math.cos(t)/d,75+7.2*1.45*Math.sin(t)*Math.cos(t)/d]};const p=[];for(let i=0;i<=160;i++)p.push(LM(i/160*TAU));guidePath(p,'msekiz');guidePath([[135,87],[135,79.6]],'msekiz','#a3e635');
 for(const t of [0,PI,PI/2+.0001,3*PI/2-.3]){const q=LM(t),r=LM(t+.05);guideArrow(q[0],q[1],Math.atan2(r[0]-q[0],-(r[1]-q[1])),'msekiz')}guideArrow(135,82.5,PI,'msekiz');decal('1',131,75+1.6,1,1,0,'#22d3ee');decal('2',139,75+1.6,1,1,0,'#22d3ee')}
 cone(131,75,'msekiz');cone(139,75,'msekiz');decal('8',135,84,1.4,1.4,0,'#ffc21a');
 bayEnd();bayBegin('mcizgi');const sm=new THREE.Mesh(new THREE.PlaneGeometry(20,.6),M('#ffc21a',{roughness:.55,emissive:'#3a2a00',polygonOffset:true,polygonOffsetFactor:-2}));sm.rotation.x=-PI/2;sm.position.set(110,.012,88);add(sm);decal('20 m',110,89.8,2.2,1,0,'#ffffff');
 bayEnd();bayBegin('mfren');paint(96,108,152,108,MAT.wht,'mfren',true);paint(96,111,152,111,MAT.wht,'mfren',true);paint(128,108,128,111,MAT.yel,null,false,.2);paint(140,108,140,111,MAT.red,null,false,.25);decal('FREN',131,109.5,2.4,1.1,-PI/2,'#ffc21a');
 bayEnd();bayBegin('mdonus');paint(146,82,146,104,MAT.yel,'mdonus',true);paint(154,82,154,104,MAT.yel,'mdonus',true);paint(146,82,154,82,MAT.yel,'mdonus',true);paint(150,91.3,150,104,MAT.wht,null,false,.12,1);
 for(const [x,z] of [[146,82],[154,82],[146,91],[154,91]])cone(x,z,'mdonus');decal('8 m',150,83.3,2.2,1,0,'#ffc21a');
 bayEnd();
}

/* =================== ARAÇ MODELLERİ =================== */
function plateTex(txt){return ctex(256,64,(g,W,H)=>{g.fillStyle='#f7f7f7';g.fillRect(0,0,W,H);g.fillStyle='#1747a6';g.fillRect(0,0,30,H);g.fillStyle='#fff';g.font='700 18px Arial';g.textAlign='center';g.fillText('TR',15,52);g.fillStyle='#111';g.font='800 42px "Barlow Condensed",Arial';g.textBaseline='middle';g.fillText(txt,W/2+14,H/2+3);g.strokeStyle='#111';g.lineWidth=3;g.strokeRect(1,1,W-2,H-2)},1,1)}
let roofTex=null,sideTex=null;
const REAL={scene:null},REAL2={scene:null};
function loadReal2(){new THREE.GLTFLoader().load('models/car2.json',gl=>{const sc=gl.scene;sc.updateMatrixWorld(true);
 // yönlendir + ölçekle: uzun eksen z, ön -z, boy 4.2 m
 const root=new THREE.Group();root.add(sc);let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());if(sz.x>sz.z)sc.rotation.y=PI/2;root.updateMatrixWorld(true);
 let hc=null;sc.traverse(m=>{if(m.isMesh&&m.material.name==='Material.106'){const c=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3());hc=c}});if(hc&&hc.z>0){sc.rotation.y+=PI;root.updateMatrixWorld(true)}
 b=new THREE.Box3().setFromObject(root);sz=b.getSize(new THREE.Vector3());const k=4.2/sz.z;root.scale.setScalar(k);root.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);root.updateMatrixWorld(true);
 REAL2.scene=root;if(SET.body==='r2'){rebuildCar();if(state.mode==='garage')renderGar()}},undefined,()=>{})}
function seatSign(g,z){ // tavan tabelasını gerçek tavanın üstüne oturt: tabela altındaki köşe noktalarının en yükseği
 if(!g.sign)return;g.updateMatrixWorld(true);const skip=new Set([g.sign,g.signBase].concat(g.decals||[],g.pdecals||[]));const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();const v=new THREE.Vector3();let y=0;
 g.traverse(m=>{if(!m.isMesh||skip.has(m)||!m.visible)return;const pa=m.geometry&&m.geometry.attributes.position;if(!pa)return;const arr=pa.array||(pa.data&&pa.data.array),dn=!pa.normalized?1:arr instanceof Int16Array?1/32767:arr instanceof Uint16Array?1/65535:arr instanceof Int8Array?1/127:arr instanceof Uint8Array?1/255:1;for(let i=0;i<pa.count;i+=2){v.fromBufferAttribute(pa,i).multiplyScalar(dn).applyMatrix4(m.matrixWorld).applyMatrix4(inv);if(v.y<3&&Math.abs(v.x)<.6&&Math.abs(v.z-z)<.6&&v.y>y)y=v.y}});
 if(!y)return;g.signBase.position.set(0,y+.02,z);g.sign.position.set(0,y+.04+.15,z)}
function projDecals(g,isPaint,cy,cz,W,Hd){if(!g.decals)return;g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();const meshes=[];g.traverse(m=>{if(m.isMesh&&isPaint(m))meshes.push(m)});if(!meshes.length)return;
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),e1=new THREE.Vector3(),e2=new THREE.Vector3(),n=new THREE.Vector3();
 for(const d of g.decals){const side=Math.sign(d.position.x)||1;const P=[],UV=[],T=[];
  for(const m of meshes){const mw=new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld);const geo=m.geometry,pa=geo.attributes.position,idx=geo.index;const tc=idx?idx.count/3:pa.count/3;
   for(let t=0;t<tc;t++){const i0=idx?idx.getX(t*3):t*3,i1=idx?idx.getX(t*3+1):t*3+1,i2=idx?idx.getX(t*3+2):t*3+2;
    a.fromBufferAttribute(pa,i0).applyMatrix4(mw);b.fromBufferAttribute(pa,i1).applyMatrix4(mw);c.fromBufferAttribute(pa,i2).applyMatrix4(mw);
    if(a.x*side<.15||b.x*side<.15||c.x*side<.15)continue;
    const y0=Math.min(a.y,b.y,c.y),y1=Math.max(a.y,b.y,c.y),z0=Math.min(a.z,b.z,c.z),z1=Math.max(a.z,b.z,c.z);
    if(y1<cy-Hd/2||y0>cy+Hd/2||z1<cz-W/2||z0>cz+W/2)continue;
    e1.subVectors(b,a);e2.subVectors(c,a);n.crossVectors(e1,e2).normalize();if(n.x*side<.5)continue;
    T.push((a.x+b.x+c.x)/3*side);for(const v of [a,b,c]){P.push(v.x+n.x*.012,v.y+n.y*.012,v.z+n.z*.012);UV.push(.5-(v.z-cz)*side/W,.5+(v.y-cy)/Hd)}}}
  if(!P.length)continue;{const srt=T.slice().sort((p,q)=>p-q),md=srt[srt.length>>1];const P2=[],U2=[];T.forEach((t,i)=>{if(Math.abs(t-md)<.09){for(let j=0;j<9;j++)P2.push(P[i*9+j]);for(let j=0;j<6;j++)U2.push(UV[i*6+j])}});P.length=0;UV.length=0;for(const v of P2)P.push(v);for(const v of U2)UV.push(v)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));geo.computeVertexNormals();
  const mat=d.material.clone();mat.depthWrite=false;mat.polygonOffset=true;mat.polygonOffsetFactor=-4;if(mat.map){mat.map=mat.map.clone();mat.map.wrapS=mat.map.wrapT=THREE.ClampToEdgeWrapping;mat.map.needsUpdate=true}
  const dm=new THREE.Mesh(geo,mat);dm.renderOrder=2;g.add(dm);d.visible=false;(g.pdecals=g.pdecals||[]).push(dm)}}
function realify2(g,paint_,nPre){const pre=g.children.slice(0,nPre);for(const o of pre)g.remove(o);
 if(g.hood)g.hood.children.forEach(o=>o.visible=false);if(g.trunk)g.trunk.children.forEach(o=>o.visible=false);if(g.dash)g.dash.visible=false;if(g.cluster)g.cluster.visible=false;
 const root=REAL2.scene.clone(true);g.add(root);g.updateMatrixWorld(true);
 const glass=new THREE.MeshPhysicalMaterial({color:'#0b1116',metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.5,transparent:true,opacity:.7});
 const wheelMs=[];root.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;const mn=m.material.name;
  if(mn==='2.009'){m.material=paint_.clone();g.paintM=m.material}else if(mn==='Material.105')m.material=g.tail;else if(mn==='Material.104')m.material=glass;
  else if(mn==='Material.106')m.material=new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#fff6dd',emissiveIntensity:.8});
  let p=m;while(p&&p!==root){if(/^sedan_fl/.test(p.name||'')){wheelMs.push(m);break}p=p.parent}});
 g.wheels=[];g.fwheels=[];const quads={};
 for(const m of wheelMs){const c=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3());g.worldToLocal(c);const q=(c.z<0?'F':'R')+(c.x<0?'L':'R');(quads[q]=quads[q]||{ms:[],c:new THREE.Vector3(),n:0});quads[q].ms.push(m);quads[q].c.add(c);quads[q].n++}
 for(const q in quads){const Q=quads[q];Q.c.divideScalar(Q.n);const piv=new THREE.Group();piv.position.copy(Q.c);g.add(piv);const sp=new THREE.Group();piv.add(sp);g.updateMatrixWorld(true);for(const m of Q.ms)sp.attach(m);g.wheels.push(sp);if(q[0]==='F')g.fwheels.push(piv)}
 g.rev.color.set('#dcdcdc');let top=0,hw=0;root.traverse(m=>{if(m.isMesh&&m.material===g.paintM){const bb=new THREE.Box3().setFromObject(m);top=Math.max(top,bb.max.y);hw=Math.max(hw,bb.max.x)}});
 g.signZ=.1;
 if(g.decals)for(const d of g.decals){d.position.x=Math.sign(d.position.x)*(hw+.07);d.position.y=.74;d.position.z=.04;d.scale.setScalar(.84)}
 projDecals(g,m=>m.material===g.paintM,.66,.1,2.1,.53);
 g.real=true}
/* ---- ek gerçekçi araçlar (Sketchfab CC-BY, sıkıştırılmış) ---- */
// Tüm gövdeler fizik aracıyla (3,86 m) aynı boya ölçeklenir: parkur talimatları (ayna/duba hizaları) her araçta aynı noktaya denk gelir
const XCARS={fh:{f:'c_fairheaven',L:4.2},ng:{f:'c_negotiator',L:4.2,dz:-.5,dw:.95},kr:{f:'c_kiri',L:4.2,dz:-.45,dw:.95},ls:{f:'c_lasley',L:4.2,dz:-.1,dw:1},i2:{f:'x_i20',L:4.07,W:2.04,dz:-.17,dw:.9,dy:.55,ind:[.66,.70,.62,.95]},i3:{f:'x_i30',L:4.34,W:2.06,dz:-.26,dw:.95,dy:.58,ind:[.66,.70,.62,.95],caps:[[.615,-1,.05,0,.13,.5]],hub:.05,fp:.475},gf:{f:'x_golf',L:4.27,W:2.05,dz:-.22,dw:.92,dy:.58,ind:[.64,.68,.60,.90],caps:[[.63,-1,.075,0],[.86,1,.075,1]],hub:.045},hb:{f:'x_hatch',L:4.04,W:2.2,dz:-.2,dw:.9,dy:.6,ind:[.6,.7,.62,.92],fp:.36,rp:.765},p9:{f:'x_911',L:4.29,W:1.9,dz:-.12,dw:.8,dy:.56,ind:[.6,.38,.5,.56],hide:/^Object_(63|107)$/}};const XREAL={};
function xbox(o){const b=new THREE.Box3();o.traverse(m=>{if(m.isMesh&&m.visible)b.expandByObject(m)});return b}
function loadX(k){if(XREAL[k]||!XCARS[k]||!THREE.GLTFLoader)return;XREAL[k]='loading';new THREE.GLTFLoader().load('models/'+XCARS[k].f+'.glb',gl=>{const sc=gl.scene;const root=new THREE.Group();root.add(sc);root.updateMatrixWorld(true);
 let b=xbox(root),sz=b.getSize(new THREE.Vector3());if(sz.x>sz.z)sc.rotation.y=PI/2;root.updateMatrixWorld(true);
 let hz=0,hn=0;sc.traverse(m=>{if(m.isMesh&&/Headlights_UCB_Lights_and_Glass_0|_Headlights_/.test(m.name)&&!/Glass_UCB/.test(m.name)){hz+=xbox(m).getCenter(new THREE.Vector3()).z;hn++}});if(hn&&hz/hn>0){sc.rotation.y+=PI;root.updateMatrixWorld(true)}
 b=xbox(root);sz=b.getSize(new THREE.Vector3());{const u=XCARS[k].L/sz.z,wx=Math.min(u,(XCARS[k].W||1.76)/sz.x);root.scale.set(wx,u,u)}root.updateMatrixWorld(true);b=xbox(root);const c=b.getCenter(new THREE.Vector3());root.position.set(-c.x,-b.min.y,-c.z);root.updateMatrixWorld(true);
 XREAL[k]=root;if(SET.body===k){rebuildCar();if(state.mode==='garage')renderGar()}},undefined,()=>{XREAL[k]=null;if(SET.body===k){if(k!=='hb'&&aracHazir('hb')){SET.body='hb';toast('Araç yüklenemedi, tekrar dene','y');rebuildCar()}else rebuildCar(true);if(state.mode==='garage')renderGar()}})}
function splitX(m){const g0=m.geometry.index?m.geometry.toNonIndexed():m.geometry;const pa=g0.attributes.position,n=pa.count/3;const sides=[[],[]];const v=new THREE.Vector3();
 for(let t=0;t<n;t++){let x=0;for(let j=0;j<3;j++){v.fromBufferAttribute(pa,t*3+j).applyMatrix4(m.matrixWorld);x+=v.x}sides[x<0?0:1].push(t)}
 return sides.map(ts=>{const g=new THREE.BufferGeometry();for(const name in g0.attributes){const a=g0.attributes[name],is=a.itemSize,arr=new (a.array.constructor)(ts.length*3*is);ts.forEach((t,i)=>{for(let j=0;j<3*is;j++)arr[i*3*is+j]=a.array[t*3*is+j]});g.setAttribute(name,new THREE.BufferAttribute(arr,is,a.normalized))}return g})}
let _plateT=null;function plateTex(){return _plateT||(_plateT=ctex(512,112,(g,W,H)=>{g.fillStyle='#f4f4f1';g.fillRect(0,0,W,H);g.strokeStyle='#14171c';g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);g.fillStyle='#0b3fa8';g.fillRect(3,3,52,H-6);g.fillStyle='#fff';g.font='800 30px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('TR',29,H-26);g.fillStyle='#14171c';g.font='800 78px "Barlow Condensed",Arial';g.fillText('PARK USTASI',W/2+26,H/2+5)},1,1))}
function realifyX(g,paint_,nPre,k){const pre=g.children.slice(0,nPre);for(const o of pre)g.remove(o);
 if(g.hood)g.hood.children.forEach(o=>o.visible=false);if(g.trunk)g.trunk.children.forEach(o=>o.visible=false);if(g.dash)g.dash.visible=false;if(g.cluster)g.cluster.visible=false;if(g.swheel)g.swheel.visible=false;
 const root=XREAL[k].clone(true);g.add(root);g.updateMatrixWorld(true);
 const glass=new THREE.MeshPhysicalMaterial({color:'#0b1116',metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.5,transparent:true,opacity:.7});
 const head=new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#fff6dd',emissiveIntensity:.8});
 g.paintM=paint_.clone();g.ind=[[],[]];const wheelMs=[],blink=[];
 root.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;const nm=m.name||'',mn=(m.material&&m.material.name)||'';
  if(XCARS[k].hide&&XCARS[k].hide.test(nm))m.visible=false;
  else if(mn==='MeshyBody'){g.capM=paint_.clone();{const om=m.material;g.paintM.map=om.map;if(om.normalMap){g.paintM.normalMap=om.normalMap;g.paintM.normalScale.copy(om.normalScale)}if(om.roughnessMap){g.paintM.roughnessMap=om.roughnessMap;g.paintM.roughness=1}else g.paintM.roughness=.38;g.paintM.clearcoat=.35;g.paintM.clearcoatRoughness=.12}g.paintM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`#ifdef USE_MAP
 vec4 tc=mapTexelToLinear(texture2D(map,vUv));float tmx=max(tc.r,max(tc.g,tc.b)),tmn=min(tc.r,min(tc.g,tc.b));
 float tw=smoothstep(.22,.42,tmn)*(1.-smoothstep(.07,.18,tmx-tmn));diffuseColor.rgb=mix(tc.rgb,diffuse*mix(.9,1.,tmx),tw);
#endif`)};m.material=g.paintM;(g.drvHide=g.drvHide||[]).push(m)}
  else if(mn==='Liner'){(g.drvHide=g.drvHide||[]).push(m)}
  else if(/Bodymat|^Paint$/.test(mn))m.material=g.paintM;
  else if(/Badges|Carbadges|Numberplate|Numberplates/.test(nm+mn))m.visible=false;
  else if(/Brakelights/.test(nm))m.material=g.tail;else if(/Reverse/.test(nm))m.material=g.rev;
  else if(/Blinkers/.test(nm))blink.push(m);
  else if(/Headlights_UCB_Lights_and_Glass_0$|Bumper_Headlights/.test(nm))m.material=head;
  else if(/Transperent/.test(mn)&&!/Taillights_Glass|Headlights?_Glass/.test(nm))m.material=glass;
  const w=/Wheel[A-Za-z]*_(FL|FR|RL|RR)/.exec(nm);if(w)wheelMs.push([m,w[1]])});
 for(const m of blink){const parts=splitX(m);parts.forEach((geo,i)=>{const mat=new THREE.MeshStandardMaterial({color:'#5a3a00',emissive:'#000',roughness:.3});const mm=new THREE.Mesh(geo,mat);mm.matrixAutoUpdate=false;mm.matrix.copy(m.matrixWorld).premultiply(new THREE.Matrix4().copy(g.matrixWorld).invert());g.add(mm);g.ind[i].push(mat)});m.visible=false}
 g.wheels=[];g.fwheels=[];const quads={};
 for(const [m,q0] of wheelMs){const c=xbox(m).getCenter(new THREE.Vector3());g.worldToLocal(c);const q=(c.z<0?'F':'R')+(c.x<0?'L':'R');(quads[q]=quads[q]||{ms:[],c:new THREE.Vector3(),n:0});quads[q].ms.push(m);quads[q].c.add(c);quads[q].n++}
 for(const q in quads){const Q=quads[q];Q.c.divideScalar(Q.n);const piv=new THREE.Group();piv.position.copy(Q.c);g.add(piv);const sp=new THREE.Group();piv.add(sp);g.updateMatrixWorld(true);for(const m of Q.ms)sp.attach(m);g.wheels.push(sp);if(q[0]==='F')g.fwheels.push(piv)}
 let pb=new THREE.Box3();root.traverse(m=>{if(m.isMesh&&m.material===g.paintM)pb.expandByObject(m)});const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();pb.applyMatrix4(inv);
 const XC=XCARS[k],surf=(ox,oy,oz,dx,dz,only)=>{const rc=new THREE.Raycaster(),ms=[];root.traverse(m=>{if(m.isMesh&&m.visible&&(!only||only(m)))ms.push(m)});const o=g.localToWorld(new THREE.Vector3(ox,oy,oz)),d=new THREE.Vector3(dx,0,dz).transformDirection(g.matrixWorld);rc.set(o,d);rc.far=3*(g.getWorldScale(new THREE.Vector3()).x||1);const h=rc.intersectObjects(ms,false)[0];if(!h)return null;const n=h.face?h.face.normal.clone().transformDirection(h.object.matrixWorld):d.clone().negate();const gi=new THREE.Matrix4().copy(g.matrixWorld).invert();n.transformDirection(gi);if(n.x*dx+n.z*dz>0)n.negate();return {p:g.worldToLocal(h.point.clone()),n}};g.surf=surf;
 if(XC.ind&&!blink.length){blink.push(0);for(const [sx,f] of [[-1,1],[1,1],[-1,0],[1,0]]){const x=sx*XC.ind[f?0:2],y=XC.ind[f?1:3];const h=surf(x,y,f?pb.min.z-1:pb.max.z+1,0,f?1:-1);if(!h)continue;const mat=new THREE.MeshStandardMaterial({color:'#000',emissive:'#000',roughness:1,metalness:0,envMapIntensity:0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4});const b=new THREE.Mesh(new THREE.PlaneGeometry(.13,.04),mat);b.position.copy(h.p).addScaledVector(h.n,.008);b.lookAt(b.position.clone().add(h.n));g.add(b);g.ind[sx<0?0:1].push(mat)}blink.length=1}
 if(!blink.length)for(const [sx,f] of [[-1,1],[1,1],[-1,0],[1,0]]){const mat=new THREE.MeshStandardMaterial({color:'#5a3a00',emissive:'#000',roughness:.3});const b=new THREE.Mesh(new THREE.BoxGeometry(.1,.04,.04),mat);b.position.set(sx*(pb.max.x-.12),pb.min.y+(f?.32:.42),f?pb.min.z+.02:pb.max.z-.02);g.add(b);g.ind[sx<0?0:1].push(mat)}
 const hw=pb.max.x,X=XCARS[k],sc=X.L<4?.66:.8;g.signZ=(pb.min.z+pb.max.z)/2+.15;
 const dW=X.dw||1.75*sc,dH=dW/4,dY=X.dy!=null?pb.min.y+X.dy:pb.min.y+(pb.max.y-pb.min.y)*.4,dZ=(pb.min.z+pb.max.z)/2+(X.dz!=null?X.dz:.02);
 if(g.decals)for(const d of g.decals){d.position.x=Math.sign(d.position.x)*(hw+.02);d.position.y=dY;d.position.z=dZ;d.scale.setScalar(dW/2.4)}
 if(X.dw&&g.decals){const isP=m=>m.material===g.paintM;for(const d of g.decals){const sd=Math.sign(d.position.x)||1;const c=surf(sd*(hw+1),dY,dZ,-sd,0,isP),a=surf(sd*(hw+1),dY,dZ-dW*.38,-sd,0,isP),b=surf(sd*(hw+1),dY,dZ+dW*.38,-sd,0,isP),t=surf(sd*(hw+1),dY+dH*.4,dZ,-sd,0,isP),u=surf(sd*(hw+1),dY-dH*.4,dZ,-sd,0,isP);if(!c)continue;
   const xs=[c,a,b,t,u].filter(Boolean).map(q=>q.p.x*sd).filter(v=>Math.abs(v-c.p.x*sd)<.07);const mx=Math.max(...xs);let yaw=0,roll=0;if(a&&b&&Math.abs(a.p.x-c.p.x)<.07&&Math.abs(b.p.x-c.p.x)<.07)yaw=Math.atan2((b.p.x-a.p.x),(b.p.z-a.p.z));if(t&&u&&Math.abs(t.p.x-c.p.x)<.07&&Math.abs(u.p.x-c.p.x)<.07)roll=Math.atan2(sd*(t.p.x-u.p.x),(t.p.y-u.p.y));
   d.position.set(sd*(mx+.01),dY,dZ);d.rotation.set(0,0,0);d.rotation.order='YXZ';d.rotation.y=sd*PI/2+yaw;d.rotation.x=roll;d.material.depthWrite=false;d.material.polygonOffset=true;d.material.polygonOffsetFactor=-4;d.renderOrder=2;d.visible=true}}
 else projDecals(g,m=>m.material===g.paintM,dY,dZ,dW,dH);
 // jant göbeği kapakları
 if(X.hub)for(const sp of g.wheels){g.updateMatrixWorld(true);const wb=new THREE.Box3().setFromObject(sp).applyMatrix4(inv);const wc=wb.getCenter(new THREE.Vector3()),sdw=wc.x<0?-1:1;const cm=new THREE.Mesh(new THREE.CircleGeometry(X.hub,20),new THREE.MeshStandardMaterial({color:'#15171a',roughness:.5,metalness:.4,side:THREE.DoubleSide}));cm.rotation.y=sdw*PI/2;g.add(cm);cm.position.set(sdw<0?wb.min.x-.004:wb.max.x+.004,wc.y,wc.z);sp.attach(cm)}
 // marka amblemlerini kapat
 if(X.caps){const rc=new THREE.Raycaster(),ms=[];root.traverse(m=>{if(m.isMesh&&m.visible)ms.push(m)});const ws=g.getWorldScale(new THREE.Vector3()).x||1;
  for(const [cy,f,r,pc,cx=0,cw=0] of X.caps){const o=g.localToWorld(new THREE.Vector3(cx,cy,f<0?pb.min.z-1:pb.max.z+1)),d=new THREE.Vector3(0,0,-f).transformDirection(g.matrixWorld);rc.set(o,d);rc.far=2.5*ws;const h=rc.intersectObjects(ms,false)[0];if(!h)continue;
   const p=g.worldToLocal(h.point.clone());const c=new THREE.Mesh(cw?new THREE.PlaneGeometry(cw,r*2.5):new THREE.CircleGeometry(r,24),pc?(g.capM||g.paintM):new THREE.MeshBasicMaterial({color:'#0c0d0e',fog:false}));c.position.set(cx,p.y,p.z+f*.012);if(f<0)c.rotation.y=PI;c.scale.y=.8;g.add(c)}}
 // plakalar: "PARK USTASI"
 {const pt=plateTex();const done=[];root.traverse(m=>{if(!m.isMesh||!/Numberplate|Numberplates/.test((m.name||'')+((m.material&&m.material.name)||'')))return;const b=new THREE.Box3().setFromObject(m).applyMatrix4(inv);const c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3());if(z.x<.2)return;for(const f of (z.z>1.5?[-1,1]:[c.z<0?-1:1])){const pz=f<0?b.min.z-.006:b.max.z+.006;if(done.some(q=>Math.abs(q-pz)<.5))continue;done.push(pz);const w=Math.min(z.x,.54),h=Math.max(.105,Math.min(z.y,.13));const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:pt,roughness:.5,polygonOffset:true,polygonOffsetFactor:-3}));p.position.set(c.x,c.y,pz);if(f<0)p.rotation.y=PI;g.add(p)}});
  if(X.fp&&!done.some(q=>q<0)){const h=surf(0,X.fp,pb.min.z-1,0,1);if(h){const p=new THREE.Mesh(new THREE.PlaneGeometry(.5,.11),new THREE.MeshStandardMaterial({map:pt,roughness:.5,polygonOffset:true,polygonOffsetFactor:-3}));p.position.set(0,X.fp,h.p.z-.012);p.rotation.y=PI;g.add(p)}}
  if(X.rp&&!done.some(q=>q>0)){const h=surf(0,X.rp,pb.max.z+1,0,-1);if(h){const p=new THREE.Mesh(new THREE.PlaneGeometry(.5,.11),new THREE.MeshStandardMaterial({map:pt,roughness:.5,polygonOffset:true,polygonOffsetFactor:-3}));p.position.set(0,X.rp,h.p.z+.012);g.add(p)}}}
 kapakBagla(g,root);
 g.real=true}
function loadReal(){if(!THREE.GLTFLoader)return;new THREE.GLTFLoader().load('models/car1.json',gl=>{REAL.scene=gl.scene;REAL.scene.updateMatrixWorld(true);if(SET.body==='r'){rebuildCar();if(state.mode==='garage')renderGar()}},undefined,()=>{})}
function realify(g,paint_,player,nPre){
 // prosedürel gövdeyi kaldır
 const pre=g.children.slice(0,nPre);for(const o of pre)g.remove(o);
 if(g.hood){g.remove(g.hood)}if(g.trunk){g.remove(g.trunk)}if(g.dash)g.dash.visible=false;if(g.cluster)g.cluster.visible=false;
 const glass=new THREE.MeshPhysicalMaterial({color:'#0b1116',metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.5,transparent:true,opacity:.62,depthWrite:false});
 const head=new THREE.MeshPhysicalMaterial({color:'#dfe6ea',metalness:.3,roughness:.04,transparent:true,opacity:.55,emissive:'#fff6dd',emissiveIntensity:.35,depthWrite:false});
 g.wheels=[];g.fwheels=[];const box=new THREE.Box3();
 for(const n of REAL.scene.children){const o=n.clone();
  o.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;const mn=m.material.name;
   if(mn==='BodyPaint'){const p=paint_.clone();p.map=m.material.map;p.aoMap=m.material.aoMap;p.roughnessMap=m.material.roughnessMap;p.color.copy(paint_.color);m.material=p;g.paintM=p}
   else if(mn==='Glass')m.material=glass;
   if(n.name==='tail')m.material=g.tail;if(n.name==='head')m.material=head});
  const nm=n.name;
  if(nm.startsWith('wheel_')||nm.startsWith('brake_')){const q=nm.slice(-2);let piv=g.getObjectByName('piv_'+q);if(!piv){piv=new THREE.Group();piv.name='piv_'+q;piv.position.copy(n.position);g.add(piv);if(q[0]==='F')g.fwheels.push(piv)}
   o.position.set(0,0,0);piv.add(o);if(nm.startsWith('wheel_'))g.wheels.push(o);continue}
  if(nm==='hood'||nm==='trunk'){box.setFromObject(n);const piv=new THREE.Group();const front=nm==='hood';piv.position.set(0,box.max.y-.02,front?box.max.z:box.min.z);o.position.sub(piv.position);piv.add(o);g.add(piv);if(front)g.hood=piv;else g.trunk=piv;continue}
  if(nm==='steer'){box.setFromObject(n);if(g.swheel){const c=box.getCenter(new THREE.Vector3());g.swheel.position.set(c.x,c.y,c.z);g.swheel.rotation.x=-.55;g.swheel.scale.setScalar(1.05)}continue}
  g.add(o)}
 // gösterge ışıkları
 g.rev.color.set('#dcdcdc');const rv=new THREE.Mesh(new THREE.BoxGeometry(.12,.05,.03),g.rev);rv.position.set(.45,.55,2.1);g.add(rv);
 for(const [sx,z,y,k] of [[-1,-1.86,.76,0],[1,-1.86,.76,1],[-1,1.98,.88,0],[1,1.98,.88,1]]){const m=g.ind[k][z<0?0:1];if(!m)continue;const b=new THREE.Mesh(new THREE.BoxGeometry(.1,.035,.04),m);b.position.set(sx*.62,y,z);g.add(b)}
 g.signZ=.2;
 if(g.decals)for(const d of g.decals){d.position.x=Math.sign(d.position.x)*.8;d.position.y=.62;d.position.z=-.1;d.scale.setScalar(.92)}
 g.real=true}
// ---- sınav komisyonu görevlileri (elinde tablet) ----
const OFFI=[],OFFPOS={aracbilgi:[[21.6,86.2],[23.2,84.4]],rampa:[[17.6,46],[17.8,48.6]],paralel:[[40,11.6],[43.6,11.4]],lpark:[[86.8,25.6],[88.5,24.1]],udonus:[[119.5,19.5],[119.8,22]],
 anifren:[[88,70.2],[91,70.4]],geri25:[[58.5,82.4],[61.5,82.6]],mslalom:[[114.6,107.4],[117.8,107.6]],msekiz:[[148.5,73.8],[148.8,76.6]],mcizgi:[[109.5,92.6],[112.6,92.8]],
 mdonus:[[157.4,89.6],[157.6,92.4]],mfren:[[125.5,114],[128.6,114.2]]};
function makeCar(color,player,bt){bt=bt||'h';
 const g=new THREE.Group();
 const paint_=new THREE.MeshPhysicalMaterial({color,metalness:.05,roughness:.32,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.85});
 const glass=new THREE.MeshPhysicalMaterial({color:'#0f1a22',metalness:.1,roughness:.05,transparent:true,opacity:.78,clearcoat:1});
 const dark=M('#141517',{roughness:.6}),chrome=new THREE.MeshStandardMaterial({color:'#d7dbe0',metalness:1,roughness:.18});
 // ---- modern 5 kapı hatchback (genel tasarım, marka yok) ----
 const W=1.70,ext=(shape,depth,opt)=>{const geo=new THREE.ExtrudeGeometry(shape,Object.assign({depth,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:4,curveSegments:14},opt||{}));geo.translate(0,0,-depth/2);geo.rotateY(-PI/2);return geo};
 // yan profil: u = boyuna (ön -), v = yükseklik
 const s=new THREE.Shape();s.moveTo(-1.98,.27);s.lineTo(-1.71,.27);s.absarc(-1.29,.31,.42,PI,0,true);s.lineTo(.88,.27);s.absarc(1.3,.31,.42,PI,0,true);s.lineTo(1.98,.27);
 s.quadraticCurveTo(2.05,.29,2.05,.42);s.lineTo(2.04,.74);s.quadraticCurveTo(2.02,.95,1.92,1.03);s.lineTo(1.55,1.06);s.lineTo(-.9,.99);s.quadraticCurveTo(-1.6,.92,-1.92,.8);s.quadraticCurveTo(-2.06,.74,-2.06,.6);s.lineTo(-2.05,.4);s.quadraticCurveTo(-2.03,.28,-1.98,.27);
 const body=new THREE.Mesh(ext(s,W-.1),paint_);body.castShadow=true;body.receiveShadow=true;g.add(body);
 // cam kabin (koyu, hafif yansımalı)
 const glass2=new THREE.MeshPhysicalMaterial({color:'#0b1218',metalness:.2,roughness:.04,clearcoat:1,envMapIntensity:1.4,transparent:true,opacity:.9});
 const c=new THREE.Shape();c.moveTo(-.9,.98);c.quadraticCurveTo(-.5,1.2,-.22,1.41);if(bt==='s'){c.quadraticCurveTo(.35,1.47,.95,1.42);c.quadraticCurveTo(1.25,1.3,1.5,1.05)}else{c.quadraticCurveTo(.5,1.47,1.42,1.43);c.quadraticCurveTo(1.78,1.36,1.9,1.04)}c.lineTo(1.55,1.05);c.lineTo(-.9,.98);
 const cg=ext(c,1.36,{bevelSize:.06,bevelThickness:.06});const cab=new THREE.Mesh(cg,glass2);cab.castShadow=true;g.add(cab);
 // tavan (siyah, iki renk)
 const roofM=M('#16181b',{roughness:.35,metalness:.3});
 const re=bt==='s'?.92:1.44;const rf=new THREE.Shape();rf.moveTo(-.26,1.405);rf.quadraticCurveTo(.4,1.475,re,1.43);rf.lineTo(re,1.475);rf.quadraticCurveTo(.4,1.52,-.26,1.45);rf.lineTo(-.26,1.405);
 const roof=new THREE.Mesh(ext(rf,1.4,{bevelSize:.04,bevelThickness:.04}),roofM);roof.castShadow=true;g.add(roof);g.roofM=roof;
 // C direği (gövde rengi) + B direği (siyah)
 const cp=new THREE.Shape();cp.moveTo(1.18,1.04);cp.lineTo(1.55,1.05);cp.lineTo(1.86,1.06);cp.quadraticCurveTo(1.75,1.34,1.44,1.42);cp.lineTo(1.3,1.42);cp.lineTo(1.18,1.04);
 const cpg=ext(cp,.03,{bevelEnabled:false});for(const sx of [-1,1]){if(bt!=='s'){const m=new THREE.Mesh(cpg,paint_);m.position.x=sx*.725;m.castShadow=true;g.add(m)}
  const bp=new THREE.Mesh(new THREE.BoxGeometry(.02,.42,.1),roofM);bp.position.set(sx*.74,1.2,.18);bp.rotation.x=.08;g.add(bp);
  const belt=new THREE.Mesh(new THREE.BoxGeometry(.02,.03,2.8),chrome);belt.position.set(sx*.775,1.0,.33);belt.rotation.x=-.025;g.add(belt)}
 // tekerlekler: lastik + çok kollu alaşım jant
 const tire=M('#141414',{roughness:.85}),rimM=new THREE.MeshStandardMaterial({color:'#b9bec4',metalness:.9,roughness:.28,envMapIntensity:1.2}),rimD=M('#2b2e33',{metalness:.6,roughness:.4});
 const tg=new THREE.CylinderGeometry(.325,.325,.215,32);tg.rotateZ(PI/2);const tw=new THREE.TorusGeometry(.27,.055,10,32);tw.rotateY(PI/2);
 const rgm=new THREE.CylinderGeometry(.235,.235,.2,28);rgm.rotateZ(PI/2);const hubg=new THREE.CylinderGeometry(.055,.055,.225,14);hubg.rotateZ(PI/2);const spg=new THREE.BoxGeometry(.02,.05,.4);
 g.wheels=[];g.fwheels=[];
 for(const [x,z,f] of [[-.75,-1.29,1],[.75,-1.29,1],[-.75,1.3,0],[.75,1.3,0]]){const piv=new THREE.Group();piv.position.set(x,.325,z);const wg=new THREE.Group();const t=new THREE.Mesh(tg,tire);t.castShadow=true;wg.add(t);for(const sx of [-1,1]){const w2=new THREE.Mesh(tw,tire);w2.position.x=sx*.08;wg.add(w2)}
  const r=new THREE.Mesh(rgm,rimD);wg.add(r);const side=Math.sign(x);for(let k=0;k<10;k++){const sp=new THREE.Mesh(spg,rimM);sp.position.x=side*.105;sp.rotation.x=k*TAU/10;sp.position.y=0;wg.add(sp)}
  const rimRing=new THREE.Mesh(new THREE.TorusGeometry(.225,.018,8,28),rimM);rimRing.rotation.y=PI/2;rimRing.position.x=side*.105;wg.add(rimRing);const hub=new THREE.Mesh(hubg,rimM);wg.add(hub);
  piv.add(wg);g.add(piv);g.wheels.push(wg);if(f)g.fwheels.push(piv)}
 // davlumbaz kaplamaları + marşpiyel (siyah)
 for(const sx of [-1,1]){for(const z of [-1.29,1.3]){const ar=new THREE.Mesh(new THREE.TorusGeometry(.43,.035,6,20,PI),dark);ar.rotation.y=PI/2;ar.position.set(sx*.86,.31,z);g.add(ar)}
  const sk=new THREE.Mesh(new THREE.BoxGeometry(.06,.1,1.66),dark);sk.position.set(sx*.86,.31,0);g.add(sk)}
 // ön: LED farlar + gündüz şeridi + ızgara + tampon
 const hl=new THREE.MeshStandardMaterial({color:'#e9eef2',emissive:'#fff8e6',emissiveIntensity:.6,metalness:.4,roughness:.08});
 const drl=new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#ffffff',emissiveIntensity:1.6});
 const hous=new THREE.MeshPhysicalMaterial({color:'#1a1d22',metalness:.4,roughness:.12,clearcoat:1});
 for(const sx of [-1,1]){const hs=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,.03),hous);hs.position.set(sx*.55,.735,-2.065);hs.rotation.set(-.6,sx*.14,0);g.add(hs);for(const k of [0,1]){const h=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.03,16),hl);h.rotation.x=PI/2-.6;h.position.set(sx*(.44+k*.13),.74,-2.085+k*.012);g.add(h)}
  const d=new THREE.Mesh(new THREE.BoxGeometry(.44,.016,.03),drl);d.position.set(sx*.55,.68,-2.095);d.rotation.y=sx*.14;g.add(d)}
 const grille=new THREE.Mesh(new THREE.BoxGeometry(1.0,.22,.05),M('#0d0e10',{roughness:.4,metalness:.4}));grille.position.set(0,.55,-2.1);g.add(grille);
 for(let i=0;i<5;i++){const gl=new THREE.Mesh(new THREE.BoxGeometry(.96,.012,.02),M('#3a3e44',{metalness:.8,roughness:.3}));gl.position.set(0,.47+i*.04,-2.13);g.add(gl)}
 const lower=new THREE.Mesh(new THREE.BoxGeometry(1.5,.1,.06),dark);lower.position.set(0,.33,-2.1);g.add(lower);
 // arka: sarmal stop lambaları + bagajda ince şerit + difüzör
 g.tail=new THREE.MeshStandardMaterial({color:'#6a080c',emissive:'#ff1414',emissiveIntensity:.35,roughness:.15,metalness:.2});
 for(const sx of [-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(.42,.12,.08),g.tail);t.position.set(sx*.6,.9,2.03);t.rotation.y=-sx*.18;g.add(t);const t2=new THREE.Mesh(new THREE.BoxGeometry(.08,.12,.22),g.tail);t2.position.set(sx*.82,.9,1.92);g.add(t2)}
 const tb=new THREE.Mesh(new THREE.BoxGeometry(.8,.02,.03),g.tail);tb.position.set(0,.93,2.05);g.add(tb);
 const diff=new THREE.Mesh(new THREE.BoxGeometry(1.45,.12,.07),dark);diff.position.set(0,.34,2.1);g.add(diff);
 if(bt==='s'){const lip=new THREE.Mesh(new THREE.BoxGeometry(1.3,.03,.08),paint_);lip.position.set(0,1.07,1.93);g.add(lip)}else{const spoil=new THREE.Mesh(new THREE.BoxGeometry(1.3,.04,.22),roofM);spoil.position.set(0,1.46,1.5);spoil.rotation.x=.12;g.add(spoil)}
 g.rev=new THREE.MeshStandardMaterial({color:'#dcdcdc',emissive:'#000000',roughness:.2});const rv=new THREE.Mesh(new THREE.BoxGeometry(.14,.05,.05),g.rev);rv.position.set(.42,.42,2.12);g.add(rv);
 g.ind=[[],[]];for(const [sx,z] of [[-1,-1.99],[1,-1.99],[-1,2.04],[1,2.04]]){const m=new THREE.MeshStandardMaterial({color:'#5a3a00',emissive:'#000',roughness:.3});const b=new THREE.Mesh(new THREE.BoxGeometry(.12,.04,.06),m);b.position.set(sx*.74,z<0?.71:.84,z);g.add(b);g.ind[sx<0?0:1].push(m)}
 // anten
 const fin=new THREE.Mesh(new THREE.ConeGeometry(.05,.12,4),roofM);fin.scale.set(.6,1,2.2);fin.position.set(0,1.53,1.25);g.add(fin);
 // aynalar
 for(const sx of [-1,1]){const mh=new THREE.Mesh(new THREE.BoxGeometry(.22,.12,.12),paint_);mh.position.set(sx*.96,1.03,-.78);mh.castShadow=true;g.add(mh);const mb=new THREE.Mesh(new THREE.BoxGeometry(.12,.05,.1),dark);mb.position.set(sx*.85,1.0,-.8);g.add(mb);const mg=new THREE.Mesh(new THREE.BoxGeometry(.18,.09,.01),chrome);mg.position.set(sx*.96,1.03,-.715);g.add(mg);
  const ind2=new THREE.Mesh(new THREE.BoxGeometry(.1,.015,.03),new THREE.MeshStandardMaterial({color:'#ffa000',emissive:'#331a00'}));ind2.position.set(sx*1.04,1.0,-.82);g.add(ind2)}
 // kapı çizgileri + kollar
 for(const sx of [-1,1]){for(const z of [-.88,.26,1.3]){const l=new THREE.Mesh(new THREE.BoxGeometry(.012,.6,.01),dark);l.position.set(sx*.902,.68,z);g.add(l)}for(const z of [-.36,.76]){const h=new THREE.Mesh(new THREE.BoxGeometry(.03,.035,.17),chrome);h.position.set(sx*.905,.88,z);g.add(h)}}
 if(bt==='u'){const keep=new Set(g.children.filter(o=>o.isGroup&&o.children.some(k=>k.isGroup)));for(const o of g.children)if(!g.wheels.some(w=>w.parent===o))o.position.y+=.12;
  for(const sx of [-1,1]){const r=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,1.5),chrome);r.position.set(sx*.6,1.66,.55);g.add(r);for(const z of [-1.29,1.3]){const ac=new THREE.Mesh(new THREE.TorusGeometry(.47,.06,6,20,PI),dark);ac.rotation.y=PI/2;ac.position.set(sx*.87,.36,z);g.add(ac)}}for(const w of g.wheels){w.scale.setScalar(1.07);w.parent.position.y=.35}const sk2=new THREE.Mesh(new THREE.BoxGeometry(1.2,.06,.1),chrome);sk2.position.set(0,.36,-2.12);g.add(sk2)}
 if(bt==='p'){const gr=new THREE.Mesh(new THREE.BoxGeometry(1.15,.3,.05),M('#08090a',{metalness:.7,roughness:.25}));gr.position.set(0,.55,-2.115);g.add(gr);const fr=new THREE.Mesh(new THREE.BoxGeometry(1.19,.02,.03),chrome);fr.position.set(0,.71,-2.12);g.add(fr);const fr2=fr.clone();fr2.position.y=.39;g.add(fr2)}
 // plakalar
 const pt=plateTex(player?'56 LS 027':'56 '+['AB','KC','DT','EF'][(rnd()*4)|0]+' '+(100+(rnd()*800|0)));const pm=new THREE.MeshStandardMaterial({map:pt,roughness:.4});
 const pf=new THREE.Mesh(new THREE.PlaneGeometry(.52,.13),pm);pf.position.set(0,.47,-2.145);pf.rotation.y=PI;g.add(pf);const pb=new THREE.Mesh(new THREE.PlaneGeometry(.52,.13),pm);pb.position.set(0,.62,2.125);g.add(pb);
 const nPre=g.children.length;
 if(player){
  if(!roofTex)roofTex=ctex(512,256,(q,W,H)=>{q.fillStyle='#fff';q.fillRect(0,0,W,H);puMark(q,20,128,80,false)},1,1);
  const sm=[M('#1557d6'),M('#1557d6'),M('#1557d6'),M('#1557d6'),new THREE.MeshStandardMaterial({map:roofTex,roughness:.5}),new THREE.MeshStandardMaterial({map:roofTex,roughness:.5})];
  const sg=new THREE.Mesh(new THREE.BoxGeometry(.9,.3,.1),sm);g.sign=sg;sg.position.set(0,1.64,.45);sg.castShadow=true;g.add(sg);const sb=new THREE.Mesh(new THREE.BoxGeometry(.7,.06,.3),dark);sb.position.set(0,1.49,.45);g.add(sb);g.signBase=sb;g.signZ=.45;
  if(!sideTex)sideTex=ctex(1024,256,(q,W,H)=>{q.clearRect(0,0,W,H);q.save();q.shadowColor='#0f1b34';q.shadowBlur=0;for(let a=0;a<12;a++){q.shadowOffsetX=Math.cos(a/12*TAU)*5;q.shadowOffsetY=Math.sin(a/12*TAU)*5;puMark(q,80,72,112,true)}q.shadowColor='rgba(0,0,0,0)';q.shadowOffsetX=q.shadowOffsetY=0;puMark(q,80,72,112,true);q.textBaseline='middle';q.textAlign='left';q.lineJoin='round';q.strokeStyle='#0f1b34';q.lineWidth=10;const t1="Türkiye'nin direksiyon sınavı parkuru",t2='çalışma uygulaması';const fit=(t,y,c)=>{let f=56;while(f>30){q.font=`700 ${f}px "Barlow Condensed",Arial`;if(q.measureText(t).width<=W-150)break;f-=2}q.strokeText(t,82,y);q.fillStyle=c;q.fillText(t,82,y)};fit(t1,164,'#fff');fit(t2,214,'#f5b301');q.restore()},1,1);
  for(const sx of [-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),new THREE.MeshStandardMaterial({map:sideTex,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2}));d.position.set(sx*.9,.66,.1);d.rotation.y=sx*PI/2;(g.decals=g.decals||[]).push(d);g.add(d)}
  // iç mekan: torpido + direksiyon
  const dash=new THREE.Mesh(new THREE.BoxGeometry(1.5,.14,.5),M('#0c0d0f',{roughness:.95}));dash.position.set(0,.97,-.74);g.add(dash);g.dash=dash;
  const clT=ctex(256,96,(q,W,H)=>{q.fillStyle='#07080a';q.fillRect(0,0,W,H);for(const [cx,lab] of [[64,'km/sa'],[192,'x1000']]){q.strokeStyle='#2b6cb0';q.lineWidth=5;q.beginPath();q.arc(cx,58,34,PI*.8,PI*2.2);q.stroke();q.fillStyle='#9cc8ff';q.font='600 14px Arial';q.textAlign='center';q.fillText(lab,cx,78)}q.strokeStyle='#ff5a3c';q.lineWidth=3;q.beginPath();q.moveTo(64,58);q.lineTo(40,40);q.stroke();q.beginPath();q.moveTo(192,58);q.lineTo(172,44);q.stroke()},1,1);const cl=new THREE.Mesh(new THREE.PlaneGeometry(.34,.13),new THREE.MeshBasicMaterial({map:clT}));cl.position.set(-.36,1.06,-.52);cl.rotation.x=-.35;g.add(cl);g.cluster=cl;
  const sw=new THREE.Group();sw.position.set(-.36,.99,-.33);sw.rotation.x=-.45;const rim=new THREE.Mesh(new THREE.TorusGeometry(.17,.022,10,28),M('#141518',{roughness:.6}));sw.add(rim);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.04,14),M('#1d1f23'));hub.rotation.x=PI/2;sw.add(hub);const spk=new THREE.Mesh(new THREE.BoxGeometry(.32,.025,.02),M('#1d1f23'));sw.add(spk);const top=new THREE.Mesh(new THREE.BoxGeometry(.03,.025,.02),M('#ffc21a'));top.position.y=.17;sw.add(top);g.add(sw);g.swheel=sw;
  // kaput / bagaj (araç bilgisi için açılabilir)
  const hood=new THREE.Group();hood.position.set(0,1.0,-.92);const hp=new THREE.Mesh(new THREE.BoxGeometry(1.52,.03,1.0),paint_);hp.position.set(0,-.08,-.5);hp.rotation.x=-.17;hp.castShadow=true;hood.add(hp);g.add(hood);g.hood=hood;
  const eng=new THREE.Group();eng.position.set(0,.62,-1.45);eng.visible=false;g.add(eng);g.engine=eng;
  const eb=new THREE.Mesh(new THREE.BoxGeometry(1.2,.3,.75),M('#3a3d42',{metalness:.5,roughness:.5}));eng.add(eb);
  g.oil=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,16),M('#ffc21a',{emissive:'#664400'}));g.oil.position.set(-.2,.18,.05);eng.add(g.oil);
  g.cool=new THREE.Mesh(new THREE.BoxGeometry(.2,.18,.14),M('#e8e8e8',{transparent:true,opacity:.85}));g.cool.position.set(.42,.2,-.1);eng.add(g.cool);const cc=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.04,12),M('#1e6fd9'));cc.position.set(.42,.31,-.1);eng.add(cc);
  g.wash=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.04,12),M('#1e9bd9'));g.wash.position.set(.5,.18,.25);eng.add(g.wash);
  const trunk=new THREE.Group();trunk.position.set(0,.99,1.55);const tp=new THREE.Mesh(new THREE.BoxGeometry(1.5,.04,.5),paint_);tp.position.set(0,-.02,.25);tp.castShadow=true;trunk.add(tp);g.add(trunk);g.trunk=trunk;
  const tk=new THREE.Group();tk.position.set(0,.55,1.62);tk.visible=false;g.add(tk);g.trunkin=tk;
  const sp=new THREE.Mesh(new THREE.TorusGeometry(.22,.09,10,20),M('#151515'));sp.rotation.x=PI/2;sp.position.set(-.3,0,0);tk.add(sp);
  const fa=new THREE.Mesh(new THREE.BoxGeometry(.3,.16,.14),M('#e3262e'));fa.position.set(.35,0,-.05);tk.add(fa);const fx=new THREE.Mesh(new THREE.BoxGeometry(.12,.17,.02),M('#ffffff'));fx.position.set(.35,0,.025);tk.add(fx);
  const rf2=new THREE.Mesh(new THREE.ConeGeometry(.14,.06,3),M('#ff3030',{emissive:'#300'}));rf2.position.set(.05,0,.1);tk.add(rf2);
  const kr=new THREE.Mesh(new THREE.BoxGeometry(.3,.08,.1),M('#5a6068',{metalness:.6}));kr.position.set(.1,-.02,-.12);tk.add(kr);
 }
 if(bt==='mini')g.scale.set(1,1.03,.9);if(bt==='p')g.scale.set(1.02,.96,1.02);
 if(bt==='r'&&REAL.scene)realify(g,paint_,player,nPre);
 if(bt==='r2'&&REAL2.scene)realify2(g,paint_,nPre);
 if(XCARS[bt]){if(XREAL[bt]&&XREAL[bt]!=='loading')realifyX(g,paint_,nPre,bt);else loadX(bt)}
 // gölge lekesi
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.2,4.6),new THREE.MeshBasicMaterial({map:blobTex(),transparent:true,depthWrite:false,opacity:.55}));sh.rotation.x=-PI/2;sh.position.y=.02;g.add(sh);
 return g}
let _blob=null;function blobTex(){if(_blob)return _blob;_blob=ctex(128,256,(g,W,H)=>{const gr=g.createRadialGradient(W/2,W/2,6,W/2,W/2,W/2);gr.addColorStop(0,'rgba(0,0,0,.7)');gr.addColorStop(1,'rgba(0,0,0,0)');g.save();g.scale(1,H/W);g.fillStyle=gr;g.fillRect(0,0,W,W);g.restore()},1,1,false);return _blob}
/* ---- Park Ustası marka çizimleri ---- */
function puMark(g,x,y,sz,dark,ac){g.save();g.textBaseline='middle';g.textAlign='left';const s1=sz*1.1;
 if(typeof PUICON!=='undefined'&&PUICON.complete&&PUICON.naturalWidth){g.save();g.beginPath();g.roundRect?g.roundRect(x,y-s1/2,s1,s1,s1*.22):g.rect(x,y-s1/2,s1,s1);g.clip();g.drawImage(PUICON,x,y-s1/2,s1,s1);g.restore()}
 else{g.fillStyle='#1557d6';g.beginPath();g.roundRect?g.roundRect(x,y-s1/2,s1,s1,s1*.22):g.rect(x,y-s1/2,s1,s1);g.fill();g.fillStyle='#fff';g.font='900 '+(sz*.9)+'px "Barlow Condensed",Arial';g.textAlign='center';g.fillText('P',x+sz*.55,y+sz*.04);g.textAlign='left'}
 g.font='800 '+sz+'px "Barlow Condensed",Arial';const tx=x+sz*1.28;g.fillStyle=dark?'#ffffff':'#13223f';g.fillText('Park',tx,y+sz*.04);const w=g.measureText('Park ').width;g.fillStyle=ac||'#f5b301';g.fillText('Ustası',tx+w,y+sz*.04);g.restore()}
function tri(g,x,y,w,h){const c=['#e3262e','#f5b301','#1fa34a'];for(let i=0;i<3;i++){g.fillStyle=c[i];g.fillRect(x,y+i*h/3,w,h/3+.5)}}
/* =================== AĞIR VASITA MODELLERİ =================== */
function hvLivery(w,h,sub){return ctex(1024,256,(g,W,H)=>{g.fillStyle='#f6f7f4';g.fillRect(0,0,W,H);puMark(g,40,80,92,false);g.fillStyle='#13223f';g.font='700 40px "Barlow Condensed",Arial';g.textBaseline='middle';g.textAlign='left';g.fillText(sub||'EĞİTİM ARACI',44,160);g.fillStyle='#1557d6';g.font='600 30px "Barlow Condensed",Arial';g.fillText("Türkiye'nin direksiyon sınavı parkuru çalışma uygulaması",44,210)},1,1)}
function hvWheel(r,w,dual){const g=new THREE.Group();const tg=new THREE.CylinderGeometry(r,r,w,22);tg.rotateZ(PI/2);const tire=M('#141414',{roughness:.92});const rim=M('#c9ccd0',{metalness:.7,roughness:.35});
 const n=dual?2:1;for(let i=0;i<n;i++){const t=new THREE.Mesh(tg,tire);t.castShadow=true;t.position.x=(i-(n-1)/2)*(w+.03);g.add(t)}
 const rg=new THREE.CylinderGeometry(r*.58,r*.58,w*n+.04,16);rg.rotateZ(PI/2);g.add(new THREE.Mesh(rg,rim));
 const hb=new THREE.CylinderGeometry(r*.2,r*.2,w*n+.08,8);hb.rotateZ(PI/2);g.add(new THREE.Mesh(hb,M('#555',{metalness:.6})));return g}
function hvLights(g,hx,zF,zR,yF,yR){g.tail=new THREE.MeshStandardMaterial({color:'#7a0b10',emissive:'#ff1a1a',emissiveIntensity:.35});g.rev=new THREE.MeshStandardMaterial({color:'#bbb',emissive:'#000'});g.ind=[[],[]];
 const hl=new THREE.MeshStandardMaterial({color:'#fff',emissive:'#fff4cf',emissiveIntensity:.7});
 for(const sx of [-1,1]){if(zF!==null&&!g.noFront){const h=new THREE.Mesh(new THREE.BoxGeometry(.34,.2,.05),hl);h.position.set(sx*(hx-.32),yF,zF-.01);g.add(h)}
  if(zR!==null){const t=new THREE.Mesh(new THREE.BoxGeometry(.3,.18,.05),g.tail);t.position.set(sx*(hx-.3),yR,zR+.01);g.add(t);const rv=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.05),g.rev);rv.position.set(sx*(hx-.62),yR,zR+.01);g.add(rv)}
  for(const [z,y] of [[zF,yF],[zR,yR]]){if(z===null)continue;const m=new THREE.MeshStandardMaterial({color:'#6a4400',emissive:'#000'});const b=new THREE.Mesh(new THREE.BoxGeometry(.16,.12,.06),m);b.position.set(sx*(hx-.08),y+(z===zF?0:.2),z+(z<0?-.02:.02));g.add(b);g.ind[sx<0?0:1].push(m)}}}
function hvCab(g,hx,z0,len,y0,h,col){// z0: ön yüz (negatif)
 const cm=new THREE.MeshPhysicalMaterial({color:col,metalness:.35,roughness:.35,clearcoat:.8});
 const rr=Math.min(.42,h*.2),sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(len,0);sh.lineTo(len,h-rr*.6);sh.quadraticCurveTo(len,h,len-rr*.6,h);sh.lineTo(rr,h);sh.quadraticCurveTo(0,h,0,h-rr);sh.lineTo(0,0);
 const cg=new THREE.ExtrudeGeometry(sh,{depth:hx*2,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:3,curveSegments:8});cg.rotateY(-PI/2);cg.translate(hx,0,0);
 const c=new THREE.Mesh(cg,cm);c.position.set(0,y0,z0);c.castShadow=true;g.add(c);
 const gl=M('#1b2834',{metalness:.5,roughness:.08});const ws=new THREE.Mesh(new THREE.PlaneGeometry(hx*2-.24,h*.42),gl);ws.position.set(0,y0+h*.68,z0-.075);ws.rotation.y=PI;g.add(ws);
 for(const sx of [-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(len*.62,h*.36),gl);sw.position.set(sx*(hx+.075),y0+h*.68,z0+len*.36);sw.rotation.y=sx*PI/2;g.add(sw);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(.32,.05,.05),M('#222'));arm.position.set(sx*(hx+.16),y0+h*.72,z0+.25);g.add(arm);const mr=new THREE.Mesh(new THREE.BoxGeometry(.06,.42,.22),M('#222'));mr.position.set(sx*(hx+.32),y0+h*.68,z0+.25);g.add(mr)}
 const gr=new THREE.Mesh(new THREE.BoxGeometry(hx*1.3,h*.3,.06),M('#2a2c30',{metalness:.6,roughness:.4}));gr.position.set(0,y0+h*.22,z0-.09);g.add(gr);
 const bp=new THREE.Mesh(new THREE.BoxGeometry(hx*2+.06,.32,.24),M('#2b2d31'));bp.position.set(0,y0-.05,z0+.06);bp.castShadow=true;g.add(bp);
 g.noFront=1;
 // sevimli detaylar: yuvarlak farlar, güneşlik, kromlu ızgara, üç renkli şerit
 {const chrome=M('#dfe3e8',{metalness:.9,roughness:.18}),lens=new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#fff6d8',emissiveIntensity:.8,roughness:.1});
  for(const sx of [-1,1]){const rg=new THREE.Mesh(new THREE.TorusGeometry(.19,.045,10,24),chrome);rg.position.set(sx*(hx-.42),y0+.42,z0-.1);g.add(rg);const ln=new THREE.Mesh(new THREE.CircleGeometry(.17,24),lens);ln.position.set(sx*(hx-.42),y0+.42,z0-.11);ln.rotation.y=PI;g.add(ln)}
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(hx*1.05,.045,.05),chrome);b.position.set(0,y0+h*.1+i*h*.07,z0-.1);g.add(b)}
  
  const fs=new THREE.Mesh(new THREE.BoxGeometry(hx*2-.3,.05,.6),M('#1b1d21'));fs.position.set(0,y0+h*.92,z0-.3);fs.rotation.x=-.15;g.add(fs)}
 // tavan tabelası
 const st=ctex(512,120,(q,W,H)=>{q.fillStyle='#fff';q.fillRect(0,0,W,H);puMark(q,24,60,62,false)},1,1);const sb=new THREE.Mesh(new THREE.BoxGeometry(1.3,.3,.08),[M('#1557d6'),M('#1557d6'),M('#1557d6'),M('#1557d6'),new THREE.MeshStandardMaterial({map:st}),new THREE.MeshStandardMaterial({map:st})]);sb.position.set(0,y0+h+.2,z0+.5);g.add(sb);
 return c}
function makeTruck(){const g=new THREE.Group();const S=HV.truck;const hx=S.HX,zf=-S.HZ,zr=S.HZ;
 const ch=new THREE.Mesh(new THREE.BoxGeometry(1.1,.3,S.HZ*2-.5),M('#1d1e21'));ch.position.set(0,.85,0);ch.castShadow=true;g.add(ch);
 hvCab(g,hx,zf,2.1,.95,2.15,'#1f5fd1');
 const bm=new THREE.MeshStandardMaterial({map:hvLivery(),roughness:.6});const wm=M('#eef0ee',{roughness:.6});
 const bx=new THREE.Mesh(new THREE.BoxGeometry(hx*2,2.45,S.HZ*2-2.35),[bm,bm,wm,wm,wm,wm]);bx.position.set(0,1.1+1.225,zf+2.3+(S.HZ*2-2.35)/2);bx.castShadow=true;g.add(bx);
 const rd=new THREE.Mesh(new THREE.PlaneGeometry(hx*2-.1,2.35),M('#d9dcdc',{roughness:.5}));rd.position.set(0,2.33,zr+.012);g.add(rd);
 for(const sx of [-1,1]){const sk=new THREE.Mesh(new THREE.BoxGeometry(.05,.3,3),M('#888',{metalness:.5}));sk.position.set(sx*(hx-.05),.75,.5);g.add(sk)}
 hvLights(g,hx,zf,zr,.95,1.0);
 g.wheels=[];g.fwheels=[];const fz=-(S.WB-S.RO),rz=S.RO;
 for(const sx of [-1,1]){const p=new THREE.Group();p.position.set(sx*(hx-.22),.52,fz);g.add(p);const w=hvWheel(.52,.32);p.add(w);g.fwheels.push(p);g.wheels.push(w);
  const r=hvWheel(.52,.3,true);r.position.set(sx*(hx-.36),.52,rz);g.add(r);g.wheels.push(r)}
 return g}
function makeBus(){const g=new THREE.Group();const S=HV.bus;const hx=S.HX,zf=-S.HZ,zr=S.HZ,L=S.HZ*2;
 const bm=new THREE.MeshPhysicalMaterial({color:'#f2f3f0',metalness:.2,roughness:.35,clearcoat:.7});
 const body=new THREE.Mesh(new THREE.BoxGeometry(hx*2,2.75,L),bm);body.position.set(0,.4+1.375,0);body.castShadow=true;g.add(body);
 const rf=new THREE.Mesh(new THREE.BoxGeometry(hx*2-.3,.22,L*.5),M('#d8dadb'));rf.position.set(0,3.25,.8);g.add(rf);
 const gl=M('#16222d',{metalness:.5,roughness:.08});
 for(const sx of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(L-1.2,1.05),gl);w.position.set(sx*(hx+.012),2.35,.3);w.rotation.y=sx*PI/2;g.add(w);
  const s1=new THREE.Mesh(new THREE.PlaneGeometry(L-.2,.16),M('#e3262e'));s1.position.set(sx*(hx+.014),1.42,0);s1.rotation.y=sx*PI/2;g.add(s1);const s2=new THREE.Mesh(new THREE.PlaneGeometry(L-.2,.1),M('#0b57c6'));s2.position.set(sx*(hx+.014),1.26,0);s2.rotation.y=sx*PI/2;g.add(s2);
  const lv=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.05),new THREE.MeshStandardMaterial({map:hvLivery(0,0,'EĞİTİM ARACI · D SINIFI'),roughness:.6}));lv.position.set(sx*(hx+.016),.95+.2,sx>0?1.6:.6);lv.rotation.y=sx*PI/2;g.add(lv);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.5),M('#222'));arm.position.set(sx*(hx+.05),2.9,zf+.2);g.add(arm);const mr=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.24),M('#222'));mr.position.set(sx*(hx+.18),2.6,zf-.05);g.add(mr)}
 const ws=new THREE.Mesh(new THREE.PlaneGeometry(hx*2-.16,1.55),gl);ws.position.set(0,2.2,zf-.012);ws.rotation.y=PI;g.add(ws);
 const rw=new THREE.Mesh(new THREE.PlaneGeometry(hx*2-.4,.7),gl);rw.position.set(0,2.6,zr+.012);g.add(rw);
 const dsp=signTex([['PARK USTASI · EĞİTİM','800 74px']],'#111','#ffb300',512,96);const ds=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.32),new THREE.MeshBasicMaterial({map:dsp}));ds.position.set(0,3.0,zf-.014);ds.rotation.y=PI;g.add(ds);
 for(const dz of [zf+.6,.9]){const d=new THREE.Mesh(new THREE.PlaneGeometry(1.15,2.4),M('#1d2a36',{metalness:.4,roughness:.15}));d.position.set(hx+.018,1.6,dz);d.rotation.y=PI/2;g.add(d);const fr=new THREE.Mesh(new THREE.PlaneGeometry(.05,2.4),M('#888'));fr.position.set(hx+.02,1.6,dz);fr.rotation.y=PI/2;g.add(fr)}
 const bp=new THREE.Mesh(new THREE.BoxGeometry(hx*2+.04,.36,.2),M('#2b2d31'));bp.position.set(0,.55,zf+.02);g.add(bp);const bp2=bp.clone();bp2.position.z=zr-.02;g.add(bp2);
 hvLights(g,hx,zf,zr,.85,1.0);
 g.wheels=[];g.fwheels=[];const fz=-(S.WB-S.RO),rz=S.RO;
 for(const sx of [-1,1]){const p=new THREE.Group();p.position.set(sx*(hx-.3),.5,fz);g.add(p);const w=hvWheel(.5,.3);p.add(w);g.fwheels.push(p);g.wheels.push(w);
  const r=hvWheel(.5,.28,true);r.position.set(sx*(hx-.42),.5,rz);g.add(r);g.wheels.push(r)}
 return g}
function makeTractor(){const g=new THREE.Group();const S=HV.tir;const hx=S.HX,zf=-S.HZ,zr=S.HZ;
 const ch=new THREE.Mesh(new THREE.BoxGeometry(1.1,.3,S.HZ*2-.3),M('#1d1e21'));ch.position.set(0,.85,0);ch.castShadow=true;g.add(ch);
 const cab=hvCab(g,hx,zf,2.35,.95,2.55,'#c3161e');
 const sp=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,TAU,0,PI/2),new THREE.MeshPhysicalMaterial({color:'#c3161e',metalness:.35,roughness:.35,clearcoat:.8}));sp.scale.set(hx-.08,.55,1.0);sp.position.set(0,.95+2.55-.02,zf+1.35);sp.castShadow=true;g.add(sp);
 const lt=hvLivery(0,0,'EĞİTİM ARACI');for(const sx of [-1,1]){const d=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.42),new THREE.MeshStandardMaterial({map:lt,roughness:.6}));d.position.set(sx*(hx+.085),1.75,zf+1.2);d.rotation.y=sx*PI/2;g.add(d)}
 const fw=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.12,20),M('#3a3c40',{metalness:.6,roughness:.4}));fw.position.set(0,1.08,S.RO-S.HO);g.add(fw);
 for(const sx of [-1,1]){const tk=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,1.1,16),M('#c9ccd0',{metalness:.8,roughness:.25}));tk.rotation.x=PI/2;tk.position.set(sx*(hx-.35),.7,zf+3.0);g.add(tk)}
 hvLights(g,hx,zf,null,.95,1.0);
 g.wheels=[];g.fwheels=[];const fz=-(S.WB-S.RO),rz=S.RO;
 for(const sx of [-1,1]){const p=new THREE.Group();p.position.set(sx*(hx-.22),.52,fz);g.add(p);const w=hvWheel(.52,.32);p.add(w);g.fwheels.push(p);g.wheels.push(w);
  const r=hvWheel(.52,.3,true);r.position.set(sx*(hx-.36),.52,rz);g.add(r);g.wheels.push(r)}
 return g}
function makeTrailer(){const g=new THREE.Group();const S=HV.tir;const hx=S.THX,L=S.THZ*2;
 const bm=new THREE.MeshStandardMaterial({map:hvLivery(0,0,'EĞİTİM ARACI · CE SINIFI'),roughness:.6});const wm=M('#eef0ee',{roughness:.6});
 const bx=new THREE.Mesh(new THREE.BoxGeometry(hx*2,2.7,L),[bm,bm,wm,wm,wm,wm]);bx.position.set(0,1.3+1.35,0);bx.castShadow=true;g.add(bx);
 const fl=new THREE.Mesh(new THREE.BoxGeometry(hx*2,.22,L),M('#2b2d31'));fl.position.set(0,1.2,0);g.add(fl);
 for(const sx of [-1,1]){const lg=new THREE.Mesh(new THREE.BoxGeometry(.12,1.0,.12),M('#555'));lg.position.set(sx*.8,.6,-S.THZ+2.8);g.add(lg)}
 for(const sx of [-1,1]){const sk=new THREE.Mesh(new THREE.BoxGeometry(.04,.35,6),M('#9aa1a8',{metalness:.5}));sk.position.set(sx*(hx-.04),.9,-1.0);g.add(sk)}
 const rd=new THREE.Mesh(new THREE.PlaneGeometry(hx*2-.1,2.6),M('#d9dcdc',{roughness:.5}));rd.position.set(0,2.65,S.THZ+.012);g.add(rd);
 const bp=new THREE.Mesh(new THREE.BoxGeometry(hx*2-.2,.18,.12),M('#c7202a'));bp.position.set(0,.6,S.THZ-.06);g.add(bp);
 hvLights(g,hx,null,S.THZ,0,1.0);
 g.wheels=[];const az=-S.TK+S.TL;for(const dz of [-1.3,0,1.3])for(const sx of [-1,1]){const r=hvWheel(.48,.28,true);r.position.set(sx*(hx-.38),.48,az+dz);g.add(r);g.wheels.push(r)}
 return g}

function makeMoto(){
 const g=new THREE.Group();const lean=new THREE.Group();g.add(lean);g.lean=lean;
 const red=new THREE.MeshPhysicalMaterial({color:'#d4141c',metalness:.5,roughness:.3,clearcoat:1});const blk=M('#17181a',{roughness:.6}),chrome=new THREE.MeshStandardMaterial({color:'#cfd3d8',metalness:1,roughness:.2});
 const tg=new THREE.TorusGeometry(.27,.075,12,28);tg.rotateY(PI/2);const rim=new THREE.CylinderGeometry(.2,.2,.06,16);rim.rotateZ(PI/2);
 g.wheels=[];g.fwheels=[];
 const fpiv=new THREE.Group();fpiv.position.set(0,.34,-.7);lean.add(fpiv);g.fwheels.push(fpiv);
 for(const [z,par] of [[-.7,fpiv],[.7,lean]]){const w=new THREE.Group();const t=new THREE.Mesh(tg,M('#111',{roughness:.9}));t.castShadow=true;w.add(t);w.add(new THREE.Mesh(rim,chrome));if(par===fpiv){par.add(w)}else{w.position.set(0,.34,z);par.add(w)}g.wheels.push(w)}
 const fork=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.75,8),chrome);fork.position.set(0,.36,.05);fork.rotation.x=-.35;fpiv.add(fork);
 const bar=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.72,8),blk);bar.rotation.z=PI/2;bar.position.set(0,.72,.2);fpiv.add(bar);
 const hl=new THREE.Mesh(new THREE.SphereGeometry(.09,16,10),new THREE.MeshStandardMaterial({color:'#fff',emissive:'#fff4cf',emissiveIntensity:.6}));hl.position.set(0,.56,-.05);fpiv.add(hl);
 const tank=new THREE.Mesh(new THREE.SphereGeometry(.24,18,12),red);tank.scale.set(1,.75,1.45);tank.position.set(0,.82,-.18);tank.castShadow=true;lean.add(tank);
 const seat=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.7),blk);seat.position.set(0,.84,.35);lean.add(seat);
 const eng=new THREE.Mesh(new THREE.BoxGeometry(.3,.32,.42),M('#3b3f45',{metalness:.6,roughness:.4}));eng.position.set(0,.5,.02);eng.castShadow=true;lean.add(eng);
 const ex=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.8,10),chrome);ex.rotation.x=PI/2-.15;ex.position.set(.18,.38,.45);lean.add(ex);
 const tail=new THREE.Mesh(new THREE.BoxGeometry(.24,.12,.36),red);tail.position.set(0,.88,.78);lean.add(tail);
 g.tail=new THREE.MeshStandardMaterial({color:'#7a0b10',emissive:'#ff1a1a',emissiveIntensity:.35});const tl=new THREE.Mesh(new THREE.BoxGeometry(.14,.05,.03),g.tail);tl.position.set(0,.60,1.02);lean.add(tl);
 g.ind=[[],[]];for(const sx of [-1,1])for(const z of [-.42,1.0]){const m=new THREE.MeshStandardMaterial({color:'#8a5200',emissive:'#000'});const b=new THREE.Mesh(new THREE.SphereGeometry(.024,10,8),m);b.position.set(sx*(z<0?.25:.19),z<0?.97:.51,z);lean.add(b);g.ind[sx<0?0:1].push(m)}
 g.rev=new THREE.MeshStandardMaterial({color:'#333'});
 g.procN=lean.children.length;
 g.suruN=lean.children.length;
 // sürücü
 const suit=M('#1e2a38',{roughness:.8}),jk=M('#e3262e',{roughness:.7});
 const torso=new THREE.Mesh(new THREE.CylinderGeometry(.17,.15,.62,12),jk);torso.position.set(0,1.28,.28);torso.rotation.x=-.45;torso.castShadow=true;lean.add(torso);
 const helm=new THREE.Mesh(new THREE.SphereGeometry(.15,18,14),new THREE.MeshPhysicalMaterial({color:'#ffffff',clearcoat:1,roughness:.2}));helm.position.set(0,1.66,.12);helm.castShadow=true;lean.add(helm);
 const vis=new THREE.Mesh(new THREE.SphereGeometry(.152,18,14,-.9,1.8,1.1,.7),M('#111',{metalness:.6,roughness:.1}));vis.rotation.y=PI;vis.position.copy(helm.position);lean.add(vis);
 for(const sx of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.55,8),jk);a.position.set(sx*.22,1.15,0);a.rotation.x=-1.0;a.rotation.z=sx*.25;lean.add(a);const l=new THREE.Mesh(new THREE.CylinderGeometry(.065,.06,.62,8),suit);l.position.set(sx*.2,.72,.25);l.rotation.x=.9;lean.add(l);const l2=new THREE.Mesh(new THREE.CylinderGeometry(.055,.05,.45,8),suit);l2.position.set(sx*.21,.5,.05);l2.rotation.x=-.4;lean.add(l2)}
 g.suru=lean.children.slice(g.suruN);
 const L=new THREE.Mesh(new THREE.PlaneGeometry(.18,.18),new THREE.MeshStandardMaterial({map:signTex([['L','800 200px']],'#ffffff','#e3262e',256,256)}));L.scale.setScalar(.85);L.position.set(0,.40,1.045);L.rotation.x=-.25;lean.add(L);
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(.9,2.3),new THREE.MeshBasicMaterial({map:blobTex(),transparent:true,depthWrite:false,opacity:.5}));sh.rotation.x=-PI/2;sh.position.y=.02;g.add(sh);
 return g}

/* gerçek 3D motosiklet modeli (Sketchfab CC-BY: Sidra) — prosedürel gövdenin yerine geçer, sürücü korunur */
function loadMoto3D(g){if(!THREE.GLTFLoader)return;new THREE.GLTFLoader().load('models/pu3_moto.glb',gl=>{try{const sc=gl.scene;const b2=sc.getObjectByName('Body_003');if(b2&&b2.parent)b2.parent.remove(b2);
 const Rt=new THREE.Group();Rt.add(sc);Rt.rotation.y=PI;Rt.updateMatrixWorld(true);const wf=sc.getObjectByName('Wheel_F'),wb=sc.getObjectByName('Wheel_B'),stn=sc.getObjectByName('Steer');if(!wf||!wb||!stn)return;
 const cen=o=>new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());/* model yan ayak üstünde yatık ve gidon kırık: tekerin gerçek dingilini bul, dikleştir */const dingil=o=>{o.updateMatrixWorld(true);let m=null;o.traverse(q=>{if(q.isMesh&&/Mat_Wheel/.test(q.name+q.material.name))m=q});if(!m)o.traverse(q=>{if(q.isMesh)m=m||q});const p=m.geometry.attributes.position,v=new THREE.Vector3(),c=new THREE.Vector3(),L=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);L.push(v.clone());c.add(v)}c.multiplyScalar(1/L.length);let a=new THREE.Vector3(1,0,0);for(let n=0;n<60;n++){const q=new THREE.Vector3();let t=0;for(const u of L){const d=v.copy(u).sub(c),k=d.dot(a);q.addScaledVector(d,k);t=Math.max(t,d.lengthSq())}a.addScaledVector(q,-1.2/(t*L.length)).normalize()}return a.x<0?a.negate():a};const DX=new THREE.Vector3(1,0,0),cevir=(o,q,m)=>{o.updateMatrixWorld(true);const M=new THREE.Matrix4().makeTranslation(m.x,m.y,m.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(new THREE.Matrix4().makeTranslation(-m.x,-m.y,-m.z)).multiply(o.matrixWorld),P=new THREE.Matrix4();if(o.parent)P.copy(o.parent.matrixWorld).invert();P.multiply(M).decompose(o.position,o.quaternion,o.scale);o.updateMatrixWorld(true)};{cevir(Rt,new THREE.Quaternion().setFromUnitVectors(dingil(wb),DX),cen(wb));const m=cen(wf);m.z+=.05;const rk=.46,k=new THREE.Vector3(0,Math.cos(rk),Math.sin(rk));let en=9,ac=0;const a0=dingil(wf);for(let a=-.7;a<=.7;a+=.005){const z=Math.abs(a0.clone().applyAxisAngle(k,a).z);if(z<en){en=z;ac=a}}const q=new THREE.Quaternion().setFromAxisAngle(k,ac),ic=stn.getObjectByName('Wheel_F');cevir(stn,q,m);if(!ic)cevir(wf,q,m);cevir(wf,new THREE.Quaternion().setFromUnitVectors(dingil(wf),DX),cen(wf));cevir(wb,new THREE.Quaternion().setFromUnitVectors(dingil(wb),DX),cen(wb))}let F=cen(wf),B=cen(wb);const s_=MOTO.WB/Math.abs(F.z-B.z);Rt.scale.setScalar(s_);Rt.updateMatrixWorld(true);F=cen(wf);B=cen(wb);
 Rt.position.set(-(F.x+B.x)/2,.34-(F.y+B.y)/2,-(F.z+B.z)/2);const lean=g.lean;
 for(let i=0;i<g.procN;i++){const o=lean.children[i];o.traverse(m=>{if(m.isMesh&&!g.ind.some(a=>a.includes(m.material))&&m.material!==g.tail)m.visible=false})}
 lean.add(Rt);lean.updateMatrixWorld(true);F=cen(wf);B=cen(wb);const toL=v=>lean.worldToLocal(v.clone());
 const sp=new THREE.Group();sp.position.copy(toL(F));lean.add(sp);lean.updateMatrixWorld(true);sp.attach(stn);const fs=new THREE.Group();fs.position.copy(sp.worldToLocal(F.clone()));sp.add(fs);sp.updateMatrixWorld(true);fs.attach(wf);
 const rs=new THREE.Group();rs.position.copy(toL(B));lean.add(rs);lean.updateMatrixWorld(true);rs.attach(wb);
 sc.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});for(const o of lean.children)if(o!==Rt&&o.isMesh&&o.visible&&o.position.z>.7&&(o.material===g.tail||g.ind.some(a=>a.includes(o.material)))){if(o.material===g.tail){o.position.set(0,.745,.675);o.scale.multiplyScalar(.7)}else o.position.y-=.19}g.wheels=[fs,rs];g.fwheels=[sp];g.real=true}catch(e){console.warn('moto3d',e)}},undefined,()=>{})}
/* =================== AUDIO =================== */
const AU={ctx:null,on:SET.snd==='1'};const volSfx=()=>+LS.get('pu3sfxv','45')/100,volVox=()=>+LS.get('pu3voxv','100')/100*1.6;
function applyVol(){if(!AU.ctx)return;const t=AU.ctx.currentTime;AU.sfx.gain.setTargetAtTime(volSfx(),t,.05);AU.vox.gain.setTargetAtTime(volVox(),t,.05)}const BUF={};
function loadSounds(){const c=AU.ctx;['tick','tock','start','horn','belt','hb_on','hb_off','cone','win','fail','hv_idle','hv_air','hv_beep','hv_horn'].map(n=>[n,'snd/'+n+'.mp3']).concat([['idle','snd/idle.wav']]).forEach(([n,u])=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>c.decodeAudioData(b)).then(buf=>{BUF[n]=buf;if(n==='idle')startIdle();if(n==='hv_idle')startHvIdle()}).catch(()=>{}))}
function play(n,vol,rate,delay){const b=BUF[n];if(!b||!AU.ctx||!AU.on)return false;const c=AU.ctx,s=c.createBufferSource();s.buffer=b;if(rate)s.playbackRate.value=rate;const g=c.createGain();g.gain.value=vol==null?.8:vol;s.connect(g);g.connect(AU.sfx);s.start(c.currentTime+(delay||0));return true}
function startHvIdle(){const c=AU.ctx;if(AU.hvIdle||!BUF.hv_idle)return;const s=c.createBufferSource();s.buffer=BUF.hv_idle;s.loop=true;s.loopStart=.5;s.loopEnd=BUF.hv_idle.duration-.5;const g=c.createGain();g.gain.value=0;s.connect(g);g.connect(AU.sfx);s.start();AU.hvIdle={s,g}}
function startIdle(){const c=AU.ctx;if(AU.idle||!BUF.idle)return;const s=c.createBufferSource();s.buffer=BUF.idle;s.loop=true;s.loopStart=.02;s.loopEnd=BUF.idle.duration-.02;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=3000;f.Q.value=.7;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AU.sfx);s.start();AU.idle={s,g,f}}
function auInit(){if(AU.ctx||!AU.on)return;try{const C=window.AudioContext||window.webkitAudioContext;const c=new C();AU.ctx=c;AU.master=c.createGain();AU.master.gain.value=.5;AU.master.connect(c.destination);AU.sfx=c.createGain();AU.sfx.gain.value=volSfx();AU.sfx.connect(AU.master);AU.vox=c.createGain();AU.vox.gain.value=volVox();AU.vox.connect(AU.master);
 const o=c.createOscillator();o.type='sawtooth';const o2=c.createOscillator();o2.type='square';const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const gn=c.createGain();gn.gain.value=0;o.connect(f);o2.connect(f);f.connect(gn);gn.connect(AU.sfx);o.start();o2.start();AU.eng={o,o2,f,gn};loadSounds();sesYukle()}catch(e){AU.ctx=null}}
function beep(freq,dur,type,vol,delay){if(!AU.ctx||!AU.on)return;const c=AU.ctx,t=c.currentTime+(delay||0);const o=c.createOscillator();o.type=type||'sine';o.frequency.value=freq;const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.2,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AU.sfx);o.start(t);o.stop(t+dur+.05)}
/* 1.1 · gerçek sesler: üç devirli motor, lastik, yağmur, şehir, kısa efektler (snd/s1..s3) */
const SESN=+LS.get('pu3ses','1'),SB={},SLP={},SPER=7.8;
function sesYukle(){if(!SESN)return;const c=AU.ctx;for(const n of ['idle','orta','yuksek','tekerlek','yagmur','sehir','motor_i','motor_o','fren','vites','carpma','yanlis','dogru','dokunma','adim','geri'])fetch('snd/s'+SESN+'/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>c.decodeAudioData(b)).then(b=>{SB[n]=b;if(b.duration>SPER){const s=c.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.15;s.loopEnd=.15+SPER;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=9000;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AU.sfx);s.start(0,.15);SLP[n]={s,f,g}}}).catch(()=>{})}
function ses(n,v,hz){const b=SB[n];if(!b||!AU.ctx||!AU.on)return false;const c=AU.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=b;if(hz)s.playbackRate.value=hz;g.gain.value=v;s.connect(g);g.connect(AU.sfx);s.start();return true}
let DVR=850;function devir(sp,moto){const G=moto?[0,7,13,20,40]:[0,4.6,9.5,16,40],k=G.findIndex((x,i)=>i&&sp<x),i=Math.max(1,k<0?4:k),q=clamp((sp-G[i-1])/(G[i]-G[i-1]),0,1);return (i===1?850:1500+i*90)+q*(i===1?2050:1500)+(IN.gas?(sp<1?500:350):0)}
function dongu(n,g,hz,lp){const l=SLP[n];if(!l)return;const t=AU.ctx.currentTime;l.g.gain.setTargetAtTime(g,t,.12);if(hz)l.s.playbackRate.setTargetAtTime(hz,t,.09);if(lp)l.f.frequency.setTargetAtTime(lp,t,.15)}
function motorTick(on,sp){const moto=state.veh==='moto',agir=!!HV[state.veh],var_=moto?SLP.motor_i&&SLP.motor_o:SLP.idle&&SLP.orta&&SLP.yuksek;const E=ENGP[SET.body]||ENGP.r2;
 DVR+=(devir(sp,moto)-DVR)*.09;const d=DVR,yk=IN.gas?1:.68,ton=clamp(E.r,.88,1.12),ic=state.camMode==='drv';const a=on&&var_&&!agir?yk*(moto?.27:.26):0,z=clamp((d-1000)/900,0,1),y=clamp((d-2700)/900,0,1),lp=(ic?2600:5200)+(IN.gas?1600:0);
 dongu('idle',moto?0:a*Math.cos(z*PI/2),clamp(d/850,.85,1.7)*ton,lp);dongu('orta',moto?0:a*Math.sin(z*PI/2)*Math.cos(y*PI/2),clamp(d/2300,.62,1.4)*ton,lp);dongu('yuksek',moto?0:a*.9*Math.sin(y*PI/2),clamp(d/3700,.7,1.25)*ton,lp);
 dongu('motor_i',moto?a*Math.cos(z*PI/2):0,clamp(d/900,.85,1.7),lp);dongu('motor_o',moto?a*Math.sin(z*PI/2):0,clamp(d/2600,.62,1.45),lp);
 dongu('tekerlek',on?Math.min(1,sp/14)*(moto?.09:.2):0,clamp(.8+sp*.02,.8,1.2),HAVA.y?9000:3600);dongu('yagmur',on&&HAVA.on&&HAVA.y?.22:0,1,ic?3800:9000);dongu('sehir',on&&state.lvl&&(SRB(state.lvl.id)||state.lvl.id==='yol')?(HAVA.y?.05:.12):0,1,ic?2200:8000);return !!var_&&!agir}
let tk=0;function click(){if(!AU.ctx||!AU.on)return;if(play((tk++)%2?'tock':'tick',.9))return;const c=AU.ctx,b=c.createBuffer(1,800,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<800;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/90);const s=c.createBufferSource();s.buffer=b;const g=c.createGain();g.gain.value=.35;s.connect(g);g.connect(AU.sfx);s.start()}
function noise(dur,vol,ff,type,q,delay,f2){if(!AU.ctx||!AU.on)return;const c=AU.ctx,t=c.currentTime+(delay||0),n=Math.max(1,c.sampleRate*dur|0),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type=type||'lowpass';f.frequency.setValueAtTime(ff||1200,t);if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+dur);f.Q.value=q||1;const g=c.createGain();g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(AU.sfx);s.start(t)}
const SFX2b={tap:()=>{noise(.03,.12,3200,'bandpass',2);beep(1400,.03,'sine',.04)},
 belt:()=>{noise(.025,.35,4200,'bandpass',3);noise(.03,.35,2600,'bandpass',3,.09)},
 ratchet:()=>{for(let i=0;i<6;i++)noise(.018,.22,3000,'bandpass',4,i*.035)},
 release:()=>noise(.12,.14,1800,'bandpass',1.5,0,600),
 cone:()=>{beep(95,.22,'sine',.35);noise(.12,.3,700,'lowpass',1)},
 line:()=>{beep(1250,.06,'square',.05);beep(1250,.06,'square',.05,.09)},
 squeal:()=>noise(.55,.09,2600,'bandpass',8,0,1900),
 start:()=>{noise(.5,.12,300,'lowpass',2,0,900);for(let i=0;i<5;i++)beep(55+i*4,.09,'sawtooth',.08,i*.1);beep(70,.5,'sawtooth',.07,.5)},
 gear:()=>{noise(.05,.25,500,'lowpass',2);beep(140,.05,'square',.05)},
 fail:()=>{[392,330,262].forEach((f,i)=>beep(f,.28,'triangle',.16,i*.16))},
 whoosh:()=>noise(.7,.12,300,'bandpass',.8,0,2800)};
const SFX2=new Proxy(SFX2b,{get(t,k){const q={tap:['dokunma',.28],gear:['vites',.75],cone:['carpma',.95],squeal:['fren',.5]}[k];if(q&&SB[q[0]])return ()=>{ses(q[0],q[1])};const hv=!!HV[state.veh];const m={belt:['belt',.9],ratchet:['hb_on',.8],release:hv&&BUF.hv_air?['hv_air',.8]:['hb_off',.8],cone:['cone',.9],start:['start',.85],fail:['fail',.7]}[k];if(m)return ()=>{if(!play(m[0],m[1]))t[k]()};return t[k]}});
const SFX={err:()=>{if(ses('yanlis',.6))return;beep(180,.35,'square',.18);beep(140,.4,'square',.15,.12)},ok:()=>{if(state.mode!=='play'&&ses('dogru',.6))return;if(!play('win',.8))[523,659,784,1046].forEach((f,i)=>beep(f,.25,'triangle',.18,i*.1))},step:()=>{if(!ses('adim',.45))beep(880,.12,'sine',.12)},horn:()=>{if(!(HV[state.veh]&&play('hv_horn',.9))&&!play('horn',.9)){beep(420,.5,'sawtooth',.12);beep(530,.5,'sawtooth',.1)}},big:()=>{if(SET.voice==='1'&&VOSET&&VOSET.has(VOH('Dur'))){speak('Dur');return}beep(990,.25,'square',.2);beep(990,.25,'square',.2,.3)}};

let trVoice=null;function pickVoice(){try{const vs=speechSynthesis.getVoices();const tr=vs.filter(v=>/^tr/i.test(v.lang));trVoice=tr.find(v=>/premium|enhanced|yelda|google/i.test(v.name))||tr.find(v=>v.localService)||tr[0]||null}catch(e){}}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice()}catch(e){}
const TTS=(()=>{try{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.TextToSpeech||null}catch(e){return null}})();
function ttsClean(t){return String(t).replace(/<[^>]+>/g,'').replace(/~\s*/g,'yaklaşık ').replace(/(\d+)\s*°/g,'$1 derece').replace(/(\d+)\s*[–-]\s*(\d+)/g,'$1 ile $2').replace(/(\d+)\s*cm\b/g,'$1 santim').replace(/(\d+)\s*m\b/g,'$1 metre').replace(/→/g,', ').replace(/\s+/g,' ').trim()}
const VOH=t=>{let x=5381;for(const c of t)x=((x*33)^c.codePointAt(0))>>>0;return x.toString(16)};let VOSET=null,voSrc=null,voNo=0;const VOBUF={};
let voBek='';fetch('snd/v/list.json').then(r=>r.ok?r.json():[]).then(a=>{VOSET=new Set(a)}).catch(()=>{VOSET=new Set()}).then(()=>{const t=voBek;voBek='';if(t)speak(t)});
function voStop(){voBek='';voNo++;try{if(voSrc){voSrc.stop();voSrc=null}}catch(e){}try{TTS&&TTS.stop().catch(()=>{})}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function voPlay(h){const go=b=>{voStop();if(!AU.ctx)return;const s=AU.ctx.createBufferSource(),g=AU.ctx.createGain();g.gain.value=1;s.buffer=b;s.connect(g);g.connect(AU.vox||AU.ctx.destination);s.start();voSrc=s};
 if(VOBUF[h])return go(VOBUF[h]);voStop();const n=voNo;fetch('snd/v/'+h+'.mp3').then(r=>r.arrayBuffer()).then(ab=>AU.ctx.decodeAudioData(ab)).then(b=>{VOBUF[h]=b;if(n===voNo)go(b)}).catch(()=>{})}
let spkT=0;function speak(t){if(SET.voice!=='1'||!AU.on)return;t=ttsClean(t);if(!t)return;if(!VOSET){voBek=t;return}{const h=VOH(t);if(VOSET.has(h)){if(!AU.ctx)auInit();if(AU.ctx)voPlay(h);return}}
 if(TTS){try{TTS.stop().catch(()=>{}).finally(()=>TTS.speak({text:t,lang:'tr-TR',rate:1.0,pitch:1.0,volume:Math.min(1,volVox()/1.6),category:'playback'}).catch(()=>{}))}catch(e){}return}
 try{if(!window.speechSynthesis)return;const ss=speechSynthesis;const go=()=>{const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(trVoice)u.voice=trVoice;u.rate=.98;u.pitch=1;ss.speak(u)};clearTimeout(spkT);if(ss.speaking||ss.pending){ss.cancel();spkT=setTimeout(go,120)}else go()}catch(e){}}
/* =================== DURUM =================== */
const state={mode:'menu',veh:'car',play:'egitim',lvl:null,run:false,t:0,camMode:SET.cam,full:null,paused:false};
const IN={gas:0,brk:0,l:0,r:0,wheel:0};
let V=null; // aktif araç durumu
let E=null; // hatalar
const carObj={car:null,moto:null,hv:{}};
const BODIES=[['hb','Şehir hatchback','Başlangıç aracı'],['ls','Klasik hatchback','Kompakt ve çevik'],['kr','Sportif sedan','Dengeli ve şık'],['ng','Lüks sedan','Ağırbaşlı klasik gövde'],['p9','Klasik spor','Arkadan motorlu klasik']];
const COLORS=[['#a30c14','Kırmızı'],['#eceff1','Beyaz'],['#15171a','Siyah'],['#8d949b','Gümüş'],['#1f4fa3','Mavi'],['#d9661a','Turuncu']];
function cockpit2(c){const k=new THREE.Group(),PIh=PI/2;
 const S=col=>new THREE.MeshBasicMaterial({color:col});
 const dark=S('#101114'),mid=S('#1a1c21'),soft=S('#23262c'),trim=S('#3a3f48'),lite=S('#4a4e56'),leath=new THREE.MeshStandardMaterial({color:'#0b0b0d',roughness:.55,metalness:0,envMapIntensity:0}),top=S('#16181c'),chrome=new THREE.MeshStandardMaterial({color:'#d5d9df',metalness:.85,roughness:.3,emissive:'#555',emissiveIntensity:.4});
 const bx=(w,h,d,x,y,z,m,rx,ry,rz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||dark);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);k.add(o);return o};
 const pl=(w,h,x,y,z,tex,rx)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));o.position.set(x,y,z);o.rotation.x=rx||0;k.add(o);return o};
 // torpido gövdesi
 const sh=new THREE.Shape();[[.40,.45],[.47,.86],[.44,1.03],[.50,1.075],[.62,1.085],[1.16,1.05],[1.18,.45]].forEach((q,i)=>i?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1]));
 const dg=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false}),dark);dg.rotation.y=PIh;dg.position.x=-.8;k.add(dg);bx(1.6,.004,.57,0,1.071,-.89,top,-.062);
 bx(1.58,.075,.03,0,.955,-.452,soft,-.22);bx(1.58,.012,.02,0,.915,-.463,chrome);
 // gösterge yuvası + gösterge
 bx(.5,.03,.24,-.36,1.215,-.68,dark,-.05);bx(.03,.13,.22,-.6,1.15,-.68,dark);bx(.03,.13,.22,-.12,1.15,-.68,dark);bx(.46,.13,.02,-.36,1.15,-.79,S('#050607'));
 const gT=ctex(512,160,(q,W,H)=>{q.fillStyle='#05070a';q.fillRect(0,0,W,H);for(const [cx,mx,lab,stp] of [[120,220,'km/sa',20],[392,8,'x1000 d/dk',1]]){q.lineWidth=3;q.strokeStyle='#3d9bff';q.beginPath();q.arc(cx,92,64,PI*.75,PI*2.25);q.stroke();q.font='600 13px Arial';q.textAlign='center';q.textBaseline='middle';for(let v=0;v<=mx;v+=stp){const a=PI*.75+PI*1.5*v/mx;q.strokeStyle='#e8eef7';q.lineWidth=2;q.beginPath();q.moveTo(cx+Math.cos(a)*64,92+Math.sin(a)*64);q.lineTo(cx+Math.cos(a)*55,92+Math.sin(a)*55);q.stroke();if(mx>10?v%40===0:true){q.fillStyle='#dfe7f2';q.fillText(v,cx+Math.cos(a)*43,92+Math.sin(a)*43)}}q.fillStyle='#8fb9ee';q.font='600 11px Arial';q.fillText(lab,cx,132)}q.fillStyle='#0d1522';q.fillRect(206,44,100,84);q.fillStyle='#7fe08a';q.font='700 13px Arial';q.textAlign='center';q.fillText('HAZIR',256,62);q.fillStyle='#dfe7f2';q.font='600 12px Arial';q.fillText('Yakıt  ▮▮▮▮▯',256,88);q.fillText('Isı  ▮▮▯▯▯',256,110)},1,1);
 const cl=pl(.44,.1375,-.36,1.15,-.778,gT,-.12);
 const ndl=(x)=>{const g=new THREE.Group();g.position.set(x,-.0103,.003);const n=new THREE.Mesh(new THREE.PlaneGeometry(.05,.004),new THREE.MeshBasicMaterial({color:'#ff4a2a'}));n.position.x=.022;g.add(n);cl.add(g);return g};
 k.ndS=ndl(-.117);k.ndR=ndl(.117);
 // direksiyon
 const sw=new THREE.Group();sw.position.set(-.36,.99,-.54);sw.rotation.x=-.38;
 sw.add(new THREE.Mesh(new THREE.TorusGeometry(.172,.02,14,40),leath));
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(.062,.07,.045,28),mid);hub.rotation.x=PIh;sw.add(hub);
 const pad=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.05,28),soft);pad.rotation.x=PIh;pad.position.z=.004;sw.add(pad);
 for(const a of [0,PI,-PIh]){const sp=new THREE.Mesh(new THREE.BoxGeometry(.115,.03,.018),mid);sp.position.set(Math.cos(a)*.112,Math.sin(a)*.112,0);sp.rotation.z=a;sw.add(sp)}
 for(const sx of [-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(.05,.022,.004),trim);b.position.set(sx*.1,0,.011);sw.add(b)}
 k.add(sw);k.sw=sw;const col=new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,.3,16),dark);col.rotation.x=PIh-.38;col.position.set(-.36,.93,-.67);k.add(col);
 bx(.16,.012,.02,-.56,1.0,-.6,mid,0,0,.25);bx(.16,.012,.02,-.16,1.0,-.6,mid,0,0,-.25);
 // orta ekran
 const sT=ctex(384,224,(q,W,H)=>{q.fillStyle='#0c1320';q.fillRect(0,0,W,H);q.fillStyle='#16233a';q.fillRect(0,0,W,34);q.fillStyle='#fff';q.font='700 17px Arial';q.textBaseline='middle';q.fillText('Park',14,18);q.fillStyle='#ffc21a';q.fillText('Ustası',56,18);q.fillStyle='#9fb3cc';q.font='600 13px Arial';q.textAlign='right';q.fillText('12:30   21°C',W-12,18);q.textAlign='left';q.fillStyle='#1b2a44';q.fillRect(12,46,228,166);q.strokeStyle='#3a4f73';q.lineWidth=9;q.beginPath();q.moveTo(30,200);q.lineTo(110,120);q.lineTo(230,96);q.stroke();q.beginPath();q.moveTo(110,120);q.lineTo(90,50);q.stroke();q.strokeStyle='#4aa3ff';q.lineWidth=4;q.beginPath();q.moveTo(30,200);q.lineTo(110,120);q.lineTo(230,96);q.stroke();q.fillStyle='#ffc21a';q.beginPath();q.arc(110,120,7,0,7);q.fill();for(const [i,t] of [[0,'Radyo'],[1,'Telefon'],[2,'Ayarlar']]){q.fillStyle='#16233a';q.fillRect(252,46+i*57,120,48);q.fillStyle='#dfe7f2';q.font='600 14px Arial';q.fillText(t,264,70+i*57)}},1,1);
 bx(.34,.2,.025,.1,1.155,-.615,S('#08090b'),-.16);pl(.31,.18,.1,1.155,-.6,sT,-.16);bx(.08,.07,.06,.1,1.07,-.63,dark);
 // havalandırma + klima
 const vT=ctex(128,48,(q,W,H)=>{q.fillStyle='#0a0b0d';q.fillRect(0,0,W,H);q.fillStyle='#2b2e35';for(let i=0;i<5;i++)q.fillRect(6,5+i*8,W-12,3);q.strokeStyle='#5a606b';q.lineWidth=2;q.strokeRect(1,1,W-2,H-2)},1,1);
 for(const x of [-.7,-.06,.26,.66])pl(.17,.062,x,1.0,-.444,vT,-.12);
 const aT=ctex(256,64,(q,W,H)=>{q.fillStyle='#101216';q.fillRect(0,0,W,H);for(const cx of [36,128,220]){q.fillStyle='#23262d';q.beginPath();q.arc(cx,32,22,0,7);q.fill();q.strokeStyle='#8d949f';q.lineWidth=2;q.stroke();q.strokeStyle='#ffc21a';q.lineWidth=3;q.beginPath();q.moveTo(cx,32);q.lineTo(cx+10,18);q.stroke()}q.fillStyle='#7fb3ff';q.font='600 11px Arial';q.textAlign='center';q.fillText('A/C',82,36);q.fillStyle='#ff8a6a';q.fillText('ISI',174,36)},1,1);
 pl(.3,.075,.1,.86,-.468,aT,-.17);bx(.52,.006,.012,.5,.80,-.462,trim);bx(.06,.012,.012,.5,.86,-.468,chrome);
 // orta konsol + vites
 bx(.26,.34,.9,.04,.42,-.05,mid);bx(.2,.02,.3,.04,.6,-.2,soft);const gl=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.13,10),chrome);gl.position.set(.04,.67,-.2);gl.rotation.x=-.2;k.add(gl);const gk=new THREE.Mesh(new THREE.SphereGeometry(.03,14,10),leath);gk.position.set(.04,.74,-.215);k.add(gk);
 // direkler, tavan, güneşlik, ayna
 for(const sx of [-1,1]){const d=new THREE.Vector3(-sx*.13,.5,.62).normalize(),o=bx(.06,.86,.1,sx*.72,1.31,-.78,lite);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);
  bx(.06,.6,1.5,sx*.81,.74,.05,mid);bx(.09,.04,1.5,sx*.8,1.06,.05,soft);bx(.05,.06,.3,sx*.775,.9,-.1,trim);bx(.07,.05,1.3,sx*.74,1.62,.1,lite);
  const mh=bx(.07,.14,.24,sx*.97,1.1,-.82,dark,0,sx*.3);const mg=new THREE.Mesh(new THREE.PlaneGeometry(.2,.11),new THREE.MeshStandardMaterial({color:'#9fb4c8',metalness:.9,roughness:.08}));mg.position.set(sx*.97,1.1,-.69);mg.rotation.y=sx*.3+(sx>0?0:0);k.add(mg);
  bx(.34,.018,.15,sx*.36,1.6,-.52,lite,.25)}
 bx(1.5,.06,.26,0,1.66,-.5,lite,.2);bx(1.5,.04,1.4,0,1.7,.3,lite);
 k.position.z=.42;
 bx(.25,.075,.025,0,1.52,-.62,dark);const rg=new THREE.Mesh(new THREE.PlaneGeometry(.22,.055),new THREE.MeshStandardMaterial({color:'#aebfd0',metalness:.9,roughness:.1}));rg.position.set(0,1.52,-.605);k.add(rg);bx(.02,.1,.02,0,1.6,-.63,dark);
 return k}
function aracHazir(k){return k==='r2'?!!REAL2.scene:k==='r'?!!REAL.scene:XCARS[k]?!!(XREAL[k]&&XREAL[k]!=='loading'):true}
// model inmeden kaba taslak araç gösterilmez: garajda önceki araç kalır, ilk açılışta gizli bekler
function rebuildCar(zorla){const hz=zorla===true||aracHazir(SET.body);if(!hz)loadX(SET.body);if(!hz&&carObj.car&&!carObj.car.taslak)return;const o=carObj.car,vis=o?o.visible:true;if(o){scene.remove(o)}carObj.car=makeCar(SET.color,true,SET.body);carObj.car.scale.setScalar(CARK);carObj.car.visible=vis;if(!hz){const c=carObj.car;c.taslak=true;c.children.forEach(m=>{m.visible=false});setTimeout(()=>{if(carObj.car===c)rebuildCar(true)},9000)}scene.add(carObj.car);if(carObj.car.signZ!=null)seatSign(carObj.car,carObj.car.signZ);if(V)syncVeh(0)}
const GPOS=[128,0,37];let garT=0;
function openGarage(){BODIES.forEach((b,i)=>setTimeout(()=>loadX(b[0]),300+500*i));state.mode='garage';show('gar');garT=0;vehVis('car');renderGar()}
function renderGar(){$('garBody').innerHTML=BODIES.map(b=>`<button class="gcard${b[0]===SET.body?' on':''}" data-b="${b[0]}"><b>${b[0]===SET.body&&!aracHazir(b[0])?'Yükleniyor…':b[1]}</b><small>${b[2]}</small></button>`).join('');
 $('garCol').innerHTML=COLORS.map(c=>`<button class="sw${c[0]===SET.color?' on':''}" data-c="${c[0]}" style="background:${c[0]}" aria-label="${c[1]}"></button>`).join('');$('garColName').textContent=(COLORS.find(c=>c[0]===SET.color)||['',''])[1]}
function newErrors(){return {r:[],y:[],b:[],keys:{}}}

/* =================== FİZİK =================== */
const CARK=.92;const CAR={WB:2.45,RO:1.23,HX:.82,HZ:1.93,MAXS:.62,WH:540},MOTO={WB:1.4,RO:.7,HX:.4,HZ:1.05,MAXS:.62,WH:220};
const HV={truck:{WB:3.7,RO:1.8,HX:1.25,HZ:3,MAXS:.62,WH:720,ACC:1.5,VMAX:11},bus:{WB:6,RO:2.7,HX:1.27,HZ:6,MAXS:.72,WH:720,ACC:1.4,VMAX:11},tir:{WB:3.7,RO:1.8,HX:1.25,HZ:3,MAXS:.62,WH:720,ACC:1.2,VMAX:10,HO:.35,TL:8.7,THX:1.25,THZ:6.8,TK:5.5}};
const VNAME={car:'Otomobil (B)',moto:'Motosiklet (A2)',truck:'Çekici (C)',bus:'Otobüs (D)',tir:'Tır (CE)'};const VGRP=v=>v==='car'?'car':v==='moto'?'moto':'agir';
function spec(){return state.veh==='moto'?MOTO:HV[state.veh]||CAR}
function trC(v){const S=spec();const f=fwd(v.b);const hx=v.tx+f[0]*S.TL,hz=v.tz+f[1]*S.TL;return [hx-f[0]*S.TK,hz-f[1]*S.TK]}
function trObb(v){const S=spec();const c=trC(v);const ax=axes(v.b);return {cx:c[0],cz:c[1],hx:S.THX,hz:S.THZ,u1:ax.u1,u2:ax.u2}}
function hasTr(v){return !!(spec().TL&&v&&v.b!==undefined)}
function vBoxes(v){return hasTr(v)?[vObb(v),trObb(v)]:[vObb(v)]}
function vehVis(veh){carObj.car.visible=veh==='car';carObj.moto.visible=veh==='moto';for(const k in carObj.hv)carObj.hv[k].visible=k===veh||(k==='trailer'&&veh==='tir')}
/* =================== AĞIR VASITA (C · D · CE) — MEB MTSK Yönetmeliği md. 34/2 =================== */
const HCL={truck:{p:'c',z0:150,cls:'C',nm:'Çekici'},bus:{p:'d',z0:255,cls:'D',nm:'Otobüs'},tir:{p:'e',z0:360,cls:'CE',nm:'Tır'}};
const HR={};
function hvLen(veh){const S=HV[veh];return {FR:S.HZ,RR:S.TL?S.RO-S.HO+S.TK+S.THZ:S.HZ}}
function rearX(){const S=spec();return hasTr(V)?trC(V)[0]-S.THZ:V.x-S.HZ}
function frontX(){return V.x+spec().HZ}
function hvGeo(veh){const S=HV[veh],c=HCL[veh],d=hvLen(veh),L=d.FR+d.RR,z0=c.z0;const Ws=+(2*S.HX+.5).toFixed(2),Ls=+(1.5*L).toFixed(2);
 const g={S,c,d,L,z0,Ws,Ls};
 g.park={x1:40,x2:40+Ls,zs:z0+19,lane:veh==='tir'?z0+14:z0+19-S.HX-1.3};g.park.zc=g.park.zs+Ws;
 g.geri={zc:z0+30,w:veh==='tir'?4.5:4,front:174};g.geri.rear0=g.geri.front-L;g.geri.stop=g.geri.rear0-25;
 const W=veh==='bus'?9:7.5;g.d90={W,zt:z0+9,zb:z0+9+W,xb:200,xe:200+W,end:z0+48};
 g.ramp={zc:z0+70,hw:2.5,a:40,b:65,c:85,d:110,H:.07*25};HR[c.p+'rampa']=g.ramp;
 g.fren={zc:z0+86,x0:125,x1:328};
 return g}
const HG={truck:hvGeo('truck'),bus:hvGeo('bus'),tir:hvGeo('tir')};
for(const veh of ['truck','bus','tir']){const G=HG[veh],p=G.c.p,P=G.park,Gr=G.geri,D9=G.d90,R=G.ramp,F=G.fren;
 OFFPOS[p+'park']=[[P.x1-2.5,P.zc+2.2],[P.x2+8,P.zc+2.4]];OFFPOS[p+'geri']=[[Gr.stop-2,Gr.zc+Gr.w/2+3],[Gr.rear0+3,Gr.zc-Gr.w/2-3]];
 if(veh!=='tir')OFFPOS[p+'90']=[[D9.xe+3.5,D9.zb+4],[D9.xb-3.5,D9.end-5]];OFFPOS[p+'rampa']=[[R.a+15,R.zc+R.hw+3],[R.d+4,R.zc-R.hw-3]];OFFPOS[p+'fren']=[[215,F.zc+5],[250,F.zc+5]]}
function hvLevels(){const out=[];
 for(const veh of ['truck','bus','tir']){const G=HG[veh],c=G.c,p=c.p,S=G.S,z0=G.z0,P=G.park,R=G.ramp,F=G.fren,Gr=G.geri,D9=G.d90;const tag=c.nm+' ('+c.cls+')';
  // 1) GERİ GERİ PARK
  out.push({id:p+'park',veh,name:'Geri geri park',icon:'paralel',d:(veh==='tir'?'Dorse takılıyken ':'')+'koniler arasına, kaldırıma 50 cm’den yakın park et.',start:[8+G.d.RR,P.lane,PI/2],focus:[P.x2,P.zs,26],
   area:[[5,z0+5,100,P.zs],[P.x1-1,P.zs-.3,P.x2+1,P.zc]],sig:{when:'enter',dir:1,sev:'y',key:'manevra_sinyal',rect:[P.x1,P.zs,P.x2,P.zc]},maxMoves:2,
   ist:'Yönetmelik (md. 34/2-ç): '+(veh==='tir'?'CE sınıfında park, römork (dorse) takılı olarak yapılır. Cep '+G.Ls+' m uzunluğunda':'İki araç ya da koniler arasındaki cep aracın 1,5 katı uzunluğunda ('+G.Ls+' m)')+' ve aracın genişliğinden 50 cm geniştir ('+G.Ws+' m). Kaldırıma mesafe en fazla 50 cm olmalı; cebe tek hamlede girip en fazla iki hamlede park etmelisin.',
   tips:['Sağa sinyal ver, aynadan kontrol et; aracın arkası öndeki konilerin 1–2 m ilerisine gelince dur.','Geri vitese tak; direksiyonu sağa çevirip aracın arkasını cebe sok.'+(veh==='tir'?' Dorsede direksiyon ters çalışır: dorsenin arkası sağa gitsin istiyorsan önce direksiyonu sola çevir.':''),'Araç cebe yaklaşık 45° girince direksiyonu sola çevir, cebe paralel ol.','Kaldırıma 50 cm’den yakın, konilere değmeden dur; el frenini çek.'],
   errs:[['r','Koniye, araca veya kaldırıma çarpmak'],['y','İkiden fazla hamle, sinyal vermemek'],['b','Kaldırıma 50 cm’den uzak durmak']],
   setup(L){L.ex=0;L.exI=L.steps.findIndex(s=>s.exit)},tick(L){if(L.si===L.exI&&!V.hb&&V.v>.3&&!L.exitChk){L.exitChk=1;if(V.sig!==-1&&!L.exSig)err('y','kalkis_sinyal',true)}if(L.si===L.exI&&V.sig===-1)L.exSig=1},
   meter(L){const cs=corners(V);const g=P.zc-Math.max(...cs.map(q=>q[1]));return (Math.max(...cs.map(q=>q[1]))>P.zs?'Kaldırıma<b>'+(Math.max(0,g)*100|0)+' cm</b>':'Hız<b>'+(kmh()|0)+' km/sa</b>')+'Hamle '+(L.moves||0)+'/2'},
   steps:[
    {t:'Sağa sinyal ver ve ileri çık: aracın arkası cebin önündeki koniyi 1–2 m geçince dur.',x:'Sarı işaret durma yerini gösterir.',ok:()=>stopped()&&V.sigUsed[1]&&rearX()>P.x2-1&&rearX()<P.x2+8},
    {t:'Geri vitese tak ve aynalardan kontrol et.',x:'Ayna düğmesine dokun.',ok:()=>V.gear==='R'},
    ...(veh==='tir'?[
     {t:'Direksiyonu önce sola kır ve yavaşça geri gel; dorsenin arkası cebe doğru dönsün. Sol aynada dorse cebin arkasındaki koniye yönelince dur.',x:'Dorse cebe yaklaşık 30° açıyla dönmüş olmalı. Dorsede direksiyon ters çalışır.',mirror:'L',ok:L=>stopped()&&V.gear==='R'&&Math.abs(adiff(V.b,PI/2))*180/PI>=22&&V.odo-L.so>1}
    ]:[
     {t:'Direksiyonu tam sağa kır ve yavaşça geri gel; sol aynada cebin arkasındaki koniyi görünce dur.',x:'Araç cebe yaklaşık 35° açıyla girmiş olmalı.',mirror:'L',ok:L=>stopped()&&V.gear==='R'&&dev(PI/2)>=28&&V.odo-L.so>1},
     {t:'Direksiyonu düzelt ve düz geri gel; aracın arka köşesi kaldırıma yaklaşınca dur.',x:'Sağ aynada kaldırım ile arka teker arasındaki boşluğu izle.',mirror:1,ok:L=>stopped()&&Math.abs(V.st)<.15&&V.odo-L.so>1.2&&Math.max(...corners(V).map(q=>q[1]))>P.zs+.6}
    ]),
    {t:veh==='tir'?'Direksiyonu sağa çevirerek dorseyi takip et; dorse ve çekici kaldırıma paralel olunca dur (kaldırıma en fazla 50 cm).':'Direksiyonu tam sola kır; sağ aynada kaldırım düz bir çizgi olunca dur. Araç kaldırıma paralel, en fazla 50 cm.',x:'Sağ aynadan kaldırımı ve arkadaki koniyi izle.',mirror:1,
     reach:()=>{const cs=corners(V);return stopped()&&dev(PI/2)<5&&cs.every(q=>q[0]>=P.x1-.05&&q[0]<=P.x2+.05&&q[1]>=P.zs-.1&&q[1]<=P.zc)},
     ok:()=>{const cs=corners(V);return stopped()&&dev(PI/2)<5&&cs.every(q=>q[0]>=P.x1-.05&&q[0]<=P.x2+.05&&q[1]>=P.zs-.1&&q[1]<=P.zc)},
     done:()=>{const g=P.zc-Math.max(...corners(V).map(q=>q[1]));if(g>.5)err('b','kaldirim_uzak',true)}},
    {t:'El frenini çek. Park tamam.',ok:()=>V.hb},
    {t:'Sola sinyal ver, el frenini indir, aynadan kontrol et ve cepten çık.',exit:1,x:'Önce aracın önünü yola çevir; arka köşe koniye ve kaldırıma sürtmesin.',ok:()=>!V.hb&&corners(V).every(q=>q[1]<P.zs-.05)&&dev(PI/2)<14&&frontX()>P.x2+4},
    {t:'Şeridinde ilerle ve dur.',ok:()=>stopped()&&frontX()<99,stop:1}]});
  // 2) 25 M GERİ
  out.push({id:p+'geri',veh,name:'25 m geri gitme',icon:'geri',d:'Şerit ihlali yapmadan 25 metre geri git.',start:[Gr.front-G.d.FR,Gr.zc,PI/2],focus:[Gr.rear0-12,Gr.zc,30],area:[[107,Gr.zc-Gr.w/2,177,Gr.zc+Gr.w/2]],
   ist:'Yönetmelik (md. 34/2-e): Aracı şerit ihlali yapmadan 25 metre geri götürmen istenir. Aynalardan kontrol ederek düz geri git, arka tampon sarı çizgiye gelince dur.',
   tips:['Geri vitese tak; iki dış aynaya bak.'+(veh==='bus'?' Otobüste iç aynadan arka görünmez.':''),'Direksiyonu çok az oynat; araç uzun olduğu için küçük hareket büyük sapma yapar.'+(veh==='tir'?' Dorse bir aynada büyüyorsa direksiyonu kısaca o tarafa çevir.':''),'Yürüme hızında git; şeridin çizgilerine basma.','Sarı çizgide dur, el frenini çek.'],
   errs:[['r','Şeritten çıkmak, koniye çarpmak'+(veh==='tir'?', dorseyi makaslatmak':'')],['y','Çizgiye basmak (şerit ihlali)'],['b','Durma noktasını 1 m’den fazla kaçırmak']],
   meter(){const r=rearX()-Gr.stop;return 'Kalan<b>'+(Math.abs(r)<.05?'0':r.toFixed(1))+' m</b>'+(hasTr(V)?'Kırma '+(adiff(V.a,V.b)*180/PI).toFixed(0)+'°':'')},
   steps:[
    {t:'Geri vitese tak ve aynalardan kontrol et.',x:'Ayna düğmesine dokun.',ok:()=>V.gear==='R'&&(state.t-V.mirT<8||V.v<-.15),done:()=>{if(state.t-V.mirT>=8)err('y','aynasiz_geri',true)}},
    {t:'Şeridini koruyarak 25 m geri git; arka tampon sarı çizgiye gelince dur.',mirror:1,reach:()=>stopped()&&V.odo>15&&rearX()-Gr.stop<2,ok:()=>stopped()&&V.odo>15&&rearX()-Gr.stop<2,
     done:()=>{if(Math.abs(rearX()-Gr.stop)>1)err('b','durma_noktasi',true)}},
    {t:'El frenini çek.',ok:()=>V.hb},
    {t:'İleri vitese tak, el frenini indir ve şeridinden çıkmadan başlangıç çizgisine kadar ileri git.',ok:()=>!V.hb&&V.gear==='D'&&frontX()>Gr.front-1.5},
    {t:'Dur.',ok:()=>stopped()&&frontX()<176.5,stop:1}]});
  // 3) GERİ 90° (CE hariç)
  if(veh!=='tir')out.push({id:p+'90',veh,name:'Geri geri 90° dönüş',icon:'lpark',d:'Şeridini koruyarak köşeden sağa tek hamlede dön.',start:[D9.xe+2+G.d.RR,(D9.zt+D9.zb)/2,PI/2],focus:[D9.xb+4,D9.zb+6,26],
   area:[[182,D9.zt,252,D9.zb],[D9.xb,D9.zt,D9.xe,D9.end]],
   ist:'Yönetmelik (md. 34/2-ı): Geri giderken şeridini koruyarak köşeden 90 derecelik dönüşü tek hamlede yapman istenir. Ara verip ileri gitmek ikinci hamle sayılır.',
   tips:['Geri vitese tak, sağ aynadan köşeyi izle.','Aracın arkası köşeyi geçince direksiyonu sağa çevir.','Araç sağdaki şeride dik olunca direksiyonu düzelt.','Çizgilere basmadan geri devam et ve dur.'],
   errs:[['r','Şeritten çıkmak, çarpmak'],['y','İkinci hamle yapmak, çizgiye basmak']],
   setup(L){L.rev=0},tick(L){if(V.v<-.1)L.rev=1;if(L.rev&&V.v>.15&&L.si<2)err('y','tek_hamle',true);if(L.si===3&&!V.hb&&V.v>.3&&!L.exitChk){L.exitChk=1;if(!L.exSig&&V.sig!==1)err('y','manevra_sinyal',true)}if(L.si===3&&V.sig===1)L.exSig=1},
   meter(){return 'Açı<b>'+Math.round(dev(PI/2))+'° / 90°</b>'},
   steps:[
    {t:'Geri vitese tak ve aynalardan kontrol et.',ok:()=>V.gear==='R'},
    {t:'Geri giderken köşeden sağa dön; tek hamlede sağdaki şeride gir.',x:'Sağ aynada köşeyi izle, aracın arkası köşeyi geçince direksiyonu sağa çevir.',mirror:1,ok:()=>dev(0)<8&&corners(V).every(q=>q[0]>=D9.xb-.3&&q[0]<=D9.xe+.3&&q[1]>D9.zt)},
    {t:'Dur ve el frenini çek.',ok:()=>stopped()&&V.hb},
    {t:'İleri vitese tak, sağa sinyal ver, el frenini indir; ileri çıkıp sağa dönerek ana yola gir.',x:'Dönüşte arka teker köşedeki koniye yaklaşır; geniş dön.',ok:()=>!V.hb&&dev(PI/2)<12&&V.x>D9.xe+6},
    {t:'Şeridinde ilerle ve dur.',ok:()=>stopped()&&frontX()<251.5,stop:1}]});
  // 4) %7 RAMPA
  out.push({id:p+'rampa',veh,name:'%7 eğimde kalkış',icon:'rampa',d:'Yokuşta dur, 30 sn bekle, geri kaçırmadan kalk.',start:[R.a-10-G.d.FR+8-0,R.zc,PI/2],focus:[R.b,R.zc,30],area:[[5,R.zc-R.hw,122,R.zc+R.hw]],sig:{when:'move',dir:-1,sev:'y',key:'kalkis_sinyal'},
   ist:'Yönetmelik (md. 34/2-d): Yüzde 7 eğimli yolda aracı durdurman, 30 saniye beklemen ve aracı geri kaçırmadan yeniden hareket ettirmen istenir.',
   tips:['Sola sinyal ver, kalk ve yokuşu çık.','Ön tampon sarı DUR çizgisine gelince dur; ayağın frende ya da el freni çekili bekle.','30 saniye dolunca gaza basarken freni (el frenini) bırak; araç geri kaçmasın.','Geri kaçma 50 cm’yi geçerse kırmızı hata.','Yokuşu aş, inişte frenle kontrollü in ve çıkışta dur.'],
   errs:[['r','Aracı 50 cm’den fazla geri kaçırmak'],['y','Kalkışta sinyal vermemek'],['b','30 saniye beklemeden kalkmak']],
   setup(L){L.w=0;L.x0=null},
   tick(L,dt){if(L.si===2&&stopped()&&(IN.brk||V.hb))L.w+=dt||0;if(L.si===3&&L.x0===null)L.x0=V.x;if(L.x0!==null&&L.si>=3&&L.x0-V.x>.5)err('r','geri_kacma',true)},
   meter(L){if(L.si===2)return 'Bekleme<b>'+Math.min(30,L.w|0)+' / 30 sn</b>';if(L.x0!==null&&L.si===3)return 'Geri kaçma<b>'+(Math.max(0,L.x0-V.x)*100|0)+' cm</b>';return 'Hız<b>'+(kmh()|0)+' km/sa</b>'},
   steps:[
    {t:'Sola sinyal ver, kalk ve yokuşa çık.',ok:()=>frontX()>R.a+2},
    {t:'Ön tampon sarı DUR çizgisine gelince dur.',x:'Yokuşta ayağın frende kalsın; bırakırsan araç geri kayar.',ok:()=>stopped()&&frontX()>R.a+12&&frontX()<R.b-2},
    {t:'30 saniye bekle (ayağın frende ya da el freni çekili).',x:'Komisyon bu sürede aracın geri kayıp kaymadığına bakar.',ok:L=>L.w>=30},
    {t:'Geri kaçırmadan kalk ve yokuşu çık.',x:'Gaza basarken freni bırak.',ok:()=>frontX()>R.b+3},
    {t:'Yokuşu aş, kontrollü in ve çıkışta dur.',ok:()=>stopped()&&frontX()>R.d+2&&frontX()<121,stop:1}]});
  // 5) ANİ FREN
  out.push({id:p+'fren',veh,name:'Ani fren',icon:'anifren',d:'30 km/sa hızda “DUR” komutuyla ani fren'+(veh==='tir'?', en fazla 20 m’de dur.':'.'),start:[150-G.d.FR,F.zc,PI/2],focus:[220,F.zc,40],area:[[127,F.zc-2.2,328,F.zc+2.2]],sig:{when:'move',dir:-1,sev:'y',key:'kalkis_sinyal'},
   ist:'Yönetmelik (md. 34/2-h): 30 km/sa hıza ulaşıp “DUR” komutunda ani fren yapman istenir.'+(veh==='tir'?' CE sınıfında durma mesafesi en fazla 20 metredir.':''),
   tips:['Sola sinyal ver, kalk ve kademeli hızlan.','Göstergeyi izle: 30 km/sa.','“DUR” komutunda ayağını gazdan çek, frene tam bas.','Direksiyonu düz tut, aracı savurma.'+(veh==='tir'?' Dorse makaslamasın.':'')],
   errs:[['y','Geç fren, aracı savurmak'+(veh==='tir'?', 20 m’den uzun durma mesafesi':'')],['b','30 km/sa hıza ulaşmamak']],
   setup(L){L.tx=200+rnd()*30;L.trig=0;L.react=-1;L.tx0=0},
   tick(L){if(!L.trig&&((kmh()>=28&&frontX()>L.tx)||frontX()>270)){if(kmh()<26)err('b','hiz_az',true);L.trig=state.t;L.tx0=frontX();bigMsg('DUR!',1600);SFX.big()}
    if(L.trig&&L.react<0&&IN.brk){L.react=state.t-L.trig;if(L.react>1.5)err('y','gec_fren',true)}
    if(L.trig&&stopped()&&!L.chk){L.chk=1;if(dev(PI/2)>8)err('y','savrulma',true);if(veh==='tir'&&frontX()-L.tx0>20)err('y','durma_mesafesi',true)}},
   meter(L){return 'Hız<b style="color:'+(kmh()>=27?'#22c55e':'#fff')+'">'+(kmh()|0)+' km/sa</b>'+(L.trig?'Durma '+Math.max(0,frontX()-L.tx0).toFixed(1)+' m':'Hedef 30 km/sa')},
   steps:[
    {t:'Sola sinyal ver, kalk ve 30 km/sa hıza çık.',ok:()=>kmh()>10},
    {t:'30 km/sa hızı koru. “DUR” deyince ani fren yap!',ok:L=>L.trig&&stopped()},
    {t:'Aracı sabit tut, el frenini çek.',ok:()=>V.hb,stop:1}]});
 }
 return out}
function hvBays(){for(const veh of ['truck','bus','tir']){const G=HG[veh],c=G.c,z0=G.z0,p=c.p;let n=1;
  BAYS[p+'park']={n:n++,v:'agir',rect:[5,z0+3,100,z0+48],sh:[0,0],t:c.cls+' · GERİ PARK'};
  BAYS[p+'geri']={n:n++,v:'agir',rect:[105,z0+3,178,z0+48],sh:[0,0],t:c.cls+' · 25 M GERİ'};
  if(veh!=='tir')BAYS[p+'90']={n:n++,v:'agir',rect:[180,z0+3,254,z0+48],sh:[0,0],t:c.cls+' · GERİ 90°'};
  BAYS[p+'rampa']={n:n++,v:'agir',rect:[5,z0+52,122,z0+97],sh:[0,0],t:c.cls+' · %7 RAMPA'};
  BAYS[p+'fren']={n:n++,v:'agir',rect:[125,z0+52,330,z0+97],sh:[0,0],t:c.cls+' · ANİ FREN'}}}
hvBays();
function buildAgir(){
 const pm=MAT.asph.clone();pm.map=TX.asph.clone();pm.map.needsUpdate=true;pm.map.repeat.set(36,34);const pad=new THREE.Mesh(new THREE.PlaneGeometry(336,318),pm);pad.rotation.x=-PI/2;pad.position.set(165,0,305);pad.receiveShadow=true;add(pad);
 for(const [x1,z1,x2,z2] of [[-3,146,333,146.6],[-3,463.4,333,464],[-3,146,-2.4,464],[332.4,146,333,464]]){const m=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,.18,z2-z1),MAT.conc);m.position.set((x1+x2)/2,.09,(z1+z2)/2);m.receiveShadow=true;add(m)}
 for(let x=-10;x<=340;x+=9)tree(x,470+rnd()*4,.9+rnd()*.5,rnd()<.5?'p':'r');for(let z=150;z<=462;z+=11){tree(-10-rnd()*3,z,.9+rnd()*.5,'p');tree(340+rnd()*3,z,.9+rnd()*.5,'p')}
 const at=(txt,x,z,col)=>{const t=signTex([[txt,'800 92px']],col,'#fff',1024,160);const p=new THREE.Mesh(new THREE.PlaneGeometry(14,2.2),new THREE.MeshStandardMaterial({map:t,roughness:.5}));p.position.set(x,4.2,z);add(p);box(14.3,2.5,.2,M('#2b2f35'),x,4.2,z-.12);for(const dx of [-6,6])box(.25,4,.25,M('#8a9199',{metalness:.6}),x+dx,2,z-.15)};
 at('AĞIR VASITA SINAV ALANI',166,147.6,'#2b2f35');
 const W=MAT.wht,Y=MAT.yel,colZ={truck:'#d23a2e',bus:'#e0a800',tir:'#1f9d55'};
 for(const veh of ['truck','bus','tir']){const G=HG[veh],c=G.c,p=c.p,z0=G.z0,P=G.park,R=G.ramp,F=G.fren,Gr=G.geri,D9=G.d90;
  // bölge şeridi + tabela
  box(330,.02,1.2,M(colZ[veh]),165,.01,z0+1);at(c.nm.toUpperCase()+' ('+c.cls+') SINAV ALANI',290,z0+12,colZ[veh]);
  // ---- PARK ----
  bayBegin(p+'park');{const id=p+'park';
   paint(5,z0+5,100,z0+5,W,id,true);paint(5,P.zs,P.x1,P.zs,W,null,false,.12,1);paint(P.x2,P.zs,100,P.zs,W,null,false,.12,1);
   rectLines(P.x1,P.zs,P.x2,P.zc,Y,null,false);
   solid(5,P.zc,100,P.zc+.3,.18,MAT.conc,'curb');for(let x=5.5;x<100;x+=1)box(1,.2,.3,(x|0)%2?MAT.curbR:MAT.curbW,x,.1,P.zc+.15);box(95,.15,5,MAT.conc,52.5,.075,P.zc+2.8);
   for(const [x,z] of [[P.x1,P.zs],[P.x1,P.zc-.25],[P.x1-.6,(P.zs+P.zc)/2]])cone(x,z,id);
   {const car=decorCar('#2f5fa8');car.position.set(P.x2+3.2,0,(P.zs+P.zc)/2+.1);car.rotation.y=-PI/2;add(mergeGroup(car));OBST.push({cx:P.x2+3.2,cz:(P.zs+P.zc)/2+.1,hx:2.1,hz:.95,rot:0,kind:'car',lvl:id})}
   {const car=decorCar('#9aa1a8');car.position.set(P.x1-3.6,0,(P.zs+P.zc)/2+.1);car.rotation.y=-PI/2;add(mergeGroup(car));OBST.push({cx:P.x1-3.6,cz:(P.zs+P.zc)/2+.1,hx:2.1,hz:.95,rot:0,kind:'car',lvl:id})}
   decal('1,5 × ARAÇ BOYU',(P.x1+P.x2)/2,P.zs+G.Ws/2,Math.min(8,G.Ls*.7),1.3,0,'#ffc21a');
   const gp=signTex([['GERİ PARK','800 80px'],['ALANI','800 80px']],'#f4f4f0','#1b1d21',256,256);const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshStandardMaterial({map:gp,side:THREE.DoubleSide}));sp.position.set(P.x1-1,2.4,P.zc+1.2);add(sp);box(.1,2.4,.1,M('#8a9199',{metalness:.6}),P.x1-1,1.2,P.zc+1.25);
   GSTEP=[0];stopMarker(P.x2+1.5+G.d.RR+G.d.FR,P.lane,'ÖN TAMPON',id);GSTEP=[2];guideZone(P.x1+.2,P.zs+.1,P.x2-.2,P.zc-.15,'#22c55e',id);GSTEP=null}
  bayEnd();
  // ---- 25 M GERİ ----
  bayBegin(p+'geri');{const id=p+'geri',z1=Gr.zc-Gr.w/2,z2=Gr.zc+Gr.w/2;paint(107,z1,177,z1,W,id,true);paint(107,z2,177,z2,W,id,true);
   for(let x=110;x<=176;x+=6){cone(x,z1-.45,id);cone(x,z2+.45,id)}
   paint(Gr.stop,z1+.15,Gr.stop,z2-.15,Y,null,false,.3);paint(Gr.rear0,z1+.15,Gr.rear0,z2-.15,W,null,false,.2);decal('25 M',Gr.stop+12.5,Gr.zc,3,1.3,0,'#f2f2ee');
   GSTEP=[1];guideZone(Gr.stop-.5,z1+.2,Gr.stop+.8,z2-.2,'#22c55e',id);GSTEP=null}
  bayEnd();
  // ---- GERİ 90° ----
  if(veh!=='tir'){bayBegin(p+'90');{const id=p+'90';
   paint(182,D9.zt,252,D9.zt,W,id,true);paint(182,D9.zb,D9.xb,D9.zb,W,id,true);paint(D9.xe,D9.zb,252,D9.zb,W,id,true);
   paint(D9.xb,D9.zb,D9.xb,D9.end,W,id,true);paint(D9.xe,D9.zb,D9.xe,D9.end,W,id,true);paint(D9.xb,D9.end,D9.xe,D9.end,Y,null,false,.3);
   for(let z=D9.zb+4;z<D9.end;z+=6){cone(D9.xb-.45,z,id);cone(D9.xe+.45,z,id)}cone(D9.xb-.45,D9.zb+.45,id);cone(D9.xe+.45,D9.zb+.45,id);
   for(let x=186;x<=250;x+=8)cone(x,D9.zt-.45,id);for(const x of [186,D9.xe+6,250])cone(x,D9.zb+.45,id);
   hintPost(D9.xe+.9,D9.zb+1.2,'KÖŞE',id);decal('90°',D9.xb+D9.W/2,D9.end-4,2.6,1.3,0,'#f2f2ee')}
   bayEnd()}
  // ---- %7 RAMPA ----
  bayBegin(p+'rampa');{const id=p+'rampa',zc=R.zc,hw=R.hw,H=R.H;
   const rm=MAT.conc,up=Math.hypot(R.b-R.a,H),dn=Math.hypot(R.d-R.c,H),ang=Math.atan2(H,R.b-R.a);
   const s1=new THREE.Mesh(new THREE.BoxGeometry(up,.3,hw*2),pm);s1.position.set((R.a+R.b)/2,H/2-.15,zc);s1.rotation.z=ang;s1.receiveShadow=true;add(s1);
   const tp=new THREE.Mesh(new THREE.BoxGeometry(R.c-R.b,H,hw*2),[MAT.wall,MAT.wall,pm,MAT.wall,MAT.wall,MAT.wall]);tp.position.set((R.b+R.c)/2,H/2,zc);tp.receiveShadow=true;tp.castShadow=true;add(tp);
   const s2=s1.clone();s2.position.set((R.c+R.d)/2,H/2-.15,zc);s2.rotation.z=-ang;add(s2);
   for(const sz of [-1,1]){const z=zc+sz*(hw+.15);for(const [x1,x2,y1,y2] of [[R.a,R.b,0,H],[R.b,R.c,H,H],[R.c,R.d,H,0]]){const L=Math.hypot(x2-x1,y2-y1);const w=new THREE.Mesh(new THREE.BoxGeometry(L,.35,.3),MAT.curbW);w.position.set((x1+x2)/2,(y1+y2)/2+.17,z);w.rotation.z=Math.atan2(y2-y1,x2-x1);w.castShadow=true;add(w)}
    OBST.push({cx:(R.a+R.d)/2,cz:z,hx:(R.d-R.a)/2,hz:.15,rot:0,kind:'wall',lvl:id});paint(5,zc+sz*hw,R.a,zc+sz*hw,W,id,true);paint(R.d,zc+sz*hw,122,zc+sz*hw,W,id,true)}
   const dx=R.a+15,dl=new THREE.Mesh(new THREE.PlaneGeometry(.35,hw*2-.3),new THREE.MeshBasicMaterial({color:'#ffc21a'}));dl.rotation.x=-PI/2;const dg=new THREE.Group();dg.add(dl);dg.position.set(dx,H*(dx-R.a)/(R.b-R.a)+.03,zc);dg.rotation.z=ang;add(dg);
   const st=signTex([['%7','800 110px'],['EĞİM','800 70px']],'#ffc21a','#1b1d21',256,256);const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshStandardMaterial({map:st,side:THREE.DoubleSide}));sp.position.set(R.a-2,2.4,zc-hw-1.2);add(sp);box(.1,2.3,.1,M('#8a9199',{metalness:.6}),R.a-2,1.15,zc-hw-1.25);
   for(const x of [8,16,24,32,114,120])for(const sz of [-1,1])cone(x,zc+sz*(hw+.45),id);
   paint(118,zc-hw+.2,118,zc+hw-.2,Y,null,false,.3)}
  bayEnd();
  // ---- ANİ FREN ----
  bayBegin(p+'fren');{const id=p+'fren',z1=F.zc-2.2,z2=F.zc+2.2;paint(127,z1,328,z1,W,id,true);paint(127,z2,328,z2,W,id,true);paint(127,F.zc,328,F.zc,W,null,false,.1,2);
   for(let x=150;x<=320;x+=20){cone(x,z1-.5,id);cone(x,z2+.5,id)}decal('30',170,F.zc,2.2,1.6,PI/2,'#f2f2ee');decal('km/sa',176,F.zc,3,1.1,PI/2,'#f2f2ee')}
  bayEnd()}
 // sınav başlangıç alanı
 const sb=signTex([['SINAV','800 90px'],['BAŞLANGIÇ','800 70px'],['ALANI','800 90px']],'#f4f4f0','#1b1d21',256,320);const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.25),new THREE.MeshStandardMaterial({map:sb,side:THREE.DoubleSide}));sp.position.set(268,2.6,180);add(sp);box(.12,2.6,.12,M('#8a9199',{metalness:.6}),268,1.3,180.05)}

function fwd(a){return [Math.sin(a),-Math.cos(a)]}
function makeV(x,z,a,o){const S=spec();const f=fwd(a);const v=Object.assign({x,z,a,v:0,st:0,gear:'D',hb:true,sig:0,hz:false,rx:x-f[0]*S.RO,rz:z-f[1]*S.RO,y:0,pitch:0,lean:0,odo:0,lastRevMir:-99,mirT:-99,moved:false},o||{});if(S.TL){const hx=v.rx+f[0]*S.HO,hz=v.rz+f[1]*S.HO;v.b=a;v.tx=hx-f[0]*S.TL;v.tz=hz-f[1]*S.TL}return v}
function axes(a){return {u1:[Math.cos(a),Math.sin(a)],u2:[-Math.sin(a),Math.cos(a)]}}
function vObb(v){const S=spec();const ax=axes(v.a);return {cx:v.x,cz:v.z,hx:S.HX,hz:S.HZ,u1:ax.u1,u2:ax.u2}}
function obb(o){const ax=axes(o.rot||0);return {cx:o.cx,cz:o.cz,hx:o.hx,hz:o.hz,u1:ax.u1,u2:ax.u2}}
function satHit(A,B){const dx=B.cx-A.cx,dz=B.cz-A.cz;for(const L of [A.u1,A.u2,B.u1,B.u2]){const d=Math.abs(dx*L[0]+dz*L[1]);const ra=A.hx*Math.abs(A.u1[0]*L[0]+A.u1[1]*L[1])+A.hz*Math.abs(A.u2[0]*L[0]+A.u2[1]*L[1]);const rb=B.hx*Math.abs(B.u1[0]*L[0]+B.u1[1]*L[1])+B.hz*Math.abs(B.u2[0]*L[0]+B.u2[1]*L[1]);if(d>ra+rb)return false}return true}
function circHit(A,c){const dx=c.x-A.cx,dz=c.z-A.cz;const lx=dx*A.u1[0]+dz*A.u1[1],lz=dx*A.u2[0]+dz*A.u2[1];const qx=clamp(lx,-A.hx,A.hx),qz=clamp(lz,-A.hz,A.hz);const r=c.r-.04;return (lx-qx)**2+(lz-qz)**2<r*r}
function segHit(A,s){const tr=(x,z)=>{const dx=x-A.cx,dz=z-A.cz;return [dx*A.u1[0]+dz*A.u1[1],dx*A.u2[0]+dz*A.u2[1]]};const p=tr(s.x1,s.z1),q=tr(s.x2,s.z2);const ex=A.hx+s.w/2,ez=A.hz+s.w/2;
 let t0=0,t1=1;const dx=q[0]-p[0],dz=q[1]-p[1];for(const [pp,qq] of [[-dx,p[0]+ex],[dx,ex-p[0]],[-dz,p[1]+ez],[dz,ez-p[1]]]){if(pp===0){if(qq<0)return false}else{const r=qq/pp;if(pp<0){if(r>t1)return false;if(r>t0)t0=r}else{if(r<t0)return false;if(r<t1)t1=r}}}return true}
function corners(v,m){const S=spec();m=m||0;const ax=axes(v.a);const o=[];for(const [lx,lz] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const X=lx*(S.HX+m),Z=lz*(S.HZ+m);o.push([v.x+X*ax.u1[0]+Z*ax.u2[0],v.z+X*ax.u1[1]+Z*ax.u2[1]])}if(hasTr(v)){const c=trC(v),bx=axes(v.b);for(const [lx,lz] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const X=lx*(S.THX+m),Z=lz*(S.THZ+m);o.push([c[0]+X*bx.u1[0]+Z*bx.u2[0],c[1]+X*bx.u1[1]+Z*bx.u2[1]])}}return o}
function local(v,lx,lz){const ax=axes(v.a);return [v.x+lx*ax.u1[0]+lz*ax.u2[0],v.z+lx*ax.u1[1]+lz*ax.u2[1]]}
function inRect(p,r){return p[0]>=r[0]&&p[0]<=r[2]&&p[1]>=r[1]&&p[1]<=r[3]}
function allIn(v,r){return corners(v).every(p=>inRect(p,r))}

function physics(dt){const S=spec(),v=V,moto=state.veh==='moto',hv=!!HV[state.veh];
 // direksiyon
 if(SET.ctl==='wheel'){if(moto&&IN.spring&&wPrev===null&&!IN.l&&!IN.r&&dt>0)IN.wheel-=Math.sign(IN.wheel)*Math.min(Math.abs(IN.wheel),dt*260);if(!moto&&dt>0&&state.lvl&&(SRB(state.lvl.id)||state.lvl.id==='yol')&&wPrev===null&&!IN.l&&!IN.r&&Math.abs(v.v)>1.2)IN.wheel*=Math.exp(-dt*Math.min(3.4,.5+Math.abs(v.v)*.34));v.st=clamp(IN.wheel/S.WH,-1,1)}
 else{const tgt=(IN.r?1:0)-(IN.l?1:0);if(tgt)v.st=clamp(v.st+tgt*dt*(moto?1.6:hv?.6:.85),-1,1);else if(moto)v.st+=-Math.sign(v.st)*Math.min(Math.abs(v.st),dt*1.8);else if(state.lvl&&(SRB(state.lvl.id)||state.lvl.id==='yol')&&Math.abs(v.v)>1.2)v.st*=Math.exp(-dt*Math.min(3.4,.5+Math.abs(v.v)*.34))}
 const dir=moto?1:v.gear==='D'?1:v.gear==='R'?-1:0;
 let acc=0;
 if(v.hold>0){v.hold-=dt;if(IN.gas)v.hold=0}
 if(!v.hb&&dir){if(IN.gas)acc+=dir*(dir>0?(moto?3.2:hv?S.ACC:HAVA.y?2.1:2.6):hv?1.0:1.5);else if(!IN.brk&&!moto&&!(v.hold>0)){const tg=.75;if(dir*v.v<tg)acc+=dir*.4;else if(dir*v.v>tg+.2)acc-=dir*1.1}}
 acc+=-9.81*Math.sin(v.pitch);
 v.v+=acc*dt;
 if(v.autoHold){if(IN.gas||v.gear==='R')v.autoHold=false;else v.v=0}
 const dec=(amt)=>{if(Math.abs(v.v)<=amt)v.v=0;else v.v-=Math.sign(v.v)*amt};
 dec((.22+.0006*v.v*v.v)*dt);
 if(IN.brk)dec((moto?7.5:hv?6.5:8.5)*(HAVA.y?.52:1)*dt);
 if(v.hb){dec(14*dt);if(Math.abs(Math.sin(v.pitch))>0&&Math.abs(v.v)<.4)v.v=0}
 if(dir>0)v.v=Math.min(v.v,moto?19:hv?S.VMAX:16.7);if(dir<0)v.v=Math.max(v.v,hv?-2.4:-3.3);
 if(moto&&v.v<0&&!IN.brk&&Math.abs(v.pitch)<.01)v.v=Math.max(v.v,0);
 let maxs=S.MAXS;if(moto)maxs=lerp(.8,.16,clamp(Math.abs(v.v)/12,0,1));
 if(!moto&&!hv&&state.lvl&&SRB(state.lvl.id))maxs*=lerp(1,.4,clamp((Math.abs(v.v)-4)/9,0,1));const d=kayma(v.st*maxs,S);
 const f=fwd(v.a);v.rx+=f[0]*v.v*dt;v.rz+=f[1]*v.v*dt;v.a+=v.v/S.WB*Math.tan(d)*dt;
 const f2=fwd(v.a);v.x=v.rx+f2[0]*S.RO;v.z=v.rz+f2[1]*S.RO;
 if(S.TL&&v.b!==undefined){const hx=v.rx+f2[0]*S.HO,hz=v.rz+f2[1]*S.HO;let dx=hx-v.tx,dz=hz-v.tz;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;v.tx=hx-dx*S.TL;v.tz=hz-dz*S.TL;v.b=Math.atan2(dx,-dz)}
 {const wx=v.x+SX,wz=v.z+SZ;if(state.lvl&&state.lvl.id==='saha'){}else if(hv?(wx<-2||wx>332||wz<148||wz>462):(state.lvl&&YOLMU(state.lvl.id)?(wx<10||wx>470||wz<-530||wz>-20):(wx<-24||wx>330||wz<-38||wz>158))){v.rx-=f[0]*v.v*dt;v.rz-=f[1]*v.v*dt;v.x=v.rx+f2[0]*S.RO;v.z=v.rz+f2[1]*S.RO;v.v=0;if(!v.__bt||performance.now()-v.__bt>3000){v.__bt=performance.now();toast('Sınav alanının dışına çıkılamaz','i')}}}
 v.odo+=Math.abs(v.v)*dt;
 const fx=v.rx+f2[0]*S.WB,fz=v.rz+f2[1]*S.WB;const hr=hAt(v.rx,v.rz),hf=hAt(fx,fz);v.pitch=Math.atan2(hf-hr,S.WB);v.y=(hr+hf)/2;
 if(moto){const tl=v.v*v.v/9.81*Math.tan(d)/S.WB;v.lean=lerp(v.lean,clamp(-Math.atan(tl),-.6,.6),.15)}
}

/* =================== HATA SİSTEMİ =================== */
const EXPL={
 okul_hiz:['Okul bölgesinde hızlı gittin','Okul bölgesinde hız sınırı 30 km/sa. Levhayı görünce hızını düşür.'],
 kasis:['Kasisten hızlı geçtin','Kasise yaklaşırken frenle yavaşla, 20 km/sa altında geç.'],
 hiz_asimi:['Hız sınırını aştın','Şehir içinde hız sınırı 50 km/sa. Göstergeyi takip et, tabelalara dikkat et.'],
 kirmizi_isik:['Kırmızı ışıkta geçtin','Kırmızı ışıkta dur çizgisinin gerisinde beklemelisin. Sınavda doğrudan başarısızlık sebebidir.'],
 yaya_yol:['Yaya geçidinde yayaya yol vermedin','Yaya geçidine yaklaşırken yavaşla; yaya varsa dur ve geçmesini bekle.'],
 donus_sinyal:['Sağa dönerken sinyal vermedin','Dönüşten önce döneceğin yöne sinyal ver.'],
 donus_sinyal2:['Sola dönerken sinyal vermedin','Dönüşten önce döneceğin yöne sinyal ver.'],
 donus_sinyal3:['Sağa yanaşırken sinyal vermedin','Durmak için sağa yanaşmadan önce sağa sinyal ver.'],
 karsi_arac:['Karşıdan gelen araca yol vermedin','Sola dönerken karşıdan gelen aracın geçmesini bekle.'],
 serit:['Karşı şeride geçtin','Yolun sağ şeridinden git; karşı şeride geçme.'],
 hava:['Hava basıncını kontrol etmedin','Ağır vasıtada kalkıştan önce hava basıncı göstergesine bak. Basınç yeterli değilse frenler tam çalışmaz.'],
 dorse:['Dorse bağlantısını kontrol etmedin','Tırla harekete geçmeden önce dorse kilidini, hava ve elektrik bağlantılarını kontrol et.'],
 tek_hamle:['Dönüşü tek hamlede yapmadın','Yönetmeliğe göre geri geri 90° dönüş tek hamlede yapılır. Dönüşe başlamadan aracı köşeye göre doğru konumla; geri giderken durup ileri gitmek ikinci hamledir.'],
 durma_mesafesi:['Durma mesafesi 20 metreyi aştı','CE sınıfında 30 km/sa hızda “DUR” komutundan sonra en fazla 20 metrede durman gerekir. Komutu duyar duymaz frene tam bas.'],
 makas:['Dorseyi makaslattın','Geri giderken dorse ile çekici arasındaki açı çok büyüdü. Direksiyonu kısa ve küçük hareketlerle çevir; açı büyüyünce dur, biraz ileri çekip düzelt.'],
 kemer:['Emniyet kemerini takmadan motoru çalıştırdın','Sınavda kemer takılmadan araç çalıştırılırsa sınav orada biter. Araca bin → koltuk → aynalar → kemer, sonra motor.'],
 ayna:['Ayna ayarını kontrol etmedin','Harekete geçmeden önce iç ve dış aynaları ayarla; komisyon bunu ilk dakikada izler.'],
 koltuk:['Koltuk ayarını kontrol etmedin','Pedallara rahat basacak, direksiyonu bükük kolla tutacak şekilde ayarla.'],
 kask:['Kask takmadın','Motosiklet sınavında kask olmadan sürüşe başlanmaz.'],
 hb_gaz:['El freni çekiliyken kalkmaya çalıştın','Kalkıştan önce el frenini indir. Yokuşta ise gaz verirken el frenini bırak.'],
 aynasiz_geri:['Geri gitmeden önce aynadan kontrol etmedin','Her geri manevradan önce sol, sağ ve iç aynaya bak; gerekirse omzunun üstünden arkaya dön.'],
 kalkis_sinyal:['Kalkışta sinyal vermedin','Park yerinden ya da duraktan çıkarken sola sinyal ver, aynadan kontrol et, sonra kalk.'],
 manevra_sinyal:['Manevradan önce sinyal vermedin','Sınavdan kalmanın en büyük sebebi sinyal unutmak. Dönüş ve park öncesinde mutlaka sinyal ver.'],
 carpma:['Bir yere çarptın','Duba, dikme, kaldırım ya da araca temas kırmızı hatadır. Yavaş git; dar yerde dur, kontrol et, sonra devam et.'],
 cizgi:['Çizgiye bastın','Parkur çizgilerine temas hatadır. Aynadan tekerleğin çizgiye uzaklığını takip et.'],
 cizgi_asma:['Çizgiyi tamamen aştın / parkurun dışına çıktın','Çizgiyi tamamen aşmak kırmızı hatadır. Durup direksiyonu düzeltmek her zaman daha iyidir.'],
 geri_kacma:['Aracı 50 cm’den fazla geri kaçırdın','Yokuşta gaz verip araç hafifçe öne zorlanınca el frenini indir. Ayağını frenden kaldırdığın an gaza geç.'],
 hamle:['Hamle hakkını aştın','U dönüşü en fazla 3 hamlede, paralel park en fazla 2 hamlede yapılmalı. Direksiyonu tam çevirip son noktaya kadar kullan.'],
 duzeltme:['L parkta 2’den fazla düzeltme yaptın','L parkta yalnızca iki düzeltme hakkın var; üçüncüde kalırsın.'],
 kaldirim_uzak:['Kaldırıma 50 cm’den uzak park ettin','Son hamlede sağ aynada kaldırımı takip et; 20-40 cm kala düzleş.'],
 hiz_az:['30 km/sa hıza ulaşmadın','Ani fren uygulaması 30 km/sa hızla yapılır. Göstergeyi takip et.'],
 gec_fren:['Ani frene geç tepki verdin','Komisyon "DUR" dediğinde ayağını gazdan çekip frene tam bas; tepki süren 1 saniyeyi geçmesin.'],
 savrulma:['Fren sırasında aracı düz tutamadın','Ani frende direksiyonu düz tut, aracın savrulmasına izin verme.'],
 dortlu:['Geri giderken dörtlüleri yakmadın','Uzun geri manevrada dörtlü ikaz ışıklarını yak.'],
 durma_noktasi:['Durma noktasını tutturamadın','Hedef çizgiye 1 metreden yakın dur. Son metrelerde fren pedalıyla hızını iyice azalt.'],
 cevirme:['Dubayı atladın / sırayı bozdun','Slalomda dubaların bir sağından bir solundan geç; bakışın her zaman bir sonraki dubada olsun.'],
 ayak:['Dengeyi kaybedip ayağını yere koydun','Düşük hızda gazı sabit tut, arka freni hafif kullan, gidonu ani çevirme.'],
 serit:['Şeridinden çıktın','Bakışını uzağa ver, gidonu/direksiyonu küçük hareketlerle düzelt.'],
 bilgi:['Araç bilgisi sorusunu yanlış cevapladın','Sınavın ilk 5 dakikasında araç bilgisi sorulur. Kaput, bagaj ve gösterge paneli konularını tekrar et.'],
 fren_cizgi:['Fren bölgesini aştın','Fren çizgisine gelmeden hızını kontrol et, çizgide tam fren yap.'],
 tamamla:['Manevrayı tamamlayamadın','Hocanın adımlarını sırayla uygula.']
};
function err(c,key,once){if(!state.run||state.lvl.gizli)return;if(once&&E.keys[key])return;E.keys[key]=1;const ex=EXPL[key]||[key,''];E[c].push({key,msg:ex[0],tip:ex[1],lvl:state.lvl.name});SFX.err();toast(ex[0],c==='r'?'r':c==='y'?'y':'b');updErr();
 if(state.play==='sinav'){if(E.r.length>=1||E.y.length>=2||E.b.length>=5)return finish(false)}
 else if(c==='r'){return eduStop(key)}}
function updErr(){$('eR').textContent='K '+E.r.length+'/1';$('eY').textContent='S '+E.y.length+'/2';$('eB').textContent='M '+E.b.length+'/5'}
let toastT=0;function toast(m,c){const t=$('toast');const ev=$('hud').classList.contains('on')?$('hud'):document.body;if(t.parentNode!==ev)ev.appendChild(t);t.textContent=m;t.className='toast on '+c;clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}

/* =================== PARKUR TANIMLARI =================== */
const kmh=()=>Math.abs(V.v)*3.6;
function parPred(){const th=dev(-PI/2)*PI/180,Rr=CAR.WB/Math.tan(CAR.MAXS);return (V.rz-Rr*(1-Math.cos(th)))-15.21}
const stopped=()=>Math.abs(V.v)<.06;
const dev=(t)=>Math.abs(adiff(V.a,t))*180/PI;
function lzOf(px,pz){const ax=axes(V.a);const dx=px-V.x,dz=pz-V.z;return dx*ax.u2[0]+dz*ax.u2[1]}
function lxOf(px,pz){const ax=axes(V.a);const dx=px-V.x,dz=pz-V.z;return dx*ax.u1[0]+dz*ax.u1[1]}
const ICON={
 bilgi:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M3 13l2-5h14l2 5v5H3z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M12 3v3"/></svg>',
 rampa:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M2 20h20L22 8z"/><path d="M8 17l3-1"/></svg>',
 paralel:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1"/><path d="M2 14h20" stroke-dasharray="3 2"/><path d="M6 20l3-3h6"/></svg>',
 lpark:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M3 5h18M3 11h7v9h4v-9h7"/></svg>',
 udonus:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M7 21V10a5 5 0 0 1 10 0v11"/><path d="M4 18l3 3 3-3"/></svg>',
 anifren:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 7v6M12 16v.5"/></svg>',
 geri:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M20 12H5M10 6l-6 6 6 6"/></svg>',
 slalom:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M3 12c3-6 6 6 9 0s6 6 9 0"/></svg>',
 sekiz:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><circle cx="7.5" cy="12" r="4.5"/><circle cx="16.5" cy="12" r="4.5"/></svg>',
 cizgi:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffc21a" stroke-width="2"><path d="M2 12h20" stroke-width="4"/></svg>',
 tam:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg>'
};
const CAR_ERRS=[['r','Dubaya, dikmeye, kaldırıma veya araca çarpmak'],['r','Çizgiyi tamamen aşmak, parkurdan çıkmak'],['r','Kemer takmadan çalıştırmak, manevrada sinyal vermemek'],['y','Çizgiye basmak, kalkışta sinyal vermemek'],['y','Ayna / koltuk ayarını yapmamak'],['b','Geri giderken aynaya bakmamak']];
const MOTO_ERRS=[['r','Dubaya çarpmak, alandan çıkmak, kasksız sürüş'],['y','Çizgiye basmak, ayağını yere koymak, dubayı atlamak'],['b','Hızı tutturamamak']];
const LV=[
 {id:'aracbilgi',veh:'car',quiz:true,name:'Araç bilgisi',icon:'bilgi',d:'Sınavın ilk 5 dakikası: kaput, bagaj, göstergeler.',start:[18,84,.5],focus:[18,84,10],
  ist:'Komisyon sınavın ilk 5 dakikasında araç bilgisi sorar: kaputu açtırır, motor yağı ve soğutma suyu yerini, bagajda stepne, kriko, reflektör ve ilk yardım çantasını, lambaları ve göstergeleri sorar.',
  tips:['Kaputu açınca önce motor yağı kapağını (sarı) ve yağ çubuğunu göster.','Soğutma suyu şeffaf yedek depodadır; motor sıcakken kapağı açılmaz.','Bagajda stepne, kriko, reflektör ve ilk yardım çantası bulunur.','Lambaları sırayla yakıp söndür: park, kısa, uzun far, sinyaller, dörtlü.','Bu bölümdeki sorulardan 5’ini yanlış cevaplarsan başarısız sayılırsın.'],errs:[['b','Her yanlış cevap mavi hata (5 yanlış = başarısız)']]},
 {id:'rampa',veh:'car',name:'Rampa kalkışı',icon:'rampa',d:'%12 eğimde geri kaçırmadan kalk.',start:[11,40.5,0],gear:'N',focus:[11,32,24],area:[[8,12,14,58]],sig:{when:'move',dir:-1,sev:'y',key:'kalkis_sinyal'},
  ist:'Araç yokuşta, ayağın frende bekliyor. Sinyal verip geri kaçırmadan kalkman ve yukarıdaki DUR kutusunda durman istenir.',
  tips:['Önce sola sinyal ver, aynadan kontrol et.','Ayağın frendeyken vitesi D’ye (manuelde 1’e) al.','Ayağını frenden çekip hemen gaza geç; aracı geri kaçırma.','Aracı 50 cm’den fazla geri kaçırmak kırmızı hatadır.','DUR kutusunda dur, ayağın frende kalsın.'],
  errs:[['r','Aracı 50 cm’den fazla geri kaçırmak'],['y','Kalkışta sinyal vermemek']],
  setup(L){L.rear0=V.z+2.04;L.maxRb=0},
  tick(L){const rb=(V.z+2.04)-L.rear0;L.maxRb=Math.max(L.maxRb,rb);if(rb>.5)err('r','geri_kacma',true)},
  meter(L){const rb=Math.max(0,(V.z+2.04)-L.rear0);return 'Geri kaçma<b style="color:'+(rb>.35?'#ff6b6d':'#fff')+'">'+(rb*100|0)+' cm</b>'},
  steps:[
   {t:'Sola sinyal ver.',x:'Kalkıştan önce sinyal + ayna kontrolü.',ok:()=>V.sigUsed[-1]},
   {t:'Fren pedalına bas ve vitesi D’ye al.',x:'Sağ alttaki vites kolundan D’ye dokun.',ok:()=>V.gear==='D'},
   {t:'Ayağını frenden gaza al ve geri kaçırmadan kalk.',x:'GAZ pedalına basılı tut; araç öne doğru hareket etmeli.',ok:()=>V.v>.3},
   {t:'Rampayı çık ve sarı DUR kutusunda dur.',ok:()=>stopped()&&allIn(V,[8,15,14,23]),ghost:[11,19,0]},
   {t:'Ayağın frende, aracı sabit tut.',ok:()=>stopped()&&IN.brk,stop:1}]},
 {id:'paralel',veh:'car',name:'Paralel park',icon:'paralel',d:'4 duba arasına kaldırıma paralel park ve kontrollü çıkış (11 adım).',start:[58,18.3,-PI/2],focus:[41,17,17],area:[[20,14,64,23.2]],sig:{when:'enter',dir:1,sev:'r',key:'manevra_sinyal',rect:[38,14,45,16.5]},maxMoves:2,
  ist:'Kaldırım kenarındaki dört dubayla çevrili cebe, en fazla iki hamlede, dubalara ve kaldırıma çarpmadan, kaldırıma 50 cm’den yakın park etmen, ardından sola sinyal verip kontrollü şekilde çıkman istenir.',
  tips:['Yanaş, sağ sinyal ver.','Ön dubayı kelebek camıyla hizala ve dur.','Geri vites al, direksiyonu tam sağa kır.','Geri gel; sol aynada arkadaki 2 dubayı görünce dur (~45°).','Direksiyonu düz yap.','Düz geri gel; ön duba sağ ön çamurluk hizasına gelince dur (hoca “Dur” der).','Tam sola kır; sağ aynadan kaldırıma bakarak paralel olana kadar geri gel.','Dur, direksiyonu düzelt, ayağın frende kalsın.','Çıkış 1: direksiyon düz, arkadaki dubaya yaklaşana kadar düz geri gel.','Çıkış 2: vitesi D’ye al, sola sinyal ver, tam sola kır, yavaşça ileri çık.','Çıkış 3: sağ aynan öndeki dubayı geçince direksiyonu sağa düzelt.'],
  errs:[['r','Dubaya veya kaldırıma çarpmak'],['r','Park öncesi sağa sinyal vermemek'],['y','İki hamlede park edememek'],['y','Kaldırıma 50 cm’den uzak park etmek'],['b','Geri giderken aynaya bakmamak']],
  setup(L){L.F=[37.6,16.9];L.B=[46,16.9]},
  tick(L){if(V.gear!=='R'||V.v>-.05)return;if(L.si===3&&!L.dur3&&dev(-PI/2)>=33){L.dur3=1;toast('DUR – sol aynada 2 duba','i');speak('Dur')}if(L.si===5&&!L.dur5&&V.odo-L.so>.3&&parPred()<.12){L.dur5=1;toast('DUR – duba sağ ön çamurlukta','i');speak('Dur')}},
  meter(L){const cz=Math.min(...corners(V).map(p=>p[1]))-14;const pp=L.si===5?'Durma noktasına<b>'+Math.max(0,parPred()/Math.max(.3,Math.sin(dev(-PI/2)*PI/180))).toFixed(1)+' m</b>':'';return pp+'Açı<b>'+(dev(-PI/2)|0)+'°</b>Kaldırıma<b>'+(cz<3?(Math.max(0,cz)*100|0)+' cm':'—')+'</b>Hamle '+L.moves+'/2'},
  steps:[
   {t:'Cebe yanaş ve sağa sinyal ver.',x:'Dubalarla aranda yaklaşık 50 cm–1 m olsun, yavaş ilerle.',ok:()=>V.sigUsed[1]&&V.x<50},
   {t:'Ön dubayı kelebek camıyla hizala ve dur.',x:'Duba, sağ arka küçük camın (kelebek cam) ortasında görünmeli.',ref:[37.6,16.9],ghost:[36.4,18.3,-PI/2],ok:L=>stopped()&&V.gear!=='R'&&lzOf(...L.F)>.55&&lzOf(...L.F)<1.7},
   {t:'Geri vites al ve direksiyonu tam sağa kır.',x:'Direksiyon simidini sağa 1,5 tur çevir.',ok:()=>V.gear==='R'&&V.st>.9},
   {t:'Yavaşça geri gel; sol aynada arkadaki 2 dubayı görünce dur.',x:'Sol aynada arka iki duba (kaldırım ve yol tarafı) görününce araç ~45° olmuştur.',ref:[46,16.9],mirror:'L',ok:()=>stopped()&&dev(-PI/2)>=30},
   {t:'Direksiyonu düzelt.',x:'1,5 tur sola çevirip tekerleri düzle.',ok:()=>Math.abs(V.st)<.12},
   {t:'Düz geri gel; ön duba sağ ön çamurluk hizasına gelince dur.',x:'Hoca “Dur” der; sağ aynada kaldırım köşesi görünmeye başlar. Mesafe göstergesi 0 olunca dur, sonra tam sola kırınca tekerler sarı çizgiye gelir.',ref:[37.6,16.9],mirror:1,ok:L=>{const k=stopped()&&V.odo-L.so>.3&&Math.abs(parPred())<.3;if(stopped()&&V.odo-L.so>.3)L.pp5=parPred();return k}},
   {t:'Direksiyonu tam sola kır; araç kaldırıma paralel olana kadar geri gel.',x:'Sağ aynadan kaldırımı izle; kaldırım aynada düz çizgi olunca dur.',mirror:1,ok:()=>dev(-PI/2)<6&&stopped()&&allIn(V,[38.15,13.9,45.45,16.6])},
   {t:'Dur ve direksiyonu düzelt; ayağın frende kalsın.',reach:()=>stopped()&&dev(-PI/2)<6&&allIn(V,[38.15,13.9,45.45,16.6]),ok:()=>stopped()&&Math.abs(V.st)<.15&&allIn(V,[38.15,13.9,45.45,16.6]),stop:1,
    done:L=>{L.parked=1;const cz=Math.min(...corners(V).map(p=>p[1]))-14;if(cz>.65){err('y','kaldirim_uzak',true);if(L.pp5!=null)state.why.push(L.pp5>0?'Düz geri gelirken yaklaşık '+Math.round(L.pp5*100)+' cm erken durdun; bu yüzden kaldırıma uzak kaldın.':'Tam sola kırarken araç paralel olmadan durdun.')}}},
   {t:'Çıkış: direksiyon düzken geri vitesle düz geri gel; arkadaki dubaya yaklaşınca dur.',x:'İç aynadan ve sağ aynadan arkadaki dubayı izle; dubaya değme.',mirror:1,ok:L=>stopped()&&V.gear==='R'&&Math.abs(V.st)<.2&&V.odo-L.so>.3},
   {t:'Vitesi D’ye al, sola sinyal ver, direksiyonu tam sola kır ve yavaşça ileri çık.',x:'Aynadan arkayı kontrol et; ön sol köşe dubaya değmesin.',reach:L=>L.parked&&V.gear==='D'&&V.v>.2&&dev(-PI/2)>=10,ok:()=>V.gear==='D'&&V.sigUsed[-1]&&V.st<-.75&&dev(-PI/2)>=10},
   {t:'Sağ aynan öndeki dubayı geçince direksiyonu sağa doğru düzelt ve yola paralel devam et.',x:'Sağ arka köşe dubaya değmesin; araç yola paralel olunca direksiyon düz.',ref:[37.6,16.9],mirror:1,reach:L=>L.parked&&V.gear==='D'&&V.x+Math.sin(V.a)*.78<37.4&&V.z>17&&dev(-PI/2)<15,ok:()=>V.x+Math.sin(V.a)*.78<37.4&&V.z>17&&dev(-PI/2)<15&&V.st>-.4}]},
 {id:'lpark',veh:'car',name:'L park',icon:'lpark',d:'Yoldan dik cebe geri geri gir, kontrollü çık (6 adım).',start:[68,18.9,PI/2],focus:[81,21,19],area:[[64,15,100,21],[78,21,81.4,27.5]],sig:{when:'enter',dir:1,sev:'r',key:'manevra_sinyal',rect:[78,21.4,81.4,27.5]},
  ist:'Yol üzerinden ileri çıkıp, geri geri dik cebe girmen, durup vitese takman ve kontrollü şekilde sağa çıkman istenir. L parkta yalnızca iki düzeltme hakkın var.',
  tips:['Sağa sinyal ver, ileri çık: sağ ayna sağdaki dubayla hizalanınca dur.','Geri vitese tak, direksiyonu tam sağa kır.','Ayna takibi: sağ aynadan cebin köşesini izle.','Düz geri gir: direksiyonu düzelt, çizgiye 30-50 cm kala dur.','Dur & vites: ayağın frende, vitesi 1’e (D) al.','Kontrollü çıkış: sağa sinyal, ileri çık, sağa dön.'],
  errs:[['r','Dubaya çarpmak, çizgiyi tamamen aşmak'],['r','Üçüncü düzeltmeyi yapmak'],['y','Çizgiye basmak'],['b','Geri giderken aynaya bakmamak']],
  setup(L){L.gc=0;L.lastG=V.gear;L.track=false},
  tick(L){if(L.si>=1)L.track=true;if(V.gear!==L.lastG){if(L.track)L.gc++;L.lastG=V.gear;if(L.gc-2>2)err('r','duzeltme',true)}
   if(L.si===5&&!L.exitChk&&V.z<21.2&&V.v>.2){L.exitChk=1;if(!V.sigSince5)err('y','kalkis_sinyal',true)}},
  meter(L){const g=27.5-(V.z+CAR.HZ);return (V.z>21?'Arka mesafe<b>'+(Math.max(0,g)*100|0)+' cm</b>':'')+'Düzeltme '+Math.max(0,L.gc-2)+'/2'},
  steps:[
   {t:'Sağa sinyal ver ve ileri çık: sağ aynan sağdaki dubayla aynı hizaya gelince dur.',x:'Sağ yan aynan, yol kenarındaki dubanın tam hizasına gelince frene bas.',ghost:[84.6,18.9,PI/2],ref:[85.4,21.35],ok:()=>stopped()&&V.sigUsed[1]&&Math.abs(V.x+Math.sin(V.a)*.78-85.4)<.55},
   {t:'Geri vitese tak ve direksiyonu tam sağa kır.',x:'Sinyal açık kalsın; direksiyonu sağa 1,5 tur çevir.',ok:()=>V.sigUsed[1]&&V.gear==='R'&&V.st>.9},
   {t:'Ayna takibi: sağ aynada 2 numaralı dubayı ve cebin köşesini izleyerek geri gel.',x:'Yerdeki mavi teker izlerini takip et; araç cebe dik olana kadar direksiyon tam sağda kalsın.',mirror:1,ref:[81.4,21],ok:()=>dev(0)<14},
   {t:'Direksiyonu düzelt, düz geri gir; arka tampon yeşil şeride gelince dur.',x:'Yeşil şerit çizgiye 30–50 cm mesafedir. 3 numaralı duba hizası da aynı yerdir.',ghost:[79.7,25.1,0],ok:()=>{const g=27.5-(V.z+CAR.HZ);return stopped()&&Math.abs(V.st)<.25&&allIn(V,[77.95,20.9,81.45,27.55])&&g>.12&&g<.85}},
   {t:'Dur & vites: ayağın frende, vitesi D’ye al.',reach:()=>{const g=27.5-(V.z+CAR.HZ);return stopped()&&dev(0)<8&&allIn(V,[77.95,20.9,81.45,27.55])&&g>.05&&g<.95},x:'Manuel araçta 1. vites.',ok:()=>stopped()&&V.gear==='D',stop:1,done:L=>{V.sigSince5=V.sig===1?1:0}},
   {t:'Kontrollü çıkış: sağa sinyal ver, ileri çık ve sağa dön.',ok:()=>V.x>94&&dev(PI/2)<26}]},
 {id:'udonus',veh:'car',name:'Dar alanda U dönüşü',icon:'udonus',d:'8 × 9 m alanda en fazla 3 hamlede geri dön.',start:[114,36,0],focus:[112,18,21],area:[[108,10,116,40]],sig:{when:'turn',dir:-1,sev:'r',key:'manevra_sinyal'},
  ist:'8 metre genişliğindeki alanda, çizgilere basmadan ve dubalara çarpmadan en fazla üç hamlede geri dönmen istenir.',
  tips:['Sola sinyal ver, sağ şeritten alana gir.','1. hamle: tam sol, ilerle; çizgiye ~50 cm kala dur.','2. hamle: geri vites, tam sağ, geri gel; arka çizgiye ~50 cm kala dur.','3. hamle: ileri vites, tam sol, sol şeride çık ve düzelt.','Direksiyonu araç dururken değil, yavaş hareket ederken çevirmek lastikleri korur.'],
  errs:[['r','Üç hamlede dönememek'],['r','Dubaya çarpmak, alandan çıkmak'],['y','Çizgiye basmak'],['b','Geri giderken aynaya bakmamak']],
  setup(L){L.mv=0;L.ld=0},
  tick(L){if(V.z<20.6&&Math.abs(V.v)>.15){const d=Math.sign(V.v);if(d!==L.ld){L.ld=d;L.mv++;if(L.mv>3)err('r','hamle',true)}}},
  meter(L){return 'Hamle<b>'+L.mv+'/3</b>'},
  steps:[
   {t:'Sola sinyal ver ve sağ şeritten alana gir.',ok:()=>V.sigUsed[-1]&&V.z<22},
   {t:'1. hamle: direksiyonu tam sola kır, ilerle; ön tampon çizgiye ~50 cm kalınca dur.',ok:L=>L.mv>=1&&stopped()&&dev(0)>=45},
   {t:'2. hamle: geri vites, direksiyonu tam sağa kır, geri gel; arka tampon çizgiye ~50 cm kalınca dur.',mirror:1,ok:L=>L.mv>=2&&stopped()&&dev(0)>=100},
   {t:'3. hamle: ileri vites, direksiyonu tam sola kır, sol şeride çık ve düzelt.',ok:()=>allIn(V,[108,21,112.2,40])&&dev(PI)<16}]},
 {id:'anifren',veh:'car',name:'Ani fren',icon:'anifren',d:'30 km/sa hızda “DUR” komutuyla fren.',start:[30,65,PI/2],focus:[90,65,30],area:[[26,63,152,67]],sig:{when:'move',dir:-1,sev:'y',key:'kalkis_sinyal'},
  ist:'Şeritte yaklaşık 30 km/sa hıza çıkman, komisyon “DUR” dediğinde gecikmeden ve aracı savurmadan durman istenir.',
  tips:['Sola sinyal ver, hızlan.','Göstergeyi takip et: 30 km/sa.','“DUR” komutunda ayağını gazdan çek, frene tam bas.','Direksiyonu düz tut, aracı savurma.','Durunca ayağın frende kalsın.'],
  errs:[['y','Geç fren (1 saniyeden geç)'],['y','Aracı savurmak, şeritten çıkmak'],['b','30 km/sa hıza ulaşmamak']],
  setup(L){L.tx=78+rnd()*22;L.trig=0;L.react=-1},
  tick(L){if(!L.trig&&((kmh()>=28&&V.x>L.tx)||V.x>108)){if(kmh()<26)err('b','hiz_az',true);L.trig=state.t;bigMsg('DUR!',1600);SFX.big()}
   if(L.trig&&L.react<0&&IN.brk){L.react=state.t-L.trig;if(L.react>1.5)err('y','gec_fren',true)}
   if(L.trig&&stopped()&&!L.chk){L.chk=1;if(dev(PI/2)>12)err('y','savrulma',true)}},
  meter(L){return 'Hız<b style="color:'+(kmh()>=27?'#22c55e':'#fff')+'">'+(kmh()|0)+' km/sa</b>'+(L.react>=0?'Tepki '+L.react.toFixed(2)+' sn':'Hedef 30 km/sa')},
  steps:[
   {t:'Sola sinyal ver ve şeritte hızlan.',ok:()=>kmh()>10},
   {t:'30 km/sa hıza çık ve şeridini koru. “DUR” deyince ani fren yap!',ok:L=>L.trig&&stopped()},
   {t:'Ayağın frende, aracı sabit tut.',ok:()=>stopped()&&IN.brk,stop:1}]},
 {id:'geri25',veh:'car',name:'25 m geri gitme',icon:'geri',d:'Dörtlüler açık, şeritte düz geri git.',start:[75,77,PI/2],focus:[60,77,24],area:[[28,75,94,79]],
  ist:'Dörtlü ikaz ışıklarını yakıp, aynalardan kontrol ederek şeridinden çıkmadan 25 metre geri gitmen ve sarı çizgide durman istenir.',
  tips:['Dörtlüleri yak.','Geri vitese tak; sol, sağ ve iç aynaya bak.','Direksiyonu düz tut; küçük düzeltmeler yap.','Hızı yürüme hızında tut, fren pedalıyla ayarla.','Sarı çizgide dur, ayağın frende kalsın.'],
  errs:[['y','Dörtlüleri yakmamak'],['y','Çizgiye basmak'],['r','Şeritten tamamen çıkmak'],['b','Durma noktasını 1 m’den fazla kaçırmak']],
  tick(L){if(V.v<-.05&&!V.hz)err('y','dortlu',true)},
  meter(){const r=V.x-CAR.HZ-47.95;return 'Kalan<b>'+(Math.abs(r)<.05?'0':r.toFixed(1))+' m</b>'},
  steps:[
   {t:'Dörtlüleri yak.',ok:()=>V.hz},
   {t:'Geri vitese tak ve aynalardan kontrol et.',x:'Ayna düğmesine dokun.',ok:()=>V.gear==='R'&&(state.t-V.mirT<8||V.v<-.15),done:()=>{if(state.t-V.mirT>=8)err('y','aynasiz_geri',true)}},
   {t:'Direksiyonu düz tutarak 25 m geri git; arka tampon sarı çizgiye gelince frene basıp dur. Ayağın frende kalsın.',mirror:1,
    reach:()=>stopped()&&V.odo>12&&V.x-CAR.HZ-47.95<3,
    ok:()=>stopped()&&V.odo>12&&V.x-CAR.HZ-47.95<3,
    done:()=>{if(Math.abs(V.x-CAR.HZ-47.95)>1)err('b','durma_noktasi',true);if(V.hz)setHz(false)},stop:1}]},
 // ---------- MOTOSİKLET ----------
 {id:'mslalom',veh:'moto',name:'Slalom',icon:'slalom',d:'6 duba arasında sağ-sol geçiş.',start:[98,100,PI/2],focus:[116,100,18],area:[[94,95,140,105]],
  ist:'Dubaların bir sağından bir solundan, dubalara çarpmadan ve ayağını yere koymadan geçmen istenir.',
  tips:['Bakışın geçtiğin dubada değil, bir sonrakinde olsun.','Sabit, düşük hız; gazı aniden açıp kapatma.','Gidonu küçük ve ritmik hareketlerle çevir.','Dubayı atlamak ya da çarpmak hatadır.'],errs:MOTO_ERRS,
  setup(L){L.p=[];L.last=null},
  tick(L){for(let i=0;i<6;i++){const cx=104+i*5;if(!L.p[i]&&V.x>cx){L.p[i]=1;const sd=V.z<100?'L':'R';if(L.last===sd)err('y','cevirme',true);L.last=sd}}},
  meter(L){return 'Geçilen<b>'+L.p.filter(Boolean).length+'/6</b>'},
  steps:[{t:'Gaz ver ve ilk dubayı bir yanından geç.',x:'Eğitim modunda yerdeki mavi dalgalı çizgiyi izle.',ok:L=>L.p[0]},{t:'Dubaların bir sağından bir solundan geç.',x:'Bakışın her zaman bir sonraki dubada.',ok:L=>L.p[5]},{t:'Slalomu bitir ve dur.',ok:()=>V.x>131&&stopped(),stop:1}]},
 {id:'msekiz',veh:'moto',name:'Sekiz çizme',icon:'sekiz',d:'Çizgili alanda iki dubanın etrafında 8 çiz.',start:[135,86,0],focus:[135,76,18],area:[[126,69.5,144,80.5],[133,80.5,137,89]],
  ist:'Çizgilere basmadan ve ayağını yere koymadan iki dubanın etrafında birbirine ters yönde tam tur atarak sekiz çizmen istenir.',
  tips:['Alana ortadan gir.','Bir dubanın etrafında tam tur at.','Diğer dubaya geçip ters yönde tam tur at.','Gövdeni dönüş yönüne hafifçe yatır; gazı sabit tut.'],errs:MOTO_ERRS,
  setup(L){L.c=[[131,75],[139,75]];L.acc=[0,0];L.pa=[null,null]},
  tick(L){for(let i=0;i<2;i++){const [cx,cz]=L.c[i];const d=Math.hypot(V.x-cx,V.z-cz);if(d<5.2&&V.z<80.5){const a=Math.atan2(V.z-cz,V.x-cx);if(L.pa[i]!==null){let da=a-L.pa[i];if(da>PI)da-=TAU;if(da<-PI)da+=TAU;L.acc[i]+=da}L.pa[i]=a}else L.pa[i]=null}},
  meter(L){return 'Sol tur<b>'+(Math.min(360,Math.abs(L.acc[0]*180/PI))|0)+'°</b>Sağ tur '+(Math.min(360,Math.abs(L.acc[1]*180/PI))|0)+'°'},
  steps:[{t:'Alana ortadan gir; çizgiyi izleyip 1 numaralı (sol) dubanın etrafında tam tur at.',x:'Eğitim modunda yerdeki mavi 8 çizgisi yolu gösterir. Bakışın dubada değil, gideceğin yerde olsun.',ok:L=>Math.abs(L.acc[0])>5.4||Math.abs(L.acc[1])>5.4},
   {t:'Ortadan çapraz geç; 2 numaralı dubanın etrafında ters yönde tam tur at.',x:'Ortadan geçerken gidonu yumuşakça diğer yöne çevir, gazı sabit tut.',ok:L=>Math.abs(L.acc[0])>5.4&&Math.abs(L.acc[1])>5.4&&Math.sign(L.acc[0])!==Math.sign(L.acc[1])},
   {t:'Alandan çık ve dur.',ok:()=>V.z>82&&stopped(),stop:1}]},
 {id:'mcizgi',veh:'moto',name:'20 m sarı çizgi',icon:'cizgi',d:'Dar sarı şeritten yavaş ve dengeli geç.',start:[95,88,PI/2],focus:[110,88,15],
  ist:'20 metrelik sarı şeridin üzerinden iki tekerleği de şeritten çıkarmadan ve ayağını yere koymadan geçmen istenir.',
  tips:['Şeride düz ve ortadan gir.','Bakışını şeridin sonuna ver, ön tekere bakma.','Düşük ve sabit hız; dengeyi arka frenle ayarla.'],errs:MOTO_ERRS,
  setup(L){L.off=false},
  tick(L){if(V.x>100&&V.x<120){const f=fwd(V.a);const pts=[[V.rx,V.rz],[V.rx+f[0]*1.4,V.rz+f[1]*1.4]];const off=pts.some(p=>p[0]>100&&p[0]<120&&Math.abs(p[1]-88)>.42);if(off&&!L.off)err('y','serit',false);L.off=off}},
  steps:[{t:'Sarı şeridin başına düz gel ve şeride gir.',ok:()=>V.x>100},{t:'İki teker de sarı şeritte kalsın, yavaş ve dengeli ilerle.',ok:()=>V.x>121},{t:'Dur.',ok:()=>stopped(),stop:1}]},
 {id:'mfren',veh:'moto',name:'Hızlanma ve ani fren',icon:'anifren',d:'30 m’de hızlan, fren bölgesinde dur.',start:[98,109.5,PI/2],focus:[124,109.5,22],area:[[94,108,152,111]],
  ist:'30 metre içinde hızlanıp sarı FREN çizgisinden sonra kırmızı çizgiyi geçmeden düz bir şekilde durman istenir.',
  tips:['Kademeli hızlan, gidonu düz tut.','Sarı çizgide gazı kapat, ön ve arka frene birlikte bas.','Tekerleği kilitleme, motoru düz tut.'],errs:MOTO_ERRS,
  setup(L){L.m=0},
  tick(L){if(!L.m&&V.x>128){L.m=1;if(kmh()<25)err('b','hiz_az',true);bigMsg('FREN!',1000)}if(V.x+1.05>140.2)err('y','fren_cizgi',true)},
  meter(){return 'Hız<b>'+(kmh()|0)+' km/sa</b>'},
  steps:[{t:'Hızlan: sarı FREN çizgisine 30 km/sa ile gel.',ok:()=>V.x>128},{t:'Ani fren yap, kırmızı çizgiyi geçmeden dur.',ok:()=>stopped()&&V.x>128,stop:1}]},
 {id:'mdonus',veh:'moto',name:'Dar alanda dönüş',icon:'udonus',d:'8 m alanda tek seferde geri dön.',start:[152,101,0],focus:[150,91,17],area:[[146,82,154,104]],
  ist:'8 metre genişliğindeki dar alanda ayağını yere koymadan ve çizgilere basmadan tek seferde geri dönmen istenir. Motosiklet parkurunda sinyal kullanılmaz.',
  tips:['Alana sağ kenardan, yavaş ve dengeli gir.','Dönüşe alanın sağından başla, geniş kavis çiz.','Bakışını dönüş yönüne (çıkışa) ver; gazı sabit tut, debriyajla hızı ayarla.','Parkurda sinyal kullanılmaz; ayağını yere koyma.'],errs:MOTO_ERRS,
  steps:[{t:'Alanın sağ kenarından yavaşça gir.',x:'Sinyal gerekmez. Dönüşe yer kalsın diye sağda kal.',ok:()=>V.z<93},{t:'Tek seferde, ayağını yere koymadan geri dön.',ok:()=>dev(PI)<20&&V.x<150.3},{t:'Sol şeritten çık ve dur.',ok:()=>V.z>97&&stopped(),stop:1}]}
];
const YOL={id:'yol',veh:'car',name:'Yol etabı',icon:'udonus',d:'Şehir içi: kemer, sinyal, ışık, yaya geçidi, okul bölgesi, dönüşler.',start:[62,-66,0],gear:'N',focus:[62,-110,60],noPrep:true,area:YOL_AREA,sig:{when:'move',dir:-1,sev:'y',key:'kalkis_sinyal'},
 ist:'Komisyon görevlisi seni şehir içi trafiğe çıkarır. Kemerini takıp aynalarını kontrol etmen, sinyal vererek yola çıkman, hız sınırına, ışığa ve yaya geçidine uyman, görevlinin söylediği yerden dönüp sağa yanaşarak durman istenir.',
 tips:['Önce emniyet kemerini tak, aynalarını kontrol et.','Kalkışta sola, dönüşlerde döneceğin yöne sinyal ver.','Şehir içi hız sınırı 50 km/sa.','Yaya geçidinde yaya varsa dur, geçmesini bekle.','Kırmızı ışıkta dur çizgisinin gerisinde bekle.','Okul bölgesinde sınır 30; kasisten yavaş geç.','Sola dönerken karşıdan gelen araca yol ver.','Sonda sağa sinyal verip yeşil alana yanaş ve dur.'],
 errs:[['r','Kırmızı ışıkta geçmek'],['r','Yaya geçidinde yayaya yol vermemek'],['r','Emniyet kemeri takmadan hareket etmek'],['r','Karşıdan gelen araca yol vermemek, çarpmak'],['y','Hız sınırını aşmak'],['y','Okul bölgesinde 30’u aşmak, kasisten hızlı geçmek'],['y','Sinyal vermeden kalkmak ya da dönmek'],['y','Karşı şeride geçmek']],
 setup(L){V.belt=false;L.sR=0;L.sL=0;L.t1T=0;L.t2T=0;L.wl=0;L.kas=0;L.okul=false;L.pfz=undefined},
 tick(L,dt){const f=fwd(V.a),fz=V.z+f[1]*1.93,t=state.t;yolAnim(t);
  if(!V.belt&&Math.abs(V.v)>.6){err('r','kemer',true);if(!state.run)return}
  const okul=!!L.t1T&&!L.t2T&&V.x>96&&V.x<140;L.okul=okul;
  if(okul&&kmh()>34){err('y','okul_hiz',true);if(!state.run)return}
  if(okul&&!L.kas&&Math.abs(V.x-112)<1.2){L.kas=1;if(kmh()>22){err('y','kasis',true);if(!state.run)return}}
  if(YOLX.ped2On&&L.t1T&&!L.t2T){const fx=V.x+f[0]*1.93;if(fx>123.8&&V.x-1.93<127.4&&Math.abs(V.v)>.3){err('r','yaya_yol',true);if(!state.run)return}}
  if(kmh()>53){err('y','hiz_asimi',true);if(!state.run)return}
  if(V.sig===1)L.sR=t+.01;if(V.sig===-1)L.sL=t+.01;
  // kırmızı ışık
  if(!L.t1T&&L.pfz!==undefined&&L.pfz>=-152.9&&fz<-152.9&&Math.abs(V.x-62)<2.6&&yolLight(t)===0){err('r','kirmizi_isik',true);if(!state.run)return}
  L.pfz=fz;
  // yaya geçidi
  if(YOLX.pedOn&&!L.t1T&&fz<-108.8&&V.z+1.93>-112.4&&Math.abs(V.v)>.3){err('r','yaya_yol',true);if(!state.run)return}
  // trafik araçları
  for(const o of YOLX.cars){if(Math.abs(o.x-V.x)<(o.k===2?1.75:3.6)&&Math.abs(o.z-V.z)<(o.k===2?3.6:1.75)){V.v=0;err('r','carpma',true);if(!state.run)return}}
  // 1. dönüş (sağa)
  if(!L.t1T&&V.x>69&&Math.abs(V.z+158)<4.5){L.t1T=t;if(!L.sR){err('y','donus_sinyal',true);if(!state.run)return}if(V.sig)setSig(V.sig)}
  // 2. dönüş (sola): karşıdan gelene yol ver
  if(L.t1T&&!L.t2T){const c=YOLX.cars[0];if(Math.abs(V.x-180)<4&&V.z<-160.2&&V.z>-164.2&&c.x>V.x-2&&c.x<V.x+26){err('r','karsi_arac',true);if(!state.run)return}
   if(V.z<-169&&Math.abs(V.x-180)<4.5){L.t2T=t;if(!(L.sL>L.t1T)){err('y','donus_sinyal2',true);if(!state.run)return}if(V.sig)setSig(V.sig)}}
  // karşı şerit
  let wrong=false;if(!L.t1T&&V.z<-60&&V.z>-150)wrong=V.x<59.3;else if(L.t1T&&!L.t2T&&V.x>70&&V.x<170)wrong=V.z<-160.7;else if(L.t2T&&V.z<-172)wrong=V.x<179.3;
  L.wl=wrong?L.wl+dt:0;if(L.wl>2.5){err('y','serit',true);if(!state.run)return}
 },
 meter(L){const lt=yolLight(state.t),k=kmh();return 'Hız<b style="color:'+(k>(L.okul?30:50)?'#ff6b6d':'#fff')+'">'+(k|0)+' km/sa</b>Sınır '+(L.okul?30:50)+' · Işık '+(lt===2?'yeşil':lt===1?'sarı':'kırmızı')},
 steps:[
  {t:'Emniyet kemerini tak.',x:'Alttaki Kemer tuşuna dokun.',ok:()=>!!V.belt},
  {t:'Aynalarını kontrol et.',x:'Ayna tuşuna dokun.',ok:()=>V.mirT>-1},
  {t:'Fren pedalına bas ve vitesi D’ye al.',x:'Sağ alttaki vites kolundan D’ye dokun.',ok:()=>V.gear==='D'},
  {t:'Sola sinyal ver ve yola çık.',x:'Kalkıştan önce sinyal ve ayna kontrolü.',ok:()=>V.odo>6},
  {t:'Şeridinde ilerle. Hız sınırı 50 kilometre.',x:'Yaya geçidine yaklaşırken yavaşla.',ok:()=>V.z<-96},
  {t:'Yaya geçidinde yaya varsa dur ve yol ver.',x:'Yaya geçince devam et.',ok:()=>V.z<-116},
  {t:'Işıklı kavşaktan sağa döneceksin. Sağa sinyal ver.',x:'Kırmızıda dur çizgisinin gerisinde bekle.',ok:L=>L.sR>0||V.x>70},
  {t:'Işık yeşilse sağa dön.',x:'Kırmızıda geçmek kırmızı hatadır.',ok:L=>!!L.t1T&&dev(PI/2)<30},
  {t:'Okul bölgesine giriyorsun. Hızını 30 kilometreye düşür.',x:'Levhaya dikkat: okul bölgesinde sınır 30.',ok:()=>V.x>104},
  {t:'Kasisten yavaş geç.',x:'Kasiste hızın 20’yi geçmesin.',ok:()=>V.x>114},
  {t:'Okul geçidinde yaya varsa dur ve yol ver.',x:'Çocuk karşıya geçince devam et.',ok:()=>V.x>130},
  {t:'İlerideki kavşaktan sola döneceksin. Sola sinyal ver.',x:'Kavşağa yaklaşırken yavaşla.',ok:L=>V.x>140&&(L.sL>L.t1T||V.z<-169)},
  {t:'Karşıdan araç gelmiyorsa sola dön.',x:'Karşıdan gelen araca yol ver.',ok:L=>!!L.t2T&&dev(0)<30},
  {t:'Sağa sinyal ver, yeşil alana yanaşıp dur.',x:'Durunca ayağın frende kalsın.',stop:true,ok:()=>allIn(V,YOLX.zone)&&stopped()&&V.z<-205,done(L){if(!(L.sR>L.t2T))err('y','donus_sinyal3',true)}},
  {t:'El frenini çek ve vitesi boşa al. Yol etabı tamam.',x:'El freni tuşuna dokun, vitesi N’ye al.',ok:()=>V.hb&&V.gear==='N'}
 ]};

LV.push(YOL);LV.push(...hvLevels());const HVIDS=LV.filter(l=>HV[l.veh]).map(l=>l.id);const ORDER=['yol','aracbilgi','rampa','lpark','paralel','udonus','geri25','anifren','mslalom','msekiz','mcizgi','mdonus','mfren'].concat(HVIDS);LV.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
const LVM={};LV.forEach(l=>LVM[l.id]=l);
const FULL={car:['aracbilgi','rampa','lpark','paralel','udonus','geri25','anifren'],moto:['mslalom','msekiz','mcizgi','mdonus','mfren']};for(const v of ['truck','bus','tir'])FULL['agir_'+v]=HVIDS.filter(id=>LVM[id].veh===v);
const PREP={car:[['k','Emniyet kemeri','r','kemer'],['a','Aynalar','y','ayna'],['s','Koltuk ayarı','y','koltuk']],moto:[['h','Kask','r','kask'],['a','Aynalar','y','ayna']]};PREP.truck=PREP.bus=PREP.car.concat([['p','Hava basıncı','y','hava']]);PREP.tir=PREP.truck.concat([['d','Dorse bağlantısı','r','dorse']]);

/* =================== SAHNE NESNELERİ =================== */
let sun,hemi,ghost,refM,ribbon,ribbonGeo;
function initScene(){
 hemi=new THREE.HemisphereLight(TOD==='a'?'#ffd7b8':'#dceeff','#8a8272',TOD==='w'?.5:TOD==='a'?.4:.52);scene.add(hemi);
 sun=new THREE.DirectionalLight(TOD==='a'?'#ffb070':'#fff1dc',TOD==='a'?1.75:TOD==='w'?1.3:2.1);sun.position.set(40,60,20);sun.castShadow=SET.gfx!=='l';const sz=SET.gfx==='h'?(matchMedia('(pointer:coarse)').matches?2048:4096):matchMedia('(pointer:coarse)').matches?1024:2048;sun.shadow.mapSize.set(sz,sz);
 Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:200});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;scene.add(sun);scene.add(sun.target);
 rebuildCar();carObj.moto=makeMoto();setTimeout(()=>loadMoto3D(carObj.moto),4200);scene.add(carObj.moto);carObj.moto.visible=false;carObj.hv={truck:makeTractor(),bus:makeBus(),tir:makeTractor(),trailer:makeTrailer()};for(const k in carObj.hv){scene.add(carObj.hv[k]);carObj.hv[k].visible=false}
 // hayalet hedef araç
 ghost=new THREE.Group();ghost.scale.setScalar(CARK);const gm=new THREE.MeshBasicMaterial({color:'#22c55e',transparent:true,opacity:.28,depthWrite:false});
 const gb=new THREE.Mesh(new THREE.BoxGeometry(1.74,.75,4.05),gm);gb.position.y=.62;ghost.add(gb);const gc=new THREE.Mesh(new THREE.BoxGeometry(1.4,.45,2.4),gm);gc.position.set(0,1.2,.3);ghost.add(gc);
 const ge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.74,.75,4.05)),new THREE.LineBasicMaterial({color:'#4ade80'}));ge.position.y=.62;ghost.add(ge);ghost.visible=false;scene.add(ghost);
 // referans işareti
 refM=new THREE.Group();const rr=new THREE.Mesh(new THREE.RingGeometry(.45,.6,32),new THREE.MeshBasicMaterial({color:'#ffc21a',transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));rr.rotation.x=-PI/2;rr.position.y=.03;refM.add(rr);refM.ring=rr;
 const ar=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,12),new THREE.MeshBasicMaterial({color:'#ffc21a'}));ar.rotation.x=PI;ar.position.y=1.6;refM.add(ar);refM.arrow=ar;refM.visible=false;scene.add(refM);
 // yardım çizgileri
 ribbonGeo=new THREE.BufferGeometry();const N=34;ribbonGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*2*2*3),3));const idx=[];for(const o of [0,N*2])for(let i=0;i<N-1;i++){const a=o+i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}ribbonGeo.setIndex(idx);
 ribbon=new THREE.Mesh(ribbonGeo,new THREE.MeshBasicMaterial({color:'#ffd84a',transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide}));ribbon.frustumCulled=false;ribbon.visible=false;scene.add(ribbon);
}
function updRibbon(){const S=spec();const show=state.play==='egitim'&&SET.guide==='1'&&state.veh!=='moto'&&state.run&&!(state.veh==='tir'&&V&&V.gear==='R');ribbon.visible=show;if(!show)return;
 const N=34,pos=ribbonGeo.attributes.position.array;const dir=V.gear==='R'?-1:1;const d=V.st*S.MAXS;let rx=V.rx,rz=V.rz,a=V.a;const ds=.25*dir;let k=0;
 const put=(x,z,off,w)=>{const r=[Math.cos(a),Math.sin(a)];const y=hAt(x,z)+.04;pos[k++]=x+r[0]*(off-w)+SX;pos[k++]=y;pos[k++]=z+r[1]*(off-w)+SZ;pos[k++]=x+r[0]*(off+w)+SX;pos[k++]=y;pos[k++]=z+r[1]*(off+w)+SZ};
 const pts=[];for(let i=0;i<N;i++){const f=fwd(a);const bx=dir<0?rx:rx+f[0]*S.WB,bz=dir<0?rz:rz+f[1]*S.WB;pts.push([bx,bz,a]);rx+=f[0]*ds;rz+=f[1]*ds;a+=ds/S.WB*Math.tan(d)}
 {const o=HV[state.veh]?S.HX*.85:.78;for(const off of [-o,o]){for(const [x,z,aa] of pts){a=aa;put(x,z,off,.05)}}}
 ribbonGeo.attributes.position.needsUpdate=true;ribbon.material.color.set(V.gear==='R'?'#ff9f1a':'#ffd84a')}

/* =================== ÇALIŞMA ZAMANI =================== */
let prepSel={};
function curStep(){const L=state.lvl;return L&&L.steps?L.steps[L.si]:null}
function setSig(d){if(!state.run||!V)return;V.sig=V.sig===d?0:d;if(V.sig){V.sigUsed[d]=1;if(state.lvl.id==='lpark'&&state.lvl.si===5&&d===1)V.sigSince5=1}$('sgL').classList.toggle('on',V.sig===-1);$('sgR').classList.toggle('on',V.sig===1)}
function setGear(g){if(!V||state.veh==='moto')return;if(Math.abs(V.v)>2.2){toast('Vites değiştirmeden önce dur','i');return}if(g!==V.gear){V.v=0;V.hold=.7}if(g!==V.gear)SFX2.gear();V.gear=g;[...$('gsel').children].forEach(b=>b.classList.toggle('on',b.dataset.g===g));$('hGear').textContent=g;$('hGear').className='gear '+g;if(AU.ctx&&!SB.vites)beep(g==='R'?300:500,.06,'square',.08)}
function setHb(on){if(!V)return;if(on!==V.hb)(on?SFX2.ratchet:SFX2.release)();V.hb=on;$('hbB').classList.toggle('on',on);if(AU.ctx&&!BUF.hb_on)beep(on?220:330,.08,'triangle',.1)}
function setHz(on){if(!V)return;V.hz=on;$('hzd').classList.toggle('on',on)}
$('beltB').onclick=()=>{if(!V||!state.run)return;V.belt=!V.belt;$('beltB').classList.toggle('on',!!V.belt);try{SFX2.belt()}catch(e){}toast(V.belt?'Emniyet kemeri takıldı':'Emniyet kemeri çıkarıldı','i')};
let mirUntil=0;
function mirror(){if(!V)return;V.mirT=state.t;mirUntil=performance.now()+2600;toast('Aynadan kontrol ettin','i')}
function bigMsg(t,ms){const b=$('big');b.textContent=t;b.classList.add('on');setTimeout(()=>b.classList.remove('on'),ms||1200)}

// düğmeler panelin altında sabit durur, yalnız yazılar kayar
function altla(el){const b=el.querySelector('.brow:not([style])');if(!b)return;const k=document.createElement('div');k.className='kay';while(el.firstChild)k.appendChild(el.firstChild);el.append(k,b);el.classList.add('altli');k.scrollTop=0}
function openBrief(id){if(id!=='saha')sahaKapat();const L=LVM[id];state.lvl=L;state.veh=L.veh;
 const prep=PREP[L.veh];prepSel=state.full&&state.full.prep?Object.assign({},state.full.prep):{};
 const full=state.full?`<span class="tag">Tam sınav ${state.full.i+1}/${state.full.list.length}</span>`:'';
 const steps=(L.tips||[]).map(t=>`<li><span>${t}</span></li>`).join('');
 const errs=(L.errs||[]).map(([c,t])=>`<li><span class="dot ${c}"></span><span>${t}</span></li>`).join('');
 $('briefIn').innerHTML=`<div><span class="tag ${state.play==='egitim'?'ed':'sv'}">${state.play==='egitim'?'EĞİTİM':'SINAV'}</span><span class="tag">${VNAME[L.veh]}</span>${full}
  <h2 style="margin-top:10px">${L.name}</h2><p>${L.ist}</p><h3>Hocanın püf noktaları</h3><ol class="steps">${steps}</ol></div>
  <div>${L.quiz||L.noPrep?'':`<h3 style="margin-top:4px">Araca binince</h3><div class="chips" id="prep">${prep.map(p=>`<button class="chip${prepSel[p[0]]?' on':''}" data-p="${p[0]}">${p[1]}</button>`).join('')}</div>`}<h3>Değerlendirme</h3><ul class="errs">${errs}</ul>
  <p style="margin-top:10px;font-size:13px;color:#b7c0cc">Sınav kuralı: 1 kırmızı, 2 sarı veya 5 mavi hata başarısızlıktır.${state.play==='egitim'?' Eğitim modunda kırmızı hatada hoca durdurur ve nedenini anlatır.':''}</p>
  <div class="brow">${demoVar(L.id)?'<button class="btn yl" id="bIzle">Nasıl yapılır? İzle</button>':''}<button class="btn pr" id="bStart">${L.quiz?'Sorulara başla':'Motoru çalıştır'}</button><button class="btn" id="bBack">Menü</button></div></div>`;
 altla($('briefIn'));show('brief');
 const pc=$('prep');if(pc)pc.onclick=e=>{const p=e.target.dataset.p;if(!p)return;prepSel[p]=!prepSel[p];e.target.classList.toggle('on',prepSel[p]);auInit();if(prepSel[p]&&(p==='k'||p==='h'))SFX2.belt()};
 $('bStart').onclick=()=>{auInit();if(state.play==='egitim'&&!L.quiz&&!L.noPrep){const ek=prep.filter(p=>!prepSel[p[0]]);if(ek.length){toast('Önce hazırlan: '+ek.map(p=>p[1]).join(', '),'y');speak('Önce hazırlan.');$('prep').scrollIntoView({block:'center',behavior:'smooth'});$('prep').querySelectorAll('.chip:not(.on)').forEach(c=>{c.classList.remove('salla');void c.offsetWidth;c.classList.add('salla')});return}}startLevel()};if($('bIzle'))$('bIzle').onclick=()=>{auInit();demoAc(L.id)};$('bBack').onclick=()=>toMenu();
 placeForPreview(L)}
function setShift(id){const b=BAYS[id];SX=b?b.sh[0]:0;SZ=b?b.sh[1]:0}
function placeForPreview(L){state.veh=L.veh;setShift(L.id);V=makeV(L.start[0],L.start[1],L.start[2]);physics(0);vehVis(L.veh);syncVeh(0);state.mode='brief'}
function show(id){setTimeout(()=>AD.sync(),0);if(id!=='hud')cockOv(false,false);if(id==='menu')homeFill();for(const s of ['menu','brief','res','quiz','set','hud','gar','nas','haz','bil'])$(s).classList.toggle('on',s===id)}
function startLevel(){state.hoodOpen=state.trunkOpen=false;ORB.yaw=0;ORB.pitch=0;ORB.zoom=1;const L=state.lvl;state.veh=L.veh;$('hud').classList.toggle('moto',L.veh==='moto');setShift(L.id);if(!L.quiz)setTimeout(SFX2.start,120);if(state.full&&!L.quiz)state.full.prep=Object.assign({},prepSel);setTimeout(showGuides,0);$('hud').classList.remove('qz');
 if(!state.full||state.full.i===0||!E)E=newErrors();
 V=makeV(L.start[0],L.start[1],L.start[2],{gear:L.veh==='moto'?'D':(L.gear||'D'),hb:false,autoHold:L.id==='rampa',sigUsed:{}});
 for(const c of CIRC){const m=c.mesh,h=m&&m.userData.home;c.down=0;if(!m)continue;m.rotation.set(0,0,0);m.visible=true;if(h){m.position.y=h.y;if(m.parent!==h.par&&h.par)h.par.add(m)}}if(!L._keys){L._keys=new Set(Object.keys(L));L._keys.add('_keys')}for(const k of Object.keys(L))if(!L._keys.has(k))delete L[k];L.si=0;L.so=0;L.lineOn=false;L.parked=0;L.mStart=0;L.pd=0;L.pdo=0;L.lineT=0;L.lineOff=undefined;L.mv=0;L.moves=0;L.ld=0;L.sigDone=false;L.dirSeg=0;L.footT=0;L.footF=false;L.exitChk=0;L.chk=0;L.hbT=0;
 L.e0=[E.r.length,E.y.length,E.b.length];KF.length=0;KFT=0;if(!SRB(L.id))havaSil();if(L.setup)L.setup(L);
 state.t=0;state.trail=[];state.why=[];state.run=true;state.mode='play';resize();
 $('hName').textContent=L.name;$('hMode').textContent=L.id==='saha'?'YOL ETABI':L.id==='serbest'?'ŞEHİR':state.play==='egitim'?'EĞİTİM':'SINAV';$('hMode').className='md'+(state.play==='sinav'?' sv':'');
 const moto=L.veh==='moto';$('gsel').style.display=moto?'none':'';$('hbB').style.display=moto?'none':'';$('hzd').style.display=moto?'none':'';$('mrB').style.display='';$('beltB').style.display=L.id==='yol'?'':'none';$('beltB').classList.remove('on');$('farB').style.display='none';
 setGear(V.gear);setHb(V.hb);setHz(false);V.sig=0;$('sgL').classList.remove('on');$('sgR').classList.remove('on');
 IN.wheel=0;IN.gas=IN.brk=IN.l=IN.r=0;setCtl();updErr();
 vehVis(L.veh);
 if(L.quiz)return startQuiz();
 document.body.classList.toggle('serb',!!L.gizli);show('hud');updHoca();
 V.snap=snap();
 // hazırlık kontrolü
 if(!L.noPrep)for(const [k,,sev,key] of PREP[L.veh])if(!prepSel[k]){err(sev,key,true);if(!state.run)return}
 V.snap=snap()}
function snap(){return {x:V.x,z:V.z,a:V.a,rx:V.rx,rz:V.rz,st:V.st,gear:V.gear}}
function eduStop(key){state.run=false;kfKaydet(1);{const L=state.lvl;L.hzR=(L.hzR||0)+1;(L.hzE=L.hzE||[]).push(key)}const ex=EXPL[key]||['',''];speak(ex[0]+'. '+ex[1]);
 $('resIn').classList.remove('altli');$('resIn').innerHTML=`<div><span class="tag sv">KIRMIZI HATA</span><h2 style="margin-top:10px">${ex[0]}</h2><p>Sınavda bu hata sınavı bitirirdi.</p><h3>Hoca diyor ki</h3><p>${ex[1]}</p></div>
 <div><h3>Ne yapmak istersin?</h3><div class="brow" style="flex-direction:column;align-items:stretch">${tekrarVar()?'<button class="btn bl" id="rIz">Hatanı izle</button>':''}<button class="btn yl" id="rCont">Son güvenli konumdan devam et</button><button class="btn" id="rRe">Parkuru baştan başlat</button><button class="btn" id="rMenu">Menü</button></div></div>`;
 show('res');if($('rIz'))$('rIz').onclick=()=>{auInit();tekrarAc(key)};$('rCont').onclick=()=>{KF.length=0;const s=V.snap;Object.assign(V,s,{v:0});E.r=E.r.filter(e=>e.key!==key);delete E.keys[key];updErr();state.run=true;show('hud');last=performance.now()};
 $('rRe').onclick=()=>openBrief(state.lvl.id);$('rMenu').onclick=()=>toMenu()}
function drawReplay(L){const cv=$('rMap');if(!cv)return;const g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);
 const P=PAINTS.filter(p=>p.lvl===L.id),C=CIRC.filter(c=>c.lvl===L.id),T=state.trail||[],G=GP[L.id]||[];let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;const ext=(x,z)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)};
 if(L.area&&L.area.length){for(const r of L.area){ext(r[0],r[1]);ext(r[2],r[3])}}else{for(const p of P){ext(p.x1,p.z1);ext(p.x2,p.z2)}}for(const c of C)ext(c.x,c.z);for(const t of T)ext(t[0],t[1]);if(x0>x1)return;const pad=2;x0-=pad;z0-=pad;x1+=pad;z1+=pad;
 const sc=Math.min(W/(x1-x0),H/(z1-z0)),ox=(W-(x1-x0)*sc)/2,oz=(H-(z1-z0)*sc)/2;const X=x=>ox+(x-x0)*sc,Z=z=>oz+(z-z0)*sc;
 g.lineCap='round';for(const p of P){g.strokeStyle=p.y?'#e7b416':'#d9dde3';g.lineWidth=Math.max(1.5,.14*sc);g.setLineDash(p.dash?[6,6]:[]);g.beginPath();g.moveTo(X(p.x1),Z(p.z1));g.lineTo(X(p.x2),Z(p.z2));g.stroke()}
 g.setLineDash([]);g.globalAlpha=.55;g.strokeStyle='#22d3ee';g.lineWidth=2;for(const q of G){g.beginPath();q.pts.forEach((pt,i)=>i?g.lineTo(X(pt[0]),Z(pt[1])):g.moveTo(X(pt[0]),Z(pt[1])));g.stroke()}g.globalAlpha=1;
 for(const c of C){g.fillStyle=c.down?'#ef4444':'#ff8a1c';g.beginPath();g.arc(X(c.x),Z(c.z),Math.max(3,.25*sc),0,TAU);g.fill()}
 g.lineWidth=3;for(let i=1;i<T.length;i++){g.strokeStyle='#ffc21a';g.setLineDash(T[i][2]?[5,5]:[]);g.beginPath();g.moveTo(X(T[i-1][0]),Z(T[i-1][1]));g.lineTo(X(T[i][0]),Z(T[i][1]));g.stroke()}g.setLineDash([]);
 if(V){const cs=corners(V);g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();cs.forEach((q,i)=>i?g.lineTo(X(q[0]),Z(q[1])):g.moveTo(X(q[0]),Z(q[1])));g.closePath();g.stroke()}
 if(T[0]){g.fillStyle='#22c55e';g.beginPath();g.arc(X(T[0][0]),Z(T[0][1]),5,0,TAU);g.fill()}}
function DAILY(){const d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();const pool=LV.filter(l=>l.veh==='car'&&!l.quiz&&l.steps&&l.steps.length);if(!pool.length)return null;let h=0;for(const ch of day)h=(h*31+ch.charCodeAt(0))|0;const l=pool[Math.abs(h)%pool.length];return {id:l.id,name:l.name,day}}
function finish(pass){if(!state.run&&state.mode!=='play')return;biKapat();state.run=false;state.mode='result';setTimeout(AD.levelDone,0);const L=state.lvl;kfKaydet(1);try{hazKayit(L,pass)}catch(e){console.error(e)}const sonHata=E&&(E.r[E.r.length-1]||E.y[E.y.length-1]||E.b[E.b.length-1]),izVar=!pass&&sonHata&&tekrarVar();
 if(pass)SFX.ok();else SFX2.fail();
 if(state.full&&pass&&state.full.i<state.full.list.length-1){state.full.i++;toast('Bölüm tamam! Sıradaki: '+LVM[state.full.list[state.full.i]].name,'g');setTimeout(()=>openBrief(state.full.list[state.full.i]),900);return}
 const n=E.r.length+E.y.length+E.b.length,pen=E.y.length*2+E.b.length;let st=pass?(pen===0?3:pen<=2?2:1):0;
 const key='pu3_'+(state.full?'full_'+(state.full.key||VGRP(state.veh)):L.id);if(state.play==='sinav'&&st>(+LS.get(key,0)))LS.set(key,st);
 const title=state.play==='egitim'?(pass?'Tamamlandı!':'Tamamlanamadı'):(pass?'Sınavı geçtin!':'Sınavdan kaldın');
 const all=[...E.r.map(e=>['r',e]),...E.y.map(e=>['y',e]),...E.b.map(e=>['b',e])];
 const form=all.length?all.map(([c,e])=>`<li><span class="dot ${c}"></span><span><b>${e.msg}</b><br><span style="color:#b7c0cc">${e.tip}</span></span><span>${e.lvl}</span></li>`).join(''):'<li><span class="dot" style="background:#22c55e"></span><span><b>Hatasız!</b> Komisyon formunda hiç işaret yok.</span><span></span></li>';
 const stars=state.play==='sinav'?`<div class="bigst">${'★'.repeat(st)}<i>${'★'.repeat(3-st)}</i></div>`:'';
 const nextId=nextLevelId();
 let extra='';if(pass&&!state.full){const bk='pu3t_'+L.id,bt=+LS.get(bk,0);if(!bt||state.t<bt){LS.set(bk,Math.round(state.t));if(bt)extra+='<p style="color:#4ade80">⏱ Yeni rekor! Önceki en iyi: '+fmtT(bt)+'</p>'}
  const dt=DAILY();if(dt&&dt.id===L.id&&state.play==='sinav'&&n===0&&LS.get('pu3daily','')!==dt.day){LS.set('pu3daily',dt.day);extra+='<p style="color:#ffc21a">🏅 Günün görevi tamamlandı!</p>'}}
 if(state.why&&state.why.length)extra+=state.why.map(w=>'<p style="color:#ffd27a">💡 '+w+'</p>').join('');
 $('resIn').classList.remove('altli');$('resIn').innerHTML=`<div><span class="tag ${state.play==='egitim'?'ed':'sv'}">${state.play==='egitim'?'EĞİTİM':'SINAV'}</span><span class="tag">${state.full?'Tam sınav':L.name}</span>
  <h2 style="margin-top:10px;color:${pass?'#22c55e':'#ff6b6d'}">${title}</h2>${stars}<p>Süre: ${fmtT(state.t)} · Hata: ${E.r.length} kırmızı, ${E.y.length} sarı, ${E.b.length} mavi</p>
  ${pass&&state.play==='egitim'?'<p>Şimdi sınav modunda dene; hoca sessiz kalacak.</p>':''}${extra}
  ${hazSonuc(L)}<div class="brow"><button class="btn pr" id="rRe">Tekrar</button>${izVar?'<button class="btn bl" id="rIz">Hatanı izle</button>':''}${!izVar&&nextId&&!state.full?'<button class="btn yl" id="rNext">Sonraki parkur</button>':''}<button class="btn" id="rMenu">Menü</button></div></div>
  <div><h3 style="margin-top:4px">Değerlendirme formu</h3><ul class="form">${form}</ul>${state.full||L.quiz?'':'<h3 style="margin-top:10px">Senin yolun</h3><canvas id="rMap" width="640" height="300" style="width:100%;max-width:420px;border-radius:12px;background:#1d2127"></canvas><p style="font-size:12px;color:#9aa4b2;margin:4px 0 0"><span style="color:#ffc21a">━</span> senin yolun (geri: kesik) · <span style="color:#22d3ee">━</span> doğru yol</p>'}</div>`;try{drawReplay(L)}catch(e){}
 altla($('resIn'));show('res');if($('rIz'))$('rIz').onclick=()=>{auInit();tekrarAc(sonHata.key)};$('rRe').onclick=()=>{if(state.full){state.full.i=0;E=null;openBrief(state.full.list[0])}else openBrief(L.id)};$('rMenu').onclick=()=>toMenu();if($('rNext'))$('rNext').onclick=()=>openBrief(nextId)}
function nextLevelId(){const list=LV.filter(l=>VGRP(l.veh)===VGRP(state.veh));const i=list.findIndex(l=>l.id===state.lvl.id);return list[i+1]?list[i+1].id:null}
function fmtT(t){return (t/60|0)+':'+String(t%60|0).padStart(2,'0')}
function updHoca(){const L=state.lvl,s=curStep();const on=state.play==='egitim'&&!!s;$('hoca').classList.toggle('on',on);if(!s)return;if(on)speak(s.t);
 $('hStep').textContent=L.id==='saha'?'ETAP '+((L.et||0)+1):L.id==='serbest'?'GÖREV':'ADIM '+(L.si+1)+'/'+L.steps.length;$('hText').textContent=s.t;$('hExtra').textContent=s.x||''}

function levelTick(dt){const L=state.lvl,S=spec();
 const prev={x:V.x,z:V.z,a:V.a,rx:V.rx,rz:V.rz,tx:V.tx,tz:V.tz,b:V.b};
 physics(dt);
 if(hasTr(V)&&Math.abs(adiff(V.a,V.b))>1.15){Object.assign(V,prev);V.v=0;SFX2.cone();err('r','makas',true);return}
 // çarpışma
 const BX=vBoxes(V),A=BX[0];let hit=null;const RR=S.HZ+(S.THZ||0)*2+6;
 for(const o of OBST){if(o.lvl!==L.id)continue;if(Math.abs(o.cx-V.x)>o.hx+RR||Math.abs(o.cz-V.z)>o.hz+RR)continue;if(BX.some(B=>satHit(B,obb(o)))){hit=o;break}}
 let ch=null;if(!hit)for(const c of CIRC){if(c.lvl!==L.id)continue;if(Math.abs(c.x-V.x)>RR||Math.abs(c.z-V.z)>RR)continue;if(BX.some(B=>circHit(B,c))){ch=c;break}}
 if((hit||ch)&&L.gizli){SFX2.cone();const v0=V.v;Object.assign(V,prev);V.v=Math.abs(v0)>.3?-Math.sign(v0)*.35:0;if(SRB(L.id)&&Math.abs(v0)>.8)serCeza(L,'carpma','Dikkat, çarptın.');return}if(hit||ch){SFX2.cone();window.__hit=hit?['obst',hit.cx,hit.cz,hit.kind]:['circ',ch.x,ch.z];Object.assign(V,prev);V.v=0;if(ch&&!ch.down){ch.down=1;const m=ch.mesh;const f=fwd(V.a);m.rotation.z=(V.x<ch.x?-1:1)*1.3;m.rotation.x=.3;m.position.y+=.12}err('r','carpma',true);return}
 if(!state.run)return;
 // alan
 if(L.id==='saha')sahaYol(L,prev,dt);
 if(L.area){const cs=corners(V);const out=cs.some(p=>!L.area.some(r=>p[0]>=r[0]-.6&&p[0]<=r[2]+.6&&p[1]>=r[1]-.6&&p[1]<=r[3]+.6));if(out){if(L.gizli){Object.assign(V,prev);V.v=0;if(SRB(L.id))serCeza(L,'yol','Yoldan çıktın, yola dön.');return}err('r','cizgi_asma',true);return}}
 // çizgiler
 let on=false;const ASs=BX.map(B=>Object.assign({},B,{hx:B.hx-.07,hz:B.hz-.07}));for(const s of LINES){if(s.lvl!==L.id||L.parked)continue;if(ASs.some(As=>segHit(As,s))){on=true;window.__lhit=[s,V.x,V.z,V.a];break}}L.lineT=on?(L.lineT||0)+dt:0;if(!on)L.lineOff=(L.lineOff||0)+dt;else if(L.lineT>.45&&!L.lineOn){if((L.lineOff===undefined||L.lineOff>1.2)){SFX2.line();err('y','cizgi',false)}L.lineOn=true;L.lineOff=0}if(!on&&L.lineOff>.3)L.lineOn=false;if(!state.run)return;
 // el freni + gaz
 if(V.hb&&IN.gas&&state.veh!=='moto'){L.hbT+=dt;if(L.hbT>2)err('b','hb_gaz',true)}else L.hbT=0;
 // geri + ayna
 if(state.veh!=='moto'){if(V.v<-.05&&V.gear==='R'&&!V.revOn){V.revOn=1;V.revOdo=V.odo}if(V.revOn===1&&V.odo-V.revOdo>.6){V.revOn=2;if(state.t-V.mirT>12){if(state.play==='egitim'){if(!L.mirHint){L.mirHint=1;toast('İpucu: geri gitmeden önce Ayna tuşuyla aynalara bak','i')}}else{err('b','aynasiz_geri',false);if(!state.run)return}}}if(V.v>.2)V.revOn=0}
 // sinyal kuralı
 if(L.sig&&!L.sigDone){const g=L.sig;let trig=false;if(g.when==='move')trig=Math.abs(V.v)>.12;else if(g.when==='turn')trig=dev(L.start[2])>25;else if(g.when==='enter')trig=corners(V).some(p=>inRect(p,g.rect));if(trig){L.sigDone=true;if(!V.sigUsed[g.dir])err(g.sev,g.key,true);if(!state.run)return}}
 // hamle (paralel)
 if(L.maxMoves&&V.gear==='R'&&!L.mStart&&V.v<-.1)L.mStart=1;
 if(L.maxMoves&&L.mStart&&!L.parked&&Math.abs(V.v)>.1){const d=Math.sign(V.v);if(d!==L.ld){if(L.pd!==d){L.pd=d;L.pdo=V.odo}if(V.odo-L.pdo>.3){L.ld=d;L.moves++;if(L.moves>L.maxMoves)err('y','hamle',true)}}else L.pd=d}
 if(!state.run)return;
 // motosiklet: ayak
 if(state.veh==='moto'){if(Math.abs(V.v)>.8)V.moved=true;const s=curStep();if(V.moved&&kmh()<.8&&!(s&&s.stop)){L.footT+=dt;if(L.footT>2.2&&!L.footF){L.footF=true;err('y','ayak',false)}}else{L.footT=0;if(kmh()>4)L.footF=false}}
 if(!state.run)return;
 if(L.tick)L.tick(L,dt);if(!state.run)return;
 // adımlar
 let guard=0;while(L.si<L.steps.length&&L.steps[L.si].ok(L)&&guard++<5){const s=L.steps[L.si];if(s.stop)L.parked=1;if(s.done)s.done(L);if(!state.run)return;L.si++;L.so=V.odo;SFX.step();updHoca()}
 for(let j=L.steps.length-1;j>L.si;j--){const s2=L.steps[j];if(s2.reach&&s2.reach(L)){L.si=j;L.so=V.odo;SFX.step();updHoca();toast('Araç yerinde ✓ Son adıma geçildi','i');break}}
 if(L.si>=L.steps.length)return finish(true);
 // güvenli konum
 L.snT=(L.snT||0)+dt;if(L.snT>.5){L.snT=0;V.snap=snap()}
}

/* =================== GÖRSEL SENKRON =================== */
function syncVeh(dt){if(!V)return;const S=spec();
 if(state.veh==='car'){const c=carObj.car;c.position.set(V.x+SX,V.y,V.z+SZ);c.rotation.set(V.pitch,-V.a,0,'YXZ');
  for(const w of c.wheels)w.rotation.x-=V.v*dt/.31;for(const p of c.fwheels)p.rotation.y=-V.st*S.MAXS;if(c.swheel)c.swheel.rotation.z=-V.st*S.WH*PI/180;
  const blink=Math.floor(performance.now()/380)%2===0;const L_=(V.sig===-1||V.hz)&&blink,R_=(V.sig===1||V.hz)&&blink;
  c.ind[0].forEach(m=>{m.emissive.set(L_?'#ffa000':'#000');m.emissiveIntensity=L_?2:0});c.ind[1].forEach(m=>{m.emissive.set(R_?'#ffa000':'#000');m.emissiveIntensity=R_?2:0});
  if((V.sig||V.hz)&&blink!==syncVeh.lb){click()}syncVeh.lb=blink;
  c.tail.emissiveIntensity=IN.brk&&state.run?2.2:.35;c.rev.emissive.set(V.gear==='R'?'#ffffff':'#000000');c.rev.emissiveIntensity=V.gear==='R'?1.5:0;
  if(c.hood){c.hood.rotation.x=lerp(c.hood.rotation.x,state.hoodOpen?1.05:0,.1);c.engine.visible=c.hood.rotation.x>.2;c.trunk.rotation.x=lerp(c.trunk.rotation.x,state.trunkOpen?-1.2:0,.1);c.trunkin.visible=c.trunk.rotation.x<-.2}}
 else if(HV[state.veh]){const c=carObj.hv[state.veh];c.position.set(V.x+SX,V.y,V.z+SZ);c.rotation.set(V.pitch,-V.a,0,'YXZ');for(const w of c.wheels)w.rotation.x-=V.v*dt/.5;for(const p of c.fwheels)p.rotation.y=-V.st*S.MAXS;
  const blink=Math.floor(performance.now()/380)%2===0;const L_=(V.sig===-1||V.hz)&&blink,R_=(V.sig===1||V.hz)&&blink;const parts=[c];if(state.veh==='tir'){const t=carObj.hv.trailer,tc=trC(V);const fb=fwd(V.b),HS=HV.tir,kx=V.tx+fb[0]*HS.TL,kz=V.tz+fb[1]*HS.TL,ha=hAt(V.tx,V.tz),hk=hAt(kx,kz);t.position.set(tc[0]+SX,(ha+hk)/2,tc[1]+SZ);t.rotation.set(Math.atan2(hk-ha,HS.TL),-V.b,0,'YXZ');for(const w of t.wheels)w.rotation.x-=V.v*dt/.48;parts.push(t)}
  for(const q of parts){q.ind[0].forEach(m=>{m.emissive.set(L_?'#ffa000':'#000');m.emissiveIntensity=L_?2:0});q.ind[1].forEach(m=>{m.emissive.set(R_?'#ffa000':'#000');m.emissiveIntensity=R_?2:0});q.tail.emissiveIntensity=IN.brk&&state.run?2.2:.35;q.rev.emissive.set(V.gear==='R'?'#ffffff':'#000000');q.rev.emissiveIntensity=V.gear==='R'?1.5:0}
  if((V.sig||V.hz)&&blink!==syncVeh.lb){click()}syncVeh.lb=blink}
 else{const m=carObj.moto;m.position.set(V.x+SX,V.y,V.z+SZ);m.rotation.set(V.pitch,-V.a,0,'YXZ');m.lean.rotation.z=V.lean;for(const w of m.wheels)w.rotation.x-=V.v*dt/.34;m.fwheels[0].rotation.y=-V.st*.5;
  const blink=Math.floor(performance.now()/380)%2===0;m.ind[0].forEach(q=>q.emissive.set(V.sig===-1&&blink?'#ffa000':'#000'));m.ind[1].forEach(q=>q.emissive.set(V.sig===1&&blink?'#ffa000':'#000'));if(V.sig&&blink!==syncVeh.lb)click();syncVeh.lb=blink;m.tail.emissiveIntensity=IN.brk?2.2:.35}
}
function updGuideVis(){showGuides();const L=state.lvl,s=curStep();const edu=state.play==='egitim'&&state.run;
 if(edu&&s&&s.ghost){ghost.visible=true;ghost.position.set(s.ghost[0]+SX,hAt(s.ghost[0],s.ghost[1]),s.ghost[1]+SZ);ghost.rotation.y=-s.ghost[2]}else ghost.visible=false;
 if(edu&&s&&s.ref){refM.visible=true;refM.position.set(s.ref[0]+SX,hAt(s.ref[0],s.ref[1]),s.ref[1]+SZ);const k=(performance.now()%1200)/1200;refM.ring.scale.setScalar(.8+k*.6);refM.ring.material.opacity=1-k;refM.arrow.position.y=1.5+Math.sin(performance.now()/200)*.15}else refM.visible=false;
 updRibbon()}

/* =================== KAMERA =================== */
const camT=new THREE.Vector3(),camL=new THREE.Vector3();let camInit=false;
function camUpdate(dt){if(state.mode==='garage'){garT+=dt;const c=carObj.car;c.position.set(GPOS[0],0,GPOS[2]);const fix=state.garA!==undefined;c.rotation.set(0,fix?0:garT*.25,0);const a=fix?state.garA:garT*.12+.6,r=(fix?state.garR||6:6.4)*ORB.zoom;cam.position.set(GPOS[0]+Math.cos(a+ORB.yaw)*r,(fix?state.garH||1.6:1.6)+ORB.pitch*3,GPOS[2]+Math.sin(a+ORB.yaw)*r);cam.lookAt(GPOS[0],.7,GPOS[2]);if(!fix)cam.setViewOffset(innerWidth,innerHeight,innerWidth*.2,0,innerWidth,innerHeight);else if(cam.view&&cam.view.enabled)cam.clearViewOffset();return}
 if(cam.view&&cam.view.enabled)cam.clearViewOffset();
 {const nn=state.mode==='menu'?3:null;if(nn&&cam.near!==nn){cam.near=nn;cam.updateProjectionMatrix()}else if(!nn&&cam.near===3){cam.near=.25;cam.updateProjectionMatrix()}}
 if(state.mode==='menu'){if(state.over){const o=state.camOv||[146,150,175,146,0,58];cam.position.set(o[0],o[1],o[2]);cam.lookAt(o[3],o[4],o[5]);return}const t=performance.now()/1000*.04;const ox=146+Math.cos(t)*150,oz=56+Math.sin(t)*110;let k=state.intro?Math.min(1,(performance.now()-state.intro)/2600):0;if(!state.intro)k=0;const e=1-Math.pow(1-k,3);
 if(k<1){const sx=45,sy=4,sz=36;cam.position.set(sx+(ox-sx)*e,sy+(72-sy)*e,sz+(oz-sz)*e);cam.lookAt(70+(146-70)*e,1-e,30+(56-30)*e)}else{cam.position.set(ox,72,oz);cam.lookAt(146,0,56)}return}
 if(BI.on){biCam(dt);return}
 if(state.mode==='quiz'){quizCam(dt);return}
 if(cam.view&&cam.view.enabled)cam.clearViewOffset();
 if(!V)return;const L=state.lvl,f=fwd(V.a),moto=state.veh==='moto';let p,l;
 const m=state.camMode;{const nn=m==='drv'?.08:.25;if(cam.near!==nn){cam.near=nn;cam.updateProjectionMatrix()}}if(m!=='drv')cockOv(false,false);{const c=carObj.car,dv=false;if(c.roofM){c.roofM.visible=!dv;c.sign.visible=!dv}if(dv&&!c.cockpit){const k=new THREE.Group(),dm=new THREE.MeshBasicMaterial({color:'#121316'}),tr=new THREE.MeshBasicMaterial({color:'#1d2024'});const bx=(w,h,d,x,y,z,m,rx)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||dm);o.position.set(x,y,z);if(rx)o.rotation.x=rx;k.add(o);return o};bx(1.56,.2,.6,0,.86,-.8,null,-.12);bx(1.5,.04,.22,0,.95,-.58,tr);
 for(const sx of [-1,1]){const pl=bx(.07,.62,.09,sx*.7,1.28,-.72,dm,-.62);pl.rotation.z=-sx*.1;bx(.06,.5,.7,sx*.8,.88,-.05,tr);const mh=bx(.06,.13,.22,sx*.95,1.06,-.62,dm);mh.rotation.y=sx*.35;const mg=new THREE.Mesh(new THREE.PlaneGeometry(.18,.1),new THREE.MeshStandardMaterial({color:'#9fb4c8',metalness:.9,roughness:.08}));mg.position.set(sx*.95+sx*.035,1.06,-.6);mg.rotation.y=sx*(PI/2+.35);k.add(mg)}
 const rv=bx(.26,.07,.03,0,1.36,-.62,tr);k.visible=false;c.add(k);c.cockpit=k}if(c.cockpit)c.cockpit.visible=dv;if(c.drvHide){for(const o of c.drvHide)o.visible=!dv;if(dv&&!c.hoodP&&c.capM){const hp=new THREE.Mesh(new THREE.BoxGeometry(1.5,.05,1.15),c.capM);hp.position.set(0,.84,-1.32);hp.rotation.x=-.07;c.add(hp);c.hoodP=hp}if(c.hoodP)c.hoodP.visible=dv;if(dv&&!c.cock2){c.cock2=cockpit2(c);c.add(c.cock2)}if(c.cock2){c.cock2.visible=dv;if(dv){c.cockpit.visible=false;c.cock2.sw.rotation.z=-V.st*CAR.WH*PI/180;const kmh=Math.abs(V.v)*3.6;c.cock2.ndS.rotation.z=-(PI*.75+PI*1.5*Math.min(kmh,220)/220);c.cock2.ndR.rotation.z=-(PI*.75+PI*1.5*Math.min(.9+kmh*.045+Math.abs(IN.gas||0)*1.2,8)/8)}}}if(c.decals)for(const d of c.decals)d.visible=!dv;if(c.__ds!==dv){c.__ds=dv;c.traverse(o=>{if(!o.isMesh)return;for(const mt of (Array.isArray(o.material)?o.material:[o.material])){if(!mt)continue;if(mt.__side===undefined)mt.__side=mt.side;mt.side=dv?THREE.DoubleSide:mt.__side;mt.needsUpdate=true}})}}
 if(m==='drone'){const fx=lerp(L.focus[0],V.x,.45),fz=lerp(L.focus[1],V.z,.45),h=L.focus[2]*ORB.zoom;p=new THREE.Vector3(fx+Math.sin(ORB.yaw)*h*.5,h,fz+Math.cos(ORB.yaw)*h*.5);l=new THREE.Vector3(fx,0,fz)}
 else if(m==='tepe'&&DEMO&&DEMO.tekrar){[p,l]=tekrarKam()}
 else if(m==='sinema'){const HS=HV[state.veh],k=moto?.8:HS?(state.veh==='tir'?2.5:1.75):1,sw=Math.sin(performance.now()/5200)*.35,a=V.a+sw,q=[Math.sin(a),-Math.cos(a)],r_=[Math.cos(a),Math.sin(a)];const sd=DEMO&&DEMO.D.y||1;p=new THREE.Vector3(V.x-q[0]*6.6*k-r_[0]*4.6*k*sd,V.y+7.2*k,V.z-q[1]*6.6*k-r_[1]*4.6*k*sd);l=new THREE.Vector3(V.x+f[0]*2.2,V.y+.3,V.z+f[1]*2.2)}
 else if(m==='drv'){const A=KAY[kokAd()].cam,HS=HV[state.veh],s=local(V,A[0],HS?-(HS.HZ-A[2]):A[2]);p=new THREE.Vector3(s[0],V.y+A[1],s[1]);const ya=V.a+ORB.yaw,ff=fwd(ya);l=new THREE.Vector3(s[0]+ff[0]*10,V.y+A[1]+A[3]-ORB.pitch*6-(V.pitch||0)*0,s[1]+ff[1]*10);cockOv(true,true);if(moto)cam.up.set(-Math.sin(V.lean||0)*f[1]*-.6,1,-Math.sin(V.lean||0)*f[0]*.6);p.x+=SX;p.z+=SZ;l.x+=SX;l.z+=SZ;cam.position.copy(p);cam.lookAt(l);cam.up.set(0,1,0);camInit=true;return}
 else{if(!ORB.pts.size&&performance.now()-ORB.last>5000&&Math.abs(V.v)>.4){ORB.yaw*=1-Math.min(1,dt*1.2);ORB.pitch*=1-Math.min(1,dt*1.2)}
  const HS=HV[state.veh],d=(moto?4.6:HS?(state.veh==='tir'?21:HS.HZ*2+7):6.6)*ORB.zoom,a=Math.atan2(f[1],f[0])+PI+ORB.yaw,hh=((moto?2.4:HS?(state.veh==='tir'?8.5:6.2):3.1)+ORB.pitch*4)*Math.sqrt(ORB.zoom);p=new THREE.Vector3(V.x+Math.cos(a)*d,V.y+hh,V.z+Math.sin(a)*d);const la=2*Math.max(0,1-Math.abs(ORB.yaw)*2);l=new THREE.Vector3(V.x+f[0]*la,V.y+.7,V.z+f[1]*la)}
 p.x+=SX;p.z+=SZ;l.x+=SX;l.z+=SZ;
 if(!camInit||cam.position.distanceTo(p)>40){camT.copy(p);camL.copy(l);camInit=true}
 const k=1-Math.exp(-dt*4);camT.lerp(p,k);camL.lerp(l,k);cam.position.copy(camT);cam.lookAt(camL)}
const MIRS=[['mirL',-1],['mir',0],['mirR',1]];
function renderMirror(){const car=state.run&&state.veh!=='moto'&&V;const HS=HV[state.veh];const btn=performance.now()<mirUntil;const st=car&&state.play==='egitim'&&curStep()?curStep().mirror:null;
 const look=car&&state.camMode==='drv'&&Math.abs(ORB.yaw)>.35?(ORB.yaw>0?1:-1):0;const sideOn=!!(car&&(V.gear==='R'||btn||st||look));const rearOn=!!(car&&(btn||V.gear==='R'||st===2));
 const hl=look||(st==='L'?-1:st===1?1:st===2?0:null);const ck=carObj.car&&carObj.car.cockpit,ckv=ck&&ck.visible;if(ck)ck.visible=false;R.shadowMap.autoUpdate=false;try{
 for(const [id,sd] of MIRS){const el=$(id);const on=sd===0?rearOn:sideOn;el.classList.toggle('on',on);el.classList.toggle('hl',on&&hl===sd);if(!on)continue;
  const b=el.getBoundingClientRect();if(b.width<10)continue;const r={left:b.left+el.clientLeft,top:b.top+el.clientTop,width:el.clientWidth,height:el.clientHeight};r.bottom=r.top+r.height;const f=fwd(V.a);
  if(HS){if(sd===0){mcam.fov=60;const rv=hasTr(V)?(()=>{const c=trC(V),fb=fwd(V.b);return [c[0]-fb[0]*(HS.THZ+.15),c[1]-fb[1]*(HS.THZ+.15),fb]})():(()=>{return [V.x-f[0]*(HS.HZ+.15),V.z-f[1]*(HS.HZ+.15),f]})();mcam.position.set(rv[0]+SX,V.y+2.6,rv[1]+SZ);mcam.lookAt(rv[0]-rv[2][0]*7+SX,V.y,rv[1]-rv[2][1]*7+SZ)}
   else{mcam.fov=40;const s=local(V,sd*(HS.HX+.35),-(HS.HZ-.35)),t=local(V,sd*(HS.HX+2.2),HS.HZ+16);mcam.position.set(s[0]+SX,V.y+2.3,s[1]+SZ);mcam.lookAt(t[0]+SX,V.y+.2,t[1]+SZ)}}
  else if(sd===0){mcam.fov=44;const s=local(V,0,-.2);mcam.position.set(s[0]+SX,V.y+1.35,s[1]+SZ);mcam.lookAt(V.x-f[0]*14+SX,V.y+.75,V.z-f[1]*14+SZ);carObj.car.visible=false}
  else{mcam.fov=36;const rc=carObj.car&&carObj.car.real;const s=rc?local(V,sd*.9,-1.6):local(V,sd*1.16,-1.45),t=local(V,sd*4.4,10);mcam.position.set(s[0]+SX,V.y+1.0,s[1]+SZ);mcam.lookAt(t[0]+SX,V.y-.45,t[1]+SZ)}
  mcam.aspect=r.width/r.height;mcam.updateProjectionMatrix();
  const H=innerHeight,q=Math.max(1,pr()),pw=Math.round(r.width*q),ph=Math.round(r.height*q);const rt=MRTS[id]||(MRTS[id]=mkMRT());if(rt.width!==pw||rt.height!==ph)rt.setSize(pw,ph);mQuad.material.map=rt.texture;
  R.setRenderTarget(rt);if(SKYM)SKYM.position.copy(mcam.position);R.render(scene,mcam);if(SKYM)SKYM.position.copy(cam.position);R.setRenderTarget(null);if(state.veh==='car')carObj.car.visible=!DRVH&&true;
  R.setScissorTest(true);R.setScissor(r.left,H-r.bottom,r.width,r.height);R.setViewport(r.left,H-r.bottom,r.width,r.height);R.render(mScene,oCam);R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight)}}finally{R.shadowMap.autoUpdate=true;if(ck)ck.visible=ckv}}

/* =================== ARAÇ BİLGİSİ (QUIZ) =================== */
const QB=[
 {mark:'hood',pt:[327,279],q:'Görevli: “Motor yağ çubuğunu gösterin.”',e:'Sarı halkalı çubuk motor yağ çubuğudur. Motor soğukken ve düz zeminde çekilir, silinir, tekrar daldırılır.',p:'hood'},
 {mark:'hood',pt:[309,224],q:'Görevli: “Motor yağı dolum kapağını gösterin.”',e:'Motorun üstündeki siyah kapaktır. Yağ eksikse buradan eklenir.',p:'hood'},
 {mark:'hood',pt:[163,217],q:'Görevli: “Antifriz deposunu gösterin.”',e:'Pembe sıvılı şeffaf depodur. Seviye MIN ile MAX arasında olmalı; motor sıcakken kapağı açılmaz.',p:'hood'},
 {mark:'hood',pt:[171,299],q:'Görevli: “Cam suyu deposunu gösterin.”',e:'Mavi kapaklı depodur; silecek suyu buradan doldurulur.',p:'hood'},
 {mark:'hood',pt:[533,162],q:'Görevli: “Fren hidroliği deposunu gösterin.”',e:'Sarı kapaklı küçük depodur. Seviye MIN altına düşerse araç servise götürülür.',p:'hood'},
 {mark:'hood',pt:[600,217],q:'Görevli: “Aküyü gösterin.”',e:'Kırmızı kutup başlı siyah kutu aküdür.',p:'hood'},
 {mark:'trunk',pt:[330,325],q:'Görevli: “Stepneyi gösterin.”',e:'Lastik patladığında kriko ve bijon anahtarıyla değiştirilir.',p:'trunk'},
 {mark:'trunk',pt:[473,219],q:'Görevli: “Reflektörü gösterin.”',e:'Kırmızı üçgenler reflektördür; arıza ve kazada aracın önüne ve arkasına konur.',p:'trunk'},
 {mark:'trunk',pt:[493,295],q:'Görevli: “İlk yardım çantasını gösterin.”',e:'Beyaz artı işaretli yeşil çantadır.',p:'trunk'},
 {mark:'trunk',pt:[575,287],q:'Görevli: “Yangın söndürme tüpünü gösterin.”',e:'Kırmızı tüptür; kolay ulaşılır yerde durmalıdır.',p:'trunk'},
 {mark:'trunk',pt:[330,239],q:'Görevli: “Krikoyu gösterin.”',e:'Makas biçimli metal parça krikodur; aracı kaldırmak için kullanılır.',p:'trunk'},
 {mark:'trunk',pt:[535,357],q:'Görevli: “Çekme halatını gösterin.”',e:'Turuncu halat, arızalı aracı çekmek için kullanılır.',p:'trunk'},

 {q:'Fotoğraftaki sarı halkalı parça nedir?',img:'img/p1.jpg',o:['Motor yağ çubuğu','Cam suyu deposu','Fren hidroliği deposu'],e:'Motor soğukken ve düz zeminde çekilir, silinir, tekrar daldırılır; yağ izi MIN ile MAX arasında olmalıdır.',p:'hood'},
 {q:'Fotoğrafta ortadaki siyah kapak hangisidir?',img:'img/p2.jpg',o:['Motor yağı dolum kapağı','Akü kutup başı','Antifriz deposu kapağı'],e:'Motor yağı eksikse bu kapaktan eklenir. Motor çalışırken açılmaz.',p:'hood'},
 {q:'Fotoğraftaki pembe sıvılı depo nedir?',img:'img/p3.jpg',o:['Antifriz (soğutma suyu) deposu','Cam suyu deposu','Fren hidroliği deposu'],e:'Seviye MIN ile MAX arasında olmalı. Motor sıcakken kapağı açılmaz.',p:'hood'},
 {q:'Fotoğraftaki mavi kapaklı depo nedir?',img:'img/p4.jpg',o:['Cam suyu deposu','Antifriz deposu','Motor yağı kapağı'],e:'Silecek suyu buradan doldurulur.',p:'hood'},
 {q:'Fotoğraftaki sarı kapaklı küçük depo nedir?',img:'img/p5.jpg',o:['Fren hidroliği deposu','Motor yağ çubuğu','Cam suyu deposu'],e:'Seviye MIN çizgisinin altına düşerse fren zayıflar; araç servise götürülür.',p:'hood'},
 {q:'Fotoğraftaki kırmızı kutup başlı parça nedir?',img:'img/p6.jpg',o:['Akü','Hava filtresi','Sigorta kutusu'],e:'Aracın elektriğini sağlar. Kutup başları temiz ve sıkı olmalıdır.',p:'hood'},
 {q:'Fotoğraftaki kırmızı üçgenler nedir?',img:'img/t2.jpg',o:['Reflektör','İlk yardım çantası','Çekme halatı'],e:'Arıza veya kazada diğer sürücüleri uyarmak için aracın önüne ve arkasına konur.',p:'trunk'},
 {q:'Fotoğraftaki yeşil çanta nedir?',img:'img/t3.jpg',o:['İlk yardım çantası','Avadanlık çantası','Reflektör kutusu'],e:'İlk yardım çantası araçta bulunması zorunlu malzemelerdendir.',p:'trunk'},
 {q:'Fotoğraftaki kırmızı tüp nedir?',img:'img/t4.jpg',o:['Yangın söndürme tüpü','Lastik tamir spreyi','Yedek yakıt bidonu'],e:'Kolay ulaşılır yerde durmalı; basıncı ve tarihi kontrol edilmelidir.',p:'trunk'},
 {q:'Fotoğraftaki turuncu halat ne işe yarar?',img:'img/t6.jpg',o:['Arızalı aracı çekmek için kullanılır','Bagajı sabitlemek için','Stepneyi bağlamak için'],e:'Çekme halatı, arızalanan aracın başka bir araçla çekilmesinde kullanılır.',p:'trunk'},

 {q:'Motor yağı nereden kontrol edilir ve nereye konur?',o:['Kaputun altındaki motor yağı kapağından; seviye yağ çubuğuyla kontrol edilir','Bagajdaki stepne yuvasından','Yakıt deposu kapağından'],e:'Kaput açılır, sarı kapaklı yağ dolum ağzı ve yağ çubuğu gösterilir. Kontrol motor soğukken ve araç düz zemindeyken yapılır.',p:'hood'},
 {q:'Soğutma suyu (antifriz) nereye konur?',o:['Kaput altındaki şeffaf yedek su deposuna','Silecek suyu deposuna','Motor yağı kapağına'],e:'Seviye MIN-MAX çizgileri arasında olmalı. Motor sıcakken kapak kesinlikle açılmaz.',p:'hood'},
 {q:'Cam silecek suyu deposu hangisidir?',o:['Kaput altında, üzerinde silecek/cam simgesi olan mavi kapaklı depo','Bagajdaki ilk yardım çantası','Yağ çubuğu'],e:'Mavi kapaklı ve cam simgeli depodur; içine kışın antifrizli cam suyu konur.',p:'hood'},
 {q:'Bagajda bulunması zorunlu olan malzemeler hangileri?',o:['Stepne, kriko, reflektör (üçgen), ilk yardım çantası ve yangın söndürücü','Sadece stepne','Şemsiye ve battaniye'],e:'Komisyon bagajı açtırıp bu malzemeleri gösterilmesini ister.',p:'trunk'},
 {q:'Lastik havası nasıl ve ne zaman kontrol edilir?',o:['Lastikler soğukken, manometreyle; önerilen değer kapı içindeki etikette yazar','Uzun yolculuktan hemen sonra sıcakken','Sadece gösterge panelindeki yakıt ibresine bakarak'],e:'Sınavda lastiklerin havasını gözle kontrol etmen istenir; doğru değer araç etiketindedir.',p:'wheel'},
 {q:'El freni ne işe yarar?',o:['Aracı park halinde ve yokuşta sabit tutar','Aracı hızlandırır','Vites değiştirir'],e:'Ayak freni (servis freni) yavaşlatır; el freni aracı park halinde tutar.',p:'dash'},
 {q:'Dörtlü ikaz lambaları ne zaman yakılır?',o:['Arıza, tehlike anında ve uzun geri manevrada','Sollama yaparken','Her park ettiğinde sürekli'],e:'Tehlike ve arıza durumunda, ayrıca sınavda geri geri giderken dörtlüler yakılır.',p:'dash'},
 {q:'Uzun huzmeli far (uzun far) ne zaman kullanılmaz?',o:['Karşıdan araç gelirken ve aydınlatılmış yollarda','Gece ıssız yolda','Işıksız tünelde'],e:'Karşıdan gelen ya da önde giden sürücüyü kamaştırmamak için kısa fara geçilir.',p:'dash'},
 {q:'Dikiz aynaları ne zaman ayarlanır?',o:['Araç hareket etmeden önce, koltuk ayarından sonra','Seyir halindeyken','Sınav bitince'],e:'Sıra: koltuk → aynalar → emniyet kemeri → motor.',p:'mirror'},
 {q:'Yağ basınç ikaz lambası seyir halindeyken yanarsa ne yapılır?',o:['Güvenli yerde durulur, motor durdurulur ve yağ seviyesi kontrol edilir','Hız artırılır','Görmezden gelinip yola devam edilir'],e:'Yağ basıncı düşükken motoru çalıştırmak ağır hasara yol açar.',p:'dash'}
];
let QZ=null;
function startQuiz(){state.mode='quiz';state.qSnap=true;biAc('soru')}
function eskiQuiz(){state.mode='quiz';const bank=QB.slice();for(let i=bank.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[bank[i],bank[j]]=[bank[j],bank[i]]}{const mh=bank.filter(q=>q.mark==='hood'),mt=bank.filter(q=>q.mark==='trunk'),ot=bank.filter(q=>!q.mark);const pick=[mh[0],mt[0],(rnd()<.5?mh[1]:mt[1])||mh[1]||mt[1]].filter(Boolean);QZ={list:pick.concat(ot).slice(0,5),i:0,ans:false}}
 show('quiz');$('hud').classList.add('on');$('hud').classList.add('qz');$('hoca').classList.remove('on');$('meter').classList.remove('on');state.qSnap=true;qRender()}
function qRender(){const q=QZ.list[QZ.i];state.qPart=q.p;state.hoodOpen=q.p==='hood';state.trunkOpen=q.p==='trunk';$('quizIn').style.width=q.mark?'min(780px,94vw)':'';
 if(q.mark){const src=q.mark==='hood'?'img/kaput.jpg':'img/bagaj.jpg';
  $('quizIn').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="tag ${state.play==='egitim'?'ed':'sv'}">ARAÇ BİLGİSİ · ${QZ.i+1}/5</span><span class="tag">Yanlış: ${E.b.length}</span></div><div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap;margin-top:8px"><div id="qpic" style="position:relative;flex:1 1 300px;max-width:470px;border-radius:12px;overflow:hidden;cursor:crosshair;touch-action:manipulation"><img src="${src}" alt="" style="display:block;width:100%" draggable="false"></div><div style="flex:1 1 200px;min-width:0"><h2 style="margin-top:0">${q.q}</h2><div style="opacity:.8;font-size:13px">Fotoğrafta doğru yere parmağınla dokun.</div><div class="qexp" id="qexp"></div><div class="brow" style="margin-top:10px"><button class="btn yl" id="qNext" style="display:none">${QZ.i<4?'Sonraki soru':'Bitir'}</button><button class="btn" id="qMenu">Menü</button></div></div></div>`;
  const pic=$('qpic'),ring=(x,y,c)=>{const d=document.createElement('div');d.style.cssText='position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:4px solid '+c+';box-shadow:0 0 0 2px rgba(0,0,0,.55);pointer-events:none;left:'+x+'%;top:'+y+'%';pic.appendChild(d)};
  pic.onclick=e=>{if(QZ.ans)return;const r=pic.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*851,py=(e.clientY-r.top)/r.height*479;QZ.ans=true;const ok=Math.hypot(px-q.pt[0],py-q.pt[1])<62;
   ring(px/851*100,py/479*100,ok?'#22c55e':'#ff6b6d');if(!ok)ring(q.pt[0]/851*100,q.pt[1]/479*100,'#22c55e');
   $('qexp').innerHTML=(ok?'<b style="color:#22c55e">Doğru.</b> ':'<b style="color:#ff6b6d">Yanlış.</b> Doğru yer yeşil halkayla gösterildi. ')+q.e;if(ok)SFX.step();else{err('b','bilgi',false)}if(!state.run)return;$('qNext').style.display=''};
  $('qNext').onclick=()=>{QZ.i++;QZ.ans=false;if(QZ.i>=5){state.hoodOpen=state.trunkOpen=false;state.mode='play';finish(true)}else qRender()};$('qMenu').onclick=()=>toMenu();speak(q.q);return}
 const opts=q.o.map((t,i)=>({t,i}));for(let i=opts.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[opts[i],opts[j]]=[opts[j],opts[i]]}
 $('quizIn').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="tag ${state.play==='egitim'?'ed':'sv'}">ARAÇ BİLGİSİ · ${QZ.i+1}/5</span><span class="tag">Yanlış: ${E.b.length}</span></div><div style="display:flex;gap:12px;align-items:center">${q.img?`<img src="${q.img}" alt="" style="flex:none;width:clamp(72px,22vh,112px);height:clamp(72px,22vh,112px);object-fit:cover;border-radius:12px;border:1px solid rgba(255,255,255,.25)">`:''}<h2 style="flex:1;margin:0">${q.q}</h2></div><div class="qopts">${opts.map(o=>`<button data-i="${o.i}">${o.t}</button>`).join('')}</div><div class="qexp" id="qexp"></div><div class="brow" style="margin-top:0"><button class="btn yl" id="qNext" style="display:none">${QZ.i<4?'Sonraki soru':'Bitir'}</button><button class="btn" id="qMenu">Menü</button></div>`;
 $('quizIn').querySelector('.qopts').onclick=e=>{const b=e.target.closest('button');if(!b||QZ.ans)return;QZ.ans=true;const ok=b.dataset.i==='0';b.classList.add(ok?'ok':'no');[...$('quizIn').querySelectorAll('.qopts button')].forEach(x=>{if(x.dataset.i==='0')x.classList.add('ok')});
  $('qexp').innerHTML=(ok?'<b style="color:#22c55e">Doğru.</b> ':'<b style="color:#ff6b6d">Yanlış.</b> ')+q.e;if(ok)SFX.step();else{err('b','bilgi',false)}if(!state.run)return;$('qNext').style.display=''};
 $('qNext').onclick=()=>{QZ.i++;QZ.ans=false;if(QZ.i>=5){state.hoodOpen=state.trunkOpen=false;state.mode='play';finish(true)}else qRender()};$('qMenu').onclick=()=>toMenu()}
function quizCam(dt){const c=carObj.car,p=c.position;const t=performance.now()/1000;let off,look;
 switch(state.qPart){case'hood':off=[1.6,2.6,-4.2];look=[0,.7,-1.4];break;case'trunk':off=[1.4,2.4,4.4];look=[0,.6,1.6];break;case'wheel':off=[3.2,1.1,-2.4];look=[.8,.35,-1.3];break;case'mirror':off=[2.2,1.5,-1.6];look=[.95,1.0,-.7];break;default:off=[-.36,1.25,.2];look=[-.36,1.0,-3]}
 const w=(o)=>{const q=local(V,o[0],o[2]);return new THREE.Vector3(q[0]+SX,p.y+o[1],q[1]+SZ)};const tp=w(off);tp.x+=Math.sin(t*.4)*.12;
 const k=state.qSnap?1:1-Math.exp(-dt*3);state.qSnap=false;camT.lerp(tp,k);cam.position.copy(camT);camL.lerp(w(look),k);cam.lookAt(camL)}

/* =================== MENÜ / UI =================== */
let menuVeh='car';
function buildCards(){const list=LV.filter(l=>VGRP(l.veh)===menuVeh);const st=k=>+LS.get('pu3_'+k,0);const S=n=>'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>';
 const fk=menuVeh==='agir'?['agir_truck','agir_bus','agir_tir']:[menuVeh];$('cards').innerHTML=fk.map(k=>`<button class="card full" data-full="${k}"><span class="ic" style="background:#ffffff22">${ICON.tam}</span><span class="t">Tam sınav${k.startsWith('agir_')?' · '+VNAME[k.slice(5)]:''}</span><span class="d">${FULL[k].length} parkur art arda, tek değerlendirme formu.</span><span class="st">${S(st('full_'+k))}</span></button>`).join('')+
  list.map(l=>`<button class="card" data-id="${l.id}"><span class="no">${BAYS[l.id].n}</span><span class="ic">${ICON[l.icon]}</span><span class="t">${l.name}</span><span class="d">${menuVeh==='agir'?'<b style="color:#4ade80">'+VNAME[l.veh]+'</b> · ':''}${l.d}</span><span class="st">${S(st(l.id))}${+LS.get('pu3t_'+l.id,0)?' <small style="color:#9aa4b2;font-size:11px">⏱ '+fmtT(+LS.get('pu3t_'+l.id,0))+'</small>':''}</span></button>`).join('');
 const dt=DAILY();if(dt&&menuVeh==='car'){const dn=LS.get('pu3daily','')===dt.day;$('cards').insertAdjacentHTML('afterbegin',`<button class="card full" data-id="${dt.id}" style="border:1px solid #ffc21a66"><span class="ic" style="background:#ffc21a22;font-size:22px;display:grid;place-items:center">${dn?'✅':'🏅'}</span><span class="t">Günün görevi</span><span class="d">${dn?'Bugünkü görevi tamamladın, yarın yenisi gelecek.':dt.name+' parkurunu <b>sınav modunda hatasız</b> geç.'}</span><span class="st"></span></button>`)}}
function toMenu(){sahaKapat();if(DEMO&&DEMO.tekrar)tekrarKapat();biKapat();const sonuc=state.mode==='result';havaSil();if(DEMO)DEMO=null,document.body.classList.remove('izle'),$('izBar').classList.remove('on');if(sonuc)setTimeout(AD.menuDon,0);state.hoodOpen=state.trunkOpen=false;state.run=false;state.mode='menu';state.full=null;state.lvl=null;E=null;show('menu');buildCards();vehVis('car');state.veh='car';state.lvl=null;setShift('paralel');V=makeV(41.5,15.25,-PI/2);syncVeh(0);ghost.visible=false;refM.visible=false;ribbon.visible=false;$('mir').classList.remove('on')}
$('cards').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;auInit();if(c.dataset.full){state.full={list:FULL[c.dataset.full],i:0,key:c.dataset.full};E=null;openBrief(state.full.list[0])}else{state.full=null;openBrief(c.dataset.id)}});
function seg(id,val,cb){const el=$(id);[...el.children].forEach(b=>b.classList.toggle('on',b.dataset.v===val));el.onclick=e=>{const v=e.target.dataset.v;if(!v)return;[...el.children].forEach(b=>b.classList.toggle('on',b===e.target));cb(v)}}
seg('vehSeg','car',v=>{menuVeh=v;buildCards()});
function homeFill(){try{const cs=LV.filter(l=>VGRP(l.veh)==='car'),dn=cs.filter(l=>+LS.get('pu3_'+l.id,0)>0).length;$('htE').textContent=dn+' / '+cs.length+' parkur';const b=BODIES.find(b=>b[0]===SET.body);$('htG').textContent=b?b[1]:'Araç seç';const h=hazOzet('car');$('htH').textContent='Hazır mıyım?'+(h.den?' %'+h.top:'')}catch(e){}}
function menuHome(h){$('menu').classList.toggle('home',h);if(h)homeFill()}
$('home').addEventListener('click',e=>{const t=e.target.closest('[data-h]');if(!t)return;auInit();const h=t.dataset.h;if(h==='rsz'){AD.odul();return}
 if(h==='egitim'||h==='sinav'){$('modeSeg').querySelector('[data-v="'+h+'"]').click();$('mTitle').textContent=h==='egitim'?'EĞİTİM':'SINAV';menuHome(false);buildCards()}
 else if(h==='bilgi'){biAc('ogren')}else if(h==='gar')$('garBtn').click();else if(h==='nas')nasilAc();else if(h==='serbest'){serSec()}else if(h==='haz')hazAc();else if(h==='set')$('setBtn').click()});
$('mBack').onclick=()=>menuHome(true);$('shS').onclick=e=>{const b=e.target.closest('button');if(!b||b.id==='shX')return;auInit();$('shS').classList.remove('on');$('shQ').blur();if(b.dataset.s!==undefined){SECSEH=b.dataset.s;$('hvS').classList.add('on')}};$('hvS').onclick=e=>{const b=e.target.closest('button');if(!b)return;auInit();$('hvS').classList.remove('on');if(b.dataset.v){const q=b.dataset.v;$('hvY').classList.add('on');setTimeout(()=>{if(SECSEH)sahaBas(SECSEH,+q[0],+q[1]);else serbestBas(+q[0],+q[1]);state.run=false;isit(()=>{$('hvY').classList.remove('on');if(state.mode==='play'){state.run=true;last=performance.now()}})},60)}};setTimeout(homeFill,0);
seg('modeSeg','egitim',v=>{state.play=v;$('mnote').textContent=v==='egitim'?'Eğitim modunda hoca her adımı söyler, yardım çizgileri açıktır.':'Sınav modunda hoca susar; komisyon gibi değerlendirilirsin.'});
$('setBtn').onclick=()=>show('set');$('setClose').onclick=()=>{show(state.mode==='menu'?'menu':'menu');if(state.mode!=='menu')toMenu()};
seg('sCtl',SET.ctl,v=>{SET.ctl=v;LS.set('pu3ctl',v);setCtl()});seg('sCam',SET.cam,v=>{SET.cam=v;state.camMode=v;LS.set('pu3cam',v)});
[['sSfxV','pu3sfxv','45'],['sVoxV','pu3voxv','100']].forEach(([id,k,d])=>{const el=$(id);if(!el)return;el.value=LS.get(k,d);const lab=$(id+'L');const upd=()=>{if(lab)lab.textContent=el.value+'%'};upd();el.addEventListener('input',()=>{LS.set(k,el.value);upd();applyVol()});el.addEventListener('change',()=>{if(id==='sSfxV')play('horn',.5);else speak('Hoca sesi açık')})});
seg('sTod',TOD,v=>{LS.set('pu3tod3',v);toast('Yeni ışık için oyun yeniden yükleniyor…','i');setTimeout(()=>location.reload(),700)});seg('sGfx',SET.gfxs,v=>{SET.gfxs=v;LS.set('pu3gfxs',v);PRK=1;PERF.t=0;PERF.ema=1/60;if(v==='o'){SET.gfx=OTO0;otoYaz();toast('Telefonuna göre '+GSAD[OTO0]+' kalite seçildi','i')}else SET.gfx=v;grafikUygula()});seg('sSnd',SET.snd,v=>{SET.snd=v;AU.on=v==='1';LS.set('pu3snd',v);if(AU.master)AU.master.gain.value=AU.on?.5:0});if(window.DENEME&&$('sSes'))seg('sSes',String(SESN),v=>{LS.set('pu3ses',v);location.reload()});seg('sSens',SET.sens,v=>{SET.sens=v;LS.set('pu3sens',v)});seg('sGuide',SET.guide,v=>{SET.guide=v;LS.set('pu3guide',v)});seg('sVoice',SET.voice,v=>{SET.voice=v;LS.set('pu3voice',v);if(v==='1')speak('Hoca sesi açık')});
function setCtl(){const w=SET.ctl==='wheel';$('wheel').classList.toggle('on',w);$('bL').style.display=w?'none':'';$('bR').style.display=w?'none':''}

/* =================== INSTAGRAM + REKLAM =================== */
const IG='https://www.instagram.com/lidersurucukursu56/';
function openIG(){const C=window.Capacitor,Br=C&&C.Plugins&&C.Plugins.Browser;try{LS.set('pu3ig','1')}catch(e){}if(Br)Br.open({url:IG}).catch(()=>window.open(IG,'_blank'));else window.open(IG,'_blank')}
const AD=(()=>{const C=window.Capacitor,AM=C&&C.Plugins&&C.Plugins.AdMob;const plat=C&&C.getPlatform?C.getPlatform():'web';
 const IDS={ios:{banner:'ca-app-pub-9944945984155251/1458290890',inter:'ca-app-pub-9944945984155251/7037920638',odul:'ca-app-pub-9944945984155251/5933297882'},android:{banner:'ca-app-pub-9944945984155251/4411757298',inter:'ca-app-pub-9944945984155251/1785593953',odul:'ca-app-pub-9944945984155251/1653152425'}}[plat];
 let ok=false,ready=false,done=0,last=0,bOn=false;const t0=Date.now();
 async function init(){if(!AM&&window.DENEME)sync();if(!AM||!IDS)return;try{try{AM.addListener&&AM.addListener('bannerAdSizeChanged',z=>{const h=z&&+z.height;if(h>20&&h<140)document.documentElement.style.setProperty('--adh',Math.ceil(h)+'px')})}catch(e){}const st=AM.trackingAuthorizationStatus&&await AM.trackingAuthorizationStatus();if(st&&st.status==='notDetermined'&&AM.requestTrackingAuthorization)await AM.requestTrackingAuthorization();await AM.initialize({maxAdContentRating:'General'});try{if(AM.requestConsentInfo){const ci=await AM.requestConsentInfo();if(ci&&ci.isConsentFormAvailable&&ci.status==='REQUIRED'&&AM.showConsentForm)await AM.showConsentForm()}}catch(e){}ok=true;prep();oPrep();sync()}catch(e){}}
 function prep(){if(ok)AM.prepareInterstitial({adId:IDS.inter}).then(()=>ready=true).catch(()=>{})}
 let bWant=false,bShown=false,bBusy=false,bGiz=false;const ORT=['ilk','shS','hvS','hvY','srt'],ortu=()=>!$('load').classList.contains('off')||ORT.some(i=>{const e=$(i);return e&&e.classList.contains('on')});setTimeout(()=>{try{const m=new MutationObserver(()=>sync());for(const i of ORT.concat('load'))$(i)&&m.observe($(i),{attributes:true,attributeFilter:['class']})}catch(e){}},0);function gizle(){const g=ortu();if(!bShown||bBusy||g===bGiz)return;bGiz=g;document.body.classList.toggle('adb',!g);try{const p=g?AM.hideBanner():AM.resumeBanner();p&&p.catch&&p.catch(()=>{})}catch(e){}}
 if(AM)document.documentElement.style.setProperty('--sab',plat==='ios'?(Math.max(screen.width,screen.height)>=812&&Math.min(screen.width,screen.height)<700?'21px':'0px'):'16px');
 function banner(on){bWant=!!on;if(!AM&&window.DENEME)document.body.classList.toggle('adb',bWant);syncB()}
 function syncB(){if(!ok||bBusy)return;if(bWant&&bShown)gizle();if(bWant&&!bShown&&ortu())return;
  if(bWant&&!bShown){bBusy=true;AM.showBanner({adId:IDS.banner,adSize:'ADAPTIVE_BANNER',position:'BOTTOM_CENTER',margin:0}).then(()=>{bShown=true;bGiz=false;document.body.classList.add('adb')}).catch(()=>{}).then(()=>{bBusy=false;if(bWant!==bShown||bShown&&ortu()!==bGiz)syncB()})}
  else if(!bWant&&bShown){bBusy=true;document.body.classList.remove('adb');AM.removeBanner().catch(()=>{}).then(()=>{bShown=false;bGiz=false;bBusy=false;if(bWant!==bShown)syncB()})}}
 function sync(){banner((state.mode==='menu'||state.mode==='garage')&&($('menu').classList.contains('on')||$('gar').classList.contains('on'))&&!(kalan()>0))}
 // parkur bitince: her 3 parkurda bir, en az 2 dk arayla, ilk 3 dk hiç
 let bekle=false;function levelDone(){done++;if(done%3===0)bekle=true}
 // sonuç ekranından menüye dönünce, menü açıkken; parkurda, brifingde ve sonuçta asla
 function menuDon(){const now=Date.now();if(!bekle||!ok||!ready||state.mode!=='menu'||now-t0<240000||now-last<180000||kalan()>0)return;bekle=false;last=now;ready=false;AM.showInterstitial().catch(()=>{}).then(()=>setTimeout(prep,1500))}
 // ödüllü reklam: 1 saat tam ekran reklam çıkmaz ve banner da gizlenir
 let oH=false,oM=false;const kalan=()=>Math.max(0,Math.min(3600000,+LS.get('pu3rsz',0)-Date.now()));
 function oPrep(){if(!ok||!IDS.odul||oH||oM)return;oM=true;AM.prepareRewardVideoAd({adId:IDS.odul}).then(()=>{oH=true}).catch(()=>setTimeout(oPrep,45000)).then(()=>{oM=false;oYaz()})}
 function oYaz(){const b=$('rsz');if(!b)return;const k=kalan();b.classList.toggle('on',k>0);b.style.display=k>0||oH||(!AM&&window.DENEME)?'':'none';b.querySelector('span').textContent=k>0?'Kesintisiz: '+Math.ceil(k/60000)+' dk':'1 saat kesintisiz oyna'}
 function oVer(){LS.set('pu3rsz',Date.now()+3600000);bekle=false;oYaz();sync();toast('1 saat boyunca reklam çıkmayacak','g')}
 function odul(){if(kalan()>0){toast('Kalan süre: '+Math.ceil(kalan()/60000)+' dakika','i');return}if(!AM){if(window.DENEME)oVer();return}if(!oH)return;oH=false;let kz=false,bt=false;const dn=[];
  const son=()=>{if(bt)return;bt=true;clearTimeout(em);dn.forEach(h=>{try{h.remove()}catch(e){}});last=Date.now();if(kz)oVer();else toast('Reklam tamamlanmadı','y');oYaz();setTimeout(oPrep,1500)};const em=setTimeout(son,240000);
  const dn1=(n,f)=>Promise.resolve(AM.addListener(n,f)).then(h=>{if(bt)h.remove();else dn.push(h)}).catch(()=>{});dn1('onRewardedVideoAdReward',()=>{kz=true});dn1('onRewardedVideoAdDismissed',()=>setTimeout(son,250));dn1('onRewardedVideoAdFailedToShow',son);
  AM.showRewardVideoAd().then(()=>{kz=true}).catch(son)}
 setInterval(()=>{oYaz();if(ok||window.DENEME)sync()},15000);setTimeout(oYaz,0);
 return {init,sync,levelDone,menuDon,odul}})();
/* =================== GİRİŞLER =================== */
$('garBtn').onclick=()=>openGarage();if($('igBtn'))$('igBtn').onclick=openIG;
$('garBody').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;SET.body=b.dataset.b;LS.set('pu3body',SET.body);rebuildCar();renderGar()};
$('garCol').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;SET.color=b.dataset.c;LS.set('pu3color',SET.color);rebuildCar();renderGar()};
$('garOk').onclick=()=>{toMenu()};
const ORB={yaw:0,pitch:0,zoom:1,last:0,pts:new Map(),pd:0};
{const cv=$('gl');cv.style.touchAction='none';
 cv.addEventListener('pointerdown',e=>{if(state.mode!=='play'&&state.mode!=='garage')return;ORB.pts.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);ORB.last=performance.now();
  const now=performance.now();if(ORB.pts.size===1){if(now-(ORB.tap||0)<300){ORB.yaw=0;ORB.pitch=0;ORB.zoom=1;toast('Kamera sıfırlandı','i')}ORB.tap=now}
  if(ORB.pts.size===2){const p=[...ORB.pts.values()];ORB.pd=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])}});
 cv.addEventListener('pointermove',e=>{if(!ORB.pts.has(e.pointerId))return;const o=ORB.pts.get(e.pointerId);const dx=e.clientX-o[0],dy=e.clientY-o[1];ORB.pts.set(e.pointerId,[e.clientX,e.clientY]);ORB.last=performance.now();
  if(ORB.pts.size===1){ORB.yaw-=dx*(state.camMode==='drv'?.006:.009);const dc=state.camMode==='drv'&&state.veh==='car';if(state.camMode==='drv')ORB.yaw=dc?clamp(ORB.yaw,-.22,.22):clamp(ORB.yaw,-2.6,2.6);ORB.pitch=dc?clamp(ORB.pitch+dy*.006,-.06,.16):clamp(ORB.pitch+dy*.006,-.35,1.1)}else if(ORB.pts.size===2){const p=[...ORB.pts.values()];const d=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(ORB.pd)ORB.zoom=clamp(ORB.zoom*ORB.pd/d,.55,2.2);ORB.pd=d}});
 const up=e=>{ORB.pts.delete(e.pointerId);ORB.pd=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{if(state.mode!=='play'&&state.mode!=='garage')return;e.preventDefault();ORB.zoom=clamp(ORB.zoom*(e.deltaY>0?1.1:.9),.55,2.2);ORB.last=performance.now()},{passive:false})}
document.addEventListener('pointerdown',()=>{try{if(AU.ctx&&AU.ctx.state!=='running')AU.ctx.resume()}catch(_){}},true);
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.card,.seg button,.ib,.sb,.qopts button,.gsel button');if(!b)return;auInit();SFX2.tap()},true);
function hold(id,key){const el=$(id);const on=e=>{e.preventDefault();auInit();IN[key]=1;el.classList.add('on');try{el.setPointerCapture(e.pointerId)}catch(_){}};const off=()=>{IN[key]=0;el.classList.remove('on')};
 el.addEventListener('pointerdown',on);for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,off);el.addEventListener('contextmenu',e=>e.preventDefault())}
hold('pGas','gas');hold('pBrk','brk');hold('bL','l');hold('bR','r');
var wPrev=null;const wEl=$('wheel');const wAng=e=>{const r=wEl.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/PI};
wEl.addEventListener('pointerdown',e=>{e.preventDefault();auInit();IN.spring=1;wEl.setPointerCapture(e.pointerId);wPrev=wAng(e)});
wEl.addEventListener('pointermove',e=>{if(wPrev===null)return;const a=wAng(e);let d=a-wPrev;if(d>180)d-=360;if(d<-180)d+=360;wPrev=a;const S=spec();d*=SET.sens==='d'?.6:SET.sens==='y'?1.5:1;IN.wheel=clamp(IN.wheel+d,-S.WH,S.WH)});
for(const ev of ['pointerup','pointercancel'])wEl.addEventListener(ev,()=>{wPrev=null});
$('sval').addEventListener('click',()=>{IN.wheel=0;if(V)V.st=0});
$('gsel').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||!b.dataset.g)return;e.preventDefault();setGear(b.dataset.g)});
$('sgL').onclick=()=>setSig(-1);$('sgR').onclick=()=>setSig(1);$('hzd').onclick=()=>setHz(!V.hz);$('hbB').onclick=()=>{if(state.run)setHb(!V.hb)};$('mrB').onclick=()=>mirror();$('hornB').onclick=()=>{auInit();SFX.horn()};
$('camBtn').onclick=()=>{const o=['chase','drone','drv'];state.camMode=o[(o.indexOf(state.camMode)+1)%3];camInit=false;ORB.yaw=0;ORB.pitch=0;toast({chase:'Arkadan kamera',drone:'Drone kamera',drv:'Sürücü koltuğu'}[state.camMode],'i')};
$('pauseBtn').onclick=()=>{if(state.mode!=='play'&&state.mode!=='quiz')return;const was=state.run;state.run=false;
 $('resIn').classList.remove('altli');$('resIn').innerHTML=`<div><h2>Duraklatıldı</h2><p>${state.lvl.name}</p><div class="brow" style="flex-direction:column;align-items:stretch"><button class="btn yl" id="pC">Devam et</button><button class="btn" id="pR">Baştan başlat</button><button class="btn" id="pM">Menü</button></div></div><div><h3>Ses</h3><label style="font-size:14px">Araç ve ortam sesi <b class="vl" id="pSfxL"></b></label><input type="range" class="vol" id="pSfx" min="0" max="100" step="5"><label style="font-size:14px">Hoca sesi <b class="vl" id="pVoxL"></b></label><input type="range" class="vol" id="pVox" min="0" max="100" step="5"></div><div class="kisa"><h3>Kısayollar</h3><p style="font-size:14px">↑ gaz · ↓ / Boşluk fren · ← → direksiyon · D / R / N vites · Q / E sinyal · H el freni · Z dörtlü · M ayna · C kamera</p></div>`;
 show('res');[['pSfx','pu3sfxv','45','sSfxV'],['pVox','pu3voxv','100','sVoxV']].forEach(([id,k,d,sid])=>{const el=$(id),lab=$(id+'L');el.value=LS.get(k,d);const upd=()=>{lab.textContent=el.value+'%'};upd();el.oninput=()=>{LS.set(k,el.value);upd();applyVol();const se=$(sid);if(se){se.value=el.value;const sl=$(sid+'L');if(sl)sl.textContent=el.value+'%'}};el.onchange=()=>{if(id==='pSfx')play('horn',.5);else speak('Hoca sesi açık')}});$('pC').onclick=()=>{state.run=was;show(state.mode==='quiz'?'quiz':'hud');if(state.mode==='quiz')$('hud').classList.add('on');last=performance.now()};$('pR').onclick=()=>{const g=HAVA.on&&HAVA.g?1:0,y=HAVA.on&&HAVA.y?1:0;if(SAHA)sahaBas(SAHA.id,g,y);else if(state.lvl.id==='serbest')serbestBas(g,y);else openBrief(state.lvl.id)};$('pM').onclick=()=>toMenu()};
$('rotok').onclick=()=>{rotDismissed=true;$('rot').classList.remove('on')};
const KM={ArrowUp:'gas',KeyW:'gas',ArrowDown:'brk',KeyS:'brk',Space:'brk',ArrowLeft:'l',KeyA:'l',ArrowRight:'r'};
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.code;if(KM[k]){IN[KM[k]]=1;e.preventDefault()}
 if(k==='ArrowLeft'||k==='KeyA'||k==='ArrowRight'||k==='KeyF'){}
 if(k==='KeyR')setGear('R');if(k==='KeyD'&&!KM[k])setGear('D');if(k==='KeyN')setGear('N');if(k==='KeyQ')setSig(-1);if(k==='KeyE')setSig(1);if(k==='KeyH'&&state.run)setHb(!V.hb);if(k==='KeyZ'&&V)setHz(!V.hz);if(k==='KeyM')mirror();if(k==='KeyC')$('camBtn').click()});
addEventListener('keyup',e=>{const k=e.code;if(KM[k])IN[KM[k]]=0});
addEventListener('blur',()=>{IN.gas=IN.brk=IN.l=IN.r=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state.run&&state.mode==='play'&&!DEMO)$('pauseBtn').click()});
// klavyede direksiyon tuşları simit modunda da çalışsın
function kbSteer(dt){if(SET.ctl==='wheel'&&(IN.l||IN.r)){const S=spec();IN.wheel=clamp(IN.wheel+((IN.r?1:0)-(IN.l?1:0))*dt*360,-S.WH,S.WH)}}

/* =================== HUD =================== */
function hudTick(){if(!V)return;$('hSpd').innerHTML=(kmh()|0)+'<small>km/sa</small>';$('hTime').textContent=fmtT(state.t);
 const S=spec();const st=V.st;$('sval').textContent=st>.92?'TAM SAĞ':st<-.92?'TAM SOL':Math.abs(st)<.06?'Düz':(st>0?'Sağ ':'Sol ')+(Math.abs(st)*100|0)+'%';
 $('wrot').setAttribute('transform','rotate('+(st*S.WH)+' 50 50)');
 const L=state.lvl;const mt=$('meter');if(L&&L.meter&&state.run){let h='';try{h=L.meter(L)}catch(e){}mt.classList.toggle('on',!!h);mt.innerHTML=h}else mt.classList.remove('on')}
const ENGP={fh:{r:.86,lp:2400,g:1.1,ru:.03},ng:{r:.78,lp:2000,g:1.15,ru:.04},kr:{r:.97,lp:3100,g:1,ru:.015},ls:{r:1.16,lp:3900,g:.85,ru:0},r2:{r:.8,lp:2100,g:1.15,ru:.035},mini:{r:1.18,lp:4200,g:.8,ru:0},h:{r:1.04,lp:3400,g:.9,ru:0},u:{r:.9,lp:2600,g:1.05,ru:.015},p:{r:.96,lp:2900,g:1,ru:.02},s:{r:1,lp:3100,g:.95,ru:0}};
let sqT=0;function audioTick(){if(!AU.eng||!AU.ctx)return;if(state.run&&V&&IN.brk&&Math.abs(V.v)>4.2&&performance.now()-sqT>1500){sqT=performance.now();const k=Math.min(1,(Math.abs(V.v)-4.2)/6);if(!ses('fren',.18+k*.3,.92+Math.random()*.16))noise(.35+k*.45,.06+k*.06,2200+Math.random()*900,'bandpass',8,0,1600+Math.random()*500)}const on=state.run&&state.mode==='play';const sp=Math.abs(V?V.v:0);const base=state.veh==='moto'?55:38;const f=base+sp*(state.veh==='moto'?9:6)+(IN.gas?18:0);const yeni=motorTick(on,sp);
 AU.eng.o.frequency.setTargetAtTime(f,AU.ctx.currentTime,.1);AU.eng.o2.frequency.setTargetAtTime(f*.5,AU.ctx.currentTime,.1);AU.eng.gn.gain.setTargetAtTime(on&&!yeni?(AU.idle?0:(IN.gas?.11:.06)):0,AU.ctx.currentTime,.15);
 const hvS=!!(HV[state.veh]&&AU.hvIdle);if(AU.hvIdle){AU.hvIdle.s.playbackRate.setTargetAtTime(Math.min(1.8,.9+sp*.05+(IN.gas?.15:0)),AU.ctx.currentTime,.15);AU.hvIdle.g.gain.setTargetAtTime(on&&hvS?(IN.gas?.95:.7):0,AU.ctx.currentTime,.2)}
 if(AU.idle){const moto=state.veh==='moto',hvv=!!HV[state.veh];const E=moto||hvv?{r:1,lp:3200,g:1,ru:0}:(ENGP[SET.body]||ENGP.r2);const r=(moto?1.25:hvv?.7:.95*E.r)+sp*(moto?.09:.06)*(E.r>1?1.1:1)+(IN.gas?.18:0);const t=AU.ctx.currentTime;AU.idle.s.playbackRate.setTargetAtTime(Math.min(2.4,r),t,.12);AU.idle.f.frequency.setTargetAtTime(E.lp+(IN.gas?900:0)+sp*60,t,.15);AU.idle.g.gain.setTargetAtTime(on&&!hvS&&!yeni?(IN.gas?.75:.5)*E.g:0,t,.2);if(E.ru&&on&&!hvS&&!yeni)AU.eng.gn.gain.setTargetAtTime(E.ru*(IN.gas?1.6:1),t,.15)}
 if(on&&V.gear==='R'&&V.v<-.05&&state.veh!=='moto'){const t=performance.now();if(!audioTick.rb||t-audioTick.rb>650){audioTick.rb=t;if(!(HV[state.veh]&&play('hv_beep',.5)))ses('geri',.3)||beep(1150,.12,'sine',.08)}}}

/* =================== DÖNGÜ =================== */
let last=performance.now();
const PERF={ema:1/60,t:0},GSAD={l:'düşük',m:'orta',h:'yüksek'};
// otomatikte kasma sürerse önce çözünürlük, sonra seviye düşer ve sonraki açılış için saklanır; elle seçilen seviye değişmez, yalnız çözünürlük düşer
function perfTick(rdt){if(state.mode!=='play'||document.hidden||rdt<=0||rdt>.5)return;PERF.ema+=(rdt-PERF.ema)*.05;PERF.t+=rdt;if(PERF.t<2.5||PERF.ema<1/38)return;const oto=SET.gfxs==='o',cok=PERF.ema>1/20;PERF.t=0;PERF.ema=1/60;
 if(oto&&SET.gfx!=='l'&&(cok||PRK<=.7)){SET.gfx=SET.gfx==='h'?'m':'l';PRK=1;grafikUygula();otoYaz();toast('Akıcı oynaman için grafik '+GSAD[SET.gfx]+' yapıldı','i');return}
 const alt=SET.gfx==='l'?.6:.7;if(PRK<=alt)return;PRK=PRK>.85?.85:PRK>.7?.7:.6;resize();if(oto)otoYaz()}
function loop(now){requestAnimationFrame(loop);if(now-last<10&&now>=last)return;/* 120 Hz ekranda 60 kare: ısınma ve pil */if(state.run&&V&&state.mode==='play'&&!DEMO){const tr=state.trail||(state.trail=[]);const l=tr[tr.length-1];if(!l||Math.hypot(l[0]-V.x,l[1]-V.z)>.25)tr.push([V.x,V.z,V.gear==='R'?1:0]);kfKaydet()}perfTick((now-last)/1000);let dt=Math.min(.05,(now-last)/1000);last=now;
 if(DEMO&&V&&state.mode==='play'){demoTick(dt)}else if(state.run&&state.mode==='play'&&V){kbSteer(dt);const n=2;for(let i=0;i<n&&state.run;i++){state.t+=dt/n;levelTick(dt/n)}}
 else if(state.mode==='quiz'&&state.run)state.t+=dt;
 bayGor();parlat();if(!SAHM()&&SAHA&&state.mode!=='menu')sahaKapat();syncVeh(dt);updGuideVis();offTick(dt);camUpdate(dt);hudTick();audioTick();havaTick(dt);sahaTick(dt);huzTick();
 const tgt=state.mode==='garage'?new THREE.Vector3(GPOS[0],0,GPOS[2]):V&&state.mode!=='menu'?new THREE.Vector3(V.x+SX,0,V.z+SZ):new THREE.Vector3(146,0,56);
 {const LZ=SUNV.clone().normalize(),LX=new THREE.Vector3(0,1,0).cross(LZ).normalize(),LY=LZ.clone().cross(LX);const ext=state.mode==='menu'?340:52,tx=ext/sun.shadow.mapSize.x;
  const a=Math.round(tgt.dot(LX)/tx)*tx,b=Math.round(tgt.dot(LY)/tx)*tx,c=tgt.dot(LZ);tgt.copy(LX).multiplyScalar(a).addScaledVector(LY,b).addScaledVector(LZ,c)}
 sun.target.position.copy(tgt);sun.position.copy(tgt).add(SUNV.clone().normalize().multiplyScalar(80));
 if(state.mode==='menu'){sun.shadow.camera.left=sun.shadow.camera.bottom=-170;sun.shadow.camera.right=sun.shadow.camera.top=170;sun.shadow.normalBias=.35;sun.shadow.bias=-.0015}else{sun.shadow.camera.left=sun.shadow.camera.bottom=-26;sun.shadow.camera.right=sun.shadow.camera.top=26;sun.shadow.normalBias=.03;sun.shadow.bias=-.0004}sun.shadow.camera.updateProjectionMatrix();
 if(SKYM)SKYM.position.copy(cam.position);if(COMP&&!window.PU.noComp)COMP.render();else R.render(scene,cam);aynaCiz();renderMirror()}

/* =================== 1.1 · BÜYÜK ŞEHİR + SERBEST SÜRÜŞ =================== */
const SX_=[60,180,300,420],SZ_=[-50,-160,-270,-380,-490];
const ISIK={bulb:{},d:[]};
function sehir2(){BLVL='yol';BUILD=new THREE.Group();world.add(BUILD);const G2=BUILD;
 const rm=buildSehir.rm,road=buildSehir.road,W=MAT.wht;
 const Y=[[56,-504,64,-284],[176,-504,184,-284],[296,-504,304,-36],[416,-504,424,-36],[26,-384,454,-376],[26,-494,454,-486]];for(const z of [-50,-160,-270])Y.push([274,z-4,454,z+4]);
 const ek=[];for(const x of SX_)for(const z of SZ_)if(!(x<200&&z>-280))ek.push([x-7.5,z-7.5,x+7.5,z+7.5]);
 for(const r of Y.concat(ek)){YOL_AREA.push(r);road(r[0],r[1],r[2],r[3],r[2]-r[0]===15?.016:.012)}
 const NS=[],EW=[];const zs=[-42,...SZ_,-498];for(const x of SX_)for(let i=0;i<SZ_.length-1;i++){const b=SZ_[i]-7.5,a=SZ_[i+1]+7.5;if(x<200&&i<2)continue;NS.push([x,a,b])}
 const xs=SX_;for(const z of SZ_){for(let i=0;i<xs.length-1;i++){if(z>-280&&i===0)continue;let a=xs[i]+7.5,b=xs[i+1]-7.5;if(z>-280&&i===1)a=270;EW.push([z,a,b])}EW.push([z,427.5,452]);if(z<-280)EW.push([z,28,52.5])}
 for(const [x,a,b] of NS){paint(x,a,x,b,W,null,false,.12,1);for(const s of [-1,1]){paint(x+s*3.85,a,x+s*3.85,b,W,null,false,.1);box(2.2,.15,b-a,MAT.conc,x+s*5.1,.075,(a+b)/2)}}
 for(const [z,a,b] of EW){paint(a,z,b,z,W,null,false,.12,1);for(const s of [-1,1]){paint(a,z+s*3.85,b,z+s*3.85,W,null,false,.1);box(b-a,.15,2.2,MAT.conc,(a+b)/2,.075,z+s*5.1)}}
 // yaya geçitleri + dur çizgileri
 for(const [x,a,b] of NS){for(const [z,d] of [[a+2.2,1],[b-2.2,-1]]){for(let q=-3.4;q<=3.4;q+=1)paint(x+q,z-1.2,x+q,z+1.2,W,null,false,.5);paint(x+(d>0?-3.7:.2),z+d*2.4,x+(d>0?-.2:3.7),z+d*2.4,W,null,false,.35)}}
 for(const [z,a,b] of EW){if(b-a<30)continue;for(const [x,d] of [[a+2.2,1],[b-2.2,-1]]){for(let q=-3.4;q<=3.4;q+=1)paint(x-1.2,z+q,x+1.2,z+q,W,null,false,.5);paint(x+d*2.4,z+(d>0?.2:-3.7),x+d*2.4,z+(d>0?3.7:-.2),W,null,false,.35)}}
 // binalar: her adanın dört kenarı
 let k=0;const hs=i=>[15.5,20,15.5,31,20,15.5,15.5,40][i%8];const bina=(x,z,w,d)=>{const i=k++;const h=hs(i*5+3);binaKutu(x,z,w,h,d,h===20||h===40?1:(i%2?2:0),i%4!==3)};
 const ag=[];const adalar=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(!(i===0&&j<2))adalar.push([SX_[i],SX_[i+1],SZ_[j+1],SZ_[j]]);
 for(const [x0,x1,z0,z1] of adalar){for(const x of [x0+22,x0+42,x0+62,x0+82,x0+99]){if(x>x1-14)continue;if((k%7)!==5){bina(x,z1-14,15.5,12);if(x0===180&&z1>-280&&z1<-60&&false)k++}else k++;if((k%6)!==4)bina(x,z0+14,15.5,12);else k++}
  for(let z=z0+34;z<z1-30;z+=21){bina(x0+14,z,12,15.5);bina(x1-14,z+3,12,15.5)}
  // ada içi park: çim ve ağaç
  for(let q=0;q<9;q++)ag.push([x0+34+rnd()*(x1-x0-68),z0+36+rnd()*(z1-z0-72),.85+rnd()*.4,q%3])}
 for(let x=440;x<450;x+=20)for(const z of SZ_)if(z>-480)bina(438,z-22,12,15.5);
 // dış sıra
 for(let x=82;x<410;x+=24)if(![180,300].some(q=>Math.abs(q-x)<16))bina(x,-505,16,12);for(let z=-470;z<-60;z+=26)if(!SZ_.some(q=>Math.abs(q-z)<18))bina(434.5,z,12,16);for(let z=-470;z<-290;z+=24)if(!SZ_.some(q=>Math.abs(q-z)<18))bina(45.5,z,12,16);
 for(const [x,a,b] of NS)for(let z=a+12;z<b-10;z+=19){ag.push([x-5.3,z,.72,2],[x+5.3,z+9,.8,1])}for(const [z,a,b] of EW)if(b-a>40)for(let x=a+12;x<b-10;x+=19)ag.push([x,z-5.3,.8,1],[x+9,z+5.3,.72,2]);
 agacEk(ag,G2);tak(300,-105,true,0);tak(420,-215,true,1);tak(240,-380,false,0);tak(120,-490,false,1);
 // park etmiş araçlar (kaldırım dibi)
 OTOP.forEach(p=>{const c=decorCar();c.position.set(p[0],0,p[1]);c.rotation.y=p[2];G2.add(c);OBST.push({cx:p[0],cz:p[1],hx:Math.abs(Math.cos(p[2]))>.5?.95:2.2,hz:Math.abs(Math.cos(p[2]))>.5?2.2:.95,rot:0,kind:'car',lvl:'serbest'})});
 // trafik ışıkları
 const direk=new THREE.CylinderGeometry(.06,.075,3.5,8),kut=new THREE.BoxGeometry(.36,1.02,.28),lam=new THREE.CircleGeometry(.115,18);const mk=c=>new THREE.MeshStandardMaterial({color:'#17191c',emissive:c,emissiveIntensity:0});for(const e of ['ns','ew'])ISIK.bulb[e]=[mk('#ff3b30'),mk('#ffc400'),mk('#3ddc84')];
 const L6=[[],[],[],[],[],[]];for(const x of [180,300])for(const z of [-160,-270,-380])for(const [dx,dz,ry,e] of [[5.1,7.6,0,'ns'],[-5.1,-7.6,PI,'ns'],[-7.6,5.1,-PI/2,'ew'],[7.6,-5.1,PI/2,'ew']]){const px=x+dx,pz=z+dz;const p=new THREE.Mesh(direk,MAT.blk);p.position.set(px,1.75,pz);p.castShadow=true;add(p);const b=new THREE.Mesh(kut,MAT.blk);b.position.set(px,3.9,pz);b.rotation.y=ry;add(b);const n=[Math.sin(ry),Math.cos(ry)];for(let q=0;q<3;q++)L6[(e==='ew'?3:0)+q].push([px+n[0]*.15,4.22-q*.32,pz+n[1]*.15,ry])}
 ISIK.d=[180,300].flatMap(x=>[-160,-270,-380].map(z=>[x,z]));
 L6.forEach((l,i)=>{const im=new THREE.InstancedMesh(lam,ISIK.bulb[i<3?'ns':'ew'][i%3],l.length),M4=new THREE.Matrix4(),q=new THREE.Quaternion();l.forEach((t,j)=>{q.setFromAxisAngle(new THREE.Vector3(0,1,0),t[3]);M4.compose(new THREE.Vector3(t[0],t[1],t[2]),q,new THREE.Vector3(1,1,1));im.setMatrixAt(j,M4)});im.frustumCulled=false;G2.add(im)});
 mergeStatic(BUILD);BUILD=null;BLVL=null;BAYS.yol.g2=G2;G2.visible=false;
 // akan trafik
 for(let i=0;i<9;i++){const g=decorCar();world.add(g);g.visible=false;TRF.push({g,y:i%ROTA.length,s:i*71+20,v:0,h:7+i%3*1.2})}}
const OTOP=[];
// şerit ortasından giden kapalı rotalar (sağdan akan trafik)
const TRF=[],ROTA=(()=>{const R4=[[180,300,-380,-160],[60,420,-490,-50],[180,420,-270,-50],[60,300,-490,-160]];return R4.map(([x0,x1,z0,z1],k)=>{const o=1.95,r=5,ters=k%2;/* saat yönü tersi: dış şerit */const P=[];const N=ters?[[x0-o,z0-o],[x0-o,z1+o],[x1+o,z1+o],[x1+o,z0-o]]:[[x0+o,z0+o],[x1-o,z0+o],[x1-o,z1-o],[x0+o,z1-o]];const pts=[];for(let i=0;i<4;i++){const a=N[(i+3)%4],b=N[i],c=N[(i+1)%4];const u=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l]};const d1=u(a,b),d2=u(b,c);for(let t=0;t<=8;t++){const s=t/8,m=1-s;const p0=[b[0]-d1[0]*r,b[1]-d1[1]*r],p2=[b[0]+d2[0]*r,b[1]+d2[1]*r];pts.push([m*m*p0[0]+2*m*s*b[0]+s*s*p2[0],m*m*p0[1]+2*m*s*b[1]+s*s*p2[1]])}}
  let L=0;const D=[0];for(let i=1;i<=pts.length;i++){const p=pts[i-1],q=pts[i%pts.length];L+=Math.hypot(q[0]-p[0],q[1]-p[1]);D.push(L)}return {pts,D,L}})})();
function rotaAt(R_,s){s=((s%R_.L)+R_.L)%R_.L;let i=1;while(R_.D[i]<s)i++;const p=R_.pts[i-1],q=R_.pts[i%R_.pts.length],k=(s-R_.D[i-1])/Math.max(1e-6,R_.D[i]-R_.D[i-1]);return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,Math.atan2(-(q[0]-p[0]),-(q[1]-p[1]))]}
const isikAt=(e,t)=>{const p=(t+(e==='ns'?0:14))%28;return p<11?2:p<13.2?1:0};
function trafikTick(dt,t){for(const e of ['ns','ew']){const l=isikAt(e,t);ISIK.bulb[e].forEach((m,i)=>m.emissiveIntensity=i===l?2:0)}
 for(const c of TRF){const R_=ROTA[c.y],p=rotaAt(R_,c.s),h=c.h;const fx=-Math.sin(p[2]),fz=-Math.cos(p[2]);let hed=h;
  const bak=(x,z,rr)=>{const dx=x-p[0],dz=z-p[1],o=dx*fx+dz*fz,y=Math.abs(dx*fz-dz*fx);if(o>0&&o<rr+6&&y<2.1)hed=Math.min(hed,Math.max(0,(o-rr)*1.1))};bak(V.x,V.z,6.4);for(const q of TRF)if(q!==c&&q.p)bak(q.p[0],q.p[1],6.6);
  const e=Math.abs(fz)>.8?'ns':Math.abs(fx)>.8?'ew':null;if(e&&isikAt(e,t)<2)for(const [x,z] of ISIK.d){const dx=x-p[0],dz=z-p[1],o=dx*fx+dz*fz,y=Math.abs(dx*fz-dz*fx);if(o>10.5&&o<22&&y<4)hed=Math.min(hed,Math.max(0,(o-12.4)*1.1))}
  c.v+=clamp(hed-c.v,-9*dt,2.6*dt);c.s+=c.v*dt;c.p=rotaAt(R_,c.s);c.g.position.set(c.p[0],.012,c.p[1]);let d=c.p[2]-c.g.rotation.y;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;c.g.rotation.y+=d*Math.min(1,dt*9)}}
/* ---- serbest sürüş bölümü ---- */
const HEDEF=[[62.2,-100,'Çınar Caddesi'],[182.2,-215,'Okul Sokağı'],[302.2,-330,'Yeni Mahalle'],[422.2,-120,'Sanayi Yolu'],[178,-430,'Bahçelievler'],[240,-488,'Çevre Yolu'],[360,-378,'Belediye Meydanı'],[58,-340,'Hastane Caddesi'],[298,-100,'Çarşı'],[418,-330,'İstasyon']];
const SER={id:'serbest',veh:'car',name:'Serbest sürüş',icon:'udonus',d:'Büyük şehirde kurallara uyarak özgürce sür.',start:[62,-66,0],gear:'D',focus:[62,-110,60],noPrep:true,area:YOL_AREA,ist:'',tips:[],errs:[],gizli:1,
 setup(L){V.belt=true;L.puan=0;L.temiz=0;L.o0=0;L.cd={};L.hd=0;L.var=0;serHedef(L)},
 tick(L,dt){const t=state.t,f=fwd(V.a),fx=V.x+f[0]*1.93,fz=V.z+f[1]*1.93;yolAnim(t);trafikTick(dt,t);L.temiz+=Math.abs(V.v)*dt;
  havaKural(L,dt);if(kmh()>54)serCeza(L,'hiz_asimi','Hız sınırı 50. Yavaşla.');
  for(const c of TRF)if(c.p&&Math.hypot(c.p[0]-V.x,c.p[1]-V.z)<5.5){const A=vObb(V),a=-c.p[2],B={cx:c.p[0],cz:c.p[1],hx:.88,hz:2.1,u1:[Math.cos(a),Math.sin(a)],u2:[-Math.sin(a),Math.cos(a)]};if(satHit(A,B)){if(L.pv){const g=V.gear,s=V.st,hv=Math.abs(V.v);if(hv>.3)serCeza(L,'carpma','Bir araca çarptın.');if(hv>.02){const y=Math.sign(V.v);Object.assign(V,L.pv);V.v=-y*Math.min(.35,hv*.12)}V.gear=g;V.st=s}else V.v=0;c.s-=Math.min(.12,c.v*dt);c.v=0;c.p=rotaAt(ROTA[c.y],c.s)}}L.pv={x:V.x,z:V.z,a:V.a,rx:V.rx,rz:V.rz};
  // ışık: dur çizgisini geçme anı
  const ns=Math.abs(f[1])>.8;for(const [x,z] of ISIK.d){const o=(x-fx)*f[0]+(z-fz)*f[1],y=Math.abs((x-fx)*f[1]-(z-fz)*f[0]);const k=x+'_'+z,pr=L['o'+k];if(pr>10.3&&o<=10.3&&o>7&&y<4&&Math.abs(V.v)>1&&isikAt(ns?'ns':'ew',t)===0)serCeza(L,'isik'+k,'Kırmızı ışıkta geçtin.');L['o'+k]=y<5?o:99}
  if(YOLX.pedOn&&Math.abs(V.x-60)<4&&fz<-108.8&&V.z+1.93>-112.4&&Math.abs(V.v)>.8)serCeza(L,'yaya','Yaya geçidinde yayaya yol ver.');
  // karşı şerit
  let ters=false;for(const x of SX_)if(Math.abs(V.x-x)<3.6&&Math.abs(f[1])>.9&&!SZ_.some(z=>Math.abs(V.z-z)<10)){ters=(f[1]<0?V.x<x-.7:V.x>x+.7)}for(const z of SZ_)if(Math.abs(V.z-z)<3.6&&Math.abs(f[0])>.9&&!SX_.some(x=>Math.abs(V.x-x)<10)){ters=(f[0]>0?V.z<z-.7:V.z>z+.7)}L.wl=ters&&V.v>1?(L.wl||0)+dt:0;if(L.wl>1.6){L.wl=0;serCeza(L,'serit','Karşı şerittesin. Sağdan git.')}
  const h=L.h,d=Math.hypot(h[0]-V.x,h[1]-V.z);if(d<7&&stopped()){L.var++;L.puan+=100+(L.hc?0:50);L.hc=0;SFX.ok();toast(h[2]+' ✓  +'+(100)+' puan','g');serHedef(L)}
  if(L.temiz>250){L.temiz=0;L.puan+=20;toast('Temiz sürüş +20','g')}},
 meter(L){const h=L.h,dx=h[0]-V.x,dz=h[1]-V.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,-dz)-V.a;return 'Hedefe<b><span style="display:inline-block;transform:rotate('+(a*180/PI|0)+'deg)">↑</span> '+(d|0)+' m</b>Puan '+L.puan+(HAVA.y?' · Islak yol, 40':' · Sınır 50')},
 steps:[{t:'Şehirde dilediğin gibi sür. Kurallara uydukça puan kazanırsın.',x:'',ok:()=>false}]};
function serHedef(L){let i;do{i=(Math.random()*HEDEF.length)|0}while(i===L.hd);L.hd=i;L.h=HEDEF[i];const s=SER.steps[0];s.t='Hedef: '+L.h[2]+'. Oraya git ve kenarda dur.';s.x='Ok hedefin yönünü gösterir. Yeşil halkada durunca puan alırsın.';s.ref=[L.h[0],L.h[1]];if(state.mode==='play')updHoca()}
function serCeza(L,k,m){const t=state.t;if(L.cd[k]&&t-L.cd[k]<5)return;L.cd[k]=t;L.puan=Math.max(0,L.puan-25);L.temiz=0;L.hc=1;toast(m+' −25','y');SFX.err();speak(m);const b=+LS.get('pu3serbest',0);if(L.puan>b)LS.set('pu3serbest',L.puan)}
/* =================== 1.1 · İZLE: hocanın sürüşü =================== */
let DEMO=null;const demoVar=id=>!!(window.PUDEMO&&PUDEMO[id]);
function demoAc(id){const L=LVM[id],D=PUDEMO[id];if(!L||!D)return;state.full=null;state.play='egitim';openBrief(id);prepSel={};(PREP[L.veh]||[]).forEach(p=>prepSel[p[0]]=true);DEMO={id,D,t:0,hiz:1,dur:false,si:-1,n:D.k.length/D.w,cam0:state.camMode,sur:false};startLevel();L.si=0;state.camMode='sinema';camInit=false;document.body.classList.add('izle');$('izBit').classList.remove('on');$('izBar').classList.add('on');$('izAd').textContent=L.name;demoUI()}
function demoKapat(git){if(!DEMO)return;if(DEMO.tekrar)return tekrarKapat();const d=DEMO;DEMO=null;document.body.classList.remove('izle');$('izBar').classList.remove('on');voStop();state.camMode=d.cam0==='sinema'?'chase':d.cam0;camInit=false;IN.gas=IN.brk=0;IN.wheel=0;state.run=false;if(git==='dene')openBrief(d.id);else{toMenu();if(git==='liste')nasilAc()}}
function demoUI(){$('izPl').innerHTML=DEMO.dur?'<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z" fill="#fff"/></svg>':'<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" fill="#fff"/><rect x="14" y="5" width="4" height="14" rx="1" fill="#fff"/></svg>';$('izHz').textContent=DEMO.hiz+'×';$('izKm').textContent=DEMO.sur?'Dışarıdan':'İçeriden'}
function demoTick(dt){const D=DEMO.D,w=D.w,L=state.lvl;const son=(DEMO.n-1)/D.f;if(!DEMO.dur&&!DEMO.bek)DEMO.t+=dt*DEMO.hiz*(DEMO.tekrar&&son-DEMO.t<2?.4:1);if(DEMO.tekrar){const a=.5+.5*Math.sin(performance.now()/180);DEMO.hl.scale.setScalar(DEMO.yr*(1+a*.12));if(DEMO.t>=son){DEMO.t=son;if(!DEMO.dur&&!DEMO.surukle){DEMO.bk+=dt;if(DEMO.bk>1.8){DEMO.bk=0;DEMO.t=DEMO.t0}}}}else if(DEMO.t>=son){DEMO.t=son;if(!DEMO.bitti){DEMO.bitti=1;$('izBit').classList.add('on')}}const q=DEMO.t*D.f,i=Math.min(DEMO.n-2,q|0),k=clamp(q-i,0,1),A=j=>D.k[i*w+j],B=j=>D.k[(i+1)*w+j],mix=(j,s)=>lerp(A(j),B(j),k)/s;
 V.x=mix(0,1000);V.z=mix(1,1000);V.a=mix(2,10000);V.st=mix(3,1000);V.v=mix(4,1000);const b=A(5);V.gear=['D','N','R'][b&3];V.sig=(b>>2&3)-1;V.hz=!!(b>>4&1);V.hb=!!(b>>5&1);IN.gas=b>>6&1;IN.brk=b>>7&1;V.belt=true;V.lean=mix(7,1000);const f=fwd(V.a),S=spec();V.rx=V.x-f[0]*S.RO;V.rz=V.z-f[1]*S.RO;IN.wheel=V.st*S.WH;if(w>8){V.b=mix(8,10000);V.tx=mix(9,1000);V.tz=mix(10,1000)}
 {const fx=V.rx+f[0]*S.WB,fz=V.rz+f[1]*S.WB,hr=hAt(V.rx,V.rz),hf=hAt(fx,fz);V.pitch=Math.atan2(hf-hr,S.WB);V.y=(hr+hf)/2}state.t=(DEMO.T0||0)+DEMO.t;const si=DEMO.tekrar?L.si:Math.min(A(6),L.steps.length-1);if(!DEMO.tekrar&&(si!==L.si||DEMO.si<0)){L.si=si;DEMO.si=si;updHoca();if(!DEMO.surukle){DEMO.bek=1;const m=1500+Math.min(3800,(L.steps[si].t.length)*52);clearTimeout(DEMO.zt);DEMO.zt=setTimeout(()=>{if(DEMO)DEMO.bek=0},m/DEMO.hiz)}}
 $('gsel').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.g===V.gear));$('sgL').classList.toggle('on',V.sig===-1);$('sgR').classList.toggle('on',V.sig===1);$('pGas').classList.toggle('on',!!IN.gas);$('pBrk').classList.toggle('on',!!IN.brk);$('hGear').textContent=V.gear;$('hzd').classList.toggle('on',V.hz);$('hbB').classList.toggle('on',V.hb);if(!DEMO.surukle)$('izSk').value=Math.round(DEMO.t/son*1000);if(L.id==='yol')yolAnim(state.t)}
/* =================== 1.1 · NASIL OYNANIR =================== */
const NAS=[['Araba',['paralel','lpark','udonus','geri25','rampa','anifren','yol']],['Motosiklet',['mslalom','msekiz','mcizgi','mdonus','mfren']],['Kamyon, otobüs, tır',['cpark','dpark','epark','c90','d90']]];
function nasilAc(){state.mode='menu';show('nas');let h='';for(const [b,l] of NAS){const v=l.filter(demoVar);if(!v.length)continue;h+='<h3>'+b+'</h3><div class="ng">'+v.map(id=>{const L=LVM[id],D=PUDEMO[id],sn=Math.round(D.k.length/D.w/D.f+L.steps.length*3);return `<button class="nk" data-id="${id}"><span class="np"><img src="img/iz/${id}.webp" alt="" loading="lazy"><i><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></i></span><b>${L.name}</b><small>${sn>59?(sn/60|0)+' dk '+(sn%60?sn%60+' sn':''):sn+' sn'} · ${L.steps.length} adım</small></button>`}).join('')+'</div>'}$('nasL').innerHTML=h}
const ILK={id:'ilk',veh:'car',name:'İlk sürüş dersi',icon:'bilgi',d:'',start:[72,104,PI/2],gear:'N',focus:[88,104,40],noPrep:true,gizli:1,ist:'',tips:[],errs:[],setup(L){L.o1=0;L.mx=0},meter:L=>'Hız<b>'+(kmh()|0)+' km/sa</b>',
 steps:[{t:'Hoş geldin. Önce frene bas ve basılı tut.',x:'Sağ alttaki FREN pedalı.',hl:'pBrk',ok:()=>!!IN.brk},
 {t:'Şimdi vitesi D’ye al.',x:'D ileri, R geri, N boş vites demek.',hl:'gsel',ok:()=>V.gear==='D'},
 {t:'Gaza hafifçe bas, araç ilerlesin.',x:'GAZ pedalını bırakırsan araç yavaşlar.',hl:'pGas',ok:()=>V.x>83},
 {t:'Frene bas ve dur.',x:'Hız sıfır olunca devam ederiz.',hl:'pBrk',ok:()=>stopped()&&IN.brk},
 {t:'Direksiyonu parmağınla sağa çevir.',x:'Simidi tutup saat yönünde döndür.',hl:'wheel',ok:()=>V.st>.45},
 {t:'Direksiyonu geri topla, düz yap.',x:'Simidin ortasındaki sarı çizgi yukarı baksın.',hl:'wheel',ok:()=>Math.abs(V.st)<.1},
 {t:'Sola sinyal ver.',x:'Her dönüşten önce sinyal verilir.',hl:'sgL',ok:()=>V.sig===-1},
 {t:'Aynadan arkanı kontrol et.',x:'Ayna tuşu aynaları büyütür.',hl:'mrB',ok:()=>V.mirT>-1&&state.t-V.mirT<4},
 {t:'Geri vitese al ve biraz geri gel.',x:'R’ye dokun. Araç kendiliğinden yavaşça geri gelir.',hl:'gsel',ok:L=>{if(V.gear==='R'&&V.v<-.1)L.gr=(L.gr||0)+Math.abs(V.v)/60;return (L.gr||0)>2.2}},
 {t:'Frene bas ve dur.',x:'',hl:'pBrk',ok:()=>stopped()},
 {t:'Kamera tuşuyla sürücü koltuğuna geç.',x:'Sağ üstteki kamera simgesi.',hl:'camBtn',ok:()=>state.camMode==='drv'},
 {t:'Aferin, araca alıştın. Şimdi bir parkur seçebilirsin.',x:'',ok:L=>{L.sn=(L.sn||0)+1/60;return L.sn>2.6}}]};
// adımda dokunulacak yeri parlat (eğitim)
let _hlE=null;function parlat(){const L=state.lvl,s=curStep();let id=null;if(state.play==='egitim'&&state.run&&!DEMO&&s&&state.mode==='play'&&SET.guide!=='0'){id=s.hl||parlat.bul(s,L)}if(id!==_hlE){if(_hlE&&$(_hlE))$(_hlE).classList.remove('par');_hlE=id;if(id&&$(id))$(id).classList.add('par')}}
parlat.bul=(s,L)=>{const t=s.t.toLocaleLowerCase('tr');if(/kemer/.test(t)&&!V.belt)return 'beltB';if(/sola sinyal/.test(t)&&V.sig!==-1&&!(V.sigUsed&&V.sigUsed[-1]))return 'sgL';if(/sağa sinyal|sağ sinyal/.test(t)&&V.sig!==1)return 'sgR';if(/dörtlü/.test(t)&&!V.hz)return 'hzd';if(/geri vites|geri gel|geri git/.test(t)&&V.gear!=='R'&&stopped())return 'gsel';if(/vitesi d|d’ye al|ileri vites/.test(t)&&V.gear!=='D')return 'gsel';if(/aynalarını|aynadan/.test(t)&&!(V.mirT>-1))return 'mrB';if(/direksiyonu (tam )?(sağa|sola|düz)|tam (sağa|sola) kır/.test(t)&&stopped()&&Math.abs(V.st-(/tam sağa|tam sağ/.test(t)?1:/tam sola|tam sol/.test(t)?-1:0))>.25)return 'wheel';if(L.si<2&&stopped()&&V.gear==='D'&&!IN.brk&&state.t>3)return 'pGas';return null};
function ilkKez(){if(LS.get('pu3ilk','')||+LS.get('pu3_paralel',0)||+LS.get('pu3_lpark',0)||LS.get('pu3body2',''))return;$('ilk').classList.add('on')}
function yeniUI(){$('nasX').onclick=()=>toMenu();$('nasL').onclick=e=>{const b=e.target.closest('[data-id]');if(b){auInit();demoAc(b.dataset.id)}};$('nasD').onclick=()=>{auInit();ilkBas()};
 $('ilkA').onclick=()=>{LS.set('pu3ilk','1');$('ilk').classList.remove('on');auInit();ilkBas()};$('ilkB').onclick=()=>{LS.set('pu3ilk','1');$('ilk').classList.remove('on');nasilAc()};$('ilkC').onclick=()=>{LS.set('pu3ilk','1');$('ilk').classList.remove('on')};
 $('izPl').onclick=()=>{if(DEMO.bitti){DEMO.bitti=0;DEMO.t=0;DEMO.si=-1;$('izBit').classList.remove('on')}else DEMO.dur=!DEMO.dur;demoUI()};$('izHz').onclick=()=>{DEMO.hiz=DEMO.hiz===1?1.5:DEMO.hiz===1.5?2:1;demoUI()};$('izKm').onclick=()=>{DEMO.sur=!DEMO.sur;state.camMode=DEMO.sur?'drv':DEMO.tekrar?'tepe':'sinema';camInit=false;demoUI()};
 $('izX').onclick=()=>demoKapat('liste');$('izDn').onclick=$('izBD').onclick=()=>{$('izBit').classList.remove('on');demoKapat('dene')};$('izBT').onclick=()=>{$('izBit').classList.remove('on');DEMO.bitti=0;DEMO.t=0;DEMO.si=-1};
 const sk=$('izSk');sk.oninput=()=>{DEMO.surukle=1;DEMO.bek=0;DEMO.bitti=0;$('izBit').classList.remove('on');DEMO.t=sk.value/1000*(DEMO.n-1)/DEMO.D.f};sk.onchange=()=>{DEMO.surukle=0}}
function ilkBas(){state.full=null;state.play='egitim';openBrief('ilk');startLevel()}
function serbestBas(g,y){camInit=false;if(!BAYS.yol.g2){try{sehir2()}catch(e){console.error(e)}}state.full=null;state.play='egitim';openBrief('serbest');startLevel();try{havaKur(g,y)}catch(e){console.error(e);havaSil()}$('farB').style.display=HAVA.on?'':'none';if(HAVA.on)toast(HAVA.g?'Hava karanlık. Farlarını yak.':'Yağmur yağıyor. Kısa farını yak, yavaş sür.','i')}

/* =================== 1.2 · 81 İL YOL ETABI =================== */
// displacement arazi, prosedürel gürültü, su birikintisi (PBR), düzlemsel yansıma, atmosferik saçılım, SSS yaprak, parçacık, instancing, hacimsel ışık, hız bulanıklığı, renk ayarı
const SU={uT:{value:0},uWet:{value:0},uGece:{value:0},uSun:{value:new THREE.Vector3(0,1,0)},uScat:{value:new THREE.Color()},uDn:{value:.0012},uHf:{value:.012},uYansi:{value:null},uYM:{value:new THREE.Matrix4()},uYv:{value:0}};
const SGL='float sH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float sN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sH(i),sH(i+vec2(1,0)),f.x),mix(sH(i+vec2(0,1)),sH(i+vec2(1,1)),f.x),f.y);}float sF(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*sN(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}';
const SFOG='\n#ifdef USE_FOG\n{vec3 vd=vW-cameraPosition;float dd=length(vd);vd/=max(dd,.001);float hf=exp(-max(vW.y,0.)*uHf);float ff=1.-exp(-dd*uDn*mix(.4,1.,hf));float sc=pow(max(dot(vd,uSun),0.),5.);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uScat,sc*.75),clamp(ff,0.,1.));}\n#endif\n';
// malzemeye dünya konumu + ek GLSL ekler
function zen(m,o){o=o||{};m.onBeforeCompile=s=>{Object.assign(s.uniforms,SU,o.u||{});const U='uniform float uT,uWet,uGece,uDn,uHf;uniform vec3 uSun,uScat;varying vec3 vW;varying vec3 vO;varying vec3 vNo;'+(o.d||'');
 s.vertexShader='uniform float uT;varying vec3 vW;varying vec3 vO;varying vec3 vNo;'+(o.vd||'')+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.v||'')).replace('#include <project_vertex>','#include <project_vertex>\n{vec4 q=vec4(transformed,1.);vO=position;vNo=normal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;vO=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\n#endif\nvW=(modelMatrix*q).xyz;}');
 let f=U+SGL+'\n'+s.fragmentShader;if(o.c)f=f.replace('#include <map_fragment>','#include <map_fragment>\n'+o.c);if(o.r)f=f.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+o.r);if(o.n)f=f.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+o.n);if(o.e)f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+o.e);
 s.fragmentShader=f.replace('#include <fog_fragment>',SFOG)};m.customProgramCacheKey=()=>'zen'+(o.k||'0');return m}
let SM=null;
function sahaMalz(){if(SM)return SM;SM={};const rep=(t,x,y)=>{const q=t.clone();q.needsUpdate=true;q.repeat.set(x,y);return q};
 // asfalt: yama, zift çatlağı, yağ lekesi, ıslanınca su birikintisi
 SM.asf=zen(new THREE.MeshStandardMaterial({map:rep(TX.asph,1,1),normalMap:rep(TX.asphN,1,1),normalScale:new THREE.Vector2(.5,.5),roughness:.94,color:'#ffffff',envMapIntensity:1}),{k:'asf',d:'float gP,gY;',
  c:'float gA=sF(vW.xz*.055),gB=sF(vW.xz*.38+7.);vec2 yc=floor(vW.xz/vec2(9.,6.)),yf=fract(vW.xz/vec2(9.,6.));float ym=step(.86,sH(yc+3.))*step(.12,yf.x)*step(yf.x,.8)*step(.2,yf.y)*step(yf.y,.84);float ed=step(.86,sH(yc+3.))*(1.-smoothstep(0.,.02,min(min(abs(yf.x-.12),abs(yf.x-.8)),min(abs(yf.y-.2),abs(yf.y-.84)))))*step(.1,yf.x)*step(yf.x,.82)*step(.18,yf.y)*step(yf.y,.86);vec2 cq=vW.xz+vec2(sN(vW.xz*.9),sN(vW.xz*.9+30.))*1.1;vec2 cg=abs(fract(cq/vec2(17.,23.))-.5);float ck=max(1.-smoothstep(0.,.0016,cg.x),1.-smoothstep(0.,.0012,cg.y))*smoothstep(.5,.62,sN(vW.xz*.06+4.));gY=smoothstep(.71,.84,sF(vW.xz*.6+50.))*.6;diffuseColor.rgb*=mix(.74,1.2,gA)*mix(.9,1.08,gB);diffuseColor.rgb*=1.-.24*ym;diffuseColor.rgb*=1.-.5*max(ck,ed*.7);diffuseColor.rgb*=1.-gY*.45;gP=uWet*smoothstep(.5,.6,sF(vW.xz*.11+31.)+.05*gB);diffuseColor.rgb*=1.-.26*uWet-.3*gP;',
  r:'roughnessFactor=mix(roughnessFactor,.45,gY);roughnessFactor=mix(roughnessFactor,.36,uWet);roughnessFactor=mix(roughnessFactor,.03,gP);',n:'{vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec2 dk=vW.xz*5.+uT*vec2(1.3,-1.1);vec3 dl=vec3(sN(dk)-.5,0.,sN(dk+9.)-.5)*.05;normal=normalize(mix(normal,up+(viewMatrix*vec4(dl,0.)).xyz,gP));}'});
 // yaprak: rüzgâr + ışığın yapraktan geçmesi (SSS)
 SM.agac=zen(new THREE.MeshStandardMaterial({map:imgTex('agac'),alphaTest:.42,roughness:1,envMapIntensity:.8}),{k:'agac',v:'{float w=position.y*position.y;transformed.x+=sin(uT*1.6+instanceMatrix[3].x*.7+position.y*3.)*.018*w;transformed.z+=cos(uT*1.3+instanceMatrix[3].z*.6)*.014*w;}',c:'diffuseColor.rgb*=mix(.62,1.08,smoothstep(0.,.55,vO.y/8.));',e:'{vec3 vd=normalize(vW-cameraPosition);float bk=pow(max(dot(vd,uSun),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.95,.45)*bk*1.1*(1.-uGece)*(1.-uWet*.8);}'});
 SM.palm=zen(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.75}),{k:'palm',v:'{float w=max(position.y-.55,0.)+length(position.xz)*.4;transformed.x+=sin(uT*1.2+instanceMatrix[3].x)*.03*w;transformed.y+=sin(uT*1.7+position.x*6.+instanceMatrix[3].z)*.03*length(position.xz);}',e:'{vec3 vd=normalize(vW-cameraPosition);totalEmissiveRadiance+=diffuseColor.rgb*pow(max(dot(vd,uSun),0.),3.)*.8*(1.-uGece);}'});
 const ot=ctex(128,64,(g,W,H)=>{g.clearRect(0,0,W,H);for(let i=0;i<46;i++){const x=6+rnd()*(W-12),h=20+rnd()*40,b=(rnd()-.5)*22,v=.7+rnd()*.5;g.strokeStyle=`rgb(${150*v|0},${165*v|0},${92*v|0})`;g.lineWidth=1.6+rnd()*1.6;g.beginPath();g.moveTo(x,H);g.quadraticCurveTo(x,H-h*.6,x+b,H-h);g.stroke()}},1,1);
 SM.ot=zen(new THREE.MeshStandardMaterial({map:ot,alphaTest:.35,side:THREE.DoubleSide,roughness:1}),{k:'ot',v:'transformed.x+=sin(uT*2.2+instanceMatrix[3].x*1.3+instanceMatrix[3].z)*.12*position.y;',c:'diffuseColor.rgb*=mix(1.05,2.1,clamp(vO.y*2.2,0.,1.));'});
 SM.tas=zen(new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.95}),{k:'tas',c:'diffuseColor.rgb*=mix(.6,1.15,sF(vW.xz*1.7+vW.y*2.))*mix(.5,1.,smoothstep(0.,.5,vO.y+.35));'});
 // yapı taşı: derz + kir + dipte karartma (AO)
 const yapi=(k,ek)=>zen(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88,side:THREE.DoubleSide}),{k,c:'{float s=sF(vW.xz*.5+vW.y*.7);diffuseColor.rgb*=mix(.8,1.12,s)*mix(.6,1.,smoothstep(0.,4.,vW.y));'+(ek||'')+'}'});
 SM.yapi=yapi('yapi');SM.bazalt=yapi('bazalt','float hx=(abs(vNo.x)>.6?vW.z:vW.x);float sr=floor(vW.y/.55);vec2 b=vec2(hx/1.1+mod(sr,2.)*.5,vW.y/.55);vec2 bf=fract(b);float dz=smoothstep(0.,.07,min(bf.x,1.-bf.x))*smoothstep(0.,.12,min(bf.y,1.-bf.y));diffuseColor.rgb*=mix(1.5,1.,mix(1.,dz,1.-smoothstep(60.,180.,length(vW-cameraPosition))))*mix(.72,1.25,sH(floor(b)));');
 // evler: pencereleri gölgelendirici çizer, gece yanar
 const pen='vec3 an=abs(vNo);float yz=step(an.y,.5)*step(vO.y,vCt*1e4+1e5);float hu=(an.x>.5?vO.z:vO.x)+100.;vec2 pc=vec2(hu/3.1,vO.y/3.05);vec2 pf=fract(pc);float uzk=1.-smoothstep(150.,520.,length(vW-cameraPosition));float pn=smoothstep(.26,.3,pf.x)*smoothstep(.74,.7,pf.x)*smoothstep(.28,.32,pf.y)*smoothstep(.8,.76,pf.y)*yz*(1.-vCt);pn=mix(.24*yz*(1.-vCt),pn,uzk);';
 SM.ev=zen(new THREE.MeshStandardMaterial({roughness:.86,side:THREE.DoubleSide}),{k:'ev',vd:'attribute float cati;varying float vCt;',v:'vCt=cati;',d:'varying float vCt;uniform vec3 uKiremit;float gPn;',u:{uKiremit:SM.kir={value:new THREE.Color('#a4492c')}},c:pen+'gPn=pn;diffuseColor.rgb*=mix(.86,1.1,sF(vW.xz*.3+vW.y*.4))*mix(.62,1.,smoothstep(0.,4.,vO.y));if(vCt>.5)diffuseColor.rgb=mix(uKiremit,vec3(dot(uKiremit,vec3(.33))),.28)*mix(.55,1.15,sF(vW.xz*.9))*mix(.86,1.06,smoothstep(.3,.7,fract(vO.y*3.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.14,.18),pn*.88);',r:'roughnessFactor=mix(roughnessFactor,.14,gPn);',e:'{float yn=step(.52,sH(floor(pc)+floor(vW.xz*.02)));totalEmissiveRadiance+=vec3(1.,.72,.38)*gPn*yn*uGece*1.5;}'});
 SM.kule=zen(new THREE.MeshStandardMaterial({roughness:.3,metalness:.25,envMapIntensity:1.5}),{k:'kule',vd:'attribute float cati;varying float vCt;',v:'vCt=cati;',d:'varying float vCt;float gPn;',c:pen+'float bn=smoothstep(.12,.2,pf.y)*yz;float dk=smoothstep(.04,.08,pf.x)*bn;gPn=mix(.75*yz,dk,uzk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.24,.31)*mix(.8,1.25,sH(floor(pc))),gPn*.85);',r:'roughnessFactor=mix(.6,.08,gPn);',e:'{float yn=step(.6,sH(floor(pc)+floor(vW.xz*.02)));totalEmissiveRadiance+=vec3(1.,.82,.55)*gPn*yn*uGece*1.2;}'});
 SM.ao=new THREE.MeshBasicMaterial({map:ctex(64,64,(g,W,H)=>{const a=g.createLinearGradient(0,0,0,H);a.addColorStop(0,'rgba(0,0,0,0)');a.addColorStop(1,'rgba(0,0,0,.62)');g.fillStyle=a;g.fillRect(0,0,W,H)},1,1),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
 SM.halk=new THREE.MeshBasicMaterial({map:isikDoku(),color:'#000',transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
 return SM}
/* ---- yükseklik gürültüsü ---- */
const nH=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},nN=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(nH(i,j),nH(i+1,j),f),lerp(nH(i,j+1),nH(i+1,j+1),f),g)},nF=(x,y,o)=>{let v=0,a=.5;for(let i=0;i<(o||5);i++){v+=a*nN(x,y);const q=x*1.6-y*1.2;y=x*1.2+y*1.6;x=q;a*=.5}return v},nR=(x,y)=>{let v=0,a=.5,w=1;for(let i=0;i<5;i++){const n=1-Math.abs(nN(x,y)*2-1);v+=a*n*n*w;w=clamp(n*n*1.6,0,1);const q=x*1.6-y*1.2;y=x*1.2+y*1.6;x=q;a*=.5}return v},ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};

/* ---- 81 il: [plaka, ad, alt yazı, iklim, engebe, su, boyut, uzak simgeler, meydan simgesi, seçenekler] ---- */
// iklim: K Karadeniz, M Marmara, E Ege, A Akdeniz, I İç Anadolu, D Doğu, G Güneydoğu · su: d deniz, g göl, n nehir · boyut 1-3
const ILB=[
[1,'Adana','Seyhan Nehri ve Taşköprü','A',.35,'n',3,'taskopru camibuyuk','saat',{palm:1}],
[2,'Adıyaman','Nemrut’un dev heykelleri','G',.9,'',1,'nemrut','cami'],
[3,'Afyonkarahisar','Kayanın tepesindeki kale','I',.45,'',2,'kaya','cami'],
[4,'Ağrı','Ağrı Dağı manzarası','D',.5,'',1,'agri','kumbet',{kis:1}],
[5,'Amasya','Yeşilırmak ve Yalıboyu evleri','K',1.3,'n',1,'yali kale','saat'],
[6,'Ankara','Bozkır, kale ve seyir kulesi','I',.6,'',3,'eski','anit',{o:'ankara'}],
[7,'Antalya','Akdeniz, palmiye ve Toroslar','A',1.4,'d',3,'daglar tekne','yivli',{palm:1}],
[8,'Artvin','Dik yamaçlar ve baraj','K',2.1,'n',1,'baraj','cami'],
[9,'Aydın','Antik sütunlar, incir bahçeleri','E',.7,'',2,'antik bahce','cami'],
[10,'Balıkesir','Rüzgâr türbinleri','M',.6,'',2,'turbin','saat'],
[11,'Bilecik','Şeyh Edebali diyarı','M',1.1,'',1,'kale','kumbetk'],
[12,'Bingöl','Dağlar ve göller','D',1.5,'g',1,'daglar','cami'],
[13,'Bitlis','Taş evler ve kale','D',1.6,'',1,'kaya','kumbet',{tas:1}],
[14,'Bolu','Orman ve göl','K',1.3,'g',1,'orman','cami'],
[15,'Burdur','Turkuaz göl','A',.8,'g',1,'antik','saat',{turkuaz:1}],
[16,'Bursa','Uludağ ve teleferik','M',1,'',3,'eski','cinar',{o:'bursa'}],
[17,'Çanakkale','Boğaz köprüsü ve Truva atı','M',.7,'d',2,'asma turbin','truva'],
[18,'Çankırı','Tepedeki kale','I',.7,'',1,'kale','cami'],
[19,'Çorum','Saat kulesi ve Hitit izleri','I',.6,'',2,'hitit','saat'],
[20,'Denizli','Bembeyaz travertenler','E',.8,'',2,'traverten','cami'],
[21,'Diyarbakır','Bazalt surlar','G',.3,'',3,'eski','anit',{o:'diyarbakir',tas:1}],
[22,'Edirne','Dört minareli büyük cami','M',.25,'n',2,'selimiye taskopru','anit'],
[23,'Elazığ','Harput Kalesi ve baraj gölü','D',.9,'g',2,'kale','cami'],
[24,'Erzincan','Karlı dağların ortasında ova','D',1.3,'',1,'daglar','anit'],
[25,'Erzurum','Çifte minare ve karlı dağlar','D',1.2,'',2,'daglar','medrese',{kis:1}],
[26,'Eskişehir','Porsuk Çayı ve renkli evler','I',.3,'n',3,'yali','cami',{renkli:1}],
[27,'Gaziantep','Şehrin ortasında yuvarlak kale','G',.4,'',3,'kale','cami',{tas:1}],
[28,'Giresun','Fındık bahçeleri ve ada','K',1.4,'d',1,'ada kale','cami'],
[29,'Gümüşhane','Sarp vadiler','K',2,'n',1,'kaya','cami'],
[30,'Hakkâri','Zirvesi karlı dağlar','D',2.3,'',1,'daglar','kumbet'],
[31,'Hatay','Asi Nehri ve dağlar','A',1.1,'n',2,'taskopru turbin','cami',{palm:1}],
[32,'Isparta','Gül bahçeleri ve göl','A',1,'g',1,'gul','cami'],
[33,'Mersin','Kız Kalesi ve liman','A',.8,'d',3,'denizkale liman','cami',{palm:1}],
[34,'İstanbul','Boğaz, köprü ve vapurlar','M',.7,'d',3,'eski','cami',{o:'istanbul'}],
[35,'İzmir','Körfez, saat kulesi, palmiyeler','E',1,'d',3,'eski','anit',{o:'izmir',palm:1}],
[36,'Kars','Kara taş kale','D',.6,'n',1,'kale','cami',{kis:1,tas:1}],
[37,'Kastamonu','Ahşap konaklar ve saat kulesi','K',1.2,'',1,'kale yali','saat'],
[38,'Kayseri','Erciyes Dağı','I',.4,'',3,'erciyes','kumbet'],
[39,'Kırklareli','Ayçiçeği tarlaları','M',.3,'',1,'aycicek turbin','cami'],
[40,'Kırşehir','Selçuklu mirası','I',.35,'',1,'tarla','medrese'],
[41,'Kocaeli','Körfez, liman ve saat kulesi','M',.9,'d',3,'liman','saat'],
[42,'Konya','Yeşil kubbe ve uçsuz ova','I',.1,'',3,'tarla','mevlana'],
[43,'Kütahya','Kale ve çini','I',.8,'',2,'kale','cini'],
[44,'Malatya','Kayısı bahçeleri','D',.9,'',2,'bahce daglar','cami'],
[45,'Manisa','Spil Dağı ve üzüm bağları','E',.5,'',2,'spil bahce','cami'],
[46,'Kahramanmaraş','Kale ve Ahır Dağı','A',1,'',2,'kale daglar','cami'],
[47,'Mardin','Taş evler ovaya bakar','G',1.2,'',1,'mardin','medrese',{tas:1}],
[48,'Muğla','Koylar ve beyaz evler','E',1.2,'d',2,'denizkale tekne','cami',{palm:1,beyaz:1}],
[49,'Muş','Lale ovası ve Murat Köprüsü','D',1,'n',1,'taskopru lale','cami'],
[50,'Nevşehir','Peribacaları ve balonlar','I',.5,'',1,'peri balon','peri'],
[51,'Niğde','Aladağlar ve kale','I',.6,'',1,'daglar kale','saat'],
[52,'Ordu','Sahil ve Boztepe teleferiği','K',1.3,'d',2,'teleferik tekne','cami'],
[53,'Rize','Çay bahçeleri','K',1.9,'d',1,'cay kale','cami'],
[54,'Sakarya','Nehir ve uzun taş köprü','M',.5,'n',2,'taskopru','cami'],
[55,'Samsun','Karadeniz sahili ve liman','K',.8,'d',3,'liman tekne','anit'],
[56,'Siirt','Cas evler, fıstık bahçeleri','G',1,'',1,'eski','anit',{o:'siirt'}],
[57,'Sinop','Kale burçları ve deniz feneri','K',.7,'d',1,'surdeniz fener','cami'],
[58,'Sivas','Çifte minareli medrese','I',.6,'',2,'tarla','medrese'],
[59,'Tekirdağ','Marmara kıyısı, ayçiçekleri','M',.4,'d',2,'aycicek tekne','cami'],
[60,'Tokat','Sivri kaya üzerinde kale','K',1.2,'n',1,'kaya taskopru','saat'],
[61,'Trabzon','Karadeniz ve yeşil yamaçlar','K',1.6,'d',3,'manastir tekne','cami'],
[62,'Tunceli','Munzur Nehri ve kanyon','D',2,'n',1,'kaya','anit'],
[63,'Şanlıurfa','Balıklı göl ve iki sütunlu kale','G',.5,'',3,'urfakale','havuz',{tas:1}],
[64,'Uşak','Ovada taş köprü','I',.5,'n',1,'taskopru tarla','saat'],
[65,'Van','Van Gölü ve kale kayası','D',1.1,'g',2,'vankale ada','cami'],
[66,'Yozgat','Saat kulesi ve çamlık','I',.8,'',1,'orman','saat'],
[67,'Zonguldak','Liman ve tepeler','K',1.5,'d',2,'liman fener','anit'],
[68,'Aksaray','Hasan Dağı ve eğri minare','I',.3,'',1,'hasan','egri'],
[69,'Bayburt','Çoruh Nehri ve kale','D',1.1,'n',1,'kale','saat'],
[70,'Karaman','Kale ve elma bahçeleri','I',.4,'',1,'kale bahce','medrese'],
[71,'Kırıkkale','Kızılırmak kıyısı','I',.5,'n',1,'taskopru','cami'],
[72,'Batman','Petrol kuyuları ve taş köprü','G',.5,'n',2,'petrol taskopru','cami'],
[73,'Şırnak','Cudi Dağı','G',1.8,'',1,'daglar','cami'],
[74,'Bartın','Irmak ve ahşap evler','K',.9,'n',1,'yali','cami'],
[75,'Ardahan','Karlı yayla ve kale','D',.7,'n',1,'kale','cami',{kis:1}],
[76,'Iğdır','Ağrı Dağı’na bakan ova','D',.2,'',1,'agri bahce','cami'],
[77,'Yalova','Yeşil kıyı kasabası','M',1,'d',1,'tekne orman','saat'],
[78,'Karabük','Safranbolu evleri','K',1.3,'',1,'yali orman','saat'],
[79,'Kilis','Zeytinlikler','G',.35,'',1,'bahce','cami',{tas:1}],
[80,'Osmaniye','Ova ve dağ kalesi','A',.9,'',2,'kale turbin','cami',{palm:1}],
[81,'Düzce','Orman ve akarsu','K',1.1,'n',1,'orman','cami']];
const IKL={
K:{top:'#4384bd',hor:'#dfe8ea',fog:'#c5d3d6',scat:'#f3ecd8',dn:.0011,isik:'#fbf3e2',guc:1.95,sat:1.12,con:1.05,warm:[1,1.01,.98],gol:[.96,1.01,1.03],zemin:['#5f8a3f','#6d7f48','#456b34'],kir:'#9c4a33',toz:0,ag:1.6},
M:{top:'#3e7fc4',hor:'#dce5ea',fog:'#c6d3da',scat:'#ffeccb',dn:.0009,isik:'#fff0d8',guc:2.05,sat:1.1,con:1.07,warm:[1.02,1,.97],gol:[.97,1,1.04],zemin:['#7f8f55','#8b8468','#647a42'],kir:'#a5492f',toz:0,ag:1.1},
E:{top:'#3d7dc6',hor:'#ece5d6',fog:'#d5d5cf',scat:'#ffdfb2',dn:.0008,isik:'#ffeacb',guc:2.15,sat:1.12,con:1.07,warm:[1.03,1,.96],gol:[.97,.99,1.04],zemin:['#8f9354','#a18d60','#6f7b42'],kir:'#b4532f',toz:.2,ag:.8},
A:{top:'#2f7fd0',hor:'#dfeaf0',fog:'#cbdce4',scat:'#fff0cc',dn:.0007,isik:'#fff1d6',guc:2.25,sat:1.16,con:1.08,warm:[1.02,1,.97],gol:[.96,1,1.05],zemin:['#8a9450','#a38f63','#647a3c'],kir:'#b5552f',toz:.1,ag:.8},
I:{top:'#2f74c8',hor:'#e4e7e4',fog:'#d2d6d2',scat:'#fff0d2',dn:.0008,isik:'#fff3dd',guc:2.2,sat:1.08,con:1.1,warm:[1.03,1.01,.95],gol:[.98,1,1.04],zemin:['#a69c62','#a08a63','#8c8550'],kir:'#a65236',toz:.6,ag:.35},
D:{top:'#2a6fc6',hor:'#dfe8ee',fog:'#c9d5dc',scat:'#fff3de',dn:.0007,isik:'#fff6e6',guc:2.2,sat:1.08,con:1.1,warm:[1.01,1,.98],gol:[.96,1,1.05],zemin:['#8b9457','#92835f','#76803f'],kir:'#94503c',toz:.3,ag:.45},
G:{top:'#357bcb',hor:'#e6e4da',fog:'#d7d4c8',scat:'#ffe9c4',dn:.0008,isik:'#fff0d4',guc:2.25,sat:1.09,con:1.1,warm:[1.035,1.005,.95],gol:[.98,.99,1.04],zemin:['#a99a66','#ab9874','#8d8a55'],kir:'#a5603c',duz:1,toz:.9,ag:.4}};
const trAsc=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>({'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'})[c]).replace(/[^a-z0-9]/g,'');
const SEH={};for(const r of ILB){const o=r[9]||{},I=IKL[r[3]],S=Object.assign({},I,o,{no:r[0],ad:r[1],alt:r[2],ik:r[3],en:r[4],su:r[5],by:r[6],uz:r[7].split(' '),my:r[8]});
 if(o.kis){S.zemin=['#bcc6cf','#a4afb8','#cbd4db'];S.guc=1.75;S.con=1.12;S.kir='#e6ecf1';S.hor='#e8eef3';S.top='#5b8fc6';S.sat=1.03;S.toz=0;S.ag=.4}if(o.beyaz)S.duz=1;if(o.tas)S.duz=1;S.kaya=S.en>1.5||r[3]==='G'?1:0;S.deniz=r[5]?(r[5]==='d'?-1.3:-1.1):0;S.gunes=[-.55+.05*(r[0]%5),.5+.02*(r[0]%7),.36];SEH[trAsc(r[1])]=S}

let SAHA=null,SHORG=null,FPASS=null;const SAHM=()=>state.lvl&&state.lvl.id==='saha';
/* ---- arazi: köşeler gerçekten yükselir (displacement) ---- */
function yukselti(S,hx,hz){const no=S.no*13.7,E=S.en,R=E>1.4;return (x,z)=>{const d=Math.hypot(Math.max(Math.abs(x)-hx,0),Math.max(Math.abs(z)-hz,0));if(d<4)return -.06;const ku=-z-hz;/* kuzey açıklığı */
 let h=ss(60,430,d)*E*(16+66*nF(x*.0048+no,z*.0048+no))+ss(260,900,d)*E*(R?210:120)*nR(x*.0026+no,z*.0026+no*.7);
 if(R)h+=ss(70,260,d)*E*46*nR(x*.009+no,z*.009);
 const lim=S.su==='d'?630:S.su==='g'?355:S.su==='n'?82:0;let kf=1;if(lim){kf=ku<=4?ss(0,190,-ku):ss(lim,lim+(S.su==='n'?130:210),ku);if(ku<=4)h*=kf}
 if(S.su==='d'&&ku>4){if(ku<620)return -Math.min(7,ku*.3);h=-7+ss(620,740,ku)*7+ss(660,1050,ku)*E*(50+90*nF(x*.004+no,z*.004))*(S.asmaVar?1:.35)}
 else if(S.su==='g'&&ku>4){if(ku<360)return -Math.min(6,ku*.25);h=-6+ss(350,430,ku)*6+ss(380,900,ku)*E*(60+190*nR(x*.003+no,z*.003))}
 else if(S.su==='n'&&ku>4){if(ku<74)return ku<12?-ku*.25:ku>62?-3+(ku-62)*.25:-3;h=ss(80,420,ku)*E*(14+58*nF(x*.005+no,z*.005))+ss(200,820,ku)*E*(R?240:130)*nR(x*.0027+no,z*.0027);if(R)h+=ss(74,170,ku)*E*34*nR(x*.01+no,z*.012)}
 for(const t of S.tp||[]){const q=Math.hypot(x-t[0],z-t[1]);if(t[4]){const k=clamp(1-q/t[2],0,1);h=Math.max(h,t[3]*Math.pow(k,1.45)*(.9+.16*nR(x*.006,z*.006))*kf+h*.4)}else{h=lerp(h,t[3]*(1+.1*nN(x*.05,z*.05)),1-ss(t[2],t[2]*2.1,q))}}
 return h-.06+(d>14?nN(x*.12,z*.12)*.25*ss(14,40,d):0)}}
function araziMat(S){const c=S.zemin.map(v=>new THREE.Color(v).convertSRGBToLinear()),tn=TX.grassN.clone();tn.needsUpdate=true;tn.repeat.set(1,1);return zen(new THREE.MeshStandardMaterial({roughness:1,normalMap:tn,normalScale:new THREE.Vector2(.8,.8)}),{k:'arazi',u:{uC1:{value:c[0]},uC2:{value:c[1]},uC3:{value:c[2]},uKar:{value:S.kis?-50:S.en>1.05||S.dagKar?150:9999},uKy:{value:S.kaya?1:0},uKs:{value:S.kis?.35:1}},d:'uniform vec3 uC1,uC2,uC3;uniform float uKar,uKy,uKs;varying vec3 vWn;',vd:'varying vec3 vWn;',v:'vWn=normal;',
  c:'{float a=sF(vW.xz*.035),b=sF(vW.xz*.32+11.),e=sF(vW.xz*2.4);vec3 k=mix(uC1,uC2,smoothstep(.38,.66,a));k=mix(k,uC3,smoothstep(.5,.72,b)*.7);k*=mix(.68,1.25,e);float eg=1.-normalize(vWn).y;float ky=smoothstep(.2-.07*uKy,.42-.1*uKy,eg+(b-.5)*.18)*smoothstep(4.,16.,vW.y);float kt=sF(vec2(vW.x*.05+vW.z*.03,vW.y*.22));k=mix(k,mix(vec3(.30,.28,.25),vec3(.62,.58,.5),kt),ky);float kr=smoothstep(uKar,uKar+46.,vW.y+(b-.5)*70.-eg*70.)*mix(uKs,1.,smoothstep(0.,60.,vW.y));k=mix(k,vec3(.86,.9,.95),kr);if(uKs<.5){float ky2=smoothstep(.1,.3,eg+(b-.5)*.34+(e-.5)*.12)*smoothstep(3.,14.,vW.y);k=mix(k,mix(vec3(.23,.23,.25),vec3(.46,.45,.44),kt),ky2*.78);k*=mix(.86,1.05,a);}float cl=smoothstep(14.,30.,vW.y)*smoothstep(.5,.74,sF(vW.xz*.17)+(e-.5)*.35)*smoothstep(.35,.6,a+.12)*(1.-ky)*(1.-kr)*smoothstep(260.,150.,vW.y);k=mix(k,uC3*mix(.4,.62,e),cl*.8);if(vW.y<-.35)k=mix(vec3(.62,.55,.42),k*.5,.25);diffuseColor.rgb=k*(1.-.3*uWet);}'})}
function araziKur(G,S){const hx=SAHA.hx,hz=SAHA.hz,NA=SET.gfx==='l'?120:190,NR=SET.gfx==='l'?44:70,P=[],I=[],yk=SAHA.yk;
 for(let r=0;r<=NR;r++)for(let a=0;a<=NA;a++){const t=r/NR,R0=r===0?1:hz*.94+t*120+Math.pow(t,2.7)*1080,q=a/NA*TAU,k=lerp(hx/hz,1,ss(.2,.7,t)),x=Math.cos(q)*R0*k,z=Math.sin(q)*R0;P.push(x,yk(x,z)-(r<2?.1:0),z);if(r<NR&&a<NA){const b=r*(NA+1)+a;I.push(b,b+1,b+NA+1,b+1,b+NA+2,b+NA+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(P.filter((v,i)=>i%3!==1).map(v=>v/7),2));g.setIndex(I);g.computeVertexNormals();
 const ms=new THREE.Mesh(g,SAHA.am=araziMat(S));ms.receiveShadow=true;ms.frustumCulled=false;ms.layers.enable(2);G.add(ms);return ms}

/* ---- köşe renkli yapı birleştirici ---- */
function Yapi(){const L=[];const o={k(g,c,x,y,z,ry,rx,rz){g=g.clone();if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);g.translate(x,y,z);L.push([g,c]);return o},kutu:(w,h,d,c,x,y,z,ry)=>o.k(new THREE.BoxGeometry(w,h,d),c,x,y+h/2,z,ry),sil:(r1,r2,h,c,x,y,z,n)=>o.k(new THREE.CylinderGeometry(r1,r2,h,n||20),c,x,y+h/2,z),kubbe:(r,c,x,y,z,b)=>o.k(new THREE.SphereGeometry(r,28,12,0,TAU,0,PI/2).scale(1,b||.86,1),c,x,y,z),kulah:(r,h,c,x,y,z,n)=>o.k(new THREE.ConeGeometry(r,h,n||18),c,x,y+h/2,z),bit(mat,par,sc,x,y,z,ry){const m=new THREE.Mesh(renkBirlestir(L),mat);m.scale.setScalar(sc||1);m.position.set(x||0,y||0,z||0);m.rotation.y=ry||0;m.castShadow=true;m.receiveShadow=true;m.userData.guide=1;m.layers.enable(2);par.add(m);return m}};return o}
function minare(Y,x,z,h,r,t,k,kl){Y.kutu(r*3.2,h*.14,r*3.2,t,x,0,z);Y.sil(r*1.12,r*1.5,h*.05,t,x,h*.14,z,12);Y.sil(r*.86,r,h*.62,t,x,h*.18,z,16);for(const q of [.52,.7]){Y.sil(r*1.7,r*1.05,h*.025,t,x,h*q,z,20);Y.sil(r*1.72,r*1.72,h*.016,k||t,x,h*(q+.025),z,20)}Y.sil(r*.7,r*.74,h*.06,t,x,h*.8,z,16);Y.kulah(r*.95,h*.17,kl||'#6d7a80',x,h*.86,z);Y.kulah(r*.1,h*.04,'#d8b24a',x,h*1.02,z,6)}
function camii(par,x,y,z,s,o){const Y=Yapi(),t=o.t||'#cfc8b8',k=o.k||'#7d8b91';Y.kutu(30,10,30,t,0,0,0);Y.kutu(34,2.4,34,t,0,0,0);
 if(o.cok){for(let i=0;i<5;i++)for(let j=0;j<4;j++){Y.sil(2.9,2.9,1.2,t,-12+i*6,10,-9+j*6,12);Y.kubbe(2.85,k,-12+i*6,11.2,-9+j*6)}}
 else{Y.kutu(22,5,22,t,0,10,0);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){Y.kubbe(7.6,k,a*8.6,10.4,b*8.6,.9)}for(const a of [-1,1])for(const b of [-1,1]){Y.sil(2.2,2.4,6,t,a*11,10,b*11,10);Y.kubbe(2.3,k,a*11,16,b*11);Y.kubbe(3.4,k,a*12,10,b*12)}Y.sil(9.6,10,3.4,t,0,15,0,32);for(let i=0;i<24;i++){const a=i/24*TAU;Y.kutu(.9,2.1,.3,'#39434b',Math.cos(a)*9.8,15.6,Math.sin(a)*9.8,-a+PI/2)}Y.kubbe(9.5,k,0,18.3,0,.82);Y.kulah(.35,3.4,'#d8b24a',0,26,0,8)}
 for(let i=-3;i<=3;i++)for(const q of [-15.1,15.1]){Y.kutu(1.6,3.4,.2,'#39434b',i*4,4.4,q);Y.kutu(.2,3.4,1.6,'#39434b',q,4.4,i*4)}
 for(let i=0;i<9;i++){Y.kubbe(1.7,k,-14+i*3.5,6.6,21);Y.kutu(.5,5,.5,t,-14+i*3.5,0,22.6)}Y.kutu(32,1.4,4,t,0,5.2,21);
 (o.m||[[-16,-16],[16,-16],[-16,16],[16,16]]).forEach(p=>minare(Y,p[0],p[1],o.mh||44,1.35,t,o.sk,k));return Y.bit(SM.yapi,par,s,x,y,z,o.ry)}
/* ---- örneklenmiş ev/kule kümesi ---- */
function evGeo(duz){const L=[];const b=new THREE.BoxGeometry(1,1,1).toNonIndexed();b.translate(0,.5,0);L.push([b,0]);if(duz){const p=new THREE.BoxGeometry(1.04,.05,1.04).toNonIndexed();p.translate(0,1.02,0);L.push([p,0]);const q=new THREE.BoxGeometry(.26,.22,.26).toNonIndexed();q.translate(.2,1.12,-.15);L.push([q,0])}else{const c=new THREE.ConeGeometry(.79,.2,4).toNonIndexed();c.rotateY(PI/4);c.translate(0,1.09,0);L.push([c,1])}
 let n=0;for(const q of L)n+=q[0].attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n);let i=0;for(const [g,c] of L){g.computeVertexNormals();P.set(g.attributes.position.array,i*3);N.set(g.attributes.normal.array,i*3);C.fill(c,i,i+g.attributes.position.count);i+=g.attributes.position.count}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('cati',new THREE.BufferAttribute(C,1));return g}
function kume(par,geo,mat,L,renk,golge){if(!L.length)return null;const im=new THREE.InstancedMesh(geo,mat,L.length),M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();L.forEach((t,i)=>{e.set(t[7]||0,t[6]||0,t[8]||0);q.setFromEuler(e);M4.compose(new THREE.Vector3(t[0],t[1],t[2]),q,new THREE.Vector3(t[3],t[4],t[5]));im.setMatrixAt(i,M4);if(renk){const v=renk[(i*7)%renk.length];im.setColorAt(i,c.set(v).convertSRGBToLinear().multiplyScalar(.86+rnd()*.24))}});im.frustumCulled=false;im.castShadow=!!golge;im.receiveShadow=!!golge;im.layers.enable(2);par.add(im);return im}
function palmGeo(){const L=[],tr=new THREE.CylinderGeometry(.018,.034,.72,7,6);{const p=tr.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+.36;p.setXYZ(i,p.getX(i)*(1+.12*Math.sin(y*90))+.05*y*y,y,p.getZ(i))}tr.computeVertexNormals()}L.push([tr,'#8a7355']);
 for(let k=0;k<17;k++){const a=k*2.399,kal=.35+(k%4)*.2,g=new THREE.PlaneGeometry(.1,.42,2,7);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getY(i)+.21)/.42,w=p.getX(i)*(1-t*t*.85)*1.5,r=t*.4,h=.72+Math.sin(t*2.1)*.13*(1.2-kal)-t*t*.22*kal*1.6;const x=Math.cos(a)*r-Math.sin(a)*w,z=Math.sin(a)*r+Math.cos(a)*w;p.setXYZ(i,x+.026,h-Math.abs(w)*.55,z)}g.computeVertexNormals();L.push([g,['#5c7a34','#6f8a3e','#4e6c2e','#87883f'][k%4]])}return renkBirlestir(L)}

/* ---- deniz: düzlemsel yansıma + fresnel + güneş pırıltısı ---- */
const YC=new THREE.PerspectiveCamera();let YRT=null;
function denizKur(G,S){if(!YRT){YRT=new THREE.WebGLRenderTarget(SET.gfx==='h'?640:384,SET.gfx==='h'?360:216);YRT.texture.minFilter=THREE.LinearFilter;SU.uYansi.value=YRT.texture}
 const m=new THREE.ShaderMaterial({uniforms:Object.assign({uKiy:{value:-SAHA.hz-4},fogColor:{value:scene.fog.color},uDer:{value:new THREE.Color(S.su==='n'?'#2c5a50':S.palm?'#0e4a5c':'#0d3f55').convertSRGBToLinear()},uGk:{value:new THREE.Color(S.hor).convertSRGBToLinear()}},SU),vertexShader:'varying vec3 vW;varying vec4 vP;uniform mat4 uYM;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vP=uYM*w;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uT,uGece,uDn,uHf,uYv,uWet,uKiy;uniform vec3 uSun,uScat,fogColor,uDer,uGk;uniform sampler2D uYansi;varying vec3 vW;varying vec4 vP;'+SGL+'vec2 dg(vec2 p){float e=.35;float a=sF(p+uT*vec2(.05,.09)*8.)+sF(p*2.3-uT*vec2(.5,.2));float b=sF(p+vec2(e,0.)+uT*vec2(.05,.09)*8.)+sF((p+vec2(e,0.))*2.3-uT*vec2(.5,.2));float c=sF(p+vec2(0.,e)+uT*vec2(.05,.09)*8.)+sF((p+vec2(0.,e))*2.3-uT*vec2(.5,.2));return vec2(a-b,a-c)/e;}void main(){vec3 vd=vW-cameraPosition;float d=length(vd);vd/=d;float az=1./(1.+d*.012);vec2 g=dg(vW.xz*.42)*.26*az*az+dg(vW.xz*.07)*.09*mix(.05,1.,az);vec3 n=normalize(vec3(g.x,1.,g.y));float fr=.03+.97*pow(1.-max(dot(-vd,n),0.),5.);fr=min(fr,.86);vec3 yn=mix(uGk*.8,texture2D(uYansi,vP.xy/vP.w+g*vec2(.12,.30)*mix(.2,1.,az)).rgb,uYv);vec3 r=reflect(vd,n);float sp=pow(max(dot(r,uSun),0.),260.)*2.5*mix(.3,1.,az)+pow(max(dot(r,uSun),0.),26.)*.22;vec3 c=mix(uDer*mix(1.,.12,uGece)*(1.+.35*sF(vW.xz*.02)),yn,fr)+uScat*sp*(1.-uGece)*(1.-uWet);float kp=smoothstep(.62,.8,sN(vW.xz*.9+uT*.4))*smoothstep(uKiy-6.,uKiy,vW.z)*.5;c=mix(c,vec3(.85),kp*(1.-uGece*.8));float ff=1.-exp(-d*uDn*.9);c=mix(c,mix(fogColor,uScat,pow(max(dot(vd,uSun),0.),5.)*.6),ff);gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(2600,1300),m);p.rotation.x=-PI/2;p.position.set(0,S.deniz,-SAHA.hz-650-5);p.frustumCulled=false;G.add(p);SAHA.dz=p;return p}
function yansit(){const D=SAHA&&SAHA.dz;if(!D||SET.gfx==='l'){SU.uYv.value=0;return}SAHA.yn=(SAHA.yn||0)+1;if(SAHA.yn%2&&SET.gfx!=='h')return;const h=D.position.y;cam.updateMatrixWorld();const p=cam.position,f=cam.getWorldDirection(new THREE.Vector3());if(p.z<h-9999)return;YC.position.set(p.x,2*h-p.y,p.z);YC.up.set(0,1,0);YC.up.applyQuaternion(cam.quaternion);YC.up.y*=1;const up=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion);YC.up.set(-up.x,up.y,-up.z);YC.lookAt(p.x+f.x,2*h-(p.y+f.y),p.z+f.z);YC.near=cam.near;YC.far=cam.far;YC.projectionMatrix.copy(cam.projectionMatrix);YC.projectionMatrixInverse.copy(cam.projectionMatrixInverse);YC.updateMatrixWorld();YC.matrixWorldInverse.copy(YC.matrixWorld).invert();
 SU.uYM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(YC.projectionMatrix).multiply(YC.matrixWorldInverse);
 // su altını kes (eğik yakın düzlem)
 const pl=new THREE.Plane(new THREE.Vector3(0,1,0),-h).applyMatrix4(YC.matrixWorldInverse),c=new THREE.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=YC.projectionMatrix.elements,q=new THREE.Vector4((Math.sign(c.x)+e[8])/e[0],(Math.sign(c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);c.multiplyScalar(2/c.dot(q));e[2]=c.x;e[6]=c.y;e[10]=c.z+1-.003;e[14]=c.w;
 YC.layers.set(2);const o=R.shadowMap.autoUpdate,sp=SKYM.position.clone();R.shadowMap.autoUpdate=false;SKYM.position.copy(YC.position);SKYM.layers.enable(2);sun.layers.enable(2);hemi.layers.enable(2);D.visible=false;const rt=R.getRenderTarget();R.setRenderTarget(YRT);R.clear();R.render(scene,YC);R.setRenderTarget(rt);D.visible=true;SKYM.position.copy(sp);R.shadowMap.autoUpdate=o;SU.uYv.value=1}

function sTabela(x,z,ry,tex,w,h,y){const p=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,y||2.5,8),SM.dir||(SM.dir=M('#9aa1a8',{metalness:.6,roughness:.4})));p.position.set(x,(y||2.5)/2,z);p.castShadow=true;add(p);const s=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:.5,side:THREE.DoubleSide}));s.position.set(x+Math.sin(ry)*.06,y||2.5,z+Math.cos(ry)*.06);s.rotation.y=ry;add(s)}
const sYuv=t=>ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.lineWidth=14;g.strokeStyle='#d92b2b';g.beginPath();g.arc(64,64,52,0,TAU);g.stroke();g.fillStyle='#14171c';g.font='800 58px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,64,68)},1,1);
const sYaya=()=>ctex(128,128,(g,W,H)=>{g.fillStyle='#0b57c6';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.moveTo(64,14);g.lineTo(114,104);g.lineTo(14,104);g.closePath();g.fill();g.fillStyle='#111';g.beginPath();g.arc(64,50,8,0,TAU);g.fill();g.fillRect(58,58,12,26);g.fillRect(52,82,8,16);g.fillRect(68,82,8,16)},1,1);
/* ---- simge yapılar ---- */
const SIMGE={
 istanbul(G,yk){ // asma köprü
  const Y=Yapi(),X0=-560,X1=300,zK=-300,kd=46,kt=118;const ay=[X0+190,X1-190];for(const x of ay)for(const q of [-13,13]){Y.kutu(5,kt,5,'#b9c0c6',x,-6,zK+q);}for(const x of ay)for(const h of [38,72,106])Y.kutu(4,4,26,'#b9c0c6',x,h,zK);Y.kutu(X1-X0,2.6,27,'#a9b0b6',(X0+X1)/2,kd-2,zK);
  const kb=(x)=>{const a=ay[0],b=ay[1];if(x<a)return lerp(kd,kt-6,(x-X0)/(a-X0));if(x>b)return lerp(kd,kt-6,(X1-x)/(X1-b));const t=(x-(a+b)/2)/((b-a)/2);return kd+4+(kt-10-kd)*t*t};for(const q of [-13,13]){const pt=[];for(let x=X0;x<=X1;x+=20)pt.push(new THREE.Vector3(x,kb(x),zK+q));Y.k(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt),90,.75,5),'#8d959c',0,0,0);for(let x=ay[0]+16;x<ay[1];x+=16)Y.kutu(.35,Math.max(.5,kb(x)-kd),.35,'#8d959c',x,kd,zK+q)}
  Y.bit(SM.yapi,G,1,40,0,0,.12).castShadow=false;
  camii(G,190,yk(190,-560)-2,-590,2.1,{k:'#76868f',t:'#c4beb0'}).castShadow=false;camii(G,-96,0,86,.72,{k:'#7a8a92',ry:PI});
  {const K=Yapi();K.sil(8,8.6,40,'#b8a78a',0,0,0,28);K.sil(9.6,8.2,2,'#a89878',0,40,0,28);K.sil(7.6,7.6,8,'#b8a78a',0,42,0,28);for(let i=0;i<14;i++){const a=i/14*TAU;K.kutu(1.5,4,.5,'#39434b',Math.cos(a)*7.6,43.5,Math.sin(a)*7.6,-a+PI/2)}K.kulah(9,17,'#58666e',0,50,0,28);K.bit(SM.yapi,G,1,-330,yk(-330,-640)-1,-640).castShadow=false}
  const t=[];for(let i=0;i<22;i++){const x=300+rnd()*300,z=-610-rnd()*190;t.push([x,yk(x,z)-2,z,18+rnd()*14,70+rnd()*130,18+rnd()*14,rnd()])}for(let i=0;i<9;i++){const x=-260+i*62,z=250+rnd()*80;t.push([x,yk(x,z)-2,z,20,60+rnd()*80,20,.2])}kume(G,evGeo(1),SM.kule,t,['#c7ced4','#aeb9c2','#dfe3e6']);gemi(G,-1.3)},
 ankara(G,yk){const kx=-150,kz=-230,ky=yk(kx,kz);const Y=Yapi();const n=16;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,r=44,x=Math.cos(a)*r,z=Math.sin(a)*r*.7,x2=Math.cos(b)*r,z2=Math.sin(b)*r*.7,L=Math.hypot(x2-x,z2-z);Y.kutu(L,18,3,'#b08d63',(x+x2)/2,-9,(z+z2)/2,-Math.atan2(z2-z,x2-x));Y.kutu(7,24,7,'#a5835a',x,-9,z,-a)}Y.kutu(16,16,12,'#b08d63',4,2,0);Y.sil(.2,.25,22,'#dddddd',4,16,0,8);Y.bit(SM.bazalt,G,1,kx,ky,kz);bayrak(G,kx+4,ky+37,kz,11);
  {const K=Yapi();K.sil(4.6,6.6,84,'#d7dade',0,0,0,24);for(const q of [0,1,2])K.kutu(2.4,84,14,'#c6cbd0',0,0,0,q*PI/3);K.sil(15,6,7,'#c9ced3',0,80,0,32);K.sil(15.6,15.6,5,'#27414f',0,87,0,32);K.sil(12,15,4,'#c9ced3',0,92,0,32);K.kubbe(9,'#33505f',0,96,0,.7);K.sil(.3,.8,22,'#d7dade',0,101,0,8);K.bit(SM.yapi,G,1,170,yk(170,-190)-1,-190)}
  camii(G,30,yk(30,-210)-1,-215,1.5,{t:'#e2dfd6',k:'#8f9ba1',mh:52});const t=[];for(let i=0;i<26;i++){const a=.15+rnd()*1.3,r=230+rnd()*260,x=Math.cos(a)*r,z=Math.sin(a)*r;t.push([x,yk(x,z)-2,z,20+rnd()*14,50+rnd()*90,20+rnd()*14,rnd()*.5])}kume(G,evGeo(1),SM.kule,t,['#c7ced4','#b6bfc7','#e4dccb'])},
 bursa(G,yk){camii(G,-70,0,-92,.82,{cok:1,m:[[-17,15],[17,15]],mh:40,t:'#cdbf9f',k:'#7f8c90'});{const Y=Yapi();Y.sil(11,11,13,'#2f9c93',0,0,0,8);Y.sil(11.6,11.6,1.4,'#e5e0d0',0,13,0,8);Y.sil(8.6,9,4,'#2f9c93',0,14.4,0,16);Y.kubbe(8.6,'#5e7f7d',0,18.4,0,.95);Y.kulah(.3,3,'#d8b24a',0,26,0,8);for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;Y.kutu(3,6,.4,'#e9e4d4',Math.cos(a)*10.2,3,Math.sin(a)*10.2,-a+PI/2);Y.kutu(2.2,4.6,.5,'#26474c',Math.cos(a)*10.25,3.4,Math.sin(a)*10.25,-a+PI/2)}Y.bit(SM.yapi,G,1,34,0,-84)}
  // teleferik
  const Y=Yapi(),p=[];for(let i=0;i<=5;i++){const x=95+i*14,z=-70-i*95,y=yk(x,z);Y.sil(.5,1.1,22,'#c9ced3',x,y,z,8);Y.kutu(9,.8,.8,'#c9ced3',x,y+21,z);p.push(new THREE.Vector3(x,y+21,z))}for(const q of [-4,4])Y.k(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v=>new THREE.Vector3(v.x+q,v.y,v.z))),60,.09,4),'#3a4046',0,0,0);Y.bit(SM.yapi,G,1);SAHA.tel={c:new THREE.CatmullRomCurve3(p),l:[]};for(let i=0;i<8;i++){const K=Yapi();K.kutu(2.6,2.6,2.6,i%2?'#d8262e':'#1557d6',0,-4.6,0);K.kutu(2.7,1.1,2.7,'#1d2a33',0,-3.7,0);K.kutu(.14,2,.14,'#888888',0,-2,0);SAHA.tel.l.push(K.bit(SM.yapi,G,1))}},
 izmir(G,yk){{const Y=Yapi(),t='#e6ddc8';Y.sil(5.4,5.8,1.6,'#cfc5ad',0,0,0,8);Y.sil(4.2,4.2,5,t,0,1.6,0,8);for(let i=0;i<4;i++){const a=i*PI/2+PI/4,x=Math.cos(a)*4.4,z=Math.sin(a)*4.4;Y.sil(1.3,1.3,5.4,t,x,1.6,z,12);Y.kubbe(1.45,'#8a9298',x,7,z,1.1)}Y.kutu(4.4,6,4.4,t,0,6.6,0);Y.kutu(5,.5,5,'#cfc5ad',0,12.4,0);Y.kutu(3.7,4.2,3.7,t,0,12.9,0);for(let i=0;i<4;i++){const a=i*PI/2;Y.k(new THREE.CylinderGeometry(1.15,1.15,.14,24),'#fbfaf4',Math.sin(a)*1.9,15,Math.cos(a)*1.9,a,PI/2);Y.kutu(.12,1,.06,'#15181c',Math.sin(a)*2,15,Math.cos(a)*2,a);Y.kutu(.7,.12,.06,'#15181c',Math.sin(a)*2+Math.cos(a)*.3,15,Math.cos(a)*2-Math.sin(a)*.3,a)}Y.kutu(4.2,.4,4.2,'#cfc5ad',0,17.1,0);Y.sil(1.3,1.6,3.4,t,0,17.5,0,8);Y.kubbe(1.6,'#8a9298',0,20.9,0,1.2);Y.kulah(.16,1.8,'#d8b24a',0,22.7,0,6);Y.bit(SM.yapi,G,1,-26,0,-44.5);OBST.push()}
  camii(G,120,yk(120,60),84,.6,{k:'#7f8d93',m:[[-16,-16],[16,-16]],ry:PI});gemi(G,-1.2)},
 diyarbakir(G,yk){const Y=Yapi(),z0=-66,b=['#55524e','#625e59','#4a4743'];let x=-190,i=0;while(x<190){Y.kutu(24.5,12,5.5,b[i%3],x+12,-.4,z0+Math.sin(x*.012)*5,-Math.cos(x*.012)*.06);for(let q=0;q<12;q++)Y.kutu(1.1,1.5,1.3,b[0],x+1+q*2.05,11.6,z0+2+Math.sin(x*.012)*5);const zz=z0+1.6+Math.sin(x*.012)*5;if(i%3===1){Y.sil(8.5,9.4,17,b[1],x,-.4,zz,26);for(let q=0;q<22;q++){const a=q/22*TAU;Y.kutu(1.3,1.6,.9,b[0],x+Math.cos(a)*8,16.6,zz+Math.sin(a)*8,-a+PI/2)}Y.sil(8.62,8.7,.7,'#8a8274',x,10,zz,26)}else{Y.kutu(9,15,9,b[2],x,-.4,zz);for(let q=-2;q<=2;q++)for(const s of [-1,1]){Y.kutu(1.1,1.5,1,b[0],x+q*2,14.6,zz+s*4);Y.kutu(1,1.5,1.1,b[0],x+s*4,14.6,zz+q*2)}Y.kutu(1,2.6,.4,'#121211',x,7,zz+4.45)}x+=24;i++}
  // kapı
  Y.kutu(12,13,8,b[1],12,-.4,z0+3);Y.kutu(5,6.4,.6,'#0c0c0c',12,0,z0+7);Y.k(new THREE.CylinderGeometry(2.5,2.5,.6,24),'#0c0c0c',12,6.4,z0+7,0,PI/2);Y.kutu(7,.7,.8,'#a59b88',12,9.4,z0+7);Y.bit(SM.bazalt,G,1);
  {const K=Yapi();K.kutu(5.4,30,5.4,'#4a4845',0,3,0);for(let q=0;q<6;q++)K.kutu(5.6,1,5.6,'#cfc6b2',0,6+q*4.4,0);for(const a of [-2,2])for(const c of [-2,2])K.sil(.45,.5,3,'#4a4845',a,0,c,10);K.kutu(6.6,1.2,6.6,'#3a3937',0,33,0);K.sil(1.7,1.7,5,'#4a4845',0,34,0,12);K.kulah(2,5,'#5d666b',0,39,0,12);K.bit(SM.bazalt,G,1,-60,0,-96)}
  camii(G,70,0,-112,.85,{t:'#5a5754',k:'#7b8589',m:[[-17,15]],mh:42});
  {const K=Yapi();for(let q=0;q<10;q++){const X=q*15-70;K.kutu(5,11,9,b[1],X,-6,0);K.k(new THREE.TorusGeometry(5.6,1.6,8,18,PI),b[2],X+7.5,1.4,0,0);K.kutu(15.2,3,8,b[1],X+7.5,6.6,0)}K.bit(SM.bazalt,G,1,220,2,150,-.5)}},
 siirt(G,yk){{const Y=Yapi(),t='#b98a5c',f='#2ba3a0';Y.kutu(5.6,9,5.6,'#c9a77b',0,0,0);Y.kutu(5.9,.6,5.9,f,0,8.6,0);Y.sil(2.05,2.45,24,t,0,9,0,22);for(let q=0;q<7;q++){Y.sil(2.52-q*.06,2.54-q*.06,.55,f,0,11+q*3,0,22);for(let j=0;j<14;j++){const a=j/14*TAU+q*.22,r=2.42-q*.055;Y.k(new THREE.BoxGeometry(.5,.5,.12),f,Math.cos(a)*r,12.6+q*3,Math.sin(a)*r,-a+PI/2,0,0)}}Y.sil(3,2.1,1,t,0,33,0,22);Y.sil(3,3,.9,f,0,34,0,22);Y.sil(1.5,1.6,4.4,t,0,34.6,0,18);Y.kubbe(1.7,'#c9a77b',0,39,0,1.1);const m=Y.bit(SM.yapi,G,1.1,36,0,-76);m.rotation.z=.045}
  camii(G,66,0,-88,.7,{cok:1,m:[],t:'#d6c6a4',k:'#cbbd9c'});
  // cas evler: beyaz alçı, kemerli pencere, daralan gövde
  for(let i=0;i<9;i++){const Y=Yapi(),w=11+rnd()*5,h=9+rnd()*5,d=10+rnd()*4,c=['#efe9da','#e6dcc6','#f4efe3'][i%3];const g=new THREE.CylinderGeometry(.66*w/1.0,.74*w,h,4);g.rotateY(PI/4);g.scale(1,1,d/w);const gd=g.toNonIndexed();gd.computeVertexNormals();Y.k(gd,c,0,h/2,0);Y.kutu(w*.97,.5,d*.97,'#cfc3a8',0,h,0);for(const kt of h>11?[2.4,6.6]:[3.6])for(let q=-1;q<=1;q++)for(const s of [-1,1]){const zz=s*(d*.5+.12+(1-kt/h)*d*.02);Y.kutu(1.3,2,.35,'#2c3338',q*w*.27,kt,zz);Y.k(new THREE.CylinderGeometry(.65,.65,.35,14),'#2c3338',q*w*.27,kt+2,zz,0,PI/2);Y.kutu(1.9,.2,.6,'#d9cfb6',q*w*.27,kt-.25,zz)}Y.kutu(w*.3,2.2,d*.3,c,w*.18,h,-d*.12);const x=-112+i*17.5,q=-70-(i%2)*19;if(x>18&&x<90)continue;Y.bit(SM.yapi,G,1,x,yk(x,q)-.2,q,(rnd()-.5)*.3)}}};
function bayrak(G,x,y,z,s){const t=ctex(384,256,(g,W,H)=>{g.fillStyle='#e30a17';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(128,128,64,0,TAU);g.fill();g.fillStyle='#e30a17';g.beginPath();g.arc(144,128,51,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();for(let i=0;i<5;i++){const a=PI+i*TAU*2/5;g.lineTo(212+Math.cos(a)*32,128+Math.sin(a)*32)}g.fill()},1,1);const g=new THREE.PlaneGeometry(s*1.5,s,16,6);g.translate(s*.75,0,0);const m=new THREE.Mesh(g,zen(new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.8}),{k:'byr',v:'transformed.z+=sin(position.x*1.1-uT*4.2)*.12*position.x*.5;transformed.y-=position.x*position.x*.006;'}));m.position.set(x,y-s/2,z);m.castShadow=true;m.frustumCulled=false;add(m);m.userData.guide=1;return m}
function gemi(G,y){SAHA.gemi=[];for(let i=0;i<3;i++){const Y=Yapi(),s=new THREE.Shape();s.moveTo(-24,-5);s.lineTo(17,-5);s.quadraticCurveTo(25,-4,29,0);s.quadraticCurveTo(25,4,17,5);s.lineTo(-24,5);s.lineTo(-24,-5);const g=new THREE.ExtrudeGeometry(s,{depth:3.4,bevelEnabled:false});g.rotateX(-PI/2);Y.k(g,'#f3f4f2',0,-.8,0);Y.kutu(44,.5,10.1,i?'#1d5fa8':'#d8262e',-2,1.2,0);Y.kutu(36,3,8.4,'#fafaf7',-3,2.6,0);Y.kutu(36.2,1.1,8.6,'#23343f',-3,3.8,0);Y.kutu(28,2.7,7.4,'#fafaf7',-2,5.6,0);Y.kutu(28.2,1,7.6,'#23343f',-2,6.6,0);Y.kutu(6,2.4,6,'#fafaf7',9,8.3,0);Y.sil(1.5,1.8,5,'#e0a21a',-6,8.3,0,14);Y.sil(1.55,1.55,1,'#15181c',-6,12.6,0,14);const m=Y.bit(SM.yapi,G,1,-200+i*180,y,-150-i*78,i%2?PI:0);m.castShadow=false;SAHA.gemi.push(m)}}
/* ---- parçacık: toz / su serpintisi / yaprak ---- */
function parcaKur(G){const n=SET.gfx==='l'?70:190,g=new THREE.BufferGeometry();const a={p:new Float32Array(n*3).fill(-99),o:new Float32Array(n),s:new Float32Array(n)};g.setAttribute('position',new THREE.BufferAttribute(a.p,3));g.setAttribute('op',new THREE.BufferAttribute(a.o,1));g.setAttribute('bz',new THREE.BufferAttribute(a.s,1));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{r:{value:new THREE.Color('#cdb58c')},t:{value:isikDoku()},h:{value:innerHeight*pr()}},vertexShader:'attribute float op,bz;varying float vA;uniform float h;void main(){vA=op;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=bz*h/max(-q.z,.4);gl_Position=projectionMatrix*q;}',fragmentShader:'uniform sampler2D t;uniform vec3 r;varying float vA;void main(){float a=texture2D(t,gl_PointCoord).r;gl_FragColor=vec4(r,a*vA);\n#include <encodings_fragment>\n}'});const p=new THREE.Points(g,m);p.frustumCulled=false;p.renderOrder=5;G.add(p);SAHA.pr={g,m,a,n,i:0,v:new Float32Array(n*3),y:new Float32Array(n),b:0}}
function parcaTick(dt){const P=SAHA.pr;if(!P||!V)return;const v=Math.abs(V.v),wet=SU.uWet.value>.5,tz=SAHA.S.toz;const guc=wet?ss(2.2,9,v):tz*ss(4,12,v)*.3;P.m.uniforms.r.value.set(wet?'#dfe8ee':'#cdb58c').convertSRGBToLinear();P.m.uniforms.h.value=canvas.height*1.05;P.b+=dt*guc*110;while(P.b>1){P.b--;const i=P.i=(P.i+1)%P.n,s=P.i%2?1:-1,q=local(V,s*.72,1.35),f=fwd(V.a);P.a.p.set([q[0]+(Math.random()-.5)*.3,V.y+.12,q[1]+(Math.random()-.5)*.3],i*3);P.v.set([f[0]*V.v*.35+(Math.random()-.5)*1.2,wet?1.4+Math.random()*1.6:.5+Math.random()*.6,f[1]*V.v*.35+(Math.random()-.5)*1.2],i*3);P.y[i]=1}
 for(let i=0;i<P.n;i++){if(P.y[i]<=0){P.a.o[i]=0;continue}P.y[i]-=dt*(wet?1.7:.8);for(let j=0;j<3;j++)P.a.p[i*3+j]+=P.v[i*3+j]*dt;P.v[i*3+1]-=(wet?4.6:.25)*dt;P.v[i*3]*=1-dt;P.v[i*3+2]*=1-dt;if(P.a.p[i*3+1]<.03)P.a.p[i*3+1]=.03;P.a.o[i]=Math.max(0,P.y[i])*(wet?.34:.06);P.a.s[i]=(wet?.3:.4)+(1-P.y[i])*(wet?.8:1.1)}for(const k of ['position','op','bz'])P.g.attributes[k].needsUpdate=true}

/* =================== YOL AĞI: kıvrımlı sokaklar, dönel kavşak, ışıklar =================== */
const rastgele=s=>{s=(s*7919+17)%2147483647;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}};
function yolAgi(S){const rg=rastgele(S.no),K=S.by,NX=K+3,NZ=K>2?4:K>1?4:3,X=[0],Z=[0];for(let i=1;i<NX;i++)X.push(X[i-1]+92+rg()*30);for(let i=1;i<NZ;i++)Z.push(Z[i-1]+88+rg()*22);const cx=X[NX-1]/2,cz=Z[NZ-1]/2;
 const D=[],E=[],id=(i,j)=>j*NX+i,jb=1+(rg()*(NZ-2)|0),ri=1+(rg()*(NX-2)|0);
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const ic=i>0&&i<NX-1&&j>0&&j<NZ-1;D.push({x:X[i]-cx+(j?(rg()-.5)*(ic?20:12):(rg()-.5)*8),z:Z[j]-cz+(j?(rg()-.5)*(ic?18:10):0),i,j,k:[],r:i===ri&&j===jb?17:0,ot:0})}
 const yol=(a,b,t,bl)=>{const A=D[a],B=D[b],dx=B.x-A.x,dz=B.z-A.z,L=Math.hypot(dx,dz),nx=-dz/L,nz=dx/L;let e=(rg()-.5)*22;if(t==='h'&&A.j===0)e=rg()*13;if(t==='h'&&A.j===NZ-1)e=-Math.abs(e);if(bl)e*=.5;const p=[];for(let q=0;q<=18;q++){const s=q/18,k=Math.sin(PI*s);p.push([A.x+dx*s+nx*e*k*k,A.z+dz*s+nz*e*k*k])}const o={no:E.length,a,b,t,p,hw:bl?8.2:5.5,bl:!!bl,c:[0,0]};polyHaz(o);E.push(o);D[a].k.push(o);D[b].k.push(o);return o};
 const H=[],Vv=[];for(let j=0;j<NZ;j++){H.push([]);for(let i=0;i<NX-1;i++)H[j].push(yol(id(i,j),id(i+1,j),'h',j===jb))}for(let i=0;i<NX;i++){Vv.push([]);for(let j=0;j<NZ-1;j++)Vv[i].push(yol(id(i,j),id(i,j+1),'v',false))}
 // bazı ara sokakları kaldır: T kavşaklar
 const kal=[];for(let n=0;n<K+1;n++){const i=1+(rg()*(NX-2)|0),j=(rg()*(NZ-1)|0);if(i===ri||kal.some(q=>Math.abs(q[0]-i)<2&&q[1]===j))continue;const e=Vv[i][j];kal.push([i,j]);e.yok=1;for(const d of[D[e.a],D[e.b]])d.k.splice(d.k.indexOf(e),1)}
 const Y=(e,t)=>({e,t}),ada=[];for(let j=0;j<NZ-1;j++)for(let i=0;i<NX-1;i++){if(kal.some(q=>q[0]===i&&q[1]===j))continue;const c=kal.some(q=>q[0]===i+1&&q[1]===j),s=c?i+1:i;const L=[Y(H[j][i],0)];if(c)L.push(Y(H[j][i+1],0));L.push(Y(Vv[s+1][j],0));if(c)L.push(Y(H[j+1][i+1],1));L.push(Y(H[j+1][i],1),Y(Vv[i][j],1));ada.push({L,i,j,c})}
 const dis=[];for(let i=0;i<NX-1;i++)dis.push(Y(H[0][i],0));for(let j=0;j<NZ-1;j++)dis.push(Y(Vv[NX-1][j],0));for(let i=NX-2;i>=0;i--)dis.push(Y(H[NZ-1][i],1));for(let j=NZ-2;j>=0;j--)dis.push(Y(Vv[0][j],1));
 for(const a of ada)a.p=halka(D,a.L,1);const dp=halka(D,dis,-1);
 for(const e of E)if(!e.yok)for(const q of[0,1]){const d=D[q?e.b:e.a];e.k=e.k||[0,0];e.k[q]=d.r?d.r+1.2:Math.max(e.c[q],7)+(d.k.length>2?4.4:.6)}
 for(const d of D)d.ot=d.r?'d':d.k.length>3?'i':d.k.length===3?(rg()<.45&&K>1?'i':'t'):'k';
 return {D,E:E.filter(e=>!e.yok),ada,dis,dp,X,Z,NX,NZ,jb,ri,hx:cx+6,hz:cz,rg}}
function polyHaz(o){const p=o.p,n=p.length;o.n=p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]});o.s=[0];for(let i=1;i<n;i++)o.s.push(o.s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));o.L=o.s[n-1];return o}
// yol üzerinde s uzaklığı, o yana kayma → [x,z,dx,dz]
function yer(e,s,o){const S=e.s;s=clamp(s,0,e.L);let i=1;while(i<S.length-1&&S[i]<s)i++;const k=(s-S[i-1])/Math.max(1e-6,S[i]-S[i-1]),a=e.p[i-1],b=e.p[i],m=e.n[i-1],n=e.n[i],nx=lerp(m[0],n[0],k),nz=lerp(m[1],n[1],k),l=Math.hypot(nx,nz)||1;return [a[0]+(b[0]-a[0])*k+nx/l*o,a[1]+(b[1]-a[1])*k+nz/l*o,nz/l,-nx/l]}
// yön duyarlı: dir=0 a→b, 1 b→a; sağ pozitif
const yerY=(e,dir,s,o)=>{const q=dir?yer(e,e.L-s,-o):yer(e,s,o);return dir?[q[0],q[1],-q[2],-q[3]]:q};
function yolda(e,x,z){let bd=1e9,r=null;for(let i=1;i<e.p.length;i++){const a=e.p[i-1],b=e.p[i],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz,t=clamp(((x-a[0])*dx+(z-a[1])*dz)/l2,0,1),px=a[0]+dx*t-x,pz=a[1]+dz*t-z,d=px*px+pz*pz;if(d<bd){bd=d;const l=Math.sqrt(l2);r=[e.s[i-1]+l*t,(-px*-dz+-pz*dx)/l,dx/l,dz/l]}}r.d=Math.sqrt(bd);return r}
// yolların kenarından geçen kapalı çizgi (adalar ve dış sınır)
function halka(D,L,y,ek){ek=ek||0;const n=L.length,O=[];const uc=L.map(q=>{const e=q.e,t=q.t,m=e.p.length-1,A=t?e.p[m]:e.p[0],A2=t?e.p[m-1]:e.p[1],B=t?e.p[0]:e.p[m],B2=t?e.p[1]:e.p[m-1],u=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l]};return {bas:u(A,A2),son:u(B2,B),d0:t?e.b:e.a,d1:t?e.a:e.b}});
 const K=L.map(()=>[0,0]),ara=[];for(let i=0;i<n;i++){const j=(i+1)%n,d=D[uc[i].d1],o1=y*(L[i].e.hw+ek),o2=y*(L[j].e.hw+ek);if(d.r&&y>0){const R=d.r+ek;K[i][1]=Math.sqrt(R*R-o1*o1);K[j][0]=Math.sqrt(R*R-o2*o2);ara.push({r:R,d});continue}
  const d1=uc[i].son,d2=uc[j].bas,n1=[-d1[1],d1[0]],n2=[-d2[1],d2[0]],nn=n1[0]*n2[0]+n1[1]*n2[1],q=d1[0]*n2[0]+d1[1]*n2[1],w=d2[0]*n1[0]+d2[1]*n1[1];if(Math.abs(q)<.3){K[i][1]=K[j][0]=3;ara.push({});continue}const c1=(nn*o1-o2)/q,c2=(o1-nn*o2)/w,rr=y>0?Math.max(3,6.5-ek):7;K[i][1]=c1+rr;K[j][0]=c2+rr;ara.push({c:[d.x+n1[0]*o1-d1[0]*c1,d.z+n1[1]*o1-d1[1]*c1]})}
 const P=[];for(let i=0;i<n;i++){const e=L[i].e,t=L[i].t,o=y*(e.hw+ek),k0=Math.max(.5,K[i][0]),k1=Math.max(.5,K[i][1]);if(!ek){e.c[t?1:0]=Math.max(e.c[t?1:0],K[i][0]);e.c[t?0:1]=Math.max(e.c[t?0:1],K[i][1])}const m=Math.max(4,Math.round(e.L/6)),bas=P.length;for(let q=0;q<=m;q++){const s=lerp(k0,e.L-k1,q/m),w=yerY(e,t,s,o);P.push([w[0],w[1]])}
  const a=ara[i],j=(i+1)%n,s=P[P.length-1],o2=y*(L[j].e.hw+ek),b=yerY(L[j].e,L[j].t,Math.max(.5,K[j][0]),o2);if(a.r){let f0=Math.atan2(s[1]-a.d.z,s[0]-a.d.x),f1=Math.atan2(b[1]-a.d.z,b[0]-a.d.x);let df=f1-f0;while(df>PI)df-=TAU;while(df<-PI)df+=TAU;for(let q=1;q<8;q++)P.push([a.d.x+Math.cos(f0+df*q/8)*a.r,a.d.z+Math.sin(f0+df*q/8)*a.r])}
  else if(a.c)for(let q=1;q<7;q++){const k=q/7,m1=1-k;P.push([0,1].map(v=>m1*m1*s[v]+2*m1*k*a.c[v]+k*k*b[v]))}}
 return P}
const icinde=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const kutuP=P=>{const b=[1e9,1e9,-1e9,-1e9];for(const p of P){b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1])}return b};
/* ---- düz yüzey, bordür, şerit ağları ---- */
function yuzey(P,y,mat,olc){const v=P.map(p=>new THREE.Vector2(p[0],p[1])),F=THREE.ShapeUtils.triangulateShape(v,[]),A=[],N=[],U=[],I=[];olc=olc||7;for(const p of P){A.push(p[0],y,p[1]);N.push(0,1,0);U.push(p[0]/olc,p[1]/olc)}for(const f of F){const [a,b,c]=f.map(i=>P[i]),k=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);k<0?I.push(f[0],f[1],f[2]):I.push(f[0],f[2],f[1])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,mat);m.receiveShadow=true;return m}
function Serit(){const P=[],N=[],U=[];const o={dort(a,b,c,d,y,n){for(const q of[a,c,b,a,d,c]){P.push(q[0],q[2]===undefined?y:q[2],q[1]);N.push(n?n[0]:0,n?n[1]:1,n?n[2]:0);U.push(q[0]/3,q[1]/3)}},
 // e boyunca s0..s1, o yana, w kalın, kesik uzunluğu
 yol(e,s0,s1,of,w,kes,y){y=y||.014;let s=s0;while(s<s1-.05){const b=Math.min(s1,s+(kes||5)),q0=yer(e,s,of-w/2),q1=yer(e,b,of-w/2),q2=yer(e,b,of+w/2),q3=yer(e,s,of+w/2);for(const q of[q0,q1,q2,q3])q.length=2;o.dort(q0,q1,q2,q3,y);s=kes?b+kes*1.4:b}},
 en(e,s,o0,o1,w,y){const a=yer(e,s-w/2,o0),b=yer(e,s+w/2,o0),c=yer(e,s+w/2,o1),d=yer(e,s-w/2,o1);for(const q of[a,b,c,d])q.length=2;o.dort(a,b,c,d,y||.014)},
 halka(Q,y0,y1,ic,t){/* bordür: yan yüz + üst şerit */const n=Q.length;for(let i=0;i<n;i++){const a=Q[i],b=Q[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)continue;const nx=-(b[1]-a[1])/l*ic,nz=(b[0]-a[0])/l*ic;const A=[a[0],a[1],y0],B=[b[0],b[1],y0],C=[b[0],b[1],y1],D=[a[0],a[1],y1];o.dort(A,B,C,D,0,[-nx,0,-nz]);o.dort(D,C,B,A,0,[-nx,0,-nz]);const p=Q[(i+n-1)%n],r=Q[(i+2)%n],nn=(u,v)=>{const k=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return [-(v[1]-u[1])/k*ic,(v[0]-u[0])/k*ic]},n0=nn(p,b),n1=nn(a,r);o.dort([a[0],a[1]],[b[0],b[1]],[b[0]+n1[0]*t,b[1]+n1[1]*t],[a[0]+n0[0]*t,a[1]+n0[1]*t],y1+.004);o.dort([a[0]+n0[0]*t,a[1]+n0[1]*t],[b[0]+n1[0]*t,b[1]+n1[1]*t],[b[0],b[1]],[a[0],a[1]],y1+.004)}},
 bit(mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.userData.guide=1;return m}};return o}
/* ---- trafik: şeritler ve kavşak geçişleri ---- */
const cizgiH=p=>{const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return {p,s,L:s[s.length-1]}};
const cizgiAt=(c,s)=>{s=clamp(s,0,c.L);let i=1;while(i<c.s.length-1&&c.s[i]<s)i++;const a=c.p[i-1],b=c.p[i],l=Math.max(1e-6,c.s[i]-c.s[i-1]),k=(s-c.s[i-1])/l,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,Math.atan2(-dx,-dz)]};
function trafikKur(A){A.S=[];const sr=(e,y)=>e.bl?[2.75,5.95]:[1.75];
 for(const e of A.E){e.yo=[];for(const y of[0,1]){const k0=e.k[y],k1=e.k[1-y],bas=y?e.b:e.a,son=y?e.a:e.b,Y={e,y,bas,son,k0,k1,dur:e.L-k1,l:[]};for(const o of sr(e,y)){const p=[],m=Math.max(3,Math.round((e.L-k0-k1)/7));for(let q=0;q<=m;q++){const w=yerY(e,y,lerp(k0,e.L-k1,q/m),o);p.push([w[0],w[1]])}Y.l.push(Object.assign(cizgiH(p),{o,Y}))}e.yo.push(Y);A.S.push(Y)}}
 for(const d of A.D)d.g=[];
 for(const Y of A.S){Y.c=[];const d=A.D[Y.son];for(const Z of A.S){if(Z.bas!==Y.son||(Z.e===Y.e&&d.k.length>1))continue;const u=yerY(Y.e,Y.y,Y.dur,0),v=yerY(Z.e,Z.y,Z.k0,0),ac=Math.atan2(u[2]*v[3]-u[3]*v[2],u[2]*v[2]+u[3]*v[3]),yon=Z.e===Y.e?'u':ac>.7?'r':ac<-.7?'l':'s';
   const l0=Y.l[yon==='l'||yon==='u'?0:Y.l.length-1],l1=Z.l[yon==='l'||yon==='u'?0:Z.l.length-1],P=l0.p[l0.p.length-1],Q=l1.p[0];let p=[];
   if(d.r){const R=12.4,f0=Math.atan2(P[1]-d.z,P[0]-d.x)-.42,f1=Math.atan2(Q[1]-d.z,Q[0]-d.x)+.42;let df=f1-f0;while(df>-.15)df-=TAU;const K=[P];const m=Math.max(2,Math.ceil(-df*R/3));for(let q=0;q<=m;q++)K.push([d.x+Math.cos(f0+df*q/m)*R,d.z+Math.sin(f0+df*q/m)*R]);K.push(Q);const cr=new THREE.CatmullRomCurve3(K.map(w=>new THREE.Vector3(w[0],0,w[1])),false,'centripetal');p=cr.getPoints(K.length*3).map(w=>[w.x,w.z])}
   else{const h=Math.hypot(Q[0]-P[0],Q[1]-P[1])*(yon==='s'?.35:.52);for(let q=0;q<=12;q++){const k=q/12,m=1-k;p.push([0,1].map(i=>m*m*m*P[i]+3*m*m*k*(P[i]+u[2+i]*h)+3*m*k*k*(Q[i]-v[2+i]*h)+k*k*k*Q[i]))}}
   const c=Object.assign(cizgiH(p),{Y,Z,d,yon,l0,l1,g:1});Y.c.push(c);d.g.push(c)}}
 for(const d of A.D)for(const a of d.g){a.x=new Set();for(const b of d.g){if(a===b||a.Y===b.Y)continue;let k=false;for(const p of a.p){for(const q of b.p)if((p[0]-q[0])**2+(p[1]-q[1])**2<6.2){k=true;break}if(k)break}if(k)a.x.add(b)}}}
const isikD=(d,t)=>{const p=(t+d.x*.07+500)%30;return {h:p<11?2:p<13.4?1:0,v:p<15?0:p<26?2:p<28.4?1:0}};
function rotaBul(A,Y,hY){const n=A.S.length,dm=new Map([[Y,0]]),on=new Map(),ac=new Set(A.S);while(ac.size){let b=null;for(const s of ac)if(dm.has(s)&&(!b||dm.get(s)<dm.get(b)))b=s;if(!b)break;ac.delete(b);if(b===hY)break;for(const c of b.c){if(c.yon==='u')continue;const w=dm.get(b)+c.L+c.Z.e.L+(c.yon==='l'?14:c.yon==='r'?6:0);if(!dm.has(c.Z)||w<dm.get(c.Z)){dm.set(c.Z,w);on.set(c.Z,c)}}}const r=[];let q=hY;while(q!==Y&&on.has(q)&&r.length<n){const c=on.get(q);r.unshift(c);q=c.Y}return q===Y?r:null}

/* =================== SİMGELER =================== */
const TAS={a:'#cfc3a6',k:'#b08d63',g:'#8f8a80',b:'#4a4744',s:'#d8c49a'};
function kaleYap(G,x,y,z,s,r,n){const Y=Yapi();n=n||14;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,R=40,p=[Math.cos(a)*R,Math.sin(a)*R*.72],q=[Math.cos(b)*R,Math.sin(b)*R*.72],L=Math.hypot(q[0]-p[0],q[1]-p[1]);Y.kutu(L,20,3,r,(p[0]+q[0])/2,-10,(p[1]+q[1])/2,-Math.atan2(q[1]-p[1],q[0]-p[0]));for(let k=0;k<L/2.4;k++){const t=(k+.5)/(L/2.4);Y.kutu(1.2,1.4,3.2,r,p[0]+(q[0]-p[0])*t,10,p[1]+(q[1]-p[1])*t,-Math.atan2(q[1]-p[1],q[0]-p[0]))}i%2?Y.sil(4.2,4.8,26,r,p[0],-10,p[1],14):Y.kutu(7.5,25,7.5,r,p[0],-10,p[1],-a)}Y.kutu(17,18,13,r,4,0,0);Y.kutu(9,9,9,r,-12,0,5);Y.sil(.2,.25,16,'#dddddd',4,18,0,8);Y.bit(SM.bazalt,G,s,x,y,z);bayrak(G,x+4*s,y+33*s,z,8*s)}
function konak(G,L,rn){for(const [x,y,z,ry,s] of L){const Y=Yapi(),w=9.5,d=8.5,c=rn?['#d8694a','#e0b04a','#5f93b0','#7fa86a','#c97a8c'][Math.abs(Math.round(x))%5]:'#f1ebdc',t='#5a3c26';Y.kutu(w,3.2,d,'#b7ab95',0,-1,0);Y.kutu(w+.2,3,d+.2,c,0,2.2,0);Y.kutu(w+1.5,3,d+1.5,c,0,5.2,0);for(const h of[2.2,5.1,8.1])Y.kutu(w+(h>5?1.7:.4),.22,d+(h>5?1.7:.4),t,0,h,0);for(const h of[2.7,5.8]){const e=h>5?.85:.2;for(let q=-1;q<=1;q++)for(const k of[-1,1]){Y.kutu(1.15,1.75,.16,t,q*2.8,h,k*(d/2+e));Y.kutu(.85,1.45,.2,'#2b3a45',q*2.8,h+.15,k*(d/2+e));Y.kutu(.16,1.75,1.15,t,k*(w/2+e),h,q*2.5);Y.kutu(.2,1.45,.85,'#2b3a45',k*(w/2+e),h+.15,q*2.5)}}const g=new THREE.ConeGeometry(8.6,2.6,4);g.rotateY(PI/4);const q=g.toNonIndexed();q.computeVertexNormals();Y.k(q,SAHA.S.kis?'#e8edf2':'#a4502f',0,9.6,0);Y.kutu(.9,1.8,.9,'#b7ab95',2.4,9.6,1);Y.bit(SM.yapi,G,s||1,x,y,z,ry)}}
function asmaK(G,z,c,kt){const Y=Yapi(),X0=-600,X1=420,kd=36,ay=[X0+240,X1-240];for(const x of ay)for(const q of[-12,13])Y.kutu(5,kt,5,c,x,-6,z+q);for(const x of ay)for(const h of[36,kt*.62,kt-10])Y.kutu(4,4,26,'#e9ecee',x,h,z);Y.kutu(X1-X0,2.4,26,'#c9ced2',(X0+X1)/2,kd-2,z);const kb=x=>{const a=ay[0],b=ay[1];if(x<a)return lerp(kd,kt-6,(x-X0)/(a-X0));if(x>b)return lerp(kd,kt-6,(X1-x)/(X1-b));const t=(x-(a+b)/2)/((b-a)/2);return kd+4+(kt-10-kd)*t*t};for(const q of[-12,13]){const p=[];for(let x=X0;x<=X1;x+=20)p.push(new THREE.Vector3(x,kb(x),z+q));Y.k(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),90,.75,5),'#dfe3e6',0,0,0);for(let x=ay[0]+16;x<ay[1];x+=16)Y.kutu(.35,Math.max(.5,kb(x)-kd),.35,'#c5cace',x,kd,z+q)}Y.bit(SM.yapi,G,1).castShadow=false}
function tasKopru(G,x,z0,z1,r){const Y=Yapi(),L=z0-z1,n=Math.max(3,Math.round(L/14)),w=L/n;for(let i=0;i<n;i++){const z=z0-w*(i+.5),k=1-Math.abs((i+.5)/n*2-1),h=2.2+k*2.4;Y.k(new THREE.TorusGeometry(w*.36,1.3,8,16,PI),r,0,-1.6,0,PI/2);const q=Y;q.kutu(8,h-.4,w,r,0,2.2,0)}
 const K=Yapi();for(let i=0;i<=n;i++){K.kutu(9,8,3.4,r,0,-6,z0-w*i);if(i<n){const z=z0-w*(i+.5),k=1-Math.abs((i+.5)/n*2-1);const s=new THREE.Shape();const R=w/2-1.6;s.moveTo(-w/2,-1);s.lineTo(-w/2,4.6+k*2.4);s.lineTo(w/2,4.6+k*2.4);s.lineTo(w/2,-1);s.lineTo(R,-1);s.absarc(0,-1,R,0,PI,false);s.lineTo(-w/2,-1);const g=new THREE.ExtrudeGeometry(s,{depth:8,bevelEnabled:false,curveSegments:12});g.rotateY(PI/2);K.k(g,r,-4,0,z);for(const q of[-3.8,3.8])K.kutu(.5,1,w,r,q,4.6+k*2.4,z)}}K.bit(SM.bazalt,G,1,x,0,0)}
function volkan(S,x,z,r,h){S.tp.push([x,z,r,h,1]);S.dagKar=1}
const UZT={kale:(S,x,z)=>S.tp.push([x,z,48,34]),kaya:(S,x,z)=>S.tp.push([x,z,26,74]),urfakale:(S,x,z)=>S.tp.push([x,z,46,30]),vankale:(S,x,z)=>{for(let i=-3;i<=3;i++)S.tp.push([x+i*34,z+i*6,20,34-Math.abs(i)*4])},agri:S=>{volkan(S,-620,-560,520,400);volkan(S,-190,-700,280,210)},erciyes:S=>volkan(S,-540,-560,560,390),hasan:S=>{volkan(S,-560,-540,430,300);volkan(S,-250,-720,260,190)},spil:S=>volkan(S,-430,-420,420,240),nemrut:(S,x,z)=>S.tp.push([x,z,95,66,1]),mardin:(S,x,z)=>S.tp.push([x,z,60,58]),daglar:S=>{volkan(S,-700,-420,430,300);volkan(S,-330,-820,420,330);volkan(S,240,-860,420,280)},manastir:(S,x,z)=>S.tp.push([x,z,40,70])};
const UZ={eski(G){const o=SAHA.S.o,dz=-(SAHA.hz-({istanbul:36,ankara:46,bursa:40,izmir:38,diyarbakir:42,siirt:44})[o]),Q=new THREE.Group();Q.position.z=dz;G.add(Q);const b=BUILD;BUILD=Q;const yk=SAHA.yk;SIMGE[o](Q,(x,z)=>Math.max(-7,yk(x,z+dz)));BUILD=b},
 kale:(G,x,z,y,S)=>kaleYap(G,x,y,z,.95,S.tas?(S.no===36?TAS.b:TAS.s):TAS.k),kaya:(G,x,z,y,S)=>kaleYap(G,x,y,z,.5,TAS.g,10),
 urfakale(G,x,z,y){kaleYap(G,x,y,z,.95,TAS.s);const Y=Yapi();for(const q of[-9,9]){Y.sil(1.1,1.3,17,TAS.a,q,0,0,14);Y.kutu(3.4,2,3.4,TAS.a,q,17,0)}Y.bit(SM.yapi,G,1.2,x+8,y+4,z+18)},
 vankale(G,x,z,y,S){const Y=Yapi();for(let i=-4;i<=4;i++)Y.kutu(27,i%2?13:9,4,TAS.k,i*25,-3+(4-Math.abs(i))*1.2,Math.sin(i)*3,.1);Y.kutu(12,20,12,TAS.k,30,0,0);minare(Y,-30,0,24,1.1,TAS.k);Y.bit(SM.bazalt,G,1,x,y-4,z)},
 agri(){},erciyes(){},hasan(){},spil(){},daglar(){},
 nemrut(G,x,z,y){const Y=Yapi(),r='#b9ab90';for(let i=0;i<6;i++){const X=i*8.5-21;Y.kutu(6.5,4,5,r,X,0,0);Y.kutu(5.6,7,4,r,X,4,-1);Y.kutu(1.6,5,4.4,r,X-2.6,3.6,1);Y.kutu(1.6,5,4.4,r,X+2.6,3.6,1);Y.k(new THREE.SphereGeometry(2,14,12).scale(1,1.25,1),r,X,13.2,-.6);Y.kulah(1.9,4,r,X,14.6,-.6,14);Y.kutu(.7,1,.7,r,X,12.4,1.3);Y.kutu(1.6,1.4,.7,r,X,11,1.1)}for(const q of[-32,32]){Y.sil(1.3,1.5,15,r,q,0,6,14);Y.kutu(3.6,3.4,3.6,r,q,15,6)}Y.bit(SM.yapi,G,1.35,x,SAHA.yk(x,z+42)-1,z+42)},
 mardin(G,x,z,y){const L=[];for(let k=0;k<8;k++)for(let i=-11;i<=11;i++){const X=x+i*11.5+(k%2)*5,Z=z+130-k*13;L.push([X,SAHA.yk(X,Z)-2,Z,10+rnd()*3,7+rnd()*5,9.5+rnd()*2,0])}kume(G,evGeo(1),SM.ev,L,['#d9c190','#cdb27c','#e2cd9f','#c9ad7a']);const Y=Yapi();minare(Y,0,0,34,1.4,'#d2b883');Y.kutu(22,9,18,'#d2b883',12,0,0);Y.kubbe(5,'#cbb07b',12,9,0,1.2);Y.kubbe(3,'#cbb07b',3,9,4,1.2);Y.bit(SM.yapi,G,1,x-20,SAHA.yk(x-20,z+84),z+84)},
 taskopru(G,x,z,y,S){const h=SAHA.hz;if(S.su==='n')tasKopru(G,-SAHA.hx*.28,-h-7,-h-72,S.tas?TAS.g:TAS.a);else tasKopru(G,x,-h-22,-h-80,TAS.a)},
 camibuyuk:G=>camii(G,-70,SAHA.yk(-70,-SAHA.hz-150)-1,-SAHA.hz-150,1.7,{t:'#dcd6c6',k:'#8798a0',mh:52}),selimiye:G=>camii(G,-90,SAHA.yk(-90,-SAHA.hz-160)-1,-SAHA.hz-160,1.75,{t:'#d3bf97',k:'#7f8b8f',mh:66}),
 yali(G,x,z,y,S){const L=[],zz=-SAHA.hz-(S.su==='n'?84:26);for(let i=0;i<17;i++){const X=-SAHA.hx*1.05+i*15;L.push([X,Math.max(0,SAHA.yk(X,zz)),zz-(i%3)*1.2,PI/2*(i%2?0:2),1])}konak(G,L,S.renkli);if(S.su!=='n')konak(G,L.map(q=>[q[0]+6,SAHA.yk(q[0]+6,zz-26),zz-26,0,1]))},
 turbin(G,x,z,y,S){SAHA.pv=SAHA.pv||[];for(let i=0;i<7;i++){const X=-330+i*92,Z=(S.su==='d'?SAHA.hz+210:-SAHA.hz-230)-(i%3)*46*(S.su==='d'?-1:1),h=SAHA.yk(X,Z),Y=Yapi();Y.sil(.9,1.9,58,'#eef1f3',0,0,0,14);Y.kutu(2.6,2.6,6,'#e6eaed',0,57,0);Y.bit(SM.yapi,G,1,X,h,Z);const K=Yapi();K.k(new THREE.SphereGeometry(1.5,12,10),'#e6eaed',0,0,0);for(let k=0;k<3;k++){const g=new THREE.BoxGeometry(1.5,26,.35);g.translate(0,14,0);g.rotateZ(k*TAU/3);K.k(g,'#f4f6f7',0,0,0)}const m=K.bit(SM.yapi,G,1,X,h+58.3,Z+3.8);SAHA.pv.push([m,'z',.9+i*.06])}},
 balon(G){SAHA.bl=[];const R=['#d8322c','#f0a11f','#2b6fc4','#7a3fa0','#1f9a6a','#e8d23a'];for(let i=0;i<11;i++){const Y=Yapi(),g=new THREE.SphereGeometry(7,16,14,0,TAU,0,PI*.8);g.scale(1,1.15,1);Y.k(g,R[i%6],0,14,0);for(let k=0;k<8;k++){const q=new THREE.SphereGeometry(7.05,2,14,k*PI/4,PI/8,0,PI*.8);q.scale(1,1.15,1);Y.k(q,R[(i+3)%6],0,14,0)}Y.sil(4.1,1.7,3.6,R[i%6],0,5,0,14);Y.kutu(1.9,1.5,1.9,'#8a5a34',0,0,0);for(const a of[-.8,.8])for(const b of[-.8,.8])Y.kutu(.07,4,.07,'#444444',a,1.4,b);const m=Y.bit(SM.yapi,G,1.1,-330+i*62,38+(i*37%60),-SAHA.hz-90-(i*53%190));m.castShadow=false;SAHA.bl.push(m)}},
 peri(G){const Y=Yapi();for(let i=0;i<64;i++){const x=-SAHA.hx-60+i*7.6+rnd()*6,z=-SAHA.hz-26-rnd()*120,h=9+rnd()*15,r=2.6+rnd()*2.4,y=SAHA.yk(x,z),c=['#e2cda6','#d8bf95','#e9dabb'][i%3];const g=new THREE.LatheGeometry([[r*1.35,0],[r*1.05,h*.25],[r*.72,h*.6],[r*.5,h*.86],[r*.46,h]].map(q=>new THREE.Vector2(q[0],q[1])),11);Y.k(g,c,x,y-1,z);Y.kulah(r*1.02,h*.26,'#8d7a66',x,y-1+h,z,9);if(i%4===0){Y.kutu(1,1.7,.5,'#3a2f26',x,y+h*.2,z+r*.98);Y.kutu(.7,.8,.5,'#3a2f26',x+.6,y+h*.42,z+r*.8)}}Y.bit(SM.yapi,G,1)},
 traverten(G){const Y=Yapi(),K=[];for(let k=0;k<9;k++)for(let i=0;i<9-k*.4;i++){const x=-150+i*21+(k%2)*10-rnd()*5,z=-SAHA.hz-40-k*13,y=k*4.2-1,r=11+rnd()*5;Y.sil(r,r*.78,5.4,'#f6f6f2',x,y,z,18);K.push([x,y+5.45,z,r*.88,1,r*.8,rnd()*6])}Y.bit(SM.yapi,G,1);const g=new THREE.CircleGeometry(1,20);g.rotateX(-PI/2);const im=kume(G,g,new THREE.MeshStandardMaterial({color:'#7fd3e0',roughness:.05,envMapIntensity:1.4}),K);if(im)im.layers.disable(2)},
 antik(G){const Y=Yapi(),r='#ddd3bd',su=SAHA.S.su,z=su?-6:-SAHA.hz-44,x0=su?-SAHA.hx-46:-60;Y.kutu(58,1,28,r,x0,0,z);Y.kutu(54,1,25,r,x0,1,z);for(let i=0;i<9;i++)for(const s of[-10,10]){const k=(i*7+(s>0?3:0))%5,h=k===1?5:k===3?9:13,x=x0-24+i*6;Y.sil(1,1.15,h,r,x,2,z+s,14);if(h>12){Y.kutu(2.8,.8,2.8,r,x,15,z+s);if(i<8&&(i+1)*7%5!==1)Y.kutu(6,1.3,2.2,r,x+3,15.8,z+s)}}for(let i=0;i<18;i++)Y.k(new THREE.CylinderGeometry(1,1,2.2,12),r,x0+(rnd()-.5)*70,.9,z+17+rnd()*10,rnd()*6,PI/2);Y.bit(SM.yapi,G,1)},
 hitit(G){const Y=Yapi(),r='#a89b84',z=-SAHA.hz-36,x=-40;for(let i=-6;i<=6;i++)if(i)for(let k=0;k<4;k++)Y.kutu(5.2,2.5,4.5,r,x+i*5.4+(k%2)*1.2,k*2.4,z);for(const s of[-1,1]){Y.kutu(2.4,9,4.6,r,x+s*3.4,0,z+1);Y.k(new THREE.SphereGeometry(1.7,12,10),r,x+s*3.4,5.4,z+4);Y.kutu(1.6,3.6,2.2,r,x+s*3.4,1,z+3.6);Y.kutu(1.2,.9,1.2,r,x+s*3.4,4.6,z+5.4)}const g=new THREE.TorusGeometry(3.4,1.3,8,18,PI);g.scale(1,1.5,1.6);Y.k(g,r,x,8.6,z+1);Y.bit(SM.bazalt,G,1)},
 baraj(G){const Y=Yapi(),x0=-SAHA.hx-230,z0=-SAHA.hz-42,c='#c9ccc9';for(let i=-9;i<=9;i++){const a=i*.085,z=z0+Math.sin(a)*150,x=x0-150+Math.cos(a)*150-(Math.abs(i)<9?0:1);Y.kutu(9,64,13.6,c,x,-10,z,a);Y.kutu(13,2.6,13.8,'#aeb4b4',x,54,z,a);Y.kutu(.5,1.3,13.8,'#8d9494',x+6,56.6,z,a);if(Math.abs(i)<3){Y.kutu(1,58,5,'#eef6f8',x+4.6,-6,z,a);Y.kutu(4,5,2,'#8d9494',x+3,56,z+5,a)}}Y.bit(SM.yapi,G,1)},
 asma(G){SAHA.S.asmaVar=1;asmaK(G,-SAHA.hz-330,'#d5403a',128)},
 denizkale(G){const z=-SAHA.hz-120,x=-70,Y=Yapi();Y.k(new THREE.SphereGeometry(50,20,8,0,TAU,0,PI/2).scale(1,.1,.75),'#9a917c',x,-2.4,z);Y.bit(SM.yapi,G,1);kaleYap(G,x,6,z,.86,TAS.s,12)},
 ada(G){const z=-SAHA.hz-190,x=-90,Y=Yapi();Y.k(new THREE.SphereGeometry(60,22,8,0,TAU,0,PI/2).scale(1,.2,.6),SAHA.S.zemin[1],x,-3,z);Y.kutu(12,8,9,'#b98a5c',x,8,z);Y.sil(3.6,3.6,5,'#b98a5c',x,16,z,12);Y.kulah(4.4,5,'#a06a44',x,21,z,12);Y.bit(SM.yapi,G,1);const a=[];for(let i=0;i<22;i++){const q=rnd()*TAU,r=16+rnd()*26;a.push([x+Math.cos(q)*r,z+Math.sin(q)*r*.5,.8,i%3])}agacSahada(a,G,(X,Z)=>-3+12*Math.sqrt(Math.max(0,1-((X-x)/60)**2-((Z-z)/36)**2))-.4)},
 liman(G){const z=-SAHA.hz-36,x=-SAHA.hx*.55,Y=Yapi();Y.kutu(150,3,44,'#a7a9a6',x,-3.2,z);for(let i=0;i<4;i++){const X=x-54+i*36,c=i%2?'#1f5fb0':'#e0a21a';for(const a of[-6,6])for(const b of[-8,8])Y.kutu(1.2,30,1.2,c,X+a,-.2,z+b-6);Y.kutu(14,2,18,c,X,29,z-6);Y.kutu(2.4,2.4,62,c,X,33,z-18);Y.kutu(1.6,16,1.6,c,X,34,z-2);Y.kutu(3,3,3,'#e9e9e9',X,29.5,z-22)}const R=['#c0392b','#2166b0','#2d8a57','#d9822b','#8a8f94'];for(let i=0;i<70;i++)Y.kutu(6,2.5,2.4,R[i*7%5],x-66+(i%14)*9.8,-.2+(i/14|0)%3*2.5,z+10+((i/42)|0)*3.2);Y.kutu(96,9,16,'#22384a',x,-4,z-36);Y.kutu(12,15,14,'#eef0f0',x+36,5,z-36);for(let i=0;i<40;i++)Y.kutu(6,2.5,2.4,R[i*3%5],x-40+(i%10)*6.8,5+((i/20)|0)*2.5,z-40+((i/10)|0)%2*4);Y.bit(SM.yapi,G,1)},
 fener(G){const x=-SAHA.hx*.72,z=-SAHA.hz-52,Y=Yapi();Y.kutu(16,3,60,'#a8a49a',x,-3,z+24);Y.sil(12,14,4,'#a8a49a',x,-3,z,18);for(let k=0;k<5;k++)Y.sil(3.1-k*.24,3.35-k*.24,4.6,k%2?'#d8322c':'#f4f4f0',x,1+k*4.6,z,18);Y.sil(3.1,3.1,.6,'#2c3338',x,24,z,18);Y.sil(1.6,1.6,2.8,'#f6e7a0',x,24.6,z,14);Y.kubbe(2,'#d8322c',x,27.4,z,.9);Y.bit(SM.yapi,G,1)},
 surdeniz(G){const Y=Yapi(),z=-SAHA.hz-12;for(let i=0;i<9;i++){const x=-SAHA.hx-10+i*17;Y.kutu(17.2,10,4,TAS.g,x,-3,z);for(let k=0;k<7;k++)Y.kutu(1.2,1.4,1.2,TAS.g,x-7.4+k*2.45,7,z+1.2);if(i%2===0)Y.kutu(7.5,15,7.5,TAS.g,x,-3,z)}Y.bit(SM.bazalt,G,1)},
 tekne(G){SAHA.tk=[];for(let i=0;i<10;i++){const Y=Yapi(),s=new THREE.Shape();s.moveTo(-4,-1.3);s.lineTo(2.4,-1.3);s.quadraticCurveTo(4.4,-.8,5.4,0);s.quadraticCurveTo(4.4,.8,2.4,1.3);s.lineTo(-4,1.3);const g=new THREE.ExtrudeGeometry(s,{depth:1.3,bevelEnabled:false});g.rotateX(-PI/2);Y.k(g,['#f4f5f3','#2464a8','#b8322c'][i%3],0,-.5,0);if(i%2){Y.sil(.09,.12,9,'#d9dcde',.4,.6,0,6);const a=new THREE.BufferGeometry();a.setAttribute('position',new THREE.Float32BufferAttribute([.6,1.6,0,.6,9.2,0,4.6,1.6,.3,.2,1.6,0,.2,8.6,0,-3.4,1.6,.3],3));a.setAttribute('normal',new THREE.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1],3));Y.k(a,'#fafaf6',0,0,0)}else{Y.kutu(2.4,1.7,1.7,'#fafaf7',-1,.8,0);Y.kutu(2.5,.6,1.8,'#23343f',-1,1.5,0);Y.sil(.06,.08,4,'#8a5a34',1.4,.8,0,6)}const m=Y.bit(SM.yapi,G,1.3,-200+i*42,SAHA.S.deniz,-SAHA.hz-34-(i*47%110),i*1.7);m.castShadow=false;SAHA.tk.push(m)}},
 teleferik(G){const x0=-SAHA.hx-20,z0=-SAHA.hz+60,p=[],Y=Yapi();for(let i=0;i<=5;i++){const x=x0-i*62,z=z0+i*34,y=SAHA.yk(x,z);Y.sil(.5,1.1,24,'#c9ced3',x,y,z,8);Y.kutu(.8,.8,9,'#c9ced3',x,y+23,z);p.push(new THREE.Vector3(x,y+23,z))}for(const q of[-4,4])Y.k(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v=>new THREE.Vector3(v.x,v.y,v.z+q))),60,.09,4),'#3a4046',0,0,0);Y.bit(SM.yapi,G,1);SAHA.tel={c:new THREE.CatmullRomCurve3(p),l:[],z:1};for(let i=0;i<8;i++){const K=Yapi();K.kutu(2.6,2.6,2.6,i%2?'#d8262e':'#1557d6',0,-4.6,0);K.kutu(2.7,1.1,2.7,'#1d2a33',0,-3.7,0);K.kutu(.14,2,.14,'#888888',0,-2,0);SAHA.tel.l.push(K.bit(SM.yapi,G,1))}},
 manastir(G,x,z,y){const Y=Yapi();for(let i=0;i<6;i++){const h=16+(i*5%9);Y.kutu(9,h,7,'#e6dfcf',i*8.4-21,0,0);Y.kutu(9.6,1,7.6,'#a4502f',i*8.4-21,h,0);for(let k=0;k<h/3.4-1;k++)for(const q of[-2.2,2.2])Y.kutu(1.1,1.7,.3,'#2c3338',i*8.4-21+q,1.6+k*3.4,3.55)}Y.kubbe(4,'#8a6a4a',4,20,0,1);Y.bit(SM.yapi,G,1.2,x,SAHA.yk(x,z+52)+2,z+52)},
 petrol(G){SAHA.pj=[];for(let i=0;i<6;i++){const x=-170+i*58,z=-SAHA.hz-(SAHA.S.su==='n'?96:26)-(i%2)*20,y=Math.max(0,SAHA.yk(x,z)),Y=Yapi();Y.kutu(11,.7,3,'#7d8489',0,0,0);for(const q of[-1,1]){const g=new THREE.BoxGeometry(.4,7.4,.4);g.rotateX(q*.2);Y.k(g,'#c8322a',0,4,q*.75)}Y.kutu(2.4,2.6,2,'#3a4046',-4,.7,0);Y.bit(SM.yapi,G,1,x,y,z);const K=Yapi();K.kutu(11,.7,.6,'#e0a21a',.6,-.35,0);K.kutu(1.2,3.4,.9,'#c8322a',5.9,-1.9,0);K.kutu(1.6,1.8,1.6,'#3a4046',-4.8,-.9,0);SAHA.pj.push(K.bit(SM.yapi,G,1,x,y+7.6,z))}},
 tarla:G=>ekin(G,['#d8bd62','#cbb055','#e2cb78'],.75),aycicek:G=>ekin(G,['#f0bf1a','#f6cf2e','#e8ae12'],1.15,1),lale:G=>ekin(G,['#d3202b','#e0342f','#b81a2c'],.6,1),gul:G=>ekin(G,['#e48ba6','#f0a9bf','#d96f92'],.85,1),
 cay(G){const L=[];for(let k=0;k<26;k++)for(let i=0;i<60;i++){const x=-SAHA.hx-52-k*7,z=-SAHA.hz+20+i*4.6;L.push([x,SAHA.yk(x,z)+.3,z,2.6,1.5,2.5,0])}kume(G,new THREE.SphereGeometry(1,7,5),SM.tas,L,['#4f9a35','#5fae3e','#428a2e'])},
 orman(){},bahce:G=>{const a=[],o=acikAlan();for(let i=0;i<22;i++)for(let j=0;j<6;j++)a.push([o[0]+(o[2]-o[0])*i/21+rnd(),o[1]+(o[3]-o[1])*j/5+rnd(),.52+rnd()*.12,0]);agacSahada(a,G,SAHA.yk)}};
function acikAlan(){const S=SAHA.S,h=SAHA.hz,x=SAHA.hx;return S.su==='d'||S.su==='g'?[-x-130,-h+20,-x-48,h-20]:S.su==='n'?[-x,-h-128,x*.6,-h-88]:[-x*1.1,-h-74,x*.7,-h-22]}
function ekin(G,rk,b,cc){const o=acikAlan(),L=[],n=SET.gfx==='l'?1800:5200,W=o[2]-o[0],H=o[3]-o[1],c=Math.round(Math.sqrt(n*W/H)),r=Math.round(n/c);for(let i=0;i<c;i++)for(let j=0;j<r;j++){const x=o[0]+W*i/c+rnd()*.5,z=o[1]+H*j/r+rnd()*.7;L.push([x,SAHA.yk(x,z)-.05,z,.9,b*(.85+rnd()*.3),.9,rnd()*6])}const Y=[];const g=new THREE.BufferGeometry(),P=[],N=[],I=[];const q=(a,s,y0,y1,w)=>{const cs=Math.cos(a)*w,sn=Math.sin(a)*w,k=P.length/3;P.push(-cs,y0,-sn,cs,y0,sn,cs,y1,sn,-cs,y1,-sn);for(let t=0;t<4;t++)N.push(0,1,0);I.push(k,k+1,k+2,k,k+2,k+3)};q(0,0,0,1,.05);q(1,0,.25,.65,.3);q(2.2,0,.35,.75,.3);const cn=P.length/3;q(.4,0,.85,1.2,.26);q(1.9,0,.85,1.2,.26);const C=[];for(let k=0;k<P.length/3;k++)C.push(...(k<cn&&cc?[.22,.42,.12]:[1,1,1]));if(cc){g.setAttribute('rk',new THREE.Float32BufferAttribute(C.filter((v,i)=>i%3===0).map(v=>v<1?0:1),1))}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(P.length/3*2).fill(0),2));g.setIndex(I);const m=zen(new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:.9}),{k:'ekin'+(cc?1:0),vd:cc?'attribute float rk;varying float vRk;':'',v:(cc?'vRk=rk;':'')+'transformed.x+=sin(uT*1.8+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4)*.1*position.y;',d:cc?'varying float vRk;':'',c:(cc?'if(vRk<.5)diffuseColor.rgb=vec3(.12,.25,.06);':'')+'diffuseColor.rgb*=mix(.5,1.15,clamp(vO.y,0.,1.));'});const im=kume(G,g,m,L,rk);if(im)im.layers.disable(2)}
/* ---- meydandaki simge ---- */
const MY={cami:(G,x,z,S)=>camii(G,x,.1,z,.74,{t:S.tas?(S.no===36?'#5a5754':'#d6bd8c'):['#d6cfbf','#cfc4ab','#dcd8cc'][S.no%3],k:['#7d8b91','#8f9ba1','#6d8a86'][S.no%3],m:S.by>1?[[-16,-16],[16,-16]]:[[16,-16]],mh:42,cok:S.no%4===1,ry:PI}),
 saat(G,x,z,S){const Y=Yapi(),t=['#d9cbaa','#c9b48c','#e2dccb','#b9a58a'][S.no%4],k=['#8a9298','#7a4a34','#4f6a64'][S.no%3],n=S.no%2?8:4;Y.sil(4.2,4.8,1.2,'#b5ab96',0,0,0,n);Y.sil(3,3.5,9,t,0,1.2,0,n);Y.sil(3.5,3.5,.7,'#b5ab96',0,10,0,n);Y.sil(2.5,2.8,8,t,0,10.7,0,n);Y.kutu(4.6,4.6,4.6,t,0,18.6,0);Y.kutu(5.3,.5,5.3,'#b5ab96',0,18.4,0);Y.kutu(5.3,.5,5.3,'#b5ab96',0,23.1,0);for(let i=0;i<4;i++){const a=i*PI/2;Y.k(new THREE.CylinderGeometry(1.6,1.6,.16,26),'#fbfaf4',Math.sin(a)*2.34,20.9,Math.cos(a)*2.34,a,PI/2);Y.kutu(.16,1.3,.08,'#15181c',Math.sin(a)*2.46,20.9,Math.cos(a)*2.46,a);Y.kutu(1,.15,.08,'#15181c',Math.sin(a)*2.46+Math.cos(a)*.45,20.9,Math.cos(a)*2.46-Math.sin(a)*.45,a);Y.kutu(1.5,3,.4,'#3a3027',Math.sin(a)*3.1,1.4,Math.cos(a)*3.1,a)}Y.sil(1.5,1.9,3,t,0,23.6,0,8);Y.kulah(2.3,4,k,0,26.6,0,8);Y.kulah(.18,1.8,'#d8b24a',0,30.4,0,6);Y.bit(SM.yapi,G,1.15,x,.1,z)},
 kumbet(G,x,z,S){const Y=Yapi(),t=S.no===13||S.no===38?'#b98f63':'#c9b189';Y.kutu(11,2.4,11,t,0,0,0);Y.sil(4.7,5,10,t,0,2.4,0,12);Y.sil(5.2,5.2,.9,'#e0cfae',0,12.4,0,12);Y.kulah(5.3,8,t,0,13.3,0,12);Y.kulah(.2,1.8,'#d8b24a',0,21.2,0,6);for(let i=0;i<12;i++){const a=(i+.5)/12*TAU;Y.kutu(1.4,5.6,.3,'#e0cfae',Math.cos(a)*4.72,4,Math.sin(a)*4.72,-a+PI/2);if(i%3===0)Y.kutu(.9,3,.4,'#2c2723',Math.cos(a)*4.78,5,Math.sin(a)*4.78,-a+PI/2)}Y.bit(SM.yapi,G,1.25,x,.1,z)},
 kumbetk(G,x,z){const Y=Yapi(),t='#e4ddcc';Y.kutu(24,6,14,t,0,0,0);for(const q of[-6.5,6.5]){Y.sil(4.6,4.8,3,t,q,6,0,8);Y.kubbe(4.7,'#7c8a90',q,9,0,1)}for(let i=-2;i<=2;i++)Y.kutu(1.6,3,.3,'#39434b',i*4.6,1.6,7.05);minare(Y,16,-4,30,1.1,t,null,'#6d7a80');Y.bit(SM.yapi,G,1.1,x,.1,z)},
 medrese(G,x,z,S){const Y=Yapi(),t=S.no===47?'#d6bd8c':'#c4ab84',f='#2ba3a0';Y.kutu(38,9,26,t,0,0,-8);Y.kutu(13,17,5,t,0,0,6.5);Y.kutu(14,1,5.6,'#e0cfae',0,17,6.5);Y.kutu(6,11,1.2,'#3a3027',0,0,8.7);Y.k(new THREE.CylinderGeometry(3,3,1.2,20),'#3a3027',0,11,8.7,0,PI/2);for(const q of[-4.9,4.9])Y.kutu(1.4,15,.5,'#e0cfae',q,.6,9.05);for(const q of[-1,1]){Y.kutu(4.4,18,4.4,t,q*4.6,0,5.6);Y.sil(1.5,1.7,17,'#b5744c',q*4.6,18,5.6,16);for(let k=0;k<5;k++)Y.sil(1.68,1.68,.5,f,q*4.6,20+k*3,5.6,16);Y.sil(2.3,1.6,1.2,t,q*4.6,34,5.6,16);Y.kulah(1.4,4,'#6d7a80',q*4.6,35.2,5.6,14)}Y.kubbe(5,'#8b9296',0,9,-10,.9);for(let i=-3;i<=3;i++)if(Math.abs(i)>1)Y.kutu(1.3,3.4,.3,'#39434b',i*5,2.6,5.1);Y.bit(SM.yapi,G,1.05,x,.1,z)},
 mevlana(G,x,z){const Y=Yapi(),t='#d8d0bd',f='#1f9f8c';Y.kutu(34,8,24,t,0,0,0);for(let i=0;i<4;i++)for(let j=0;j<2;j++)Y.kubbe(3.4,'#7f8c92',-12+i*7.4,8,-6+j*8,.8);Y.sil(5.2,5.4,9,f,8,8,-2,16);for(let i=0;i<16;i++){const a=i/16*TAU;Y.k(new THREE.CylinderGeometry(.75,.75,9,8),f,8+Math.cos(a)*5.1,12.5,-2+Math.sin(a)*5.1)}Y.sil(5.9,5.9,.8,'#0f6e62',8,17,-2,16);Y.kulah(5.8,11,f,8,17.8,-2,16);Y.kulah(.25,2.6,'#d8b24a',8,28.6,-2,6);minare(Y,-19,-6,38,1.2,t);for(let i=-3;i<=3;i++)Y.kutu(1.6,3,.3,'#39434b',i*4.6,2.4,12.05);Y.bit(SM.yapi,G,1.1,x,.1,z)},
 anit(G,x,z){const Y=Yapi(),t='#d9d4c8';for(let k=0;k<4;k++)Y.kutu(22-k*4,.45,22-k*4,'#c4beb0',0,k*.45,0);Y.kutu(4,7,4,t,0,1.8,0);Y.kutu(5,.6,5,'#c4beb0',0,8.8,0);Y.kulah(1.7,15,t,0,9.4,0,4);for(const q of[-7,7]){Y.kutu(3.2,2.4,3.2,t,q,1,0);Y.kubbe(1.2,'#7d6a45',q,3.4,0,1.2)}Y.bit(SM.yapi,G,1.1,x,.1,z);for(const q of[-15,15]){box(.14,13,.14,SM.dir,x+q,6.5,z+9);bayrak(G,x+q,12.8,z+9,3)}},
 yivli(G,x,z){const Y=Yapi(),t='#b5704a';Y.kutu(6.4,7,6.4,'#cdbb9a',0,0,0);for(let i=0;i<8;i++){const a=i/8*TAU;Y.k(new THREE.CylinderGeometry(.95,1.05,24,10),t,Math.cos(a)*1.75,19,Math.sin(a)*1.75)}Y.sil(1.6,1.7,24,t,0,7,0,12);Y.sil(3.2,2.6,1.4,'#cdbb9a',0,31,0,16);Y.sil(1.4,1.5,4.6,t,0,32.4,0,14);Y.kulah(1.8,3.4,'#6d7a80',0,37,0,14);Y.kutu(17,7,13,'#cdbb9a',14,0,-3);for(let i=0;i<3;i++)Y.kubbe(3,'#a4502f',9+i*5.3,7,-3,.8);Y.bit(SM.yapi,G,1.05,x-6,.1,z)},
 cinar(G,x,z){agacSahada([[x,z,2.5,0],[x-16,z+8,1.6,0]],G,()=>0);const Y=Yapi();for(let i=0;i<8;i++){const a=i/8*TAU;Y.sil(.28,.32,4,'#e4ddcc',Math.cos(a)*4,0,Math.sin(a)*4,10)}Y.sil(5,5,.5,'#c9bfa8',0,4,0,8);Y.kubbe(4.6,'#7c8a90',0,4.5,0,.7);Y.sil(2.2,2.4,1.1,'#d9d4c8',0,0,0,12);Y.bit(SM.yapi,G,1.1,x+15,.1,z)},
 truva(G,x,z){const Y=Yapi(),a='#8a5a34',b='#a56f42';Y.kutu(13,.8,6.4,a,0,1.5,0);for(const p of[-4.6,4.6])for(const q of[-2.4,2.4]){Y.k(new THREE.CylinderGeometry(1.5,1.5,.6,18),a,p,1.5,q*1.45,0,PI/2);Y.kutu(1.1,6,1.1,b,p,2.2,q)}Y.kutu(11,5,5,b,0,7.6,0);for(let i=0;i<6;i++)Y.kutu(.3,5.1,5.1,a,-4.6+i*1.85,7.55,0);{const g=new THREE.BoxGeometry(2.6,8.4,2.6);g.rotateZ(-.45);Y.k(g,b,6.4,14.4,0);const h=new THREE.BoxGeometry(5,2.1,2.1);h.rotateZ(-.35);Y.k(h,b,9.6,17.4,0)}for(const q of[-.7,.7])Y.kulah(.4,1.5,a,7.6,18.6,q,6);for(let i=0;i<6;i++){const g=new THREE.BoxGeometry(.5,1.9,.5);g.rotateZ(.4);Y.k(g,a,4.2+i*.75,12.8+i*1.15,0)}{const g=new THREE.BoxGeometry(.7,5,.7);g.rotateZ(-.5);Y.k(g,a,-6.6,9,0)}Y.kutu(3,2.6,3.2,a,-1,12.6,0);Y.bit(SM.yapi,G,1.25,x,.1,z)},
 cini(G,x,z){const Y=Yapi();Y.sil(7,8,1.2,'#d9d4c8',0,0,0,20);const pr=[[2.2,0],[2.6,.8],[2,1.6],[4.8,6],[5.6,9.5],[4.6,13],[2.2,15.4],[1.8,17.4],[3,19]];const p=pr.map(q=>new THREE.Vector2(q[0],q[1]));Y.k(new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(44),30),'#f2f4f5',0,1.2,0);for(const h of[4.6,9.4,13.6])for(let i=0;i<14;i++){const a=i/14*TAU,r=h<5?4.1:h<10?5.6:4.3;Y.k(new THREE.SphereGeometry(.62,8,6).scale(1,1.3,.4),i%2?'#1c4fa3':'#1f9f9c',Math.cos(a)*r,1.2+h,Math.sin(a)*r,-a+PI/2)}for(const h of[2.4,16.4])Y.sil(h<3?3.05:2.1,h<3?2.7:2.2,.4,'#1c4fa3',0,1.2+h,0,28);Y.bit(SM.yapi,G,1,x,.1,z)},
 peri(G,x,z){const Y=Yapi();for(const [a,b,h,r] of[[0,0,17,4],[-9,4,12,3.2],[8,-5,14,3.4],[5,8,9,2.6],[-6,-9,11,3]]){Y.k(new THREE.LatheGeometry([[r*1.3,0],[r,h*.25],[r*.7,h*.6],[r*.5,h*.86],[r*.46,h]].map(q=>new THREE.Vector2(q[0],q[1])),14),'#e2cda6',a,0,b);Y.kulah(r,h*.26,'#8d7a66',a,h,b,10);Y.kutu(1,1.8,.5,'#3a2f26',a,.6,b+r*1.12)}Y.bit(SM.yapi,G,1,x,.1,z)},
 havuz(G,x,z){const Y=Yapi(),t='#d9c190';Y.kutu(44,.8,20,t,0,0,0);for(let i=0;i<12;i++){Y.kutu(.9,4.6,.9,t,-20+i*3.6,.8,-9);const g=new THREE.TorusGeometry(1.35,.32,6,12,PI);if(i<11)Y.k(g,t,-18.2+i*3.6,5.2,-9)}Y.kutu(42,1.6,1.6,t,0,6.6,-9);for(const q of[-10,0,10])Y.kubbe(3,t,q,8,-9,.9);minare(Y,24,-9,30,1.1,t,null,t);Y.bit(SM.yapi,G,1,x,.1,z);const g=new THREE.PlaneGeometry(40,14);g.rotateX(-PI/2);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#2f6f68',roughness:.04,envMapIntensity:1.6}));m.position.set(x,.94,z+1.2);m.userData.guide=1;G.add(m);const K=[];for(let i=0;i<50;i++)K.push([x+(rnd()-.5)*37,.97,z+1.2+(rnd()-.5)*12,.55,.06,.16,rnd()*6]);kume(G,new THREE.SphereGeometry(1,6,4),SM.tas,K,['#3b4038','#c9672a','#55594c'])},
 egri(G,x,z){const Y=Yapi(),t='#b06a45';Y.kutu(5,5,5,'#c9b189',0,0,0);Y.sil(1.7,2.1,21,t,0,5,0,18);for(let k=0;k<4;k++)Y.sil(2.15-k*.1,2.15-k*.1,.5,'#2ba3a0',0,8+k*5,0,18);Y.sil(2.8,2.1,1.1,'#c9b189',0,26,0,18);Y.sil(1.3,1.4,4,t,0,27,0,14);Y.kulah(1.6,3.2,'#6d7a80',0,31,0,14);const m=Y.bit(SM.yapi,G,1.1,x,.1,z);m.rotation.z=.075;const K=Yapi();K.kutu(15,6,12,'#d6cfbf',0,0,0);K.kubbe(5,'#7d8b91',0,6,0,.8);K.bit(SM.yapi,G,1,x+16,.1,z)}};

function huzM(c,g){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{g:{value:g}},vertexShader:'varying float vY;varying vec3 vN,vV;void main(){vY=uv.y;vec4 p=vec4(position,1.);vec3 n=normal;\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\nvec4 q=modelViewMatrix*p;vN=normalize(normalMatrix*n);vV=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying float vY;varying vec3 vN,vV;uniform float g;void main(){float k=pow(clamp(abs(dot(normalize(vN+1e-5),vV)),0.,1.),1.6);gl_FragColor=vec4(vec3('+c.join(',')+'),g*k*pow(max(vY,0.),1.7));}'})}
/* ---- gökyüzü, güneş, sis, renk ---- */
function sahaHavasi(S){const u=SKYM.material.uniforms;if(!SHORG)SHORG={sv:SUNV.clone(),t:u.top.value.clone(),h:u.hor.value.clone(),s:u.sun.value.clone(),f:scene.fog.color.clone(),fn:scene.fog.near,ff:scene.fog.far,e:scene.environment,si:sun.intensity,sc:sun.color.clone(),hi:hemi.intensity,hc:hemi.color.clone(),hg:hemi.groundColor.clone()};
 SUNV.set(S.gunes[0],S.gunes[1],S.gunes[2]).multiplyScalar(80);u.sun.value.copy(SUNV).normalize();u.top.value.set(S.top);u.hor.value.set(S.hor);scene.fog.color.set(S.fog).convertSRGBToLinear();sun.color.set(S.isik);sun.intensity=S.guc;hemi.color.set(S.top).lerp(new THREE.Color('#ffffff'),.55);hemi.groundColor.set(S.zemin[1]).lerp(new THREE.Color('#8a857b'),.7);hemi.intensity=SHORG.hi*.9;
 // gökyüzünden ışık haritası (HDRI yerine canlı üretim)
 if(!S.env){const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene(),s=makeSky(),q=s.material.uniforms;q.top.value.set(S.top);q.hor.value.set(S.hor);q.sun.value.copy(u.sun.value);es.add(s);const p=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshBasicMaterial({color:new THREE.Color(S.zemin[1]).lerp(new THREE.Color('#77736b'),.75)}));p.rotation.x=-PI/2;p.position.y=-5;es.add(p);S.envR=pm.fromScene(es,.03);S.env=S.envR.texture;p.geometry.dispose();p.material.dispose();s.geometry.dispose();s.material.dispose();pm.dispose()}scene.environment=S.env;
 SU.uSun.value.copy(u.sun.value);SU.uScat.value.set(S.scat).convertSRGBToLinear();SU.uDn.value=S.dn;HAVA.o=null}
function sahaIslak(){const g=HAVA.on&&HAVA.g,y=HAVA.on&&HAVA.y;SU.uGece.value=g?1:0;SU.uWet.value=y?1:0;SAHA.gc.visible=!!g;SAHA.np.visible=!!HAVA.on;SAHA.lb.emissiveIntensity=g?2.6:0;SU.uDn.value=SAHA.S.dn*(y?3.2:g?1.7:1);SM.asf.envMapIntensity=y?(g?1.6:1.9):1;if(g)hemi.intensity=.52;if(g)SU.uScat.value.copy(scene.fog.color);else if(y)SU.uScat.value.copy(scene.fog.color).multiplyScalar(1.08);if(SAHA.dz)SAHA.dz.material.uniforms.uGk.value.copy(scene.fog.color)}
function sahaKapat(){if(!SAHA)return;const A=SAHA;SAHA=null;havaSil();HAVA.o=null;const o=SHORG,u=SKYM.material.uniforms;SUNV.copy(o.sv);u.top.value.copy(o.t);u.hor.value.copy(o.h);u.sun.value.copy(o.s);scene.fog.color.copy(o.f);scene.fog.near=o.fn;scene.fog.far=o.ff;scene.environment=o.e;sun.intensity=o.si;sun.color.copy(o.sc);hemi.intensity=o.hi;hemi.color.copy(o.hc);hemi.groundColor.copy(o.hg);world.visible=true;if(tepeler.m)tepeler.m.forEach(m=>m.visible=true);scene.remove(A.G);if(HUZ)HUZ.visible=false;
 const kal=new Set(Object.values(SM).concat(Object.values(MAT),CEPM,Object.values(PK.mat),[CATI,CATI2])),tut=new Set([coneGeo.bir,coneGeo.ao,coneGeo.dk]);for(let i=OTOL.length-1;i>=0;i--)if(OTOL[i].parent===A.G)OTOL.splice(i,1);for(const k in PK.A||{})tut.add(PK.A[k]);for(const k in PK.I||{})tut.add(PK.I[k]);A.G.traverse(m=>{if(m.geometry&&!tut.has(m.geometry))m.geometry.dispose();const mt=m.material&&(Array.isArray(m.material)?m.material:[m.material]);if(mt)for(const q of mt)if(q&&!kal.has(q)&&q!==coneGeo.bm&&q!==coneGeo.aoM){for(const k in q)if(k!=='envMap'&&q[k]&&q[k].isTexture)q[k].dispose();q.dispose()}if(m.skeleton&&m.skeleton.dispose)m.skeleton.dispose();if(m.isInstancedMesh&&m.dispose)m.dispose()});if(A.S&&A.S.env){if(A.S.envR)A.S.envR.dispose();A.S.env=A.S.envR=null}
 for(const L of [OBST,CIRC,LINES,PAINTS])for(let i=L.length-1;i>=0;i--)if(L[i].lvl==='saha')L.splice(i,1);if(FPASS){const f=FPASS.uniforms,b=FinalShader.uniforms;f.sat.value=b.sat.value;f.con.value=b.con.value;f.warm.value.copy(b.warm.value);f.gol.value.set(1,1,1);f.hiz.value=0}SU.uWet.value=SU.uGece.value=0}

/* =================== ŞEHRİ KUR =================== */
function agacSahada(a,G,yk){const em=agacEk.m,n0=G.children.length;agacEk.m=SM.agac;agacEk(a,G);agacEk.m=em;const M4=new THREE.Matrix4();for(const o of G.children.slice(n0))if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M4);M4.elements[13]=yk(M4.elements[12],M4.elements[14])-.05;o.setMatrixAt(i,M4)}o.instanceMatrix.needsUpdate=true;o.layers.enable(2)}}
const YTAB={};function ylevha(k){if(YTAB[k])return YTAB[k];const t=k==='dur'?ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);const p=r=>{g.beginPath();for(let i=0;i<8;i++){const a=PI/8+i*PI/4;g.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}g.closePath();g.fill()};g.fillStyle='#fff';p(62);g.fillStyle='#d3212c';p(57);g.fillStyle='#fff';g.font='800 46px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('DUR',64,67)},1,1):k==='yolver'?ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);const p=(m,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(m,m+2);g.lineTo(128-m,m+2);g.lineTo(64,122-m*1.7);g.closePath();g.fill()};p(3,'#d3212c');p(19,'#fff')},1,1):k==='donel'?ctex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#0b57c6';g.beginPath();g.arc(64,64,60,0,TAU);g.fill();g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=9;for(let i=0;i<3;i++){const a=i*TAU/3;g.beginPath();g.arc(64,64,30,a,a+1.45);g.stroke();const q=a+1.65;g.save();g.translate(64+Math.cos(q)*30,64+Math.sin(q)*30);g.rotate(q);g.beginPath();g.moveTo(-13,-6);g.lineTo(13,-6);g.lineTo(0,14);g.fill();g.restore()}},1,1):k==='yaya'?sYaya():sYuv(k);return YTAB[k]=t}
function sBina(x,z,w,d,ry,kat,i,duk,G){const h=kat*3.1,g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,nx=v=>Math.max(1,Math.round(v/14)),ny=i===1?h/20:kat/5;for(let j=0;j<uv.count;j++){const f=j>>2;if(f===2||f===3)uv.setXY(j,.02,.99);else uv.setXY(j,uv.getX(j)*nx(f<2?d:w)+(i*.37),uv.getY(j)*ny)}
 const c=Math.cos(ry),s=Math.sin(ry),ko=(m,lx,y,lz)=>{m.position.set(x+lx*c+lz*s,y,z-lx*s+lz*c);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;add(m)},y0=duk?3.9:0;ko(new THREE.Mesh(g,SAHA.cp[i]),0,y0+h/2,0);
 ko(new THREE.Mesh(new THREE.BoxGeometry(w+.5,.45,d+.5),SAHA.ct),0,y0+h+.2,0);if(SAHA.S.kis||SAHA.S.duz||i===1)ko(new THREE.Mesh(new THREE.BoxGeometry(w*.3,1.7,d*.3),CATI2),w*.18,y0+h+.95,-d*.12);else{const r=new THREE.ConeGeometry(.7071,1,4);r.rotateY(PI/4);const q=r.toNonIndexed();q.scale(w+.9,2.5,d+.9);q.computeVertexNormals();ko(new THREE.Mesh(q,SAHA.kir),0,y0+h+1.65,0)}
 if(duk){const q=new THREE.BoxGeometry(w+.12,3.9,d+.12),u2=q.attributes.uv;for(let j=0;j<u2.count;j++){const f=j>>2;if(f===2||f===3)u2.setXY(j,.5,.93);else u2.setXY(j,x*.13+u2.getX(j)*Math.max(.4,(f<2?d:w)/14),.105+u2.getY(j)*.8)}ko(new THREE.Mesh(q,cephe(3)),0,1.95,0)}}
const YERAD=['Otogar','Devlet Hastanesi','Belediye','Çarşı','Üniversite','Stadyum','Kütüphane','Valilik','Pazar Yeri','Kültür Merkezi'];
function sahaKur(id){const S=SEH[id];sahaMalz();havaPencere();SM.kir.value.set(S.kir).convertSRGBToLinear();S.tp=[];S.dagKar=0;const A=yolAgi(S),G=new THREE.Group(),hx=A.hx,hz=A.hz+5.5;SAHA={id,S,G,A,arb:[],ins:[],hx,hz,W:MAT.wht};const rg=A.rg;scene.add(G);BLVL='saha';BUILD=G;
 S.asmaVar=S.uz.includes('asma')||S.o==='istanbul';
 // uzak simge yerleri + tepeler
 const sulu=S.su==='d'||S.su==='g',YR=i=>sulu?(i?[-hx-190,-hz+300]:[-hx-150,-hz+165]):S.su==='n'?[i?hx*.35:-hx*.42,-hz-190]:[i?hx*.3:-hx*.5,-hz-(150+i*40)];S.uz.forEach((k,i)=>{const p=YR(i);if(UZT[k])UZT[k](S,p[0],p[1])});if(S.o==='ankara')S.tp.push([-150,-hz-184,46,40]);if(S.o==='bursa')volkan(S,-120,-hz-640,640,360);
 const yk=SAHA.yk=yukselti(S,hx+3,hz+3);araziKur(G,S);if(S.su)denizKur(G,S);if(S.turkuaz&&SAHA.dz)SAHA.dz.material.uniforms.uDer.value.set('#19a3a8').convertSRGBToLinear();
 // cephe renkleri: ilin dokusuna göre
 const tn=S.tas?['#e6cf9f','#d8bd88','#f0dcb4']:S.beyaz?['#ffffff','#ffffff','#f6f6f2']:[['#ffffff','#ffffff','#ffffff'],['#fff2dc','#f0dcd2','#e8eef0'],['#f3e6d2','#ffffff','#ffe9d8'],['#e4ecef','#f6e3cf','#fff6e4']][S.no%4];SAHA.cp=[0,1,2].map(i=>{const m=cephe(i).clone();m.color.set(S.no===36||S.no===21?['#8f8a84','#a39c93','#7f7a75'][i]:tn[i]).convertSRGBToLinear();return m});SAHA.ct=CATI.clone();if(S.kis)SAHA.ct.color.set('#eef2f5');SAHA.kir=new THREE.MeshStandardMaterial({color:new THREE.Color(S.kir).convertSRGBToLinear().lerp(new THREE.Color(.45,.4,.36),.25),roughness:.9});
 // asfalt + adalar
 const asf=yuzey(A.dp,0,SM.asf);asf.userData.guide=1;add(asf);const bo=Serit(),kd=Serit(),ks=Serit(),ada=SAHA.ada=[];
 const kald=SAHA.kald=MAT.conc.clone();if(S.tas)kald.color.set('#e6d9bd');
 bo.halka(A.dp,0,.15,-1,.28);{const d2=halka(A.D,A.dis,-1,3.4);const n=A.dp.length,m=d2.length;/* dış kaldırım */const K=[],h=new THREE.Shape(d2.map(p=>new THREE.Vector2(p[0],-p[1])));h.holes.push(new THREE.Path(A.dp.map(p=>new THREE.Vector2(p[0],-p[1]))));const g=new THREE.ShapeGeometry(h);g.rotateX(-PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/4,u.getY(i)/4);const q=new THREE.Mesh(g,kald);q.position.y=.148;q.receiveShadow=true;q.userData.guide=1;add(q);SAHA.d2=d2}
 for(const a of A.ada){ada.push({p:a.p,b:kutuP(a.p)});const t=yuzey(a.p,.148,kald,4);t.userData.guide=1;add(t);bo.halka(a.p,0,.15,1,.28);a.ic=halka(A.D,a.L,1,3)}
 // dönel kavşak ortası
 for(const d of A.D)if(d.r){const P=[];for(let i=0;i<40;i++)P.push([d.x+Math.cos(i/40*TAU)*8,d.z+Math.sin(i/40*TAU)*8]);ada.push({p:P,b:kutuP(P)});const t=yuzey(P,.2,SAHA.am);t.userData.guide=1;add(t);bo.halka(P,0,.22,1,.4);const Y=Yapi();Y.sil(3.4,3.7,.9,'#d9d4c8',0,.1,0,28);Y.sil(1.3,1.6,1.7,'#d9d4c8',0,.9,0,18);Y.sil(2.2,.6,.5,'#d9d4c8',0,2.5,0,22);Y.sil(.4,.5,1.6,'#d9d4c8',0,3,0,12);Y.sil(1.3,.4,.4,'#d9d4c8',0,4.4,0,18);Y.bit(SM.yapi,G,1,d.x,.1,d.z);const w=new THREE.Mesh(new THREE.CircleGeometry(3.1,28),new THREE.MeshStandardMaterial({color:'#5aa3b5',roughness:.05,envMapIntensity:1.6}));w.rotation.x=-PI/2;w.position.set(d.x,1.02,d.z);add(w);SAHA.fis=[d.x,d.z];for(const e of d.k){const q=e.a===A.D.indexOf(d)?0:1,w=yerY(e,q,20,0);}}
 // refüj + çizgiler
 const ag=[],pl=[],dk=[],lv=[];for(const e of A.E){const s0=e.k[0],s1=e.L-e.k[1];
  if(e.bl){const P=[],a=s0+3,b=s1-3;for(let i=0;i<=12;i++){const q=yer(e,lerp(a,b,i/12),.95);P.push([q[0],q[1]])}for(let i=12;i>=0;i--){const q=yer(e,lerp(a,b,i/12),-.95);P.push([q[0],q[1]])}ada.push({p:P,b:kutuP(P)});const t=yuzey(P,.17,SAHA.am);t.userData.guide=1;add(t);let k=0;for(let i=0;i<P.length;i++){const u=P[i],v=P[(i+1)%P.length];k+=(v[0]-u[0])*(v[1]+u[1])}bo.halka(k<0?P:P.reverse(),0,.18,1,.2);for(const o of[-4.35,4.35])ks.yol(e,s0,s1,o,.13,3);for(const o of[-7.75,7.75])ks.yol(e,s0-2,s1+2,o,.12);for(let s=a+5;s<b-3;s+=S.palm?12:14){const q=yer(e,s,0);S.palm?pl.push([q[0],.1,q[1],7.5+rg()*1.5,8+rg()*2,7.5,rg()*6]):ag.push([q[0],q[1],.6,2])}}
  else{ks.yol(e,s0,s0+16,0,.13);ks.yol(e,s0+16,s1-16,0,.13,3);ks.yol(e,s1-16,s1,0,.13);for(const o of[-3.5,3.5])ks.yol(e,s0+4,s1-4,o,.1,1.2)}
  // yaya geçitleri, dur çizgileri
  for(const q of[0,1]){const d=A.D[q?e.b:e.a];if(d.k.length<3)continue;const k=q?e.L-e.k[1]:e.k[0],yn=q?1:-1,hw=e.hw-.3;if(!d.r||1){const c=k+yn*2.2;for(let o=-hw+.4;o<hw;o+=1.05)ks.en(e,c,o,o+.55,2.5)}ks.en(e,k-yn*.35,q?(e.bl?1.1:.12):-hw,q?hw:-(e.bl?1.1:.12),.4)}
  // direkler, ağaçlar, park etmiş araçlar
  let u=0;for(let s=s0+9;s<s1-6;s+=26){const sg=u++%2?1:-1,q=yer(e,s,sg*(e.hw+.9)),r=Math.atan2(sg*q[2],-sg*-q[3]);dk.push([q[0],q[1],-Math.atan2(-sg*q[2],sg*q[3])])}
  for(let s=s0+5;s<s1-4;s+=11.5)for(const sg of[-1,1]){if(rg()<.3)continue;const q=yer(e,s+(sg>0?4:0),sg*(e.hw+1.15));S.palm&&rg()<.45?pl.push([q[0],.1,q[1],8+rg()*2,8.5+rg()*3,8,rg()*6]):ag.push([q[0],q[1],.62+rg()*.25,1+(rg()*2|0)])}
  if(!e.bl)for(let s=s0+13;s<s1-13;s+=6.4)for(const sg of[-1,1])if(rg()<(S.by>1?.34:.22)){const q=yer(e,s,sg*4.5);e.pk=(e.pk||[]);e.pk.push([s,sg]);const c=decorCar(),h=Math.atan2(q[2]*sg,-q[3]*sg);c.position.set(q[0],.0,q[1]);c.rotation.y=-h;G.add(c);OBST.push({cx:q[0],cz:q[1],hx:.9,hz:2.12,rot:h,kind:'car',lvl:'saha'})}}
 const cz=ks.bit(MAT.wht);cz.material=SM.ciz||(SM.ciz=zen(new THREE.MeshStandardMaterial({color:'#f1f1ec',roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{k:'ciz',c:'diffuseColor.rgb*=mix(.62,1.,smoothstep(.25,.6,sF(vW.xz*1.9)));',r:'roughnessFactor=mix(roughnessFactor,.4,uWet);'}));add(cz);add(bo.bit(SM.bor||(SM.bor=M('#c9c6bd',{roughness:.85}))));
 SM.bor.color.set(S.kis?'#dfe3e6':'#c9c6bd').convertSRGBToLinear();
 // ışıklar ve levhalar
 const LB=SAHA.lb3={h:[],v:[]};SAHA.isik=[];for(const e of['h','v'])LB[e]=['#ff1408','#ffa800','#00d458'].map(c=>new THREE.MeshStandardMaterial({color:'#17191c',emissive:new THREE.Color(c).convertSRGBToLinear(),emissiveIntensity:0}));const dg=new THREE.CylinderGeometry(.075,.1,6.1,8),kg=new THREE.BoxGeometry(.42,1.12,.28),lg=new THREE.CircleGeometry(.145,18),ACK=[];
 for(const d of A.D){d.lm=null;if(d.ot==='i')d.lm={h:LB.h.map(m=>m.clone()),v:LB.v.map(m=>m.clone())};const n=A.D.indexOf(d);for(const e of d.k){const q=e.a===n?1:0,Y=e.yo?null:0,sD=e.L-e.k[1-(q?1:0)===0?0:1];
   // q=1: sürüş yönü b→a (düğüm a); q=0: a→b (düğüm b)
   const s=e.L-(q?e.k[0]:e.k[1]),w=yerY(e,q,s+.4,e.hw+.75),ry=Math.atan2(-w[2],-w[3]);if(d.ot==='i'){const p=new THREE.Mesh(dg,MAT.blk);p.position.set(w[0],3.05,w[1]);p.castShadow=true;add(p);ACK.push(w);const u=yerY(e,q,s+.4,e.hw*.5),kl=Math.hypot(u[0]-w[0],u[1]-w[1]),kz=new THREE.Mesh(new THREE.BoxGeometry(kl+.3,.1,.1),MAT.blk);kz.position.set((u[0]+w[0])/2,5.98,(u[1]+w[1])/2);kz.rotation.y=ry;add(kz);/* biri kaldırımda, biri şeridin üstünde iki lamba */for(const [X,Yk,Z] of [[w[0]+Math.sin(ry)*.16,3.1,w[1]+Math.cos(ry)*.16],[u[0],5.35,u[1]]]){const b=new THREE.Mesh(kg,MAT.blk);b.position.set(X,Yk,Z);b.rotation.y=ry;add(b);for(let i=0;i<3;i++){const l=new THREE.Mesh(lg,d.lm[e.t][i]);l.position.set(X+Math.sin(ry)*.15,Yk+.35-i*.35,Z+Math.cos(ry)*.15);l.rotation.y=ry;add(l)}}}
   else if(d.ot==='d')lv.push([w[0],w[1],ry,'yolver']);else if(d.ot==='t'&&tali(A,d,e))lv.push([w[0],w[1],ry,'dur']);
   if(e.L-e.k[0]-e.k[1]>52&&d.k.length>2){const v=yerY(e,q,e.k[q?1:0]+16,e.hw+.75);if((e.no+q)%3===0)lv.push([v[0],v[1],Math.atan2(-v[2],-v[3]),'50']);const y=yerY(e,q,s-17,e.hw+.75);if((e.no+q)%3===1)lv.push([y[0],y[1],Math.atan2(-y[2],-y[3]),d.r?'donel':'yaya'])}}}
 // lambaların önünü kapatan ağaçlar dikilmez
 for(const L of [ag,pl])for(let i=L.length-1;i>=0;i--){const x=L[i][0],z=L[i][L===pl?2:1];if(ACK.some(w=>{const a=(x-w[0])*w[2]+(z-w[1])*w[3],y=(x-w[0])*-w[3]+(z-w[1])*w[2];return a>-24&&a<3&&Math.abs(y)<3}))L.splice(i,1)}
 for(const l of lv)sTabela(l[0],l[1],l[2],ylevha(l[3]),.78,.78,2.55);
 // binalar
 const BB=[],hs=S.by>2?[5,8,5,10,6,12,5,7]:S.by>1?[5,4,6,5,8,5,4,6]:[3,4,3,5,4,3,4,5];let bn=0,ev=[];const koy=(e,y,o,ic,duk,tip)=>{const k0=e.c?Math.max(4,e.c[y]):4,k1=Math.max(4,e.c[1-y]);let s=k0+3;while(s<e.L-k1-3){const w=tip==='ev'?9+rg()*3:13.5+rg()*4,d=tip==='ev'?9:12,bo=o>0?1:-1,of=bo*(e.hw+3.1+(tip==='ev'?2.4:0)+d/2);if(s+w>e.L-k1+1)break;const q=yerY(e,y,s+w/2,of),r=Math.atan2(q[3],q[2]),B={cx:q[0],cz:q[1],hx:w/2+.25,hz:d/2+.25,rot:r},K=obb(B);let uy=!BB.some(b=>Math.hypot(b.cx-B.cx,b.cz-B.cz)<26&&satHit(K,obb(b)));if(uy&&ic)for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])if(!icinde(ic,q[0]+(a*w/2*Math.cos(r)-b*d/2*Math.sin(r)),q[1]+(a*w/2*Math.sin(r)+b*d/2*Math.cos(r))))uy=false;if(uy){BB.push(B);bn++;const ry=-r+(bo>0?0:PI);if(tip==='ev')ev.push([q[0],.1,q[1],w,3.05*(1+(rg()*(S.by>1?3:2)|0))+1.4,d,ry]);else sBina(q[0],q[1],w,d,ry,hs[(bn*5+S.no)%8],S.tas&&S.by<3?(bn%2?2:0):bn%5===1&&S.by>1?1:bn%2?2:0,duk&&bn%4!==3,G);s+=w+.8+(rg()<.15?5:0)}else s+=3}};
 const my=A.ada.filter(a=>a.j===0).sort((a,b)=>Math.abs(a.i-(A.NX-2)*.5)-Math.abs(b.i-(A.NX-2)*.5))[0];my.tip='simge';let pk=0;A.ada.forEach((a,i)=>{if(a.tip)return;a.tip=pk<1&&i%4===2?(pk++,'park'):S.by===1&&(i%2===0)||S.by===2&&i%4===1?'ev':'bina'});
 for(const a of A.ada){const a_ic=a.ic,b=kutuP(a.p),c=[(b[0]+b[2])/2,(b[1]+b[3])/2];a.m=c;if(a.tip==='bina'||a.tip==='ev'){for(const q of a.L)koy(q.e,q.t,1,a.ic,a.tip==='bina',a.tip);const h=yuzey(halka(A.D,a.L,1,a.tip==='ev'?3.1:15.6),.2,SAHA.am);h.userData.guide=1;add(h);for(let i=0;i<(a.tip==='ev'?14:9);i++){const x=c[0]+(rg()-.5)*(b[2]-b[0]-52),z=c[1]+(rg()-.5)*(b[3]-b[1]-52);if(!BB.some(q=>Math.hypot(q.cx-x,q.cz-z)<9))ag.push([x,z,.7+rg()*.5,rg()*3|0])}}
  else{const h=yuzey(a.ic,.2,a.tip==='park'?SAHA.am:kald,a.tip==='park'?7:3);h.userData.guide=1;add(h);const n=a.tip==='park'?34:14;for(let i=0;i<n;i++){let x,z;if(a.tip==='park'){x=c[0]+(rg()-.5)*(b[2]-b[0]-26);z=c[1]+(rg()-.5)*(b[3]-b[1]-26)}else{const q=a.ic[(i/n*a.ic.length)|0];x=lerp(q[0],c[0],.07);z=lerp(q[1],c[1],.07);if(z<c[1]-20)continue}if(icinde(a.ic,x,z))S.palm&&i%2?pl.push([x,.1,z,9,9+rg()*3,9,rg()*6]):ag.push([x,z,.7+rg()*.6,rg()*3|0])}const bk=M('#8a5a34');for(let i=0;i<6;i++){const q=a.ic[(i/6*a.ic.length+3)|0],x=lerp(q[0],c[0],.12),z=lerp(q[1],c[1],.12);box(2,.09,.5,bk,x,.62,z,i);box(2,.45,.08,bk,x+Math.sin(i)*-.24,.9,z+Math.cos(i)*-.24,i)}
   if(a.tip==='simge'){SAHA.my=c;{const kk=(R,y,m,n)=>{const P=[];for(let i=0;i<(n||48);i++)P.push([c[0]+Math.cos(i/(n||48)*TAU)*R,c[1]+Math.sin(i/(n||48)*TAU)*R]);const t=yuzey(P,y,m,3);t.userData.guide=1;add(t);return P},k1=kald.clone(),k2=kald.clone();k1.color.multiplyScalar(.62);k2.color.multiplyScalar(.86);kk(31,.212,k1);kk(29.6,.216,k2);kk(24,.22,k1);kk(23.2,.224,kald);const cc=[];for(let i=0;i<12;i++){const a=(i+.5)/12*TAU,x=c[0]+Math.cos(a)*34,z=c[1]+Math.sin(a)*34;if(!icinde(a_ic,x+2,z+2)||!icinde(a_ic,x-2,z-2))continue;box(3.4,.62,1.5,SM.bor,x,.5,z,-a+PI/2);for(let q=0;q<26;q++){const u=(rg()-.5)*3,w=(rg()-.5)*1.1,ca=Math.cos(-a+PI/2),sa=Math.sin(-a+PI/2);cc.push([x+u*ca+w*sa,.84+rg()*.12,z-u*sa+w*ca,.17,.15,.17,rg()*6])}}kume(G,new THREE.SphereGeometry(1,6,5),SM.tas,cc,['#d8323a','#f0c020','#e87aa0','#ffffff','#4f8a35','#4f8a35'])}try{MY[S.my](G,c[0],c[1],S)}catch(e){console.error('meydan',S.my,e)}}}}
 const acik=S.uz.some(k=>/tarla|aycicek|lale|gul|bahce|cay|teleferik|antik/.test(k))&&sulu;for(const q of A.dis){const t=q.e.t,j=A.D[q.e.a].j,i=A.D[q.e.a].i;if(t==='h'&&j===0)continue;if(acik&&t==='v'&&i===0)continue;koy(q.e,q.t,-1,null,true,S.by===1&&q.e.no%2?'ev':'bina')}
 const rk=S.tas?(S.no===36||S.no===21?['#8b8378','#77706a','#9a9186']:['#d9c190','#cdb27c','#e2cd9f']):S.beyaz?['#fbfbf8','#f3f3ee']:S.duz?['#efe9da','#e2d6bd','#d8c9a8']:['#e8dcc4','#f0ead9','#d9b48c','#e6c9b0','#cfd5d6','#f2e2b8'];const eg=evGeo(S.duz);kume(G,eg,SM.ev,ev,rk,1);
 // yamaç evleri
 {const L=[],nn=(SET.gfx==='l'?300:760)*(.45+S.by*.3);let dn=0;while(L.length<nn&&dn++<7000){const a=rnd()*TAU,r=75+Math.pow(rnd(),.8)*330,x=Math.cos(a)*(r+hx),z=Math.sin(a)*(r+hz);let q=z;if(S.su&&z<-hz-6){if(S.su!=='n'){if(rnd()<.6)continue;q=-hz-(S.su==='g'?450:700)-rnd()*170}else if(q>-hz-140)continue}if(acik&&x<-hx&&x>-hx-150)continue;if(!S.su&&q<-hz&&q>-hz-190&&Math.abs(x)<hx+60)continue;if(Math.abs(x)<hx+34&&q>-hz&&q<hz+34)continue;if((S.tp||[]).some(t=>Math.hypot(x-t[0],q-t[1])<(t[4]?t[2]*.55:t[2]*2.1)))continue;if(nF(x*.012+4,q*.012,3)<.42)continue;const y=yk(x,q);if(y<-.3||y>120||Math.max(Math.abs(yk(x+7,q)-yk(x-7,q)),Math.abs(yk(x,q+7)-yk(x,q-7)))>11)continue;const kt=1+(rnd()*(S.duz||S.by===1?3:6)|0),w=9+rnd()*7;L.push([x,y-1.6,q,w,3.05*kt+1.8,9+rnd()*5,Math.round(rnd()*4)*.4])}kume(G,eg,SM.ev,L,rk)}
 // çevre ağaçları
 {const cok=S.uz.includes('orman')?2.4:1,n=(SET.gfx==='l'?130:430)*S.ag*cok;for(let i=0;i<n;i++){const q=rnd()*TAU,r=48+rnd()*240,x=Math.cos(q)*(r+hx),z=Math.sin(q)*(r+hz);if(S.su&&z<-hz-2&&(S.su!=='n'||z>-hz-84))continue;if(Math.abs(x)<hx+30&&z>-hz&&z<hz+30)continue;if(!S.su&&z<-hz&&z>-hz-85&&Math.abs(x)<hx+20)continue;if(acik&&x<-hx&&x>-hx-140)continue;const y=yk(x,z);if(y<-.2||y>(S.dagKar?150:240))continue;ag.push([x,z,.9+rnd()*.6,(rnd()*3)|0])}
  for(let x=-hx+4;x<hx;x+=S.palm?10:15)if(!SAHA.S.o||S.o!=='istanbul'){const z=-hz-(sulu?2.3:6);S.palm?pl.push([x,0,z,9,9.5+rnd()*2.5,9,rnd()*6]):sulu||ag.push([x,z,.7+rnd()*.3,(rnd()*3)|0])}
  agacSahada(ag,G,(x,z)=>Math.abs(x)<hx+4&&Math.abs(z)<hz+4?.12:yk(x,z));kume(G,palmGeo(),SM.palm,pl,null,1)}
 // çim, taş
 if(SET.gfx!=='l'&&!S.kis){const g=new THREE.BufferGeometry(),P=[],N=[],U=[],I=[];for(let k=0;k<3;k++){const a=k*PI/3,c=Math.cos(a)*.5,s=Math.sin(a)*.5,b=P.length/3;P.push(-c,0,-s,c,0,s,c,.5,s,-c,.5,-s);for(let j=0;j<4;j++)N.push(0,1,0);U.push(0,0,1,0,1,1,0,1);I.push(b,b+1,b+2,b,b+2,b+3)}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const L=[],nn=SET.gfx==='h'?2600:1200;for(let i=0;i<nn;i++){let x,z,y;if(i%4===0&&A.ada.some(a=>a.tip==='park')){const a=A.ada.find(a=>a.tip==='park');x=a.m[0]+(rnd()-.5)*70;z=a.m[1]+(rnd()-.5)*62;if(!icinde(a.ic,x,z))continue;y=.15}else{if(sulu)continue;x=(rnd()-.5)*hx*2;z=-hz-4.4-Math.pow(rnd(),1.6)*18;y=yk(x,z)}const q=.7+rnd()*.9;L.push([x,y,z,q,q*(.7+rnd()*.7),q,rnd()*6])}const im=kume(G,g,SM.ot,L,[S.zemin[0],S.zemin[2],'#a9b06a']);if(im){im.layers.disable(2);im.receiveShadow=true}}
 if(sulu){box(hx*2+60,1.7,1.4,MAT.conc,0,-.7,-hz-4.6);const br=[];for(let x=-hx-26;x<=hx+26;x+=2.2)br.push([x,.62,-hz-4.4,.07,.95,.07]);kume(G,new THREE.BoxGeometry(1,1,1),SM.dir||(SM.dir=M('#9aa1a8',{metalness:.6,roughness:.4})),br);box(hx*2+52,.08,.1,SM.dir,0,1.08,-hz-4.4);box(hx*2+52,.05,.06,SM.dir,0,.66,-hz-4.4);const ts=[];for(let i=0;i<260;i++){const x=(rnd()-.5)*(hx*2+80),s=.7+rnd()*1.1;ts.push([x,-1.2+rnd()*.5,-hz-6-rnd()*3.2,s,s*.7,s,rnd()*6,rnd(),rnd()])}kume(G,new THREE.DodecahedronGeometry(.8,0),SM.tas,ts,['#8f8c86','#77746f','#a39f97'],1)}
 {const ks=[];for(let i=0;i<(S.kaya?220:50);i++){const x=(rnd()-.5)*hx*2.6,z=-hz-10-rnd()*90,s=.3+Math.pow(rnd(),3)*2.4;if(S.su)continue;ks.push([x,yk(x,z)+s*.12,z,s,s*.6,s,rnd()*6,rnd(),rnd()])}kume(G,new THREE.DodecahedronGeometry(.8,1),SM.tas,ks,S.no===21||S.no===36?['#4a4744','#3b3936']:['#a39c8c','#8f8878','#b7af9d'],1)}
 // aydınlatma
 {const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),Yy=new THREE.Vector3(0,1,0),b1=new THREE.Vector3(1,1,1),st=SM.drk||(SM.drk=M('#5b646e',{metalness:.3,roughness:.5})),g1=new THREE.CylinderGeometry(.08,.14,8.2,8);g1.translate(0,4.1,0);const g2=new THREE.BoxGeometry(2,.09,.09);g2.translate(.95,8.1,0);const g3=new THREE.BoxGeometry(.8,.1,.3);g3.translate(1.8,8.02,0);SAHA.lb=new THREE.MeshStandardMaterial({color:'#e8e4d8',emissive:'#ffd08a',emissiveIntensity:0});for(const [g,m] of [[g1,st],[g2,st],[g3,SAHA.lb]]){const im=new THREE.InstancedMesh(g,m,dk.length);dk.forEach((t,i)=>{q.setFromAxisAngle(Yy,t[2]);M4.compose(new THREE.Vector3(t[0],.1,t[1]),q,b1);im.setMatrixAt(i,M4)});im.frustumCulled=false;im.castShadow=true;G.add(im)}
  const uc=dk.map(t=>[t[0]+Math.cos(t[2])*1.8,t[1]-Math.sin(t[2])*1.8]),N=SAHA.gc=new THREE.Group();N.visible=false;G.add(N);const hg=new THREE.PlaneGeometry(25,25);hg.rotateX(-PI/2);const hi=new THREE.InstancedMesh(hg,new THREE.MeshBasicMaterial({map:isikDoku(),color:'#ffb866',transparent:true,opacity:.62,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}),uc.length);uc.forEach((t,i)=>{M4.makeTranslation(t[0],.2,t[1]);hi.setMatrixAt(i,M4)});hi.frustumCulled=false;hi.renderOrder=2;N.add(hi);
  const cg=new THREE.ConeGeometry(4.4,8,20,1,true);cg.translate(0,-4,0);const ci=new THREE.InstancedMesh(cg,huzM(['1.','.72','.4'],.07),uc.length);uc.forEach((t,i)=>{M4.makeTranslation(t[0],8.1,t[1]);ci.setMatrixAt(i,M4)});ci.frustumCulled=false;ci.renderOrder=3;N.add(ci);const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(uc.flatMap(t=>[t[0],8.05,t[1]]),3));const pp=new THREE.Points(pg,new THREE.PointsMaterial({map:isikDoku(),color:'#ffc987',size:4.5,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));pp.frustumCulled=false;N.add(pp)}
 // uzak simgeler
 S.uz.forEach((k,i)=>{const p=YR(i);try{UZ[k](G,p[0],p[1],yk(p[0],p[1])-1,S)}catch(e){console.error('simge',k,e)}});
 kusKur(G,S);mergeStatic(G);BUILD=null;BLVL=null;
 // trafik
 trafikKur(A);const na=SET.gfx==='l'?7:S.by>2?17:S.by>1?14:11;for(let i=0;i<na;i++){const g=decorCar();g.userData.akan=1;G.add(g);SAHA.arb.push({g,v:0,h:8.6+rg()*3.4,no:i,bk:0})}
 {const n=na,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*12).fill(-99),3));const c=new Float32Array(n*12);for(let i=0;i<n*4;i++)c.set(i%4<2?[1,.95,.8]:[1,.08,.05],i*3);g.setAttribute('color',new THREE.BufferAttribute(c,3));const p=SAHA.np=new THREE.Points(g,new THREE.PointsMaterial({map:isikDoku(),vertexColors:true,size:2.1,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;p.visible=false;G.add(p)}
 // hedef ve yol okları
 const hm=SAHA.hm=new THREE.Group(),z1=new THREE.Mesh(new THREE.PlaneGeometry(2.3,12),new THREE.MeshBasicMaterial({color:'#2ee07a',transparent:true,opacity:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6}));z1.rotation.x=-PI/2;const zk=new THREE.Group();zk.add(z1);hm.add(zk);const ok=new THREE.Mesh(new THREE.ConeGeometry(.6,1.2,4),new THREE.MeshBasicMaterial({color:'#2ee07a'}));ok.rotation.x=PI;hm.add(ok);hm.userData={zk,z1,ok};G.add(hm);
 {const s=new THREE.Shape();s.moveTo(-.75,-.45);s.lineTo(0,.35);s.lineTo(.75,-.45);s.lineTo(.75,.05);s.lineTo(0,.85);s.lineTo(-.75,.05);const g=new THREE.ShapeGeometry(s);g.rotateX(-PI/2);const im=SAHA.okl=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:'#3ea6ff',transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5}),12);im.frustumCulled=false;im.renderOrder=2;G.add(im)}
 parcaKur(G);
 const ek=()=>{if(!PK.I||!SAHA)return;const n=SET.gfx==='l'?3:7,ad=['nathan','claudia','eric'];for(let i=0;i<n;i++){const o=insanYap(ad[i%3],.95+i*.012);G.add(o.g);SAHA.ins.push(Object.assign(yayaYol(i),{o,f:i*1.7}))}};
 OFFPOS.saha=[[999,999],[999,999]];if(OFFM)OFFM.forEach(o=>o.id=null);
 // başlangıç: kuzey (manzara) yolu, batıya doğru
 const be=A.E.filter(e=>e.t==='h'&&A.D[e.a].j===0).pop(),by=be.yo[1];SAHA.bas=by;const bp=yerY(be,1,by.k0+7,3.3);SAHL.name=S.ad+' yol etabı';SAHL.start=[bp[0],bp[1],Math.atan2(bp[2],-bp[3])];SAHL.focus=[0,0,70];
 for(let k=be.pk?be.pk.length-1:-1;k>=0;k--){const q=yer(be,be.pk[k][0],be.pk[k][1]*4.5);if(Math.hypot(q[0]-bp[0],q[1]-bp[1])<17)aracSil(q)}
 SAHA.arb.forEach((c,i)=>aracKoy(c,rg,1));if(PK.I)ek();else SAHA.ek=ek;return SAHA}
function aracSil(q){for(let i=OBST.length-1;i>=0;i--)if(OBST[i].lvl==='saha'&&Math.hypot(OBST[i].cx-q[0],OBST[i].cz-q[1])<.6)OBST.splice(i,1);for(const o of SAHA.G.children.slice())if(o.userData.oto&&!o.userData.akan&&Math.hypot(o.position.x-q[0],o.position.z-q[1])<.6){SAHA.G.remove(o);const k=OTOL.indexOf(o);if(k>=0)OTOL.splice(k,1)}}
const tali=(A,d,e)=>{const n=A.D.indexOf(d),u=x=>{const q=x.a===n?0:1;return yerY(x,q,4,0)},w=u(e);return !d.k.some(x=>x!==e&&(()=>{const v=u(x);return v[2]*w[2]+v[3]*w[3]<-.75})())};
function kusKur(G,S){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.35,0,0,.35,1.2,.0,.1, 0,0,-.35,-1.2,0,.1,0,0,.35],3));g.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(12).fill(0),2));const m=zen(new THREE.MeshStandardMaterial({color:S.su?'#f4f5f6':'#33363a',side:THREE.DoubleSide,roughness:.9}),{k:'kus',vd:'attribute float fz;',v:'{transformed.y+=abs(position.x)*sin(uT*7.+fz*6.)*.45;float a=uT*(.1+fz*.05)+fz*6.283,r=30.+fz*90.;float c=cos(-a),s=sin(-a);transformed.xz=mat2(c,s,-s,c)*transformed.xz;transformed+=vec3(cos(a)*r,26.+fz*22.+sin(uT*.5+fz*9.)*3.,sin(a)*r-110.);}'});const n=22,im=new THREE.InstancedMesh(g,m,n),fz=new Float32Array(n);for(let i=0;i<n;i++){fz[i]=rnd();im.setMatrixAt(i,new THREE.Matrix4())}g.setAttribute('fz',new THREE.InstancedBufferAttribute(fz,1));im.frustumCulled=false;G.add(im)}
/* =================== TRAFİK =================== */
function aracKoy(c,rg,ilk){const A=SAHA.A;for(let n=0;n<40;n++){const Y=A.S[(rg()*A.S.length)|0],l=Y.l[(rg()*Y.l.length)|0],s=rg()*(l.L-8),p=cizgiAt(l,s);if(Y===SAHA.bas&&ilk)continue;if(V&&!ilk&&Math.hypot(p[0]-V.x,p[1]-V.z)<75)continue;if(SAHA.arb.some(q=>q!==c&&q.p&&Math.hypot(q.p[0]-p[0],q.p[1]-p[1])<13))continue;c.yl=l;c.s=s;c.p=p;c.v=0;c.bk=0;c.c=aracSec(l,rg);c.g.position.set(p[0],.012,p[1]);c.g.rotation.y=p[2];return}}
function aracSec(l,rg){const Y=l.Y;let L=Y.c.filter(c=>c.yon!=='u'&&(c.l0===l||Y.l.length===1));if(!L.length)L=Y.c.filter(c=>c.l0===l);if(!L.length)L=Y.c;const c=L[((rg||Math.random)()*L.length)|0];return c}
function trafikSim(dt,t){const A=SAHA.A,B=SAHA.arb;for(const d of A.D)if(d.lm){const q=isikD(d,t);for(const e of['h','v'])d.lm[e].forEach((m,i)=>m.emissiveIntensity=i===q[e]?1.25:0)}
 for(const c of B){const y=c.yl,p=c.p,fx=-Math.sin(p[2]),fz=-Math.cos(p[2]);let hd=c.h,kb=0;const bak=(x,z,r,g)=>{const dx=x-p[0],dz=z-p[1],o=dx*fx+dz*fz,w=Math.abs(dx*fz-dz*fx);if(o>0&&o<r+14&&w<(g||1.95)){const u=Math.max(0,o-r);const h=u<.6?0:Math.min(c.h,Math.sqrt(2*2.6*u));if(h<hd){hd=h;kb=1}}};
  if(y.g){/* kavşakta düz ileri değil, gideceği kavis boyunca bak */let W=null;const yb=(x,z,sx,sz)=>{if((x-p[0])**2+(z-p[1])**2>320)return;if(!W){W=[];for(let u=2;u<15;u+=1.1){const s=c.s+u;W.push([u,s<y.L?cizgiAt(y,s):cizgiAt(y.l1,Math.min(s-y.L,y.l1.L))])}}for(const w of W)for(const k of[-1.5,0,1.5])if((w[1][0]-x-sx*k)**2+(w[1][1]-z-sz*k)**2<4){const u=Math.max(0,w[0]-3.9),h=u<.5?0:Math.min(c.h,Math.sqrt(2*2.6*u));if(h<hd){hd=h;kb=1}return}};if(V){const sx=Math.sin(V.a),sz=-Math.cos(V.a);yb(V.x,V.z,sx,sz);if(V.v>2&&sx*fx+sz*fz<.3)yb(V.x+sx*V.v*.8,V.z+sz*V.v*.8,sx,sz)}for(const q of B)if(q!==c&&Math.cos(q.p[2]-p[2])>-.25)yb(q.p[0],q.p[1],-Math.sin(q.p[2]),-Math.cos(q.p[2]))}
  else{if(V){const k=Math.sin(V.a)*fx-Math.cos(V.a)*fz;bak(V.x,V.z,6.1,k<-.3?1.55:1.95)}for(const q of B)if(q!==c){const g=Math.cos(q.p[2]-p[2]);if(g>-.25)bak(q.p[0],q.p[1],6)}}for(const q of SAHA.ins)if(q.yolda)bak(q.x,q.z,4.2,2.6);
  const kal=y.L-c.s;if(y.g){hd=Math.min(hd,y.yon==='s'?8:y.d.r?5.6:4.8)}
  else{const n=c.c,vt=n.yon==='s'?8:n.d.r?5.6:4.8;hd=Math.min(hd,Math.sqrt(vt*vt+2*2.2*Math.max(0,kal)));if(kal<34){let dur=false;const d=n.d;if(d.ot==='i'){const l=isikD(d,t)[y.Y.e.t];if(l===0||l===1&&kal>c.v*c.v/7)dur=true}
     if(kal<9&&!dur){const m=q=>q.yl.g&&q.yl.d===d&&n.x.has(q.yl);if(B.some(q=>q!==c&&m(q)))dur=true;if(V&&Math.hypot(V.x-d.x,V.z-d.z)<(d.r?30:27)&&V.v>.4){const vx=Math.sin(V.a)*V.v,vz=-Math.cos(V.a)*V.v;for(const k of[0,.7,1.4,2.2])for(const q of n.p)if((q[0]-V.x-vx*k)**2+(q[1]-V.z-vz*k)**2<11){dur=true;break}}else if(V&&Math.hypot(V.x-d.x,V.z-d.z)<13&&Math.abs(V.v)<=.4){for(const q of n.p)if((q[0]-V.x)**2+(q[1]-V.z)**2<9){dur=true;break}}
      if(!dur&&n.yon==='l'&&!d.r&&V&&V.v>.4){const vx=Math.sin(V.a),vz=-Math.cos(V.a),ux=d.x-V.x,uz=d.z-V.z;if(vx*fx+vz*fz<-.5&&ux*vx+uz*vz>-3&&Math.hypot(ux,uz)<46&&Math.abs(ux*vz-uz*vx)<9)dur=true}
      if(!dur&&n.yon==='l'&&!d.r)for(const q of B)if(q!==c&&!q.yl.g&&q.c&&q.c.d===d&&n.x.has(q.c)&&q.c.yon!=='l'&&q.yl.L-q.s<20&&q.v>2)dur=true;if(!dur&&d.r&&B.some(q=>q!==c&&q.yl.g&&q.yl.d===d&&Math.hypot(q.p[0]-p[0],q.p[1]-p[1])<13&&q.yl.Y!==y.Y))dur=true;
      if(!dur&&d.ot==='t'&&y.Y.dr===undefined)y.Y.dr=tali(A,d,y.Y.e);if(!dur&&y.Y.dr&&!c.dd){dur=true;if(kal<3.4&&c.v<.3)c.dd=1}
      const cs=n.l1.p[0];if(!dur&&B.some(q=>q!==c&&q.v<2&&(q.yl===n.l1||q.yl.g&&q.yl.l1===n.l1)&&Math.hypot(q.p[0]-cs[0],q.p[1]-cs[1])<7))dur=true}
     if(dur){const u=Math.max(0,kal-2.6),h=u<.35?0:Math.sqrt(2*2.6*u);if(h<hd){hd=h;kb=kb||2}}}}
  const a0=c.s;c.ps=c.s;c.v+=clamp(hd-c.v,-9*dt,2.3*dt);if(c.v<.02&&hd===0)c.v=0;c.s+=c.v*dt;if(c.s>=y.L){c.s-=y.L;if(y.g){c.yl=y.l1;c.c=aracSec(y.l1)}else{c.yl=c.c;c.dd=0}}
  c.p=cizgiAt(c.yl,c.s);c.bk=c.v<.15?c.bk+dt:0;if(V&&(c.bk>38||c.bk>27&&Math.hypot(c.p[0]-V.x,c.p[1]-V.z)>60))aracKoy(c,Math.random);if(c.tm)c.tm=Math.max(0,c.tm-dt*.25);
  c.g.position.set(c.p[0],.012,c.p[1]);let d=c.p[2]-c.g.rotation.y;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;c.g.rotation.y+=d*Math.min(1,dt*8)}}
/* yayalar: kaldırımda tur atar, ışıkta karşıya geçer */
function yayaYol(i){const A=SAHA.A;if(i<3){const L=[];for(const d of A.D)if(d.ot==='i'||d.r)for(const e of d.k)L.push([d,e]);if(L.length){const by=SAHA.bas,dn=A.D[by.son];L.sort((a,b)=>Math.hypot(a[0].x-dn.x,a[0].z-dn.z)-Math.hypot(b[0].x-dn.x,b[0].z-dn.z));const [d,e]=L[i*2%L.length],q=e.a===A.D.indexOf(d)?0:1,s=(q?e.L-e.k[1]:e.k[0])+(q?2.2:-2.2),a=yer(e,s,-e.hw-1.6),b=yer(e,s,e.hw+1.6);return {k:'gec',a,b,d,e,u:0,y:1,x:a[0],z:a[1]}}}
 const a=A.ada[(i*3)%A.ada.length],p=cizgiH(halka(A.D,a.L,1,1.9).concat([halka(A.D,a.L,1,1.9)[0]]));return {k:'tur',p,s:p.L*(i*.37%1),x:0,z:0,y:i%2?1:-1}}
function yayaSim(dt,t){for(const q of SAHA.ins){const o=q.o;let h=0;if(q.k==='tur'){q.s=(q.s+q.y*1.15*dt+q.p.L)%q.p.L;const p=cizgiAt(q.p,q.s);q.x=p[0];q.z=p[1];const r=p[2]+(q.y<0?PI:0);let d=r-o.g.rotation.y;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;o.g.rotation.y+=d*Math.min(1,dt*6);o.g.position.set(q.x,.15,q.z);h=1;q.yolda=false}
  else{let git=q.u>0&&q.u<1;const L=Math.hypot(q.b[0]-q.a[0],q.b[1]-q.a[1]);if(!git){q.bk=(q.bk||0)+dt;if(q.bk>3){if(q.d.lm){const l=isikD(q.d,t);git=l[q.e.t]===0&&l[q.e.t==='h'?'v':'h']===2&&!yakinArac(q)}else git=!yakinArac(q)}}if(git){q.bk=0;q.u=clamp(q.u+q.y*dt*1.35/L,0,1);if(q.u===0||q.u===1)q.y*=-1;h=1}q.x=lerp(q.a[0],q.b[0],q.u);q.z=lerp(q.a[1],q.b[1],q.u);const u=q.u*L;q.yolda=u>1.3&&u<L-1.3;const s=git?q.y:(q.u<.5?1:-1);o.g.rotation.y=Math.atan2(-(q.b[0]-q.a[0])*s,-(q.b[1]-q.a[1])*s);o.g.position.set(q.x,q.yolda?.01:.15,q.z)}
  const g=Math.hypot(q.x-cam.position.x,q.z-cam.position.z)<95;o.g.visible=g;if(!g)continue;o.faz+=h*dt*6.2;poz(o,h?{yuru:1}:{bak:Math.sin(t*.5+q.f)*.6,bakX:.05})}}
const yakinArac=q=>{for(const c of SAHA.arb)if(c.v>.4&&Math.hypot(c.p[0]-(q.a[0]+q.b[0])/2,c.p[1]-(q.a[1]+q.b[1])/2)<17)return true;return V&&Math.abs(V.v)>.5&&Math.hypot(V.x-(q.a[0]+q.b[0])/2,V.z-(q.a[1]+q.b[1])/2)<20};
/* =================== OYUNCU: yolda kalma, yer bulma, yönlendirme =================== */
const asfaltta=(x,z)=>{const A=SAHA;if(!icinde(A.A.dp,x,z))return false;for(const a of A.ada)if(x>a.b[0]&&x<a.b[2]&&z>a.b[1]&&z<a.b[3]&&icinde(a.p,x,z))return false;return true};
const disarda=()=>{const c=corners(V,-.22);for(let i=0;i<4;i++)if(!asfaltta(c[i][0],c[i][1]))return c[i];const f=[(c[0][0]+c[3][0])/2,(c[0][1]+c[3][1])/2],g=[(c[1][0]+c[2][0])/2,(c[1][1]+c[2][1])/2];return asfaltta(f[0],f[1])?asfaltta(g[0],g[1])?null:g:f};
// kaldırıma değince durma yerine kenar boyunca kay
function sahaYol(L,prev,dt){const n=disarda();if(!n)return;let bd=1e9,t=null;for(const P of [SAHA.A.dp].concat(SAHA.ada.map(a=>a.p)))for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if(Math.abs(a[0]-n[0])>14&&Math.abs(b[0]-n[0])>14)continue;const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz;if(l2<1e-4)continue;const k=clamp(((n[0]-a[0])*dx+(n[1]-a[1])*dz)/l2,0,1),px=a[0]+dx*k,pz=a[1]+dz*k,d=(px-n[0])**2+(pz-n[1])**2;if(d<bd){bd=d;const l=Math.sqrt(l2);t=[dx/l,dz/l,px-n[0],pz-n[1]]}}
 const v0=V.v,S=spec(),dx=V.x-prev.x,dz=V.z-prev.z,a1=V.a;const koy=(x,z,a)=>{const f=fwd(a);V.x=x;V.z=z;V.a=a;V.rx=x-f[0]*S.RO;V.rz=z-f[1]*S.RO};let ok=false;if(t){const k=dx*t[0]+dz*t[1],nl=Math.hypot(t[2],t[3])||1,q=Math.min(.12,nl+.015),nx=t[2]/nl*q,nz=t[3]/nl*q;const f=fwd(prev.a),yo=Math.atan2(t[0],-t[1]);let da=adiff(yo,prev.a);if(Math.abs(da)>PI/2)da+=da>0?-PI:PI;const dn=clamp(da,-1.1*dt,1.1*dt)*Math.min(1,Math.abs(v0));for(const[m,e]of[[1,dn],[1,0],[0,dn],[0,0]]){koy(prev.x+t[0]*k*m+nx,prev.z+t[1]*k*m+nz,prev.a+e);if(!disarda()){ok=true;V.v=v0*(m?Math.max(0,1-3.2*dt):.5);break}}}
 if(!ok){Object.assign(V,prev);V.v=0}if(Math.abs(v0)>1.6&&!L.sr){L.sr=1;SFX2.cone();serCeza(L,'yol','Kaldırıma sürttün. Şeridini koru.')}L.st=.6}
function yerBul(x,z,a){const f=fwd(a);let b=null;for(const e of SAHA.A.E){const q=yolda(e,x,z);if(q.d>e.hw+.6)continue;const c=f[0]*q[2]+f[1]*q[3],y=c<0?1:0,s=y?e.L-q[0]:q[0];if(Math.abs(c)<.45)continue;if(!b||q.d<b.q.d)b={e,y,s,lat:y?-q[1]:q[1],q,Y:e.yo[y]}}return b}
function sahaHedef(L){const A=SAHA.A,B=L.yb||SAHA.bas;let h=null;for(let n=0;n<80&&!h;n++){const Y=A.S[(Math.random()*A.S.length)|0];if(Y===B||Y.e===B.e||Y.e.bl&&0)continue;const u=Y.dur-Y.k0;if(u<34)continue;const r=rotaBul(A,B,Y);if(!r||r.length<2||r.length>5)continue;const s=Y.k0+u*(.5+Math.random()*.22);h={Y,s,r}}if(!h)return;const p=yerY(h.Y.e,h.Y.y,h.s,h.Y.e.hw-1.25);h.x=p[0];h.z=p[1];h.a=Math.atan2(p[2],-p[3]);for(const w of h.Y.e.pk||[]){const q=yer(h.Y.e,w[0],w[1]*4.5);const o=(q[0]-p[0])*Math.sin(h.a)-(q[1]-p[1])*Math.cos(h.a);if(Math.hypot(q[0]-p[0],q[1]-p[1])<30&&o>-15&&o<27)aracSil(q)}h.ad=(L.hd=(L.hd===undefined?SAHA.S.no:L.hd+1))%4===0&&0?'':YERAD[L.hd%YERAD.length];L.h=h;const u=SAHA.hm.userData;SAHA.hm.position.set(p[0],0,p[1]);u.zk.rotation.y=-h.a;u.z1.position.y=.03;L.rt=h.r.slice();L.mt=null;hocaYon(L,B)}
const YONT={s:'düz devam et',l:'sola dön',r:'sağa dön',u:'geri dön'};
function hocaYon(L,Y){const s=SAHL.steps[0],h=L.h;let t,x='';if(!L.rt.length){t=h.ad+' bu yolda. Sağa sinyal ver, kenara yanaş ve dur.';x='Yeşil alanda sağ kaldırıma yakın dur.'}else{const c=L.rt[0],d=c.d;t=d.r?'Dönel kavşaktan '+(c.yon==='s'?'karşıya geç.':c.yon==='r'?'sağa çık.':'sola çık.'):(d.k.length===2?(c.yon==='s'?'Yolu takip et, ':'Yol sonunda '):(d.ot==='i'?'Işıklar':'İlk kavşak')+(c.yon==='s'?(d.ot==='i'?'da ':'ta '):(d.ot==='i'?'dan ':'tan ')))+YONT[c.yon]+'.';x='Hedef: '+h.ad+(c.yon==='s'?'':'. Dönmeden önce sinyal ver.')}if(L.mt===t)return;L.mt=t;s.t=t;s.x=x;if(state.mode==='play')updHoca()}
const SAHL={id:'saha',veh:'car',name:'Yol etabı',icon:'yol',d:'Kendi ilinin yollarında yol etabı.',start:[0,0,0],gear:'D',focus:[0,0,60],noPrep:true,ist:'',tips:[],errs:[],gizli:1,
 setup(L){V.belt=true;V.v=0;L.puan=0;L.cd={};L.hc=0;L.temiz=0;L.sg={};L.yb=SAHA.bas;L.pv=null;L.hd=undefined;L.et=0;if(SAHA.arb.length)for(const c of SAHA.arb)if(c.p&&Math.hypot(c.p[0]-L.start[0],c.p[1]-L.start[1])<16)aracKoy(c,Math.random);L.h=null;sahaHedef(L)},
 tick(L,dt){const t=state.t,A=SAHA.A;trafikSim(dt,t);yayaSim(dt,t);havaKural(L,dt);L.st=(L.st||0)-dt;if(L.st<0)L.sr=0;if(V.sig)L.sg[V.sig]=t;if(kmh()>55)serCeza(L,'hiz_asimi','Hız sınırı 50. Yavaşla.');L.temiz+=Math.abs(V.v)*dt;
  // araç teması: ikisi de son temiz konuma döner, kimse kilitlenmez
  const Bx=vObb(V);for(const c of SAHA.arb){if(Math.hypot(c.p[0]-V.x,c.p[1]-V.z)>5.6)continue;const a=-c.p[2],B={cx:c.p[0],cz:c.p[1],hx:.84,hz:2.05,u1:[Math.cos(a),Math.sin(a)],u2:[-Math.sin(a),Math.cos(a)]};if(!satHit(Bx,B))continue;const f=fwd(V.a),on=((c.p[0]-V.x)*f[0]+(c.p[1]-V.z)*f[1])*Math.sign(V.v||0),hv=Math.abs(V.v);if(hv>.7&&(hv>c.v*.6||on>0)){SFX2.cone();serCeza(L,'carpma','Bir araca çarptın. Takip mesafesini koru.')}if(L.pv&&hv>.02){const g=V.gear,s=V.st;Object.assign(V,L.pv);V.v=-Math.sign(V.v||L.pvv||1)*Math.min(.35,hv*.12);V.gear=g;V.st=s}c.v=0;if(c.yl&&c.ps!==undefined&&c.ps<=c.s)c.s=c.ps;c.p=cizgiAt(c.yl,c.s);c.tm=(c.tm||0)+dt*1.25;if(c.tm>1.1){c.tm=0;aracKoy(c,Math.random)}break}
  L.pv={x:V.x,z:V.z,a:V.a,rx:V.rx,rz:V.rz};L.pvv=V.v;for(const q of SAHA.ins)if(q.yolda&&Math.hypot(q.x-V.x,q.z-V.z)<3.1){const l=local2(V,q.x,q.z);if(Math.abs(l[0])<1.15&&Math.abs(l[1])<2.5&&Math.abs(V.v)>.2){V.v=0;serCeza(L,'yaya','Yayaya yol vermelisin!')}}
  const y=yerBul(V.x,V.z,V.a);L.yr=y;if(y){const Y=y.Y,on=y.s+1.95,kal=Y.dur-on;
   // yeni yola geçildi mi
   if(y.s>Y.k0-1&&y.s<Y.dur+1&&Y!==L.yb){const E=L.yb,c=E&&E.c.find(c=>c.Z===Y);if(c&&!L.ilk){if((c.yon==='l'||c.yon==='r')&&!c.d.r&&t-(L.sg[c.yon==='l'?-1:1]||-99)>9)serCeza(L,'sinyal','Dönüşte sinyal vermedin.')}L.yb=Y;L.dr=0;if(L.h){if(L.rt.length&&L.rt[0].Z===Y)L.rt.shift();else if(Y===L.h.Y)L.rt=[];else{const r=rotaBul(A,Y,L.h.Y);L.rt=r||[];if(c)toast('Yol yeniden hesaplandı','i')}hocaYon(L,Y)}}
   // dur çizgisi
   const d=A.D[Y.son],k=Y;if(L.ck===k&&L.ko>0&&kal<=0&&L.ko<3&&V.v>.4){if(d.ot==='i'&&isikD(d,t)[Y.e.t]===0&&isikD(d,t-.7)[Y.e.t]===0)serCeza(L,'isik','Kırmızı ışıkta geçtin.');else if(d.ot==='t'&&tali(A,d,Y.e)&&!L.dr)serCeza(L,'dur','DUR levhasında tam durmalısın.')}if(kal<7&&kal>-.5&&Math.abs(V.v)<.35)L.dr=1;L.ck=k;L.ko=kal;
   // karşı şerit
   const ters=y.s>Y.k0+4&&y.s<Y.dur-4&&y.lat<(Y.e.bl?-.9:-.75)&&V.v>1;L.wl=ters?(L.wl||0)+dt:0;if(L.wl>1.7){L.wl=0;serCeza(L,'serit','Karşı şerittesin. Sağdan git.')}}
  const h=L.h;if(h&&Math.hypot(h.x-V.x,h.z-V.z)<4.6&&stopped()&&Math.abs(adiff(V.a,h.a))<.45){L.puan+=100+(L.hc?0:50);L.et++;const sg=t-(L.sg[1]||-99)<12;if(!sg)L.puan-=10;SFX.ok();toast(h.ad+' ✓ +'+(100+(L.hc?0:50))+(sg?'':' · yanaşırken sağ sinyal −10'),'g');L.hc=0;L.yb=h.Y;sahaHedef(L)}
  if(L.temiz>300){L.temiz=0;L.puan+=20;toast('Temiz sürüş +20','g')}},
 meter(L){const y=L.yr,h=L.h;if(!h)return '';let m,o;const c=L.rt[0];if(c&&y&&y.Y===c.Y){m=Math.max(0,y.Y.dur-y.s-2);o={s:0,l:-90,r:90,u:180}[c.yon]}else{const a=Math.atan2(h.x-V.x,-(h.z-V.z))-V.a;m=Math.hypot(h.x-V.x,h.z-V.z);o=L.rt.length?0:a*180/PI|0;if(c)m=0}return (c?(c.d.r?'Dönel kavşak':'Kavşağa'):'Hedefe')+'<b><span style="display:inline-block;transform:rotate('+o+'deg)">↑</span> '+(m|0)+' m</b>Puan '+L.puan+(HAVA.on&&HAVA.y?' · Islak, 40':' · Sınır 50')},
 steps:[{t:'',x:'',ok:()=>false}]};
const local2=(v,x,z)=>{const c=Math.cos(v.a),s=Math.sin(v.a),dx=x-v.x,dz=z-v.z;return [dx*c+dz*s,-dx*s+dz*c]};
/* ---- küçük harita ---- */
let _shT=0;function sahaHarita(c,buyuk){const t=performance.now();if(!buyuk&&t-_shT<120)return;_shT=t;const W=c.width=buyuk?400:264,H=c.height=buyuk?300:184,g=c.getContext('2d'),A=SAHA.A,L=state.lvl,sc=buyuk?2.3:1.55;g.fillStyle='rgba(16,24,34,.92)';g.fillRect(0,0,W,H);g.translate(W/2,H*.62);g.rotate(-V.a);g.scale(sc,sc);g.translate(-V.x,-V.z);g.lineCap=g.lineJoin='round';const ciz=(p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
 g.strokeStyle='#4b5a6c';for(const e of A.E){g.lineWidth=e.hw*2;ciz(e.p)}for(const d of A.D)if(d.r){g.fillStyle='#4b5a6c';g.beginPath();g.arc(d.x,d.z,16,0,TAU);g.fill();g.fillStyle='#22303f';g.beginPath();g.arc(d.x,d.z,8,0,TAU);g.fill()}
 if(L.h){g.strokeStyle='#3ea6ff';g.lineWidth=4.6;const P=[[V.x,V.z]];const y=L.yr;if(y&&L.rt.length&&L.rt[0].Y===y.Y)for(let s=y.s+4;s<y.Y.dur;s+=7){const q=yerY(y.e,y.y,s,0);P.push(q)}L.rt.forEach((c,i)=>{P.push(...c.p);const Z=c.Z,b=i===L.rt.length-1?L.h.s:Z.dur;for(let s=Z.k0+4;s<b;s+=7)P.push(yerY(Z.e,Z.y,s,0))});P.push([L.h.x,L.h.z]);ciz(P);g.fillStyle='#2ee07a';g.beginPath();g.arc(L.h.x,L.h.z,6.5,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=1.8;g.stroke()}
 for(const d of A.D)if(d.lm){const q=isikD(d,state.t)[L.yr?L.yr.e.t:'h'];g.fillStyle=['#ff4b40','#ffc400','#3ddc84'][q];g.beginPath();g.arc(d.x,d.z,3,0,TAU);g.fill()}
 g.fillStyle='#ffd36a';for(const q of SAHA.arb){g.beginPath();g.arc(q.p[0],q.p[1],2.3,0,TAU);g.fill()}g.setTransform(1,0,0,1,0,0);g.translate(W/2,H*.62);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-11);g.lineTo(8,9);g.lineTo(0,5);g.lineTo(-8,9);g.closePath();g.fill();g.setTransform(1,0,0,1,0,0)}
let _okT=0;function oklar(){const L=state.lvl,im=SAHA.okl,t=performance.now();if(t-_okT<140)return;_okT=t;const y=L.yr,M4=new THREE.Matrix4(),q=new THREE.Quaternion(),b=new THREE.Vector3(1,1,1);let n=0;const koy=(x,z,a)=>{if(n>=12)return;q.setFromAxisAngle(_v1.set(0,1,0),a);M4.compose(_v2.set(x,.035,z),q,b);im.setMatrixAt(n++,M4)};im.visible=!!(y&&L.h);if(!im.visible)return;const Y=y.Y,son=L.rt.length?null:L.h,c=L.rt[0];if(c&&c.Y!==Y||son&&L.h.Y!==Y){im.count=0;return}
 const l0=c?c.l0:Y.l[Y.l.length-1];let s=Math.max(0,y.s-Y.k0+9);const b0=son?Math.min(l0.L,L.h.s-Y.k0-5):l0.L;for(;s<b0&&n<7;s+=7){const p=cizgiAt(l0,s);koy(p[0],p[1],p[2])}if(c&&s>=l0.L){let u=Math.max(1,s-l0.L);for(;u<c.L&&n<12;u+=4.5){const p=cizgiAt(c,u);koy(p[0],p[1],p[2])}for(u=3;n<12&&u<c.l1.L;u+=7){const p=cizgiAt(c.l1,u);koy(p[0],p[1],p[2])}}im.count=n;im.instanceMatrix.needsUpdate=true}
let HUZ=null;
function sahaTick(dt){const cv=SAHM()&&SAHA;$('shM').style.display=cv&&state.mode==='play'&&state.camMode!=='drone'?'block':'none';if(!cv)return;const t=performance.now()/1000;SU.uT.value=t%1000;world.visible=false;if(tepeler.m)tepeler.m.forEach(m=>m.visible=false);const oy=state.mode==='play'&&V;
 const u=SAHA.hm.userData;SAHA.hm.visible=oy;u.ok.position.y=3.2+Math.sin(t*3)*.25;u.ok.rotation.y=t*1.5;u.z1.material.opacity=.24+.12*Math.sin(t*4);if(oy){oklar();sahaHarita($('shM'))}else SAHA.okl.visible=false;
 if(SAHA.ek&&PK.I){const e=SAHA.ek;SAHA.ek=null;e()}
 if((SAHA.pt=(SAHA.pt||0)+1)%20===1){const D=SET.gfx==='l'?70:115;for(const o of SAHA.G.children)if(o.userData.oto&&!o.userData.akan)o.visible=Math.hypot(o.position.x-cam.position.x,o.position.z-cam.position.z)<D}
 for(const c of SAHA.arb)c.g.visible=Math.hypot(c.p[0]-cam.position.x,c.p[1]-cam.position.z)<(SET.gfx==='l'?120:190);
 if(SAHA.np.visible){const a=SAHA.np.geometry.attributes.position,q=a.array;SAHA.arb.forEach((c,i)=>{const fx=-Math.sin(c.p[2]),fz=-Math.cos(c.p[2]);[[2.05,-.6],[2.05,.6],[-2.1,-.62],[-2.1,.62]].forEach(([o,y],j)=>{q[(i*4+j)*3]=c.p[0]+fx*o-fz*y;q[(i*4+j)*3+1]=.72;q[(i*4+j)*3+2]=c.p[1]+fz*o+fx*y})});a.needsUpdate=true}
 if(SAHA.gemi)SAHA.gemi.forEach((g,i)=>{const s=i%2?-1:1;g.position.x+=s*dt*(3+i);if(Math.abs(g.position.x)>620)g.position.x=-s*600;g.position.y=SAHA.S.deniz+Math.sin(t*.8+i)*.18;g.rotation.z=Math.sin(t*.6+i)*.012});
 if(SAHA.tk)SAHA.tk.forEach((g,i)=>{g.position.y=SAHA.S.deniz+Math.sin(t*1.1+i*2)*.14;g.rotation.z=Math.sin(t*.9+i)*.05;g.rotation.y+=dt*.01*(i%2?1:-1)});if(SAHA.bl)SAHA.bl.forEach((g,i)=>{g.position.y+=Math.sin(t*.22+i)*dt*.9;g.position.x+=dt*.5;if(g.position.x>420)g.position.x=-420});if(SAHA.pv)for(const p of SAHA.pv)p[0].rotation[p[1]]+=dt*p[2];if(SAHA.pj)SAHA.pj.forEach((m,i)=>m.rotation.z=Math.sin(t*1.3+i)*.24);
 if(SAHA.tel)SAHA.tel.l.forEach((m,i)=>{const u=(t*.008+i/8)%1,yy=i%2,p=SAHA.tel.c.getPointAt(yy?1-u:u),o=yy?4:-4;m.position.set(p.x+(SAHA.tel.z?0:o),p.y,p.z+(SAHA.tel.z?o:0))});
 parcaTick(state.run?dt:0);
 if(FPASS){const f=FPASS.uniforms,S=SAHA.S,g=HAVA.on;f.sat.value=S.sat*(g?.94:1);f.con.value=S.con;f.warm.value.set(g?1:S.warm[0],1,g?1.03:S.warm[2]);f.gol.value.set(...S.gol);f.hiz.value=lerp(f.hiz.value,V&&state.camMode!=='drone'&&state.run?ss(7,16,Math.abs(V.v))*.04:0,.08)}
 yansit()}

// far huzmesi (hacimsel ışık) — şehirde ve sınav alanında
function huzTick(){const on=HAVA.on&&HAVA.far&&V&&state.mode==='play'&&state.veh==='car';if(!on){if(HUZ)HUZ.visible=false;return}if(!HUZ){HUZ=new THREE.Group();const g=new THREE.ConeGeometry(2.3,15,28,1,true);g.translate(0,-7.5,0);g.rotateX(-PI/2+.0);g.rotateX(PI);const m=huzM(['1.','.93','.78'],.13);for(const x of [-.62,.62]){const c=new THREE.Mesh(g,m);c.position.set(x,.66,-1.95);c.rotation.x=-.035;c.renderOrder=4;HUZ.add(c)}HUZ.userData.m=m;scene.add(HUZ)}HUZ.visible=true;HUZ.position.set(V.x+SX,V.y,V.z+SZ);HUZ.rotation.set(0,-V.a,0);HUZ.scale.set(1,1,HAVA.far>1?1.9:1);HUZ.userData.m.uniforms.g.value=(HAVA.g?.15:.05)*(HAVA.y?1.7:1)*(state.camMode==='drv'?.6:1)}

function sahaBas(id,g,y){camInit=false;if(SAHA&&SAHA.id!==id)sahaKapat();if(!SAHA)sahaKur(id);else havaSil();sahaHavasi(SAHA.S);LS.set('pu3il',id);state.full=null;state.play='egitim';openBrief('saha');startLevel();try{havaKur(g,y)}catch(e){console.error(e);havaSil()}sahaIslak();$('farB').style.display=HAVA.on?'':'none';toast(HAVA.on?(HAVA.g?'Hava karanlık. Farlarını yak.':'Yağmur yağıyor. Kısa farını yak, yavaş sür.'):SAHA.S.ad+' yol etabı başladı','i')}
let SECSEH='';
/* ---- il seçimi: isimle ara ---- */
const SHD={mersin:'icel',hatay:'antakya iskenderun',kocaeli:'izmit gebze',sakarya:'adapazari',nevsehir:'kapadokya urgup',zonguldak:'eregli',karabuk:'safranbolu',mugla:'bodrum marmaris fethiye',antalya:'alanya',aydin:'kusadasi',isparta:'egirdir',denizli:'pamukkale'};
function shKart(){$('shG').innerHTML=Object.keys(SEH).sort((a,b)=>SEH[a].ad.localeCompare(SEH[b].ad,'tr')).map(k=>`<button data-s="${k}" data-a="${k} ${SEH[k].no} ${SHD[k]||''}"><img src="img/il/${k}.webp" alt="" loading="lazy"><b>${SEH[k].ad}</b><small>${SEH[k].alt}</small><i>${String(SEH[k].no).padStart(2,'0')}</i></button>`).join('')+`<button data-s="" data-a="buyuk sehir serbest"><img src="img/il/sehir.webp" alt="" loading="lazy"><b>Büyük şehir</b><small>Hedefe git, puan topla</small></button>`;
 const q=$('shQ');q.oninput=shAra;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();q.blur();const b=[...$('shG').children].filter(b=>!b.hidden);if(b.length===1)b[0].click()}};$('shX').onclick=e=>{e.stopPropagation();q.value='';shAra();q.focus()}}
function shAra(){const v=trAsc($('shQ').value);let n=0;const L=[...$('shG').children];for(const b of L){const a=b.dataset.a.split(' '),u=!v||a[0].startsWith(v)||a[0].includes(v)&&v.length>1||a[1]===String(+v||v)||v.length>2&&a.slice(2).some(q=>q.startsWith(v));b.hidden=!u;b.style.order=v&&a[0].startsWith(v)?-1:0;if(u)n++}$('shB').hidden=n>0;$('shG').style.display=n?'':'none';$('shX').hidden=!v;$('shN').textContent=v?n+' sonuç':'81 il'}
function shAc(){const s=LS.get('pu3il',''),b=[...$('shG').children].find(b=>b.dataset.s===s&&s);$('shQ').value='';shAra();$('shS').classList.add('on');$('shG').querySelectorAll('.son').forEach(b=>b.classList.remove('son'));if(b){b.classList.add('son');b.style.order=-1}$('shG').scrollTop=0}

/* =================== 1.1 · ÇEVRE: ağaç, bina, dağ =================== */
const _imgT={};function imgTex(f){if(_imgT[f])return _imgT[f];const t=new THREE.TextureLoader().load('img/'+f+'.webp');t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;return _imgT[f]=t}
// parçaları tek ağda birleştir: [geometri, renk] -> köşe renkli
function renkBirlestir(L){let n=0;const gs=L.map(([g,c])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return [q,new THREE.Color(c).convertSRGBToLinear()]});const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;for(const [q,c] of gs){const k=q.attributes.position.count;P.set(q.attributes.position.array,i*3);N.set(q.attributes.normal.array,i*3);for(let j=0;j<k;j++){C[(i+j)*3]=c.r;C[(i+j)*3+1]=c.g;C[(i+j)*3+2]=c.b}i+=k}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.computeBoundingSphere();return g}
const AGAC=[];function tree(x,z,s,kind){AGAC.push([x,z,s*(kind==='p'?.82:1),kind==='p'?(AGAC.length%5===2?2:1):0])}
let _agG=null,_agM=null,_agD=null;
function agacGeo(){const P=[],N=[],U=[],I=[];for(let k=0;k<3;k++)for(const yz of [1,-1]){const a=k*PI/3,c=Math.cos(a)*.5,s=Math.sin(a)*.5,b=P.length/3,nx=-Math.sin(a)*yz*.35,nz=Math.cos(a)*yz*.35;P.push(-c,0,-s,c,0,s,c,1,s,-c,1,-s);for(let j=0;j<4;j++)N.push((j===0||j===3?-c:c)*.5+nx,.86,(j===0||j===3?-s:s)*.5+nz);U.push(0,0,1,0,1,1,0,1);if(yz>0)I.push(b,b+1,b+2,b,b+2,b+3);else I.push(b,b+2,b+1,b,b+3,b+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return g}
function agacEk(list,par){if(!_agG){_agG=agacGeo();_agM=[0,1,2].map(i=>{const t=imgTex('agac').clone();t.needsUpdate=false;return i})}
 for(let i=0;i<3;i++){const L=list.filter(t=>t[3]===i);if(!L.length)continue;const g=_agG.clone(),uv=g.attributes.uv;for(let j=0;j<uv.count;j++)uv.setX(j,(i+.004+uv.getX(j)*.992)/3);
  const m=agacEk.m||(agacEk.m=new THREE.MeshStandardMaterial({map:imgTex('agac'),alphaTest:.42,roughness:1,metalness:0,envMapIntensity:.8}));const im=new THREE.InstancedMesh(g,m,L.length);const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),sc=new THREE.Vector3(),co=new THREE.Color();
  L.forEach((t,j)=>{const h=(i===1?9.5:i===2?7.4:7.2)*t[2]*(.88+rnd()*.24);e.set(0,rnd()*TAU,0);q.setFromEuler(e);p.set(t[0],-.05,t[1]);sc.set(h,h,h);M4.compose(p,q,sc);im.setMatrixAt(j,M4);const v=.82+rnd()*.26;im.setColorAt(j,co.setRGB(v*(.95+rnd()*.1),v,v*(.9+rnd()*.1)))});
  im.castShadow=true;im.receiveShadow=false;im.customDepthMaterial=agacEk.d||(agacEk.d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:imgTex('agac'),alphaTest:.42,side:THREE.DoubleSide}));im.frustumCulled=false;(par||world).add(im)}}
function flushTrees(){agacEk(AGAC.splice(0),BUILD||world)}
// bina: gerçek cephe fotoğrafı, kat ölçüsü sabit (5 kat = 15,5 m)
const CEPM=[];function cephe(i){return CEPM[i]||(CEPM[i]=new THREE.MeshStandardMaterial({map:imgTex(i===3?'dukkan':'cephe'+i),roughness:i===1?.45:.82,metalness:i===1?.12:0}))}
function binaKutu(x,z,w,h,d,i,dukkan){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,nx=v=>Math.max(1,Math.round(v/14)),ny=i===1?Math.max(1,Math.round(h/20)):Math.max(1,Math.round(h/15.5));for(let j=0;j<uv.count;j++){const f=j>>2;if(f===2||f===3)uv.setXY(j,.02,.99);else uv.setXY(j,uv.getX(j)*nx(f<2?d:w),uv.getY(j)*ny)}
 const y0=dukkan?3.9:0;const b=new THREE.Mesh(g,cephe(i));b.position.set(x,y0+h/2,z);b.castShadow=b.receiveShadow=true;add(b);box(w+.5,.45,d+.5,CATI,x,y0+h+.2,z);box(w*.3,1.7,d*.3,CATI2,x+w*.18,y0+h+.95,z-d*.12);
 if(dukkan){const q=new THREE.BoxGeometry(w+.12,3.9,d+.12),u2=q.attributes.uv;for(let j=0;j<u2.count;j++){const f=j>>2;if(f===2||f===3)u2.setXY(j,.5,.93);else u2.setXY(j,(x*.13+u2.getX(j)*Math.max(.4,(f<2?d:w)/14)),.105+u2.getY(j)*.80)}const s=new THREE.Mesh(q,cephe(3));s.position.set(x,1.95,z);s.receiveShadow=true;s.castShadow=true;add(s)}return b}
const CATI=new THREE.MeshStandardMaterial({color:'#b9b3a8',roughness:.9}),CATI2=new THREE.MeshStandardMaterial({color:'#8f8b84',roughness:.9});
// uzak tepeler: gürültülü sırt çizgisi, sise karışan iki katman
function tepeler(){const ns=(a,s)=>{let v=0,k=1,f=3;for(let i=0;i<6;i++){v+=k*Math.sin(a*f+s*7.3*(i+1)+Math.sin(a*f*.7+s)*1.3);k*=.52;f*=2.1}return v};
 for(const [r,hb,ha,alt,ust,s] of TOD==='a'?[[1010,40,62,'#b99a97','#c4a29a',1.7],[830,16,34,'#7f6f6a','#927c73',4.1]]:TOD==='w'?[[1010,40,62,'#9aa7ae','#a7b2b8',1.7],[830,16,34,'#6f7d75','#7d8b83',4.1]]:[[1010,40,62,'#a9b8bf','#bac6cd',1.7],[830,16,34,'#8c9c86','#9dad98',4.1]]){const n=260,P=[],C=[],I=[];const a1=new THREE.Color(alt).convertSRGBToLinear(),a2=new THREE.Color(ust).convertSRGBToLinear();for(let i=0;i<=n;i++){const a=i/n*TAU,h=Math.max(6,hb+ha*(ns(a%TAU===TAU?0:(i%n)/n*TAU,s)*.5+.5));P.push(Math.cos(a)*r,-6,Math.sin(a)*r,Math.cos(a)*r,h,Math.sin(a)*r);C.push(a1.r,a1.g,a1.b,a2.r,a2.g,a2.b);if(i<n){const b=i*2;I.push(b,b+2,b+1,b+1,b+2,b+3)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false}));m.position.set(165,0,20);m.frustumCulled=false;m.renderOrder=-.5;scene.add(m);(tepeler.m=tepeler.m||[]).push(m)}}
/* =================== 1.1 · KOKPİTLER ve CANLI AYNALAR =================== */
const KOK={"oto":{"ay":[[[0.1339,0.4325],[0.122,0.4259],[0.093,0.4286],[0.0618,0.4418],[0.0409,0.4563],[0.0335,0.4669],[0.0335,0.4828],[0.0379,0.5079],[0.0461,0.5317],[0.0551,0.5437],[0.0871,0.5489],[0.1183,0.545],[0.1235,0.5357],[0.128,0.5159],[0.1339,0.4603]],[[0.4993,0.1918],[0.5007,0.2249],[0.5074,0.2447],[0.5573,0.254],[0.6012,0.254],[0.654,0.246],[0.6637,0.2341],[0.6696,0.1958],[0.6659,0.1799],[0.6376,0.1759],[0.5268,0.1799],[0.5045,0.1839]],[[0.9725,0.4259],[0.9688,0.4325],[0.9688,0.4484],[0.9784,0.5278],[0.9866,0.5423],[0.9993,0.545],[0.9993,0.4233],[0.9821,0.422]]],"dir":[0.2024,0.4603,0.2731,0.4841]},"tir":{"ay":[[[0.0811,0.2394],[0.026,0.2646],[0.0186,0.2712],[0.0134,0.2831],[0.0149,0.3558],[0.0223,0.4458],[0.0335,0.5225],[0.0409,0.5331],[0.0871,0.5317],[0.1064,0.5265],[0.1116,0.5185],[0.0975,0.3677],[0.09,0.2553],[0.0878,0.246]],[[0.1176,0.5807],[0.064,0.582],[0.0513,0.5886],[0.0513,0.6429],[0.0573,0.6812],[0.0632,0.6997],[0.0751,0.7063],[0.119,0.7037],[0.128,0.6984],[0.1295,0.6839],[0.1235,0.6481],[0.1213,0.5899]],[[0.9494,0.5331],[0.9449,0.5278],[0.901,0.5304],[0.8981,0.537],[0.8973,0.5661],[0.8899,0.6111],[0.8906,0.6217],[0.9219,0.6257],[0.9382,0.6204],[0.9449,0.6032],[0.9487,0.582]],[[0.933,0.2778],[0.9278,0.291],[0.9219,0.3677],[0.9077,0.4815],[0.91,0.4881],[0.9196,0.4934],[0.9591,0.4934],[0.9665,0.4788],[0.9762,0.418],[0.9821,0.3585],[0.9836,0.3122],[0.974,0.2989]]],"dir":[0.1964,0.5159,0.2493,0.4233]},"bus":{"ay":[[[0.064,0.4272],[0.0588,0.4444],[0.0558,0.5013],[0.058,0.5873],[0.0618,0.5913],[0.0818,0.5913],[0.1213,0.5847],[0.122,0.5026],[0.1168,0.4286],[0.1101,0.422],[0.0804,0.422]],[[0.0618,0.6005],[0.0632,0.6415],[0.0707,0.6534],[0.1094,0.6534],[0.1168,0.6508],[0.1213,0.6429],[0.122,0.5952],[0.1198,0.5913],[0.0685,0.5926]],[[0.5037,0.1376],[0.5022,0.1984],[0.5037,0.2103],[0.5082,0.2196],[0.5298,0.2249],[0.5982,0.2222],[0.6064,0.2103],[0.6086,0.1442],[0.6057,0.1283],[0.6012,0.123],[0.5744,0.119],[0.5231,0.1217],[0.5089,0.1257]],[[0.9583,0.1772],[0.9196,0.1772],[0.9062,0.1852],[0.8988,0.2738],[0.8973,0.3373],[0.9003,0.3439],[0.9412,0.3452],[0.9509,0.3439],[0.9554,0.3373],[0.9613,0.254],[0.9613,0.1852]],[[0.9196,0.3519],[0.9174,0.3889],[0.9107,0.4153],[0.9345,0.418],[0.9464,0.4127],[0.9524,0.3796],[0.9524,0.3558],[0.9487,0.3505]]],"dir":[0.1778,0.545,0.2485,0.3743]},"moto":{"ay":[[[0.058,0.295],[0.0402,0.332],[0.0402,0.3611],[0.0454,0.4074],[0.0662,0.4444],[0.0915,0.4577],[0.131,0.4643],[0.1414,0.4577],[0.1637,0.4259],[0.1704,0.3942],[0.1682,0.3439],[0.1607,0.3228],[0.1391,0.2897],[0.1257,0.2778],[0.1131,0.2765],[0.0714,0.2831]],[[0.8348,0.3333],[0.8296,0.3677],[0.8304,0.4008],[0.8333,0.418],[0.846,0.4418],[0.8668,0.4643],[0.9025,0.4603],[0.9293,0.4497],[0.9516,0.418],[0.9568,0.3981],[0.9606,0.3545],[0.9591,0.3294],[0.9449,0.3003],[0.9293,0.2844],[0.8958,0.2778],[0.8735,0.2791],[0.8594,0.2923]]]}};
const KAY={oto:{K:1.22,y:.50,e:.665,s:[[.322,.553,.132,.082],[.488,.520,.174,.146]],cam:[-.33,1.2,.2,-1.3]},tir:{K:1.16,y:.585,e:.70,s:[[.312,.596,.112,.072],[.477,.606,.100,.112]],cam:[-.55,2.55,1.2,-.9]},bus:{K:1.14,y:.60,e:.70,s:[[.380,.648,.052,.072],[.567,.590,.074,.112]],cam:[-.62,2.05,.75,-.75]},moto:{K:1.04,y:.62,e:.80,s:[[.470,.470,.063,.085]],cam:[0,1.55,-.05,-.75]}};
let COCK=null,DRVH=false,AYN=null;const kokAd=()=>state.veh==='tir'||state.veh==='truck'?'tir':state.veh==='bus'?'bus':state.veh==='moto'?'moto':'oto';
const AYS=new THREE.Scene(),AYC=new THREE.OrthographicCamera(0,1,1,0,-5,5);
function kokKur(ad){COCK=ad;const el=$('cock');el.dataset.k=ad;$('cockI').src='img/kok/'+ad+'.webp';const dv=ad!=='moto';$('cockWk').style.display=dv?'block':'none';if(dv){$('cockW').src='img/kok/'+(ad==='oto'?'d_oto':'d_tir')+'.webp';const d=KOK[ad].dir,w=$('cockWk').style;w.left=d[0]*100+'%';w.top=d[1]*100+'%';w.width=d[2]*100+'%';w.height=d[3]*100+'%'}
 KAY[ad].s.forEach((r,i)=>{const c=$('cS'+(i+1));c.style.cssText=`display:block;left:${r[0]*100}%;top:${r[1]*100}%;width:${r[2]*100}%;height:${r[3]*100}%`});if(KAY[ad].s.length<2)$('cS2').style.display='none';
 for(const o of AYS.children.slice())AYS.remove(o);AYN=KOK[ad].ay.map(p=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const sh=new THREE.Shape();p.forEach((q,i)=>i?sh.lineTo(q[0],-q[1]):sh.moveTo(q[0],-q[1]));const g=new THREE.ShapeGeometry(sh),uv=g.attributes.uv,ps=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,1-(ps.getX(i)-x0)/(x1-x0),(ps.getY(i)+y1)/(y1-y0));
  const rt=new THREE.WebGLRenderTarget(8,8,{stencilBuffer:true});rt.texture.encoding=THREE.sRGBEncoding;rt.texture.generateMipmaps=false;const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:rt.texture,toneMapped:false,depthTest:false,side:THREE.DoubleSide}));m.frustumCulled=false;AYS.add(m);const cx=(x0+x1)/2,sag=p.reduce((s,q)=>s+q[0],0)/p.length;return {m,rt,x0,x1,y0,y1,sd:cx<.3?-1:cx>.8?1:0,alt:0,w:(x1-x0),h:(y1-y0),i:0}});
 // aynı yanda iki ayna varsa alttaki geniş açılı
 for(const sd of [-1,1]){const L=AYN.filter(a=>a.sd===sd).sort((a,b)=>a.y0-b.y0);if(L.length>1)L[1].alt=1}}
function cockOv(on,hide){const el=$('cock');if(!el)return;on=on&&state.mode==='play';hide=!!hide&&state.mode==='play';const c=state.veh==='car'?carObj.car:state.veh==='moto'?carObj.moto:carObj.hv[state.veh];
 if(DRVH!==hide||cockOv.c!==c){if(cockOv.c&&cockOv.c!==c&&DRVH)cockOv.c.visible=cockOv.v!==state.veh?false:true;DRVH=hide;cockOv.c=c;cockOv.v=state.veh;if(c)c.visible=!hide}
 if(cockOv.on!==on){cockOv.on=on;el.style.display=on?'block':'none';document.body.classList.toggle('drvov',on)}if(!on)return;const ad=kokAd();if(COCK!==ad)kokKur(ad);
 const A=KAY[ad],W=innerWidth,Hh=innerHeight,h=Math.max(W*A.K*9/16,Hh*1.02,A.e*Hh/A.y+2,(1-A.e)*Hh/(1-A.y)+2),w=h*16/9,x=-(w-W)/2+ORB.yaw*W*.47,y=A.e*Hh-A.y*h-ORB.pitch*Hh*.66,inn=$('cockIn').style;inn.width=w+'px';inn.height=h+'px';inn.left=inn.top='0';inn.transform=`translate3d(${x}px,${y}px,0)`;cockOv.r=[x,y,w,h];if(ad!=='moto')$('cockW').style.transform='rotate('+(V.st*spec().WH)+'deg)';else $('cockI').style.transform='rotate('+(V.st*5-(V.lean||0)*20)+'deg)';if(ad!=='moto')$('cockI').style.transform='';
 ekranCiz()}
let _ekT=0;function ekranCiz(){const t=performance.now();if(t-_ekT<110)return;_ekT=t;const c=$('cS1'),ad=COCK,r=KAY[ad].s[0],W=360,H=Math.round(W*r[3]*9/(r[2]*16));if(c.width!==W||c.height!==H){c.width=W;c.height=H}const g=c.getContext('2d');g.clearRect(0,0,W,H);const dar=H>W*.6,y=H*(dar?.5:.44),u=Math.min(H,W*.62);g.textAlign='center';g.textBaseline='middle';
 const L=(V.sig===-1||V.hz)&&(t%760<380),R_=(V.sig===1||V.hz)&&(t%760<380);const ok=(x,d,on)=>{const q=u*.13,yy=dar?H*.16:H*.24;g.fillStyle=on?'#39e07a':'#24332a';g.beginPath();g.moveTo(x+d*q*1.2,yy);g.lineTo(x-d*q*.5,yy-q);g.lineTo(x-d*q*.5,yy+q);g.fill()};ok(W*.13,-1,L);ok(W*(dar?.87:.62),1,R_);
 g.fillStyle='#f2f6fb';g.font='800 '+u*.62+'px "Barlow Condensed",Arial';g.fillText(kmh()|0,W*(dar?.5:.375),y);g.fillStyle='#8fa1b5';g.font='600 '+u*.17+'px "Barlow Condensed",Arial';g.fillText('km/sa',W*(dar?.5:.375),y+u*.42);
 if(ad!=='moto'){g.font='800 '+u*.44+'px "Barlow Condensed",Arial';g.fillStyle='#ffc21a';g.fillText(V.gear,W*.84,dar?H*.86:H*.42);if(V.hb){g.fillStyle='#ff4b4b';g.font='800 '+u*.2+'px "Barlow Condensed",Arial';g.fillText('(P)',W*(dar?.16:.84),H*.84)}}
 if($('cS2').style.display!=='none')haritaCiz($('cS2'))}
let _hT=0;function haritaCiz(c){const t=performance.now();if(t-_hT<240)return;_hT=t;if(SAHM()&&SAHA){sahaHarita(c,1);return}if(c.width!==400){c.width=400;c.height=300}const g=c.getContext('2d'),W=400,H=300,L=state.lvl,sc=state.veh==='car'?15:8;g.setTransform(1,0,0,1,0,0);g.fillStyle='#10161d';g.fillRect(0,0,W,H);g.translate(W/2,H*.62);g.rotate(-V.a);g.scale(sc,sc);g.translate(-V.x,-V.z);
 if(!L._ciz)L._ciz={p:PAINTS.filter(p=>p.lvl===L.id||(p.lvl==='yol'&&YOLMU(L.id))),c:CIRC.filter(c=>c.lvl===L.id)};if(YOLMU(L.id)){g.fillStyle='#2a333e';for(const r of YOL_AREA)g.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1])}
 const rr=22*(state.veh==='car'?1:2);g.lineWidth=.16;for(const p of L._ciz.p){if(Math.abs((p.x1+p.x2)/2-V.x)>rr+Math.abs(p.x1-p.x2)/2||Math.abs((p.z1+p.z2)/2-V.z)>rr+Math.abs(p.z1-p.z2)/2)continue;g.strokeStyle=p.y?'#ffc21a':'#c9d3de';g.beginPath();g.moveTo(p.x1,p.z1);g.lineTo(p.x2,p.z2);g.stroke()}
 for(const q of L._ciz.c){g.fillStyle=q.down?'#ff4b4b':'#ff8a1c';g.beginPath();g.arc(q.x,q.z,.32,0,TAU);g.fill()}
 for(const o of vBoxes(V)){g.fillStyle='#3d8bff';g.beginPath();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b],i)=>{const X=o.cx+a*o.hx*o.u1[0]+b*o.hz*o.u2[0],Z=o.cz+a*o.hx*o.u1[1]+b*o.hz*o.u2[1];i?g.lineTo(X,Z):g.moveTo(X,Z)});g.fill()}g.setTransform(1,0,0,1,0,0);g.fillStyle='#e9eff6';g.font='700 26px "Barlow Condensed",Arial';g.textAlign='left';g.fillText(L.name,14,24)}
const SRB=id=>id==='serbest'||id==='saha';
const YOLMU=id=>id==='yol'||id==='serbest';
let _ayS=0;function aynaCiz(){if(!cockOv.on||!AYN||!V)return;const [x,y,w,h]=cockOv.r,f=fwd(V.a),HS=HV[state.veh],moto=state.veh==='moto';const dusuk=SET.gfx==='l';
 AYC.left=-x/w;AYC.right=(innerWidth-x)/w;AYC.top=y/h;AYC.bottom=-(innerHeight-y)/h;AYC.updateProjectionMatrix();
 // her karede tek ayna yenilenir: görüntü akıcı kalır, yük artmaz
 const gor=AYN.filter(a=>a.x1*w+x>4&&a.x0*w+x<innerWidth-4&&a.y1*h+y>0);for(const a of AYN)a.m.visible=gor.includes(a);if(gor.length){const n=_ayS++;if(!(dusuk&&n%2)){const a=gor[(dusuk?n>>1:n)%gor.length],q=dusuk?.8:1.25,pw=Math.max(8,Math.round(a.w*w*q)),ph=Math.max(8,Math.round(a.h*h*q));if(a.rt.width!==pw||a.rt.height!==ph)a.rt.setSize(pw,ph);mcam.aspect=pw/ph;const sd=a.sd;
  if(sd===0){mcam.fov=HS?34:26;const s=local(V,0,HS?HS.HZ+.2:.3),t=local(V,0,HS?HS.HZ+14:16);mcam.position.set(s[0]+SX,V.y+(HS?2.5:1.35),s[1]+SZ);mcam.lookAt(t[0]+SX,V.y+(HS?.2:.62),t[1]+SZ)}
  else{const bx=moto?.55:HS?HS.HX+.4:.98,bz=moto?-.55:HS?-(HS.HZ-.35):-.62;mcam.fov=a.alt?58:moto?34:HS?46:30;const s=local(V,sd*bx,bz),t=local(V,sd*(bx+(a.alt?3.2:moto?1.6:HS?1.15:1.35)),bz+(a.alt?6:12));mcam.position.set(s[0]+SX,V.y+(moto?1.2:HS?2.3:1.0),s[1]+SZ);mcam.lookAt(t[0]+SX,V.y+(a.alt?0:moto?.75:HS?.7:.42),t[1]+SZ)}
  mcam.updateProjectionMatrix();const c=cockOv.c,vs=c&&c.visible,hz=!moto&&sd!==0;if(c)c.visible=hz;const tr=carObj.hv.trailer;const ae=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(a.rt);if(SKYM)SKYM.position.copy(mcam.position);R.render(scene,mcam);if(SKYM)SKYM.position.copy(cam.position);R.setRenderTarget(null);R.shadowMap.autoUpdate=ae;if(c)c.visible=vs}}
 const ac=R.autoClear;R.autoClear=false;R.render(AYS,AYC);R.autoClear=ac}
/* ---- uzaktaki parkurları çizme (hız) ---- */
// gölgeyi ağır model yerine sade kopya düşürür
function golgeVekil(){const c=carObj.car;if(!PK.A||!c||!c.real||c.gv)return;let L=0;c.traverse(m=>{if(m.isMesh)m.castShadow=false});const g=binGeo(PK.A,'oto2'),b=g.boundingBox||(g.computeBoundingBox(),g.boundingBox);const m=new THREE.Mesh(g,golgeVekil.m||(golgeVekil.m=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false})));m.castShadow=true;m.scale.set(1.74/(b.max.x-b.min.x),1.42/(b.max.y-b.min.y),4.12/(b.max.z-b.min.z));m.renderOrder=-2;c.add(m);c.gv=m}
let _bgT=0;function bayGor(){const t=performance.now();if(t-_bgT<350)return;_bgT=t;golgeVekil();if(YOLX.peds){const y=state.mode==='play'&&state.lvl&&YOLMU(state.lvl.id);for(const o of YOLX.peds)o.g.visible=!!y&&Math.hypot(o.g.position.x-cam.position.x,o.g.position.z-cam.position.z)<110}const id=state.lvl&&state.lvl.id;const menu=state.mode==='menu'||!V;if(BAYS.yol.g2){const s=id==='serbest'&&!menu;BAYS.yol.g2.visible=s;for(const c of TRF)c.g.visible=s;for(const c of YOLX.cars)c.g.visible=!s}for(const k in BAYS){const b=BAYS[k];if(!b.g)continue;if(menu){b.g.visible=!b.g.userData.agir||SET.gfx==='h';continue}if(k===id||(k==='yol'&&YOLMU(id))){b.g.visible=true;continue}if(k==='yol'){b.g.visible=!(HV[state.veh])&&V.z+SZ<40;continue}const r=b.rect;if(!r)continue;const cx=(r[0]+r[2])/2+(b.sh?b.sh[0]:0),cz=(r[1]+r[3])/2+(b.sh?b.sh[1]:0);b.g.visible=!YOLMU(id)&&Math.hypot(cx-(V.x+SX),cz-(V.z+SZ))<(SET.gfx==='l'?55:95)}}

/* =================== 1.1 · PAKET MODELLER (araç, insan) =================== */
const PK={A:null,I:null,mat:{},geo:{}};
function binAc(u){return fetch(u).then(r=>r.arrayBuffer()).then(b=>{const n=new DataView(b).getUint32(0,true);return {h:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),b,o:4+n}})}
function binGeo(P,ad){const k='g_'+ad;if(P[k])return P[k];const d=P.h[ad],g=new THREE.BufferGeometry(),n=d.n,q=new Uint16Array(P.b,P.o+d.p,n*3),a=new Float32Array(n*3);for(let i=0;i<n*3;i++)a[i]=d.lo[i%3]+(d.hi[i%3]-d.lo[i%3])*q[i]/65535;
 g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(P.b,P.o+d.N,n*3).slice(),3,true));
 if(d.u!==undefined){const u=new Uint16Array(P.b,P.o+d.u,n*2),f=new Float32Array(n*2);for(let i=0;i<n;i++){f[i*2]=u[i*2]/65535;f[i*2+1]=u[i*2+1]/65535}g.setAttribute('uv',new THREE.BufferAttribute(f,2))}
 if(d.c!==undefined){const c=new Uint8Array(P.b,P.o+d.c,n*3),f=new Float32Array(n*3);for(let i=0;i<n*3;i++)f[i]=c[i]/255;g.setAttribute('color',new THREE.BufferAttribute(f,3))}
 if(d.s!==undefined){g.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint8Array(P.b,P.o+d.s,n*4).slice(),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(new Uint8Array(P.b,P.o+d.w,n*4).slice(),4,true))}
 g.setIndex(new THREE.BufferAttribute(n<65536?new Uint16Array(P.b,P.o+d.f,d.t*3).slice():new Uint32Array(P.b,P.o+d.f,d.t*3).slice(),1));g.computeBoundingSphere();return P[k]=g}
const _tl=new THREE.TextureLoader();function kTex(f,srgb=true){const t=_tl.load('models/arac/'+f+'.webp');t.flipY=false;t.encoding=srgb?THREE.sRGBEncoding:THREE.LinearEncoding;t.anisotropy=4;return t}
function kMat(ad){const m=PK.mat;if(m[ad])return m[ad];const S=o=>new THREE.MeshStandardMaterial(o);
 if(ad.startsWith('tir'))return m[ad]=S({map:kTex(ad),normalMap:m.tn||(m.tn=kTex('tir_n',false)),roughnessMap:m.tr||(m.tr=kTex('tir_r',false)),metalnessMap:m.tr,roughness:.95,metalness:.55});
 if(ad==='bus')return m[ad]=S({vertexColors:true,roughness:.42,metalness:.08});
 if(ad==='cam')return m[ad]=S({color:'#0d1820',roughness:.05,metalness:.3,transparent:true,opacity:.45,envMapIntensity:1.6,depthWrite:false});
 if(ad==='bus_t')return m[ad]=S({map:kTex('bus_t'),roughness:.75,metalness:.1});
 if(ad==='oto')return m[ad]=S({map:kTex('oto'),roughness:.42,metalness:.18,envMapIntensity:1.15});
 return m[ad]=S({map:kTex(ad),roughness:.82,metalness:0,skinning:true})}
function kMesh(ad,mt,g){const m=new THREE.Mesh(binGeo(PK.A,ad),kMat(mt));m.castShadow=mt!=='cam';m.receiveShadow=true;if(g)g.add(m);return m}
// ---- yazılar: düz, okunaklı araç üstü yazı ----
function yaziTex(w,h,bg,draw){return ctex(w,h,(g,W,H)=>{g.clearRect(0,0,W,H);if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}draw(g,W,H)},1,1)}
function levha(g,tex,w,h,x,y,z,ry,o){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial(Object.assign({map:tex,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4},o||{})));m.position.set(x,y,z);m.rotation.y=ry||0;m.renderOrder=2;m.receiveShadow=true;g.add(m);return m}
function markaT(sub,koyu){return yaziTex(1024,256,null,(g,W,H)=>{puMark(g,24,sub?88:128,sub?92:116,!!koyu);if(sub){g.fillStyle=koyu?'#fff':'#14233c';g.font='700 58px "Barlow Condensed",Arial';g.textBaseline='middle';g.textAlign='left';g.fillText(sub,30,196)}})}
function lamba(g,x,y,z,w,h,mt){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,.05),mt);b.position.set(x,y,z);g.add(b)}
function lambalar(g,L){g.ind=[[],[]];for(const sx of [-1,1])for(const [x,y,z] of L){const mt=new THREE.MeshStandardMaterial({color:'#8a5200',emissive:'#000',roughness:.35});lamba(g,sx*x,y,z,.16,.09,mt);g.ind[sx<0?0:1].push(mt)}}
function arkaL(g,x,y,z,w){g.tail=new THREE.MeshStandardMaterial({color:'#7a0b10',emissive:'#ff1a1a',emissiveIntensity:.35,roughness:.35});g.rev=new THREE.MeshStandardMaterial({color:'#c9c9c9',emissive:'#000',roughness:.35});for(const sx of [-1,1]){lamba(g,sx*x,y,z,w||.3,.12,g.tail);lamba(g,sx*(x-(w||.3)*.5-.1),y,z,.13,.12,g.rev)}}
function bosalt(g){for(const o of g.children.slice()){g.remove(o);o.traverse(m=>{if(m.isMesh&&m.geometry)m.geometry.dispose()})}}
function golgeL(g,w,l){const sh=new THREE.Mesh(new THREE.PlaneGeometry(w,l),new THREE.MeshBasicMaterial({map:blobTex(),transparent:true,depthWrite:false,opacity:.6}));sh.rotation.x=-PI/2;sh.position.y=.025;sh.renderOrder=1;g.add(sh)}
function teker(g,ad,mt,x,y,z,on,ters){const p=new THREE.Group();p.position.set(x,y,z);g.add(p);const s=new THREE.Group();p.add(s);const m=kMesh(ad,mt,s);if(ters)m.rotation.y=PI;g.wheels.push(s);if(on)g.fwheels.push(p)}
function tirKur(g,rk){bosalt(g);const mt='tir_'+rk;kMesh('cek',mt,g);g.wheels=[];g.fwheels=[];for(const [x,y,z] of PK.A.h.cekT)teker(g,'tek',mt,x,y,z,z<0,x<0);
 lambalar(g,[[1.12,.62,-2.93],[.92,.78,3.05]]);arkaL(g,.62,.78,3.05);golgeL(g,3.2,7);const t=markaT('');for(const s of [-1,1])levha(g,t,1.15,.29,s*1.215,1.34,-1.95,s*PI/2);return g}
function dorseKur(g){bosalt(g);const mt='tir_s';kMesh('dor',mt,g);g.wheels=[];for(const [x,y,z] of PK.A.h.dorT)teker(g,'tek',mt,x,y,z,false,x<0);
 lambalar(g,[[.98,.86,6.72]]);arkaL(g,.72,.86,6.72);golgeL(g,3.2,14.6);
 const t=yaziTex(2048,384,null,(q,W,H)=>{q.fillStyle='#f4f5f3';q.fillRect(0,0,W,H);q.fillStyle='#1557d6';q.fillRect(0,H-46,W,16);q.fillStyle='#ffc21a';q.fillRect(0,H-26,W,16);puMark(q,60,150,190,false);q.fillStyle='#14233c';q.font='700 74px "Barlow Condensed",Arial';q.textBaseline='middle';q.textAlign='right';q.fillText('EĞİTİM ARACI · CE SINIFI',W-60,150)});
 for(const s of [-1,1])levha(g,t,11.4,2.1,s*1.152,2.72,.1,s*PI/2);return g}
function busKur(g){bosalt(g);kMesh('bus','bus',g);kMesh('busc','cam',g);g.wheels=[];g.fwheels=[];for(const k of ['bonL','bonR','barL','barR']){const y=PK.A.h[k].yer;teker(g,k,'bus_t',y[0],y[1],y[2],k[1]==='o'&&k[2]==='n',false)}
 lambalar(g,[[1.02,.82,-6.0],[1.02,1.18,5.98]]);arkaL(g,.74,1.18,5.98);golgeL(g,3.3,13);
 const ds=yaziTex(1024,192,'#0b0b0c',(q,W,H)=>{q.fillStyle='#ffb21a';q.font='800 104px "Barlow Condensed",Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('DİREKSİYON SINAVI',W/2,H/2+6)});const d=levha(g,ds,1.3,.25,0,2.745,-5.815,PI,{emissive:'#ffffff',emissiveMap:ds,emissiveIntensity:.7});
 const t=markaT('');for(const s of [-1,1])levha(g,t,2.0,.5,s*1.262,1.0,s>0?1.9:-.2,s*PI/2);return g}
// ---- park etmiş ve trafikteki otomobiller ----
const OTOL=[],OTOS=[0,6,2,9,1];let OTOn=0;
function otoTak(g){const k=g.userData.oto;const m=new THREE.Mesh(binGeo(PK.A,'oto'+k),kMat('oto'));m.castShadow=true;m.receiveShadow=true;if(k===0)m.rotation.y=PI;/* bu modelin önü ters */g.add(m);golgeL(g,2.3,4.9)}
function decorCar(){const g=new THREE.Group();g.userData.oto=OTOS[OTOn++%OTOS.length];OTOL.push(g);if(PK.A)otoTak(g);return g}
/* ---- insanlar: Renderpeople taramaları, kendi iskelet hareketlerimiz ---- */
const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_q1=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_e1=new THREE.Euler();
function insanYap(ad,boy){const P=PK.I,d=P.h[ad],bs=d.b.map(b=>{const k=new THREE.Bone();k.name=b[0].replace(/^rp_nathan_animated_003_walking_/,'').replace(/_\d+$/,'');return k}),B={};
 d.b.forEach((b,i)=>{const p=b[1]<0?[0,0,0]:d.b[b[1]].slice(2);bs[i].position.set(b[2]-p[0],b[3]-p[1],b[4]-p[2]);if(b[1]>=0)bs[b[1]].add(bs[i]);B[bs[i].name]=bs[i]});
 const m=new THREE.SkinnedMesh(binGeo(P,ad),kMat(ad)),ic=new THREE.Group(),g=new THREE.Group();ic.rotation.y=PI;ic.add(m);d.b.forEach((b,i)=>{if(b[1]<0)m.add(bs[i])});g.add(ic);if(boy)ic.scale.setScalar(boy);m.updateMatrixWorld(true);m.bind(new THREE.Skeleton(bs));m.castShadow=true;m.frustumCulled=false;
 const o={g,ic,m,B,ad,faz:Math.random()*6,h0:B.hip?B.hip.position.y:0};poz(o,{});return o}
// kemiği dünya yönüne çevir (iskelet uzayında, +z yüzün baktığı yön)
function yonelt(o,ad,co,x,y,z){const b=o.B[ad],c=o.B[co];if(!b||!c)return;let q=_q1.set(0,0,0,1),p=b.parent;const zc=[];while(p&&p.isBone){zc.push(p);p=p.parent}for(let i=zc.length-1;i>=0;i--)q.multiply(zc[i].quaternion);_v1.set(x,y,z).normalize().applyQuaternion(_q2.copy(q).invert());_v2.copy(c.position).normalize();b.quaternion.setFromUnitVectors(_v2,_v1)}
function poz(o,k){const B=o.B,h=k.yuru||0,f=o.faz,s=Math.sin(f)*h,c=Math.cos(f)*h,R=(b,x,y,z)=>{if(B[b])B[b].rotation.set(x,y||0,z||0)};
 R('spine_01',.02+(k.eg||0)*.4,-s*.05);R('spine_02',(k.eg||0)*.35,-s*.05);R('spine_03',(k.eg||0)*.25,0);R('neck',k.bakX?k.bakX*.35:0,(k.bak||0)*.35);R('head',(k.bakX||0)*.65-(k.eg||0)*.55,(k.bak||0)*.65);
 if(B.hip)B.hip.position.y=o.h0-Math.abs(s)*.018;
 for(const [t,sn] of [['l',1],['r',-1]]){const a=s*sn,yan=sn; // l: +x
  if(k.otur){yonelt(o,'upperleg_'+t,'lowerleg_'+t,yan*k.otur[0],k.otur[1],k.otur[2]);yonelt(o,'lowerleg_'+t,'foot_'+t,yan*k.otur[3],k.otur[4],k.otur[5])}
  else{const kn=Math.max(0,-c*sn)*.85+.06*h;yonelt(o,'upperleg_'+t,'lowerleg_'+t,yan*.05,-1,a*.52);yonelt(o,'lowerleg_'+t,'foot_'+t,yan*.02,-1,a*.52-kn*.9)}
  if(k.kol){const q=k.kol;yonelt(o,'upperarm_'+t,'lowerarm_'+t,yan*q[0],q[1],q[2]);yonelt(o,'lowerarm_'+t,'hand_'+t,yan*q[3],q[4],q[5])}
  else{yonelt(o,'upperarm_'+t,'lowerarm_'+t,yan*.19,-1,-a*.42);yonelt(o,'lowerarm_'+t,'hand_'+t,yan*.08,-1,-a*.42+.22)}}}
/* ---- komisyon üyeleri: yalnız açık parkurun yanındaki iki kişi ---- */
let OFFM=null;
function buildOfficials(){}
function offKur(){OFFM=['claudia','eric'].map((a,i)=>{const o=insanYap(a,i?1:1);const tab=new THREE.Mesh(new THREE.BoxGeometry(.25,.014,.18),new THREE.MeshStandardMaterial({color:'#15171b',roughness:.35}));tab.position.set(0,1.13,-.33);tab.rotation.x=.62;const ek=new THREE.Mesh(new THREE.PlaneGeometry(.225,.155),new THREE.MeshBasicMaterial({map:ctex(256,176,(c,W,H)=>{c.fillStyle='#f4f6f8';c.fillRect(0,0,W,H);c.fillStyle='#1557d6';c.fillRect(0,0,W,30);c.fillStyle='#26303c';for(let k=0;k<6;k++){c.fillRect(14,44+k*21,150,8);c.fillStyle=k%3?'#1fa34a':'#e3262e';c.fillRect(200,42+k*21,34,12);c.fillStyle='#26303c'}},1,1)}));ek.rotation.x=-PI/2;ek.position.y=.009;tab.add(ek);o.g.add(tab);o.tab=tab;o.g.visible=false;scene.add(o.g);return o})}
function offTick(dt){if(!OFFM)return;const id=state.lvl&&state.lvl.id,L=id&&OFFPOS[id],b=id&&BAYS[id];const gor=!!(L&&V&&(state.mode==='play'||state.mode==='brief'||state.mode==='result'));const t=performance.now()/1000;
 OFFM.forEach((o,i)=>{const p=gor&&L[i];o.g.visible=!!p;if(!p)return;const x=p[0]+SX,z=p[1]+SZ;const a=Math.atan2(-(V.x+SX-x),-(V.z+SZ-z));if(o.id!==id){o.id=id;o.g.position.set(x,hAt(p[0],p[1]),z);o.g.rotation.y=a;o.bak=0}
  let d=a-o.g.rotation.y;while(d>PI)d-=TAU;while(d<-PI)d+=TAU;if(Math.abs(d)>.7)o.don=1;if(Math.abs(d)<.08)o.don=0;if(o.don)o.g.rotation.y+=d*Math.min(1,dt*1.8);
  const not=((t+i*3.1)%8)<1.8;o.bak=lerp(o.bak||0,not?0:clamp(d,-.9,.9),Math.min(1,dt*4));o.asg=lerp(o.asg||0,not?.45:.06,Math.min(1,dt*4));poz(o,{bak:o.bak,bakX:o.asg,kol:[.26,-1,.14,-.34,.30,1]})})}
/* ---- motosiklet sürücüsü ---- */
function surucuKur(g){const o=insanYap('eric',.94);o.m.material=kMat('surucu');o.g.position.set(0,-.045,.21);poz(o,{eg:.66,otur:[.30,-.34,1,.02,-1,-.5],kol:[.42,-.8,.6,.16,-.5,1]});
 const h=o.B.head;const k=new THREE.Group();k.position.set(0,.085,.028);k.scale.setScalar(1.17);const bm=new THREE.MeshPhysicalMaterial({color:'#f2f3f5',roughness:.22,clearcoat:1,clearcoatRoughness:.08}),vm=new THREE.MeshPhysicalMaterial({color:'#07090c',roughness:.05,metalness:.4,clearcoat:1}),rm=new THREE.MeshStandardMaterial({color:'#d4141c',roughness:.4});
 const pr=[];for(let i=0;i<=26;i++){const a=i/26*PI*.86;pr.push(new THREE.Vector2(Math.sin(a)*.148,Math.cos(a)*.165))}pr.push(new THREE.Vector2(.075,-.158));const kb=new THREE.Mesh(new THREE.LatheGeometry(pr,40),bm.clone());kb.material.side=THREE.DoubleSide;kb.scale.set(.98,1,1.14);kb.castShadow=true;k.add(kb);
 const vz=new THREE.Mesh(new THREE.SphereGeometry(.151,36,18,PI*.5-1.02,2.04,1.18,.62),vm);vz.scale.set(.985,1.05,1.15);k.add(vz);const cn=new THREE.Mesh(new THREE.SphereGeometry(.15,30,12,PI*.5-.62,1.24,1.86,.55),bm);cn.scale.set(1,1.04,1.22);k.add(cn);
 const bt=new THREE.Mesh(new THREE.TorusGeometry(.149,.006,8,48,PI),rm);bt.rotation.y=PI/2;bt.scale.set(1.14,1.1,1);k.add(bt);h.add(k);o.kask=k;g.lean.add(o.g);g.surucu=o}
/* ---- yayalar ---- */
function yayaKur(){YOLX.peds=[];if(YOLX.ped)world.remove(YOLX.ped);['nathan','claudia','eric','nathan','claudia'].forEach((a,k)=>{const o=insanYap(a,k===2?.97:1);world.add(o.g);const q={g:o.g,o,k,lt:0,mx:{update(dt){o.faz+=dt*(k===0||k===2?6.4:5.6);o.h=lerp(o.h||0,dt>0?1:0,.2);if(o.g.visible)poz(o,{yuru:o.h})}}};if(k===0){YOLX.ped=o.g;YOLX.pedMx=q}YOLX.peds.push(q)})}
function paketYukle(){return Promise.all([binAc('models/arac.bin'),binAc('models/insan.bin')]).then(([a,i])=>{PK.A=a;PK.I=i;const h=carObj.hv;OTOL.forEach(otoTak);offKur();surucuKur(carObj.moto);yayaKur();for(const o of carObj.moto.suru||[])o.visible=false;setTimeout(()=>{tirKur(h.truck,'s');tirKur(h.tir,'k');dorseKur(h.trailer);busKur(h.bus)},200)})}

/* =================== BAŞLAT =================== */
const BOOT0=performance.now();
function boot(){try{prog(.15,'Dokular hazırlanıyor…');makeTextures();makeMats();prog(.35,'Gökyüzü ve ışık…');scene.environment=makeEnv();
 prog(.55,'Sınav alanı kuruluyor…');buildWorld();buildOfficials();prog(.8,'Araçlar hazırlanıyor…');initScene();resize();setupPost();setTimeout(()=>paketYukle().catch(e=>console.error(e)),500);setTimeout(AD.init,1500);buildCards();setCtl();
 setShift('paralel');V=makeV(41.5,15.25,-PI/2);syncVeh(0);prog(1,'Hazır');requestAnimationFrame(loop);const t0=performance.now();setTimeout(()=>{$('load').classList.add('ready')},Math.max(0,900-(performance.now()-BOOT0)));
 $('lgo').onclick=()=>{auInit();SFX2.start();setTimeout(SFX2.whoosh,350);state.intro=performance.now();$('load').classList.add('off');setTimeout(ilkKez,1500)};yeniUI();LVM.serbest=SER;LVM.saha=SAHL;shKart();LVM.ilk=ILK}
 catch(e){lmsg.textContent='Hata: '+e.message;console.error(e)}}

/* =================== 1.1 · SINAVA HAZIR MIYIM? =================== */
const HAZS=[['car','Otomobil','B'],['moto','Motosiklet','A2'],['truck','Çekici','C'],['bus','Otobüs','D'],['tir','Tır','CE']];
let HZ=null,HZS='car';
const hazL=v=>LV.filter(l=>l.veh===v&&!l.gizli);
function hazOku(){if(HZ)return HZ;try{HZ=JSON.parse(LS.get('pu3hz','null'))}catch(e){}
 if(!HZ||typeof HZ!=='object'){HZ={};for(const l of LV){const s=+LS.get('pu3_'+l.id,0);if(s>0)HZ[l.id]=[[s>2?95:s>1?82:68,'s',[]]]}}return HZ}
// deneme puanı: kırmızı hata veya kalma düşürür; sınav modu eğitimden ağır basar
function hazKayit(L,pass){if(!E||L.gizli)return;hazOku();const e0=L.e0||[0,0,0],r=E.r.length-e0[0]+(L.hzR||0),y=Math.max(0,E.y.length-e0[1]),b=Math.max(0,E.b.length-e0[2]),s=state.play==='sinav',pen=y*2+b;
 const p=!pass?20:r>0?Math.max(25,45-r*8):s?Math.max(60,100-pen*8):Math.max(50,85-pen*7);
 const k=[...E.r.slice(e0[0]),...E.y.slice(e0[1]),...E.b.slice(e0[2])].map(q=>q.key).concat(L.hzE||[]);const l=HZ[L.id]||(HZ[L.id]=[]);const once=hazPar(L.id);l.unshift([p,s?'s':'e',k.slice(0,6)]);l.length=Math.min(l.length,6);LS.set('pu3hz',JSON.stringify(HZ));L.hzF=[once,hazPar(L.id)]}
// son denemeler daha ağırlıklı; tek deneme tam güven vermez
function hazPar(id){const l=(hazOku()[id]||[]);if(!l.length)return 0;const w=[.46,.27,.17,.1];let t=0,s=0;l.slice(0,4).forEach((q,i)=>{t+=q[0]*w[i];s+=w[i]});return Math.round(t/s*(l.length===1?.9:1))}
function hazOzet(v){const L=hazL(v),P=L.map(l=>({l,p:hazPar(l.id),d:!!(HZ[l.id]&&HZ[l.id].length)})),top=Math.round(P.reduce((a,q)=>a+q.p,0)/Math.max(1,P.length)),den=P.filter(q=>q.d);
 const zy=den.filter(q=>q.p<82).sort((a,b)=>a.p-b.p)[0]||null,yn=P.find(q=>!q.d)||null;const say={};for(const q of den)for(const a of HZ[q.l.id])for(const k of a[2])say[k]=(say[k]||0)+1;const sk=Object.entries(say).sort((a,b)=>b[1]-a[1])[0];
 return {P,top,den:den.length,zy,yn,sk:sk&&sk[1]>1?[(EXPL[sk[0]]||[sk[0]])[0],sk[1],(EXPL[sk[0]]||['',''])[1]]:null,gecti:L.filter(l=>+LS.get('pu3_'+l.id,0)>0).length,n:L.length}}
const hazRenk=p=>p>=80?'#34c874':p>=55?'#ffc21a':p>0?'#ff6b57':'#4b5a6b';
function hazAc(v){if(v)HZS=v;state.mode='menu';const o=hazOzet(HZS),ad=HAZS.find(h=>h[0]===HZS);
 $('hzT').innerHTML=HAZS.map(h=>`<button data-v="${h[0]}" class="${h[0]===HZS?'on':''}">${h[1]} (${h[2]})</button>`).join('');
 const C=2*PI*52;let b,m,d;
 if(!o.den){b='Henüz başlamadın';m='Bir parkur dene, eksiklerini burada göstereyim.';d=o.yn}
 else if(o.zy){b='%'+o.top+' hazırsın';m='En zayıf yerin <b>'+o.zy.l.name+'</b>.'+(o.sk?' En çok yaptığın hata: '+o.sk[0].toLocaleLowerCase('tr')+' ('+o.sk[1]+' kez).':'');d=o.zy}
 else if(o.yn){b='%'+o.top+' hazırsın';m='Denediklerin iyi. Sırada hiç denemediğin <b>'+o.yn.l.name+'</b> var.';d=o.yn}
 else{b='%'+o.top+' hazırsın';m='Bütün parkurlarda iyisin. Şimdi hepsini arka arkaya, tam sınavda dene.';d=null}
 $('hzS').innerHTML=`<div class="hzr"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#263343" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="${hazRenk(o.top)}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*o.top/100} ${C}" transform="rotate(-90 60 60)" ${o.top?'':'opacity="0"'}/></svg><b>${o.top}<i>%</i></b></div>
 <div class="hzm"><h3>${b}</h3><p>${m}</p></div>
 <button class="hzb y" id="hzC">${d?d.l.name+(d.d?' parkurunu çalış':' ile başla'):'Tam sınava gir'}</button>
 <button class="hzb" id="hzB">${o.gecti===o.n?'Sertifikanı al':'Sertifika: '+o.gecti+' / '+o.n+' parkur geçildi'}</button>
 <small>Oyundaki sürüşüne göre hesaplanır. Gerçek sınav sonucunu garanti etmez.</small>`;
 $('hzL').innerHTML=o.P.map(q=>{const l=HZ[q.l.id]||[],e=l[0];return `<button data-id="${q.l.id}"><span class="hza"><b>${q.l.name}</b><small>${!q.d?'Henüz denemedin':(+LS.get('pu3_'+q.l.id,0)>0?'Sınavda geçtin':'Sınavda geçmedin')+' · '+(l.length>5?'son 6':l.length)+' deneme'}</small></span><span class="hzp" style="color:${hazRenk(q.p)}">${q.d?'%'+q.p:'—'}</span><i><u style="width:${q.p}%;background:${hazRenk(q.p)}"></u></i></button>`}).join('');
 $('hzC').onclick=()=>{auInit();if(d)calis(d.l.id);else tamSinav(HZS)};$('hzB').onclick=()=>{auInit();sertAc(HZS)};
 $('hzT').onclick=e=>{const q=e.target.closest('[data-v]');if(q){SFX2.tap();hazAc(q.dataset.v)}};$('hzL').onclick=e=>{const q=e.target.closest('[data-id]');if(q){auInit();calis(q.dataset.id)}};$('hzX').onclick=()=>toMenu();
 show('haz')}
function calis(id){state.full=null;const l=(HZ[id]||[])[0];state.play=l&&hazPar(id)>=75?'sinav':'egitim';openBrief(id)}
function tamSinav(v){const l=hazL(v).map(q=>q.id);if(!l.length)return;state.play='sinav';state.full={i:0,list:l,key:'haz_'+v};openBrief(l[0])}
function hazSonuc(L){if(!L.hzF||state.full)return '';const [a,b]=L.hzF;return `<div class="hzson"><span>${L.name} hazırlığın</span><b>${a&&a!==b?'%'+a+' → ':''}<em style="color:${hazRenk(b)}">%${b}</em></b><i><u style="width:${b}%;background:${hazRenk(b)}"></u></i></div>`}

/* =================== 1.1 · HATANI İZLE =================== */
const KF=[];let KFT=0;
function kfKaydet(zor){if(!V||DEMO)return;const t=state.t;if(!zor&&t-KFT<.1)return;KFT=t;const g=['D','N','R'].indexOf(V.gear),b=(g<0?1:g)|((V.sig||0)+1)<<2|(V.hz?16:0)|(V.hb?32:0)|(IN.gas?64:0)|(IN.brk?128:0);
 const q=[V.x*1000,V.z*1000,V.a*10000,V.st*1000,V.v*1000,b,(state.lvl&&state.lvl.si)|0,(V.lean||0)*1000];if(V.b!==undefined&&V.tx!==undefined)q.push(V.b*10000,V.tx*1000,V.tz*1000);KF.push(q);if(KF.length>260)KF.shift()}
let TKG=null;
function serit(pts,en,renk,op,y){const P=[],I=[];const n=pts.length;for(let i=0;i<n;i++){const p=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const h=hAt(p[0],p[1])+y;P.push(p[0]-dz*en,h,p[1]+dx*en,p[0]+dz*en,h,p[1]-dx*en);if(i<n-1){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:renk,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));m.frustumCulled=false;m.renderOrder=3;return m}
const seyrelt=(l,d)=>{const o=[];for(const p of l){const q=o[o.length-1];if(!q||Math.hypot(q[0]-p[0],q[1]-p[1])>d)o.push(p)}return o};
function tekrarVar(){return KF.length>12&&!state.lvl.quiz}
function tekrarAc(key){const L=state.lvl;if(!V||KF.length<8)return;const w=KF[KF.length-1].length,k=[];for(const q of KF)if(q.length===w)k.push(...q);const n=k.length/w,s=k.slice(-w),hx=s[0]/1000,hz=s[1]/1000,si=s[6],ex=EXPL[key]||['Hata',''];
 const SV={v:Object.assign({},V),mode:state.mode,cam:state.camMode,si:L.si,t:state.t,run:state.run,ek:document.body.classList.contains('serb')};
 TKG=new THREE.Group();TKG.position.set(SX,0,SZ);scene.add(TKG);
 const ben=seyrelt(k.reduce((a,_,i)=>(i%w===0&&a.push([k[i]/1000,k[i+1]/1000]),a),[]),.22);if(ben.length>1)TKG.add(serit(ben,.11,'#ffb300',.95,.07));
 // doğru yol: hocanın kaydı, yoksa parkurun yardım çizgisi
 let dogru=[];const D=window.PUDEMO&&PUDEMO[L.id];if(D){for(let i=0;i<D.k.length;i+=D.w)if(Math.abs(D.k[i+6]-si)<=1)dogru.push([D.k[i]/1000,D.k[i+1]/1000]);dogru=[seyrelt(dogru,.22)]}else dogru=(GP[L.id]||[]).map(q=>q.pts);
 for(const q of dogru)if(q.length>1){TKG.add(serit(q,.26,'#0b3b46',.55,.05));TKG.add(serit(q,.17,'#22e0ff',.95,.06))}
 const hl=new THREE.Mesh(new THREE.RingGeometry(1,1.06,56),new THREE.MeshBasicMaterial({color:'#ff3b30',transparent:true,opacity:.95,depthTest:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));hl.rotation.x=-PI/2;const HS=HV[state.veh],yr=state.veh==='moto'?1.6:HS?(state.veh==='tir'?6:5):3;hl.scale.setScalar(yr);hl.position.set(hx,hAt(hx,hz)+.09,hz);hl.renderOrder=4;TKG.add(hl);
 const son=(n-1)/10;DEMO={tekrar:1,id:L.id,D:{f:10,w,k,y:1},n,t:Math.max(0,son-9),t0:Math.max(0,son-9),T0:Math.max(0,SV.t-son),hiz:1,dur:false,si:si,sur:false,SV,hl,yr,hx,hz,bk:0,cam0:SV.cam};
 L.si=si;state.mode='play';state.run=true;state.camMode='tepe';camInit=false;ORB.zoom=1;ORB.yaw=0;document.body.classList.add('izle','tekrar');$('izLg').classList.toggle('yok',!dogru.some(q=>q.length>1));$('izBit').classList.remove('on');$('izBar').classList.add('on');$('izAd').textContent='Hatan: '+ex[0];show('hud');$('hoca').classList.add('on');$('hStep').textContent='HATAN';$('hText').textContent=ex[0];$('hExtra').textContent=ex[1];speak(ex[1]||ex[0]);demoUI();last=performance.now()}
function tekrarKapat(){const d=DEMO,S=d.SV;DEMO=null;if(TKG){scene.remove(TKG);TKG.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});TKG=null}voStop();document.body.classList.remove('izle','tekrar');$('izBar').classList.remove('on');for(const k in V)if(!(k in S.v))delete V[k];Object.assign(V,S.v);state.mode=S.mode;state.run=false;state.camMode=S.cam==='tepe'?'chase':S.cam;state.t=S.t;if(state.lvl)state.lvl.si=S.si;camInit=false;IN.gas=IN.brk=0;IN.wheel=0;setGear(V.gear);show('res')}
function tekrarKam(){const d=DEMO,HS=HV[state.veh],h=(state.veh==='moto'?13:HS?(state.veh==='tir'?40:29):18)*ORB.zoom*(innerWidth<innerHeight?1.5:1),x=lerp(d.hx,V.x,.4),z=lerp(d.hz,V.z,.4);return [new THREE.Vector3(x,h,z+h*.3),new THREE.Vector3(x,0,z-h*.02)]}

/* =================== 1.1 · GECE ve YAĞMUR (serbest sürüş) =================== */
const HAVA={g:0,y:0,on:false,o:null,far:0};
const FARAD=['Far kapalı','Kısa far','Uzun far'];
function havaPencere(){if(havaPencere.ok)return;havaPencere.ok=1;const K=[[[22,46],[82,110],[144,173],[209,233]],[[14,50],[62,98],[110,146],[158,194],[206,241]],[[28,46],[88,107],[149,167],[210,228]]],Y=[[40,137,235,332,429],[30,112,196,279,362,445],[62,158,254,346,437]],H=[44,54,62];let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<3;i++){const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,1024);for(const y of Y[i])for(const [a,b] of K[i]){if(rn()>.46)continue;const t=rn();g.fillStyle=t<.6?'#ffc66e':t<.85?'#ffdfa6':'#bcd6ff';g.globalAlpha=.45+rn()*.5;g.fillRect(a*2,y*2,(b-a)*2,H[i]*2);g.globalAlpha=.35;g.fillStyle='#000';g.fillRect((a+b)-2,y*2,4,H[i]*2);if(rn()<.5)g.fillRect(a*2,y*2,(b-a)*2,H[i]*(.4+rn()*.7));g.globalAlpha=1}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;const m=cephe(i);m.emissiveMap=t;m.emissive=new THREE.Color('#fff');m.emissiveIntensity=0;m.needsUpdate=true}
 const d=cephe(3);d.emissiveMap=d.map;d.emissive=new THREE.Color('#ffd9a0');d.emissiveIntensity=0;d.needsUpdate=true}
const isikDoku=()=>isikDoku.t||(isikDoku.t=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,255,255,.55)');q.addColorStop(.5,'rgba(255,255,255,.14)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})());
function havaNesne(){if(HAVA.G)return;const G=HAVA.G=new THREE.Group();G.visible=false;world.add(G);
 // sokak lambaları
 const yer=[];for(const x of SX_)for(let z=-66,i=0;z>-480;z-=27,i++){if(SZ_.some(q=>Math.abs(q-z)<11))continue;const s=i%2?1:-1;yer.push([x+s*4.5,z,s>0?PI:0])}for(const z of SZ_)for(let x=78,i=0;x<414;x+=27,i++){if(SX_.some(q=>Math.abs(q-x)<11))continue;const s=i%2?1:-1;yer.push([x,z+s*4.5,s>0?PI/2:-PI/2])}
 const st=new THREE.MeshStandardMaterial({color:'#5b646e',metalness:.3,roughness:.5}),dg=new THREE.CylinderGeometry(.075,.13,6.6,8);dg.translate(0,3.3,0);const kg=new THREE.BoxGeometry(1.7,.08,.08);kg.translate(.8,6.55,0);const bg=new THREE.BoxGeometry(.7,.09,.26);bg.translate(1.55,6.48,0);HAVA.lm=new THREE.MeshStandardMaterial({color:'#e8e4d8',emissive:'#ffd08a',emissiveIntensity:0});
 const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),Yy=new THREE.Vector3(0,1,0),bir=new THREE.Vector3(1,1,1);for(const [g,m] of [[dg,st],[kg,st],[bg,HAVA.lm]]){const im=new THREE.InstancedMesh(g,m,yer.length);yer.forEach((t,i)=>{q.setFromAxisAngle(Yy,t[2]);M4.compose(new THREE.Vector3(t[0],0,t[1]),q,bir);im.setMatrixAt(i,M4)});im.frustumCulled=false;G.add(im)}
 const uc=yer.map(t=>[t[0]+Math.cos(t[2])*1.55,t[1]-Math.sin(t[2])*1.55]);const hg=new THREE.PlaneGeometry(24,24);hg.rotateX(-PI/2);HAVA.hm=new THREE.MeshBasicMaterial({map:isikDoku(),color:'#ffb866',transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,fog:true});const hi=new THREE.InstancedMesh(hg,HAVA.hm,uc.length);uc.forEach((t,i)=>{M4.makeTranslation(t[0],.09,t[1]);hi.setMatrixAt(i,M4)});hi.frustumCulled=false;hi.renderOrder=2;G.add(hi);HAVA.hi=hi;
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(uc.flatMap(t=>[t[0],6.4,t[1]]),3));HAVA.pm=new THREE.PointsMaterial({map:isikDoku(),color:'#ffc987',size:5.2,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false});const pp=new THREE.Points(pg,HAVA.pm);pp.frustumCulled=false;G.add(pp);HAVA.pp=pp;
 // araç ışıkları: trafikteki araçlar ve kendi stopların
 const N=38,ag=new THREE.BufferGeometry();ag.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));const cl=new Float32Array(N*3);for(let i=0;i<N;i++){const on=i<36&&i%4<2;cl.set(on?[1,.95,.82]:[1,.08,.04],i*3)}ag.setAttribute('color',new THREE.BufferAttribute(cl,3));HAVA.ap=new THREE.Points(ag,new THREE.PointsMaterial({map:isikDoku(),vertexColors:true,size:1.5,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));HAVA.ap.frustumCulled=false;G.add(HAVA.ap);
 // yağmur
 const RN=2600,rp=new Float32Array(RN*6),ru=new Float32Array(RN*2);for(let i=0;i<RN;i++){let x,z;do{x=rnd()*30-15;z=rnd()*30-15}while(Math.hypot(x,z)<1.9);const y=rnd()*16;rp.set([x,y,z,x,y,z],i*6);ru[i*2+1]=1}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));rg.setAttribute('uc',new THREE.BufferAttribute(ru,1));HAVA.rm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},o:{value:.4},w:{value:new THREE.Vector3()}},vertexShader:'attribute float uc;uniform float t;uniform vec3 w;varying float vA;void main(){vec3 p=position;float h=mod(p.y-t*(15.+fract(p.x*7.)*5.),16.);p.y=h-5.+uc*.75;p.xz-=w.xz*uc*.03;vA=1.-uc*.8;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'uniform float o;varying float vA;void main(){gl_FragColor=vec4(.82,.88,.95,o*vA);}'});HAVA.rn=new THREE.LineSegments(rg,HAVA.rm);HAVA.rn.frustumCulled=false;HAVA.rn.visible=false;scene.add(HAVA.rn);
 HAVA.sp=new THREE.SpotLight('#fff1d6',0,70,.62,.75,1.1);HAVA.st=new THREE.Object3D();HAVA.sp.target=HAVA.st}
function havaEnv(k){HAVA.e=HAVA.e||{};if(HAVA.e[k])return HAVA.e[k];const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene(),s=makeSky(),u=s.material.uniforms;havaGok(u,k==='g',k!=='g');es.add(s);const p=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshBasicMaterial({color:k==='g'?'#0b0e16':'#55595c'}));p.rotation.x=-PI/2;p.position.y=-5;es.add(p);const rt=pm.fromScene(es,.04);pm.dispose();return HAVA.e[k]=rt.texture}
function havaGok(u,g,y){if(g){u.top.value.set(y?'#0a0f1c':'#050a1c');u.hor.value.set(y?'#1b2230':'#1a2748');u.sun.value.set(0,-1,0);u.bul.value.setRGB(.05,.065,.11)}else if(y){u.top.value.set('#7b8993');u.hor.value.set('#b4bdc3');u.sun.value.set(0,-1,0);u.bul.value.setRGB(.62,.67,.71)}}
function havaKur(g,y){g=g?1:0;y=y?1:0;if(!g&&!y){havaSil();return}havaNesne();havaPencere();const u=SKYM.material.uniforms,fu=FinalShader.uniforms;
 if(!HAVA.o)HAVA.o={h:hemi.intensity,hc:hemi.color.clone(),hg:hemi.groundColor.clone(),s:sun.intensity,sc:sun.color.clone(),t:u.top.value.clone(),r:u.hor.value.clone(),n:u.sun.value.clone(),b:u.bul.value.clone(),f:[scene.fog.color.clone(),scene.fog.near,scene.fog.far],e:scene.environment,x:R.toneMappingExposure,as:[MAT.asph,buildSehir.rm].map(m=>[m,m.roughness,m.metalness,m.envMapIntensity,m.roughnessMap,m.color.clone(),m.normalScale.clone()]),wh:MAT.wht.emissive.clone(),tp:tepeler.m?tepeler.m.map(m=>m.material.color.clone()):[]};else havaGeri();
 HAVA.on=true;HAVA.g=g;HAVA.y=y;HAVA.far=0;havaGok(u,g,y);
 if(g){hemi.color.set('#6f8fd6');hemi.groundColor.set('#1b1a20');hemi.intensity=.2;sun.color.set('#9fb6ea');sun.intensity=y?.1:.24;scene.fog.color.set(y?'#1a2130':'#18233f').convertSRGBToLinear();scene.fog.near=40;scene.fog.far=y?330:560;R.toneMappingExposure=1.12;MAT.wht.emissive.set('#000');if(tepeler.m)tepeler.m.forEach(m=>m.material.color.setRGB(.05,.065,.12))}
 else{hemi.color.set('#d5dee6');hemi.intensity=.72;sun.intensity=.42;sun.color.set('#dfe6ea');scene.fog.color.set('#b0babf').convertSRGBToLinear();scene.fog.near=50;scene.fog.far=420;if(tepeler.m)tepeler.m.forEach(m=>m.material.color.setRGB(.8,.85,.88))}
 scene.environment=havaEnv(g?'g':'y');
 if(y)for(const m of [MAT.asph,buildSehir.rm]){m.roughness=g?.3:.26;m.metalness=.1;m.envMapIntensity=g?1.2:1.5;m.roughnessMap=null;m.color.set(g?'#8d9096':'#8f9399');m.normalScale.set(.12,.12);m.needsUpdate=true}
 for(let i=0;i<3;i++)cephe(i).emissiveIntensity=g?1.05:0;cephe(3).emissiveIntensity=g?.75:.12;HAVA.lm.emissiveIntensity=g?2.6:0;HAVA.hi.visible=HAVA.pp.visible=!!g;HAVA.ap.visible=true;HAVA.ap.material.size=g?1.7:1;HAVA.G.visible=true;HAVA.rn.visible=!!y;HAVA.rm.uniforms.o.value=g?.34:.62;
 if(!HAVA.sp.parent){scene.add(HAVA.sp);scene.add(HAVA.st)}if(HAVA.gol===undefined)HAVA.gol=sun.castShadow;sun.castShadow=false;document.body.classList.toggle('gece',!!g);havaSes(!!y);farYaz()}
function havaGeri(){const o=HAVA.o,u=SKYM.material.uniforms;if(!o)return;hemi.intensity=o.h;hemi.color.copy(o.hc);hemi.groundColor.copy(o.hg);sun.intensity=o.s;sun.color.copy(o.sc);u.top.value.copy(o.t);u.hor.value.copy(o.r);u.sun.value.copy(o.n);u.bul.value.copy(o.b);scene.fog.color.copy(o.f[0]);scene.fog.near=o.f[1];scene.fog.far=o.f[2];scene.environment=o.e;R.toneMappingExposure=o.x;for(const [m,a,b,c,d,e,f] of o.as){m.roughness=a;m.metalness=b;m.envMapIntensity=c;m.roughnessMap=d;m.color.copy(e);m.normalScale.copy(f);m.needsUpdate=true}MAT.wht.emissive.copy(o.wh);if(tepeler.m)tepeler.m.forEach((m,i)=>m.material.color.copy(o.tp[i]))}
function havaSil(){if(!HAVA.on)return;havaGeri();HAVA.on=false;if(HAVA.gol!==undefined)sun.castShadow=HAVA.gol;HAVA.g=HAVA.y=0;HAVA.far=0;for(let i=0;i<4;i++)cephe(i).emissiveIntensity=0;HAVA.G.visible=false;HAVA.rn.visible=false;scene.remove(HAVA.sp);scene.remove(HAVA.st);document.body.classList.remove('gece');havaSes(false)}
function havaSes(on){try{if(on&&AU.ctx&&!HAVA.ses){const c=AU.ctx,n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=l*.86+w*.14;d[i]=l*1.6+(Math.random()<.0016?w*.5:0)}const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=420;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AU.master||c.destination);s.start();HAVA.ses=g}if(HAVA.ses)HAVA.ses.gain.setTargetAtTime(on&&AU.on?.34*volSfx()/.45:0,AU.ctx.currentTime,.4)}catch(e){}}
function farYaz(){const b=$('farB');if(!b)return;b.textContent=FARAD[HAVA.far];b.classList.toggle('on',HAVA.far>0)}
function havaTick(dt){if(!HAVA.on||!V)return;const f=fwd(V.a),bx=V.x+SX,bz=V.z+SZ,s=HAVA.sp;s.intensity=lerp(s.intensity,HAVA.far?(HAVA.g?(HAVA.far>1?3.4:2.5):.5):0,Math.min(1,dt*9));s.distance=HAVA.far>1?120:52;s.angle=HAVA.far>1?.5:.66;s.position.set(bx+f[0]*1.6,1.05,bz+f[1]*1.6);const u=HAVA.far>1?34:13;HAVA.st.position.set(bx+f[0]*u,HAVA.far>1?.7:-.2,bz+f[1]*u);
 if(HAVA.y){HAVA.rm.uniforms.t.value+=dt;HAVA.rn.position.copy(cam.position);HAVA.rm.uniforms.w.value.set(f[0]*V.v,0,f[1]*V.v)}
 const P=HAVA.ap.geometry.attributes.position,a=P.array;let i=0;for(let z=TRF.length;z<9;z++)for(let j=0;j<4;j++){a[i++]=0;a[i++]=-50;a[i++]=0}for(const c of TRF){const p=c.p;if(SAHM()||!p||!c.g.visible){for(let j=0;j<4;j++){a[i++]=0;a[i++]=-50;a[i++]=0}continue}const fx=-Math.sin(p[2]),fz=-Math.cos(p[2]);for(const [o,y] of [[2.12,-.62],[2.12,.62],[-2.1,-.62],[-2.1,.62]]){a[i++]=p[0]+fx*o-fz*y;a[i++]=.72;a[i++]=p[1]+fz*o+fx*y}}
 for(const y of [-.6,.6]){a[i++]=bx-f[0]*2.02-f[1]*y;a[i++]=HAVA.far&&state.camMode!=='drv'?.82:-50;a[i++]=bz-f[1]*2.02+f[0]*y}P.needsUpdate=true;$('farB').style.display=''}
// serbest sürüşte hava kuralları
function havaKural(L,dt){if(!HAVA.on)return;if(!HAVA.far&&V.v>1.5){L.fs=(L.fs||0)+dt;if(L.fs>5){L.fs=-6;serCeza(L,'far',HAVA.g?'Gece farlarını yakmalısın.':'Yağmurda kısa farını yak.')}}else if(HAVA.far)L.fs=0;
 if(HAVA.far>1){const f=fwd(V.a);let k=false;for(const c of (SAHM()&&SAHA?SAHA.arb:TRF))if(c.p){const dx=c.p[0]-V.x,dz=c.p[1]-V.z,o=dx*f[0]+dz*f[1],y=Math.abs(dx*f[1]-dz*f[0]),fx=-Math.sin(c.p[2]),fz=-Math.cos(c.p[2]);if(o>4&&o<70&&y<6&&fx*f[0]+fz*f[1]<-.7)k=true}L.fu=k?(L.fu||0)+dt:0;if(L.fu>1.6){L.fu=-4;serCeza(L,'uzun','Karşıdan araç geliyor. Kısa fara geç.')}}
 if(HAVA.y&&kmh()>43)serCeza(L,'islak','Yol ıslak. 40’ın altına in.')}
// ıslak zemin: fren uzar, hızlı dönüşte ön lastikler kayar
function kayma(d,S){if(!HAVA.y||!HAVA.on)return d;const v=Math.abs(V.v);if(v<4)return d;const mx=Math.atan(S.WB*3.1/(v*v));if(Math.abs(d)>mx*1.12){if(performance.now()-(V.__ky||0)>3500){V.__ky=performance.now();toast('Lastikler kaydı! Gazı bırak, direksiyonu yumuşat','b');ses('fren',.28,.8)||noise(.5,.09,1500,'bandpass',5,0,900)}return Math.sign(d)*mx}return d}
// sahnedeki her şeyi bir kez çizdirip ışık programlarını ve dokuları önceden hazırla
function isit(bitti){let n=0;const o=[];scene.traverse(m=>{if((m.isMesh||m.isPoints||m.isLine)&&m.frustumCulled&&gorunur(m)){m.frustumCulled=false;o.push(m)}});const son=()=>{for(const m of o)m.frustumCulled=true;PERF.t=0;PERF.ema=1/60;bitti()};const kare=()=>{if(++n===2)for(const m of o)m.frustumCulled=true;if(n<6)requestAnimationFrame(kare);else son()};requestAnimationFrame(kare)}
const gorunur=m=>{for(let q=m;q;q=q.parent)if(!q.visible)return false;return true};
function serSec(){shAc()}

/* =================== 1.1 · SERTİFİKA =================== */
let SRT='car';
function sertCiz(c,v,ad,ornek){const W=1080,H=1350;c.width=W;c.height=H;const g=c.getContext('2d'),h=HAZS.find(q=>q[0]===v),BC='"Barlow Condensed",Arial',B='Barlow,Arial';
 g.fillStyle='#0f2f6e';g.fillRect(0,0,W,H);
 // yol çizgileri zemini
 g.save();g.globalAlpha=.16;g.strokeStyle='#fff';g.lineWidth=14;g.setLineDash([90,60]);for(let i=-3;i<9;i++){g.beginPath();g.moveTo(i*190,H);g.lineTo(i*190+520,0);g.stroke()}g.restore();
 g.fillStyle='#fff';g.beginPath();g.roundRect(56,56,W-112,H-112,44);g.fill();
 // üst şerit: siyah beyaz damalı bitiş çizgisi
 g.save();g.beginPath();g.roundRect(56,56,W-112,H-112,44);g.clip();for(let y=0;y<2;y++)for(let x=0;x<22;x++){g.fillStyle=(x+y)%2?'#fff':'#13223f';g.fillRect(56+x*44,56+y*34,44,34)}g.fillStyle='#ffc21a';g.fillRect(56,124,W-112,12);g.fillStyle='#d8262e';g.fillRect(56,H-196,W-112,140);g.restore();
 if(PUICON.naturalWidth){g.save();g.beginPath();g.roundRect(W/2-74,178,148,148,34);g.clip();g.drawImage(PUICON,W/2-74,178,148,148);g.restore()}
 const y=(t,f,cl,yy,mx)=>{let s=f[1];g.font=f[0]+' '+s+'px '+f[2];const w=g.measureText(t).width;if(mx&&w>mx){s*=mx/w;g.font=f[0]+' '+s+'px '+f[2]}g.fillStyle=cl;g.fillText(t,W/2,yy)};g.textAlign='center';g.textBaseline='alphabetic';
 y('BAŞARI SERTİFİKASI',[800,98,BC],'#13223f',432,860);y('Bu sertifikayı alan sürücü',[500,34,B],'#5a6880',506);
 y(ad||'Adın Soyadın',[800,118,BC],ad?'#1557d6':'#b9c4d6',640,860);g.fillStyle='#ffc21a';g.fillRect(W/2-250,672,500,8);
 y(h[1]+' ('+h[2]+') sınıfının '+hazL(v).length+' parkurunu',[600,40,B],'#13223f',756,860);y('sınav modunda başarıyla geçti.',[600,40,B],'#13223f',812,860);
 const o=hazOzet(v),yl=hazL(v).reduce((a,l)=>a+(+LS.get('pu3_'+l.id,0)),0),d=new Date();const K=[[ornek?'%95':'%'+o.top,'hazırlık puanı'],[(ornek?hazL(v).length*3-2:yl)+' / '+hazL(v).length*3,'yıldız'],[d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'}),String(d.getFullYear())]];
 K.forEach((k,i)=>{const x=W/2+(i-1)*290;g.fillStyle='#eef3fb';g.beginPath();g.roundRect(x-132,874,264,168,26);g.fill();let s=60;g.font='800 60px '+BC;const w=g.measureText(k[0]).width;if(w>226){s*=226/w;g.font='800 '+s+'px '+BC}g.fillStyle='#13223f';g.fillText(k[0],x,960);g.font='500 28px '+B;g.fillStyle='#5a6880';g.fillText(k[1],x,1008)});
 y('Oyun içi başarı belgesidir, resmî belge yerine geçmez.',[500,26,B],'#8592a8',1104);
 y('PARK USTASI',[800,58,BC],'#fff',H-122);y('Direksiyon sınavına hazırlık oyunu',[500,28,B],'#ffd9d9',H-82);
 if(ornek){g.save();g.translate(W/2,H/2);g.rotate(-.42);g.globalAlpha=.13;g.font='800 330px '+BC;g.fillStyle='#d8262e';g.textBaseline='middle';g.fillText('ÖRNEK',0,0);g.restore()}}
function sertAc(v){SRT=v;const o=hazOzet(v),ok=o.gecti===o.n,ad=LS.get('pu3ad','');$('srI').value=ad;const kalan=o.P.filter(q=>!(+LS.get('pu3_'+q.l.id,0)>0)).map(q=>q.l.name);
 $('srH').textContent=ok?'Tebrikler, sertifikan hazır!':'Sertifikana '+(o.n-o.gecti)+' parkur kaldı';$('srP').textContent=ok?'Adını yaz, paylaş.':'Sınav modunda geçmen gerekenler: '+kalan.slice(0,5).join(', ')+(kalan.length>5?' ve '+(kalan.length-5)+' parkur daha':'')+'.';$('srI').style.display=$('srG').style.display=ok?'':'none';
 const ciz=()=>{const c=document.createElement('canvas');sertCiz(c,v,ok?$('srI').value.trim():'',!ok);$('srR').src=c.toDataURL('image/jpeg',.92)};$('srI').oninput=()=>{LS.set('pu3ad',$('srI').value.trim());clearTimeout(sertAc.t);sertAc.t=setTimeout(ciz,250)};ciz();
 $('srX').onclick=()=>$('srt').classList.remove('on');$('srG').onclick=()=>sertPaylas(v);$('srt').classList.add('on')}
async function sertPaylas(v){const ad=$('srI').value.trim();if(!ad){toast('Önce adını yaz','y');$('srI').focus();return}$('srI').blur();const c=document.createElement('canvas');sertCiz(c,v,ad,false);const u=c.toDataURL('image/jpeg',.93),h=HAZS.find(q=>q[0]===v),yazi='Park Ustası’nda '+h[1]+' ('+h[2]+') sınıfının bütün parkurlarını geçtim!';
 try{const P=window.Capacitor&&Capacitor.Plugins;if(P&&P.Share&&P.Filesystem&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()){const f=await P.Filesystem.writeFile({path:'park-ustasi-sertifika.jpg',data:u.split(',')[1],directory:'CACHE'});await P.Share.share({title:'Park Ustası sertifikam',text:yazi,files:[f.uri],dialogTitle:'Sertifikanı paylaş'});return}
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.93)),f=new File([b],'park-ustasi-sertifika.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:yazi});return}}catch(e){if(/abort|cancel/i.test(String(e&&(e.name+e.message))))return}
 $('srR').src=u;toast('Kaydetmek için sertifikaya basılı tut','i')}

/* =================== 1.1 · ARAÇ BİLGİSİ: gerçek motor, bagaj, göstergeler =================== */
const BI={on:false,g:null,P:null,i:0,b:0,mod:'ogren',cam:null,tgt:null};
const BIB=[['motor','Motor bölümü'],['bagaj','Bagaj'],['gos','Göstergeler']];
/* [ad, bölüm, konum(araç içi), kamera farkı, başlık, anlatım, soru] */
const BIP=[
 ['yag','motor',[.1,.795,-1.5],[-.1,.42,-.42],'Motor yağı kapağı','Motor yağı buradan konur. Motor soğukken ve araç düz yerdeyken açılır.','Motor yağı kapağı hangisi?'],
 ['cubuk','motor',[-.235,.76,-1.73],[.05,.36,-.42],'Yağ çubuğu','Yağ seviyesi bununla ölçülür. Çek, sil, tekrar daldır, çek ve bak: seviye MIN ile MAX arasında olmalı.','Motor yağ seviyesi hangisiyle kontrol edilir?'],
 ['su','motor',[.6,.83,-1.36],[-.22,.42,-.42],'Soğutma suyu deposu','Antifrizli su buraya konur. Seviye MIN ile MAX arasında olmalı. Motor sıcakken kapağı asla açma, yakar.','Soğutma suyu deposu hangisi?'],
 ['cam','motor',[.545,.775,-1.72],[-.12,.4,-.4],'Cam suyu deposu','Mavi kapaklı depo. Silecek suyu buraya konur, kışın antifrizli cam suyu kullanılır.','Cam suyu deposu hangisi?'],
 ['fren','motor',[-.42,.9,-1.13],[.12,.4,-.46],'Fren hidroliği deposu','Sarı kapaklı küçük depo. Seviye MIN çizgisinin altına inerse fren zayıflar, servise gidilir.','Fren hidroliği deposu hangisi?'],
 ['aku','motor',[-.335,.725,-1.6],[.06,.46,-.4],'Akü','Aracın elektriğini sağlar. Kutup başları temiz ve sıkı olmalı. Kırmızı olan artı kutuptur.','Akü hangisi?'],
 ['hava','motor',[.37,.815,-1.62],[-.06,.46,-.42],'Hava filtresi','Motora giren havayı temizler. Tıkanırsa araç daha çok yakar.','Hava filtresi hangisi?'],
 ['stepne','bagaj',[-.27,1.0,1.22],[.12,.22,.95],'Stepne','Yedek lastik. Havası, diğer lastikler gibi düzenli kontrol edilir.','Stepne hangisi?'],
 ['tup','bagaj',[.43,.95,1.36],[-.2,.26,.85],'Yangın söndürücü','Kolay ulaşılır yerde ve sabit durmalı. Basıncı ve son kullanma tarihi kontrol edilir.','Yangın söndürücü hangisi?'],
 ['ilk','bagaj',[.23,.84,1.27],[-.08,.3,.85],'İlk yardım çantası','Araçta bulunması zorunludur. İçindekilerin eksik olmadığına bakılır.','İlk yardım çantası hangisi?'],
 ['ref','bagaj',[.12,.86,1.52],[-.05,.3,.75],'Reflektör','Kaza veya arızada diğer sürücüleri uyarmak için aracın önüne ve arkasına konur.','Reflektör hangisi?'],
 ['kriko','bagaj',[-.3,.77,1.6],[.08,.34,.62],'Kriko','Lastik değiştirirken aracı kaldırır. Araç düz yerde, el freni çekili ve takozlu olmalı.','Kriko hangisi?'],
 ['bijon','bagaj',[-.02,.72,1.68],[.02,.36,.55],'Bijon anahtarı','Tekerleğin bijonlarını söker ve sıkar. Bijonlar araç kaldırılmadan önce gevşetilir.','Bijon anahtarı hangisi?'],
 ['halat','bagaj',[.33,.76,1.63],[-.06,.34,.6],'Çekme halatı','Arızalanan aracı çekmek için kullanılır.','Çekme halatı hangisi?']];
const BIG=[
 ['el','El freni lambası','El freni çekiliyken yanar. Yola çıkmadan önce el frenini indir. Sürerken yanarsa fren hidroliği azalmış olabilir, dur.','#ff4b3e','<circle cx="12" cy="12" r="7"/><path d="M4.500 5.500a10 10 0 0 0 0 13M19.500 5.500a10 10 0 0 1 0 13"/><path d="M10.200 15.500v-7h2.300a2.100 2.100 0 0 1 0 4.200h-2.300"/>'],
 ['kemer','Emniyet kemeri lambası','Kemer takılı değilken yanar. Hareket etmeden önce herkes kemerini takar.','#ff4b3e','<circle cx="12" cy="6" r="3"/><path d="M7 21v-6.500a5 5 0 0 1 10 0V21"/><path d="M8 11l8.500 9"/>'],
 ['yagl','Yağ basınç lambası','Sürerken yanarsa hemen güvenli yerde dur, motoru kapat ve yağ seviyesine bak.','#ff4b3e','<path d="M3 10l4 1.500V17h9l5-7-1.500-.8L16 12h-3V9.500H8V12"/><path d="M8.500 9.500V7.500h4v2M2 8.500l2.500 1"/><path d="M21.500 13.500c.8 1.300 1 2.500 0 2.500s-.8-1.200 0-2.500z"/>'],
 ['akul','Akü şarj lambası','Motor çalışırken yanıyorsa akü şarj olmuyordur. Servise gidilir.','#ff4b3e','<rect x="3" y="8" width="18" height="11" rx="1.500"/><path d="M6 8V5.500h3V8M15 8V5.500h3V8M6 13h4M14 13h4M16 11v4"/>'],
 ['hararet','Hararet lambası','Motor fazla ısındı. Güvenli yerde dur, soğumasını bekle. Sıcakken su kapağını açma.','#ff4b3e','<path d="M10 4v9.200a3 3 0 1 0 3 0V4zM13 6h3M13 9h3"/><path d="M3 19c1.500-1.200 2.500 1.200 4 0M16.500 19c1.500-1.200 2.500 1.200 4 0"/>'],
 ['motorl','Motor arıza lambası','Sarı yanıyorsa motorda arıza var demektir. En kısa sürede servise git.','#ffb52e','<path d="M7 9V7h3V5h5v2h-2v2h3l2 2v2h1.500v-2H21v7h-1.500v-2H18v2h-7l-2.500-2.500H6.500v2H5v-6h1.500V13H7z"/>'],
 ['abs','ABS lambası','Sürerken yanarsa kilitlenmeyi önleyen fren çalışmıyordur. Normal fren tutar, dikkatli git.','#ffb52e','<circle cx="12" cy="12" r="7"/><path d="M4.500 5.500a10 10 0 0 0 0 13M19.500 5.500a10 10 0 0 1 0 13"/><text x="12" y="14.300" font-size="6.200" font-weight="800" text-anchor="middle" fill="currentColor" stroke="none" font-family="Barlow,Arial">ABS</text>'],
 ['uzun','Uzun far göstergesi','Mavi yanar. Karşıdan araç gelince ve önünde araç varken kısa fara geç.','#4aa3ff','<path d="M13 5.500c5 0 8 3 8 6.500s-3 6.500-8 6.500c-1.500-3-1.500-10 0-13zM2.500 7H10M2.500 10.300H9.500M2.500 13.700H9.500M2.500 17H10"/>'],
 ['sinyal','Sinyal göstergesi','Sinyal verince yeşil yanıp söner. Çok hızlı yanıp sönüyorsa bir ampul yanmıştır.','#3ddc84','<path d="M3 12l8-7v4.500h10v5H11V19z"/>'],
 ['yakit','Yakıt lambası','Yakıt azaldı. En yakın istasyona uğra.','#ffb52e','<path d="M5 20V5.500A1.500 1.500 0 0 1 6.500 4h6A1.500 1.500 0 0 1 14 5.500V20M3.500 20h12M7 7h5v4H7zM14 11h2v5.500a1.500 1.500 0 0 0 3 0V9.500L16.500 7"/>']];
let IC=null;
function icYukle(){if(IC)return IC;IC=binAc('models/ic.bin').then(p=>{p.mat={};BI.P=p;return p}).catch(e=>{IC=null;throw e});return IC}
/* gövdeden ayrılan kaput ve bagaj kapağını menteşeye bağla */
function kapakBagla(g,root){let k=null,b=null;const bod=[];root.traverse(m=>{if(!m.isMesh)return;if(/^Kaput/.test(m.name))k=m;else if(/^BagajK/.test(m.name))b=m;if(m.material===g.paintM)bod.push(m)});if(!k||!b)return;g.updateMatrixWorld(true);
 const piv=(x,y,z)=>{const p=new THREE.Group();p.position.set(x,y,z);g.add(p);return p};g.kap=piv(0,1.0,-1.03);g.bag=piv(0,1.405,1.52);g.updateMatrixWorld(true);g.kap.attach(k);g.bag.attach(b);for(const o of g.children.slice())if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.position.z>1.4&&o.position.y>.66&&o.position.y<1.4&&Math.abs(o.position.x)<.3)g.bag.attach(o);
 // iç yüzler: yalnız kaput veya bagaj açıkken görünür
 const ic=new THREE.MeshStandardMaterial({color:new THREE.Color('#2b2e33').convertSRGBToLinear(),roughness:.85,side:THREE.BackSide});g.icY=bod.map(m=>{const q=new THREE.Mesh(m.geometry,ic);q.visible=false;m.add(q);return q});if(g.hood)g.hood.visible=false;if(g.trunk)g.trunk.visible=false;if(g.engine)g.engine.visible=false;if(g.trunkin)g.trunkin.visible=false;g.hood=g.trunk=null}
const icTex=(f)=>{const t=_tl.load('models/arac/'+f+'.webp');t.flipY=false;t.encoding=THREE.sRGBEncoding;t.anisotropy=6;return t};
function yuvarKutu(w,h,d,r,m){const s=new THREE.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,PI/2);s.absarc(-x,y,r,PI/2,PI);s.absarc(-x,-y,r,PI,PI*1.5);s.absarc(x,-y,r,PI*1.5,TAU);const b=Math.min(r*.6,d*.3,.02),g=new THREE.ExtrudeGeometry(s,{depth:d-b*2,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:6});g.translate(0,0,-d/2+b);const q=new THREE.Mesh(g,m);q.castShadow=false;return q}
function etiket(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
const torna=(L,m,n)=>new THREE.Mesh(new THREE.LatheGeometry(L.map(p=>new THREE.Vector2(p[0],p[1])),n||40),m);
function biKur(g){if(g.bi||!BI.P||!g.kap)return;const P=BI.P,G=g.bi=new THREE.Group(),MO=new THREE.Group(),BA=new THREE.Group();G.add(MO,BA);g.add(G);g.biM=MO;g.biB=BA;const ln=c=>new THREE.Color(c).convertSRGBToLinear(),S=(c,o)=>{const q=Object.assign({roughness:.6,metalness:0},o||{});q.color=ln(c);if(q.emissive)q.emissive=ln(q.emissive);return new THREE.MeshStandardMaterial(q)};const ek=(p,ge,m,x,y,z)=>{const q=new THREE.Mesh(ge,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
 const boya=new THREE.MeshStandardMaterial({color:(g.paintM?g.paintM.color:ln(SET.color)).clone().multiplyScalar(.82),roughness:.45,metalness:.1,side:THREE.DoubleSide}),koyu=S('#1b1d20',{roughness:.95,side:THREE.DoubleSide});
 // ---- motor bölümü
 ek(MO,binGeo(P,'yuvaK'),boya);ek(MO,binGeo(P,'yuvaT'),koyu);
 const E=new THREE.Group();E.position.set(0,.165,-1.32);E.scale.set(.84,.95,.94);MO.add(E);
 for(const q of ['motorP','motorM']){const c=binGeo(P,q).attributes.color;if(!c.ln){c.ln=1;for(let i=0;i<c.array.length;i++)c.array[i]=Math.pow(c.array[i],1.9)}}
 ek(E,binGeo(P,'motorP'),S('#ffffff',{vertexColors:true,roughness:.62}));ek(E,binGeo(P,'motorM'),S('#ffffff',{vertexColors:true,roughness:.42,metalness:.55}));ek(E,binGeo(P,'motorE'),S('#ffffff',{map:icTex('ic_motor'),roughness:.55}));
 for(const s of [-1,1]){const t=torna([[.15,-.12],[.145,.26],[.125,.33],[.1,.36],[.1,.375]],boya);t.position.set(s*.6,.42,-1.12);MO.add(t);const k=torna([[0,.05],[.05,.05],[.062,.04],[.066,0]],S('#17191b',{roughness:.7}));k.position.set(s*.6,.795,-1.12);MO.add(k);for(let i=0;i<3;i++){const a=i/3*TAU+.4,b=ek(MO,new THREE.CylinderGeometry(.009,.009,.02,6),S('#b9bec4',{metalness:.8,roughness:.35}),s*.6+Math.cos(a)*.083,.805,-1.12+Math.sin(a)*.083)}}
 const sari=S('#f2c200',{roughness:.45}),beyaz=new THREE.MeshPhysicalMaterial({color:ln('#eef0ea'),roughness:.42,transparent:true,opacity:.82,clearcoat:.3}),siyah=S('#121315',{roughness:.55});
 const kapak=(r,h,m,dis)=>{const s=new THREE.Shape();const n=dis||12;for(let i=0;i<=n*4;i++){const a=i/(n*4)*TAU,q=r*(1+.045*Math.sign(Math.sin(a*n))*Math.min(1,Math.abs(Math.sin(a*n))*3));i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(q,0)}const g=new THREE.ExtrudeGeometry(s,{depth:h-.008,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2});g.rotateX(-PI/2);g.translate(0,.004,0);return new THREE.Mesh(g,m)};
 const ust=(r,y,tx)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-PI/2;m.position.y=y;return m};
 const isim=(ciz)=>etiket(256,256,(q,w,h)=>{q.translate(w/2,h/2);q.strokeStyle='#111';q.fillStyle='#111';q.lineWidth=13;q.lineCap=q.lineJoin='round';ciz(q)});
 // yağ kapağı
 {const o=new THREE.Group();o.position.set(.1,.752,-1.5);const b=torna([[.05,-.03],[.05,.004],[.042,.008]],siyah);o.add(b);const k=kapak(.043,.026,sari,9);k.position.y=.006;o.add(k);o.add(ust(.036,.0345,isim(q=>{q.beginPath();q.moveTo(-78,-6);q.lineTo(-40,10);q.lineTo(-40,48);q.lineTo(44,48);q.lineTo(92,-14);q.lineTo(74,-22);q.lineTo(38,10);q.lineTo(6,10);q.lineTo(6,-14);q.lineTo(-34,-14);q.lineTo(-34,10);q.stroke();q.beginPath();q.moveTo(-14,-14);q.lineTo(-14,-34);q.moveTo(-36,-36);q.lineTo(8,-36);q.stroke();q.beginPath();q.arc(98,30,9,0,TAU);q.fill()})));MO.add(o)}
 // yağ çubuğu
 {const o=new THREE.Group();o.position.set(-.235,.7,-1.73);const t=ek(o,new THREE.CylinderGeometry(.007,.007,.16,12),S('#a9afb5',{metalness:.7,roughness:.35}),0,-.06,0);const h=new THREE.Mesh(new THREE.TorusGeometry(.021,.0065,12,30),sari);h.position.y=.052;o.add(h);ek(o,new THREE.CylinderGeometry(.011,.009,.034,14),sari,0,.016,0);o.rotation.set(-.12,.5,.1);MO.add(o)}
 // soğutma suyu deposu
 {const o=new THREE.Group();o.position.set(.6,.66,-1.37);const d=yuvarKutu(.17,.2,.19,.035,beyaz);o.add(d);const su=yuvarKutu(.155,.105,.175,.028,S('#e85aa0',{roughness:.3,transparent:true,opacity:.75}));su.position.y=-.042;o.add(su);const b=torna([[.045,.095],[.045,.12]],beyaz);o.add(b);const k=kapak(.05,.032,siyah,10);k.position.y=.116;o.add(k);
  o.add(ust(.042,.153,etiket(256,256,(q,w,h)=>{q.translate(w/2,h/2);q.fillStyle='#ffd21a';q.beginPath();q.moveTo(0,-88);q.lineTo(92,70);q.lineTo(-92,70);q.closePath();q.fill();q.fillStyle='#111';q.font='900 110px Arial';q.textAlign='center';q.fillText('!',0,54)})));
  const l=new THREE.Mesh(new THREE.PlaneGeometry(.09,.09),new THREE.MeshStandardMaterial({map:etiket(256,256,(q)=>{q.fillStyle='#22262b';q.font='800 46px Arial';q.fillText('MAX',20,70);q.fillText('MIN',20,214);q.fillRect(130,52,110,9);q.fillRect(130,196,110,9)}),transparent:true}));l.position.set(-.012,.0,-.0965);l.rotation.y=PI;o.add(l);MO.add(o)}
 // cam suyu
 {const o=new THREE.Group();o.position.set(.545,.6,-1.72);const t=torna([[.03,-.12],[.03,.07],[.036,.09],[.036,.115]],beyaz);o.add(t);const mavi=S('#1f78e0',{roughness:.4});const k=torna([[0,.03],[.03,.03],[.046,.024],[.05,.012],[.049,0],[.03,-.004]],mavi);k.position.y=.12;o.add(k);const dl=yuvarKutu(.03,.02,.014,.005,mavi);dl.position.set(0,.138,-.054);o.add(dl);
  o.add(ust(.04,.1515,etiket(256,256,(q,w,h)=>{q.translate(w/2,h/2+14);q.strokeStyle='#fff';q.lineWidth=13;q.lineCap='round';q.beginPath();q.moveTo(-70,46);q.quadraticCurveTo(0,20,70,46);q.lineTo(92,-22);q.quadraticCurveTo(0,-64,-92,-22);q.closePath();q.stroke();q.setLineDash([4,22]);for(const s of [-1,1]){q.beginPath();q.moveTo(0,10);q.quadraticCurveTo(s*14,-70,s*56,-84);q.stroke()}})));o.rotation.x=-.12;MO.add(o)}
 // fren hidroliği
 {const o=new THREE.Group();o.position.set(-.42,.775,-1.13);o.add(yuvarKutu(.13,.085,.1,.022,beyaz));const s=yuvarKutu(.118,.05,.09,.016,S('#e2c65a',{transparent:true,opacity:.7,roughness:.3}));s.position.y=-.014;o.add(s);const b=torna([[.034,.04],[.034,.06]],beyaz);o.add(b);const k=kapak(.04,.028,sari,14);k.position.y=.056;o.add(k);o.add(ust(.033,.0885,isim(q=>{q.beginPath();q.arc(0,0,52,0,TAU);q.stroke();for(const s of [-1,1]){q.beginPath();q.arc(0,0,84,s>0?-.75:PI-.75,s>0?.75:PI+.75);q.stroke()}q.font='900 74px Arial';q.textAlign='center';q.fillText('!',0,27)})));const sr=torna([[0,0],[.1,0],[.115,-.02],[.115,-.05]],S('#1a1c1f',{roughness:.5}));sr.rotation.x=PI/2;sr.position.set(0,-.06,.05);o.add(sr);MO.add(o)}
 // hava filtresi kutusu ve emiş hortumu
 {const o=new THREE.Group();o.position.set(.37,.735,-1.62);const m1=S('#1d2023',{roughness:.7}),m2=S('#2a2e33',{roughness:.6});const a=yuvarKutu(.2,.075,.25,.022,m1);a.position.y=-.035;o.add(a);const b=yuvarKutu(.205,.06,.255,.022,m2);b.position.y=.037;o.add(b);for(let i=0;i<5;i++)ek(o,new THREE.BoxGeometry(.014,.008,.19),m1,-.06+i*.03,.069,0);for(const x of [-.06,.06])for(const z of [-.129,.129])ek(o,new THREE.BoxGeometry(.022,.05,.008),S('#b4bac1',{metalness:.8,roughness:.3}),x,.004,z);
  const c=new THREE.CatmullRomCurve3([new THREE.Vector3(-.03,.03,.12),new THREE.Vector3(-.05,.045,.2),new THREE.Vector3(-.13,.03,.27),new THREE.Vector3(-.2,-.01,.29)]);const h=new THREE.Mesh(new THREE.TubeGeometry(c,30,.034,16),S('#141618',{roughness:.6}));o.add(h);for(let i=0;i<9;i++){const t=.25+i*.06,q=new THREE.Mesh(new THREE.TorusGeometry(.0355,.0045,8,20),S('#0e0f11',{roughness:.7}));q.position.copy(c.getPoint(t));q.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),c.getTangent(t));o.add(q)}MO.add(o)}
 // kaput destek çubuğu
 {const a=new THREE.Vector3(-.62,.745,-1.86),b=new THREE.Vector3(-.5,1.56,-1.5),c=new THREE.Mesh(new THREE.CylinderGeometry(.0065,.0065,a.distanceTo(b),10),S('#c9ced3',{metalness:.6,roughness:.4}));c.position.copy(a).lerp(b,.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());g.destek=c;MO.add(c)}
 // ---- bagaj
 ek(BA,binGeo(P,'bagK'),boya);ek(BA,binGeo(P,'bagT'),S('#2b2e32',{roughness:1,side:THREE.DoubleSide}));
 const T0=.676,kum=S('#33373c',{roughness:.95}),dk=S('#1c1e21',{roughness:.9});
 {const hal=ek(BA,new THREE.PlaneGeometry(1.1,.9),new THREE.MeshStandardMaterial({map:etiket(256,256,(q,w,h)=>{q.fillStyle='#26292d';q.fillRect(0,0,w,h);for(let i=0;i<9000;i++){q.fillStyle='rgba('+(Math.random()<.5?'255,255,255':'0,0,0')+',.06)';q.fillRect(Math.random()*w,Math.random()*h,1.500,1.500)}}),roughness:1}),0,T0+.001,1.48);hal.rotation.x=-PI/2;
  for(const [x,w] of [[-.31,.55],[.28,.62]]){const s=yuvarKutu(w,.5,.12,.05,kum);s.position.set(x,T0+.24,1.03);s.rotation.x=.16;BA.add(s)}for(const x of [-.36,.0,.36]){const h=yuvarKutu(.22,.15,.09,.045,dk);h.position.set(x,T0+.59,1.09);BA.add(h);for(const q of [-.05,.05])ek(BA,new THREE.CylinderGeometry(.006,.006,.12,8),S('#9aa0a6',{metalness:.8,roughness:.3}),x+q,T0+.48,1.08)}}
 // stepne: aracın kendi tekerleği
 {let w=null;g.traverse(m=>{if(!w&&m.isMesh&&/Wheel_RL/.test(m.name))w=m});if(w){const q=new THREE.Mesh(w.geometry,w.material);const bx=new THREE.Box3().setFromBufferAttribute(w.geometry.attributes.position),c=bx.getCenter(new THREE.Vector3());q.position.copy(c).negate();const o=new THREE.Group();o.add(q);o.scale.set(.82,.98,.98);o.rotation.y=PI/2;const o2=new THREE.Group();o2.add(o);o2.position.set(-.27,T0+.305,1.25);o2.rotation.x=-.2;BA.add(o2)}}
 {const o=ek(BA,binGeo(P,'tup'),S('#ffffff',{map:icTex('ic_tup'),roughness:.4}),.43,T0,1.36);o.rotation.y=-.5;const k=new THREE.Mesh(new THREE.TorusGeometry(.055,.006,8,30),dk);k.rotation.x=PI/2;k.position.set(.43,T0+.17,1.362);BA.add(k)}
 // ilk yardım çantası
 {const y=S('#0f8a4d',{roughness:.7}),o=new THREE.Group();o.position.set(.23,T0+.085,1.27);o.add(yuvarKutu(.25,.17,.11,.03,y));const f=ek(o,new THREE.BoxGeometry(.252,.006,.112),S('#0a5c33'),0,.03,0);const h=new THREE.Mesh(new THREE.TorusGeometry(.035,.006,8,20,PI),dk);h.position.y=.085;o.add(h);const b=ek(o,new THREE.PlaneGeometry(.12,.12),new THREE.MeshStandardMaterial({map:etiket(256,256,(q)=>{q.fillStyle='#fff';q.fillRect(98,34,60,188);q.fillRect(34,98,188,60)}),transparent:true,roughness:.6}),-.02,-.012,.0562);const t=ek(o,new THREE.PlaneGeometry(.1,.026),new THREE.MeshStandardMaterial({map:etiket(256,64,(q)=>{q.fillStyle='#fff';q.font='800 44px Arial';q.fillText('İLK YARDIM',6,48)}),transparent:true}),.055,.057,.0562);o.rotation.y=-.14;BA.add(o)}
 // reflektör: açık üçgen ve kutusu
 {const o=new THREE.Group();o.position.set(.12,T0+.008,1.52);const s=new THREE.Shape(),R0=.125,q=(r,p,f)=>{for(let i=0;i<=3;i++){const a=PI/2+i*TAU/3,x=Math.cos(a)*r,y=Math.sin(a)*r;i?p.lineTo(x,y):p.moveTo(x,y)}};q(R0,s);const h=new THREE.Path();q(R0*.56,h);s.holes.push(h);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.008,bevelEnabled:true,bevelSize:.003,bevelThickness:.003}),S('#e8241c',{roughness:.3,emissive:'#5a0a06'}));m.position.y=.07;o.add(m);const s2=new THREE.Shape();q(R0*.66,s2);const h2=new THREE.Path();q(R0*.5,h2);s2.holes.push(h2);const m2=new THREE.Mesh(new THREE.ShapeGeometry(s2),S('#ff7a1a',{roughness:.4,side:THREE.DoubleSide,emissive:'#5a2404'}));m2.position.set(0,.07,.0125);o.add(m2);for(const x of [-.06,.06]){const b=ek(o,new THREE.BoxGeometry(.012,.006,.11),dk,x,.004,.004);b.rotation.y=x*4}o.rotation.set(-.06,-.1,0);BA.add(o)}
 {const o=ek(BA,binGeo(P,'krk'),S('#ffffff',{map:icTex('ic_krk'),roughness:.5,metalness:.3}),-.3,T0+.002,1.6);o.rotation.y=PI/2+.12}
 {const o=ek(BA,binGeo(P,'bij'),S('#9aa1a8',{roughness:.35,metalness:.75}),-.02,T0+.016,1.68);o.rotation.y=.35;o.scale.setScalar(.88)}
 {const o=new THREE.Group();o.position.set(.33,T0+.02,1.63);const hm=new THREE.MeshStandardMaterial({map:etiket(64,64,(q)=>{q.fillStyle='#f07a12';q.fillRect(0,0,64,64);q.strokeStyle='#b34f05';q.lineWidth=9;for(let i=-64;i<128;i+=22){q.beginPath();q.moveTo(i,0);q.lineTo(i+40,64);q.stroke()}}),roughness:.85});hm.map.wrapS=hm.map.wrapT=THREE.RepeatWrapping;hm.map.repeat.set(26,1);for(let i=0;i<5;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.082-(i%2)*.013,.0115,10,48),hm);t.rotation.x=PI/2+(i%3-1)*.05;t.rotation.z=i;t.position.set((i%2)*.006,i*.0135,(i%3)*.004);o.add(t)}const kn=new THREE.Mesh(new THREE.TorusGeometry(.02,.006,8,20,PI*1.6),S('#c2c8ce',{metalness:.85,roughness:.3}));kn.position.set(.09,.05,.05);kn.rotation.x=.5;o.add(kn);BA.add(o)}
 G.visible=false}
function biGor(g,m,b){if(!g.bi)return;const a=m>.02||b>.02;g.bi.visible=a;g.biM.visible=m>.02;g.biB.visible=b>.02;for(const q of g.icY)q.visible=a;g.kap.rotation.x=1.02*m;g.bag.rotation.x=-1.22*b;if(g.destek)g.destek.visible=m>.97;g.traverse(o=>{if(o.isMesh&&o.material&&o.material.name==='Liner')o.visible=!a})}
/* ---- akış ---- */
const biL=()=>BI.b===0?BIP.filter(p=>p[1]==='motor'):BI.b===1?BIP.filter(p=>p[1]==='bagaj'):BIG;
async function biAc(mod){BI.mod=mod;$('hvY').textContent='Araç hazırlanıyor…';$('hvY').classList.add('on');try{await icYukle()}catch(e){$('hvY').classList.remove('on');if(mod==='soru')return eskiQuiz();state.full=null;openBrief('aracbilgi');return}
 if(BI.eski===undefined)BI.eski=SET.body;SET.body='hb';loadX('hb');for(let i=0;i<120&&!(XREAL.hb&&XREAL.hb!=='loading');i++)await new Promise(r=>setTimeout(r,100));if(!carObj.car.kap)rebuildCar();if(!carObj.car.kap){$('hvY').classList.remove('on');SET.body=BI.eski;delete BI.eski;rebuildCar();if(mod==='soru')return eskiQuiz();openBrief('aracbilgi');return}
 if(mod==='ogren'){state.full=null;state.lvl=LVM.aracbilgi;state.veh='car';setShift('aracbilgi');const s=state.lvl.start;V=makeV(s[0],s[1],s[2]);physics(0);vehVis('car');syncVeh(0);state.run=false}
 state.mode='quiz';BI.g=carObj.car;biKur(BI.g);BI.on=true;BI.m=BI.bg=0;BI.b=0;BI.i=-1;BI.snap=true;BI.sor=null;show('bil');document.body.classList.toggle('bisor',mod==='soru');
 isit(()=>{$('hvY').classList.remove('on');$('hvY').textContent='Şehir hazırlanıyor…'});if(mod==='soru')biSoruKur();else biBolum(0)}
function biKapat(){if(!BI.on)return;BI.on=false;if(BI.g)biGor(BI.g,0,0);voStop();document.body.classList.remove('bisor');if(cam.view&&cam.view.enabled)cam.clearViewOffset();cam.near=.25;cam.updateProjectionMatrix();if(BI.eski!==undefined&&BI.eski!==SET.body){SET.body=BI.eski;rebuildCar()}delete BI.eski;camInit=false}
function biBolum(b){BI.b=b;BI.i=-1;$('biB').innerHTML=BIB.map((q,i)=>`<button data-b="${i}" class="${i===b?'on':''}"><i>${i+1}</i>${q[1]}</button>`).join('');$('biG').classList.toggle('on',b===2);if(b===2)biGosCiz();biNokta();biKart();if(BI.mod==='ogren')speak(b===0?'Motor bölümü. Parçalara dokun.':b===1?'Bagaj. Malzemelere dokun.':'Göstergeler. Işıklara dokun.')}
function biNokta(){$('biN').innerHTML=BI.b===2?'':biL().map((p,i)=>`<button data-i="${i}" aria-label="${BI.mod==='soru'?'Parça '+(i+1):p[4]}"><i></i></button>`).join('')}
function biGosCiz(){const k=(cx,l,mx,u)=>{let s='';for(let i=0;i<=10;i++){const a=(-220+i*26)*PI/180,x=Math.cos(a),y=Math.sin(a);s+=`<path d="M${cx+x*74} ${108+y*74}L${cx+x*(i%2?68:64)} ${108+y*(i%2?68:64)}" stroke="${i>8&&u?'#ff5a4a':'#dfe7f0'}" stroke-width="${i%2?1.5:2.6}"/>`;if(!(i%2))s+=`<text x="${cx+x*52}" y="${112+y*52}" fill="#c9d4e0" font-size="11" font-weight="600" text-anchor="middle">${Math.round(mx*i/10)}</text>`}return `<circle cx="${cx}" cy="108" r="86" fill="#0a0e14" stroke="#2c3948" stroke-width="3"/>${s}<path d="M${cx} 108L${cx-46} ${147}" stroke="#ff4b3e" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="108" r="9" fill="#1b232e"/><text x="${cx}" y="150" fill="#8796a7" font-size="11" text-anchor="middle">${l}</text>`};
 $('biG').innerHTML=`<div class="bgp"><svg viewBox="0 0 520 216" class="bgk"><rect x="4" y="6" width="512" height="204" rx="46" fill="#05080c" stroke="#26313e" stroke-width="3"/>${k(104,'x1000 d/dk',7,1)}${k(416,'km/sa',200,0)}<rect x="206" y="62" width="108" height="92" rx="10" fill="#0c131c" stroke="#23405f" stroke-width="2"/><text x="260" y="112" fill="#fff" font-size="38" font-weight="700" text-anchor="middle">0</text><text x="260" y="132" fill="#8fb4d8" font-size="12" text-anchor="middle">km/sa</text></svg><div class="bgi">${BIG.map((q,i)=>`<button data-i="${i}" style="color:${q[3]}" aria-label="${BI.mod==='soru'?'Işık '+(i+1):q[1]}"><svg viewBox="0 0 24 24">${q[4]}</svg></button>`).join('')}</div></div>`}
function biKart(){const L=biL(),p=BI.i>=0?L[BI.i]:null,k=$('biK');if(BI.mod==='soru')return;
 k.innerHTML=p?`<small>${BI.i+1} / ${L.length}</small><h3>${BI.b===2?p[1]:p[4]}</h3><p>${BI.b===2?p[2]:p[5]}</p><div class="bik"><button data-k="on">Önceki</button><button data-k="so" class="y">${BI.i<L.length-1?'Sonraki':BI.b<2?BIB[BI.b+1][1]+' bölümüne geç':'Soruları çöz'}</button></div>`:`<h3>${BIB[BI.b][1]}</h3><p>${BI.b===2?'Işıklara dokun, ne anlama geldiğini öğren.':'Sarı noktalara dokun, parçayı yakından gör.'}</p><div class="bik"><button data-k="so" class="y">Sırayla göster</button><button data-k="sor">Soruları çöz</button></div>`;
 [...$('biN').children].forEach((b,i)=>b.classList.toggle('on',i===BI.i));const e=$('biE');biEt(p&&BI.b<2?p[4]:'');e.classList.toggle('on',!!p&&BI.b<2);if(BI.b===2)[...$('biG').querySelectorAll('.bgi button')].forEach((b,i)=>b.classList.toggle('on',i===BI.i))}
const biEt=t=>{$('biE').innerHTML=t?'<span>'+t+'</span>':''};
function biSec(i){const L=biL();BI.i=i;if(BI.mod==='ogren'){biKart();const p=L[i];SFX2.tap();speak((BI.b===2?p[1]:p[4])+'. '+(BI.b===2?p[2]:p[5]))}}
/* ---- soru ---- */
function biSoruKur(){const kar=a=>{for(let i=a.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};const m=kar(BIP.filter(p=>p[1]==='motor')),b=kar(BIP.filter(p=>p[1]==='bagaj')),g=kar(BIG.slice());const l=[[0,m[0]],[0,m[1]],[1,b[0]],[1,b[1]],[2,g[0]]];BI.sor={l,i:0,bit:false};biSoru()}
function biSoru(){const q=BI.sor.l[BI.sor.i];BI.sor.bit=false;BI.i=-1;if(BI.sor.i===0||BI.b!==q[0]||q[0]===2)biBolum(q[0]);$('biE').classList.remove('on');[...$('biN').children].forEach(b=>b.className='');const t=q[0]===2?q[1][1].replace(/ (lambası|göstergesi)$/,' ışığı')+' hangisi?':q[1][6];
 $('biK').innerHTML=`<small>Soru ${BI.sor.i+1} / 5 · ${BIB[q[0]][1]}</small><h3>${t}</h3><p>${q[0]===2?'Doğru ışığa dokun.':'Doğru parçaya dokun.'}</p>`;speak(t)}
function biCevap(i){const S=BI.sor;if(!S||S.bit)return;S.bit=true;const q=S.l[S.i],L=biL(),d=L.indexOf(q[1]),ok=i===d;BI.i=d;const B=BI.b===2?[...$('biG').querySelectorAll('.bgi button')]:[...$('biN').children];B[d].className='dog';if(!ok)B[i].className='yan';if(ok)SFX.ok();if(BI.b<2){const e=$('biE');biEt(q[1][4]);e.classList.add('on')}
 $('biK').innerHTML=`<small>Soru ${S.i+1} / 5</small><h3 style="color:${ok?'#4ade80':'#ff7b72'}">${ok?'Doğru cevap':'Yanlış'}</h3><p>${ok?'':'Doğrusu: <b>'+(BI.b===2?q[1][1]:q[1][4])+'</b>. '}${BI.b===2?q[1][2]:q[1][5]}</p><div class="bik"><button data-k="dev" class="y">${S.i<4?'Sonraki soru':'Sonucu gör'}</button></div>`;speak(ok?'Doğru.':(BI.b===2?q[1][1]+'. '+q[1][2]:q[1][4]+'. '+q[1][5]));if(!ok)err('b','bilgi',false)}
function biDevam(){const S=BI.sor;if(!state.run)return;if(S.i>=4){biKapat();state.mode='play';finish(true)}else{S.i++;biSoru()}}
function biMenu(){const s=BI.mod==='soru';biKapat();toMenu()}
$('bil').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;auInit();if(b.id==='biX')return biMenu();if(d.b!==undefined){if(BI.mod==='ogren')biBolum(+d.b);return}if(d.i!==undefined){if(BI.mod==='soru')biCevap(+d.i);else biSec(+d.i);return}
 if(d.k==='on'){if(BI.i>0)biSec(BI.i-1);else{BI.i=-1;biKart()}}else if(d.k==='so'){const L=biL();if(BI.i<L.length-1)biSec(BI.i+1);else if(BI.b<2)biBolum(BI.b+1);else biTest()}else if(d.k==='sor')biTest();else if(d.k==='dev')biDevam()});
function biTest(){biKapat();state.full=null;state.play='egitim';openBrief('aracbilgi');startLevel()}
let _bv=null;function biCam(dt){const g=BI.g;if(!g)return;_bv=_bv||{p:new THREE.Vector3(),l:new THREE.Vector3(),w:new THREE.Vector3()};const P=BI.b<2&&BI.i>=0?biL()[BI.i]:null,k=BI.snap?1:1-Math.exp(-dt*3.4);BI.m=lerp(BI.m,BI.b===0?1:0,BI.snap?1:1-Math.exp(-dt*4.5));BI.bg=lerp(BI.bg,BI.b===1?1:0,BI.snap?1:1-Math.exp(-dt*4.5));if(BI.m>.992)BI.m=1;if(BI.bg>.992)BI.bg=1;biGor(g,BI.m,BI.bg);
 const dik=innerWidth<innerHeight,uz=dik?1.5:1;let a,l;if(P){a=[P[2][0]+P[3][0]*uz,P[2][1]+P[3][1]*uz,P[2][2]+P[3][2]*uz];l=P[2]}else if(BI.b===0){const t=performance.now()/4000;a=[Math.sin(t)*.12,1.82+(dik?.55:0),-2.62-(dik?.75:0)];l=[0,.72,-1.46]}else if(BI.b===1){const t=performance.now()/4000;a=[Math.sin(t)*.1,1.36+(dik?.3:0),3.02+(dik?.95:0)];l=[0,.86,1.4]}else{a=[-1.9,1.5,-3.6];l=[0,.8,-.6]}
 g.updateMatrixWorld();const pw=g.localToWorld(new THREE.Vector3(a[0],a[1],a[2])),lw=g.localToWorld(new THREE.Vector3(l[0],l[1],l[2]));if(BI.snap){_bv.p.copy(pw);_bv.l.copy(lw);BI.snap=false}else{_bv.p.lerp(pw,k);_bv.l.lerp(lw,k)}
 if(cam.near!==.04){cam.near=.04}cam.position.copy(_bv.p);cam.lookAt(_bv.l);const W=innerWidth,H=innerHeight;if(dik)cam.setViewOffset(W,H,0,H*.13,W,H);else cam.setViewOffset(W,H,Math.min(300,W*.36)*.42,0,W,H);
 // noktaları ekrana yerleştir
 if(BI.b<2){cam.updateMatrixWorld();const L=biL(),B=$('biN').children,ac=(BI.b===0?BI.m:BI.bg)>.8;for(let i=0;i<B.length;i++){const w=_bv.w.set(L[i][2][0],L[i][2][1],L[i][2][2]);g.localToWorld(w);w.project(cam);const v=w.z<1&&Math.abs(w.x)<1.05&&Math.abs(w.y)<1.05&&ac&&(BI.i<0||i===BI.i||BI.sor&&BI.sor.bit&&B[i].className);B[i].style.display=v?'':'none';if(v)B[i].style.transform=`translate(${(w.x*.5+.5)*W}px,${(-w.y*.5+.5)*H}px)`;if(i===BI.i){const e=$('biE');e.style.transform=`translate(${(w.x*.5+.5)*W}px,${(-w.y*.5+.5)*H}px)`}}}}

window.PU={BI,biAc,biBolum,biSec,biCevap,hazAc,hazKayit,hazOzet,tekrarAc,KF,HAVA,havaKur,havaSil,sertAc,R,PK,BAYS,demoAc,serbestBas,sahaBas,get SAHA(){return SAHA},SEH,shAc,shAra,yansit,yerBul,asfaltta,trafikSim,ciz(){if(SKYM)SKYM.position.copy(cam.position);if(COMP)COMP.render();else R.render(scene,cam)},get FPASS(){return FPASS},ilkBas,nasilAc,get DEMO(){return DEMO},TRF,ROTA,SER,carObj,poz,THREE_:THREE,get shift(){return [SX,SZ]},EXPL,ig:openIG,ORB,get stopm(){return STOPM.map(m=>[m.visible,m.userData.lvl,m.userData.st])},get buf(){return Object.keys(BUF)},get idle(){return !!AU.idle},scene,rinfo(){return R.info.render},qc(){quizCam(.1);return [cam.position.toArray(),camT.toArray()]},cam,get car(){return carObj.car},sim(sec){const dt=1/60;for(let i=0;i<sec*60&&state.run;i++){kbSteer(dt);state.t+=dt;levelTick(dt)}return {x:V.x,z:V.z,a:V.a*180/PI,v:V.v,si:state.lvl.si,r:E.r.map(e=>e.key),y:E.y.map(e=>e.key),b:E.b.map(e=>e.key),run:state.run,mode:state.mode}},state,IN,get V(){return V},get E(){return E},LV,LVM,openBrief,startLevel,setGear,setHb,setSig,setHz,mirror,finish,toMenu};
const PUICON=new Image();const PUIC_P=new Promise(r=>{PUICON.onload=PUICON.onerror=r});PUICON.src='pu-icon.png';
{const fl=document.fonts?Promise.all([PUIC_P,'400 15px Barlow','600 15px Barlow','700 15px Barlow','700 40px "Barlow Condensed"','800 40px "Barlow Condensed"'].map(f=>document.fonts.load(f).catch(()=>0))):Promise.resolve();Promise.race([fl,new Promise(r=>setTimeout(r,500))]).then(()=>setTimeout(boot,30))}
document.addEventListener('contextmenu',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.id!=='srR')e.preventDefault()});document.addEventListener('dragstart',e=>e.preventDefault());document.addEventListener('selectstart',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault()});
/* basılı tutunca çıkan büyüteç, çift dokunma ve iki parmak yakınlaştırması kapalı */
(()=>{const T=new Map();let son=0,sx=0,sy=0;
 const kayar=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement||(n.getRootNode&&n.getRootNode().host)){if(n.nodeType!==1)continue;const c=getComputedStyle(n);if(/auto|scroll/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+2||/auto|scroll/.test(c.overflowX)&&n.scrollWidth>n.clientWidth+2)return true}return false};
 document.addEventListener('touchstart',e=>{const el=e.composedPath()[0],t=e.changedTouches[0];if(!el||el.nodeType!==1||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.id==='srR')return;
  const now=performance.now(),cift=now-son<450&&Math.hypot(t.clientX-sx,t.clientY-sy)<40;son=now;sx=t.clientX;sy=t.clientY;
  if(!e.cancelable||(kayar(el)&&!cift))return;e.preventDefault();T.set(t.identifier,[el,t.clientX,t.clientY])},{passive:false,capture:true});
 document.addEventListener('touchend',e=>{for(const t of e.changedTouches){const q=T.get(t.identifier);if(!q)continue;T.delete(t.identifier);if(Math.hypot(t.clientX-q[1],t.clientY-q[2])>16)continue;const b=q[0].closest('button');if(b&&(b.disabled||b.dataset.pd))continue;
  if(q[0].isConnected)q[0].dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,composed:true,clientX:t.clientX,clientY:t.clientY,view:window}))}},{passive:false,capture:true});
 document.addEventListener('touchcancel',e=>{for(const t of e.changedTouches)T.delete(t.identifier)},true);
 for(const g of ['gesturestart','gesturechange','dblclick'])document.addEventListener(g,e=>e.preventDefault(),{passive:false})})();
// çoklu dokunuş: gaz/fren basılıyken de sinyal, ayna, kemer, el freni, korna, dörtlü çalışsın
$('farB').onclick=()=>{if(!HAVA.on)return;HAVA.far=(HAVA.far+1)%3;farYaz();try{SFX2.belt()}catch(e){}};
for(const id of ['farB','sgL','sgR','hzd','hbB','mrB','hornB','beltB']){const el=$(id);if(!el||!el.onclick)continue;const h=el.onclick;el.onclick=null;el.dataset.pd=1;let t=0;el.style.touchAction='none';
 el.addEventListener('pointerdown',e=>{e.preventDefault();t=performance.now();h.call(el,e)});el.addEventListener('click',e=>{if(performance.now()-t>700)h.call(el,e)});el.addEventListener('contextmenu',e=>e.preventDefault())}
})();
