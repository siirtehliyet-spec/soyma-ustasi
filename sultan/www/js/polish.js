'use strict';
// ================= Görsel cila: bildirim balonu, ekran geçişleri, canlı arka plan =================
(() => {
  // ---------- bildirimler: kısa sözcükler büyük altın yazı, uzun mesajlar her şeyin üstünde okunur balon
  const box = document.createElement('div'); box.id = 'note'; document.body.appendChild(box);
  let noteT = null;
  const _toast = window.toast;
  window.toast = toast = function (s) {
    const plain = String(s).replace(/<[^>]*>/g, '').trim();
    if (plain.length <= 14 && !/\s.*\s/.test(plain)) return _toast.apply(this, arguments);
    box.innerHTML = '<span>' + s + '</span>';
    box.classList.remove('on'); void box.offsetWidth; box.classList.add('on');
    clearTimeout(noteT); noteT = setTimeout(() => box.classList.remove('on'), Math.min(4200, 1600 + plain.length * 45));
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
