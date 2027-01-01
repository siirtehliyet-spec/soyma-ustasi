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
function theme() { const d = S.auto ? new Date().getDay() : (S.fix ?? 1); const R = document.documentElement; R.style.setProperty('--c', DAYS[d][2]);
 let dark = false; try { dark = S.th === 'dark' || (S.th !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) {} R.dataset.theme = dark ? 'dark' : 'light';
 try { CAP.StatusBar && CAP.StatusBar.setStyle({ style: dark ? 'DARK' : 'LIGHT' }); } catch (e) {} return d; }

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
 merge: '<rect x="3.5" y="3.5" width="11" height="11" rx="2.5"/><path d="M9.5 18.5v.5a2 2 0 0 0 2 2H19a2 2 0 0 0 2-2v-7.5a2 2 0 0 0-2-2h-.5"/>',
 cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8L20 18M8.5 16L20 6"/>',
 zip: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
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
 hl: '<path d="M4 20h7M14 4l6 6-9 9H5v-6z"/>',
 search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
 eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
 lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
 shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', ocr: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9h8M12 9v7"/>',
 ai: '<path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>', ask: '<path d="M4 5h16v11H9l-5 4z"/><path d="M10 9a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.3M12 14h0"/>',
 star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 speak: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 conv: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>', word: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M7.5 8l1.8 8 2.7-6 2.7 6 1.8-8"/>', xls: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l8 8M16 8l-8 8"/>', ppt: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V7h3.5a3 3 0 0 1 0 6H9"/>',
 form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h3M8 13h3M8 17h3"/><rect x="13" y="7" width="3" height="3"/><path d="M13.5 13.5l1 1 2-2"/>', stamp: '<path d="M9 13V9a3 3 0 1 1 6 0v4M5 13h14v4H5zM6 21h12"/>',
 pen: '<path d="M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>', grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
 full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', rename: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 20h6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
 split: '<rect x="4" y="3" width="7" height="18" rx="1.5"/><rect x="13" y="3" width="7" height="18" rx="1.5"/>', crop: '<path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14"/>', redact: '<rect x="3" y="5" width="18" height="4" rx="1" fill="currentColor"/><path d="M3 13h12M3 17h8"/><rect x="13" y="15" width="8" height="4" rx="1" fill="currentColor"/>',
 clean: '<path d="M14 3l7 7M4 20l9-9 3 3-6 6H4zM12.5 4.5l7 7"/>', sq: '<rect x="4" y="5" width="16" height="14" rx="1.5"/>', circ: '<circle cx="12" cy="12" r="8"/>', line: '<path d="M5 19L19 5"/>', arrow: '<path d="M5 19L19 5M10 5h9v9"/>'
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
function db() { return dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('pdfu', 2); r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('f')) d.createObjectStore('f', { keyPath: 'id' }); if (!d.objectStoreNames.contains('d')) d.createObjectStore('d', { keyPath: 'id' }); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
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
async function attAsk() { try { if (!AM || !AM.trackingAuthorizationStatus) return; for (let i = 0; i < 3; i++) { if (document.visibilityState !== 'visible') await new Promise(r => document.addEventListener('visibilitychange', r, { once: true })); await sleep(1200); const st = await AM.trackingAuthorizationStatus(); if (!st || st.status !== 'notDetermined') return; await AM.requestTrackingAuthorization(); const s2 = await AM.trackingAuthorizationStatus(); if (!s2 || s2.status !== 'notDetermined') return; } } catch (e) {} }
async function adInit() { if (!AM) return; try { await attAsk(); try { if (AM.requestConsentInfo) { const ci = await AM.requestConsentInfo(); if (ci && ci.isConsentFormAvailable && ci.status === 'REQUIRED' && AM.showConsentForm) await AM.showConsentForm(); } } catch (e) {} await AM.initialize({ maxAdContentRating: 'General' }); adOK = true; prep(); syncB(); } catch (e) {} }
function prep() { if (adOK) AM.prepareInterstitial({ adId: AD.inter }).then(() => interReady = true).catch(() => {}); }
function showInter() { uses++; if (!adOK || !interReady || uses % 2) return; interReady = false; setTimeout(() => AM.showInterstitial().catch(() => {}).then(() => setTimeout(prep, 1000)), 700); }
let bWant = false, bShown = false, bBusy = false;
function banner(on) { bWant = !!on; syncB(); }
function syncB() { if (!adOK || bBusy) return;
  if (bWant && !bShown) { bBusy = true; AM.showBanner({ adId: AD.banner, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: innerWidth >= 700 ? 0 : 76 }).then(() => { bShown = true; }).catch(() => {}).then(() => { bBusy = false; if (bWant !== bShown) syncB(); }); }
  else if (!bWant && bShown) { bBusy = true; AM.removeBanner().catch(() => {}).then(() => { bShown = false; bBusy = false; if (bWant !== bShown) syncB(); }); } }

/* ---------- yönlendirme ---------- */
let cur = 'home', P = {};
function go(r, p) { cur = r; P = p || {}; render(); scrollTo(0, 0); }
function tabs(on) { return `<nav class="tabs">${[['home', 'Araçlar', 'home'], ['tpls', 'Şablonlar', 'tpl'], ['files', 'Dosyalarım', 'files'], ['set', 'Ayarlar', 'gear']].map(t => `<button data-go="${t[0]}" class="${on === t[0] ? 'on' : ''}">${ic(t[2])}<span>${t[1]}</span></button>`).join('')}</nav>`; }
function nav(t, back) { return `<div class="nav"><button class="bk" data-go="${back || 'home'}" aria-label="Geri">${ic('back')}</button><h2>${esc(t)}</h2><span class="sp"></span></div>`; }
const greet = () => { const h = new Date().getHours(); return h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar'; };

const V = {};
/* ---------- yerel araçlar ---------- */
const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const PT = NATIVE && window.Capacitor.registerPlugin ? window.Capacitor.registerPlugin('PdfTools') : null;
let PTI = null; const ptInfo = async () => PTI || (PTI = PT ? await PT.info().catch(() => ({})) : {});
const fromB64 = s => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
const camDenied = e => { const m = String((e && (e.message || e.code)) || e || ''); if (/camera_denied/.test(m)) { toast('Kamera izni kapalı. Ayarlar › PDF Ustası › Kamera’yı aç.'); return true; } return false; };
const onlyApp = () => toast('Bu özellik iPhone/iPad uygulamasında çalışır');
const safeName = s => String(s).replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 80) || 'Belge';
const extOf = n => (String(n).match(/\.([a-z0-9]+)$/i) || [, 'pdf'])[1].toLowerCase();
const MIME = { pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', txt: 'text/plain', jpg: 'image/jpeg', png: 'image/png', zip: 'application/zip' };
const EXTC = { pdf: '#E5484D', docx: '#2B7CD3', xlsx: '#1D8F4E', pptx: '#D9532B', txt: '#8E8E93', jpg: '#AF52DE', png: '#AF52DE', zip: '#A2845E' };
function hist(name, act) { S.hist = S.hist || []; S.hist.push({ t: Date.now(), n: name, a: act || TITLE[cur] || '' }); if (S.hist.length > 120) S.hist = S.hist.slice(-120); save(); }
async function printBytes(bytes, name) { if (PT) { await PT.print({ data: b64(bytes), name }).catch(() => toast('Yazdırılamadı')); return; } const u = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); const w = window.open(u); if (!w) toast('Yazdırma uygulamada çalışır'); }
async function shareMany(files) { // [[bytes, name]]
 if (CAP.Filesystem && CAP.Share) { const urls = []; for (const [b, n] of files) urls.push((await CAP.Filesystem.writeFile({ path: n, data: b64(b), directory: 'CACHE' })).uri); await CAP.Share.share({ files: urls }).catch(() => {}); }
 else for (const [b, n] of files) await shareBytes(b, n, MIME[extOf(n)]);
}
async function shareText(t) { if (CAP.Share) await CAP.Share.share({ text: t }).catch(() => {}); else copyText(t); }
async function copyText(t) { try { await navigator.clipboard.writeText(t); toast('Kopyalandı'); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); toast('Kopyalandı'); } }
function askText(lbl, val, type) { return new Promise(res => { const o = sheet(`<div class="fld"><label>${lbl}</label>${type === 'area' ? `<textarea id="tx">${esc(val || '')}</textarea>` : `<input id="tx" autocomplete="off" type="${type || 'text'}" value="${esc(val || '')}">`}</div><div class="row"><button class="btn ln" data-a="c">Vazgeç</button><button class="btn" data-a="ok">Tamam</button></div>`, async a => { res(a === 'ok' ? o.querySelector('#tx').value.trim() : ''); return true; }); const t = o.querySelector('#tx'); setTimeout(() => { t.focus(); if (t.select && type !== 'area') t.select(); }, 120); t.addEventListener('keydown', e => { if (e.key === 'Enter' && type !== 'area') { res(t.value.trim()); o.remove(); } }); o.addEventListener('click', e => { if (e.target === o) res(''); }); }); }
function confirmBox(title, msg, okLabel, red) { return new Promise(res => sheet(`<h3 style="margin-top:0">${title}</h3><p class="muted">${msg}</p><div class="row"><button class="btn ln" data-a="c">Vazgeç</button><button class="btn" data-a="ok" ${red ? 'style="background:var(--r)"' : ''}>${okLabel || 'Tamam'}</button></div>`, async a => { res(a === 'ok'); return true; })); }
function menu(title, items) { // items: [[key, icon, label, red]]
 return new Promise(res => { const o = sheet(`${title ? `<h3 style="margin:0 0 12px;text-align:center;font-size:15px;color:var(--tx2);font-weight:500">${esc(title)}</h3>` : ''}<div class="list menu">${items.map(([k, i, l, r]) => `<button class="li ${r ? 'red' : ''}" data-a="${k}">${ic(i)}<span class="t">${l}</span></button>`).join('')}</div><button class="btn ln" data-a="__x" style="margin-top:10px">Vazgeç</button>`, async a => { res(a === '__x' ? null : a); return true; }); o.addEventListener('click', e => { if (e.target === o) res(null); }); });
}

/* ---------- PDF açma (şifreli dahil) ---------- */
async function loadAny(bytes, name) {
 try { return { bytes, doc: await loadPdf(bytes) }; } catch (e) { if (e.name !== 'PasswordException') throw e; }
 busy();
 for (let k = 0; k < 3; k++) {
  const pw = await askText(`“${esc(name || 'Belge')}” şifreli. Şifreyi gir`, '', 'password'); if (!pw) return null;
  busy('Açılıyor…');
  if (PT) { const r = await PT.decrypt({ data: b64(bytes), password: pw }).catch(() => null); if (r && r.data && !r.wrong) { const nb = fromB64(r.data); busy(); return { bytes: nb, doc: await loadPdf(nb), unlocked: true }; } }
  else { try { const doc = await pdfjs.getDocument({ data: bytes.slice(0), password: pw }).promise; busy(); return { bytes, doc, locked: true }; } catch (e) {} }
  busy(); toast('Şifre yanlış');
 }
 return null;
}
async function remember(bytes, name) { // açılan dosyayı "son kullanılanlara" ekle
 const all = await dbAll(); const ex = all.find(f => f.name === name && f.size === bytes.length);
 if (ex) { ex.t = Date.now(); await dbPut(ex); return ex.id; }
 const id = Date.now() + '' + Math.random().toString(36).slice(2, 6); await dbPut({ id, name, t: Date.now(), size: bytes.length, data: bytes, op: 1 }); return id;
}

/* ---------- çıktı ---------- */
async function done(bytes, name, extra, mime) {
 bytes = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
 mime = mime || MIME[extOf(name)] || 'application/pdf'; const isPdf = mime === 'application/pdf';
 const id = Date.now() + '' + Math.random().toString(36).slice(2, 6);
 await dbPut({ id, name, t: Date.now(), size: bytes.length, data: bytes }); hist(name);
 busy();
 sheet(`<div style="text-align:center"><div style="width:64px;height:64px;border-radius:50%;background:#34C759;color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 10px">${ic('check')}</div>
 <h3 style="margin:0 0 4px">${isPdf ? 'PDF hazır' : 'Dosya hazır'}</h3><p class="muted" style="margin:0 0 16px" id="dn">${esc(name)} · ${kb(bytes.length)}${extra ? '<br>' + extra : ''}</p></div>
 <div style="display:grid;gap:10px"><button class="btn" data-a="sh">Paylaş veya kaydet</button>${isPdf ? '<div class="row"><button class="btn ln" data-a="ac">Aç</button><button class="btn ln" data-a="pr">Yazdır</button></div>' : ''}<button class="btn ln" data-a="as">Farklı kaydet</button><button class="btn ln" data-a="x">Kapat</button></div>`,
 async (a, o) => {
  if (a === 'sh') await shareBytes(bytes, name, mime);
  if (a === 'ac') { viewOpen(bytes, name, id); return true; }
  if (a === 'pr') await printBytes(bytes, name);
  if (a === 'as') { const n = await askText('Yeni dosya adı', name.replace(/\.[^.]+$/, '')); if (n) { name = safeName(n) + '.' + extOf(name); await dbPut({ id, name, t: Date.now(), size: bytes.length, data: bytes }); o.querySelector('#dn').innerHTML = `${esc(name)} · ${kb(bytes.length)}`; await shareBytes(bytes, name, mime); } return false; }
  return a === 'x'; });
 showInter();
}

/* ---------- ana ekran ---------- */
const K = { blue: '#007AFF', green: '#34C759', orange: '#FF9500', red: '#FF3B30', purple: '#AF52DE', teal: '#30B0C7', indigo: '#5856D6', pink: '#FF2D55', mint: '#00C7BE', brown: '#A2845E', gray: '#8E8E93', yellow: '#FFB800', word: '#2B7CD3', excel: '#1D8F4E', ppt: '#D9532B' };
const TITLE = { view: 'PDF görüntüle', scan: 'Belge tara', edit: 'PDF düzenle', merge: 'PDF birleştir', pages: 'Sayfa düzenle', convert: 'Dönüştür', conv: 'Dönüştür', signs: 'İmza ve form', compress: 'Sıkıştır', smart: 'Akıllı araçlar', sec: 'Güvenlik', form: 'Form doldur', img2pdf: 'Resimden PDF', resize: 'Sayfa boyutu', number: 'Sayfa numarası', water: 'Filigran', tojpg: 'PDF\'ten resme', blank: 'Boş PDF', sign: 'İmza at', tpl: 'Şablon' };
const tl = (go, i, t, s, k, dk) => `<button class="tl" data-go="${go}" ${dk ? `data-k="${dk}"` : ''} data-s="${esc((t + ' ' + s).toLocaleLowerCase('tr'))}" style="--k:${k}"><div class="ico">${ic(i)}</div><div><b style="display:block">${t}</b><small style="display:block">${s}</small></div></button>`;
const sm = (go, i, t, k, dk) => `<button class="sm" data-go="${go}" ${dk ? `data-k="${dk}"` : ''} data-s="${esc(t.toLocaleLowerCase('tr'))}" style="--k:${k}"><div class="ico">${ic(i)}</div>${t}</button>`;
function fileRow(f, i, act) { const e = extOf(f.name); return `<div class="rc"><span class="fi" style="background:${EXTC[e] || '#8E8E93'}" data-a="${act}" data-i="${i}">${e.toUpperCase()}</span><span class="t" data-a="${act}" data-i="${i}"><b>${esc(f.name)}</b><small>${ago(f.t)} · ${kb(f.size)}</small></span><button class="more" data-a="fm" data-i="${i}" aria-label="Seçenekler">${ic('more')}</button></div>`; }
function ago(t) { const d = Date.now() - t, m = 60000, h = 60 * m, g = 24 * h; if (d < m) return 'Az önce'; if (d < h) return Math.floor(d / m) + ' dk önce'; if (d < g && new Date(t).getDate() === new Date().getDate()) return 'Bugün ' + new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); if (d < 2 * g) return 'Dün'; return new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }); }
V.home = () => `<div class="hd"><small>${greet()}</small><h1>PDF Ustası</h1></div><div class="wrap fade" style="padding-top:4px">
 <div class="srch">${ic('search')}<input id="hs" placeholder="Araç ara: birleştir, şifre, Word…" autocomplete="off"></div>
 <section class="hsec"><div class="lab">Belgelerinizi yönetin</div><div class="g2">
 ${tl('view', 'eye', 'PDF Aç', 'Görüntüle, ara, yazdır', K.red)}${tl('scan', 'scan', 'Belge Tara', 'Kamerayla PDF yap', K.blue)}
 ${tl('edit', 'edit', 'PDF Düzenle', 'Yazı, görsel, şekil', K.orange)}${tl('merge', 'merge', 'Birleştir', 'Birden fazla PDF', K.purple)}
 ${tl('pages', 'cut', 'Böl ve Sayfalar', 'Sırala, döndür, ayır', K.teal)}${tl('convert', 'conv', 'Dönüştür', 'Word, Excel, JPG', K.indigo)}
 ${tl('signs', 'sign', 'İmza ve Form', 'İmzala, kaşe, form', K.pink)}${tl('compress', 'zip', 'Sıkıştır', 'Boyutu küçült', K.green)}</div></section>
 <section class="hsec"><div class="lab">Akıllı araçlar</div><div class="g3">
 ${sm('smart', 'ocr', 'OCR (yazıya çevir)', K.indigo, 'ocr')}${sm('smart', 'text', 'Resimdeki yazı', K.blue, 'imgtext')}${sm('smart', 'ai', 'Özetle', K.purple, 'sum')}
 ${sm('smart', 'ask', 'PDF\'ye soru sor', K.pink, 'ask')}${sm('smart', 'star', 'Önemli noktalar', K.orange, 'points')}${sm('smart', 'globe', 'Çevir', K.teal, 'tr')}
 ${sm('smart', 'speak', 'Sesli oku', K.green, 'tts')}${sm('view', 'search', 'Kelime ara', K.gray)}${sm('smart', 'copy', 'Metni kopyala', K.brown, 'copy')}</div></section>
 <section class="hsec"><div class="lab">Dönüştür</div><div class="g3">
 ${sm('conv', 'word', 'PDF → Word', K.word, 'docx')}${sm('conv', 'xls', 'PDF → Excel', K.excel, 'xlsx')}${sm('conv', 'ppt', 'PDF → PowerPoint', K.ppt, 'pptx')}
 ${sm('conv', 'jpg', 'PDF → JPG', K.purple, 'jpg')}${sm('conv', 'jpg', 'PDF → PNG', K.pink, 'png')}${sm('conv', 'text', 'PDF → Metin', K.gray, 'txt')}
 ${sm('conv', 'word', 'Word → PDF', K.word, 'office')}${sm('conv', 'xls', 'Excel → PDF', K.excel, 'office')}${sm('conv', 'ppt', 'PowerPoint → PDF', K.ppt, 'office')}
 ${sm('img2pdf', 'img', 'Resimden PDF', K.blue)}${sm('blank', 'plus', 'Boş PDF oluştur', K.mint)}${sm('tpls', 'tpl', 'Şablonlar', K.brown)}</div></section>
 <section class="hsec"><div class="lab">Sayfa ve düzen</div><div class="g3">
 ${sm('pages', 'cut', 'Sayfaları düzenle', K.teal)}${sm('pages', 'split', 'PDF böl', K.orange, 'split')}${sm('pages', 'crop', 'Sayfa kırp', K.indigo, 'crop')}
 ${sm('resize', 'size', 'Sayfa boyutu', K.green)}${sm('number', 'num', 'Sayfa numarası', K.blue)}${sm('tojpg', 'jpg', 'Sayfaları resim yap', K.purple)}</div></section>
 <section class="hsec"><div class="lab">İmza ve form</div><div class="g3">
 ${sm('edit', 'sign', 'İmza at', K.pink, 'sign')}${sm('form', 'form', 'Form doldur', K.blue)}${sm('edit', 'stamp', 'Kaşe bas', K.red, 'stamp')}
 ${sm('signs', 'pen', 'İmza ve kaşelerim', K.purple)}${sm('edit', 'date', 'Tarih ekle', K.orange, 'date')}${sm('edit', 'check', 'Kutucuk işaretle', K.green, 'check')}</div></section>
 <section class="hsec"><div class="lab">Güvenlik</div><div class="g3">
 ${sm('sec', 'lock', 'Şifre koy', K.indigo, 'lock')}${sm('sec', 'unlock', 'Şifre kaldır', K.teal, 'unlock')}${sm('sec', 'shield', 'İzinler', K.green, 'perms')}
 ${sm('edit', 'redact', 'Karart', K.gray, 'redact')}${sm('water', 'water', 'Filigran', K.blue)}${sm('compress', 'clean', 'Bilgileri temizle', K.brown, 'meta')}</div></section>
 <section class="hsec">${FILES.length ? `<div class="lab" style="display:flex;justify-content:space-between;align-items:baseline">Son kullanılanlar<button data-go="files" style="font-size:15px;font-weight:400;color:var(--ct)">Tümü</button></div><div class="list">${FILES.slice(0, 5).map((f, i) => fileRow(f, i, 'fo')).join('')}</div>` : ''}</section>
 <p class="muted" style="text-align:center;margin:22px 0 6px">Dosyaların telefonundan çıkmaz. İnternetsiz de çalışır.</p></div>${tabs('home')}`;
function homeSearch() { const q = ($('#hs') || {}).value; if (q === undefined) return; const s = q.trim().toLocaleLowerCase('tr');
 document.querySelectorAll('.hsec').forEach(sec => { const ts = sec.querySelectorAll('[data-s]'); if (!ts.length) { sec.style.display = s ? 'none' : ''; return; } let any = false; ts.forEach(t => { const on = !s || t.dataset.s.includes(s); t.style.display = on ? '' : 'none'; if (on) any = true; }); sec.style.display = any ? '' : 'none'; }); }
async function homeAct(a, b) { const f = FILES[+b.dataset.i]; if (!f) return; if (a === 'fo') openStored(f); if (a === 'fm') fileMenu(f); }
function openStored(f) { if (extOf(f.name) === 'pdf') viewOpen(f.data, f.name, f.id); else shareBytes(f.data, f.name, MIME[extOf(f.name)]); }
async function fileMenu(f) {
 const pdf = extOf(f.name) === 'pdf';
 const a = await menu(f.name, [...(pdf ? [['open', 'eye', 'Aç'], ['tools', 'grid', 'Araçlarla aç']] : []), ['sh', 'share', 'Paylaş veya kaydet'], ...(pdf ? [['pr', 'print', 'Yazdır']] : []), ['ren', 'rename', 'Yeniden adlandır'], ['rm', 'trash', 'Sil', 1]]);
 if (a === 'open') viewOpen(f.data, f.name, f.id);
 if (a === 'tools') toolsFor(f.data, f.name);
 if (a === 'sh') shareBytes(f.data, f.name, MIME[extOf(f.name)]);
 if (a === 'pr') printBytes(f.data, f.name);
 if (a === 'ren') { const n = await askText('Yeni ad', f.name.replace(/\.[^.]+$/, '')); if (n) { f.name = safeName(n) + '.' + extOf(f.name); await dbPut(f); toast('Ad değiştirildi'); render(); } }
 if (a === 'rm') { if (await confirmBox('Silinsin mi?', esc(f.name) + ' bu cihazdan silinecek.', 'Sil', 1)) { await dbDel(f.id); render(); } }
}
async function toolsFor(bytes, name) {
 const a = await menu(name, [['edit', 'edit', 'PDF düzenle'], ['pages', 'cut', 'Sayfaları düzenle / böl'], ['sign', 'sign', 'İmza at'], ['form', 'form', 'Form doldur'], ['conv', 'conv', 'Dönüştür'], ['compress', 'zip', 'Sıkıştır'], ['ocr', 'ocr', 'OCR (yazıya çevir)'], ['sum', 'ai', 'Özetle / soru sor'], ['lock', 'lock', 'Şifre koy'], ['water', 'water', 'Filigran'], ['number', 'num', 'Sayfa numarası']]);
 if (!a) return; if (!await setOne(bytes, name)) return;
 const map = { edit: ['edit', { tool: 'text' }], pages: ['pages', {}], sign: ['edit', { tool: 'sign' }], form: ['form', {}], conv: ['convert', {}], compress: ['compress', {}], ocr: ['smart', { k: 'ocr' }], sum: ['smart', { k: 'sum' }], lock: ['sec', { k: 'lock' }], water: ['water', {}], number: ['number', {}] };
 const [g, p] = map[a]; go(g, p);
}

function mergeDrag() { document.querySelectorAll('.mr .dh').forEach(h => h.addEventListener('pointerdown', e => { e.preventDefault(); const row = h.closest('.mr'); const from = +row.dataset.i; const rows = [...document.querySelectorAll('.mr')]; let to = from; row.style.opacity = '.5';
 const mv = ev => { ev.preventDefault(); rows.forEach(r => r.style.boxShadow = ''); const t = rows.find(r => { const b = r.getBoundingClientRect(); return ev.clientY >= b.top && ev.clientY <= b.bottom; }); if (t) { to = +t.dataset.i; if (t !== row) t.style.boxShadow = `inset 0 ${to > from ? -3 : 3}px 0 var(--ct)`; } };
 const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); if (to !== from) { const [d] = DOCS.splice(from, 1); DOCS.splice(to, 0, d); } render(); };
 addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); })); }

/* ---------- tek PDF ile çalışan araçlar ---------- */
async function pickPdf(multiple) { return pick('application/pdf', multiple); }
let ONE = null;
async function setOne(bytes, name) {
 busy('Sayfalar hazırlanıyor…');
 try { const r = await loadAny(bytes, name); if (!r) { busy(); return false; }
  if (r.locked) toast('Bu PDF şifreli; düzenlemek için önce şifresini kaldır');
  const doc = r.doc, n = doc.numPages, thumbs = [];
  for (let i = 1; i <= Math.min(n, 300); i++) thumbs.push(await renderPage(doc, i, 220));
  ONE = { name: name.replace(/\.pdf$/i, ''), buf: r.bytes, n, doc, thumbs, sel: new Set(), rot: Array(n).fill(0), order: [...Array(n).keys()], locked: !!r.locked };
  ED = null; PG = null;
 } catch (e) { toast('PDF açılamadı. Dosya bozuk olabilir.'); ONE = null; }
 busy(); return !!ONE;
}
async function openOne() { const fs = await pickPdf(false); if (!fs.length) return false; const bytes = new Uint8Array(await readBuf(fs[0])); const ok = await setOne(bytes, fs[0].name); if (ok) remember(bytes, fs[0].name); return ok; }
const recentPick = act => { const pdfs = FILES.map((f, i) => [f, i]).filter(([f]) => extOf(f.name) === 'pdf').slice(0, 6); return pdfs.length ? `<div class="lab s">Son kullanılanlardan seç</div><div class="list">${pdfs.map(([f, i]) => fileRow(f, i, act).replace(/<button class="more"[\s\S]*?<\/button>/, '')).join('')}</div>` : ''; };
function needOne(title, inner) { if (!ONE) return nav(title) + `<div class="wrap fade"><div class="empty">${ic('files')}<p>Bir PDF dosyası seç.</p></div><button class="btn" data-a="open">PDF seç</button>${recentPick('rpick')}</div>`; return nav(title) + `<div class="wrap fade"><div class="card" style="display:flex;align-items:center;gap:10px"><span class="fi" style="width:30px;height:38px;border-radius:5px;background:#E5484D;flex:none"></span><span style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(ONE.name)}.pdf</b><small class="muted">${ONE.n} sayfa · ${kb(ONE.buf.length)}</small></span><button class="chip" data-a="open">Değiştir</button></div>${inner}</div>`; }
async function oneCommon(a, b) { if (a === 'open') { if (await openOne()) render(); return true; } if (a === 'rpick') { const f = FILES[+b.dataset.i]; if (f && await setOne(f.data, f.name)) render(); return true; } return false; }

/* ---------- PDF görüntüleyici ---------- */
let VW = { docs: [], cur: 0, z: 1, q: '', hits: [], hi: -1 };
async function viewOpen(bytes, name, id, keepRoute) {
 const ex = VW.docs.findIndex(d => d.name === name && d.size === bytes.length);
 if (ex >= 0) { VW.cur = ex; VW.hits = []; VW.q = ''; go('view'); return; }
 busy('Açılıyor…');
 try { const r = await loadAny(bytes, name); if (!r) { busy(); return; }
  const doc = r.doc, sizes = []; for (let i = 1; i <= doc.numPages; i++) { const v = (await doc.getPage(i)).getViewport({ scale: 1 }); sizes.push([v.width, v.height]); }
  VW.docs.push({ name: name.replace(/\.pdf$/i, ''), bytes: r.bytes, size: bytes.length, doc, n: doc.numPages, sizes, id, text: [] }); VW.cur = VW.docs.length - 1; VW.hits = []; VW.q = '';
  if (!id) remember(bytes, name);
 } catch (e) { toast('PDF açılamadı'); }
 busy(); go('view');
}
const vBase = () => Math.min(innerWidth >= 700 ? innerWidth - 270 : innerWidth - 20, 900);
V.view = () => { const d = VW.docs[VW.cur];
 if (!d) return nav('PDF aç') + `<div class="wrap fade"><div class="empty">${ic('eye')}<p>Görüntülemek istediğin PDF'leri seç. Birden fazla dosya açıp sekmelerle geçiş yapabilirsin.</p></div><button class="btn" data-a="add">PDF seç</button>${recentPick('vpick')}</div>`;
 const W = vBase() * VW.z;
 return `<div class="nav"><button class="bk" data-go="home" aria-label="Geri">${ic('back')}</button><h2 style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(d.name)}</h2><button class="act" data-a="menu" aria-label="Seçenekler">${ic('more')}</button></div>
 <div class="vtabs">${VW.docs.map((x, i) => `<button class="chip ${i === VW.cur ? 'on' : ''}" data-a="tab" data-i="${i}">${esc(x.name)}</button>`).join('')}<button class="chip" data-a="add">＋ Aç</button></div>
 <div class="vbar"><div class="srch">${ic('search')}<input id="vq" placeholder="Belgede ara" value="${esc(VW.q)}" enterkeyhint="search" autocomplete="off"></div>
 ${VW.q ? `<button class="ib" data-a="hp">‹</button><span class="muted" style="font-size:12px;min-width:40px;text-align:center">${VW.hits.length ? (VW.hi + 1) + '/' + VW.hits.length : '0'}</span><button class="ib" data-a="hn">›</button>` : `<button class="ib" data-a="zo" aria-label="Uzaklaştır">−</button><button class="ib" data-a="zi" aria-label="Yakınlaştır">+</button><button class="ib" data-a="full" aria-label="Tam ekran">${ic('full')}</button>`}</div>
 <div class="vw" id="vw">${d.sizes.map(([w, h], i) => `<div class="vp" data-p="${i}" style="width:${W}px;height:${W * h / w}px"><canvas></canvas>${VW.hits.filter(x => x.p === i).map(x => `<div class="hit ${VW.hits[VW.hi] === x ? 'cur' : ''}" style="left:${x.r[0] * 100}%;top:${x.r[1] * 100}%;width:${x.r[2] * 100}%;height:${x.r[3] * 100}%"></div>`).join('')}<div class="pn">${i + 1}</div></div>`).join('')}</div>
 <button class="vpg" data-a="goto" id="vpg">1 / ${d.n}</button>`;
};
let vObs = null;
function viewMount() { const d = VW.docs[VW.cur]; if (!d) return; if (vObs) vObs.disconnect(); const dpr = Math.min(devicePixelRatio || 1, 2.5);
 vObs = new IntersectionObserver(es => es.forEach(async e => { if (!e.isIntersecting) return; const el = e.target; if (el.dataset.r === String(VW.z)) return; el.dataset.r = String(VW.z); const i = +el.dataset.p; const w = Math.min(2600, el.clientWidth * dpr);
  try { const c = await renderPage(d.doc, i + 1, w); const cv = el.querySelector('canvas'); cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0); c.width = c.height = 0; } catch (er) {} }), { rootMargin: '700px 0px' });
 document.querySelectorAll('.vp').forEach(el => vObs.observe(el));
 const q = $('#vq'); if (q) q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); q.blur(); vSearch(q.value); } }), q.addEventListener('search', () => vSearch(q.value));
 const vw = $('#vw'); let g0 = 1;
 vw.addEventListener('gesturestart', e => { e.preventDefault(); g0 = VW.z; });
 vw.addEventListener('gesturechange', e => { e.preventDefault(); vw.style.transformOrigin = 'top center'; vw.style.transform = `scale(${Math.max(.5, Math.min(4, g0 * e.scale)) / VW.z})`; });
 vw.addEventListener('gestureend', e => { e.preventDefault(); vw.style.transform = ''; vZoom(Math.max(.5, Math.min(4, g0 * e.scale))); });
 vw.addEventListener('dblclick', () => vZoom(VW.z > 1.2 ? 1 : 2));
 vw.addEventListener('click', () => { if (document.body.classList.contains('full')) vFull(false); });
 vPageInd();
}
function vCurPage() { const els = [...document.querySelectorAll('.vp')]; const mid = innerHeight * .4; let best = 0; els.forEach((el, i) => { const r = el.getBoundingClientRect(); if (r.top < mid) best = i; }); return best; }
function vPageInd() { const d = VW.docs[VW.cur]; const e = $('#vpg'); if (d && e) e.textContent = `${vCurPage() + 1} / ${d.n}`; }
addEventListener('scroll', () => { if (cur === 'view') vPageInd(); }, { passive: true });
function vGoto(i, frac) { const el = document.querySelectorAll('.vp')[i]; if (!el) return; const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - 120 + (frac || 0) * r.height - (frac ? innerHeight * .3 : 0), behavior: 'smooth' }); }
async function vZoom(z) { const p = vCurPage(); VW.z = Math.round(z * 100) / 100; await render(); vGoto(p); }
function vFull(on) { document.body.classList.toggle('full', on); try { CAP.StatusBar && (on ? CAP.StatusBar.hide() : CAP.StatusBar.show()); } catch (e) {} if (on) toast('Çıkmak için sayfaya dokun'); }
async function pageText(doc, cache, i) { // {items:[{s,r:[x,y,w,h]}], str}
 if (cache[i]) return cache[i]; const p = await doc.getPage(i + 1); const vp = p.getViewport({ scale: 1 }); const tc = await p.getTextContent();
 const items = []; for (const it of tc.items) { if (!it.str) continue; const t = pdfjs.Util.transform(vp.transform, it.transform); const fh = Math.hypot(t[2], t[3]) || 10; const w = (it.width || 0) * vp.scale;
  items.push({ s: it.str, eol: it.hasEOL, fh, x: t[4], y: t[5], w, font: (tc.styles[it.fontName] || {}).fontFamily || '', r: [t[4] / vp.width, (t[5] - fh) / vp.height, w / vp.width, fh * 1.15 / vp.height] }); }
 const str = linesOf(items).map(l => l.text).join('\n');
 return cache[i] = { items, str, W: vp.width, H: vp.height };
}
function linesOf(items) { const its = items.filter(i => i.s.trim()).slice().sort((a, b) => a.y - b.y || a.x - b.x); const L = [];
 for (const it of its) { const l = L.find(l => Math.abs(l.y - it.y) < Math.max(2, Math.min(l.h, it.fh) * .5)); if (l) { l.items.push(it); l.h = Math.max(l.h, it.fh); } else L.push({ y: it.y, h: it.fh, items: [it] }); }
 L.sort((a, b) => a.y - b.y); for (const l of L) { l.items.sort((a, b) => a.x - b.x); let t = '', end = null; for (const it of l.items) { if (end !== null) { const gap = it.x - end; if (gap > it.fh * .18 && !t.endsWith(' ') && !it.s.startsWith(' ')) t += gap > it.fh * 2.2 ? '\t' : ' '; } t += it.s; end = it.x + it.w; } l.text = t.replace(/\s+$/, ''); l.x = l.items[0].x; l.right = end; }
 return L; }
async function docText(doc, cache, from) { const out = []; for (let i = from || 0; i < doc.numPages; i++) { busy(`Metin okunuyor ${i + 1}/${doc.numPages}…`); out.push((await pageText(doc, cache, i)).str); } busy(); return out; }
async function vSearch(q) { const d = VW.docs[VW.cur]; VW.q = q.trim(); VW.hits = []; VW.hi = -1; if (!VW.q) { render(); return; }
 const s = VW.q.toLocaleLowerCase('tr');
 for (let i = 0; i < d.n; i++) { busy(`Aranıyor ${i + 1}/${d.n}…`); const pt = await pageText(d.doc, d.text, i);
  for (const it of pt.items) { const low = it.s.toLocaleLowerCase('tr'); let k = low.indexOf(s); while (k >= 0) { const f0 = k / Math.max(1, it.s.length), f1 = Math.min(1, (k + s.length) / Math.max(1, it.s.length)); VW.hits.push({ p: i, r: [it.r[0] + it.r[2] * f0, it.r[1], Math.max(.01, it.r[2] * (f1 - f0)), it.r[3]] }); k = low.indexOf(s, k + 1); } } }
 busy(); if (VW.hits.length) VW.hi = 0; else { const all = (await docText(d.doc, d.text)).join(''); toast(all.trim() ? 'Bulunamadı' : 'Bu belgede aranabilir yazı yok. Önce OCR yap.'); }
 await render(); if (VW.hits.length) vGoto(VW.hits[0].p, VW.hits[0].r[1]); }
async function viewAct(a, b) { const d = VW.docs[VW.cur];
 if (a === 'add') { const fs = await pickPdf(true); for (const f of fs) await viewOpen(new Uint8Array(await readBuf(f)), f.name); return; }
 if (a === 'vpick') { const f = FILES[+b.dataset.i]; if (f) viewOpen(f.data, f.name, f.id); return; }
 if (!d) return;
 if (a === 'tab') { VW.cur = +b.dataset.i; VW.hits = []; VW.q = ''; await render(); scrollTo(0, 0); }
 if (a === 'zi') vZoom([.5, .75, 1, 1.25, 1.5, 2, 3, 4].find(z => z > VW.z + .01) || 4);
 if (a === 'zo') vZoom([4, 3, 2, 1.5, 1.25, 1, .75, .5].find(z => z < VW.z - .01) || .5);
 if (a === 'full') vFull(true);
 if (a === 'hn' || a === 'hp') { if (!VW.hits.length) { VW.q = ''; render(); return; } VW.hi = (VW.hi + (a === 'hn' ? 1 : -1) + VW.hits.length) % VW.hits.length; document.querySelectorAll('.hit').forEach(h => h.classList.remove('cur')); const h = VW.hits[VW.hi]; const all = [...document.querySelectorAll('.vp')[h.p].querySelectorAll('.hit')]; const k = VW.hits.filter(x => x.p === h.p).indexOf(h); if (all[k]) all[k].classList.add('cur'); vGoto(h.p, h.r[1]); const sp = document.querySelector('.vbar .muted'); if (sp) sp.textContent = `${VW.hi + 1}/${VW.hits.length}`; }
 if (a === 'goto') { const n = parseInt(await askText(`Sayfaya git (1–${d.n})`, String(vCurPage() + 1), 'number')); if (n >= 1 && n <= d.n) vGoto(n - 1); }
 if (a === 'menu') {
  const k = await menu(d.name, [['sh', 'share', 'Paylaş veya kaydet'], ['pr', 'print', 'Yazdır'], ['tools', 'grid', 'Araçlarla aç'], ['copy', 'copy', 'Metni kopyala'], ['tts', 'speak', 'Sesli oku'], ['sum', 'ai', 'Özetle / soru sor'], ['ren', 'rename', 'Yeniden adlandır'], ['goto', 'num', 'Sayfaya git'], ['close', 'close', 'Bu dosyayı kapat', 1]]);
  if (k === 'sh') shareBytes(d.bytes, d.name + '.pdf');
  if (k === 'pr') printBytes(d.bytes, d.name + '.pdf');
  if (k === 'tools') toolsFor(d.bytes, d.name + '.pdf');
  if (k === 'copy') textSheet(d.doc, d.text, d.name);
  if (k === 'tts') { const t = (await docText(d.doc, d.text, vCurPage())).join('\n'); speakSheet(t); }
  if (k === 'sum') { if (await setOne(d.bytes, d.name + '.pdf')) go('smart', { k: 'sum' }); }
  if (k === 'goto') viewAct('goto', b);
  if (k === 'ren') { const n = await askText('Yeni ad', d.name); if (n) { const nm = safeName(n); const all = await dbAll(); const f = all.find(x => x.id === d.id) || all.find(x => x.name === d.name + '.pdf' && x.size === d.size); if (f) { f.name = nm + '.pdf'; await dbPut(f); } d.name = nm; render(); toast('Ad değiştirildi'); } }
  if (k === 'close') { VW.docs.splice(VW.cur, 1); VW.cur = Math.max(0, VW.cur - 1); VW.hits = []; VW.q = ''; render(); }
 }
}
async function textSheet(doc, cache, name) { const t = (await docText(doc, cache)).map((s, i) => `— Sayfa ${i + 1} —\n${s}`).join('\n\n');
 if (!t.replace(/— Sayfa \d+ —/g, '').trim()) { if (await confirmBox('Yazı bulunamadı', 'Bu belge taranmış bir resim gibi görünüyor. Yazıları OCR ile tanıyalım mı?', 'OCR yap')) { const vd = VW.docs.find(x => x.doc === doc); if (vd ? await setOne(vd.bytes, vd.name + '.pdf') : true) go('smart', { k: 'ocr' }); } return; }
 sheet(`<div class="row" style="align-items:center;margin-bottom:10px"><b style="flex:3">${esc(name || 'Metin')}</b><button class="chip" data-a="x">Kapat</button></div><div class="txt">${esc(t)}</div><p class="muted" style="margin:8px 4px">Seçmek için yazıya basılı tut.</p><div class="row"><button class="btn ln" data-a="sh">Paylaş</button><button class="btn" data-a="cp">Tümünü kopyala</button></div>`, async a => { if (a === 'cp') copyText(t); if (a === 'sh') shareText(t); return a === 'x'; }); }
function speakStop() { if (PT) PT.stopSpeak().catch(() => {}); else try { speechSynthesis.cancel(); } catch (e) {} }
function speakStart(t, rate) { if (PT) PT.speak({ text: t, lang: 'tr-TR', rate: .5 * rate }).catch(() => {}); else { try { speechSynthesis.cancel(); const parts = t.match(/[^.!?\n]{1,220}[.!?\n]?/g) || [t]; for (const p of parts) { const u = new SpeechSynthesisUtterance(p); u.lang = 'tr-TR'; u.rate = rate; speechSynthesis.speak(u); } } catch (e) { toast('Sesli okuma desteklenmiyor'); } } }
function speakSheet(t) { if (!t.trim()) { toast('Okunacak yazı bulunamadı. Taranmış belgede önce OCR yap.'); return; } let rate = S.rate || 1; speakStart(t, rate);
 const o = sheet(`<div style="text-align:center"><div style="width:64px;height:64px;border-radius:50%;background:#34C759;color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 10px">${ic('speak')}</div><h3 style="margin:0 0 4px">Sesli okunuyor</h3><p class="muted">${t.length.toLocaleString('tr-TR')} karakter</p></div>
  <div class="seg" id="rt">${[.75, 1, 1.25, 1.5].map(r => `<button data-a="r" data-v="${r}" class="${r === rate ? 'on' : ''}">${String(r).replace('.', ',')}×</button>`).join('')}</div>
  <div class="row"><button class="btn ln" data-a="re">Baştan</button><button class="btn" data-a="st" style="background:var(--r)">Durdur</button></div>`, async (a, ov, b) => {
   if (a === 'r') { rate = +b.dataset.v; S.rate = rate; save(); ov.querySelectorAll('#rt button').forEach(x => x.classList.toggle('on', +x.dataset.v === rate)); speakStart(t, rate); return false; }
   if (a === 're') { speakStart(t, rate); return false; } speakStop(); return true; });
 o.addEventListener('click', e => { if (e.target === o) speakStop(); }); }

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
  if (scan && DS_OK) { try { const r = await DS.scan(); for (const b of (r.pages || [])) { const bl = await (await fetch('data:image/jpeg;base64,' + b)).blob(); IMGS.push({ f: P.f ?? true, doc: true, file: bl, url: URL.createObjectURL(bl) }); } render(); return; } catch (e) { if (camDenied(e)) return; /* yedek yola geç */ } }
  const fs = await pick('image/*', !scan, scan);
  if (!scan && (P.ac ?? true) && fs.length) busy('Sayfalar bulunuyor…');
  for (const f of fs) { if (scan) { let src; try { src = await loadBitmap(f); } catch (e) { toast('Fotoğraf açılamadı, tekrar dene'); continue; } const out = await cropEditor(src); if (!out) continue; const bl = await toBlob(out, 'image/jpeg', .9); IMGS.push({ f: P.f ?? true, doc: true, file: bl, url: URL.createObjectURL(bl) }); }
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

/* ---------- birleştir ---------- */
let DOCS = []; // merge
V.merge = () => nav('PDF birleştir') + `<div class="wrap fade">${DOCS.length ? `<div class="list">${DOCS.map((d, i) => `<div class="li mr" data-i="${i}"><span class="dh" style="width:30px;color:var(--tx2);touch-action:none;font-size:20px;cursor:grab" aria-label="Sürükle">≡</span><span class="t">${esc(d.name)}<small>${d.pages} sayfa · ${kb(d.size)}</small></span><button data-a="up" data-i="${i}" style="padding:6px">↑</button><button data-a="dn" data-i="${i}" style="padding:6px">↓</button><button data-a="rm" data-i="${i}" style="padding:6px;color:var(--r)">✕</button></div>`).join('')}</div>` : `<div class="empty">${ic('merge')}<p>Birleştirmek istediğin PDF dosyalarını seç.</p></div>`}
 <div style="display:grid;gap:10px;margin-top:14px"><button class="btn ln" data-a="add">PDF ekle</button><button class="btn" data-a="go" ${DOCS.length > 1 ? '' : 'disabled'}>Birleştir</button></div></div>`;
async function mergeAct(a, b) {
 const i = +b.dataset.i;
 if (a === 'add') { const fs = await pickPdf(true); busy('Okunuyor…'); for (const f of fs) { try { const buf = new Uint8Array(await readBuf(f)); const d = await PDFDocument.load(buf, { ignoreEncryption: true }); DOCS.push({ name: f.name, size: buf.length, pages: d.getPageCount(), buf }); } catch (e) { toast(f.name + ' açılamadı (şifreli olabilir)'); } } busy(); render(); }
 if (a === 'up' && i > 0) { [DOCS[i - 1], DOCS[i]] = [DOCS[i], DOCS[i - 1]]; render(); }
 if (a === 'dn' && i < DOCS.length - 1) { [DOCS[i + 1], DOCS[i]] = [DOCS[i], DOCS[i + 1]]; render(); }
 if (a === 'rm') { DOCS.splice(i, 1); render(); }
 if (a === 'go') { busy('Birleştiriliyor…'); const out = await PDFDocument.create(); for (const d of DOCS) { const src = await PDFDocument.load(d.buf, { ignoreEncryption: true }); (await out.copyPages(src, src.getPageIndices())).forEach(p => out.addPage(p)); } const bytes = await out.save(); DOCS = []; await done(bytes, 'Birlesik_' + stamp() + '.pdf'); render(); }
}

/* ---------- Sayfa yönetimi: sırala, döndür, kopyala, ekle, kırp, böl ---------- */
let PG = null, PGID = 1;
function pgInit() { if (PG && PG.of === ONE) return; PG = { of: ONE, extra: [], sel: new Set(), items: ONE.thumbs.map((t, i) => ({ id: PGID++, s: 'o', i, rot: 0, thumb: t, crop: null })) };
 for (let i = ONE.thumbs.length; i < ONE.n; i++) PG.items.push({ id: PGID++, s: 'o', i, rot: 0, thumb: null, crop: null }); }
V.pages = () => { if (ONE && ONE.locked) return needOne('Sayfa düzenle', `<p class="muted">Bu PDF şifreli. Önce şifresini kaldır.</p><button class="btn" data-go="sec" data-k="unlock">Şifreyi kaldır</button>`); if (ONE) pgInit(); return needOne('Sayfa düzenle ve böl', ONE ? pagesView() : ''); };
function pagesView() { const n = PG.sel.size;
 return `<p class="muted" style="margin:0 0 4px">Dokunarak seç. Sırayı değiştirmek için sayfaya basılı tutup sürükle.</p>
 <div class="pages" id="pgs">${PG.items.map((it, k) => `<div class="pg ${PG.sel.has(it.id) ? 'sel' : ''}" data-a="tog" data-id="${it.id}" data-k="${k}" style="-webkit-touch-callout:none">${it.s === 'b' ? '<div style="color:#bbb;font-size:12px">Boş sayfa</div>' : `<img draggable="false" src="${it.thumb ? it.thumb.toDataURL('image/jpeg', .7) : ''}" style="transform:rotate(${it.rot}deg);${it.crop ? `clip-path:inset(${it.crop[1] * 100}% ${it.crop[2] * 100}% ${it.crop[3] * 100}% ${it.crop[0] * 100}%)` : ''}">`}<div class="ctl"><button data-a="rot" data-id="${it.id}" aria-label="Döndür">↻</button><button data-a="dupl" data-id="${it.id}" aria-label="Kopyala">⧉</button><button data-a="rm1" data-id="${it.id}" aria-label="Sil">✕</button></div><div class="tick">✓</div><div class="n">${k + 1}</div></div>`).join('')}</div>
 <div class="chips" style="margin-bottom:12px"><button class="chip" data-a="all">${n === PG.items.length ? 'Seçimi kaldır' : 'Tümünü seç'}</button>
 ${n ? `<button class="chip" data-a="rots" data-v="270">↺ 90°</button><button class="chip" data-a="rots" data-v="90">↻ 90°</button><button class="chip" data-a="rots" data-v="180">180°</button><button class="chip" data-a="dups">Kopyala</button><button class="chip" data-a="dels" style="color:var(--r)">Sil (${n})</button>` : ''}
 <button class="chip" data-a="blank">＋ Boş sayfa</button><button class="chip" data-a="ins">＋ PDF / resim ekle</button><button class="chip" data-a="crop">Kırp</button><button class="chip" data-a="split">Böl ve dağıt</button></div>
 <div class="row"><button class="btn ln" data-a="ext" ${n ? '' : 'disabled'}>Seçilenleri yeni PDF yap</button><button class="btn" data-a="save">Kaydet (${PG.items.length} sayfa)</button></div>`; }
function pgAfter() { if (!PG.sel.size) return PG.items.length; let k = -1; PG.items.forEach((it, i) => { if (PG.sel.has(it.id)) k = i; }); return k + 1; }
function pgDrag() { const box = $('#pgs'); if (!box || box.dataset.b) return; box.dataset.b = 1; let t = null, dr = null;
 box.addEventListener('pointerdown', e => { const el = e.target.closest('.pg'); if (!el || e.target.closest('button')) return; const sx = e.clientX, sy = e.clientY;
  t = setTimeout(() => { const g = el.cloneNode(true); g.classList.add('ghost'); const r = el.getBoundingClientRect(); g.style.width = r.width + 'px'; g.style.height = r.height + 'px'; document.body.appendChild(g); el.classList.add('drag'); dr = { el, g, k: +el.dataset.k, ox: sx - r.left, oy: sy - r.top, to: +el.dataset.k }; hap(); g.style.left = sx - dr.ox + 'px'; g.style.top = sy - dr.oy + 'px'; }, 320);
  const mv = ev => { if (!dr) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) { clearTimeout(t); } return; } ev.preventDefault(); dr.g.style.left = ev.clientX - dr.ox + 'px'; dr.g.style.top = ev.clientY - dr.oy + 'px';
   const u = document.elementFromPoint(ev.clientX, ev.clientY); const tg = u && u.closest('#pgs .pg'); box.querySelectorAll('.pg').forEach(x => x.style.outline = ''); if (tg && tg !== dr.el) { dr.to = +tg.dataset.k; tg.style.outline = '3px dashed var(--ct)'; }
   if (ev.clientY > innerHeight - 60) scrollBy(0, 12); if (ev.clientY < 90) scrollBy(0, -12); };
  const up = () => { clearTimeout(t); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!dr) return; dr.g.remove(); const { k, to } = dr; dr = null; pgDrag.sup = Date.now();
   if (to !== k) { const [it] = PG.items.splice(k, 1); PG.items.splice(to, 0, it); } render(); };
  addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
 box.addEventListener('touchmove', e => { if (document.querySelector('.pg.ghost')) e.preventDefault(); }, { passive: false }); }
async function pgBuild(items) { const out = await PDFDocument.create(); const srcs = {};
 const src = async it => { const key = it.s === 'o' ? 'o' : 'x' + it.d; return srcs[key] || (srcs[key] = await PDFDocument.load(it.s === 'o' ? ONE.buf : PG.extra[it.d].buf, { ignoreEncryption: true })); };
 for (const it of items) { if (it.s === 'b') { out.addPage([it.w, it.h]); continue; }
  const s = await src(it); const [p] = await out.copyPages(s, [it.i]); const r0 = p.getRotation().angle || 0;
  if (it.crop) { const cb = p.getCropBox(); const R = ((r0 + it.rot) % 360 + 360) % 360; let [l, t, r, b] = it.crop; // ekranda görünen kenarları sayfanın kendi kenarlarına çevir
   if (R === 90) [l, t, r, b] = [it.crop[1], it.crop[2], it.crop[3], it.crop[0]]; else if (R === 180) [l, t, r, b] = [it.crop[2], it.crop[3], it.crop[0], it.crop[1]]; else if (R === 270) [l, t, r, b] = [it.crop[3], it.crop[0], it.crop[1], it.crop[2]];
   p.setCropBox(cb.x + cb.width * l, cb.y + cb.height * b, cb.width * (1 - l - r), cb.height * (1 - t - b)); }
  if (it.rot) p.setRotation(degrees((r0 + it.rot) % 360)); out.addPage(p); }
 return out.save(); }
function parseRanges(s, n) { const out = []; for (const part of s.split(/[,;]+/)) { const m = part.trim().match(/^(\d+)\s*(?:[-–]\s*(\d+))?$/); if (!m) continue; let a = +m[1], b = m[2] ? +m[2] : a; if (a > b) [a, b] = [b, a]; a = Math.max(1, a); b = Math.min(n, b); if (a <= b) out.push([...Array(b - a + 1).keys()].map(k => a - 1 + k)); } return out; }
async function pagesAct(a, b) {
 if (await oneCommon(a, b)) return; if (!PG) return; const id = +b.dataset.id; const it = PG.items.find(x => x.id === id);
 if (a === 'tog') { if (Date.now() - (pgDrag.sup || 0) < 400) return; PG.sel.has(id) ? PG.sel.delete(id) : PG.sel.add(id); render(); }
 if (a === 'rot' && it) { it.rot = (it.rot + 90) % 360; render(); }
 if (a === 'dupl' && it) { PG.items.splice(PG.items.indexOf(it) + 1, 0, { ...it, id: PGID++ }); render(); }
 if (a === 'rm1' && it) { PG.items = PG.items.filter(x => x !== it); PG.sel.delete(id); render(); }
 if (a === 'all') { PG.sel = PG.sel.size === PG.items.length ? new Set() : new Set(PG.items.map(x => x.id)); render(); }
 if (a === 'rots') { PG.items.forEach(x => { if (PG.sel.has(x.id)) x.rot = (x.rot + +b.dataset.v) % 360; }); render(); }
 if (a === 'dups') { const nw = []; PG.items.forEach(x => { nw.push(x); if (PG.sel.has(x.id)) nw.push({ ...x, id: PGID++ }); }); PG.items = nw; render(); }
 if (a === 'dels') { if (PG.sel.size >= PG.items.length) { toast('En az bir sayfa kalmalı'); return; } PG.items = PG.items.filter(x => !PG.sel.has(x.id)); PG.sel = new Set(); render(); }
 if (a === 'blank') { const ref = PG.items[Math.max(0, pgAfter() - 1)]; let w = 595.28, h = 841.89; if (ref && ref.s !== 'b') { try { const pj = await (ref.s === 'o' ? ONE.doc : PG.extra[ref.d].doc).getPage(ref.i + 1); const v = pj.getViewport({ scale: 1 }); w = v.width; h = v.height; } catch (e) {} } else if (ref) { w = ref.w; h = ref.h; }
  PG.items.splice(pgAfter(), 0, { id: PGID++, s: 'b', w, h, rot: 0 }); render(); }
 if (a === 'ins') { const fs = await pick('application/pdf,image/*', true); if (!fs.length) return; busy('Ekleniyor…'); let at = pgAfter(); const add = [];
  for (const f of fs) { let buf; if (/pdf/.test(f.type) || /\.pdf$/i.test(f.name)) buf = new Uint8Array(await readBuf(f)); else { const bmp = await loadBitmap(f, 2200); const d = await PDFDocument.create(); const jpg = await d.embedJpg(await canvasBytes(bmp, 'image/jpeg', .86)); const W = 595.28, H = 841.89, s = Math.min((W - 40) / bmp.width, (H - 40) / bmp.height); d.addPage([W, H]).drawImage(jpg, { x: (W - bmp.width * s) / 2, y: (H - bmp.height * s) / 2, width: bmp.width * s, height: bmp.height * s }); buf = await d.save(); }
   try { const doc = await loadPdf(buf); const k = PG.extra.push({ buf, doc }) - 1; for (let i = 1; i <= doc.numPages; i++) add.push({ id: PGID++, s: 'x', d: k, i: i - 1, rot: 0, thumb: await renderPage(doc, i, 220) }); } catch (e) { toast(f.name + ' eklenemedi'); } }
  PG.items.splice(at, 0, ...add); busy(); render(); }
 if (a === 'crop') pgCrop();
 if (a === 'split') pgSplit();
 if (a === 'save' || a === 'ext') { const list = a === 'ext' ? PG.items.filter(x => PG.sel.has(x.id)) : PG.items; if (!list.length) return; busy('Kaydediliyor…'); await done(await pgBuild(list), ONE.name + (a === 'ext' ? '_secilen' : '_duzenli') + '.pdf'); }
}
function pgCrop() { const targets = PG.sel.size ? PG.items.filter(x => PG.sel.has(x.id) && x.s !== 'b') : PG.items.filter(x => x.s !== 'b'); if (!targets.length) return; const ref = targets[0]; let c = ref.crop ? [...ref.crop] : [0, 0, 0, 0];
 const o = sheet(`<h3 style="margin:0 0 6px">Sayfayı kırp</h3><p class="muted" style="margin:0 0 10px">${PG.sel.size ? PG.sel.size + ' seçili sayfaya' : 'Tüm sayfalara'} uygulanır.</p><div style="position:relative;max-width:240px;margin:0 auto 12px;background:#fff"><img id="ci" src="${ref.thumb.toDataURL('image/jpeg', .8)}" style="width:100%;display:block;transform:rotate(${ref.rot}deg)"><div id="cr" style="position:absolute;border:2px solid var(--ct);box-shadow:0 0 0 999px rgba(0,0,0,.45)"></div></div>
  ${[['Sol', 0], ['Üst', 1], ['Sağ', 2], ['Alt', 3]].map(([l, i]) => `<div class="fld" style="margin-bottom:6px"><label>${l}: <span id="cv${i}">%${Math.round(c[i] * 100)}</span></label><input type="range" min="0" max="40" value="${Math.round(c[i] * 100)}" data-i="${i}" style="padding:0;border:0;background:none"></div>`).join('')}
  <div class="row"><button class="btn ln" data-a="rs">Sıfırla</button><button class="btn" data-a="ok">Uygula</button></div>`, async a => { if (a === 'rs') { c = [0, 0, 0, 0]; o.querySelectorAll('input[type=range]').forEach(r => r.value = 0); upd(); return false; } if (a === 'ok') { targets.forEach(t => t.crop = c.some(v => v) ? [...c] : null); render(); } return true; });
 const upd = () => { const r = o.querySelector('#cr'); Object.assign(r.style, { left: c[0] * 100 + '%', top: c[1] * 100 + '%', right: c[2] * 100 + '%', bottom: c[3] * 100 + '%' }); [0, 1, 2, 3].forEach(i => o.querySelector('#cv' + i).textContent = '%' + Math.round(c[i] * 100)); };
 o.querySelectorAll('input[type=range]').forEach(r => r.addEventListener('input', () => { c[+r.dataset.i] = +r.value / 100; upd(); })); upd(); }
function pgSplit() { let mode = 'each';
 const o = sheet(`<h3 style="margin:0 0 10px">Böl ve dağıt</h3>
  ${[['each', 'Her sayfa ayrı dosya', PG.items.length + ' dosya'], ['n', 'Her N sayfada bir böl', 'Örn. 2 sayfalık parçalar'], ['rng', 'Sayfa aralıklarına göre', 'Örn. 1-3, 4-6, 7'], ['half', 'İkiye böl', 'Ortadan iki dosya']].map(([k, t, s]) => `<button class="opt ${mode === k ? 'on' : ''}" data-a="m" data-v="${k}"><span>${t}</span><small>${s}</small></button>`).join('')}
  <div class="fld" id="fn" style="display:none"><label>Kaç sayfada bir?</label><input id="nn" type="number" min="1" value="2"></div>
  <div class="fld" id="fr" style="display:none"><label>Aralıklar (her biri ayrı dosya olur)</label><input id="rr" placeholder="1-3, 4-6, 7"></div>
  <button class="btn" data-a="go">Böl</button>`, async (a, ov, b) => {
   if (a === 'm') { mode = b.dataset.v; ov.querySelectorAll('.opt').forEach(x => x.classList.toggle('on', x.dataset.v === mode)); ov.querySelector('#fn').style.display = mode === 'n' ? '' : 'none'; ov.querySelector('#fr').style.display = mode === 'rng' ? '' : 'none'; return false; }
   if (a !== 'go') return true; const N = PG.items.length; let groups = [];
   if (mode === 'each') groups = PG.items.map((_, i) => [i]);
   if (mode === 'n') { const k = Math.max(1, parseInt(ov.querySelector('#nn').value) || 1); for (let i = 0; i < N; i += k) groups.push([...Array(Math.min(k, N - i)).keys()].map(j => i + j)); }
   if (mode === 'half') { const h = Math.ceil(N / 2); groups = [[...Array(h).keys()], [...Array(N - h).keys()].map(j => h + j)].filter(g => g.length); }
   if (mode === 'rng') { groups = parseRanges(ov.querySelector('#rr').value, N); if (!groups.length) { toast('Aralıkları 1-3, 4-6 gibi yaz'); return false; } }
   ov.remove(); const files = [];
   for (const [gi, g] of groups.entries()) { busy(`Parça ${gi + 1}/${groups.length}…`); const bytes = await pgBuild(g.map(i => PG.items[i])); const nm = `${ONE.name}_parca${gi + 1}${g.length > 1 ? `_s${g[0] + 1}-${g[g.length - 1] + 1}` : `_s${g[0] + 1}`}.pdf`; files.push([bytes, nm]); await dbPut({ id: Date.now() + '' + gi + Math.random().toString(36).slice(2, 5), name: nm, t: Date.now(), size: bytes.length, data: bytes }); }
   busy(); hist(`${files.length} parça`, 'PDF böl');
   sheet(`<div style="text-align:center"><div style="width:64px;height:64px;border-radius:50%;background:#34C759;color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 10px">${ic('check')}</div><h3 style="margin:0 0 4px">${files.length} dosya hazır</h3><p class="muted">Hepsi Dosyalarım'a da kaydedildi.</p></div><div style="display:grid;gap:10px"><button class="btn" data-a="sh">Hepsini paylaş / kaydet</button><button class="btn ln" data-a="x">Kapat</button></div>`, async a2 => { if (a2 === 'sh') await shareMany(files); return a2 === 'x'; });
   showInter(); return true; }); }

/* Sıkıştır ve optimize et */
const CMP = [['low', 'Düşük boyut', 'en küçük dosya', 1.1, .45], ['mid', 'Orta (önerilen)', 'dengeli', 1.5, .62], ['high', 'Yüksek kalite', 'net görünüm', 2, .8], ['2mb', 'En fazla 2 MB', 'e-Devlet ve başvurular', 0, 0], ['custom', 'Özel ayar', 'kaliteyi kendin seç', 0, 0], ['lossless', 'Kayıpsız optimize', 'metin seçilebilir kalır', 0, 0], ['meta', 'Yalnızca bilgileri temizle', 'yazar, program, tarih', 0, 0]];
V.compress = () => needOne('Sıkıştır ve optimize et', ONE ? CMP.map(c => `<button class="opt ${(P.cm || 'mid') === c[0] ? 'on' : ''}" data-a="cm" data-v="${c[0]}"><span>${c[1]}</span><small>${c[2]}</small></button>`).join('')
 + ((P.cm || 'mid') === 'custom' ? `<div class="card"><div class="fld"><label>Görsel kalitesi: <b id="cqv">%${P.cq || 60}</b></label><input type="range" id="cq" min="20" max="95" value="${P.cq || 60}" style="padding:0;border:0;background:none"></div><div class="fld" style="margin:0"><label>Çözünürlük: <b id="crv">${P.cr || 150} dpi</b></label><input type="range" id="cr2" min="72" max="300" step="6" value="${P.cr || 150}" style="padding:0;border:0;background:none"></div></div>` : '')
 + `<div class="card"><div class="row" style="align-items:center;margin-bottom:12px"><span style="flex:1">Gereksiz bilgileri temizle<br><small class="muted">Yazar, program adı, gizli metadata</small></span><button class="sw ${P.meta ?? true ? 'on' : ''}" data-a="meta" style="flex:none"></button></div><div class="row" style="align-items:center"><span style="flex:1">Sayfa boyutunu A4'e getir<br><small class="muted">Farklı boyuttaki sayfaları eşitler</small></span><button class="sw ${P.a4 ? 'on' : ''}" data-a="a4" style="flex:none"></button></div></div>
 <p class="muted">${['lossless', 'meta'].includes(P.cm) ? 'Sayfalar olduğu gibi kalır, metin seçilebilir.' : 'Sıkıştırma sayfaları görüntüye çevirir. Metin seçilebilir olmaktan çıkar ama görünüm aynı kalır.'}</p><button class="btn" data-a="go">${P.cm === 'meta' ? 'Temizle' : 'Sıkıştır'}</button>` : '');
async function rasterize(scale, q) { const src = ONE.doc; const out = await PDFDocument.create();
 for (let i = 1; i <= ONE.n; i++) { busy(`Sayfa ${i}/${ONE.n}…`); const p = await src.getPage(i); const v = p.getViewport({ scale: 1 }); const c = await renderPage(src, i, v.width * scale);
  const jpg = await out.embedJpg(await canvasBytes(c, 'image/jpeg', q)); const pg = out.addPage([v.width, v.height]); pg.drawImage(jpg, { x: 0, y: 0, width: v.width, height: v.height }); c.width = c.height = 0; }
 return out.save(); }
async function cleanMeta(bytes, a4) { const d = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false }); let out = d;
 if (a4) { out = await PDFDocument.create({ updateMetadata: false }); const emb = await out.embedPages(d.getPages()); emb.forEach(e => { const land = e.width > e.height; const W = land ? 841.89 : 595.28, H = land ? 595.28 : 841.89; const s = Math.min(W / e.width, H / e.height); out.addPage([W, H]).drawPage(e, { x: (W - e.width * s) / 2, y: (H - e.height * s) / 2, width: e.width * s, height: e.height * s }); }); }
 if (P.meta ?? true) { out.setTitle(''); out.setAuthor(''); out.setSubject(''); out.setKeywords([]); out.setCreator('PDF Ustası'); out.setProducer('PDF Ustası'); try { out.catalog.delete(window.PDFLib.PDFName.of('Metadata')); } catch (e) {} }
 return out.save({ useObjectStreams: true }); }
async function compressAct(a, b) {
 if (await oneCommon(a, b)) return; if (a === 'cm') { P.cm = b.dataset.v; render(); } if (a === 'meta') { P.meta = !(P.meta ?? true); render(); } if (a === 'a4') { P.a4 = !P.a4; render(); }
 if (a === 'go') { const m = P.cm || 'mid'; let bytes; if (m === 'custom') { P.cq = +$('#cq').value; P.cr = +$('#cr2').value; }
  if (ONE.locked) { toast('Şifreli PDF önce şifresi kaldırılmalı'); return; }
  if (m === '2mb') { const tries = [[1.5, .6], [1.2, .5], [1, .42], [.85, .35], [.7, .3], [.6, .25]]; for (const t of tries) { bytes = await rasterize(t[0], t[1]); if (bytes.length <= 2 * 1048576) break; } }
  else if (m === 'custom') bytes = await rasterize(P.cr / 72, P.cq / 100);
  else if (m === 'lossless' || m === 'meta') { busy('Optimize ediliyor…'); bytes = ONE.buf; }
  else { const c = CMP.find(x => x[0] === m); bytes = await rasterize(c[3], c[4]); }
  if ((P.meta ?? true) || P.a4 || m === 'lossless' || m === 'meta') { busy('Temizleniyor…'); bytes = await cleanMeta(bytes, P.a4); }
  const before = ONE.buf.length, after = bytes.length, pct = Math.round((1 - after / before) * 100);
  await done(bytes, ONE.name + (m === 'meta' ? '_temiz' : '_kucuk') + '.pdf', `${kb(before)} → ${kb(after)}${pct > 0 ? ` · %${pct} küçüldü` : ''}`); }
}
V.compress.mount = () => { const q = $('#cq'), r = $('#cr2'); if (q) q.oninput = () => { $('#cqv').textContent = '%' + q.value; P.cq = +q.value; }; if (r) r.oninput = () => { $('#crv').textContent = r.value + ' dpi'; P.cr = +r.value; }; };

/* Sayfa boyutu */
const SIZES = { A4: [595.28, 841.89], A5: [419.53, 595.28], A3: [841.89, 1190.55], Letter: [612, 792] };
V.resize = () => needOne('Sayfa boyutu', ONE ? `<div class="chips" style="margin-bottom:12px">${Object.keys(SIZES).map(s => `<button class="chip ${(P.sz || 'A4') === s ? 'on' : ''}" data-a="sz" data-v="${s}">${s}</button>`).join('')}</div>
 <div class="chips" style="margin-bottom:16px">${['Dikey', 'Yatay'].map(s => `<button class="chip ${(P.or || 'Dikey') === s ? 'on' : ''}" data-a="or" data-v="${s}">${s}</button>`).join('')}</div><button class="btn" data-a="go">Uygula</button>` : '');
async function resizeAct(a, b) {
 if (await oneCommon(a, b)) return; if (a === 'sz') { P.sz = b.dataset.v; render(); } if (a === 'or') { P.or = b.dataset.v; render(); }
 if (a === 'go') { busy('Uygulanıyor…'); let [W, H] = SIZES[P.sz || 'A4']; if ((P.or || 'Dikey') === 'Yatay') [W, H] = [H, W];
  const src = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const out = await PDFDocument.create(); const emb = await out.embedPages(src.getPages());
  emb.forEach(e => { const s = Math.min(W / e.width, H / e.height); const pg = out.addPage([W, H]); pg.drawPage(e, { x: (W - e.width * s) / 2, y: (H - e.height * s) / 2, width: e.width * s, height: e.height * s }); });
  await done(await out.save(), `${ONE.name}_${P.sz || 'A4'}.pdf`); }
}

/* PDF'ten resme */
V.tojpg = () => needOne('PDF\'ten resme', ONE ? `<p class="muted">Her sayfa ayrı bir JPG resmi olarak kaydedilir.</p><button class="btn" data-a="go">Resimlere çevir (${ONE.n})</button>` : '');
async function tojpgAct(a, b) {
 if (await oneCommon(a, b)) return;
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
 if (await oneCommon(a, b)) return; if (a === 'nf') { P.nf = b.dataset.v; render(); }
 if (a === 'go') { busy('Ekleniyor…'); const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const f = await d.embedFont(StandardFonts.Helvetica); const ps = d.getPages();
  ps.forEach((p, i) => { const t = (P.nf || '1 / N') === '1' ? `${i + 1}` : (P.nf === 'Sayfa 1' ? `Sayfa ${i + 1}` : `${i + 1} / ${ps.length}`); const { width } = p.getSize(); const tw = f.widthOfTextAtSize(t, 10); p.drawText(t, { x: (width - tw) / 2, y: 18, size: 10, font: f, color: rgb(.35, .35, .35) }); });
  await done(await d.save(), ONE.name + '_numarali.pdf'); }
}
function textPng(text, px, color, opts = {}) { const c = document.createElement('canvas'); const x = c.getContext('2d'); const font = `${opts.bold ? '700 ' : '500 '}${px}px -apple-system, system-ui, sans-serif`; x.font = font; const w = Math.ceil(x.measureText(text).width) + 8; c.width = w; c.height = Math.ceil(px * 1.35); x.font = font; x.fillStyle = color; x.textBaseline = 'middle'; x.fillText(text, 4, c.height / 2); return c; }
V.water = () => needOne('Filigran', ONE ? `<div class="fld"><label>Filigran yazısı</label><input id="wt" value="${esc(P.wt || 'GİZLİ')}" maxlength="40"></div><button class="btn" data-a="go">Ekle</button>` : '');
async function waterAct(a, b) {
 if (await oneCommon(a, b)) return;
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

/* ---------- PDF düzenle: yazı, görsel, şekil, kalem, karartma ---------- */
let ED = null;
const ETOOLS = [['text', 'Yazı', 'text'], ['etext', 'Metni düzenle', 'edit'], ['sign', 'İmza', 'sign'], ['stamp', 'Kaşe', 'stamp'], ['image', 'Görsel', 'img'], ['rect', 'Kare', 'sq'], ['ellipse', 'Daire', 'circ'], ['line', 'Çizgi', 'line'], ['arrow', 'Ok', 'arrow'], ['ink', 'Kalem', 'pen'], ['hl', 'Fosforlu', 'hl'], ['white', 'Beyaz kapat', 'eraser'], ['redact', 'Karart', 'redact'], ['date', 'Tarih', 'date'], ['num', 'Numara', 'num'], ['check', 'İşaret', 'check']];
const DRAG = ['rect', 'ellipse', 'line', 'arrow', 'ink', 'hl', 'white', 'redact'];
const TEXTY = ['text', 'date', 'num', 'check'];
const FONTS = { sans: '-apple-system, "Helvetica Neue", Arial, sans-serif', serif: '"Times New Roman", Georgia, serif', mono: 'Menlo, "Courier New", monospace', hand: '"Snell Roundhand", "Bradley Hand", "Segoe Script", cursive' };
const FONTN = { sans: 'Sans', serif: 'Serif', mono: 'Daktilo', hand: 'El yazısı' };
const COLORS = ['#111111', '#E5484D', '#007AFF', '#34C759', '#FF9500', '#AF52DE', '#FFFFFF'];
const HINT = { text: 'Yazı eklemek istediğin yere dokun.', etext: 'Değiştirmek istediğin yazının üstüne dokun.', sign: 'İmzanın gideceği yere dokun.', stamp: 'Kaşenin gideceği yere dokun.', image: 'Görselin gideceği yere dokun.', rect: 'Parmağınla sürükleyerek kare çiz.', ellipse: 'Sürükleyerek daire çiz.', line: 'Sürükleyerek çizgi çiz.', arrow: 'Sürükleyerek ok çiz.', ink: 'Parmağınla serbest çiz.', hl: 'Vurgulanacak alanı sürükle.', white: 'Kapatılacak alanı sürükle (dokunursan küçük kutu).', redact: 'Gizlenecek alanı sürükle. Kaydedince altındaki bilgi kalıcı silinir.', date: 'Tarihin gideceği yere dokun.', num: 'Numaranın gideceği yere dokun.', check: 'İşaretin gideceği yere dokun.' };
let MID = 1;
function edInit() {
 if (ED && ED.of === ONE) return;
 ED = { of: ONE, page: 0, marks: [], sel: null, hist: [], fut: [], cache: {}, num: 1, st: { font: 'sans', fs: .026, color: '#111111', b: 0, i: 0, u: 0, lw: .004, stroke: '#E5484D', fill: 0 } };
 loadDraft();
}
V.edit = () => { if (ONE && ONE.locked) return needOne('PDF düzenle', `<p class="muted">Bu PDF şifreli. Düzenlemek için önce şifresini kaldır.</p><button class="btn" data-go="sec" data-k="unlock">Şifreyi kaldır</button>`); if (ONE) edInit(); return needOne('PDF düzenle', ONE ? editView() : ''); };
V.sign = () => { P.tool = P.tool || 'sign'; return V.edit(); };
function edAR(p) { const t = ONE.thumbs[p]; return t ? t.height / t.width : 1.414; }
function editView() {
 const p = ED.page, tool = P.tool || 'text', s = selM();
 return `<div class="tools">${ETOOLS.map(t => `<button class="${tool === t[0] ? 'on' : ''}" data-a="tool" data-v="${t[0]}">${ic(t[2])}${t[1]}</button>`).join('')}</div>
 <div class="props" id="props">${propsBar(tool, s)}</div>
 <p class="muted" style="margin:0 0 4px">${s ? 'Taşımak için sürükle, köşeden büyüt. ✕ siler, ✎ düzenler.' : HINT[tool]}</p>
 <div class="stage" id="stage" style="aspect-ratio:1/${edAR(p)}"><canvas id="pgc"></canvas><div class="ly" id="ly"></div></div>
 <div class="row" style="align-items:center;margin-bottom:12px"><button class="btn ln" data-a="prev" ${p ? '' : 'disabled'}>Önceki</button><button style="flex:.6;text-align:center" data-a="pgo">${p + 1} / ${ONE.n}</button><button class="btn ln" data-a="next" ${p < ONE.n - 1 ? '' : 'disabled'}>Sonraki</button></div>
 <div class="row"><button class="btn ln" data-a="undo" ${ED.hist.length ? '' : 'disabled'}>↶ Geri al</button><button class="btn ln" data-a="redo" ${ED.fut.length ? '' : 'disabled'}>İleri al ↷</button><button class="btn" data-a="save" ${ED.marks.length ? '' : 'disabled'}>Kaydet</button></div>`;
}
function propsBar(tool, s) {
 const kind = s ? s.t : tool; const st = s || ED.st;
 if (['text', 'etext', 'date', 'num'].includes(kind)) return Object.keys(FONTS).map(f => `<button class="${st.font === f ? 'on' : ''}" data-a="pf" data-v="${f}" style="font-family:${FONTS[f]}">${FONTN[f]}</button>`).join('') +
  `<button data-a="ps" data-v="-">A−</button><button data-a="ps" data-v="+">A+</button><button class="${st.b ? 'on' : ''}" data-a="pb" style="font-weight:700">K</button><button class="${st.i ? 'on' : ''}" data-a="pi" style="font-style:italic">İ</button><button class="${st.u ? 'on' : ''}" data-a="pu" style="text-decoration:underline">A</button>` + COLORS.map(c => `<button class="cl ${st.color === c ? 'on' : ''}" data-a="pc" data-v="${c}" style="background:${c}"></button>`).join('');
 if (['rect', 'ellipse', 'line', 'arrow', 'ink'].includes(kind)) return COLORS.map(c => `<button class="cl ${st.stroke === c ? 'on' : ''}" data-a="pk" data-v="${c}" style="background:${c}"></button>`).join('') + `<button data-a="pw" data-v="-">İnce</button><button data-a="pw" data-v="+">Kalın</button>` + (['rect', 'ellipse'].includes(kind) ? `<button class="${st.fill ? 'on' : ''}" data-a="pfill">Dolgulu</button>` : '');
 if (s) return `<button data-a="dup">⧉ Çoğalt</button><button data-a="del" style="color:var(--r)">Sil</button>`;
 return '';
}
const selM = () => ED && ED.marks.find(m => m.id === ED.sel);
function snap() { return ED.marks.map(m => ({ ...m, box: { ...m.box }, pts: m.pts && m.pts.map(p => [...p]) })); }
function commit(pre) { ED.hist.push(pre || snap()); if (ED.hist.length > 60) ED.hist.shift(); ED.fut = []; saveDraftSoon(); }
let drawTok = 0;
async function drawStage() {
 const c = $('#pgc'); if (!c || !ONE || !ED) return; const p = ED.page, E0 = ED, tok = ++drawTok;
 if (!ED.cache[p]) { const big = await renderPage(ONE.doc, p + 1, Math.min(1500, Math.max(900, innerWidth * 2.2))); E0.cache[p] = big; }
 if (tok !== drawTok || ED !== E0 || ED.page !== p || !c.isConnected) return;
 const big = ED.cache[p]; c.width = big.width; c.height = big.height; c.getContext('2d').drawImage(big, 0, 0);
 drawMarks(); bindStage();
}
function drawMarks() {
 const ly = $('#ly'); if (!ly) return; const R = ly.getBoundingClientRect(); const dpr = Math.min(2.5, devicePixelRatio || 1);
 ly.innerHTML = ''; for (const m of ED.marks.filter(m => m.p === ED.page)) {
  const el = document.createElement('div'); el.className = 'mk2' + (m.id === ED.sel ? ' sel' : ''); el.dataset.id = m.id;
  Object.assign(el.style, { left: m.box.x * 100 + '%', top: m.box.y * 100 + '%', width: m.box.w * 100 + '%', height: m.box.h * 100 + '%' });
  const c = markCanvas(m, R.width * dpr, R.height * dpr); el.appendChild(c);
  if (m.id === ED.sel) el.insertAdjacentHTML('beforeend', `<div class="hz" data-h="z"></div><div class="hx" data-h="x">✕</div>${TEXTY.includes(m.t) && m.t !== 'check' ? '<div class="he" data-h="e">✎</div>' : ''}`);
  ly.appendChild(el); }
}
function markCanvas(m, PW, PH) { const c = document.createElement('canvas'); c.width = Math.max(2, Math.round(m.box.w * PW)); c.height = Math.max(2, Math.round(m.box.h * PH)); paintMark(c.getContext('2d'), m, c.width, c.height, PW); return c; }
function fontOf(m, PW) { return `${m.i ? 'italic ' : ''}${m.b ? 700 : 400} ${m.fs * PW}px ${FONTS[m.font] || FONTS.sans}`; }
function paintMark(x, m, w, h, PW) {
 x.lineCap = x.lineJoin = 'round';
 if (TEXTY.includes(m.t)) { x.font = fontOf(m, PW); x.fillStyle = m.color; x.textBaseline = 'top'; const lh = m.fs * PW * 1.28; const lines = String(m.text).split('\n');
  lines.forEach((l, k) => { const y = m.fs * PW * .12 + k * lh; x.fillText(l, m.fs * PW * .12, y); if (m.u) { const tw = x.measureText(l).width; x.fillRect(m.fs * PW * .12, y + m.fs * PW * 1.02, tw, Math.max(1, m.fs * PW * .07)); } }); return; }
 if (m.img) { x.drawImage(m.img, 0, 0, w, h); return; }
 const lw = Math.max(1, (m.lw || .004) * PW); x.lineWidth = lw; x.strokeStyle = m.stroke || '#E5484D'; x.fillStyle = m.stroke || '#E5484D';
 if (m.t === 'white') { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); return; }
 if (m.t === 'redact') { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); return; }
 if (m.t === 'hl') { x.fillStyle = 'rgba(255,214,10,.45)'; x.fillRect(0, 0, w, h); return; }
 if (m.t === 'rect') { if (m.fill) { x.globalAlpha = .25; x.fillRect(lw / 2, lw / 2, w - lw, h - lw); x.globalAlpha = 1; } x.strokeRect(lw / 2, lw / 2, w - lw, h - lw); return; }
 if (m.t === 'ellipse') { x.beginPath(); x.ellipse(w / 2, h / 2, Math.max(1, w / 2 - lw / 2), Math.max(1, h / 2 - lw / 2), 0, 0, 7); if (m.fill) { x.globalAlpha = .25; x.fill(); x.globalAlpha = 1; } x.stroke(); return; }
 const P2 = (m.pts || []).map(([a, b]) => [lw + a * (w - 2 * lw), lw + b * (h - 2 * lw)]);
 if (m.t === 'ink') { x.beginPath(); P2.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); return; }
 if (m.t === 'line' || m.t === 'arrow') { const [[x1, y1], [x2, y2]] = P2; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke();
  if (m.t === 'arrow') { const an = Math.atan2(y2 - y1, x2 - x1), L = lw * 4.5; x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - L * Math.cos(an - .45), y2 - L * Math.sin(an - .45)); x.lineTo(x2 - L * Math.cos(an + .45), y2 - L * Math.sin(an + .45)); x.closePath(); x.fill(); } }
}
function textBox(m) { // yazıya göre kutuyu ayarla (genişlik sayfa genişliğine, yükseklik sayfa yüksekliğine göre)
 const PW = 1000, c = document.createElement('canvas').getContext('2d'); c.font = fontOf(m, PW); const lines = String(m.text).split('\n'); const w = Math.max(...lines.map(l => c.measureText(l).width)) + m.fs * PW * .3;
 const h = (lines.length * 1.28 + .25) * m.fs * PW; m.box.w = w / PW; m.box.h = h / (PW * edAR(m.p)); }
function newText(p, x, y, text, over) { const m = { id: MID++, p, t: 'text', text, font: ED.st.font, fs: ED.st.fs, color: ED.st.color, b: ED.st.b, i: ED.st.i, u: ED.st.u, box: { x, y, w: .1, h: .03 }, ...(over || {}) }; textBox(m); return m; }
let stageBound = null;
function bindStage() {
 const ly = $('#ly'); if (!ly || stageBound === ly) return; stageBound = ly;
 let act = null;
 const pos = e => { const r = ly.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
 ly.addEventListener('pointerdown', e => {
  const [x, y] = pos(e); const mk = e.target.closest('.mk2'); const h = e.target.dataset.h; const tool = P.tool || 'text';
  if (mk) { const m = ED.marks.find(q => q.id === +mk.dataset.id); if (!m) return;
   if (h === 'x') { const pre = snap(); ED.marks = ED.marks.filter(q => q !== m); ED.sel = null; commit(pre); render(); return; }
   if (h === 'e') { editTextMark(m); return; }
   ED.sel = m.id; act = { k: h === 'z' ? 'z' : 'mv', m, x0: x, y0: y, b0: { ...m.box }, fs0: m.fs, pre: snap(), moved: false }; ly.setPointerCapture(e.pointerId); drawMarks(); refreshProps(); e.preventDefault(); return; }
  if (ED.sel) { ED.sel = null; drawMarks(); refreshProps(); if (!DRAG.includes(tool)) return; }
  if (DRAG.includes(tool)) { const st = ED.st; const m = { id: MID++, p: ED.page, t: tool, box: { x, y, w: 0, h: 0 }, stroke: st.stroke, lw: tool === 'hl' ? .004 : st.lw, fill: st.fill };
   if (tool === 'ink') m.raw = [[x, y]]; act = { k: 'new', m, x0: x, y0: y, pre: snap() }; ED.marks.push(m); ly.setPointerCapture(e.pointerId); e.preventDefault(); return; }
  act = { k: 'tap', x0: x, y0: y };
 });
 ly.addEventListener('pointermove', e => { if (!act) return; const [x, y] = pos(e);
  if (act.k === 'mv') { const dx = x - act.x0, dy = y - act.y0; if (Math.abs(dx) + Math.abs(dy) > .004) act.moved = true; act.m.box.x = Math.min(1 - act.b0.w * .3, Math.max(-act.b0.w * .7, act.b0.x + dx)); act.m.box.y = Math.min(1 - act.b0.h * .3, Math.max(-act.b0.h * .7, act.b0.y + dy)); moveEl(act.m); }
  if (act.k === 'z') { act.moved = true; const m = act.m, b0 = act.b0; let w = Math.max(.02, b0.w + (x - act.x0)), hh = Math.max(.01, b0.h + (y - act.y0));
   if (m.img || TEXTY.includes(m.t)) { const k = Math.max(w / b0.w, .1); w = b0.w * k; hh = b0.h * k; if (TEXTY.includes(m.t)) m.fs = act.fs0 * k; }
   m.box.w = w; m.box.h = hh; drawMarks(); }
  if (act.k === 'new') { const m = act.m; if (m.t === 'ink') { m.raw.push([x, y]); inkBox(m); } else if (m.t === 'line' || m.t === 'arrow') { lineBox(m, act.x0, act.y0, x, y); } else { m.box = { x: Math.min(x, act.x0), y: Math.min(y, act.y0), w: Math.abs(x - act.x0), h: Math.abs(y - act.y0) }; } drawMarks(); }
 });
 const end = async e => { if (!act) return; const a = act; act = null; const [x, y] = pos(e);
  if (a.k === 'mv' || a.k === 'z') { if (a.moved) commit(a.pre); drawMarks(); return; }
  if (a.k === 'new') { const m = a.m; const tiny = m.box.w < .015 && m.box.h < .01;
   if (tiny) { if (['white', 'redact', 'hl'].includes(m.t)) m.box = { x: a.x0 - .12, y: a.y0 - .015, w: .24, h: .03 }; else if (m.t === 'rect' || m.t === 'ellipse') m.box = { x: a.x0 - .08, y: a.y0 - .05, w: .16, h: .1 }; else { ED.marks = ED.marks.filter(q => q !== m); drawMarks(); return; } }
   if (m.t === 'line' || m.t === 'arrow') { if (Math.hypot(x - a.x0, y - a.y0) < .01) lineBox(m, a.x0 - .1, a.y0, a.x0 + .1, a.y0); }
   delete m.raw; commit(a.pre); ED.sel = DRAG.includes(m.t) && m.t !== 'ink' ? m.id : null; render(); return; }
  if (a.k === 'tap' && Math.hypot(x - a.x0, y - a.y0) < .02) await place(x, y);
 };
 ly.addEventListener('pointerup', end); ly.addEventListener('pointercancel', () => { act = null; drawMarks(); });
}
function moveEl(m) { const el = document.querySelector(`.mk2[data-id="${m.id}"]`); if (el) { el.style.left = m.box.x * 100 + '%'; el.style.top = m.box.y * 100 + '%'; } }
function inkBox(m) { const xs = m.raw.map(p => p[0]), ys = m.raw.map(p => p[1]); const pad = .006; const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(.012, Math.max(...xs) - x0 + pad), h = Math.max(.012, Math.max(...ys) - y0 + pad); m.box = { x: x0, y: y0, w, h }; m.pts = m.raw.map(([a, b]) => [(a - x0 - pad) / Math.max(1e-4, w - 2 * pad), (b - y0 - pad) / Math.max(1e-4, h - 2 * pad)]); }
function lineBox(m, x1, y1, x2, y2) { const pad = .008; const x0 = Math.min(x1, x2) - pad, y0 = Math.min(y1, y2) - pad, w = Math.abs(x2 - x1) + 2 * pad, h = Math.abs(y2 - y1) + 2 * pad; m.box = { x: x0, y: y0, w, h }; const n = (a, b, L) => L > 2 * pad + 1e-4 ? (a - b - pad) / (L - 2 * pad) : .5; m.pts = [[n(x1, x0, w), n(y1, y0, h)], [n(x2, x0, w), n(y2, y0, h)]]; }
function refreshProps() { const p = $('#props'); if (p) p.innerHTML = propsBar(P.tool || 'text', selM()); }
async function editTextMark(m) { const t = await askText('Yazıyı düzenle', m.text, 'area'); if (!t) return; const pre = snap(); m.text = t; textBox(m); commit(pre); render(); }
const todayStr = () => today();
async function place(fx, fy) {
 const k = P.tool || 'text', pre = snap(); let add = [];
 if (k === 'text') { const t = await askText('Eklenecek yazı', '', 'area'); if (!t) return; add.push(newText(ED.page, fx, fy, t)); }
 if (k === 'date') add.push(newText(ED.page, fx, fy, todayStr(), { t: 'date' }));
 if (k === 'num') { const t = await askText('Numara', String(ED.num)); if (!t) return; ED.num = (parseInt(t) || ED.num) + 1; add.push(newText(ED.page, fx, fy, t, { t: 'num' })); }
 if (k === 'check') add.push(newText(ED.page, fx, fy, '✓', { t: 'check', b: 1, fs: .04, color: ED.st.color === '#111111' ? '#0b1f4a' : ED.st.color }));
 if (k === 'sign') { const r = await sigPick(); if (!r) return; const w = .28, h = w * r.img.height / r.img.width / edAR(ED.page); add.push({ id: MID++, p: ED.page, t: 'sign', img: r.img, box: { x: fx - w / 2, y: fy - h / 2, w, h } }); if (r.date) add.push(newText(ED.page, fx - w / 2, fy + h / 2 + .004, todayStr(), { t: 'date', fs: .018 })); }
 if (k === 'stamp') { const img = await stampPick(); if (!img) return; const w = .24, h = w * img.height / img.width / edAR(ED.page); add.push({ id: MID++, p: ED.page, t: 'stamp', img, box: { x: fx - w / 2, y: fy - h / 2, w, h } }); }
 if (k === 'image') { const fs = await pick('image/*', false); if (!fs.length) return; const img = await loadBitmap(fs[0], 1800); const w = .45, h = w * img.height / img.width / edAR(ED.page); add.push({ id: MID++, p: ED.page, t: 'image', img, box: { x: fx - w / 2, y: fy - h / 2, w, h } }); }
 if (k === 'etext') { const pt = await pageText(ONE.doc, ONE.text || (ONE.text = []), ED.page); const it = pt.items.filter(i => i.s.trim()).find(i => fx >= i.r[0] - .01 && fx <= i.r[0] + i.r[2] + .01 && fy >= i.r[1] - .008 && fy <= i.r[1] + i.r[3] + .008);
  if (!it) { toast('Burada düzenlenebilir yazı yok. Taranmış belgede Yazı aracını kullan.'); return; }
  const t = await askText('Yazıyı değiştir', it.s); if (t === '' || t === it.s) return; const fsz = it.fh / pt.W; const font = /serif/i.test(it.font) && !/sans/i.test(it.font) ? 'serif' : /mono|courier/i.test(it.font) ? 'mono' : 'sans';
  add.push({ id: MID++, p: ED.page, t: 'white', box: { x: it.r[0] - .003, y: it.r[1] - .002, w: it.r[2] + .006, h: it.r[3] + .004 } });
  const m = newText(ED.page, it.r[0] - fsz * .12 * 1000 / 1000, it.r[1] - fsz * .1 / edAR(ED.page), t, { fs: fsz * .97, font, color: '#111111', b: 0, i: 0, u: 0 }); add.push(m); }
 if (!add.length) return; ED.marks.push(...add); ED.sel = add[add.length - 1].id; commit(pre); hap(); render();
}
async function editAct(a, b) {
 if (await oneCommon(a, b)) { ED = null; return; }
 if (!ED) return; const s = selM();
 if (a === 'tool') { P.tool = b.dataset.v; ED.sel = null; render(); }
 if (a === 'prev' && ED.page > 0) { ED.page--; ED.sel = null; render(); } if (a === 'next' && ED.page < ONE.n - 1) { ED.page++; ED.sel = null; render(); }
 if (a === 'pgo') { const n = parseInt(await askText(`Sayfaya git (1–${ONE.n})`, String(ED.page + 1), 'number')); if (n >= 1 && n <= ONE.n) { ED.page = n - 1; ED.sel = null; render(); } }
 if (a === 'undo' && ED.hist.length) { ED.fut.push(snap()); ED.marks = ED.hist.pop(); ED.sel = null; saveDraftSoon(); render(); }
 if (a === 'redo' && ED.fut.length) { ED.hist.push(snap()); ED.marks = ED.fut.pop(); ED.sel = null; saveDraftSoon(); render(); }
 if (a === 'del' && s) { const pre = snap(); ED.marks = ED.marks.filter(m => m !== s); ED.sel = null; commit(pre); render(); }
 if (a === 'dup' && s) { const pre = snap(); const c = { ...s, id: MID++, box: { ...s.box, x: s.box.x + .03, y: s.box.y + .03 }, pts: s.pts && s.pts.map(p => [...p]) }; ED.marks.push(c); ED.sel = c.id; commit(pre); render(); }
 const tgt = s || ED.st, pre = s ? snap() : null; let ch = true;
 if (a === 'pf') tgt.font = b.dataset.v; else if (a === 'ps') tgt.fs = Math.max(.008, Math.min(.2, tgt.fs * (b.dataset.v === '+' ? 1.15 : .87))); else if (a === 'pb') tgt.b = tgt.b ? 0 : 1; else if (a === 'pi') tgt.i = tgt.i ? 0 : 1; else if (a === 'pu') tgt.u = tgt.u ? 0 : 1; else if (a === 'pc') tgt.color = b.dataset.v;
 else if (a === 'pk') tgt.stroke = b.dataset.v; else if (a === 'pw') tgt.lw = Math.max(.0015, Math.min(.03, (tgt.lw || .004) * (b.dataset.v === '+' ? 1.4 : .7))); else if (a === 'pfill') tgt.fill = tgt.fill ? 0 : 1; else ch = false;
 if (ch) { if (s) { if (TEXTY.includes(s.t)) textBox(s); commit(pre); drawMarks(); } refreshProps(); }
 if (a === 'save') await edSave();
}
async function edSave() {
 if (!ED.marks.length) return; busy('Kaydediliyor…'); await sleep(20);
 const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const pages = d.getPages(); const by = {};
 for (const m of ED.marks) (by[m.p] = by[m.p] || []).push(m);
 let red = false;
 for (const p of Object.keys(by).map(Number).sort((a, b) => b - a)) {
  const ms = by[p]; const pj = await ONE.doc.getPage(p + 1); const vp = pj.getViewport({ scale: 1 });
  if (ms.some(m => m.t === 'redact') || (pj.rotate % 360) !== 0) { red = red || ms.some(m => m.t === 'redact');
   const c = await renderPage(ONE.doc, p + 1, vp.width * 2.5); const x = c.getContext('2d');
   for (const m of ms) { const mc = markCanvas(m, c.width, c.height); x.drawImage(mc, m.box.x * c.width, m.box.y * c.height, mc.width, mc.height); }
   const jpg = await d.embedJpg(await canvasBytes(c, 'image/jpeg', .9)); const np = d.insertPage(p, [vp.width, vp.height]); np.drawImage(jpg, { x: 0, y: 0, width: vp.width, height: vp.height }); d.removePage(p + 1); c.width = c.height = 0; continue; }
  for (const m of ms) { const sc = 3; const mc = markCanvas(m, vp.width * sc, vp.height * sc); const png = await d.embedPng(await canvasBytes(mc, 'image/png'));
   const [x1, y1] = vp.convertToPdfPoint(m.box.x * vp.width, (m.box.y + m.box.h) * vp.height), [x2, y2] = vp.convertToPdfPoint((m.box.x + m.box.w) * vp.width, m.box.y * vp.height);
   pages[p].drawImage(png, { x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1) }); }
 }
 const out = await d.save(); const name = ONE.name.replace(/_duzenlendi$/, '') + '_duzenlendi.pdf'; clearTimeout(draftT); await delDraft(); const keepPage = ED.page, keepSt = ED.st;
 // kaydedilen yeni hali ekrana getir: eski düzenleme ekranda kalmasın
 await setOne(new Uint8Array(out), name); if (ONE) { ED = { of: ONE, page: Math.min(keepPage, ONE.n - 1), marks: [], sel: null, hist: [], fut: [], cache: {}, num: 1, st: keepSt }; }
 await done(out, name, red ? 'Karartılan alanların altındaki bilgiler kalıcı olarak silindi.' : ''); render();
}
/* taslak: otomatik kaydetme */
const draftKey = () => ONE ? ONE.name + '|' + ONE.buf.length : '';
let draftT = 0; function saveDraftSoon() { clearTimeout(draftT); draftT = setTimeout(saveDraft, 600); }
async function saveDraft() { if (!ED || !ONE) return; const k = draftKey(); if (!ED.marks.length) { delDraft(); return; }
 const ms = ED.marks.map(m => { const o = { ...m }; if (m.img) { o.src = m.img.toDataURL(m.t === 'image' ? 'image/jpeg' : 'image/png', .85); delete o.img; } return o; });
 try { const d = await db(); d.transaction('d', 'readwrite').objectStore('d').put({ id: k, ms, t: Date.now() }); } catch (e) {} }
async function delDraft() { try { const d = await db(); d.transaction('d', 'readwrite').objectStore('d').delete(draftKey()); } catch (e) {} }
async function loadDraft() { try { const d = await db(); const r = await new Promise(res => { const q = d.transaction('d').objectStore('d').get(draftKey()); q.onsuccess = () => res(q.result); q.onerror = () => res(null); });
  if (!r || !r.ms || !r.ms.length || !ED) return; for (const m of r.ms) { if (m.src) { m.img = await new Promise(res => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); res(c); }; im.onerror = () => res(null); im.src = m.src; }); delete m.src; } m.id = MID++; }
  const E0 = ED; if (!await confirmBox('Yarım kalan düzenleme', 'Bu PDF’te kaydetmediğin bir düzenleme var. Geri yüklensin mi?', 'Geri yükle')) { await delDraft(); return; }
  if (ED !== E0) return; ED.marks = r.ms.filter(m => !m.src); if (cur === 'edit' || cur === 'sign') render(); } catch (e) {} }

/* ---------- imza ve kaşe kütüphanesi ---------- */
function dataImg(src) { return new Promise(res => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); res(c); }; im.onerror = () => res(null); im.src = src; }); }
function sigPick() { return new Promise(res => { let date = !!S.sigDate; const list = S.sigs || [];
 const o = sheet(`<h3 style="margin:0 0 10px">İmza seç</h3>${list.length ? `<div class="sigs">${list.map((s, i) => `<button data-a="use" data-i="${i}"><img src="${s}"><span class="x" data-a="rm" data-i="${i}">✕</span></button>`).join('')}</div>` : '<p class="muted">Kayıtlı imzan yok. Bir kez çiz, sonra hep kullan.</p>'}
  <div class="card" style="display:flex;align-items:center;gap:10px;padding:12px 14px"><span style="flex:1">Altına tarih ekle<br><small class="muted">${today()}</small></span><button class="sw ${date ? 'on' : ''}" data-a="dt"></button></div>
  <button class="btn" data-a="new">${ic('pen')} Yeni imza çiz</button>`, async (a, ov, b) => {
   if (a === 'dt') { date = !date; S.sigDate = date; save(); b.classList.toggle('on', date); return false; }
   if (a === 'rm') { list.splice(+b.dataset.i, 1); S.sigs = list; save(); setTimeout(() => sigPick().then(res), 30); return true; }
   if (a === 'use') { res({ img: await dataImg(list[+b.dataset.i]), date }); return true; }
   if (a === 'new') { ov.remove(); const c = await signPad(); if (!c) { res(null); return true; } list.unshift(c.toDataURL('image/png')); S.sigs = list.slice(0, 8); save(); res({ img: c, date }); return true; }
   return true; });
 o.addEventListener('click', e => { if (e.target === o) res(null); }); }); }
function stampDraw(o) { const round = o.shape !== 'rect'; const c = document.createElement('canvas'); c.width = round ? 600 : 760; c.height = round ? 600 : 360; const x = c.getContext('2d'); x.strokeStyle = x.fillStyle = o.color; x.textAlign = 'center'; x.textBaseline = 'middle';
 const L = [o.l1, o.l2, o.l3].map(s => (s || '').trim()).filter(Boolean);
 if (round) { x.lineWidth = 12; x.beginPath(); x.arc(300, 300, 286, 0, 7); x.stroke(); x.lineWidth = 4; x.beginPath(); x.arc(300, 300, 252, 0, 7); x.stroke();
  const top = (o.l1 || '').toLocaleUpperCase('tr'); x.font = '700 46px "Helvetica Neue", Arial, sans-serif'; const ch = [...top]; const span = Math.min(Math.PI * 1.25, ch.length * .19); ch.forEach((cc, i) => { const an = -Math.PI / 2 - span / 2 + (i + .5) * span / ch.length; x.save(); x.translate(300 + Math.cos(an) * 205, 300 + Math.sin(an) * 205); x.rotate(an + Math.PI / 2); x.fillText(cc, 0, 0); x.restore(); });
  x.font = '700 54px "Helvetica Neue", Arial, sans-serif'; x.fillText((o.l2 || '').slice(0, 16), 300, 300); x.font = '500 34px "Helvetica Neue", Arial, sans-serif'; x.fillText((o.l3 || '').slice(0, 24), 300, 380); if (o.star) x.fillText('★', 300, 225); }
 else { x.lineWidth = 10; x.strokeRect(10, 10, 740, 340); x.lineWidth = 3; x.strokeRect(30, 30, 700, 300); const fs = [58, 40, 34]; L.forEach((l, i) => { x.font = `${i ? 500 : 700} ${fs[i]}px "Helvetica Neue", Arial, sans-serif`; x.fillText(l.slice(0, 30), 380, 180 + (i - (L.length - 1) / 2) * 82); }); }
 // mürekkep dokusu
 const d = x.getImageData(0, 0, c.width, c.height); for (let i = 3; i < d.data.length; i += 4) if (d.data[i] && Math.random() < .08) d.data[i] = d.data[i] * .45; x.putImageData(d, 0, 0); return c; }
function stampMaker() { return new Promise(res => { const o = { shape: 'round', color: '#1F3FA8', l1: 'Firma adı', l2: 'ONAYLI', l3: today(), star: 1 };
 const ov = sheet(`<h3 style="margin:0 0 10px">Kaşe oluştur</h3><div style="background:#fff;border-radius:12px;padding:10px;text-align:center"><canvas id="stp" style="max-width:220px;max-height:160px"></canvas></div>
  <div class="seg" style="margin-top:12px">${[['round', 'Yuvarlak'], ['rect', 'Dikdörtgen']].map(([k, l]) => `<button data-a="sh" data-v="${k}" class="${o.shape === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="props">${['#1F3FA8', '#C8102E', '#5B2A86', '#111111', '#0B6B3A'].map(c => `<button class="cl" data-a="co" data-v="${c}" style="background:${c}"></button>`).join('')}</div>
  <div class="fld"><label>Üst yazı (firma / kurum)</label><input id="s1" value="${esc(o.l1)}"></div><div class="fld"><label>Orta yazı</label><input id="s2" value="${esc(o.l2)}"></div><div class="fld"><label>Alt yazı</label><input id="s3" value="${esc(o.l3)}"></div>
  <div class="row"><button class="btn ln" data-a="c">Vazgeç</button><button class="btn" data-a="ok">Kaydet</button></div>`, async (a, v, b) => {
   if (a === 'sh') { o.shape = b.dataset.v; v.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x.dataset.v === o.shape)); draw(); return false; }
   if (a === 'co') { o.color = b.dataset.v; draw(); return false; }
   if (a === 'ok') { read(); res(stampDraw(o)); return true; } res(null); return true; });
 const read = () => { o.l1 = ov.querySelector('#s1').value; o.l2 = ov.querySelector('#s2').value; o.l3 = ov.querySelector('#s3').value; };
 const draw = () => { read(); const c = stampDraw(o), t = ov.querySelector('#stp'); t.width = c.width; t.height = c.height; t.getContext('2d').drawImage(c, 0, 0); };
 ov.querySelectorAll('input').forEach(i => i.addEventListener('input', draw)); draw(); ov.addEventListener('click', e => { if (e.target === ov) res(null); }); }); }
async function stampFromPhoto() { const fs = await pick('image/*', false); if (!fs.length) return null; const src = await loadBitmap(fs[0], 900); const x = src.getContext('2d'); const d = x.getImageData(0, 0, src.width, src.height);
 for (let i = 0; i < d.data.length; i += 4) { const r = d.data[i], g = d.data[i + 1], bb = d.data[i + 2]; const l = (r + g + bb) / 3; const sat = Math.max(r, g, bb) - Math.min(r, g, bb); d.data[i + 3] = l > 200 && sat < 40 ? 0 : Math.min(255, (255 - l) * 1.6 + sat); }
 x.putImageData(d, 0, 0); return trim(src); }
function stampPick() { return new Promise(res => { const list = S.stamps || [];
 const o = sheet(`<h3 style="margin:0 0 10px">Kaşe seç</h3>${list.length ? `<div class="sigs">${list.map((s, i) => `<button data-a="use" data-i="${i}"><img src="${s}"><span class="x" data-a="rm" data-i="${i}">✕</span></button>`).join('')}</div>` : '<p class="muted">Kayıtlı kaşen yok.</p>'}
  <div class="row"><button class="btn ln" data-a="ph">Fotoğraftan</button><button class="btn" data-a="new">Kaşe oluştur</button></div>`, async (a, ov, b) => {
   if (a === 'rm') { list.splice(+b.dataset.i, 1); S.stamps = list; save(); setTimeout(() => stampPick().then(res), 30); return true; }
   if (a === 'use') { res(await dataImg(list[+b.dataset.i])); return true; }
   if (a === 'new' || a === 'ph') { ov.remove(); const c = a === 'new' ? await stampMaker() : await stampFromPhoto(); if (c) { list.unshift(c.toDataURL('image/png')); S.stamps = list.slice(0, 8); save(); } res(c); return true; }
   return true; });
 o.addEventListener('click', e => { if (e.target === o) res(null); }); }); }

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

/* ---------- Dönüştür ---------- */
V.convert = () => nav('Dönüştür') + `<div class="wrap fade"><div class="lab s">PDF'ten</div><div class="g3">
 ${sm('conv', 'word', 'Word (.docx)', K.word, 'docx')}${sm('conv', 'xls', 'Excel (.xlsx)', K.excel, 'xlsx')}${sm('conv', 'ppt', 'PowerPoint (.pptx)', K.ppt, 'pptx')}
 ${sm('conv', 'jpg', 'JPG resim', K.purple, 'jpg')}${sm('conv', 'jpg', 'PNG resim', K.pink, 'png')}${sm('conv', 'text', 'Metin (.txt)', K.gray, 'txt')}</div>
 <div class="lab s">PDF'e</div><div class="g3">${sm('conv', 'word', 'Word → PDF', K.word, 'office')}${sm('conv', 'xls', 'Excel → PDF', K.excel, 'office')}${sm('conv', 'ppt', 'PowerPoint → PDF', K.ppt, 'office')}
 ${sm('img2pdf', 'img', 'Resim → PDF', K.blue)}${sm('conv', 'text', 'Metin → PDF', K.gray, 'txt2pdf')}${sm('compress', 'zip', 'Kalite ve boyut seç', K.green)}</div></div>`;
const CV = { docx: ['PDF → Word', 'Yazılar düzenlenebilir Word belgesine aktarılır. Taranmış sayfalar resim olarak eklenir.'], xlsx: ['PDF → Excel', 'Tablolar ve satırlar hücrelere ayrılır. Her sayfa ayrı bir çalışma sayfası olur.'], pptx: ['PDF → PowerPoint', 'Her sayfa bir slayt olur, görünüm aynen korunur.'], jpg: ['PDF → JPG', 'Her sayfa ayrı JPG resmi olur.'], png: ['PDF → PNG', 'Her sayfa ayrı, kayıpsız PNG resmi olur.'], txt: ['PDF → Metin', 'Belgedeki tüm yazılar düz metin dosyasına aktarılır.'], office: ['Office → PDF', 'Word, Excel, PowerPoint, Pages, RTF ya da metin dosyasını PDF yapar.'], txt2pdf: ['Metin → PDF', 'Yazdığın ya da yapıştırdığın metni düzgün bir PDF belgesi yapar.'] };
V.conv = () => { const k = P.k || 'docx', [t, d] = CV[k];
 if (k === 'office') return nav(t, 'convert') + `<div class="wrap fade"><div class="empty">${ic('conv')}<p>${d}</p></div><button class="btn" data-a="office">Dosya seç</button><p class="muted" style="text-align:center;margin-top:12px">Desteklenen: .docx .doc .xlsx .xls .pptx .ppt .pages .numbers .key .rtf .txt .csv</p></div>`;
 if (k === 'txt2pdf') return nav(t, 'convert') + `<div class="wrap fade"><div class="fld"><label>Başlık (isteğe bağlı)</label><input id="tt"></div><div class="fld"><label>Metin</label><textarea id="tb" style="min-height:240px"></textarea></div><button class="btn ln" data-a="tfile" style="margin-bottom:10px">.txt dosyası seç</button><button class="btn" data-a="t2p">PDF oluştur</button></div>`;
 return needOne(t, ONE ? `<p class="muted">${d}</p>${k === 'docx' ? `<button class="opt ${(P.dm || 'text') === 'text' ? 'on' : ''}" data-a="dm" data-v="text"><span>Düzenlenebilir metin</span><small>önerilen</small></button><button class="opt ${P.dm === 'img' ? 'on' : ''}" data-a="dm" data-v="img"><span>Görünümü birebir koru</span><small>sayfa resmi</small></button>` : ''}
  ${k === 'jpg' || k === 'png' ? `<div class="seg">${[['1', 'Normal'], ['2', 'Yüksek'], ['3', 'Çok yüksek']].map(([v, l]) => `<button data-a="q" data-v="${v}" class="${(P.q || '2') === v ? 'on' : ''}">${l}</button>`).join('')}</div>` : ''}
  <button class="btn" data-a="go">Dönüştür</button>` : ''); };
const xe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
async function zipOut(files) { const z = new JSZip(); for (const [p, d] of Object.entries(files)) z.file(p, d); return z.generateAsync({ type: 'uint8array', compression: 'DEFLATE' }); }
async function pageImg(doc, i, scale, type, q) { const p = await doc.getPage(i); const v = p.getViewport({ scale: 1 }); const c = await renderPage(doc, i, v.width * scale); const b = await canvasBytes(c, type || 'image/jpeg', q || .85); const r = { b, w: v.width, h: v.height, pw: c.width, ph: c.height }; c.width = c.height = 0; return r; }
async function toDocx(doc, mode) { const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
 const files = {}, rels = []; let body = '', img = 0; const cache = [];
 const picXml = (rid, cx, cy, n) => `<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="Sayfa ${n}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="s${n}.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
 for (let i = 1; i <= doc.numPages; i++) { busy(`Sayfa ${i}/${doc.numPages}…`); if (i > 1) body += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
  const pt = await pageText(doc, cache, i - 1); const lines = linesOf(pt.items);
  if (mode === 'img' || !lines.length) { const r = await pageImg(doc, i, 2); img++; files[`word/media/s${img}.jpg`] = r.b; rels.push(`<Relationship Id="rI${img}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/s${img}.jpg"/>`); const maxW = 6.3 * 914400, maxH = 9.2 * 914400; let cx = maxW, cy = cx * r.h / r.w; if (cy > maxH) { cy = maxH; cx = cy * r.w / r.h; } body += picXml(`rI${img}`, Math.round(cx), Math.round(cy), img); continue; }
  // satırları paragraflara birleştir
  const paras = []; let curP = null; const maxR = Math.max(...lines.map(l => l.right));
  for (const l of lines) { const bold = l.items.some(it => /bold|black|heavy/i.test(it.font) || /Bold/.test(it.fn || '')); const size = Math.round(l.h);
   if (curP && Math.abs(l.h - curP.h) < 1.2 && l.y - curP.lastY < l.h * 1.9 && curP.lastRight > maxR * .72 && !/[.:!?]$/.test(curP.text) && !l.text.includes('\t')) { curP.text += (curP.text.endsWith('-') ? '' : ' ') + l.text; curP.lastY = l.y; curP.lastRight = l.right; }
   else { if (curP) paras.push(curP); curP = { text: l.text, h: l.h, size, bold, x: l.x, lastY: l.y, lastRight: l.right, gap: curP ? l.y - curP.lastY - curP.h : 0, center: Math.abs((l.x + l.right) / 2 - pt.W / 2) < pt.W * .06 && l.x > pt.W * .2 }; } }
  if (curP) paras.push(curP);
  for (const p of paras) { const sz = Math.max(14, Math.min(72, Math.round(p.size * 2))); const runs = p.text.split('\t').map((t, k) => (k ? '<w:r><w:tab/></w:r>' : '') + `<w:r><w:rPr>${p.bold ? '<w:b/>' : ''}<w:sz w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xe(t)}</w:t></w:r>`).join('');
   body += `<w:p><w:pPr>${p.center ? '<w:jc w:val="center"/>' : ''}<w:spacing w:before="${Math.max(0, Math.min(400, Math.round(p.gap * 10)))}" w:after="40"/></w:pPr>${runs}</w:p>`; } }
 files['[Content_Types].xml'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
 files['_rels/.rels'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
 files['word/_rels/document.xml.rels'] = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels.join('')}</Relationships>`;
 files['word/document.xml'] = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
 return zipOut(files); }
const colL = n => { let s = ''; n++; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
function trNum(s) { const t = s.trim().replace(/\s|₺|TL$/gi, ''); if (/^-?\d{1,3}(\.\d{3})*(,\d+)?$/.test(t) || /^-?\d+(,\d+)?$/.test(t)) return parseFloat(t.replace(/\./g, '').replace(',', '.')); if (/^-?\d+(\.\d+)?$/.test(t)) return parseFloat(t); return null; }
async function toXlsx(doc) { const files = {}, sheets = []; const cache = [];
 for (let i = 1; i <= Math.min(doc.numPages, 200); i++) { busy(`Sayfa ${i}/${doc.numPages}…`); const pt = await pageText(doc, cache, i - 1); const lines = linesOf(pt.items);
  // sütun sınırlarını bul: büyük boşluklarla ayrılmış parçaların sol kenarları
  const cellsOf = l => { const out = []; let c = null, end = null; for (const it of l.items) { if (c && it.x - end > it.fh * 1.1) { out.push(c); c = null; } if (!c) c = { x: it.x, t: '' }; else if (it.x - end > it.fh * .18 && !c.t.endsWith(' ')) c.t += ' '; c.t += it.s; end = it.x + it.w; } if (c) out.push(c); return out; };
  const rows = lines.map(cellsOf); const xs = []; rows.flat().forEach(c => { const e = xs.find(v => Math.abs(v.x - c.x) < 14); if (e) { e.n++; } else xs.push({ x: c.x, n: 1 }); });
  const cols = xs.filter(v => v.n >= 2 || rows.length < 3).map(v => v.x).sort((a, b) => a - b); const colOf = x => { let k = 0; cols.forEach((v, j) => { if (x >= v - 14) k = j; }); return k; };
  let xml = ''; rows.forEach((r, ri) => { const used = {}; let cs = ''; r.forEach(c => { let k = colOf(c.x); while (used[k]) k++; used[k] = 1; const ref = colL(k) + (ri + 1); const n = trNum(c.t); cs += n !== null ? `<c r="${ref}"><v>${n}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xe(c.t.trim())}</t></is></c>`; });
   const sorted = cs.match(/<c r="[A-Z]+\d+"[\s\S]*?<\/c>/g) || []; sorted.sort((a, b) => { const ca = a.match(/r="([A-Z]+)/)[1], cb = b.match(/r="([A-Z]+)/)[1]; return ca.length - cb.length || ca.localeCompare(cb); }); xml += `<row r="${ri + 1}">${sorted.join('')}</row>`; });
  if (!rows.length) xml = `<row r="1"><c r="A1" t="inlineStr"><is><t>Bu sayfada yazı bulunamadı (taranmış sayfa olabilir; önce OCR yap).</t></is></c></row>`;
  const nc = Math.max(1, cols.length); sheets.push(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="${nc}" width="22" customWidth="1"/></cols><sheetData>${xml}</sheetData></worksheet>`); }
 sheets.forEach((s, i) => files[`xl/worksheets/sheet${i + 1}.xml`] = s);
 files['[Content_Types].xml'] = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`;
 files['_rels/.rels'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 files['xl/workbook.xml'] = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((_, i) => `<sheet name="Sayfa ${i + 1}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`;
 files['xl/_rels/workbook.xml.rels'] = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
 files['xl/styles.xml'] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs></styleSheet>';
 return zipOut(files); }
async function toPptx(doc) { const N = Math.min(doc.numPages, 300); const first = (await doc.getPage(1)).getViewport({ scale: 1 }); const EMU = 12700; let cx = Math.round(first.width * EMU), cy = Math.round(first.height * EMU); if (cx < 914400 || cy < 914400) { cx = 12192000; cy = 6858000; }
 const P = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"'; const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const RT = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/'; const files = {};
 const grp = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
 for (let i = 1; i <= N; i++) { busy(`Slayt ${i}/${N}…`); const r = await pageImg(doc, i, 2); files[`ppt/media/s${i}.jpg`] = r.b; let w = cx, h = Math.round(cx * r.h / r.w); if (h > cy) { h = cy; w = Math.round(cy * r.w / r.h); } const x = Math.round((cx - w) / 2), y = Math.round((cy - h) / 2);
  files[`ppt/slides/slide${i}.xml`] = `${H}<p:sld ${P}><p:cSld><p:spTree>${grp}<p:pic><p:nvPicPr><p:cNvPr id="2" name="Sayfa ${i}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
  files[`ppt/slides/_rels/slide${i}.xml.rels`] = `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="${RT}image" Target="../media/s${i}.jpg"/></Relationships>`; }
 files['[Content_Types].xml'] = `${H}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${[...Array(N).keys()].map(i => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('')}</Types>`;
 files['_rels/.rels'] = `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}officeDocument" Target="ppt/presentation.xml"/></Relationships>`;
 files['ppt/presentation.xml'] = `${H}<p:presentation ${P} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${[...Array(N).keys()].map(i => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join('')}</p:sldIdLst><p:sldSz cx="${cx}" cy="${cy}"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`;
 files['ppt/_rels/presentation.xml.rels'] = `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}slideMaster" Target="slideMasters/slideMaster1.xml"/><Relationship Id="rId2" Type="${RT}theme" Target="theme/theme1.xml"/>${[...Array(N).keys()].map(i => `<Relationship Id="rId${i + 3}" Type="${RT}slide" Target="slides/slide${i + 1}.xml"/>`).join('')}</Relationships>`;
 files['ppt/slideMasters/slideMaster1.xml'] = `${H}<p:sldMaster ${P}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${grp}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`;
 files['ppt/slideMasters/_rels/slideMaster1.xml.rels'] = `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="${RT}theme" Target="../theme/theme1.xml"/></Relationships>`;
 files['ppt/slideLayouts/slideLayout1.xml'] = `${H}<p:sldLayout ${P} type="blank" preserve="1"><p:cSld name="Boş"><p:spTree>${grp}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
 files['ppt/slideLayouts/_rels/slideLayout1.xml.rels'] = `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`;
 const sc = (n, v) => `<a:${n}><a:srgbClr val="${v}"/></a:${n}>`; const fill = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
 files['ppt/theme/theme1.xml'] = `${H}<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="PDF Ustası"><a:themeElements><a:clrScheme name="PDF Ustası"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>${sc('dk2', '1F2937')}${sc('lt2', 'F2F2F7')}${sc('accent1', '007AFF')}${sc('accent2', '34C759')}${sc('accent3', 'FF9500')}${sc('accent4', 'FF3B30')}${sc('accent5', 'AF52DE')}${sc('accent6', '30B0C7')}${sc('hlink', '007AFF')}${sc('folHlink', '5856D6')}</a:clrScheme><a:fontScheme name="PDF Ustası"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="PDF Ustası"><a:fillStyleLst>${fill}${fill}${fill}</a:fillStyleLst><a:lnStyleLst><a:ln w="6350">${fill}</a:ln><a:ln w="12700">${fill}</a:ln><a:ln w="19050">${fill}</a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst>${fill}${fill}${fill}</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`;
 return zipOut(files); }
function textPdfPages(title, text) { const pages = []; let c, x, y; const M = 110, Wd = 1240 - 2 * M; const np = () => { [c, x] = a4(); pages.push(c); y = 120; };
 np(); if (title) { y = para(x, title, M, y, Wd, 40, 1.3, 700) + 30; }
 for (const raw of String(text).split('\n')) { x.font = F(400, 26); const ls = wrapText(x, raw || ' ', Wd); for (const l of ls) { if (y > 1754 - 140) np(); x.font = F(400, 26); x.fillText(l, M, y); y += 26 * 1.55; } }
 return pages; }
async function canvasesToPdf(cs) { const d = await PDFDocument.create(); for (const c of cs) { const img = await d.embedJpg(await canvasBytes(c, 'image/jpeg', .9)); d.addPage([595.28, 841.89]).drawImage(img, { x: 0, y: 0, width: 595.28, height: 841.89 }); } return d.save(); }
async function convAct(a, b) {
 const k = P.k || 'docx';
 if (a === 'dm') { P.dm = b.dataset.v; render(); return; } if (a === 'q') { P.q = b.dataset.v; render(); return; }
 if (a === 'office') { const fs = await pick('.doc,.docx,.xls,.xlsx,.ppt,.pptx,.pages,.numbers,.key,.rtf,.txt,.csv,.odt,.ods,.odp,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain', false); if (!fs.length) return; const f = fs[0]; const ext = extOf(f.name); const nm = f.name.replace(/\.[^.]+$/, '');
  if (['txt', 'csv'].includes(ext)) { busy('PDF oluşturuluyor…'); const t = await f.text(); await done(await canvasesToPdf(textPdfPages('', t)), nm + '.pdf'); return; }
  if (!PT) { onlyApp(); return; } busy('Dönüştürülüyor…'); try { const r = await PT.office({ data: b64(new Uint8Array(await readBuf(f))), ext }); await done(fromB64(r.data), nm + '.pdf', r.pages + ' sayfa'); } catch (e) { busy(); toast((e && e.message) || 'Dönüştürülemedi'); } return; }
 if (a === 'tfile') { const fs = await pick('text/plain,.txt,.csv,.md', false); if (fs.length) { $('#tb').value = await fs[0].text(); if (!$('#tt').value) $('#tt').value = fs[0].name.replace(/\.[^.]+$/, ''); } return; }
 if (a === 't2p') { const t = $('#tb').value; if (!t.trim()) { toast('Önce metin yaz'); return; } busy('PDF oluşturuluyor…'); await sleep(20); const title = $('#tt').value.trim(); await done(await canvasesToPdf(textPdfPages(title, t)), safeName(title || 'Metin_' + stamp()) + '.pdf'); return; }
 if (await oneCommon(a, b)) return;
 if (a !== 'go' || !ONE) return; busy('Dönüştürülüyor…'); await sleep(20);
 try {
  if (k === 'docx') await done(await toDocx(ONE.doc, P.dm || 'text'), ONE.name + '.docx');
  if (k === 'xlsx') await done(await toXlsx(ONE.doc), ONE.name + '.xlsx');
  if (k === 'pptx') await done(await toPptx(ONE.doc), ONE.name + '.pptx');
  if (k === 'txt') { const t = (await docText(ONE.doc, ONE.text || (ONE.text = []))).join('\n\n\f'); if (!t.replace(/\f/g, '').trim()) { busy(); toast('Yazı bulunamadı. Taranmış belgede önce OCR yap.'); return; } await done(new TextEncoder().encode('﻿' + t), ONE.name + '.txt'); }
  if (k === 'jpg' || k === 'png') { const sc = +(P.q || 2), files = []; const type = k === 'png' ? 'image/png' : 'image/jpeg';
   for (let i = 1; i <= ONE.n; i++) { busy(`Sayfa ${i}/${ONE.n}…`); const r = await pageImg(ONE.doc, i, sc, type, .9); files.push([r.b, `${ONE.name}_${i}.${k}`]); }
   busy(); if (files.length > 1 && !CAP.Share) { const z = {}; files.forEach(([bb, n]) => z[n] = bb); await done(await zipOut(z), ONE.name + '_resimler.zip'); } else { await shareMany(files); hist(files.length + ' resim', CV[k][0]); toast(files.length + ' resim hazır'); showInter(); } }
 } catch (e) { busy(); console.error(e); toast('Dönüştürülemedi: ' + (e.message || e)); }
}

/* ---------- İmza ve form merkezi ---------- */
V.signs = () => nav('İmza ve form') + `<div class="wrap fade"><div class="g2">
 ${tl('edit', 'sign', 'İmza at', 'Kayıtlı imzanla imzala', K.pink, 'sign')}${tl('form', 'form', 'Form doldur', 'Alanlar ve kutucuklar', K.blue)}
 ${tl('edit', 'stamp', 'Kaşe bas', 'Firma kaşesi ekle', K.red, 'stamp')}${tl('edit', 'date', 'Tarih ekle', 'İmza tarihi', K.orange, 'date')}</div>
 <div class="lab">İmzalarım</div>${(S.sigs || []).length ? `<div class="sigs">${S.sigs.map((s, i) => `<button><img src="${s}"><span class="x" data-a="rs" data-i="${i}">✕</span></button>`).join('')}</div>` : '<p class="muted">Henüz kayıtlı imza yok.</p>'}<button class="btn ln" data-a="ns">${ic('pen')} Yeni imza çiz</button>
 <div class="lab">Kaşelerim</div>${(S.stamps || []).length ? `<div class="sigs">${S.stamps.map((s, i) => `<button><img src="${s}"><span class="x" data-a="rk" data-i="${i}">✕</span></button>`).join('')}</div>` : '<p class="muted">Henüz kayıtlı kaşe yok.</p>'}<div class="row"><button class="btn ln" data-a="kp">Fotoğraftan</button><button class="btn ln" data-a="nk">Kaşe oluştur</button></div></div>`;
async function signsAct(a, b) { const i = +b.dataset.i;
 if (a === 'rs') { S.sigs.splice(i, 1); save(); render(); } if (a === 'rk') { S.stamps.splice(i, 1); save(); render(); }
 if (a === 'ns') { const c = await signPad(); if (c) { S.sigs = [c.toDataURL('image/png'), ...(S.sigs || [])].slice(0, 8); save(); render(); } }
 if (a === 'nk' || a === 'kp') { const c = a === 'nk' ? await stampMaker() : await stampFromPhoto(); if (c) { S.stamps = [c.toDataURL('image/png'), ...(S.stamps || [])].slice(0, 8); save(); render(); } } }

/* Form doldurma */
let FM = null;
const WINANSI = /^[\x20-\x7E -ÿ\n\r\t]*$/;
async function fmLoad() { if (FM && FM.of === ONE) return; FM = { of: ONE, fields: [] };
 try { const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const f = d.getForm();
  const L = window.PDFLib; FM.fields = f.getFields().map(x => { const t = x instanceof L.PDFTextField ? 'PDFTextField' : x instanceof L.PDFCheckBox ? 'PDFCheckBox' : x instanceof L.PDFDropdown ? 'PDFDropdown' : x instanceof L.PDFRadioGroup ? 'PDFRadioGroup' : x instanceof L.PDFOptionList ? 'PDFOptionList' : 'x'; const o = { name: x.getName(), t };
   try { if (t === 'PDFTextField') o.v = x.getText() || ''; if (t === 'PDFCheckBox') o.v = x.isChecked(); if (t === 'PDFDropdown') { o.opts = x.getOptions(); o.v = (x.getSelected() || [])[0] || ''; } if (t === 'PDFRadioGroup') { o.opts = x.getOptions(); o.v = x.getSelected() || ''; } if (t === 'PDFOptionList') { o.opts = x.getOptions(); o.v = (x.getSelected() || [])[0] || ''; } } catch (e) {}
   return o; }).filter(o => ['PDFTextField', 'PDFCheckBox', 'PDFDropdown', 'PDFRadioGroup', 'PDFOptionList'].includes(o.t)); } catch (e) { FM.fields = []; } }
V.form = () => { if (!ONE) return needOne('Form doldur', ''); if (!FM || FM.of !== ONE) { fmLoad().then(render); return needOne('Form doldur', '<p class="muted">Alanlar okunuyor…</p>'); }
 if (!FM.fields.length) return needOne('Form doldur', `<div class="empty">${ic('form')}<p>Bu PDF'de doldurulabilir alan yok. Boşluklara yazı yazmak ve kutucukları işaretlemek için düzenleyiciyi kullan.</p></div><div class="row"><button class="btn ln" data-go="edit" data-k="check">Kutucuk işaretle</button><button class="btn" data-go="edit" data-k="text">Yazı ekle</button></div>`);
 const lbl = n => esc(n.replace(/[._\[\]0-9]+/g, ' ').trim() || n);
 return needOne('Form doldur', `<p class="muted">${FM.fields.length} alan bulundu.</p><div class="card">${FM.fields.map((f, i) => f.t === 'PDFCheckBox' ? `<div class="row" style="align-items:center;margin-bottom:10px"><span style="flex:1">${lbl(f.name)}</span><button class="sw ${f.v ? 'on' : ''}" data-a="cb" data-i="${i}" style="flex:none"></button></div>` : f.opts ? `<div class="fld"><label>${lbl(f.name)}</label><select data-i="${i}" class="fv"><option value=""></option>${f.opts.map(o => `<option ${o === f.v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></div>` : `<div class="fld"><label>${lbl(f.name)}</label><input class="fv" data-i="${i}" value="${esc(f.v)}"></div>`).join('')}</div>
  <div class="card" style="display:flex;align-items:center;gap:10px"><span style="flex:1">Formu kilitle<br><small class="muted">Doldurulan alanlar sabitlenir, değiştirilemez</small></span><button class="sw ${P.flat ? 'on' : ''}" data-a="flat"></button></div>
  <button class="btn" data-a="go">Kaydet</button>`); };
async function formAct(a, b) { if (await oneCommon(a, b)) { FM = null; return; } if (!FM) return;
 const read = () => document.querySelectorAll('.fv').forEach(e => FM.fields[+e.dataset.i].v = e.value);
 if (a === 'cb') { read(); const f = FM.fields[+b.dataset.i]; f.v = !f.v; render(); }
 if (a === 'flat') { read(); P.flat = !P.flat; render(); }
 if (a === 'go') { read(); busy('Kaydediliyor…'); const d = await PDFDocument.load(ONE.buf, { ignoreEncryption: true }); const form = d.getForm(); const pages = d.getPages(); const hard = [];
  for (const f of FM.fields) { let x; try { x = form.getField(f.name); } catch (e) { continue; }
   try { if (f.t === 'PDFCheckBox') f.v ? x.check() : x.uncheck(); else if (f.t === 'PDFTextField') { if (WINANSI.test(f.v)) x.setText(f.v || ''); else hard.push([x, f.v]); } else if (f.v) x.select(f.v); } catch (e) { if (f.t === 'PDFTextField') hard.push([x, f.v]); } }
  // Türkçe harfli (ğ, ş, ı…) değerleri görüntü olarak yerleştir
  for (const [x, v] of hard) { for (const w of x.acroField.getWidgets()) { const r = w.getRectangle(); const pref = w.P(); let pg = pages.find(p => p.ref === pref) || pages[0]; const px = Math.max(10, r.height * .62) * 4; const c = textPng(v, px, '#111'); const png = await d.embedPng(await canvasBytes(c, 'image/png')); const h = r.height * .8, wd = Math.min(r.width - 4, h * c.width / c.height); pg.drawImage(png, { x: r.x + 2, y: r.y + (r.height - h) / 2, width: wd, height: wd * c.height / c.width }); } try { form.removeField(x); } catch (e) { try { x.setText(''); } catch (e2) {} } }
  try { form.updateFieldAppearances(await d.embedFont(StandardFonts.Helvetica)); } catch (e) {}
  if (P.flat) try { form.flatten(); } catch (e) {}
  await done(await d.save(), ONE.name + '_dolduruldu.pdf'); } }

/* ---------- Güvenlik ---------- */
const SEC = { lock: ['Şifre koy', 'PDF açılırken şifre sorulur.'], unlock: ['Şifre kaldır', 'Şifresini bildiğin PDF\'i şifresiz kaydeder.'], perms: ['İzinler', 'Dosya şifresiz açılır ama kopyalama ve yazdırma kısıtlanır.'] };
let SECF = null;
V.sec = () => { const k = P.k || 'lock', [t, d] = SEC[k]; const head = nav(t) + `<div class="wrap fade"><div class="seg">${Object.entries(SEC).map(([kk, [tt]]) => `<button data-a="k" data-v="${kk}" class="${kk === k ? 'on' : ''}">${tt}</button>`).join('')}</div><p class="muted">${d}</p>`;
 const file = SECF ? `<div class="card" style="display:flex;align-items:center;gap:10px"><span style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(SECF.name)}</b><small class="muted">${kb(SECF.bytes.length)}</small></span><button class="chip" data-a="pick">Değiştir</button></div>` : `<button class="btn ln" data-a="pick" style="margin-bottom:12px">PDF seç</button>${recentPick('spick')}`;
 if (!SECF) return head + file + '</div>';
 if (k === 'unlock') return head + file + `<div class="fld"><label>Mevcut şifre</label><input id="p1" type="password" autocomplete="off"></div><button class="btn" data-a="go">Şifreyi kaldır</button></div>`;
 return head + file + (k === 'lock' ? `<div class="fld"><label>Yeni şifre</label><input id="p1" type="password" autocomplete="new-password"></div><div class="fld"><label>Şifre tekrar</label><input id="p2" type="password" autocomplete="new-password"></div>` : `<div class="fld"><label>İzin şifresi (izinleri sonradan değiştirmek için)</label><input id="p3" type="password" autocomplete="new-password"></div>`)
  + `<div class="card"><div class="row" style="align-items:center;margin-bottom:12px"><span style="flex:1">Yazdırmaya izin ver</span><button class="sw ${P.pp ?? (k === 'lock') ? 'on' : ''}" data-a="pp" style="flex:none"></button></div><div class="row" style="align-items:center"><span style="flex:1">Metin kopyalamaya izin ver</span><button class="sw ${P.pc ?? (k === 'lock') ? 'on' : ''}" data-a="pc" style="flex:none"></button></div></div>
  <button class="btn" data-a="go">${k === 'lock' ? 'Şifrele' : 'İzinleri uygula'}</button><p class="muted" style="text-align:center;margin-top:10px">Şifreyi unutma; unutulan şifre geri alınamaz.</p></div>`; };
async function secAct(a, b) { const k = P.k || 'lock';
 if (a === 'k') { P = { k: b.dataset.v }; render(); return; }
 if (a === 'pick') { const fs = await pickPdf(false); if (fs.length) { SECF = { name: fs[0].name, bytes: new Uint8Array(await readBuf(fs[0])) }; render(); } return; }
 if (a === 'spick') { const f = FILES[+b.dataset.i]; if (f) { SECF = { name: f.name, bytes: f.data }; render(); } return; }
 if (a === 'pp') { P.pp = !(P.pp ?? (k === 'lock')); render(); return; } if (a === 'pc') { P.pc = !(P.pc ?? (k === 'lock')); render(); return; }
 if (a !== 'go' || !SECF) return; if (!PT) { onlyApp(); return; } const nm = SECF.name.replace(/\.pdf$/i, '');
 try {
  if (k === 'unlock') { const pw = $('#p1').value; busy('Şifre kaldırılıyor…'); const r = await PT.decrypt({ data: b64(SECF.bytes), password: pw }); if (!r.encrypted) { busy(); toast('Bu PDF zaten şifresiz'); return; } if (r.wrong) { busy(); toast('Şifre yanlış'); return; } SECF = null; await done(fromB64(r.data), nm + '_sifresiz.pdf'); return; }
  const user = k === 'lock' ? $('#p1').value : ''; if (k === 'lock') { if (user.length < 4) { toast('Şifre en az 4 karakter olmalı'); return; } if (user !== $('#p2').value) { toast('Şifreler aynı değil'); return; } }
  const owner = k === 'perms' ? $('#p3').value : ''; if (k === 'perms' && owner.length < 4) { toast('İzin şifresi en az 4 karakter olmalı'); return; }
  busy('Şifreleniyor…'); const r = await PT.encrypt({ data: b64(SECF.bytes), user, owner, print: P.pp ?? (k === 'lock'), copy: P.pc ?? (k === 'lock') }); SECF = null;
  await done(fromB64(r.data), nm + (k === 'lock' ? '_sifreli' : '_korumali') + '.pdf', k === 'lock' ? 'Açarken şifre sorulacak.' : ''); }
 catch (e) { busy(); toast((e && e.message) || 'İşlem yapılamadı'); } }

/* ---------- Akıllı araçlar ---------- */
const SMART = { ocr: ['OCR: yazıya çevir', 'Taranmış PDF\'teki yazıları tanır. Sonuçta aranabilir, kopyalanabilir bir PDF elde edersin. Türkçe karakterler desteklenir.'], imgtext: ['Resimdeki yazıyı tanı', 'Fotoğraf ya da ekran görüntüsündeki yazıları metne çevirir.'], sum: ['PDF özetle', 'Belgenin kısa bir özetini çıkarır.'], ask: ['PDF\'ye soru sor', 'Belgeyle ilgili sorunu yaz, cevabı belgeden bulsun.'], points: ['Önemli noktalar', 'Uzun belgelerdeki en önemli bilgileri madde madde çıkarır.'], tr: ['Çevir', 'Belgenin metnini başka bir dile çevirir.'], tts: ['Sesli oku', 'Belgeyi Türkçe sesle okur.'], copy: ['Metni kopyala', 'Belgedeki yazıları seç, kopyala ya da paylaş.'] };
const LANGS = [['en', 'İngilizce'], ['tr', 'Türkçe'], ['de', 'Almanca'], ['fr', 'Fransızca'], ['ar', 'Arapça'], ['ru', 'Rusça'], ['es', 'İspanyolca'], ['it', 'İtalyanca'], ['zh', 'Çince'], ['ja', 'Japonca']];
let SMR = null;
V.smart = () => { const k = P.k || 'sum', [t, d] = SMART[k]; ptInfo().then(i => { if (cur === 'smart' && !V.smart.ai && i) { V.smart.ai = 1; render(); } });
 if (k === 'imgtext') return nav(t) + `<div class="wrap fade"><div class="empty">${ic('text')}<p>${d}</p></div><div class="row"><button class="btn ln" data-a="cam">Fotoğraf çek</button><button class="btn" data-a="gal">Galeriden seç</button></div>${SMR && SMR.k === k ? resBox() : ''}</div>`;
 const ai = (PTI || {}).ai; const aiNote = ['sum', 'ask', 'points'].includes(k) ? `<p class="muted">${ai ? '<span class="badge">Apple Intelligence</span> Cihaz içi yapay zekâ kullanılır, belge internete gönderilmez.' : `Basit mod: ${esc((PTI || {}).aiReason || 'Cihazında Apple Intelligence yok.')} Bu durumda belgeden en önemli cümleler seçilir.`}</p>` : '';
 const extra = k === 'ask' ? `<div class="fld"><label>Sorun</label><textarea id="sq" style="min-height:80px" placeholder="Örn. Sözleşmenin bitiş tarihi ne?">${esc(P.q || '')}</textarea></div>` : k === 'tr' ? `<div class="lab s">Hedef dil</div><div class="chips" style="margin-bottom:14px">${LANGS.map(([c, l]) => `<button class="chip ${(P.lg || 'en') === c ? 'on' : ''}" data-a="lg" data-v="${c}">${l}</button>`).join('')}</div>` : '';
 const btn = { ocr: 'Yazıları tanı', sum: 'Özetle', ask: 'Sor', points: 'Önemli noktaları çıkar', tr: 'Çevir', tts: 'Okumaya başla', copy: 'Metni göster' }[k];
 return needOne(t, ONE ? `<p class="muted">${d}</p>${aiNote}${extra}<button class="btn" data-a="go">${btn}</button>${SMR && SMR.k === k && SMR.of === ONE ? resBox() : ''}` : ''); };
function resBox() { return `<div class="card" style="margin-top:14px"><div class="aires" id="res">${esc(SMR.text)}</div></div><div class="row"><button class="btn ln" data-a="rcp">Kopyala</button><button class="btn ln" data-a="rsh">Paylaş</button><button class="btn ln" data-a="rpdf">PDF yap</button></div>`; }
async function getDocText() { const t = (await docText(ONE.doc, ONE.text || (ONE.text = []))).join('\n\n'); if (t.trim().length > 20) return t;
 if (!PT) { toast('Belgede yazı yok. Taranmış belgede OCR uygulamada çalışır.'); return ''; }
 busy('Taranmış belge, yazılar tanınıyor…'); const imgs = []; for (let i = 1; i <= Math.min(ONE.n, 60); i++) { busy(`Yazılar tanınıyor ${i}/${ONE.n}…`); const r = await pageImg(ONE.doc, i, 2.2, 'image/jpeg', .85); imgs.push(b64(r.b)); }
 const r = await PT.ocr({ images: imgs, pdf: false }); busy(); return (r.texts || []).join('\n\n'); }
function sentences(t) { const u = t.replace(/\s+/g, ' ').replace(/(\d)\.(?=\d)/g, '$1\u2024').replace(/\b([A-Za-zÇĞİÖŞÜçğıöşü]{1,3})\.(?=\s?[a-zçğıöşü0-9])/g, '$1\u2024'); const seen = new Set(); return (u.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map(x => x.replace(/\u2024/g, '.').trim()).filter(x => { const k = x.toLocaleLowerCase('tr'); if (seen.has(k)) return false; seen.add(k); return true; }); }
const STOP = new Set('ve veya ile bir bu şu o da de ki için gibi daha çok en ama fakat ancak her ne mi mu mı mü olarak olan olarak ise ya yani the a an of to in and is are for on with that this by be as at or from'.split(' '));
const words = s => s.toLocaleLowerCase('tr').match(/[a-zçğıöşüâîû0-9]{3,}/g) || [];
function extractive(t, n) { const ss = sentences(t).map(s => s.trim()).filter(s => s.length > 25 && s.length < 400); if (!ss.length) return t.slice(0, 800); const tf = {}; ss.forEach(s => words(s).forEach(w => { if (!STOP.has(w)) tf[w] = (tf[w] || 0) + 1; }));
 const sc = ss.map((s, i) => { const ws = words(s).filter(w => !STOP.has(w)); return [i, ws.reduce((a, w) => a + Math.log(1 + tf[w]), 0) / Math.sqrt(ws.length + 3) + (i < 3 ? .6 : 0)]; });
 return sc.sort((a, b) => b[1] - a[1]).slice(0, n).sort((a, b) => a[0] - b[0]).map(([i]) => ss[i]); }
function answerLocal(t, q) { const qw = words(q).filter(w => !STOP.has(w)).map(w => w.slice(0, 5)); const ss = sentences(t).map(s => s.trim()).filter(s => s.length > 15);
 const sc = ss.map((s, i) => [i, qw.reduce((a, w) => a + (words(s).some(x => x.startsWith(w)) ? 1 : 0), 0)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4).sort((a, b) => a[0] - b[0]);
 return sc.length ? 'Belgede sorunla ilgili bölümler:\n\n' + sc.map(([i]) => '• ' + ss[i]).join('\n\n') : 'Belgede bu soruyla ilgili bir bölüm bulunamadı.'; }
async function smartAct(a, b) { const k = P.k || 'sum';
 if (a === 'lg') { P.lg = b.dataset.v; render(); return; }
 if (a === 'rcp') { copyText(SMR.text); return; } if (a === 'rsh') { shareText(SMR.text); return; }
 if (a === 'rpdf') { busy('PDF oluşturuluyor…'); await sleep(20); await done(await canvasesToPdf(textPdfPages(SMART[k][0] + (ONE && k !== 'imgtext' ? ' – ' + ONE.name : ''), SMR.text)), safeName((ONE && k !== 'imgtext' ? ONE.name + '_' : '') + { sum: 'ozet', ask: 'cevap', points: 'onemli_noktalar', tr: 'ceviri_' + (P.lg || 'en'), imgtext: 'metin_' + stamp(), ocr: 'metin' }[k]) + '.pdf'); return; }
 if (a === 'cam' || a === 'gal') { if (!PT) { onlyApp(); return; } let imgs = [];
  try { if (a === 'cam' && DS_OK) { try { const r = await DS.scan(); imgs = r.pages || []; if (!imgs.length) return; } catch (e) { if (camDenied(e)) return; imgs = []; } }
   if (!imgs.length) { const fs = await pick('image/*', a === 'gal', a === 'cam'); if (!fs.length) return; busy('Yazılar tanınıyor…'); for (const f of fs) { try { const c = await loadBitmap(f, 2600); imgs.push(b64(await canvasBytes(c, 'image/jpeg', .9))); } catch (e) {} } if (!imgs.length) { busy(); toast('Fotoğraf açılamadı, tekrar dene'); return; } }
   busy('Yazılar tanınıyor…'); const r = await PT.ocr({ images: imgs, pdf: false }); busy(); const t = (r.texts || []).join('\n\n').trim(); SMR = { k, text: t || 'Bu fotoğrafta okunabilir yazı bulunamadı. Yazının net ve düz göründüğü bir fotoğrafla tekrar dene.' }; hist(imgs.length + ' resim', 'Resimdeki yazı'); render(); } catch (e) { busy(); toast('Yazı tanınamadı, tekrar dene'); } return; }
 if (await oneCommon(a, b)) { SMR = null; return; } if (a !== 'go' || !ONE) return;
 if (k === 'copy') { textSheet(ONE.doc, ONE.text || (ONE.text = []), ONE.name); return; }
 if (k === 'tts') { const t = await getDocText(); if (t) speakSheet(t); return; }
 if (k === 'ocr') { if (!PT) { onlyApp(); return; } const imgs = []; for (let i = 1; i <= ONE.n; i++) { busy(`Sayfa hazırlanıyor ${i}/${ONE.n}…`); const r = await pageImg(ONE.doc, i, 2.4, 'image/jpeg', .85); imgs.push(b64(r.b)); }
  busy('Yazılar tanınıyor…'); try { const r = await PT.ocr({ images: imgs, pdf: true }); const t = (r.texts || []).join('\n\n'); SMR = { k, of: ONE, text: t.trim() || 'Yazı bulunamadı.' }; await done(fromB64(r.pdf), ONE.name + '_OCR.pdf', 'Artık aranabilir ve kopyalanabilir.'); render(); } catch (e) { busy(); toast('OCR yapılamadı'); } return; }
 const text = await getDocText(); if (!text.trim()) return; const info = await ptInfo();
 if (k === 'tr') { if (!PT || !info.translate) { busy(); toast('Çeviri için iPhone/iPad uygulaması ve iOS 26 gerekir'); return; } const tgt = P.lg || 'en'; const src = /[çğışöüÇĞİŞÖÜ]/.test(text) ? 'tr' : 'en'; if (src === tgt) { toast('Belge zaten bu dilde görünüyor'); return; }
  busy('Çevriliyor…'); try { const r = await PT.translate({ text: text.slice(0, 60000), source: src, target: tgt }); busy(); SMR = { k, of: ONE, text: r.text }; hist(ONE.name, 'Çeviri'); render(); }
  catch (e) { busy(); const m = (e && e.message) || ''; if (/İNDİR/.test(m)) sheet(`<h3 style="margin-top:0">Dil paketi gerekli</h3><p class="muted">Çeviri cihazında yapılır. Önce dili indir: <b>Ayarlar › Uygulamalar › Çeviri › İndirilen Diller</b> bölümünden ${esc(LANGS.find(l => l[0] === tgt)[1])} ve ${src === 'tr' ? 'Türkçe' : 'İngilizce'} dillerini indir, sonra tekrar dene.</p><button class="btn" data-a="x">Tamam</button>`); else toast(m || 'Çevrilemedi'); } return; }
 if (k === 'ask') { const q = $('#sq').value.trim(); if (!q) { toast('Önce sorunu yaz'); return; } P.q = q; }
 busy(info.ai ? 'Apple Intelligence düşünüyor…' : 'İnceleniyor…'); let out = '';
 if (info.ai) { try { out = (await PT.ai({ task: k === 'sum' ? 'summary' : k, text: text.slice(0, 48000), question: P.q || '' })).text; } catch (e) { out = ''; } }
 if (!out) { if (k === 'ask') out = answerLocal(text, P.q); else { const ss = extractive(text, k === 'points' ? 8 : 5); out = k === 'points' ? ss.map(s => '• ' + s).join('\n\n') : ss.join(' '); } }
 busy(); SMR = { k, of: ONE, text: out }; hist(ONE.name, SMART[k][0]); render(); }

/* ---------- Boş PDF ---------- */
V.blank = () => nav('Boş PDF oluştur') + `<div class="wrap fade"><div class="lab s">Sayfa boyutu</div><div class="chips" style="margin-bottom:12px">${Object.keys(SIZES).map(s => `<button class="chip ${(P.sz || 'A4') === s ? 'on' : ''}" data-a="sz" data-v="${s}">${s}</button>`).join('')}</div>
 <div class="seg">${['Dikey', 'Yatay'].map(s => `<button data-a="or" data-v="${s}" class="${(P.or || 'Dikey') === s ? 'on' : ''}">${s}</button>`).join('')}</div>
 <div class="lab s">Zemin</div><div class="seg">${[['bos', 'Boş'], ['cizgi', 'Çizgili'], ['kare', 'Kareli'], ['nokta', 'Noktalı']].map(([k, l]) => `<button data-a="bg" data-v="${k}" class="${(P.bg || 'bos') === k ? 'on' : ''}">${l}</button>`).join('')}</div>
 <div class="fld"><label>Sayfa sayısı</label><input id="bn" type="number" min="1" max="100" value="${P.bn || 1}"></div><button class="btn" data-a="go">Oluştur ve düzenle</button></div>`;
async function blankAct(a, b) { if (['sz', 'or', 'bg'].includes(a)) { P.bn = $('#bn').value; P[a] = b.dataset.v; render(); return; }
 if (a !== 'go') return; let [W, H] = SIZES[P.sz || 'A4']; if ((P.or || 'Dikey') === 'Yatay') [W, H] = [H, W]; const n = Math.max(1, Math.min(100, parseInt($('#bn').value) || 1)); busy('Oluşturuluyor…');
 const d = await PDFDocument.create(); const g = rgb(.78, .82, .88);
 for (let i = 0; i < n; i++) { const p = d.addPage([W, H]); const bg = P.bg || 'bos';
  if (bg === 'cizgi') for (let y = H - 70; y > 40; y -= 24) p.drawLine({ start: { x: 40, y }, end: { x: W - 40, y }, thickness: .5, color: g });
  if (bg === 'kare') { for (let y = H - 30; y > 20; y -= 14.17) p.drawLine({ start: { x: 20, y }, end: { x: W - 20, y }, thickness: .35, color: g }); for (let x = 20; x < W - 15; x += 14.17) p.drawLine({ start: { x, y: 20 }, end: { x, y: H - 30 }, thickness: .35, color: g }); }
  if (bg === 'nokta') for (let y = H - 30; y > 20; y -= 14.17) for (let x = 20; x < W - 15; x += 14.17) p.drawCircle({ x, y, size: .6, color: g }); }
 const bytes = await d.save(); const nm = 'Yeni_belge_' + stamp() + '.pdf'; await remember(new Uint8Array(bytes), nm); if (await setOne(new Uint8Array(bytes), nm)) go('edit', { tool: 'text' }); }

/* ---------- Dosyalarım ---------- */
let FILES = [];
V.files = () => { const tab = P.ft || 'f'; const q = (P.fq || '').toLocaleLowerCase('tr'); const list = FILES.map((f, i) => [f, i]).filter(([f]) => !q || f.name.toLocaleLowerCase('tr').includes(q));
 return `<div class="hd"><small>Bu cihazda saklanır</small><h1>Dosyalarım</h1></div><div class="wrap fade" style="padding-top:4px">
 <div class="seg"><button data-a="ft" data-v="f" class="${tab === 'f' ? 'on' : ''}">Dosyalar</button><button data-a="ft" data-v="h" class="${tab === 'h' ? 'on' : ''}">Son işlemler</button></div>
 ${tab === 'f' ? `<div class="srch">${ic('search')}<input id="fq" placeholder="Dosya ara" value="${esc(P.fq || '')}" autocomplete="off"></div><div class="row" style="margin:8px 0 12px"><button class="btn ln" data-a="imp">${ic('plus')} Dosya ekle</button><button class="btn ln" data-go="view">${ic('eye')} PDF aç</button></div>
 ${list.length ? `<div class="list">${list.map(([f, i]) => fileRow(f, i, 'fo')).join('')}</div>` : `<div class="empty">${ic('files')}<p>${q ? 'Eşleşen dosya yok.' : 'Oluşturduğun ve açtığın dosyalar burada görünür. iCloud Drive ve diğer konumlardan dosya eklemek için “Dosya ekle”ye dokun.'}</p></div>`}`
 : (S.hist || []).length ? `<div class="list">${S.hist.slice().reverse().map(h => `<div class="rc"><span class="t"><b>${esc(h.a || 'İşlem')}</b><small>${esc(h.n)} · ${ago(h.t)}</small></span></div>`).join('')}</div><button class="btn ln" data-a="hc" style="margin-top:12px;color:var(--r)">Geçmişi temizle</button>` : `<div class="empty">${ic('history')}<p>Yaptığın işlemler burada listelenir.</p></div>`}
 </div>${tabs('files')}`; };
async function filesAct(a, b) {
 if (a === 'ft') { P.ft = b.dataset.v; render(); return; }
 if (a === 'hc') { if (await confirmBox('Geçmiş temizlensin mi?', 'Dosyaların silinmez, yalnızca işlem listesi temizlenir.', 'Temizle', 1)) { S.hist = []; save(); render(); } return; }
 if (a === 'imp') { const fs = await pick('application/pdf,image/*,.docx,.xlsx,.pptx,.txt', true); for (const f of fs) { const by = new Uint8Array(await readBuf(f)); await remember(by, f.name); } if (fs.length) { toast(fs.length + ' dosya eklendi'); render(); } return; }
 const f = FILES[+b.dataset.i]; if (!f) return; if (a === 'fo') openStored(f); if (a === 'fm') fileMenu(f); }

/* ---------- Ayarlar ---------- */
V.set = () => { const d = theme(); const th = S.th || 'sys'; const i = PTI || {}; if (!PTI) ptInfo().then(() => cur === 'set' && render());
 return `<div class="hd"><small>${DAYS[d][0]} · ${DAYS[d][1]}</small><h1>Ayarlar</h1></div><div class="wrap fade" style="padding-top:4px">
 <div class="lab s">Görünüm</div><div class="seg">${[['sys', 'Sistem'], ['light', 'Açık'], ['dark', 'Koyu']].map(([k, l]) => `<button data-a="th" data-v="${k}" class="${th === k ? 'on' : ''}">${l}</button>`).join('')}</div>
 <div class="card"><div class="row" style="align-items:center"><span>Vurgu rengi her gün değişsin<br><small class="muted">Haftanın her günü farklı lüks renk</small></span><button class="sw ${S.auto ? 'on' : ''}" data-a="auto" style="flex:none"></button></div>
 ${S.auto ? '' : `<div class="dots" style="margin-top:14px">${DAYS.map((x, k) => `<button class="dot ${(S.fix ?? 1) === k ? 'on' : ''}" data-a="fix" data-i="${k}" style="background:${x[2]}" aria-label="${x[1]}"></button>`).join('')}</div>`}</div>
 <div class="lab s">Akıllı özellikler</div><div class="list"><div class="li">${ic('ai')}<span class="t">Apple Intelligence<small>${NATIVE ? (i.ai ? 'Hazır: özet ve soru-cevap cihazında yapılır' : esc(i.aiReason || 'Kontrol ediliyor…')) : 'Uygulamada kullanılabilir'}</small></span></div><div class="li">${ic('globe')}<span class="t">Çeviri<small>${i.translate ? 'Cihaz içi çeviri hazır (iOS 26)' : 'iOS 26 gerekir'}</small></span></div><div class="li">${ic('ocr')}<span class="t">OCR ve sesli okuma<small>Türkçe destekli, internetsiz çalışır</small></span></div></div>
 <div class="lab s">Klavye kısayolları (iPad)</div><div class="card muted" style="line-height:1.9">⌘O PDF aç · ⌘F Belgede ara · ⌘P Yazdır<br>⌘Z Geri al · ⇧⌘Z İleri al · ⌘S Kaydet<br>← → Sayfa değiştir (düzenleyici) · Esc Kapat</div>
 <div class="list"><button class="li" data-a="priv">${ic('shield')}<span class="t">Gizlilik politikası</span>${ic('chev', 'chev')}</button><button class="li" data-a="mail">${ic('edit')}<span class="t">Bize yaz<small>siirtehliyet@gmail.com</small></span>${ic('chev', 'chev')}</button></div>
 <p class="muted" style="text-align:center;margin-top:20px">PDF Ustası 1.0<br>Dosyaların telefonundan çıkmaz; tüm işlemler cihazında, internetsiz yapılır. iCloud Drive ve diğer bulut klasörlerindeki dosyaları “Dosya ekle” ve “Paylaş” ile kullanabilirsin.</p></div>${tabs('set')}`; };
function setAct(a, b) { if (a === 'th') { S.th = b.dataset.v; save(); render(); } if (a === 'auto') { S.auto = !S.auto; save(); render(); } if (a === 'fix') { S.fix = +b.dataset.i; save(); render(); }
 const open = u => CAP.Browser ? CAP.Browser.open({ url: u }) : window.open(u, '_blank');
 if (a === 'priv') open('https://siirtehliyet-spec.github.io/soyma-ustasi-site/pdf/privacy.html'); if (a === 'mail') location.href = 'mailto:siirtehliyet@gmail.com?subject=PDF%20Ustas%C4%B1'; }
async function preview(bytes, name) { viewOpen(bytes, name); }

/* ---------- olay yönetimi ---------- */
const ACT = { home: homeAct, view: viewAct, img2pdf: imgAct, scan: imgAct, merge: mergeAct, pages: pagesAct, compress: compressAct, resize: resizeAct, tojpg: tojpgAct, number: numberAct, water: waterAct, edit: editAct, sign: editAct, tpl: tplAct, files: filesAct, set: setAct,
 convert: () => {}, conv: convAct, signs: signsAct, form: formAct, sec: secAct, smart: smartAct, blank: blankAct,
 tpls: (a, b) => { if (a === 'g') { P.g = b.dataset.v; render(); } } };
async function render() { theme(); FILES = await dbAll(); if (cur !== 'view') document.body.classList.remove('full');
 app.innerHTML = (V[cur] || V.home)();
 if ((cur === 'edit' || cur === 'sign') && ONE && ED) drawStage(); if (cur === 'view') viewMount(); if (cur === 'pages' && PG) pgDrag(); if (cur === 'compress') V.compress.mount(); if (cur === 'merge') mergeDrag();
 if (cur === 'home') { const h = $('#hs'); if (h) h.addEventListener('input', homeSearch); }
 if (cur === 'files') { const q = $('#fq'); if (q) q.addEventListener('change', () => { P.fq = q.value; render(); }), q.addEventListener('keydown', e => { if (e.key === 'Enter') { P.fq = q.value; render(); } }); }
 banner(['home', 'tpls', 'files'].includes(cur)); }
app.addEventListener('click', async e => {
 const b = e.target.closest('[data-go],[data-a]'); if (!b) return; hap();
 if (b.dataset.go) { const g = b.dataset.go; if (['img2pdf', 'scan'].includes(g) && cur !== g) IMGS = []; if (g === 'sec' && cur !== 'sec') SECF = null; if (g === 'smart') SMR = null; const keep = { k: b.dataset.k };
  if (g === 'edit') keep.tool = b.dataset.k || 'text'; if (g === 'sign') keep.tool = 'sign'; if (g === 'compress' && b.dataset.k === 'meta') keep.cm = 'meta';
  if (g === 'pages' && b.dataset.k) { go(g, keep); if (ONE) setTimeout(() => b.dataset.k === 'split' ? pgSplit() : pgCrop(), 120); return; }
  go(g, keep); return; }
 try { await (ACT[cur] || (() => {}))(b.dataset.a, b); } catch (err) { busy(); console.error(err); toast('Bir sorun oluştu: ' + (err.message || err)); }
});
/* klavye kısayolları */
addEventListener('keydown', e => { const m = e.metaKey || e.ctrlKey; const inField = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName);
 if (e.key === 'Escape') { const o = document.querySelector('.ov'); if (o) { o.remove(); return; } if (document.body.classList.contains('full')) { vFull(false); return; } }
 if (!m) { if (!inField && (cur === 'edit' || cur === 'sign') && ED) { if (e.key === 'ArrowRight' && ED.page < ONE.n - 1) { ED.page++; render(); } if (e.key === 'ArrowLeft' && ED.page > 0) { ED.page--; render(); } if ((e.key === 'Backspace' || e.key === 'Delete') && ED.sel) editAct('del', {}); } return; }
 const k = e.key.toLowerCase();
 if (k === 'o') { e.preventDefault(); go('view'); setTimeout(() => viewAct('add', {}), 50); }
 if (k === 'f' && cur === 'view') { e.preventDefault(); const q = $('#vq'); if (q) q.focus(); }
 if (k === 'p' && cur === 'view' && VW.docs[VW.cur]) { e.preventDefault(); printBytes(VW.docs[VW.cur].bytes, VW.docs[VW.cur].name + '.pdf'); }
 if (k === 'z' && (cur === 'edit' || cur === 'sign') && ED && !inField) { e.preventDefault(); editAct(e.shiftKey ? 'redo' : 'undo', {}); }
 if (k === 's' && (cur === 'edit' || cur === 'sign') && ED) { e.preventDefault(); editAct('save', {}); }
});
/* sürükle-bırak (iPad / bilgisayar) */
addEventListener('dragover', e => { e.preventDefault(); });
addEventListener('drop', async e => { e.preventDefault(); const fs = [...(e.dataTransfer || {}).files || []]; if (!fs.length) return; const imgs = fs.filter(f => /^image\//.test(f.type)), pdfs = fs.filter(f => /pdf/.test(f.type) || /\.pdf$/i.test(f.name));
 if (cur === 'merge' && pdfs.length) { for (const f of pdfs) { try { const buf = new Uint8Array(await readBuf(f)); const d = await PDFDocument.load(buf, { ignoreEncryption: true }); DOCS.push({ name: f.name, size: buf.length, pages: d.getPageCount(), buf }); } catch (er) {} } render(); return; }
 if (imgs.length && !pdfs.length) { if (cur !== 'img2pdf') { IMGS = []; go('img2pdf'); } for (const f of imgs) IMGS.push({ f: false, file: f, orig: f, url: URL.createObjectURL(f) }); render(); return; }
 for (const f of pdfs) await viewOpen(new Uint8Array(await readBuf(f)), f.name); });
/* "Birlikte aç" ile gelen PDF */
async function openUrl(u) { if (!u || !/^file:/i.test(u)) return; try { let data, name = decodeURIComponent(u.split('/').pop() || 'Belge.pdf');
  if (PT) { const r = await PT.readUrl({ url: u }); data = fromB64(r.data); name = r.name || name; } else return;
  if (!/\.pdf$/i.test(name)) name += '.pdf'; await viewOpen(data, name); } catch (e) { toast('Dosya açılamadı'); } }
if (CAP.App) { try { CAP.App.addListener('appUrlOpen', d => openUrl(d.url)); CAP.App.getLaunchUrl && CAP.App.getLaunchUrl().then(r => r && openUrl(r.url)).catch(() => {}); } catch (e) {} }
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => theme()); } catch (e) {}
render(); adInit();
setInterval(() => { const d = new Date().getDay(); if (d !== render.d) { render.d = d; theme(); } }, 60000);
try { CAP.SplashScreen && CAP.SplashScreen.hide(); } catch (e) {}
window.PU = { go: (r, p) => go(r, p || {}) };
