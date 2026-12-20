/* Berber Ustası – 3D dükkan işletme oyunu (three.js r128) */
(function () {
'use strict';
const T = THREE, PI = Math.PI;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const fmtFull = n => Math.floor(n).toLocaleString('tr-TR');
const NU = [[1e12, 'Tn'], [1e9, 'Mr'], [1e6, 'Mn'], [1e3, 'Bin']];
const fmt = n => { n = Math.floor(+n || 0); const a = Math.abs(n); if (a < 100000) return fmtFull(n);
  for (const [v, u] of NU) if (a >= v) { const x = n / v; return (Math.abs(x) >= 100 ? Math.floor(x).toLocaleString('tr-TR') : (Math.floor(x * 10) / 10).toLocaleString('tr-TR', { maximumFractionDigits: 1 })) + ' ' + u; }
  return fmtFull(n); };

/* ---------- kayıt ---------- */
const SKEY = 'berberUstasi1';
let S = { m: 0, cur: 0, br: null, snd: 1, hap: 1, tut: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) {}
S.m = Math.max(0, Math.floor(+S.m || 0)); S.pr = S.pr | 0;
const AWAY0 = S.ts ? (Date.now() - S.ts) / 1000 : 0; // uygulama kapalıyken geçen süre
const save = () => { S.ts = Date.now(); try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) {} };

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
const horn = () => { tone(392, .16, 'square', .05); setTimeout(() => tone(392, .22, 'square', .05), 200); };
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
const hemi = new T.HemisphereLight('#fff7ea', '#6b5446', .75); scene.add(hemi);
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
function fitFont(x, text, maxW, size, weight) { let s = size; do { x.font = `${weight || 900} ${s}px -apple-system,Segoe UI,Roboto,sans-serif`; s -= 2; } while (x.measureText(text).width > maxW && s > 10); }
function label(text, opt) {
  opt = opt || {}; const fs = opt.fs || 54, pad = 22; const meas = document.createElement('canvas').getContext('2d'); meas.font = `800 ${fs}px -apple-system,Segoe UI,Roboto,sans-serif`;
  const w = Math.ceil(meas.measureText(text).width + pad * 2), h = fs + pad;
  const tex = canvasTex(w, h, (x) => { x.font = meas.font; x.textAlign = 'center'; x.textBaseline = 'middle'; if (opt.bg !== null) { x.fillStyle = opt.bg || '#fff'; rrect(x, 2, 2, w - 4, h - 4, h / 2 - 2); x.fill(); } x.fillStyle = opt.col || '#2B2320'; x.fillText(text, w / 2, h / 2 + 3); });
  const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, depthTest: false, transparent: true })); const k = (opt.size || .5) / h * 1; sp.scale.set(w * k, h * k, 1); sp.renderOrder = 10; return sp;
}

/* ---------- şubeler: her biri farklı ---------- */
const BR = [
  { name: 'Mahalle Berberi', sign: 'MAHALLE BERBERİ', a: '#f3ebdd', b: '#2f2a28', wall: '#7fb6c9', trim: '#5c93a8', floor: 'tile',
    left: ['FIRIN', '#e85d3c', '#f2d9b5'], decor: { name: 'Ayna & dekor', sub: 'Kazanç +%25' }, wash: { name: 'Yıkama yeri', sub: 'Kazanç +%30', fx: 'Yıkama' }, washK: 1.3,
    req: [['kisa', 5], ['fade', 3], ['sakal', 3]], kinds: { kid: .15, woman: .1, celeb: 0 }, beard: .3 },
  { name: 'Çarşı Berberi', sign: 'ÇARŞI BERBERİ', a: '#c99a66', b: '#b07f4e', wall: '#e3c79a', trim: '#8a5a3a', floor: 'wood', brick: 1,
    left: ['KUYUMCU', '#c9a227', '#efe2c4'], decor: { name: 'Çay ocağı', sub: 'Müşteriler daha sabırlı' }, wash: { name: 'Sıcak havlu', sub: 'Kazanç +%40', fx: 'Sıcak havlu' }, washK: 1.4,
    req: [['sakal', 5], ['kisa', 3], ['kazi', 2], ['fade', 1]], kinds: { kid: .1, woman: 0, celeb: 0 }, beard: .65 },
  { name: 'AVM Kuaför', sign: 'AVM KUAFÖR', a: '#f4f5f7', b: '#dfe3ea', wall: '#f2bfd2', trim: '#c0577a', floor: 'marble',
    left: ['ECZANE', '#3fae4f', '#e7f3e8'], decor: { name: 'Boya istasyonu', sub: 'Saç boyası: Kazanç x1,8' }, wash: { name: 'Fön makinesi', sub: 'Kazanç +%30', fx: 'Fön' }, washK: 1.3,
    req: [['kisa', 3], ['boya', 4], ['fade', 2]], kinds: { kid: .2, woman: .5, celeb: 0 }, beard: .15 },
  { name: 'Lüks Salon', sign: 'LÜKS SALON', a: '#34302c', b: '#1c1a18', wall: '#d6c08a', trim: '#8f7a43', floor: 'lux',
    left: ['KAFE', '#7b1e2b', '#efe2d2'], decor: { name: 'Kahve barı', sub: 'Sabır + Kazanç +%25' }, wash: { name: 'Masaj koltuğu', sub: 'Kazanç +%50', fx: 'Masaj' }, washK: 1.5,
    req: [['fade', 4], ['sakal', 3], ['kisa', 2]], kinds: { kid: 0, woman: .25, celeb: .14 }, beard: .4 },
];
const B = i => BR[(i == null ? S.cur : i) % BR.length];
const theme = () => B();
const incomeK = i => Math.pow(2, i == null ? S.cur : i);
const costK = () => Math.pow(2.2, S.cur);
let F = 1; // tek numaralı şubelerde dükkan planı aynalanır (yan salon diğer tarafta)
const tx = o => { o.scale.x *= F; return o; }; // aynalı dünyada yazılar ters çıkmasın


/* ---------- ülkeler: ilk 5 şube Türkiye, sonra her şube başka ülke ---------- */
const CTRY = [
  { k: 'tr', flag: '🇹🇷', name: 'Türkiye', cur: '₺', sign: null, shops: [['FIRIN', '#e85d3c', '#f2d9b5'], ['ÇİÇEKÇİ', '#c0577a', '#f6e3ea'], ['KIRTASİYE', '#2f6fd6', '#e3ecf7']], taxi: ['#ffc21a', 'TAKSİ'], mat: 'HOŞ GELDİN', school: 1, fl: ['#e30a17', '#ffffff'] },
  { k: 'de', flag: '🇩🇪', name: 'Almanya', cur: '€', sign: 'FRISEUR', shops: [['BÄCKEREI', '#8a5a3a', '#efe2c4'], ['BLUMEN', '#3fae4f', '#e7f3e8'], ['APOTHEKE', '#d42a2a', '#f4f1ea']], taxi: ['#f2efe2', 'TAXI'], mat: 'WILLKOMMEN', fl: ['#000000', '#dd0000', '#ffce00'] },
  { k: 'gb', flag: '🇬🇧', name: 'İngiltere', cur: '£', sign: 'BARBER SHOP', shops: [['BAKERY', '#7b1e2b', '#efe2d2'], ['FLORIST', '#2f6b3d', '#e3efe5'], ['PHARMACY', '#1e4fa8', '#e3ecf7']], taxi: ['#1c1c1c', 'TAXI'], mat: 'WELCOME', fl: ['#012169', '#ffffff', '#c8102e'] },
  { k: 'us', flag: '🇺🇸', name: 'ABD', cur: '$', sign: 'BARBERSHOP', shops: [['DINER', '#d9534f', '#f6e3e3'], ['FLOWERS', '#c0577a', '#f6e3ea'], ['DRUGSTORE', '#2f6fd6', '#e3ecf7']], taxi: ['#ffc21a', 'TAXI'], mat: 'WELCOME', fl: ['#b22234', '#ffffff', '#3c3b6e'] },
  { k: 'fr', flag: '🇫🇷', name: 'Fransa', cur: '€', sign: 'COIFFEUR', shops: [['BOULANGERIE', '#c9a227', '#f6efd9'], ['FLEURISTE', '#8a6ccf', '#efe8f7'], ['PHARMACIE', '#3fae4f', '#e7f3e8']], taxi: ['#1e4fa8', 'TAXI'], mat: 'BIENVENUE', fl: ['#0055a4', '#ffffff', '#ef4135'] },
  { k: 'jp', flag: '🇯🇵', name: 'Japonya', cur: '¥', sign: '理容室 BARBER', shops: [['RAMEN', '#d42a2a', '#f6e3e3'], ['SUSHI', '#2B2320', '#efe2d2'], ['KONBINI', '#3fae4f', '#e7f3e8']], taxi: ['#3a9ab8', 'TAXI'], mat: 'いらっしゃいませ', fl: ['#ffffff', '#bc002d'] },
  { k: 'it', flag: '🇮🇹', name: 'İtalya', cur: '€', sign: 'BARBIERE', shops: [['PIZZERIA', '#d42a2a', '#f6e3e3'], ['GELATERIA', '#c0577a', '#f6e3ea'], ['FARMACIA', '#3fae4f', '#e7f3e8']], taxi: ['#f2efe2', 'TAXI'], mat: 'BENVENUTO', fl: ['#009246', '#ffffff', '#ce2b37'] },
];
const MAXBR = 12, HQ = MAXBR - 1; // 12. şube: İstanbul Genel Merkez → oyun sonu
const CO = i => { i = i == null ? S.cur : i; return i < 5 || i === HQ ? CTRY[0] : CTRY[1 + (i - 5) % (CTRY.length - 1)]; };
const PK = () => Math.pow(1.5, S.pr | 0); // prestij yıldızı: kalıcı kazanç çarpanı
const CUR = i => CO(i).cur;
const money = (v, i) => fmt(v) + ' ' + CUR(i);
const brName = i => { i = i == null ? S.cur : i; const b = S.br && S.br[i]; return (b && b.nm) || (i === HQ ? 'GENEL MERKEZ' : CO(i).sign || B(i).sign); };

/* ---------- harita ---------- */
const ROOMS = {
  r1: { x0: -6, x1: 6, z0: -8, z1: 4 },
  r2: { x0: 6, x1: 14, z0: -8, z1: 4 },
  r3: { x0: -6, x1: 14, z0: -16, z1: -8 },
};
const GAPS = { r2: { x0: 5.4, x1: 6.6, z0: -3.6, z1: -.4 }, r3: { x0: 1.6, x1: 4.4, z0: -8.6, z1: -7.4 } };
const STREET = { x0: -44, x1: 44, z0: 4.3, z1: 13.8 };
const CROSS = [{ x0: -21.4, x1: -15.6, z0: -34, z1: 40 }, { x0: 26.2, x1: 32, z0: -34, z1: 40 }];
const WP = { street: new T.Vector3(0, 0, 9), door: new T.Vector3(0, 0, 4.6), hall: new T.Vector3(0, 0, 1.2), g2: new T.Vector3(6, 0, -2), r2c: new T.Vector3(9, 0, -2), g3: new T.Vector3(3, 0, -8), r3c: new T.Vector3(3, 0, -11) };
const STOP = new T.Vector3(-6.4, 0, 6.2), LANE_Z = 9.6;

/* Açılacaklar listesi: sırayla gelir */
const UNLOCKS = [
  { id: 'bench', name: 'Bekleme koltuğu', cost: 30, room: 'r1', pos: [-4.4, 0] },
  { id: 'c2', name: '2. koltuk', cost: 60, room: 'r1', pos: [-.6, -6] },
  { id: 'long', name: 'Uzun saç bölümü', sub: 'Uzun saçlılar gelir · x1,5', cost: 95, room: 'r1', pos: [-2.4, -.6] },
  { id: 'decor', name: 'Ayna & dekor', sub: 'Kazanç +%25', cost: 120, room: 'r1', pos: [3.6, -6] },
  { id: 'b1', name: 'Berber çırağı', sub: '1. koltukta keser', cost: 180, room: 'r1', pos: [-2.4, -3.2], staff: 1 },
  { id: 'clean', name: 'Temizlikçi', sub: 'Yerdeki saçları süpürür', cost: 210, room: 'r1', pos: [-.4, 2.9], staff: 1 },
  { id: 'r2', name: 'Yeni bölüm', sub: 'Yan salon', cost: 260, room: 'r1', pos: [4.6, -2], expand: 1 },
  { id: 'c3', name: '3. koltuk', cost: 220, room: 'r2', pos: [8.2, -6] },
  { id: 'cash', name: 'Kasiyer', sub: 'Parayı o toplar', cost: 300, room: 'r1', pos: [1.2, 1.4], staff: 1 },
  { id: 'c4', name: '4. koltuk', cost: 360, room: 'r2', pos: [11.6, -6] },
  { id: 'b2', name: 'Berber çırağı', sub: '2. koltukta keser', cost: 420, room: 'r1', pos: [.8, -3.2], staff: 1 },
  { id: 'tr1', name: 'Çırak eğitimi', sub: 'Çıraklar %35 hızlı', cost: 520, room: 'r1', pos: [-2.4, 2.4] },
  { id: 'wash', name: 'Yıkama yeri', sub: 'Kazanç +%30', cost: 480, room: 'r2', pos: [11.8, 1.4] },
  { id: 'dye', name: 'Boya salonu', sub: 'Saç boyama · x1,8', cost: 540, room: 'r2', pos: [10.7, -.7] },
  { id: 'shoe', name: 'Hızlı ayakkabı', sub: 'Daha hızlı yürü', cost: 260, room: 'r2', pos: [8.2, 1.6] },
  { id: 'b3', name: 'Berber çırağı', sub: '3. koltukta keser', cost: 600, room: 'r2', pos: [9.6, -3.2], staff: 1 },
  { id: 'r3', name: 'VIP salon', sub: 'Kazanç x2', cost: 900, room: 'r1', pos: [3, -7], expand: 1 },
  { id: 'c5', name: 'VIP koltuk', cost: 700, room: 'r3', pos: [-1.5, -13.5] },
  { id: 'scis', name: 'Altın makas', sub: 'Daha hızlı kes', cost: 650, room: 'r2', pos: [12, -2.6] },
  { id: 'b4', name: 'Berber çırağı', sub: '4. koltukta keser', cost: 800, room: 'r2', pos: [12.8, -3.2], staff: 1 },
  { id: 'tr2', name: 'Ustalık kursu', sub: 'Çıraklar usta olur', cost: 950, room: 'r2', pos: [8.6, -.6] },
  { id: 'c6', name: 'VIP koltuk', cost: 1000, room: 'r3', pos: [5.5, -13.5] },
  { id: 'b5', name: 'VIP berber', sub: 'VIP koltuklarda keser', cost: 1300, room: 'r3', pos: [2, -11], staff: 1 },
  { id: 'next', name: 'YENİ ŞUBE', sub: 'Kazanç x2', cost: 3000, room: 'r1', pos: [0, 6.4] },
  { id: 'final', name: '🏆 BERBER ZİNCİRİ', sub: 'Dünyanın 1 numarası ol!', cost: 3000, room: 'r1', pos: [0, 6.4] },
];
const isEnd = id => id === 'next' || id === 'final';
// eski kayıt (tek şube) → yeni kayıt (şube listesi)
(function migrate() {
  if (!Array.isArray(S.br) || !S.br.length) {
    const L = Math.max(1, (S.lvl | 0) || 1), all = UNLOCKS.map(u => u.id).filter(id => id !== 'tr1' && id !== 'tr2' && id !== 'final');
    S.br = []; for (let i = 0; i < L - 1; i++) S.br.push({ un: all.slice(), bank: 0 });
    S.br.push({ un: Array.isArray(S.un) ? S.un.slice() : [], bank: 0 }); S.cur = L - 1; delete S.lvl; delete S.un;
  }
  S.br.forEach(b => { if (!Array.isArray(b.un)) b.un = []; b.bank = Math.floor(+b.bank || 0); if (!b.pd || typeof b.pd !== 'object') b.pd = {}; });
  if (!(S.cur >= 0 && S.cur < S.br.length)) S.cur = S.br.length - 1;
})();
const curUn = () => S.br[S.cur].un;
const has = id => curUn().indexOf(id) >= 0;
const U = u => u.id === 'decor' ? Object.assign({}, u, B().decor, CO().k !== 'tr' && B().decor.name === 'Çay ocağı' ? { name: 'Kahve köşesi' } : {}) : u.id === 'wash' ? Object.assign({}, u, B().wash) : u;


/* ---------- premium sokak dokuları ---------- */
function asphTex(rx, ry) { const t = canvasTex(256, 256, c => { c.fillStyle = '#2f3237'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { const v = 38 + Math.random() * 34 | 0; c.fillStyle = `rgba(${v},${v + 2},${v + 5},.9)`; c.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(20,20,22,.35)'; c.lineWidth = 1; c.beginPath(); let x = Math.random() * 256, y = Math.random() * 256; c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (Math.random() - .5) * 40; y += (Math.random() - .5) * 40; c.lineTo(x, y); } c.stroke(); } });
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return new T.MeshStandardMaterial({ map: t, roughness: .88, metalness: .02 }); }
function paveTex(rx, ry) { const t = canvasTex(256, 256, c => { c.fillStyle = '#6f6a64'; c.fillRect(0, 0, 256, 256); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = 128 + (Math.random() * 22 | 0); c.fillStyle = `rgb(${v - 8},${v - 12},${v - 16})`; c.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); for (let q = 0; q < 70; q++) { const w = v - 30 + Math.random() * 40 | 0; c.fillStyle = `rgba(${w},${w - 4},${w - 8},.5)`; c.fillRect(i * 64 + 2 + Math.random() * 58, j * 64 + 2 + Math.random() * 58, 2, 2); } } });
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return new T.MeshStandardMaterial({ map: t, roughness: .7 }); }

/* ---------- dünya kurulumu ---------- */
let world = null; // sahne kökü (şube değişince yeniden kurulur)
let arcade = null; // 🍬 Berber Şekeri makinesi
let chairs = [], bench = null, register = null, washSpot = null, pads = [], staff = [], customers = [], fx = [], walls = {}, stop = null;
let player = null; let SOLIDS = []; // oyuncunun içinden geçemeyeceği eşyalar [x, z, yarıGen, yarıDer]
const floorTex = {};
function floorMap(th) {
  const k = th.floor + th.a + th.b; if (floorTex[k]) return floorTex[k]; let t;
  if (th.floor === 'wood') t = canvasTex(256, 256, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? th.a : th.b; x.fillRect(0, i * 32, 256, 32); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(0, i * 32 + 30, 256, 2); x.fillRect((i * 83) % 256, i * 32, 2, 32); x.fillStyle = 'rgba(255,255,255,.07)'; for (let j = 0; j < 5; j++) x.fillRect((i * 37 + j * 53) % 256, i * 32 + 6 + j * 4, 40, 1); } });
  else if (th.floor === 'marble') t = canvasTex(256, 256, (x) => { x.fillStyle = th.a; x.fillRect(0, 0, 256, 256); x.fillStyle = th.b; x.fillRect(0, 0, 128, 128); x.fillRect(128, 128, 128, 128); x.strokeStyle = 'rgba(120,130,150,.3)'; x.lineWidth = 1.5; for (let i = 0; i < 6; i++) { x.beginPath(); let px = (i * 47) % 256, py = 0; x.moveTo(px, py); while (py < 256) { px += ((i * 13 + py) % 30) - 15; py += 18; x.lineTo(px, py); } x.stroke(); } x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 3; x.strokeRect(0, 0, 256, 256); });
  else if (th.floor === 'lux') t = canvasTex(128, 128, (x) => { x.fillStyle = th.a; x.fillRect(0, 0, 128, 128); x.fillStyle = th.b; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); x.strokeStyle = '#c9a227'; x.lineWidth = 3; x.strokeRect(0, 0, 128, 128); x.beginPath(); x.moveTo(64, 0); x.lineTo(64, 128); x.moveTo(0, 64); x.lineTo(128, 64); x.stroke(); });
  else t = canvasTex(128, 128, (x) => { x.fillStyle = th.a; x.fillRect(0, 0, 128, 128); x.fillStyle = th.b; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); x.strokeStyle = 'rgba(0,0,0,.08)'; x.lineWidth = 2; x.strokeRect(0, 0, 128, 128); });
  t.wrapS = t.wrapT = T.RepeatWrapping; return (floorTex[k] = t);
}
function brickTex(col) { const t = canvasTex(128, 64, (x) => { x.fillStyle = '#efe2c8'; x.fillRect(0, 0, 128, 64); x.fillStyle = col; for (let r = 0; r < 4; r++) for (let c = -1; c < 4; c++) x.fillRect(c * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14); }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(4, 2); return t; }
function roomFloor(r, open) {
  const w = r.x1 - r.x0, d = r.z1 - r.z0, th = theme();
  const tex = floorMap(th).clone(); tex.needsUpdate = true; tex.repeat.set(w / 2, d / 2);
  const m = new T.Mesh(new T.PlaneGeometry(w, d), open ? new T.MeshStandardMaterial({ map: tex, roughness: th.floor === 'marble' || th.floor === 'lux' ? .3 : .55 }) : M('#5b4d45'));
  m.rotation.x = -PI / 2; m.position.set((r.x0 + r.x1) / 2, .01, (r.z0 + r.z1) / 2); m.receiveShadow = true; world.add(m); return m;
}
function wall(x0, z0, x1, z1, h, mat, key) {
  const len = Math.hypot(x1 - x0, z1 - z0), m = box(len, h, .3, mat, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, world); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
  if (key) (walls[key] = walls[key] || []).push(m); return m;
}
function disposeCust(c) { if (c.bub) { c.bub.t.dispose(); c.bub.sp.material.dispose(); c.bub = null; } }

function buildWorld(keep) {
  const old = keep ? customers.slice() : null;
  if (!keep) customers.forEach(disposeCust);
  if (world) { scene.remove(world); world.traverse(o => { if (o.geometry && o.geometry !== billGeo && o.geometry !== hairGeo) o.geometry.dispose(); }); }
  F = S.cur % 2 ? -1 : 1;
  world = new T.Group(); world.scale.x = F; scene.add(world); floorHair = []; SOLIDS = []; chairs = []; pads = []; staff = []; customers = []; if (!keep) spawnT = .6; walls = {}; fx = []; strip = null;
  const th = theme(), wm = th.brick ? new T.MeshStandardMaterial({ map: brickTex('#b5643c'), roughness: .9 }) : M(th.wall), low = M(th.wall, { transparent: true, opacity: .55 });
  hemi.intensity = S.cur % 4 === 2 ? .9 : S.cur % 4 === 3 ? .68 : .75;
  // dış zemin, cadde, kaldırım
  const g = new T.Mesh(new T.PlaneGeometry(200, 90), new T.MeshStandardMaterial({ map: (() => { const t = canvasTex(128, 128, (c) => { c.fillStyle = '#6a655f'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#57534e'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.strokeRect((i % 2) * 32, i * 32, 64, 32); c.strokeRect((i % 2) * 32 + 64, i * 32, 64, 32); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(75, 34); return t; })(), roughness: .95 })); g.rotation.x = -PI / 2; g.position.set(20, -.01, 0); g.receiveShadow = true; world.add(g);
  const street = new T.Mesh(new T.PlaneGeometry(200, 6), asphTex(70, 2)); street.rotation.x = -PI / 2; street.position.set(20, 0, 9.6); street.receiveShadow = true; world.add(street);
  const dashM = M('#f4f4f0', { roughness: .5 }), yel = M('#f2c230', { roughness: .5 }); box(200, .02, .12, yel, 20, .02, 9.52, world); box(200, .02, .12, yel, 20, .02, 9.76, world); box(200, .02, .14, dashM, 20, .02, 7.15, world); box(200, .02, .14, dashM, 20, .02, 12.3, world);
  const walk = new T.Mesh(new T.PlaneGeometry(200, 2.8), paveTex(100, 1.4)); box(200, .16, .2, M('#8e8a85', { roughness: .5 }), 20, .08, 6.85, world); walk.rotation.x = -PI / 2; walk.position.set(20, .005, 5.4); walk.receiveShadow = true; world.add(walk);
  roomFloor(ROOMS.r1, 1); roomFloor(ROOMS.r2, has('r2')); roomFloor(ROOMS.r3, has('r3'));
  // duvarlar: arka yüksek, yanlar orta, ön alçak (kamera görsün)
  const H = 2.6, Hs = 1.6, Hf = .5;
  wall(-6, -8, 1.6, -8, H, wm, 'r1b'); wall(4.4, -8, 6, -8, H, wm, 'r1b'); if (!has('r3')) wall(1.6, -8, 4.4, -8, H, wm, 'g3');
  wall(-6, -8, -6, 4, Hs, wm); wall(-6, 4, -1.4, 4, Hf, low); wall(1.4, 4, 6, 4, Hf, low);
  wall(6, -8, 6, -3.6, Hs, wm); wall(6, -.4, 6, 4, Hs, wm); if (!has('r2')) wall(6, -3.6, 6, -.4, Hs, wm, 'g2');
  wall(6, -8, 14, -8, H, wm); wall(14, -8, 14, 4, Hs, wm); wall(6, 4, 14, 4, Hf, low);
  wall(-6, -16, 14, -16, H, wm); wall(-6, -16, -6, -8, Hs, wm); wall(14, -16, 14, -8, Hs, wm);
  // dükkan tabelası + berber direği
  const sign = new T.Mesh(new T.PlaneGeometry(5, 1.1), new T.MeshBasicMaterial({ map: canvasTex(512, 112, (x) => { x.fillStyle = '#2B2320'; rrect(x, 0, 0, 512, 112, 20); x.fill(); x.fillStyle = '#FFC93C'; const nm = brName(); fitFont(x, nm, 470, 60); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(nm, 256, 60); }) }));
  sign.position.set(3, 2.25, -7.82); tx(sign); world.add(sign);
  const poleTex = canvasTex(64, 128, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = ['#e23b3b', '#fff', '#2f6fd6', '#fff'][i % 4]; x.beginPath(); x.moveTo(0, i * 32 - 32); x.lineTo(64, i * 32); x.lineTo(64, i * 32 + 16); x.lineTo(0, i * 32 - 16); x.fill(); } });
  poleTex.wrapT = T.RepeatWrapping; cyl(.16, .16, 1.4, new T.MeshStandardMaterial({ map: poleTex }), 1.9, 1.1, 4.3, world);
  cyl(.2, .2, .12, M('#ccc', { metalness: .6, roughness: .3 }), 1.9, .36, 4.3, world); cyl(.2, .2, .12, M('#ccc', { metalness: .6, roughness: .3 }), 1.9, 1.84, 4.3, world);
  world.userData.pole = poleTex;
  if (has('r3')) { const c = new T.Mesh(new T.PlaneGeometry(12, 4), M(S.cur % 4 === 3 ? '#1e3a5c' : '#7b1e2b')); c.rotation.x = -PI / 2; c.position.set(2, .02, -12); c.receiveShadow = true; world.add(c); }
  ['r2', 'r3'].forEach(id => { if (!has(id)) { const r = ROOMS[id]; const sp = label(id === 'r2' ? 'YAN SALON' : 'VIP SALON', { bg: '#FFC93C', size: .9 }); sp.position.set((r.x0 + r.x1) / 2, 1.6, (r.z0 + r.z1) / 2); world.add(sp); } });

  // koltuklar
  const chairDefs = [{ id: 'c1', p: [-4, -6], free: 1 }, { id: 'c2', p: [-.6, -6] }, { id: 'c3', p: [8.2, -6] }, { id: 'c4', p: [11.6, -6] }, { id: 'c5', p: [-1.5, -13.5], vip: 1 }, { id: 'c6', p: [5.5, -13.5], vip: 1 }];
  chairDefs.forEach((d, i) => { if (d.free || has(d.id)) chairs.push(makeChair(d, i)); });
  if (has('decor')) makeDecor();
  register = makeRegister(3.6, 1.4);
  bench = has('bench') ? makeBench(-4.4, 0) : null;
  washSpot = has('wash') ? makeWash(11.8, 1.4) : null;
  if (has('b1')) addStaff('barber', 0); if (has('b2')) addStaff('barber', 1); if (has('b3')) addStaff('barber', 2); if (has('b4')) addStaff('barber', 3);
  if (has('b5')) { addStaff('barber', 4, true); addStaff('barber', 5, true); }
  if (has('cash')) addStaff('cash');
  if (has('clean')) addStaff('clean');
  decorate();
  stop = S.br.length > 1 ? makeStop() : null; arcade = makeArcade();
  if (old) old.forEach(c => { world.add(c.p.o); customers.push(c);
    if (c.slot === 'chair') { const ch = chairs.find(x => x.id === c.target.id); if (ch) { ch.occ = c; c.target = ch; } else { c.slot = null; leave(c); } }
    else if (c.slot === 'bench') { const i = c.target.idx; if (bench && bench.seats[i]) { bench.seats[i].occ = c; c.target = bench.seats[i]; } else leave(c); } });
  if (!player) { player = makePerson(avOpts()); player.v = new T.Vector3(); }
  world.add(player.o); player.o.position.set(0, 0, 1.5); player.o.visible = true;
  refreshPads(); updateHud();
}

function makeChair(d, i) {
  const g = new T.Group(); g.position.set(d.p[0], 0, d.p[1]); world.add(g); SOLIDS.push([d.p[0], d.p[1], .68, .62]);
  const lux = S.cur % 4 === 3, red = M(d.vip ? '#c9a227' : lux ? '#1c1c1c' : S.cur % 4 === 2 ? '#c0577a' : S.cur % 4 === 1 ? '#6b3b2a' : '#b3262e', d.vip ? { metalness: .5, roughness: .35 } : {}), chrome = M(lux ? '#c9a227' : '#cfd3d8', { metalness: .7, roughness: .25 });
  cyl(.45, .55, .12, chrome, 0, .06, 0, g); cyl(.1, .1, .5, chrome, 0, .35, 0, g);
  box(1.1, .25, 1, red, 0, .7, .05, g); box(1.1, 1, .22, red, 0, 1.25, -.42, g); box(.18, .3, .9, red, -.55, .95, .05, g); box(.18, .3, .9, red, .55, .95, .05, g);
  box(.9, .1, .3, chrome, 0, .3, .6, g);
  box(1.4, 1.4, .08, M('#d8eef5', { metalness: .3, roughness: .1 }), 0, 1.9, -1.85, g); box(1.55, 1.55, .06, M(d.vip || lux ? '#c9a227' : '#5a4034'), 0, 1.9, -1.9, g);
  const ring = new T.Mesh(new T.RingGeometry(.32, .44, 32, 1, 0, .001), new T.MeshBasicMaterial({ color: '#46b35a', side: T.DoubleSide, depthTest: false })); ring.position.set(0, 2.6, 0); ring.renderOrder = 9; ring.visible = false; g.add(ring);
  const ringBg = new T.Mesh(new T.CircleGeometry(.46, 32), new T.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true, opacity: .9 })); ringBg.position.set(0, 2.6, -.01); ringBg.renderOrder = 8; ringBg.visible = false; g.add(ringBg);
  g.scale.setScalar(.82);
  return { id: d.id, i, g, pos: new T.Vector3(d.p[0], 0, d.p[1] + .1), work: new T.Vector3(d.p[0] + 1.1, 0, d.p[1] + .7), vip: !!d.vip, occ: null, ring, ringBg, staff: null };
}
function makeDecor() {
  const k = S.cur % 4;
  const pl = (x, z) => { const g = new T.Group(); g.position.set(x, 0, z); world.add(g); cyl(.3, .24, .5, M(k === 3 ? '#2B2320' : '#c2703d'), 0, .25, 0, g); for (let i = 0; i < 6; i++) { const l = sph(.28, M('#3f8a3a'), Math.cos(i) * .18, .7 + (i % 3) * .18, Math.sin(i) * .18, g); l.scale.set(1, 1.4, 1); } };
  pl(-5.4, -7.4); if (k === 0) pl(5.4, -7.4); pl(-5.4, 3.3);
  const fr = box(.06, 1, 1.6, M('#2B2320'), -5.82, 1.05, -1.3, world); const pic = new T.Mesh(new T.PlaneGeometry(1.4, .8), new T.MeshBasicMaterial({ map: canvasTex(160, 90, (x) => { const gr = x.createLinearGradient(0, 0, 160, 90); gr.addColorStop(0, '#ffd34d'); gr.addColorStop(1, '#e85d3c'); x.fillStyle = gr; x.fillRect(0, 0, 160, 90); x.fillStyle = '#2B2320'; x.font = '900 34px sans-serif'; x.textAlign = 'center'; x.fillText('✂ USTA', 80, 58); }) })); pic.position.set(-5.78, 1.05, -1.3); pic.rotation.y = PI / 2; tx(pic); world.add(pic);
  if (k === 0) return;
  // şubeye özel eşya: çay ocağı / boya istasyonu / kahve barı
  const x = 5.0, z = -6.95, g = new T.Group(); g.position.set(x, 0, z); world.add(g); SOLIDS.push([x, z, .6, .45]);
  if (k === 1) {
    box(1.15, .9, .8, M('#8a5a3a'), 0, .45, 0, g); box(1.25, .06, .9, M('#5a4034'), 0, .92, 0, g);
    const sm = M('#d8b46a', { metalness: .7, roughness: .25 }); cyl(.17, .22, .45, sm, -.25, 1.18, 0, g); sph(.14, sm, -.25, 1.45, 0, g); cyl(.04, .04, .12, sm, -.25, 1.62, 0, g); box(.14, .04, .04, sm, -.04, 1.1, 0, g);
    const tea = M('#b8473a', { roughness: .15 }); for (let i = 0; i < 4; i++) { cyl(.055, .04, .13, tea, .15 + (i % 2) * .17, 1.02, -.15 + (i >> 1) * .26, g, 10); box(.16, .01, .16, M('#ffffff'), .15 + (i % 2) * .17, .955, -.15 + (i >> 1) * .26, g); }
  } else if (k === 2) {
    box(1.15, .95, .7, M('#ffffff'), 0, .47, 0, g); box(1.25, .05, .8, M('#c0577a'), 0, .97, 0, g);
    ['#ff5fa2', '#4fb3ff', '#b06cff', '#ffd34d', '#ff7a3d', '#46b35a'].forEach((c, i) => cyl(.06, .07, .26, M(c, { roughness: .3 }), -.42 + i * .17, 1.13, (i % 2) * .14 - .07, g, 10));
    const hood = cyl(.3, .36, .36, M('#e0e6ee', { metalness: .35, roughness: .3 }), 0, 1.95, -.15, g); cyl(.03, .03, .7, M('#9aa3ad', { metalness: .6 }), 0, 1.45, -.3, g);
  } else {
    box(1.15, 1, .7, M('#2B2320'), 0, .5, 0, g); box(1.25, .07, .8, M('#c9a227', { metalness: .6, roughness: .3 }), 0, 1.03, 0, g);
    box(.42, .45, .35, M('#cfd3d8', { metalness: .7, roughness: .25 }), -.25, 1.3, -.1, g); box(.3, .06, .2, M('#2B2320'), -.25, 1.12, .12, g);
    for (let i = 0; i < 3; i++) cyl(.06, .05, .1, M('#ffffff', { roughness: .3 }), .1 + i * .15, 1.11, .12, g, 10);
  }
}
function makeRegister(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g); const lux = S.cur % 4 === 3;
  box(2.2, 1, 1, M(lux ? '#1c1c1c' : '#5a4034'), 0, .5, 0, g); box(2.3, .1, 1.1, M(lux ? '#c9a227' : '#7a5848', lux ? { metalness: .6, roughness: .3 } : {}), 0, 1.03, 0, g);
  box(.7, .45, .5, M('#2B2320'), .5, 1.3, -.1, g); box(.55, .25, .05, M('#7fe08a', { emissive: '#3a9a46', emissiveIntensity: .6 }), .5, 1.38, .16, g);
  const stack = new T.Group(); stack.position.set(-.55, 1.09, .12); g.add(stack); const tray = box(1.25, .03, .42, M('#c9a227', { metalness: .5, roughness: .35 }), -.35, 1.075, .12, g); tray.castShadow = false;
  const spot = box(1.6, .03, 1.2, M('#46b35a', { transparent: true, opacity: .35 }), 0, .02, 1.3, g); spot.castShadow = false;
  return { g, stack, money: 0, bills: [], pos: new T.Vector3(x, 0, z + 1.3) };
}
function makeBench(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g);
  const leather = M(['#6b4a3a', '#7a3b22', '#c0577a', '#7b1e2b'][S.cur % 4]); box(1, .45, 3.6, leather, 0, .3, 0, g); box(.3, .8, 3.6, leather, -.45, .75, 0, g);
  return { g, seats: [-1.15, 0, 1.15].map((dz, idx) => ({ idx, pos: new T.Vector3(x + .1, 0, z + dz), occ: null })) };
}
function makeWash(x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g); const k = S.cur % 4;
  if (k === 1) { // sıcak havlu dolabı
    box(1.3, 1.3, .9, M('#cfd3d8', { metalness: .4, roughness: .35 }), 0, .65, 0, g); box(1.1, .9, .05, M('#bfe2ee', { roughness: .1, transparent: true, opacity: .7 }), 0, .75, .46, g);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const t = cyl(.1, .1, .5, M('#ffffff'), -.39 + i * .26, .45 + r * .4, .1, g, 10); t.rotation.x = PI / 2; }
  } else if (k === 2) { // fön başlıklı koltuk
    box(1, .45, .9, M('#c0577a'), 0, .45, 0, g); box(1, .8, .2, M('#c0577a'), 0, .9, -.38, g);
    cyl(.38, .44, .45, M('#e0e6ee', { metalness: .35, roughness: .3 }), 0, 1.55, -.2, g); cyl(.04, .04, 1.2, M('#9aa3ad', { metalness: .6 }), -.55, .6, -.4, g);
  } else if (k === 3) { // masaj koltuğu
    const v = M('#2B2320', { roughness: .5 }); box(1.2, .5, 1, v, 0, .35, 0, g); const back = box(1.2, .9, .25, v, 0, .85, -.42, g); back.rotation.x = -.35; box(1.25, .06, 1.05, M('#c9a227', { metalness: .6, roughness: .3 }), 0, .62, 0, g);
  } else {
    box(1.3, .9, 1, M('#e9eef2'), 0, .45, 0, g); cyl(.4, .3, .2, M('#ffffff', { roughness: .2 }), 0, .95, -.1, g);
    cyl(.04, .04, .5, M('#cfd3d8', { metalness: .7 }), 0, 1.2, -.42, g);
  }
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
  box(.18, .06, .1, M('#2B2320'), .16, .96, -.05, g); cyl(.02, .02, .25, M('#2B2320'), .16, 1.03, .06, g, 6);
  box(.3, .06, .2, M('#f4f1ea'), .1, .56, 0, g);
}
function poster(x, y, z, title, hue, ry) {
  const tex = canvasTex(160, 200, (c) => { c.fillStyle = '#fbf6ec'; c.fillRect(0, 0, 160, 200); c.fillStyle = hue; c.fillRect(0, 0, 160, 34); c.fillStyle = '#fff'; c.font = '800 20px sans-serif'; c.textAlign = 'center'; c.fillText(title, 80, 24);
    c.fillStyle = '#f0c29b'; c.beginPath(); c.arc(80, 112, 40, 0, PI * 2); c.fill(); c.fillStyle = title === 'BOYA' ? '#ff5fa2' : '#2B2320'; c.beginPath(); c.arc(80, 100, 42, PI, 0); c.fill();
    if (title === 'FADE') { c.fillRect(38, 100, 8, 24); c.fillRect(114, 100, 8, 24); } if (title === 'KLASİK') { c.beginPath(); c.moveTo(40, 96); c.quadraticCurveTo(80, 50, 124, 90); c.fill(); }
    if (title === 'SAKAL') { c.beginPath(); c.arc(80, 128, 34, 0, PI); c.fill(); }
    c.fillStyle = '#2B2320'; c.beginPath(); c.arc(66, 112, 4, 0, PI * 2); c.arc(94, 112, 4, 0, PI * 2); c.fill(); });
  const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; world.add(g); const m = new T.Mesh(new T.PlaneGeometry(.8, 1), new T.MeshBasicMaterial({ map: tex })); m.position.z = .03; tx(m); g.add(m); box(.88, 1.08, .04, M('#2B2320'), 0, 0, 0, g); return g;
}
function clock(x, y, z) {
  const tex = canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 60, 0, PI * 2); c.fill(); c.lineWidth = 8; c.strokeStyle = '#2B2320'; c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 26); c.moveTo(64, 64); c.lineTo(92, 74); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; c.fillStyle = '#2B2320'; c.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6); } });
  const m = new T.Mesh(new T.CircleGeometry(.4, 24), new T.MeshBasicMaterial({ map: tex })); m.position.set(x, y, z); tx(m); world.add(m);
}
function signPlane(w, h, text, bg, fg, par, y, z) {
  const W = 512, Hh = Math.round(512 * h / w);
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: canvasTex(W, Hh, (c) => { c.fillStyle = bg; c.fillRect(0, 0, W, Hh); c.fillStyle = fg; fitFont(c, text, W - 30, Math.round(Hh * .62)); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, Hh / 2 + 3); }) }));
  m.position.set(0, y, z); tx(m); par.add(m); return m;
}
function shopFront(x, z, w, name, awning, wallC, par) {
  const g = new T.Group(); g.position.set(x, 0, z); (par || world).add(g);
  box(w, 3.2, 3, M(wallC), 0, 1.6, -1.5, g);
  box(w - .8, 1.4, .05, M('#bfe2ee', { roughness: .1, metalness: .2 }), 0, 1.2, .02, g);
  const aw = box(w, .12, 1.2, M(awning), 0, 2.6, .5, g); aw.rotation.x = .3;
  for (let i = 0; i < Math.floor(w / .6); i++) box(.3, .14, 1.22, M('#ffffff'), -w / 2 + .3 + i * .6, 2.61, .5, g).rotation.x = .3;
  signPlane(w - .6, .6, name, '#2B2320', '#fff', g, 3, .03);
  return g;
}
function branchFront(x, i, par) { // başka bir şubenin dış cephesi (yolculukta görünür)
  const b = B(i), g = shopFront(x, 4, 9, `${CO(i).flag} ŞUBE ${i + 1} · ${brName(i)}`, b.trim, b.wall, par);
  const pt = canvasTex(64, 128, (c) => { for (let k = 0; k < 8; k++) { c.fillStyle = ['#e23b3b', '#fff', '#2f6fd6', '#fff'][k % 4]; c.fillRect(0, k * 16, 64, 16); } });
  cyl(.16, .16, 1.4, new T.MeshStandardMaterial({ map: pt }), 3.6, 1.1, .3, g); return g;
}
function lampPost(x, z, par) { const p = M('#2B2320'); cyl(.06, .08, 3, p, x, 1.5, z, par || world, 8); const l = sph(.22, M('#fff3c4', { emissive: '#ffd36b', emissiveIntensity: .8 }), x, 3.05, z, par || world); l.castShadow = false; }
function tree(x, z, par) { const P = par || world; cyl(.12, .16, 1.2, M('#7a5232'), x, .6, z, P, 8); const c = sph(.9, M('#4fa24a'), x, 1.9, z, P); c.scale.set(1, 1.15, 1); sph(.6, M('#3f8a3a'), x + .4, 1.6, z + .2, P); }

/* ---------- araçlar ---------- */
function makeCar(col, roof, stripe, roofBg, roofFg) {
  const g = new T.Group(), body = M(col, { roughness: .35, metalness: .25 }), glass = M('#1d2733', { roughness: .1, metalness: .5 }), tire = M('#1a1a1a');
  box(2.3, .5, 1.05, body, 0, .5, 0, g); box(1.3, .4, .94, glass, -.1, .95, 0, g); box(1.36, .08, 1.0, body, -.1, 1.18, 0, g);
  if (stripe) box(2.32, .1, 1.07, M(stripe), 0, .56, 0, g);
  [[-.75, .5], [.75, .5], [-.75, -.5], [.75, -.5]].forEach(([x, z]) => { const w = cyl(.24, .24, .16, tire, x, .24, z, g, 14); w.rotation.x = PI / 2; });
  const hl = M('#fff7c4', { emissive: '#ffe27a', emissiveIntensity: .8 }), tl = M('#d42a2a', { emissive: '#a00000', emissiveIntensity: .5 });
  [.32, -.32].forEach(z => { box(.05, .13, .22, hl, 1.16, .6, z, g); box(.05, .12, .2, tl, -1.16, .6, z, g); });
  if (roof) {
    const sg = new T.Group(); sg.position.set(-.1, 1.38, 0); g.add(sg); box(.95, .3, .3, M(roofBg || '#ffffff'), 0, 0, 0, sg);
    const t = canvasTex(256, 80, (c) => { c.fillStyle = roofBg || '#ffffff'; c.fillRect(0, 0, 256, 80); c.fillStyle = roofFg || '#d42a2a'; fitFont(c, roof, 236, 44); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(roof, 128, 43); });
    [1, -1].forEach(s => { const p = new T.Mesh(new T.PlaneGeometry(.9, .28), new T.MeshBasicMaterial({ map: t })); p.position.z = .16 * s; if (s < 0) p.rotation.y = PI; tx(p); sg.add(p); });
  }
  return g;
}
/* Siirt Lider Sürücü Kursu binası (şubelerin arasında) */
function liderFront(x, z, par) {
  const P = par || world, g = new T.Group(); g.position.set(x, 0, z); P.add(g); const w = 9;
  box(w, 3.8, 3, M('#f7f5f0'), 0, 1.9, -1.5, g);
  box(w + .02, .5, .06, M('#1e4fa8'), 0, .25, .03, g); box(w + .02, .14, .06, M('#d42a2a'), 0, .57, .03, g);
  box(2.7, 1.5, .05, M('#bfe2ee', { roughness: .1, metalness: .2 }), -2.7, 1.55, .04, g); box(2.7, 1.5, .05, M('#bfe2ee', { roughness: .1, metalness: .2 }), 2.7, 1.55, .04, g);
  box(1.3, 2.1, .05, M('#3a2c27'), 0, 1.05, .04, g);
  const sign = new T.Mesh(new T.PlaneGeometry(w - .4, 1.4), new T.MeshBasicMaterial({ map: canvasTex(640, 200, (c) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, 640, 200); c.strokeStyle = '#1e4fa8'; c.lineWidth = 10; c.strokeRect(5, 5, 630, 190);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#d42a2a'; c.font = '900 96px -apple-system,Segoe UI,sans-serif'; c.fillText('LİDER', 320, 66);
    c.fillStyle = '#1e4fa8'; c.fillRect(46, 120, 548, 62); c.fillStyle = '#ffffff'; fitFont(c, 'SÜRÜCÜ KURSU', 520, 46); c.fillText('SÜRÜCÜ KURSU', 320, 153);
  }) }));
  sign.position.set(0, 3.05, .06); tx(sign); g.add(sign);
  const pl = signPlane(1.5, .34, 'SİİRT', '#d42a2a', '#ffffff', g, 2.32, .07);
  const win = (wx, t) => { const m = new T.Mesh(new T.PlaneGeometry(2.3, .45), new T.MeshBasicMaterial({ map: canvasTex(256, 50, (c) => { c.clearRect(0, 0, 256, 50); c.fillStyle = '#1e4fa8'; fitFont(c, t, 240, 34); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 128, 27); }), transparent: true })); m.position.set(wx, 1.9, .08); tx(m); g.add(m); };
  win(-2.7, 'EHLİYET'); win(2.7, 'A1 · A2 · B');
  const car = makeCar('#ffffff', 'SÜRÜCÜ KURSU', '#d42a2a', '#ffffff', '#d42a2a'); car.position.set(x + 2.2, 0, 7.4); P.add(car);
  return g;
}

/* ---------- yan sokaklar: ana caddeden sağa ve sola dönen sokaklar, karşı kaldırım ve bloklar ---------- */
function streets(co) {
  const asph = asphTex(2, 13), walkM = paveTex(.5, 18), walkO = paveTex(100, 1.3), curb = M('#8e8a85', { roughness: .5 }), line = M('#f4f4f0', { roughness: .5 }), zebra = M('#f2f2ee', { roughness: .5 });
  const plane = (w, d, m, x, y, z) => { const o = new T.Mesh(new T.PlaneGeometry(w, d), m); o.rotation.x = -PI / 2; o.position.set(x, y, z); o.receiveShadow = true; world.add(o); return o; };
  // karşı kaldırım
  plane(200, 2.6, walkO, 20, .006, 13.9); box(200, .14, .14, curb, 20, .07, 12.6, world);
  CROSS.forEach(c => { const cx = (c.x0 + c.x1) / 2, w = c.x1 - c.x0;
    // kuzeye ve güneye giden sokak
    plane(w - 1.6, 38, asph, cx, .004, -14.6); plane(w - 1.6, 30, asph, cx, .004, 29.5);
    [c.x0 + .4, c.x1 - .4].forEach(x => { plane(.9, 38, walkM, x, .008, -14.6); plane(.9, 30, walkM, x, .008, 29.5); });
    for (let z = -32; z < 4; z += 3) box(.12, .02, 1.4, line, cx, .012, z, world);
    for (let z = 16; z < 44; z += 3) box(.12, .02, 1.4, line, cx, .012, z, world);
    // yaya geçitleri
    for (let i = 0; i < 6; i++) { box(.55, .02, 2.2, zebra, c.x0 + .8 + i * (w - 1.6) / 5.6, .013, 5.4, world); box(.55, .02, 2.2, zebra, c.x0 + .8 + i * (w - 1.6) / 5.6, .013, 13.6, world); }
    for (let i = 0; i < 5; i++) { box(2.2, .02, .55, zebra, c.x0 - 1.6, .013, 7.3 + i * 1.1, world); box(2.2, .02, .55, zebra, c.x1 + 1.6, .013, 7.3 + i * 1.1, world); }
    // köşe trafik levhası ve ışık
    [[c.x0 - .3, 4.6], [c.x1 + .3, 13.4]].forEach(([x, z], k) => { cyl(.06, .06, 3, M('#3b4046'), x, 1.5, z, world, 6); const h = box(.32, .9, .3, M('#1d2023'), x, 3.1, z, world);
      ['#ff2a2a', '#ffb000', '#25e05a'].forEach((col, j) => sph(.09, M(col, { emissive: col, emissiveIntensity: j === (k ? 2 : 0) ? 1.6 : .1 }), x, 3.4 - j * .28, z + .16, world)); });
    const sg = signPlane(1.6, .4, co.k === 'tr' ? (cx < 0 ? 'Gül Sokak' : 'Çınar Sokak') : co.k === 'de' ? (cx < 0 ? 'Rosenstraße' : 'Lindenweg') : co.k === 'fr' ? (cx < 0 ? 'Rue des Roses' : 'Rue du Parc') : co.k === 'it' ? (cx < 0 ? 'Via Roma' : 'Via Verdi') : co.k === 'jp' ? (cx < 0 ? '桜通り Sakura St' : '中央通り Chuo St') : (cx < 0 ? 'Rose Street' : 'Park Lane'), '#1f4fa8', '#ffffff', world, 3.2, 0);
    sg.position.set(c.x0 - .4, 3.2, 4.4);
    // sokak boyunca bloklar (arka sokak cepheleri)
    for (let z = -6; z > -32; z -= 9) { [c.x0 - 5, c.x1 + 5].forEach((x, k) => { if (x > -7 && x < 15) return; const g = new T.Group(); g.position.set(x, 0, z); world.add(g); const h = 5 + ((Math.abs(x * 7 + z * 3) | 0) % 4) * 2.2;
      box(8, h, 8, M(['#e8dcc6', '#d9c3a0', '#c9a57f', '#e2cfb2', '#b7c4cc'][(Math.abs(x + z) | 0) % 5]), 0, h / 2, 0, g);
      for (let fy = 1.8; fy < h - .6; fy += 2.4) for (let q = -2.6; q <= 2.6; q += 2.6) { const wv = box(.06, 1.1, 1.2, M('#3d5366', { roughness: .2 }), k ? -4.03 : 4.03, fy, q, g); if (co.k === 'tr' && fy > 2 && (q + fy) % 2 < 1) { box(.6, .1, 1.5, M('#d8d2c8'), k ? -4.3 : 4.3, fy - .6, q, g); for (let f = -.5; f <= .5; f += .25) sph(.08, M(['#e8365a', '#ff7fb0', '#ffd24d'][(f * 8 + 9 | 0) % 3]), k ? -4.4 : 4.4, fy - .45, q + f, g); } } }); }
  });
  // karşı sıra: dükkanlar, park ve bloklar
  const opp = co.k === 'tr' ? [['MARKET', '#3fae4f'], ['KAFE', '#7b1e2b'], ['BANKA', '#1e4fa8'], ['ECZANE', '#d42a2a'], ['LOKANTA', '#e08a2e']] : co.k === 'de' ? [['SUPERMARKT', '#3fae4f'], ['CAFÉ', '#7b1e2b'], ['BANK', '#1e4fa8'], ['IMBISS', '#e08a2e']] : co.k === 'fr' ? [['MARCHÉ', '#3fae4f'], ['CAFÉ', '#7b1e2b'], ['BANQUE', '#1e4fa8'], ['BISTRO', '#e08a2e']] : co.k === 'it' ? [['MERCATO', '#3fae4f'], ['CAFFÈ', '#7b1e2b'], ['BANCA', '#1e4fa8'], ['TRATTORIA', '#e08a2e']] : co.k === 'jp' ? [['MARKET', '#3fae4f'], ['CAFÉ カフェ', '#7b1e2b'], ['BANK 銀行', '#1e4fa8'], ['UDON', '#e08a2e']] : [['MARKET', '#3fae4f'], ['COFFEE', '#7b1e2b'], ['BANK', '#1e4fa8'], ['BURGERS', '#e08a2e']];
  let n = 0; for (let x = -12; x < 26; x += 9.4) { if (x > -16 && x < -15) continue; const g = shopFront(x, 15.2, 8.6, opp[n % opp.length][0], opp[n % opp.length][1], ['#efe2d2', '#e3ecf7', '#f6e3ea', '#e7f3e8'][n % 4]); g.rotation.y = PI; g.position.z = 15.2; n++; }
  [-38, -30, 36, 42].forEach(x => { const g = shopFront(x, 15.2, 7, opp[(n++) % opp.length][0], opp[n % opp.length][1], '#e9e2d2'); g.rotation.y = PI; });
  const bol = M('#1d1f22', { metalness: .6, roughness: .35 }), gold = M('#c9a227', { metalness: .7, roughness: .3 }); for (let x = -12; x <= 14; x += 2.6) { if (x > -2 && x < 2) continue; cyl(.07, .08, .75, bol, x, .37, 6.6, world, 10); sph(.08, gold, x, .78, 6.6, world); SOLIDS.push([x, 6.6, .1, .1]); }
  [-6.5, 6.5].forEach(x => { const g = new T.Group(); g.position.set(x, 0, 4.7); world.add(g); box(1.1, .55, .6, M('#2B2320', { roughness: .4 }), 0, .27, 0, g); for (let i = 0; i < 6; i++) sph(.16, M(i % 2 ? '#3f8a3a' : '#4fa24a'), -.4 + i * .16, .65, (i % 2) * .12 - .06, g); SOLIDS.push([x, 4.7, .55, .3]); });
  [-24, 23.5, 34.5].forEach(x => lampPost(x, 12.9)); SOLIDS.push([-24, 12.9, .15, .15], [23.5, 12.9, .15, .15], [34.5, 12.9, .15, .15]);
  [[-13, 13.2], [4, 13.2], [14, 13.2]].forEach(([x, z]) => { tree(x, z); SOLIDS.push([x, z, .3, .3]); });
}
function decorate() {
  const th = theme();
  // sokak: sol komşu dükkan, sağda Lider Sürücü Kursu, lamba, ağaç
  const co = CO(); const sh = co.k === 'tr' ? [th.left, co.shops[1], co.shops[2]] : co.shops;
  shopFront(-11, 4, 8, sh[0][0], sh[0][1], sh[0][2]); streets(co);
  if (co.school) liderFront(20.5, 4); else shopFront(20.5, 4, 9, co.k === 'jp' ? 'HOTEL ホテル' : 'HOTEL', '#2B2320', '#e9e2d2');
  shopFront(-26, 4, 8, sh[1][0], sh[1][1], sh[1][2]); shopFront(-35, 4, 8, sh[2][0], sh[2][1], sh[2][2]);
  [-4.6, 7.5, 15.6, -40].forEach(x => { const fl = co.fl; const t = canvasTex(96, 64, c => { if (co.k === 'jp') { c.fillStyle = '#fff'; c.fillRect(0, 0, 96, 64); c.fillStyle = fl[1]; c.beginPath(); c.arc(48, 32, 18, 0, PI * 2); c.fill(); } else if (co.k === 'tr') { c.fillStyle = fl[0]; c.fillRect(0, 0, 96, 64); c.fillStyle = '#fff'; c.beginPath(); c.arc(38, 32, 16, 0, PI * 2); c.fill(); c.fillStyle = fl[0]; c.beginPath(); c.arc(42, 32, 13, 0, PI * 2); c.fill(); c.fillStyle = '#fff'; c.font = '20px sans-serif'; c.fillText('★', 52, 39); } else if (co.k === 'de') { fl.forEach((f, i) => { c.fillStyle = f; c.fillRect(0, i * 21.3, 96, 22); }); } else if (co.k === 'gb' || co.k === 'us') { c.fillStyle = fl[2]; c.fillRect(0, 0, 96, 64); c.fillStyle = fl[1]; for (let i = 0; i < 7; i++) if (i % 2) c.fillRect(0, i * 9.2, 96, 9.2); c.fillStyle = fl[0]; c.fillRect(0, 0, 40, 32); } else { fl.forEach((f, i) => { c.fillStyle = f; c.fillRect(i * 32, 0, 33, 64); }); } });
    const m = new T.Mesh(new T.PlaneGeometry(.9, .6), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide })); m.position.set(x + .5, 2.5, 6.4); tx(m); world.add(m); }); tree(-22.6, 6.3); tree(-30.5, 6.3); lampPost(-40, 6.4);
  lampPost(-4.6, 6.4); lampPost(7.5, 6.4); lampPost(15.6, 6.4); tree(-9.6, 6.3); tree(33.6, 6.3);
  SOLIDS.push([10, 6.2, .95, .3], [-4.6, 6.4, .15, .15], [7.5, 6.4, .15, .15], [15.6, 6.4, .15, .15]); const ob = new T.Group(); ob.position.set(10, 0, 6.2); world.add(ob); box(1.8, .1, .5, M('#8a5a3a'), 0, .5, 0, ob); box(1.8, .5, .1, M('#8a5a3a'), 0, .8, -.25, ob); box(.1, .5, .5, M('#2B2320'), -.8, .25, 0, ob); box(.1, .5, .5, M('#2B2320'), .8, .25, 0, ob);
  const mat = new T.Mesh(new T.PlaneGeometry(2.2, 1.1), new T.MeshBasicMaterial({ map: canvasTex(220, 110, (c) => { c.fillStyle = '#7b1e2b'; c.fillRect(0, 0, 220, 110); c.strokeStyle = '#ffc93c'; c.lineWidth = 6; c.strokeRect(8, 8, 204, 94); c.fillStyle = '#ffc93c'; c.font = '800 30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; fitFont(c, CO().mat, 196, 30, 800); c.fillText(CO().mat, 110, 58); }) }));
  mat.rotation.x = -PI / 2; mat.position.set(0, .02, 3.1); tx(mat); world.add(mat);
  // salon içi
  shelf(-5.65, -3.6, PI / 2); clock(-2.3, 2.2, -7.82); poster(-5.8, 1.3, .9, ['FADE', 'SAKAL', 'BOYA', 'FADE'][S.cur % 4], ['#2f6fd6', '#8a5a3a', '#c0577a', '#c9a227'][S.cur % 4], PI / 2);
  plant(5.35, 3.3, .9); plant(-5.35, -7.3, .9);
  const rack = new T.Group(); rack.position.set(-5.3, 0, 3.2); world.add(rack); cyl(.04, .05, 1.9, M('#2B2320'), 0, .95, 0, rack, 6); sph(.18, M('#c0577a'), .14, 1.65, 0, rack).scale.set(1, 1.6, .6); sph(.16, M('#3a9ab8'), -.12, 1.55, .05, rack).scale.set(1, 1.7, .6);
  SOLIDS.push([-4.4, 2.5, .4, .4], [-5.3, 3.2, .25, .25]); const tb = new T.Group(); tb.position.set(-4.4, 0, 2.5); world.add(tb); cyl(.35, .35, .06, M('#8a5a3a'), 0, .55, 0, tb); cyl(.05, .05, .55, M('#2B2320'), 0, .27, 0, tb, 6); box(.3, .02, .22, M('#e23b3b'), -.08, .6, 0, tb).rotation.y = .3; box(.3, .02, .22, M('#2f6fd6'), .08, .62, .04, tb).rotation.y = -.2;
  chairs.forEach(ch => { if (ch.id === 'c1' || ch.id === 'c2') trolley(ch.pos.x - .95, ch.pos.z - 1); });
  if (S.cur % 4 === 1) { // çarşı: asma nazarlık ve kilim
    const k = new T.Mesh(new T.PlaneGeometry(3.2, 1.8), new T.MeshBasicMaterial({ map: canvasTex(256, 144, (c) => { c.fillStyle = '#9b2a2a'; c.fillRect(0, 0, 256, 144); c.strokeStyle = '#e0b040'; c.lineWidth = 6; c.strokeRect(10, 10, 236, 124); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#e0b040' : '#1e4fa8'; c.beginPath(); c.moveTo(40 + i * 44, 72); c.lineTo(60 + i * 44, 44); c.lineTo(80 + i * 44, 72); c.lineTo(60 + i * 44, 100); c.fill(); } }) }));
    k.rotation.x = -PI / 2; k.position.set(-1.6, .02, -1.6); world.add(k);
  }
  if (has('long')) poster(-5.8, 1.5, -5.4, 'UZUN', '#8a6ccf', PI / 2);
  if (has('dye') && has('r2')) { const g = new T.Group(); g.position.set(13.2, 0, -.9); world.add(g); SOLIDS.push([13.2, -.9, .45, .65]);
    box(.8, .95, 1.2, M('#ffffff'), 0, .47, 0, g); box(.9, .05, 1.3, M('#c0577a'), 0, .97, 0, g);
    ['#ff5fa2', '#4fb3ff', '#b06cff', '#ffd34d', '#ff7a3d', '#46b35a', '#c0392b'].forEach((c, i) => cyl(.055, .065, .24, M(c, { roughness: .3 }), (i % 2) * .16 - .08, 1.12, -.48 + i * .16, g, 10));
    cyl(.3, .36, .36, M('#e0e6ee', { metalness: .35, roughness: .3 }), -.15, 1.95, 0, g); cyl(.03, .03, .8, M('#9aa3ad', { metalness: .6 }), -.3, 1.4, 0, g);
    const l = label('🎨 BOYA SALONU', { bg: '#c0577a', col: '#fff', size: .38 }); l.position.set(-.2, 2.6, 0); tx(l); g.add(l); }
  if (has('r2')) { shelf(13.65, -3.2, -PI / 2); plant(13.3, 3.3, .9); poster(9.9, 1.8, -7.8, 'KLASİK', '#e85d3c'); chairs.forEach(ch => { if (ch.id === 'c3' || ch.id === 'c4') trolley(ch.pos.x - .95, ch.pos.z - 1); }); }
  if (has('r3')) {
    poster(-3.6, 1.8, -15.8, 'SAKAL', '#c9a227'); plant(-5.3, -15.3, 1.1); plant(13.3, -15.3, 1.1);
    SOLIDS.push([10.5, -12, 1.6, .6]); const sofa = new T.Group(); sofa.position.set(10.5, 0, -12); world.add(sofa); const vel = M('#7b1e2b'); box(3, .45, 1, vel, 0, .35, 0, sofa); box(3, .7, .3, vel, 0, .8, -.4, sofa); box(.3, .6, 1, vel, -1.4, .55, 0, sofa); box(.3, .6, 1, vel, 1.4, .55, 0, sofa);
    box(2, 1.1, .08, M('#111', { roughness: .2 }), 10.5, 2, -15.8, world); const scr = new T.Mesh(new T.PlaneGeometry(1.85, .95), new T.MeshBasicMaterial({ color: '#3a9ab8' })); scr.position.set(10.5, 2, -15.75); world.add(scr);
  }
}
function makeStop() { // araç çağırma durağı
  const g = new T.Group(); g.position.copy(STOP); world.add(g);
  const tex = canvasTex(256, 192, (x) => { x.fillStyle = 'rgba(255,201,60,.38)'; rrect(x, 6, 6, 244, 180, 22); x.fill(); x.setLineDash([18, 12]); x.lineWidth = 8; x.strokeStyle = '#ffc93c'; rrect(x, 6, 6, 244, 180, 22); x.stroke(); x.setLineDash([]); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 6; x.font = '900 60px sans-serif'; x.fillText('🚕', 128, 66); x.font = '800 30px -apple-system,Segoe UI,sans-serif'; x.fillText('ARAÇ ÇAĞIR', 128, 136); x.font = '700 22px -apple-system,Segoe UI,sans-serif'; x.fillText('diğer şubelere git', 128, 168); });
  const m = new T.Mesh(new T.PlaneGeometry(1.9, 1.4), new T.MeshBasicMaterial({ map: tex, transparent: true })); m.rotation.x = -PI / 2; m.position.y = .03; tx(m); g.add(m);
  cyl(.05, .05, 2.3, M('#2B2320'), -1.2, 1.15, -.55, g, 8);
  signPlane(.9, .45, 'DURAK', '#ffc93c', '#2B2320', g, 2.3, -.5).position.x = -1.2;
  SOLIDS.push([STOP.x - 1.2, STOP.z - .55, .1, .1]);
  return { g };
}


/* ---------- 🍬 Berber Şekeri makinesi (mini oyun) ---------- */
const ARC = { x: 5.2, z: 4.75, pz: 5.9 }, M3CD = 180; // 3 dk bekleme
const m3Left = () => Math.max(0, Math.ceil(((S.m3t || 0) - Date.now()) / 1000));
function arcPad(x, w, h) {
  x.clearRect(0, 0, w, h); const ok = !m3Left();
  x.fillStyle = ok ? 'rgba(255,95,162,.42)' : 'rgba(120,120,120,.35)'; rrect(x, 6, 6, w - 12, h - 12, 22); x.fill();
  x.setLineDash([18, 12]); x.lineWidth = 8; x.strokeStyle = ok ? '#ff5fa2' : '#9a9a9a'; rrect(x, 6, 6, w - 12, h - 12, 22); x.stroke(); x.setLineDash([]);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 6;
  fitFont(x, '🍬 BERBER ŞEKERİ', w - 30, 30, 900); x.fillText('🍬 BERBER ŞEKERİ', w / 2, 52);
  const t = ok ? 'OYNA!' : '⏳ ' + Math.floor(m3Left() / 60) + ':' + String(m3Left() % 60).padStart(2, '0'); x.font = '900 52px -apple-system,Segoe UI,sans-serif'; x.fillText(t, w / 2, 118); x.shadowBlur = 0;
}
function makeArcade() {
  const g = new T.Group(); g.position.set(ARC.x, 0, ARC.z); world.add(g); SOLIDS.push([ARC.x, ARC.z, .5, .32]);
  const pink = M('#ff5fa2', { roughness: .45 }), dark = M('#2B2320', { roughness: .6 });
  box(1, 1.7, .55, pink, 0, .85, 0, g); box(1.06, .12, .62, M('#ffd34d'), 0, 1.76, 0, g); box(1.06, .1, .62, M('#ffd34d'), 0, .05, 0, g);
  const scr = new T.Mesh(new T.PlaneGeometry(.78, .56), new T.MeshBasicMaterial({ map: canvasTex(156, 112, (x, w, h) => { const gg = x.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#6b2a63'); gg.addColorStop(1, '#c0577a'); x.fillStyle = gg; x.fillRect(0, 0, w, h);
    const ic = ['✂️', '💈', '🪒', '🧴', '💇', '🧔']; x.font = '24px "Apple Color Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) x.fillText(ic[(r * 4 + c * 3) % 6], 22 + c * 37, 22 + r * 34); }) }));
  scr.position.set(0, 1.25, .28); tx(scr); g.add(scr);
  box(.9, .1, .3, dark, 0, .88, .36, g); sph(.06, M('#e23b3b'), -.2, .96, .4, g); sph(.06, M('#2f6fd6'), .05, .96, .4, g); sph(.06, M('#46b35a'), .25, .96, .4, g);
  const l = label('🍬 ŞEKER', { bg: '#ff5fa2', col: '#fff', size: .42 }); l.position.set(0, 2.25, 0); tx(l); g.add(l);
  const tex = canvasTex(256, 160, (x, w, h) => arcPad(x, w, h)); const m = new T.Mesh(new T.PlaneGeometry(1.7, 1.05), new T.MeshBasicMaterial({ map: tex, transparent: true }));
  m.rotation.x = -PI / 2; m.position.set(ARC.x, .03, ARC.pz); tx(m); world.add(m);
  return { g, tex, arm: true, shown: -1 };
}
function updateArcade(dt) {
  if (!arcade || trip) return; const L = m3Left();
  if (L !== arcade.shown) { arcade.shown = L; const x = arcade.tex.userData.x; arcPad(x, 256, 160); arcade.tex.needsUpdate = true; }
  const o = player.o.position, on = Math.abs(o.x - ARC.x) < .85 && Math.abs(o.z - ARC.pz) < .55;
  if (!on) { arcade.arm = true; return; } if (!arcade.arm) return; arcade.arm = false;
  if (L) { toast(`🍬 Makine dinleniyor\n${Math.floor(L / 60)}:${String(L % 60).padStart(2, '0')} sonra tekrar oyna`); return; }
  playM3();
}
function playM3() {
  if (!window.M3) return; joy.on = false; joy.dx = joy.dy = 0; $('joy').style.display = 'none';
  S.m3t = Date.now() + M3CD * 1000; save(); paused = true;
  M3.open({ seconds: 45,
    sfx: (k, c) => { if (k === 'pop') { tone(520 + (c || 0) * 140, .09, 'triangle', .08, 900 + (c || 0) * 160); hap(8); } else if (k === 'swap') snip(.6); else if (k === 'bad') buzz(); else if (k === 'end') chime(); },
    onEnd: sc => {
      const r = Math.max(1, Math.round(sc * .1 * incomeK() * PK())); S.m3n = (S.m3n | 0) + 1; S.m3best = Math.max(S.m3best | 0, sc); mis('m3', sc, true); save();
      return { html: `Kazanç: <b>${money(r)}</b>` + (sc >= (S.m3best | 0) && S.m3n > 1 ? '<br>🎉 Yeni rekor!' : ''),
        buttons: [
          { t: '▶ Reklam izle · 2 katı (' + fmt(r * 2) + ')', y: 1, f: e => { if (!rewardReady()) { toast('⏳ Reklam hazırlanıyor, birazdan tekrar dene'); adPrep('reward'); return false; }
            showAdB('reward', ok => { if (ok) { S.m += r * 2; toast('💰 +' + money(r * 2)); } else S.m += r; bumpMoney(); coin(); save(); M3.close(); }); return false; } },
          { t: 'Topla (' + fmt(r) + ')', f: () => { S.m += r; bumpMoney(); coin(); save(); } }] };
    },
    onClose: () => { setPause(); last = performance.now(); updateHud(); } });
}

/* ---------- 🏆 oyun sonu + prestij ---------- */
function gameEnd() {
  hap(120); [0, 500, 1000, 1600].forEach(d => setTimeout(() => { confetti(player.o.position.clone()); chime(); }, d));
  const n = S.pr | 0;
  modal('🏆 Tebrikler, Berber Ustası!', `<div style="font-size:54px;line-height:1.1">🏆</div><b>${S.br.length} şubelik</b> berber zincirini kurdun, 7 ülkede dükkan açtın!<br>Toplam <b>${fmtFull(S.cuts || 0)}</b> müşteri tıraşladın.<br><br>
    <b>⭐ Prestij:</b> Her şeyi sıfırdan kur ama <b>kalıcı x${(Math.pow(1.5, n + 1)).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} kazanç</b> yıldızıyla.<br><button class="y wide" id="prB">⭐ Yıldız al, yeniden başla</button><small style="opacity:.7">ya da şubelerinde serbestçe oynamaya devam et</small>`,
    'Serbest oyna', () => { toast('🏆 Zincir tamam! İstediğin şubede oynamaya devam et.\n⚙️ Ayarlar → Prestij ile yeniden başlayabilirsin'); setBtns(); });
}
document.addEventListener('click', e => { if (e.target && e.target.id === 'prB') { $('modal').style.display = 'none'; MQ.length = 0; mOpen = false; doPrestige(); } });
function doPrestige() {
  S.pr = (S.pr | 0) + 1; S.br = [{ un: [], bank: 0, pd: {} }]; S.cur = 0; S.m = 0; x2 = 0; trip = null; if (taxi) { world.remove(taxi); taxi = null; }
  save(); buildWorld(); setPause(); setBtns(); $('panel').style.display = 'none'; setPause();
  setTimeout(() => { confetti(player.o.position.clone()); chime(); }, 300);
  toast(`⭐ ${S.pr}. yıldız! Tüm kazançlar kalıcı x${PK().toLocaleString('tr-TR', { maximumFractionDigits: 2 })}\nYeni zincir başlıyor`);
}

/* ---------- gerçekçi 3D karakterler (Quaternius, CC0) ---------- */
const RIGS = { m: [], w: [] }; let RIG_OK = false;
function loadRigs() {
  const L = new T.GLTFLoader(), list = [['m', 'Casual'], ['m', 'Casual2'], ['m', 'Suit'], ['m', 'Worker'], ['m', 'Beach'], ['m', 'Farmer'], ['w', 'Casual'], ['w', 'Formal'], ['w', 'Suit'], ['w', 'Worker'], ['w', 'Adventurer']];
  return Promise.all(list.map(([g, n]) => new Promise(res => L.load(`models/${g}_${n}.glb`, gl => {
    const sc = gl.scene; sc.updateMatrixWorld(true); const bb = new T.Box3().setFromObject(sc), h = bb.max.y - bb.min.y;
    sc.userData.k = 1.84 / h; sc.userData.y0 = -bb.min.y; RIGS[g].push({ n, sc }); res(); }, undefined, () => res())))).then(() => { const ord = list.map(x => x[1]); ['m', 'w'].forEach(g => RIGS[g].sort((a, b) => ord.indexOf(a.n) - ord.indexOf(b.n))); RIG_OK = RIGS.m.length > 0 && RIGS.w.length > 0; });
}
const SHIRT_MATS = /^(Purple|White|LightBlue|Grey|Orange|LimeGreen|Green|Blue|Red|Black|Brown|Yellow|Pink|DarkBlue|Beige|Gold|Main|Shirt)/i;
const _qa = new T.Quaternion(), _qp = new T.Quaternion(), _qi = new T.Quaternion(), _qx = new T.Quaternion(), _qz = new T.Quaternion(), AXX = new T.Vector3(1, 0, 0), AXZ = new T.Vector3(0, 0, 1);
function scQ(n, sc, q) { q.identity(); while (n && n !== sc) { q.premultiply(n.quaternion); n = n.parent; } return q; }
function rotW(b, sc, ax, az) { if (!b) return; scQ(b.parent, sc, _qp); _qi.copy(_qp).invert(); _qx.setFromAxisAngle(AXX, ax || 0); _qz.setFromAxisAngle(AXZ, az || 0); _qa.copy(_qx).multiply(_qz); b.quaternion.copy(_qi).multiply(_qa).multiply(_qp).multiply(b.userData.r0); }
function makeRig(o) {
  const set = o.female ? RIGS.w : RIGS.m; const src = o.outfit != null ? set[o.outfit % set.length] : pick(set);
  const sc = T.SkeletonUtils.clone(src.sc), k = src.sc.userData.k; const holder = new T.Group(); holder.add(sc); sc.scale.setScalar(k); sc.position.y = src.sc.userData.y0 * k;
  const bones = {}; sc.traverse(n => { if (n.isBone) { bones[n.name] = n; n.userData.r0 = n.quaternion.clone(); } });
  const skin = M(o.skin, { roughness: .6 }); skin.skinning = true; let tinted = false;
  sc.traverse(m => { if (!m.isMesh) return; m.castShadow = true; m.frustumCulled = false; const part = (m.name + ' ' + (m.parent ? m.parent.name : '')).toLowerCase();
    const one = mt => { const nm = (mt.name || '').toLowerCase(); if (nm === 'skin') return skin; const c = mt.clone(); c.roughness = .78; c.metalness = 0;
      if (/body/.test(part) && o.shirt && !tinted && !/gold|white|black/.test(nm)) { c.color.set(o.shirt); tinted = true; }
      if (/legs/.test(part) && o.pants) c.color.set(o.pants);
      return c; };
    m.material = Array.isArray(m.material) ? m.material.map(one) : one(m.material); });
  sc.updateMatrixWorld(true);
  // kafa: deri dışındaki büyük parçalar = hazır saç → gizle, yerine bizim (kesilebilir) saçımız gelir
  let headBox = new T.Box3();
  sc.traverse(m => { if (!m.isMesh) return; const part = (m.name + ' ' + (m.parent ? m.parent.name : '')).toLowerCase(); if (!/head/.test(part)) return;
    const mt = m.material, nm = (mt.name || '').toLowerCase(); const bb = new T.Box3().setFromObject(m);
    if (mt === skin) { headBox.union(bb); return; }
    if (/eye|brow/.test(nm) || (bb.max.y - bb.min.y) < .07) return; m.visible = false; });
  const hc = headBox.getCenter(new T.Vector3()), hs = headBox.getSize(new T.Vector3());
  return { holder, sc, bones, k, hc, hr: Math.max(hs.x, hs.z) / 2 };
}
/* ---------- karakterler ---------- */
const HAIRC = ['#2b2320', '#5a3a22', '#8a5a2b', '#c26a2a', '#e0b040', '#1e1e1e', '#7a7a7a'];
const SHIRTS = ['#e85d3c', '#3fae4f', '#6c8f3e', '#c0577a', '#8a6ccf', '#e0a030', '#3a9ab8', '#d9534f'];
const SKINS = ['#f0c29b', '#d9a27c', '#c98b64', '#a86e4b', '#e8b48c'];
function makePerson(o) {
  if (RIG_OK && !o.classic) return makePersonRig(o);
  const g = new T.Group(), body = new T.Group(); g.add(body);
  const shirt = M(o.shirt, { roughness: .7 }), skin = M(o.skin, { roughness: .6 }), pants = M(o.pants || '#3a3f4a'), hair = M(o.hair, { roughness: .9 }), shoe = M(o.shoe || '#2a2523');
  const legGeo = new T.CylinderGeometry(.11, .1, .42, 10); legGeo.translate(0, -.21, 0);
  const legL = new T.Mesh(legGeo, pants), legR = new T.Mesh(legGeo, pants); legL.position.set(-.13, .5, 0); legR.position.set(.13, .5, 0);
  [legL, legR].forEach(l => { l.castShadow = true; body.add(l); const f = box(.17, .1, .28, shoe, 0, -.44, .05, l); f.castShadow = true; });
  const torso = new T.Mesh(new T.SphereGeometry(.34, 18, 14), shirt); torso.scale.set(1, 1.15, .85); torso.position.y = .86; torso.castShadow = true; body.add(torso);
  let vest = null;
  if (o.vest) { vest = new T.Mesh(new T.SphereGeometry(.345, 18, 14, 0, PI * 2, 0, PI * .78), M(o.vest)); vest.scale.set(1.01, 1.12, .87); vest.position.y = .87; body.add(vest); box(.08, .5, .04, M('#f4f1ea'), 0, .9, .3, body); }
  if (o.apron) { const a = new T.Mesh(new T.CylinderGeometry(.3, .36, .55, 16, 1, true, -PI / 2.2, PI / 1.1), M(o.apron === 1 ? '#f4f1ea' : o.apron, { side: T.DoubleSide })); a.position.y = .78; body.add(a); }
  const armGeo = new T.CylinderGeometry(.075, .07, .42, 8); armGeo.translate(0, -.2, 0);
  const armL = new T.Mesh(armGeo, shirt), armR = new T.Mesh(armGeo, shirt); armL.position.set(-.36, 1.08, 0); armR.position.set(.36, 1.08, 0); armL.rotation.z = .18; armR.rotation.z = -.18;
  [armL, armR].forEach(a => { a.castShadow = true; body.add(a); sph(.085, skin, 0, -.44, 0, a); });
  if (o.tool) { const sc = new T.Group(); sc.position.set(0, -.5, .06); armR.add(sc); box(.03, .02, .22, M('#cfd3d8', { metalness: .8, roughness: .2 }), .02, 0, .1, sc).rotation.y = .25; box(.03, .02, .22, M('#cfd3d8', { metalness: .8, roughness: .2 }), -.02, 0, .1, sc).rotation.y = -.25; }
  const headG = new T.Group(); headG.position.y = 1.5; body.add(headG);
  const head = sph(.36, skin, 0, 0, 0, headG); head.scale.set(1, .98, .95);
  sph(.08, skin, -.35, -.02, 0, headG).scale.set(.6, 1, 1); sph(.08, skin, .35, -.02, 0, headG).scale.set(.6, 1, 1);
  sph(.06, skin, 0, -.06, .34, headG).scale.set(1, .9, .8);
  const white = M('#ffffff', { roughness: .3 }), pup = M('#1d1d1d', { roughness: .3 }), eyes = [];
  [-.13, .13].forEach(x => { const e = sph(.07, white, x, .05, .3, headG); e.scale.set(1, 1.15, .6); eyes.push(e); sph(.042, pup, x, .045, .345, headG).scale.set(1, 1.1, .6); });
  const brow = M(o.hair); [-.13, .13].forEach(x => { const b = box(.13, .025, .03, brow, x, .16, .33, headG); b.rotation.z = x > 0 ? -.12 : .12; b.castShadow = false; });
  const mouth = new T.Mesh(new T.TorusGeometry(.065, .014, 6, 12, PI), M('#7a2e2e')); mouth.rotation.z = PI; mouth.position.set(0, -.15, .33); headG.add(mouth);
  if (!o.noBlush) [-.21, .21].forEach(x => { const c = sph(.05, M('#ff8a8a', { transparent: true, opacity: .45 }), x, -.08, .3, headG); c.scale.z = .3; c.castShadow = false; });
  if (o.must) { const m = new T.Mesh(new T.TorusGeometry(.08, .028, 6, 12, PI), hair); m.position.set(0, -.11, .34); headG.add(m); }
  let beard = null; if (o.beard) { beard = new T.Mesh(new T.SphereGeometry(.33, 16, 10, 0, PI * 2, PI * .52, PI * .4), hair); beard.position.set(0, -.02, .03); headG.add(beard); }
  if (o.glasses) { const gm = M('#1d1d1d'); [-.13, .13].forEach(x => { const r = new T.Mesh(new T.TorusGeometry(.085, .015, 6, 16), gm); r.position.set(x, .05, .36); headG.add(r); if (o.glasses === 2) { const l = new T.Mesh(new T.CircleGeometry(.08, 16), M('#111', { roughness: .1, metalness: .6 })); l.position.set(x, .05, .365); headG.add(l); } }); box(.1, .015, .015, gm, 0, .06, .37, headG); }
  const hairG = new T.Group(); headG.add(hairG); const st = o.style == null ? (Math.random() * 4) | 0 : o.style, extras = [];
  const capA = new T.Mesh(new T.SphereGeometry(.38, 20, 12, 0, PI * 2, 0, PI * .5), hair); capA.position.y = .02; capA.rotation.x = -.15; capA.castShadow = true; hairG.add(capA);
  if (st === 1) extras.push(sph(.16, hair, 0, .3, -.22, hairG));
  if (st === 2) { for (let i = 0; i < 5; i++) { const s = box(.08, .16, .12, hair, 0, .36, .2 - i * .1, hairG); s.rotation.x = -.3 + i * .15; extras.push(s); } }
  if (st === 3) { const back = new T.Mesh(new T.SphereGeometry(.39, 16, 10, 0, PI * 2, PI * .45, PI * .3), hair); back.rotation.x = .25; back.position.z = -.04; hairG.add(back); extras.push(back); }
  const messy = new T.Group(); hairG.add(messy);
  if (o.messy) for (let i = 0; i < 12; i++) { const a = rnd(0, PI * 2), r = rnd(.12, .32); const t = sph(rnd(.11, .17), hair, Math.cos(a) * r, rnd(.18, .38), Math.sin(a) * r - .05, messy); t.scale.set(1, rnd(1.1, 1.8), 1); t.rotation.z = rnd(-.6, .6); }
  const sh = new T.Mesh(new T.CircleGeometry(.4, 18), new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .2, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .015; g.add(sh);
  return { o: g, body, legL, legR, armL, armR, head, headG, messy, hairG, cap: capA, extras, hairMat: hair, beard, vest, mouth, eyes, walk: 0, sit: 0, blink: rnd(1, 4) };
}

function makePersonRig(o) {
  const g = new T.Group(), body = new T.Group(); g.add(body);
  const R = makeRig(o); body.add(R.holder);
  const hair = M(o.hair, { roughness: .85 }); const shoe = null;
  const hb = R.bones['Head']; const headG = new T.Group(); body.add(headG); // saç grubu kafaya her karede yapıştırılır
  const sz = R.hr / .36 * 1.02; headG.userData = { sz };
  const dummy = () => new T.Object3D();
  const legL = dummy(), legR = dummy(), armL = dummy(), armR = dummy();
  if (o.tool) { const hand = R.bones['HandR']; if (hand) { const sc = new T.Group(); R.sc.updateMatrixWorld(true); const ws = new T.Vector3(); hand.getWorldScale(ws); sc.scale.setScalar(1 / (ws.x || 1)); hand.add(sc); const mm = M('#cfd3d8', { metalness: .8, roughness: .2 }); box(.02, .012, .16, mm, .015, 0, .08, sc).rotation.y = .25; box(.02, .012, .16, mm, -.015, 0, .08, sc).rotation.y = -.25; } }
  const hairG = new T.Group(); headG.add(hairG); const st = o.style == null ? (Math.random() * 4) | 0 : o.style, extras = [];
  const capA = new T.Mesh(new T.SphereGeometry(.38, 20, 12, 0, PI * 2, 0, PI * .5), hair); capA.position.y = .02; capA.rotation.x = -.15; capA.castShadow = true; hairG.add(capA);
  if (st === 1) extras.push(sph(.16, hair, 0, .3, -.22, hairG));
  if (st === 2) { for (let i = 0; i < 5; i++) { const s = box(.08, .16, .12, hair, 0, .36, .2 - i * .1, hairG); s.rotation.x = -.3 + i * .15; extras.push(s); } }
  if (st === 3) { const back = new T.Mesh(new T.SphereGeometry(.39, 16, 10, 0, PI * 2, PI * .45, PI * .3), hair); back.rotation.x = .25; back.position.z = -.04; hairG.add(back); extras.push(back); }
  let longH = null; if (o.long) { longH = new T.Group(); hairG.add(longH); const L = new T.Mesh(new T.CylinderGeometry(.36, .3, .9, 18, 1, true, PI * .1, PI * 1.8), hair); L.material.side = T.DoubleSide; L.position.set(0, -.38, -.07); L.rotation.y = PI; longH.add(L); const back = box(.62, .95, .12, hair, 0, -.4, -.26, longH); back.castShadow = true; longH.userData.k = 1; }
  const messy = new T.Group(); hairG.add(messy);
  if (o.messy) for (let i = 0; i < 12; i++) { const a = rnd(0, PI * 2), r = rnd(.12, .32); const t = sph(rnd(.11, .17), hair, Math.cos(a) * r, rnd(.18, .38), Math.sin(a) * r - .05, messy); t.scale.set(1, rnd(1.1, 1.8), 1); t.rotation.z = rnd(-.6, .6); }
  let beard = null; if (o.beard) { beard = new T.Mesh(new T.SphereGeometry(.33, 16, 10, 0, PI * 2, PI * .52, PI * .4), hair); beard.position.set(0, -.17, .05); headG.add(beard); }
  if (o.must) { const m = new T.Mesh(new T.TorusGeometry(.08, .03, 6, 12, PI), hair); m.position.set(0, -.25, .33); headG.add(m); }
  if (o.glasses) { const gm = M('#1d1d1d'); [-.13, .13].forEach(x => { const r = new T.Mesh(new T.TorusGeometry(.085, .015, 6, 16), gm); r.position.set(x, -.08, .36); headG.add(r); if (o.glasses === 2) { const l = new T.Mesh(new T.CircleGeometry(.08, 16), M('#111', { roughness: .1, metalness: .6 })); l.position.set(x, -.08, .365); headG.add(l); } }); box(.1, .015, .015, gm, 0, -.07, .37, headG); }
  const sh = new T.Mesh(new T.CircleGeometry(.4, 18), new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .2, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.y = .015; g.add(sh);
  return { o: g, body, rig: R, legL, legR, armL, armR, head: hb || headG, headG, messy, hairG, cap: capA, extras, hairMat: hair, beard, vest: null, mouth: dummy(), eyes: [], longH, walk: 0, sit: 0, blink: 1 };
}
const _hv = new T.Vector3(), _hq = new T.Quaternion(), _bv = new T.Vector3();
function poseRig(p, speed, dt) {
  const R = p.rig, sc = R.sc, b = R.bones, s = speed > .05 ? Math.sin(p.walk) : 0, sit = p.sit;
  const cut = p.cutting, ct = performance.now() / 70;
  rotW(b['UpperLegL'], sc, -s * .55 * (1 - sit) - sit * 1.5, 0); rotW(b['UpperLegR'], sc, s * .55 * (1 - sit) - sit * 1.5, 0);
  rotW(b['LowerLegL'], sc, Math.max(0, s) * .7 * (1 - sit) + sit * 1.5, 0); rotW(b['LowerLegR'], sc, Math.max(0, -s) * .7 * (1 - sit) + sit * 1.5, 0);
  rotW(b['UpperArmL'], sc, s * .45 - sit * .45, -1.32); rotW(b['UpperArmR'], sc, -s * .45 - sit * .45 - (cut ? .9 + Math.sin(ct) * .25 : 0), 1.32 - (cut ? .4 : 0));
  rotW(b['LowerArmL'], sc, -.25 - sit * .5, 0); rotW(b['LowerArmR'], sc, -.25 - sit * .5 - (cut ? .7 : 0), 0);
  R.holder.position.y = -sit * .36; R.holder.position.z = sit * .1;
  // saç grubunu kafa kemiğine yapıştır
  const hb = b['Head']; if (hb) { p.o.updateMatrixWorld(true); hb.getWorldPosition(_hv); p.body.worldToLocal(_hv); const d = R.hc.clone(); const hpos = new T.Vector3(); 
    p.headG.position.copy(_hv).add(_bv.set(0, R.hr * 1.25, R.hr * .12)); const sz = p.headG.userData.sz; p.headG.scale.setScalar(sz); }
}
function animPerson(p, speed, dt) {
  if (p.rig) { p.walk += dt * speed * 3.4; poseRig(p, speed, dt); return; }
  p.walk += dt * speed * 3.4; const s = speed > .05 ? Math.sin(p.walk) : 0;
  p.legL.rotation.x = s * .75 * (1 - p.sit) - p.sit * 1.45; p.legR.rotation.x = -s * .75 * (1 - p.sit) - p.sit * 1.45;
  p.armL.rotation.x = -s * .7 - p.sit * .5; p.armR.rotation.x = s * .7 - p.sit * .5 - (p.cutting ? 1.4 + Math.sin(performance.now() / 60) * .35 : 0);
  p.body.position.y = p.sit ? .3 : Math.abs(s) * .06;
  p.headG.rotation.z = speed > .05 ? Math.sin(p.walk * .5) * .05 : Math.sin(performance.now() / 900 + p.walk) * .03;
  p.blink -= dt; const closed = p.blink < 0; if (p.blink < -.12) p.blink = rnd(2, 5);
  p.eyes.forEach(e => e.scale.y = closed ? .15 : 1.15);
  if (p.angry) p.mouth.rotation.z = 0;
}
function faceTo(p, dx, dz, dt) { if (Math.abs(dx) + Math.abs(dz) < 1e-3) return; const a = Math.atan2(dx, dz); let d = a - p.o.rotation.y; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; p.o.rotation.y += d * Math.min(1, dt * 12); }

/* ---------- personel ---------- */
const trainK = () => (has('tr1') ? 1.35 : 1) * (has('tr2') ? 1.35 : 1);
function addStaff(kind, ci, vip) {
  const vestC = vip ? '#7b1e2b' : kind === 'barber' && has('tr2') ? '#c9a227' : kind === 'barber' && has('tr1') ? '#2B2320' : null;
  const p = makePerson({ outfit: kind === 'clean' ? 3 : 3, female: kind === 'clean', shirt: kind === 'cash' ? '#ffc93c' : kind === 'clean' ? '#3a9ab8' : vestC || '#46b35a', vest: vestC, apron: kind === 'cash' || vestC ? 0 : '#46b35a', skin: pick(SKINS), hair: pick(HAIRC), tool: kind === 'barber', must: kind !== 'clean' && Math.random() < .4 });
  world.add(p.o); const s = { kind, p, ci };
  if (kind === 'cash') { p.o.position.set(register.g.position.x + .3, 0, register.g.position.z - 1.2); p.o.rotation.y = 0; s.t = 0; }
  else if (kind === 'clean') { p.o.position.set(-2.6, 0, 2.4); s.home = new T.Vector3(-2.6, 0, 2.4); s.t = 0; const br = new T.Group(); br.position.set(.42, .1, .25); p.o.add(br); cyl(.025, .025, 1.45, M('#8a5a3a'), 0, .72, 0, br, 6).rotation.z = .25; const head = box(.42, .1, .14, M('#e0b040'), -.18, .04, 0, br); s.broom = br; }
  else { const c = chairs.find(c => c.i === ci); if (!c) { world.remove(p.o); return; } c.staff = s; p.o.position.copy(c.work); p.o.rotation.y = -PI / 2 - .5; }
  staff.push(s);
}

/* ---------- açılacak alanlar (padler) ---------- */
function padCost(u) { return Math.round(u.cost * costK() / 5) * 5; }
function refreshPads() {
  pads.forEach(p => world.remove(p.g)); pads = [];
  const left = padsLeft();
  const show = left.slice(0, 2);
  if (show.length && isEnd(show[0].id) && left.length > 1) show.length = 1;
  show.filter((u, i) => !(isEnd(u.id) && i > 0)).forEach(u => pads.push(makePad(U(u))));
}
function padsLeft() { // bu şubede açılabilecekler (sırayla)
  return UNLOCKS.filter(u => !has(u.id) && (u.room === 'r1' || has(u.room))
    && !(u.id === 'next' && (S.cur !== S.br.length - 1 || S.br.length >= MAXBR))
    && !(u.id === 'final' && S.cur !== HQ));
}
function makePad(u) {
  const cost = padCost(u), g = new T.Group(); g.position.set(u.pos[0], 0, u.pos[1]); g.scale.x = F; world.add(g);
  const big = isEnd(u.id), W = big ? 2.6 : 1.9, D = big ? 1.8 : 1.5;
  const pd = S.br[S.cur].pd, paid0 = Math.min(Math.floor(+pd[u.id] || 0), cost - 1);
  const tex = canvasTex(256, 192, (x) => drawPad(x, u, cost, Math.max(0, paid0), big));
  const m = new T.Mesh(new T.PlaneGeometry(W, D), new T.MeshBasicMaterial({ map: tex, transparent: true })); m.rotation.x = -PI / 2; m.position.y = .03; g.add(m);
  const fill = new T.Mesh(new T.PlaneGeometry(W - .12, D - .12), new T.MeshBasicMaterial({ color: big ? '#ffc93c' : '#46b35a', transparent: true, opacity: .55 })); fill.rotation.x = -PI / 2; fill.position.y = .025; fill.scale.x = .001; g.add(fill);
  const P = { u, g, tex, fill, paid: Math.max(0, paid0), acc: 0, cost, W, big }; padFill(P); return P;
}
function padFill(p) { p.fill.scale.x = Math.max(.001, p.paid / p.cost); p.fill.position.x = -(p.W - .12) / 2 * (1 - p.fill.scale.x);
}
function drawPad(x, u, cost, paid, big) {
  x.clearRect(0, 0, 256, 192); const col = big ? '#ffc93c' : '#46b35a';
  x.fillStyle = big ? 'rgba(255,201,60,.28)' : 'rgba(70,179,90,.25)'; rrect(x, 6, 6, 244, 180, 22); x.fill();
  x.setLineDash([18, 12]); x.lineWidth = 8; x.strokeStyle = col; rrect(x, 6, 6, 244, 180, 22); x.stroke(); x.setLineDash([]);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 6;
  fitFont(x, u.name, 232, 30, 800); x.fillText(u.name, 128, 46);
  const ct = money(cost - paid); fitFont(x, ct, 232, 54, 900); x.fillText(ct, 128, 102);
  if (u.sub) { fitFont(x, u.sub, 236, 24, 700); x.fillText(u.sub, 128, 152); }
  x.shadowBlur = 0;
}

/* ---------- müşteriler ---------- */
const REQ = { kisa: { t: '✂️ Kısa kesim', d: 'Saçı kısaltıldı', k: 1 }, fade: { t: '💈 Yanlar kısa', d: 'Yanları kısaltıldı', k: 1.2 }, sakal: { t: '🧔 Sakal tıraşı', d: 'Sakalı düzeltildi', k: 1.15 }, kazi: { t: '🪒 Kazıtma', d: 'Saçı kazındı', k: .9 }, boya: { t: '🎨 Saç boyama', d: 'Saçı boyandı', k: 1.8 }, uzun: { t: '💇 Uzun saç kesimi', d: 'Uzun saçı kesildi', k: 1.5 } };
let spawnT = 2, promT = 1;
function capacity() { return chairs.length + (bench ? 3 : 0) + 2; }
const patK = () => !has('decor') ? 1 : S.cur % 4 === 1 ? 1.6 : S.cur % 4 === 3 ? 1.3 : 1;
function priceFor(ch, c) {
  let p = 10; const k = S.cur % 4;
  if (has('decor') && (k === 0 || k === 3)) p *= 1.25;
  if (washSpot) p *= B().washK;
  if (ch && ch.vip) p *= 2;
  if (c) { p *= REQ[c.req].k; if (c.kind === 'celeb') p *= 3; if (c.kind === 'kid') p *= .8; }
  if (x2 > 0) p *= 2;
  return Math.round(p * incomeK() * PK());
}
function pickReq(kind, beard) {
  let L = B().req.concat(has('dye') ? [['boya', 2]] : []).filter(([r]) => (r !== 'sakal' || beard) && (r !== 'boya' || has('dye') || (S.cur % 4 === 2 && has('decor')))
    && !(kind === 'woman' && (r === 'kazi' || r === 'fade' || r === 'sakal')) && !(kind === 'kid' && (r === 'boya' || r === 'kazi' || r === 'sakal')));
  if (!L.length) L = [['kisa', 1]];
  let r = Math.random() * L.reduce((a, x) => a + x[1], 0); for (const x of L) { r -= x[1]; if (r <= 0) return x[0]; } return L[0][0];
}
function makeBubble(c) {
  const can = document.createElement('canvas'); can.width = 256; can.height = 112; const t = new T.CanvasTexture(can); t.encoding = T.sRGBEncoding;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(1.25, .55, 1); sp.renderOrder = 11; sp.position.y = 2.55; c.p.o.add(sp);
  if (c.kind === 'kid') { sp.scale.multiplyScalar(1 / .78); sp.position.y = 2.6 / .78 - .5; }
  return { sp, t, x: can.getContext('2d'), q: -1, mode: '-' };
}
function drawBubble(c, frac, mode) {
  const b = c.bub; if (!b) return; mode = mode || ''; const q = Math.round(clamp(frac, 0, 1) * 14); if (q === b.q && mode === b.mode) return; b.q = q; b.mode = mode;
  const x = b.x; x.clearRect(0, 0, 256, 112);
  x.fillStyle = mode === 'angry' ? '#ff5a4e' : '#ffffff'; rrect(x, 4, 4, 248, 80, 24); x.fill(); x.beginPath(); x.moveTo(112, 82); x.lineTo(128, 104); x.lineTo(144, 82); x.fill();
  x.fillStyle = mode === 'angry' ? '#fff' : '#2B2320'; x.textAlign = 'center'; x.textBaseline = 'middle';
  let t = REQ[c.req].t; if (c.kind === 'celeb' && !mode) t = '⭐ ' + t; if (mode === 'happy') t = '😊 ' + (REQ[c.req].d || 'Teşekkürler!'); if (mode === 'angry') t = '😠 Gidiyorum!';
  fitFont(x, t, 228, 34, 800); x.fillText(t, 128, mode ? 45 : 32);
  if (!mode) { x.fillStyle = '#e6ddd0'; rrect(x, 30, 58, 196, 14, 7); x.fill(); x.fillStyle = frac > .5 ? '#46b35a' : frac > .25 ? '#ffc93c' : '#ff5a4e'; rrect(x, 30, 58, Math.max(14, 196 * clamp(frac, 0, 1)), 14, 7); x.fill(); }
  b.t.needsUpdate = true;
}
function pickChair() { const free = chairs.filter(c => !c.occ); if (!free.length) return null; const st = free.filter(c => c.staff); const L = st.length ? st : free; return L[(Math.random() * L.length) | 0]; }
function spawnCustomer() {
  const freeChair = pickChair();
  const freeSeat = bench && bench.seats.find(s => !s.occ);
  const qn = customers.filter(c => c.slot === 'queue').length;
  let target = null, slot = null;
  if (freeChair) { slot = 'chair'; target = freeChair; } else if (freeSeat) { slot = 'bench'; target = freeSeat; } else if (qn < 2) { slot = 'queue'; target = { pos: new T.Vector3(-1.2 + qn * -1.1, 0, 5.8) }; } else return;
  const b = B(), r = Math.random(), K = b.kinds;
  const kind = r < K.celeb ? 'celeb' : r < K.celeb + K.woman ? 'woman' : r < K.celeb + K.woman + K.kid ? 'kid' : 'man';
  const beard = (kind === 'man' || kind === 'celeb') && Math.random() < b.beard;
  const long = has('long') && kind !== 'kid' && Math.random() < (kind === 'woman' ? .7 : .25);
  const p = makePerson({ shirt: kind === 'celeb' ? '#c9a227' : kind === 'woman' ? pick(['#e85d9c', '#c0577a', '#8a6ccf', '#3a9ab8', '#f2a03c']) : pick(SHIRTS), skin: pick(SKINS), hair: pick(HAIRC),
    pants: kind === 'celeb' ? '#1c1c1c' : pick(['#3a3f4a', '#2d4a6b', '#5a4a3a', '#6b6f78']), shoe: pick(['#2a2523', '#ffffff', '#8a5a2b']), messy: 1, beard,
    glasses: kind === 'celeb' ? 2 : Math.random() < .15, style: kind === 'woman' ? pick([1, 3]) : kind === 'kid' ? pick([0, 2]) : undefined, female: kind === 'woman' || (kind === 'kid' && Math.random() < .5), long, must: kind === 'man' && !beard && Math.random() < .2 });
  if (kind === 'kid') p.o.scale.setScalar(.78);
  p.o.position.copy(WP.street).add(new T.Vector3(rnd(-6, -3), 0, rnd(-.3, .3))); world.add(p.o);
  const c = { p, kind, req: long ? (has('dye') && Math.random() < .3 ? 'boya' : 'uzun') : pickReq(kind, beard), long, slot, target, state: 'walk', path: [], prog: 0, wait: 0, maxW: 0, patience: rnd(32, 45) * (kind === 'celeb' ? .6 : kind === 'kid' ? .8 : 1) * patK() * (floorHair.length > 90 && !has('clean') ? .8 : 1), price: 0 };
  c.bub = makeBubble(c); drawBubble(c, 1);
  if (target.occ !== undefined) target.occ = c;
  c.path = pathTo(target.pos, slot === 'queue'); customers.push(c);
}
function applyStyle(c) { // kesim bitince yeni saç gerçekten görünür: dağınıklık gider, sade ve parlak saç
  const p = c.p; p.messy.visible = false; p.hairG.scale.y = 1; p.hairMat.roughness = .45; p.hairMat.color.offsetHSL(0, 0, .03);
  if (p.longH) { if (c.req === 'uzun') { p.longH.scale.set(1, .45, 1); p.longH.position.y = .22; } }
  if (c.req === 'kazi') p.hairG.visible = false;
  else if (c.req === 'fade') { p.extras.forEach(e => e.visible = false); p.cap.scale.set(.98, .62, .98); p.cap.position.y = .07; }
  else if (c.req === 'kisa') { if (c.kind !== 'woman') p.extras.forEach(e => e.visible = false); }
  else if (c.req === 'boya') p.hairMat.color.copy(c.dyeC || new T.Color('#ff5fa2'));
  else if (c.req === 'sakal' && p.beard) { p.beard.scale.set(.94, .55, .94); p.beard.position.y = .04; }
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
  if (angry) { drawBubble(c, 0, 'angry'); buzz(); c.p.angry = 1; S.angry = (S.angry || 0) + 1; combo = 0; updCombo(); }
  promote();
}
function promote() {
  chairs.slice().sort((a, b) => (b.staff ? 1 : 0) - (a.staff ? 1 : 0) || Math.random() - .5).forEach(ch => { if (ch.occ) return; const w = customers.filter(c => c.slot === 'bench' && c.state === 'idle').sort((a, b) => b.wait - a.wait)[0]; if (w) { w.target.occ = null; w.slot = 'chair'; w.target = ch; ch.occ = w; w.state = 'walk'; w.p.sit = 0; w.path = pathBetween(w.p.o.position, ch.pos); } });
  if (bench) bench.seats.forEach(s => { if (s.occ) return; const q = customers.filter(c => c.slot === 'queue').sort((a, b) => b.wait - a.wait)[0]; if (q) { q.slot = 'bench'; q.target = s; s.occ = q; q.state = 'walk'; q.path = pathTo(s.pos); } });
  if (!bench) chairs.forEach(ch => { if (ch.occ) return; const q = customers.filter(c => c.slot === 'queue').sort((a, b) => b.wait - a.wait)[0]; if (q) { q.slot = 'chair'; q.target = ch; ch.occ = q; q.state = 'walk'; q.path = pathTo(ch.pos); } });
}
function cutTime(c) { return (has('scis') ? 1.5 : 2.3) * (c && c.req === 'boya' ? 1.4 : c && c.req === 'kazi' ? .8 : 1); }
let combo = 0, lastMe = -99, comboShow = 0;
function doneMark(c) { const h = new T.Vector3(); c.p.o.getWorldPosition(h); world.worldToLocal(h); h.y = 3.05; floatText(h, '✅ ' + REQ[c.req].d, '#2f6fd6');
  for (let i = 0; i < 10; i++) { const m = new T.Mesh(new T.OctahedronGeometry(.05), new T.MeshBasicMaterial({ color: '#fff7c4' })); const q = new T.Vector3(); c.p.headG.getWorldPosition(q); world.worldToLocal(q); m.position.copy(q).add(new T.Vector3(rnd(-.3, .3), rnd(.1, .4), rnd(-.3, .3))); world.add(m); fx.push({ kind: 'hair', o: m, t: 0, d: .7, v: new T.Vector3(rnd(-.6, .6), rnd(1, 2), rnd(-.6, .6)), r: 8 }); } }
function sweepAt(x, z, r) { let n = 0; for (let i = floorHair.length - 1; i >= 0; i--) { const o = floorHair[i]; if (Math.abs(o.position.x - x) < r && Math.abs(o.position.z - z) < r) { world.remove(o); floorHair.splice(i, 1); n++; } } return n; }
function updCleaner(s, dt) { const o = s.p.o.position;
  if (!s.tgt || s.t <= 0) { s.t = 0; let best = null, bd = 1e9; for (const h of floorHair) { const d = Math.hypot(h.position.x - o.x, h.position.z - o.z); if (d < bd) { bd = d; best = h; } } s.tgt = best ? best.position.clone().setY(0) : s.home.clone(); s.t = 6; }
  s.t -= dt; const dx = s.tgt.x - o.x, dz = s.tgt.z - o.z, d = Math.hypot(dx, dz);
  if (d > .35) { const st = 2.2 * dt; o.x += dx / d * Math.min(st, d); o.z += dz / d * Math.min(st, d); faceTo(s.p, dx, dz, dt); animPerson(s.p, 2.2, dt); if (s.broom) s.broom.rotation.y = 0; }
  else { animPerson(s.p, 0, dt); if (s.broom) s.broom.rotation.y = Math.sin(performance.now() / 120) * .6; if (sweepAt(o.x, o.z, .8)) { if (Math.random() < .3) tone(rnd(300, 420), .05, 'triangle', .02); } s.tgt = null; s.t = .5; } }
function updCombo() { const e = $('combo'); if (combo >= 2) { e.textContent = `🔥 Kombo x${combo}`; e.style.display = 'flex'; comboShow = 4; } else e.style.display = 'none'; }
function finishCut(c, ch, by) {
  const o = c.p.o.position; c.state = 'walk'; c.slot = 'pay'; ch.occ = null; c.p.sit = 0; applyStyle(c);
  c.price = priceFor(ch, c);
  if (by === 'me') { const now = performance.now() / 1000; combo = now - lastMe < 8 ? Math.min(5, combo + 1) : 1; lastMe = now; if (combo >= 2) { c.price = Math.round(c.price * (1 + .1 * (combo - 1))); floatText(o, `🔥 Kombo x${combo}`, '#ff8a3d'); mis('combo', combo, true); } updCombo(); mis('mine'); }
  else floatText(o, pick(['Harika!', 'Süper!', 'Çok iyi!']), '#46b35a');
  drawBubble(c, 1, 'happy'); hap(15); doneMark(c); S.cuts = (S.cuts || 0) + 1; mis('cuts'); if (c.req !== 'kisa') mis('req');
  const dest = washSpot ? washSpot.pos : register.pos.clone().add(new T.Vector3(rnd(-.6, .6), 0, rnd(0, .4)));
  c.path = pathBetween(o, dest); c.next = washSpot ? 'wash' : 'pay'; promote();
}
function updateCustomers(dt) {
  for (let i = customers.length - 1; i >= 0; i--) {
    const c = customers[i], o = c.p.o.position;
    if (c.state === 'walk' && c.slot !== 'pay') { if (moveAlong(c, dt, 3.4)) { c.state = 'idle'; if (c.slot === 'chair') { c.p.sit = 1; c.p.o.rotation.y = 0; } else if (c.slot === 'bench') { c.p.sit = 1; c.p.o.rotation.y = PI / 2; } else c.p.o.rotation.y = PI; } }
    else if (c.state === 'idle') {
      animPerson(c.p, 0, dt);
      if (c.slot === 'chair') {
        const ch = c.target, near = !trip && (player.o.position.distanceTo(ch.work) < 1.5 || player.o.position.distanceTo(ch.pos) < 1.7);
        const by = ch.staff ? ch.staff : near ? 'me' : null;
        if (by) {
          c.prog += dt / cutTime(c) * (by === 'me' ? 1 : .75 * trainK()); c.cutting = by;
          if (Math.random() < dt * 9) { hairBit(c); if (by === 'me') snip(); else if (Math.random() < .25) snip(.12 / Math.max(1, staff.length * .5)); }
          c.p.messy.scale.setScalar(Math.max(.05, 1 - c.prog)); c.p.messy.position.y = -c.prog * .1;
          if (c.req === 'kazi') c.p.hairG.scale.y = Math.max(.3, 1 - c.prog * .7);
          if (c.req === 'uzun' && c.p.longH) { c.p.longH.scale.y = 1 - c.prog * .55; c.p.longH.position.y = c.prog * .22; }
          if (c.req === 'boya') { if (!c.dyeC) c.dyeC = new T.Color(pick(['#ff5fa2', '#4fb3ff', '#b06cff', '#ffd34d', '#ff7a3d', '#c0392b'])); if (!c.hair0) c.hair0 = c.p.hairMat.color.clone(); c.p.hairMat.color.copy(c.hair0).lerp(c.dyeC, c.prog); }
          if (c.req === 'sakal' && c.p.beard) c.p.beard.scale.y = 1 - c.prog * .45;
          if (c.prog >= 1) finishCut(c, ch, by);
        } else { c.wait += dt * .6; c.cutting = null; }
        if (c.state === 'idle' && c.prog > 0) { ch.ring.visible = ch.ringBg.visible = true; ch.ring.geometry.dispose(); ch.ring.geometry = new T.RingGeometry(.3, .44, 32, 1, PI / 2, -Math.max(.001, c.prog) * PI * 2); ch.ring.material.color.set('#46b35a'); }
        else ch.ring.visible = ch.ringBg.visible = false;
        if (c.state === 'idle' && !c.prog) drawBubble(c, 1 - c.wait / c.patience);
        c.maxW = Math.max(c.maxW, c.wait / c.patience);
        if (c.state === 'idle' && c.wait > c.patience) { ch.ring.visible = ch.ringBg.visible = false; leave(c, true); }
      } else if (c.slot === 'bench' || c.slot === 'queue') { c.wait += dt; c.maxW = Math.max(c.maxW, c.wait / c.patience); drawBubble(c, 1 - c.wait / c.patience); if (c.wait > c.patience) leave(c, true); }
    }
    else if (c.state === 'wash') { c.t -= dt; animPerson(c.p, 0, dt); if (c.t <= 0) { c.state = 'walk'; c.next = 'pay'; c.path = pathBetween(o, register.pos.clone().add(new T.Vector3(rnd(-.6, .6), 0, rnd(0, .4)))); } }
    if (c.state === 'walk' && c.slot === 'pay' && !c.path.length) {
      if (c.next === 'wash') { c.state = 'wash'; c.t = 1.4; c.p.o.rotation.y = PI / 2; floatText(o, B().wash.fx, '#3a9ab8'); }
      else {
        c.slot = 'done'; c.state = 'out'; let v = c.price;
        if (c.maxW < .5) { const tip = Math.max(1, Math.round(c.price * .3)); v += tip; floatText(o.clone().add(new T.Vector3(0, .5, 0)), `Bahşiş +${money(tip)}`, '#c9a227'); mis('tips'); }
        payToRegister(v); if (c.bub) c.bub.sp.visible = false; c.path = pathOut(o);
      }
    }
    if (c.state === 'walk' && c.slot === 'pay' && c.path.length) moveAlong(c, dt, 3.4);
    if (c.state === 'out') { if (moveAlong(c, dt, 3.6)) { world.remove(c.p.o); disposeCust(c); customers.splice(i, 1); } }
  }
  promT -= dt; if (promT <= 0) { promT = .8; promote(); }
  spawnT -= dt; const n = customers.filter(c => c.slot === 'chair' || c.slot === 'bench' || c.slot === 'queue').length;
  if (spawnT <= 0) { spawnT = rnd(2.2, 3.6) * (chairs.length > 3 ? .7 : 1); if (n < capacity()) spawnCustomer(); }
  chairs.forEach(ch => { if (!ch.occ) ch.ring.visible = ch.ringBg.visible = false; });
  staff.forEach(s => { if (s.kind === 'clean') { updCleaner(s, dt); return; } if (s.kind === 'barber') { const ch = chairs.find(c => c.staff === s); s.p.cutting = ch && ch.occ && ch.occ.cutting === s; animPerson(s.p, 0, dt); } else animPerson(s.p, 0, dt); });
  player.cutting = chairs.some(ch => ch.occ && ch.occ.cutting === 'me');
}

/* ---------- para ---------- */
const billGeo = new T.BoxGeometry(.42, .022, .21);
const noteTex = (v, c1, c2) => canvasTex(256, 128, x => { const g = x.createLinearGradient(0, 0, 256, 128); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, 256, 128); x.strokeStyle = 'rgba(255,255,255,.65)'; x.lineWidth = 5; x.strokeRect(8, 8, 240, 112);
  x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.arc(70, 64, 34, 0, PI * 2); x.fill(); x.fillStyle = '#fff'; x.font = '900 52px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('₺', 70, 66); x.font = '900 44px sans-serif'; x.fillText(v, 178, 66); });
const NOTES = [noteTex('100', '#3a9ab8', '#2b6f8f'), noteTex('200', '#c0577a', '#8a3a5a'), noteTex('50', '#e08a2e', '#b0601a')].map(t => [M('#e9e2cc'), M('#e9e2cc'), new T.MeshStandardMaterial({ map: t, roughness: .7 }), M('#e9e2cc'), M('#e9e2cc'), M('#e9e2cc')]);
const billMat = NOTES[0], billMat2 = NOTES[1];
function payToRegister(v) {
  register.money += v; coin();
  const n = register.bills.length; if (n < 30) { const b = new T.Mesh(billGeo, NOTES[n % 3]); const col = n % 3, h = Math.floor(n / 3); b.position.set(col * .46 - .1, h * .024, rnd(-.015, .015)); b.rotation.y = rnd(-.06, .06); b.castShadow = true; register.stack.add(b); register.bills.push(b); }
  regLabel();
  floatText(register.g.position.clone().add(new T.Vector3(-.4, 1.4, 0)), '+' + money(v), '#2b8a3b');
}
let collectT = 0;
function regLabel() { if (!register) return; if (register.lab) { register.g.remove(register.lab); register.lab.material.map.dispose(); register.lab = null; }
  if (register.money > 0) { const l = label('💵 ' + money(register.money), { bg: '#2b8a3b', col: '#fff', size: .42 }); l.position.set(0, 2.05, .1); tx(l); register.g.add(l); register.lab = l; } }
function updateMoney(dt) {
  const rp = register.g.position, pp = player.o.position;
  const near = !trip && Math.max(0, Math.abs(pp.x - rp.x) - 1.1) ** 2 + Math.max(0, Math.abs(pp.z - rp.z) - .5) ** 2 < 1.3 * 1.3;
  const cashier = staff.find(s => s.kind === 'cash');
  collectT -= dt;
  if (register.money > 0 && (near || (cashier && collectT <= 0))) {
    collectT = cashier && !near ? 1.2 : 0;
    const take = Math.round(register.money); register.money = 0; S.m += take; S.col = 1; save();
    register.bills.forEach((b, k) => { const w = new T.Vector3(); b.getWorldPosition(w); world.worldToLocal(w); register.stack.remove(b); world.add(b); b.position.copy(w); fx.push({ kind: 'bill', o: b, t: 0, d: .35 + k * .025, to: near ? null : cashier.p.o }); });
    register.bills = []; regLabel(); coin(); hap(10); bumpMoney();
  }
}
function bumpMoney() { const e = $('money'); e.style.transform = 'scale(1.12)'; setTimeout(() => e.style.transform = '', 120); updateHud(); }

/* ---------- diğer şubelerin geliri ---------- */
function rateOf(i) { // sn başına pasif gelir (çıraklı koltuklar)
  const un = S.br[i].un, h = id => un.indexOf(id) >= 0, b = B(i);
  const n = ['b1', 'b2', 'b3', 'b4'].filter(h).length + (h('b5') ? 4 : 0); if (!n) return 0;
  let p = 10 * incomeK(i); if (h('decor') && (i % 4 === 0 || i % 4 === 3)) p *= 1.25; if (h('wash')) p *= b.washK;
  const sp = .75 * (h('tr1') ? 1.35 : 1) * (h('tr2') ? 1.35 : 1);
  return n * p * sp / 9 * .08 * (h('cash') ? 1 : .5) * PK(); // aktif oyunun ~ %8'i
}
let bankT = 0;
function updateBanks(dt) { bankT += dt; if (bankT < 1) return; S.br.forEach((b, i) => { if (i === S.cur) return; const r = rateOf(i); b.bank = Math.min(b.bank + r * bankT, Math.floor(r * 1800)); }); bankT = 0; }
function nextCost() { const l = padsLeft(); return l.length ? Math.min(...l.map(padCost)) : padCost(UNLOCKS.find(u => u.id === 'next')); }
let OFF_TOT = 0;
setInterval(() => { const b = document.getElementById('offX2'); if (!b) return; const r = rewardReady(); b.disabled = !r; b.textContent = r ? b.dataset.lbl : '⏳ Reklam yükleniyor…'; if (!r) adPrep('reward'); }, 500);
function adMini(t) { const b = document.getElementById('offX2'); if (b) { b.textContent = t; setTimeout(() => b.dataset && (b.textContent = b.dataset.lbl), 1800); } else toast(t); }
document.addEventListener('click', e => { const b = e.target && e.target.id === 'offX2' ? e.target : null; if (!b || !OFF_TOT || b.disabled) return; showAdB('reward', ok => { if (!ok) { adMini('Reklam bulunamadı, birazdan tekrar dene'); return; } S.m += OFF_TOT; OFF_TOT = 0; b.remove(); bumpMoney(); coin(); save(); toast('💰 Ekstra kazanç alındı!'); }); });
function offline(sec) {
  if (!(sec >= 300)) return; sec = Math.min(sec, 3600); let tot = 0; S.br.forEach((b, i) => tot += rateOf(i) * sec);
  tot = Math.floor(Math.min(tot, nextCost() * .5)); if (tot < 1) return; // bedava açtırmasın: sıradaki eşyanın en fazla yarısı
  modal('💤 Sen yokken', `Çırakların çalışmaya devam etti.<br>Şubelerin <b>${money(tot)}</b> kazandı!<br><button class="y" id="offX2" style="margin-top:12px" data-lbl="▶ Reklam izle · 2 katı (${fmt(tot * 2)})">⏳ Reklam yükleniyor…</button>`, 'Topla', () => { S.m += tot; bumpMoney(); coin(); save(); });
  OFF_TOT = tot;
}

/* ---------- efektler ---------- */
function floatText(pos, txt, col) { const s = label(txt, { col: '#fff', bg: col, size: .42 }); s.position.copy(pos); s.position.y = Math.max(pos.y, 2.4); world.add(s); fx.push({ kind: 'txt', o: s, t: 0, d: 1.1 }); }
const hairGeo = new T.BoxGeometry(.05, .02, .14);
let floorHair = [];
function hairBit(c) { const m = new T.Mesh(hairGeo, c.p.hairMat.clone()); const h = new T.Vector3(); c.p.head.getWorldPosition(h); world.worldToLocal(h); m.position.copy(h).add(new T.Vector3(rnd(-.25, .25), .2, rnd(-.2, .2))); world.add(m); fx.push({ kind: 'hair', o: m, t: 0, d: 1.2, keep: 1, v: new T.Vector3(rnd(-.8, .8), rnd(.5, 1.2), rnd(-.4, .8)), r: rnd(-6, 6) }); }
function confetti(at) { const cols = ['#ffc93c', '#e23b3b', '#2f6fd6', '#46b35a', '#fff']; for (let i = 0; i < 40; i++) { const m = new T.Mesh(new T.PlaneGeometry(.12, .2), new T.MeshBasicMaterial({ color: pick(cols), side: T.DoubleSide })); m.position.copy(at).add(new T.Vector3(0, 1, 0)); world.add(m); fx.push({ kind: 'hair', o: m, t: 0, d: 1.6, v: new T.Vector3(rnd(-3, 3), rnd(3, 6), rnd(-3, 3)), r: rnd(-10, 10) }); } }
function updateFx(dt) {
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i]; f.t += dt; const k = f.t / f.d;
    if (f.kind === 'txt') { f.o.position.y += dt * 1.1; f.o.material.opacity = 1 - Math.max(0, k - .6) / .4; }
    else if (f.kind === 'hair') { f.v.y -= 9 * dt; f.o.position.addScaledVector(f.v, dt); if (f.o.position.y < .03) { f.o.position.y = .03; f.v.set(0, 0, 0); } f.o.rotation.z += f.r * dt; f.o.rotation.x += f.r * .5 * dt; }
    else if (f.kind === 'bill') { const tgt = f.to ? f.to.position.clone() : player.o.position.clone(); tgt.y += 1.3; f.o.position.lerp(tgt, Math.min(1, dt * 10)); f.o.position.y += Math.sin(k * PI) * .08; f.o.rotation.y += dt * 12; }
    if (k >= 1 && f.keep && f.o.position.y < .06) { f.o.position.y = .025; f.o.rotation.set(-PI / 2, 0, rnd(0, 6)); f.o.scale.set(1.6, 1.6, 1.6); floorHair.push(f.o); if (floorHair.length > 220) { const o = floorHair.shift(); world.remove(o); } fx.splice(i, 1); continue; }
    if (k >= 1) { world.remove(f.o); if (f.o.isSprite) f.o.material.map.dispose(); else if (f.o.geometry !== billGeo && f.o.geometry !== hairGeo) f.o.geometry.dispose(); fx.splice(i, 1); }
  }
}

/* ---------- padler: ödeme ---------- */
let padTick = 0, padDirty = 0;
function updatePads(dt) {
  padTick += dt;
  pads.forEach(p => {
    const on = Math.abs(player.o.position.x - p.g.position.x) < p.W / 2 && Math.abs(player.o.position.z - p.g.position.z) < (p.big ? .9 : .75);
    if (on && S.m > 0 && p.paid < p.cost) {
      p.acc += Math.max(p.cost / 1.6, 25) * dt; const pay = Math.min(Math.floor(p.acc), S.m, p.cost - p.paid);
      if (pay > 0) { p.acc -= pay; p.paid += pay; S.m -= pay; S.br[S.cur].pd[p.u.id] = p.paid; padDirty = 1; }
      if (padTick > .07) { padTick = 0; tone(700 + p.paid / p.cost * 600, .05, 'square', .03); const x = p.tex.userData.x; drawPad(x, p.u, p.cost, p.paid, p.big); p.tex.needsUpdate = true; updateHud(); }
      padFill(p);
      if (p.paid >= p.cost) { delete S.br[S.cur].pd[p.u.id]; unlock(p.u); return; }
    } else p.acc = 0;
    if (!on && padDirty) { padDirty = 0; save(); }
  });
}
function unlock(u) {
  if (register.money) { S.m += Math.round(register.money); register.money = 0; }
  curUn().push(u.id); if (u.id === 'next') S.br.push({ un: [], bank: 0, pd: {} }); save(); chime(); hap(40);
  const pp = player.o.position.clone(), rot = player.o.rotation.y; buildWorld(true); player.o.position.copy(pp); player.o.rotation.y = rot;
  freePlayer();
  if (u.id === 'next') {
    setTimeout(chime, 350); hap(80); confetti(player.o.position.clone());
    if (S.br.length - 1 === HQ) toast('🏆 GENEL MERKEZ açıldı!\nİstanbul’a, son şubene gidiyorsun…'); else toast(`🎉 ŞUBE ${S.br.length} açıldı!` + (CO(S.br.length - 1).k !== CO(S.br.length - 2).k ? `\n${CO(S.br.length - 1).flag} Yeni ülke: ${CO(S.br.length - 1).name} · para birimi ${CUR(S.br.length - 1)}` : '') + `\nAraç seni götürüyor…`); setTimeout(() => callTaxi(S.br.length - 1), 1200); return;
  }
  if (u.id === 'final') { S.won = (S.won | 0) + 1; save(); gameEnd(); return; }
  confetti(new T.Vector3(u.pos[0], 0, u.pos[1])); toast(u.name + ' açıldı!'); promote();
}
function freePlayer() {
  const o = player.o.position; if (!solid(o.x, o.z)) return;
  for (let r = .5; r < 4; r += .25) for (let a = 0; a < 16; a++) { const x = o.x + Math.cos(a / 16 * PI * 2) * r, z = o.z + Math.sin(a / 16 * PI * 2) * r; if (allowed(x, z) && !solid(x, z)) { o.x = x; o.z = z; return; } }
}

/* ---------- araçla şubeler arası yolculuk ---------- */
let trip = null, taxi = null, leaving = null, strip = null, stopT = 0, stopArm = true;
const newTaxi = () => { const t = CO(trip ? trip.to : S.cur).taxi; return makeCar(t[0], t[1], '#2B2320', '#2B2320', t[0] === '#1c1c1c' ? '#ffc21a' : t[0]); };
function callTaxi(to) {
  if (trip || to === S.cur || to < 0 || to >= S.br.length) return;
  closePanels(); trip = { to, ph: 'come', t: 0 }; maybeInter();
  if (leaving) { world.remove(leaving); leaving = null; }
  taxi = newTaxi(); taxi.position.set(STOP.x - 30, 0, LANE_Z); world.add(taxi); horn(); setHint('🚕 Araç geliyor…');
}
function buildStrip(to) { // yolculukta geçilen yer: Lider Sürücü Kursu'ndan sonra hedef şube
  strip = new T.Group(); world.add(strip);
  branchFront(BX, to, strip); shopFront(BX + 10.5, 4, 8, 'MARKET', '#3fae4f', '#dfe7ee', strip);
  [28, 37.5].forEach(x => lampPost(x, 6.4, strip)); tree(26.4, 6.3, strip); tree(44.5, 6.3, strip);
}
const BX = 31.5; // hedef şubenin cephesi
function drivePos(t, X0, X1) { // hızlan, sabit hızla dükkanların önünden geç, yavaşla
  const V = 10.5, ta = .7, td = 1.1, D = X1 - X0, da = V * ta / 2, dd = V * td / 2, tc = Math.max(0, (D - da - dd) / V);
  if (t < ta) return { x: X0 + .5 * V / ta * t * t, end: ta + tc + td };
  if (t < ta + tc) return { x: X0 + da + V * (t - ta), end: ta + tc + td };
  const u = Math.min(td, t - ta - tc); return { x: X0 + da + V * tc + V * u - .5 * V / td * u * u, end: ta + tc + td };
}
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
function fade(on) { $('fade').style.opacity = on ? 1 : 0; }
function walkTo(p, x, z, dt, sp) { const o = p.o.position, dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz); if (d < .05) { animPerson(p, 0, dt); return true; } const st = Math.min(d, sp * dt); o.x += dx / d * st; o.z += dz / d * st; faceTo(p, dx, dz, dt); animPerson(p, sp, dt); return false; }
function updateTrip(dt) {
  if (leaving) { leaving.position.x += dt * 14; if (leaving.position.x > 60) { world.remove(leaving); leaving = null; } }
  if (!trip) return; trip.t += dt; const c = taxi.position, X0 = STOP.x + .3;
  if (trip.ph === 'come') { const k = Math.min(1, trip.t / 1.8); c.x = lerp(STOP.x - 30, X0, 1 - Math.pow(1 - k, 3)); animPerson(player, 0, dt); if (k >= 1) { trip.ph = 'board'; trip.t = 0; horn(); } }
  else if (trip.ph === 'board') { if (walkTo(player, c.x, LANE_Z - .75, dt, 4.6) || trip.t > 2.5) { player.o.visible = false; tone(140, .08, 'square', .08); trip.ph = 'drive'; trip.t = 0; buildStrip(trip.to); setHint(''); } }
  else if (trip.ph === 'drive') { const d = drivePos(trip.t, X0, BX - .2); c.x = d.x; if (trip.t > d.end + .3) fade(1); if (trip.t > d.end + .75) arrive(); }
  else if (trip.ph === 'arrive') { const d = drivePos(trip.t, STOP.x - 30, X0), k = trip.t >= d.end ? 1 : 0; c.x = d.x; if (trip.t > .1) fade(0); if (k >= 1) { trip.ph = 'exit'; trip.t = 0; player.o.visible = true; player.o.position.set(c.x, 0, LANE_Z - .75); horn(); } }
  else if (trip.ph === 'exit') { if (walkTo(player, STOP.x + .2, 4.9, dt, 4.6) || trip.t > 2.5) { stopArm = false; leaving = taxi; taxi = null; const to = trip.to; trip = null; welcome(to); } }
}
function arrive() {
  const to = trip.to; S.cur = to; S.tripDone = 1; save(); buildWorld();
  taxi = newTaxi(); taxi.position.set(STOP.x - 34, 0, LANE_Z); world.add(taxi);
  player.o.visible = false; player.o.position.set(STOP.x, 0, LANE_Z - .75);
  camT.set(taxi.position.x * F, 0, 6.4); camK = 1;
  trip.ph = 'arrive'; trip.t = 0; mis('trip');
  toast(to === HQ ? '🏆 Genel Merkez · İstanbul\nSon şube! Burayı tamamla, zinciri bitir.' : `Şube ${to + 1}: ${B().name}`);
}
function welcome(i) {
  const b = Math.floor(S.br[i].bank); if (b > 0) { S.br[i].bank = 0; S.m += b; bumpMoney(); coin(); floatText(player.o.position.clone(), `Kasadan +${money(b)}`, '#2b8a3b'); toast(`💰 Bu şubede biriken: +${fmt(b)}`); save(); }
}
function updateStop(dt) {
  if (!stop || trip) return; const o = player.o.position, on = Math.abs(o.x - STOP.x) < .95 && Math.abs(o.z - STOP.z) < .7;
  if (!on) { stopArm = true; stopT = 0; return; }
  if (!stopArm) return; stopT += dt; if (stopT > .45) { stopArm = false; openMap(); }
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
  if (inR(ROOMS.r1) || inR(STREET) || CROSS.some(inR)) return true;
  if (z > 3.2 && z < 4.8 && x > -1.1 && x < 1.1) return true; // kapı
  if (has('r2') && (inR(ROOMS.r2) || (x > GAPS.r2.x0 && x < GAPS.r2.x1 && z > GAPS.r2.z0 + .3 && z < GAPS.r2.z1 - .3))) return true;
  if (has('r3') && (inR(ROOMS.r3) || (x > GAPS.r3.x0 + .3 && x < GAPS.r3.x1 - .3 && z > GAPS.r3.z0 && z < GAPS.r3.z1))) return true;
  return false;
}
function solid(x, z) {
  const pts = [[register.g.position.x, register.g.position.z, 1.25, .65]];
  if (bench) pts.push([bench.g.position.x, bench.g.position.z, .6, 1.9]);
  if (washSpot) pts.push([washSpot.g.position.x, washSpot.g.position.z, .75, .6]);
  return pts.concat(SOLIDS).some(p => Math.abs(x - p[0]) < p[2] + .22 && Math.abs(z - p[1]) < p[3] + .22);
}
function updatePlayer(dt) {
  if (trip) return;
  let ix = joy.dx, iz = joy.dy; if (keys.ArrowLeft || keys.a) ix = -1; if (keys.ArrowRight || keys.d) ix = 1; if (keys.ArrowUp || keys.w) iz = -1; if (keys.ArrowDown || keys.s) iz = 1;
  ix *= F; // aynalı şubede sağ-sol ekranla aynı kalsın
  const m = Math.min(1, Math.hypot(ix, iz)), sp = (has('shoe') ? 6.2 : 4.6) * m, o = player.o.position;
  if (m > .08) {
    const nx = o.x + ix / (Math.hypot(ix, iz) || 1) * sp * dt, nz = o.z + iz / (Math.hypot(ix, iz) || 1) * sp * dt;
    const stuck = solid(o.x, o.z), ok = (x, z) => allowed(x, z) && (stuck || !solid(x, z));
    if (ok(nx, nz)) { o.x = nx; o.z = nz; } else if (ok(nx, o.z)) o.x = nx; else if (ok(o.x, nz)) o.z = nz;
    else if (!allowed(o.x, o.z)) { o.x = lerp(o.x, 0, .2); o.z = lerp(o.z, 1, .2); }
    faceTo(player, ix, iz, dt);
  } else if (player.cutting) { const ch = chairs.find(c => c.occ && c.occ.cutting === 'me'); if (ch) faceTo(player, ch.pos.x - o.x, ch.pos.z - o.z, dt); }
  animPerson(player, sp, dt);
}

/* ---------- ipucu oku ---------- */
const GUIDES = []; for (let i = 0; i < 5; i++) { const g = new T.Mesh(new T.ConeGeometry(.25, .55, 4), M('#ffc93c', { emissive: '#ffb000', emissiveIntensity: .6 })); g.rotation.x = PI; g.visible = false; scene.add(g); GUIDES.push(g); }
function updateGuide() {
  const tg = []; const pp = player.o.position;
  if (register.money > 0 && !staff.find(s => s.kind === 'cash')) tg.push(register.pos);
  chairs.forEach(c => { if (c.occ && c.occ.state === 'idle' && !c.staff && !c.occ.cutting) tg.push(c.work); });
  const pd = pads.find(p => S.m >= p.cost - p.paid); if (pd) tg.push(pd.g.position);
  if (stop && !S.tripDone) tg.push(STOP);
  GUIDES.forEach((g, i) => { const t = tg[i]; g.visible = !trip && !!t && pp.distanceTo(t) > 1.6; if (t) { g.position.set(t.x * F, 2.2 + Math.sin(performance.now() / 180 + i) * .2, t.z); g.rotation.y += .05; } });
}

/* ---------- yönergeler ---------- */
const TIPS = [
  { t: 'Parmağını sürükleyerek yürü', done: () => S.tut },
  { t: '✂ Koltuktaki müşterinin yanına git, saçı kendiliğinden kesilir', done: () => S.cuts > 0 },
  { t: '💵 Kasanın önüne git, parayı topla', done: () => S.col },
  { t: '💬 Müşterinin isteği başının üstünde yazar. Çubuk bitmeden kes, bahşiş al!', done: () => S.cuts > 3 || S.br.length > 1 },
  { t: '🟩 Yeşil alana bas: Bekleme koltuğunu aç', done: () => has('bench') || S.br.length > 1 },
  { t: '🪑 2. koltuğu aç, daha çok müşteri gelsin', done: () => has('c2') || S.br.length > 1 },
  { t: '💇 Uzun saç bölümünü aç: uzun saçlı müşteriler gelsin (x1,5 kazanç)', done: () => has('long') || S.br.length > 1 },
  { t: '🧑 Çırak tut: 1. koltukta senin yerine o keser', done: () => has('b1') || S.br.length > 1 },
  { t: '🧹 Temizlikçi tut, yerdeki saçları süpürsün', done: () => has('clean') || S.br.length > 1 },
  { t: '🏠 Yeni bölüm aç, dükkanını büyüt', done: () => has('r2') || S.br.length > 1 },
  { t: '💁 Kasiyer tut, parayı o toplasın', done: () => has('cash') || S.br.length > 1 },
  { t: '🚕 Kapının yanındaki DURAK’a bas, araçla diğer şubene git', done: () => S.tripDone || S.br.length < 2 },
];
let tipNow = '', tipHold = 0, hintLock = 0;
function setHint(t) { hintLock = t ? 3 : 0; const e = $('hint'); e.textContent = t; e.style.opacity = t ? 1 : 0; tipNow = t; }
function updateTips(dt) {
  let t = ''; tipHold -= dt; if (hintLock > 0) { hintLock -= dt; return; }
  const tip = TIPS.find(x => !x.done()); if (tip) t = tip.t;
  if (!t && S.cur > 0 && curUn().length < 4) t = `🏪 Şube ${S.cur + 1}: önce koltukları ve çırakları aç, sonra bölümleri büyüt`;
  if (!t && S.cur === S.br.length - 1 && padsLeft().length === 1 && isEnd(padsLeft()[0].id)) t = S.cur === HQ ? '🏆 Son adım! Kapının önündeki BERBER ZİNCİRİ alanını aç' : '🏁 Bu şube tamam! Kapının önündeki YENİ ŞUBE alanına git';
  if (!t && has('r2') && !has('dye')) t = '🎨 Yan salonda Boya salonunu aç: saç boyama x1,8 kazanç';
  if (!t && !S.m3n && (S.cuts || 0) >= 6 && !m3Left()) t = '🍬 Kapının sağındaki ŞEKER makinesine bas: mini oyun oyna, para kazan!';
  if (floorHair.length > 90 && !has('clean')) t = '🧹 Yerler saç doldu! Müşteriler sabırsızlanıyor, temizlikçi tut';
  const waiting = chairs.find(c => c.occ && c.occ.state === 'idle' && !c.staff && !c.occ.cutting && c.occ.wait / c.occ.patience > .5);
  if (waiting && S.cuts > 0) t = '⏰ Müşteri bekliyor, sinirlenmeden saçını kes!';
  if (!t && register.money >= 40 && !staff.find(s => s.kind === 'cash')) t = '💵 Kasada para birikti, toplamayı unutma';
  if (t !== tipNow && tipHold <= 0) { tipNow = t; tipHold = 1.2; const e = $('hint'); e.textContent = t; e.style.opacity = t ? 1 : 0; }
}

/* ---------- günlük hediye ve görevler ---------- */
const MTPL = [
  { k: 'cuts', t: n => `${n} müşteri tıraşla`, n: [15, 25, 40] },
  { k: 'tips', t: n => `${n} bahşiş al`, n: [5, 10] },
  { k: 'req', t: n => `${n} özel istek karşıla (yanlar kısa, sakal, boya, uzun saç…)`, n: [6, 12] },
  { k: 'mine', t: n => `${n} müşteriyi kendin tıraşla`, n: [8, 15] },
  { k: 'combo', t: n => `Kombo x${n} yap (art arda hızlı kes)`, n: [3, 4] },
  { k: 'trip', t: () => 'Araçla başka şubene git', n: [1], need: () => S.br.length > 1 },
  { k: 'm3', t: n => `🍬 Berber Şekeri'nde ${fmtFull(n)} puan yap`, n: [1500, 2500] },
];
const dstr = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const misReward = i => Math.round(100 * (i + 1) * Math.pow(2, S.br.length - 1) * PK());
function dailyCheck() {
  const t = dstr(new Date()); if (S.day && S.day.d === t) return;
  const yd = dstr(new Date(Date.now() - 864e5)), g = S.gift || { last: '', streak: 0 };
  g.streak = g.last === yd ? Math.min(7, g.streak + 1) : 1; g.last = t; S.gift = g;
  const amt = Math.round(60 * g.streak * Math.pow(2, S.br.length - 1) * PK());
  const pool = MTPL.filter(m => !m.need || m.need()).sort(() => Math.random() - .5).slice(0, 3);
  S.day = { d: t, ms: pool.map(m => ({ k: m.k, n: pick(m.n), p: 0, c: 0 })) }; save();
  modal('🎁 Günlük hediye', `<div class="streak">${[1, 2, 3, 4, 5, 6, 7].map(d => `<span class="${d <= g.streak ? 'on' : ''}">${d}</span>`).join('')}</div>Gün ${g.streak} ödülü: <b>${fmt(amt)}</b><br><small>Her gün gel, ödül büyüsün. Bugünün görevleri de hazır 📋</small>`, 'Al', () => { S.m += amt; bumpMoney(); chime(); save(); updMisDot(); });
}
function mis(k, v, max) {
  if (!S.day) return; S.day.ms.forEach(m => { if (m.k !== k || m.p >= m.n) return; m.p = max ? Math.max(m.p, v) : m.p + (v || 1); if (m.p >= m.n) { m.p = m.n; toast('📋 Görev tamamlandı!\nÖdülünü al'); chime(); } }); updMisDot();
}
function updMisDot() { $('misDot').style.display = S.day && S.day.ms.some(m => m.p >= m.n && !m.c) ? 'block' : 'none'; }
function openMis() {
  const L = $('misList'); L.innerHTML = '';
  (S.day ? S.day.ms : []).forEach((m, i) => { const tp = MTPL.find(x => x.k === m.k), row = document.createElement('div'); row.className = 'mrow';
    row.innerHTML = `<div class="mt"><b>${tp.t(m.n)}</b><div class="bar"><i style="width:${Math.round(m.p / m.n * 100)}%"></i></div><small>${m.p}/${m.n} · Ödül ${fmt(misReward(i))}</small></div>`;
    const bt = document.createElement('button'); bt.textContent = m.c ? '✓' : 'Al'; bt.disabled = m.c || m.p < m.n; bt.className = m.p >= m.n && !m.c ? 'y' : '';
    bt.onclick = () => { if (m.c || m.p < m.n) return; m.c = 1; S.m += misReward(i); bumpMoney(); chime(); save(); updMisDot(); openMis(); };
    row.appendChild(bt); L.appendChild(row); });
  $('misP').style.display = 'flex'; setPause();
}

/* ---------- bonus: x2 kazanç ---------- */
let bonusNext = 150, bonusShow = 0, x2 = 0;
function updateBonus(dt) {
  if (x2 > 0) { x2 -= dt; const e = $('x2'); e.style.display = 'flex'; e.textContent = `💰 x2 kazanç · ${Math.max(0, Math.ceil(x2))} sn`; if (x2 <= 0) e.style.display = 'none'; return; }
  if (bonusShow > 0) { bonusShow -= dt; if (bonusShow <= 0) { $('bonus').classList.remove('on'); bonusNext = 300; } return; }
  bonusNext -= dt; if (bonusNext <= 0) { bonusShow = 25; $('bonus').classList.add('on'); tone(880, .15, 'triangle', .08); }
}


/* ---------- reklam (AdMob) ---------- */
const CAPP = window.Capacitor, AMB = CAPP && CAPP.Plugins && CAPP.Plugins.AdMob;
const ADU = CAPP && CAPP.getPlatform && CAPP.getPlatform() === 'android' ? { inter: 'ca-app-pub-9944945984155251/3545227717', reward: 'ca-app-pub-9944945984155251/7404581679' } : { inter: 'ca-app-pub-9944945984155251/2638185200', reward: 'ca-app-pub-9944945984155251/9012021865' };
const ADS = { ok: false, ready: {}, busy: {}, last: Date.now() };
function adPrep(k) { if (!AMB || !ADS.ok || ADS.ready[k] || ADS.busy[k]) return; ADS.busy[k] = 1; (k === 'reward' ? AMB.prepareRewardVideoAd({ adId: ADU.reward }) : AMB.prepareInterstitial({ adId: ADU.inter })).then(() => ADS.ready[k] = true).catch(() => { setTimeout(() => adPrep(k), 30000); }).finally(() => ADS.busy[k] = 0); }
function adInit() { if (!AMB) return; setTimeout(() => { Promise.resolve(AMB.trackingAuthorizationStatus ? AMB.trackingAuthorizationStatus() : { status: 'authorized' }).then(r => r && r.status === 'notDetermined' && AMB.requestTrackingAuthorization ? AMB.requestTrackingAuthorization() : 0).catch(() => {})
  .then(() => AMB.initialize({ maxAdContentRating: 'General' })).then(() => { ADS.ok = true; adPrep('reward'); adPrep('inter'); }).catch(() => {}); }, 300); }
const rewardReady = () => !AMB || !!ADS.ready.reward;
function showAdB(k, done) { if (!AMB) { done(true); return; } if (!ADS.ready[k]) { adPrep(k); done(k !== 'reward' ? true : false); return; } ADS.ready[k] = false; paused = true; muteAll(true);
  (k === 'reward' ? AMB.showRewardVideoAd() : AMB.showInterstitial()).then(() => done(true)).catch(() => done(k !== 'reward')).finally(() => { ADS.last = Date.now(); muteAll(false); setPause(); setTimeout(() => adPrep(k), 800); }); }
function maybeInter() { if (AMB && Date.now() - ADS.last > 180000) showAdB('inter', () => {}); }
function muteAll(on) { try { if (AC) on ? AC.suspend() : AC.resume(); } catch (e) {} }

/* ---------- HUD ve paneller ---------- */
function updateHud() { $('mv').textContent = money(S.m); $('lvl').textContent = (S.pr ? '⭐' + S.pr + ' ' : '') + (S.won ? '🏆 ' : '') + CO().flag + ' ' + (S.cur === HQ ? 'Genel Merkez' : 'Şube ' + (S.cur + 1)); }
let toastT = 0; function toast(t) { const e = $('toast'); e.textContent = t; e.style.whiteSpace = 'pre-line'; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2400); }
const MQ = []; let mOpen = false;
function modal(title, html, btn, cb) { MQ.push({ title, html, btn, cb }); if (!mOpen && $('start').style.display === 'none') nextModal(); }
function nextModal() { const m = MQ.shift(); if (!m) { mOpen = false; $('modal').style.display = 'none'; setPause(); return; } mOpen = true; $('mT').textContent = m.title; $('mB').innerHTML = m.html; $('mOk').textContent = m.btn; $('mOk').onclick = () => { m.cb && m.cb(); nextModal(); }; $('modal').style.display = 'flex'; setPause(); }
function setPause() { paused = mOpen || ['panel', 'mapP', 'misP', 'm3', 'av'].some(id => $(id) && $(id).style.display === 'flex'); }
function closePanels() { ['mapP', 'misP'].forEach(id => $(id).style.display = 'none'); setPause(); }
function openMap() {
  const L = $('mapList'); L.innerHTML = '';
  S.br.forEach((b, i) => { const here = i === S.cur, row = document.createElement('div'); row.className = 'brow' + (here ? ' here' : '');
    row.innerHTML = `<div class="bi" style="background:${B(i).wall}">${CO(i).flag}</div><div class="bt"><b>${i + 1}. ${brName(i)} <span class="ren" data-i="${i}" style="cursor:pointer">✏️</span></b><small>${here ? '📍 Buradasın' : `Kasada ${fmt(b.bank)} · dk'da +${fmt(rateOf(i) * 60)}`}</small></div>`;
    if (!here) { const bt = document.createElement('button'); bt.className = 'y'; bt.textContent = '🚕 Git'; bt.onclick = () => callTaxi(i); row.appendChild(bt); }
    L.appendChild(row); });
  const nx = S.br.length, row = document.createElement('div'); row.className = 'brow lock';
  if (nx < MAXBR) { row.innerHTML = `<div class="bi">🔒</div><div class="bt"><b>${CO(nx).flag} ${nx === HQ ? '🏆 Genel Merkez · İstanbul' : `Şube ${nx + 1} · ${CO(nx).name}`}</b><small>Son şubende “YENİ ŞUBE” alanını aç</small></div>`; L.appendChild(row); }
  L.querySelectorAll('.ren').forEach(e => e.onclick = () => renameBr(+e.dataset.i));
  $('mapP').style.display = 'flex'; setPause();
}
function renameBr(i) { const cur = brName(i); const html = `<input id="brIn" maxlength="22" value="${cur.replace(/"/g, '&quot;')}" style="width:100%;padding:12px;border-radius:12px;border:2px solid #e6ddd0;font:700 17px -apple-system,Segoe UI,sans-serif;text-align:center">`;
  $('mapP').style.display = 'none'; modal('✏️ Şube adı', `Şube ${i + 1} için dükkan adını yaz:<br><br>${html}`, 'Kaydet', () => { const v = (($('brIn') || {}).value || '').replace(/[<>]/g, '').trim().slice(0, 22); S.br[i].nm = v || null; save(); if (i === S.cur) { const pp = player.o.position.clone(), r = player.o.rotation.y; buildWorld(true); player.o.position.copy(pp); player.o.rotation.y = r; } toast('🏷️ ' + brName(i)); });
  setTimeout(() => { const e = $('brIn'); if (e) { e.focus(); e.select(); e.onkeydown = ev => ev.stopPropagation(); } }, 80); }

/* ---------- kamera ---------- */
const camT = new T.Vector3(); let camK = 0;
function updateCam(dt) {
  const viaCar = trip && taxi && (trip.ph === 'drive' || trip.ph === 'arrive'), src = viaCar ? taxi.position : player.o.position;
  camT.lerp(new T.Vector3(src.x * F, 0, viaCar ? 6.4 : src.z - 1.2), Math.min(1, dt * (viaCar ? 10 : 5)));
  camK = lerp(camK, viaCar ? 1 : 0, Math.min(1, dt * 3));
  const port = cam.aspect < .8, h = lerp(port ? 14.5 : 12, port ? 7.6 : 6.2, camK), dz = lerp(port ? 10.8 : 10, port ? 17 : 11, camK), ly = lerp(0, 1.9, camK);
  cam.position.set(camT.x, h, camT.z + dz); cam.lookAt(camT.x, ly, camT.z);
  sun.position.set(camT.x + 6, 18, camT.z + 8); sun.target.position.set(camT.x, 0, camT.z);
}

/* ---------- döngü ---------- */
let last = performance.now(), running = false, paused = false, dayT = 0;
function step(dt) {
  updateTips(dt); updatePlayer(dt); updateTrip(dt); updateStop(dt); updateCustomers(dt); updateMoney(dt); if (!trip) updatePads(dt); updateArcade(dt); updateFx(dt); updateGuide(); updateBanks(dt); updateBonus(dt);
  if (comboShow > 0) { comboShow -= dt; if (comboShow <= 0) $('combo').style.display = 'none'; }
  dayT += dt; if (dayT > 30) { dayT = 0; dailyCheck(); }
  if (world.userData.pole) world.userData.pole.offset.y -= dt * .6;
}
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!world || !player) return;
  if (running && !paused) step(dt);
  updateCam(dt); R.render(scene, cam);
}

/* ---------- menüler ---------- */

/* ---------- karakter oluşturma / giydirme ---------- */
const AV0 = { female: 0, outfit: 2, skin: '#f0c29b', hair: '#2b2320', style: 2, long: 0, must: 1, beard: 0, glasses: 0, shirt: '#2B2320', pants: '#2B2320' };
function avOpts() { const a = Object.assign({}, AV0, S.av || {}); return { female: !!a.female, outfit: a.outfit, skin: a.skin, hair: a.hair, style: a.style, long: a.long, must: a.must, beard: a.beard, glasses: a.glasses, shirt: a.shirt, pants: a.pants, tool: 1 }; }
const AVC = { shirt: ['#2B2320', '#ffffff', '#e85d3c', '#3fae4f', '#3a9ab8', '#8a6ccf', '#c0577a', '#e0a030', '#1e3a6e', '#7b1e2b'], pants: ['#2B2320', '#3a3f4a', '#1e3a6e', '#6b4a2b', '#7a7a7a', '#d8cbb0', '#2f5d3a'] };
const AVT = [
  ['Cinsiyet', 'female', [[0, '👨 Erkek'], [1, '👩 Kadın']]],
  ['Ten', 'skin', SKINS.map(c => [c])],
  ['Saç', 'style', [[0, 'Kısa'], [1, 'Topuz'], [2, 'Dik'], [3, 'Arkaya'], ['L', 'Uzun']]],
  ['Saç rengi', 'hair', HAIRC.map(c => [c])],
  ['Yüz', 'face', [['must', 'Bıyık'], ['beard', 'Sakal'], ['g1', 'Gözlük'], ['g2', 'Güneş gözlüğü']]],
  ['Kıyafet', 'outfit', null],
  ['Üst rengi', 'shirt', AVC.shirt.map(c => [c])],
  ['Alt rengi', 'pants', AVC.pants.map(c => [c])]];
let AVS = null, avTab = 0, avFirst = false;
function avDraft() { return AVS.a; }
function openAv(first) {
  avFirst = !!first; AVS = AVS || {}; AVS.a = Object.assign({}, AV0, S.av || {}); avTab = 0;
  $('av').style.display = 'flex'; setPause(); paused = true; avInitView(); avRebuild(); avUI();
}
function avInitView() {
  if (AVS.R) { avSize(); return; }
  const c = $('avC'); const R2 = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); R2.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  const sc = new T.Scene(); sc.add(new T.HemisphereLight(0xffffff, 0x6b5a4a, 1.1)); const dl = new T.DirectionalLight(0xffffff, .9); dl.position.set(2, 4, 3); sc.add(dl);
  const fl = new T.Mesh(new T.CircleGeometry(1.1, 32), new T.MeshBasicMaterial({ color: '#ffd34d', transparent: true, opacity: .25 })); fl.rotation.x = -PI / 2; sc.add(fl);
  const cam = new T.PerspectiveCamera(30, 1, .1, 50); cam.position.set(0, 1.35, 5.2); cam.lookAt(0, 1.05, 0);
  AVS.R = R2; AVS.sc = sc; AVS.cam = cam; AVS.rot = .35; AVS.spin = 0;
  let dx = null; c.addEventListener('pointerdown', e => { dx = e.clientX; AVS.spin = 0; }); c.addEventListener('pointermove', e => { if (dx == null) return; AVS.rot += (e.clientX - dx) * .012; dx = e.clientX; }); addEventListener('pointerup', () => { dx = null; });
  avSize(); let lt = performance.now();
  (function loop() { requestAnimationFrame(loop); if ($('av').style.display !== 'flex') return; const t = performance.now(), dt = Math.min(.05, (t - lt) / 1000); lt = t;
    if (AVS.p) { AVS.rot += AVS.spin * dt; AVS.p.o.rotation.y = AVS.rot; animPerson(AVS.p, 0, dt); } R2.render(sc, cam); })();
}
function avSize() { const c = $('avC'), w = c.clientWidth || 360, h = c.clientHeight || 280; AVS.R.setSize(w, h, false); AVS.cam.aspect = w / h; AVS.cam.updateProjectionMatrix(); }
function avRebuild() {
  if (AVS.p) AVS.sc.remove(AVS.p.o);
  const a = AVS.a; const o = avOptsFrom(a); AVS.p = makePerson(o); AVS.p.o.rotation.y = AVS.rot; AVS.sc.add(AVS.p.o);
}
function avOptsFrom(a) { const keep = S.av; S.av = a; const o = avOpts(); S.av = keep; return o; }
function avUI() {
  const a = AVS.a; $('avTabs').innerHTML = AVT.map((t, i) => `<button data-avt="${i}" class="${i === avTab ? 'on' : ''}">${t[0]}</button>`).join('');
  const [, key, opts0] = AVT[avTab]; let opts = opts0, h = '';
  if (key === 'outfit') { const n = (a.female ? RIGS.w : RIGS.m).length || 1; opts = Array.from({ length: n }, (_, i) => [i, 'Kıyafet ' + (i + 1)]); }
  h = opts.map(([v, lbl]) => {
    let on; if (key === 'face') on = v === 'g1' ? a.glasses === 1 : v === 'g2' ? a.glasses === 2 : !!a[v]; else if (key === 'style') on = v === 'L' ? !!a.long : !a.long && a.style === v; else on = String(a[key]) === String(v);
    return lbl ? `<button data-avo="${v}" class="${on ? 'on' : ''}">${lbl}</button>` : `<button data-avo="${v}" class="sw ${on ? 'on' : ''}" style="background:${v}" aria-label="${v}"></button>`;
  }).join('');
  $('avOpt').innerHTML = h;
}
function avPick(v) {
  const a = AVS.a, key = AVT[avTab][1];
  if (key === 'female') { a.female = +v; a.outfit = 0; if (a.female) { a.must = 0; a.beard = 0; a.long = 1; } else a.long = 0; }
  else if (key === 'face') { if (v === 'g1') a.glasses = a.glasses === 1 ? 0 : 1; else if (v === 'g2') a.glasses = a.glasses === 2 ? 0 : 2; else a[v] = a[v] ? 0 : 1; }
  else if (key === 'style') { if (v === 'L') a.long = a.long ? 0 : 1; else { a.long = 0; a.style = +v; } }
  else if (key === 'outfit') a.outfit = +v;
  else a[key] = v;
  snip && snip(.4); avRebuild(); avUI();
}
function avRandom() { const a = AVS.a; a.female = Math.random() < .5 ? 1 : 0; a.outfit = (Math.random() * ((a.female ? RIGS.w : RIGS.m).length || 1)) | 0; a.skin = pick(SKINS); a.hair = pick(HAIRC); a.style = (Math.random() * 4) | 0; a.long = a.female && Math.random() < .7 ? 1 : 0;
  a.must = !a.female && Math.random() < .5 ? 1 : 0; a.beard = !a.female && Math.random() < .3 ? 1 : 0; a.glasses = Math.random() < .25 ? 1 + (Math.random() < .4) : 0; a.shirt = pick(AVC.shirt); a.pants = pick(AVC.pants); avRebuild(); avUI(); }
function avSave() {
  S.av = Object.assign({}, AVS.a); save();
  if (player) { const pp = player.o.position.clone(), r = player.o.rotation.y, vis = player.o.visible; world.remove(player.o); player = makePerson(avOpts()); player.v = new T.Vector3(); player.o.position.copy(pp); player.o.rotation.y = r; player.o.visible = vis; world.add(player.o); }
  $('av').style.display = 'none'; setPause(); chime(); toast('👕 Yeni görünümün kaydedildi!');
  if (avFirst) { avFirst = false; offline(AWAY0); dailyCheck(); if (!mOpen) nextModal(); }
}
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-avt],[data-avo]'); if (!t) return; if (t.dataset.avt != null) { avTab = +t.dataset.avt; avUI(); } else avPick(t.dataset.avo); });
$('avRnd').onclick = avRandom; $('avOk').onclick = avSave;
$('avB').onclick = () => { $('panel').style.display = 'none'; openAv(false); };
addEventListener('resize', () => { if (AVS && AVS.R) avSize(); });
$('go').onclick = () => { $('start').style.display = 'none'; running = true; ac(); if (!S.av) { openAv(true); return; } offline(AWAY0); dailyCheck(); if (!mOpen) nextModal(); };
$('btnSet').onclick = () => { $('panel').style.display = 'flex'; setPause(); };
$('clsB').onclick = () => { $('panel').style.display = 'none'; setPause(); };
$('btnMis').onclick = openMis; $('misX').onclick = closePanels; $('mapX').onclick = closePanels;
$('bonus').onclick = () => { if (!rewardReady()) { toast('⏳ Reklam hazırlanıyor, birazdan tekrar dene'); adPrep('reward'); return; } showAdB('reward', ok => { if (!ok) return; $('bonus').classList.remove('on'); bonusShow = 0; bonusNext = 360; x2 = 120; chime(); toast('💰 2 dakika boyunca\nkazanç x2!'); }); };
adInit();
const setBtns = () => { $('prB2').style.display = S.won && S.br.length >= MAXBR ? 'block' : 'none'; $('sndB').textContent = '🔊 Ses: ' + (S.snd ? 'Açık' : 'Kapalı'); $('hapB').textContent = '📳 Titreşim: ' + (S.hap ? 'Açık' : 'Kapalı'); };
$('sndB').onclick = () => { S.snd = S.snd ? 0 : 1; save(); setBtns(); }; $('hapB').onclick = () => { S.hap = S.hap ? 0 : 1; save(); setBtns(); };
let rstArm = 0; $('rstB').onclick = () => { if (!rstArm) { rstArm = 1; $('rstB').textContent = '⚠️ Emin misin? Tekrar bas'; $('rstB').style.background = '#ff5a4e'; $('rstB').style.color = '#fff'; setTimeout(() => { rstArm = 0; $('rstB').textContent = '🗑️ Sıfırdan başla'; $('rstB').style.background = ''; $('rstB').style.color = ''; }, 3000); return; } rstArm = 0; $('rstB').textContent = '🗑️ Sıfırdan başla'; $('rstB').style.background = ''; $('rstB').style.color = ''; { S = { m: 0, cur: 0, br: [{ un: [], bank: 0 }], snd: S.snd, hap: S.hap, tut: 0, gift: S.gift, day: S.day }; trip = null; taxi = null; fade(0); save(); buildWorld(); $('panel').style.display = 'none'; setPause(); } };
setBtns();
let prArm = 0; $('prB2').onclick = () => { if (!prArm) { prArm = 1; $('prB2').textContent = '⚠️ Tüm şubeler sıfırlanır. Tekrar bas'; setTimeout(() => { prArm = 0; $('prB2').textContent = '⭐ Prestij: yeniden başla (kalıcı x1,5)'; }, 3000); return; } prArm = 0; doPrestige(); };
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); save(); if (AC && AC.state === 'running') AC.suspend(); last = performance.now(); }
  else { last = performance.now(); if (AC && AC.state === 'suspended' && S.snd) AC.resume(); if (hiddenAt && running) { offline((Date.now() - hiddenAt) / 1000); dailyCheck(); } hiddenAt = 0; }
});
addEventListener('pagehide', save);
setInterval(save, 5000);

$('go').disabled = true; const goTxt = $('go').textContent; $('go').textContent = 'Yükleniyor…';
loadRigs().catch(() => {}).then(() => { buildWorld(); updMisDot(); $('go').disabled = false; $('go').textContent = goTxt; window.BU_READY = 1; });
requestAnimationFrame(loop);
window.BU = { fmt, money, padsLeft, nextCost, offline, gameEnd, doPrestige, playM3, get arcade() { return arcade; }, PK, HQ, MAXBR, CO, brName, setTrip: v => { trip = v; }, camO: cam, mk: o => makePerson(o), scene, poseRig, worldCount: () => { let n = 0; world.traverse(() => n++); return n; }, fxCount: () => fx.length, step: dt => { running = true; step(dt); }, get chairs() { return chairs; }, get register() { return register; }, get staff() { return staff; }, get S() { return S; }, get customers() { return customers; }, get pads() { return pads; }, get player() { return player; }, get trip() { return trip; }, give: v => { S.m += v; updateHud(); }, unlock: id => { const u = UNLOCKS.find(x => x.id === id); if (u) unlock(U(u)); }, callTaxi, openMap, openMis, joy, cam: () => updateCam(1), get camK() { return camK; }, x2: v => { x2 = v; }, render: () => R.render(scene, cam), rateOf };
})();
