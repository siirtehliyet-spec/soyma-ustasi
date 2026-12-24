'use strict';
// ================= Görsel cila: bildirim balonu, ekran geçişleri, canlı arka plan =================
(() => {
  // ---------- bildirimler: kısa sözcükler büyük altın yazı, uzun mesajlar her şeyin üstünde okunur balon
  const box = document.createElement('div'); box.id = 'note'; document.body.appendChild(box);
  let noteT = null; const Q = []; let busyN = false;
  const ICO = { '⭐': 'i_star', '✓': 'i_check', '✔': 'i_check', '❤️': 'i_heart', '❤': 'i_heart', '🪙': 'i_coin', '🎁': 'i_chest' };
  function deco(s) {
    s = String(s).replace(/🎬\s*/g, '').replace(/💪|🏆|👳|🍯/g, '');
    for (const k in ICO) s = s.split(k).join('<img class="ic" src="img/' + ICO[k] + '.png">');
    return s.trim();
  }
  function next() {
    if (!Q.length) { busyN = false; return; } busyN = true;
    const s = Q.shift(), plain = s.replace(/<[^>]*>/g, '').trim();
    box.innerHTML = '<span>' + s + '</span>';
    box.classList.remove('on'); box.style.removeProperty('margin-top');
    // oyunda hedef ve hamle kutusunu kapatmasın: tahtanın hemen üstünde durur
    if (document.getElementById('game').classList.contains('on') && !document.getElementById('modal').classList.contains('on')) { const b = document.getElementById('board').getBoundingClientRect(), z = +getComputedStyle(box).zoom || 1; box.style.setProperty('margin-top', Math.max(0, b.top / z + 6 - box.offsetHeight - box.offsetTop) + 'px', 'important'); }
    void box.offsetWidth; box.classList.add('on');
    clearTimeout(noteT);
    noteT = setTimeout(() => { box.classList.remove('on'); setTimeout(next, 320); }, Math.min(3800, 1500 + plain.length * 40));
  }
  window.toast = toast = function (s) {
    s = deco(s); if (!s) return;
    if (Q.includes(s) || (busyN && box.textContent === s.replace(/<[^>]*>/g, ''))) return;
    Q.push(s); if (Q.length > 4) Q.shift();
    if (!busyN) next();
  };

  // ---------- ekran geçişi: altın parıltılı perde
  const cur = document.createElement('div'); cur.id = 'curtain';
  cur.innerHTML = '<i></i><b></b>'; document.body.appendChild(cur);
  const _show = window.show; let last = (document.querySelector('.scr.on') || {}).id || null;
  window.show = show = function (id) {
    if (last && last !== id && (id === 'game' || id === 'home')) {
      cur.classList.remove('go'); void cur.offsetWidth; cur.classList.add('go');
      setTimeout(() => cur.classList.remove('go'), 1000);
      last = id; return _show.apply(this, arguments);
    }
    last = id; return _show.apply(this, arguments);
  };

  // ---------- canlı arka plan (bölüm ekranı): yıldız, ışık hüzmesi, uçuşan parıltı, kayan yıldız
  const cv = document.createElement('canvas'); cv.id = 'bgFx'; document.body.appendChild(cv);
  const g = cv.getContext('2d'); let W = 0, H = 0, D = 1;
  function fit() { W = innerWidth; H = innerHeight; cv.width = W; cv.height = H; }
  fit(); addEventListener('resize', fit);
  const R = (a, b) => a + Math.random() * (b - a);
  // hafif surum: hazir parilti resmi, tek cozunurluk, saniyede 30 kare; pencere acikken durur
  const dot = c => { const k = document.createElement('canvas'); k.width = k.height = 32; const q = k.getContext('2d'), r = q.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, `rgba(${c},.85)`); r.addColorStop(1, `rgba(${c},0)`); q.fillStyle = r; q.fillRect(0, 0, 32, 32); return k; };
  const DOT = [dot('255,215,120'), dot('255,170,230'), dot('255,250,230')];
  const motes = Array.from({ length: 22 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: R(3, 9), vx: R(-.01, .01), vy: R(-.03, -.008), p: R(0, 9), d: DOT[i % 3] }));
  let lastT = 0, shown = null;
  function loop(now) {
    requestAnimationFrame(loop);
    const on = $g.classList.contains('on') && !$m.classList.contains('on');
    if (on !== shown) { shown = on; if (!$g.classList.contains('on')) g.clearRect(0, 0, W, H); }
    if (!on || document.hidden || now - lastT < 32) return;
    const dt = Math.min(.05, (now - lastT) / 1000); lastT = now; const t = now / 1000;
    g.clearRect(0, 0, W, H);
    for (const m of motes) { m.x += m.vx * dt + Math.sin(t + m.p) * .0008; m.y += m.vy * dt; if (m.y < -.05) { m.y = 1.05; m.x = Math.random(); }
      g.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * 1.3 + m.p)); g.drawImage(m.d, m.x * W - m.s, m.y * H - m.s, m.s * 2, m.s * 2); }
    g.globalAlpha = 1;
  }
  const $g = document.getElementById('game'), $m = document.getElementById('modal');
  requestAnimationFrame(loop);

  // ---------- pencere açılınca altın parıltı halkası
  const _modal = window.modal;
  window.modal = modal = function () {
    const r = _modal.apply(this, arguments);
    const mb = document.getElementById('mbox');
    if (mb && !mb.querySelector('.mSpark')) { const s = document.createElement('div'); s.className = 'mSpark'; for (let i = 0; i < 14; i++) { const p = document.createElement('i'); p.style.setProperty('--a', (i * 360 / 14) + 'deg'); p.style.animationDelay = (i % 4) * .05 + 's'; s.appendChild(p); } mb.appendChild(s); }
    return r;
  };
})();
// ---------- tahta çerçevesi (ince, Gemini): FRM ile seçilir
(() => { const k = (typeof SV !== 'undefined' && SV.frm) || 1; document.body.classList.add('frm' + k); window.FRM_FB = 12; })();
// ---------- Tahta zemini (Royal tarzı): tek parça, köşeleri yuvarlak, açık renk kenarlı, şekle uyan
const BOARD_TINT = [[24, 92, 112], [42, 70, 128], [74, 56, 124], [22, 100, 98], [96, 48, 92]];
function cellPath(g, x, y, w, h, tl, tr, br, bl) {
  g.moveTo(x + tl, y); g.lineTo(x + w - tr, y); tr ? g.arcTo(x + w, y, x + w, y + tr, tr) : g.lineTo(x + w, y);
  g.lineTo(x + w, y + h - br); br ? g.arcTo(x + w, y + h, x + w - br, y + h, br) : g.lineTo(x + w, y + h);
  g.lineTo(x + bl, y + h); bl ? g.arcTo(x, y + h, x, y + h - bl, bl) : g.lineTo(x, y + h);
  g.lineTo(x, y + tl); tl ? g.arcTo(x, y, x + tl, y, tl) : g.lineTo(x, y); g.closePath();
}
let BGC = null, BGG = null;
function boardBG(now) {
  if (BGC && BGC._l === lvl && BGC._cs === CS && now - BGC._t < 500) return;
  const wrap = document.getElementById('boardWrap'), bd = document.getElementById('board'); if (!wrap || !bd) return;
  if (!BGC) { BGC = document.createElement('canvas'); BGC.id = 'boardBg'; wrap.insertBefore(BGC, wrap.firstChild); BGG = BGC.getContext('2d'); }
  const M = Math.round(CS * .35), D = Math.min(2, devicePixelRatio || 1), W = COLS * CS + 2 * M, H = ROWS * CS + 2 * M;
  if (BGC.width !== Math.round(W * D) || BGC.height !== Math.round(H * D)) { BGC.width = Math.round(W * D); BGC.height = Math.round(H * D); BGC.style.width = W + 'px'; BGC.style.height = H + 'px'; }
  BGC.style.left = (bd.offsetLeft + (bd.clientLeft || 0) - M) + 'px'; BGC.style.top = (bd.offsetTop + (bd.clientTop || 0) - M) + 'px';
  const key = (document.body.classList.contains('hardLv2') ? 'hh' : document.body.classList.contains('hardLv') ? 'h' : '') + CS + '|' + box.map(r => r.map(v => v === HOLE ? 1 : 0).join('')).join('') + '|' + ((typeof SV !== 'undefined' && (window.CURL || SV.lvl)) || 1);
  BGC._l = lvl; BGC._cs = CS; BGC._t = now;
  if (BGC._k === key) return; BGC._k = key;
  const n = (typeof SV !== 'undefined' && (window.CURL || SV.lvl)) || 1, T = document.body.classList.contains('hardLv2') ? [58, 12, 30] : document.body.classList.contains('hardLv') ? [84, 24, 46] : BOARD_TINT[Math.floor((n - 1) / 5) % BOARD_TINT.length];
  const g = BGG; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.translate(M, M);
  const on = (r, c) => r >= 0 && c >= 0 && r < ROWS && c < COLS && box[r][c] !== HOLE;
  const R = CS * .32;
  const shape = (pad) => {
    g.beginPath();
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (!on(r, c)) continue;
      const u = on(r - 1, c), d = on(r + 1, c), l = on(r, c - 1), rt = on(r, c + 1);
      const tl = !u && !l ? R : 0, tr = !u && !rt ? R : 0, br = !d && !rt ? R : 0, bl = !d && !l ? R : 0;
      const x0 = c * CS - (l ? 0 : pad), y0 = r * CS - (u ? 0 : pad), x1 = (c + 1) * CS + (rt ? 0 : pad), y1 = (r + 1) * CS + (d ? 0 : pad);
      cellPath(g, x0, y0, x1 - x0 + (rt ? .6 : 0), y1 - y0 + (d ? .6 : 0), tl && tl + pad, tr && tr + pad, br && br + pad, bl && bl + pad);
    }
  };
  const P = CS * .1;
  const hd = document.body.classList.contains('hardLv'); g.save(); g.shadowColor = hd ? 'rgba(255,50,30,.95)' : 'rgba(0,0,0,.5)'; g.shadowBlur = 16; g.shadowOffsetY = 7;
  shape(P + 6); g.fillStyle = 'rgba(25,12,60,.6)'; g.fill(); g.restore();
  shape(P + 7); g.fillStyle = '#6b3b06'; g.fill(); const fg = g.createLinearGradient(0, 0, 0, ROWS * CS); fg.addColorStop(0, '#ffe38a'); fg.addColorStop(.5, '#f0b030'); fg.addColorStop(1, '#c97f14'); shape(P + 5.500); g.fillStyle = fg; g.fill(); shape(P + 1.500); g.fillStyle = '#6b3b06'; g.fill();
  shape(P); g.fillStyle = `rgba(${T[0]},${T[1]},${T[2]},.95)`; g.fill();
  g.save(); shape(P); g.clip();
  g.fillStyle = 'rgba(255,255,255,.07)';
  const gr = g.createLinearGradient(0, 0, 0, ROWS * CS);
  gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,20,.18)');
  g.fillStyle = gr; g.fillRect(-P, -P, COLS * CS + 2 * P, ROWS * CS + 2 * P);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (on(r, c)) { const m = CS * .03, q = CS * .2, x = c * CS + m, y = r * CS + m, s = CS - 2 * m; g.beginPath(); g.moveTo(x + q, y); g.lineTo(x + s - q, y); g.lineTo(x + s, y + q); g.lineTo(x + s, y + s - q); g.lineTo(x + s - q, y + s); g.lineTo(x + q, y + s); g.lineTo(x, y + s - q); g.lineTo(x, y + q); g.closePath(); g.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.15)' : 'rgba(255,255,255,.21)'; g.fill(); }
  // cini derzi: hucre kosesinde kucuk altin sekiz kollu yildiz
  g.fillStyle = 'rgba(246,198,83,.8)'; for (let r = 1; r < ROWS; r++) for (let c = 1; c < COLS; c++) if (on(r, c) && on(r - 1, c) && on(r, c - 1) && on(r - 1, c - 1)) { const x = c * CS, y = r * CS, k = CS * .075; g.fillRect(x - k, y - k, 2 * k, 2 * k); g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-k, -k, 2 * k, 2 * k); g.restore(); }
  g.restore();
}
document.body.classList.remove('frm1', 'frm2', 'frm3', 'frm4'); document.body.classList.add('frm0'); window.FRM_FB = 13;
