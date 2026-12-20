'use strict';
/* Temizlik Ustası — içinde yürünen 3D ev temizleme oyunu */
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
function swish(v) { if (!S.snd) return; const a = ac(); if (!a) return; if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * .3, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); }
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = rnd(1800, 3200); g.gain.value = v || .05; s.connect(f).connect(g).connect(a.destination); s.start(); }
const sPick = () => { tone(660, .09, 'triangle', .12, 990); setTimeout(() => tone(1320, .08, 'sine', .06), 60); };
const sClean = () => [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .25, 'triangle', .09), i * 70));
const sRoom = () => [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, .35, 'triangle', .11), i * 110));

/* ---------- sahne ---------- */
const cv = $('cv');
const R = new T.WebGLRenderer({ canvas: cv, antialias: (devicePixelRatio || 1) < 2.5 });
R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
R.outputEncoding = T.sRGBEncoding;
const scene = new T.Scene(); scene.background = new T.Color('#BFE3F5');
scene.fog = new T.Fog('#BFE3F5', 22, 45);
const cam = new T.PerspectiveCamera(45, 1, .1, 100);
scene.add(new T.HemisphereLight('#ffffff', '#c9b79c', .78));
const sun = new T.DirectionalLight('#fff4e2', .75); sun.position.set(-4, 14, 9); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 }); sun.shadow.bias = -.0006;
scene.add(sun); scene.add(sun.target);
const fill = new T.PointLight('#fff1d6', .35, 18); fill.position.set(0, 4, 0); scene.add(fill);
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .75 ? 50 : 40; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const MAT = {}; const M = (c, o) => { const k = c + JSON.stringify(o || {}); return MAT[k] || (MAT[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75, metalness: 0 }, o || {}))); };
let world = null;
function box(w, h, d, mat, x, y, z, par) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || world).add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, par, seg) { const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 20), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || world).add(m); return m; }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function ctex(c, rep) { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy(); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }

/* ---------- dokular: önce Gemini görselleri, yoksa yedek çizim ---------- */
const IMG = {};
function loadImg(n, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.onerror = () => r(); i.src = src; }); }
const tiles = (a, b, s, gap) => { const [c, x] = canvas(256, 256); x.fillStyle = gap; x.fillRect(0, 0, 256, 256); const n = 256 / s; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(i * s + 4, j * s + 4, s - 8, 5); } return c; };
function floorTex(kind, w, d) {
  let c;
  if (kind === 'parquet' && IMG.parquet) c = IMG.parquet; else if (kind === 'tile' && IMG.tile) c = IMG.tile; else if (kind === 'bath' && IMG.bath) c = IMG.bath;
  else if (kind === 'parquet') { const [cc, x] = canvas(256, 256); c = cc; for (let r = 0; r < 8; r++) { let o = (r * 97) % 256; for (let k = -1; k < 3; k++) { const l = k * 128 + (o % 128); x.fillStyle = `hsl(${30 + rnd(-3, 3)},${48 + rnd(-6, 6)}%,${60 + rnd(-6, 5)}%)`; x.fillRect(l, r * 32, 128, 32); x.strokeStyle = 'rgba(90,55,25,.35)'; x.strokeRect(l + .5, r * 32 + .5, 128, 32); x.strokeStyle = 'rgba(120,80,40,.12)'; for (let g = 0; g < 4; g++) { x.beginPath(); x.moveTo(l, r * 32 + rnd(4, 28)); x.bezierCurveTo(l + 40, r * 32 + rnd(4, 28), l + 80, r * 32 + rnd(4, 28), l + 128, r * 32 + rnd(4, 28)); x.stroke(); } } } }
  else if (kind === 'tile') c = tiles('#F4F1EA', '#D9E4EC', 64, '#BFC8CF');
  else c = tiles('#DDF0F6', '#C9E6F0', 32, '#A9CBD6');
  const per = kind === 'parquet' ? 2.2 : 1.6;
  return ctex(c, [w / per, d / per]);
}
function wallTex(col) { const [c, x] = canvas(128, 128); x.fillStyle = col; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},.025)`; x.fillRect(rnd(0, 128), rnd(0, 128), 2, 2); } return ctex(c, [2, 2]); }
function rugTex() { const [c, x] = canvas(256, 192); x.fillStyle = '#E8D9C4'; x.fillRect(0, 0, 256, 192); x.strokeStyle = '#C97B5A'; x.lineWidth = 10; x.strokeRect(14, 14, 228, 164); x.strokeStyle = '#6FA59E'; x.lineWidth = 5; x.strokeRect(30, 30, 196, 132); x.fillStyle = '#6FA59E'; for (let i = 0; i < 5; i++) { x.save(); x.translate(64 + i * 32, 96); x.rotate(PI / 4); x.fillRect(-9, -9, 18, 18); x.restore(); } return ctex(c); }

/* ---------- kir/leke çizimi ---------- */
const DIRT = { mud: ['92,64,38', '120,86,52'], dust: ['130,124,112', '150,145,135'], coffee: ['86,50,24', '120,70,30'], grease: ['170,110,30', '140,85,20'], smudge: ['90,90,95', '120,120,128'], mold: ['40,70,45', '25,45,30'], lime: ['235,235,220', '210,215,200'], crayon: null, juice: ['200,60,60', '230,120,40'] };
function blob(x, cx, cy, r, col, a) {
  for (let i = 0; i < 9; i++) { const ox = cx + rnd(-r, r) * .6, oy = cy + rnd(-r, r) * .6, rr = r * rnd(.35, .75); const g = x.createRadialGradient(ox, oy, 0, ox, oy, rr); g.addColorStop(0, `rgba(${col[0]},${a})`); g.addColorStop(.7, `rgba(${col[1]},${a * .8})`); g.addColorStop(1, `rgba(${col[1]},0)`); x.fillStyle = g; x.beginPath(); x.arc(ox, oy, rr, 0, PI * 2); x.fill(); }
  for (let i = 0; i < 6; i++) { const ang = rnd(0, PI * 2), dd = r * rnd(.9, 1.5); x.fillStyle = `rgba(${col[0]},${a * .9})`; x.beginPath(); x.arc(cx + Math.cos(ang) * dd, cy + Math.sin(ang) * dd, r * rnd(.05, .13), 0, PI * 2); x.fill(); }
}
function footprints(x, x0, y0, x1, y1, s) { const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / (s * 1.4)); const ang = Math.atan2(y1 - y0, x1 - x0); for (let i = 0; i < n; i++) { const t = i / n, side = i % 2 ? 1 : -1; const px = x0 + (x1 - x0) * t + Math.cos(ang + PI / 2) * side * s * .35, py = y0 + (y1 - y0) * t + Math.sin(ang + PI / 2) * side * s * .35; x.save(); x.translate(px, py); x.rotate(ang + PI / 2); x.fillStyle = 'rgba(85,58,32,.7)'; x.beginPath(); x.ellipse(0, -s * .18, s * .2, s * .32, 0, 0, PI * 2); x.fill(); x.beginPath(); x.ellipse(0, s * .3, s * .16, s * .16, 0, 0, PI * 2); x.fill(); x.restore(); } }
function stainCanvas(kind) {
  const [c, x] = canvas(256, 256);
  const FSK = { mud: 0, juice: 1, coffee: 2, dust: 3, foot: 4, ketchup: 5, mold: 6, grease: 7 };
  const im = IMG['st_' + kind] || IMG['fs_' + FSK[kind]]; if (im) { const k = 236 / Math.max(im.width, im.height); x.drawImage(im, 128 - im.width * k / 2, 128 - im.height * k / 2, im.width * k, im.height * k); return c; }
  if (kind === 'crayon') { ['#E94F4F', '#3D8BE0', '#F2B630', '#4CB86A'].forEach(col => { x.strokeStyle = col; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(rnd(30, 220), rnd(30, 220)); for (let i = 0; i < 6; i++) x.quadraticCurveTo(rnd(20, 236), rnd(20, 236), rnd(20, 236), rnd(20, 236)); x.stroke(); }); return c; }
  if (kind === 'smudge') { for (let i = 0; i < 5; i++) { const px = rnd(50, 200), py = rnd(50, 200); x.fillStyle = 'rgba(90,90,100,.35)'; x.beginPath(); x.ellipse(px, py, 26, 32, rnd(-.4, .4), 0, PI * 2); x.fill(); for (let f = 0; f < 4; f++) { x.beginPath(); x.ellipse(px - 22 + f * 15, py - 44 - (f % 3) * 6, 7, 16, 0, 0, PI * 2); x.fill(); } } return c; }
  if (kind === 'coffee') { x.strokeStyle = 'rgba(100,58,26,.75)'; x.lineWidth = 9; x.beginPath(); x.arc(110, 120, 46, 0, PI * 2); x.stroke(); blob(x, 160, 150, 52, DIRT.coffee, .7); return c; }
  if (kind === 'mold') { for (let i = 0; i < 160; i++) { const a = rnd(0, PI * 2), d = Math.pow(Math.random(), .6) * 110; x.fillStyle = `rgba(${Math.random() < .5 ? DIRT.mold[0] : DIRT.mold[1]},${rnd(.4, .85)})`; x.beginPath(); x.arc(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, rnd(2, 9), 0, PI * 2); x.fill(); } return c; }
  blob(x, 128, 128, 70, DIRT[kind] || DIRT.mud, kind === 'lime' ? .8 : .75); return c;
}

/* ---------- parçacıklar ---------- */
const bubbleTex = (() => { const [c, x] = canvas(64, 64); const g = x.createRadialGradient(26, 24, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.6, 'rgba(225,240,255,.75)'); g.addColorStop(1, 'rgba(180,215,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, PI * 2); x.fill(); return ctex(c); })();
const starTex = (() => { const [c, x] = canvas(64, 64); x.translate(32, 32); x.fillStyle = '#fff'; x.shadowColor = '#9fe8ff'; x.shadowBlur = 10; x.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 6 : 28, a = i * PI / 4; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); return ctex(c); })();
const parts = [];
function spawn(tex, p, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); const sz = (o.size || .14) * rnd(.6, 1.3); s.scale.set(sz, sz, 1); s.position.copy(p).add(new T.Vector3(rnd(-1, 1) * (o.spread || .2), rnd(-1, 1) * (o.spread || .2) * .6, rnd(-1, 1) * (o.spread || .2))); s.userData = { v: new T.Vector3(rnd(-.4, .4), rnd(.3, 1.1) * (o.up || 1), rnd(-.4, .4)), life: o.life || rnd(.7, 1.2), t: 0, sz }; scene.add(s); parts.push(s); } }
function tickParts(dt) { for (let i = parts.length - 1; i >= 0; i--) { const s = parts[i], u = s.userData; u.t += dt; s.position.addScaledVector(u.v, dt); u.v.y -= dt * .4; const k = u.t / u.life; s.material.opacity = 1 - k; s.material.rotation += dt * 2; if (k >= 1) { scene.remove(s); s.material.dispose(); parts.splice(i, 1); } } }

/* ---------- karakter (CC0 GLB, kemiklerle prosedürel yürüme) ---------- */
let RIG_SRC = null;
const _qa = new T.Quaternion(), _qp = new T.Quaternion(), _qi = new T.Quaternion(), _qx = new T.Quaternion(), _qz = new T.Quaternion(), AXX = new T.Vector3(1, 0, 0), AXZ = new T.Vector3(0, 0, 1);
function scQ(n, sc, q) { q.identity(); while (n && n !== sc) { q.premultiply(n.quaternion); n = n.parent; } return q; }
function rotW(b, sc, ax, az) { if (!b) return; scQ(b.parent, sc, _qp); _qi.copy(_qp).invert(); _qx.setFromAxisAngle(AXX, ax || 0); _qz.setFromAxisAngle(AXZ, az || 0); _qa.copy(_qx).multiply(_qz); b.quaternion.copy(_qi).multiply(_qa).multiply(_qp).multiply(b.userData.r0); }
const P = { o: new T.Group(), walk: 0, speed: 0, rig: null, scrub: 0 };
function buildPlayer() {
  const o = P.o; scene.add(o);
  if (RIG_SRC) {
    const sc = T.SkeletonUtils.clone(RIG_SRC.sc), k = RIG_SRC.k; sc.scale.setScalar(k); sc.position.y = RIG_SRC.y0 * k; o.add(sc);
    const bones = {}; sc.traverse(n => { if (n.isBone) { bones[n.name] = n; n.userData.r0 = n.quaternion.clone(); } if (n.isMesh) { n.castShadow = true; n.frustumCulled = false; n.material = n.material.clone(); n.material.roughness = .75; n.material.metalness = 0; } });
    P.rig = { sc, bones };
  } else { cyl(.25, .25, 1.1, '#3D8BE0', 0, .8, 0, o); const h = new T.Mesh(new T.SphereGeometry(.22, 20, 16), M('#F0C29B')); h.position.y = 1.55; o.add(h); }
  // paspas
  const mop = new T.Group(); o.add(mop); P.mop = mop;
  const st = cyl(.022, .022, 1.25, '#C98B4E', 0, 0, 0, mop); st.rotation.x = -.5; st.position.set(.12, .55, .66);
  const hd = box(.46, .07, .16, '#3D8BE0', .12, .06, .98, mop); P.mopHead = hd;
  const fr = box(.5, .05, .22, M('#F2F2F2', { roughness: 1 }), .12, .025, .98, mop); fr.castShadow = false;
  // sünger
  P.sponge = box(.16, .08, .1, '#F2C230', .25, 1.18, .48, o); P.sponge.visible = false;
  const g = box(.162, .03, .102, '#4CB86A', .25, 1.235, .48, P.sponge.parent); P.spongeTop = g; g.visible = false;
}
function poseRig(dt) {
  const r = P.rig; if (!r) return; const sc = r.sc, b = r.bones; const s = P.speed > .05 ? Math.sin(P.walk) : 0, sw = P.scrub ? Math.sin(performance.now() / 70) : 0;
  rotW(b.UpperLegL, sc, -s * .55, 0); rotW(b.UpperLegR, sc, s * .55, 0);
  rotW(b.LowerLegL, sc, Math.max(0, s) * .7, 0); rotW(b.LowerLegR, sc, Math.max(0, -s) * .7, 0);
  if (P.scrub) { rotW(b.UpperArmR, sc, -1.0 + sw * .15, 1.2 + sw * .2); rotW(b.LowerArmR, sc, -.35, 0); rotW(b.UpperArmL, sc, s * .3, -1.3); rotW(b.LowerArmL, sc, -.25, 0); }
  else { rotW(b.UpperArmR, sc, -.3 + s * .06, 1.3); rotW(b.LowerArmR, sc, -.5, 0); rotW(b.UpperArmL, sc, -.36 - s * .06, -1.25); rotW(b.LowerArmL, sc, -.55, 0); }
}

/* ---------- ev / bölüm ---------- */
const LEVELS = [
  { name: 'Öğrenci Evi', dirt: 1, trash: 5, par: 150 },
  { name: 'Aile Evi', dirt: 1.35, trash: 8, par: 190 },
  { name: 'Parti Sonrası', dirt: 1.7, trash: 12, par: 240 },
];
const ROOMS0 = [
  { id: 'salon', name: 'Salon', x0: -5, x1: 1, z0: -4, z1: 3, floor: 'parquet', wall: '#F3E7D6' },
  { id: 'mutfak', name: 'Mutfak', x0: 1, x1: 6, z0: -4, z1: 0, floor: 'tile', wall: '#E9F2E4' },
  { id: 'banyo', name: 'Banyo', x0: 1, x1: 6, z0: 0, z1: 3, floor: 'bath', wall: '#E3F0F7' },
];
const PPM = 72; // kir dokusu: metre başına piksel
let ROOMS = [], COL = [], WALLS = [], FADERS = [], STAINS = [], TRASH = [], G = null;
function collider(cx, cz, w, d) { COL.push({ x0: cx - w / 2, x1: cx + w / 2, z0: cz - d / 2, z1: cz + d / 2 }); }
function fur(w, h, d, mat, x, y, z, noCol, fade) { const m = box(w, h, d, mat, x, y + h / 2, z); if (!noCol) collider(x, z, w, d); if (fade) addFader(m); return m; }
function addFader(m) { m.material = m.material.clone(); m.material.transparent = true; FADERS.push(m); }
const WH = 2.6, WT = .16;
function wallSeg(x0, z0, x1, z1, col) {
  const horiz = z0 === z1, len = horiz ? x1 - x0 : z1 - z0; if (len <= .01) return;
  const m = box(horiz ? len + WT : WT, WH, horiz ? WT : len + WT, new T.MeshStandardMaterial({ color: col || '#F4EDE2', map: G.wallTex, roughness: .9, transparent: true }), (x0 + x1) / 2, WH / 2, (z0 + z1) / 2);
  m.userData = { horiz, z: z0, x0: Math.min(x0, x1), x1: Math.max(x0, x1), h: WH, cut: 1 }; WALLS.push(m); collider((x0 + x1) / 2, (z0 + z1) / 2, horiz ? len + WT : WT, horiz ? WT : len + WT);
  const base = box(horiz ? len + WT + .02 : WT + .04, .12, horiz ? WT + .04 : len + WT + .02, '#FFFFFF', (x0 + x1) / 2, .06, (z0 + z1) / 2); base.castShadow = false;
  return m;
}
function wallWithDoors(x0, z0, x1, z1, doors, col) { const horiz = z0 === z1; let a = horiz ? x0 : z0; const b = horiz ? x1 : z1; doors.sort((p, q) => p[0] - q[0]).forEach(([d0, d1]) => { horiz ? wallSeg(a, z0, d0, z0, col) : wallSeg(x0, a, x0, d0, col); a = d1; }); horiz ? wallSeg(a, z0, b, z0, col) : wallSeg(x0, a, x0, b, col); }

function buildLevel(li) {
  if (world) { scene.remove(world); world.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }
  world = new T.Group(); scene.add(world); COL = []; WALLS = []; FADERS = []; STAINS = []; TRASH = [];
  const L = LEVELS[li % LEVELS.length], mult = L.dirt * (1 + Math.floor(li / LEVELS.length) * .3);
  G = { li, L, t: 0, trashGot: 0, earned: 0, done: false, wallTex: wallTex('#ffffff'), combo: 0, comboT: 0 };
  // dış zemin
  const grass = new T.Mesh(new T.PlaneGeometry(80, 80), M('#9BD07A', { roughness: 1 })); grass.rotation.x = -PI / 2; grass.position.y = -.02; grass.receiveShadow = true; world.add(grass);
  const path = new T.Mesh(new T.PlaneGeometry(2.2, 8), M('#E8DCC8', { roughness: 1 })); path.rotation.x = -PI / 2; path.position.set(-2, -.01, 7); world.add(path);
  for (let i = 0; i < 14; i++) { const a = rnd(0, PI * 2), d = rnd(10, 18); const tr = new T.Group(); tr.position.set(Math.cos(a) * d, 0, Math.sin(a) * d - 2); world.add(tr); cyl(.15, .2, 1.4, '#8A6040', 0, .7, 0, tr); const c = new T.Mesh(new T.IcosahedronGeometry(rnd(.9, 1.4), 1), M(['#5FB35A', '#6DC064', '#4FA34E'][i % 3], { flatShading: true })); c.position.y = 2.1; c.castShadow = true; tr.add(c); }
  // odalar
  ROOMS = ROOMS0.map(r => Object.assign({}, r, { floorP: 0, sDone: 0, sTot: 0, tDone: 0, tTot: 0, done: false }));
  ROOMS.forEach(r => {
    const w = r.x1 - r.x0, d = r.z1 - r.z0;
    const fl = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({ map: floorTex(r.floor, w, d), roughness: r.floor === 'parquet' ? .55 : .35 })); fl.rotation.x = -PI / 2; fl.position.set((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2); fl.receiveShadow = true; world.add(fl); r.floorMesh = fl;
    // kir katmanı
    const [c, x] = canvas(Math.round(w * PPM), Math.round(d * PPM)); r.dc = c; r.dx = x;
    const n = Math.round(w * d * .55 * mult);
    const FS = { salon: [0, 0, 3, 3, 2, 4, 5], mutfak: [1, 5, 7, 2, 0, 4], banyo: [3, 4, 6, 0, 1] }[r.id];
    if (IMG.fs_0) { for (let i = 0; i < Math.round(n * .8); i++) { const im = IMG['fs_' + FS[i % FS.length]]; if (!im) continue; const sz = rnd(.45, .95) * PPM, k = sz / Math.max(im.width, im.height); x.save(); x.translate(rnd(.4, w - .4) * PPM, rnd(.4, d - .4) * PPM); x.rotate(rnd(0, PI * 2)); x.globalAlpha = rnd(.8, 1); x.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); x.restore(); } }
    else { for (let i = 0; i < n; i++) blob(x, rnd(.3, w - .3) * PPM, rnd(.3, d - .3) * PPM, rnd(.18, .42) * PPM, Math.random() < .6 ? DIRT.mud : (r.id === 'mutfak' ? DIRT.juice : DIRT.dust), rnd(.45, .8));
      for (let i = 0; i < Math.round(2 * mult); i++) footprints(x, rnd(0, w) * PPM, rnd(0, d) * PPM, rnd(0, w) * PPM, rnd(0, d) * PPM, .26 * PPM); }
    x.fillStyle = 'rgba(140,130,110,.10)'; x.fillRect(0, 0, c.width, c.height); // ince toz filmi
    r.dtex = ctex(c); const dm = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({ map: r.dtex, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
    dm.rotation.x = -PI / 2; dm.position.set((r.x0 + r.x1) / 2, .012, (r.z0 + r.z1) / 2); dm.receiveShadow = true; dm.renderOrder = 1; world.add(dm); r.dirtMesh = dm;
    const [sc, sx] = canvas(40, 40); r.sc = sc; r.sx = sx; r.a0 = dirtSum(r) || 1;
  });
  // duvarlar
  wallWithDoors(-5, -4, 6, -4, [], '#F4EDE2');
  wallWithDoors(-5, 3, 6, 3, [[-2.6, -1.4]], '#F4EDE2');
  wallWithDoors(-5, -4, -5, 3, [], '#F4EDE2');
  wallWithDoors(6, -4, 6, 3, [], '#F4EDE2');
  wallWithDoors(1, -4, 1, 0, [[-2.5, -1.3]], '#F4EDE2');
  wallWithDoors(1, 0, 1, 3, [[1.2, 2.3]], '#F4EDE2');
  wallWithDoors(1, 0, 6, 0, [], '#F4EDE2');
  // duvar kağıdı (iç yüzler)
  ROOMS.forEach(r => { const wt = wallTex(r.wall); const pm = new T.MeshStandardMaterial({ map: wt, roughness: .95, transparent: true }); const w = r.x1 - r.x0; const p = new T.Mesh(new T.PlaneGeometry(w - WT, WH - .12), pm); p.position.set((r.x0 + r.x1) / 2, WH / 2 + .06, r.z0 + WT / 2 + .005); p.receiveShadow = true; world.add(p); FADERS.push(p); });
  // pencereler (arka duvar)
  [[-3.6, -4], [-0.6, -4], [4.6, -4]].forEach(([x, z]) => { box(1.2, 1, .05, M('#BFE6FF', { roughness: .1, metalness: .1, emissive: '#7fc4ef', emissiveIntensity: .25 }), x, 1.55, z + .1); box(1.32, .08, .14, '#FFFFFF', x, 1.02, z + .12); box(.06, 1, .06, '#FFFFFF', x, 1.55, z + .12); });
  // ön kapı
  const door = box(1.2, 2.2, .06, '#C98B4E', -2, 1.1, 3.09); door.castShadow = false; door.userData = { horiz: true, z: 3.09, x0: -2.6, x1: -1.4, h: 2.2, cut: 1 }; WALLS.push(door); collider(-2, 3.3, 1.4, .4);

  /* SALON */
  const rug = new T.Mesh(new T.PlaneGeometry(3.2, 2.3), new T.MeshStandardMaterial({ map: rugTex(), roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(-2.2, .006, -1.6); rug.receiveShadow = true; world.add(rug);
  const sofaC = '#5BA8A0'; fur(2.5, .42, .95, sofaC, -2.2, 0, -3.45); box(2.5, .55, .25, sofaC, -2.2, .7, -3.82); box(.25, .62, .95, sofaC, -3.38, .31, -3.45); box(.25, .62, .95, sofaC, -1.02, .31, -3.45);
  [-2.8, -1.6].forEach(x => box(1.1, .14, .7, '#6FBDB4', x, .49, -3.35));
  box(.5, .4, .14, '#F2B630', -3, .72, -3.55).rotation.z = .15;
  fur(1.25, .42, .65, '#B07A4A', -2.2, 0, -1.7); box(1.3, .05, .7, '#C98B4E', -2.2, .44, -1.7);
  fur(.45, .55, 1.8, '#E9E1D3', -4.72, 0, -.6); const tv = box(.07, .75, 1.35, M('#1E2430', { roughness: .3 }), -4.72, 1.0, -.6); box(.02, .66, 1.25, M('#2C3E56', { roughness: .15, emissive: '#16324f', emissiveIntensity: .4 }), -4.68, 1.0, -.6);
  const shelf = fur(.38, 1.9, 1.0, '#C98B4E', -4.75, 0, 1.9, false, true); for (let i = 0; i < 4; i++) { box(.36, .03, .96, '#B07A4A', -4.75, .3 + i * .45, 1.9); for (let j = 0; j < 5; j++) box(.22, .3, .08, ['#E94F4F', '#3D8BE0', '#F2B630', '#4CB86A', '#8A6CCF'][(i + j) % 5], -4.72, .48 + i * .45, 1.55 + j * .16); }
  [[.45, -3.5], [-4.5, -3.5]].forEach(([x, z]) => { fur(.42, .45, .42, '#E07A5F', x, 0, z); const pl = new T.Mesh(new T.IcosahedronGeometry(.42, 1), M('#4FA34E', { flatShading: true })); pl.position.set(x, .9, z); pl.castShadow = true; world.add(pl); });
  cyl(.025, .025, 1.5, '#333', .4, .75, 2.5); const sh = cyl(.18, .26, .3, M('#FFF3D6', { emissive: '#ffe9b0', emissiveIntensity: .5 }), .4, 1.6, 2.5); collider(.4, 2.5, .4, .4);
  /* MUTFAK */
  for (let x = 1.45; x < 5.0; x += .62) { box(.6, .85, .6, '#FFFFFF', x + .3, .425, -3.65); box(.04, .12, .02, '#9AA4AE', x + .3, .7, -3.34); }
  collider(3.2, -3.65, 3.9, .62); box(3.95, .06, .66, '#3E4A57', 3.22, .88, -3.65);
  box(.6, .02, .5, M('#222', { roughness: .4 }), 2.9, .92, -3.65); [[-.14, -.12], [.14, -.12], [-.14, .12], [.14, .12]].forEach(([a, b]) => cyl(.08, .08, .015, '#555', 2.9 + a, .935, -3.65 + b));
  box(.55, .04, .42, M('#C8D0D8', { metalness: .6, roughness: .25 }), 4.3, .9, -3.65); cyl(.02, .02, .3, M('#C8D0D8', { metalness: .7, roughness: .2 }), 4.3, 1.05, -3.88);
  for (let x = 1.45; x < 5.0; x += .62) box(.6, .7, .35, '#D7EBDD', x + .3, 2.0, -3.8);
  const bs = new T.Mesh(new T.PlaneGeometry(3.9, .9), new T.MeshStandardMaterial({ map: ctex(tiles('#FFFFFF', '#EEF4F7', 32, '#CFD8DE'), [6, 1.4]), roughness: .3 })); bs.position.set(3.22, 1.35, -3.915); world.add(bs);
  const fr = fur(.72, 1.95, .72, M('#EEF2F5', { roughness: .3 }), 5.55, 0, -3.5, false, true); box(.03, .5, .03, '#9AA4AE', 5.2, 1.3, -3.13);
  cyl(.55, .55, .05, '#C98B4E', 3.3, .76, -1.4); cyl(.06, .06, .74, '#B07A4A', 3.3, .37, -1.4); collider(3.3, -1.4, 1.1, 1.1);
  [[2.5, -1.4], [4.1, -1.4]].forEach(([x, z]) => { box(.42, .05, .42, '#E07A5F', x, .46, z); box(.42, .5, .05, '#E07A5F', x, .72, z + (x < 3.3 ? 0 : 0) + .2); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(.04, .45, .04, '#B07A4A', x + a * .18, .225, z + b * .18)); collider(x, z, .45, .45); });
  /* BANYO */
  fur(2.1, .55, .8, '#FFFFFF', 4.9, 0, .5); box(1.9, .05, .6, M('#9FD8EA', { roughness: .05, transparent: true, opacity: .8 }), 4.9, .5, .5);
  fur(.75, .82, .5, '#E9E1D3', 2.0, 0, .35); box(.5, .06, .36, '#FFFFFF', 2.0, .86, .37); cyl(.02, .02, .2, M('#C8D0D8', { metalness: .7, roughness: .2 }), 2.0, .98, .2);
  box(.75, .9, .03, M('#E8F6FF', { roughness: .02, metalness: .5 }), 2.0, 1.6, .1); box(.82, .97, .02, '#FFFFFF', 2.0, 1.6, .09);
  fur(.55, .4, .7, '#FFFFFF', 5.6, 0, 2.2); box(.45, .08, .6, '#FFFFFF', 5.55, .44, 2.2); box(.2, .55, .5, '#FFFFFF', 5.86, .62, 2.2);
  fur(.62, .85, .62, '#F4F6F8', 1.5, 0, 2.55, false, true); cyl(.22, .22, .03, M('#5C6E80', { roughness: .1 }), 1.5, .5, 2.86).rotation.x = PI / 2;
  box(.6, .9, .04, '#6FBDB4', 3.2, 1.4, .12);

  /* lekeler: [oda, tür, x,y,z, normal, boyut] */
  const SL = [
    ['salon', 'crayon', -.4, 1.15, -3.91, 'z', 1.0], ['salon', 'coffee', -2.4, .475, -1.7, 'y', .55], ['salon', 'juice', -2.0, .56, -3.0, 'z', .5], ['salon', 'smudge', -4.67, 1.0, -.4, 'x', .6], ['salon', 'drops', -4.93, .9, 1.0, 'x', .7],
    ['mutfak', 'grease', 2.9, 1.3, -3.9, 'z', .8], ['mutfak', 'grease', 2.9, .935, -3.65, 'y', .55], ['mutfak', 'smudge', 5.18, 1.1, -3.5, '-x', .55], ['mutfak', 'coffee', 3.3, .79, -1.4, 'y', .5], ['mutfak', 'lime', 4.3, .93, -3.65, 'y', .45],
    ['banyo', 'smudge', 2.0, 1.6, .125, 'z', .7], ['banyo', 'lime', 4.9, .53, .5, 'y', .9], ['banyo', 'mold', 5.9, 2.0, 1.0, '-x', .8], ['banyo', 'lime', 2.0, .9, .37, 'y', .4], ['banyo', 'mud', 5.55, .49, 2.2, 'y', .4],
  ];
  const nPer = Math.min(5, 3 + Math.floor(mult));
  ROOMS.forEach(r => { SL.filter(s => s[0] === r.id).slice(0, nPer).forEach(s => addStain(r, s)); });
  // çöpler
  const nT = L.trash + Math.floor(li / LEVELS.length) * 3;
  for (let i = 0; i < nT; i++) addTrash(ROOMS[i % 3]);
  ROOMS.forEach(r => { r.tTot = TRASH.filter(t => t.room === r).length; });
  // oyuncu
  P.o.position.set(-2, 0, 1.8); P.o.rotation.y = PI; P.speed = 0;
  camPos.set(-2, 7, 7.6);
  updHUD(true);
}
function dirtSum(r) { r.sx.clearRect(0, 0, 40, 40); r.sx.drawImage(r.dc, 0, 0, 40, 40); const d = r.sx.getImageData(0, 0, 40, 40).data; let s = 0; for (let i = 3; i < d.length; i += 4) s += d[i]; return s; }
function addStain(r, s) {
  const [, kind, x, y, z, n, sz] = s; const tex = ctex(stainCanvas(kind));
  const m = new T.Mesh(new T.PlaneGeometry(sz, sz), new T.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -4 }));
  m.position.set(x, y, z); if (n === 'y') m.rotation.x = -PI / 2; else if (n === 'x') m.rotation.y = PI / 2; else if (n === '-x') m.rotation.y = -PI / 2; m.rotation.z = rnd(-.4, .4) * (n === 'y' ? 1 : 0);
  m.renderOrder = 2; world.add(m);
  const nv = n === 'z' ? new T.Vector3(0, 0, 1) : n === 'x' ? new T.Vector3(1, 0, 0) : n === '-x' ? new T.Vector3(-1, 0, 0) : new T.Vector3();
  const anchor = new T.Vector3(x, 0, z).addScaledVector(nv, .6);
  STAINS.push({ room: r, m, kind, d: 1, anchor, pos: new T.Vector3(x, y, z) }); r.sTot++;
}
function addTrash(r) {
  let x, z, tries = 0; do { x = rnd(r.x0 + .5, r.x1 - .5); z = rnd(r.z0 + .5, r.z1 - .5); tries++; } while (tries < 60 && (blocked(x, z, .35) || TRASH.some(t => t.o.position.distanceTo(new T.Vector3(x, 0, z)) < .8)));
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rnd(0, PI * 2); world.add(g); const k = TRASH.length % 4;
  if (k === 0) { const p = new T.Mesh(new T.IcosahedronGeometry(.11, 0), M('#F4F4F0', { flatShading: true, roughness: 1 })); p.position.y = .1; p.castShadow = true; g.add(p); }
  else if (k === 1) { const c = cyl(.06, .06, .2, M('#E94F4F', { metalness: .5, roughness: .35 }), 0, .06, 0, g); c.rotation.z = PI / 2; cyl(.061, .061, .02, M('#C8D0D8', { metalness: .7 }), .1, .06, 0, g).rotation.z = PI / 2; }
  else if (k === 2) { box(.36, .04, .36, '#E8C38E', 0, .02, 0, g).rotation.y = .3; box(.1, .01, .1, '#C0392B', .05, .045, 0, g); }
  else { const b = new T.Mesh(new T.TorusGeometry(.1, .035, 8, 12, PI * 1.2), M('#F2D13C', { roughness: .8 })); b.rotation.x = PI / 2; b.position.y = .04; b.castShadow = true; g.add(b); }
  TRASH.push({ o: g, room: r, got: false, t: 0 });
}
function blocked(x, z, rad) { for (const c of COL) if (x + rad > c.x0 && x - rad < c.x1 && z + rad > c.z0 && z - rad < c.z1) return true; return false; }
function roomAt(x, z) { return ROOMS.find(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) || null; }

/* ---------- giriş ---------- */
const J = { on: false, id: null, x0: 0, y0: 0, dx: 0, dy: 0 }, KEY = {};
const joy = $('joy'), knob = $('knob');
cv.addEventListener('pointerdown', e => { if (J.on || paused()) return; J.on = true; J.id = e.pointerId; J.x0 = e.clientX; J.y0 = e.clientY; J.dx = J.dy = 0; joy.style.left = e.clientX + 'px'; joy.style.top = e.clientY + 'px'; joy.style.display = 'block'; knob.style.transform = ''; ac(); });
addEventListener('pointermove', e => { if (!J.on || e.pointerId !== J.id) return; let dx = e.clientX - J.x0, dy = e.clientY - J.y0; const l = Math.hypot(dx, dy), mx = 50; if (l > mx) { dx *= mx / l; dy *= mx / l; } J.dx = dx / mx; J.dy = dy / mx; knob.style.transform = `translate(${dx}px,${dy}px)`; });
const jEnd = e => { if (e.pointerId !== J.id) return; J.on = false; J.dx = J.dy = 0; joy.style.display = 'none'; };
addEventListener('pointerup', jEnd); addEventListener('pointercancel', jEnd);
addEventListener('keydown', e => { KEY[e.code] = true; if (e.code === 'Space') scrubHeld = true; });
addEventListener('keyup', e => { KEY[e.code] = false; if (e.code === 'Space') scrubHeld = false; });
let scrubHeld = false; const scrubB = $('scrub');
scrubB.addEventListener('pointerdown', e => { e.stopPropagation(); scrubHeld = true; scrubB.classList.add('held'); ac(); });
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => scrubB.addEventListener(ev, () => { scrubHeld = false; scrubB.classList.remove('held'); }));

/* ---------- HUD ---------- */
let curRoom = null, hintT = 0;
function hint(t, d) { const h = $('hint'); h.textContent = t; h.style.opacity = 1; hintT = d || 2.6; }
let popT = 0; function pop(src) { const p = $('pop'); p.src = src; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); popT = 1.3; }
function roomPct(r) { const s = r.sTot ? r.sDone / r.sTot : 1, t = r.tTot ? r.tDone / r.tTot : 1; return Math.round((Math.min(1, r.floorP / .93) * .5 + s * .3 + t * .2) * 100); }
function updHUD(force) {
  const r = curRoom || ROOMS[0]; const p = roomPct(r);
  $('room').textContent = r.name; $('pct').textContent = '%' + p; $('bar').style.width = p + '%'; $('cv2').textContent = S.coins;
  const fp = Math.min(100, Math.round(r.floorP / .93 * 100));
  $('tasks').innerHTML = `<div class="pill ${fp >= 100 ? 'ok' : ''}"><img src="img/t_paspas.png" alt="">Zemin %${fp}</div><div class="pill ${r.sDone >= r.sTot ? 'ok' : ''}"><img src="img/t_sunger.png" alt="">Lekeler ${r.sDone}/${r.sTot}</div><div class="pill ${r.tDone >= r.tTot ? 'ok' : ''}"><img src="img/t_cop.png" alt="">Çöpler ${r.tDone}/${r.tTot}</div>`;
}
function addCoins(n) { S.coins += n; G.earned += n; save(); $('cv2').textContent = S.coins; }

/* ---------- oyun döngüsü ---------- */
const camPos = new T.Vector3(), camLook = new T.Vector3(), CAM_OFF = new T.Vector3(0, 6.6, 5.6), ray = new T.Raycaster();
let state = 'menu', last = performance.now(), sampleT = 0, eraseLast = new T.Vector3(1e9, 0, 0), swishT = 0;
const paused = () => state !== 'play';
function move(dt) {
  let ix = J.dx, iz = J.dy; if (KEY.KeyA || KEY.ArrowLeft) ix -= 1; if (KEY.KeyD || KEY.ArrowRight) ix += 1; if (KEY.KeyW || KEY.ArrowUp) iz -= 1; if (KEY.KeyS || KEY.ArrowDown) iz += 1;
  let l = Math.hypot(ix, iz); if (l > 1) { ix /= l; iz /= l; l = 1; }
  const scrubbing = P.scrub > 0; const sp = scrubbing ? 0 : 3.4 * l; P.speed += (sp - P.speed) * Math.min(1, dt * 10);
  const o = P.o;
  if (l > .08 && !scrubbing) { const ang = Math.atan2(ix, iz); let da = ang - o.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); o.rotation.y += da * Math.min(1, dt * 12); }
  if (P.speed > .02) {
    const dx = Math.sin(o.rotation.y) * P.speed * dt, dz = Math.cos(o.rotation.y) * P.speed * dt; const rad = .28;
    let nx = o.position.x + dx; if (!blocked(nx, o.position.z, rad)) o.position.x = nx;
    let nz = o.position.z + dz; if (!blocked(o.position.x, nz, rad)) o.position.z = nz;
    P.walk += P.speed * dt * 3.2;
  }
}
function mopFloor(dt) {
  // paspas başı oyuncunun önünde
  const o = P.o, hx = o.position.x + Math.sin(o.rotation.y) * .95, hz = o.position.z + Math.cos(o.rotation.y) * .95;
  P.mop.visible = P.scrub === 0; P.mop.rotation.y = P.speed > .1 ? Math.sin(P.walk * .5) * .35 : 0;
  if (P.speed < .2) return; const hp = new T.Vector3(hx, 0, hz); if (hp.distanceTo(eraseLast) < .06) return; eraseLast.copy(hp);
  [o.position, hp].forEach((p, i) => { const r = roomAt(p.x, p.z); if (!r) return; const px = (p.x - r.x0) * PPM, py = (p.z - r.z0) * PPM, rad = (i ? .5 : .32) * PPM;
    const x = r.dx; x.save(); x.globalCompositeOperation = 'destination-out'; const g = x.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.6, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, PI * 2); x.fill(); x.restore(); r.dtex.needsUpdate = true; });
  swishT -= dt; if (swishT <= 0) { swish(.03); swishT = .32; }
  if (Math.random() < .25) spawn(bubbleTex, new T.Vector3(hx, .08, hz), 1, { size: .09, spread: .15, up: .4, life: .6 });
}
function nearStain() { let best = null, bd = 1.35; const p = P.o.position; for (const s of STAINS) { if (s.d <= 0) continue; const d = Math.hypot(s.anchor.x - p.x, s.anchor.z - p.z); if (d < bd) { bd = d; best = s; } } return best; }
function scrubUpdate(dt) {
  const s = nearStain(); scrubB.classList.toggle('on', !!s);
  P.scrub = (s && scrubHeld) ? 1 : 0; P.sponge.visible = !!P.scrub;
  if (!s || !scrubHeld) return;
  const p = P.o.position; P.o.rotation.y = Math.atan2(s.pos.x - p.x, s.pos.z - p.z);
  s.d -= dt * .55; s.m.material.opacity = Math.max(0, s.d); s.m.scale.setScalar(.85 + .15 * Math.max(0, s.d));
  swishT -= dt; if (swishT <= 0) { swish(.06); swishT = .16; }
  if (Math.random() < .6) spawn(bubbleTex, s.pos, 2, { size: .12, spread: .22, up: .5, life: .9 });
  if (s.d <= 0) { s.m.visible = false; s.room.sDone++; spawn(starTex, s.pos, 14, { size: .2, spread: .35, up: 1.2, life: 1 }); sClean(); addCoins(10); pop(Math.random() < .5 ? 'img/ttl_harika.png' : 'img/ttl_piril.png'); updHUD(); scrubHeld = false; scrubB.classList.remove('held'); }
}
function trashUpdate(dt) {
  const p = P.o.position;
  for (const t of TRASH) {
    if (t.got) { if (t.t < 1) { t.t += dt * 3; t.o.position.lerp(new T.Vector3(p.x, 1.1, p.z), Math.min(1, dt * 12)); t.o.scale.setScalar(Math.max(.01, 1 - t.t)); if (t.t >= 1) t.o.visible = false; } continue; }
    if (Math.hypot(t.o.position.x - p.x, t.o.position.z - p.z) < .55) { t.got = true; t.room.tDone++; G.trashGot++; sPick(); addCoins(5); spawn(starTex, t.o.position.clone().setY(.3), 5, { size: .12 }); G.combo++; G.comboT = 2.2; if (G.combo >= 3) { pop('img/ttl_kombo.png'); addCoins(10); G.combo = 0; } updHUD(); }
  }
  if (G.comboT > 0) { G.comboT -= dt; if (G.comboT <= 0) G.combo = 0; }
}
function sampleRooms() {
  for (const r of ROOMS) { if (r.done) continue; const a = dirtSum(r); r.floorP = clamp(1 - a / r.a0, 0, 1);
    if (r.floorP >= .93 && r.dirtMesh.material.opacity === 1) { r.dirtMesh.material.opacity = .999; }
    if (roomPct(r) >= 100) { r.done = true; r.dirtMesh.visible = false; r.floorMesh.material.roughness = .18; r.floorMesh.material.needsUpdate = true; sRoom(); pop('img/ttl_odatamam.png'); addCoins(25);
      const cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2; for (let i = 0; i < 26; i++) spawn(starTex, new T.Vector3(rnd(r.x0 + .3, r.x1 - .3), rnd(.1, 1.6), rnd(r.z0 + .3, r.z1 - .3)), 1, { size: .25, spread: .1, up: .5, life: 1.4 });
      const next = ROOMS.find(q => !q.done); if (next) hint(`${r.name} tertemiz! Sıradaki: ${next.name}`, 3); }
  }
  updHUD(); if (!G.done && ROOMS.every(r => r.done)) { G.done = true; setTimeout(showResult, 1500); }
}
function camUpdate(dt) {
  const p = P.o.position; const tgt = new T.Vector3(p.x, 0, p.z).add(CAM_OFF); camPos.lerp(tgt, Math.min(1, dt * 4)); cam.position.copy(camPos);
  camLook.lerp(new T.Vector3(p.x, .9, p.z - .4), Math.min(1, dt * 6)); cam.lookAt(camLook);
  sun.position.set(p.x - 4, 14, p.z + 9); sun.target.position.set(p.x, 0, p.z); fill.position.set(p.x, 3.5, p.z + 1);
  // görüşü kapatan duvarları saydamlaştır
  const hits = new Set(); [1.0, .3].forEach(h => { const tp = new T.Vector3(p.x, h, p.z), dir = tp.clone().sub(cam.position); const dist = dir.length(); ray.set(cam.position, dir.normalize()); ray.far = dist - .3; ray.intersectObjects(FADERS, false).forEach(i => hits.add(i.object)); });
  const wallHit = new Set(); { const tp = new T.Vector3(p.x, 1, p.z), dir = tp.clone().sub(cam.position); const dist = dir.length(); ray.set(cam.position, dir.normalize()); ray.far = dist - .3; ray.intersectObjects(WALLS, false).forEach(i => wallHit.add(i.object)); }
  for (const m of WALLS) { const u = m.userData; const cut = wallHit.has(m) || (u.horiz && u.z > p.z + .1 && u.x1 > p.x - 5.5 && u.x0 < p.x + 5.5); const to = cut ? .1 : 1; u.cut += (to - u.cut) * Math.min(1, dt * 7); m.scale.y = u.cut; m.position.y = u.h * u.cut / 2; }
  for (const m of FADERS) { const to = hits.has(m) ? .1 : 1; m.material.opacity += (to - m.material.opacity) * Math.min(1, dt * 8); m.material.depthWrite = m.material.opacity > .9; m.castShadow = m.material.opacity > .5; }
}
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (state === 'play' && G) {
    G.t += dt; move(dt); scrubUpdate(dt); mopFloor(dt); trashUpdate(dt);
    const r = roomAt(P.o.position.x, P.o.position.z); if (r && r !== curRoom) { curRoom = r; updHUD(); }
    sampleT -= dt; if (sampleT <= 0) { sampleT = .35; sampleRooms(); }
    if (hintT > 0) { hintT -= dt; if (hintT <= 0) $('hint').style.opacity = 0; }
    if (popT > 0) { popT -= dt; if (popT <= 0) $('pop').classList.remove('on'); }
  } else if (state === 'menu' && G) { const t = now / 4000; cam.position.set(.5 + Math.sin(t) * 7.5, 8.5, -.5 + Math.cos(t) * 7.5); cam.lookAt(.5, 0, -.5); }
  if (G) { poseRig(dt); tickParts(dt); if (state === 'play') camUpdate(dt); TRASH.forEach(t => { if (!t.got) t.o.rotation.y += dt * .3; }); }
  R.render(scene, cam);
}

/* ---------- ekranlar ---------- */
function showResult() {
  state = 'res'; const L = G.L, tm = Math.round(G.t); const st = tm <= L.par ? 3 : tm <= L.par * 1.5 ? 2 : 1;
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
  const f = $('fade'); f.style.opacity = 1;
  $('pop').classList.remove('on'); popT = 0; setTimeout(() => { if (!fromMenu || !G || G.li !== S.lvl) buildLevel(S.lvl); curRoom = ROOMS[0]; state = 'play'; last = performance.now(); updHUD(); f.style.opacity = 0; hint('Parmağını sürükleyerek yürü — paspas yerleri siler. Lekelerin yanında OV tuşuna basılı tut!', 4.5); }, fromMenu ? 250 : 420);
}
$('lvlTxt').textContent = `Bölüm ${S.lvl + 1} · ${LEVELS[S.lvl % LEVELS.length].name}`;

/* ---------- yükleme ---------- */
Promise.all([
  loadImg('parquet', 'img/tex_parquet.jpg'), loadImg('tile', 'img/tex_tile.jpg'), loadImg('bath', 'img/tex_bath.jpg'),
  ...['smudge', 'lime', 'crayon', 'drops'].map(k => loadImg('st_' + k, `img/st_${k}.png`)), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => loadImg('fs_' + k, `img/fs_${k}.png`)),
  new Promise(res => { try { const onGl = gl => { const sc = gl.scene; sc.updateMatrixWorld(true); const bb = new T.Box3().setFromObject(sc), h = bb.max.y - bb.min.y; RIG_SRC = { sc, k: 1.72 / h, y0: -bb.min.y }; res(); };
    if (window.WORKER_GLB) { const bin = atob(WORKER_GLB), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); new T.GLTFLoader().parse(u.buffer, '', onGl, () => res()); }
    else new T.GLTFLoader().load('models/m_Worker.glb', onGl, undefined, () => res()); } catch (e) { res(); } }),
]).then(() => { buildPlayer(); buildLevel(S.lvl); requestAnimationFrame(loop); window.__ready = true; });
