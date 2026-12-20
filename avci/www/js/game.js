'use strict';
/* Avcı Ustası — tek oyunculu demo: dokun = ateş et, sürükle = nişan al / etrafa bak */
const T = THREE, $ = id => document.getElementById(id), PI = Math.PI;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let S = { coins: 0, best: { gol: 0, orman: 0, kar: 0 }, map: 'gol' };
try { Object.assign(S, JSON.parse(localStorage.getItem('avci_save') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('avci_save', JSON.stringify(S)); } catch (e) {} };
const MAPS = {
  gol: { n: 'Göl', need: 0, sky: ['#6FAEE0', '#F7E3C2'], ground: '#7FA65A', fog: '#E9DCC4', sun: '#FFE7C2', water: true, trees: 40, snow: false, wind: 2 },
  orman: { n: 'Orman', need: 3, sky: ['#5A4A7A', '#F0A070'], ground: '#4F6E3A', fog: '#C9907A', sun: '#FFB88A', water: false, trees: 120, snow: false, wind: 4 },
  kar: { n: 'Kar', need: 6, sky: ['#9EC3E6', '#F2F6FA'], ground: '#EEF3F8', fog: '#E3ECF4', sun: '#FFFFFF', water: true, trees: 60, snow: true, wind: 6 },
};
const BIRDS = {
  duck: { n: 'Ördek', body: '#7A5A3A', head: '#1F6B3A', wing: '#8E6E4E', speed: 5, pts: 100, size: 1, w: 70 },
  goose: { n: 'Kaz', body: '#8C8A80', head: '#222222', wing: '#77756C', speed: 7, pts: 200, size: 1.3, w: 25 },
  gold: { n: 'Altın kuş', body: '#E8B923', head: '#F5D76E', wing: '#F2C94C', speed: 10, pts: 500, size: .8, w: 5 },
};

/* ---------- ses ---------- */
let AC = null;
function ac() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); return AC; }
let nb = null;
function noise(v, type, f, d) { const a = ac(); if (!a) return; if (!nb) { nb = a.createBuffer(1, a.sampleRate * .6, a.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); s.buffer = nb; fl.type = type; fl.frequency.value = f; g.gain.setValueAtTime(v, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); s.connect(fl).connect(g).connect(a.destination); s.start(); s.stop(a.currentTime + d); }
function tone(f, d, type, v, f2) { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, a.currentTime); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + d); g.gain.setValueAtTime(v, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d); }
const sShot = () => { noise(.5, 'lowpass', 900, .45); tone(70, .25, 'sine', .4, 40); };
const sQuack = () => { tone(620, .09, 'sawtooth', .04, 420); setTimeout(() => tone(600, .1, 'sawtooth', .035, 400), 120); };
const sHit = () => { noise(.15, 'bandpass', 400, .15); tone(880, .12, 'triangle', .06, 1320); };
const sReload = () => { tone(1500, .03, 'square', .05); setTimeout(() => tone(1100, .04, 'square', .05), 180); setTimeout(() => tone(700, .06, 'square', .06), 420); };

/* ---------- sahne ---------- */
const cv = $('cv');
const R = new T.WebGLRenderer({ canvas: cv, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.autoClear = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, .1, 400); cam.rotation.order = 'YXZ'; cam.position.set(0, 1.6, 6);
const vmScene = new T.Scene(), vmCam = new T.PerspectiveCamera(50, 1, .01, 10);
const hemi = new T.HemisphereLight('#ffffff', '#5a6a40', .6); scene.add(hemi); const sun = new T.DirectionalLight('#fff', 1.0); sun.position.set(-30, 40, 20); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, far: 120 }); scene.add(sun);
vmScene.add(new T.HemisphereLight('#fff', '#664', .9)); { const l = new T.DirectionalLight('#fff', .8); l.position.set(1, 2, 2); vmScene.add(l); }
function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = vmCam.aspect = w / h; cam.fov = w / h < 1 ? 72 : 55; vmCam.fov = w / h < 1 ? 62 : 45; cam.updateProjectionMatrix(); vmCam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
const M = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .8 }, o || {}));
function canvasTex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t; }
function rgeo(w, h, d, r) { const s = new T.Shape(), x = -w / 2 + r, y = -h / 2 + r; s.moveTo(x, y); s.lineTo(x + w - 2 * r, y); s.lineTo(x + w - 2 * r, y + h - 2 * r); s.lineTo(x, y + h - 2 * r); s.lineTo(x, y); const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 2, curveSegments: 1 }); g.translate(0, 0, -(d - 2 * r) / 2); return g; }
let world = null;

function buildWorld(mk) {
  const m = MAPS[mk]; if (world) scene.remove(world); world = new T.Group(); scene.add(world);
  scene.background = canvasTex(4, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, m.sky[0]); g.addColorStop(1, m.sky[1]); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  scene.fog = new T.Fog(m.fog, 60, 260); sun.color.set(m.sun); hemi.groundColor.set(m.ground);
  const grd = new T.Mesh(new T.PlaneGeometry(600, 600), M(m.ground, { roughness: 1 })); grd.rotation.x = -PI / 2; grd.receiveShadow = true; world.add(grd);
  if (m.water) { const w = new T.Mesh(new T.CircleGeometry(22, 48), M(m.snow ? '#9FB8CC' : '#3E6E8E', { roughness: .08, metalness: .4 })); w.rotation.x = -PI / 2; w.position.set(0, .02, -26); w.scale.y = .6; world.add(w);
    const reed = new T.InstancedMesh(new T.ConeGeometry(.04, 1.6, 4), M(m.snow ? '#B8A88A' : '#6E8A3A'), 260); const d = new T.Object3D(); for (let i = 0; i < 260; i++) { const a = rnd(0, PI * 2), r = rnd(20, 24); d.position.set(Math.cos(a) * r, .7, -26 + Math.sin(a) * r * .6); d.rotation.set(rnd(-.2, .2), 0, rnd(-.2, .2)); d.scale.setScalar(rnd(.7, 1.3)); d.updateMatrix(); reed.setMatrixAt(i, d.matrix); } world.add(reed); }
  const fol = M(m.snow ? '#E8F0F4' : mk === 'orman' ? '#2E5A2E' : '#3F7A3A'), trunk = M('#5A3E28');
  for (let i = 0; i < m.trees; i++) { const a = rnd(-PI, 0) - (Math.random() < .5 ? 0 : 0), r = rnd(40, 110); const x = Math.cos(a) * r, z = Math.sin(a) * r - 10; const t = new T.Group(); t.position.set(x, 0, z); const s = rnd(.8, 1.8); t.scale.setScalar(s); world.add(t); const tr = new T.Mesh(new T.CylinderGeometry(.3, .4, 3, 6), trunk); tr.position.y = 1.5; t.add(tr); for (let k = 0; k < 3; k++) { const c = new T.Mesh(new T.ConeGeometry(2.4 - k * .6, 3, 8), fol); c.position.y = 3.5 + k * 1.7; c.castShadow = true; t.add(c); } }
  for (let i = 0; i < 9; i++) { const h = new T.Mesh(new T.SphereGeometry(rnd(40, 70), 16, 10), M(m.snow ? '#DCE6EE' : '#6F8F5A', { roughness: 1 })); h.scale.y = .35; h.position.set(rnd(-200, 200), -8, rnd(-230, -170)); world.add(h); }
  const cl = canvasTex(128, 64, (x) => { for (let i = 0; i < 9; i++) { const g = x.createRadialGradient(20 + i * 11, 34 + rnd(-6, 6), 2, 20 + i * 11, 34, 22); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 64); } });
  CLOUDS = []; for (let i = 0; i < 10; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: cl, transparent: true, opacity: .85, fog: false })); s.scale.set(rnd(30, 60), rnd(12, 20), 1); s.position.set(rnd(-150, 150), rnd(40, 70), rnd(-180, -90)); world.add(s); CLOUDS.push(s); }
  if (m.snow) { const g = new T.BufferGeometry(), n = 1500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = rnd(-40, 40); p[i * 3 + 1] = rnd(0, 30); p[i * 3 + 2] = rnd(-60, 5); } g.setAttribute('position', new T.BufferAttribute(p, 3)); SNOW = new T.Points(g, new T.PointsMaterial({ color: '#fff', size: .12 })); world.add(SNOW); } else SNOW = null;
}
let CLOUDS = [], SNOW = null;

/* ---------- kuşlar ---------- */
let birds = [];
function makeBird(type) {
  const b = BIRDS[type], g = new T.Group(), mat = M(b.body, type === 'gold' ? { emissive: '#7a5a00', emissiveIntensity: .4, metalness: .3, roughness: .4 } : {});
  const body = new T.Mesh(new T.SphereGeometry(.3, 16, 12), mat); body.scale.set(1, .75, 1.6); g.add(body);
  const head = new T.Mesh(new T.SphereGeometry(.15, 14, 10), M(b.head, type === 'gold' ? { emissive: '#7a5a00', emissiveIntensity: .4 } : { roughness: .5 })); head.position.set(0, .14, .5); g.add(head);
  if (type === 'duck') { const ring = new T.Mesh(new T.TorusGeometry(.12, .02, 6, 16), M('#fff')); ring.position.set(0, .08, .4); g.add(ring); }
  const beak = new T.Mesh(new T.ConeGeometry(.05, .18, 8), M('#E8A33D')); beak.rotation.x = PI / 2; beak.position.set(0, .12, .68); g.add(beak);
  const tail = new T.Mesh(new T.ConeGeometry(.1, .25, 6), mat); tail.rotation.x = -PI / 2; tail.position.set(0, .04, -.55); g.add(tail);
  const wings = [-1, 1].map(s => { const p = new T.Group(); p.position.set(s * .2, .1, .05); g.add(p); const w = new T.Mesh(rgeo(.7, .04, .36, .015), M(b.wing)); w.position.x = s * .38; p.add(w); const tip = new T.Mesh(rgeo(.35, .03, .26, .01), M(type === 'gold' ? '#FFF2B0' : '#3A3A3A')); tip.position.x = s * .85; p.add(tip); return p; });
  g.traverse(n => { if (n.isMesh) n.castShadow = true; }); g.scale.setScalar(b.size * 1.5);
  return { g, wings, type, b, flap: rnd(0, 6) };
}
function spawnBird() {
  const r = Math.random() * 100; const type = r < BIRDS.gold.w ? 'gold' : r < BIRDS.gold.w + BIRDS.goose.w ? 'goose' : 'duck';
  const bd = makeBird(type), side = Math.random() < .5 ? -1 : 1; const dist = rnd(14, 28), ang = rnd(-.55, .55);
  bd.g.position.set(Math.sin(ang) * dist - side * rnd(4, 12), rnd(.5, 2), 6 - Math.cos(ang) * dist);
  bd.v = new T.Vector3(side * bd.b.speed * rnd(.6, 1), rnd(1.8, 3.2), rnd(-1, 1)); bd.state = 'fly'; bd.t = 0; bd.wob = rnd(.5, 1.5);
  world.add(bd.g); birds.push(bd); if (Math.random() < .5) sQuack();
}
function tickBirds(dt) {
  for (let i = birds.length - 1; i >= 0; i--) { const b = birds[i]; b.t += dt;
    if (b.state === 'fly') { b.v.y += Math.sin(b.t * b.wob * 3) * dt * 1.5; b.g.position.addScaledVector(b.v, dt); b.g.lookAt(b.g.position.clone().add(b.v)); b.flap += dt * (b.type === 'goose' ? 11 : 16); const a = Math.sin(b.flap) * .8; b.wings[0].rotation.z = -a; b.wings[1].rotation.z = a;
      if (b.g.position.y > 26 || Math.abs(b.g.position.x) > 70) { b.state = 'gone'; G.escaped++; } }
    else if (b.state === 'fall') { b.v.y -= 14 * dt; b.g.position.addScaledVector(b.v, dt); b.g.rotation.x += dt * 6; b.g.rotation.z += dt * 4; b.wings[0].rotation.z = .9; b.wings[1].rotation.z = -.9; if (b.g.position.y < 0) b.state = 'gone'; }
    if (b.state === 'gone') { world.remove(b.g); birds.splice(i, 1); } }
}

/* ---------- tüy parçacıkları ---------- */
const parts = [];
const featherTex = canvasTex(32, 32, (x) => { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(16, 16, 5, 14, .5, 0, PI * 2); x.fill(); });
function feathers(p, col, n) { for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: featherTex, color: col, transparent: true })); s.scale.setScalar(rnd(.15, .3)); s.position.copy(p); s.userData = { v: new T.Vector3(rnd(-2, 2), rnd(0, 3), rnd(-2, 2)), t: 0, life: rnd(1, 1.8) }; world.add(s); parts.push(s); } }
function tickParts(dt) { for (let i = parts.length - 1; i >= 0; i--) { const s = parts[i], u = s.userData; u.t += dt; u.v.multiplyScalar(.96); u.v.y -= dt * 1.5; s.position.addScaledVector(u.v, dt); s.material.rotation += dt * 3; s.material.opacity = 1 - u.t / u.life; if (u.t > u.life) { world.remove(s); parts.splice(i, 1); } } }

/* ---------- tüfek (birinci şahıs) ---------- */
const gun = new T.Group(); vmScene.add(gun); gun.scale.setScalar(.85);
{ const wood = M('#6B3E1F', { roughness: .45 }), steel = M('#2B2F33', { metalness: .85, roughness: .3 });
  const stock = new T.Mesh(rgeo(.09, .12, .45, .02), wood); stock.position.set(0, -.03, .25); gun.add(stock);
  const rec = new T.Mesh(rgeo(.08, .09, .2, .01), steel); rec.position.set(0, 0, -.05); gun.add(rec);
  [-.022, .022].forEach(x => { const b = new T.Mesh(new T.CylinderGeometry(.02, .02, .75, 14), steel); b.rotation.x = PI / 2; b.position.set(x, .025, -.5); gun.add(b); });
  const fore = new T.Mesh(rgeo(.08, .06, .28, .015), wood); fore.position.set(0, -.01, -.33); gun.add(fore);
  const tg = new T.Mesh(new T.TorusGeometry(.03, .006, 6, 12, PI), steel); tg.position.set(0, -.06, .02); gun.add(tg); }
const flash = new T.Sprite(new T.SpriteMaterial({ map: canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,220,1)'); g.addColorStop(.3, 'rgba(255,200,80,.9)'); g.addColorStop(1, 'rgba(255,120,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), transparent: true, depthTest: false })); flash.scale.setScalar(.35); flash.position.set(0, .025, -.95); flash.visible = false; gun.add(flash);
let recoil = 0, flashT = 0, aimDir = new T.Vector3(0, 0, -1);
function poseGun(dt) { recoil = Math.max(0, recoil - dt * 5); const portrait = vmCam.aspect < 1; gun.position.set(portrait ? .1 : .2, portrait ? -.17 : -.16, -.75 + recoil * .1); const tgt = aimDir.clone(); gun.lookAt(gun.position.clone().add(tgt)); gun.rotateX(recoil * .35); if (G.reloading > 0) gun.rotateX(-Math.sin(G.reloading / .9 * PI) * .6); flashT -= dt; flash.visible = flashT > 0; }

/* ---------- oyun ---------- */
let state = 'menu', G = null, last = performance.now(), yaw = 0, pitch = .12;
const ray = new T.Raycaster(), ndc = new T.Vector2();
function startRound() {
  buildWorld(S.map); birds.forEach(b => world.remove(b.g)); birds = [];
  G = { t: 60, score: 0, ammo: 2, reloading: 0, combo: 0, best: 0, shots: 0, hits: 0, kills: { duck: 0, goose: 0, gold: 0 }, spawn: 1, escaped: 0 };
  yaw = 0; pitch = .12; $('combo').style.opacity = 0; state = 'play'; $('menu').style.display = 'none'; $('res').style.display = 'none'; updHUD();
  const m = MAPS[S.map]; G.wind = rnd(.5, 1) * m.wind * (Math.random() < .5 ? -1 : 1); $('wd').textContent = Math.abs(G.wind).toFixed(0) + ' m/s ' + (G.wind > 0 ? '→' : '←');
  hint('Kuşa <b>dokun</b> = ateş · <b>Sürükle</b> = etrafa bak', 3.5);
}
function updHUD() { $('sc').textContent = G.score; $('tm').textContent = Math.ceil(G.t); $('time').classList.toggle('low', G.t < 10); $('ammo').innerHTML = [0, 1].map(i => `<i class="${i < G.ammo ? '' : 'off'}"></i>`).join(''); $('cn').textContent = S.coins; }
let hintT = 0; function hint(t, d) { const h = $('hint'); h.innerHTML = t; h.style.opacity = 1; hintT = d; }
function popPts(x, y, txt, col) { const d = document.createElement('div'); d.className = 'pts'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.color = col || '#fff'; d.textContent = txt; document.body.appendChild(d); setTimeout(() => d.remove(), 1000); }
function shoot(x, y) {
  if (G.ammo <= 0 || G.reloading > 0) { tone(300, .05, 'square', .04); return; }
  G.ammo--; G.shots++; sShot(); recoil = 1; flashT = .06; yaw += rnd(-.01, .01); pitch += .015;
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, cam); aimDir.copy(ray.ray.direction).transformDirection(cam.matrixWorldInverse);
  const c = $('cross'); c.style.display = 'block'; c.style.left = x + 'px'; c.style.top = y + 'px'; setTimeout(() => c.style.display = 'none', 250);
  // saçma: rüzgâr uzak hedefi hafifçe kaydırır, geniş isabet alanı
  let best = null, bd = 1e9; for (const b of birds) { if (b.state !== 'fly') continue; const p = b.g.position.clone(); const dist = p.distanceTo(cam.position); p.x -= G.wind * dist * .004; const toP = p.sub(ray.ray.origin); const along = toP.dot(ray.ray.direction); if (along < 0) continue; const perp = toP.addScaledVector(ray.ray.direction, -along).length(); const rad = .8 * b.b.size + dist * .02; if (perp < rad && along < bd) { bd = along; best = b; } }
  if (best) { best.state = 'fall'; best.v.set(best.v.x * .3, 2, best.v.z * .3); G.hits++; G.combo++; G.best = Math.max(G.best, G.combo); G.kills[best.type]++; const mult = 1 + Math.floor((G.combo - 1) / 3) * .5; const pts = Math.round(best.b.pts * mult); G.score += pts; sHit();
    feathers(best.g.position, best.type === 'gold' ? '#F5D76E' : best.type === 'goose' ? '#ddd' : '#c9a77a', 14); const sp = best.g.position.clone().project(cam); popPts((sp.x + 1) / 2 * innerWidth, (1 - sp.y) / 2 * innerHeight, '+' + pts, best.type === 'gold' ? '#FFD65A' : '#fff');
    const cb = $('combo'); if (G.combo >= 2) { cb.textContent = `SERİ x${G.combo}` + (mult > 1 ? `  · ${mult}× puan` : ''); cb.style.opacity = 1; } }
  else { G.combo = 0; $('combo').style.opacity = 0; }
  if (G.ammo <= 0) { G.reloading = .9; $('reload').style.display = 'block'; setTimeout(sReload, 100); }
  updHUD();
}
let ptr = null;
cv.addEventListener('pointerdown', e => { if (state !== 'play' || ptr) return; ac(); ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0, t: performance.now() }; });
addEventListener('pointermove', e => { if (!ptr || ptr.id !== e.pointerId) return; const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y; ptr.m += Math.hypot(dx, dy); ptr.x = e.clientX; ptr.y = e.clientY; if (ptr.m > 10) { yaw = clamp(yaw - dx * .005, -1.1, 1.1); pitch = clamp(pitch + dy * .005, -.05, .85); } });
addEventListener('pointerup', e => { if (!ptr || ptr.id !== e.pointerId) return; if (ptr.m <= 10 && performance.now() - ptr.t < 400) shoot(ptr.x, ptr.y); ptr = null; });
addEventListener('pointercancel', () => ptr = null);
function endRound() {
  state = 'res'; const st = G.score >= 5000 ? 3 : G.score >= 3000 ? 2 : G.score >= 1200 ? 1 : 0; S.best[S.map] = Math.max(S.best[S.map] || 0, st); S.coins += Math.round(G.score / 10); save();
  $('rI').style.display = st ? 'block' : 'none'; $('rT').style.display = st ? 'none' : 'block'; $('stars').innerHTML = [0, 1, 2].map(i => `<span class="${i < st ? '' : 'off'}">★</span>`).join('');
  $('rS').textContent = G.score; $('rA').textContent = (G.shots ? Math.round(G.hits / G.shots * 100) : 0) + '%'; $('rC').textContent = G.best; $('rD').textContent = G.kills.duck; $('rG').textContent = G.kills.goose; $('rX').textContent = G.kills.gold; $('res').style.display = 'flex'; updHUD();
}
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; document.body.dataset.s = state;
  if (state === 'play') { G.t -= dt; if (G.t <= 0) { G.t = 0; endRound(); }
    G.spawn -= dt; const alive = birds.filter(b => b.state === 'fly').length; if (G.spawn <= 0 && alive < 5) { spawnBird(); G.spawn = clamp(1.7 - (60 - G.t) * .015, .7, 1.7) * rnd(.7, 1.3); if (Math.random() < .25 && G.t < 45) spawnBird(); }
    if (G.reloading > 0) { G.reloading -= dt; if (G.reloading <= 0) { G.ammo = 2; $('reload').style.display = 'none'; updHUD(); } }
    if (Math.ceil(G.t) !== +$('tm').textContent) updHUD(); }
  else if (state === 'menu') yaw = Math.sin(now / 4000) * .3;
  if (world) { tickBirds(dt); tickParts(dt); CLOUDS.forEach(c => { c.position.x += dt * .8; if (c.position.x > 170) c.position.x = -170; }); if (SNOW) { const p = SNOW.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * 1.5; if (y < 0) y = 30; p.setY(i, y); p.setX(i, p.getX(i) + (G ? G.wind : 1) * dt * .2); } p.needsUpdate = true; } }
  if (hintT > 0) { hintT -= dt; if (hintT <= 0) $('hint').style.opacity = 0; }
  cam.rotation.set(pitch, yaw, 0); R.clear(); R.render(scene, cam);
  if (state === 'play' || state === 'pause') { if (!ptr) aimDir.lerp(new T.Vector3(0, 0, -1), dt * 2); poseGun(dt); R.clearDepth(); R.render(vmScene, vmCam); }
}
/* ---------- menü ---------- */
function totalStars() { return Object.values(S.best).reduce((a, b) => a + b, 0); }
function drawMaps() { const ts = totalStars(); $('maps').innerHTML = Object.entries(MAPS).map(([k, m]) => { const lock = ts < m.need; return `<button class="map ${S.map === k ? 'on' : ''} ${lock ? 'lock' : ''}" data-k="${k}"><i style="background:linear-gradient(${m.sky[0]},${m.sky[1]} 60%,${m.ground} 60%)"></i><span>${lock ? '🔒 ' + m.need + '★' : m.n + ' ' + '★'.repeat(S.best[k] || 0)}</span></button>`; }).join('');
  [...$('maps').children].forEach(b => b.onclick = () => { const k = b.dataset.k; if (totalStars() < MAPS[k].need) { hint(`${MAPS[k].n} için ${MAPS[k].need} yıldız gerekli`, 2); return; } S.map = k; save(); buildWorld(k); drawMaps(); }); }
$('play').onclick = () => { ac(); startRound(); };
$('again').onclick = () => startRound();
$('toMenu').onclick = () => { $('res').style.display = 'none'; state = 'menu'; drawMaps(); $('menu').style.display = 'flex'; };
$('pauseB').onclick = () => { if (state === 'play') { state = 'pause'; $('pause').style.display = 'flex'; } };
$('resume').onclick = () => { $('pause').style.display = 'none'; state = 'play'; last = performance.now(); };
$('quit').onclick = () => { $('pause').style.display = 'none'; state = 'menu'; birds.forEach(b => world.remove(b.g)); birds = []; drawMaps(); $('menu').style.display = 'flex'; };
$('onl').onclick = () => $('online').style.display = 'flex'; $('onlOk').onclick = () => $('online').style.display = 'none';
buildWorld(S.map); drawMaps(); $('cn').textContent = S.coins; G = { wind: 1 }; requestAnimationFrame(loop); window.__ready = true;
