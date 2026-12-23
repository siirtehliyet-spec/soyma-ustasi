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
    box.classList.remove('on'); void box.offsetWidth; box.classList.add('on');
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
  function fit() { D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0); }
  fit(); addEventListener('resize', fit);
  const R = (a, b) => a + Math.random() * (b - a);
  const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random() * .55, s: R(.6, 2), p: R(0, 9), v: R(.6, 2) }));
  const motes = Array.from({ length: 36 }, () => ({ x: Math.random(), y: Math.random(), s: R(1, 3.2), vx: R(-.01, .01), vy: R(-.03, -.008), p: R(0, 9), h: Math.random() < .5 ? '255,215,120' : '255,170,230' }));
  let shoot = null, lastT = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const on = document.getElementById('game') && document.getElementById('game').classList.contains('on');
    cv.style.opacity = on ? 1 : 0; if (!on) { lastT = now; return; }
    const dt = Math.min(.05, (now - lastT) / 1000 || .016); lastT = now; const t = now / 1000;
    g.clearRect(0, 0, W, H);
    // ışık hüzmeleri
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(W * .5, -H * .08);
    for (let i = 0; i < 5; i++) {
      const a = -0.55 + i * .27 + Math.sin(t * .15 + i) * .05, al = .05 + .035 * Math.sin(t * .6 + i * 1.7);
      g.save(); g.rotate(a); const gr = g.createLinearGradient(0, 0, 0, H * 1.1);
      gr.addColorStop(0, `rgba(255,225,150,${al})`); gr.addColorStop(1, 'rgba(255,225,150,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.lineTo(90, H * 1.1); g.lineTo(-90, H * 1.1); g.fill(); g.restore();
    }
    g.restore();
    // yıldızlar
    g.globalCompositeOperation = 'lighter';
    stars.forEach(s => { const b = .25 + .75 * Math.abs(Math.sin(t * s.v + s.p)); g.fillStyle = `rgba(255,250,230,${b * .9})`; g.beginPath(); g.arc(s.x * W, s.y * H, s.s * b, 0, 7); g.fill(); if (b > .93 && s.s > 1.4) { g.fillRect(s.x * W - s.s * 4, s.y * H - .5, s.s * 8, 1); g.fillRect(s.x * W - .5, s.y * H - s.s * 4, 1, s.s * 8); } });
    // uçuşan parıltılar
    motes.forEach(m => {
      m.x += m.vx * dt + Math.sin(t + m.p) * .0004; m.y += m.vy * dt; if (m.y < -.05) { m.y = 1.05; m.x = Math.random(); }
      const b = .4 + .6 * Math.abs(Math.sin(t * 1.3 + m.p)), r = m.s * 3;
      const gr = g.createRadialGradient(m.x * W, m.y * H, 0, m.x * W, m.y * H, r);
      gr.addColorStop(0, `rgba(${m.h},${.75 * b})`); gr.addColorStop(1, `rgba(${m.h},0)`);
      g.fillStyle = gr; g.beginPath(); g.arc(m.x * W, m.y * H, r, 0, 7); g.fill();
    });
    // kayan yıldız
    if (!shoot && Math.random() < dt * .12) shoot = { x: R(.1, .7) * W, y: R(.02, .25) * H, l: 1 };
    if (shoot) {
      shoot.l -= dt * 1.4; shoot.x += 520 * dt; shoot.y += 200 * dt;
      const gr = g.createLinearGradient(shoot.x, shoot.y, shoot.x - 120, shoot.y - 46);
      gr.addColorStop(0, `rgba(255,255,255,${Math.max(0, shoot.l)})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.strokeStyle = gr; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(shoot.x, shoot.y); g.lineTo(shoot.x - 120, shoot.y - 46); g.stroke();
      if (shoot.l <= 0) shoot = null;
    }
    g.globalCompositeOperation = 'source-over';
  }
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
const BOARD_TINT = [[116, 134, 200], [104, 146, 198], [126, 132, 196], [102, 152, 188], [116, 140, 190]];
function cellPath(g, x, y, w, h, tl, tr, br, bl) {
  g.moveTo(x + tl, y); g.lineTo(x + w - tr, y); tr ? g.arcTo(x + w, y, x + w, y + tr, tr) : g.lineTo(x + w, y);
  g.lineTo(x + w, y + h - br); br ? g.arcTo(x + w, y + h, x + w - br, y + h, br) : g.lineTo(x + w, y + h);
  g.lineTo(x + bl, y + h); bl ? g.arcTo(x, y + h, x, y + h - bl, bl) : g.lineTo(x, y + h);
  g.lineTo(x, y + tl); tl ? g.arcTo(x, y, x + tl, y, tl) : g.lineTo(x, y); g.closePath();
}
let BGC = null, BGG = null;
function boardBG(now) {
  const wrap = document.getElementById('boardWrap'), bd = document.getElementById('board'); if (!wrap || !bd) return;
  if (!BGC) { BGC = document.createElement('canvas'); BGC.id = 'boardBg'; wrap.insertBefore(BGC, wrap.firstChild); BGG = BGC.getContext('2d'); }
  const M = Math.round(CS * .35), D = Math.min(2, devicePixelRatio || 1), W = COLS * CS + 2 * M, H = ROWS * CS + 2 * M;
  if (BGC.width !== Math.round(W * D) || BGC.height !== Math.round(H * D)) { BGC.width = Math.round(W * D); BGC.height = Math.round(H * D); BGC.style.width = W + 'px'; BGC.style.height = H + 'px'; }
  BGC.style.left = (bd.offsetLeft + (bd.clientLeft || 0) - M) + 'px'; BGC.style.top = (bd.offsetTop + (bd.clientTop || 0) - M) + 'px';
  const key = CS + '|' + box.map(r => r.map(v => v === HOLE ? 1 : 0).join('')).join('') + '|' + ((typeof SV !== 'undefined' && (window.CURL || SV.lvl)) || 1);
  if (BGC._k === key) return; BGC._k = key;
  const n = (typeof SV !== 'undefined' && (window.CURL || SV.lvl)) || 1, T = BOARD_TINT[Math.floor((n - 1) / 5) % BOARD_TINT.length];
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
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 16; g.shadowOffsetY = 7;
  shape(P + 6); g.fillStyle = 'rgba(25,12,60,.6)'; g.fill(); g.restore();
  shape(P + 4); g.fillStyle = 'rgba(236,232,255,.95)'; g.fill();
  shape(P); g.fillStyle = `rgba(${T[0]},${T[1]},${T[2]},.88)`; g.fill();
  g.save(); shape(P); g.clip();
  g.fillStyle = 'rgba(255,255,255,.07)';
  const gr = g.createLinearGradient(0, 0, 0, ROWS * CS);
  gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,20,.18)');
  g.fillStyle = gr; g.fillRect(-P, -P, COLS * CS + 2 * P, ROWS * CS + 2 * P);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (on(r, c)) { const m = CS * .035, q = CS * .17; g.beginPath(); cellPath(g, c * CS + m, r * CS + m, CS - 2 * m, CS - 2 * m, q, q, q, q); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill(); }
  g.restore();
}
document.body.classList.remove('frm1', 'frm2', 'frm3', 'frm4'); document.body.classList.add('frm0'); window.FRM_FB = 13;
