'use strict';
// ================= Açılış: logodan oyuna kesintisiz giriş =================
// 1) mor gece (iOS açılış ekranıyla aynı renk) 2) "Sultan Match" harf harf, ışıltılı altın kaya
// parçalarından birleşir 3) logo parlar, şekerler fırlar, yükleme dolar 4) altın halkayla ana ekran açılır.
(() => {
  const D = document;
  const LET = [[0, 0, 161, 221, 6, 108], [167, 0, 154, 169, 153, 140], [327, 0, 77, 214, 301, 85], [410, 0, 110, 204, 364, 98], [526, 0, 150, 169, 455, 141], [682, 0, 159, 177, 593, 156], [847, 0, 192, 195, 80, 304], [1045, 0, 123, 153, 261, 324], [1174, 0, 104, 174, 362, 301], [1284, 0, 123, 144, 441, 336], [1413, 0, 138, 194, 543, 306]];
  const LW0 = 760, LH0 = 536;
  const ov = D.createElement('div'); ov.id = 'intro';
  ov.innerHTML = '<div class="cur l"><i></i></div><div class="cur r"><i></i></div><canvas id="inCv"></canvas><div id="inRays"></div><div id="inLogoW"><img id="inLogo" src="img/intro_logo.png" alt=""><i></i></div><div id="inSul"><img class="a" src="img/intro_sul_a.png" alt=""><img class="b" src="img/intro_sul_b.png" alt=""></div><div id="inCandy"></div><div id="inFlash"></div><div id="inSkip">Geç ›</div>';
  D.body.appendChild(ov);
    window.INTRO_ON = true;
  const ISFX = (k, v) => { try { if (localStorage.getItem('sm_mute') === '1') return; const A = window.__iAC || (window.__iAC = new (window.AudioContext || window.webkitAudioContext)()); try { A.resume(); } catch (e) {} fetch('sfx/' + k + '.m4a?v=6').then(r => r.arrayBuffer()).then(b => A.decodeAudioData(b)).then(buf => { const s = A.createBufferSource(), g = A.createGain(); g.gain.value = v || .7; s.buffer = buf; s.connect(g); g.connect(A.destination); s.start(); }).catch(() => {}); } catch (e) {} };
  const img = src => { const i = new Image(); i.src = src; return i; };
  const SPR = img('img/intro_letters.png'), PLATE = img('img/intro_plate.png');
  requestAnimationFrame(() => requestAnimationFrame(() => { try { const S = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.SplashScreen; if (S) S.hide({ fadeOutDuration: 0 }); } catch (e) {} }));
  const cv = ov.querySelector('#inCv'), g = cv.getContext('2d'); let W = 0, H = 0, dpr = 1, lw = 300, lh = 211, lx = 0, ly = 0, sw = 300, sh = 290;
  const fit = () => {
    dpr = Math.min(3, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.imageSmoothingQuality = 'high';
    lw = Math.min(W * .8, 340, H * .38); lh = lw * LH0 / LW0; lx = (W - lw) / 2; ly = H * .2 - lh / 2;
    sw = Math.min(W * .95, H * .44 * 535 / 520); sh = sw * 520 / 535;
    const L = ov.querySelector('#inLogoW'); L.style.width = lw + 'px'; L.style.left = lx + 'px'; L.style.top = ly + 'px';
  };
  fit(); addEventListener('resize', fit);
  const sc = () => lw / LW0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const shards = LET.map((L, li) => {
    const [sx, sy, w, h] = L, n = 3, P = [];
    for (let j = 0; j <= n; j++) { P.push([]); for (let i = 0; i <= n; i++) { const ex = i === 0 || i === n, ey = j === 0 || j === n; P[j].push([w * i / n + (ex ? 0 : rnd(-.18, .18) * w / n), h * j / n + (ey ? 0 : rnd(-.18, .18) * h / n)]); } }
    const T = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i], d = P[j + 1][i + 1];
      for (const tri of (Math.random() < .5 ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]])) {
        const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, an = rnd(0, 6.283), dist = rnd(.9, 1.7);
        T.push({ tri, cx, cy, dx: Math.cos(an) * dist, dy: Math.sin(an) * dist - .25, rot: rnd(-3, 3), d: rnd(0, 120) });
      }
    }
    return { L, T, start: 260 + li * 135, snapped: false, flash: 0 };
  });
  const stars = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), r: .5 + Math.random() * 1.6, p: Math.random() * 6 }));
  const glints = [], dust = [];
  const glint = (x, y, s) => glints.push({ x, y, s: s || 1, t: 0, r: rnd(0, 3) });
  const box = ov.querySelector('#inCandy'), N = 6, C = [];
  for (let i = 0; i < N; i++) { const im = D.createElement('img'); im.src = 'img/p' + i + '.png'; box.appendChild(im); C.push(im); }
  const want = ['img/intro_logo.png', 'img/intro_sul_b.png', 'img/p0.png', 'img/p1.png', 'img/p2.png', 'img/p3.png', 'img/p4.png', 'img/p5.png', 'img/intro_sul_a.png', 'img/area/harita.webp'];
  try {
    const sv = JSON.parse(localStorage.getItem('sm_save_v2') || '{}');
    const ids = ['avlu', 'lale', 'taht', 'harem', 'hazine', 'bahce', 'hamam', 'mutfak', 'kutuphane', 'divan', 'ahir', 'rasathane'];
    const a = ids[Math.min(ids.length - 1, (sv.pal && sv.pal.view) | 0)]; want.push('img/area/' + a + '.webp', 'img/area/' + a + '_r.webp');
  } catch (e) {}
  let got = 0, ready = false;
  const load = src => new Promise(r => { const im = new Image(); im.onload = im.onerror = () => { (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { got++; r(); }); }; im.src = src; });
  const pageLoad = new Promise(r => D.readyState === 'complete' ? r() : addEventListener('load', r));
  Promise.race([Promise.all([Promise.all(want.map(load)), pageLoad]), new Promise(r => setTimeout(r, 8000))]).then(() => { ready = true; });
  const ease = { out: k => 1 - Math.pow(1 - k, 3), back: k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); }, io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2 };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), seg = (t, a, b) => cl((t - a) / (b - a), 0, 1);
  const FLY = 620, LAST = shards[shards.length - 1].start + FLY + 120, PLATE_T = LAST - 250, SWAP = LAST + 250, ZOOM_T = SWAP + 3200, MIN = ZOOM_T + 1100;
  const sul = ov.querySelector('#inSul'), sulA = sul.querySelector('.a'), sulB = sul.querySelector('.b');
  const flash = ov.querySelector('#inFlash'), logo = ov.querySelector('#inLogoW'), rays = ov.querySelector('#inRays'), skip = ov.querySelector('#inSkip');
  let T0 = 0, shown = 0, leaving = 0, done = false, sweepAt = 0, swapped = false;
  function drawLetters(t) {
    const s = sc();
    const pk = ease.out(seg(t, PLATE_T, PLATE_T + 450));
    if (pk > 0 && PLATE.complete) { g.globalAlpha = pk; const z = .96 + .04 * pk; g.drawImage(PLATE, lx + lw * (1 - z) / 2, ly + lh * (1 - z) / 2, lw * z, lh * z); g.globalAlpha = 1; }
    if (!SPR.complete) return;
    shards.forEach(S => {
      const [sx, sy, w, h, ox, oy] = S.L, X = lx + ox * s, Y = ly + oy * s;
      const k0 = (t - S.start) / FLY; if (k0 <= 0) return;
      if (k0 >= 1) {
        if (!S.snapped) { S.snapped = true; S.flash = 1; for (let i = 0; i < 3; i++) glint(X + rnd(.1, .9) * w * s, Y + rnd(.1, .7) * h * s, rnd(.8, 1.3)); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} }
        g.drawImage(SPR, sx, sy, w, h, X, Y, w * s, h * s);
        if (S.flash > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = S.flash * .85; g.drawImage(SPR, sx, sy, w, h, X, Y, w * s, h * s); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; S.flash -= .06; }
        return;
      }
      S.T.forEach(q => {
        const k = ease.back(cl((t - S.start - q.d) / (FLY - q.d), 0, 1)); if (k <= 0) return;
        const off = 1 - k, dist = 480 * s;
        const px = X + q.cx * s + q.dx * dist * off, py = Y + q.cy * s + q.dy * dist * off, zs = .55 + .45 * Math.min(1, k);
        g.save(); g.globalAlpha = Math.min(1, k * 2.5);
        g.translate(px, py); g.rotate(q.rot * off); g.scale(zs, zs); g.translate(-q.cx * s, -q.cy * s);
        g.beginPath(); g.moveTo(q.tri[0][0] * s, q.tri[0][1] * s); g.lineTo(q.tri[1][0] * s, q.tri[1][1] * s); g.lineTo(q.tri[2][0] * s, q.tri[2][1] * s); g.closePath();
        g.save(); g.clip(); g.drawImage(SPR, sx, sy, w, h, 0, 0, w * s, h * s); g.restore();
        if (off > .05) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(255,230,160,${.55 * off})`; g.lineWidth = 1; g.stroke(); g.globalCompositeOperation = 'source-over'; }
        g.restore();
        if (off > .2 && Math.random() < .05) dust.push({ x: px, y: py, vx: rnd(-.4, .4), vy: rnd(-.6, .1), l: 1, s: rnd(1, 2.4) });
      });
    });
  }
  function frame(now) {
    if (done) return;
    if (!T0) T0 = now;
    const t = now - T0;
    g.clearRect(0, 0, W, H);
    const lift = leaving ? ease.io(cl((now - leaving) / 380, 0, 1)) : 0;
    const sa = seg(t, 0, 600) * (1 - lift);
    stars.forEach(st => { const b = .3 + .7 * Math.pow(Math.max(0, Math.sin(t / 700 + st.p)), 3); g.globalAlpha = sa * b; g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(st.x * W, st.y * H, st.r, 0, 7); g.fill(); });
    g.globalAlpha = 1;
    if (!window.__inMus && t >= SWAP - 2400) { window.__inMus = 1; ISFX('intro', .8); }
    if (!swapped) { drawLetters(t); if (t >= SWAP) { swapped = true; logo.style.visibility = 'visible'; sweepAt = t + 80; } }
    const k2 = ease.out(seg(t, SWAP, SWAP + 600)), ty = -H * .3 * lift;
    logo.style.transform = `translate3d(0,${ty}px,0) scale(${1 + .03 * Math.sin((t - SWAP) / 420) * k2})`;
    logo.style.opacity = 1 - lift;
    if (swapped && t > sweepAt) { logo.classList.remove('sw'); void logo.offsetWidth; logo.classList.add('sw'); sweepAt = t + 2400; glint(lx + lw * .9, ly + lh * .2, 1.4); }
    const rk = ease.out(seg(t, PLATE_T, SWAP + 500)) * (1 - lift);
    rays.style.opacity = rk; rays.style.top = (ly + lh / 2 + ty) + 'px'; rays.style.transform = `translate3d(-50%,-50%,0) rotate(${t / 70}deg) scale(${.7 + .4 * rk})`;
    // Sultan alttan yükselir, sonra elleri havada sevinir
    const sk = ease.back(seg(t, SWAP - 150, SWAP + 550)), cheer = seg(t, SWAP + 450, SWAP + 650);
    const sy0 = Math.max(H - sh, H - sh * (.98 * sk)) + sh * .5 * lift, br = 1 + .012 * Math.sin(t / 380);
    sul.style.width = sw + 'px'; sul.style.height = sh + 'px';
    sul.style.transform = `translate3d(${(W - sw) / 2}px,${sy0}px,0) scale(${br},${2 - br})`;
    sul.style.opacity = Math.min(1, sk * 2) * (1 - lift);
    sulB.style.opacity = cheer; sulA.style.opacity = 1 - cheer;
    if (cheer > 0 && !sul.dataset.c) { sul.dataset.c = 1; for (let i = 0; i < 8; i++) glint(W / 2 + rnd(-.4, .4) * sw, sy0 + rnd(.05, .35) * sh, rnd(.8, 1.4)); try { navigator.vibrate && navigator.vibrate(15); } catch (e) {} }
    // Şekerler: Sultan'dan fırlar, logonun etrafında döner, sonra ekrana doğru uçar; ekran morarır, perde açılır
    const size = Math.min(70, W * .16), ocx = W / 2, ocy = ly + lh * .52, rx = Math.min(W * .5 - size * .62, lw * .62), ry = Math.max(lh * .78, 70);
    const tIn = SWAP + 550, tOrb = SWAP + 1250, tZ = ZOOM_T;
    const zk = seg(t, tZ, tZ + 950), scat = ease.out(seg(t, tZ, tZ + 520)), grow = zk * zk * zk;
    // mor taşın içinden perdeyle aynı mor büyür: sekizgen maske, taşla birlikte ekranı kaplar
    const fl = seg(t, tZ + 520, tZ + 800), full = Math.hypot(W, H) * .56, rr = size * .46 + (full - size * .46) * grow;
    if (zk >= 1) { rays.style.visibility = 'hidden'; cv.style.visibility = 'hidden'; }
    if (zk <= 0) flash.style.opacity = 0;
    else flash.style.opacity = leaving ? Math.max(0, 1 - (now - leaving) / 220) : fl;
    C.forEach((im, i) => {
      const k = ease.back(seg(t, tIn + i * 70, tOrb + i * 70)), km = Math.min(1, k);
      const ang = i / N * Math.PI * 2 + Math.max(0, t - tIn) / 1000 * 1.9;
      const ox = ocx + Math.cos(ang) * rx, oy = ocy + Math.sin(ang) * ry * .62, depth = Math.sin(ang);
      const sx = W / 2 + (i < N / 2 ? -1 : 1) * sw * .36, sy = H - sh * .9;
      let x = sx + (ox - sx) * k, y = sy + (oy - sy) * k - Math.sin(km * Math.PI) * 90;
      let scl = (.25 + .75 * km) * (1 + .22 * depth * km);
      const hero = i === 4; let op = 1, rot = (1 - km) * 320 + Math.sin(t / 500 + i) * 8;
      if (zk > 0 && hero) {
        const m = ease.io(seg(t, tZ, tZ + 520)); x += (W / 2 - x) * m; y += (H / 2 - y) * m; rot *= 1 - m; scl = scl * (1 - m) + (rr / (size * .46)) * m;
        const pt = []; for (let q = 0; q < 8; q++) { const A = Math.PI / 8 + q * Math.PI / 4; pt.push(`${(x + Math.cos(A) * size * .5 * scl).toFixed(1)}px ${(y + Math.sin(A) * size * .5 * scl).toFixed(1)}px`); }
        const poly = zk >= 1 || leaving ? 'none' : `polygon(${pt.join(',')})`; flash.style.clipPath = poly; flash.style.webkitClipPath = poly; op = 1 - seg(t, tZ + 800, tZ + 860);
      } else if (zk > 0) { x += (x - ocx) * scat * 1.5; y += (y - ocy) * scat * 1.5; scl *= 1 + scat * .9; op = 1 - scat; }
      im.style.zIndex = zk > 0 && hero ? 5 : depth > 0 || zk > 0 ? 4 : 2;
      im.style.width = im.style.height = size + 'px';
      im.style.filter = `drop-shadow(0 6px 8px rgba(20,0,40,.5)) brightness(${1 + .12 * depth * km})`;
      im.style.transform = `translate3d(${x - size / 2}px,${y - size / 2}px,0) rotate(${rot}deg) scale(${scl})`;
      im.style.opacity = Math.min(1, k * 3) * op * (1 - lift);
      if (k >= 1 && !im.dataset.g) { im.dataset.g = 1; glint(x + size * .25, y - size * .25, .8); }
    });
    if (zk > 0 && !ov.dataset.z) { ov.dataset.z = 1; ISFX('unlock', .5); try { navigator.vibrate && navigator.vibrate(20); } catch (e) {} }
    logo.style.opacity = (1 - lift) * (zk >= 1 ? 0 : 1); sul.style.opacity = Math.min(1, sk * 2) * (1 - lift) * (zk >= 1 ? 0 : 1);
    skip.style.opacity = t > 900 && !leaving ? .75 : 0;
    g.globalCompositeOperation = 'lighter';
    if (swapped && !lift && Math.random() < .05) glint(lx + rnd(.1, .9) * lw, ly + rnd(.15, .85) * lh, .7);
    for (let i = dust.length - 1; i >= 0; i--) { const p = dust[i]; p.x += p.vx; p.y += p.vy; p.l -= .025; if (p.l <= 0) { dust.splice(i, 1); continue; } g.fillStyle = `rgba(255,214,120,${p.l})`; g.beginPath(); g.arc(p.x, p.y, p.s, 0, 7); g.fill(); }
    for (let i = glints.length - 1; i >= 0; i--) {
      const q = glints[i]; q.t += 1 / 38; if (q.t >= 1) { glints.splice(i, 1); continue; }
      const a = Math.sin(q.t * Math.PI), S = 24 * q.s * a; g.save(); g.translate(q.x, q.y); g.rotate(q.r + q.t * 1.4);
      g.fillStyle = `rgba(255,244,200,${a})`; g.beginPath(); for (let j = 0; j < 4; j++) { g.rotate(Math.PI / 2); g.moveTo(0, 0); g.quadraticCurveTo(S * .13, S * .13, 0, S); g.quadraticCurveTo(-S * .13, S * .13, 0, 0); } g.fill();
      g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.arc(0, 0, S * .14, 0, 7); g.fill(); g.restore();
    }
    g.globalCompositeOperation = 'source-over';
    if (!leaving && ready && t > MIN) leave(now);
    if (leaving && now - leaving > 1500) return finish();
    requestAnimationFrame(frame);
  }
  function leave(now) {
    leaving = now;
    ov.classList.add('open'); ISFX('curtain', .7);
    const hm = D.getElementById('home'); if (hm) { hm.classList.remove('inZoom'); void hm.offsetWidth; hm.classList.add('inZoom'); } for (let i = 0; i < 12; i++) glint(W / 2 + rnd(-.4, .4) * W, H * .45 + rnd(-.25, .25) * H, 1.2); }
  function finish() {
    done = true; ov.remove(); window.INTRO_ON = false;
    D.dispatchEvent(new Event('introdone'));
    const q = window.__introQ || []; window.__introQ = null; setTimeout(() => q.forEach(f => { try { f(); } catch (e) {} }), 350);
  }
  ov.addEventListener('click', () => { if (VID) { if (ready && !leaving) leave(performance.now()); return; } const t = performance.now() - T0; if (ready && !leaving && t > 900) { if (!swapped) shards.forEach(S => { S.start = -FLY; }); leave(performance.now()); } });
  // Gemini açılış videosu varsa (img/intro.mp4) onu oynat; yoksa çizilen açılış
  let VID = null;
  const startDrawn = () => Promise.race([Promise.all([SPR, PLATE].map(i => i.decode ? i.decode().catch(() => {}) : null)), new Promise(r => setTimeout(r, 1500))]).then(() => requestAnimationFrame(frame));
  (() => {
    const v = D.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto'; v.id = 'inVid';
    let decided = false;
    const useDrawn = () => { if (decided) return; decided = true; startDrawn(); };
    v.oncanplay = () => {
      if (decided) return; decided = true; VID = v; ov.classList.add('vid'); ov.insertBefore(v, ov.firstChild);
      v.play().catch(() => {});
      const first = !localStorage.getItem('sm_intro_seen');
      const t0 = performance.now(), end = () => { if (!leaving) { leave(performance.now()); try { localStorage.setItem('sm_intro_seen', '1'); } catch (e) {} } };
      v.onended = () => { const w = () => ready ? end() : setTimeout(w, 100); w(); };
      if (!first) setTimeout(() => { const w = () => ready ? end() : setTimeout(w, 100); w(); }, 4500);
      (function tick(now) { if (done) return; if (leaving && now - leaving > 1500) return finish(); requestAnimationFrame(tick); })(t0);
    };
    v.onerror = useDrawn; setTimeout(useDrawn, 700);
    v.src = 'img/intro.mp4';
  })();
  window.__introQ = [];
  const hook = () => {
    if (typeof window.modal !== 'function' || window.modal.__iq) return;
    const m = window.modal; const w = function () { const a = arguments, self = this; if (window.INTRO_ON && window.__introQ) { window.__introQ.push(() => m.apply(self, a)); return; } return m.apply(this, a); };
    w.__iq = 1; window.modal = w; try { modal = w; } catch (e) {}
  };
  D.addEventListener('DOMContentLoaded', hook); addEventListener('load', hook);
})();
