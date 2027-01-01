/* Soyma Ustası 3D – sahne ve soyma motoru */
'use strict';
(function (G) {
const T = G.THREE, PR = G.PRODUCE;
const TOOLS = {
 soyacak: { w: .17, waste: .05, soft: +1, tough: 0, price: 0, lvl: 0 },
 bicak: { w: .14, waste: .13, soft: 0, tough: -1, price: 250, lvl: 3 },
 ysoyacak: { w: .23, waste: .06, soft: +1, tough: 0, price: 400, lvl: 6 },
 tirtikli: { w: .17, waste: .04, soft: -1, tough: 0, price: 600, lvl: 9 },
 elektrik: { w: .25, waste: .09, soft: 0, tough: -1, price: 1200, lvl: 14, auto: 1 },
 altin: { w: .28, waste: .025, soft: -1, tough: -1, price: 3000, lvl: 22, auto: 1 }
};
const E = G.ENGINE = { TOOLS, on: {}, st: null };
let R, scene, cam, holder, mesh, deco, clock, envTex, board, plate, sparks, raycaster = new T.Raycaster(), ndc = new T.Vector2();
let CUR = null; // geçerli ürün durumu
const pieces = []; let ribbon = null; let quality = 2;
const VIEW = { base: null, yaw: 0, tilt: 0 }; // döner tabla: sadece dikey eksende döner, ters dönmez
function applyView() { if (!VIEW.base) return; const inn = holder.userData.inner; const ax = new T.Vector3(0, 1, 0).applyQuaternion(inn ? inn.quaternion : new T.Quaternion()).normalize(); // meyve kendi boy ekseninde döner, kadrajdan çıkmaz
 const qs = new T.Quaternion().setFromAxisAngle(ax, VIEW.yaw), qy = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -.4), qx = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), VIEW.tilt); holder.quaternion.copy(qx).multiply(qy).multiply(VIEW.base).multiply(qs); }
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- sahne ---------- */
function tex(c, rep) { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
function woodCanvas(w, h, c1, c2, seed) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const nz = PR.Noise(seed || 3); const img = x.createImageData(w, h); const d = img.data; const A = c1, B = c2;
 for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / w, v = j / h; const n = nz.fbm(u, v, 0, 4); const ring = Math.abs(Math.sin((v * 26 + n * 7) * Math.PI)); const t = Math.pow(ring, 3) * .55 + n * .45; const k = (j * w + i) * 4; for (let q = 0; q < 3; q++) d[k + q] = A[q] + (B[q] - A[q]) * t; d[k + 3] = 255; }
 x.putImageData(img, 0, 0); return c; }
function tileCanvas() { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#e9e1d2'; x.fillRect(0, 0, 512, 512); const nz = PR.Noise(11);
 for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const n = nz.at(i / 4, j / 4, 1); x.fillStyle = `hsl(36,${22 + n * 10}%,${88 - n * 6}%)`; x.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); const g = x.createLinearGradient(i * 128, j * 128, i * 128 + 128, j * 128 + 128); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
 return c; }
function envMap() { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#fff8ec'); g.addColorStop(.48, '#e8d6bd'); g.addColorStop(.52, '#a9825a'); g.addColorStop(1, '#5a3d22'); x.fillStyle = g; x.fillRect(0, 0, 512, 256);
 x.fillStyle = '#ffffff'; x.fillRect(60, 40, 120, 80); x.fillRect(330, 30, 70, 100); x.fillStyle = 'rgba(255,240,210,.8)'; x.fillRect(200, 20, 100, 30);
 const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.encoding = T.sRGBEncoding; const pm = new T.PMREMGenerator(R); const e = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose(); return e; }
E.init = function (cv, q) {
 quality = q || 2;
 R = new T.WebGLRenderer({ canvas: cv, antialias: quality > 1 && (devicePixelRatio || 1) < 2.5, alpha: false, powerPreference: 'high-performance' });
 R.setPixelRatio(Math.min(devicePixelRatio || 1, quality > 1 ? 2 : 1.25)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
 R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.physicallyCorrectLights = false;
 scene = new T.Scene(); scene.background = new T.Color(0xead9c2); scene.fog = new T.Fog(0xead9c2, 9, 22);
 cam = new T.PerspectiveCamera(36, 1, .05, 60); cam.position.set(0, 2.25, 4.6); cam.lookAt(0, 1.05, 0);
 envTex = envMap(); scene.environment = envTex;
 scene.add(new T.HemisphereLight(0xfff3e0, 0x6b4a2a, .55));
 const key = new T.DirectionalLight(0xfff1dc, 1.35); key.position.set(-2.5, 5, 3.2); key.castShadow = true; key.shadow.mapSize.set(quality > 1 ? 1024 : 512, quality > 1 ? 1024 : 512); const sc = key.shadow.camera; sc.left = sc.bottom = -3; sc.right = sc.top = 3; sc.near = .5; sc.far = 14; key.shadow.bias = -.0008; key.shadow.radius = 4; scene.add(key);
 const rim = new T.DirectionalLight(0xdfe9ff, .5); rim.position.set(3, 2.5, -3); scene.add(rim);
 // tezgâh, arka duvar, kesme tahtası, tabak
 const counter = new T.Mesh(new T.PlaneGeometry(30, 14), new T.MeshStandardMaterial({ map: tex(woodCanvas(512, 512, [222, 205, 180], [205, 186, 158], 5), [3, 2]), roughness: .55 })); counter.rotation.x = -Math.PI / 2; counter.receiveShadow = true; scene.add(counter);
 const wall = new T.Mesh(new T.PlaneGeometry(30, 12), new T.MeshStandardMaterial({ map: tex(tileCanvas(), [12, 5]), roughness: .35 })); wall.position.set(0, 5, -3.2); scene.add(wall);
 const bw = woodCanvas(1024, 512, [196, 140, 86], [158, 102, 56], 9);
 board = new T.Mesh(new T.BoxGeometry(3.6, .14, 2.3, 1, 1, 1), new T.MeshStandardMaterial({ map: tex(bw), roughness: .62 })); board.position.set(-.2, .07, .2); board.castShadow = board.receiveShadow = true; scene.add(board);
 const hole = new T.Mesh(new T.TorusGeometry(.13, .05, 8, 24), new T.MeshStandardMaterial({ color: 0x8a5426, roughness: .7 })); hole.rotation.x = Math.PI / 2; hole.position.set(1.35, .145, -.75); scene.add(hole);
 const pp = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pp.push(new T.Vector2(t < .55 ? t * 1.5 : .82 + (t - .55) * .55, t < .55 ? 0 : (t - .55) * .35)); }
 plate = new T.Mesh(new T.LatheGeometry(pp, 48), new T.MeshStandardMaterial({ color: 0xf8f6f1, roughness: .18, metalness: 0, side: T.DoubleSide })); plate.position.set(2.15, .02, 1.25); plate.scale.set(.85, 1, .85); plate.castShadow = plate.receiveShadow = true; scene.add(plate);
 holder = new T.Group(); holder.position.set(0, 1.15, .35); scene.add(holder);
 // kıvılcımlar (bitiş)
 const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(300 * 3), 3)); sparks = new T.Points(sg, new T.PointsMaterial({ size: .06, color: 0xffd34d, transparent: true, opacity: 0, depthWrite: false })); sparks.userData.v = new Float32Array(300 * 3); scene.add(sparks);
 clock = new T.Clock(); bindInput(cv); E.resize(); R.setAnimationLoop(loop);
};
E.resize = function () { const c = R.domElement; const w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .6 ? 44 : 36; cam.updateProjectionMatrix(); };
E.quality = q => { quality = q; };

/* ---------- ürün yükleme ---------- */
const GW = 128, GH = 64;
E.load = function (id, opt) {
 E.clear();
 const D = PR.byId[id]; const M = PR.make(D, quality);
 const TW = M.skin.c.width, TH = M.skin.c.height;
 const color = document.createElement('canvas'); color.width = TW; color.height = TH; const cx = color.getContext('2d'); cx.drawImage(M.skin.c, 0, 0);
 const bump = document.createElement('canvas'); bump.width = TW >> 1; bump.height = TH >> 1; const bx = bump.getContext('2d'); bx.drawImage(M.skin.b, 0, 0);
 const rough = document.createElement('canvas'); rough.width = 256; rough.height = 128; const rx = rough.getContext('2d'); const rv = Math.round(clamp(D.sk.rough, .05, 1) * 255); rx.fillStyle = `rgb(${rv},${rv},${rv})`; rx.fillRect(0, 0, 256, 128);
 const hint = document.createElement('canvas'); hint.width = GW; hint.height = GH; const hx = hint.getContext('2d'); hx.fillStyle = '#fff'; hx.fillRect(0, 0, GW, GH);
 const colorT = tex(color), bumpT = new T.CanvasTexture(bump); bumpT.anisotropy = 4; const _bt = bumpT, roughT = new T.CanvasTexture(rough), hintT = new T.CanvasTexture(hint);
 [bumpT, roughT, hintT].forEach(t => { t.wrapS = T.RepeatWrapping; }); colorT.wrapS = T.RepeatWrapping;
 const mat = new T.MeshStandardMaterial({ map: colorT, bumpMap: bumpT, bumpScale: .008, roughnessMap: roughT, roughness: 1, metalness: 0, emissive: 0xffc928, emissiveMap: hintT, emissiveIntensity: 0, envMapIntensity: .9 });
 mesh = new T.Mesh(M.geo, mat); mesh.castShadow = true; mesh.receiveShadow = true;
 deco = PR.extras(D, mesh);
 const inner = new T.Group(); inner.add(mesh, deco);
 const bb = new T.Box3().setFromObject(mesh); const size = bb.getSize(new T.Vector3()); const gm = Math.cbrt(size.x * size.y * size.z); const fit = Math.min(1.5 / gm, 2.45 / size.y, 1.42 / Math.max(size.x, size.z));
 const fitK = cam.aspect < .6 ? (D.ax === 'h' ? .78 : .88) : 1; // dar telefon ekranında kadraja sığsın
 holder.add(inner); holder.scale.setScalar(fit * fitK); holder.quaternion.identity(); holder.rotation.set(0, 0, D.ax === 'h' ? -.55 : 0); holder.userData.inner = inner; VIEW.base = holder.quaternion.clone(); VIEW.yaw = 0; VIEW.to = null; VIEW.tilt = .18; VIEW.yawT = null; VIEW.tiltT = null; VIEW.spinV = 0; applyView();
 // alan ağırlıkları
 const W = new Float32Array(GW * GH); const pos = M.geo.attributes.position, uv = M.geo.attributes.uv, ix = M.geo.index.array; let total = 0; const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
 for (let i = 0; i < ix.length; i += 3) { a.fromBufferAttribute(pos, ix[i]); b.fromBufferAttribute(pos, ix[i + 1]); c.fromBufferAttribute(pos, ix[i + 2]); const ar = b.clone().sub(a).cross(c.clone().sub(a)).length() / 2;
  const u = (uv.getX(ix[i]) + uv.getX(ix[i + 1]) + uv.getX(ix[i + 2])) / 3, v = (uv.getY(ix[i]) + uv.getY(ix[i + 1]) + uv.getY(ix[i + 2])) / 3; const k = Math.min(GH - 1, v * GH | 0) * GW + Math.min(GW - 1, u * GW | 0); W[k] += ar; total += ar; }
 const t = TOOLS[opt.tool] || TOOLS.soyacak; let need = (D.tough || 1); if (D.soft) need += t.soft; if ((D.tough || 1) > 1) need += t.tough; if (opt.thick) need -= 1; need = clamp(need, 1, 4);
 const sizeK = clamp(Math.sqrt(total / 1.9), 1, 3.6);
 CUR = { D, M, mesh, mat, color, cx, bump, bx, rough, rx, hint, hx, colorT, bumpT, roughT, hintT, W, total, pass: new Uint8Array(GW * GH), peeled: 0, waste: 0, need, tool: t, toolId: opt.tool, thick: !!opt.thick, sizeK,
  fit, dirty: 0, strip: 0, bestStrip: 0, strips: 0, gouge: 0, auto: !!(opt.auto || t.auto), spin: 0, done: false, hintOn: 0, t0: performance.now(), sens: opt.sens || 1,
  fleshPat: null, underPat: null, gougePat: null };
 const mk = (cv2) => { const p = cx.createPattern(cv2, 'repeat'); return p; };
 CUR.fleshPat = mk(M.flesh.c); CUR.underPat = M.under ? mk(M.under.c) : null;
 E.st = CUR; emit();
 return { D, need, sizeCm: D.sz };
};
E.clear = function () { const OLD = CUR; if (!holder) return; while (holder.children.length) { const o = holder.children[0]; holder.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { [].concat(m.material).forEach(mm => { ['map', 'bumpMap', 'roughnessMap', 'emissiveMap'].forEach(k => mm[k] && mm[k].dispose()); mm.dispose(); }); } }); }
 if (ribbon) dropRibbon(true); pieces.forEach(p => { scene.remove(p.o); p.o.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }); /* düşen kabuk parçası grup olabilir: geometry yok → eskiden burada hata verip yeni bölüm 'Hazırlanıyor'da kalıyordu */ pieces.length = 0; CUR = null; E.st = null;
 if (OLD) { /* iOS: eski ürünün tuval belleğini hemen bırak */ const z = c => { if (c && c.width) { c.width = 0; c.height = 0; } }; [OLD.color, OLD.bump, OLD.rough, OLD.hint].forEach(z); const M0 = OLD.M; if (M0) [M0.skin, M0.flesh, M0.under].forEach(o => o && (z(o.c), z(o.b))); OLD.fleshPat = OLD.underPat = null; } };
E.setTool = function (id) { if (!CUR) return; const D = CUR.D, t = TOOLS[id]; let need = (D.tough || 1); if (D.soft) need += t.soft; if ((D.tough || 1) > 1) need += t.tough; if (CUR.thick) need -= 1; CUR.need = clamp(need, 1, 4); CUR.tool = t; CUR.toolId = id; if (t.auto) CUR.auto = true; emit(); };
E.setThick = function (on) { if (!CUR) return; CUR.thick = on; E.setTool(CUR.toolId); };
E.setAuto = on => { if (CUR) CUR.auto = on; };
E.hint = on => { if (CUR) CUR.hintOn = on ? 1 : 0; };
E.pause = p => { E.paused = p; };
E.flip = () => { VIEW.yawT = null; VIEW.tiltT = null; VIEW.spinV = 0; VIEW.to = (VIEW.to != null ? VIEW.to : VIEW.yaw) + Math.PI; }; // Döndür: meyveyi yavaşça arka yüzüne çevir

/* ---------- soyma ---------- */
const tmpA = new T.Vector3(), tmpB = new T.Vector3();
function hitInfo(h) { // yerel koordinatta nokta, normal ve UV jakobiyeni
 const g = mesh.geometry, pos = g.attributes.position, uv = g.attributes.uv, f = h.face; const ia = f.a, ib = f.b, ic = f.c;
 const pa = new T.Vector3().fromBufferAttribute(pos, ia), pb = new T.Vector3().fromBufferAttribute(pos, ib), pc = new T.Vector3().fromBufferAttribute(pos, ic);
 let ua = uv.getX(ia), va = uv.getY(ia), ub = uv.getX(ib), vb = uv.getY(ib), uc = uv.getX(ic), vc = uv.getY(ic);
 const e1 = pb.clone().sub(pa), e2 = pc.clone().sub(pa); let du1 = ub - ua, dv1 = vb - va, du2 = uc - ua, dv2 = vc - va; const det = du1 * dv2 - du2 * dv1 || 1e-6;
 const dPdu = e1.clone().multiplyScalar(dv2).sub(e2.clone().multiplyScalar(dv1)).divideScalar(det), dPdv = e2.clone().multiplyScalar(du1).sub(e1.clone().multiplyScalar(du2)).divideScalar(det);
 const lp = mesh.worldToLocal(h.point.clone()); const n = f.normal.clone();
 return { lp, n, u: h.uv.x, v: h.uv.y, su: Math.max(1e-4, dPdu.length()), sv: Math.max(1e-4, dPdv.length()), dPdu, dPdv, wp: h.point.clone() }; }
let last = null, stroke = null;
function segment(A, B) {
 const C = CUR; if (!C || C.done) return; const w = C.tool.w * (C.thick ? 1.25 : 1) * C.sizeK * (.85 + .15 * C.sens);
 let ua = A.u, ub = B.u; if (ub - ua > .5) ua += 1; else if (ua - ub > .5) ua -= 1;
 const su = (A.su + B.su) / 2, sv = (A.sv + B.sv) / 2;
 // hücreleri işaretle
 const ru = (w / 2) / su, rv = (w / 2) / sv; const u0 = Math.min(ua, ub) - ru, u1 = Math.max(ua, ub) + ru, v0 = Math.max(0, Math.min(A.v, B.v) - rv), v1 = Math.min(1, Math.max(A.v, B.v) + rv);
 let newSkin = 0, onPeeled = 0, cells = 0, deepest = 0;
 const ax = ua * su, ay = A.v * sv, bxx = ub * su, by = B.v * sv, dx = bxx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-9;
 for (let gy = Math.floor(v0 * GH); gy <= Math.min(GH - 1, Math.floor(v1 * GH)); gy++) for (let gx = Math.floor(u0 * GW); gx <= Math.floor(u1 * GW); gx++) {
  const cu = (gx + .5) / GW, cvv = (gy + .5) / GH; const px = cu * su, py = cvv * sv; const t = clamp(((px - ax) * dx + (py - ay) * dy) / L2, 0, 1); const qx = ax + dx * t - px, qy = ay + dy * t - py; if (qx * qx + qy * qy > (w / 2) * (w / 2)) continue;
  const k = gy * GW + (((gx % GW) + GW) % GW); if (stroke.seen.has(k)) continue; stroke.seen.add(k); cells++;
  if (C.pass[k] < C.need) { C.pass[k]++; deepest = Math.max(deepest, C.pass[k]); if (C.pass[k] >= C.need) { C.peeled += C.W[k]; newSkin += C.W[k]; C.hx.clearRect(((gx % GW) + GW) % GW, GH - 1 - gy, 1, 1); } else newSkin += C.W[k] * .5; }
  else { onPeeled++; C.waste += C.W[k] * (C.tool.waste * 3 + (C.thick ? .25 : 0)); C.gouge++; } }
 if (newSkin > 0) C.waste += newSkin * (C.tool.waste + (C.thick ? .12 : 0));
 // dokuyu boya
 const TW = C.color.width, TH = C.color.height; const layerFlesh = deepest >= C.need || deepest === 0;
 const drawStroke = (ctx, W2, H2, style, lw, alpha, op) => { ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = op || 'source-over'; ctx.setTransform(W2 / su, 0, 0, H2 / sv, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = style; ctx.lineWidth = lw;
  for (const off of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo((ua + off) * su, (1 - A.v) * sv); ctx.lineTo((ub + off) * su, (1 - B.v) * sv); /* doku flipY: canvas satırı = 1 - v */ ctx.stroke(); } ctx.restore(); };
 if (cells && (newSkin > 0 || onPeeled)) {
  const pat = layerFlesh ? C.fleshPat : (C.underPat || C.fleshPat); pat.setTransform && pat.setTransform(new DOMMatrix([su / TW, 0, 0, sv / TH, 0, 0]));
  // yumuşak kenar: önce geniş-şeffaf, sonra dar-tam fırça → basamaklı/çizgili kenar kalmaz
  const soft = (ctx, W2, H2, st) => { drawStroke(ctx, W2, H2, st, w * 1.18, .35); drawStroke(ctx, W2, H2, st, w * 1.04, .6); drawStroke(ctx, W2, H2, st, w * .9, 1); };
  if (newSkin > 0) { soft(C.cx, TW, TH, pat); const bp = C.bx.createPattern(layerFlesh ? C.M.flesh.b : (C.M.under ? C.M.under.b : C.M.flesh.b), 'repeat'); bp.setTransform && bp.setTransform(new DOMMatrix([su / C.bump.width, 0, 0, sv / C.bump.height, 0, 0])); soft(C.bx, C.bump.width, C.bump.height, bp); drawStroke(C.bx, C.bump.width, C.bump.height, '#000', w * .8, layerFlesh ? .05 : .03); drawStroke(C.rx, 256, 128, layerFlesh ? (C.D.fl.pat === 'juicy' || C.D.fl.pat === 'jelly' ? '#2a2a2a' : '#555') : '#999', w, 1); }
  if (onPeeled > cells * .9 && newSkin === 0) { drawStroke(C.cx, TW, TH, 'rgba(120,70,30,1)', w * .6, .025, 'multiply'); }
  C.dirty = 2; }
 // kabuk şeridi
 const skinRatio = cells ? 1 - onPeeled / cells : 0;
 if (skinRatio > .25 && newSkin > 0) { ribbonAdd(B, w, A); stroke.bad = 0; E.on.peel && E.on.peel(C.D.soft ? 'soft' : C.need > 1 ? 'tough' : 'crisp', Math.min(1, Math.hypot(dx, dy) * 6)); }
 else { stroke.bad++; if (stroke.bad > 3 && ribbon) dropRibbon(); if (onPeeled > 3 && stroke.bad === 4) { E.on.oops && E.on.oops(); } }
 emit();
 if (!C.done && C.peeled / C.total >= (E.target || .85)) finish();
}
const PCT = C => Math.min(1, C.peeled / C.total / (E.target || .85));
function emit() { if (!CUR || !E.on.update) return; E.on.update({ pct: PCT(CUR), fire: CUR.waste / CUR.total, strip: CUR.strip, best: CUR.bestStrip, need: CUR.need, gouge: CUR.gouge }); }

/* ---------- kabuk şeridi ---------- */
function ribbonAdd(B, w, A) {
 if (!ribbon) { ribbon = { pts: [], len: 0, w }; const g = new T.BufferGeometry(); const mo = new T.MeshStandardMaterial({ map: tex(CUR.M.skin.c), roughness: clamp(CUR.D.sk.rough, .1, 1), side: T.FrontSide }); mo.map.wrapS = T.RepeatWrapping;
  const mi = new T.MeshStandardMaterial({ color: new T.Color(CUR.D.under || CUR.D.fl.c[0]), roughness: .5, side: T.BackSide });
  ribbon.o = new T.Group(); ribbon.a = new T.Mesh(g, mo); ribbon.b = new T.Mesh(g, mi); ribbon.a.castShadow = true; ribbon.o.add(ribbon.a, ribbon.b); ribbon.g = g; holder.userData.inner.add(ribbon.o); }
 const prev = ribbon.pts[ribbon.pts.length - 1]; const step = prev ? prev.lp.distanceTo(B.lp) : 0; if (prev && step < w * .25) return;
 const tng = prev ? B.lp.clone().sub(prev.lp).normalize() : B.lp.clone().sub(A.lp).normalize(); if (!isFinite(tng.x)) return;
 const side = new T.Vector3().crossVectors(B.n, tng).normalize();
 // yan vektörü UV'ye çevir (en küçük kareler)
 const a11 = B.dPdu.dot(B.dPdu), a12 = B.dPdu.dot(B.dPdv), a22 = B.dPdv.dot(B.dPdv), det = a11 * a22 - a12 * a12 || 1e-9; const s = side.clone().multiplyScalar(w / 2); const b1 = B.dPdu.dot(s), b2 = B.dPdv.dot(s);
 const du = (a22 * b1 - a12 * b2) / det, dv = (a11 * b2 - a12 * b1) / det;
 ribbon.pts.push({ lp: B.lp.clone(), n: B.n.clone(), side, u: B.u, v: B.v, du, dv }); ribbon.len += step; CUR.strip = ribbon.len * 10 / 1; // cm
 if (CUR.strip > CUR.bestStrip) CUR.bestStrip = CUR.strip;
 if (ribbon.pts.length > 34) { splitRibbon(18); }
 ribbon.need = 1; }
function ribbonGeo(pts, w, curl, freeze) {
 const n = pts.length; if (n < 2) return null; const P = new Float32Array(n * 2 * 3), U = new Float32Array(n * 2 * 2), I = [];
 const inn = holder.userData.inner; inn.updateMatrixWorld(); const iw = inn.getWorldPosition(new T.Vector3()); const down = inn.worldToLocal(iw.clone().add(new T.Vector3(0, -1, -.8))).normalize();
 let s = 0; for (let i = n - 1; i >= 0; i--) { const p = pts[i]; if (i < n - 1) s += p.lp.distanceTo(pts[i + 1].lp);
  const lift = curl ? Math.min(.18, .8 * s * s) * curl : 0, droop = curl ? Math.min(.55, .7 * s * s) : 0; const c = p.lp.clone().addScaledVector(p.n, .006 + lift).addScaledVector(down, droop);
  const tw = curl ? Math.sin(s * 3) * .25 * Math.min(1, s) : 0; const sd = p.side.clone().applyAxisAngle(p.n, 0).multiplyScalar(w / 2 * (1 - Math.min(.35, s * .15))); const sdTw = sd.clone().addScaledVector(p.n, tw * w);
  const L = c.clone().add(sdTw), Rr = c.clone().sub(sdTw); P.set([L.x, L.y, L.z], i * 6); P.set([Rr.x, Rr.y, Rr.z], i * 6 + 3); U.set([p.u + p.du, p.v + p.dv, p.u - p.du, p.v - p.dv], i * 4); }
 for (let i = 0; i < n - 1; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; I.push(a, b, c, b, d, c); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
 // kabuğun dış yüzü (renkli) dışarı baksın: ters dönmüşse üçgen yönünü çevir
 const nn = g.attributes.normal; let dot = 0; for (let i = 0; i < n; i++) dot += nn.getX(i * 2) * pts[i].n.x + nn.getY(i * 2) * pts[i].n.y + nn.getZ(i * 2) * pts[i].n.z;
 if (dot < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; } g.setIndex(I); g.computeVertexNormals(); }
 return g; }
function updateRibbon() { if (!ribbon || !ribbon.need) return; ribbon.need = 0; const g = ribbonGeo(ribbon.pts, ribbon.w, 1); if (!g) return; ribbon.a.geometry.dispose(); ribbon.a.geometry = g; ribbon.b.geometry = g; }
function splitRibbon(k) { const old = ribbon.pts.slice(0, k); const keep = ribbon.pts.slice(k - 1); spawnPiece(old, ribbon.w, ribbon.a.material, ribbon.b.material); ribbon.pts = keep; ribbon.need = 1; }
function dropRibbon(silent) { if (!ribbon) return; if (ribbon.pts.length > 1 && !silent) spawnPiece(ribbon.pts, ribbon.w, ribbon.a.material, ribbon.b.material); holder.userData.inner && holder.userData.inner.remove(ribbon.o); ribbon.a.geometry.dispose();
 if (!silent && CUR) { if (ribbon.len > .3) CUR.strips++; CUR.strip = 0; emit(); } ribbon = null; }
function spawnPiece(pts, w, ma, mb) { const g = ribbonGeo(pts, w, 1); if (!g) return; const inner = holder.userData.inner; const o = new T.Group(); const a = new T.Mesh(g, ma), b = new T.Mesh(g, mb); a.castShadow = true; o.add(a, b);
 inner.updateMatrixWorld(); o.applyMatrix4(inner.matrixWorld); scene.add(o); const ctr = new T.Box3().setFromObject(o).getCenter(new T.Vector3());
 // merkez etrafında dönebilmesi için pivot ayarla
 const pv = new T.Group(); pv.position.copy(ctr); scene.add(pv); pv.attach(o);
 const toPlate = Math.random() < .55; const tgt = toPlate ? new T.Vector3(plate.position.x + (Math.random() - .5) * .5, 0, plate.position.z + (Math.random() - .5) * .4) : new T.Vector3((Math.random() - .5) * 2.4 - .2, 0, .4 + Math.random() * .7);
 pieces.push({ o: pv, v: new T.Vector3((tgt.x - ctr.x) * 1.1, 1.2 + Math.random(), (tgt.z - ctr.z) * 1.1), w: new T.Vector3((Math.random() - .5) * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6), floor: toPlate ? .09 : .16, rest: 0, born: performance.now() });
 if (pieces.length > 24) { const p = pieces.shift(); scene.remove(p.o); p.o.traverse(m => m.geometry && m.geometry.dispose()); }
 E.on.drop && E.on.drop(); }

/* ---------- giriş: soyma ve döndürme ---------- */
let mode = null, pid = null, lastXY = null, vel = { x: 0, y: 0 }, pinch = null; const touches = new Map();
function pick(x, y) { const r = R.domElement.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); raycaster.setFromCamera(ndc, cam); const h = mesh ? raycaster.intersectObject(mesh, false)[0] : null; return h && h.uv ? hitInfo(h) : null; }
function rotateBy(dx, dy) { const k = .0075 * (E.sensRot || 1); if (Math.abs(dx) > Math.abs(dy) * 1.4) dy = 0; else if (Math.abs(dy) > Math.abs(dx) * 1.4) dx = 0;
 VIEW.yawT = (VIEW.yawT != null ? VIEW.yawT : VIEW.yaw) + dx * k; VIEW.tiltT = clamp((VIEW.tiltT != null ? VIEW.tiltT : VIEW.tilt) + dy * k * .45, -.3, .55); VIEW.spinV = dx * k * 60; VIEW.to = null; }
function bindInput(cv) {
 cv.addEventListener('pointerdown', e => { if (E.paused || !CUR || CUR.done) return; cv.setPointerCapture(e.pointerId); touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (touches.size >= 2) { if (mode === 'peel') endStroke(); mode = 'rot2'; const [a, b] = [...touches.values()]; pinch = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; return; }
  pid = e.pointerId; lastXY = { x: e.clientX, y: e.clientY }; vel = { x: 0, y: 0 }; const h = pick(e.clientX, e.clientY);
  if (h) { mode = 'peel'; stroke = { seen: new Set(), bad: 0 }; last = h; E.on.touch && E.on.touch(true); } else mode = 'rot'; });
 cv.addEventListener('pointermove', e => { if (!touches.has(e.pointerId)) return; touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (mode === 'rot2' && touches.size >= 2) { const [a, b] = [...touches.values()]; const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; rotateBy(c.x - pinch.x, c.y - pinch.y); pinch = c; return; }
  if (e.pointerId !== pid) return;
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  for (const ev of (evs.length ? evs : [e])) {
   if (mode === 'rot') { const dx = ev.clientX - lastXY.x, dy = ev.clientY - lastXY.y; rotateBy(dx, dy); lastXY = { x: ev.clientX, y: ev.clientY }; }
   else if (mode === 'off') { const h = pick(ev.clientX, ev.clientY); if (h) { mode = 'peel'; stroke = { seen: new Set(), bad: 0 }; last = h; E.on.touch && E.on.touch(true); } }
   else if (mode === 'peel') { const h = pick(ev.clientX, ev.clientY); if (!h) { endStroke(); mode = 'off'; break; }
    if (h.lp.distanceTo(last.lp) > .012 / (CUR.fit || 1)) { if (h.lp.distanceTo(last.lp) < .6) segment(last, h); last = h; } } } });
 const up = e => { touches.delete(e.pointerId); if (e.pointerId === pid) { if (mode === 'peel') endStroke(); mode = touches.size ? mode : null; pid = null; } if (!touches.size) mode = null; };
 cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
 cv.addEventListener('wheel', e => { e.preventDefault(); rotateBy(-e.deltaX, -e.deltaY); }, { passive: false });
}
function endStroke() { if (ribbon) dropRibbon(); stroke = null; last = null; E.on.touch && E.on.touch(false); }
// otomatik dönüşte parmak sabit dursa bile soyma devam etsin
function autoPeel() { if (mode !== 'peel' || !lastXY || !CUR || !CUR.auto) return; const h = pick(lastXY.x, lastXY.y); if (!h) return; if (last && h.lp.distanceTo(last.lp) > .012 / (CUR.fit || 1) && h.lp.distanceTo(last.lp) < .6) { segment(last, h); last = h; } }
G.addEventListener('pointermove', e => { if (e.pointerId === pid) lastXY = { x: e.clientX, y: e.clientY }; }, { passive: true });

/* ---------- bitiş ---------- */
function finish() { const C = CUR; C.done = true; if (ribbon) dropRibbon(); C.tEnd = performance.now(); C.finAnim = 0;
 // kalan küçük lekeleri temizle ki meyve tertemiz görünsün
 try { const TW = C.color.width, TH = C.color.height; C.fleshPat.setTransform && C.fleshPat.setTransform(new DOMMatrix([1, 0, 0, 1, 0, 0])); C.cx.save(); C.cx.globalAlpha = 1; C.cx.fillStyle = C.fleshPat; C.cx.fillRect(0, 0, TW, TH); C.cx.restore();
  const bp = C.bx.createPattern(C.M.flesh.b, 'repeat'); C.bx.save(); C.bx.fillStyle = bp; C.bx.fillRect(0, 0, C.bump.width, C.bump.height); C.bx.restore(); C.hx.clearRect(0, 0, C.hx.canvas.width, C.hx.canvas.height); C.dirty = 1; } catch (e) {}
 const sp = sparks.geometry.attributes.position, sv = sparks.userData.v; const c = holder.position; for (let i = 0; i < 300; i++) { sp.setXYZ(i, c.x, c.y, c.z); const a = Math.random() * 6.28, b = Math.random() * 3.14; const s = 1.5 + Math.random() * 2.5; sv[i * 3] = Math.cos(a) * Math.sin(b) * s; sv[i * 3 + 1] = Math.cos(b) * s + 1.5; sv[i * 3 + 2] = Math.sin(a) * Math.sin(b) * s; } sp.needsUpdate = true; sparks.material.opacity = 1;
 E.on.finish && E.on.finish({ pct: PCT(C), fire: C.waste / C.total, best: C.bestStrip, strips: C.strips, time: (C.tEnd - C.t0) / 1000, gouge: C.gouge }); }
E.forceFinish = () => { if (CUR && !CUR.done) finish(); };
E.result = () => CUR && { pct: PCT(CUR), fire: CUR.waste / CUR.total, best: CUR.bestStrip, strips: CUR.strips, time: (performance.now() - CUR.t0) / 1000, gouge: CUR.gouge };

/* ---------- döngü ---------- */
let upT = 0;
function loop() { const dt = Math.min(.05, clock.getDelta()), t = clock.elapsedTime;
 if (CUR) {
  if (!E.paused) { if (CUR.auto && !CUR.done && mode === 'peel') { VIEW.yaw += dt * .9; applyView(); autoPeel(); }
  }
  if (VIEW.yawT != null) { const d = VIEW.yawT - VIEW.yaw, e = VIEW.tiltT - VIEW.tilt; VIEW.yaw += d * Math.min(1, dt * 16); VIEW.tilt += e * Math.min(1, dt * 16);
   if (mode !== 'rot' && mode !== 'rot2' && Math.abs(VIEW.spinV || 0) > .05) { VIEW.yawT += VIEW.spinV * dt; VIEW.spinV *= Math.pow(.02, dt); } else if (mode !== 'rot' && mode !== 'rot2') VIEW.spinV = 0;
   if (Math.abs(d) < .0005 && Math.abs(e) < .0005 && !VIEW.spinV) { VIEW.yawT = null; VIEW.tiltT = null; } applyView(); }
  if (VIEW.to != null) { const d = VIEW.to - VIEW.yaw; if (Math.abs(d) < .01) { VIEW.yaw = VIEW.to; VIEW.to = null; } else VIEW.yaw += d * Math.min(1, dt * 7); applyView(); }
  if (CUR.dirty) { upT += dt; if (upT > (quality > 1 ? .05 : .09) || CUR.dirty === 1) { CUR.colorT.needsUpdate = true; CUR.bumpT.needsUpdate = true; CUR.roughT.needsUpdate = true; CUR.hintT.needsUpdate = true; CUR.dirty = 0; upT = 0; } }
  CUR.mat.emissiveIntensity = CUR.hintOn ? .25 + .2 * Math.sin(t * 6) : lerp(CUR.mat.emissiveIntensity, 0, .2);
  if (CUR.done) { CUR.finAnim += dt; const k = CUR.finAnim; holder.position.y = 1.15 + Math.sin(Math.min(k, 1) * Math.PI) * .35; VIEW.yaw += dt * Math.max(.4, 1.6 - k); applyView(); }
  else holder.position.y = 1.15;
 }
 updateRibbon();
 for (const p of pieces) { if (p.rest > 1) continue; p.v.y -= 9 * dt; p.o.position.addScaledVector(p.v, dt); p.o.rotation.x += p.w.x * dt; p.o.rotation.y += p.w.y * dt; p.o.rotation.z += p.w.z * dt;
  if (p.o.position.y < p.floor) { p.o.position.y = p.floor; if (p.v.y < -1.5) { p.v.y *= -.25; p.v.x *= .5; p.v.z *= .5; p.w.multiplyScalar(.3); if (!p.snd) { p.snd = 1; E.on.land && E.on.land(); } } else { p.rest++; p.v.set(0, 0, 0); p.w.set(0, 0, 0); p.o.rotation.x = lerp(p.o.rotation.x, Math.round(p.o.rotation.x / Math.PI) * Math.PI, .5); } } }
 if (sparks.material.opacity > 0) { const sp = sparks.geometry.attributes.position, sv = sparks.userData.v; for (let i = 0; i < 300; i++) { sv[i * 3 + 1] -= 6 * dt; sp.setXYZ(i, sp.getX(i) + sv[i * 3] * dt, sp.getY(i) + sv[i * 3 + 1] * dt, sp.getZ(i) + sv[i * 3 + 2] * dt); } sp.needsUpdate = true; sparks.material.opacity = Math.max(0, sparks.material.opacity - dt * .5); }
 R.render(scene, cam); }
E.snapshot = () => R.domElement.toDataURL('image/jpeg', .85);
// test yardımcıları
E._dbg = { pick, segment: (a, b) => { stroke = stroke || { seen: new Set(), bad: 0 }; segment(a, b); }, newStroke: () => { stroke = { seen: new Set(), bad: 0 }; }, end: endStroke, holder: () => holder, cam: () => cam, rotateBy };
})(window);
