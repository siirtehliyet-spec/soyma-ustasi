/* Berber Şekeri – kısa süreli eşleştirme (şeker patlatma) mini oyunu */
(function () {
'use strict';
const COLS = 7, ROWS = 8, NT = 6;
const ICON = ['✂️', '💈', '🪒', '🧴', '💇', '🧔'];
const COL = [['#ff7a8a', '#e23b52'], ['#7cc0ff', '#2f7fe0'], ['#c99bff', '#8a4fe0'], ['#7fe39b', '#2fa957'], ['#ffe07a', '#f0a800'], ['#ffb27a', '#f06a1e']];
const POINT = 10;

let ov, cv, cx, W = 0, H = 0, cell = 40, ox = 0, oy = 0, dpr = 1;
let G = null, st = 'idle', tA = 0, swapA = null, swapB = null, back = false;
let score = 0, time = 0, TOTAL = 45, casc = 0, running = false, ended = false, opts = null, raf = 0, last = 0;
let sel = null, down = null, floats = [], banner = null, uid = 1, shake = 0;

const rnd = n => (Math.random() * n) | 0;
const tile = (t, sp) => ({ t, sp: sp || 0, y: 0, x: 0, id: uid++, s: 1, pop: 0 });
const at = (r, c) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? G[r][c] : null);

function fill() {
  G = [];
  for (let r = 0; r < ROWS; r++) { G.push([]); for (let c = 0; c < COLS; c++) {
    let t; do { t = rnd(NT); } while ((c >= 2 && G[r][c - 1].t === t && G[r][c - 2].t === t) || (r >= 2 && G[r - 1][c].t === t && G[r - 2][c].t === t));
    const o = tile(t); o.x = c; o.y = r - ROWS - 1 - Math.random() * 2; G[r].push(o); } }
  if (!hasMove()) fill();
}

/* ---- eşleşme bulma ---- */
function findMatches(focus) {
  const mark = new Map(), make = [];
  const key = (r, c) => r * COLS + c;
  const runs = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS;) { const t = G[r][c] && G[r][c].t; let e = c + 1; while (e < COLS && G[r][e] && t != null && G[r][e].t === t) e++; if (t != null && e - c >= 3) runs.push({ h: 1, r, c0: c, c1: e - 1, n: e - c }); c = e; }
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS;) { const t = G[r][c] && G[r][c].t; let e = r + 1; while (e < ROWS && G[e][c] && t != null && G[e][c].t === t) e++; if (t != null && e - r >= 3) runs.push({ h: 0, c, r0: r, r1: e - 1, n: e - r }); r = e; }
  const cnt = new Map();
  runs.forEach(R => { for (let i = 0; i < R.n; i++) { const r = R.h ? R.r : R.r0 + i, c = R.h ? R.c0 + i : R.c, k = key(r, c); mark.set(k, [r, c]); cnt.set(k, (cnt.get(k) || 0) + 1); } });
  const used = new Set();
  // L/T: iki doğrunun kesiştiği yer → bomba
  cnt.forEach((n, k) => { if (n > 1) { const [r, c] = mark.get(k); make.push({ r, c, t: G[r][c].t, sp: 3 }); used.add(k); } });
  runs.forEach(R => {
    if (R.n < 4) return;
    const cells = []; for (let i = 0; i < R.n; i++) cells.push(R.h ? [R.r, R.c0 + i] : [R.r0 + i, R.c]);
    if (cells.some(([r, c]) => used.has(key(r, c)))) return;
    let p = cells.find(([r, c]) => focus && focus.some(f => f[0] === r && f[1] === c)) || cells[(cells.length / 2) | 0];
    make.push({ r: p[0], c: p[1], t: G[p[0]][p[1]].t, sp: R.n >= 5 ? 3 : (R.h ? 1 : 2) }); used.add(key(p[0], p[1]));
  });
  return { cells: [...mark.values()], make };
}

/* ---- patlatma (özel taşlar zincirleme) ---- */
function blast(cells, make) {
  const kill = new Map(), q = cells.slice(), key = (r, c) => r * COLS + c;
  const keep = new Set(make.map(m => key(m.r, m.c)));
  while (q.length) {
    const [r, c] = q.pop(), k = key(r, c); if (kill.has(k)) continue; const o = at(r, c); if (!o) continue; kill.set(k, [r, c]);
    if (o.sp && !keep.has(k)) {
      if (o.sp === 1) for (let i = 0; i < COLS; i++) q.push([r, i]);
      else if (o.sp === 2) for (let i = 0; i < ROWS; i++) q.push([i, c]);
      else for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) q.push([r + a, c + b]);
      shake = Math.max(shake, o.sp === 3 ? .3 : .18);
    }
    if (keep.has(k)) keep.delete(k); // yeni özel taş: ilk vuruşta yerinde kalır
  }
  let n = 0;
  kill.forEach(([r, c]) => { const o = G[r][c]; if (!o) return; const m = make.find(m => m.r === r && m.c === c);
    if (m && !o.pop) { o.t = m.t; o.sp = m.sp; o.s = 1.35; return; }
    o.pop = .001; n++; });
  const gain = n * POINT * (1 + casc * .5); score += Math.round(gain);
  if (n) { const [r, c] = cells[0] || [0, 0]; floats.push({ x: c, y: r, txt: '+' + Math.round(gain), t: 0 }); }
  if (casc >= 2) say(['Harika!', 'Süper!', 'Muhteşem!', 'Ustasın!'][Math.min(3, casc - 2)]);
  opts && opts.sfx && opts.sfx('pop', casc);
  return n;
}
function say(t) { banner = { t, k: 0 }; }

function gravity() {
  for (let c = 0; c < COLS; c++) {
    let w = ROWS - 1;
    for (let r = ROWS - 1; r >= 0; r--) { const o = G[r][c]; if (o && !o.pop) { if (w !== r) { G[w][c] = o; G[r][c] = null; } w--; } else if (o && o.pop) G[r][c] = null; }
    let k = 0; for (let r = w; r >= 0; r--) { const o = tile(rnd(NT)); o.x = c; o.y = -1 - k++; G[r][c] = o; }
  }
}

function swapCells(a, b) { const t = G[a[0]][a[1]]; G[a[0]][a[1]] = G[b[0]][b[1]]; G[b[0]][b[1]] = t; }
function hasMove() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (G[r][c].sp) return true;
    for (const [dr, dc] of [[0, 1], [1, 0]]) { const r2 = r + dr, c2 = c + dc; if (r2 >= ROWS || c2 >= COLS) continue;
      swapCells([r, c], [r2, c2]); const ok = findMatches().cells.length > 0; swapCells([r, c], [r2, c2]); if (ok) return true; }
  }
  return false;
}
function shuffle() {
  let guard = 0;
  do { const all = []; G.forEach(row => row.forEach(o => all.push(o))); for (let i = all.length - 1; i > 0; i--) { const j = rnd(i + 1); [all[i], all[j]] = [all[j], all[i]]; }
    let i = 0; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) G[r][c] = all[i++];
  } while ((findMatches().cells.length || !hasMove()) && ++guard < 60);
  if (guard >= 60) fill();
  say('Karıştırıldı!');
}

/* ---- akış ---- */
function trySwap(a, b) {
  if (st !== 'idle' || time <= 0) return;
  if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) !== 1 || !at(b[0], b[1])) return;
  swapA = a; swapB = b; back = false; st = 'swap'; tA = 0; sel = null; opts && opts.sfx && opts.sfx('swap');
}
function afterSwap() {
  swapCells(swapA, swapB);
  const A = G[swapA[0]][swapA[1]], B = G[swapB[0]][swapB[1]];
  const m = findMatches([swapA, swapB]);
  const sp = [A, B].some(o => o.sp);
  if (!m.cells.length && !sp) { swapCells(swapA, swapB); back = true; st = 'swap'; tA = 0; opts && opts.sfx && opts.sfx('bad'); shake = .12; return; }
  casc = 0;
  const cells = m.cells.slice(); if (sp) { if (A.sp) cells.push(swapA.slice()); if (B.sp) cells.push(swapB.slice()); }
  blast(cells, m.make); st = 'clear'; tA = 0;
}
function step(dt) {
  if (running && !ended) { time -= dt; if (time < 0) time = 0; }
  if (st === 'swap') { tA += dt / .16; if (tA >= 1) { if (back) { st = 'idle'; back = false; } else afterSwap(); } }
  else if (st === 'clear') { tA += dt / .2; if (tA >= 1) { gravity(); st = 'fall'; } }
  else if (st === 'fall') {
    let moving = false;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const o = G[r][c]; o.x = c; if (o.y < r) { o.v = (o.v || 0) + 38 * dt; o.y = Math.min(r, o.y + o.v * dt); moving = true; } else { o.y = r; o.v = 0; } }
    if (!moving) { casc++; const m = findMatches(); if (m.cells.length) { blast(m.cells, m.make); st = 'clear'; tA = 0; } else { st = 'idle'; casc = 0; if (!hasMove()) shuffle(); } }
  }
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const o = G[r][c]; if (!o) continue; if (o.pop) o.pop = Math.min(1, o.pop + dt / .2); if (o.s > 1) o.s = Math.max(1, o.s - dt * 2); }
  floats.forEach(f => f.t += dt); floats = floats.filter(f => f.t < .9);
  if (banner) { banner.k += dt; if (banner.k > 1.1) banner = null; }
  if (shake > 0) shake = Math.max(0, shake - dt);
  if (time <= 0 && st === 'idle' && !ended) finish();
}

/* ---- çizim ---- */
function rr(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
function drawTile(o, px, py, k) {
  const s = cell * .9 * k * (o.s || 1), x = px + (cell - s) / 2, y = py + (cell - s) / 2, [a, b] = COL[o.t];
  const g = cx.createLinearGradient(0, y, 0, y + s); g.addColorStop(0, a); g.addColorStop(1, b);
  cx.fillStyle = 'rgba(0,0,0,.22)'; rr(x, y + s * .06, s, s, s * .26); cx.fill();
  cx.fillStyle = g; rr(x, y, s, s, s * .26); cx.fill();
  cx.fillStyle = 'rgba(255,255,255,.35)'; rr(x + s * .12, y + s * .07, s * .76, s * .26, s * .13); cx.fill();
  if (o.sp === 1 || o.sp === 2) { cx.save(); rr(x, y, s, s, s * .26); cx.clip(); cx.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = -1; i < 4; i++) { if (o.sp === 1) cx.fillRect(x, y + s * (.12 + i * .26), s, s * .09); else cx.fillRect(x + s * (.12 + i * .26), y, s * .09, s); } cx.restore(); }
  if (o.sp === 3) { const t = performance.now() / 300; cx.strokeStyle = '#fff'; cx.lineWidth = s * .08; cx.beginPath(); cx.arc(x + s / 2, y + s / 2, s * .46, t, t + 4.4); cx.stroke();
    cx.fillStyle = 'rgba(255,255,255,.35)'; cx.beginPath(); cx.arc(x + s / 2, y + s / 2, s * .42, 0, 7); cx.fill(); }
  cx.font = `${Math.round(s * .58)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText(ICON[o.t], x + s / 2, y + s / 2 + s * .04);
}
function draw() {
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const sx = shake ? (Math.random() - .5) * 8 * shake / .3 : 0, sy = shake ? (Math.random() - .5) * 8 * shake / .3 : 0;
  cx.save(); cx.translate(sx, sy);
  cx.fillStyle = 'rgba(255,255,255,.14)'; rr(ox - 8, oy - 8, cell * COLS + 16, cell * ROWS + 16, 22); cx.fill();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { cx.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.16)'; cx.fillRect(ox + c * cell, oy + r * cell, cell, cell); }
  cx.save(); cx.beginPath(); cx.rect(ox, oy, cell * COLS, cell * ROWS); cx.clip();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const o = G[r][c]; if (!o) continue; let gx = o.x, gy = o.y;
    if (st === 'swap' && swapA && swapB) { const e = tA < 1 ? (back ? 1 - tA : tA) : 1, k = e * e * (3 - 2 * e);
      const isA = r === swapA[0] && c === swapA[1], isB = r === swapB[0] && c === swapB[1];
      if (isA) { gx = lerp(swapA[1], swapB[1], k); gy = lerp(swapA[0], swapB[0], k); } else if (isB) { gx = lerp(swapB[1], swapA[1], k); gy = lerp(swapB[0], swapA[0], k); } }
    const k = o.pop ? Math.max(0, 1 - o.pop) * (1 + o.pop * .3) : 1; if (k <= 0) continue;
    drawTile(o, ox + gx * cell, oy + gy * cell, k);
    if (sel && sel[0] === r && sel[1] === c) { cx.strokeStyle = '#fff'; cx.lineWidth = 4; rr(ox + c * cell + 2, oy + r * cell + 2, cell - 4, cell - 4, cell * .25); cx.stroke(); }
  }
  cx.restore();
  floats.forEach(f => { cx.globalAlpha = 1 - f.t / .9; cx.fillStyle = '#fff'; cx.font = `900 ${Math.round(cell * .42)}px -apple-system,Segoe UI,sans-serif`; cx.textAlign = 'center'; cx.lineWidth = 4; cx.strokeStyle = 'rgba(0,0,0,.35)';
    const x = ox + (f.x + .5) * cell, y = oy + (f.y + .5) * cell - f.t * 40; cx.strokeText(f.txt, x, y); cx.fillText(f.txt, x, y); cx.globalAlpha = 1; });
  if (banner) { const k = Math.min(1, banner.k / .15), a = banner.k > .8 ? 1 - (banner.k - .8) / .3 : 1; cx.globalAlpha = Math.max(0, a); cx.font = `900 ${Math.round(cell * .9 * (.6 + .4 * k))}px -apple-system,Segoe UI,sans-serif`;
    cx.textAlign = 'center'; cx.lineWidth = 8; cx.strokeStyle = '#7b1e2b'; cx.fillStyle = '#ffd34d'; const y = oy + cell * ROWS / 2; cx.strokeText(banner.t, W / 2, y); cx.fillText(banner.t, W / 2, y); cx.globalAlpha = 1; }
  cx.restore();
  // üst bilgi
  const bw = Math.min(W - 40, cell * COLS), bx = (W - bw) / 2, by = oy - 30;
  cx.fillStyle = 'rgba(0,0,0,.25)'; rr(bx, by, bw, 14, 7); cx.fill();
  const tk = Math.max(0, time / TOTAL); cx.fillStyle = tk < .2 ? '#ff5a4e' : '#ffd34d'; rr(bx, by, Math.max(14, bw * tk), 14, 7); cx.fill();
  $s.textContent = score.toLocaleString('tr-TR'); $t.textContent = Math.ceil(time) + ' sn';
}
const lerp = (a, b, t) => a + (b - a) * t;

/* ---- giriş ---- */
function cellAt(e) { const r = cv.getBoundingClientRect(), x = e.clientX - r.left - ox, y = e.clientY - r.top - oy; const c = Math.floor(x / cell), rr_ = Math.floor(y / cell); return c >= 0 && c < COLS && rr_ >= 0 && rr_ < ROWS ? [rr_, c] : null; }
function onDown(e) { e.preventDefault(); if (st !== 'idle' || time <= 0) return; const p = cellAt(e); if (!p) return;
  if (sel && Math.abs(sel[0] - p[0]) + Math.abs(sel[1] - p[1]) === 1) { const a = sel; sel = null; trySwap(a, p); return; }
  down = { p, x: e.clientX, y: e.clientY, id: e.pointerId }; sel = p; }
function onMove(e) { if (!down || e.pointerId !== down.id) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) < cell * .32) return;
  const p = down.p, q = Math.abs(dx) > Math.abs(dy) ? [p[0], p[1] + Math.sign(dx)] : [p[0] + Math.sign(dy), p[1]]; down = null; sel = null; trySwap(p, q); }
function onUp(e) { if (down && e.pointerId === down.id) down = null; }

/* ---- kurulum ---- */
let $s, $t, $res;
function build() {
  ov = document.createElement('div'); ov.id = 'm3';
  ov.innerHTML = `<div class="m3h"><div class="m3t">🍬 Berber Şekeri</div><div class="m3s"><span>⭐ <b id="m3s">0</b></span><span>⏱ <b id="m3t">45 sn</b></span></div></div>
  <canvas id="m3c"></canvas><div class="m3f">Aynı 3 şeyi yan yana getir! 4'lü = şeritli taş, 5'li veya L = bomba</div>
  <div id="m3r"><div class="box"><h2 id="m3rh">Süre doldu!</h2><div id="m3rb"></div><div id="m3rbt"></div></div></div>`;
  document.body.appendChild(ov); cv = ov.querySelector('#m3c'); cx = cv.getContext('2d'); $s = ov.querySelector('#m3s'); $t = ov.querySelector('#m3t'); $res = ov.querySelector('#m3r');
  cv.addEventListener('pointerdown', onDown); addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
  addEventListener('resize', () => { if (ov.style.display === 'flex') layout(); });
}
function layout() {
  dpr = Math.min(devicePixelRatio || 1, 2); const r = ov.getBoundingClientRect(); const hh = ov.querySelector('.m3h').offsetHeight + ov.querySelector('.m3f').offsetHeight + 70;
  W = r.width; H = Math.max(200, r.height - hh); cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr;
  cell = Math.floor(Math.min((W - 28) / COLS, (H - 64) / ROWS, 72)); ox = Math.round((W - cell * COLS) / 2); oy = Math.round(36 + (H - 52 - cell * ROWS) * .35);
}
function loop(now) { raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; step(dt); draw(); }
function finish() { ended = true; running = false; opts && opts.sfx && opts.sfx('end');
  const res = opts && opts.onEnd ? opts.onEnd(score) : null;
  ov.querySelector('#m3rh').textContent = score >= 3000 ? '🏆 Süper oyun!' : '⏰ Süre doldu!';
  ov.querySelector('#m3rb').innerHTML = `Puan: <b>${score.toLocaleString('tr-TR')}</b>` + (res && res.html ? `<br>${res.html}` : '');
  const bt = ov.querySelector('#m3rbt'); bt.innerHTML = ''; (res && res.buttons || [{ t: 'Kapat', y: 1, f: () => {} }]).forEach(b => { const e = document.createElement('button'); e.className = 'wide' + (b.y ? ' y' : ''); e.textContent = b.t; e.onclick = () => { if (b.f(e) !== false) close(); }; bt.appendChild(e); });
  $res.style.display = 'flex';
}
function close() { cancelAnimationFrame(raf); ov.style.display = 'none'; $res.style.display = 'none'; running = false; opts && opts.onClose && opts.onClose(); }
function open(o) {
  opts = o || {}; if (!ov) build(); TOTAL = opts.seconds || 45; time = TOTAL; score = 0; casc = 0; ended = false; running = true; st = 'fall'; sel = null; down = null; floats = []; banner = null; shake = 0;
  ov.style.display = 'flex'; $res.style.display = 'none'; layout(); fill(); say('Başla!'); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
}
window.M3 = { open, close, get open_() { return ov && ov.style.display === 'flex'; },
  // test kancaları
  _t: { get G() { return G; }, get st() { return st; }, get score() { return score; }, set time(v) { time = v; }, get time() { return time; }, step, fill, findMatches, hasMove, trySwap, shuffle, swapCells, COLS, ROWS } };
})();
