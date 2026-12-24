'use strict';
// ================= Saray v2: canlı (WebGL) bölge restorasyonu + saray haritası =================
const PAL = (() => {
  const IW = 756, MIH = 1344, AREAS = PAL_AREAS, V = V_, S = S_;
  let IH = 1344; const MW = 189; let MH = 336; // maske / efekt haritası çözünürlüğü (yeni sarayların görselleri daha uzun: 1716)

  // ---------- kayıt
  function st() {
    let p = SV.pal;
    if (!p) p = SV.pal = { a: 0, d: {}, v2: 1 };
    if (p.d && !p.v2) { // eski kayıt (sadece avlu görevleri düz tutuluyordu)
      const old = p.d; p.d = {}; if (Object.keys(old).length) p.d.avlu = old; p.v2 = 1;
    }
    p.d = p.d || {};
    if (p.view == null) p.view = p.a;
    return p;
  }
  const done = (a, t) => !!(st().d[a.id] && st().d[a.id][t]);
  const area = () => AREAS[Math.min(st().view, AREAS.length - 1)];
  const cur = () => AREAS[Math.min(st().a, AREAS.length - 1)];
  const areaDone = a => a.tasks.every(t => done(a, t.id));
  const nextTask = () => { const a = area(); return st().view === st().a ? a.tasks.find(t => !done(a, t.id)) : null; };

  // ---------- görseller
  const IMG = {};
  function img(src) { if (!IMG[src]) { const i = new Image(); i.src = src; i.onload = () => { texDirty = true; draw(); ui(); }; IMG[src] = i; } return IMG[src]; }
  const full = a => img('img/area/' + a.id + '.webp'), ruin = a => img('img/area/' + a.id + '_r.webp');
  function preload(i) { [i, i + 1].forEach(k => { if (AREAS[k]) { full(AREAS[k]); ruin(AREAS[k]); } }); }

  // ---------- DOM
  const root = document.createElement('div'); root.id = 'pal';
  root.innerHTML = `<canvas id="palCv"></canvas><canvas id="palFx"></canvas>
   <div id="palHot"><img src="img/i_star.png"><b></b></div>
   <div id="palTop"><div id="palName"></div><div id="palBar"><i></i></div></div>
   <button id="palMapBtn"><span><img src="img/btn_harita.png"></span><b>Harita</b></button>
   <div id="palCard"><div id="palTask"></div><button id="palDo"></button></div>
   <div id="palTalk"><img id="palFace"><div id="palBub"><b id="palWho"></b><span id="palTxt"></span><em>dokun ›</em></div></div>
   <div id="palMap"><canvas id="palMapCv"></canvas><div id="palPins"></div><div id="palMapHead">Sultanın Sarayı<small></small></div><button id="palMapX">✕</button></div>`;
  document.body.appendChild(root);
  const cv = root.querySelector('#palCv'), fx = root.querySelector('#palFx'), fg = fx.getContext('2d');
  let W = 0, H = 0, DPR = 1, sc = 1, ox = 0, oy = 0, anim = null;

  // maske ve efekt haritası (görsel uzayında, düşük çözünürlük)
  const mk = document.createElement('canvas'); mk.width = MW; mk.height = MH; const mg = mk.getContext('2d');
  const fm = document.createElement('canvas'); fm.width = MW; fm.height = MH; const fmg = fm.getContext('2d');
  const kx = MW / IW;
  function softEll(c, x, y, rx, ry, col, inner) {
    c.save(); c.translate(x * kx, y * kx); c.scale(Math.max(.01, rx * kx), Math.max(.01, ry * kx));
    const gr = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    gr.addColorStop(0, col); gr.addColorStop(inner == null ? .72 : inner, col); gr.addColorStop(1, col.replace(/[\d.]+\)$/, '0)'));
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore();
  }
  function buildMask() {
    const a = area();
    mg.globalCompositeOperation = 'source-over'; mg.fillStyle = '#000'; mg.fillRect(0, 0, MW, MH);
    if (areaDone(a) && !anim) { mg.fillStyle = '#fff'; mg.fillRect(0, 0, MW, MH); return; }
    mg.globalCompositeOperation = 'lighter';
    a.tasks.forEach(t => {
      const k = anim && anim.t === t ? anim.k : (done(a, t.id) ? 1 : 0);
      if (k > 0) t.m.forEach(([x, y, rx, ry]) => softEll(mg, x, y, rx * k * 1.08, ry * k * 1.08, 'rgba(255,255,255,1)', .62));
    });
  }
  function fxOn(a, f) { return f.t === '*' ? areaDone(a) : (done(a, f.t) && !(anim && anim.t.id === f.t && !anim.fx)); }
  function buildFx() {
    const a = area();
    fmg.globalCompositeOperation = 'source-over'; fmg.fillStyle = '#000'; fmg.fillRect(0, 0, MW, MH);
    fmg.globalCompositeOperation = 'lighter';
    a.fx.forEach(f => {
      if (!fxOn(a, f) || !f.e || !/^(water|sway|bob)$/.test(f.k)) return;
      const v = Math.round(255 * Math.min(1, f.a == null ? 1 : f.a));
      const col = f.k === 'water' ? `rgba(${v},0,0,1)` : f.k === 'sway' ? `rgba(0,${v},0,1)` : `rgba(0,0,${v},1)`;
      softEll(fmg, f.e[0], f.e[1], f.e[2], f.e[3], col, .45);
    });
  }

  // ---------- WebGL
  let gl = null, prog, U = {}, TX = {}, texDirty = true, g2 = null;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FS = `precision mediump float;varying vec2 v;uniform sampler2D F,R,M,X;uniform vec4 C;uniform float T;
  void main(){vec2 uv=v*C.xy+C.zw;
   if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
   float m=texture2D(M,uv).r;vec3 e=texture2D(X,uv).rgb*m;vec2 d=vec2(0.);
   d+=e.r*vec2(sin(uv.y*150.+T*2.7)+sin(uv.x*95.-T*1.9),cos(uv.x*130.+T*2.2)+cos(uv.y*80.+T*1.4))*.0014;
   d.x+=e.g*(sin(T*1.7+uv.y*28.+uv.x*14.)*.0034+sin(T*3.3+uv.x*60.)*.0009);
   d.y+=e.g*cos(T*2.2+uv.x*38.)*.0011;
   d.y+=e.b*sin(T*2.3)*.0024;d.x+=e.b*sin(T*1.15+.7)*.0012;
   vec3 f=texture2D(F,uv+d).rgb;
   float c=pow(max(0.,sin(uv.x*230.+T*3.1+sin(uv.y*40.+T))*sin(uv.y*270.-T*2.5)),8.);
   f+=e.r*c*.22;
   float l=dot(f,vec3(.299,.587,.114));f=mix(vec3(l),f,1.1);
   vec3 r=texture2D(R,uv).rgb;
   gl_FragColor=vec4(mix(r,f,m),1.);}`;
  function initGL() {
    try { gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false }); } catch (e) { gl = null; }
    if (!gl) { g2 = cv.getContext('2d'); return; }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
    try {
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    } catch (e) { console.warn('pal gl', e); gl = null; return; }
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['F', 'R', 'M', 'X', 'C', 'T'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
    ['F', 'R', 'M', 'X'].forEach((n, i) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(U[n], i); TX[n] = t;
    });
  }
  function up(i, src) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, TX['FRMX'[i]]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); }
  let shownArea = null;
  function draw() {
    if (!W) return;
    const a = area(), F = full(a), R = ruin(a);
    if (!F.complete || !R.complete || !F.naturalWidth || !R.naturalWidth) return;
    if (gl) {
      if (texDirty || shownArea !== a) { up(0, F); up(1, R); shownArea = a; texDirty = false; buildMask(); buildFx(); up(2, mk); up(3, fm); }
      else if (anim) { buildMask(); up(2, mk); }
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform4f(U.C, W / (IW * sc), H / (IH * sc), -ox / (IW * sc), -oy / (IH * sc));
      gl.uniform1f(U.T, performance.now() / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else {
      if (!g2) g2 = cv.getContext('2d');
      buildMask(); g2.setTransform(DPR, 0, 0, DPR, 0, 0); g2.clearRect(0, 0, W, H);
      g2.drawImage(R, ox, oy, IW * sc, IH * sc);
      const t = draw.tmp || (draw.tmp = document.createElement('canvas')); t.width = W; t.height = H; const tg = t.getContext('2d');
      tg.drawImage(mk, ox, oy, IW * sc, IH * sc); tg.globalCompositeOperation = 'source-in'; tg.drawImage(F, ox, oy, IW * sc, IH * sc);
      g2.drawImage(t, 0, 0, W, H);
    }
  }
  // bölge değişince görsel boyu da değişir
  function boy() { const h = area().h || 1344; if (h === IH) return; IH = h; MH = Math.round(MW * IH / IW); mk.height = MH; fm.height = MH; if (W) { sc = Math.max(W / IW, H / IH); ox = (W - IW * sc) / 2; oy = (H - IH * sc) / 2; } }
  function refresh() { boy(); texDirty = true; draw(); }

  function fit() {
    DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    [cv, fx].forEach(c => { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); c.style.width = W + 'px'; c.style.height = H + 'px'; });
    fg.setTransform(DPR, 0, 0, DPR, 0, 0);
    boy(); sc = Math.max(W / IW, H / IH); ox = (W - IW * sc) / 2; oy = (H - IH * sc) / 2;
    refresh();
  }
  const SX = x => ox + x * sc, SY = y => oy + y * sc;

  // ---------- parçacıklar
  const rnd = (a, b) => a + Math.random() * (b - a);
  const PS = new Map();
  function inEll(e) { const t = Math.random() * 6.283, r = Math.sqrt(Math.random()); return [e[0] + Math.cos(t) * e[2] * r, e[1] + Math.sin(t) * e[3] * r]; }
  const BCOL = [['#ff8a1c', '#ffd34a'], ['#2a8bff', '#8fe3ff'], ['#ff4fa3', '#ffc1e3'], ['#ffd21c', '#fff2a0'], ['#8a4bff', '#d9b8ff']];
  function sys(f) {
    let s = PS.get(f); if (s) return s;
    s = []; const n = f.n || 1;
    for (let i = 0; i < n; i++) s.push(spawn(f, true));
    PS.set(f, s); return s;
  }
  function spawn(f, init) {
    const [x, y] = f.e ? inEll(f.e) : [0, 0];
    switch (f.k) {
      case 'bfly': return { x, y, ph: rnd(0, 99), sp: rnd(.5, 1), c: BCOL[(Math.random() * BCOL.length) | 0], s: rnd(.8, 1.15) };
      case 'spark': return { x, y, l: init ? rnd(0, 1) : 1, v: rnd(.6, 1.2), s: rnd(5, 11) };
      case 'mote': return { x, y, l: init ? rnd(0, 1) : 1, vx: rnd(-.15, .15), vy: rnd(-.25, .05), s: rnd(1.2, 2.6) };
      case 'steam': return { x, y, l: init ? rnd(0, 1) : 1, vx: rnd(-.25, .25), s: rnd(18, 34) * (f.s || 1) };
      case 'ember': return { x, y, l: init ? rnd(0, 1) : 1, vx: rnd(-.4, .4), vy: rnd(-1.6, -.7), s: rnd(1.5, 3) };
      case 'petal': return { x: f.e[0] + rnd(-f.e[2], f.e[2]), y: init ? rnd(f.e[1] - f.e[3], f.e[1] + f.e[3]) : f.e[1] - f.e[3] - 20, r: rnd(0, 6), vr: rnd(-.05, .05), ph: rnd(0, 9), s: rnd(5, 9) };
      case 'fly': return { x, y, ph: rnd(0, 99), sp: rnd(.3, .7) };
      case 'star': return { x, y, ph: rnd(0, 99), s: rnd(1, 2.6) };
      case 'bird': return { x: f.e[0] - f.e[2] - rnd(0, 300), y: f.e[1] + rnd(-f.e[3], f.e[3]), v: rnd(.6, 1.1), ph: rnd(0, 9), s: rnd(.6, 1) };
      case 'dove': return { x: -80 - rnd(0, 900), y: rnd(150, 900), v: rnd(1.6, 2.4), ph: rnd(0, 9), dir: Math.random() < .5 ? 1 : -1 };
    }
    return {};
  }
  let shooting = null, burst = [];
  function drawFx(now) {
    fg.clearRect(0, 0, W, H);
    if (root.classList.contains('map')) return;
    const a = area(), t = now / 1000, z = sc;
    a.fx.forEach(f => {
      if (!fxOn(a, f)) return;
      switch (f.k) {
        case 'glow': {
          const [x, y, r] = f.p, fl = .55 + .2 * Math.sin(t * 7 + x) * Math.sin(t * 3.3 + y) + .08 * Math.sin(t * 17 + x);
          const gr = fg.createRadialGradient(SX(x), SY(y), 0, SX(x), SY(y), r * z * (1 + .05 * Math.sin(t * 5 + y)));
          gr.addColorStop(0, `rgba(${f.col},${.55 * fl})`); gr.addColorStop(.35, `rgba(${f.col},${.22 * fl})`); gr.addColorStop(1, `rgba(${f.col},0)`);
          fg.globalCompositeOperation = 'lighter'; fg.fillStyle = gr; fg.beginPath(); fg.arc(SX(x), SY(y), r * z * 1.05, 0, 7); fg.fill(); break;
        }
        case 'bfly': sys(f).forEach(b => {
          const k = t * b.sp + b.ph, e = f.e;
          const x = e[0] + Math.sin(k * .7) * e[2] * .8 + Math.sin(k * 1.9) * 20, y = e[1] + Math.sin(k * .53 + 1) * e[3] * .7 + Math.cos(k * 2.3) * 14;
          const fl = Math.abs(Math.sin(t * 15 + b.ph)) * .85 + .15, sz = 13 * z * b.s, dx = Math.cos(k * .7) >= 0 ? 1 : -1;
          fg.globalCompositeOperation = 'source-over'; fg.save(); fg.translate(SX(x), SY(y)); fg.scale(dx, 1); fg.rotate(-.25);
          fg.fillStyle = 'rgba(0,0,0,.18)'; fg.beginPath(); fg.ellipse(4, sz * 1.6, sz * .9 * fl, sz * .25, 0, 0, 7); fg.fill();
          [[-1, -.35, 1], [-1, .5, .65], [1, -.35, 1], [1, .5, .65]].forEach(([sd, oyy, s2]) => {
            const g = fg.createLinearGradient(0, 0, sd * sz, 0); g.addColorStop(0, b.c[1]); g.addColorStop(1, b.c[0]);
            fg.fillStyle = g; fg.beginPath(); fg.ellipse(sd * sz * .55 * fl, oyy * sz, sz * .6 * s2 * fl, sz * .5 * s2, sd * .35, 0, 7); fg.fill();
          });
          fg.fillStyle = '#3a2410'; fg.beginPath(); fg.ellipse(0, 0, sz * .12, sz * .6, 0, 0, 7); fg.fill(); fg.restore();
        }); break;
        case 'spark': sys(f).forEach((p, i, A) => {
          p.l -= .012 * p.v; if (p.l <= 0) A[i] = p = spawn(f);
          const k = Math.sin(p.l * Math.PI), s = p.s * z * k;
          fg.globalCompositeOperation = 'lighter'; fg.fillStyle = `rgba(${f.col || '255,240,190'},${.9 * k})`;
          fg.save(); fg.translate(SX(p.x), SY(p.y)); fg.rotate(p.l * 1.5); fg.beginPath();
          for (let j = 0; j < 8; j++) { const r = j % 2 ? s * .18 : s; const an = j * Math.PI / 4; fg.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
          fg.fill(); fg.restore();
        }); break;
        case 'mote': sys(f).forEach((p, i, A) => {
          p.l -= .004; p.x += p.vx; p.y += p.vy; if (p.l <= 0) A[i] = p = spawn(f);
          fg.globalCompositeOperation = 'lighter'; fg.fillStyle = `rgba(${f.col || '255,250,225'},${.75 * Math.sin(p.l * Math.PI)})`;
          fg.beginPath(); fg.arc(SX(p.x), SY(p.y), p.s * z, 0, 7); fg.fill();
        }); break;
        case 'steam': sys(f).forEach((p, i, A) => {
          p.l -= .006; p.y -= .55; p.x += p.vx + Math.sin(t + p.l * 6) * .2; if (p.l <= 0) A[i] = p = spawn(f);
          const k = Math.sin(p.l * Math.PI), r = p.s * z * (1.8 - p.l);
          const gr = fg.createRadialGradient(SX(p.x), SY(p.y), 0, SX(p.x), SY(p.y), r);
          gr.addColorStop(0, `rgba(255,255,255,${.28 * k})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
          fg.globalCompositeOperation = 'screen'; fg.fillStyle = gr; fg.beginPath(); fg.arc(SX(p.x), SY(p.y), r, 0, 7); fg.fill();
        }); break;
        case 'ember': sys(f).forEach((p, i, A) => {
          p.l -= .014; p.x += p.vx + Math.sin(t * 6 + p.l * 9) * .3; p.y += p.vy; if (p.l <= 0) A[i] = p = spawn(f);
          fg.globalCompositeOperation = 'lighter'; fg.fillStyle = `rgba(255,${150 + 80 * p.l | 0},60,${p.l})`;
          fg.beginPath(); fg.arc(SX(p.x), SY(p.y), p.s * z, 0, 7); fg.fill();
        }); break;
        case 'petal': sys(f).forEach((p, i, A) => {
          p.y += .55; p.x += Math.sin(t * 1.3 + p.ph) * .5; p.r += p.vr; if (p.y > f.e[1] + f.e[3]) A[i] = p = spawn(f);
          fg.globalCompositeOperation = 'source-over'; fg.fillStyle = `rgba(${f.col},.9)`;
          fg.save(); fg.translate(SX(p.x), SY(p.y)); fg.rotate(p.r); fg.scale(1, Math.abs(Math.sin(t * 2 + p.ph)) * .7 + .3);
          fg.beginPath(); fg.ellipse(0, 0, p.s * z, p.s * z * .55, 0, 0, 7); fg.fill(); fg.restore();
        }); break;
        case 'fly': sys(f).forEach(p => {
          const k = t * p.sp + p.ph, x = p.x + Math.sin(k) * 40 + Math.sin(k * 2.7) * 12, y = p.y + Math.cos(k * .8) * 30;
          const b = Math.max(0, Math.sin(t * 2.2 + p.ph * 3)) ** 2;
          const gr = fg.createRadialGradient(SX(x), SY(y), 0, SX(x), SY(y), 14 * z);
          gr.addColorStop(0, `rgba(230,255,120,${.95 * b})`); gr.addColorStop(.25, `rgba(200,255,90,${.4 * b})`); gr.addColorStop(1, 'rgba(200,255,90,0)');
          fg.globalCompositeOperation = 'lighter'; fg.fillStyle = gr; fg.beginPath(); fg.arc(SX(x), SY(y), 14 * z, 0, 7); fg.fill();
        }); break;
        case 'star': {
          sys(f).forEach(p => {
            const b = .35 + .65 * Math.abs(Math.sin(t * 1.6 + p.ph)); fg.globalCompositeOperation = 'lighter';
            fg.fillStyle = `rgba(255,255,240,${b})`; fg.beginPath(); fg.arc(SX(p.x), SY(p.y), p.s * z * b, 0, 7); fg.fill();
          });
          if (!shooting && Math.random() < .006) shooting = { x: f.e[0] + rnd(-f.e[2], f.e[2] * .3), y: f.e[1] - f.e[3] + rnd(0, f.e[3]), l: 1 };
          if (shooting) {
            const s = shooting; s.l -= .025; s.x += 7; s.y += 3.5; if (s.l <= 0) shooting = null;
            const g = fg.createLinearGradient(SX(s.x), SY(s.y), SX(s.x - 90), SY(s.y - 45));
            g.addColorStop(0, `rgba(255,255,255,${Math.max(0, s.l)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
            fg.globalCompositeOperation = 'lighter'; fg.strokeStyle = g; fg.lineWidth = 2.5 * z; fg.lineCap = 'round'; fg.beginPath(); fg.moveTo(SX(s.x), SY(s.y)); fg.lineTo(SX(s.x - 90), SY(s.y - 45)); fg.stroke();
          }
          break;
        }
        case 'bird': sys(f).forEach((p, i, A) => {
          p.x += p.v; if (p.x > f.e[0] + f.e[2] + 40) A[i] = p = spawn(f);
          const w = Math.sin(t * 6 + p.ph) * 6 * p.s, s = 10 * p.s; fg.globalCompositeOperation = 'source-over';
          fg.strokeStyle = 'rgba(60,40,50,.75)'; fg.lineWidth = 2 * z; fg.beginPath();
          fg.moveTo(SX(p.x - s), SY(p.y + w * .6 - 3)); fg.quadraticCurveTo(SX(p.x - s / 2), SY(p.y - w), SX(p.x), SY(p.y));
          fg.quadraticCurveTo(SX(p.x + s / 2), SY(p.y - w), SX(p.x + s), SY(p.y + w * .6 - 3)); fg.stroke();
        }); break;
        case 'dove': sys(f).forEach((p, i, A) => {
          p.x += p.v; if (p.x > IW + 120) A[i] = p = spawn(f);
          if (p.x < -60) return;
          const X = p.dir > 0 ? p.x : IW - p.x, Y = p.y + Math.sin(t * 1.5 + p.ph) * 25, fl = Math.sin(t * 9 + p.ph), sz = 26 * z;
          fg.globalCompositeOperation = 'source-over'; fg.save(); fg.translate(SX(X), SY(Y)); fg.scale(p.dir, 1);
          fg.fillStyle = 'rgba(0,0,0,.12)'; fg.beginPath(); fg.ellipse(0, sz * 3, sz, sz * .2, 0, 0, 7); fg.fill();
          const wg = fg.createLinearGradient(0, -sz, 0, sz); wg.addColorStop(0, '#ffffff'); wg.addColorStop(1, '#d8dde8');
          fg.fillStyle = wg;
          fg.beginPath(); fg.moveTo(-sz * .2, 0); fg.quadraticCurveTo(-sz * .6, -sz * 1.3 * fl, -sz * 1.1, -sz * 1.1 * fl); fg.quadraticCurveTo(-sz * .2, -sz * .2 * fl, sz * .3, 0); fg.fill();
          fg.beginPath(); fg.ellipse(0, 0, sz * .7, sz * .3, -.1, 0, 7); fg.fill();
          fg.beginPath(); fg.arc(sz * .62, -sz * .18, sz * .2, 0, 7); fg.fill();
          fg.beginPath(); fg.moveTo(-sz * .6, 0); fg.lineTo(-sz * 1.05, -sz * .2); fg.lineTo(-sz * 1.05, sz * .22); fg.fill();
          fg.fillStyle = '#e8a33a'; fg.beginPath(); fg.moveTo(sz * .8, -sz * .2); fg.lineTo(sz * .98, -sz * .13); fg.lineTo(sz * .8, -sz * .08); fg.fill();
          fg.fillStyle = '#222'; fg.beginPath(); fg.arc(sz * .67, -sz * .23, sz * .045, 0, 7); fg.fill();
          fg.fillStyle = '#fff'; fg.beginPath(); fg.moveTo(-sz * .1, 0); fg.quadraticCurveTo(sz * .2, -sz * 1.2 * fl, -sz * .5, -sz * 1.2 * fl); fg.quadraticCurveTo(0, -sz * .3 * fl, sz * .35, 0); fg.fill();
          fg.restore();
        }); break;
      }
    });
    // onarım tozu ve altın pırıltılar
    dust = dust.filter(p => (p.d > 0 ? (p.d -= .016, true) : (p.l -= .011) > 0));
    dust.forEach(p => { if (p.d > 0) return; p.x += p.vx; p.y += p.vy; p.vx *= .98; p.s *= 1.006;
      const g = fg.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s); g.addColorStop(0, `rgba(222,205,175,${.55 * p.l})`); g.addColorStop(1, 'rgba(222,205,175,0)');
      fg.globalCompositeOperation = 'source-over'; fg.fillStyle = g; fg.beginPath(); fg.arc(p.x, p.y, p.s, 0, 7); fg.fill(); });
    if (anim && anim.k > 0 && anim.k < 1) anim.t.m.forEach(([x, y, rx, ry]) => { for (let i = 0; i < 2; i++) { const an = rnd(0, 6.283); addGlint(SX(x) + Math.cos(an) * rx * sc * anim.k, SY(y) + Math.sin(an) * ry * sc * anim.k); } });
    glint = glint.filter(p => (p.l -= .02) > 0);
    glint.forEach(p => { p.y += p.vy; p.r += .05; const S = p.s * (0.4 + Math.sin(p.l * 3.14) * .8);
      fg.globalCompositeOperation = 'lighter'; fg.save(); fg.translate(p.x, p.y); fg.rotate(p.r); fg.fillStyle = `rgba(255,236,170,${p.l})`;
      fg.beginPath(); for (let i = 0; i < 4; i++) { fg.rotate(1.5708); fg.moveTo(0, 0); fg.quadraticCurveTo(S * .18, S * .18, 0, S); fg.quadraticCurveTo(-S * .18, S * .18, 0, 0); } fg.fill();
      fg.fillStyle = `rgba(255,255,255,${p.l})`; fg.beginPath(); fg.arc(0, 0, S * .18, 0, 7); fg.fill(); fg.restore(); });
    if (anim && anim.flash > 0) { anim.t.m.forEach(([x, y, rx, ry]) => { const R = Math.max(rx, ry) * sc * 1.3; const g = fg.createRadialGradient(SX(x), SY(y), 0, SX(x), SY(y), R); g.addColorStop(0, `rgba(255,250,220,${.7 * anim.flash})`); g.addColorStop(1, 'rgba(255,240,180,0)'); fg.globalCompositeOperation = 'lighter'; fg.fillStyle = g; fg.beginPath(); fg.arc(SX(x), SY(y), R, 0, 7); fg.fill(); }); }
    // restorasyon kıvılcımları
    burst = burst.filter(p => (p.l -= .016) > 0);
    burst.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .22; p.vx *= .985;
      fg.globalCompositeOperation = 'lighter'; fg.fillStyle = `hsla(${p.h},100%,${60 + 20 * p.l}%,${p.l})`;
      fg.beginPath(); fg.arc(p.x, p.y, p.s * (0.5 + p.l * .5), 0, 7); fg.fill();
    });
    if (anim && anim.ring) {
      const k = anim.k; anim.t.m.forEach(([x, y, rx, ry]) => {
        fg.globalCompositeOperation = 'lighter'; fg.strokeStyle = `rgba(255,230,150,${.8 * (1 - k)})`; fg.lineWidth = 10 * sc * (1 - k) + 1;
        fg.beginPath(); fg.ellipse(SX(x), SY(y), Math.max(1, rx * sc * k * 1.05 + 2), Math.max(1, ry * sc * k * 1.05 + 2), 0, 0, 7); fg.stroke();
      });
    }
    fg.globalCompositeOperation = 'source-over';
  }
  let dust = [], glint = [];
  function addDust(x, y, rx, ry) { for (let i = 0; i < 26; i++) { const an = rnd(0, 6.283), r = rnd(0, 1); dust.push({ x: x + Math.cos(an) * rx * r, y: y + Math.sin(an) * ry * r, vx: Math.cos(an) * rnd(.3, 1.6), vy: rnd(-1.4, -.2), s: rnd(18, 46) * sc * 2.2, l: rnd(.7, 1), d: rnd(0, .25) }); } }
  function addGlint(x, y) { glint.push({ x, y, vy: rnd(-1.6, -.6), l: 1, s: rnd(6, 13), r: rnd(0, 3) }); }
  // Sultan'ın yüz ifadesi konuşmanın havasına göre
  function sultanMood(t) {
    t = String(t || '').toLocaleLowerCase('tr').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u');
    if (/(yazık|ah |ahh|üzül|harap|yıkıl|kırık|perişan|eyvah)/.test(t)) return 'sultan_sad';
    if (/(kız|olmaz|sinir|yeter|hiddet|haddini)/.test(t)) return 'sultan_angry';
    if (/(vay|aman|ne\?|inanılmaz|şaşır|hayret|aaa)/.test(t)) return 'sultan_shock';
    if (/\?|(acaba|düşün|bakalım|nasıl|hmm)/.test(t)) return 'sultan_think';
    if (/(harika|muhteşem|maşallah|şahane|güzel|bravo|aferin|yaşa|mükemmel|sevin|ferah|parlıyor|nefis|oh be)/.test(t)) return 'sultan_joy';
    return 'sultan';
  }
  function vezirMood(t) {
    const m = sultanMood(t);
    return m === 'sultan_joy' ? 'vezir_joy' : m === 'sultan_sad' || m === 'sultan_angry' ? 'vezir_sad' : m === 'sultan_shock' ? 'vezir_shock' : 'vezir';
  }
  function addBurst(x, y, n) {
    for (let i = 0; i < n; i++) { const an = rnd(0, 6.283), v = rnd(2, 9); burst.push({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 4, l: rnd(.6, 1), s: rnd(2, 6), h: rnd(38, 58) }); }
  }
  (function loop(now) {
    requestAnimationFrame(loop);
    if (!root.classList.contains('on')) return;
    try { if (root.classList.contains('map')) drawMap(now); else if (window.ADA && ADA.on) ADA.draw(now); else { if (gl) draw(); drawFx(now); } } catch (e) { console.warn('pal loop', e); }
  })(0);

  // ---------- UI
  function ui() {
    if (!W) return;
    const a = area(), t = nextTask(), n = a.tasks.filter(x => done(a, x.id)).length;
    root.querySelector('#palName').textContent = a.n + '  ' + n + '/' + a.tasks.length;
    root.querySelector('#palBar i').style.width = (100 * n / a.tasks.length) + '%';
    const hot = root.querySelector('#palHot'), btn = root.querySelector('#palDo'), tk = root.querySelector('#palTask');
    if (!t) {
      hot.style.display = 'none';
      if (st().view !== st().a) { tk.textContent = a.n + ' tamamlandı ✓'; btn.style.display = ''; btn.classList.remove('no'); btn.textContent = 'Güncel bölge ›'; btn.dataset.go = 1; return; }
      tk.textContent = st().a + 1 < AREAS.length || !areaDone(a) ? 'Bölge tamamlandı!' : 'Bütün saraylar tamamlandı! Yeni saraylar yakında.';
      btn.style.display = 'none'; return;
    }
    delete btn.dataset.go; btn.style.display = '';
    tk.textContent = t.n;
    btn.innerHTML = t.c + ' <img src="img/i_star.png">';
    btn.classList.toggle('no', SV.stars < t.c);
    const [x, y] = t.m[0]; hot.style.display = ''; hot.style.left = Math.max(118, Math.min(W - 118, SX(x))) + 'px'; { const pt = document.getElementById('palTop'), fb = document.getElementById('festB'); let mn = 150; [pt, fb].forEach(e => { if (e && e.offsetParent) { const r = e.getBoundingClientRect(); if (r.height) mn = Math.max(mn, r.bottom + 44); } }); hot.style.top = Math.max(mn, Math.min(H - 260, SY(y))) + 'px'; }
    hot.querySelector('b').textContent = t.c;
  }

  // ---------- sohbet
  let talkRes = null; // yeni konuşma eskisinin yerine geçerse eskisi beklemede kalmasın
  function talk(lines) {
    if (lines && lines.length && talkRes) talkRes();
    return new Promise(r0 => {
      const res = () => { if (talkRes === res) talkRes = null; r0(); }; if (lines && lines.length) talkRes = res;
      if (!lines || !lines.length) return res();
      const box = root.querySelector('#palTalk'); let i = 0;
      const step = () => {
        if (i >= lines.length) { box.classList.remove('on'); box.onclick = null; return setTimeout(res, 150); }
        const [who, txt] = lines[i++];
        box.classList.toggle('vz', who === V);
        const fc = root.querySelector('#palFace'); fc.onerror = () => { fc.style.visibility = 'hidden'; }; fc.style.visibility = ''; fc.src = 'img/' + (who === V ? vezirMood(txt) : sultanMood(txt)) + '.png';
        root.querySelector('#palWho').textContent = who === V ? 'Hasan Paşa' : 'Sultan';
        root.querySelector('#palTxt').textContent = txt;
        box.classList.remove('pop'); void box.offsetWidth; box.classList.add('on', 'pop');
        try { SND.click && SND.click(); } catch (e) {}
      };
      box.onclick = step; step();
    });
  }

  // ---------- görev yapma
  async function doTask() {
    const btn = root.querySelector('#palDo');
    if (btn.dataset.go) { st().view = st().a; save(); refresh(); ui(); return; }
    const t = nextTask(); if (!t || anim) return;
    if (SV.stars < t.c) { toast('Yıldız yetmiyor! Bölüm oyna, yıldız kazan ⭐'); return; }
    if (doTask.b) return; doTask.b = 1; try { if (window.ADA && ADA.busy) return; if (window.spendStars) await window.spendStars(t.c, btn); await talk(t.a); } finally { doTask.b = 0; }
    const a = area();
    SV.stars -= t.c; (st().d[a.id] = st().d[a.id] || {})[t.id] = 1; save();
    const hs = document.getElementById('hStars'); if (hs) hs.textContent = window.fmtN ? fmtN(SV.stars) : SV.stars;
    if (window.ADA && ADA.on) { doTask.b = 1; try { await ADA.build(); ui(); await talk(t.b); } finally { doTask.b = 0; } return after(a); }
    try { SND.repair(); } catch (e) {}
    anim = { t, k: 0, ring: 0 };
    t.m.forEach(([x, y, rx, ry]) => addDust(SX(x), SY(y), rx * sc, ry * sc));
    root.classList.remove('palShake'); void root.offsetWidth; root.classList.add('palShake');
    await new Promise(r => setTimeout(r, 650));
    anim.ring = 1; const t0 = performance.now();
    t.m.forEach(([x, y]) => addBurst(SX(x), SY(y), 50));
    root.querySelector('#palHot').style.display = 'none';
    await new Promise(r => { (function f(n) { const k = Math.max(0, Math.min(1, (n - t0) / 1900)); anim.k = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; if (!gl) draw(); if (k > .6 && !anim.fx) { anim.fx = 1; buildFx(); if (gl) up(3, fm); } if (k < 1) requestAnimationFrame(f); else r(); })(t0); });
    anim.ring = 0; anim.flash = 1; t.m.forEach(([x, y]) => addBurst(SX(x), SY(y), 70));
    root.classList.remove('palPop'); void root.offsetWidth; root.classList.add('palPop');
    await new Promise(r => { const f0 = performance.now(); (function f(n) { anim.flash = Math.max(0, 1 - (n - f0) / 700); if (anim.flash > 0) requestAnimationFrame(f); else r(); })(f0); });
    anim = null; refresh(); ui();
    try { navigator.vibrate && navigator.vibrate(30); } catch (e) {}
    await talk(t.b); return after(a);
  }
  let gec = null; // bölge geçişi sürüyor
  function after(a) { return gec || (gec = after0(a).catch(e => console.warn('bölge geçişi', e)).then(() => { gec = null; })); }
  // Bölge bitti ama kutlama yarıda kaldıysa (oyun kapandı, bölüme girildi) yeni bölge ana ekranda kendiliğinden açılır
  setInterval(() => {
    const a = cur(); if (gec || anim || doTask.b || st().a + 1 >= AREAS.length || !areaDone(a)) return;
    if (!root.classList.contains('on') || root.classList.contains('map') || document.getElementById('intro') || document.getElementById('bsS') || (window.ADA && ADA.busy)) return;
    if (['modal', 'palTalk'].some(i => { const e = document.getElementById(i); return e && e.classList.contains('on'); })) return;
    after(a);
  }, 1200);
  async function after0(a) {
    if (areaDone(a)) {
      if (window.ADA) await ADA.finale();
      try { SND.win(); } catch (e) {}
      for (let i = 0; i < 6; i++) setTimeout(() => addBurst(rnd(W * .15, W * .85), rnd(H * .2, H * .6), 50), i * 220);
      refresh(); ui();
      if (st().a + 1 < AREAS.length) {
        await new Promise(r => setTimeout(r, 1800));
        if (cur() !== a) return; // başka yerden geçilmiş
        st().a++; st().view = st().a; save(); preload(st().a);
        if (window.KOPRU && await KOPRU.bak()) return; // yeni saraya geçiş: köprü sahnesi
        openMap(st().a);
      }
    }
  }
  window.PALX = { AREAS, done, areaDone, st, root, ui, refresh, talk, yuz: (w, t) => 'img/' + (w === V ? vezirMood(t) : sultanMood(t)) + '.png', mesgul: () => !!(gec || anim || doTask.b) };
  root.querySelector('#palDo').onclick = doTask;
  root.querySelector('#palHot').onclick = doTask;

  // ---------- saray haritası
  const mapCv = root.querySelector('#palMapCv'), mpg = mapCv.getContext('2d');
  const MAP = img('img/area/harita.webp'); let mapGrey = null, mapCol = null, unlockAnim = null;
  function mapFit() {
    mapCv.width = Math.round(W * DPR); mapCv.height = Math.round(H * DPR); mapCv.style.width = W + 'px'; mapCv.style.height = H + 'px';
    mpg.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function makeGrey() {
    if (mapGrey || !MAP.complete || !MAP.naturalWidth) return;
    const c = document.createElement('canvas'); c.width = IW; c.height = MIH; const g = c.getContext('2d'); g.drawImage(MAP, 0, 0, IW, MIH);
    const d = g.getImageData(0, 0, IW, MIH), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const l = p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; p[i] = l * .42 + 14; p[i + 1] = l * .4 + 12; p[i + 2] = l * .5 + 34; }
    g.putImageData(d, 0, 0); mapGrey = c;
    mapCol = document.createElement('canvas'); mapCol.width = IW; mapCol.height = MIH;
  }
  function drawMap(now) {
    if (window.YOL) return;
    makeGrey(); if (!mapGrey) return;
    const t = now / 1000, s0 = Math.max(W / IW, H / MIH);
    MC.z += (MC.tz - MC.z) * .08; const s = s0 * MC.z;
    if (!MC.drag) { MC.x += (MC.tx - MC.x) * .06; MC.y += (MC.ty - MC.y) * .06; }
    const hw = W / 2 / s, hh = H / 2 / s; MC.x = Math.max(hw, Math.min(IW - hw, MC.x)); MC.y = Math.max(hh, Math.min(MIH - hh, MC.y));
    const mx = W / 2 - MC.x * s, my = H / 2 - MC.y * s;
    const cg = mapCol.getContext('2d'); cg.globalCompositeOperation = 'source-over'; cg.clearRect(0, 0, IW, MIH);
    const lim = st().a;
    AREAS.forEach((a, i) => {
      if (i > lim) return;
      let r = i < lim ? 230 : 190;
      if (unlockAnim && unlockAnim.i === i) r *= unlockAnim.k;
      if (r <= 1) return;
      const [x, y] = a.pin, gr = cg.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      cg.fillStyle = gr; cg.beginPath(); cg.arc(x, y, r, 0, 7); cg.fill();
    });
    cg.globalCompositeOperation = 'source-in'; cg.drawImage(MAP, 0, 0, IW, MIH);
    mpg.clearRect(0, 0, W, H);
    mpg.drawImage(mapGrey, mx, my, IW * s, MIH * s);
    mpg.drawImage(mapCol, mx, my, IW * s, MIH * s);
    mpg.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 22; i++) {
      const x = (i * 97 + t * 8) % IW, y = i % 2 ? 1230 + Math.sin(i * 3.1) * 60 : 120 + Math.sin(i * 2.3) * 90, b = Math.max(0, Math.sin(t * 2 + i)) ** 4;
      mpg.fillStyle = `rgba(255,255,230,${.7 * b})`; mpg.beginPath(); mpg.arc(mx + x * s, my + y * s, 3 * s, 0, 7); mpg.fill();
    }
    mapLife(t, s, mx, my, lim);
    if (unlockAnim) {
      const a = AREAS[unlockAnim.i], [x, y] = a.pin;
      mpg.strokeStyle = `rgba(255,220,120,${1 - unlockAnim.k})`; mpg.lineWidth = 8;
      mpg.beginPath(); mpg.arc(mx + x * s, my + y * s, 190 * s * unlockAnim.k, 0, 7); mpg.stroke();
    }
    mpg.globalCompositeOperation = 'source-over';
    { const hd = root.querySelector('#palMapHead'), hb = hd ? hd.getBoundingClientRect().bottom + 6 : 0; AREAS.forEach((a, i) => { const el = pins[i]; if (el) { const Y = my + a.pin[1] * s; el.style.left = (mx + a.pin[0] * s) + 'px'; el.style.top = Y + 'px'; const hide = Y - 30 < hb; el.style.opacity = hide ? '0' : ''; el.style.pointerEvents = hide ? 'none' : ''; } }); }
  }
  // ---------- canlı harita: kamera, bulutlar, kuşlar, sis, gece-gündüz
  const MC = { x: IW / 2, y: MIH / 2, tx: IW / 2, ty: MIH / 2, z: 1.15, tz: 1.3, drag: null };
  const CLOUDS = Array.from({ length: 6 }, (_, i) => ({ x: rnd(0, IW), y: rnd(80, MIH - 200), s: rnd(.7, 1.4), v: rnd(6, 14), sh: i }));
  const FLOCK = Array.from({ length: 7 }, (_, i) => ({ dx: (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 26, dy: Math.ceil(i / 2) * 20, ph: rnd(0, 6) }));
  let flockT = 0;
  function cloud(g, x, y, s, a, sh) {
    for (let k = 0; k < 5; k++) { const cx = x + (k - 2) * 46 * s, cy = y + Math.sin(k * 1.7 + sh) * 14 * s, r = (52 - Math.abs(k - 2) * 9) * s;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); }
  }
  function mapLife(t, s, mx, my, lim) {
    const g = mpg, hr = new Date().getHours(), night = hr >= 19 || hr < 6, dusk = hr === 18 || hr === 6;
    // sis: kilitli bölgeler
    g.globalCompositeOperation = 'source-over';
    AREAS.forEach((a, i) => { if (i <= lim) return; const [x, y] = a.pin;
      for (let k = 0; k < 3; k++) { const X = mx + (x + Math.sin(t * .3 + k * 2 + i) * 40) * s, Y = my + (y + Math.cos(t * .25 + k) * 25) * s, R = (95 + k * 20) * s;
        const gr = g.createRadialGradient(X, Y, 0, X, Y, R); gr.addColorStop(0, 'rgba(240,240,250,.2)'); gr.addColorStop(1, 'rgba(235,235,245,0)'); g.fillStyle = gr; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); } });
    // bulut gölgeleri ve bulutlar
    CLOUDS.forEach(c => { const x = ((c.x + t * c.v) % (IW + 600)) - 300;
      g.save(); g.globalAlpha = .18; g.filter = 'none'; const sx = mx + (x + 60) * s, sy = my + (c.y + 160) * s;
      const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 170 * c.s * s); gr.addColorStop(0, 'rgba(20,20,40,1)'); gr.addColorStop(1, 'rgba(20,20,40,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy, 170 * c.s * s, 80 * c.s * s, 0, 0, 7); g.fill(); g.restore();
      cloud(g, mx + x * s, my + c.y * s, c.s * s * 1.2, .55, c.sh); });
    // kuş sürüsü
    flockT = (t * 55) % (IW + 900) - 450; const fy = 260 + Math.sin(t * .2) * 120;
    g.strokeStyle = 'rgba(40,30,30,.7)'; g.lineWidth = 2.2 * s; g.lineCap = 'round';
    FLOCK.forEach(b => { const x = mx + (flockT - Math.abs(b.dx) * .9) * s, y = my + (fy + b.dy + b.dx * .1) * s, f = Math.sin(t * 9 + b.ph) * 7 * s, w = 11 * s;
      g.beginPath(); g.moveTo(x - w, y - f); g.quadraticCurveTo(x - w * .4, y - w * .3, x, y); g.quadraticCurveTo(x + w * .4, y - w * .3, x + w, y - f); g.stroke(); });
    // şu anki bölge: dönen altın ışık
    const a = AREAS[Math.min(lim, AREAS.length - 1)], X = mx + a.pin[0] * s, Y = my + a.pin[1] * s;
    g.save(); g.translate(X, Y); g.rotate(t * .4); g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 10; k++) { g.rotate(Math.PI / 5); const gr = g.createLinearGradient(0, 0, 0, 120 * s); gr.addColorStop(0, 'rgba(255,220,120,.45)'); gr.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(-12 * s, 120 * s); g.lineTo(12 * s, 120 * s); g.fill(); }
    g.restore();
    // gece / akşam
    if (night || dusk) {
      g.globalCompositeOperation = 'multiply'; g.fillStyle = night ? 'rgb(70,80,150)' : 'rgb(230,170,140)'; g.fillRect(0, 0, W, H);
      if (night) { g.globalCompositeOperation = 'lighter';
        AREAS.forEach((ar, i) => { if (i > lim) return; for (let k = 0; k < 4; k++) { const X = mx + (ar.pin[0] + Math.cos(k * 1.6 + i) * 70) * s, Y = my + (ar.pin[1] + Math.sin(k * 2.1 + i) * 50) * s, fl = .6 + .4 * Math.sin(t * 7 + k * 3 + i);
          const gr = g.createRadialGradient(X, Y, 0, X, Y, 26 * s); gr.addColorStop(0, `rgba(255,190,90,${.8 * fl})`); gr.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = gr; g.beginPath(); g.arc(X, Y, 26 * s, 0, 7); g.fill(); } });
        for (let i = 0; i < 40; i++) { const x = (i * 137.5) % W, y = (i * 61.7) % (H * .35), b = .5 + .5 * Math.sin(t * 2 + i); g.fillStyle = `rgba(255,255,240,${.7 * b})`; g.beginPath(); g.arc(x, y, 1.4, 0, 7); g.fill(); } }
      g.globalCompositeOperation = 'source-over';
    }
  }
  mapCv.addEventListener('pointerdown', e => { MC.drag = { x: e.clientX, y: e.clientY, cx: MC.x, cy: MC.y }; });
  addEventListener('pointermove', e => { if (!MC.drag) return; const s = Math.max(W / IW, H / MIH) * MC.z; MC.x = MC.drag.cx - (e.clientX - MC.drag.x) / s; MC.y = MC.drag.cy - (e.clientY - MC.drag.y) / s; MC.tx = MC.x; MC.ty = MC.y; });
  addEventListener('pointerup', () => { MC.drag = null; });
  mapCv.addEventListener('wheel', e => { MC.tz = Math.max(1, Math.min(2.2, MC.tz * (e.deltaY < 0 ? 1.1 : .9))); }, { passive: true });
  let pinch = null;
  mapCv.addEventListener('touchmove', e => { if (e.touches.length !== 2) { pinch = null; return; } const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinch) { MC.tz = MC.z = Math.max(1, Math.min(2.2, pinch.z * d / pinch.d)); } else pinch = { d, z: MC.z }; MC.drag = null; }, { passive: true });
  mapCv.addEventListener('touchend', () => { pinch = null; });
  const pinBox = root.querySelector('#palPins'), pins = [];
  function buildPins(un) {
    pinBox.textContent = ''; pins.length = 0;
    const lim = st().a;
    if (window.YOL) return YOL.build({ AREAS, lim, un, cnt: AREAS.map(a => a.tasks.filter(x => done(a, x.id)).length), tot: AREAS.map(a => a.tasks.length), close: () => { closeMap(); ui(); }, go: i => {
      if (i > lim) { toast('Önce ' + AREAS[lim].n + ' bölgesini tamamla!'); return; }
      st().view = i; save(); closeMap(); refresh(); ui(); if (window.ADA) { if (i === lim && !areaDone(AREAS[i])) ADA.focus(i); else ADA.mode(false); }
      if (i === lim && !(st().seenA || {})[AREAS[i].id]) { (st().seenA = st().seenA || {})[AREAS[i].id] = 1; save(); setTimeout(() => talk(AREAS[i].intro), 400); } } });
    AREAS.forEach((a, i) => {
      const ok = i < lim || (i === lim && areaDone(a));
      const b = document.createElement('button');
      b.className = 'pin ' + (ok ? 'ok' : i === lim ? 'cur' : 'lock') + (i === st().view ? ' sel' : '');
      const n = document.createElement('i'); const im = document.createElement('img'); im.src = 'img/pin_' + (ok ? 'ok' : i === lim ? 'cur' : 'lock') + '.png'; n.appendChild(im);
      const l = document.createElement('span'); l.textContent = a.n;
      b.append(n, l);
      b.onclick = () => {
        if (i > lim) { toast('Önce ' + AREAS[lim].n + ' bölgesini tamamla!'); return; }
        st().view = i; save(); closeMap(); refresh(); ui();
        if (i === lim && !(st().seenA || {})[a.id]) { (st().seenA = st().seenA || {})[a.id] = 1; save(); setTimeout(() => talk(a.intro), 400); }
      };
      pinBox.appendChild(b); pins.push(b);
    });
    const n = AREAS.filter((a, i) => i < lim || areaDone(a)).length;
    root.querySelector('#palMapHead small').textContent = n + ' / ' + AREAS.length + ' bölge onarıldı';
  }
  function openMap(unlockIdx) {
    if (!W) fit();
    mapFit(); buildPins(unlockIdx); root.classList.add('map');
    { const a = AREAS[unlockIdx != null ? unlockIdx : Math.min(st().a, AREAS.length - 1)]; MC.z = 1.05; MC.tz = 1.35; MC.x = IW / 2; MC.y = MIH / 2; MC.tx = a.pin[0]; MC.ty = a.pin[1]; }
    if (unlockIdx != null) {
      unlockAnim = { i: unlockIdx, k: 0 }; const t0 = performance.now(); if (pins[unlockIdx]) pins[unlockIdx].classList.add('new'); if (window.YOL) unlockAnim = null; else
      (function f(n) { const k = Math.max(0, Math.min(1, (n - t0) / 1800)); unlockAnim.k = 1 - Math.pow(1 - k, 3); if (k < 1) requestAnimationFrame(f); else unlockAnim = null; })(t0);
      setTimeout(() => talk([[V, 'Yeni bölge açıldı: ' + AREAS[unlockIdx].n + '! Üstüne dokunun Sultanım.']]), 1900);
      try { SND.unlock(); } catch (e) {}
    }
  }
  function closeMap() { root.classList.remove('map'); const y = document.getElementById('yol'); if (y) y.remove(); fit(); }
  root.querySelector('#palMapBtn').onclick = () => openMap();
  root.querySelector('#palMapX').onclick = () => { closeMap(); ui(); };

  function onHome() {
    const on = document.getElementById('home').classList.contains('on');
    root.classList.toggle('on', on);
    if (on) {
      fit(); ui(); preload(st().view);
      const a = cur();
      if (!(st().seenA || {})[a.id] && !root.classList.contains('map') && !(window.KOPRU && KOPRU.gerek())) { (st().seenA = st().seenA || {})[a.id] = 1; save(); setTimeout(() => talk(a.intro), 600); }
    }
  }
  initGL(); st();
  if (st().seen && !(st().seenA || {}).avlu) (st().seenA = st().seenA || {}).avlu = 1;
  new MutationObserver(onHome).observe(document.getElementById('home'), { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', () => { fit(); ui(); if (root.classList.contains('map')) mapFit(); });
  preload(st().view);
  setTimeout(onHome, 50);
  return { AREAS, talk, draw, ui, st, openMap, refresh };
})();
