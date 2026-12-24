'use strict';
// ================= Grafik 2: canlı taşlar, kırılan taş parçaları, bölgeye göre arka plan =================
(() => {
  const $ = id => document.getElementById(id);
  // ---------- 1) canlı taşlar: ara ara bir taş kıpırdar, zıplar ya da parlar
  let idleT = 0;
  function idle(now) {
    try {
      if (!$('game').classList.contains('on') || (typeof busy !== 'undefined' && busy) || now < idleT) return;
      idleT = now + 260 + Math.random() * 380;
      const r = (Math.random() * ROWS) | 0, c = (Math.random() * COLS) | 0, p = grid[r] && grid[r][c];
      if (!p || p.die || p.dr) return;
      const m = Math.random();
      if (p.k === 1 && !p.sp && m < .7) { p.bl = 1; if (Math.random() < .3) setTimeout(() => { p.bl = 1; }, 260); }   // nazar göz kırpar
      else if (p.k === 3 && !p.sp) p.jig = .7;                                                     // lale sallanır
      else if (m < .45) p.jig = .55; else if (m < .8) p.pop = .55; else p.sq = 1;
    } catch (e) {}
  }

  // ---------- 2) kırılan taş: taşın kendi resmi üçgen parçalara ayrılıp savrulur
  const fx = document.createElement('canvas'); fx.id = 'shardCv'; let fg = fx.getContext('2d'), sh = [], last = 0;
  function place() {
    const b = $('board'), w = $('boardWrap'); if (!b || !w) return false;
    if (fx.parentNode !== w) w.appendChild(fx);
    const D = Math.min(2, devicePixelRatio || 1), W = b.clientWidth, H = b.clientHeight;
    fx.style.left = (b.offsetLeft + b.clientLeft) + 'px'; fx.style.top = (b.offsetTop + b.clientTop) + 'px';
    fx.style.width = W + 'px'; fx.style.height = H + 'px';
    if (fx.width !== Math.round(W * D) || fx.height !== Math.round(H * D)) { fx.width = Math.round(W * D); fx.height = Math.round(H * D); }
    fg.setTransform(D, 0, 0, D, 0, 0); return true;
  }
  function shatter(c, r, img) {
    if (!img || sh.length > 260) return;
    const src = (typeof sprC === 'function' ? sprC(img) : img) || img, cx0 = (c + .5) * CS, cy0 = (r + .5) * CS, s = CS * .95;
    // 3x3 ızgarayı üçgenlere böl
    const n = 3, P = [];
    for (let j = 0; j <= n; j++) { P.push([]); for (let i = 0; i <= n; i++) P[j].push([(i / n - .5) * s + (i % n ? (Math.random() - .5) * s * .12 : 0), (j / n - .5) * s + (j % n ? (Math.random() - .5) * s * .12 : 0)]); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = P[j][i], b = P[j][i + 1], cc = P[j + 1][i], d = P[j + 1][i + 1];
      for (const tri of [[a, b, d], [a, d, cc]]) {
        if (Math.random() < .35) continue;
        const mx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, my = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, an = Math.atan2(my, mx) + (Math.random() - .5) * .8, sp = CS * (4 + Math.random() * 5);
        sh.push({ src, tri, mx, my, x: cx0 + mx, y: cy0 + my, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - CS * 4, rot: 0, vr: (Math.random() - .5) * 14, l: 1, s });
      }
    }
  }
  function drawShards(dt) {
    if (!sh.length) { if (last) { fg.clearRect(0, 0, fx.width, fx.height); last = 0; } return; }
    if (!place()) return; last = 1;
    fg.clearRect(0, 0, fx.width, fx.height);
    for (let i = sh.length - 1; i >= 0; i--) {
      const q = sh[i]; q.l -= dt * 1.6; if (q.l <= 0) { sh.splice(i, 1); continue; }
      q.vy += CS * 26 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.rot += q.vr * dt;
      const z = .55 + .45 * q.l;
      fg.save(); fg.globalAlpha = Math.min(1, q.l * 1.8); fg.translate(q.x, q.y); fg.rotate(q.rot); fg.scale(z, z); fg.translate(-q.mx, -q.my);
      fg.beginPath(); fg.moveTo(q.tri[0][0], q.tri[0][1]); fg.lineTo(q.tri[1][0], q.tri[1][1]); fg.lineTo(q.tri[2][0], q.tri[2][1]); fg.closePath();
      fg.save(); fg.clip(); fg.drawImage(q.src, -q.s / 2, -q.s / 2, q.s, q.s); fg.restore();
      fg.globalCompositeOperation = 'lighter'; fg.strokeStyle = `rgba(255,255,255,${.5 * q.l})`; fg.lineWidth = 1; fg.stroke();
      fg.restore();
    }
  }
  const _burst = window.burstAt;
  if (typeof _burst === 'function') window.burstAt = burstAt = function (c, r, col, n) {
    try { const p = grid[r] && grid[r][c]; if (p && !p.dr) { const im = SPRITE[p.sp || ('p' + p.k)]; if (im && (im.naturalWidth || im.width)) shatter(c, r, im); } } catch (e) {}
    return _burst.apply(this, arguments);
  };

  // ---------- 3) bölüm arka planı: oynadığın saray bölgesi
  const AREA_IDS = ['avlu', 'lale', 'taht', 'harem', 'hazine', 'bahce', 'hamam', 'mutfak', 'kutuphane', 'divan', 'ahir', 'rasathane', 'iskele', 'asma', 'kushane2', 'yildizc', 'musiki', 'yildizh', 'fener', 'inci', 'buzgol', 'kizak', 'karhamam', 'sahin', 'ocak', 'kisbahce', 'saatk', 'gumus', 'kervan', 'baharat', 'degirmen', 'hali', 'cadir', 'hurma', 'kumsaati', 'zumrut', 'kayik', 'limonluk', 'tavusb', 'cini', 'carsi', 'golge', 'saats', 'turkuaz', 'elmas', 'kuyum', 'gol', 'mantar', 'lamba', 'hazine2', 'kristalk', 'ametist'];
  const _sb = window.setBg;
  if (typeof _sb === 'function') window.setBg = setBg = function (n) {
    if (n === 0) return _sb.apply(this, arguments);
    try {
      const id = AREA_IDS[Math.min(AREA_IDS.length - 1, (SV.pal && SV.pal.a) | 0)], k = 'area_' + id, L = $('bgL');
      if (!L || L.dataset.k === k) return; L.dataset.k = k;
      const d = document.createElement('div'); d.className = 'bgImg2 areaBg'; d.style.backgroundImage = `url(img/area/${id}_g.webp)`;
      L.insertBefore(d, L.querySelector('.lg')); requestAnimationFrame(() => d.classList.add('on'));
      setTimeout(() => { [...L.querySelectorAll('.bgImg2')].forEach(x => { if (x !== d) x.remove(); }); const b = $('bgImg'); if (b) b.style.opacity = 0; }, 1300);
    } catch (e) { return _sb.apply(this, arguments); }
  };

  // ---------- 4) gece-gündüz: saray ve bölüm ekranı telefonun saatine göre
  function dayNight() {
    const h = new Date().getHours(), mode = (h >= 20 || h < 6) ? 'night' : (h >= 18 || h < 7) ? 'dusk' : 'day';
    document.body.classList.remove('tod-night', 'tod-dusk', 'tod-day'); document.body.classList.add('tod-' + mode);
  }
  { const t = document.createElement('div'); t.id = 'todFx'; document.body.appendChild(t); }
  dayNight(); setInterval(dayNight, 60000);

  let lt = performance.now();
  (function loop(now) { const dt = Math.min(.05, (now - lt) / 1000); lt = now; idle(now); try { drawShards(dt); } catch (e) {} requestAnimationFrame(loop); })(lt);
})();
