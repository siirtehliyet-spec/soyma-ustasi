'use strict';
// ================= Saray (Royal Match tarzı bölge dekorasyonu) =================
// Her bölgenin iki görseli var: harap (_r) ve restore edilmiş hali. Görev yapıldıkça
// o görevin maskesi altındaki alan restore edilmiş görselle boyanır.
const PAL = (() => {
  const IW = 756, IH = 1344;
  const V = 'Vezir', S = 'Sultan';
  const AREAS = [
    { id: 'avlu', n: 'Saray Avlusu', intro: [[V, 'Sultanım, saray yıllardır bakımsız kaldı. Avlu harabeye döndü!'], [S, 'Vah vah... Hemen işe koyulalım Hasan Paşa. Önce avluyu eski ihtişamına kavuşturalım!']],
      tasks: [
        { id: 'cesme', n: 'Çeşmeyi onar', c: 1, m: [[375, 790, 250, 265]],
          a: [[V, 'İlk iş avludaki şadırvan, Sultanım. Suyu kesileli yıllar oldu.']],
          b: [[S, 'Mâşallah! Suyun sesi gönlümü ferahlattı.'], [V, 'Kubbesi de ışıl ışıl parlıyor efendim!']] },
        { id: 'lale', n: 'Lale tarhlarını ek', c: 1, m: [[135, 560, 200, 175], [120, 1005, 175, 195], [50, 1270, 140, 120]],
          a: [[V, 'Tarhlar kupkuru, Sultanım. Lale soğanları hazır.']],
          b: [[S, 'İşte Lale Devri dedikleri bu olsa gerek!'], [V, 'Kırmızısı, sarısı, pembesi... Göz alıyor efendim.']] },
        { id: 'selvi', n: 'Selvileri dik', c: 2, m: [[600, 330, 175, 290]],
          a: [[S, 'Selvisiz avlu olur mu Hasan Paşa?'], [V, 'Olmaz Sultanım, hemen diktiriyorum.']],
          b: [[V, 'Selviler dimdik, tıpkı devletimiz gibi!']] },
        { id: 'kandil', n: 'Saçağı onar, kandilleri as', c: 2, m: [[665, 560, 140, 250]],
          a: [[V, 'Saçak çökmüş efendim. Akşamları avlu zifiri karanlık.']],
          b: [[S, 'Kandiller yanınca avlu masal gibi oldu!']] },
        { id: 'kapi', n: 'Çini kapıyı ve kubbeleri yenile', c: 2, m: [[285, 205, 330, 240], [610, 90, 190, 120], [55, 180, 95, 95]],
          a: [[S, 'Saray kapısının çinileri dökülmüş. Bu yakışmaz!'], [V, 'İznikli ustaları çağırdım Sultanım.']],
          b: [[V, 'Kubbeler altın gibi parlıyor!'], [S, 'Misafirlerimiz kapıdan girer girmez hayran kalacak.']] },
        { id: 'sedir', n: 'Sedirleri kur', c: 3, m: [[525, 1150, 290, 230]],
          a: [[S, 'Avluda oturup çay içecek bir köşe lazım.']],
          b: [[S, 'Oh be! Şimdi bir de lokum olsa...'], [V, 'Avlu tamamlandı Sultanım! Sırada Lale Bahçesi var.']] }
      ] }
  ];

  const IMG = {};
  function img(src) { if (!IMG[src]) { const i = new Image(); i.src = src; IMG[src] = i; } return IMG[src]; }
  AREAS.forEach(a => { img('img/area/' + a.id + '.webp'); img('img/area/' + a.id + '_r.webp'); });

  const st = () => { SV.pal = SV.pal || { a: 0, d: {} }; return SV.pal; };
  const area = () => AREAS[Math.min(st().a, AREAS.length - 1)];
  const nextTask = () => area().tasks.find(t => !st().d[t.id]);

  // ---------- DOM
  const root = document.createElement('div'); root.id = 'pal';
  root.innerHTML = `<canvas id="palCv"></canvas><canvas id="palFx"></canvas>
   <div id="palHot"><img src="img/i_star.png"><b></b></div>
   <div id="palTop"><div id="palName"></div><div id="palBar"><i></i></div></div>
   <div id="palCard"><div id="palTask"></div><button id="palDo"></button></div>
   <div id="palTalk"><img id="palFace"><div id="palBub"><b id="palWho"></b><span id="palTxt"></span><em>dokun ›</em></div></div>`;
  document.body.appendChild(root);
  const cv = root.querySelector('#palCv'), g = cv.getContext('2d');
  const fx = root.querySelector('#palFx'), fg = fx.getContext('2d');
  let W = 0, H = 0, sc = 1, ox = 0, oy = 0, anim = null, parts = [];

  function fit() {
    const d = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    [cv, fx].forEach(c => { c.width = W * d; c.height = H * d; c.style.width = W + 'px'; c.style.height = H + 'px'; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); });
    sc = Math.max(W / IW, H / IH); ox = (W - IW * sc) / 2; oy = (H - IH * sc) / 2;
    draw();
  }
  function maskPath(c, t, k) {
    t.m.forEach(([x, y, rx, ry]) => { c.moveTo(ox + (x + rx * k) * sc, oy + y * sc); c.ellipse(ox + x * sc, oy + y * sc, rx * k * sc, ry * k * sc, 0, 0, Math.PI * 2); });
  }
  function draw() {
    const a = area(), full = img('img/area/' + a.id + '.webp'), ruin = img('img/area/' + a.id + '_r.webp');
    if (!full.complete || !ruin.complete) return;
    g.clearRect(0, 0, W, H);
    const allDone = a.tasks.every(t => st().d[t.id]) && !anim;
    g.drawImage(allDone ? full : ruin, ox, oy, IW * sc, IH * sc);
    if (allDone) return;
    a.tasks.forEach(t => {
      const k = anim && anim.t === t ? anim.k : (st().d[t.id] ? 1 : 0);
      if (k <= 0) return;
      g.save(); g.filter = 'blur(' + Math.round(10 * sc) + 'px)';
      // yumuşak kenar: önce bulanık maske, sonra görsel
      const m = document.createElement('canvas'); m.width = W; m.height = H; const mg = m.getContext('2d');
      mg.filter = 'blur(' + Math.round(14 * sc) + 'px)'; mg.fillStyle = '#000'; mg.beginPath(); maskPath(mg, t, k * 0.92); mg.fill();
      mg.filter = 'none'; mg.globalCompositeOperation = 'source-in'; mg.drawImage(full, ox, oy, IW * sc, IH * sc);
      g.filter = 'none'; g.drawImage(m, 0, 0, W, H); g.restore();
    });
  }

  // ---------- UI
  function ui() {
    const a = area(), t = nextTask(), done = a.tasks.filter(x => st().d[x.id]).length;
    root.querySelector('#palName').textContent = a.n + '  ' + done + '/' + a.tasks.length;
    root.querySelector('#palBar i').style.width = (100 * done / a.tasks.length) + '%';
    const hot = root.querySelector('#palHot'), card = root.querySelector('#palCard'), btn = root.querySelector('#palDo');
    if (!t) { hot.style.display = 'none'; root.querySelector('#palTask').textContent = st().a + 1 < AREAS.length ? 'Bölge tamamlandı!' : 'Bütün saray tamamlandı! Yeni bölgeler yakında.'; btn.style.display = 'none'; return; }
    btn.style.display = '';
    root.querySelector('#palTask').textContent = t.n;
    btn.innerHTML = t.c + ' <img src="img/i_star.png">';
    btn.classList.toggle('no', SV.stars < t.c);
    const [x, y] = t.m[0]; hot.style.display = ''; hot.style.left = (ox + x * sc) + 'px'; hot.style.top = (oy + y * sc) + 'px';
    hot.querySelector('b').textContent = t.c;
  }

  // ---------- sohbet
  function talk(lines) {
    return new Promise(res => {
      if (!lines || !lines.length) return res();
      const box = root.querySelector('#palTalk'); let i = 0;
      const step = () => {
        if (i >= lines.length) { box.classList.remove('on'); box.onclick = null; return setTimeout(res, 150); }
        const [who, txt] = lines[i++];
        box.classList.toggle('vz', who === V);
        var fc=root.querySelector('#palFace');fc.onerror=function(){fc.style.visibility='hidden'};fc.style.visibility='';fc.src = who === V ? 'img/vezir.png' : 'img/sultan.png';
        root.querySelector('#palWho').textContent = who === V ? 'Hasan Paşa' : 'Sultan';
        root.querySelector('#palTxt').textContent = txt;
        box.classList.remove('pop'); void box.offsetWidth; box.classList.add('on', 'pop');
      };
      box.onclick = step; step();
    });
  }

  // ---------- görev yapma
  async function doTask() {
    const t = nextTask(); if (!t || anim) return;
    if (SV.stars < t.c) { toast('Yıldız yetmiyor! Bölüm oyna, yıldız kazan ⭐'); return; }
    await talk(t.a);
    SV.stars -= t.c; st().d[t.id] = 1; save();
    const hs = document.getElementById('hStars'); if (hs) hs.textContent = SV.stars;
    try { SND.special(); } catch (e) {}
    anim = { t, k: 0 }; const t0 = performance.now();
    const [cx, cy] = t.m[0];
    for (let i = 0; i < 70; i++) parts.push({ x: ox + cx * sc, y: oy + cy * sc, vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 2, l: 1, s: 2 + Math.random() * 5, h: 40 + Math.random() * 20 });
    await new Promise(r => { (function f(n) { const k = Math.min(1, (n - t0) / 1400); anim.k = 1 - Math.pow(1 - k, 3); draw(); if (k < 1) requestAnimationFrame(f); else r(); })(t0); });
    anim = null; draw(); ui();
    await talk(t.b);
    const a = area();
    if (a.tasks.every(x => st().d[x.id]) && st().a + 1 < AREAS.length) {
      await talk([[S, 'Yeni bölge açıldı: ' + AREAS[st().a + 1].n + '!']]);
      st().a++; save(); fit(); ui(); talk(area().intro);
    }
  }
  root.querySelector('#palDo').onclick = doTask;
  root.querySelector('#palHot').onclick = doTask;

  // ---------- kıvılcım
  (function loop() {
    fg.clearRect(0, 0, W, H);
    parts = parts.filter(p => (p.l -= .018) > 0);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .25; fg.globalAlpha = p.l; fg.fillStyle = `hsl(${p.h},100%,65%)`; fg.beginPath(); fg.arc(p.x, p.y, p.s, 0, 7); fg.fill(); });
    fg.globalAlpha = 1; requestAnimationFrame(loop);
  })();

  function onHome() {
    const on = document.getElementById('home').classList.contains('on');
    root.classList.toggle('on', on);
    if (on) { fit(); ui(); if (!st().seen) { st().seen = 1; save(); setTimeout(() => talk(area().intro), 600); } }
  }
  new MutationObserver(onHome).observe(document.getElementById('home'), { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', () => { fit(); ui(); });
  Object.values(IMG).forEach(i => i.addEventListener('load', () => { draw(); ui(); }));
  setTimeout(onHome, 50);
  return { AREAS, talk, draw, ui, st };
})();
