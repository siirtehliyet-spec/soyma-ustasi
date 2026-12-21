'use strict';
/* Temizlik Ustası — birinci şahıs, dokun-ov kontrollü, hikâyeli 3D ev temizleme oyunu */
const T = THREE, $ = id => document.getElementById(id), PI = Math.PI;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let S = { coins: 0, lvl: 0, snd: 1, rep: 0, intro: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem('tu_save2') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('tu_save2', JSON.stringify(S)); } catch (e) {} };

/* ================= KURGU ================= */
const INTRO = [
  { k: 'Önsöz', t: 'Dedemin minibüsü', x: 'Dedem Hamit Usta kırk yıl bu şehrin evlerini temizledi. Bana eski bir minibüs, birkaç kova ve el yazısıyla dolu bir defter bıraktı: <b>Usta Defteri</b>.' },
  { k: 'Önsöz', t: 'ParlakPro geliyor', x: 'Şehre dev bir temizlik zinciri geldi: <b>ParlakPro</b>. Reklamlarla mahalleyi kapıyorlar ve dedemin dükkânını satın almak istiyorlar.' },
  { k: 'Önsöz', t: 'Söz verdim', x: 'Dedemin müşterilerine sahip çıkacağım. Her iş bir hikâye, her yıldız itibar demek. Sezon sonunda <b>“Şehrin En İyi Ustası”</b> ödülünü alırsam dükkân bizde kalır.' },
  { k: 'Usta Defteri · Sayfa 1', t: 'Nasıl çalışılır?', x: '👆 <b>Kirin üstünü parmağınla ov</b> — doğru aleti kendin seçersin, elin alışkın.<br>👣 <b>Gitmek istediğin yere dokun</b>, oraya yürürsün.<br>👀 <b>Boş bir yeri sürükle</b>, etrafa bakarsın.<br>✨ Sarı halka sana sıradaki kiri gösterir.' },
];
const JOBS = [
  { cust: 'Ece & Can', who: 'Üniversite öğrencileri', ini: 'EC', col: '#E07A5F', place: 'Kampüs Sk. No:4', pay: 250, par: 240, dirt: 1, trash: 8,
    msg: 'Sınav haftası bitti, ev savaş alanı gibi! Ev sahibi yarın sabah geliyor, depozitomuz yanmasın 🙏', goal: 'Depozitoyu kurtar',
    tip: 'Usta Defteri: “Önce çöpleri topla, sonra yeri sil. Tersini yapan iki kere yorulur.”',
    hidden: { n: 'Öğrenci kartı', i: '🪪', at: [-3.3, .015, -2.8], x: 'Kanepenin dibinde Ece’nin kayıp öğrenci kartını buldun. Yarınki sınavına girebilecek!' },
    q: ['Eh… biraz daha iyi olabilirdi.', 'Teşekkürler, ev sahibi bir şey demedi 😅', 'Ev sahibi “burası hiç bu kadar temiz olmamıştı” dedi! Depozito kurtuldu 😍'] },
  { cust: 'Fatma Teyze', who: 'Emekli öğretmen, 74 yaşında', ini: 'FT', col: '#8A6CCF', place: 'Çınarlı Mah. 12/3', pay: 320, par: 260, dirt: 1.25, trash: 7,
    msg: 'Evladım, dizlerim artık el vermiyor. Mutfak yağdan kapkara oldu. Bir de rahmetli Ahmet’imin fotoğrafı bir yerlerde kayboldu…', goal: 'Kayıp fotoğrafı bul',
    tip: 'Usta Defteri: “Yaşlı müşterinin evinde acele etme. Her köşeye bak, kaybolan şey hep oradadır.”',
    hidden: { n: 'Eski düğün fotoğrafı', i: '🖼️', at: [5.05, .015, -2.95], x: 'Buzdolabının yanından 1978 tarihli bir düğün fotoğrafı çıktı. Fatma Teyze’nin gözleri dolacak.' },
    q: ['Sağ ol evladım, ama mutfak hâlâ yağlı.', 'Allah razı olsun, eline sağlık.', 'Ahmet’imin fotoğrafını buldun ya… Dedene ne kadar benziyorsun evladım 🥹'] },
  { cust: 'Melis Hanım', who: 'Zeynep’in annesi', ini: 'MH', col: '#E94F7A', place: 'Gül Sk. Bahçeli Ev', pay: 380, par: 280, dirt: 1.5, trash: 12,
    msg: 'Zeynep’in 7. yaş günü partisi bitti… Ketçap, meyve suyu, duvarlarda mum boya! Akşama kayınvalidem geliyor 😱', goal: 'Duvar karalamalarını sil',
    tip: 'Usta Defteri: “Çocuk karalaması sabırla çıkar. Bastırma, gezdir.”',
    hidden: { n: 'Zeynep’in tavşanı', i: '🧸', at: [-4.6, .01, 2.62], x: 'Kitaplığın dibinde Zeynep’in ağlayarak aradığı peluş tavşanı buldun.' },
    q: ['Kayınvalidem duvara baktı, kaşını kaldırdı…', 'Kurtardınız beni, teşekkürler!', 'Kayınvalidem “bu ev hep böyle mi?” dedi. Zeynep de tavşanına kavuştu 💕'] },
  { cust: 'Rıza Bey', who: 'Emlakçı', ini: 'RB', col: '#3D8BE0', place: 'Yeni Mah. Kiralık 2+1', pay: 450, par: 300, dirt: 1.7, trash: 9,
    msg: 'Kiracı çıktı, ev iki yıldır temizlenmemiş. Banyoda küf, her yer kireç. Yarın sabah gösterim var, kaçırırsam komisyon gider.', goal: 'Küf ve kireci yok et',
    tip: 'Usta Defteri: “Küfe sünger yetmez, spreyi bol sık, sonra sil.”',
    hidden: { n: 'Yedek anahtar', i: '🔑', at: [1.35, .015, 2.0], x: 'Çamaşır makinesinin dibinde kayıp yedek anahtarı buldun. Rıza Bey çilingire para vermekten kurtuldu.' },
    q: ['Gösterimde küf kokusu vardı…', 'Fena değil, ev kiralandı.', 'Kiracı ilk bakışta “tutuyorum” dedi! Bundan sonra bütün evleri size vereceğim.'] },
  { cust: 'Selin Hanım', who: 'Villa sahibi · ParlakPro’nun eski müşterisi', ini: 'SH', col: '#1F9E75', place: 'Tepe Villaları No:1', pay: 700, par: 320, dirt: 2, trash: 14,
    msg: 'ParlakPro’dan memnun kalmadım. Size bir şans veriyorum: tek bir leke görürsem bir daha aramam.', goal: 'Kusursuz iş: 3 yıldız',
    tip: 'Usta Defteri: “Zor müşteri yoktur, eksik iş vardır.” — Hamit Usta',
    hidden: { n: 'Pırlanta küpe', i: '💎', at: [4.0, .565, .4], x: 'Küvetin kenarında Selin Hanım’ın aylardır aradığı pırlanta küpeyi buldun. Dürüstlüğün dilden dile dolaşacak.' },
    q: ['Beklediğim gibi değil.', 'İdare eder, belki tekrar ararım.', 'ParlakPro yanınızda amatör kalır. Bütün arkadaşlarıma sizi önereceğim ✨'] },
];
const ENDING = { k: 'Sezon sonu', t: 'Şehrin En İyi Ustası', x: 'Mahalle seni konuşuyor. ParlakPro’nun teklifini geri çevirdin; dedemin dükkânının tabelası yeniden parlıyor. Yeni sezonda daha zor evler seni bekliyor!' };

/* ================= SES (geçici; final sesler ElevenLabs'ten seçilecek) ================= */
let AC = null;
function ac() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, d, type, v, f2) { if (!S.snd) return; const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, a.currentTime); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + d); g.gain.setValueAtTime(v || .1, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d); }
let noiseBuf = null;
function noise(v, f, q, d) { if (!S.snd) return; const a = ac(); if (!a) return; if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * .5, a.sampleRate); const dd = noiseBuf.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1; }
  const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); s.buffer = noiseBuf; fl.type = 'bandpass'; fl.frequency.value = f || 2400; fl.Q.value = q || 1; g.gain.setValueAtTime(v || .05, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + (d || .25)); s.connect(fl).connect(g).connect(a.destination); s.start(); s.stop(a.currentTime + (d || .25)); }
const sPick = () => { noise(.12, 500, .7, .25); tone(520, .12, 'triangle', .08, 780); };
const sClean = () => [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .25, 'triangle', .08), i * 70));
const sRoom = () => [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, .35, 'triangle', .1), i * 110));
const sStep = () => noise(.03, 260, .8, .09);
const sFound = () => [660, 880, 1320].forEach((f, i) => setTimeout(() => tone(f, .4, 'sine', .1), i * 120));

/* ================= SAHNE ================= */
const cv = $('cv');
const R = new T.WebGLRenderer({ canvas: cv, antialias: (devicePixelRatio || 1) < 2.5 });
R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08;
const scene = new T.Scene(); scene.background = new T.Color('#BFDDEF'); scene.fog = new T.Fog('#BFDDEF', 25, 55);
const cam = new T.PerspectiveCamera(70, 1, .05, 100); cam.rotation.order = 'YXZ';
scene.add(new T.HemisphereLight('#fffaf2', '#b9a88f', .38));
const sun = new T.DirectionalLight('#fff1dc', .75); sun.position.set(-3, 20, 4); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); sun.shadow.bias = -.0005;
scene.add(sun); scene.add(sun.target);
{ const es = new T.Scene(); es.add(new T.Mesh(new T.BoxGeometry(14, 6, 14), new T.MeshBasicMaterial({ color: '#8f877d', side: T.BackSide })));
  [[0, 2.9, 0, 6, .1, 6, '#ffffff'], [-6.9, 1.6, 0, .1, 2, 5, '#fff6e6'], [6.9, 1.6, 2, .1, 2, 3, '#e8f4ff'], [0, 1.6, -6.9, 4, 2, .1, '#ffffff']].forEach(([x, y, z, w, h, d, c]) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); es.add(m); });
  scene.environment = new T.PMREMGenerator(R).fromScene(es, .04).texture; }
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .75 ? 74 : 62; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const MAT = {}; const M = (c, o) => { const k = c + JSON.stringify(o || {}); return MAT[k] || (MAT[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .7, metalness: 0 }, o || {}))); };
const CHROME = M('#D8DEE4', { metalness: .9, roughness: .18 }), PORC = M('#F7F8FA', { roughness: .18 }), WHITE = M('#F2F0EB', { roughness: .55 });
let world = null;
const add = (m, par) => { m.castShadow = m.receiveShadow = true; (par || world).add(m); return m; };
function box(w, h, d, mat, x, y, z, par) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); return add(m, par); }
function rgeo(w, h, d, r) { r = Math.max(.002, Math.min(r, w / 2 - .002, h / 2 - .002, d / 2 - .002)); const s = new T.Shape(), x = -w / 2 + r, y = -h / 2 + r, W = w - 2 * r, H = h - 2 * r; s.moveTo(x, y); s.lineTo(x + W, y); s.lineTo(x + W, y + H); s.lineTo(x, y + H); s.lineTo(x, y);
  const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 1 }); g.translate(0, 0, -(d - 2 * r) / 2); return g; }
function rbox(w, h, d, r, mat, x, y, z, par) { const m = new T.Mesh(rgeo(w, h, d, r), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); return add(m, par); }
function cyl(rt, rb, h, mat, x, y, z, par, seg) { const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 24), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); return add(m, par); }
function sph(r, mat, x, y, z, par) { const m = new T.Mesh(new T.SphereGeometry(r, 24, 16), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); return add(m, par); }
function plane(w, h, mat, par) { const m = new T.Mesh(new T.PlaneGeometry(w, h), mat); m.receiveShadow = true; (par || world).add(m); return m; }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function ctex(c, rep) { const t = c instanceof HTMLCanvasElement ? new T.CanvasTexture(c) : new T.Texture(c); t.needsUpdate = true; t.encoding = T.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy(); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
const aoTex = (() => { const [c, x] = canvas(128, 128); const g = x.createRadialGradient(64, 64, 10, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.6, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return ctex(c); })();
const aoMat = new T.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, opacity: .8 });
function ao(x, z, w, d, y) { const m = new T.Mesh(new T.PlaneGeometry(w * 1.35, d * 1.35), aoMat); m.rotation.x = -PI / 2; m.position.set(x, (y || 0) + .004, z); m.renderOrder = 1; world.add(m); }

/* ================= DOKULAR (Gemini) ================= */
const IMG = {};
function loadImg(n, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.onerror = () => r(); i.src = src; }); }
function solid(col) { const [c, x] = canvas(64, 64); x.fillStyle = col; x.fillRect(0, 0, 64, 64); return c; }
function floorTex(kind, w, d) { const per = kind === 'parquet' ? 1.3 : kind === 'tile' ? 1.2 : .7; return ctex(IMG[kind] || solid(kind === 'parquet' ? '#C9A27A' : '#E4E4E0'), [w / per, d / per]); }
const WH = 2.6, WT = .16, WTEX = {}, TM = {};
function wallMat(r, len) { const key = r.id + '_' + Math.round(len * 4); if (WTEX[key]) return WTEX[key]; const src = (r.id === 'salon' ? IMG.wall : IMG.wtile) || solid(r.wall); const per = r.id === 'salon' ? 1.3 : 1.2;
  return (WTEX[key] = new T.MeshStandardMaterial({ map: ctex(src, [len / per, WH / per]), roughness: r.id === 'salon' ? .95 : .3, color: r.id === 'banyo' ? '#EEF6FA' : '#ffffff', envMapIntensity: r.id === 'salon' ? .5 : 1 })); }
function texMat(name, rep, col, o) { const k = name + rep + JSON.stringify(o || {}); if (TM[k]) return TM[k]; const im = IMG[name]; return (TM[k] = new T.MeshStandardMaterial(Object.assign(im ? { map: ctex(im, [rep, rep]), color: '#ffffff', roughness: .85 } : { color: col, roughness: .8 }, o || {}))); }
function imgMat(name, col, o) { return new T.MeshStandardMaterial(Object.assign(IMG[name] ? { map: ctex(IMG[name]) } : { color: col }, { roughness: .7 }, o || {})); }
function skyTex() { const [c, x] = canvas(64, 128); const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#9fd0f2'); g.addColorStop(.7, '#e6f4fc'); g.addColorStop(.72, '#9cc98a'); g.addColorStop(1, '#7fb36f'); x.fillStyle = g; x.fillRect(0, 0, 64, 128); return ctex(c); }
function clockTex() { const [c, x] = canvas(128, 128); x.fillStyle = '#fbfaf7'; x.beginPath(); x.arc(64, 64, 60, 0, PI * 2); x.fill(); x.fillStyle = '#2b2b2b'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; x.fillRect(64 + Math.cos(a) * 48 - 2, 64 + Math.sin(a) * 48 - 2, 4, 4); } x.strokeStyle = '#2b2b2b'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(64, 64); x.lineTo(64, 30); x.moveTo(64, 64); x.lineTo(86, 70); x.stroke(); return ctex(c); }

/* ================= KİR / LEKE ================= */
const FSK = { mud: 0, juice: 1, coffee: 2, dust: 3, foot: 4, ketchup: 5, mold: 6, grease: 7 };
function stainCanvas(kind) { const [c, x] = canvas(256, 256); const im = IMG['st_' + kind] || IMG['fs_' + FSK[kind]]; if (im) { const k = 236 / Math.max(im.width, im.height); x.drawImage(im, 128 - im.width * k / 2, 128 - im.height * k / 2, im.width * k, im.height * k); } else { x.fillStyle = 'rgba(90,64,38,.7)'; x.beginPath(); x.arc(128, 128, 80, 0, PI * 2); x.fill(); } return c; }
const KIND = { mud: ['Çamur', 'sunger'], juice: ['Meyve suyu', 'sunger'], coffee: ['Kahve lekesi', 'sunger'], ketchup: ['Ketçap', 'sunger'], grease: ['Yağ lekesi', 'sunger'], drops: ['Su akıntısı', 'sunger'], crayon: ['Mum boya', 'sunger'], smudge: ['El izleri', 'sprey'], lime: ['Kireç', 'sprey'], mold: ['Küf', 'sprey'] };
const TOOLS = { paspas: { n: 'Paspas', img: 'img/t_paspas.png' }, sunger: { n: 'Sünger', img: 'img/t_sunger.png' }, sprey: { n: 'Sprey', img: 'img/t_sprey.png' }, cop: { n: 'Çöp poşeti', img: 'img/t_cop.png' } };

/* ================= PARÇACIKLAR ================= */
const bubbleTex = (() => { const [c, x] = canvas(64, 64); const g = x.createRadialGradient(26, 24, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.6, 'rgba(225,240,255,.7)'); g.addColorStop(1, 'rgba(180,215,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, PI * 2); x.fill(); return ctex(c); })();
const starTex = (() => { const [c, x] = canvas(64, 64); x.translate(32, 32); x.fillStyle = '#fff'; x.shadowColor = '#9fe8ff'; x.shadowBlur = 10; x.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 6 : 28, a = i * PI / 4; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); return ctex(c); })();
const mistTex = (() => { const [c, x] = canvas(64, 64); const g = x.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, 'rgba(220,240,255,.65)'); g.addColorStop(1, 'rgba(220,240,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return ctex(c); })();
const parts = [];
function spawn(tex, p, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); const sz = (o.size || .12) * rnd(.6, 1.3); s.scale.set(sz, sz, 1); s.position.copy(p).add(new T.Vector3(rnd(-1, 1) * (o.spread || .15), rnd(-1, 1) * (o.spread || .15) * .6, rnd(-1, 1) * (o.spread || .15))); s.userData = { v: o.vel ? o.vel.clone().multiplyScalar(rnd(.7, 1.3)).add(new T.Vector3(rnd(-.2, .2), rnd(-.2, .2), rnd(-.2, .2))) : new T.Vector3(rnd(-.3, .3), rnd(.2, .9) * (o.up || 1), rnd(-.3, .3)), life: o.life || rnd(.6, 1.1), t: 0, grow: o.grow || 0, sz }; scene.add(s); parts.push(s); } }
function tickParts(dt) { for (let i = parts.length - 1; i >= 0; i--) { const s = parts[i], u = s.userData; u.t += dt; s.position.addScaledVector(u.v, dt); u.v.y -= dt * .35; const k = u.t / u.life; s.material.opacity = 1 - k; s.material.rotation += dt * 2; if (u.grow) { const z = u.sz * (1 + k * u.grow); s.scale.set(z, z, 1); } if (k >= 1) { scene.remove(s); s.material.dispose(); parts.splice(i, 1); } } }

/* ================= ALET (dokunulan yerde görünür) ================= */
const WT0 = { g: {}, cur: 'sunger', vis: 0 };
const _v = new T.Vector3(), _q = new T.Quaternion(), UP = new T.Vector3(0, 1, 0);
function buildWorldTools() {
  const sg = new T.Group(); rbox(.15, .05, .1, .018, M('#F2C230', { roughness: 1 }), 0, 0, 0, sg); rbox(.152, .02, .102, .008, M('#3E9A4F', { roughness: 1 }), 0, .033, 0, sg); WT0.g.sunger = sg;
  const mp = new T.Group(); const head = new T.Group(); mp.add(head); rbox(.46, .05, .13, .02, M('#2F6FB8', { roughness: .5 }), 0, .045, 0, head); for (let i = 0; i < 16; i++) { const f = cyl(.012, .012, .2, M('#F1EFE8', { roughness: 1 }), -.21 + i * .028, .02, rnd(-.05, .05), head, 6); f.rotation.x = PI / 2 + rnd(-.3, .3); }
  WT0.stick = cyl(.016, .016, 1.4, M('#B8B8B8', { metalness: .8, roughness: .3 }), 0, .7, 0, mp); WT0.g.paspas = mp;
  const sp = new T.Group(); cyl(.045, .05, .2, M('#9FD8F5', { transparent: true, opacity: .6, roughness: .05 }), 0, 0, 0, sp); cyl(.042, .047, .13, M('#3DB7E8', { roughness: .2 }), 0, -.03, 0, sp); cyl(.026, .04, .04, M('#FFFFFF'), 0, .12, 0, sp); rbox(.05, .055, .11, .012, M('#2F6FB8'), 0, .165, -.035, sp); rbox(.022, .06, .025, .008, M('#FFFFFF'), 0, .11, -.07, sp); WT0.g.sprey = sp;
  Object.values(WT0.g).forEach(g => { g.visible = false; g.traverse(n => { if (n.isMesh) n.castShadow = false; }); scene.add(g); });
}
function showTool(id, hit) {
  WT0.vis = .25; const t = performance.now() / 1000; Object.entries(WT0.g).forEach(([k, g]) => g.visible = k === id); const g = WT0.g[id]; if (!g) return;
  if (id === 'sunger') { g.position.copy(hit.p).addScaledVector(hit.n, .03); _q.setFromUnitVectors(UP, hit.n); g.quaternion.copy(_q); g.rotateY(Math.sin(t * 9) * .4); }
  if (id === 'paspas') { g.position.set(hit.p.x, 0, hit.p.z); g.rotation.set(0, P.yaw + Math.sin(t * 8) * .25, 0); const bx = cam.position.x - hit.p.x, bz = cam.position.z - hit.p.z, bl = Math.hypot(bx, bz) || 1;
    const dir = new T.Vector3(bx / bl * .6, 1, bz / bl * .6).normalize().applyQuaternion(_q.setFromAxisAngle(UP, -g.rotation.y)); WT0.stick.quaternion.setFromUnitVectors(UP, dir); WT0.stick.position.copy(dir).multiplyScalar(.7).add(_v.set(0, .05, 0)); }
  if (id === 'sprey') { const fw = new T.Vector3(); cam.getWorldDirection(fw); const rt = new T.Vector3().crossVectors(fw, UP).normalize(); g.position.copy(cam.position).addScaledVector(fw, .42).addScaledVector(rt, .13).add(_v.set(0, -.2, 0)); g.lookAt(hit.p); g.rotateY(PI); }
}
function tickTool(dt) { WT0.vis -= dt; if (WT0.vis <= 0) Object.values(WT0.g).forEach(g => g.visible = false); }

/* ================= EV ================= */
const ROOMS0 = [
  { id: 'salon', name: 'Salon', x0: -5, x1: 1, z0: -4, z1: 3, floor: 'parquet', wall: '#EFE6D8' },
  { id: 'mutfak', name: 'Mutfak', x0: 1, x1: 6, z0: -4, z1: 0, floor: 'tile', wall: '#F4F4F2' },
  { id: 'banyo', name: 'Banyo', x0: 1, x1: 6, z0: 0, z1: 3, floor: 'bath', wall: '#EEF4F7' },
];
const PPM = 72;
let ROOMS = [], COL = [], STAINS = [], TRASH = [], PICK = [], CEIL = [], HID = null, G = null, goalMark = null;
function collider(cx, cz, w, d) { COL.push({ x0: cx - w / 2, x1: cx + w / 2, z0: cz - d / 2, z1: cz + d / 2 }); }
function wallSeg(x0, z0, x1, z1) {
  const horiz = z0 === z1, len = horiz ? x1 - x0 : z1 - z0; if (len <= .01) return; const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
  box(horiz ? len + WT : WT, WH, horiz ? WT : len + WT, M('#EDE6DA', { roughness: .9 }), mx, WH / 2, mz); collider(mx, mz, horiz ? len + WT : WT, horiz ? WT : len + WT);
  [-1, 1].forEach(s => { const nx = horiz ? 0 : s, nz = horiz ? s : 0; const r = roomAt(mx + nx * .4, mz + nz * .4); if (!r) return;
    const p = plane(len, WH, wallMat(r, len)); p.position.set(mx + nx * (WT / 2 + .004), WH / 2, mz + nz * (WT / 2 + .004)); p.rotation.y = horiz ? (s > 0 ? 0 : PI) : (s > 0 ? PI / 2 : -PI / 2);
    rbox(horiz ? len : .025, .1, horiz ? .025 : len, .008, WHITE, mx + nx * (WT / 2 + .014), .05, mz + nz * (WT / 2 + .014)).castShadow = false;
    rbox(horiz ? len : .04, .06, horiz ? .04 : len, .015, WHITE, mx + nx * (WT / 2 + .02), WH - .03, mz + nz * (WT / 2 + .02)).castShadow = false; });
}
function wallWithDoors(x0, z0, x1, z1, doors) {
  const horiz = z0 === z1; let a = horiz ? x0 : z0; const b = horiz ? x1 : z1;
  doors.forEach(([d0, d1]) => { horiz ? wallSeg(a, z0, d0, z0) : wallSeg(x0, a, x0, d0); a = d1; const w = d1 - d0, c = (d0 + d1) / 2, H = 2.15;
    box(horiz ? w : WT, WH - H, horiz ? WT : w, M('#EDE6DA'), horiz ? c : x0, H + (WH - H) / 2, horiz ? z0 : c);
    [d0, d1].forEach(e => rbox(horiz ? .07 : WT + .05, H, horiz ? WT + .05 : .07, .012, WHITE, horiz ? e : x0, H / 2, horiz ? z0 : e));
    rbox(horiz ? w + .14 : WT + .05, .08, horiz ? WT + .05 : w + .14, .012, WHITE, horiz ? c : x0, H + .04, horiz ? z0 : c); });
  horiz ? wallSeg(a, z0, b, z0) : wallSeg(x0, a, x0, b);
}
function plant(x, z, s) {
  const g = new T.Group(); g.position.set(x, 0, z); world.add(g); s = s || 1;
  cyl(.17 * s, .13 * s, .36 * s, M('#C7643F', { roughness: .8 }), 0, .18 * s, 0, g); cyl(.15 * s, .15 * s, .02, M('#3B2A1E', { roughness: 1 }), 0, .35 * s, 0, g);
  for (let i = 0; i < 11; i++) { const l = new T.Mesh(new T.SphereGeometry(1, 10, 8), M(i % 2 ? '#3F7F3A' : '#4E9447', { roughness: .6 })); l.scale.set(.07 * s, .32 * s, .015 * s); const a = i / 11 * PI * 2; l.position.set(Math.cos(a) * .12 * s, .62 * s + (i % 3) * .06 * s, Math.sin(a) * .12 * s); l.rotation.set(Math.sin(a) * .5, -a, Math.cos(a) * .5 + .2); l.castShadow = true; g.add(l); }
  collider(x, z, .4 * s, .4 * s); ao(x, z, .38 * s, .38 * s);
}
function buildLevel(li) {
  if (world) { scene.remove(world); world.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }
  world = new T.Group(); scene.add(world); COL = []; STAINS = []; TRASH = []; CEIL = []; HID = null;
  const J = JOBS[li % JOBS.length], mult = J.dirt * (1 + Math.floor(li / JOBS.length) * .25);
  G = { li, J, t: 0, trashGot: 0, earned: 0, done: false, combo: 0, comboT: 0, found: false };
  const grass = new T.Mesh(new T.PlaneGeometry(80, 80), M('#8DBF6E', { roughness: 1 })); grass.rotation.x = -PI / 2; grass.position.y = -.02; grass.receiveShadow = true; world.add(grass);
  for (let i = 0; i < 14; i++) { const a = rnd(0, PI * 2), d = rnd(10, 18); const tr = new T.Group(); tr.position.set(Math.cos(a) * d, 0, Math.sin(a) * d - 2); world.add(tr); cyl(.15, .2, 1.4, '#6E4E36', 0, .7, 0, tr); const c = new T.Mesh(new T.IcosahedronGeometry(rnd(.9, 1.4), 2), M(['#4E8F45', '#5B9C4E', '#457E3E'][i % 3], { roughness: .9 })); c.position.y = 2.1; c.castShadow = true; tr.add(c); }
  ROOMS = ROOMS0.map(r => Object.assign({}, r, { floorP: 0, sDone: 0, sTot: 0, tDone: 0, tTot: 0, done: false }));
  ROOMS.forEach(r => {
    const w = r.x1 - r.x0, d = r.z1 - r.z0, cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2;
    const fl = plane(w, d, new T.MeshStandardMaterial({ map: floorTex(r.floor, w, d), roughness: r.floor === 'parquet' ? .45 : .25, envMapIntensity: .8 })); fl.rotation.x = -PI / 2; fl.position.set(cx, 0, cz); r.floorMesh = fl;
    const ce = plane(w, d, M('#FBF9F5', { roughness: 1 })); ce.rotation.x = PI / 2; ce.position.set(cx, WH, cz); CEIL.push(ce);
    const lampG = new T.Group(); lampG.position.set(cx, WH, cz); world.add(lampG); CEIL.push(lampG);
    cyl(.004, .004, .5, M('#222'), 0, -.25, 0, lampG); const sh = new T.Mesh(new T.CylinderGeometry(.08, .22, .2, 32, 1, true), M('#F4EFE6', { side: T.DoubleSide, roughness: .9 })); sh.position.y = -.58; lampG.add(sh); sph(.05, M('#FFF6E0', { emissive: '#FFE7B0', emissiveIntensity: 2 }), 0, -.6, 0, lampG).castShadow = false;
    const pl = new T.PointLight('#FFE9C8', .5, 8, 1.5); pl.position.set(cx, WH - .7, cz); world.add(pl);
    const [c, x] = canvas(Math.round(w * PPM), Math.round(d * PPM)); r.dc = c; r.dx = x;
    const n = Math.round(w * d * .5 * mult); const FS = { salon: [0, 0, 3, 3, 2, 4, 5], mutfak: [1, 5, 7, 2, 0, 4], banyo: [3, 4, 6, 0, 1] }[r.id];
    for (let i = 0; i < n; i++) { const im = IMG['fs_' + FS[i % FS.length]]; const px = rnd(.45, w - .45) * PPM, py = rnd(.45, d - .45) * PPM; if (!im) continue; const sz = rnd(.4, .85) * PPM, k = sz / Math.max(im.width, im.height); x.save(); x.translate(px, py); x.rotate(rnd(0, PI * 2)); x.globalAlpha = rnd(.75, .95); x.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); x.restore(); }
    x.fillStyle = 'rgba(120,110,95,.08)'; x.fillRect(0, 0, c.width, c.height);
    r.dtex = ctex(c); const dm = plane(w, d, new T.MeshStandardMaterial({ map: r.dtex, transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 }));
    dm.rotation.x = -PI / 2; dm.position.set(cx, .012, cz); dm.renderOrder = 2; dm.userData.dirtRoom = r; r.dirtMesh = dm;
    const [sc, sx] = canvas(40, 40); r.sc = sc; r.sx = sx; r.a0 = dirtSum(r) || 1;
  });
  wallWithDoors(-5, -4, 6, -4, []); wallWithDoors(-5, 3, 6, 3, []); wallWithDoors(-5, -4, -5, 3, []); wallWithDoors(6, -4, 6, 3, []);
  wallWithDoors(1, -4, 1, 0, [[-2.5, -1.4]]); wallWithDoors(1, 0, 1, 3, [[1.2, 2.3]]); wallWithDoors(1, 0, 6, 0, []);
  rbox(1.0, 2.1, .05, .01, texMat('wood', 1, '#8A5A3A', { roughness: .5 }), -2, 1.05, 2.9); cyl(.012, .012, .14, CHROME, -1.6, 1.0, 2.85).rotation.z = PI / 2; [-2.53, -1.47].forEach(e => rbox(.07, 2.15, .06, .01, WHITE, e, 1.075, 2.9)); rbox(1.2, .08, .06, .01, WHITE, -2, 2.15, 2.9);
  const sky = new T.MeshBasicMaterial({ map: skyTex() });
  [-3.6, -0.6, 4.6].forEach(x => { plane(1.2, 1.05, sky).position.set(x, 1.55, -3.915);
    rbox(1.34, .06, .14, .02, WHITE, x, 1.0, -3.86); [[0, 2.09, 1.34, .06], [-.65, 1.55, .06, 1.12], [.65, 1.55, .06, 1.12], [0, 1.55, .04, 1.05]].forEach(([dx, y, w, h]) => rbox(w, h, .07, .012, WHITE, x + dx, y, -3.88));
    plane(1.2, 1.05, new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .12, roughness: .02, envMapIntensity: 2 })).position.set(x, 1.55, -3.875);
    cyl(.012, .012, 1.9, CHROME, x, 2.25, -3.8).rotation.z = PI / 2;
    [-.82, .82].forEach(o => { const cu = new T.Mesh(new T.CylinderGeometry(.16, .2, 1.65, 16, 1, true, 0, PI), M('#E9DDCF', { roughness: 1, side: T.DoubleSide })); cu.position.set(x + o, 1.43, -3.8); cu.rotation.y = PI / 2; cu.scale.z = .4; world.add(cu); }); });
  /* ---------- SALON ---------- */
  const rug = plane(3.2, 2.3, imgMat('rug', '#C9A27A', { roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(-2.2, .005, -1.6);
  const fab = texMat('fabric', 1.6, '#3F5E58', { roughness: 1 }), fab2 = texMat('fabric', 2.2, '#4A6B64', { roughness: 1 });
  rbox(2.5, .32, .95, .05, fab, -2.2, .26, -3.45); rbox(2.5, .62, .24, .08, fab, -2.2, .62, -3.8); rbox(.24, .58, .95, .08, fab, -3.36, .4, -3.45); rbox(.24, .58, .95, .08, fab, -1.04, .4, -3.45);
  [-2.75, -1.65].forEach(x => { rbox(1.08, .16, .72, .07, fab2, x, .5, -3.35); rbox(1.0, .42, .16, .08, fab2, x, .74, -3.62); });
  rbox(.42, .38, .13, .09, M('#D9A441', { roughness: 1 }), -3.0, .72, -3.5).rotation.z = .15; rbox(.4, .36, .13, .09, M('#B9573F', { roughness: 1 }), -1.4, .72, -3.5).rotation.z = -.12;
  [[-3.4, -3.05], [-1.0, -3.05], [-3.4, -3.85], [-1.0, -3.85]].forEach(([x, z]) => cyl(.02, .015, .1, M('#2b2b2b'), x, .05, z)); collider(-2.2, -3.45, 2.5, .95); ao(-2.2, -3.45, 2.5, .95);
  const wd = texMat('wood', 1.5, '#7A4E32', { roughness: .45 });
  rbox(1.25, .05, .65, .015, wd, -2.2, .43, -1.7); rbox(1.15, .03, .55, .01, wd, -2.2, .16, -1.7); [[-.57, -.27], [.57, -.27], [-.57, .27], [.57, .27]].forEach(([a, b]) => rbox(.04, .42, .04, .01, wd, -2.2 + a, .21, -1.7 + b)); collider(-2.2, -1.7, 1.25, .65); ao(-2.2, -1.7, 1.25, .65);
  cyl(.045, .04, .1, PORC, -1.85, .505, -1.6); rbox(.28, .025, .2, .006, M('#2F5D8C', { roughness: .6 }), -2.55, .468, -1.85); cyl(.11, .11, .015, M('#C9C2B8', { roughness: .3, metalness: .1 }), -1.95, .463, -1.9);
  rbox(.45, .5, 1.8, .02, wd, -4.72, .25, -.6); collider(-4.72, -.6, .45, 1.8); ao(-4.72, -.6, .45, 1.8); [-.45, .45].forEach(o => rbox(.02, .36, .82, .005, M('#6A4330', { roughness: .5 }), -4.49, .25, -.6 + o));
  rbox(.06, .72, 1.3, .01, M('#15181C', { roughness: .3, metalness: .3 }), -4.78, 1.08, -.6); { const scr = plane(1.24, .66, M('#0E1A26', { roughness: .08, metalness: .6, envMapIntensity: 1.5 })); scr.position.set(-4.745, 1.08, -.6); scr.rotation.y = PI / 2; }
  rbox(.38, 1.9, 1.0, .015, wd, -4.75, .95, 1.9); collider(-4.75, 1.9, .38, 1.0); ao(-4.75, 1.9, .38, 1.0);
  for (let i = 0; i < 4; i++) { rbox(.36, .025, .94, .006, M('#E8E1D6', { roughness: .6 }), -4.73, .3 + i * .45, 1.9); let zz = 1.47; for (let j = 0; j < 9; j++) { const bw = rnd(.035, .06), bh = rnd(.22, .32); rbox(.2, bh, bw, .006, M(['#8C2F2F', '#2F4F7F', '#C49A3A', '#3E6B4A', '#6B4F8C', '#D9D2C5', '#4A4A4A'][(i * 3 + j) % 7], { roughness: .8 }), -4.7, .315 + i * .45 + bh / 2, zz + bw / 2); zz += bw + .005; if (zz > 2.3) break; } }
  plant(.45, -3.5, 1.1); plant(-4.5, -3.5, .9); plant(.5, 2.5, 1.2);
  [[-3.0, 0], [-1.4, 1]].forEach(([x, s]) => { rbox(.9, .66, .04, .01, M('#3A2A1E', { roughness: .5 }), x, 1.75, -3.895); plane(.8, .56, imgMat('art' + s, '#ccc')).position.set(x, 1.75, -3.873); });
  { rbox(.04, .8, .6, .01, M('#3A2A1E', { roughness: .5 }), -4.9, 1.75, -.6); const a = plane(.5, .7, imgMat('art2', '#ccc')); a.position.set(-4.875, 1.75, -.6); a.rotation.y = PI / 2; }
  { const ck = new T.Mesh(new T.CircleGeometry(.2, 32), new T.MeshStandardMaterial({ map: clockTex(), roughness: .4 })); ck.position.set(.905, 1.95, -1.0); ck.rotation.y = -PI / 2; world.add(ck); const rim = new T.Mesh(new T.TorusGeometry(.2, .015, 8, 32), M('#2b2b2b')); rim.position.copy(ck.position); rim.rotation.y = -PI / 2; world.add(rim); }
  rbox(.75, .42, .75, .06, M('#C9A66B', { roughness: 1 }), -4.2, .21, .9); rbox(.2, .5, .75, .06, M('#C9A66B', { roughness: 1 }), -4.5, .64, .9); collider(-4.2, .9, .75, .75); ao(-4.2, .9, .75, .75);
  cyl(.012, .012, 1.45, M('#2b2b2b', { metalness: .6, roughness: .3 }), .4, .72, 2.5); cyl(.15, .15, .02, M('#2b2b2b'), .4, .01, 2.5); { const fls = new T.Mesh(new T.CylinderGeometry(.12, .2, .28, 32, 1, true), M('#F4EFE6', { side: T.DoubleSide })); fls.position.set(.4, 1.55, 2.5); world.add(fls); const fl = new T.PointLight('#FFE2B0', .35, 4, 2); fl.position.set(.4, 1.45, 2.5); world.add(fl); } collider(.4, 2.5, .35, .35);
  /* ---------- MUTFAK ---------- */
  const cabDoor = M('#ECE9E2', { roughness: .3 }), cab = M('#F3F1EC', { roughness: .35 });
  rbox(3.95, .82, .6, .01, M('#2b2b2b', { roughness: .8 }), 3.22, .41, -3.66); for (let x = 1.55; x < 4.9; x += .62) { rbox(.58, .72, .03, .01, cabDoor, x + .25, .47, -3.355); rbox(.12, .015, .02, .006, CHROME, x + .25, .76, -3.33); }
  collider(3.2, -3.65, 3.95, .62); rbox(3.98, .04, .66, .008, texMat('marble', 1.4, '#2E3238', { roughness: .15, envMapIntensity: 1.2 }), 3.22, .86, -3.65);
  rbox(.6, .015, .52, .006, M('#111', { roughness: .15, metalness: .4 }), 2.9, .887, -3.65); [[-.14, -.12, .09], [.14, -.12, .07], [-.14, .12, .07], [.14, .12, .09]].forEach(([a, b, rr]) => { const ring = new T.Mesh(new T.TorusGeometry(rr, .006, 6, 24), M('#555', { roughness: .4 })); ring.rotation.x = PI / 2; ring.position.set(2.9 + a, .896, -3.65 + b); world.add(ring); });
  cyl(.12, .11, .13, M('#B23A2B', { roughness: .3, metalness: .2 }), 2.76, .96, -3.77); cyl(.125, .125, .01, CHROME, 2.76, 1.03, -3.77); cyl(.012, .012, .1, M('#2b2b2b'), 2.76, 1.05, -3.77);
  rbox(.55, .03, .42, .01, CHROME, 4.3, .87, -3.65); cyl(.015, .015, .3, CHROME, 4.3, 1.02, -3.88); { const sp = new T.Mesh(new T.TorusGeometry(.08, .015, 8, 16, PI), CHROME); sp.position.set(4.3, 1.17, -3.8); sp.rotation.y = PI / 2; world.add(sp); }
  for (let x = 1.55; x < 4.9; x += .62) { rbox(.6, .7, .34, .01, cab, x + .25, 2.0, -3.8); rbox(.56, .66, .02, .008, cabDoor, x + .25, 2.0, -3.625); rbox(.1, .012, .015, .005, CHROME, x + .25, 1.72, -3.61); }
  [[2.0, '#D9A441'], [2.12, '#B23A2B'], [2.24, '#3E6B4A']].forEach(([x, c]) => { cyl(.04, .04, .14, M('#E8E2D8', { roughness: .3 }), x, .95, -3.82); cyl(.042, .042, .02, M(c), x, 1.03, -3.82); });
  rbox(.72, 1.95, .7, .04, M('#E9ECEF', { roughness: .2, metalness: .3 }), 5.55, .975, -3.5); collider(5.55, -3.5, .72, .72); ao(5.55, -3.5, .72, .72); rbox(.02, .45, .03, .008, CHROME, 5.2, 1.3, -3.18); rbox(.02, .3, .03, .008, CHROME, 5.2, .55, -3.18); box(.725, .006, .705, M('#C9CED3'), 5.55, 1.2, -3.5);
  const tb = texMat('wood', 1.5, '#8A5A3A', { roughness: .4 }); cyl(.55, .55, .04, tb, 3.3, .76, -1.4); cyl(.05, .05, .72, M('#2b2b2b', { metalness: .5, roughness: .4 }), 3.3, .38, -1.4); cyl(.25, .27, .02, M('#2b2b2b'), 3.3, .01, -1.4); collider(3.3, -1.4, 1.1, 1.1); ao(3.3, -1.4, 1.0, 1.0);
  cyl(.1, .06, .06, PORC, 3.45, .81, -1.25); sph(.045, M('#C0392B', { roughness: .35 }), 3.12, .825, -1.55); sph(.045, M('#E8A33D', { roughness: .4 }), 3.2, .825, -1.66); sph(.045, M('#9BBF3A', { roughness: .4 }), 3.05, .825, -1.65);
  [[2.5, -1.4, 1], [4.1, -1.4, -1]].forEach(([x, z, s]) => { rbox(.42, .04, .42, .015, tb, x, .46, z); rbox(.04, .48, .4, .015, tb, x - s * .19, .72, z); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => cyl(.015, .015, .45, M('#2b2b2b', { metalness: .5 }), x + a * .17, .225, z + b * .17, null, 8)); collider(x, z, .45, .45); ao(x, z, .45, .45); });
  rbox(.5, .62, .5, .03, M('#B7BDC3', { metalness: .5, roughness: .35 }), 1.5, .31, -.4); collider(1.5, -.4, .5, .5); ao(1.5, -.4, .5, .5); cyl(.18, .2, .03, M('#5C6E80'), 1.5, .635, -.4);
  /* ---------- BANYO ---------- */
  rbox(2.1, .56, .8, .06, PORC, 4.9, .28, .5); collider(4.9, .5, 2.1, .8); ao(4.9, .5, 2.1, .8); rbox(1.88, .05, .58, .1, M('#BFE2EE', { roughness: .02, transparent: true, opacity: .85, envMapIntensity: 1.5 }), 4.9, .5, .5); cyl(.015, .015, .25, CHROME, 5.85, .7, .5);
  cyl(.012, .012, 2.1, CHROME, 4.9, 2.05, .92).rotation.z = PI / 2; { const cu = new T.Mesh(new T.PlaneGeometry(.8, 1.35, 12, 1), M('#9CCFC4', { roughness: 1, side: T.DoubleSide })); const pa = cu.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 22) * .03); cu.geometry.computeVertexNormals(); cu.position.set(5.5, 1.37, .92); world.add(cu); }
  rbox(.75, .8, .5, .02, texMat('wood', 1.2, '#7A4E32', { roughness: .45 }), 2.0, .4, .35); collider(2.0, .35, .75, .5); ao(2.0, .35, .75, .5); rbox(.55, .06, .4, .025, PORC, 2.0, .83, .37); cyl(.015, .015, .16, CHROME, 2.0, .93, .2);
  rbox(.82, .97, .025, .012, M('#1E2B3A', { roughness: .4 }), 2.0, 1.6, .094); plane(.75, .9, new T.MeshStandardMaterial({ color: '#cfe3ee', roughness: .02, metalness: .95, envMapIntensity: 1.6 })).position.set(2.0, 1.6, .108);
  { const tg = new T.Group(); tg.position.set(5.6, 0, 2.25); world.add(tg); rbox(.4, .36, .55, .12, PORC, 0, .2, .02, tg); rbox(.36, .04, .5, .14, PORC, 0, .39, .02, tg); rbox(.18, .42, .45, .04, PORC, .2, .55, .02, tg); rbox(.04, .02, .08, .01, CHROME, .2, .78, -.1, tg); collider(5.6, 2.25, .55, .6); ao(5.6, 2.25, .5, .6); }
  rbox(.62, .85, .62, .04, M('#F4F6F8', { roughness: .25 }), 1.5, .425, 2.55); collider(1.5, 2.55, .62, .62); ao(1.5, 2.55, .62, .62); { const dr = new T.Mesh(new T.TorusGeometry(.2, .03, 10, 32), CHROME); dr.position.set(1.5, .46, 2.865); world.add(dr); const gl2 = new T.Mesh(new T.CircleGeometry(.19, 32), M('#3C4C5C', { roughness: .05, metalness: .3 })); gl2.position.set(1.5, .46, 2.862); world.add(gl2); }
  rbox(.6, .9, .03, .02, M('#5A8F86', { roughness: 1 }), 3.2, 1.38, .125); cyl(.01, .01, .7, CHROME, 3.2, 1.86, .14).rotation.z = PI / 2; rbox(.45, .65, .03, .02, M('#E3B9A6', { roughness: 1 }), 3.85, 1.43, .125);
  { const bm = plane(.9, .55, M('#7FB3A8', { roughness: 1 })); bm.rotation.x = -PI / 2; bm.position.set(4.6, .007, 1.25); }
  /* ---------- lekeler: [oda, tür, x,y,z, normal, boyut] ---------- */
  const SL = [
    ['salon', 'crayon', .905, .9, -.3, '-x', .8], ['salon', 'coffee', -2.4, .458, -1.7, 'y', .5], ['salon', 'juice', -1.75, .74, -3.535, 'z', .4], ['salon', 'smudge', -4.74, 1.08, -.35, 'x', .55], ['salon', 'drops', -4.905, 1.4, .2, 'x', .7],
    ['mutfak', 'grease', 2.9, 1.3, -3.9, 'z', .8], ['mutfak', 'grease', 2.9, .897, -3.65, 'y', .5], ['mutfak', 'smudge', 5.185, 1.1, -3.5, '-x', .5], ['mutfak', 'coffee', 3.3, .782, -1.4, 'y', .45], ['mutfak', 'lime', 4.3, .89, -3.65, 'y', .45],
    ['banyo', 'smudge', 2.0, 1.6, .115, 'z', .65], ['banyo', 'lime', 4.9, .53, .5, 'y', .8], ['banyo', 'mold', 5.9, 2.0, 1.6, '-x', .8], ['banyo', 'lime', 2.0, .865, .37, 'y', .35], ['banyo', 'mud', 5.6, .415, 2.27, 'y', .3],
  ];
  const nPer = Math.min(5, 3 + Math.floor(mult)); ROOMS.forEach(r => SL.filter(s => s[0] === r.id).slice(0, nPer).forEach(s => addStain(r, s)));
  for (let i = 0; i < J.trash; i++) addTrash(ROOMS[i % 3]);
  ROOMS.forEach(r => { r.tTot = TRASH.filter(t => t.room === r).length; });
  addHidden(J.hidden);
  goalMark = new T.Mesh(new T.RingGeometry(.16, .22, 32), new T.MeshBasicMaterial({ color: '#FFD65A', transparent: true, opacity: .9, depthWrite: false })); goalMark.rotation.x = -PI / 2; goalMark.visible = false; world.add(goalMark);
  PICK = []; world.traverse(n => { if (n.isMesh && n !== grass && n !== goalMark && n.material !== aoMat) PICK.push(n); });
  P.pos.set(-2, 0, 2.2); P.yaw = 0; P.pitch = -.38; P.speed = 0; P.goal = null;
  updHUD();
}
function dirtSum(r) { r.sx.clearRect(0, 0, 40, 40); r.sx.drawImage(r.dc, 0, 0, 40, 40); const d = r.sx.getImageData(0, 0, 40, 40).data; let s = 0, best = 0, bi = -1; for (let i = 3; i < d.length; i += 4) { s += d[i]; if (d[i] > best) { best = d[i]; bi = (i - 3) / 4; } }
  r.hot = best > 50 ? new T.Vector3(r.x0 + ((bi % 40) + .5) / 40 * (r.x1 - r.x0), .02, r.z0 + (Math.floor(bi / 40) + .5) / 40 * (r.z1 - r.z0)) : null; return s; }
function addStain(r, s) {
  const [, kind, x, y, z, n, sz] = s;
  const m = new T.Mesh(new T.PlaneGeometry(sz, sz), new T.MeshStandardMaterial({ map: ctex(stainCanvas(kind)), transparent: true, depthWrite: false, roughness: .6, polygonOffset: true, polygonOffsetFactor: -4 }));
  m.position.set(x, y, z); if (n === 'y') { m.rotation.x = -PI / 2; m.rotation.z = rnd(-.6, .6); } else if (n === 'x') m.rotation.y = PI / 2; else if (n === '-x') m.rotation.y = -PI / 2;
  m.renderOrder = 3; world.add(m);
  const nv = n === 'y' ? new T.Vector3(0, 1, 0) : n === 'x' ? new T.Vector3(1, 0, 0) : n === '-x' ? new T.Vector3(-1, 0, 0) : new T.Vector3(0, 0, 1);
  const st = { room: r, m, kind, d: 1, pos: new T.Vector3(x, y, z), n: nv }; m.userData.stain = st; STAINS.push(st); r.sTot++;
}
function crumple(r, col) { const g = new T.IcosahedronGeometry(r, 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + rnd(-.22, .18); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * .85, p.getZ(i) * k); } g.computeVertexNormals(); return new T.Mesh(g, M(col, { roughness: .95, flatShading: true })); }
function addTrash(r) {
  let x, z, tries = 0; do { x = rnd(r.x0 + .45, r.x1 - .45); z = rnd(r.z0 + .45, r.z1 - .45); tries++; } while (tries < 80 && (blocked(x, z, .3) || TRASH.some(t => Math.hypot(t.o.position.x - x, t.o.position.z - z) < .7) || Math.hypot(x + 2, z - 2.2) < .9));
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rnd(0, PI * 2); world.add(g); const k = TRASH.length % 6;
  if (k === 0) { const p = crumple(.07, '#F4F2EC'); p.position.y = .06; g.add(p); }
  else if (k === 1) { const c = cyl(.033, .033, .12, M('#C0392B', { metalness: .6, roughness: .3 }), 0, .034, 0, g); c.rotation.z = PI / 2; cyl(.034, .034, .03, M('#E8E8E8', { metalness: .8, roughness: .2 }), .045, .034, 0, g).rotation.z = PI / 2; }
  else if (k === 2) { rbox(.34, .035, .34, .006, M('#D8C3A0', { roughness: .9 }), 0, .02, 0, g); const lid = rbox(.34, .012, .34, .004, M('#E3D2B2', { roughness: .9 }), 0, .045, -.05, g); lid.rotation.x = -.15; box(.09, .002, .09, '#B83A2B', .05, .052, .02, g); }
  else if (k === 3) { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new T.Vector2(t < .7 ? .035 : .035 - (t - .7) * .08, t * .22)); } const b = new T.Mesh(new T.LatheGeometry(pts, 16), M('#9ED3E8', { transparent: true, opacity: .55, roughness: .05 })); b.rotation.z = PI / 2; b.position.set(.11, .035, 0); g.add(b); cyl(.016, .016, .02, M('#2F6FB8'), -.12, .035, 0, g).rotation.z = PI / 2; }
  else if (k === 4) { rbox(.16, .03, .22, .012, M('#E1A43A', { roughness: .25, metalness: .4 }), 0, .02, 0, g).rotation.y = .4; }
  else { const p = crumple(.06, '#E8E1D0'); p.position.y = .05; g.add(p); const p2 = crumple(.05, '#F4F2EC'); p2.position.set(.1, .045, .06); g.add(p2); }
  g.traverse(n => { if (n.isMesh) n.castShadow = true; });
  const t = { o: g, room: r, got: false, t: 0 }; g.traverse(n => { if (n.isMesh) n.userData.trash = t; }); TRASH.push(t);
}
function addHidden(h) {
  const g = new T.Group(); g.position.set(h.at[0], h.at[1], h.at[2]); world.add(g); const ic = h.i, gold = M('#D4AF37', { metalness: .9, roughness: .25 });
  if (ic === '🪪') rbox(.09, .004, .055, .002, M('#3D8BE0', { roughness: .4 }), 0, 0, 0, g);
  else if (ic === '🖼️') { rbox(.14, .01, .1, .004, M('#8B6A3E'), 0, 0, 0, g); box(.11, .002, .075, M('#D9C7A6'), 0, .006, 0, g); }
  else if (ic === '🧸') { sph(.06, M('#F2D7C6', { roughness: 1 }), 0, .06, 0, g); sph(.04, M('#F2D7C6', { roughness: 1 }), 0, .14, 0, g); [-1, 1].forEach(s => { sph(.015, M('#F2D7C6', { roughness: 1 }), s * .02, .2, 0, g).scale.y = 3; }); }
  else if (ic === '🔑') { const r = new T.Mesh(new T.TorusGeometry(.02, .006, 8, 16), gold); r.rotation.x = PI / 2; g.add(r); box(.06, .005, .012, gold, .045, 0, 0, g); }
  else { const r = new T.Mesh(new T.TorusGeometry(.012, .003, 8, 16), M('#E8E8E8', { metalness: 1, roughness: .1 })); g.add(r); sph(.008, M('#ffffff', { roughness: 0, emissive: '#bfefff', emissiveIntensity: .6 }), 0, .014, 0, g); }
  // dokunması kolay olsun diye görünmez büyük alan
  const hit = new T.Mesh(new T.SphereGeometry(.12, 8, 6), new T.MeshBasicMaterial({ visible: false })); hit.position.y = .04; g.add(hit);
  HID = { o: g, h, got: false, sp: 0 }; g.traverse(n => { if (n.isMesh) n.userData.hidden = HID; });
}
function blocked(x, z, rad) { for (const c of COL) if (x + rad > c.x0 && x - rad < c.x1 && z + rad > c.z0 && z - rad < c.z1) return true; return false; }
function roomAt(x, z) { return ROOMS.find(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) || null; }

/* ================= DOKUNMATİK KONTROL =================
   kirin üstünde parmak gezdir → ov (alet otomatik) · kısa dokun → yürü / çöp al · boş yeri sürükle → etrafa bak */
const P = { pos: new T.Vector3(), yaw: 0, pitch: -.38, speed: 0, walk: 0, stepT: 0, goal: null, stuck: 0 };
const ray = new T.Raycaster(), NDC = new T.Vector2(), REACH = 2.7, KEY = {};
let ptr = null;
function pickAt(cx, cy) {
  NDC.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(NDC, cam); ray.far = 30;
  const h = ray.intersectObjects(PICK, false)[0]; if (!h) return null; const u = h.object.userData;
  const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new T.Vector3(0, 1, 0);
  const base = { p: h.point, n, dist: h.distance };
  if (u.hidden && !u.hidden.got) return Object.assign(base, { type: 'hidden' });
  if (u.trash && !u.trash.got) return Object.assign(base, { type: 'trash', t: u.trash, need: 'cop', name: 'Çöp' });
  if (u.stain && u.stain.d > 0) { const k = KIND[u.stain.kind]; return Object.assign(base, { type: 'stain', s: u.stain, need: k[1], name: k[0], n: u.stain.n }); }
  if (u.dirtRoom) { const r = u.dirtRoom, W = r.dc.width, H = r.dc.height, px = clamp(Math.floor(h.uv.x * W), 14, W - 15), py = clamp(Math.floor((1 - h.uv.y) * H), 14, H - 15);
    const d = r.dx.getImageData(px - 14, py - 14, 28, 28).data; let dirty = false; for (let i = 3; i < d.length; i += 16) if (d[i] > 30) { dirty = true; break; }
    return Object.assign(base, { type: dirty ? 'floor' : 'ground', r, uv: h.uv, need: 'paspas', name: 'Kirli zemin', n: UP }); }
  if (n.y > .8 && h.point.y < .05) return Object.assign(base, { type: 'ground' });
  return Object.assign(base, { type: 'surface' });
}
const cleanable = t => t && (t.type === 'stain' || t.type === 'floor');
/* ---- İSTASYON KONTROLÜ: kamera hazır açılarda durur; parmakla ov, dokunarak al, okla sonraki açıya geç ---- */
const STATIONS = [
  { room: 'salon', n: 'Salon · kanepe', p: [-2.2, 1.55, .9], l: [-2.2, .35, -2.6] },
  { room: 'salon', n: 'Salon · TV ve kitaplık', p: [-1.6, 1.55, -.6], l: [-4.9, .8, .4] },
  { room: 'salon', n: 'Salon · pencere tarafı', p: [-3.6, 1.55, .2], l: [.6, .7, -.6] },
  { room: 'salon', n: 'Salon · giriş', p: [-1.4, 1.55, -2.4], l: [-2.6, .2, 2.0] },
  { room: 'mutfak', n: 'Mutfak · tezgâh', p: [3.3, 1.6, -.6], l: [3.3, .85, -3.9] },
  { room: 'mutfak', n: 'Mutfak · buzdolabı ve masa', p: [1.8, 1.55, -2.4], l: [5.4, .7, -2.2] },
  { room: 'banyo', n: 'Banyo · lavabo', p: [3.6, 1.6, 2.5], l: [1.9, .9, .1] },
  { room: 'banyo', n: 'Banyo · küvet ve tuvalet', p: [2.4, 1.6, 1.7], l: [5.9, .7, 1.4] },
];
let stIdx = 0; const camPos = new T.Vector3(), camLook = new T.Vector3(), tgtPos = new T.Vector3(), tgtLook = new T.Vector3();
function goStation(i, instant) { stIdx = (i + STATIONS.length) % STATIONS.length; const st = STATIONS[stIdx]; tgtPos.set(...st.p); tgtLook.set(...st.l); if (instant) { camPos.copy(tgtPos); camLook.copy(tgtLook); } curRoom = ROOMS.find(r => r.id === st.room) || curRoom; P.pos.set(st.p[0], 0, st.p[2]); updHUD(); updNav(); sStep(); }
function inView(v) { _p.copy(v).project(cam); return _p.z < 1 && Math.abs(_p.x) < .95 && _p.y > -.9 && _p.y < .8; }
function stationLeft() { let n = 0; STAINS.forEach(s => { if (s.d > 0 && inView(s.pos)) n++; }); TRASH.forEach(t => { if (!t.got && inView(t.o.position)) n++; }); const r = curRoom; if (r && !r.done && r.hot && r.floorP < .93 && inView(r.hot)) n++; return n; }
function updNav() { $('navT').textContent = STATIONS[stIdx].n; $('navD').innerHTML = STATIONS.map((s, i) => `<i class="${i === stIdx ? 'on' : ''}${ROOMS.find(r => r.id === s.room)?.done ? ' ok' : ''}"></i>`).join(''); }
$('prevB').onclick = e => { e.stopPropagation(); if (state === 'play') goStation(stIdx - 1); };
$('nextB').onclick = e => { e.stopPropagation(); if (state === 'play') goStation(stIdx + 1); };
cv.addEventListener('pointerdown', e => {
  if (state !== 'play' || ptr) return; ac();
  ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t0: performance.now(), moved: 0, mode: 'clean', hit: null };
  const t = pickAt(e.clientX, e.clientY); if (cleanable(t)) ptr.hit = t; fingerUI(e.clientX, e.clientY, !!ptr.hit);
});
addEventListener('pointermove', e => {
  if (!ptr || e.pointerId !== ptr.id) return; const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y, md = Math.hypot(dx, dy); ptr.x = e.clientX; ptr.y = e.clientY; ptr.moved += md;
  const t = pickAt(e.clientX, e.clientY); if (cleanable(t)) { ptr.hit = t; cleanAt(t, md, 0); } else { ptr.hit = null; if (t && t.type === 'trash' && md > 2) pickTrash(t.t); }
  fingerUI(e.clientX, e.clientY, !!ptr.hit);
});
const pEnd = e => { if (!ptr || e.pointerId !== ptr.id) return; const tap = ptr.moved < 14 && performance.now() - ptr.t0 < 400; const x = ptr.x, y = ptr.y; ptr = null; $('finger').style.display = 'none'; if (tap) onTap(x, y); };
addEventListener('pointerup', pEnd); addEventListener('pointercancel', pEnd);
addEventListener('keydown', e => { if (state !== 'play') return; if (e.code === 'ArrowRight' || e.code === 'KeyD') goStation(stIdx + 1); if (e.code === 'ArrowLeft' || e.code === 'KeyA') goStation(stIdx - 1); });
function fingerUI(x, y, clean) { const f = $('finger'); f.style.display = 'block'; f.style.left = x + 'px'; f.style.top = y + 'px'; f.className = clean ? 'clean' : ''; }
function onTap(x, y) {
  const t = pickAt(x, y); if (!t) return;
  if (t.type === 'hidden') { foundHidden(); return; }
  if (t.type === 'trash') { pickTrash(t.t); return; }
  if (cleanable(t)) { hint('Parmağını kirin <b>üstünde gezdir</b> 👆', 1.8); return; }
}
function setTool(id) { if (WT0.cur !== id) { $('toolImg').src = TOOLS[id].img; const b = $('toolB'); b.classList.add('pulse'); setTimeout(() => b.classList.remove('pulse'), 200); } WT0.cur = id; }
let sndT = 0;
function cleanAt(t, md, dt) {
  setTool(t.need); showTool(t.need, t);
  const k = clamp(md / 26, 0, 1.2) + (dt || 0) * 1.2; if (k <= 0) return;
  if (t.type === 'floor') {
    const r = t.r, px = t.uv.x * r.dc.width, py = (1 - t.uv.y) * r.dc.height, rad = .36 * PPM, x = r.dx, a = Math.min(1, k);
    x.save(); x.globalCompositeOperation = 'destination-out'; const g = x.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, `rgba(0,0,0,${.55 * a})`); g.addColorStop(.6, `rgba(0,0,0,${.3 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, PI * 2); x.fill(); x.restore(); r.dtex.needsUpdate = true;
    if (sndT <= 0) { noise(.05, 2200, 1, .28); sndT = .26; } if (Math.random() < .35) spawn(bubbleTex, t.p.clone().setY(.05), 1, { size: .08, spread: .15, up: .3, life: .7 });
  } else {
    const s = t.s; s.d -= k * (t.need === 'sprey' ? .045 : .05); s.m.material.opacity = Math.max(0, s.d); s.m.scale.setScalar(.88 + .12 * Math.max(0, s.d));
    if (sndT <= 0) { if (t.need === 'sprey') { noise(.08, 6000, .5, .3); const sp = WT0.g.sprey.position; spawn(mistTex, sp.clone(), 4, { size: .1, spread: .03, vel: t.p.clone().sub(sp).normalize().multiplyScalar(2), life: .4, grow: 3 }); } else noise(.06, 2000, 1.2, .18); sndT = t.need === 'sprey' ? .35 : .15; }
    if (Math.random() < .4) spawn(t.need === 'sprey' ? mistTex : bubbleTex, t.p, 1, { size: t.need === 'sprey' ? .16 : .09, spread: .1, up: .25, life: .8 });
    if (s.d <= 0) { s.m.visible = false; s.room.sDone++; spawn(starTex, s.pos, 14, { size: .14, spread: .25, up: 1, life: 1 }); sClean(); addCoins(10); pop(Math.random() < .5 ? 'img/ttl_harika.png' : 'img/ttl_piril.png'); updHUD(); if (ptr) ptr.hit = null; }
  }
}
function pickTrash(t) { t.got = true; t.room.tDone++; G.trashGot++; sPick(); addCoins(5); setTool('cop'); spawn(starTex, t.o.position.clone().setY(.2), 6, { size: .09 }); G.combo++; G.comboT = 3; if (G.combo >= 3) { pop('img/ttl_kombo.png'); addCoins(10); G.combo = 0; } updHUD(); }
function foundHidden() { if (!HID || HID.got) return; HID.got = true; G.found = true; sFound(); addCoins(50); spawn(starTex, HID.o.position.clone().add(new T.Vector3(0, .1, 0)), 18, { size: .14, up: 1.2 }); HID.o.visible = false;
  $('fIcon').textContent = HID.h.i; $('fTitle').textContent = HID.h.n + ' bulundu!'; $('fText').textContent = HID.h.x; state = 'found'; $('found').style.display = 'flex'; updHUD(); }
$('fOk').onclick = () => { $('found').style.display = 'none'; state = 'play'; last = performance.now(); hint('+50 bahşiş · Müşteri buna çok sevinecek!', 2.5); };

/* ================= HUD ================= */
let curRoom = null, hintT = 0, popT = 0;
function hint(t, d) { const h = $('hint'); h.innerHTML = t; h.style.opacity = 1; hintT = d || 2.6; }
function pop(src) { const p = $('pop'); p.src = src; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); popT = 1.3; }
function roomPct(r) { const s = r.sTot ? r.sDone / r.sTot : 1, t = r.tTot ? r.tDone / r.tTot : 1; return Math.round((Math.min(1, r.floorP / .93) * .5 + s * .3 + t * .2) * 100); }
function updHUD() {
  const r = curRoom || ROOMS[0]; if (!r) return; const p = roomPct(r);
  $('room').textContent = r.name + (r.done ? ' ✓' : ''); $('pct').textContent = '%' + p; $('bar').style.width = p + '%'; $('cv2').textContent = S.coins;
  const fp = Math.min(100, Math.round(r.floorP / .93 * 100));
  $('tasks').innerHTML = `<div class="glass ${fp >= 100 ? 'ok' : ''}"><img src="img/t_paspas.png" alt="">Zemin %${fp}</div><div class="glass ${r.sDone >= r.sTot ? 'ok' : ''}"><img src="img/t_sunger.png" alt="">Lekeler ${r.sDone}/${r.sTot}</div><div class="glass ${r.tDone >= r.tTot ? 'ok' : ''}"><img src="img/t_cop.png" alt="">Çöpler ${r.tDone}/${r.tTot}</div>` + (G ? `<div class="glass ${G.found ? 'ok' : ''}">🔎 ${G.J.hidden.n}</div>` : '');
}
function addCoins(n) { S.coins += n; if (G) G.earned += n; save(); $('cv2').textContent = S.coins; }
let guideT = 0, guideP = null, guideN = '';
function updateGuide() {
  const p = P.pos; let best = null, bd = 1e9, nm = ''; const consider = (q, n) => { const d = Math.hypot(q.x - p.x, q.z - p.z) + (inView(q) ? 0 : 50); if (d < bd) { bd = d; best = q; nm = n; } };
  STAINS.forEach(s => { if (s.d > 0) consider(s.pos, KIND[s.kind][0]); }); TRASH.forEach(t => { if (!t.got) consider(t.o.position.clone().setY(.1), 'Çöp'); }); ROOMS.forEach(r => { if (!r.done && r.hot && r.floorP < .93) consider(r.hot, 'Kirli zemin'); });
  guideP = best; guideN = nm;
}
const _p = new T.Vector3();
function drawGuide() {
  const ring = $('ring'), gd = $('guide'); if (!guideP || ptr || !inView(guideP)) { ring.style.display = gd.style.display = 'none'; return; }
  _p.copy(guideP).project(cam); const W = innerWidth, H = innerHeight; const behind = _p.z > 1; let sx = (_p.x + 1) / 2 * W, sy = (1 - _p.y) / 2 * H; if (behind) { sx = W - sx; sy = H - sy; }
  const on = !behind && sx > 30 && sx < W - 30 && sy > 110 && sy < H - 60;
  if (on) { ring.style.display = 'block'; gd.style.display = 'none'; ring.style.left = sx + 'px'; ring.style.top = sy + 'px'; $('ringT').textContent = guideN; }
  else { ring.style.display = 'none'; gd.style.display = 'block'; const cx = W / 2, cy = H / 2; const ang = Math.atan2(sy - cy, sx - cx); const mx = W / 2 - 34, my = H / 2 - 90; const t = Math.min(mx / (Math.abs(Math.cos(ang)) || 1e-6), my / (Math.abs(Math.sin(ang)) || 1e-6)); gd.style.left = cx + Math.cos(ang) * t + 'px'; gd.style.top = cy + Math.sin(ang) * t + 'px'; gd.style.transform = `rotate(${ang + PI / 2}rad)`; }
}

/* ================= DÖNGÜ ================= */
let state = 'menu', last = performance.now(), sampleT = 0, navT = 0;
function move(dt) {
  camPos.lerp(tgtPos, Math.min(1, dt * 4)); camLook.lerp(tgtLook, Math.min(1, dt * 4)); cam.position.copy(camPos); cam.lookAt(camLook);
}
function sampleRooms() {
  for (const r of ROOMS) { if (r.done) continue; r.floorP = clamp(1 - dirtSum(r) / r.a0, 0, 1);
    if (roomPct(r) >= 100) { r.done = true; r.dirtMesh.visible = false; r.floorMesh.material.roughness = .12; r.floorMesh.material.needsUpdate = true; sRoom(); pop('img/ttl_odatamam.png'); addCoins(25);
      for (let i = 0; i < 26; i++) spawn(starTex, new T.Vector3(rnd(r.x0 + .3, r.x1 - .3), rnd(.1, 2), rnd(r.z0 + .3, r.z1 - .3)), 1, { size: .18, spread: .1, up: .5, life: 1.4 });
      const next = ROOMS.find(q => !q.done); if (next) { hint(`${r.name} pırıl pırıl! Sıradaki: <b>${next.name}</b>`, 3); const ni = STATIONS.findIndex(s => s.room === next.id); setTimeout(() => { if (state === 'play') goStation(ni); }, 1200); } updNav(); } }
  updHUD(); if (!G.done && ROOMS.every(r => r.done)) { G.done = true; setTimeout(showResult, 1400); }
}
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (document.body.dataset.s !== state) document.body.dataset.s = state;
  if (state === 'play' && G) {
    G.t += dt; move(dt); sndT -= dt;
    if (ptr && ptr.hit) { const t = pickAt(ptr.x, ptr.y); if (cleanable(t)) { ptr.hit = t; cleanAt(t, 0, dt); } }
    navT -= dt; if (navT <= 0) { navT = .4; const left = stationLeft(); $('navL').textContent = left ? `Bu açıda ${left} iş kaldı` : 'Bu açı temiz ✓'; $('nextB').classList.toggle('go', !left); }
    tickTool(dt);
    for (const t of TRASH) if (t.got && t.t < 1) { t.t += dt * 4; t.o.position.lerp(_p.set(cam.position.x, 1.0, cam.position.z), Math.min(1, dt * 10)); t.o.scale.setScalar(Math.max(.01, 1 - t.t)); if (t.t >= 1) t.o.visible = false; }
    if (G.comboT > 0) { G.comboT -= dt; if (G.comboT <= 0) G.combo = 0; }
    if (HID && !HID.got) { HID.sp -= dt; if (HID.sp <= 0) { HID.sp = 1.6; spawn(starTex, HID.o.position.clone().add(new T.Vector3(0, .08, 0)), 1, { size: .07, spread: .03, up: .15, life: .9 }); } }
    sampleT -= dt; if (sampleT <= 0) { sampleT = .35; sampleRooms(); }
    guideT -= dt; if (guideT <= 0) { guideT = .3; updateGuide(); } drawGuide();
    if (hintT > 0) { hintT -= dt; if (hintT <= 0) $('hint').style.opacity = 0; }
    if (popT > 0) { popT -= dt; if (popT <= 0) $('pop').classList.remove('on'); }
    sun.target.position.set(P.pos.x, 0, P.pos.z); sun.position.set(P.pos.x - 3, 20, P.pos.z + 4); goalMark.visible = false;
  } else if ((state === 'menu' || state === 'story' || state === 'job') && G) { const t = now / 6000; cam.rotation.set(0, 0, 0); cam.position.set(.5 + Math.sin(t) * 9, 8.5, -.5 + Math.cos(t) * 9); cam.lookAt(.5, 0, -.5); $('ring').style.display = $('guide').style.display = 'none'; }
  if (G) { tickParts(dt); const inside = state === 'play' || state === 'found' || state === 'pause' || state === 'res'; CEIL.forEach(c => c.visible = inside); }
  R.render(scene, cam);
}

/* ================= EKRANLAR / AKIŞ ================= */
let storyQ = [], storyDone = null, storyN = 0;
function showStory(cards, done) { storyQ = cards.slice(); storyN = cards.length; storyDone = done; state = 'story'; $('story').style.display = 'flex'; nextStory(); }
function nextStory() { const c = storyQ.shift(); if (!c) { $('story').style.display = 'none'; const d = storyDone; storyDone = null; d && d(); return; } $('sKick').textContent = c.k; $('sTitle').textContent = c.t; $('sText').innerHTML = c.x; const i = storyN - storyQ.length - 1; $('sDots').innerHTML = storyN > 1 ? Array.from({ length: storyN }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('') : ''; $('sNext').textContent = storyQ.length ? 'Devam' : 'Tamam'; }
$('sNext').onclick = nextStory;
function custAv(el, J, idx) { el.textContent = J.ini; el.style.backgroundColor = J.col; el.style.backgroundImage = ''; if (IMG['cust' + idx]) { el.style.backgroundImage = `url(img/cust${idx}.jpg)`; el.textContent = ''; } }
function showJob() {
  const idx = S.lvl % JOBS.length, J = JOBS[idx]; state = 'job'; if (!G || G.li !== S.lvl) buildLevel(S.lvl);
  $('jNo').textContent = `İş #${S.lvl + 1}`; custAv($('jAv'), J, idx);
  $('jName').textContent = J.cust; $('jWho').textContent = J.who; $('jMsg').textContent = J.msg; $('jPlace').textContent = J.place; $('jPay').textContent = J.pay + ' ₺'; $('jPar').textContent = Math.floor(J.par / 60) + ' dk'; $('jGoal').textContent = J.goal; $('job').style.display = 'flex';
}
$('jGo').onclick = () => { $('job').style.display = 'none'; startLevel(); };
function showResult() {
  state = 'res'; ptr = null; const J = G.J, tm = Math.round(G.t); let st = tm <= J.par ? 3 : tm <= J.par * 1.5 ? 2 : 1; if (!G.found) st = Math.max(1, st - 1);
  const tip = st * 40 + (G.found ? 50 : 0); addCoins(J.pay + tip); S.rep += st; save();
  $('stars').innerHTML = [0, 1, 2].map(i => `<span class="${i < st ? '' : 'off'}">★</span>`).join('');
  custAv($('rAv'), J, G.li % JOBS.length); $('rName').textContent = J.cust; $('rQuote').textContent = '“' + J.q[st - 1] + '”';
  $('rTime').textContent = Math.floor(tm / 60) + ':' + String(tm % 60).padStart(2, '0'); $('rCoin').textContent = (J.pay + tip) + ' ₺'; $('rRep').textContent = '★ ' + S.rep;
  G.tip = tip; $('res').style.display = 'flex'; $('rAd').disabled = false; $('rAd').textContent = '▶ Reklam izle · bahşişi 2 kat yap';
}
$('rAd').onclick = () => { addCoins(G.tip); $('rAd').disabled = true; $('rAd').textContent = '✓ Bahşiş ikiye katlandı'; };
$('rNext').onclick = () => { $('res').style.display = 'none'; S.lvl++; save(); if (S.lvl % JOBS.length === 0) showStory([ENDING], showJob); else showJob(); };
$('go').onclick = () => { ac(); $('start').style.display = 'none'; if (!S.intro) { S.intro = 1; save(); showStory(INTRO, showJob); } else showJob(); };
$('btnPause').onclick = () => { if (state !== 'play') return; state = 'pause'; $('pause').style.display = 'flex'; };
$('pGo').onclick = () => { $('pause').style.display = 'none'; state = 'play'; last = performance.now(); };
$('pRe').onclick = () => { $('pause').style.display = 'none'; startLevel(); };
$('pHelp').onclick = () => { $('pause').style.display = 'none'; showStory([INTRO[3]], () => { state = 'play'; last = performance.now(); }); };
$('pSnd').onclick = () => { S.snd = S.snd ? 0 : 1; save(); $('pSnd').textContent = S.snd ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı'; };
$('pSnd').textContent = S.snd ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
function startLevel() {
  const f = $('fade'); f.style.opacity = 1; $('pop').classList.remove('on'); popT = 0;
  setTimeout(() => { buildLevel(S.lvl); curRoom = ROOMS[0]; goStation(0, true); state = 'play'; last = performance.now(); updHUD(); f.style.opacity = 0; hint(G.J.tip, 4.5); setTimeout(() => { if (state === 'play') hint('Kirin üstünü <b>parmağınla ov</b> · Çöpe <b>dokun</b> · Bu açı bitince <b>▶</b> ile sonrakine geç', 5); }, 4800); }, 450);
}
$('lvlTxt').textContent = `İş #${S.lvl + 1} · ${JOBS[S.lvl % JOBS.length].cust} · ★ ${S.rep}`;

/* ================= YÜKLEME ================= */
Promise.all([
  ...['parquet', 'tile', 'bath', 'wall', 'wtile', 'fabric', 'wood', 'marble', 'rug'].map(k => loadImg(k, `img/tex_${k}.jpg`)),
  loadImg('art0', 'img/art0.jpg'), loadImg('art1', 'img/art1.jpg'), loadImg('art2', 'img/art2.jpg'),
  ...['smudge', 'lime', 'crayon', 'drops'].map(k => loadImg('st_' + k, `img/st_${k}.png`)), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => loadImg('fs_' + k, `img/fs_${k}.png`)),
  ...[0, 1, 2, 3, 4].map(k => loadImg('cust' + k, `img/cust${k}.jpg`)),
]).then(() => { buildWorldTools(); buildLevel(S.lvl); requestAnimationFrame(loop); window.__ready = true; });
