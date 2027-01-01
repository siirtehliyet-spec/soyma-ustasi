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
$('jGo').onclick = () => { ov('job', false); JT = performance.now(); found = !!S.done[L.id + '/__found']; renderList(); };
function renderList() {
  show('list'); $('lTtl').textContent = L.n; av($('lAv'), L); $('lMsg').textContent = `${L.cust}: “${L.msg.split('.')[0]}.” ${found ? '' : '🔎 ' + L.hidden.n + ' kayıp!'}`;
  $('objs').innerHTML = L.objs.map(o => `<button class="obj ${S.done[L.id + '/' + o[0]] ? 'done' : ''}" data-o="${o[0]}"><canvas width="300" height="300"></canvas><span>${o[1]}</span></button>`).join('');
  [...$('objs').children].forEach(async b => { const o = L.objs.find(q => q[0] === b.dataset.o); const im = await load('obj_' + o[0], `img/obj/${o[0]}.jpg`); const c = b.querySelector('canvas'), x = c.getContext('2d'); if (im) x.drawImage(im, 0, 0, 300, 300); else { x.fillStyle = '#ccc'; x.fillRect(0, 0, 300, 300); } if (!S.done[L.id + '/' + o[0]]) { const d = makeDirt(o, 300, true); x.drawImage(d, 0, 0); } b.onclick = () => startObj(o); });
  if (L.objs.every(o => S.done[L.id + '/' + o[0]])) setTimeout(finishLoc, 500);
}
$('lBack').onclick = renderMap;

/* ================= KİR KATMANI ================= */
function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function makeDirt(o, W, thumb) {
  const [c, x] = canvas(W, W); const r = seeded([...o[0]].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7)); const R = (a, b) => a + r() * (b - a);
  // kir filmi
  x.fillStyle = o[2] === 'T3C' ? 'rgba(110,85,55,.42)' : 'rgba(120,105,85,.30)'; x.fillRect(0, 0, W, W);
  for (let i = 0; i < 900 * (W / 900); i++) { x.fillStyle = `rgba(${R(60, 120) | 0},${R(50, 100) | 0},${R(30, 70) | 0},${R(.08, .3)})`; x.beginPath(); x.arc(R(0, W), R(0, W), R(.5, 3) * W / 900, 0, PI * 2); x.fill(); }
  const kinds = o[3]; const n = 5 + kinds.length;
  for (let i = 0; i < n; i++) { const k = kinds[i % kinds.length], im = IMG[STAIN[k]] || (IMG[STAIN[k]] = fallbackStain(STAIN[k])); const s = R(.14, .3) * W, kk = s / Math.max(im.width, im.height); x.save(); x.translate(R(.1, .9) * W, R(.1, .9) * W); x.rotate(R(0, PI * 2)); x.globalAlpha = R(.8, 1); x.drawImage(im, -im.width * kk / 2, -im.height * kk / 2, im.width * kk, im.height * kk); x.restore(); }
  return c;
}

/* ================= OYUN ================= */
const cv = $('cv'), cx = cv.getContext('2d'), fx = $('fx'), fxx = fx.getContext('2d');
let O = null, W = 0, base = null, dirt = null, dx = null, foam = null, fmx = null, shine = null, shx = null, step = 0, cells = null, G = 24, prog = 0, parts = [], ptr = null, sndT = 0, hidPos = null, hidShown = false, baMode = false, objDone = false;
function startObj(o) {
  O = o; show('play'); $('pTtl').textContent = o[1]; objDone = false; baMode = false; $('ba').style.display = 'none';
  const st = $('stage').getBoundingClientRect(); W = Math.floor(Math.min(st.width, st.height, 560)); const dpr = Math.min(devicePixelRatio || 1, 2);
  [cv, fx].forEach(c => { c.width = c.height = W * dpr; c.style.width = c.style.height = W + 'px'; }); cx.setTransform(dpr, 0, 0, dpr, 0, 0); fxx.setTransform(dpr, 0, 0, dpr, 0, 0);
  base = IMG['obj_' + o[0]];
  const D = makeDirt(o, 900); [dirt, dx] = canvas(900, 900); dx.drawImage(D, 0, 0);
  [foam, fmx] = canvas(900, 900); [shine, shx] = canvas(900, 900);
  step = 0; prog = 0; startStep();
  hidShown = false; hidPos = (L.hidden.o === o[0] && !found) ? { x: rnd(.25, .75), y: rnd(.3, .7) } : null;
  if (hidPos) { const hx = hidPos.x * 900, hy = hidPos.y * 900, k = o[3][0], im = IMG[STAIN[k]]; if (im) { const s = 260 / Math.max(im.width, im.height); for (let j = 0; j < 2; j++) { dx.save(); dx.translate(hx, hy); dx.rotate(j * 1.3); dx.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); dx.restore(); } } const g = dx.createRadialGradient(hx, hy, 10, hx, hy, 95); g.addColorStop(0, 'rgba(70,55,35,.92)'); g.addColorStop(.7, 'rgba(80,65,45,.75)'); g.addColorStop(1, 'rgba(80,65,45,0)'); dx.globalCompositeOperation = 'destination-over'; dx.fillStyle = g; dx.fillRect(hx - 100, hy - 100, 200, 200); dx.globalCompositeOperation = 'source-over'; }
  if (!window.__loop) { window.__loop = 1; draw(); }
}
function tools() { return TOOLSET[O[2]]; }
function startStep() {
  cells = new Uint8Array(G * G); prog = 0; updProg();
  const t = tools(); $('steps').innerHTML = t.map((s, i) => `<div class="step ${i === step ? 'on' : i < step ? 'ok' : ''}"><img src="${s[2]}" alt="">${i < step ? '✓ ' : ''}${s[1]}</div>`).join('');
  $('tool').src = t[step][2];
  const how = [`<b>${t[0][1]}</b>: kirli yüzeyin her yerine parmağını sürt`, `<b>${t[1][1]}</b>: köpüklü yerleri ovarak kiri çıkar`, `<b>${t[2][1]}</b>: parlatmak için son bir kez sil`];
  $('how').innerHTML = how[step];
}
function updProg() { let n = 0; for (let i = 0; i < cells.length; i++) n += cells[i]; prog = n / cells.length; $('pbar').style.width = Math.round(prog * 100) + '%'; }
function mark(px, py, r) { const c0 = Math.floor((px - r) / 900 * G), c1 = Math.floor((px + r) / 900 * G), r0 = Math.floor((py - r) / 900 * G), r1 = Math.floor((py + r) / 900 * G); for (let gy = Math.max(0, r0); gy <= Math.min(G - 1, r1); gy++) for (let gx = Math.max(0, c0); gx <= Math.min(G - 1, c1); gx++) { const cxp = (gx + .5) / G * 900, cyp = (gy + .5) / G * 900; if (Math.hypot(cxp - px, cyp - py) < r * 1.05) cells[gy * G + gx] = 1; } }
function brush(px, py, len) {
  const t = tools()[step][0], r = 900 * .085;
  if (step === 0) { const n = 2 + Math.floor(len / 10); for (let i = 0; i < n; i++) { const s = r * rnd(.7, 1.3); fmx.globalAlpha = .85; fmx.drawImage(t === 'basinc' ? waterDot : foamDot, px - s / 2 + rnd(-r * .4, r * .4), py - s / 2 + rnd(-r * .4, r * .4), s, s); } if (t === 'basinc') { dx.save(); dx.globalCompositeOperation = 'destination-out'; dx.globalAlpha = .18; dx.beginPath(); dx.arc(px, py, r, 0, PI * 2); dx.fill(); dx.restore(); } }
  else if (step === 1) { [dx, fmx].forEach(g => { g.save(); g.globalCompositeOperation = 'destination-out'; const gr = g.createRadialGradient(px, py, 0, px, py, r * 1.1); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(.65, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(px, py, r * 1.1, 0, PI * 2); g.fill(); g.restore(); }); if (Math.random() < .5) fmx.drawImage(foamDot, px - r * .3 + rnd(-r, r), py - r * .3 + rnd(-r, r), r * .5, r * .5); }
  else { fmx.save(); fmx.globalCompositeOperation = 'destination-out'; fmx.beginPath(); fmx.arc(px, py, r * 1.2, 0, PI * 2); fmx.fill(); fmx.restore(); dx.save(); dx.globalCompositeOperation = 'destination-out'; dx.globalAlpha = .5; dx.beginPath(); dx.arc(px, py, r, 0, PI * 2); dx.fill(); dx.restore();
    shx.save(); const g = shx.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.025)'); g.addColorStop(1, 'rgba(255,255,255,0)'); shx.fillStyle = g; shx.beginPath(); shx.arc(px, py, r, 0, PI * 2); shx.fill(); shx.restore(); }
  mark(px, py, r);
  // parçacıklar
  const sx = px / 900 * W, sy = py / 900 * W;
  if (step === 0 && Math.random() < .6) parts.push({ x: sx + rnd(-10, 10), y: sy + rnd(-10, 10), vx: rnd(-40, 40), vy: rnd(-60, -10), r: rnd(3, 8), t: 0, life: rnd(.5, 1), k: t === 'basinc' ? 'drop' : 'bub' });
  if (step === 1 && Math.random() < .5) parts.push({ x: sx, y: sy, vx: rnd(-80, 80), vy: rnd(-80, 20), r: rnd(2, 6), t: 0, life: rnd(.4, .8), k: 'bub' });
  if (step === 2 && Math.random() < .35) parts.push({ x: sx + rnd(-20, 20), y: sy + rnd(-20, 20), vx: 0, vy: -10, r: rnd(6, 14), t: 0, life: .7, k: 'star' });
  if (sndT <= 0) { (SFX[t] || SFX.sunger)(); sndT = .14; }
  // gizli eşya ortaya çıkıyor mu
  if (hidPos && !hidShown && step >= 1) { const hx = hidPos.x * 900, hy = hidPos.y * 900; if (Math.hypot(hx - px, hy - py) < r) { hidShown = true; sFound(); $('how').innerHTML = '✨ Bir şey parlıyor! <b>Üstüne dokun</b>'; } }
  updProg();
  if (prog >= .9) nextStep();
}
function nextStep() {
  if (step < 2) { step++; sStep(); if (step === 1) {} startStep(); return; }
  // bitti
  objDone = true; dx.clearRect(0, 0, 900, 900); fmx.clearRect(0, 0, 900, 900); sDone(); pop('img/ttl_piril.png');
  for (let i = 0; i < 40; i++) parts.push({ x: rnd(0, W), y: rnd(0, W), vx: 0, vy: rnd(-30, -5), r: rnd(6, 16), t: -rnd(0, .6), life: 1.1, k: 'star' });
  S.done[L.id + '/' + O[0]] = 1; S.coins += 20; save(); document.querySelectorAll('.cn').forEach(e => e.textContent = S.coins);
  $('steps').innerHTML = tools().map(s => `<div class="step ok"><img src="${s[2]}" alt="">✓ ${s[1]}</div>`).join(''); $('how').innerHTML = 'Pırıl pırıl! +20 🪙'; $('pbar').style.width = '100%';
  $('ba').style.display = 'block';
  setTimeout(() => { if (objDone && $('play').classList.contains('on') && !ptr && !hidShown) renderList(); }, 2600);
}
let popT; function pop(src) { const p = $('pop'); p.src = src; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); clearTimeout(popT); popT = setTimeout(() => p.classList.remove('on'), 1300); }
$('pBack').onclick = () => renderList();
$('ba').onpointerdown = e => { e.stopPropagation(); baMode = true; }; $('ba').onpointerup = $('ba').onpointerleave = () => baMode = false;
function toCanvas(e) { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 900, (e.clientY - b.top) / b.height * 900]; }
cv.addEventListener('pointerdown', e => { ac(); if (objDone) { if (hidShown && hidPos) tryHidden(e); return; } ptr = { id: e.pointerId, p: toCanvas(e) }; cv.setPointerCapture(e.pointerId); if (hidShown && tryHidden(e)) { ptr = null; return; } brush(...ptr.p, 0); toolUI(e, true); });
cv.addEventListener('pointermove', e => { if (!ptr || e.pointerId !== ptr.id) return; const p = toCanvas(e), d = Math.hypot(p[0] - ptr.p[0], p[1] - ptr.p[1]); const n = Math.max(1, Math.ceil(d / 25)); for (let i = 1; i <= n; i++) { if (objDone) break; brush(ptr.p[0] + (p[0] - ptr.p[0]) * i / n, ptr.p[1] + (p[1] - ptr.p[1]) * i / n, d / n); } ptr.p = p; toolUI(e, true); });
const up = e => { if (ptr && e.pointerId === ptr.id) { ptr = null; toolUI(e, false); if (objDone && !hidShown) setTimeout(() => { if (objDone && $('play').classList.contains('on')) renderList(); }, 1600); } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
function toolUI(e, on) { const t = $('tool'); t.style.display = on ? 'block' : 'none'; if (on) { t.style.left = e.clientX + 22 + 'px'; t.style.top = e.clientY - 26 + 'px'; t.style.transform = `rotate(${Math.sin(performance.now() / 60) * 12}deg)`; } }
function tryHidden(e) { const p = toCanvas(e); if (Math.hypot(p[0] - hidPos.x * 900, p[1] - hidPos.y * 900) < 900 * .09) { found = true; S.done[L.id + '/__found'] = 1; S.coins += 50; save(); hidPos = null; hidShown = false; sFound(); $('fI').textContent = L.hidden.i; $('fT').textContent = L.hidden.n + ' bulundu!'; $('fX').textContent = L.hidden.x; ov('found', true); return true; } return false; }
$('fOk').onclick = () => { ov('found', false); $('how').innerHTML = '+50 🪙 · Müşteri buna çok sevinecek!'; if (objDone) setTimeout(renderList, 900); };
function draw() {
  requestAnimationFrame(draw); if (!$('play').classList.contains('on')) return; const dt = 1 / 60; sndT -= dt;
  cx.clearRect(0, 0, W, W);
  if (base) cx.drawImage(base, 0, 0, W, W); else { cx.fillStyle = '#bbb'; cx.fillRect(0, 0, W, W); }
  if (hidPos) { const hx = hidPos.x * W, hy = hidPos.y * W; cx.save(); cx.font = `${W * .09}px serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.shadowColor = '#fff'; cx.shadowBlur = hidShown ? 18 + Math.sin(performance.now() / 150) * 10 : 0; cx.fillText(L.hidden.i, hx, hy); cx.restore(); }
  if (!baMode) { cx.drawImage(dirt, 0, 0, W, W); cx.drawImage(foam, 0, 0, W, W); cx.globalCompositeOperation = 'lighter'; cx.drawImage(shine, 0, 0, W, W); cx.globalCompositeOperation = 'source-over'; }
  else { cx.save(); cx.beginPath(); cx.rect(0, 0, W / 2, W); cx.clip(); cx.drawImage(makeDirtCache(), 0, 0, W, W); cx.restore(); cx.fillStyle = '#fff'; cx.fillRect(W / 2 - 1.5, 0, 3, W); cx.font = 'bold 14px sans-serif'; cx.fillText('ÖNCESİ', 12, 22); cx.fillText('SONRASI', W / 2 + 12, 22); }
  if (objDone) { const t = performance.now() / 1000; for (let i = 0; i < 1; i++) { const sx = ((t * 160) % (W * 1.8)) - W * .4; const g = cx.createLinearGradient(sx - 40, 0, sx + 40, W); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = g; cx.fillRect(0, 0, W, W); } }
  fxx.clearRect(0, 0, W, W);
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t < 0) continue; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt * (p.k === 'star' ? 0 : 1); const k = p.t / p.life; if (k >= 1) { parts.splice(i, 1); continue; } fxx.globalAlpha = 1 - k;
    if (p.k === 'star') { fxx.fillStyle = '#fff'; fxx.save(); fxx.translate(p.x, p.y); fxx.rotate(p.t * 3); fxx.beginPath(); for (let j = 0; j < 8; j++) { const rr = j % 2 ? p.r * .25 : p.r, a = j * PI / 4; fxx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } fxx.fill(); fxx.restore(); }
    else { fxx.fillStyle = p.k === 'drop' ? 'rgba(170,215,255,.9)' : 'rgba(255,255,255,.9)'; fxx.beginPath(); fxx.arc(p.x, p.y, p.r, 0, PI * 2); fxx.fill(); fxx.strokeStyle = 'rgba(180,210,240,.6)'; fxx.stroke(); } }
  fxx.globalAlpha = 1;
}
let dirtCache = null, dirtCacheFor = null; function makeDirtCache() { if (dirtCacheFor !== O[0]) { const [c, x] = canvas(900, 900); if (base) x.drawImage(base, 0, 0, 900, 900); x.drawImage(makeDirt(O, 900), 0, 0); dirtCache = c; dirtCacheFor = O[0]; } return dirtCache; }
function finishLoc() {
  if ($('res').classList.contains('on')) return; const tm = Math.round((performance.now() - JT) / 1000); let st = tm <= L.par ? 3 : tm <= L.par * 1.6 ? 2 : 1; if (!found) st = Math.max(1, st - 1);
  const tip = st * 50 + (found ? 50 : 0), pay = L.pay + tip; S.coins += pay; S.rep += st; S.stars[L.id] = Math.max(S.stars[L.id] || 0, st); save();
  $('rS').innerHTML = [0, 1, 2].map(i => `<span class="${i < st ? '' : 'off'}">★</span>`).join(''); av($('rAv'), L); $('rN').textContent = L.cust; $('rQ').textContent = '“' + L.q[st - 1] + '”';
  $('rTm').textContent = Math.floor(tm / 60) + ':' + String(tm % 60).padStart(2, '0'); $('rC').textContent = pay + ' ₺'; $('rR').textContent = '★ ' + S.rep; $('rAd').disabled = false; $('rAd').textContent = '▶ Reklam izle · bahşişi 2 kat yap'; $('rAd').dataset.tip = tip; ov('res', true);
}
$('rAd').onclick = () => { S.coins += +$('rAd').dataset.tip; save(); $('rAd').disabled = true; $('rAd').textContent = '✓ Bahşiş ikiye katlandı'; };
$('rOk').onclick = () => { ov('res', false); L.objs.forEach(o => delete S.done[L.id + '/' + o[0]]); delete S.done[L.id + '/__found']; save(); if (LI === LOCS.length - 1) story([ENDING], renderMap); else renderMap(); };
$('go').onclick = () => { ac(); if (!S.intro) { S.intro = 1; save(); story(INTRO, renderMap); } else renderMap(); };
$('menuSub').textContent = `★ ${S.rep} itibar · 🪙 ${S.coins}`;
Promise.all([...Object.values(STAIN).map(k => load(k, `img/${k}.png`))]).then(() => { window.__ready = true; });
