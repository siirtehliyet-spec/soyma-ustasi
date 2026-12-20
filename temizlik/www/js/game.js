'use strict';
/* Temizlik Ustası — birinci şahıs (temizlikçinin gözünden) 3D ev temizleme oyunu */
const T = THREE, $ = id => document.getElementById(id), PI = Math.PI;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let S = { coins: 0, lvl: 0, snd: 1 };
try { Object.assign(S, JSON.parse(localStorage.getItem('tu_save') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('tu_save', JSON.stringify(S)); } catch (e) {} };

/* ---------- ses (geçici sentez; final sesler ElevenLabs'ten seçilecek) ---------- */
let AC = null;
function ac() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, d, type, v, f2) { if (!S.snd) return; const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, a.currentTime); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + d); g.gain.setValueAtTime(v || .1, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d); }
let noiseBuf = null;
function noise(v, f, q, d) { if (!S.snd) return; const a = ac(); if (!a) return; if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * .5, a.sampleRate); const dd = noiseBuf.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1; }
  const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); s.buffer = noiseBuf; fl.type = 'bandpass'; fl.frequency.value = f || rnd(1800, 3200); fl.Q.value = q || 1; g.gain.setValueAtTime(v || .05, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + (d || .25)); s.connect(fl).connect(g).connect(a.destination); s.start(); s.stop(a.currentTime + (d || .25)); }
const sPick = () => { noise(.12, 500, .7, .25); tone(520, .12, 'triangle', .08, 780); };
const sClean = () => [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .25, 'triangle', .09), i * 70));
const sRoom = () => [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, .35, 'triangle', .11), i * 110));
const sStep = () => noise(.035, 260, .8, .09);
const sSpray = () => noise(.09, 6000, .5, .3);
const sSwitch = () => tone(880, .06, 'square', .03);

/* ---------- sahne ---------- */
const cv = $('cv');
const R = new T.WebGLRenderer({ canvas: cv, antialias: (devicePixelRatio || 1) < 2.5 });
R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
R.outputEncoding = T.sRGBEncoding; R.autoClear = false;
const scene = new T.Scene(); scene.background = new T.Color('#BFE3F5');
scene.fog = new T.Fog('#BFE3F5', 25, 50);
const cam = new T.PerspectiveCamera(70, 1, .05, 100); cam.rotation.order = 'YXZ';
scene.add(new T.HemisphereLight('#ffffff', '#c9b79c', .62));
const sun = new T.DirectionalLight('#fff4e2', .55); sun.position.set(-3, 20, 4); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); sun.shadow.bias = -.0006;
scene.add(sun); scene.add(sun.target);
// el/alet katmanı (viewmodel)
const vmScene = new T.Scene(), vmCam = new T.PerspectiveCamera(55, 1, .01, 10);
vmScene.add(new T.HemisphereLight('#ffffff', '#b9a88f', .95)); { const l = new T.DirectionalLight('#fff', .55); l.position.set(1, 2, 1.5); vmScene.add(l); }
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = vmCam.aspect = w / h; cam.fov = w / h < .75 ? 72 : 62; vmCam.fov = w / h < .75 ? 72 : 50; cam.updateProjectionMatrix(); vmCam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const MAT = {}; const M = (c, o) => { const k = c + JSON.stringify(o || {}); return MAT[k] || (MAT[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75, metalness: 0 }, o || {}))); };
let world = null;
function box(w, h, d, mat, x, y, z, par) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || world).add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, par, seg) { const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 20), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || world).add(m); return m; }
function sph(r, mat, x, y, z, par) { const m = new T.Mesh(new T.SphereGeometry(r, 20, 14), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = true; (par || world).add(m); return m; }
function plane(w, h, mat, par) { const m = new T.Mesh(new T.PlaneGeometry(w, h), mat); m.receiveShadow = true; (par || world).add(m); return m; }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function ctex(c, rep) { const t = c instanceof HTMLCanvasElement ? new T.CanvasTexture(c) : new T.Texture(c); t.needsUpdate = true; t.encoding = T.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy(); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }

/* ---------- dokular: Gemini görselleri, yoksa yedek çizim ---------- */
const IMG = {};
function loadImg(n, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.onerror = () => r(); i.src = src; }); }
const tiles = (a, b, s, gap) => { const [c, x] = canvas(256, 256); x.fillStyle = gap; x.fillRect(0, 0, 256, 256); const n = 256 / s; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(i * s + 4, j * s + 4, s - 8, 5); } return c; };
function floorTex(kind, w, d) {
  let c = IMG[kind];
  if (!c) c = kind === 'parquet' ? tiles('#D9A066', '#CF955C', 32, '#A87444') : kind === 'tile' ? tiles('#F4F1EA', '#D9E4EC', 64, '#BFC8CF') : tiles('#DDF0F6', '#C9E6F0', 32, '#A9CBD6');
  const per = kind === 'parquet' ? 1.3 : kind === 'tile' ? 1.2 : .7; return ctex(c, [w / per, d / per]);
}
const WH = 2.6, WT = .16, WTEX = {};
function wallMat(r, len) {
  const key = r.id + '_' + Math.round(len * 4); if (WTEX[key]) return WTEX[key];
  let src = r.id === 'salon' ? IMG.wall : IMG.wtile; const per = r.id === 'salon' ? 1.3 : 1.2;
  if (!src) { const [c, x] = canvas(128, 128); x.fillStyle = r.wall; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},.03)`; x.fillRect(rnd(0, 128), rnd(0, 128), 2, 2); } src = c; }
  const m = new T.MeshStandardMaterial({ map: ctex(src, [len / per, WH / per]), roughness: r.id === 'salon' ? .92 : .35, color: r.id === 'banyo' ? '#EAF6FB' : '#ffffff' });
  return (WTEX[key] = m);
}
const TM = {};
function texMat(name, rep, col, o) { const k = name + rep; if (TM[k]) return TM[k]; const im = IMG[name]; return (TM[k] = new T.MeshStandardMaterial(Object.assign(im ? { map: ctex(im, [rep, rep]), color: '#ffffff', roughness: .85 } : { color: col, roughness: .8 }, o || {}))); }
function rugTex() { if (IMG.rug) return ctex(IMG.rug); const [c, x] = canvas(256, 192); x.fillStyle = '#E8D9C4'; x.fillRect(0, 0, 256, 192); x.strokeStyle = '#C97B5A'; x.lineWidth = 10; x.strokeRect(14, 14, 228, 164); x.strokeStyle = '#6FA59E'; x.lineWidth = 5; x.strokeRect(30, 30, 196, 132); x.fillStyle = '#6FA59E'; for (let i = 0; i < 5; i++) { x.save(); x.translate(64 + i * 32, 96); x.rotate(PI / 4); x.fillRect(-9, -9, 18, 18); x.restore(); } return ctex(c); }
function artTex(seed) { if (IMG['art' + seed]) return ctex(IMG['art' + seed]); const [c, x] = canvas(256, 192); const g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, ['#FFD9A8', '#BFE3F5', '#F7C6D9'][seed]); g.addColorStop(1, ['#F7A072', '#8FD3C1', '#C3B1E1'][seed]); x.fillStyle = g; x.fillRect(0, 0, 256, 192);
  x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(190, 52, 26, 0, PI * 2); x.fill(); ['#6DC064', '#4FA34E', '#3D8B52'].forEach((col, i) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, 192); for (let k = 0; k <= 8; k++) x.lineTo(k * 32, 120 + i * 22 + Math.sin(k * 1.3 + i + seed) * 18); x.lineTo(256, 192); x.fill(); }); return ctex(c); }
function clockTex() { const [c, x] = canvas(128, 128); x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 64, 60, 0, PI * 2); x.fill(); x.strokeStyle = '#2F7BD8'; x.lineWidth = 8; x.stroke(); x.fillStyle = '#1E2B3A'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; x.fillRect(64 + Math.cos(a) * 46 - 3, 64 + Math.sin(a) * 46 - 3, 6, 6); } x.strokeStyle = '#1E2B3A'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(64, 64); x.lineTo(64, 30); x.moveTo(64, 64); x.lineTo(88, 72); x.stroke(); return ctex(c); }

/* ---------- kir/leke ---------- */
const DIRT = { mud: ['92,64,38', '120,86,52'] };
function blob(x, cx, cy, r, col, a) { for (let i = 0; i < 9; i++) { const ox = cx + rnd(-r, r) * .6, oy = cy + rnd(-r, r) * .6, rr = r * rnd(.35, .75); const g = x.createRadialGradient(ox, oy, 0, ox, oy, rr); g.addColorStop(0, `rgba(${col[0]},${a})`); g.addColorStop(1, `rgba(${col[1]},0)`); x.fillStyle = g; x.beginPath(); x.arc(ox, oy, rr, 0, PI * 2); x.fill(); } }
const FSK = { mud: 0, juice: 1, coffee: 2, dust: 3, foot: 4, ketchup: 5, mold: 6, grease: 7 };
function stainCanvas(kind) {
  const [c, x] = canvas(256, 256);
  const im = IMG['st_' + kind] || IMG['fs_' + FSK[kind]]; if (im) { const k = 236 / Math.max(im.width, im.height); x.drawImage(im, 128 - im.width * k / 2, 128 - im.height * k / 2, im.width * k, im.height * k); return c; }
  blob(x, 128, 128, 70, DIRT.mud, .75); return c;
}
const KIND = { mud: ['Çamur', 'sunger'], juice: ['Meyve suyu', 'sunger'], coffee: ['Kahve lekesi', 'sunger'], ketchup: ['Ketçap', 'sunger'], grease: ['Yağ lekesi', 'sunger'], drops: ['Kurumuş damlalar', 'sunger'], crayon: ['Boya karalaması', 'sunger'], smudge: ['El izleri', 'sprey'], lime: ['Kireç', 'sprey'], mold: ['Küf', 'sprey'] };

/* ---------- parçacıklar ---------- */
const bubbleTex = (() => { const [c, x] = canvas(64, 64); const g = x.createRadialGradient(26, 24, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.6, 'rgba(225,240,255,.75)'); g.addColorStop(1, 'rgba(180,215,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, PI * 2); x.fill(); return ctex(c); })();
const starTex = (() => { const [c, x] = canvas(64, 64); x.translate(32, 32); x.fillStyle = '#fff'; x.shadowColor = '#9fe8ff'; x.shadowBlur = 10; x.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 6 : 28, a = i * PI / 4; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); return ctex(c); })();
const mistTex = (() => { const [c, x] = canvas(64, 64); const g = x.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, 'rgba(210,240,255,.7)'); g.addColorStop(1, 'rgba(210,240,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return ctex(c); })();
const parts = [];
function spawn(tex, p, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); const sz = (o.size || .14) * rnd(.6, 1.3); s.scale.set(sz, sz, 1); s.position.copy(p).add(new T.Vector3(rnd(-1, 1) * (o.spread || .2), rnd(-1, 1) * (o.spread || .2) * .6, rnd(-1, 1) * (o.spread || .2))); s.userData = { v: o.vel ? o.vel.clone().multiplyScalar(rnd(.7, 1.3)).add(new T.Vector3(rnd(-.3, .3), rnd(-.3, .3), rnd(-.3, .3))) : new T.Vector3(rnd(-.4, .4), rnd(.3, 1.1) * (o.up || 1), rnd(-.4, .4)), life: o.life || rnd(.7, 1.2), t: 0, grow: o.grow || 0, sz }; scene.add(s); parts.push(s); } }
function tickParts(dt) { for (let i = parts.length - 1; i >= 0; i--) { const s = parts[i], u = s.userData; u.t += dt; s.position.addScaledVector(u.v, dt); u.v.y -= dt * .4; const k = u.t / u.life; s.material.opacity = 1 - k; s.material.rotation += dt * 2; if (u.grow) { const z = u.sz * (1 + k * u.grow); s.scale.set(z, z, 1); } if (k >= 1) { scene.remove(s); s.material.dispose(); parts.splice(i, 1); } } }

/* ---------- eller ve aletler (birinci şahıs) ---------- */
const TOOLS = [
  { id: 'paspas', name: 'Paspas', img: 'img/t_paspas.png' },
  { id: 'sunger', name: 'Sünger', img: 'img/t_sunger.png' },
  { id: 'sprey', name: 'Cam spreyi', img: 'img/t_sprey.png' },
  { id: 'cop', name: 'Çöp poşeti', img: 'img/t_cop.png' },
];
const VM = { root: new T.Group(), R: new T.Group(), L: new T.Group(), tool: {}, cur: 'paspas', sw: 0, useT: 0, kick: 0 };
vmScene.add(VM.root); VM.root.add(VM.R); VM.root.add(VM.L); VM.root.position.set(.06, -.08, -.3);
const GLOVE = M('#E8B820', { roughness: .35 }), SLEEVE = M('#2E4057', { roughness: .9 }), CUFF = M('#1E2B3A');
function arm(par, side) {
  const g = new T.Group(); par.add(g);
  const sl = cyl(.05, .058, .22, SLEEVE, 0, 0, .12, g); sl.rotation.x = PI / 2;
  const cf = cyl(.058, .058, .05, CUFF, 0, 0, 0, g); cf.rotation.x = PI / 2;
  box(.1, .045, .11, GLOVE, 0, 0, -.06, g);
  for (let i = 0; i < 4; i++) { const f = box(.02, .03, .07, GLOVE, -.036 + i * .024, -.024, -.14, g); f.rotation.x = .5; }
  const th = box(.025, .03, .06, GLOVE, side * .06, 0, -.07, g); th.rotation.y = side * .6;
  return g;
}
function buildVM() {
  VM.armR = arm(VM.R, 1); VM.armL = arm(VM.L, -1);
  const mp = new T.Group(); VM.tool.paspas = mp; VM.R.add(mp);
  const stick = cyl(.018, .018, 1.25, M('#C98B4E'), 0, 0, 0, mp); stick.position.set(-.1, -.32, -.55); stick.rotation.set(-1.0, 0, -.18);
  const head = new T.Group(); head.position.set(-.22, -.62, -1.08); mp.add(head); box(.5, .06, .14, '#2F7BD8', 0, 0, 0, head); for (let i = 0; i < 12; i++) box(.035, .09, .17, M('#F7F7F2', { roughness: 1 }), -.21 + i * .038, -.05, 0, head);
  VM.mopHead = head;
  const sg = new T.Group(); VM.tool.sunger = sg; VM.R.add(sg); box(.15, .07, .1, M('#F2C230', { roughness: .95 }), 0, .02, -.14, sg); box(.152, .025, .102, M('#4CB86A', { roughness: 1 }), 0, .068, -.14, sg);
  const sp = new T.Group(); VM.tool.sprey = sp; VM.R.add(sp);
  cyl(.05, .055, .2, M('#9FD8F5', { transparent: true, opacity: .55, roughness: .1 }), 0, .1, -.09, sp); cyl(.045, .05, .14, M('#3DB7E8', { roughness: .3 }), 0, .07, -.09, sp);
  cyl(.03, .045, .04, M('#FFFFFF'), 0, .22, -.09, sp); box(.05, .06, .11, M('#2F7BD8'), 0, .265, -.13, sp); box(.03, .02, .03, M('#2F7BD8'), 0, .27, -.2, sp);
  VM.trig = box(.025, .06, .025, M('#FFFFFF'), 0, .21, -.17, sp);
  const cp = new T.Group(); VM.tool.cop = cp; VM.L.add(cp);
  const bag = new T.Mesh(new T.IcosahedronGeometry(.17, 1), M('#2A2F36', { roughness: .35, metalness: .1, flatShading: true })); bag.scale.set(1, 1.25, .9); bag.position.set(0, -.2, -.1); cp.add(bag); VM.bag = bag;
  box(.05, .06, .05, M('#E94F4F'), 0, -.02, -.1, cp);
  setTool('paspas', true);
}
function setTool(id, silent) {
  VM.cur = id; VM.sw = 1; if (!silent) sSwitch();
  [...$('toolbar').children].forEach(b => b.classList.toggle('on', b.dataset.t === id));
  $('scrubImg').src = TOOLS.find(t => t.id === id).img;
}
function poseVM(dt) {
  const walk = P.speed > .1 ? P.walk : 0, bobX = Math.sin(walk) * .012 * P.speed / 2.6, bobY = Math.abs(Math.cos(walk)) * .016 * P.speed / 2.6;
  VM.sw = Math.max(0, VM.sw - dt * 3.5); const sw = Math.sin(VM.sw * PI) * .35;
  const t = performance.now() / 1000; VM.useT += ((P.using ? 1 : 0) - VM.useT) * Math.min(1, dt * 12); const k = VM.useT;
  Object.keys(VM.tool).forEach(id => VM.tool[id].visible = id === VM.cur);
  const c = VM.cur;
  let rx = .26, ry = -.3, rz = -.42, rrx = .15, rry = 0, lx = -.3, ly = -.55, lz = -.5, lv = false;
  if (c === 'paspas') { rx = .2; ry = -.26; rz = -.4; rrx = -.25; lx = -.05; ly = -.4; lz = -.62; lv = true; const s = Math.sin(t * 9) * .16 * k; rx += s; lx += s * .8; VM.mopHead.position.x = -.22 + s * 1.6; VM.mopHead.rotation.y = s * .8; }
  if (c === 'sunger') { rx = .22; ry = -.26; rz = -.42; rrx = .5; if (k > .01) { rx += Math.cos(t * 14) * .05 * k; ry += Math.sin(t * 14) * .04 * k + .08 * k; rz -= .12 * k; } }
  if (c === 'sprey') { rx = .2; ry = -.24; rz = -.38; rrx = .1; rry = .15; VM.kick = Math.max(0, VM.kick - dt * 6); rz += VM.kick * .04; rrx -= VM.kick * .15; VM.trig.position.z = -.17 + VM.kick * .015; }
  if (c === 'cop') { rx = .3; ry = -.5; rz = -.5; lv = true; lx = -.22; ly = -.22; lz = -.42; VM.bag.rotation.z = Math.sin(t * 2 + walk) * .12; }
  const xs = vmCam.aspect < .75 ? .45 : 1; rx *= xs; lx *= xs; if (vmCam.aspect < .75) { ry += .07; ly += .07; }
  VM.R.position.set(rx + bobX, ry - bobY - sw * .25, rz); VM.R.rotation.set(rrx, rry, 0);
  VM.L.visible = lv; VM.L.position.set(lx + bobX, ly - bobY - sw * .25, lz); VM.L.rotation.set(c === 'cop' ? .3 : -.2, 0, 0);
}

/* ---------- ev / bölüm ---------- */
const LEVELS = [
  { name: 'Öğrenci Evi', dirt: 1, trash: 6, par: 200 },
  { name: 'Aile Evi', dirt: 1.35, trash: 9, par: 250 },
  { name: 'Parti Sonrası', dirt: 1.7, trash: 13, par: 300 },
];
const ROOMS0 = [
  { id: 'salon', name: 'Salon', x0: -5, x1: 1, z0: -4, z1: 3, floor: 'parquet', wall: '#F3E7D6' },
  { id: 'mutfak', name: 'Mutfak', x0: 1, x1: 6, z0: -4, z1: 0, floor: 'tile', wall: '#F4F7F4' },
  { id: 'banyo', name: 'Banyo', x0: 1, x1: 6, z0: 0, z1: 3, floor: 'bath', wall: '#EAF4F8' },
];
const PPM = 72;
let ROOMS = [], COL = [], STAINS = [], TRASH = [], PICK = [], CEIL = [], G = null;
function collider(cx, cz, w, d) { COL.push({ x0: cx - w / 2, x1: cx + w / 2, z0: cz - d / 2, z1: cz + d / 2 }); }
function fur(w, h, d, mat, x, y, z, noCol) { const m = box(w, h, d, mat, x, y + h / 2, z); if (!noCol) collider(x, z, w, d); return m; }
function wallSeg(x0, z0, x1, z1) {
  const horiz = z0 === z1, len = horiz ? x1 - x0 : z1 - z0; if (len <= .01) return;
  const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
  box(horiz ? len + WT : WT, WH, horiz ? WT : len + WT, M('#F4EDE2', { roughness: .9 }), mx, WH / 2, mz);
  collider(mx, mz, horiz ? len + WT : WT, horiz ? WT : len + WT);
  [-1, 1].forEach(s => {
    const nx = horiz ? 0 : s, nz = horiz ? s : 0; const r = roomAt(mx + nx * .4, mz + nz * .4); if (!r) return;
    const p = plane(len, WH, wallMat(r, len)); p.position.set(mx + nx * (WT / 2 + .004), WH / 2, mz + nz * (WT / 2 + .004)); p.rotation.y = horiz ? (s > 0 ? 0 : PI) : (s > 0 ? PI / 2 : -PI / 2);
    box(horiz ? len : .03, .1, horiz ? .03 : len, '#FFFFFF', mx + nx * (WT / 2 + .015), .05, mz + nz * (WT / 2 + .015)).castShadow = false;
    box(horiz ? len : .03, .05, horiz ? .03 : len, '#FFFFFF', mx + nx * (WT / 2 + .015), WH - .025, mz + nz * (WT / 2 + .015)).castShadow = false;
  });
}
function wallWithDoors(x0, z0, x1, z1, doors) {
  const horiz = z0 === z1; let a = horiz ? x0 : z0; const b = horiz ? x1 : z1;
  doors.forEach(([d0, d1]) => { horiz ? wallSeg(a, z0, d0, z0) : wallSeg(x0, a, x0, d0); a = d1;
    const w = d1 - d0, c = (d0 + d1) / 2, H = 2.15;
    box(horiz ? w : WT, WH - H, horiz ? WT : w, M('#F4EDE2'), horiz ? c : x0, H + (WH - H) / 2, horiz ? z0 : c);
    [d0, d1].forEach(e => box(horiz ? .07 : WT + .06, H, horiz ? WT + .06 : .07, '#FFFFFF', horiz ? e : x0, H / 2, horiz ? z0 : e));
    box(horiz ? w + .14 : WT + .06, .08, horiz ? WT + .06 : w + .14, '#FFFFFF', horiz ? c : x0, H + .04, horiz ? z0 : c); });
  horiz ? wallSeg(a, z0, b, z0) : wallSeg(x0, a, x0, b);
}

function buildLevel(li) {
  if (world) { scene.remove(world); world.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }
  world = new T.Group(); scene.add(world); COL = []; STAINS = []; TRASH = []; CEIL = [];
  const L = LEVELS[li % LEVELS.length], mult = L.dirt * (1 + Math.floor(li / LEVELS.length) * .3);
  G = { li, L, t: 0, trashGot: 0, earned: 0, done: false, combo: 0, comboT: 0 };
  const grass = new T.Mesh(new T.PlaneGeometry(80, 80), M('#9BD07A', { roughness: 1 })); grass.rotation.x = -PI / 2; grass.position.y = -.02; grass.receiveShadow = true; world.add(grass);
  for (let i = 0; i < 14; i++) { const a = rnd(0, PI * 2), d = rnd(10, 18); const tr = new T.Group(); tr.position.set(Math.cos(a) * d, 0, Math.sin(a) * d - 2); world.add(tr); cyl(.15, .2, 1.4, '#8A6040', 0, .7, 0, tr); const c = new T.Mesh(new T.IcosahedronGeometry(rnd(.9, 1.4), 1), M(['#5FB35A', '#6DC064', '#4FA34E'][i % 3], { flatShading: true })); c.position.y = 2.1; c.castShadow = true; tr.add(c); }
  ROOMS = ROOMS0.map(r => Object.assign({}, r, { floorP: 0, sDone: 0, sTot: 0, tDone: 0, tTot: 0, done: false }));
  ROOMS.forEach(r => {
    const w = r.x1 - r.x0, d = r.z1 - r.z0, cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2;
    const fl = plane(w, d, new T.MeshStandardMaterial({ map: floorTex(r.floor, w, d), roughness: r.floor === 'parquet' ? .5 : .3 })); fl.rotation.x = -PI / 2; fl.position.set(cx, 0, cz); r.floorMesh = fl;
    const ce = plane(w, d, M('#FBF8F2', { roughness: 1 })); ce.rotation.x = PI / 2; ce.position.set(cx, WH, cz); CEIL.push(ce);
    const lampG = new T.Group(); lampG.position.set(cx, WH, cz); world.add(lampG); CEIL.push(lampG);
    cyl(.32, .36, .08, M('#FFF8E8', { emissive: '#FFE9B8', emissiveIntensity: .9 }), 0, -.05, 0, lampG).castShadow = false;
    const pl = new T.PointLight('#FFF1D6', .55, 9, 1.6); pl.position.set(cx, WH - .4, cz); world.add(pl);
    const [c, x] = canvas(Math.round(w * PPM), Math.round(d * PPM)); r.dc = c; r.dx = x;
    const n = Math.round(w * d * .5 * mult);
    const FS = { salon: [0, 0, 3, 3, 2, 4, 5], mutfak: [1, 5, 7, 2, 0, 4], banyo: [3, 4, 6, 0, 1] }[r.id];
    for (let i = 0; i < n; i++) { const im = IMG['fs_' + FS[i % FS.length]]; const px = rnd(.4, w - .4) * PPM, py = rnd(.4, d - .4) * PPM; if (!im) { blob(x, px, py, .3 * PPM, DIRT.mud, .7); continue; } const sz = rnd(.45, .95) * PPM, k = sz / Math.max(im.width, im.height); x.save(); x.translate(px, py); x.rotate(rnd(0, PI * 2)); x.globalAlpha = rnd(.8, 1); x.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); x.restore(); }
    x.fillStyle = 'rgba(140,130,110,.10)'; x.fillRect(0, 0, c.width, c.height);
    r.dtex = ctex(c); const dm = plane(w, d, new T.MeshStandardMaterial({ map: r.dtex, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
    dm.rotation.x = -PI / 2; dm.position.set(cx, .012, cz); dm.renderOrder = 1; dm.userData.dirtRoom = r; r.dirtMesh = dm;
    const [sc, sx] = canvas(40, 40); r.sc = sc; r.sx = sx; r.a0 = dirtSum(r) || 1;
  });
  wallWithDoors(-5, -4, 6, -4, []); wallWithDoors(-5, 3, 6, 3, []); wallWithDoors(-5, -4, -5, 3, []); wallWithDoors(6, -4, 6, 3, []);
  wallWithDoors(1, -4, 1, 0, [[-2.5, -1.4]]); wallWithDoors(1, 0, 1, 3, [[1.2, 2.3]]); wallWithDoors(1, 0, 6, 0, []);
  box(1.0, 2.1, .05, '#C98B4E', -2, 1.05, 2.9); cyl(.03, .03, .1, M('#C8D0D8', { metalness: .7, roughness: .2 }), -1.62, 1.0, 2.85).rotation.x = PI / 2; [-2.53, -1.47].forEach(e => box(.07, 2.15, .06, '#FFFFFF', e, 1.075, 2.9)); box(1.2, .08, .06, '#FFFFFF', -2, 2.15, 2.9);
  [-3.6, -0.6, 4.6].forEach(x => {
    box(1.2, 1.05, .03, M('#BFE6FF', { roughness: .05, metalness: .2, emissive: '#9fd6f7', emissiveIntensity: .55 }), x, 1.55, -3.91);
    box(1.32, .07, .1, '#FFFFFF', x, 1.0, -3.88); box(1.32, .07, .06, '#FFFFFF', x, 2.1, -3.9); box(.05, 1.05, .06, '#FFFFFF', x, 1.55, -3.9); [-.66, .66].forEach(o => box(.06, 1.12, .06, '#FFFFFF', x + o, 1.55, -3.9));
    cyl(.015, .015, 1.9, M('#B07A4A'), x, 2.25, -3.82).rotation.z = PI / 2;
    [-.85, .85].forEach(o => { box(.3, 1.55, .05, M('#F2B5A0', { roughness: 1 }), x + o, 1.45, -3.8).castShadow = false; });
  });
  /* SALON */
  const rug = plane(3.2, 2.3, new T.MeshStandardMaterial({ map: rugTex(), roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(-2.2, .006, -1.6);
  const sofaC = texMat('fabric', 1.5, '#5BA8A0', { roughness: 1 }), cushC = texMat('fabric', 1, '#6FBDB4', { roughness: 1 }); fur(2.5, .42, .95, sofaC, -2.2, 0, -3.45); box(2.5, .55, .25, sofaC, -2.2, .7, -3.82); box(.25, .62, .95, sofaC, -3.38, .31, -3.45); box(.25, .62, .95, sofaC, -1.02, .31, -3.45);
  [-2.8, -1.6].forEach(x => box(1.1, .14, .7, cushC, x, .49, -3.35)); box(.5, .4, .14, '#F2B630', -3, .72, -3.55).rotation.z = .15; box(.45, .38, .14, '#E07A5F', -1.45, .72, -3.55).rotation.z = -.12;
  fur(1.25, .42, .65, texMat('wood', 1, '#B07A4A'), -2.2, 0, -1.7); box(1.3, .05, .7, texMat('wood', 1.2, '#C98B4E', { roughness: .5 }), -2.2, .44, -1.7); cyl(.06, .05, .12, M('#FFFFFF'), -1.85, .53, -1.6); box(.25, .03, .18, '#3D8BE0', -2.6, .48, -1.85);
  fur(.45, .55, 1.8, '#E9E1D3', -4.72, 0, -.6); box(.07, .75, 1.35, M('#1E2430', { roughness: .3 }), -4.72, 1.0, -.6); box(.02, .66, 1.25, M('#2C3E56', { roughness: .15, emissive: '#16324f', emissiveIntensity: .4 }), -4.68, 1.0, -.6);
  fur(.38, 1.9, 1.0, texMat('wood', 1, '#C98B4E'), -4.75, 0, 1.9); for (let i = 0; i < 4; i++) { box(.36, .03, .96, texMat('wood', .8, '#B07A4A'), -4.75, .3 + i * .45, 1.9); for (let j = 0; j < 5; j++) box(.22, .3 - (j % 2) * .05, .08, ['#E94F4F', '#3D8BE0', '#F2B630', '#4CB86A', '#8A6CCF'][(i + j) % 5], -4.72, .47 + i * .45 - (j % 2) * .025, 1.55 + j * .16); }
  [[.45, -3.5], [-4.5, -3.5], [.5, 2.5]].forEach(([x, z]) => { fur(.42, .45, .42, '#E07A5F', x, 0, z); const pl = new T.Mesh(new T.IcosahedronGeometry(.42, 1), M('#4FA34E', { flatShading: true })); pl.position.set(x, .9, z); pl.castShadow = true; world.add(pl); });
  [[-3.0, 0], [-1.4, 1]].forEach(([x, s]) => { box(.9, .66, .04, '#3A2A1E', x, 1.75, -3.89); const a = plane(.8, .56, new T.MeshStandardMaterial({ map: artTex(s), roughness: .6 })); a.position.set(x, 1.75, -3.865); });
  { box(.04, .8, .6, '#3A2A1E', -4.9, 1.75, -.6); const a = plane(.5, .7, new T.MeshStandardMaterial({ map: artTex(2), roughness: .6 })); a.position.set(-4.875, 1.75, -.6); a.rotation.y = PI / 2; }
  { const ck = new T.Mesh(new T.CircleGeometry(.22, 32), new T.MeshStandardMaterial({ map: clockTex() })); ck.position.set(.9, 1.95, -1.0); ck.rotation.y = -PI / 2; world.add(ck); }
  fur(.7, .45, .7, '#E9C46A', -4.2, 0, .9); box(.15, .5, .7, '#E9C46A', -4.5, .7, .9);
  /* MUTFAK */
  for (let x = 1.45; x < 5.0; x += .62) { box(.6, .85, .6, '#FFFFFF', x + .3, .425, -3.65); box(.12, .02, .02, M('#9AA4AE', { metalness: .6, roughness: .3 }), x + .3, .72, -3.34); }
  collider(3.2, -3.65, 3.9, .62); box(3.95, .06, .66, texMat('marble', 1.5, '#3E4A57', { roughness: .25 }), 3.22, .88, -3.65);
  box(.6, .02, .5, M('#222', { roughness: .4 }), 2.9, .92, -3.65); [[-.14, -.12], [.14, -.12], [-.14, .12], [.14, .12]].forEach(([a, b]) => cyl(.08, .08, .015, '#555', 2.9 + a, .935, -3.65 + b));
  cyl(.12, .11, .14, M('#C0392B', { roughness: .4 }), 2.76, 1.01, -3.77); cyl(.13, .13, .01, M('#E0E0E0'), 2.76, 1.085, -3.77);
  box(.55, .04, .42, M('#C8D0D8', { metalness: .6, roughness: .25 }), 4.3, .9, -3.65); cyl(.02, .02, .3, M('#C8D0D8', { metalness: .7, roughness: .2 }), 4.3, 1.05, -3.88); box(.03, .03, .15, M('#C8D0D8', { metalness: .7, roughness: .2 }), 4.3, 1.19, -3.82);
  for (let x = 1.45; x < 5.0; x += .62) { box(.6, .7, .35, '#D7EBDD', x + .3, 2.0, -3.8); box(.1, .02, .02, M('#9AA4AE', { metalness: .6 }), x + .3, 1.72, -3.62); }
  [[2.0, '#F2B630'], [2.15, '#3D8BE0'], [2.3, '#4CB86A']].forEach(([x, c]) => cyl(.04, .04, .14, M(c), x, .98, -3.8));
  fur(.72, 1.95, .72, M('#EEF2F5', { roughness: .3 }), 5.55, 0, -3.5); box(.03, .5, .03, '#9AA4AE', 5.2, 1.3, -3.13); box(.03, .3, .03, '#9AA4AE', 5.2, .55, -3.13); box(.73, .01, .73, '#D0D8DE', 5.55, 1.25, -3.5);
  cyl(.55, .55, .05, texMat('wood', 1.5, '#C98B4E', { roughness: .5 }), 3.3, .76, -1.4); cyl(.06, .06, .74, '#B07A4A', 3.3, .37, -1.4); collider(3.3, -1.4, 1.1, 1.1); cyl(.1, .08, .06, M('#FFFFFF'), 3.45, .81, -1.25); sph(.05, '#E94F4F', 3.12, .82, -1.55); sph(.05, '#F2B630', 3.2, .82, -1.65);
  [[2.5, -1.4, 1], [4.1, -1.4, -1]].forEach(([x, z, s]) => { box(.42, .05, .42, '#E07A5F', x, .46, z); box(.05, .5, .42, '#E07A5F', x - s * .19, .72, z); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(.04, .45, .04, '#B07A4A', x + a * .18, .225, z + b * .18)); collider(x, z, .45, .45); });
  fur(.5, .6, .5, M('#B0BAC4', { metalness: .3, roughness: .4 }), 1.5, 0, -.4); box(.52, .04, .52, M('#5C6E80'), 1.5, .62, -.4);
  /* BANYO */
  fur(2.1, .55, .8, '#FFFFFF', 4.9, 0, .5); box(1.9, .05, .6, M('#9FD8EA', { roughness: .05, transparent: true, opacity: .8 }), 4.9, .5, .5);
  cyl(.012, .012, 2.1, M('#C8D0D8', { metalness: .7 }), 4.9, 2.05, .9).rotation.z = PI / 2; box(.7, 1.3, .03, M('#8FD3C1', { roughness: 1 }), 5.5, 1.38, .9).castShadow = false;
  fur(.75, .82, .5, '#E9E1D3', 2.0, 0, .35); box(.5, .06, .36, '#FFFFFF', 2.0, .86, .37); cyl(.02, .02, .2, M('#C8D0D8', { metalness: .7, roughness: .2 }), 2.0, .98, .2);
  box(.82, .97, .02, '#FFFFFF', 2.0, 1.6, .095); box(.75, .9, .02, M('#E8F6FF', { roughness: .02, metalness: .6 }), 2.0, 1.6, .105);
  fur(.55, .4, .7, '#FFFFFF', 5.6, 0, 2.2); box(.45, .08, .6, '#FFFFFF', 5.55, .44, 2.2); box(.2, .55, .5, '#FFFFFF', 5.86, .62, 2.2);
  fur(.62, .85, .62, '#F4F6F8', 1.5, 0, 2.55); cyl(.22, .22, .03, M('#5C6E80', { roughness: .1 }), 1.5, .5, 2.86).rotation.x = PI / 2;
  box(.6, .9, .04, '#6FBDB4', 3.2, 1.4, .12); box(.6, .04, .1, '#C8D0D8', 3.2, 1.88, .12); box(.5, .7, .04, '#F2B5A0', 3.85, 1.45, .12);
  { const bm = plane(.9, .55, M('#8FD3C1', { roughness: 1 })); bm.rotation.x = -PI / 2; bm.position.set(4.6, .008, 1.25); }

  const SL = [
    ['salon', 'crayon', -.4, 1.15, -3.90, 'z', 1.0], ['salon', 'coffee', -2.4, .475, -1.7, 'y', .55], ['salon', 'juice', -2.0, .56, -3.0, 'z', .5], ['salon', 'smudge', -4.66, 1.0, -.4, 'x', .6], ['salon', 'drops', -4.905, .9, .1, 'x', .7],
    ['mutfak', 'grease', 2.9, 1.3, -3.9, 'z', .8], ['mutfak', 'grease', 2.9, .935, -3.65, 'y', .55], ['mutfak', 'smudge', 5.18, 1.1, -3.5, '-x', .55], ['mutfak', 'coffee', 3.3, .79, -1.4, 'y', .5], ['mutfak', 'lime', 4.3, .93, -3.65, 'y', .45],
    ['banyo', 'smudge', 2.0, 1.6, .12, 'z', .7], ['banyo', 'lime', 4.9, .53, .5, 'y', .9], ['banyo', 'mold', 5.9, 2.0, 1.6, '-x', .8], ['banyo', 'lime', 2.0, .895, .37, 'y', .4], ['banyo', 'mud', 5.55, .49, 2.2, 'y', .4],
  ];
  const nPer = Math.min(5, 3 + Math.floor(mult));
  ROOMS.forEach(r => SL.filter(s => s[0] === r.id).slice(0, nPer).forEach(s => addStain(r, s)));
  const nT = L.trash + Math.floor(li / LEVELS.length) * 3;
  for (let i = 0; i < nT; i++) addTrash(ROOMS[i % 3]);
  ROOMS.forEach(r => { r.tTot = TRASH.filter(t => t.room === r).length; });
  PICK = []; world.traverse(n => { if (n.isMesh && n !== grass) PICK.push(n); });
  P.pos.set(-2, 0, 2.2); P.yaw = 0; P.pitch = -.32; P.speed = 0;
  updHUD();
}
function dirtSum(r) { r.sx.clearRect(0, 0, 40, 40); r.sx.drawImage(r.dc, 0, 0, 40, 40); const d = r.sx.getImageData(0, 0, 40, 40).data; let s = 0; for (let i = 3; i < d.length; i += 4) s += d[i]; return s; }
function addStain(r, s) {
  const [, kind, x, y, z, n, sz] = s;
  const m = new T.Mesh(new T.PlaneGeometry(sz, sz), new T.MeshStandardMaterial({ map: ctex(stainCanvas(kind)), transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -4 }));
  m.position.set(x, y, z); if (n === 'y') { m.rotation.x = -PI / 2; m.rotation.z = rnd(-.6, .6); } else if (n === 'x') m.rotation.y = PI / 2; else if (n === '-x') m.rotation.y = -PI / 2;
  m.renderOrder = 2; world.add(m);
  const st = { room: r, m, kind, d: 1, pos: new T.Vector3(x, y, z) }; m.userData.stain = st; STAINS.push(st); r.sTot++;
}
function addTrash(r) {
  let x, z, tries = 0; do { x = rnd(r.x0 + .5, r.x1 - .5); z = rnd(r.z0 + .5, r.z1 - .5); tries++; } while (tries < 60 && (blocked(x, z, .35) || TRASH.some(t => Math.hypot(t.o.position.x - x, t.o.position.z - z) < .8)));
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rnd(0, PI * 2); world.add(g); const k = TRASH.length % 5;
  if (k === 0) { const p = new T.Mesh(new T.IcosahedronGeometry(.1, 0), M('#F4F4F0', { flatShading: true, roughness: 1 })); p.position.y = .09; p.castShadow = true; g.add(p); }
  else if (k === 1) { const c = cyl(.06, .06, .2, M('#E94F4F', { metalness: .5, roughness: .35 }), 0, .06, 0, g); c.rotation.z = PI / 2; cyl(.061, .061, .02, M('#C8D0D8', { metalness: .7 }), .1, .06, 0, g).rotation.z = PI / 2; }
  else if (k === 2) { box(.36, .04, .36, '#E8C38E', 0, .02, 0, g).rotation.y = .3; box(.1, .01, .1, '#C0392B', .05, .045, 0, g); }
  else if (k === 3) { const b = new T.Mesh(new T.TorusGeometry(.1, .035, 8, 12, PI * 1.2), M('#F2D13C', { roughness: .8 })); b.rotation.x = PI / 2; b.position.y = .04; b.castShadow = true; g.add(b); }
  else { const b = cyl(.05, .07, .28, M('#4CB86A', { transparent: true, opacity: .8, roughness: .1 }), 0, .07, 0, g); b.rotation.z = PI / 2; }
  const t = { o: g, room: r, got: false, t: 0 }; g.traverse(n => { if (n.isMesh) n.userData.trash = t; }); TRASH.push(t);
}
function blocked(x, z, rad) { for (const c of COL) if (x + rad > c.x0 && x - rad < c.x1 && z + rad > c.z0 && z - rad < c.z1) return true; return false; }
function roomAt(x, z) { return ROOMS.find(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) || null; }

/* ---------- giriş: sol yarı yürü, sağ yarı bak ---------- */
const P = { pos: new T.Vector3(), yaw: 0, pitch: -.3, speed: 0, walk: 0, using: false, stepT: 0 };
const J = { id: null, x0: 0, y0: 0, dx: 0, dy: 0 }, LK = { id: null, x: 0, y: 0 }, KEY = {};
const joy = $('joy'), knob = $('knob');
cv.addEventListener('pointerdown', e => {
  if (paused()) return; ac();
  if (e.clientX < innerWidth * .45 && J.id === null && e.pointerType !== 'mouse') { J.id = e.pointerId; J.x0 = e.clientX; J.y0 = e.clientY; J.dx = J.dy = 0; joy.style.left = e.clientX + 'px'; joy.style.top = e.clientY + 'px'; joy.style.display = 'block'; knob.style.transform = ''; }
  else if (LK.id === null) { LK.id = e.pointerId; LK.x = e.clientX; LK.y = e.clientY; }
});
addEventListener('pointermove', e => {
  if (e.pointerId === J.id) { let dx = e.clientX - J.x0, dy = e.clientY - J.y0; const l = Math.hypot(dx, dy), mx = 50; if (l > mx) { dx *= mx / l; dy *= mx / l; } J.dx = dx / mx; J.dy = dy / mx; knob.style.transform = `translate(${dx}px,${dy}px)`; }
  else if (e.pointerId === LK.id) { const k = e.pointerType === 'mouse' ? .004 : .0065; P.yaw -= (e.clientX - LK.x) * k; P.pitch = clamp(P.pitch - (e.clientY - LK.y) * k, -1.25, .9); LK.x = e.clientX; LK.y = e.clientY; }
});
const pEnd = e => { if (e.pointerId === J.id) { J.id = null; J.dx = J.dy = 0; joy.style.display = 'none'; } if (e.pointerId === LK.id) LK.id = null; };
addEventListener('pointerup', pEnd); addEventListener('pointercancel', pEnd);
let cleanHeld = false; const scrubB = $('scrub');
addEventListener('keydown', e => { KEY[e.code] = true; if (e.code === 'Space') { cleanHeld = true; e.preventDefault(); } const n = +e.key; if (n >= 1 && n <= 4 && state === 'play') setTool(TOOLS[n - 1].id); });
addEventListener('keyup', e => { KEY[e.code] = false; if (e.code === 'Space') cleanHeld = false; });
scrubB.addEventListener('pointerdown', e => { e.stopPropagation(); cleanHeld = true; scrubB.classList.add('held'); ac(); });
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => scrubB.addEventListener(ev, () => { cleanHeld = false; scrubB.classList.remove('held'); }));
$('toolbar').innerHTML = TOOLS.map(t => `<button data-t="${t.id}" aria-label="${t.name}"><img src="${t.img}" alt=""></button>`).join('');
[...$('toolbar').children].forEach(b => b.addEventListener('pointerdown', e => { e.stopPropagation(); ac(); setTool(b.dataset.t); }));

/* ---------- HUD ---------- */
let curRoom = null, hintT = 0, popT = 0, wrongT = 0;
function hint(t, d) { const h = $('hint'); h.innerHTML = t; h.style.opacity = 1; hintT = d || 2.6; }
function pop(src) { const p = $('pop'); p.src = src; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); popT = 1.3; }
function roomPct(r) { const s = r.sTot ? r.sDone / r.sTot : 1, t = r.tTot ? r.tDone / r.tTot : 1; return Math.round((Math.min(1, r.floorP / .93) * .5 + s * .3 + t * .2) * 100); }
function updHUD() {
  const r = curRoom || ROOMS[0]; if (!r) return; const p = roomPct(r);
  $('room').textContent = r.name; $('pct').textContent = '%' + p; $('bar').style.width = p + '%'; $('cv2').textContent = S.coins;
  const fp = Math.min(100, Math.round(r.floorP / .93 * 100));
  $('tasks').innerHTML = `<div class="pill ${fp >= 100 ? 'ok' : ''}"><img src="img/t_paspas.png" alt="">Zemin %${fp}</div><div class="pill ${r.sDone >= r.sTot ? 'ok' : ''}"><img src="img/t_sunger.png" alt="">Lekeler ${r.sDone}/${r.sTot}</div><div class="pill ${r.tDone >= r.tTot ? 'ok' : ''}"><img src="img/t_cop.png" alt="">Çöpler ${r.tDone}/${r.tTot}</div>`;
}
function addCoins(n) { S.coins += n; G.earned += n; save(); $('cv2').textContent = S.coins; }

/* ---------- oyun döngüsü ---------- */
const ray = new T.Raycaster(), V0 = new T.Vector2(0, 0), RANGE = 3.0;
let state = 'menu', last = performance.now(), sampleT = 0, sndT = 0, target = null;
const paused = () => state !== 'play';
function move(dt) {
  let ix = J.dx, iz = J.dy; if (KEY.KeyA || KEY.ArrowLeft) ix -= 1; if (KEY.KeyD || KEY.ArrowRight) ix += 1; if (KEY.KeyW || KEY.ArrowUp) iz -= 1; if (KEY.KeyS || KEY.ArrowDown) iz += 1;
  let l = Math.hypot(ix, iz); if (l > 1) { ix /= l; iz /= l; l = 1; }
  const sp = 2.6 * l; P.speed += (sp - P.speed) * Math.min(1, dt * 10);
  if (l > .05) { const s = Math.sin(P.yaw), c = Math.cos(P.yaw); const wx = (ix * c + iz * s) / l, wz = (-ix * s + iz * c) / l; const rad = .3;
    const nx = P.pos.x + wx * P.speed * dt; if (!blocked(nx, P.pos.z, rad)) P.pos.x = nx; const nz = P.pos.z + wz * P.speed * dt; if (!blocked(P.pos.x, nz, rad)) P.pos.z = nz;
    P.walk += P.speed * dt * 3.4; P.stepT -= P.speed * dt; if (P.stepT <= 0) { P.stepT = .62; sStep(); } }
  const bob = Math.abs(Math.sin(P.walk)) * .035 * Math.min(1, P.speed / 2.6);
  cam.position.set(P.pos.x, 1.6 + bob, P.pos.z); cam.rotation.set(P.pitch, P.yaw, Math.sin(P.walk) * .006 * P.speed);
}
function findTarget() {
  ray.setFromCamera(V0, cam); ray.far = RANGE; const h = ray.intersectObjects(PICK, false)[0]; if (!h) return null; const u = h.object.userData;
  if (u.trash && !u.trash.got) return { type: 'trash', t: u.trash, need: 'cop', name: 'Çöp', p: h.point };
  if (u.stain && u.stain.d > 0) { const k = KIND[u.stain.kind]; return { type: 'stain', s: u.stain, need: k[1], name: k[0], p: h.point }; }
  if (u.dirtRoom) { const r = u.dirtRoom, W = r.dc.width, H = r.dc.height, px = clamp(Math.floor(h.uv.x * W), 14, W - 15), py = clamp(Math.floor((1 - h.uv.y) * H), 14, H - 15);
    const d = r.dx.getImageData(px - 14, py - 14, 28, 28).data; let near = false; for (let i = 3; i < d.length; i += 16) if (d[i] > 40) { near = true; break; }
    if (near) return { type: 'floor', r, uv: h.uv, need: 'paspas', name: 'Kirli zemin', p: h.point }; }
  return null;
}
function useTool(dt) {
  target = findTarget(); const cr = $('cross'), lb = $('tlabel');
  if (target) { const ok = target.need === VM.cur; cr.className = ok ? 'ok' : 'bad'; lb.className = ok ? '' : 'bad'; lb.innerHTML = ok ? `${target.name} · <b>Temizle</b>` : `${target.name} · <b>${TOOLS.find(t => t.id === target.need).name} seç</b>`; lb.style.display = 'block'; }
  else { cr.className = ''; lb.style.display = 'none'; }
  scrubB.classList.toggle('on', !!target && target.need === VM.cur);
  P.using = cleanHeld; sndT -= dt; wrongT -= dt; if (!cleanHeld) return;
  if (VM.cur === 'sprey' && sndT <= 0) { VM.kick = 1; sSpray(); sndT = .45; const dir = new T.Vector3(); cam.getWorldDirection(dir); spawn(mistTex, cam.position.clone().addScaledVector(dir, .5).add(new T.Vector3(0, -.15, 0)), 6, { size: .12, spread: .05, vel: dir.clone().multiplyScalar(2.2), life: .45, grow: 3 }); }
  if (!target) return;
  if (target.need !== VM.cur) { if (wrongT <= 0) { hint(`Bunun için <b>${TOOLS.find(t => t.id === target.need).name}</b> seç`, 1.6); wrongT = 1.6; } return; }
  if (target.type === 'floor') {
    const r = target.r, px = target.uv.x * r.dc.width, py = (1 - target.uv.y) * r.dc.height, rad = .42 * PPM, x = r.dx;
    x.save(); x.globalCompositeOperation = 'destination-out'; const g = x.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.6, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, PI * 2); x.fill(); x.restore(); r.dtex.needsUpdate = true;
    if (sndT <= 0) { noise(.05, 2400, 1, .3); sndT = .28; } if (Math.random() < .5) spawn(bubbleTex, target.p.clone().setY(.06), 2, { size: .1, spread: .2, up: .35, life: .7 });
  } else if (target.type === 'stain') {
    const s = target.s; s.d -= dt * (VM.cur === 'sprey' ? .5 : .6); s.m.material.opacity = Math.max(0, s.d); s.m.scale.setScalar(.85 + .15 * Math.max(0, s.d));
    if (VM.cur === 'sunger' && sndT <= 0) { noise(.07, 2000, 1.2, .18); sndT = .16; }
    if (Math.random() < .5) spawn(VM.cur === 'sprey' ? mistTex : bubbleTex, target.p, 2, { size: VM.cur === 'sprey' ? .2 : .11, spread: .15, up: .3, life: .9 });
    if (s.d <= 0) { s.m.visible = false; s.room.sDone++; spawn(starTex, s.pos, 14, { size: .16, spread: .3, up: 1.1, life: 1 }); sClean(); addCoins(10); pop(Math.random() < .5 ? 'img/ttl_harika.png' : 'img/ttl_piril.png'); updHUD(); }
  } else if (target.type === 'trash') {
    const t = target.t; t.got = true; t.room.tDone++; G.trashGot++; sPick(); addCoins(5); spawn(starTex, t.o.position.clone().setY(.25), 6, { size: .1 }); VM.sw = 1;
    G.combo++; G.comboT = 3; if (G.combo >= 3) { pop('img/ttl_kombo.png'); addCoins(10); G.combo = 0; } updHUD(); cleanHeld = false; scrubB.classList.remove('held');
  }
}
function trashAnim(dt) { for (const t of TRASH) if (t.got && t.t < 1) { t.t += dt * 4; t.o.position.lerp(new T.Vector3(cam.position.x, 1.0, cam.position.z), Math.min(1, dt * 10)); t.o.scale.setScalar(Math.max(.01, 1 - t.t)); if (t.t >= 1) t.o.visible = false; } if (G.comboT > 0) { G.comboT -= dt; if (G.comboT <= 0) G.combo = 0; } }
function sampleRooms() {
  for (const r of ROOMS) { if (r.done) continue; r.floorP = clamp(1 - dirtSum(r) / r.a0, 0, 1);
    if (roomPct(r) >= 100) { r.done = true; r.dirtMesh.visible = false; r.floorMesh.material.roughness = .15; r.floorMesh.material.needsUpdate = true; sRoom(); pop('img/ttl_odatamam.png'); addCoins(25);
      for (let i = 0; i < 26; i++) spawn(starTex, new T.Vector3(rnd(r.x0 + .3, r.x1 - .3), rnd(.1, 2), rnd(r.z0 + .3, r.z1 - .3)), 1, { size: .2, spread: .1, up: .5, life: 1.4 });
      const next = ROOMS.find(q => !q.done); if (next) hint(`${r.name} tertemiz! Sıradaki: <b>${next.name}</b>`, 3); } }
  updHUD(); if (!G.done && ROOMS.every(r => r.done)) { G.done = true; setTimeout(showResult, 1500); }
}
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (state === 'play' && G) {
    G.t += dt; move(dt); useTool(dt); trashAnim(dt);
    const r = roomAt(P.pos.x, P.pos.z); if (r && r !== curRoom) { curRoom = r; updHUD(); }
    sampleT -= dt; if (sampleT <= 0) { sampleT = .35; sampleRooms(); }
    if (hintT > 0) { hintT -= dt; if (hintT <= 0) $('hint').style.opacity = 0; }
    if (popT > 0) { popT -= dt; if (popT <= 0) $('pop').classList.remove('on'); }
    sun.target.position.set(P.pos.x, 0, P.pos.z); sun.position.set(P.pos.x - 3, 20, P.pos.z + 4);
  } else if (state === 'menu' && G) { const t = now / 5000; cam.rotation.set(0, 0, 0); cam.position.set(.5 + Math.sin(t) * 9, 9.5, -.5 + Math.cos(t) * 9); cam.lookAt(.5, 0, -.5); }
  if (G) { tickParts(dt); CEIL.forEach(c => c.visible = state !== 'menu'); TRASH.forEach(t => { if (!t.got) t.o.rotation.y += dt * .3; }); }
  R.clear(); R.render(scene, cam);
  if (state !== 'menu') { poseVM(dt); R.clearDepth(); R.render(vmScene, vmCam); }
}

/* ---------- ekranlar ---------- */
function showResult() {
  state = 'res'; cleanHeld = false; const L = G.L, tm = Math.round(G.t); const st = tm <= L.par ? 3 : tm <= L.par * 1.5 ? 2 : 1;
  $('stars').innerHTML = [0, 1, 2].map(i => `<span class="${i < st ? '' : 'off'}">★</span>`).join('');
  $('rTime').textContent = Math.floor(tm / 60) + ':' + String(tm % 60).padStart(2, '0'); $('rTrash').textContent = G.trashGot; $('rCoin').textContent = G.earned;
  $('res').style.display = 'flex'; $('rAd').disabled = false; $('rAd').textContent = '▶ Reklam izle · 2 kat';
}
$('rAd').onclick = () => { addCoins(G.earned); $('rCoin').textContent = G.earned; $('rAd').disabled = true; $('rAd').textContent = '✓ Kazanç ikiye katlandı'; };
$('rNext').onclick = () => { S.lvl++; save(); $('res').style.display = 'none'; startLevel(); };
$('go').onclick = () => { ac(); $('start').style.display = 'none'; startLevel(true); };
$('btnPause').onclick = () => { if (state !== 'play') return; state = 'pause'; $('pause').style.display = 'flex'; };
$('pGo').onclick = () => { $('pause').style.display = 'none'; state = 'play'; last = performance.now(); };
$('pRe').onclick = () => { $('pause').style.display = 'none'; startLevel(); };
$('pSnd').onclick = () => { S.snd = S.snd ? 0 : 1; save(); $('pSnd').textContent = S.snd ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı'; };
$('pSnd').textContent = S.snd ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
function startLevel(fromMenu) {
  const f = $('fade'); f.style.opacity = 1; $('pop').classList.remove('on'); popT = 0;
  setTimeout(() => { if (!fromMenu || !G || G.li !== S.lvl) buildLevel(S.lvl); curRoom = ROOMS[0]; state = 'play'; last = performance.now(); setTool('paspas', true); updHUD(); f.style.opacity = 0;
    hint('Sol taraf: <b>yürü</b> · Sağ taraf: <b>etrafa bak</b><br>Nişangahı kire tut, doğru aleti seç, <b>temizle</b> tuşuna basılı tut!', 5); }, fromMenu ? 250 : 420);
}
$('lvlTxt').textContent = `Bölüm ${S.lvl + 1} · ${LEVELS[S.lvl % LEVELS.length].name}`;

/* ---------- yükleme ---------- */
Promise.all([
  loadImg('parquet', 'img/tex_parquet.jpg'), loadImg('tile', 'img/tex_tile.jpg'), loadImg('bath', 'img/tex_bath.jpg'), loadImg('wall', 'img/tex_wall.jpg'), loadImg('wtile', 'img/tex_wtile.jpg'), loadImg('fabric', 'img/tex_fabric.jpg'), loadImg('rug', 'img/tex_rug.jpg'), loadImg('art0', 'img/art0.jpg'), loadImg('art1', 'img/art1.jpg'), loadImg('art2', 'img/art2.jpg'), loadImg('wood', 'img/tex_wood.jpg'), loadImg('marble', 'img/tex_marble.jpg'),
  ...['smudge', 'lime', 'crayon', 'drops'].map(k => loadImg('st_' + k, `img/st_${k}.png`)), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => loadImg('fs_' + k, `img/fs_${k}.png`)),
]).then(() => { buildVM(); buildLevel(S.lvl); requestAnimationFrame(loop); window.__ready = true; });
