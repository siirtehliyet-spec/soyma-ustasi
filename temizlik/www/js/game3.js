'use strict';
/* Temizlik Ustası — yakın plan sürt-temizle: Köpük → Ov → Parlat */
const $ = id => document.getElementById(id), PI = Math.PI, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let S = { coins: 0, rep: 0, intro: 0, done: {}, stars: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem('tu_save3') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('tu_save3', JSON.stringify(S)); } catch (e) {} };

/* ================= KURGU ================= */
const INTRO = [
  { k: 'Önsöz', t: 'Dedemin minibüsü', x: 'Dedem Hamit Usta kırk yıl bu şehri temizledi. Bana eski bir minibüs, birkaç kova ve el yazısıyla dolu bir defter bıraktı: Usta Defteri.' },
  { k: 'Önsöz', t: 'ParlakPro geliyor', x: 'Şehre dev bir temizlik zinciri geldi: ParlakPro. Reklamlarla mahalleyi kapıyorlar ve dedemin dükkânını satın almak istiyorlar.' },
  { k: 'Önsöz', t: 'Söz verdim', x: 'Dedemin müşterilerine sahip çıkacağım. Evden okula, ofisten villaya, oto yıkamaya kadar her işi ben yapacağım. Sezon sonunda “Şehrin En İyi Ustası” ödülünü alırsam dükkân bizde kalır.' },
  { k: 'Usta Defteri · Sayfa 1', t: 'Nasıl çalışılır?', x: '👆 Kirli yüzeyin üstünde parmağını gezdir.\n1️⃣ Önce köpüğü sık, 2️⃣ sonra ov, 3️⃣ en son parlat.\nAlet kendiliğinden değişir. Bazı kirlerin altında kayıp eşyalar saklıdır — gözünü dört aç!' },
];
const T3 = [['sprey', 'Köpük', 'img/t_sprey.png'], ['sunger', 'Ov', 'img/t_sunger.png'], ['bez', 'Parlat', 'img/t_bez.png']];
const T3F = [['sprey', 'Köpük', 'img/t_sprey.png'], ['paspas', 'Sil', 'img/t_paspas.png'], ['bez', 'Parlat', 'img/t_bez.png']];
const T3C = [['basinc', 'Su püskürt', 'img/t_basinc.png'], ['sunger', 'Köpükle ov', 'img/t_sunger.png'], ['bez', 'Kurula', 'img/t_bez.png']];
const LOCS = [
  { id: 'ev', n: 'Fatma Teyze’nin evi', cust: 'Fatma Teyze', who: 'Emekli öğretmen, 74 yaşında', ini: 'FT', col: '#8A6CCF', pay: 300, par: 240,
    msg: 'Evladım, dizlerim artık el vermiyor. Ev çok kirlendi. Bir de rahmetli Ahmet’imin yüzüğü bir yerlerde kayboldu…',
    q: ['Sağ ol evladım, ama daha iyi olabilirdi.', 'Allah razı olsun, eline sağlık.', 'Ahmet’imin yüzüğünü buldun ya… Dedene ne kadar benziyorsun evladım 🥹'],
    hidden: { o: 'ocak', i: '💍', n: 'Ahmet Amca’nın yüzüğü', x: 'Ocağın kenarındaki yağın altından eski bir alyans çıktı. İçinde “Fatma 1978” yazıyor.' },
    objs: [['sehpa', 'Sehpa', 'T3', ['coffee', 'juice', 'dust', 'ketchup']], ['ocak', 'Ocak', 'T3', ['grease', 'grease', 'coffee', 'mud']], ['ayna', 'Banyo aynası', 'T3', ['smudge', 'lime', 'drops']], ['parke', 'Parke zemin', 'T3F', ['mud', 'foot', 'dust', 'juice']]] },
  { id: 'okul', n: 'Şehit Er Naci Varola Ortaokulu', cust: 'Nuri Bey', who: 'Okul müdürü', ini: 'NB', col: '#3D8BE0', pay: 420, par: 270,
    msg: 'Yarın veli toplantısı var ve 7-B sınıfı savaş alanı gibi! Tahta, sıralar, camlar… Bir sizin elinize güveniyorum usta.',
    q: ['Veliler biraz söylendi…', 'Teşekkürler, sınıf düzgün oldu.', 'Veliler “bu okul hiç bu kadar temiz olmamıştı” dedi. Öğretmenler odası size çay ısmarlıyor ☕'],
    hidden: { o: 'sira', i: '🖊️', n: 'Kayıp dolma kalem', x: 'Sıranın üstündeki karalamaların altından bir öğrencinin dedesinden kalma dolma kalemi çıktı.' },
    objs: [['tahta', 'Yazı tahtası', 'T3', ['chalk', 'chalk', 'smudge', 'dust']], ['sira', 'Öğrenci sırası', 'T3', ['crayon', 'gum', 'ink', 'juice']], ['pencere', 'Sınıf penceresi', 'T3', ['smudge', 'drops', 'dust', 'lime']], ['kursu', 'Öğretmen masası', 'T3', ['coffee', 'ink', 'dust']]] },
  { id: 'ofis', n: 'Kule Plaza 14. kat', cust: 'Kerem Bey', who: 'Yazılım şirketi kurucusu', ini: 'KB', col: '#1F9E75', pay: 520, par: 270,
    msg: 'Yarın yatırımcı geliyor. Ekip üç gündür ofiste yaşıyor, her yer kahve ve pizza. ParlakPro iki kat fiyat istedi, size güveniyorum.',
    q: ['Yatırımcı masadaki lekeyi fark etti…', 'Fena değil, toplantı iyi geçti.', 'Yatırım aldık! Ofisin temizliği de övüldü. Bütün binaya sizi önereceğim 🚀'],
    hidden: { o: 'masa', i: '💾', n: 'Kayıp USB bellek', x: 'Kahve lekelerinin altında şirketin bütün sunumunun olduğu USB bellek çıktı. Kerem Bey’in hayatını kurtardın!' },
    objs: [['camkapi', 'Cam kapı', 'T3', ['smudge', 'smudge', 'drops']], ['masa', 'Çalışma masası', 'T3', ['coffee', 'coffee', 'ketchup', 'dust']], ['toplanti', 'Toplantı masası', 'T3', ['coffee', 'juice', 'ink', 'grease']], ['asansor', 'Asansör kapısı', 'T3', ['smudge', 'grease', 'dust']]] },
  { id: 'villa', n: 'Tepe Villaları No:1', cust: 'Selin Hanım', who: 'Villa sahibi · ParlakPro’nun eski müşterisi', ini: 'SH', col: '#E07A5F', pay: 800, par: 300,
    msg: 'ParlakPro’dan memnun kalmadım. Size bir şans veriyorum: tek bir leke görürsem bir daha aramam.',
    q: ['Beklediğim gibi değil.', 'İdare eder, belki tekrar ararım.', 'ParlakPro yanınızda amatör kalır. Bütün arkadaşlarıma sizi önereceğim ✨'],
    hidden: { o: 'havuz', i: '💎', n: 'Pırlanta küpe', x: 'Havuzun dibindeki yosunların arasından Selin Hanım’ın aylardır aradığı pırlanta küpe çıktı.' },
    objs: [['havuz', 'Havuz', 'T3', ['mold', 'mold', 'dust', 'mud']], ['mermer', 'Mermer zemin', 'T3F', ['foot', 'juice', 'mud', 'coffee']], ['vitray', 'Panoramik cam', 'T3', ['smudge', 'drops', 'bird', 'dust']], ['mutfakada', 'Mutfak adası', 'T3', ['grease', 'ketchup', 'coffee', 'juice']]] },
  { id: 'oto', n: 'Usta Oto Yıkama', cust: 'Hüseyin Usta', who: 'Taksici, 30 yıllık şoför', ini: 'HU', col: '#D9A441', pay: 600, par: 270,
    msg: 'Usta, karlı yoldan geldim, taksi çamurdan görünmüyor! Yarın düğün konvoyuna gelin arabası olacak, pırıl pırıl olmalı.',
    q: ['Gelin arabası biraz soluk kaldı…', 'Eline sağlık usta, iş görür.', 'Gelin bile “yeni mi aldınız” dedi! Bütün durağı sana getireceğim 🚕'],
    hidden: { o: 'koltuk', i: '🔑', n: 'Yedek anahtar', x: 'Koltuğun arasındaki kırıntıların altından aylardır kayıp olan yedek anahtar çıktı.' },
    objs: [['kaporta', 'Kaporta', 'T3C', ['mud', 'mud', 'bird', 'dust']], ['jant', 'Jant', 'T3C', ['mud', 'grease', 'dust']], ['oncam', 'Ön cam', 'T3', ['bird', 'smudge', 'dust', 'drops']], ['koltuk', 'Araç içi', 'T3', ['coffee', 'crumbs', 'juice', 'dust']]] },
];
const ENDING = { k: 'Sezon sonu', t: 'Şehrin En İyi Ustası', x: 'Mahalle, okul, plaza, villa ve oto yıkama… Herkes seni konuşuyor. ParlakPro’nun teklifini geri çevirdin; dedemin dükkânının tabelası yeniden parlıyor. Yeni sezon yakında!' };
const TOOLSET = { T3, T3F, T3C };

/* ================= SES (geçici) ================= */
let AC = null; function ac() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); return AC; }
let NB = null; function noise(v, f, q, d, type) { const a = ac(); if (!a) return; if (!NB) { NB = a.createBuffer(1, a.sampleRate, a.sampleRate); const x = NB.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); s.buffer = NB; fl.type = type || 'bandpass'; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(v, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); s.connect(fl).connect(g).connect(a.destination); s.start(0, Math.random() * .5); s.stop(a.currentTime + d); }
function tone(f, d, t, v, f2) { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = t; o.frequency.setValueAtTime(f, a.currentTime); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + d); g.gain.setValueAtTime(v, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d); }
const SFX = { sprey: () => noise(.06, 5500, .6, .22), basinc: () => noise(.08, 3000, .4, .25), sunger: () => noise(.07, 1800, 1.4, .16), paspas: () => noise(.06, 1200, 1, .2), bez: () => { noise(.03, 7000, 2, .1); if (Math.random() < .3) tone(rnd(1800, 2600), .12, 'sine', .02); } };
const sStep = () => [660, 990].forEach((f, i) => setTimeout(() => tone(f, .18, 'triangle', .07), i * 90));
const sDone = () => [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .3, 'triangle', .08), i * 80));
const sFound = () => [660, 880, 1320].forEach((f, i) => setTimeout(() => tone(f, .4, 'sine', .09), i * 120));

/* ================= GÖRSELLER ================= */
const IMG = {};
function load(k, src) { return new Promise(r => { if (IMG[k]) return r(IMG[k]); const i = new Image(); i.onload = () => { IMG[k] = i; r(i); }; i.onerror = () => r(null); i.src = src; }); }
const STAIN = { mud: 'fs_0', juice: 'fs_1', coffee: 'fs_2', dust: 'fs_3', foot: 'fs_4', ketchup: 'fs_5', mold: 'fs_6', grease: 'fs_7', smudge: 'st_smudge', lime: 'st_lime', crayon: 'st_crayon', drops: 'st_drops', bird: 'x_bird', chalk: 'x_chalk', gum: 'x_gum', ink: 'x_ink', crumbs: 'x_crumbs' };
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
const foamDot = (() => { const [c, x] = canvas(64, 64); for (let i = 0; i < 14; i++) { const px = rnd(10, 54), py = rnd(10, 54), r = rnd(5, 13); const g = x.createRadialGradient(px - r * .3, py - r * .3, 1, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.98)'); g.addColorStop(.7, 'rgba(235,244,252,.9)'); g.addColorStop(1, 'rgba(190,215,235,.0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, PI * 2); x.fill(); } return c; })();
const waterDot = (() => { const [c, x] = canvas(64, 64); const g = x.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, 'rgba(200,230,255,.55)'); g.addColorStop(1, 'rgba(200,230,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; })();
// eksik leke görselleri için yedek çizim
function fallbackStain(kind) { const [c, x] = canvas(200, 200);
  if (kind === 'x_chalk') { x.strokeStyle = 'rgba(245,245,240,.85)'; x.lineWidth = 5; x.lineCap = 'round'; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(rnd(10, 190), rnd(10, 190)); x.quadraticCurveTo(rnd(0, 200), rnd(0, 200), rnd(10, 190), rnd(10, 190)); x.stroke(); } }
  else if (kind === 'x_gum') { x.fillStyle = '#E87FB0'; x.beginPath(); x.ellipse(100, 100, 40, 32, .3, 0, PI * 2); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(88, 88, 14, 9, .3, 0, PI * 2); x.fill(); }
  else if (kind === 'x_ink') { x.fillStyle = 'rgba(30,50,140,.8)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(100 + rnd(-50, 50), 100 + rnd(-50, 50), rnd(4, 26), 0, PI * 2); x.fill(); } }
  else if (kind === 'x_bird') { x.fillStyle = 'rgba(245,245,235,.95)'; x.beginPath(); x.arc(100, 100, 34, 0, PI * 2); x.fill(); x.fillStyle = 'rgba(70,70,60,.9)'; x.beginPath(); x.arc(104, 96, 12, 0, PI * 2); x.fill(); for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(240,240,230,.9)'; x.beginPath(); x.arc(100 + rnd(-70, 70), 100 + rnd(-70, 70), rnd(3, 9), 0, PI * 2); x.fill(); } }
  else { x.fillStyle = 'rgba(200,170,120,.9)'; for (let i = 0; i < 60; i++) { x.beginPath(); x.arc(rnd(20, 180), rnd(20, 180), rnd(1.5, 5), 0, PI * 2); x.fill(); } }
  return c; }

/* ================= AKIŞ ================= */
function show(id) { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); document.querySelectorAll('.cn').forEach(e => e.textContent = S.coins); }
function ov(id, on) { $(id).classList.toggle('on', on); }
let storyQ = [], storyDone = null;
function story(cards, done) { storyQ = cards.slice(); storyDone = done; ov('story', true); nextStory(); }
function nextStory() { const c = storyQ.shift(); if (!c) { ov('story', false); const d = storyDone; storyDone = null; d && d(); return; } $('sK').textContent = c.k; $('sT').textContent = c.t; $('sX').innerText = c.x; $('sN').textContent = storyQ.length ? 'Devam' : 'Tamam'; }
$('sN').onclick = nextStory;
const locUnlocked = i => i === 0 || (S.stars[LOCS[i - 1].id] || 0) > 0;
function renderMap() {
  show('map');
  $('locs').innerHTML = LOCS.map((L, i) => { const ok = locUnlocked(i), st = S.stars[L.id] || 0, dn = L.objs.filter(o => S.done[L.id + '/' + o[0]]).length;
    return `<button class="loc ${ok ? '' : 'lock'}" data-i="${i}"><div class="ph" style="background-image:url(img/obj/${L.objs[0][0]}.jpg)"></div><div class="tx"><small>İş #${i + 1} · ${L.cust}</small><b>${ok ? '' : '🔒 '}${L.n}</b><small>${dn}/${L.objs.length} yüzey · ${L.pay} ₺</small><span class="st">${'★'.repeat(st)}<span style="color:#E1E7EC">${'★'.repeat(3 - st)}</span></span></div></button>`; }).join('');
  [...$('locs').children].forEach(b => b.onclick = () => { const i = +b.dataset.i; if (!locUnlocked(i)) { b.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 250); return; } openJob(i); });
}
let LI = 0, L = null, JT = 0, found = false;
function av(el, Lc) { el.textContent = Lc.ini; el.style.background = Lc.col; }
function openJob(i) { LI = i; L = LOCS[i]; av($('jAv'), L); $('jN').textContent = L.cust; $('jW').textContent = L.who; $('jM').textContent = L.msg; ov('job', true); }
$('jGo').onclick = () => { ov('job', false); JT = performance.now(); found = !!S.done[L.id + '/__found']; enter3D(); };

/* ================= KİR KATMANI ================= */
function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function makeDirt(o, W, H) {
  H = H || W; const [c, x] = canvas(W, H); const r = seeded([...o[0]].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7)); const R = (a, b) => a + r() * (b - a); const SZ = Math.sqrt(W * H);
  x.fillStyle = o[2] === 'T3C' ? 'rgba(110,85,55,.42)' : 'rgba(120,105,85,.30)'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 900 * (W * H) / 810000; i++) { x.fillStyle = `rgba(${R(60, 120) | 0},${R(50, 100) | 0},${R(30, 70) | 0},${R(.08, .3)})`; x.beginPath(); x.arc(R(0, W), R(0, H), R(.5, 3) * SZ / 900, 0, PI * 2); x.fill(); }
  const kinds = o[3]; const n = Math.round((5 + kinds.length) * Math.max(1, (W * H) / 810000));
  for (let i = 0; i < n; i++) { const k = kinds[i % kinds.length], im = IMG[STAIN[k]] || (IMG[STAIN[k]] = fallbackStain(STAIN[k])); const s = R(.14, .3) * Math.min(W, H) * 1.1, kk = s / Math.max(im.width, im.height); x.save(); x.translate(R(.1, .9) * W, R(.1, .9) * H); x.rotate(R(0, PI * 2)); x.globalAlpha = R(.8, 1); x.drawImage(im, -im.width * kk / 2, -im.height * kk / 2, im.width * kk, im.height * kk); x.restore(); }
  return c;
}





/* ================= 3D SAHNE ================= */
const T = THREE;
const gl = $('gl');
const R3 = new T.WebGLRenderer({ canvas: gl, antialias: true });
R3.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
R3.outputEncoding = T.sRGBEncoding; R3.toneMapping = T.ACESFilmicToneMapping; R3.toneMappingExposure = .92;
R3.shadowMap.enabled = true; R3.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(); scene.background = new T.Color('#D7E1EA'); scene.fog = new T.Fog('#D7E1EA', 22, 40);
const cam = new T.PerspectiveCamera(50, 1, .05, 80);
(function env() {
  const pm = new T.PMREMGenerator(R3), es = new T.Scene();
  es.add(new T.Mesh(new T.BoxGeometry(20, 10, 20), new T.MeshBasicMaterial({ color: new T.Color(.3, .32, .35), side: T.BackSide })));
  const lp = (c, x, y, z, w, h, ry, rx) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0); es.add(m); };
  lp(new T.Color(2.2, 2.2, 2.2), 0, 4.9, 0, 7, 7, 0, PI / 2); lp(new T.Color(2, 1.85, 1.6), -9.9, 3, 0, 6, 4, PI / 2); lp(new T.Color(1.3, 1.5, 1.8), 9.9, 3, 2, 5, 4, -PI / 2); lp(new T.Color(1.5, 1.5, 1.5), 0, 3, -9.9, 6, 3, 0);
  scene.environment = pm.fromScene(es, .04).texture;
})();
scene.add(new T.HemisphereLight(0xffffff, 0x6f7a86, .35));
const sun = new T.DirectionalLight(0xfff1de, 1.55); sun.position.set(4, 9, 6); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
scene.add(sun);
const fill = new T.PointLight(0xdfeaff, .35, 20); fill.position.set(-1, 3, 3); scene.add(fill);

const MC = {};
function M(c, o) { const k = c + JSON.stringify(o || {}); return MC[k] || (MC[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .6, metalness: 0 }, o || {}))); }
function ctex(im, rx, ry) { const t = im instanceof HTMLCanvasElement ? new T.CanvasTexture(im) : new T.Texture(im); t.needsUpdate = true; t.encoding = T.sRGBEncoding; t.anisotropy = R3.capabilities.getMaxAnisotropy(); if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry || rx); } return t; }
function TM(name, rx, ry, o, col) { const k = name + rx + ry + JSON.stringify(o || {}); return MC[k] || (MC[k] = new T.MeshStandardMaterial(Object.assign(IMG[name] ? { map: ctex(IMG[name], rx, ry), color: '#fff' } : { color: col || '#ccc' }, { roughness: .7 }, o || {}))); }
function sh(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat, x, y, z, par) { const m = sh(new T.Mesh(new T.BoxGeometry(w, h, d), typeof mat === 'string' ? M(mat) : mat)); m.position.set(x, y, z); par.add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, par, seg) { const m = sh(new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 28), typeof mat === 'string' ? M(mat) : mat)); m.position.set(x, y, z); par.add(m); return m; }
function rrShape(w, d, r) { const s = new T.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
// yuvarlak köşeli yatay levha (masa üstü vb.)
function slab(w, d, h, r, mat, x, y, z, par) { const g = new T.ExtrudeGeometry(rrShape(w, d, r), { depth: h, bevelEnabled: true, bevelThickness: Math.min(.012, h / 3), bevelSize: Math.min(.012, r / 2), bevelSegments: 2, curveSegments: 8 }); g.rotateX(PI / 2); g.translate(0, h, 0); const m = sh(new T.Mesh(g, typeof mat === 'string' ? M(mat) : mat)); m.position.set(x, y, z); par.add(m); return m; }
const CHROME = M('#D9DEE3', { metalness: 1, roughness: .16 }), STEEL = M('#B9C0C6', { metalness: .9, roughness: .32 }), BLACK = M('#23272B', { roughness: .45 }), WHITE = M('#F3F1EC', { roughness: .5 }), PVC = M('#F6F6F4', { roughness: .35 });

/* ---- temizlenecek yüzey ---- */
const CROP = { sehpa: [.5, .5, .74], ocak: [.5, .5, .8], ayna: [.5, .34, .62], parke: [.5, .55, .86], tahta: [.5, .44, .84], sira: [.5, .5, .76], pencere: [.5, .44, .76], kursu: [.5, .55, .78], camkapi: [.5, .5, .8], masa: [.5, .48, .8], toplanti: [.5, .55, .8], asansor: [.5, .5, .74], havuz: [.5, .5, .82], mermer: [.5, .5, .86], vitray: [.5, .48, .82], mutfakada: [.5, .5, .8], kaporta: [.5, .52, .8], jant: [.5, .5, .84], oncam: [.5, .45, .8], koltuk: [.5, .5, .8] };
const FACES = {};
function mkFace(o, w, h, opt) {
  opt = opt || {}; const DW = 900, DH = Math.round(900 * h / w), CW = 768, CH = Math.round(768 * h / w);
  const F = { o, w, h, DW, DH, circle: !!opt.circle, rough: opt.rough || [.85, .2], metal: opt.metal || 0 };
  const [bc, bx] = canvas(CW, CH); const im = IMG['obj_' + o[0]];
  if (im) { const c = CROP[o[0]] || [.5, .5, .8], a = w / h; let cw = c[2], ch = c[2]; if (a >= 1) ch = c[2] / a; else cw = c[2] * a; const sx = clamp(c[0] - cw / 2, 0, 1 - cw), sy = clamp(c[1] - ch / 2, 0, 1 - ch); bx.drawImage(im, sx * im.width, sy * im.height, cw * im.width, ch * im.height, 0, 0, CW, CH); }
  else { bx.fillStyle = '#bbb'; bx.fillRect(0, 0, CW, CH); }
  F.base = bc; [F.comp, F.cx] = canvas(CW, CH); F.tex = ctex(F.comp);
  F.mat = new T.MeshStandardMaterial({ map: F.tex, roughness: F.rough[0], metalness: F.metal, envMapIntensity: .6 });
  const geo = F.circle ? new T.CircleGeometry(w / 2, 48) : new T.PlaneGeometry(w, h);
  F.mesh = new T.Mesh(geo, F.mat); F.mesh.receiveShadow = true; F.mesh.userData.face = F;
  FACES[o[0]] = F; resetFace(F); return F.mesh;
}
function resetFace(F) {
  const done = !!S.done[L.id + '/' + F.o[0]];
  [F.dirt, F.dx] = canvas(F.DW, F.DH); [F.foam, F.fmx] = canvas(F.DW, F.DH); [F.shine, F.shx] = canvas(F.DW, F.DH);
  F.orig = makeDirt(F.o, F.DW, F.DH);
  if (!done) F.dx.drawImage(F.orig, 0, 0);
  F.done = done; F.step = done ? 3 : 0; F.hid = null; F.hidShown = false;
  if (!done && L.hidden.o === F.o[0] && !found) { F.hid = { x: rnd(.28, .72) * F.DW, y: rnd(.3, .7) * F.DH }; coverHidden(F); }
  F.clean = done ? 1 : 0; F.need = true; composeFace(F);
}
function coverHidden(F) { const d = F.dx, hx = F.hid.x, hy = F.hid.y, im = IMG[STAIN[F.o[3][0]]]; if (im) { const s = 260 / Math.max(im.width, im.height); for (let j = 0; j < 2; j++) { d.save(); d.translate(hx, hy); d.rotate(j * 1.3); d.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); d.restore(); } } const g = d.createRadialGradient(hx, hy, 10, hx, hy, 95); g.addColorStop(0, 'rgba(70,55,35,.93)'); g.addColorStop(.7, 'rgba(80,65,45,.78)'); g.addColorStop(1, 'rgba(80,65,45,0)'); d.globalCompositeOperation = 'destination-over'; d.fillStyle = g; d.fillRect(hx - 100, hy - 100, 200, 200); d.globalCompositeOperation = 'source-over'; }
function composeFace(F, before) {
  const c = F.cx, W = F.comp.width, H = F.comp.height;
  c.globalCompositeOperation = 'source-over'; c.drawImage(F.base, 0, 0);
  if (F.hid) { c.save(); c.font = `${W * .1}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#fff'; c.shadowBlur = F.hidShown ? 20 : 0; c.fillText(L.hidden.i, F.hid.x / F.DW * W, F.hid.y / F.DH * H); c.restore(); }
  if (before) c.drawImage(F.orig, 0, 0, W, H);
  else { c.drawImage(F.dirt, 0, 0, W, H); c.drawImage(F.foam, 0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.drawImage(F.shine, 0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
  F.tex.needsUpdate = true; F.need = false;
  const k = F.clean; F.mat.roughness = F.rough[0] + (F.rough[1] - F.rough[0]) * k; F.mat.envMapIntensity = .5 + k * .9;
}

/* ---- eşya modelleri ---- */
function legs4(par, w, d, h, mat, r) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => cyl(r || .025, r || .025, h, mat, a * (w / 2 - .06), h / 2, b * (d / 2 - .06), par, 12)); }
function topFace(par, o, w, d, y, opt) { const m = mkFace(o, w, d, opt); m.rotation.x = -PI / 2; m.position.y = y + .002; par.add(m); return m; }
function wallFace(par, o, w, h, y, z, opt) { const m = mkFace(o, w, h, opt); m.position.set(0, y, z); par.add(m); return m; }
const B = {
  sehpa(g, o) { slab(1.1, .62, .05, .05, TM('tex_wood', 1, 1, { roughness: .45 }), 0, .4, 0, g); topFace(g, o, 1.04, .56, .467, { rough: [.8, .18] }); legs4(g, 1.1, .62, .4, M('#3B2A1E', { roughness: .5 }), .028); slab(.9, .45, .02, .03, M('#5A4030', { roughness: .6 }), 0, .14, 0, g); },
  ocak(g, o) { box(1.2, .86, .62, WHITE, 0, .43, 0, g); box(1.24, .04, .66, M('#2F3338', { roughness: .3 }), 0, .88, 0, g); topFace(g, o, .8, .52, .9035, { rough: [.8, .08] }); box(1.0, .5, .02, M('#E8E4DC'), 0, 1.25, -.32, g); for (let i = 0; i < 2; i++) box(.56, .7, .02, M('#EDEAE4', { roughness: .4 }), -.29 + i * .58, .43, .315, g); box(.1, .02, .02, STEEL, -.05, .7, .33, g); box(.1, .02, .02, STEEL, .05, .7, .33, g); },
  ayna(g, o) { box(.95, .8, .5, M('#EFEDE8', { roughness: .4 }), 0, .4, .0, g); slab(1.0, .54, .04, .03, M('#F7F8FA', { roughness: .15 }), 0, .8, 0, g); cyl(.2, .17, .1, M('#FBFBFB', { roughness: .1 }), 0, .82, .02, g); cyl(.02, .02, .25, CHROME, 0, .95, -.18, g); box(.04, .02, .16, CHROME, 0, 1.07, -.11, g); box(.9, 1.0, .04, M('#C9CDD2', { metalness: .8, roughness: .3 }), 0, 1.65, -.22, g); wallFace(g, o, .82, .92, 1.65, -.195, { rough: [.6, .03], metal: .15 }); },
  parke(g, o) { topFace(g, o, 1.9, 1.9, 0, { rough: [.9, .25] }); },
  tahta(g, o) { box(2.3, 1.2, .05, M('#AEB4BA', { metalness: .85, roughness: .35 }), 0, 1.55, 0, g); wallFace(g, o, 2.2, 1.1, 1.55, .028, { rough: [.95, .8] }); box(2.2, .04, .1, STEEL, 0, .93, .06, g); },
  sira(g, o) { slab(1.2, .5, .03, .02, M('#D9C3A0', { roughness: .4 }), 0, .72, 0, g); topFace(g, o, 1.16, .46, .765, { rough: [.8, .3] }); box(1.12, .02, .42, M('#6E747A', { metalness: .6, roughness: .4 }), 0, .55, -.02, g); legs4(g, 1.2, .5, .72, M('#5E656C', { metalness: .7, roughness: .35 }), .022); box(.42, .03, .38, M('#D9C3A0'), -.3, .44, .5, g); box(.42, .3, .03, M('#D9C3A0'), -.3, .7, .7, g); legs4({ add: m => { m.position.x -= .3; m.position.z += .5; g.add(m); } }, .42, .38, .44, M('#5E656C', { metalness: .7 }), .016); },
  pencere(g, o) { box(1.6, 1.4, .1, PVC, 0, 1.5, 0, g); wallFace(g, o, 1.42, 1.22, 1.5, .052, { rough: [.6, .02] }); box(.05, 1.22, .03, PVC, 0, 1.5, .065, g); box(1.75, .05, .26, M('#E9E6E0', { roughness: .3 }), 0, .78, .1, g); },
  kursu(g, o) { slab(1.4, .7, .04, .02, TM('tex_wood', 1, 1, { roughness: .5 }), 0, .74, 0, g); topFace(g, o, 1.34, .64, .797, { rough: [.8, .2] }); box(.4, .72, .62, TM('tex_wood', 1, 1), .46, .36, 0, g); box(.04, .72, .62, TM('tex_wood', 1, 1), -.66, .36, 0, g); for (let i = 0; i < 3; i++) box(.04, .02, .02, STEEL, .46, .2 + i * .22, .32, g); },
  camkapi(g, o) { box(1.86, .08, .1, STEEL, 0, 2.2, 0, g); box(.08, 2.24, .1, STEEL, -.89, 1.12, 0, g); box(.08, 2.24, .1, STEEL, .89, 1.12, 0, g); wallFace(g, o, 1.7, 2.1, 1.1, 0, { rough: [.5, .02] }); box(.03, .6, .03, CHROME, -.1, 1.1, .06, g); box(.03, .6, .03, CHROME, .1, 1.1, .06, g); },
  masa(g, o) { slab(1.4, .72, .03, .02, M('#F4F4F2', { roughness: .3 }), 0, .72, 0, g); topFace(g, o, 1.36, .68, .765, { rough: [.7, .12] }); box(.05, .72, .64, M('#2A2E33', { metalness: .6, roughness: .4 }), -.64, .36, 0, g); box(.05, .72, .64, M('#2A2E33', { metalness: .6, roughness: .4 }), .64, .36, 0, g); box(.6, .36, .03, BLACK, .1, 1.05, -.28, g); box(.05, .25, .05, STEEL, .1, .85, -.28, g); },
  toplanti(g, o) { slab(2.3, 1.05, .05, .4, M('#3B2618', { roughness: .25 }), 0, .72, 0, g); topFace(g, o, 2.0, .92, .787, { rough: [.6, .06] }); box(.2, .72, .6, M('#2A2E33', { metalness: .7, roughness: .3 }), 0, .36, 0, g); [-.75, 0, .75].forEach(x => [-1, 1].forEach(s => { const c = new T.Group(); box(.46, .08, .46, BLACK, 0, .48, 0, c); box(.46, .5, .07, BLACK, 0, .8, s * .2, c); cyl(.03, .03, .44, STEEL, 0, .24, 0, c, 10); c.position.set(x, 0, s * .8); g.add(c); })); },
  asansor(g, o) { box(1.7, 2.6, .12, TM('tex_marble', 1, 1.5, { roughness: .2 }), 0, 1.3, 0, g); box(1.32, 2.22, .06, STEEL, 0, 1.11, .05, g); wallFace(g, o, 1.2, 2.1, 1.07, .082, { rough: [.6, .2], metal: .9 }); box(.12, .26, .03, STEEL, .74, 1.2, .07, g); cyl(.03, .03, .02, M('#ffb347', { emissive: '#ff9b1a', emissiveIntensity: .8 }), .74, 1.24, .09, g).rotation.x = PI / 2; },
  havuz(g, o) { const w = 2.3, d = 1.5; topFace(g, o, w, d, -.0, { rough: [.85, .15] }); [[0, -d / 2 - .1, w + .4, .2], [0, d / 2 + .1, w + .4, .2]].forEach(([x, z, ww, dd]) => box(ww, .2, dd, M('#F1ECE2', { roughness: .6 }), x, .1, z, g)); [[-w / 2 - .1, 0], [w / 2 + .1, 0]].forEach(([x, z]) => box(.2, .2, d, M('#F1ECE2', { roughness: .6 }), x, .1, z, g)); cyl(.02, .02, .7, CHROME, w / 2 - .15, .45, -d / 2 - .02, g); cyl(.02, .02, .7, CHROME, w / 2 - .45, .45, -d / 2 - .02, g); },
  mermer(g, o) { topFace(g, o, 1.7, 1.7, 0, { rough: [.85, .06] }); },
  vitray(g, o) { box(1.6, 1.85, .12, M('#3A2E26', { roughness: .5 }), 0, 1.55, 0, g); wallFace(g, o, 1.42, 1.66, 1.55, .062, { rough: [.6, .05] }); box(1.7, .05, .25, M('#3A2E26'), 0, .63, .1, g); },
  mutfakada(g, o) { box(1.6, .86, .88, M('#E9E5DE', { roughness: .45 }), 0, .43, 0, g); box(1.68, .04, .96, M('#1C1E21', { roughness: .2 }), 0, .88, 0, g); topFace(g, o, 1.62, .92, .9035, { rough: [.8, .05] }); for (let i = 0; i < 3; i++) { const c = new T.Group(); cyl(.17, .17, .05, M('#C8A77E', { roughness: .6 }), 0, .72, 0, c); cyl(.02, .02, .7, STEEL, 0, .35, 0, c, 8); c.position.set(-.5 + i * .5, 0, .75); g.add(c); } },
};
// araba (oto yıkama) — dört yüzey tek arabada
function buildCar(g, L) {
  const red = new T.MeshPhysicalMaterial({ color: '#5E0610', metalness: .15, roughness: .32, clearcoat: .6, clearcoatRoughness: .15, envMapIntensity: .35 }); const o = id => L.objs.find(q => q[0] === id);
  const dark = M('#15171A', { roughness: .5 }), glass = M('#2A3540', { roughness: .05, metalness: .2, transparent: true, opacity: .55 });
  const BY = .42, BH = .46, TOP = BY + BH + .012;
  slab(3.8, 1.75, BH, .32, red, 0, BY, 0, g);
  // tamponlar, ızgara, farlar
  slab(.24, 1.66, .2, .08, dark, 1.86, .36, 0, g); slab(.24, 1.66, .2, .08, dark, -1.86, .36, 0, g);
  box(.04, .14, .7, M('#0d0f11', { roughness: .3 }), 1.905, .68, 0, g);
  [.6, -.6].forEach(z => { box(.05, .11, .34, M('#f5f1e6', { emissive: '#fff2c0', emissiveIntensity: .7, roughness: .1 }), 1.9, .74, z, g); box(.05, .09, .3, M('#c01020', { emissive: '#ff2030', emissiveIntensity: .6 }), -1.9, .74, z, g); });
  // kaput yüzeyi
  const hood = mkFace(o('kaporta'), 1.45, 1.05, { rough: [.8, .06], metal: .2 }); hood.rotation.set(-PI / 2, 0, PI / 2); hood.position.set(1.22, TOP + .004, 0); g.add(hood);
  // ön cam
  const wsg = new T.Group(); const ws = mkFace(o('oncam'), 1.5, .62, { rough: [.6, .02] }); ws.rotation.y = PI / 2; wsg.add(ws);
  box(.05, .68, .06, dark, 0, 0, .78, wsg); box(.05, .68, .06, dark, 0, 0, -.78, wsg); box(.05, .05, 1.62, dark, 0, .33, 0, wsg);
  wsg.rotation.z = .9; wsg.position.set(.42, TOP + .25, 0); g.add(wsg); wsg.userData.hideFor = 'koltuk';
  // kabin (üstü açık)
  box(1.9, .03, 1.5, M('#2B2420', { roughness: .9 }), -.55, TOP + .005, 0, g);
  [.86, -.86].forEach(z => box(1.95, .2, .06, red, -.55, TOP + .1, z * .97, g));
  box(.06, .2, 1.62, red, -1.5, TOP + .1, 0, g);
  box(.2, .14, 1.5, M('#1f2226', { roughness: .4 }), .22, TOP + .07, 0, g);
  const beige = M('#CDBB9C', { roughness: .9 });
  [.38, -.38].forEach((z, i) => { slab(.55, .52, .14, .06, beige, -.3, TOP + .01, z, g); const b = new T.Group(); slab(.14, .52, .7, .05, beige, 0, 0, 0, b); b.rotation.z = .2; b.position.set(-.6, TOP + .1, z); g.add(b);
    if (i === 0) { const f = mkFace(o('koltuk'), .48, .64, { rough: [.95, .8] }); f.rotation.y = PI / 2; f.position.set(.088, .36, 0); b.add(f); } });
  const sw = cyl(.17, .17, .03, dark, .0, TOP + .3, -.38, g, 24); sw.userData.hideFor = 'koltuk'; sw.rotation.z = PI / 2 - .5; box(.05, .3, .05, dark, .08, TOP + .15, -.38, g);
  // aynalar
  [.92, -.92].forEach(z => box(.1, .08, .16, red, .35, TOP + .15, z, g));
  // tekerlekler
  [[1.2, .8], [-1.25, .8], [1.2, -.8], [-1.25, -.8]].forEach(([x, z], i) => { const t = cyl(.38, .38, .26, M('#1d1f21', { roughness: .85 }), x, .38, z, g, 32); t.rotation.x = PI / 2; if (i === 0) { const j = mkFace(o('jant'), .58, .58, { circle: true, rough: [.7, .1], metal: .6 }); j.position.set(x, .38, z + .132); g.add(j); } else { const h = cyl(.27, .27, .02, CHROME, x, .38, z + Math.sign(z) * .132, g, 24); h.rotation.x = PI / 2; } });
}
/* ---- oda ---- */
const ROOM = { ev: ['tex_parquet', 1.4, 'tex_wall', '#E9DFD2'], okul: ['tex_tile', 1.0, null, '#DCE9E4'], ofis: ['tex_tile', .9, null, '#E4E7EA'], villa: ['tex_marble', 1.6, null, '#F1ECE4'], oto: [null, 1, 'tex_wtile', '#D5DADF'] };
const LAYOUT = {
  ev: { ayna: [-1.2, 0, -2.1, 0], ocak: [1.15, 0, -1.95, 0], sehpa: [1.0, 0, .9, -.3], parke: [-1.0, 0, .9, 0] },
  okul: { tahta: [.3, 0, -2.33, 0], pencere: [-2.33, 0, .2, PI / 2], sira: [-.4, 0, 1.0, .1], kursu: [1.1, 0, -1.2, 0] },
  ofis: { camkapi: [-2.33, 0, .5, PI / 2], asansor: [1.15, 0, -2.36, 0], masa: [-.9, 0, -1.25, 0], toplanti: [.75, 0, .95, 0] },
  villa: { vitray: [-.9, 0, -2.33, 0], mutfakada: [1.2, 0, -1.3, 0], havuz: [-.75, 0, 1.0, 0], mermer: [1.35, 0, 1.15, 0] },
};
let world = null, PICK = [], sparkleT = 0;
function buildLoc() {
  if (world) { scene.remove(world); world.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
  world = new T.Group(); scene.add(world); PICK = []; for (const k in FACES) delete FACES[k];
  const rc = ROOM[L.id], RS = 4.8;
  const flMat = rc[0] && IMG[rc[0]] ? new T.MeshStandardMaterial({ map: ctex(IMG[rc[0]], RS / rc[1], RS / rc[1]), roughness: .55 }) : M('#8E9499', { roughness: .8 });
  const fl = new T.Mesh(new T.BoxGeometry(RS, .2, RS), flMat); fl.position.y = -.1; fl.receiveShadow = true; world.add(fl);
  const wm = rc[2] && IMG[rc[2]] ? new T.MeshStandardMaterial({ map: ctex(IMG[rc[2]], RS / 1.3, 2.8 / 1.3), roughness: .8 }) : M(rc[3], { roughness: .9 });
  const w1 = box(RS, 2.8, .12, wm, 0, 1.4, -RS / 2 - .06, world), w2 = box(.12, 2.8, RS + .12, wm, -RS / 2 - .06, 1.4, -.06, world); w1.castShadow = w2.castShadow = false;
  box(RS, .1, .03, M('#FFFFFF', { roughness: .4 }), 0, .05, -RS / 2 + .015, world); box(.03, .1, RS, M('#FFFFFF', { roughness: .4 }), -RS / 2 + .015, .05, 0, world);
  // kesit kenarı (maket görünümü)
  box(RS + .12, .04, .14, M('#30363C'), -.06, 2.82, -RS / 2 - .06, world); box(.14, .04, RS + .12, M('#30363C'), -RS / 2 - .06, 2.82, -.06, world);
  if (L.id === 'oto') {
    const car = new T.Group(); buildCar(car, L); car.position.set(.2, 0, .3); car.rotation.y = .5; world.add(car);
    box(.6, .9, .5, M('#F2C12E', { roughness: .4 }), -1.7, .45, -1.8, world); cyl(.12, .12, .3, M('#2a2a2a'), -1.7, 1.05, -1.8, world);
    const dr = box(1.4, .01, .12, M('#3a3f44', { metalness: .6 }), .3, .005, -.6, world); dr.receiveShadow = true;
    L.objs.forEach(o => { const F = FACES[o[0]]; PICK.push({ o, grp: car, F }); });
  } else {
    L.objs.forEach(o => { const g = new T.Group(); B[o[0]](g, o); const p = LAYOUT[L.id][o[0]]; g.position.set(p[0], p[1], p[2]); g.rotation.y = p[3]; world.add(g); PICK.push({ o, grp: g, F: FACES[o[0]] }); });
    // dekor
    const plant = (x, z, s) => { const p = new T.Group(); cyl(.16 * s, .12 * s, .32 * s, M('#C86B4A', { roughness: .7 }), 0, .16 * s, 0, p); for (let i = 0; i < 7; i++) { const l = new T.Mesh(new T.SphereGeometry(.13 * s, 10, 8), M('#3E8E4A', { roughness: .8 })); l.position.set(rnd(-.12, .12) * s, (.4 + rnd(0, .35)) * s, rnd(-.12, .12) * s); l.scale.y = 1.4; sh(l); p.add(l); } p.position.set(x, 0, z); world.add(p); };
    plant(-2.0, -2.0, 1.2); if (L.id !== 'villa') plant(2.0, 2.0, .9);
  }
  sparkleT = 0;
}

/* ---- kamera ---- */
const camPos = new T.Vector3(), camLook = new T.Vector3(), tgtPos = new T.Vector3(), tgtLook = new T.Vector3(); let camUp = new T.Vector3(0, 1, 0), tgtUp = new T.Vector3(0, 1, 0), camK = 1;
let mode = 'ov', yaw = 0, zYaw = 0, zPitch = 0, Fc = null, aspect = 1;
function resize3() { const w = innerWidth, h = innerHeight; R3.setSize(w, h, false); aspect = w / h; cam.aspect = aspect; cam.updateProjectionMatrix(); setCamTarget(); }
addEventListener('resize', resize3);
function setCamTarget() {
  if (mode === 'ov') {
    cam.fov = aspect < .7 ? 58 : 46; cam.updateProjectionMatrix();
    const vf = cam.fov * PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * aspect), rad = L && L.id === 'oto' ? 2.9 : 3.35;
    const d = rad / Math.sin(Math.min(vf, hf) / 2) * .74;
    const a = .72 + yaw, el = .62;
    tgtLook.set(-.15, .55, -.1); tgtPos.set(Math.sin(a) * Math.cos(el) * d, Math.sin(el) * d + .3, Math.cos(a) * Math.cos(el) * d).add(tgtLook); tgtUp.set(0, 1, 0);
  } else if (Fc) {
    cam.fov = 42; cam.updateProjectionMatrix();
    const m = Fc.mesh; m.updateMatrixWorld(true); const c = new T.Vector3(); m.getWorldPosition(c); const q = new T.Quaternion(); m.getWorldQuaternion(q);
    const N = new T.Vector3(0, 0, 1).applyQuaternion(q), Y = new T.Vector3(0, 1, 0).applyQuaternion(q), X = new T.Vector3(1, 0, 0).applyQuaternion(q);
    const vf = cam.fov * PI / 180, tv = Math.tan(vf / 2); const usable = .6;
    const d = Math.max(Fc.h * 1.06 / (2 * tv * usable), Fc.w * 1.1 / (2 * tv * aspect)) + .02;
    const horiz = Math.abs(N.y) > .7; const tilt = (CAMT[Fc.o[0]] != null ? CAMT[Fc.o[0]] : horiz ? .62 : -.18) + zPitch;
    const off = N.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(Y, -Math.sin(tilt)); off.applyAxisAngle(Y, zYaw).normalize();
    tgtLook.copy(c).addScaledVector(Y, -Fc.h * .03); tgtPos.copy(c).addScaledVector(off, d); tgtUp.copy(horiz ? Y : new T.Vector3(0, 1, 0));
  }
}
function snapCam() { camPos.copy(tgtPos); camLook.copy(tgtLook); camUp.copy(tgtUp); }

/* ---- parçacıklar ---- */
function dotTex(fn) { const [c, x] = canvas(64, 64); fn(x); return ctex(c); }
const TX = {
  bub: dotTex(x => { const g = x.createRadialGradient(26, 26, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(225,240,255,.5)'); g.addColorStop(.9, 'rgba(200,225,250,.85)'); g.addColorStop(1, 'rgba(200,225,250,0)'); x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, PI * 2); x.fill(); }),
  drop: dotTex(x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, 'rgba(210,235,255,.95)'); g.addColorStop(1, 'rgba(160,205,250,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }),
  star: dotTex(x => { x.fillStyle = '#fff'; x.translate(32, 32); x.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? 6 : 30, a = j * PI / 4; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); }),
};
let P3 = [];
function spawn(k, p, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: TX[k], transparent: true, depthWrite: false, opacity: 1 })); const sz = (o.size || .05) * rnd(.6, 1.4); s.scale.set(sz, sz, 1); s.position.copy(p).add(new T.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(o.spread || .03)); s.userData = { v: (o.vel ? o.vel.clone() : new T.Vector3()).add(new T.Vector3(rnd(-.25, .25), rnd(.05, .4) * (o.up || 1), rnd(-.25, .25)).multiplyScalar(o.sp || 1)), t: -(o.delay ? rnd(0, o.delay) : 0), life: o.life || rnd(.5, 1), sz, g: o.g == null ? .6 : o.g }; scene.add(s); P3.push(s); } }
function tickP(dt) { for (let i = P3.length - 1; i >= 0; i--) { const s = P3[i], u = s.userData; u.t += dt; if (u.t < 0) { s.visible = false; continue; } s.visible = true; s.position.addScaledVector(u.v, dt); u.v.y -= u.g * dt; const k = u.t / u.life; s.material.opacity = 1 - k * k; s.material.rotation += dt * 2; if (k >= 1) { scene.remove(s); s.material.dispose(); P3.splice(i, 1); } } }

/* ---- HUD ---- */
const CAMT = { koltuk: -.42 };
function setMode(m) { mode = m; if (world) world.traverse(o => { if (o.userData.hideFor) o.visible = !(m === 'zoom' && Fc && Fc.o[0] === o.userData.hideFor); }); $('s3d').classList.toggle('zoom', m === 'zoom'); setCamTarget(); }
function enter3D() {
  show('s3d'); $('lTtl').textContent = L.n; av($('lAv'), L); hintOv();
  buildLoc(); Fc = null; yaw = 0; setMode('ov'); resize3(); snapCam(); camPos.multiplyScalar(1.25); renderLabels();
}
function hintOv() { const left = L.objs.filter(o => !S.done[L.id + '/' + o[0]]).length; $('lMsg').innerHTML = left ? `<b>${L.cust}:</b> “${L.msg.split('.')[0]}.”<br>👆 Temizlenecek eşyaya dokun · ${left} kirli yüzey${found ? '' : ' · 🔎 ' + L.hidden.n + ' kayıp!'}` : 'Hepsi tertemiz! ✨'; }
function renderLabels() { $('labels').innerHTML = PICK.map(p => `<div class="lab ${S.done[L.id + '/' + p.o[0]] ? 'ok' : ''}" data-o="${p.o[0]}">${S.done[L.id + '/' + p.o[0]] ? '✓ ' : ''}${p.o[1]}</div>`).join(''); [...$('labels').children].forEach(d => d.onclick = () => { const p = PICK.find(q => q.o[0] === d.dataset.o); openObj(p); }); }
function placeLabels() { const v = new T.Vector3(); [...$('labels').children].forEach(d => { const p = PICK.find(q => q.o[0] === d.dataset.o); if (!p || !p.F) return; p.F.mesh.getWorldPosition(v); v.y += .12; v.project(cam); const vis = mode === 'ov' && v.z < 1; d.style.display = vis ? 'block' : 'none'; d.style.left = (v.x * .5 + .5) * innerWidth + 'px'; d.style.top = (-v.y * .5 + .5) * innerHeight + 'px'; }); }
function openObj(p) {
  if (!p || mode !== 'ov') return; if (S.done[L.id + '/' + p.o[0]]) { hintFlash('Bu yüzey zaten pırıl pırıl ✨'); return; }
  O = p.o; Fc = p.F; zYaw = 0; zPitch = 0; $('pTtl').textContent = O[1]; objDone = false; startStep(); setMode('zoom'); sStep();
}
function hintFlash(t) { const h = $('flash'); h.textContent = t; h.classList.remove('on'); void h.offsetWidth; h.classList.add('on'); }
function backOv() { if (mode === 'zoom') { Fc = null; setMode('ov'); hintOv(); renderLabels(); if (L.objs.every(o => S.done[L.id + '/' + o[0]])) setTimeout(finishLoc, 900); } else renderMap(); }
$('lBack').onclick = backOv;

/* ---- temizleme ---- */
let O = null, cells = null, GX = 24, GY = 24, prog = 0, ptr = null, sndT = 0, objDone = false, baMode = false;
function tools() { return TOOLSET[O[2]]; }
function startStep() {
  const F = Fc; GX = 24; GY = Math.max(6, Math.round(24 * F.h / F.w)); cells = new Uint8Array(GX * GY);
  if (F.circle) for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) if (Math.hypot((x + .5) / GX - .5, (y + .5) / GY - .5) > .47) cells[y * GX + x] = 1;
  updProg(); const st = F.step, t = tools();
  $('steps').innerHTML = t.map((s, i) => `<div class="step ${i === st ? 'on' : i < st ? 'ok' : ''}"><img src="${s[2]}" alt="">${i < st ? '✓ ' : ''}${s[1]}</div>`).join('');
  $('tool').src = t[Math.min(st, 2)][2];
  const how = [`<b>${t[0][1]}</b>: kirli yüzeyin her yerine parmağını sürt`, `<b>${t[1][1]}</b>: köpüklü yerleri ovarak kiri çıkar`, `<b>${t[2][1]}</b>: parlatmak için son bir kez sil`];
  $('how').innerHTML = how[Math.min(st, 2)] + '<br><small>Boş yeri sürükle: eşyayı çevir</small>';
}
function updProg() { let n = 0; for (let i = 0; i < cells.length; i++) n += cells[i]; prog = n / cells.length; $('pbar').style.width = Math.round(prog * 100) + '%'; if (Fc) { Fc.clean = clamp((Fc.step + prog) / 3, 0, 1); } }
function mark(px, py, r) { const F = Fc, c0 = Math.floor((px - r) / F.DW * GX), c1 = Math.floor((px + r) / F.DW * GX), r0 = Math.floor((py - r) / F.DH * GY), r1 = Math.floor((py + r) / F.DH * GY); for (let gy = Math.max(0, r0); gy <= Math.min(GY - 1, r1); gy++) for (let gx = Math.max(0, c0); gx <= Math.min(GX - 1, c1); gx++) { const cxp = (gx + .5) / GX * F.DW, cyp = (gy + .5) / GY * F.DH; if (Math.hypot(cxp - px, cyp - py) < r * 1.05) cells[gy * GX + gx] = 1; } }
function brush(px, py, len, wp, nrm) {
  const F = Fc, step = F.step, t = tools()[step][0], r = 900 * .085 * Math.max(1, Math.max(F.w, F.h) / F.w) * (F.w > 1.5 ? .8 : 1);
  const dx = F.dx, fmx = F.fmx, shx = F.shx;
  if (step === 0) { const n = 2 + Math.floor(len / 10); for (let i = 0; i < n; i++) { const s = r * rnd(.7, 1.3); fmx.globalAlpha = .85; fmx.drawImage(t === 'basinc' ? waterDot : foamDot, px - s / 2 + rnd(-r * .4, r * .4), py - s / 2 + rnd(-r * .4, r * .4), s, s); } fmx.globalAlpha = 1; if (t === 'basinc') { dx.save(); dx.globalCompositeOperation = 'destination-out'; dx.globalAlpha = .18; dx.beginPath(); dx.arc(px, py, r, 0, PI * 2); dx.fill(); dx.restore(); } }
  else if (step === 1) { [dx, fmx].forEach(g => { g.save(); g.globalCompositeOperation = 'destination-out'; const gr = g.createRadialGradient(px, py, 0, px, py, r * 1.1); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(.65, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(px, py, r * 1.1, 0, PI * 2); g.fill(); g.restore(); }); if (Math.random() < .5) fmx.drawImage(foamDot, px - r * .3 + rnd(-r, r), py - r * .3 + rnd(-r, r), r * .5, r * .5); }
  else { fmx.save(); fmx.globalCompositeOperation = 'destination-out'; fmx.beginPath(); fmx.arc(px, py, r * 1.2, 0, PI * 2); fmx.fill(); fmx.restore(); dx.save(); dx.globalCompositeOperation = 'destination-out'; dx.globalAlpha = .5; dx.beginPath(); dx.arc(px, py, r, 0, PI * 2); dx.fill(); dx.restore(); const g = shx.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.025)'); g.addColorStop(1, 'rgba(255,255,255,0)'); shx.fillStyle = g; shx.beginPath(); shx.arc(px, py, r, 0, PI * 2); shx.fill(); }
  mark(px, py, r); F.need = true;
  if (wp) { const up = nrm.clone().multiplyScalar(.25); const sc = Math.max(F.w, F.h) * .04;
    if (step === 0 && Math.random() < .6) spawn(t === 'basinc' ? 'drop' : 'bub', wp, 1, { size: sc, vel: up, g: .5 });
    if (step === 1 && Math.random() < .5) spawn('bub', wp, 1, { size: sc * .8, vel: up.multiplyScalar(1.5), sp: 1.5 });
    if (step === 2 && Math.random() < .35) spawn('star', wp, 1, { size: sc * 1.1, vel: up.multiplyScalar(.3), g: 0, life: .7 }); }
  if (sndT <= 0) { (SFX[t] || SFX.sunger)(); sndT = .14; }
  if (F.hid && !F.hidShown && step >= 1 && Math.hypot(F.hid.x - px, F.hid.y - py) < r) { F.hidShown = true; sFound(); $('how').innerHTML = '✨ Bir şey parlıyor! <b>Üstüne dokun</b>'; }
  updProg(); if (prog >= .9) nextStep();
}
function nextStep() {
  const F = Fc; if (F.step < 2) { F.step++; sStep(); startStep(); return; }
  F.step = 3; objDone = true; F.dx.clearRect(0, 0, F.DW, F.DH); F.fmx.clearRect(0, 0, F.DW, F.DH); F.clean = 1; F.need = true; sDone(); pop('img/ttl_piril.png');
  const c = new T.Vector3(); F.mesh.getWorldPosition(c); spawn('star', c, 34, { size: Math.max(F.w, F.h) * .07, spread: Math.max(F.w, F.h) * .45, g: 0, sp: .4, life: 1.2, delay: .5 });
  S.done[L.id + '/' + O[0]] = 1; S.coins += 20; save(); document.querySelectorAll('.cn').forEach(e => e.textContent = S.coins);
  $('steps').innerHTML = tools().map(s => `<div class="step ok"><img src="${s[2]}" alt="">✓ ${s[1]}</div>`).join(''); $('how').innerHTML = 'Pırıl pırıl! +20 🪙'; $('pbar').style.width = '100%';
  $('ba').style.display = 'block';
  setTimeout(() => { if (objDone && mode === 'zoom' && !ptr && !(F.hid && F.hidShown)) backOv(); }, 2600);
}
let popT; function pop(src) { const p = $('pop'); p.src = src; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); clearTimeout(popT); popT = setTimeout(() => p.classList.remove('on'), 1300); }
$('ba').onpointerdown = e => { e.stopPropagation(); baMode = true; if (Fc) composeFace(Fc, true); }; $('ba').onpointerup = $('ba').onpointerleave = () => { baMode = false; if (Fc) Fc.need = true; };
const ray = new T.Raycaster(), ndc = new T.Vector2();
function hitFace(e, F) { ndc.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(ndc, cam); const h = ray.intersectObject(F.mesh, false)[0]; if (!h || !h.uv) return null; const q = new T.Quaternion(); F.mesh.getWorldQuaternion(q); return { px: h.uv.x * F.DW, py: (1 - h.uv.y) * F.DH, wp: h.point, n: new T.Vector3(0, 0, 1).applyQuaternion(q) }; }
function pickObj(e) { ndc.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(ndc, cam); const meshes = []; PICK.forEach(p => { if (L.id === 'oto') meshes.push(p.F.mesh); else p.grp.traverse(m => { if (m.isMesh) { m.userData.pick = p; meshes.push(m); } }); }); const h = ray.intersectObjects(meshes, false)[0]; if (!h) return null; return L.id === 'oto' ? PICK.find(p => p.F.mesh === h.object) : h.object.userData.pick; }
function tryHidden(e) { const F = Fc; if (!F.hid || !F.hidShown) return false; const h = hitFace(e, F); if (!h || Math.hypot(h.px - F.hid.x, h.py - F.hid.y) > Math.max(F.DW, F.DH) * .1) return false; found = true; S.done[L.id + '/__found'] = 1; S.coins += 50; save(); spawn('star', h.wp, 20, { size: .05, g: 0, sp: .6, life: 1 }); F.hid = null; F.hidShown = false; F.need = true; sFound(); $('fI').textContent = L.hidden.i; $('fT').textContent = L.hidden.n + ' bulundu!'; $('fX').textContent = L.hidden.x; ov('found', true); return true; }
$('fOk').onclick = () => { ov('found', false); $('how').innerHTML = '+50 🪙 · Müşteri buna çok sevinecek!'; if (objDone) setTimeout(backOv, 900); };
gl.addEventListener('pointerdown', e => { ac(); gl.setPointerCapture(e.pointerId);
  if (mode === 'ov') { ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, drag: false }; return; }
  if (tryHidden(e)) return; if (objDone) return;
  const h = hitFace(e, Fc); ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, rub: !!h, last: h };
  if (h) { brush(h.px, h.py, 0, h.wp, h.n); toolUI(e, true); }
});
gl.addEventListener('pointermove', e => { if (!ptr || e.pointerId !== ptr.id) return; const ddx = e.clientX - ptr.x, ddy = e.clientY - ptr.y;
  if (mode === 'ov') { if (Math.abs(e.clientX - ptr.sx) > 8) ptr.drag = true; if (ptr.drag) { yaw = clamp(yaw - ddx * .006, -.75, .75); setCamTarget(); } ptr.x = e.clientX; ptr.y = e.clientY; return; }
  if (ptr.rub && !objDone) { const h = hitFace(e, Fc); if (h) { const l = ptr.last; if (l) { const d = Math.hypot(h.px - l.px, h.py - l.py), n = Math.max(1, Math.ceil(d / 25)); for (let i = 1; i <= n && !objDone; i++) brush(l.px + (h.px - l.px) * i / n, l.py + (h.py - l.py) * i / n, d / n, i === n ? h.wp : null, h.n); } else brush(h.px, h.py, 0, h.wp, h.n); ptr.last = h; toolUI(e, true); } else { ptr.last = null; toolUI(e, false); } }
  else { zYaw = clamp(zYaw - ddx * .004, -.6, .6); zPitch = clamp(zPitch + ddy * .003, -.3, .35); setCamTarget(); }
  ptr.x = e.clientX; ptr.y = e.clientY; });
const up3 = e => { if (!ptr || e.pointerId !== ptr.id) return; const p = ptr; ptr = null; toolUI(e, false);
  if (mode === 'ov' && !p.drag) openObj(pickObj(e));
  if (mode === 'zoom' && objDone && !(Fc && Fc.hid && Fc.hidShown)) setTimeout(() => { if (objDone && mode === 'zoom') backOv(); }, 1400); };
gl.addEventListener('pointerup', up3); gl.addEventListener('pointercancel', up3);
function toolUI(e, on) { const t = $('tool'); t.style.display = on ? 'block' : 'none'; if (on) { t.style.left = e.clientX + 22 + 'px'; t.style.top = e.clientY - 30 + 'px'; t.style.transform = `rotate(${Math.sin(performance.now() / 60) * 12}deg)`; } }

/* ---- döngü ---- */
let lastT = performance.now();
function loop() {
  requestAnimationFrame(loop); if (!$('s3d').classList.contains('on')) return;
  const now = performance.now(), dt = Math.min(.05, (now - lastT) / 1000); lastT = now; sndT -= dt;
  const k = 1 - Math.pow(.0025, dt); camPos.lerp(tgtPos, k); camLook.lerp(tgtLook, k); camUp.lerp(tgtUp, k).normalize();
  cam.position.copy(camPos); cam.up.copy(camUp); cam.lookAt(camLook);
  for (const id in FACES) { const F = FACES[id]; if (F.hidShown) F.need = true; if (F.need && !(baMode && F === Fc)) composeFace(F); }
  // temiz yüzeylerde ara sıra parıltı
  sparkleT -= dt; if (sparkleT <= 0) { sparkleT = .35; const done = Object.values(FACES).filter(F => F.step === 3); if (done.length) { const F = done[Math.floor(Math.random() * done.length)], c = new T.Vector3(); F.mesh.getWorldPosition(c); const q = new T.Quaternion(); F.mesh.getWorldQuaternion(q); const off = new T.Vector3(rnd(-.45, .45) * F.w, rnd(-.45, .45) * F.h, .01).applyQuaternion(q); spawn('star', c.add(off), 1, { size: Math.max(F.w, F.h) * (mode === 'ov' ? .09 : .05), g: 0, sp: .05, life: .8 }); } }
  tickP(dt); placeLabels();
  R3.render(scene, cam);
}
loop();

function finishLoc() {
  if ($('res').classList.contains('on')) return; const tm = Math.round((performance.now() - JT) / 1000); let st = tm <= L.par ? 3 : tm <= L.par * 1.6 ? 2 : 1; if (!found) st = Math.max(1, st - 1);
  const tip = st * 50 + (found ? 50 : 0), pay = L.pay + tip; S.coins += pay; S.rep += st; S.stars[L.id] = Math.max(S.stars[L.id] || 0, st); save();
  $('rS').innerHTML = [0, 1, 2].map(i => `<span class="${i < st ? '' : 'off'}">★</span>`).join(''); av($('rAv'), L); $('rN').textContent = L.cust; $('rQ').textContent = '“' + L.q[st - 1] + '”';
  $('rTm').textContent = Math.floor(tm / 60) + ':' + String(tm % 60).padStart(2, '0'); $('rC').textContent = pay + ' ₺'; $('rR').textContent = '★ ' + S.rep; $('rAd').disabled = false; $('rAd').textContent = '▶ Reklam izle · bahşişi 2 kat yap'; $('rAd').dataset.tip = tip; ov('res', true);
}
$('rAd').onclick = () => { S.coins += +$('rAd').dataset.tip; save(); $('rAd').disabled = true; $('rAd').textContent = '✓ Bahşiş ikiye katlandı'; };
$('rOk').onclick = () => { ov('res', false); L.objs.forEach(o => delete S.done[L.id + '/' + o[0]]); delete S.done[L.id + '/__found']; save(); if (LI === LOCS.length - 1) story([ENDING], renderMap); else renderMap(); };
$('go').onclick = () => { ac(); if (!S.intro) { S.intro = 1; save(); story(INTRO, renderMap); } else renderMap(); };
const PRE = [...Object.values(STAIN).map(k => load(k, `img/${k}.png`)), ...['tex_wood', 'tex_parquet', 'tex_tile', 'tex_marble', 'tex_wall', 'tex_wtile'].map(k => load(k, `img/${k}.jpg`)), ...LOCS.flatMap(Lc => Lc.objs.map(o => load('obj_' + o[0], `img/obj/${o[0]}.jpg`)))];
Promise.all(PRE).then(() => { window.__ready = true; });
$('menuSub').textContent = `★ ${S.rep} itibar · 🪙 ${S.coins}`;
