import * as pdfjs from './lib/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = './lib/pdf.worker.min.mjs';
const { PDFDocument, degrees, rgb, StandardFonts } = window.PDFLib;
const CAP = window.Capacitor && window.Capacitor.Plugins || {};
const app = document.getElementById('app');
const DS = window.Capacitor && window.Capacitor.registerPlugin ? window.Capacitor.registerPlugin('DocScanner') : null;
let DS_OK = false; if (DS && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) DS.isAvailable().then(r => { DS_OK = !!(r && r.available); }).catch(() => {});

/* ---------- tema: haftanın 7 rengi ---------- */
const DAYS = [
 ['Pazar','Siyah ve altın','#111111'],['Pazartesi','Bentley yeşili','#004225'],['Salı','Gece mavisi','#0E2A47'],
 ['Çarşamba','Bordo','#5C1A1B'],['Perşembe','Antrasit','#2B2D30'],['Cuma','Petrol','#0B4F55'],['Cumartesi','Mürdüm','#3B1E3F']];
const S = (() => { try { return JSON.parse(localStorage.getItem('pdfu')) || {}; } catch (e) { return {}; } })();
if (S.auto === undefined) S.auto = true;
function save() { try { localStorage.setItem('pdfu', JSON.stringify(S)); } catch (e) {} }
function theme() { const d = S.auto ? new Date().getDay() : (S.fix ?? 1); document.documentElement.style.setProperty('--c', DAYS[d][2]);
 try { CAP.StatusBar && CAP.StatusBar.setStyle({ style: 'DARK' }); } catch (e) {} return d; }

/* ---------- yardımcılar ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); }
function busy(t) { $('#busyT').textContent = t || 'Hazırlanıyor…'; $('#busy').classList.toggle('on', !!t); }
function hap() { try { CAP.Haptics && CAP.Haptics.impact({ style: 'LIGHT' }); } catch (e) {} }
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const I = {
 scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
 edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
 tpl: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
 img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 merge: '<path d="M8 4v6a4 4 0 0 0 4 4h0a4 4 0 0 1 4 4v2M16 4v6a4 4 0 0 1-4 4"/>',
 cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8L20 18M8.5 16L20 6"/>',
 zip: '<path d="M6 3h9l4 4v14H6z"/><path d="M10 7h2M10 10h2M10 13h2M10 16h2"/>',
 size: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8l-2 2 2 2M15 12l2 2-2 2"/>',
 jpg: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15l3-3 3 3 2-2 3 3"/>',
 sign: '<path d="M3 17c3 0 4-8 6-8s0 8 3 8 3-4 5-4 2 2 4 2M3 21h18"/>',
 num: '<path d="M7 4v16M17 4v16M4 9h16M4 15h16"/>',
 water: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
 rot: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
 home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 files: '<path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>',
 gear: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
 back: '<path d="M15 5l-7 7 7 7"/>', chev: '<path d="M9 5l7 7-7 7"/>', text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
 check: '<path d="M5 12l5 5 9-10"/>', eraser: '<path d="M4 20h16M7 16l-3-3 9-9 7 7-6 6H8z"/>', date: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', share: '<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
 hl: '<path d="M4 20h7M14 4l6 6-9 9H5v-6z"/>'
};
const ic = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* ---------- dosya seçimi ---------- */
function pick(accept, multiple, capture) {
 return new Promise(res => {
  const old = $('#fileIn'); const inp = old.cloneNode(); old.replaceWith(inp);
  inp.accept = accept; inp.multiple = !!multiple; if (capture) inp.setAttribute('capture', 'environment'); else inp.removeAttribute('capture');
  inp.onchange = () => res([...inp.files]); inp.click();
 });
}
const readBuf = f => f.arrayBuffer();

/* ---------- son dosyalar (IndexedDB) ---------- */
let dbp = null;
function db() { return dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('pdfu', 1); r.onupgradeneeded = () => r.result.createObjectStore('f', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
async function dbAll() { try { const d = await db(); return await new Promise(r => { const q = d.transaction('f').objectStore('f').getAll(); q.onsuccess = () => r(q.result.sort((a, b) => b.t - a.t)); q.onerror = () => r([]); }); } catch (e) { return []; } }
async function dbPut(o) { try { const d = await db(); d.transaction('f', 'readwrite').objectStore('f').put(o); } catch (e) {} }
async function dbDel(id) { try { const d = await db(); d.transaction('f', 'readwrite').objectStore('f').delete(id); } catch (e) {} }

/* ---------- çıktı: kaydet, paylaş, önizle ---------- */
function b64(bytes) { let s = ''; const c = 0x8000; for (let i = 0; i < bytes.length; i += c) s += String.fromCharCode.apply(null, bytes.subarray(i, i + c)); return btoa(s); }
async function shareBytes(bytes, name, mime) {
 if (CAP.Filesystem && CAP.Share) {
  const w = await CAP.Filesystem.writeFile({ path: name, data: b64(bytes), directory: 'CACHE' });
  await CAP.Share.share({ title: name, url: w.uri, dialogTitle: name }).catch(() => {});
 } else {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: mime || 'application/pdf' })); a.download = name; a.click();
 }
}
async function done(bytes, name, extra) {
 bytes = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
 const id = Date.now() + '' + Math.random().toString(36).slice(2, 6);
 await dbPut({ id, name, t: Date.now(), size: bytes.length, data: bytes });
 busy();
 sheet(`<div style="text-align:center"><div style="width:64px;height:64px;border-radius:50%;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 10px">${ic('check')}</div>
 <h3 style="margin:0 0 4px">PDF hazır</h3><p class="muted" style="margin:0 0 16px">${esc(name)} · ${kb(bytes.length)}${extra ? '<br>' + extra : ''}</p></div>
 <div style="display:grid;gap:10px"><button class="btn" data-a="sh">${'Paylaş veya kaydet'}</button><button class="btn ln" data-a="pv">Önizle</button><button class="btn ln" data-a="x">Kapat</button></div>`,
 async a => { if (a === 'sh') await shareBytes(bytes, name); if (a === 'pv') preview(bytes, name); return a === 'x'; });
 showInter();
}
function stamp() { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`; }

/* ---------- alt sayfa ---------- */
function sheet(html, on) {
 const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<div class="sheet">${html}</div>`;
 o.addEventListener('click', async e => { if (e.target === o) { o.remove(); return; } const b = e.target.closest('[data-a]'); if (!b) return; hap(); const close = on ? await on(b.dataset.a, o, b) : true; if (close) o.remove(); });
 document.body.appendChild(o); return o;
}

/* ---------- pdf.js render ---------- */
async function loadPdf(bytes) { return pdfjs.getDocument({ data: bytes.slice ? bytes.slice(0) : bytes }).promise; }
async function renderPage(doc, n, width) { const p = await doc.getPage(n); const v = p.getViewport({ scale: 1 }); const sc = width / v.width; const vp = p.getViewport({ scale: sc });
 const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
 await p.render({ canvasContext: x, viewport: vp }).promise; return c; }
const toBlob = (c, t, q) => new Promise(r => c.toBlob(b => r(b), t, q));
async function canvasBytes(c, t, q) { return new Uint8Array(await (await toBlob(c, t || 'image/jpeg', q || .85)).arrayBuffer()); }

/* ---------- reklam (AdMob) ---------- */
const AD = { banner: 'ca-app-pub-9944945984155251/3603846159', inter: 'ca-app-pub-9944945984155251/4852726523' };
const AM = CAP.AdMob; let adOK = false, interReady = false, uses = 0;
async function adInit() { if (!AM) return; try { const st = AM.trackingAuthorizationStatus && await AM.trackingAuthorizationStatus(); if (st && st.status === 'notDetermined' && AM.requestTrackingAuthorization) await AM.requestTrackingAuthorization(); await AM.initialize({ maxAdContentRating: 'General' }); adOK = true; prep(); banner(true); } catch (e) {} }
function prep() { if (adOK) AM.prepareInterstitial({ adId: AD.inter }).then(() => interReady = true).catch(() => {}); }
function showInter() { uses++; if (!adOK || !interReady || uses % 2) return; interReady = false; setTimeout(() => AM.showInterstitial().catch(() => {}).then(() => setTimeout(prep, 1000)), 700); }
let bOn = false; function banner(on) { if (!adOK) return; if (on && !bOn) { bOn = true; AM.showBanner({ adId: AD.banner, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: innerWidth >= 700 ? 0 : 76 }).catch(() => bOn = false); } else if (!on && bOn) { bOn = false; AM.hideBanner().catch(() => {}); } }

/* ---------- yönlendirme ---------- */
let cur = 'home', P = {};
function go(r, p) { cur = r; P = p || {}; render(); scrollTo(0, 0); }
function tabs(on) { return `<nav class="tabs">${[['home', 'Araçlar', 'home'], ['tpls', 'Şablonlar', 'tpl'], ['files', 'Dosyalarım', 'files'], ['set', 'Ayarlar', 'gear']].map(t => `<button data-go="${t[0]}" class="${on === t[0] ? 'on' : ''}">${ic(t[2])}<span>${t[1]}</span></button>`).join('')}</nav>`; }
function nav(t, back) { return `<div class="nav"><button class="bk" data-go="${back || 'home'}" aria-label="Geri">${ic('back')}</button><h2>${esc(t)}</h2><span class="sp"></span></div>`; }
const greet = () => { const h = new Date().getHours(); return h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar'; };

const V = {};
V.home = () => `<div class="hd"><small>${greet()}</small><h1>PDF Ustası</h1><div class="gl"></div></div><div class="wrap fade">
 <div class="home3">
 <button class="big" data-go="scan"><div class="i">${ic('scan')}</div><div><b>Belge tara</b><span>Kamerayla çek, PDF yap</span></div></button>
 <button class="big" data-go="edit"><div class="i">${ic('edit')}</div><div><b>PDF düzenle</b><span>Yazı, imza, işaret</span></div></button>
 <button class="big" data-go="tpls"><div class="i">${ic('tpl')}</div><div><b>Şablondan oluştur</b><span>Dilekçe, CV, fatura</span></div></button></div>
 <div class="lab">Oluştur</div><div class="list">${li('img2pdf', 'img', 'Resimden PDF', 'Fotoğrafları tek PDF yap')}</div>
 <div class="lab">Sayfa işlemleri</div><div class="list">${li('merge', 'merge', 'PDF birleştir', 'Birden fazla PDF\'i tek dosya yap')}${li('pages', 'cut', 'Sayfa düzenle ve böl', 'Sırala, döndür, sil, sayfa çıkar')}${li('sign', 'sign', 'İmza at', 'Parmağınla imzala, PDF\'e yerleştir')}</div>
 <div class="lab">Boyut ve format</div><div class="list">${li('compress', 'zip', 'Sıkıştır', 'Dosya boyutunu küçült')}${li('resize', 'size', 'Sayfa boyutu', 'A4, A5, Letter')}${li('tojpg', 'jpg', 'PDF\'ten resme', 'Her sayfayı JPG yap')}${li('number', 'num', 'Sayfa numarası', 'Alt kısma numara ekle')}${li('water', 'water', 'Filigran', 'Sayfalara yazı ekle')}</div>
 <p class="muted" style="text-align:center;margin:22px 0 6px">Dosyaların telefonundan çıkmaz. Tüm işlemler cihazında yapılır.</p></div>${tabs('home')}`;
function li(go, i, t, s) { return `<button class="li" data-go="${go}">${ic(i)}<span class="t">${t}<small>${s}</small></span>${ic('chev', 'chev')}</button>`; }


/* ---------- otomatik kenar bulma + perspektif düzeltme ---------- */
function loadImg(file) { return new Promise((res, rej) => { const u = URL.createObjectURL(file); const im = new Image(); im.onload = () => { res(im); setTimeout(() => URL.revokeObjectURL(u), 1000); }; im.onerror = rej; im.src = u; }); }
async function loadBitmap(file, max) { const im = await loadImg(file); max = max || 2600; const w = im.naturalWidth, h = im.naturalHeight, s = Math.min(1, max / Math.max(w, h));
 const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c; }
function regionQuad(mask, W, H) {
 const lab = new Int32Array(W * H).fill(-1); let bestN = 0, bestId = -1, id = 0; const st = [];
 for (let i = 0; i < W * H; i++) { if (lab[i] !== -1 || !mask[i]) continue; let n = 0; st.push(i); lab[i] = id; while (st.length) { const k = st.pop(); n++; const px = k % W, py = (k / W) | 0;
   for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = px + dx, ny = py + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const j = ny * W + nx; if (lab[j] === -1 && mask[j]) { lab[j] = id; st.push(j); } } }
  if (n > bestN) { bestN = n; bestId = id; } id++; }
 if (bestN < W * H * .1) return null;
 let tl, tr, br, bl, a = Infinity, b2 = -Infinity, c2 = -Infinity, e = Infinity;
 for (let i = 0; i < W * H; i++) { if (lab[i] !== bestId) continue; const px = i % W, py = (i / W) | 0, s1 = px + py, s2 = px - py;
  if (s1 < a) { a = s1; tl = [px, py]; } if (s1 > b2) { b2 = s1; br = [px, py]; } if (s2 > c2) { c2 = s2; tr = [px, py]; } if (s2 < e) { e = s2; bl = [px, py]; } }
 const q = [tl, tr, br, bl].map(([px, py]) => [px / (W - 1), py / (H - 1)]);
 const area = Math.abs((q[0][0] * q[1][1] - q[1][0] * q[0][1]) + (q[1][0] * q[2][1] - q[2][0] * q[1][1]) + (q[2][0] * q[3][1] - q[3][0] * q[2][1]) + (q[3][0] * q[0][1] - q[0][0] * q[3][1])) / 2;
 return { q, area, fill: bestN / (W * H) };
}
function otsu(vals) { const hist = new Array(256).fill(0); vals.forEach(v => hist[Math.min(255, v | 0)]++); const N = vals.length; let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i]; let sB = 0, wB = 0, best = 0, th = 128;
 for (let i = 0; i < 256; i++) { wB += hist[i]; if (!wB) continue; const wF = N - wB; if (!wF) break; sB += i * hist[i]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) ** 2; if (v > best) { best = v; th = i; } } return th; }
function detectQuad(src) {
 const W = 320, H = Math.round(src.height * W / src.width); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.filter = 'blur(2px)'; x.drawImage(src, 0, 0, W, H);
 const d = x.getImageData(0, 0, W, H).data; const N = W * H; const g = new Float32Array(N); for (let i = 0; i < N; i++) g[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
 // 1) arka plan renginden farklılık (kenar şeridinden örnek)
 const bw = Math.max(3, W * .03 | 0), samp = []; for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) if (xx < bw || yy < bw || xx >= W - bw || yy >= H - bw) { const k = (yy * W + xx) * 4; samp.push([d[k], d[k + 1], d[k + 2]]); }
 const med = [0, 1, 2].map(ch => { const v = samp.map(s => s[ch]).sort((p, q) => p - q); return v[v.length >> 1]; });
 const dist = new Float32Array(N); for (let i = 0; i < N; i++) dist[i] = Math.min(255, Math.hypot(d[i * 4] - med[0], d[i * 4 + 1] - med[1], d[i * 4 + 2] - med[2]) * 1.6);
 const cands = []; const thD = otsu(dist); if (thD > 12) { const m = new Uint8Array(N); for (let i = 0; i < N; i++) m[i] = dist[i] > thD ? 1 : 0; const r = regionQuad(m, W, H); if (r) cands.push(r); }
 // 2) parlaklık eşiği
 const thB = otsu(g); { const m = new Uint8Array(N); for (let i = 0; i < N; i++) m[i] = g[i] > thB ? 1 : 0; const r = regionQuad(m, W, H); if (r) cands.push(r); }
 const ok = cands.filter(r => r.area > .12 && r.area < .97 && r.fill / r.area > .3).sort((p, q) => q.area - p.area);
 if (ok.length) return ok[0].q;
 if (cands.some(r => r.area >= .97)) return [[0, 0], [1, 0], [1, 1], [0, 1]];
 return null;
}
function rot90(c) { const o = document.createElement('canvas'); o.width = c.height; o.height = c.width; const x = o.getContext('2d'); x.translate(o.width, 0); x.rotate(Math.PI / 2); x.drawImage(c, 0, 0); return o; }
function solveH(src, dst) { // dst->src homografi (8 bilinmeyen)
 const A = [], B = []; for (let i = 0; i < 4; i++) { const [x, y] = dst[i], [u, v] = src[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v); }
 for (let i = 0; i < 8; i++) { let m = i; for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r; [A[i], A[m]] = [A[m], A[i]]; [B[i], B[m]] = [B[m], B[i]];
  for (let r = 0; r < 8; r++) { if (r === i) continue; const f = A[r][i] / A[i][i]; for (let k = i; k < 8; k++) A[r][k] -= f * A[i][k]; B[r] -= f * B[i]; } }
 return B.map((b, i) => b / A[i][i]).concat(1);
}
function warp(src, q) {
 const P = q.map(([x, y]) => [x * src.width, y * src.height]); const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
 let w = Math.max(dist(P[0], P[1]), dist(P[3], P[2])), h = Math.max(dist(P[0], P[3]), dist(P[1], P[2])); const s = Math.min(1, 2200 / Math.max(w, h)); w = Math.round(w * s); h = Math.round(h * s);
 const Hm = solveH(P, [[0, 0], [w, 0], [w, h], [0, h]]); const si = src.getContext('2d').getImageData(0, 0, src.width, src.height).data, SW = src.width, SH = src.height;
 const o = document.createElement('canvas'); o.width = w; o.height = h; const ox = o.getContext('2d'); const od = ox.createImageData(w, h); const D = od.data;
 for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const z = Hm[6] * x + Hm[7] * y + 1; const u = (Hm[0] * x + Hm[1] * y + Hm[2]) / z, v = (Hm[3] * x + Hm[4] * y + Hm[5]) / z;
  const ui = u | 0, vi = v | 0; const k = (y * w + x) * 4; if (ui < 0 || vi < 0 || ui >= SW - 1 || vi >= SH - 1) { D[k] = D[k + 1] = D[k + 2] = 255; D[k + 3] = 255; continue; }
  const fx = u - ui, fy = v - vi, a0 = (vi * SW + ui) * 4, a1 = a0 + 4, a2 = a0 + SW * 4, a3 = a2 + 4;
  for (let ch = 0; ch < 3; ch++) D[k + ch] = (si[a0 + ch] * (1 - fx) + si[a1 + ch] * fx) * (1 - fy) + (si[a2 + ch] * (1 - fx) + si[a3 + ch] * fx) * fy; D[k + 3] = 255; }
 ox.putImageData(od, 0, 0); return o;
}
function cropEditor(src) {
 return new Promise(res => {
  let q = detectQuad(src); const auto = !!q; if (!q) q = [[.06, .06], [.94, .06], [.94, .94], [.06, .94]];
  const o = sheet(`<div class="row" style="align-items:center;margin-bottom:8px"><b style="flex:3">${auto ? 'Kağıt bulundu' : 'Kenarları ayarla'}</b><button class="chip" data-a="rot">↻ Döndür</button><button class="chip" data-a="full" style="margin-left:6px">Tümü</button></div>
   <p class="muted" style="margin:0 0 8px">${auto ? 'Köşeler otomatik bulundu. Gerekirse noktaları sürükleyerek düzelt.' : 'Kağıt otomatik bulunamadı. Dört köşeyi kağıdın köşelerine sürükle.'}</p>
   <div id="cw" style="position:relative;touch-action:none"><canvas id="cc" style="width:100%;display:block;border-radius:8px"></canvas><svg id="cs" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"></svg></div>
   <div class="row" style="margin-top:12px"><button class="btn ln" data-a="skip">Kırpmadan ekle</button><button class="btn" data-a="ok">Düzelt ve ekle</button></div>`, async a => {
    if (a === 'full') { q = [[0, 0], [1, 0], [1, 1], [0, 1]]; drawQ(); return false; }
    if (a === 'rot') { src = rot90(src); q = detectQuad(src) || [[.06, .06], [.94, .06], [.94, .94], [.06, .94]]; paint(); return false; }
    if (a === 'skip') { res(src); return true; } if (a === 'ok') { busy('Düzeltiliyor…'); await sleep(20); const r = warp(src, q); busy(); res(r); return true; } return true; });
  o.addEventListener('click', e => { if (e.target === o) res(null); });
  const cc = o.querySelector('#cc'); const svg = o.querySelector('#cs');
  function paint() { const pv = 900 / Math.max(src.width, src.height); cc.width = src.width * pv; cc.height = src.height * pv; cc.getContext('2d').drawImage(src, 0, 0, cc.width, cc.height); svg.setAttribute('viewBox', `0 0 ${cc.width} ${cc.height}`); svg.setAttribute('preserveAspectRatio', 'none'); drawQ(); }
  function drawQ() { const p = q.map(([x, y]) => [x * cc.width, y * cc.height]); const col = getComputedStyle(document.documentElement).getPropertyValue('--c');
   svg.innerHTML = `<polygon points="${p.map(v => v.join(',')).join(' ')}" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="5"/><polygon points="${p.map(v => v.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="2.5"/>` + p.map((v, i) => `<circle cx="${v[0]}" cy="${v[1]}" r="22" fill="${col}" stroke="#fff" stroke-width="5" data-i="${i}"/>`).join(''); }
  paint(); let drag = -1;
  const loc = e => { const r = cc.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
  svg.addEventListener('pointerdown', e => { const [x, y] = loc(e); let bi = 0, bd = 9; q.forEach(([qx, qy], i) => { const dd = Math.hypot(qx - x, qy - y); if (dd < bd) { bd = dd; bi = i; } }); if (bd < .2) { drag = bi; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener('pointermove', e => { if (drag < 0) return; q[drag] = loc(e); drawQ(); });
  svg.addEventListener('pointerup', () => drag = -1);
 });
}


/* ---------- sayfa düzenleyici: döndür, filtre, parlaklık, kırp ---------- */
const FLT = [['org', 'Orijinal', ''], ['net', 'Net belge', 'grayscale(1) contrast(1.7) brightness(1.12)'], ['gri', 'Gri', 'grayscale(1) contrast(1.1)'], ['canli', 'Canlı renk', 'saturate(1.35) contrast(1.15) brightness(1.05)']];
function pageEditor(file, startFlt, orig) {
 return new Promise(async res => {
  let isDoc = null, src = await loadBitmap(file, 2400), flt = startFlt || 'org', br = 100, ct = 100;
  const cssF = () => `${(FLT.find(f => f[0] === flt) || FLT[0])[2]} brightness(${br / 100}) contrast(${ct / 100})`;
  const o = sheet(`<div class="row" style="align-items:center;margin-bottom:10px"><b style="flex:3">Sayfayı düzenle</b><button class="chip" data-a="x">Vazgeç</button></div>
   <div style="background:#2a2a2a;border-radius:12px;padding:10px;display:flex;justify-content:center"><canvas id="pc" style="max-width:100%;max-height:46vh;display:block"></canvas></div>
   <div class="tools" style="margin-top:10px"><button data-a="rl">↺<span>Sola</span></button><button data-a="rr">↻<span>Sağa</span></button><button data-a="r180">⇅<span>Ters çevir</span></button><button data-a="crop">✂<span>Kırp</span></button>${orig ? '<button data-a="orig">⟲<span>Orijinal</span></button>' : ''}</div>
   <div class="chips" id="fl" style="margin-bottom:12px">${FLT.map(f => `<button class="chip ${f[0] === flt ? 'on' : ''}" data-a="f" data-v="${f[0]}">${f[1]}</button>`).join('')}</div>
   <div class="fld"><label>Parlaklık</label><input type="range" id="br" min="60" max="160" value="100" style="padding:0;border:0;background:none"></div>
   <div class="fld"><label>Kontrast</label><input type="range" id="ct" min="60" max="200" value="100" style="padding:0;border:0;background:none"></div>
   <button class="btn" data-a="ok">Kaydet</button>`, async (a, ov, b) => {
    if (a === 'x') { res(null); return true; }
    if (a === 'rl') { src = rot90(rot90(rot90(src))); paint(); return false; } if (a === 'rr') { src = rot90(src); paint(); return false; } if (a === 'r180') { src = rot90(rot90(src)); paint(); return false; }
    if (a === 'crop') { const c2 = await cropEditor(src); if (c2) { src = c2; isDoc = true; paint(); } return false; }
    if (a === 'orig') { src = await loadBitmap(orig, 2400); isDoc = false; paint(); return false; }
    if (a === 'f') { flt = b.dataset.v; ov.querySelectorAll('#fl .chip').forEach(c => c.classList.toggle('on', c.dataset.v === flt)); paint(); return false; }
    if (a === 'ok') { busy('Kaydediliyor…'); await sleep(20); const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d'); x.filter = cssF(); x.drawImage(src, 0, 0); const bl = await toBlob(c, 'image/jpeg', .9); busy(); res(bl ? { bl, isDoc } : null); return true; }
    return false; });
  o.addEventListener('click', e => { if (e.target === o) res(null); });
  const pc = o.querySelector('#pc');
  function paint() { const s = 1000 / Math.max(src.width, src.height); pc.width = src.width * s; pc.height = src.height * s; const x = pc.getContext('2d'); x.filter = cssF(); x.drawImage(src, 0, 0, pc.width, pc.height); }
  o.querySelector('#br').oninput = e => { br = +e.target.value; paint(); }; o.querySelector('#ct').oninput = e => { ct = +e.target.value; paint(); };
  paint();
 });
}

/* ---------- Resimden PDF / Tarama ---------- */
V.img2pdf = () => imgTool('Resimden PDF', false);
V.scan = () => imgTool('Belge tara', true);
let IMGS = [];
function imgTool(title, scan) {
 const items = IMGS.map((m, i) => `<div class="pg"><img src="${m.url}" data-a="ped" data-i="${i}" style="${m.f ? 'filter:grayscale(1) contrast(1.6) brightness(1.1)' : ''}"><div class="ctl"><button data-a="L" data-i="${i}">‹</button><button data-a="R" data-i="${i}">›</button><button data-a="ped" data-i="${i}">✎</button><button data-a="D" data-i="${i}">✕</button></div><div class="n">${i + 1}</div></div>`).join('');
 return nav(title) + `<div class="wrap fade">${IMGS.length ? `<div class="pages">${items}<button class="pg" data-a="add" style="color:var(--tx2);font-size:30px">+</button></div>` :
 `<div class="empty">${ic(scan ? 'scan' : 'img')}<p>${scan ? 'Belgenin fotoğrafını çek. Kağıt otomatik bulunur, kenarlar kırpılır ve eğrilik düzeltilir.' : 'Galeriden fotoğraf seç. Sırasını oklarla değiştirebilir, sayfaya dokunarak döndürüp düzenleyebilirsin.'}</p></div>`}
 <div class="card"><div class="row" style="align-items:center"><span>Net belge filtresi<br><small class="muted">Siyah-beyaz, yüksek kontrast</small></span><button class="sw ${P.f ?? scan ? 'on' : ''}" data-a="flt" style="flex:none"></button></div>
 ${scan ? '' : `<div class="row" style="align-items:center;margin-top:14px"><span>Kağıdı otomatik bul<br><small class="muted">Belge fotoğraflarını kırpar, düzeltir, A4'e oturtur</small></span><button class="sw ${(P.ac ?? true) ? 'on' : ''}" data-a="ac" style="flex:none"></button></div>`}
 <div class="lab" style="margin-top:14px">Sayfa boyutu</div><div class="chips">${['A4', 'Resim boyutu'].map(s => `<button class="chip ${(P.ps || 'A4') === s ? 'on' : ''}" data-a="ps" data-v="${s}">${s}</button>`).join('')}</div></div>
 <div style="display:grid;gap:10px"><button class="btn ln" data-a="add">${scan ? 'Belge tara' : 'Fotoğraf seç'}</button><button class="btn" data-a="make" ${IMGS.length ? '' : 'disabled'}>PDF oluştur (${IMGS.length} sayfa)</button></div></div>`;
}
async function imgAct(a, b) {
 const scan = cur === 'scan';
 if (a === 'add') {
  if (scan && DS_OK) { try { const r = await DS.scan(); for (const b of (r.pages || [])) { const bl = await (await fetch('data:image/jpeg;base64,' + b)).blob(); IMGS.push({ f: P.f ?? true, doc: true, file: bl, url: URL.createObjectURL(bl) }); } render(); return; } catch (e) { /* yedek yola geç */ } }
  const fs = await pick('image/*', !scan, scan);
  if (!scan && (P.ac ?? true) && fs.length) busy('Sayfalar bulunuyor…');
  for (const f of fs) { if (scan) { const src = await loadBitmap(f); const out = await cropEditor(src); if (!out) continue; const bl = await toBlob(out, 'image/jpeg', .9); IMGS.push({ f: P.f ?? true, doc: true, file: bl, url: URL.createObjectURL(bl) }); }
   else { let item = { f: P.f ?? false, file: f, orig: f, url: URL.createObjectURL(f) };
    if (P.ac ?? true) { try { await sleep(10); const src = await loadBitmap(f, 2400); const q = detectQuad(src); const full = q && q.every(([x, y], i) => Math.hypot(x - [0, 1, 1, 0][i], y - [0, 0, 1, 1][i]) < .04);
     if (q && !full) { const bl = await toBlob(warp(src, q), 'image/jpeg', .9); URL.revokeObjectURL(item.url); item = { f: P.f ?? false, doc: true, file: bl, orig: f, url: URL.createObjectURL(bl) }; } } catch (e) { } }
    IMGS.push(item); } }
  busy(); render(); }
 if (a === 'ped') { const m = IMGS[+b.dataset.i]; const out = await pageEditor(m.file, m.f ? 'net' : 'org', m.orig); if (out) { URL.revokeObjectURL(m.url); m.file = out.bl; if (out.isDoc !== null) m.doc = out.isDoc; m.f = false; m.url = URL.createObjectURL(out.bl); render(); } }

 if (a === 'crop') { const m = IMGS[+b.dataset.i]; const src = await loadBitmap(m.file); const out = await cropEditor(src); if (out) { const bl = await toBlob(out, 'image/jpeg', .9); URL.revokeObjectURL(m.url); m.file = bl; m.doc = true; m.url = URL.createObjectURL(bl); render(); } }
 if (a === 'L' || a === 'R') { const i = +b.dataset.i, j = a === 'L' ? i - 1 : i + 1; if (j >= 0 && j < IMGS.length) { [IMGS[i], IMGS[j]] = [IMGS[j], IMGS[i]]; render(); } }
 if (a === 'D') { IMGS.splice(+b.dataset.i, 1); render(); }
 if (a === 'flt') { P.f = !(P.f ?? scan); IMGS.forEach(m => m.f = P.f); render(); }
 if (a === 'ps') { P.ps = b.dataset.v; render(); }
 if (a === 'ac') { P.ac = !(P.ac ?? true); render(); }
 if (a === 'make') {
  busy('PDF oluşturuluyor…'); await sleep(30);
  const pdf = await PDFDocument.create();
  for (const m of IMGS) {
   let bmp; try { bmp = await loadBitmap(m.file, 2200); } catch (e) { continue; }
   const w = bmp.width, h = bmp.height; const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (m.f) x.filter = 'grayscale(1) contrast(1.6) brightness(1.1)'; x.drawImage(bmp, 0, 0, w, h);
   const jpg = await pdf.embedJpg(await canvasBytes(c, 'image/jpeg', .82));
   if ((P.ps || 'A4') === 'A4' && m.doc && w / h > .42 && w / h < 2.4) { const land = w / h > 1.15, W = land ? 841.89 : 595.28, H = land ? 595.28 : 841.89; const pg = pdf.addPage([W, H]); pg.drawImage(jpg, { x: 0, y: 0, width: W, height: H }); }
   else if ((P.ps || 'A4') === 'A4') { const W = 595.28, H = 841.89, s = Math.min((W - 40) / w, (H - 40) / h); const pg = pdf.addPage([W, H]); pg.drawImage(jpg, { x: (W - w * s) / 2, y: (H - h * s) / 2, width: w * s, height: h * s }); }
   else { const s = 72 / 150; const pg = pdf.addPage([w * s, h * s]); pg.drawImage(jpg, { x: 0, y: 0, width: w * s, height: h * s }); }
  }
  const out = await pdf.save(); IMGS = []; await done(out, (scan ? 'Tarama_' : 'Resimler_') + stamp() + '.pdf'); render();
 }
}

/* ---------- PDF seç (ortak) ---------- */
async function pickPdf(multiple) { const fs = await pick('application/pdf', multiple); return fs; }
let DOCS = []; // merge
V.merge = () => nav('PDF birleştir') + `<div class="wrap fade">${DOCS.length ? `<div class="list">${DOCS.map((d, i) => `<div class="li"><span style="width:26px;color:var(--tx2)">${i + 1}</span><span class="t">${esc(d.name)}<small>${d.pages} sayfa · ${kb(d.size)}</small></span><button data-a="up" data-i="${i}" style="padding:6px">↑</button><button data-a="dn" data-i="${i}" style="padding:6px">↓</button><button data-a="rm" data-i="${i}" style="padding:6px;color:var(--r)">✕</button></div>`).join('')}</div>` : `<div class="empty">${ic('merge')}<p>Birleştirmek istediğin PDF dosyalarını seç.</p></div>`}
 <div style="display:grid;gap:10px;margin-top:14px"><button class="btn ln" data-a="add">PDF ekle</button><button class="btn" data-a="go" ${DOCS.length > 1 ? '' : 'disabled'}>Birleştir</button></div></div>`;
async function mergeAct(a, b) {
 const i = +b.dataset.i;
 if (a === 'add') { const fs = await pickPdf(true); busy('Okunuyor…'); for (const f of fs) { try { const buf = new Uint8Array(await readBuf(f)); const d = await PDFDocument.load(buf, { ignoreEncryption: true }); DOCS.push({ name: f.name, size: buf.length, pages: d.getPageCount(), buf }); } catch (e) { toast(f.name + ' açılamadı (şifreli olabilir)'); } } busy(); render(); }
 if (a === 'up' && i > 0) { [DOCS[i - 1], DOCS[i]] = [DOCS[i], DOCS[i - 1]]; render(); }
 if (a === 'dn' && i < DOCS.length - 1) { [DOCS[i + 1], DOCS[i]] = [DOCS[i], DOCS[i + 1]]; render(); }
 if (a === 'rm') { DOCS.splice(i, 1); render(); }
 if (a === 'go') { busy('Birleştiriliyor…'); const out = await PDFDocument.create(); for (const d of DOCS) { const src = await PDFDocument.load(d.buf, { ignoreEncryption: true }); (await out.copyPages(src, src.getPageIndices())).forEach(p => out.addPage(p)); } const bytes = await out.save(); DOCS = []; await done(bytes, 'Birlesik_' + stamp() + '.pdf'); render(); }
}

/* ---------- tek PDF ile çalışan araçlar ---------- */
let ONE = null; // {name, buf, n, thumbs:[canvas], sel:Set, rot:[], order:[]}
async function openOne() {
 const fs = await pickPdf(false); if (!fs.length) return false;
 busy('Sayfalar hazırlanıyor…');
 try { const buf = new Uint8Array(await readBuf(fs[0])); const doc = await loadPdf(buf); const n = doc.numPages; const thumbs = [];
  for (let i = 1; i <= Math.min(n, 300); i++) thumbs.push(await renderPage(doc, i, 220));
  ONE = { name: fs[0].name.replace(/\.pdf$/i, ''), buf, n, doc, thumbs, sel: new Set(), rot: Array(n).fill(0), order: [...Array(n).keys()] };
 } catch (e) { toast('PDF açılamadı. Dosya şifreli ya da bozuk olabilir.'); ONE = null; }
 busy(); return !!ONE;
}
function needOne(title, inner) { if (!ONE) return nav(title) + `<div class="wrap fade"><div class="empty">${ic('files')}<p>Bir PDF dosyası seç.</p></div><button class="btn" data-a="open">PDF seç</button></div>`; return nav(title) + `<div class="wrap fade"><div class="card" style="display:flex;align-items:center;gap:10px"><span style="flex:1"><b>${esc(ONE.name)}.pdf</b><br><small class="muted">${ONE.n} sayfa · ${kb(ONE.buf.length)}</small></span><button class="chip" data-a="open">Değiştir</button></div>${inner}</div>`; }
async function oneCommon(a) { if (a === 'open') { if (await openOne()) render(); return true; } return false; }

/* Sayfa düzenle ve böl */
V.pages = () => needOne('Sayfa düzenle', ONE ? `<p class="muted">Sayfaya dokunarak seç. Oklarla sırala, ↻ ile döndür.</p>
 <div class="pages">${ONE.order.map((pi, k) => `<div class="pg ${ONE.sel.has(pi) ? 'sel' : ''}" data-a="tog" data-i="${pi}"><img src="${ONE.thumbs[pi] ? ONE.thumbs[pi].toDataURL('image/jpeg', .7) : ''}" style="transform:rotate(${ONE.rot[pi]}deg)"><div class="ctl"><button data-a="L" data-k="${k}">‹</button><button data-a="R" data-k="${k}">›</button><button data-a="rot" data-i="${pi}">↻</button></div><div class="tick">✓</div><div class="n">${pi + 1}</div></div>`).join('')}</div>
 <div class="row" style="margin-bottom:10px"><button class="btn ln" data-a="all">${ONE.sel.size === ONE.n ? 'Seçimi kaldır' : 'Tümünü seç'}</button><button class="btn ln" data-a="del" ${ONE.sel.size ? '' : 'disabled'} style="color:var(--r)">Seçilenleri sil</button></div>
 <div class="row"><button class="btn ln" data-a="ext" ${ONE.sel.size ? '' : 'disabled'}>Seçilenleri ayır (${ONE.sel.size})</button><button class="btn" data-a="save">Kaydet</button></div>` : '');
async function pagesAct(a, b) {
 if (await oneCommon(a)) return; const pi = +b.dataset.i, k = +b.dataset.k;
 if (a === 'tog') { ONE.sel.has(pi) ? ONE.sel.delete(pi) : ONE.sel.add(pi); render(); }
 if (a === 'L' || a === 'R') { const j = a === 'L' ? k - 1 : k + 1; if (j >= 0 && j < ONE.order.length) { [ONE.order[k], ONE.order[j]] = [ONE.order[j], ONE.order[k]]; render(); } }
 if (a === 'rot') { ONE.rot[pi] = (ONE.rot[pi] + 90) % 360; render(); }
 if (a === 'all') { ONE.sel = ONE.sel.size === ONE.n ? new Set() : new Set(ONE.order); render(); }
 if (a === 'del') { ONE.order = ONE.order.filter(p => !ONE.sel.has(p)); ONE.sel = new Set(); render(); }
 if (a === 'save' || a === 'ext') {
  const list = a === 'ext' ? ONE.order.filter(p => ONE.sel.has(p)) : ONE.order; if (!list.length) return;
  busy('Kaydediliyor…'); const src = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const out = await PDFDocument.create();
  const cp = await out.copyPages(src, list); cp.forEach((p, i) => { const r = ONE.rot[list[i]]; if (r) p.setRotation(degrees((p.getRotation().angle + r) % 360)); out.addPage(p); });
  await done(await out.save(), ONE.name + (a === 'ext' ? '_secilen' : '_duzenli') + '.pdf');
 }
}

/* Sıkıştır */
const CMP = [['low', 'Düşük boyut', 'en küçük dosya', 1.1, .45], ['mid', 'Orta (önerilen)', 'dengeli', 1.5, .62], ['high', 'Yüksek kalite', 'net görünüm', 2, .8], ['2mb', 'En fazla 2 MB', 'e-Devlet ve başvurular', 0, 0]];
V.compress = () => needOne('Sıkıştır', ONE ? CMP.map(c => `<button class="opt ${(P.cm || 'mid') === c[0] ? 'on' : ''}" data-a="cm" data-v="${c[0]}"><span>${c[1]}</span><small>${c[2]}</small></button>`).join('') + `<p class="muted">Sıkıştırma sayfaları görüntüye çevirir. Metin seçilebilir olmaktan çıkar ama görünüm aynı kalır.</p><button class="btn" data-a="go">Sıkıştır</button>` : '');
async function rasterize(scale, q) { const src = ONE.doc; const out = await PDFDocument.create();
 for (let i = 1; i <= ONE.n; i++) { busy(`Sayfa ${i}/${ONE.n}…`); const p = await src.getPage(i); const v = p.getViewport({ scale: 1 }); const c = await renderPage(src, i, v.width * scale);
  const jpg = await out.embedJpg(await canvasBytes(c, 'image/jpeg', q)); const pg = out.addPage([v.width, v.height]); pg.drawImage(jpg, { x: 0, y: 0, width: v.width, height: v.height }); c.width = c.height = 0; }
 return out.save(); }
async function compressAct(a, b) {
 if (await oneCommon(a)) return; if (a === 'cm') { P.cm = b.dataset.v; render(); }
 if (a === 'go') { const m = P.cm || 'mid'; let bytes;
  if (m === '2mb') { const tries = [[1.5, .6], [1.2, .5], [1, .42], [.85, .35], [.7, .3], [.6, .25]]; for (const t of tries) { bytes = await rasterize(t[0], t[1]); if (bytes.length <= 2 * 1048576) break; } }
  else { const c = CMP.find(x => x[0] === m); bytes = await rasterize(c[3], c[4]); }
  const before = ONE.buf.length, after = bytes.length, pct = Math.round((1 - after / before) * 100);
  await done(bytes, ONE.name + '_kucuk.pdf', `${kb(before)} → ${kb(after)}${pct > 0 ? ` · %${pct} küçüldü` : ''}`); }
}

/* Sayfa boyutu */
const SIZES = { A4: [595.28, 841.89], A5: [419.53, 595.28], A3: [841.89, 1190.55], Letter: [612, 792] };
V.resize = () => needOne('Sayfa boyutu', ONE ? `<div class="chips" style="margin-bottom:12px">${Object.keys(SIZES).map(s => `<button class="chip ${(P.sz || 'A4') === s ? 'on' : ''}" data-a="sz" data-v="${s}">${s}</button>`).join('')}</div>
 <div class="chips" style="margin-bottom:16px">${['Dikey', 'Yatay'].map(s => `<button class="chip ${(P.or || 'Dikey') === s ? 'on' : ''}" data-a="or" data-v="${s}">${s}</button>`).join('')}</div><button class="btn" data-a="go">Uygula</button>` : '');
async function resizeAct(a, b) {
 if (await oneCommon(a)) return; if (a === 'sz') { P.sz = b.dataset.v; render(); } if (a === 'or') { P.or = b.dataset.v; render(); }
 if (a === 'go') { busy('Uygulanıyor…'); let [W, H] = SIZES[P.sz || 'A4']; if ((P.or || 'Dikey') === 'Yatay') [W, H] = [H, W];
  const src = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const out = await PDFDocument.create(); const emb = await out.embedPages(src.getPages());
  emb.forEach(e => { const s = Math.min(W / e.width, H / e.height); const pg = out.addPage([W, H]); pg.drawPage(e, { x: (W - e.width * s) / 2, y: (H - e.height * s) / 2, width: e.width * s, height: e.height * s }); });
  await done(await out.save(), `${ONE.name}_${P.sz || 'A4'}.pdf`); }
}

/* PDF'ten resme */
V.tojpg = () => needOne('PDF\'ten resme', ONE ? `<p class="muted">Her sayfa ayrı bir JPG resmi olarak kaydedilir.</p><button class="btn" data-a="go">Resimlere çevir (${ONE.n})</button>` : '');
async function tojpgAct(a) {
 if (await oneCommon(a)) return;
 if (a === 'go') { const files = [];
  for (let i = 1; i <= ONE.n; i++) { busy(`Sayfa ${i}/${ONE.n}…`); const p = await ONE.doc.getPage(i); const v = p.getViewport({ scale: 1 }); const c = await renderPage(ONE.doc, i, v.width * 2); files.push([await canvasBytes(c, 'image/jpeg', .88), `${ONE.name}_${i}.jpg`]); }
  busy();
  if (CAP.Filesystem && CAP.Share) { const urls = []; for (const [b, n] of files) urls.push((await CAP.Filesystem.writeFile({ path: n, data: b64(b), directory: 'CACHE' })).uri); await CAP.Share.share({ files: urls }).catch(() => {}); }
  else for (const [b, n] of files) await shareBytes(b, n, 'image/jpeg');
  toast(files.length + ' resim hazır'); showInter(); }
}

/* Sayfa numarası & filigran */
V.number = () => needOne('Sayfa numarası', ONE ? `<div class="chips" style="margin-bottom:16px">${['1', '1 / N', 'Sayfa 1'].map(s => `<button class="chip ${(P.nf || '1 / N') === s ? 'on' : ''}" data-a="nf" data-v="${s}">${s}</button>`).join('')}</div><button class="btn" data-a="go">Numara ekle</button>` : '');
async function numberAct(a, b) {
 if (await oneCommon(a)) return; if (a === 'nf') { P.nf = b.dataset.v; render(); }
 if (a === 'go') { busy('Ekleniyor…'); const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const f = await d.embedFont(StandardFonts.Helvetica); const ps = d.getPages();
  ps.forEach((p, i) => { const t = (P.nf || '1 / N') === '1' ? `${i + 1}` : (P.nf === 'Sayfa 1' ? `Sayfa ${i + 1}` : `${i + 1} / ${ps.length}`); const { width } = p.getSize(); const tw = f.widthOfTextAtSize(t, 10); p.drawText(t, { x: (width - tw) / 2, y: 18, size: 10, font: f, color: rgb(.35, .35, .35) }); });
  await done(await d.save(), ONE.name + '_numarali.pdf'); }
}
function textPng(text, px, color, opts = {}) { const c = document.createElement('canvas'); const x = c.getContext('2d'); const font = `${opts.bold ? '700 ' : '500 '}${px}px -apple-system, system-ui, sans-serif`; x.font = font; const w = Math.ceil(x.measureText(text).width) + 8; c.width = w; c.height = Math.ceil(px * 1.35); x.font = font; x.fillStyle = color; x.textBaseline = 'middle'; x.fillText(text, 4, c.height / 2); return c; }
V.water = () => needOne('Filigran', ONE ? `<div class="fld"><label>Filigran yazısı</label><input id="wt" value="${esc(P.wt || 'GİZLİ')}" maxlength="40"></div><button class="btn" data-a="go">Ekle</button>` : '');
async function waterAct(a) {
 if (await oneCommon(a)) return;
 if (a === 'go') { P.wt = $('#wt').value.trim() || 'GİZLİ'; busy('Ekleniyor…'); const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const png = await d.embedPng(await canvasBytes(textPng(P.wt, 120, 'rgba(200,30,30,0.22)', { bold: true }), 'image/png'));
  d.getPages().forEach(p => { const { width, height } = p.getSize(); const w = width * .8, h = w * png.height / png.width; p.drawImage(png, { x: width / 2 - w / 2 * Math.cos(Math.PI / 6) + h / 2 * Math.sin(Math.PI / 6), y: height / 2 - w / 2 * Math.sin(Math.PI / 6) - h / 2 * Math.cos(Math.PI / 6), width: w, height: h, rotate: degrees(30) }); });
  await done(await d.save(), ONE.name + '_filigran.pdf'); }
}

/* ---------- İmza çizme ---------- */
function signPad() {
 return new Promise(res => {
  const o = sheet(`<h3 style="margin:0 0 8px">İmzanı çiz</h3><canvas class="pad" id="pad"></canvas><div class="row" style="margin-top:12px"><button class="btn ln" data-a="clr">Temizle</button><button class="btn" data-a="ok">Kullan</button></div>`, async a => {
   if (a === 'clr') { x.clearRect(0, 0, c.width, c.height); drawn = false; return false; }
   if (a === 'ok') { if (!drawn) { toast('Önce imzanı çiz'); return false; } res(trim(c)); return true; } return true; });
  const c = o.querySelector('#pad'); const r = c.getBoundingClientRect(); c.width = r.width * 2; c.height = r.height * 2; const x = c.getContext('2d'); x.lineWidth = 5; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#0b1f4a'; let d = false, drawn = false;
  const pt = e => { const b = c.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return [(t.clientX - b.left) * 2, (t.clientY - b.top) * 2]; };
  const s = e => { e.preventDefault(); d = true; const [px, py] = pt(e); x.beginPath(); x.moveTo(px, py); }, m = e => { if (!d) return; e.preventDefault(); const [px, py] = pt(e); x.lineTo(px, py); x.stroke(); drawn = true; }, u = () => d = false;
  c.addEventListener('pointerdown', s); c.addEventListener('pointermove', m); addEventListener('pointerup', u);
  o.addEventListener('click', e => { if (e.target === o) res(null); });
 });
}
function trim(c) { const x = c.getContext('2d'); const d = x.getImageData(0, 0, c.width, c.height).data; let a = c.width, b = c.height, e = 0, f = 0;
 for (let y = 0; y < c.height; y++) for (let k = 0; k < c.width; k++) if (d[(y * c.width + k) * 4 + 3] > 0) { if (k < a) a = k; if (k > e) e = k; if (y < b) b = y; if (y > f) f = y; }
 const o = document.createElement('canvas'); o.width = e - a + 20; o.height = f - b + 20; o.getContext('2d').drawImage(c, a - 10, b - 10, o.width, o.height, 0, 0, o.width, o.height); return o; }

/* ---------- PDF düzenle (yerleştirme) ---------- */
let ED = null; // {page, marks:[{p, x, y, kind, canvas, w}]}
const TOOLS = [['text', 'Yazı', 'text'], ['sign', 'İmza', 'sign'], ['date', 'Tarih', 'date'], ['check', 'İşaret', 'check'], ['white', 'Üstünü kapat', 'eraser'], ['hl', 'Fosforlu', 'hl']];
V.edit = () => needOne('PDF düzenle', ONE ? editView() : '');
V.sign = () => { P.tool = P.tool || 'sign'; return V.edit(); };
function editView() {
 ED = ED && ED.of === ONE ? ED : { of: ONE, page: 0, marks: [] }; const p = ED.page;
 return `<div class="tools">${TOOLS.map(t => `<button class="${(P.tool || 'text') === t[0] ? 'on' : ''}" data-a="tool" data-v="${t[0]}">${ic(t[2])}${t[1]}</button>`).join('')}</div>
 <p class="muted" style="margin:0">${{ text: 'Yazı eklemek istediğin yere dokun.', sign: 'İmzanın gideceği yere dokun.', date: 'Tarihin gideceği yere dokun.', check: 'İşaret koymak istediğin yere dokun.', white: 'Kapatmak istediğin yazının üstüne dokun, sonra yenisini yaz.', hl: 'Vurgulamak istediğin satıra dokun.' }[P.tool || 'text']}</p>
 <div class="stage" id="stage">${ONE.thumbs[p] ? '' : ''}<canvas id="pgc"></canvas>${ED.marks.filter(m => m.p === p).map(m => `<img class="mk" src="${m.url}" style="left:${m.x * 100}%;top:${m.y * 100}%;width:${m.w * 100}%">`).join('')}</div>
 <div class="row" style="align-items:center;margin-bottom:12px"><button class="btn ln" data-a="prev" ${p ? '' : 'disabled'}>Önceki</button><span style="text-align:center;flex:.6">${p + 1} / ${ONE.n}</span><button class="btn ln" data-a="next" ${p < ONE.n - 1 ? '' : 'disabled'}>Sonraki</button></div>
 <div class="row"><button class="btn ln" data-a="undo" ${ED.marks.length ? '' : 'disabled'}>Geri al</button><button class="btn" data-a="save" ${ED.marks.length ? '' : 'disabled'}>Kaydet</button></div>`;
}
async function drawStage() { const c = $('#pgc'); if (!c || !ONE) return; const big = await renderPage(ONE.doc, ED.page + 1, Math.min(1100, innerWidth * 2)); c.width = big.width; c.height = big.height; c.getContext('2d').drawImage(big, 0, 0);
 c.onclick = async e => { const r = c.getBoundingClientRect(); const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; await place(fx, fy); }; }
function markCanvas(kind, text) {
 if (kind === 'check') return [textPng('✓', 90, '#0b1f4a', { bold: true }), .05];
 if (kind === 'date') { const d = new Date(); return [textPng(`${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`, 60, '#111'), .2]; }
 if (kind === 'white') { const c = document.createElement('canvas'); c.width = 400; c.height = 60; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 400, 60); return [c, .35]; }
 if (kind === 'hl') { const c = document.createElement('canvas'); c.width = 600; c.height = 50; const x = c.getContext('2d'); x.fillStyle = 'rgba(255,228,92,.55)'; x.fillRect(0, 0, 600, 50); return [c, .5]; }
 const c = textPng(text, 60, '#111'); return [c, Math.min(.9, c.width / 1100)];
}
async function place(fx, fy) {
 const k = P.tool || 'text'; let c, w;
 if (k === 'sign') { c = await signPad(); if (!c) return; w = .3; }
 else if (k === 'text') { const t = await askText('Eklenecek yazı'); if (!t) return; [c, w] = markCanvas('text', t); }
 else [c, w] = markCanvas(k);
 ED.marks.push({ p: ED.page, x: fx, y: fy, w, canvas: c, url: c.toDataURL() }); hap(); render();
 if (k === 'white') { const t = await askText('Yerine yazılacak yazı (boş bırakabilirsin)'); if (t) { const [c2, w2] = markCanvas('text', t); ED.marks.push({ p: ED.page, x: fx, y: fy, w: w2, canvas: c2, url: c2.toDataURL() }); render(); } }
}
function askText(lbl) { return new Promise(res => { const o = sheet(`<div class="fld"><label>${lbl}</label><input id="tx" autocomplete="off"></div><div class="row"><button class="btn ln" data-a="c">Vazgeç</button><button class="btn" data-a="ok">Ekle</button></div>`, async a => { res(a === 'ok' ? o.querySelector('#tx').value.trim() : ''); return true; }); setTimeout(() => o.querySelector('#tx').focus(), 100); o.addEventListener('click', e => { if (e.target === o) res(''); }); }); }
async function editAct(a, b) {
 if (await oneCommon(a)) { ED = null; return; }
 if (a === 'tool') { P.tool = b.dataset.v; render(); }
 if (a === 'prev' && ED.page > 0) { ED.page--; render(); } if (a === 'next' && ED.page < ONE.n - 1) { ED.page++; render(); }
 if (a === 'undo') { ED.marks.pop(); render(); }
 if (a === 'save') { busy('Kaydediliyor…'); const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const pages = d.getPages();
  for (const m of ED.marks) { const pg = pages[m.p]; const { width, height } = pg.getSize(); const img = await d.embedPng(await canvasBytes(m.canvas, 'image/png')); const w = width * m.w, h = w * m.canvas.height / m.canvas.width;
   pg.drawImage(img, { x: m.x * width - w / 2, y: height - m.y * height - h / 2, width: w, height: h }); }
  ED.marks = []; await done(await d.save(), ONE.name + '_duzenlendi.pdf'); render(); }
}

/* ---------- Şablonlar ---------- */
const TPL = {
 dilekce: { t: 'Dilekçe', g: 'Resmi', f: [['kurum', 'Kurum', '… MÜDÜRLÜĞÜNE'], ['konu', 'Konu', 'Bilgi talebi'], ['metin', 'Açıklama', '', 1], ['ad', 'Ad soyad', ''], ['tc', 'T.C. kimlik no (isteğe bağlı)', ''], ['adres', 'Adres', '', 1], ['tel', 'Telefon', ''], ['ekler', 'Ekler (isteğe bağlı)', '']] },
 izin: { t: 'İzin dilekçesi', g: 'Okul', f: [['okul', 'Okul', '… OKULU MÜDÜRLÜĞÜNE'], ['ogr', 'Öğrencinin adı soyadı', ''], ['sinif', 'Sınıf / numara', ''], ['tarih', 'İzin tarihi', ''], ['neden', 'İzin nedeni', '', 1], ['veli', 'Velinin adı soyadı', ''], ['tel', 'Telefon', '']] },
 cv: { t: 'Özgeçmiş (CV)', g: 'İş', f: [['ad', 'Ad soyad', ''], ['unvan', 'Unvan', ''], ['iletisim', 'Telefon · e-posta · şehir', ''], ['ozet', 'Hakkımda', '', 1], ['deneyim', 'İş deneyimi (her satıra bir iş)', '', 1], ['egitim', 'Eğitim (her satıra bir okul)', '', 1], ['beceri', 'Beceriler (virgülle ayır)', '']] },
 fatura: { t: 'Fiyat teklifi', g: 'İş', f: [['firma', 'Firma adı', ''], ['firmaB', 'Firma iletişim', ''], ['musteri', 'Müşteri', ''], ['kalem', 'Kalemler (her satır: ürün ; adet ; birim fiyat)', '', 1], ['kdv', 'KDV oranı (%)', '20'], ['not', 'Not', '', 1]] },
 tutanak: { t: 'Teslim tutanağı', g: 'Resmi', f: [['baslik', 'Konu', 'Malzeme teslimi'], ['teslimeden', 'Teslim eden', ''], ['teslimalan', 'Teslim alan', ''], ['liste', 'Teslim edilenler (her satıra bir kalem)', '', 1], ['aciklama', 'Açıklama', '', 1]] }
};
const GRP = ['Tümü', 'Resmi', 'İş', 'Okul'];
V.tpls = () => `<div class="hd"><small>Boşlukları doldur, PDF hazır</small><h1>Şablonlar</h1><div class="gl"></div></div><div class="wrap fade"><div class="chips" style="margin-bottom:14px">${GRP.map(g => `<button class="chip ${(P.g || 'Tümü') === g ? 'on' : ''}" data-a="g" data-v="${g}">${g}</button>`).join('')}</div>
 <div class="tp">${Object.entries(TPL).filter(([, v]) => (P.g || 'Tümü') === 'Tümü' || v.g === P.g).map(([k, v]) => `<button class="tile" data-go="tpl" data-k="${k}"><div class="pv"><div class="l" style="width:50%;margin:0 auto 8px"></div><div class="l"></div><div class="l"></div><div class="l" style="width:70%"></div></div><b>${v.t}</b><small>${v.g}</small></button>`).join('')}</div></div>${tabs('tpls')}`;
V.tpl = () => { const T = TPL[P.k]; const sv = S['tpl_' + P.k] || {}; return nav(T.t, 'tpls') + `<div class="wrap fade"><p class="muted">Bilgilerin bu cihazda saklanır, sonra tekrar kullanabilirsin.</p>${T.f.map(([id, l, ph, ta]) => `<div class="fld"><label>${l}</label>${ta ? `<textarea id="f_${id}" placeholder="${esc(ph)}">${esc(sv[id] || '')}</textarea>` : `<input id="f_${id}" placeholder="${esc(ph)}" value="${esc(sv[id] ?? ph)}">`}</div>`).join('')}
 <div class="card" style="display:flex;align-items:center;gap:10px"><span style="flex:1">İmza ekle<br><small class="muted">Parmağınla çiz</small></span><button class="chip ${P.sig ? 'on' : ''}" data-a="sig">${P.sig ? 'Eklendi ✓' : 'Çiz'}</button></div>
 <button class="btn" data-a="make">PDF oluştur</button></div>`; };
function wrapText(x, text, maxW) { const out = []; for (const para of String(text).split('\n')) { let line = ''; for (const w of para.split(' ')) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } out.push(line); } return out; }
function a4() { const c = document.createElement('canvas'); c.width = 1240; c.height = 1754; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#111'; x.textBaseline = 'top'; return [c, x]; }
const F = (w, s) => `${w} ${s}px "Helvetica Neue", Arial, sans-serif`;
function today() { const d = new Date(); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; }
function para(x, txt, X, Y, W, size, lh, weight) { x.font = F(weight || 400, size); let y = Y; for (const l of wrapText(x, txt, W)) { x.fillText(l, X, y); y += size * (lh || 1.5); } return y; }
function sigAt(x, sig, X, Y, W) { if (!sig) return; const h = W * sig.height / sig.width; x.drawImage(sig, X, Y, W, h); }
const RENDER = {
 dilekce(v, sig) { const [c, x] = a4(); x.textAlign = 'center'; x.font = F(700, 30); x.fillText((v.kurum || '').toLocaleUpperCase('tr'), 620, 160); x.textAlign = 'right'; x.font = F(400, 26); x.fillText(today(), 1100, 240); x.textAlign = 'left';
  let y = 320; if (v.konu) { x.font = F(700, 26); x.fillText('Konu: ', 140, y); x.font = F(400, 26); x.fillText(v.konu, 230, y); y += 70; }
  y = para(x, '        ' + (v.metin || ''), 140, y, 960, 26, 1.7); y += 30; y = para(x, '        Gereğini bilgilerinize arz ederim.', 140, y, 960, 26, 1.7);
  y += 60; x.textAlign = 'center'; sigAt(x, sig, 860, y, 220); y += sig ? 120 : 40; x.font = F(700, 26); x.fillText(v.ad || '', 970, y); if (v.tc) { x.font = F(400, 22); x.fillText('T.C. ' + v.tc, 970, y + 36); } x.textAlign = 'left';
  y = Math.max(y + 120, 1300); if (v.adres) { x.font = F(700, 24); x.fillText('Adres:', 140, y); para(x, v.adres, 140, y + 36, 600, 24, 1.5); } if (v.tel) { x.font = F(700, 24); x.fillText('Telefon: ', 140, y + 160); x.font = F(400, 24); x.fillText(v.tel, 250, y + 160); }
  if (v.ekler) { x.font = F(700, 24); x.fillText('Ekler:', 140, y + 210); para(x, v.ekler, 140, y + 246, 900, 24); } return c; },
 izin(v, sig) { return RENDER.dilekce({ kurum: v.okul, konu: 'İzin talebi', metin: `Okulunuzun ${v.sinif || '…'} sınıfında/numarasında öğrenim gören velisi bulunduğum ${v.ogr || '…'} isimli öğrencinin ${v.tarih || '…'} tarihinde ${v.neden || '…'} nedeniyle izinli sayılması hususunda`, ad: v.veli, tel: v.tel, adres: '' }, sig); },
 cv(v) { const [c, x] = a4(); const C = getComputedStyle(document.documentElement).getPropertyValue('--c').trim() || '#004225';
  x.fillStyle = C; x.fillRect(0, 0, 1240, 260); x.fillStyle = '#fff'; x.font = F(700, 56); x.fillText(v.ad || '', 100, 70); x.font = F(400, 30); x.fillText(v.unvan || '', 100, 145); x.font = F(400, 24); x.fillText(v.iletisim || '', 100, 195);
  x.fillStyle = '#111'; let y = 320; const sec = (t, body, list) => { if (!body) return; x.fillStyle = C; x.font = F(700, 30); x.fillText(t.toLocaleUpperCase('tr'), 100, y); x.fillRect(100, y + 42, 1040, 3); x.fillStyle = '#111'; y += 64;
   if (list) for (const l of body.split('\n').filter(Boolean)) { x.font = F(400, 24); x.fillText('•', 100, y); y = para(x, l, 130, y, 1000, 24, 1.5) + 8; } else y = para(x, body, 100, y, 1040, 24, 1.55); y += 34; };
  sec('Hakkımda', v.ozet); sec('Deneyim', v.deneyim, 1); sec('Eğitim', v.egitim, 1); sec('Beceriler', v.beceri && v.beceri.split(',').map(s => s.trim()).filter(Boolean).join('  ·  ')); return c; },
 fatura(v, sig) { const [c, x] = a4(); const C = getComputedStyle(document.documentElement).getPropertyValue('--c').trim() || '#004225';
  x.font = F(700, 44); x.fillStyle = C; x.fillText('FİYAT TEKLİFİ', 100, 100); x.fillStyle = '#111'; x.font = F(700, 28); x.fillText(v.firma || '', 100, 180); x.font = F(400, 22); x.fillText(v.firmaB || '', 100, 220);
  x.textAlign = 'right'; x.fillText('Tarih: ' + today(), 1140, 180); x.textAlign = 'left'; x.font = F(700, 24); x.fillText('Sayın ' + (v.musteri || ''), 100, 300);
  let y = 380; x.fillStyle = C; x.fillRect(100, y, 1040, 50); x.fillStyle = '#fff'; x.font = F(700, 22); x.fillText('Ürün / hizmet', 120, y + 14); x.fillText('Adet', 680, y + 14); x.fillText('Birim', 800, y + 14); x.fillText('Tutar', 1000, y + 14); x.fillStyle = '#111'; y += 64;
  let ara = 0; const tl = n => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺';
  for (const l of (v.kalem || '').split('\n').filter(Boolean)) { const [ad, adet, fiyat] = l.split(';').map(s => (s || '').trim()); const a = parseFloat((adet || '1').replace(',', '.')) || 1, f = parseFloat((fiyat || '0').replace(/\./g, '').replace(',', '.')) || 0; ara += a * f;
   x.font = F(400, 22); x.fillText(ad || '', 120, y); x.fillText(String(a), 680, y); x.fillText(tl(f), 800, y); x.fillText(tl(a * f), 1000, y); y += 44; x.fillStyle = '#e5e5e5'; x.fillRect(100, y - 10, 1040, 1); x.fillStyle = '#111'; }
  const k = parseFloat((v.kdv || '0').replace(',', '.')) || 0; y += 20; x.textAlign = 'right'; x.font = F(400, 24); x.fillText('Ara toplam: ' + tl(ara), 1140, y); x.fillText(`KDV (%${k}): ` + tl(ara * k / 100), 1140, y + 40); x.font = F(700, 30); x.fillText('Genel toplam: ' + tl(ara * (1 + k / 100)), 1140, y + 90); x.textAlign = 'left';
  if (v.not) para(x, 'Not: ' + v.not, 100, y + 170, 1040, 22); sigAt(x, sig, 860, 1450, 240); return c; },
 tutanak(v, sig) { const [c, x] = a4(); x.textAlign = 'center'; x.font = F(700, 34); x.fillText('TESLİM TUTANAĞI', 620, 140); x.font = F(400, 24); x.fillText((v.baslik || '') + ' · ' + today(), 620, 195); x.textAlign = 'left';
  let y = 280; y = para(x, `Aşağıda listelenen kalemler ${v.teslimeden || '…'} tarafından ${v.teslimalan || '…'} kişisine eksiksiz olarak teslim edilmiştir.`, 120, y, 1000, 26, 1.6) + 30;
  for (const [i, l] of (v.liste || '').split('\n').filter(Boolean).entries()) { x.font = F(400, 24); x.fillText(`${i + 1}.`, 120, y); y = para(x, l, 170, y, 950, 24) + 6; }
  if (v.aciklama) y = para(x, 'Açıklama: ' + v.aciklama, 120, y + 30, 1000, 24) ; y = Math.max(y + 120, 1250);
  x.font = F(700, 26); x.textAlign = 'center'; x.fillText('Teslim eden', 330, y); x.fillText('Teslim alan', 910, y); x.font = F(400, 24); x.fillText(v.teslimeden || '', 330, y + 44); x.fillText(v.teslimalan || '', 910, y + 44); x.fillText('İmza', 330, y + 150); x.fillText('İmza', 910, y + 150); sigAt(x, sig, 220, y + 70, 220); return c; }
};
async function tplAct(a) {
 const T = TPL[P.k];
 if (a === 'sig') { const s = await signPad(); if (s) { P.sig = s; render(); } return; }
 if (a === 'make') { const v = {}; T.f.forEach(([id]) => v[id] = ($('#f_' + id).value || '').trim()); S['tpl_' + P.k] = v; save(); busy('PDF oluşturuluyor…'); await sleep(30);
  const c = RENDER[P.k](v, P.sig); const d = await PDFDocument.create(); const img = await d.embedPng(await canvasBytes(c, 'image/png')); const pg = d.addPage([595.28, 841.89]); pg.drawImage(img, { x: 0, y: 0, width: 595.28, height: 841.89 });
  await done(await d.save(), T.t.replace(/[^\wçğıöşüÇĞİÖŞÜ]+/g, '_') + '_' + stamp() + '.pdf'); }
}

/* ---------- Dosyalarım ---------- */
let FILES = [];
V.files = () => `<div class="hd"><small>Bu cihazda saklanır</small><h1>Dosyalarım</h1><div class="gl"></div></div><div class="wrap fade">${FILES.length ? `<div class="list">${FILES.map((f, i) => `<div class="li"><span style="color:var(--c)">${ic('files')}</span><span class="t" data-a="pv" data-i="${i}">${esc(f.name)}<small>${new Date(f.t).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })} · ${kb(f.size)}</small></span><button data-a="sh" data-i="${i}" style="padding:8px">${ic('share')}</button><button data-a="rm" data-i="${i}" style="padding:8px;color:var(--r)">${ic('trash')}</button></div>`).join('')}</div>` : `<div class="empty">${ic('files')}<p>Oluşturduğun PDF'ler burada görünecek.</p></div>`}</div>${tabs('files')}`;
async function filesAct(a, b) { const f = FILES[+b.dataset.i]; if (!f) return;
 if (a === 'sh') await shareBytes(f.data, f.name); if (a === 'pv') preview(f.data, f.name);
 if (a === 'rm') sheet(`<h3 style="margin-top:0">Silinsin mi?</h3><p class="muted">${esc(f.name)} bu cihazdan silinecek.</p><div class="row"><button class="btn ln" data-a="c">Vazgeç</button><button class="btn" data-a="ok" style="background:var(--r)">Sil</button></div>`, async x => { if (x === 'ok') { await dbDel(f.id); FILES = await dbAll(); render(); } return true; }); }
async function preview(bytes, name) {
 busy('Açılıyor…'); try { const doc = await loadPdf(bytes); const imgs = []; for (let i = 1; i <= Math.min(doc.numPages, 30); i++) imgs.push((await renderPage(doc, i, Math.min(900, innerWidth * 2))).toDataURL('image/jpeg', .8)); busy();
  sheet(`<div class="row" style="align-items:center;margin-bottom:10px"><b style="flex:3">${esc(name)}</b><button class="chip" data-a="x">Kapat</button></div>${imgs.map(s => `<img src="${s}" style="width:100%;border-radius:8px;margin-bottom:10px;box-shadow:0 1px 6px rgba(0,0,0,.15)">`).join('')}`); } catch (e) { busy(); toast('Önizleme açılamadı'); } }

/* ---------- Ayarlar ---------- */
V.set = () => { const d = theme(); return `<div class="hd"><small>${DAYS[d][0]} · ${DAYS[d][1]}</small><h1>Ayarlar</h1><div class="gl"></div></div><div class="wrap fade">
 <div class="card"><div class="row" style="align-items:center"><span>Renk her gün değişsin<br><small class="muted">Haftanın her günü farklı lüks renk</small></span><button class="sw ${S.auto ? 'on' : ''}" data-a="auto" style="flex:none"></button></div>
 ${S.auto ? '' : `<div class="dots" style="margin-top:14px">${DAYS.map((x, i) => `<button class="dot ${(S.fix ?? 1) === i ? 'on' : ''}" data-a="fix" data-i="${i}" style="background:${x[2]}" aria-label="${x[1]}"></button>`).join('')}</div>`}</div>
 <div class="list"><button class="li" data-a="priv">${ic('files')}<span class="t">Gizlilik politikası</span>${ic('chev', 'chev')}</button><button class="li" data-a="mail">${ic('edit')}<span class="t">Bize yaz<small>siirtehliyet@gmail.com</small></span>${ic('chev', 'chev')}</button></div>
 <p class="muted" style="text-align:center;margin-top:20px">PDF Ustası 1.0<br>Dosyaların telefonundan çıkmaz; tüm işlemler cihazında yapılır.</p></div>${tabs('set')}`; };
function setAct(a, b) { if (a === 'auto') { S.auto = !S.auto; save(); render(); } if (a === 'fix') { S.fix = +b.dataset.i; save(); render(); }
 const open = u => CAP.Browser ? CAP.Browser.open({ url: u }) : window.open(u, '_blank');
 if (a === 'priv') open('https://siirtehliyet-spec.github.io/soyma-ustasi-site/pdf/privacy.html'); if (a === 'mail') location.href = 'mailto:siirtehliyet@gmail.com?subject=PDF%20Ustas%C4%B1'; }

/* ---------- olay yönetimi ---------- */
const ACT = { img2pdf: imgAct, scan: imgAct, merge: mergeAct, pages: pagesAct, compress: compressAct, resize: resizeAct, tojpg: tojpgAct, number: numberAct, water: waterAct, edit: editAct, sign: editAct, tpl: tplAct, files: filesAct, set: setAct,
 tpls: (a, b) => { if (a === 'g') { P.g = b.dataset.v; render(); } } };
async function render() { theme(); if (cur === 'files') FILES = await dbAll(); app.innerHTML = (V[cur] || V.home)(); if ((cur === 'edit' || cur === 'sign') && ONE) drawStage(); banner(['home', 'tpls', 'files'].includes(cur)); }
app.addEventListener('click', async e => {
 const b = e.target.closest('[data-go],[data-a]'); if (!b) return; hap();
 if (b.dataset.go) { const g = b.dataset.go; if (['img2pdf', 'scan'].includes(g) && cur !== g) IMGS = []; const keep = { k: b.dataset.k }; if (['edit', 'sign'].includes(g)) keep.tool = g === 'sign' ? 'sign' : 'text'; go(g, keep); return; }
 try { await (ACT[cur] || (() => {}))(b.dataset.a, b); } catch (err) { busy(); console.error(err); toast('Bir sorun oluştu: ' + (err.message || err)); }
});
render(); adInit();
setInterval(() => { const d = new Date().getDay(); if (d !== render.d) { render.d = d; theme(); } }, 60000);
try { CAP.SplashScreen && CAP.SplashScreen.hide(); } catch (e) {}
