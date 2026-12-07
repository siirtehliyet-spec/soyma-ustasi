/* Berber Ustası – 3D dükkan işletme oyunu (three.js r128) */
(function () {
'use strict';
const T = THREE, PI = Math.PI;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const fmt = n => Math.floor(n).toLocaleString('tr-TR');

/* ---------- kayıt ---------- */
const SKEY = 'berberUstasi1';
let S = { m: 0, lvl: 1, un: [], snd: 1, hap: 1, tut: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- ses ---------- */
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } return AC; }
function tone(f, d, type, vol, slide) {
  if (!S.snd) return; const a = ac(); if (!a) return; const t = a.currentTime;
  const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(vol || .15, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .02);
}
function snip(vol) {
  if (!S.snd) return; const a = ac(); if (!a) return; const t = a.currentTime, n = a.sampleRate * .05, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'highpass'; f.frequency.value = 3500; g.gain.value = .25 * (vol == null ? 1 : vol);
  s.buffer = b; s.connect(f); f.connect(g); g.connect(a.destination); s.start(t);
}
const coin = () => tone(rnd(1150, 1350), .09, 'square', .05, 1800);
const chime = () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, .22, 'triangle', .12), i * 90)); };
const buzz = () => tone(180, .25, 'sawtooth', .06, 90);
const hap = ms => { if (S.hap && navigator.vibrate) try { navigator.vibrate(ms || 12); } catch (e) {} };

/* ---------- sahne ---------- */
const cv = $('cv');
const R = new T.WebGLRenderer({ canvas: cv, antialias: (devicePixelRatio || 1) < 2.5 });
R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
R.outputEncoding = T.sRGBEncoding;
const scene = new T.Scene(); scene.background = new T.Color('#3b2f2a');
scene.fog = new T.Fog('#3b2f2a', 30, 60);
const cam = new T.PerspectiveCamera(42, 1, .1, 120);
scene.add(new T.HemisphereLight('#fff7ea', '#6b5446', .75));
const sun = new T.DirectionalLight('#fff1dc', .85); sun.position.set(6, 18, 8); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); const sc = sun.shadow.camera; sc.left = -16; sc.right = 16; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 50; sun.shadow.bias = -.0008;
scene.add(sun); scene.add(sun.target);
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .7 ? 46 : 36; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const M = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .8, metalness: 0 }, o || {}));
function box(w, h, d, mat, x, y, z, par) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = m.receiveShadow = true; (par || scene).add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, par, seg) { const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 16), mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; (par || scene).add(m); return m; }
function sph(r, mat, x, y, z, par) { const m = new T.Mesh(new T.SphereGeometry(r, 18, 14), mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; (par || scene).add(m); return m; }

/* ---------- metin dokuları ---------- */
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; t.userData = { c, x }; return t; }
function rrect(x, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }
function label(text, opt) {
  opt = opt || {}; const fs = opt.fs || 54, pad = 22; const meas = document.createElement('canvas').getContext('2d'); meas.font = `800 ${fs}px -apple-system,Segoe UI,Roboto,sans-serif`;
  const w = Math.ceil(meas.measureText(text).width + pad * 2), h = fs + pad;
  const tex = canvasTex(w, h, (x) => { x.font = meas.font; x.textAlign = 'center'; x.textBaseline = 'middle'; if (opt.bg !== null) { x.fillStyle = opt.bg || '#fff'; rrect(x, 2, 2, w - 4, h - 4, h / 2 - 2); x.fill(); } x.fillStyle = opt.col || '#2B2320'; x.fillText(text, w / 2, h / 2 + 3); });
  const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, depthTest: false, transparent: true })); const k = (opt.size || .5) / h * 1; sp.scale.set(w * k, h * k, 1); sp.renderOrder = 10; return sp;
}

/* ---------- seviyeler / renkler ---------- */
const THEMES = [
  { a: '#f3ebdd', b: '#2f2a28', wall: '#7fb6c9', trim: '#5c93a8', name: 'Mahalle Berberi' },
  { a: '#e9dfd0', b: '#6b3b2a', wall: '#d9a46b', trim: '#a8743f', name: 'Çarşı Berberi' },
  { a: '#eef1f4', b: '#203a5c', wall: '#9fb7d8', trim: '#5d7ba8', name: 'AVM Kuaför' },
  { a: '#f2ece0', b: '#1c1c1c', wall: '#c9b27a', trim: '#8f7a43', name: 'Lüks Salon' },
];
const theme = () => THEMES[(S.lvl - 1) % THEMES.length];
const incomeK = () => Math.pow(2, S.lvl - 1);
const costK = () => Math.pow(2.2, S.lvl - 1);

/* ---------- harita ---------- */
const ROOMS = {
  r1: { x0: -6, x1: 6, z0: -8, z1: 4 },
  r2: { x0: 6, x1: 14, z0: -8, z1: 4 },
  r3: { x0: -6, x1: 14, z0: -16, z1: -8 },
};
const GAPS = { r2: { x0: 5.4, x1: 6.6, z0: -3.6, z1: -.4 }, r3: { x0: 1.6, x1: 4.4, z0: -8.6, z1: -7.4 } };
const STREET = { x0: -3, x1: 3, z0: 3.4, z1: 8 };
const WP = { street: new T.Vector3(0, 0, 9), door: new T.Vector3(0, 0, 4.6), hall: new T.Vector3(0, 0, 1.2), g2: new T.Vector3(6, 0, -2), r2c: new T.Vector3(9, 0, -2), g3: new T.Vector3(3, 0, -8), r3c: new T.Vector3(3, 0, -11) };

/* Açılacaklar listesi: sırayla gelir */
const UNLOCKS = [
  { id: 'bench', name: 'Bekleme koltuğu', cost: 30, room: 'r1', pos: [-4.4, 0] },
  { id: 'c2', name: '2. koltuk', cost: 60, room: 'r1', pos: [-.6, -6] },
  { id: 'decor', name: 'Ayna & dekor', sub: 'Kazanç +%25', cost: 120, room: 'r1', pos: [3.6, -6] },
  { id: 'b1', name: 'Berber çırağı', sub: '1. koltukta keser', cost: 180, room: 'r1', pos: [-2.4, -3.2], staff: 1 },
  { id: 'r2', name: 'Yeni bölüm', sub: 'Yan salon', cost: 260, room: 'r1', pos: [4.6, -2], expand: 1 },
  { id: 'c3', name: '3. koltuk', cost: 220, room: 'r2', pos: [8.2, -6] },
  { id: 'cash', name: 'Kasiyer', sub: 'Parayı o toplar', cost: 300, room: 'r1', pos: [1.2, 1.4], staff: 1 },
  { id: 'c4', name: '4. koltuk', cost: 360, room: 'r2', pos: [11.6, -6] },
  { id: 'b2', name: 'Berber çırağı', sub: '2. koltukta keser', cost: 420, room: 'r1', pos: [.8, -3.2], staff: 1 },
  { id: 'wash', name: 'Yıkama yeri', sub: 'Kazanç +%30', cost: 480, room: 'r2', pos: [11.8, 1.4] },
  { id: 'shoe', name: 'Hızlı ayakkabı', sub: 'Daha hızlı yürü', cost: 260, room: 'r2', pos: [8.2, 1.6] },
  { id: 'b3', name: 'Berber çırağı', sub: '3. koltukta keser', cost: 600, room: 'r2', pos: [9.6, -3.2], staff: 1 },
  { id: 'r3', name: 'VIP salon', sub: 'Kazanç x2', cost: 900, room: 'r1', pos: [3, -7], expand: 1 },
  { id: 'c5', name: 'VIP koltuk', cost: 700, room: 'r3', pos: [-1.5, -13.5] },
  { id: 'scis', name: 'Altın makas', sub: 'Daha hızlı kes', cost: 650, room: 'r2', pos: [12, -2.6] },
  { id: 'b4', name: 'Berber çırağı', sub: '4. koltukta keser', cost: 800, room: 'r2', pos: [12.8, -3.2], staff: 1 },
  { id: 'c6', name: 'VIP koltuk', cost: 1000, room: 'r3', pos: [5.5, -13.5] },
  { id: 'b5', name: 'VIP berber', sub: 'VIP koltuklarda keser', cost: 1300, room: 'r3', pos: [2, -11], staff: 1 },
  { id: 'next', name: 'YENİ ŞUBE', sub: 'Kazanç x2', cost: 3000, room: 'r1', pos: [0, 6.4] },
];
const has = id => S.un.indexOf(id) >= 0;

/* ---------- dünya kurulumu ---------- */
let world = null; // sahne kökü (şube değişince yeniden kurulur)
let chairs = [], bench = null, register = null, washSpot = null, pads = [], staff = [], customers = [], fx = [], walls = {};
let player = null; let SOLIDS = []; // oyuncunun içinden geçemeyeceği eşyalar [x, z, yarıGen, yarıDer]
const floorTex = {};
function tileTex(a, b) {
  const k = a + b; if (floorTex[k]) return floorTex[k];
  const t = canvasTex(128, 128, (x) => { x.fillStyle = a; x.fillRect(0, 0, 128, 128); x.fillStyle = b; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); x.strokeStyle = 'rgba(0,0,0,.08)'; x.lineWidth = 2; x.strokeRect(0, 0, 128, 128); });
  t.wrapS = t.wrapT = T.RepeatWrapping; return (floorTex[k] = t);
}
function woodTex() { const t = canvasTex(256, 64, (x) => { x.fillStyle = '#b98252'; x.fillRect(0, 0, 256, 64); for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#a9744a' : '#c48d5c'; x.fillRect(0, i * 16, 256, 15); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect((i * 97) % 256, i * 16, 2, 16); } }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; }

function roomFloor(r, open) {
  const w = r.x1 - r.x0, d = r.z1 - r.z0, th = theme();
  const tex = tileTex(th.a, th.b).clone(); tex.needsUpdate = true; tex.repeat.set(w / 2, d / 2);
  const m = new T.Mesh(new T.PlaneGeometry(w, d), open ? new T.MeshStandardMaterial({ map: tex, roughness: .55 }) : M('#5b4d45'));
  m.rotation.x = -PI / 2; m.position.set((r.x0 + r.x1) / 2, .01, (r.z0 + r.z1) / 2); m.receiveShadow = true; world.add(m); return m;
}
function wall(x0, z0, x1, z1, h, mat, key) {
  const len = Math.hypot(x1 - x0, z1 - z0), m = box(len, h, .3, mat, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, world); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
  if (key) (walls[key] = walls[key] || []).push(m); return m;
}

function buildWorld(keep) {
  const old = keep ? customers.slice() : null;
  if (world) { scene.remove(world); world.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  world = new T.Group(); scene.add(world); SOLIDS = []; chairs = []; pads = []; staff = []; customers = []; if (!keep) spawnT = .6; walls = {}; fx = [];
  const th = theme(), wm = M(th.wall), tm = M(th.trim), low = M(th.wall, { transparent: true, opacity: .55 });
  // dış zemin
  const g = new T.Mesh(new T.PlaneGeometry(80, 80), new T.MeshStandardMaterial({ map: (() => { const t = canvasTex(128, 128, (c) => { c.fillStyle = '#b9b1a5'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#a39a8d'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.strokeRect((i % 2) * 32, i * 32, 64, 32); c.strokeRect((i % 2) * 32 + 64, i * 32, 64, 32); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(30, 30); return t; })(), roughness: .95 })); g.rotation.x = -PI / 2; g.position.y = -.01; g.receiveShadow = true; world.add(g);
  const street = new T.Mesh(new T.PlaneGeometry(30, 6), M('#8a8f96')); street.rotation.x = -PI / 2; street.position.set(4, 0, 8); street.receiveShadow = true; world.add(street);
  for (let i = -4; i < 6; i++) box(1.6, .02, .2, M('#f2f2f2'), i * 3 + 1, .02, 8.6, world);
  roomFloor(ROOMS.r1, 1); roomFloor(ROOMS.r2, has('r2')); roomFloor(ROOMS.r3, has('r3'));
  // duvarlar: arka yüksek, yanlar orta, ön alçak (kamera görsün)
  const H = 2.6, Hs = 1.6, Hf = .5;
  // r1
  wall(-6, -8, 1.6, -8, H, wm, 'r1b'); wall(4.4, -8, 6, -8, H, wm, 'r1b'); if (!has('r3')) wall(1.6, -8, 4.4, -8, H, wm, 'g3');
  wall(-6, -8, -6, 4, Hs, wm); wall(-6, 4, -1.4, 4, Hf, low); wall(1.4, 4, 6, 4, Hf, low);
  wall(6, -8, 6, -3.6, Hs, wm); wall(6, -.4, 6, 4, Hs, wm); if (!has('r2')) wall(6, -3.6, 6, -.4, Hs, wm, 'g2');
  // r2 (kilitliyse dış duvar yine de çizilir, içi karanlık)
  wall(6, -8, 14, -8, H, wm); wall(14, -8, 14, 4, Hs, wm); wall(6, 4, 14, 4, Hf, low);
  // r3
  wall(-6, -16, 14, -16, H, wm); wall(-6, -16, -6, -8, Hs, wm); wall(14, -16, 14, -8, Hs, wm);
  // tabela + berber direği
  const sign = new T.Mesh(new T.PlaneGeometry(5, 1.1), new T.MeshBasicMaterial({ map: canvasTex(512, 112, (x) => { x.fillStyle = '#2B2320'; rrect(x, 0, 0, 512, 112, 20); x.fill(); x.fillStyle = '#FFC93C'; x.font = '900 64px -apple-system,Segoe UI,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BERBER', 256, 60); }) }));
  sign.position.set(3, 2.25, -7.82); world.add(sign);
  const poleTex = canvasTex(64, 128, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = ['#e23b3b', '#fff', '#2f6fd6', '#fff'][i % 4]; x.beginPath(); x.moveTo(0, i * 32 - 32); x.lineTo(64, i * 32); x.lineTo(64, i * 32 + 16); x.lineTo(0, i * 32 - 16); x.fill(); } });
  poleTex.wrapT = T.RepeatWrapping; const pole = cyl(.16, .16, 1.4, new T.MeshStandardMaterial({ map: poleTex }), 1.9, 1.1, 4.3, world); pole.userData.spin = poleTex;
  cyl(.2, .2, .12, M('#ccc', { metalness: .6, roughness: .3 }), 1.9, .36, 4.3, world); cyl(.2, .2, .12, M('#ccc', { metalness: .6, roughness: .3 }), 1.9, 1.84, 4.3, world);
  world.userData.pole = poleTex;
  // VIP zemin halısı
  if (has('r3')) { const c = new T.Mesh(new T.PlaneGeometry(12, 4), M('#7b1e2b')); c.rotation.x = -PI / 2; c.position.set(2, .02, -12); c.receiveShadow = true; world.add(c); }
  // kilitli bölüm üstüne "İNŞAAT" yazısı
  ['r2', 'r3'].forEach(id => { if (!has(id)) { const r = ROOMS[id]; const sp = label(id === 'r2' ? 'YAN SALON' : 'VIP SALON', { bg: '#FFC93C', size: .9 }); sp.position.set((r.x0 + r.x1) / 2, 1.6, (r.z0 + r.z1) / 2); world.add(sp); } });

  // koltuklar
  const chairDefs = [{ id: 'c1', p: [-4, -6], free: 1 }, { id: 'c2', p: [-.6, -6] }, { id: 'c3', p: [8.2, -6] }, { id: 'c4', p: [11.6, -6] }, { id: 'c5', p: [-1.5, -13.5], vip: 1 }, { id: 'c6', p: [5.5, -13.5], vip: 1 }];
  chairDefs.forEach((d, i) => { if (d.free || has(d.id)) chairs.push(makeChair(d, i)); });
  if (has('decor')) makeDecor();
  register = makeRegister(3.6, 1.4);
  if (has('bench')) bench = makeBench(-4.4, 0); else bench = null;
  if (has('wash')) washSpot = makeWash(11.8, 1.4); else washSpot = null;
  // personel
  if (has('b1')) addStaff('barber', 0); if (has('b2')) addStaff('barber', 1); if (has('b3')) addStaff('barber', 2); if (has('b4')) addStaff('barber', 3);
  if (has('b5')) { addStaff('barber', 4, true); addStaff('barber', 5, true); }
  if (has('cash')) addStaff('cash');
  decorate();
  if (old) old.forEach(c => { world.add(c.p.o); customers.push(c);
    if (c.slot === 'chair') { const ch = chairs.find(x => x.id === c.target.id); if (ch) { ch.occ = c; c.target = ch; } else { c.slot = null; leave(c); } }
    else if (c.slot === 'bench') { const i = c.target.idx; if (bench && bench.seats[i]) { bench.seats[i].occ = c; c.target = bench.seats[i]; } else leave(c); } });
  // oyuncu
  if (!player) { player = makePerson({ shirt: '#f4f1ea', vest: '#2B2320', skin: '#f0c29b', hair: '#2b2320', style: 2, must: 1, tool: 1, pants: '#2B2320' }); player.v = new T.Vector3(); }
  world.add(player.o); player.o.position.set(0, 0, 1.5);
  refreshPads(); updateHud();
}

function makeChair(d, i) {
  const g = new T.Group(); g.position.set(d.p[0], 0, d.p[1]); world.add(g); SOLIDS.push([d.p[0], d.p[1], .68, .62]);
  const red = M(d.vip ? '#c9a227' : '#b3262e', d.vip ? { metalness: .5, roughness: .35 } : {}), chrome = M('#cfd3d8', { metalness: .7, roughness: .25 });
  cyl(.45, .55, .12, chrome, 0, .06, 0, g); cyl(.1, .1, .5, chrome, 0, .35, 0, g);
  box(1.1, .25, 1, red, 0, .7, .05, g); box(1.1, 1, .22, red, 0, 1.25, -.42, g); box(.18, .3, .9, red, -.55, .95, .05, g); box(.18, .3, .9, red, .55, .95, .05, g);
  box(.9, .1, .3, chrome, 0, .3, .6, g);
  // ayna
  const mir = box(1.4, 1.4, .08, M('#d8eef5', { metalness: .3, roughness: .1 }), 0, 1.9, -1.85, g); box(1.55, 1.55, .06, M(d.vip ? '#c9a227' : '#5a4034'), 0, 1.9, -1.9, g);
  // ilerleme halkası
  const ring = new T.Mesh(new T.RingGeometry(.32, .44, 32, 1, 0, .001), new T.MeshBasicMaterial({ color: '#46b35a', side: T.DoubleSide, depthTest: false })); ring.position.set(0, 2.6, 0); ring.renderOrder = 9; ring.visible = false; g.add(ring);
  const ringBg = new T.Mesh(new T.CircleGeometry(.46, 32), new T.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true, opacity: .9 })); ringBg.position.set(0, 2.6, -.01); ringBg.renderOrder = 8; ringBg.visible = false; g.add(ringBg);
  return { id: d.id, i, g, pos: new T.Vector3(d.p[0], 0, d.p[1] + .1), work: new T.Vector3(d.p[0] + 1.1, 0, d.p[1] + .7), vip: !!d.vip, occ: null, ring, ringBg, staff: null };
}
function makeDecor() {
  const pl = (x, z) => { const g = new T.Group(); g.position.set(x, 0, z); world.add(g); cyl(.3, .24, .5, M('#c2703d'), 0, .25, 0, g); for (let i = 0; i < 6; i++) { const l = sph(.28, M('#3f8a3a'), Math.cos(i) * .18, .7 + (i % 3) * .18, Math.sin(i) * .18, g); l.scale.set(1, 1.4, 1); } };
  pl(-5.4, -7.4); pl(5.4, -7.4); pl(-5.4, 3.3);
  const fr = box(.06, 1, 1.6, M('#2B2320'), -5.82, 1.05, -1.3, world); const pic = new T.Mesh(new T.PlaneGeometry(1.4, .8), new T.MeshBasicMaterial({ map: canvasTex(160, 90, (x) => { const gr = x.createLinearGradient(0, 0, 160, 90); gr.addColorStop(0, '#ffd34d'); gr.addColorStop(1, '#e85d3c'); x.fillStyle = gr; x.fillRect(0, 0, 160, 90); x.fillStyle = '#2B2320'; x.font = '900 34px sans-serif'; x.textAlign = 'center'; x.fillText('✂ USTA', 80, 58); }) })); pic.position.set(-5.78, 1.05, -1.3); pic.rotation.y = PI / 2; world.add(pic);
}
function makeRegister(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g);
  box(2.2, 1, 1, M('#5a4034'), 0, .5, 0, g); box(2.3, .1, 1.1, M('#7a5848'), 0, 1.03, 0, g);
  box(.7, .45, .5, M('#2B2320'), .5, 1.3, -.1, g); box(.55, .25, .05, M('#7fe08a', { emissive: '#3a9a46', emissiveIntensity: .6 }), .5, 1.38, .16, g);
  const stack = new T.Group(); stack.position.set(-.45, 1.08, .1); g.add(stack);
  const spot = box(1.6, .03, 1.2, M('#46b35a', { transparent: true, opacity: .35 }), 0, .02, 1.3, g); spot.castShadow = false;
  return { g, stack, money: 0, bills: [], pos: new T.Vector3(x, 0, z + 1.3) };
}
function makeBench(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g);
  const leather = M('#6b4a3a'); box(1, .45, 3.6, leather, 0, .3, 0, g); box(.3, .8, 3.6, leather, -.45, .75, 0, g);
  return { g, seats: [-1.15, 0, 1.15].map((dz, idx) => ({ idx, pos: new T.Vector3(x + .1, 0, z + dz), occ: null })) };
}
function makeWash(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g);
  box(1.3, .9, 1, M('#e9eef2'), 0, .45, 0, g); const basin = cyl(.4, .3, .2, M('#ffffff', { roughness: .2 }), 0, .95, -.1, g);
  cyl(.04, .04, .5, M('#cfd3d8', { metalness: .7 }), 0, 1.2, -.42, g);
  return { g, pos: new T.Vector3(x - 1, 0, z + .2), busy: null };
}

/* ---------- süslemeler: dükkan içi ve sokak ---------- */
function shelf(x, z, rotY, par) {
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rotY || 0; (par || world).add(g);
  const wood = M('#8a5a3a'); box(1.8, .08, .4, wood, 0, 1.3, 0, g); box(1.8, .08, .4, wood, 0, 1.8, 0, g);
  const cols = ['#e23b3b', '#2f6fd6', '#46b35a', '#ffc93c', '#8a6ccf', '#ff8a3d'];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const h = rnd(.22, .34); const b = cyl(.06, .07, h, M(cols[(i + r * 2) % 6], { roughness: .35 }), -.7 + i * .28, 1.34 + r * .5 + h / 2, 0, g, 10); cyl(.03, .03, .06, M('#2B2320'), 0, h / 2 + .03, 0, b, 8); }
  return g;
}
function plant(x, z, s, par) { SOLIDS.push([x, z, .32 * (s || 1), .32 * (s || 1)]); const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s || 1); (par || world).add(g); cyl(.28, .22, .45, M('#c2703d'), 0, .22, 0, g); for (let i = 0; i < 7; i++) { const l = sph(.24, M(i % 2 ? '#3f8a3a' : '#4fa24a'), Math.cos(i * 1.7) * .16, .62 + (i % 3) * .16, Math.sin(i * 1.7) * .16, g); l.scale.set(1, 1.5, 1); } return g; }
function trolley(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g); SOLIDS.push([x, z, .36, .28]); const ch = M('#cfd3d8', { metalness: .6, roughness: .3 });
  cyl(.03, .03, .9, ch, 0, .45, 0, g, 6); box(.6, .05, .45, M('#2B2320'), 0, .9, 0, g); box(.6, .05, .45, M('#2B2320'), 0, .5, 0, g);
  cyl(.05, .06, .2, M('#2f6fd6', { roughness: .3 }), -.18, 1.02, 0, g, 8); cyl(.05, .06, .16, M('#e23b3b', { roughness: .3 }), -.04, 1, .08, g, 8);
  box(.18, .06, .1, M('#2B2320'), .16, .96, -.05, g); cyl(.02, .02, .25, M('#2B2320'), .16, 1.03, .06, g, 6); // fön makinesi
  box(.3, .06, .2, M('#f4f1ea'), .1, .56, 0, g); // havlu
}
function poster(x, y, z, title, hue, ry) {
  const tex = canvasTex(160, 200, (c) => { c.fillStyle = '#fbf6ec'; c.fillRect(0, 0, 160, 200); c.fillStyle = hue; c.fillRect(0, 0, 160, 34); c.fillStyle = '#fff'; c.font = '800 20px sans-serif'; c.textAlign = 'center'; c.fillText(title, 80, 24);
    c.fillStyle = '#f0c29b'; c.beginPath(); c.arc(80, 112, 40, 0, PI * 2); c.fill(); c.fillStyle = '#2B2320'; c.beginPath(); c.arc(80, 100, 42, PI, 0); c.fill();
    if (title === 'FADE') { c.fillRect(38, 100, 8, 24); c.fillRect(114, 100, 8, 24); } if (title === 'KLASİK') { c.beginPath(); c.moveTo(40, 96); c.quadraticCurveTo(80, 50, 124, 90); c.fill(); }
    if (title === 'SAKAL') { c.beginPath(); c.arc(80, 128, 34, 0, PI); c.fill(); }
    c.fillStyle = '#2B2320'; c.beginPath(); c.arc(66, 112, 4, 0, PI * 2); c.arc(94, 112, 4, 0, PI * 2); c.fill(); });
  const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; world.add(g); const m = new T.Mesh(new T.PlaneGeometry(.8, 1), new T.MeshBasicMaterial({ map: tex })); m.position.z = .03; g.add(m); box(.88, 1.08, .04, M('#2B2320'), 0, 0, 0, g); return g;
}
function clock(x, y, z) {
  const tex = canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 60, 0, PI * 2); c.fill(); c.lineWidth = 8; c.strokeStyle = '#2B2320'; c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 26); c.moveTo(64, 64); c.lineTo(92, 74); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; c.fillStyle = '#2B2320'; c.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6); } });
  const m = new T.Mesh(new T.CircleGeometry(.4, 24), new T.MeshBasicMaterial({ map: tex })); m.position.set(x, y, z); world.add(m);
}
function shopFront(x, z, w, name, awning, wallC) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g);
  box(w, 3.2, 3, M(wallC), 0, 1.6, -1.5, g);
  box(w - .8, 1.4, .05, M('#bfe2ee', { roughness: .1, metalness: .2 }), 0, 1.2, .02, g);
  const aw = box(w, .12, 1.2, M(awning), 0, 2.6, .5, g); aw.rotation.x = .3;
  for (let i = 0; i < Math.floor(w / .6); i++) box(.3, .14, 1.22, M('#ffffff'), -w / 2 + .3 + i * .6, 2.61, .5, g).rotation.x = .3;
  const sign = new T.Mesh(new T.PlaneGeometry(w - .6, .6), new T.MeshBasicMaterial({ map: canvasTex(320, 64, (c) => { c.fillStyle = '#2B2320'; c.fillRect(0, 0, 320, 64); c.fillStyle = '#fff'; c.font = '800 36px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, 160, 34); }) }));
  sign.position.set(0, 3, .03); g.add(sign);
}
function lampPost(x, z) { const p = M('#2B2320'); cyl(.06, .08, 3, p, x, 1.5, z, world, 8); const l = sph(.22, M('#fff3c4', { emissive: '#ffd36b', emissiveIntensity: .8 }), x, 3.05, z, world); l.castShadow = false; }
function tree(x, z) { cyl(.12, .16, 1.2, M('#7a5232'), x, .6, z, world, 8); const c = sph(.9, M('#4fa24a'), x, 1.9, z, world); c.scale.set(1, 1.15, 1); sph(.6, M('#3f8a3a'), x + .4, 1.6, z + .2, world); }
function decorate() {
  // sokak: kaldırım, komşu dükkanlar, lamba, ağaç
  const walk = new T.Mesh(new T.PlaneGeometry(40, 2.6), M('#d8d2c8')); walk.rotation.x = -PI / 2; walk.position.set(4, .005, 5.4); walk.receiveShadow = true; world.add(walk);
  shopFront(-10.5, 4, 8, 'FIRIN', '#e85d3c', '#f2d9b5'); shopFront(19, 4, 8, 'MARKET', '#3fae4f', '#dfe7ee');
  lampPost(-4.6, 6.4); lampPost(7.5, 6.4); tree(-7.2, 6.2); tree(15.2, 6.2);
  SOLIDS.push([10, 6.2, .95, .3], [-4.6, 6.4, .15, .15], [7.5, 6.4, .15, .15]); const ob = new T.Group(); ob.position.set(10, 0, 6.2); world.add(ob); box(1.8, .1, .5, M('#8a5a3a'), 0, .5, 0, ob); box(1.8, .5, .1, M('#8a5a3a'), 0, .8, -.25, ob); box(.1, .5, .5, M('#2B2320'), -.8, .25, 0, ob); box(.1, .5, .5, M('#2B2320'), .8, .25, 0, ob);
  // giriş paspası
  const mat = new T.Mesh(new T.PlaneGeometry(2.2, 1.1), new T.MeshBasicMaterial({ map: canvasTex(220, 110, (c) => { c.fillStyle = '#7b1e2b'; c.fillRect(0, 0, 220, 110); c.strokeStyle = '#ffc93c'; c.lineWidth = 6; c.strokeRect(8, 8, 204, 94); c.fillStyle = '#ffc93c'; c.font = '800 30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HOŞ GELDİN', 110, 58); }) }));
  mat.rotation.x = -PI / 2; mat.position.set(0, .02, 3.1); world.add(mat);
  // salon içi
  shelf(-5.65, -3.6, PI / 2); clock(-2.3, 2.2, -7.82); poster(-5.8, 1.3, .9, 'FADE', '#2f6fd6', PI / 2); 
  plant(5.35, 3.3, .9); plant(-5.35, -7.3, .9);
  const rack = new T.Group(); rack.position.set(-5.3, 0, 3.2); world.add(rack); cyl(.04, .05, 1.9, M('#2B2320'), 0, .95, 0, rack, 6); sph(.18, M('#c0577a'), .14, 1.65, 0, rack).scale.set(1, 1.6, .6); sph(.16, M('#3a9ab8'), -.12, 1.55, .05, rack).scale.set(1, 1.7, .6);
  SOLIDS.push([-4.4, 2.5, .4, .4], [-5.3, 3.2, .25, .25]); const tb = new T.Group(); tb.position.set(-4.4, 0, 2.5); world.add(tb); cyl(.35, .35, .06, M('#8a5a3a'), 0, .55, 0, tb); cyl(.05, .05, .55, M('#2B2320'), 0, .27, 0, tb, 6); box(.3, .02, .22, M('#e23b3b'), -.08, .6, 0, tb).rotation.y = .3; box(.3, .02, .22, M('#2f6fd6'), .08, .62, .04, tb).rotation.y = -.2;
  chairs.forEach(ch => { if (ch.id === 'c1' || ch.id === 'c2') trolley(ch.pos.x - .95, ch.pos.z - 1); });
  if (has('r2')) { shelf(13.65, -3.2, -PI / 2); plant(13.3, 3.3, .9); poster(9.9, 1.8, -7.8, 'KLASİK', '#e85d3c'); chairs.forEach(ch => { if (ch.id === 'c3' || ch.id === 'c4') trolley(ch.pos.x - .95, ch.pos.z - 1); }); }
  if (has('r3')) {
    poster(-3.6, 1.8, -15.8, 'SAKAL', '#c9a227'); plant(-5.3, -15.3, 1.1); plant(13.3, -15.3, 1.1);
    SOLIDS.push([10.5, -12, 1.6, .6]); const sofa = new T.Group(); sofa.position.set(10.5, 0, -12); world.add(sofa); const vel = M('#7b1e2b'); box(3, .45, 1, vel, 0, .35, 0, sofa); box(3, .7, .3, vel, 0, .8, -.4, sofa); box(.3, .6, 1, vel, -1.4, .55, 0, sofa); box(.3, .6, 1, vel, 1.4, .55, 0, sofa);
    const tv = box(2, 1.1, .08, M('#111', { roughness: .2 }), 10.5, 2, -15.8, world); const scr = new T.Mesh(new T.PlaneGeometry(1.85, .95), new T.MeshBasicMaterial({ color: '#3a9ab8' })); scr.position.set(10.5, 2, -15.75); world.add(scr);
  }
}

/* ---------- karakterler ---------- */
const HAIRC = ['#2b2320', '#5a3a22', '#8a5a2b', '#c26a2a', '#e0b040', '#1e1e1e', '#7a7a7a'];
const SHIRTS = ['#e85d3c', '#3fae4f', '#6c8f3e', '#c0577a', '#8a6ccf', '#e0a030', '#3a9ab8', '#d9534f'];
const SKINS = ['#f0c29b', '#d9a27c', '#c98b64', '#a86e4b', '#e8b48c'];
function makePerson(o) {
  // tatlı, yuvarlak hatlı karakter: büyük kafa, küçük gövde (reklam oyunları tarzı)
  const g = new T.Group(), body = new T.Group(); g.add(body);
  const shirt = M(o.shirt, { roughness: .7 }), skin = M(o.skin, { roughness: .6 }), pants = M(o.pants || '#3a3f4a'), hair = M(o.hair, { roughness: .9 }), shoe = M(o.shoe || '#2a2523');
  const legGeo = new T.CylinderGeometry(.11, .1, .42, 10); legGeo.translate(0, -.21, 0);
  const legL = new T.Mesh(legGeo, pants), legR = new T.Mesh(legGeo, pants); legL.position.set(-.13, .5, 0); legR.position.set(.13, .5, 0);
  [legL, legR].forEach(l => { l.castShadow = true; body.add(l); const f = box(.17, .1, .28, shoe, 0, -.44, .05, l); f.castShadow = true; });
  const torso = new T.Mesh(new T.SphereGeometry(.34, 18, 14), shirt); torso.scale.set(1, 1.15, .85); torso.position.y = .86; torso.castShadow = true; body.add(torso);
  if (o.vest) { const v = new T.Mesh(new T.SphereGeometry(.345, 18, 14, 0, PI * 2, 0, PI * .78), M(o.vest)); v.scale.set(1.01, 1.12, .87); v.position.y = .87; body.add(v); box(.08, .5, .04, M('#f4f1ea'), 0, .9, .3, body); }
  if (o.apron) { const a = new T.Mesh(new T.CylinderGeometry(.3, .36, .55, 16, 1, true, -PI / 2.2, PI / 1.1), M(o.apron === 1 ? '#f4f1ea' : o.apron, { side: T.DoubleSide })); a.position.y = .78; body.add(a); }
  const armGeo = new T.CylinderGeometry(.075, .07, .42, 8); armGeo.translate(0, -.2, 0);
  const armL = new T.Mesh(armGeo, shirt), armR = new T.Mesh(armGeo, shirt); armL.position.set(-.36, 1.08, 0); armR.position.set(.36, 1.08, 0); armL.rotation.z = .18; armR.rotation.z = -.18;
  [armL, armR].forEach(a => { a.castShadow = true; body.add(a); sph(.085, skin, 0, -.44, 0, a); });
  if (o.tool) { const sc = new T.Group(); sc.position.set(0, -.5, .06); armR.add(sc); box(.03, .02, .22, M('#cfd3d8', { metalness: .8, roughness: .2 }), .02, 0, .1, sc).rotation.y = .25; box(.03, .02, .22, M('#cfd3d8', { metalness: .8, roughness: .2 }), -.02, 0, .1, sc).rotation.y = -.25; }
  // kafa
  const headG = new T.Group(); headG.position.y = 1.5; body.add(headG);
  const head = sph(.36, skin, 0, 0, 0, headG); head.scale.set(1, .98, .95);
  sph(.08, skin, -.35, -.02, 0, headG).scale.set(.6, 1, 1); sph(.08, skin, .35, -.02, 0, headG).scale.set(.6, 1, 1); // kulak
  sph(.06, skin, 0, -.06, .34, headG).scale.set(1, .9, .8); // burun
  const white = M('#ffffff', { roughness: .3 }), pup = M('#1d1d1d', { roughness: .3 });
  [-.13, .13].forEach(x => { const e = sph(.07, white, x, .05, .3, headG); e.scale.set(1, 1.15, .6); sph(.042, pup, x, .045, .345, headG).scale.set(1, 1.1, .6); });
  const brow = M(o.hair); [-.13, .13].forEach(x => { const b = box(.13, .025, .03, brow, x, .16, .33, headG); b.rotation.z = x > 0 ? -.12 : .12; b.castShadow = false; });
  const mouth = new T.Mesh(new T.TorusGeometry(.065, .014, 6, 12, PI), M('#7a2e2e')); mouth.rotation.z = PI; mouth.position.set(0, -.15, .33); headG.add(mouth);
  [-.21, .21].forEach(x => { const c = sph(.05, M('#ff8a8a', { transparent: true, opacity: .45 }), x, -.08, .3, headG); c.scale.z = .3; c.castShadow = false; });
  if (o.must) { const m = new T.Mesh(new T.TorusGeometry(.08, .028, 6, 12, PI), hair); m.position.set(0, -.11, .34); headG.add(m); }
  if (o.beard) { const b = new T.Mesh(new T.SphereGeometry(.33, 16, 10, 0, PI * 2, PI * .52, PI * .4), hair); b.position.set(0, -.02, .03); headG.add(b); }
  if (o.glasses) { const gm = M('#1d1d1d'); [-.13, .13].forEach(x => { const r = new T.Mesh(new T.TorusGeometry(.085, .015, 6, 16), gm); r.position.set(x, .05, .36); headG.add(r); }); box(.1, .015, .015, gm, 0, .06, .37, headG); }
  // saç: düzgün kısım (kalır) + dağınık kısım (kesilir)
  const hairG = new T.Group(); headG.add(hairG); const st = o.style == null ? (Math.random() * 4) | 0 : o.style;
  const capA = new T.Mesh(new T.SphereGeometry(.38, 20, 12, 0, PI * 2, 0, PI * .5), hair); capA.position.y = .02; capA.rotation.x = -.15; capA.castShadow = true; hairG.add(capA);
  if (st === 1) { const bun = sph(.16, hair, 0, .3, -.22, hairG); } // topuz
  if (st === 2) { for (let i = 0; i < 5; i++) { const s = box(.08, .16, .12, hair, 0, .36, .2 - i * .1, hairG); s.rotation.x = -.3 + i * .15; } } // mohikan
  if (st === 3) { const back = new T.Mesh(new T.SphereGeometry(.39, 16, 10, 0, PI * 2, PI * .45, PI * .3), hair); back.rotation.x = .25; back.position.z = -.04; hairG.add(back); } // uzun arka
  const messy = new T.Group(); hairG.add(messy);
  if (o.messy) for (let i = 0; i < 12; i++) { const a = rnd(0, PI * 2), r = rnd(.12, .32); const t = sph(rnd(.11, .17), hair, Math.cos(a) * r, rnd(.18, .38), Math.sin(a) * r - .05, messy); t.scale.set(1, rnd(1.1, 1.8), 1); t.rotation.z = rnd(-.6, .6); }
  const sh = new T.Mesh(new T.CircleGeometry(.4, 18), new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .2, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .015; g.add(sh);
  return { o: g, body, legL, legR, armL, armR, head, headG, messy, hairG, mouth, walk: 0, sit: 0, blink: rnd(1, 4) };
}
function animPerson(p, speed, dt) {
  p.walk += dt * speed * 3.4; const s = speed > .05 ? Math.sin(p.walk) : 0;
  p.legL.rotation.x = s * .75 * (1 - p.sit) - p.sit * 1.45; p.legR.rotation.x = -s * .75 * (1 - p.sit) - p.sit * 1.45;
  p.armL.rotation.x = -s * .7 - p.sit * .5; p.armR.rotation.x = s * .7 - p.sit * .5 - (p.cutting ? 1.4 + Math.sin(performance.now() / 60) * .35 : 0);
  p.body.position.y = p.sit ? .3 : Math.abs(s) * .06;
  p.headG.rotation.z = speed > .05 ? Math.sin(p.walk * .5) * .05 : Math.sin(performance.now() / 900 + p.walk) * .03;
  p.blink -= dt; const eyesClosed = p.blink < 0; if (p.blink < -.12) p.blink = rnd(2, 5);
  p.headG.children.forEach(c => { if (c.geometry && c.geometry.parameters && c.geometry.parameters.radius === .07) c.scale.y = eyesClosed ? .15 : 1.15; });
  if (p.angry) p.mouth.rotation.z = 0;
}
function faceTo(p, dx, dz, dt) { if (Math.abs(dx) + Math.abs(dz) < 1e-3) return; const a = Math.atan2(dx, dz); let d = a - p.o.rotation.y; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; p.o.rotation.y += d * Math.min(1, dt * 12); }

/* ---------- personel ---------- */
function addStaff(kind, ci, vip) {
  const p = makePerson({ shirt: kind === 'cash' ? '#ffc93c' : '#f4f1ea', vest: vip ? '#7b1e2b' : null, apron: kind === 'cash' ? 0 : vip ? 0 : '#46b35a', skin: pick(SKINS), hair: pick(HAIRC), tool: kind !== 'cash', must: Math.random() < .4 });
  world.add(p.o); const s = { kind, p, ci };
  if (kind === 'cash') { p.o.position.set(register.g.position.x + .3, 0, register.g.position.z - 1.2); p.o.rotation.y = 0; s.t = 0; }
  else { const c = chairs.find(c => c.i === ci); if (!c) { world.remove(p.o); return; } c.staff = s; p.o.position.copy(c.work); p.o.rotation.y = -PI / 2 - .5; }
  staff.push(s);
}

/* ---------- açılacak alanlar (padler) ---------- */
function padCost(u) { return Math.round(u.cost * costK() / 5) * 5; }
function refreshPads() {
  pads.forEach(p => world.remove(p.g)); pads = [];
  const left = UNLOCKS.filter(u => !has(u.id) && (u.room === 'r1' || has(u.room)));
  const show = left.slice(0, 2);
  if (show.length && show[0].id === 'next' && left.length > 1) show.length = 1;
  show.filter((u, i) => !(u.id === 'next' && i > 0)).forEach(u => pads.push(makePad(u)));
}
function makePad(u) {
  const cost = padCost(u), g = new T.Group(); g.position.set(u.pos[0], 0, u.pos[1]); world.add(g);
  const big = u.id === 'next', W = big ? 2.6 : 1.9, D = big ? 1.8 : 1.5;
  const tex = canvasTex(256, 192, (x) => drawPad(x, u, cost, 0, big));
  const m = new T.Mesh(new T.PlaneGeometry(W, D), new T.MeshBasicMaterial({ map: tex, transparent: true })); m.rotation.x = -PI / 2; m.position.y = .03; g.add(m);
  const fill = new T.Mesh(new T.PlaneGeometry(W - .12, D - .12), new T.MeshBasicMaterial({ color: big ? '#ffc93c' : '#46b35a', transparent: true, opacity: .55 })); fill.rotation.x = -PI / 2; fill.position.y = .025; fill.scale.x = .001; g.add(fill);
  const arrow = new T.Mesh(new T.ConeGeometry(.22, .45, 4), M('#ffc93c', { emissive: '#ffb000', emissiveIntensity: .5 })); arrow.rotation.x = PI; arrow.position.y = 1.6; g.add(arrow); arrow.visible = false;
  return { u, g, tex, fill, paid: 0, cost, W, arrow, big };
}
function drawPad(x, u, cost, paid, big) {
  x.clearRect(0, 0, 256, 192); const col = big ? '#ffc93c' : '#46b35a';
  x.fillStyle = big ? 'rgba(255,201,60,.28)' : 'rgba(70,179,90,.25)'; rrect(x, 6, 6, 244, 180, 22); x.fill();
  x.setLineDash([18, 12]); x.lineWidth = 8; x.strokeStyle = col; rrect(x, 6, 6, 244, 180, 22); x.stroke(); x.setLineDash([]);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 6;
  x.font = '800 30px -apple-system,Segoe UI,sans-serif'; x.fillText(u.name, 128, 46);
  x.font = '900 54px -apple-system,Segoe UI,sans-serif'; x.fillText(fmt(cost - paid), 128, 102);
  if (u.sub) { x.font = '700 24px -apple-system,Segoe UI,sans-serif'; x.fillText(u.sub, 128, 152); }
  x.shadowBlur = 0;
}

/* ---------- müşteriler ---------- */
let spawnT = 2, promT = 1;
function capacity() { return chairs.length + (bench ? 3 : 0) + 2; }
function priceFor(c) { let p = 10; if (has('decor')) p *= 1.25; if (washSpot) p *= 1.3; if (c && c.vip) p *= 2; return Math.round(p * incomeK()); }
function spawnCustomer() {
  const freeChair = chairs.find(c => !c.occ);
  const freeSeat = bench && bench.seats.find(s => !s.occ);
  const qn = customers.filter(c => c.slot === 'queue').length;
  let target = null, slot = null;
  if (freeChair) { slot = 'chair'; target = freeChair; } else if (freeSeat) { slot = 'bench'; target = freeSeat; } else if (qn < 2) { slot = 'queue'; target = { pos: new T.Vector3(-1.2 + qn * -1.1, 0, 5.8) }; } else return;
  const p = makePerson({ shirt: pick(SHIRTS), skin: pick(SKINS), hair: pick(HAIRC), pants: pick(['#3a3f4a', '#2d4a6b', '#5a4a3a', '#6b6f78']), shoe: pick(['#2a2523', '#ffffff', '#8a5a2b']), messy: 1, beard: Math.random() < .3, glasses: Math.random() < .2 });
  p.o.position.copy(WP.street).add(new T.Vector3(rnd(-6, -3), 0, rnd(-.3, .3))); world.add(p.o);
  const c = { p, slot, target, state: 'walk', path: [], prog: 0, wait: 0, patience: rnd(32, 45), price: 0, cutDone: 0 };
  if (target.occ !== undefined) target.occ = c;
  c.path = pathTo(target.pos, slot === 'queue'); customers.push(c);
}
function roomOf(v) { for (const k of ['r2', 'r3']) { const r = ROOMS[k]; if (v.x > r.x0 && v.x < r.x1 && v.z > r.z0 && v.z < r.z1) return k; } return 'r1'; }
function pathTo(dest, outside) {
  if (outside) return [dest.clone()];
  const r = roomOf(dest), p = [WP.door.clone(), WP.hall.clone()];
  if (r === 'r2') p.push(WP.g2.clone(), WP.r2c.clone()); if (r === 'r3') p.push(WP.g3.clone(), WP.r3c.clone());
  p.push(dest.clone()); return p;
}
function pathOut(from) {
  const r = roomOf(from), p = [];
  if (r === 'r2') p.push(WP.r2c.clone(), WP.g2.clone()); if (r === 'r3') p.push(WP.r3c.clone(), WP.g3.clone());
  p.push(WP.hall.clone(), WP.door.clone(), WP.street.clone().add(new T.Vector3(rnd(4, 8), 0, 0))); return p;
}
function pathBetween(from, dest) {
  const a = roomOf(from), b = roomOf(dest); if (a === b) return [dest.clone()];
  const p = []; if (a === 'r2') p.push(WP.g2.clone()); if (a === 'r3') p.push(WP.g3.clone()); p.push(WP.hall.clone());
  if (b === 'r2') p.push(WP.g2.clone()); if (b === 'r3') p.push(WP.g3.clone()); p.push(dest.clone()); return p;
}
function moveAlong(c, dt, sp) {
  if (!c.path.length) return true; const t = c.path[0], o = c.p.o.position, dx = t.x - o.x, dz = t.z - o.z, d = Math.hypot(dx, dz);
  const step = sp * dt; faceTo(c.p, dx, dz, dt); if (d <= step) { o.x = t.x; o.z = t.z; c.path.shift(); } else { o.x += dx / d * step; o.z += dz / d * step; }
  animPerson(c.p, sp, dt); return !c.path.length;
}
function leave(c, angry) {
  if (c.target && c.target.occ === c) c.target.occ = null; c.slot = null; c.target = null; c.state = 'out'; c.p.sit = 0; c.path = pathOut(c.p.o.position);
  if (angry) { floatText(c.p.o.position, 'Kızdı!', '#ff5a4e'); buzz(); c.p.angry = 1; S.angry = (S.angry || 0) + 1; }
  promote();
}
function promote() { // boş koltuğa sıradakini, banka sıradakini al
  chairs.forEach(ch => { if (ch.occ) return; const w = customers.filter(c => c.slot === 'bench' && c.state === 'idle').sort((a, b) => b.wait - a.wait)[0]; if (w) { w.target.occ = null; w.slot = 'chair'; w.target = ch; ch.occ = w; w.state = 'walk'; w.p.sit = 0; w.path = pathBetween(w.p.o.position, ch.pos); } });
  if (bench) bench.seats.forEach(s => { if (s.occ) return; const q = customers.filter(c => c.slot === 'queue').sort((a, b) => b.wait - a.wait)[0]; if (q) { q.slot = 'bench'; q.target = s; s.occ = q; q.state = 'walk'; q.path = pathTo(s.pos); } });
  if (!bench) chairs.forEach(ch => { if (ch.occ) return; const q = customers.filter(c => c.slot === 'queue').sort((a, b) => b.wait - a.wait)[0]; if (q) { q.slot = 'chair'; q.target = ch; ch.occ = q; q.state = 'walk'; q.path = pathTo(ch.pos); } });
}
function cutTime() { return has('scis') ? 1.5 : 2.3; }
function updateCustomers(dt) {
  for (let i = customers.length - 1; i >= 0; i--) {
    const c = customers[i], o = c.p.o.position;
    if (c.state === 'walk' && c.slot !== 'pay') { if (moveAlong(c, dt, 3.4)) { c.state = 'idle'; if (c.slot === 'chair') { c.p.sit = 1; c.p.o.rotation.y = 0; } else if (c.slot === 'bench') { c.p.sit = 1; c.p.o.rotation.y = PI / 2; } else c.p.o.rotation.y = PI; } }
    else if (c.state === 'idle') {
      animPerson(c.p, 0, dt);
      if (c.slot === 'chair') {
        const ch = c.target, near = player.o.position.distanceTo(ch.work) < 1.5 || player.o.position.distanceTo(ch.pos) < 1.7;
        const by = ch.staff ? ch.staff : near ? 'me' : null;
        if (by) {
          c.prog += dt / cutTime() * (by === 'me' ? 1 : .75); c.cutting = by;
          if (Math.random() < dt * 9) { hairBit(c); if (by === 'me') snip(); else if (Math.random() < .25) snip(.12 / Math.max(1, staff.length * .5)); } // usta: tam ses, çıraklar: çok kısık ve seyrek
          c.p.messy.scale.setScalar(Math.max(.05, 1 - c.prog)); c.p.messy.position.y = -c.prog * .1;
          if (c.prog >= 1) { c.state = 'walk'; c.slot = 'pay'; ch.occ = null; c.p.sit = 0; c.p.messy.visible = false; c.price = priceFor(ch); floatText(o, pick(['Harika!', 'Süper!', 'Çok iyi!']), '#46b35a'); hap(15); S.cuts = (S.cuts || 0) + 1;
            const dest = washSpot ? washSpot.pos : register.pos.clone().add(new T.Vector3(rnd(-.6, .6), 0, rnd(0, .4)));
            c.path = pathBetween(o, dest); c.next = washSpot ? 'wash' : 'pay'; promote(); }
        } else { c.wait += dt * .6; c.cutting = null; }
        ch.ring.visible = ch.ringBg.visible = true; ch.ring.geometry.dispose(); ch.ring.geometry = new T.RingGeometry(.3, .44, 32, 1, PI / 2, -Math.max(.001, c.prog) * PI * 2);
        ch.ring.material.color.set(c.prog > 0 ? '#46b35a' : c.wait / c.patience > .6 ? '#ff5a4e' : '#ffc93c');
        if (!c.prog) { ch.ring.geometry.dispose(); ch.ring.geometry = new T.RingGeometry(.3, .44, 32, 1, PI / 2, -Math.max(.02, 1 - c.wait / c.patience) * PI * 2); }
        if (c.wait > c.patience) { ch.ring.visible = ch.ringBg.visible = false; leave(c, true); }
        if (c.state !== 'idle') { ch.ring.visible = ch.ringBg.visible = false; }
      } else if (c.slot === 'bench' || c.slot === 'queue') { c.wait += dt; if (c.wait > c.patience) leave(c, true); }
    }
    else if (c.state === 'wash') { c.t -= dt; animPerson(c.p, 0, dt); if (c.t <= 0) { c.state = 'walk'; c.next = 'pay'; c.path = pathBetween(o, register.pos.clone().add(new T.Vector3(rnd(-.6, .6), 0, rnd(0, .4)))); } }
    if (c.state === 'walk' && c.slot === 'pay' && !c.path.length) {
      if (c.next === 'wash') { c.state = 'wash'; c.t = 1.4; c.p.o.rotation.y = PI / 2; floatText(o, 'Yıkama', '#3a9ab8'); }
      else { c.slot = 'done'; c.state = 'out'; payToRegister(c.price); c.path = pathOut(o); }
    }
    if (c.state === 'walk' && c.slot === 'pay' && c.path.length) moveAlong(c, dt, 3.4);
    if (c.state === 'out') { if (moveAlong(c, dt, 3.6)) { world.remove(c.p.o); customers.splice(i, 1); } }
  }
  promT -= dt; if (promT <= 0) { promT = .8; promote(); }
  // yeni müşteri
  spawnT -= dt; const n = customers.filter(c => c.slot === 'chair' || c.slot === 'bench' || c.slot === 'queue').length;
  if (spawnT <= 0) { spawnT = rnd(2.2, 3.6) * (chairs.length > 3 ? .7 : 1); if (n < capacity()) spawnCustomer(); }
  chairs.forEach(ch => { if (!ch.occ) ch.ring.visible = ch.ringBg.visible = false; });
  staff.forEach(s => { if (s.kind === 'barber') { const ch = chairs.find(c => c.staff === s); s.p.cutting = ch && ch.occ && ch.occ.cutting === s; animPerson(s.p, 0, dt); } else animPerson(s.p, 0, dt); });
  player.cutting = chairs.some(ch => ch.occ && ch.occ.cutting === 'me');
}

/* ---------- para ---------- */
const billGeo = new T.BoxGeometry(.55, .07, .3), billMat = M('#3fae4f'), billMat2 = M('#2b8a3b');
function payToRegister(v) {
  register.money += v; coin();
  const n = register.bills.length; if (n < 24) { const b = new T.Mesh(billGeo, n % 2 ? billMat : billMat2); b.position.set((n % 2) * .6, Math.floor(n / 2) * .075, rnd(-.04, .04)); b.rotation.y = rnd(-.15, .15); b.castShadow = true; register.stack.add(b); register.bills.push(b); }
  floatText(register.g.position.clone().add(new T.Vector3(-.4, 1.4, 0)), '+' + fmt(v), '#2b8a3b');
}
let collectT = 0;
function updateMoney(dt) {
  const rp = register.g.position, pp = player.o.position; // tezgahın herhangi bir yanından toplanır
  const near = Math.max(0, Math.abs(pp.x - rp.x) - 1.1) ** 2 + Math.max(0, Math.abs(pp.z - rp.z) - .5) ** 2 < 1.3 * 1.3;
  const cashier = staff.find(s => s.kind === 'cash');
  collectT -= dt;
  if (register.money > 0 && (near || (cashier && collectT <= 0))) {
    collectT = cashier && !near ? 1.2 : 0;
    const take = register.money; register.money = 0; S.m += take; S.col = 1; save();
    register.bills.forEach((b, k) => { const w = new T.Vector3(); b.getWorldPosition(w); register.stack.remove(b); world.add(b); b.position.copy(w); fx.push({ kind: 'bill', o: b, t: 0, d: .35 + k * .025, to: near ? null : cashier.p.o }); });
    register.bills = []; coin(); hap(10); bumpMoney();
  }
}
function bumpMoney() { const e = $('money'); e.style.transform = 'scale(1.12)'; setTimeout(() => e.style.transform = '', 120); updateHud(); }

/* ---------- efektler ---------- */
function floatText(pos, txt, col) { const s = label(txt, { col: '#fff', bg: col, size: .42 }); s.position.copy(pos); s.position.y = Math.max(pos.y, 2.4); world.add(s); fx.push({ kind: 'txt', o: s, t: 0, d: 1.1 }); }
const hairGeo = new T.BoxGeometry(.05, .02, .14);
function hairBit(c) { const m = new T.Mesh(hairGeo, c.p.messy.children[0] ? c.p.messy.children[0].material : M('#333')); const h = new T.Vector3(); c.p.head.getWorldPosition(h); m.position.copy(h).add(new T.Vector3(rnd(-.25, .25), .2, rnd(-.2, .2))); world.add(m); fx.push({ kind: 'hair', o: m, t: 0, d: 1.2, v: new T.Vector3(rnd(-.8, .8), rnd(.5, 1.2), rnd(-.4, .8)), r: rnd(-6, 6) }); }
function confetti(at) { const cols = ['#ffc93c', '#e23b3b', '#2f6fd6', '#46b35a', '#fff']; for (let i = 0; i < 40; i++) { const m = new T.Mesh(new T.PlaneGeometry(.12, .2), new T.MeshBasicMaterial({ color: pick(cols), side: T.DoubleSide })); m.position.copy(at).add(new T.Vector3(0, 1, 0)); world.add(m); fx.push({ kind: 'hair', o: m, t: 0, d: 1.6, v: new T.Vector3(rnd(-3, 3), rnd(3, 6), rnd(-3, 3)), r: rnd(-10, 10) }); } }
function updateFx(dt) {
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i]; f.t += dt; const k = f.t / f.d;
    if (f.kind === 'txt') { f.o.position.y += dt * 1.1; f.o.material.opacity = 1 - Math.max(0, k - .6) / .4; }
    else if (f.kind === 'hair') { f.v.y -= 9 * dt; f.o.position.addScaledVector(f.v, dt); if (f.o.position.y < .03) { f.o.position.y = .03; f.v.set(0, 0, 0); } f.o.rotation.z += f.r * dt; f.o.rotation.x += f.r * .5 * dt; }
    else if (f.kind === 'bill') { const tgt = f.to ? f.to.position.clone() : player.o.position.clone(); tgt.y += 1.3; f.o.position.lerp(tgt, Math.min(1, dt * 10)); f.o.position.y += Math.sin(k * PI) * .08; f.o.rotation.y += dt * 12; }
    if (k >= 1) { world.remove(f.o); if (f.o.isSprite) f.o.material.map.dispose(); else if (f.o.geometry !== billGeo && f.o.geometry !== hairGeo) f.o.geometry.dispose(); fx.splice(i, 1); }
  }
}

/* ---------- padler: ödeme ---------- */
let padTick = 0;
function updatePads(dt) {
  padTick += dt;
  pads.forEach(p => {
    const on = Math.abs(player.o.position.x - p.g.position.x) < p.W / 2 && Math.abs(player.o.position.z - p.g.position.z) < (p.big ? .9 : .75);
    if (on && S.m > 0 && p.paid < p.cost) {
      const rate = Math.max(p.cost / 1.6, 25) * dt; const pay = Math.min(rate, S.m, p.cost - p.paid); p.paid += pay; S.m -= pay;
      if (padTick > .07) { padTick = 0; tone(700 + p.paid / p.cost * 600, .05, 'square', .03); const x = p.tex.userData.x; drawPad(x, p.u, p.cost, Math.floor(p.paid), p.big); p.tex.needsUpdate = true; updateHud(); }
      p.fill.scale.x = Math.max(.001, p.paid / p.cost); p.fill.position.x = -(p.W - .12) / 2 * (1 - p.fill.scale.x);
      if (p.paid >= p.cost - .01) unlock(p.u);
    }
    p.arrow.position.y = 1.6 + Math.sin(performance.now() / 200) * .15; p.arrow.rotation.y += dt * 2;
  });
}
function unlock(u) {
  if (u.id === 'next') { newBranch(); return; }
  S.un.push(u.id); if (register.money) { S.m += register.money; register.money = 0; } save(); chime(); hap(40);
  const at = new T.Vector3(u.pos[0], 0, u.pos[1]);
  const pp = player.o.position.clone(), rot = player.o.rotation.y; buildWorld(true); player.o.position.copy(pp); player.o.rotation.y = rot;
  freePlayer();
  confetti(at); toast(u.name + ' açıldı!'); promote();
}
function freePlayer() { // açılan eşya oyuncunun üstüne geldiyse yanına çıkar
  const o = player.o.position; if (!solid(o.x, o.z)) return;
  for (let r = .5; r < 4; r += .25) for (let a = 0; a < 16; a++) { const x = o.x + Math.cos(a / 16 * PI * 2) * r, z = o.z + Math.sin(a / 16 * PI * 2) * r; if (allowed(x, z) && !solid(x, z)) { o.x = x; o.z = z; return; } }
}
function newBranch() {
  S.lvl++; S.un = []; save(); chime(); setTimeout(chime, 350); hap(80);
  buildWorld(); toast(`Şube ${S.lvl}: ${theme().name}\nKazanç x${incomeK()}`); confetti(player.o.position);
}

/* ---------- oyuncu kontrol ---------- */
const joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0, id: null };
cv.addEventListener('pointerdown', e => { if (joy.on) return; joy.on = true; joy.id = e.pointerId; joy.sx = e.clientX; joy.sy = e.clientY; joy.dx = joy.dy = 0; const j = $('joy'); j.style.display = 'block'; j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; $('knob').style.transform = ''; ac(); if (AC && AC.state === 'suspended') AC.resume(); if (!S.tut) { S.tut = 1; save(); } });
addEventListener('pointermove', e => { if (!joy.on || e.pointerId !== joy.id) return; let dx = e.clientX - joy.sx, dy = e.clientY - joy.sy; const d = Math.hypot(dx, dy), mx = 50; if (d > mx) { dx = dx / d * mx; dy = dy / d * mx; } joy.dx = dx / mx; joy.dy = dy / mx; $('knob').style.transform = `translate(${dx}px,${dy}px)`; });
const endJoy = e => { if (e.pointerId !== joy.id) return; joy.on = false; joy.dx = joy.dy = 0; $('joy').style.display = 'none'; };
addEventListener('pointerup', endJoy); addEventListener('pointercancel', endJoy);
const keys = {}; addEventListener('keydown', e => keys[e.key] = 1); addEventListener('keyup', e => keys[e.key] = 0);
function allowed(x, z) {
  const r = 0.35, inR = (q) => x > q.x0 + r && x < q.x1 - r && z > q.z0 + r && z < q.z1 - r;
  if (inR(ROOMS.r1) || inR(STREET)) return true;
  if (z > 3.2 && z < 4.4 && x > -1.1 && x < 1.1) return true; // kapı
  if (has('r2') && (inR(ROOMS.r2) || (x > GAPS.r2.x0 && x < GAPS.r2.x1 && z > GAPS.r2.z0 + .3 && z < GAPS.r2.z1 - .3))) return true;
  if (has('r3') && (inR(ROOMS.r3) || (x > GAPS.r3.x0 + .3 && x < GAPS.r3.x1 - .3 && z > GAPS.r3.z0 && z < GAPS.r3.z1))) return true;
  return false;
}
function solid(x, z) { // mobilya çarpışması
  const pts = [[register.g.position.x, register.g.position.z, 1.25, .65]];
  if (bench) pts.push([bench.g.position.x, bench.g.position.z, .6, 1.9]);
  if (washSpot) pts.push([washSpot.g.position.x, washSpot.g.position.z, .75, .6]);
  return pts.concat(SOLIDS).some(p => Math.abs(x - p[0]) < p[2] + .22 && Math.abs(z - p[1]) < p[3] + .22);
}
function updatePlayer(dt) {
  let ix = joy.dx, iz = joy.dy; if (keys.ArrowLeft || keys.a) ix = -1; if (keys.ArrowRight || keys.d) ix = 1; if (keys.ArrowUp || keys.w) iz = -1; if (keys.ArrowDown || keys.s) iz = 1;
  const m = Math.min(1, Math.hypot(ix, iz)), sp = (has('shoe') ? 6.2 : 4.6) * m, o = player.o.position;
  if (m > .08) {
    const nx = o.x + ix / (Math.hypot(ix, iz) || 1) * sp * dt, nz = o.z + iz / (Math.hypot(ix, iz) || 1) * sp * dt;
    const stuck = solid(o.x, o.z); // eşyanın içinde kaldıysa serbestçe çıkabilsin
    const ok = (x, z) => allowed(x, z) && (stuck || !solid(x, z));
    if (ok(nx, nz)) { o.x = nx; o.z = nz; } else if (ok(nx, o.z)) o.x = nx; else if (ok(o.x, nz)) o.z = nz;
    else if (!allowed(o.x, o.z)) { o.x = lerp(o.x, 0, .2); o.z = lerp(o.z, 1, .2); } // duvar içinde kaldıysa salona çek
    faceTo(player, ix, iz, dt);
  } else if (player.cutting) { const ch = chairs.find(c => c.occ && c.occ.cutting === 'me'); if (ch) faceTo(player, ch.pos.x - o.x, ch.pos.z - o.z, dt); }
  animPerson(player, sp, dt);
}

/* ---------- ipucu oku ---------- */
const guide = new T.Mesh(new T.ConeGeometry(.25, .55, 4), M('#ffc93c', { emissive: '#ffb000', emissiveIntensity: .6 })); guide.rotation.x = PI; scene.add(guide);
function updateGuide() {
  let tgt = null;
  if (register.money > 0 && !staff.find(s => s.kind === 'cash')) tgt = register.pos;
  if (!tgt) { const ch = chairs.find(c => c.occ && c.occ.state === 'idle' && !c.staff && !c.occ.cutting); if (ch) tgt = ch.work; }
  if (!tgt) { const p = pads.find(p => S.m >= p.cost - p.paid); if (p) tgt = p.g.position; }
  guide.visible = !!tgt && (S.lvl === 1 && S.un.length < 6) && (!tgt || player.o.position.distanceTo(tgt) > 1.6);
  if (tgt) { guide.position.set(tgt.x, 2.2 + Math.sin(performance.now() / 180) * .2, tgt.z); guide.rotation.y += .05; }
}

/* ---------- yönergeler ---------- */
const TIPS = [
  { t: 'Parmağını sürükleyerek yürü', done: () => S.tut },
  { t: '✂ Koltuktaki müşterinin yanına git, saçı kendiliğinden kesilir', done: () => S.cuts > 0 },
  { t: '💵 Kasanın önüne git, parayı topla', done: () => S.col },
  { t: '🟩 Yeşil alana bas: Bekleme koltuğunu aç', done: () => has('bench') || S.lvl > 1 },
  { t: '🪑 2. koltuğu aç, daha çok müşteri gelsin', done: () => has('c2') || S.lvl > 1 },
  { t: '🧑 Çırak tut: 1. koltukta senin yerine o keser', done: () => has('b1') || S.lvl > 1 },
  { t: '🏠 Yeni bölüm aç, dükkanını büyüt', done: () => has('r2') || S.lvl > 1 },
  { t: '💁 Kasiyer tut, parayı o toplasın', done: () => has('cash') || S.lvl > 1 },
];
let tipNow = '', tipHold = 0;
function updateTips(dt) {
  let t = ''; tipHold -= dt;
  const tip = TIPS.find(x => !x.done()); if (tip) t = tip.t;
  const waiting = chairs.find(c => c.occ && c.occ.state === 'idle' && !c.staff && !c.occ.cutting && c.occ.wait / c.occ.patience > .5);
  if (waiting && S.cuts > 0) t = '⏰ Müşteri bekliyor, sinirlenmeden saçını kes!';
  if (!t && register.money >= 40 && !staff.find(s => s.kind === 'cash')) t = '💵 Kasada para birikti, toplamayı unutma';
  if (t !== tipNow && tipHold <= 0) { tipNow = t; tipHold = 1.2; const e = $('hint'); e.textContent = t; e.style.opacity = t ? 1 : 0; }
}

/* ---------- HUD ---------- */
function updateHud() { $('mv').textContent = fmt(S.m); $('lvl').textContent = 'Şube ' + S.lvl; }
let toastT = 0; function toast(t) { const e = $('toast'); e.textContent = t; e.style.whiteSpace = 'pre-line'; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2200); }

/* ---------- kamera ---------- */
const camT = new T.Vector3();
function updateCam(dt) {
  const p = player.o.position; camT.lerp(new T.Vector3(p.x, 0, p.z - 1.2), Math.min(1, dt * 5));
  const port = cam.aspect < .8; cam.position.set(camT.x, port ? 14.5 : 12, camT.z + (port ? 10.8 : 10)); cam.lookAt(camT.x, 0, camT.z);
  sun.position.set(camT.x + 6, 18, camT.z + 8); sun.target.position.set(camT.x, 0, camT.z);
}

/* ---------- döngü ---------- */
let last = performance.now(), running = false, paused = false;
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (running && !paused) { updateTips(dt); updatePlayer(dt); updateCustomers(dt); updateMoney(dt); updatePads(dt); updateFx(dt); updateGuide(); if (world.userData.pole) world.userData.pole.offset.y -= dt * .6; }
  updateCam(dt); R.render(scene, cam);
}

/* ---------- menüler ---------- */
$('go').onclick = () => { $('start').style.display = 'none'; running = true; ac(); };
$('btnSet').onclick = () => { paused = true; $('panel').style.display = 'flex'; };
$('clsB').onclick = () => { paused = false; $('panel').style.display = 'none'; };
const setBtns = () => { $('sndB').textContent = '🔊 Ses: ' + (S.snd ? 'Açık' : 'Kapalı'); $('hapB').textContent = '📳 Titreşim: ' + (S.hap ? 'Açık' : 'Kapalı'); };
$('sndB').onclick = () => { S.snd = S.snd ? 0 : 1; save(); setBtns(); }; $('hapB').onclick = () => { S.hap = S.hap ? 0 : 1; save(); setBtns(); };
let rstArm = 0; $('rstB').onclick = () => { if (!rstArm) { rstArm = 1; $('rstB').textContent = '⚠️ Emin misin? Tekrar bas'; $('rstB').style.background = '#ff5a4e'; $('rstB').style.color = '#fff'; setTimeout(() => { rstArm = 0; $('rstB').textContent = '🗑️ Sıfırdan başla'; $('rstB').style.background = ''; $('rstB').style.color = ''; }, 3000); return; } rstArm = 0; $('rstB').textContent = '🗑️ Sıfırdan başla'; $('rstB').style.background = ''; $('rstB').style.color = ''; { S = { m: 0, lvl: 1, un: [], snd: S.snd, hap: S.hap, tut: 0 }; save(); buildWorld(); paused = false; $('panel').style.display = 'none'; } };
setBtns();
// uygulama arka plana geçince oyun ve ses dursun, kayıt alınsın
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); if (AC && AC.state === 'running') AC.suspend(); last = performance.now(); } else { last = performance.now(); if (AC && AC.state === 'suspended' && S.snd) AC.resume(); } });
addEventListener('pagehide', save);
setInterval(save, 5000);

buildWorld();
requestAnimationFrame(loop);
window.BU = { worldCount: () => { let n = 0; world.traverse(() => n++); return n; }, fxCount: () => fx.length, step: dt => { running = true; updateTips(dt); updatePlayer(dt); updateCustomers(dt); updateMoney(dt); updatePads(dt); updateFx(dt); }, get chairs() { return chairs; }, get register() { return register; }, get staff() { return staff; },  S, get customers() { return customers; }, get pads() { return pads; }, get player() { return player; }, give: v => { S.m += v; updateHud(); }, unlock: id => { const u = UNLOCKS.find(x => x.id === id); if (u) unlock(u); }, joy };
})();
