// visreal.js üretir: visuals.js'deki çizim SVG'lerini gerçekçi görsellerle (www/img) değiştirir.
const fs = require('fs'); global.window = global;
const W = '/home/claude/soyma-ustasi/ehliyet/www/';
eval(fs.readFileSync(W + 'content.js', 'utf8')); eval(fs.readFileSync(W + 'visuals.js', 'utf8'));
const done = JSON.parse(fs.readFileSync('/home/claude/eq2/assets_done.json', 'utf8'));
const SM = JSON.parse(fs.readFileSync('/home/claude/eq2/signmap.json', 'utf8'));
const O = {};
const img = (h, w, H, extra) => `<image href="${h}" width="${w}" height="${H}" preserveAspectRatio="xMidYMid slice"/>` + (extra || '');
const sh = '<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="1.5" dy="1.5" stdDeviation="1.2" flood-opacity=".45"/></filter></defs>';
const mark = (x, y, t, lx, ly) => (lx !== undefined ? `<path d="M${x} ${y}L${lx} ${ly}" stroke="#fff" stroke-width="2.5"/><path d="M${x} ${y}L${lx} ${ly}" stroke="#222" stroke-width="1.2"/>` : '') +
  `<circle cx="${lx ?? x}" cy="${ly ?? y}" r="11" fill="#fff" stroke="#222" stroke-width="2"/><text x="${lx ?? x}" y="${(ly ?? y) + 4.5}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="13" fill="#222">${t}</text>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#ffd400" stroke="#222" stroke-width="1.2"/>`;
// levhalar
const SG = {}; // sign key -> svg
for (const [idx, key] of Object.entries(SM.m)) {
  if (done[key] !== 's') continue;
  const svg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${img('img/s/' + key + '.webp', 100, 100)}</svg>`;
  O[idx] = svg; O[key] = svg; SG[idx] = svg;
}
// lambalar
for (const k of SM.lamps) if (done[k] === 'd') O[k] = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><clipPath id="cl${k}"><rect width="120" height="120" rx="20"/></clipPath><g clip-path="url(#cl${k})">${img('img/d/' + k + '.webp', 120, 120)}</g></svg>`;
// fotoğraflar
const photo = (k, extra) => `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">${img('img/f/' + k + '.webp', 320, 180)}${extra || ''}</svg>`;
for (const k of ['f_koma', 'f_sok', 'f_yarioturur', 'f_kalpmasaji', 'f_heimlich', 'f_rautek', 'f_burun', 'f_turnike', 'f_sabitleme', 'f_atel', 'f_kanama_bas', 'p_yan', 'p_yukari'])
  if (done[k]) O[k] = photo(k);
// ABCD: koldaki yara (yara x≈155,y≈93 / 320x180)
if (done.f_kol) O.f_turnike_abcd = photo('f_kol', dot(250, 93) + mark(250, 93, 'A', 250, 140) + dot(120, 92) + mark(120, 92, 'B', 120, 140) +
  dot(156, 92) + mark(156, 92, 'C', 156, 45) + dot(208, 95) + mark(208, 95, 'D', 208, 45) +
  '<text x="10" y="20" font-family="Arial" font-size="12" font-weight="700" fill="#333">omuz</text><text x="300" y="20" text-anchor="end" font-family="Arial" font-size="12" font-weight="700" fill="#333">el</text>');
// göğüs (manken 4:3 -> 320x240): göğüs ortası x≈158,y≈145
if (done.f_gogus) O.f_kalp_abcd = `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">${img('img/f/f_gogus.webp', 320, 240)}` +
  dot(158, 102) + mark(158, 102, 'A', 230, 95) + dot(158, 146) + mark(158, 146, 'B', 240, 146) + dot(158, 205) + mark(158, 205, 'C', 240, 205) + dot(127, 172) + mark(127, 172, 'D', 70, 180) + '</svg>';
// karın (3:4 görsel, 320x240 pencere): göbek x≈160,y≈135 ; göğüs kemiği ucu y≈92
if (done.f_karin) O.f_heimlich_abcd = `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#dcdad6"/><image href="img/f/f_karin.webp" x="40" y="-40" width="240" height="320"/>` +
  dot(160, 64) + mark(160, 64, 'A', 250, 60) + dot(160, 124) + mark(160, 124, 'B', 250, 124) + dot(160, 188) + mark(160, 188, 'C', 250, 188) + dot(114, 122) + mark(114, 122, 'D', 60, 128) + '</svg>';
// şerit çizgileri: arka plan ve araçları gerçek görsellerle değiştir
const CAR = { '#2db34a': 'c_yesil', '#D7263D': 'c_kirmizi', '#2f7dff': 'c_mavi', '#f2a900': 'c_turuncu', '#8e44ad': 'c_mor' };
for (const k of Object.keys(EV).filter(k => /^l_/.test(k))) {
  let s = EV[k];
  s = s.replace('<rect width="320" height="200" fill="#7fb069"/><rect x="0" y="40" width="320" height="120" fill="#55585c"/>', sh + '<image href="img/b/yol.webp" width="320" height="200"/>');
  s = s.replace('<rect width="320" height="200" fill="#55585c"/>', '<image href="img/b/asfalt.webp" width="320" height="200"/>');
  s = s.replace('<rect width="320" height="200" fill="#7fb069"/><rect x="134" y="0" width="52" height="200" fill="#55585c"/><rect x="0" y="74" width="320" height="52" fill="#55585c"/>', sh + '<image href="img/b/kavsak.webp" width="320" height="200"/>');
  s = s.replace('<path d="M0 44H320M0 156H320" stroke="#fff" stroke-width="3"/>', '');
  s = s.replace('<path d="M160 126V200" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>', '');
  s = s.replace(/<g transform="translate\(([\d.]+),([\d.]+)\) scale\(0\.34\)"><path d="M31 4h38[^]*?<\/g>/, (m, x, y) => `<image href="img/s/sg12.webp" x="${x}" y="${y}" width="34" height="34"/>`);
  s = s.replace(/<g transform="translate\(([\d.]+),([\d.]+)\)( rotate\((\d+)\))?"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="(#\w+)"\/><rect x="-7" y="-11" width="14" height="7" rx="2" fill="#cde"\/><\/g>/g,
    (m, x, y, r, a, c) => `<g transform="translate(${x},${y})${r || ''}"><image href="img/c/${CAR[c] || 'c_mavi'}.webp" x="-9" y="-18.5" width="18" height="37" filter="url(#sh)"/></g>`);
  if (!/^<svg[^>]*><defs>/.test(s) && s.includes('filter="url(#sh)"') && !s.includes('<defs><filter id="sh"')) s = s.replace(/^(<svg[^>]*>)/, '$1' + sh);
  O[k] = s;
}
const out = '/* Gerçekçi görseller (Gemini/Canva) – gen_overrides.js ile üretildi */\n(function(){var O=' + JSON.stringify(O) +
  ';var EV=window.EV=window.EV||{};for(var k in O)EV[k]=O[k];var S=(window.EC&&window.EC.signs)||[];S.forEach(function(s,i){if(O["sg"+i])s.svg=O["sg"+i];});})();\n';
fs.writeFileSync(W + 'visreal.js', out);
fs.writeFileSync('/home/claude/eq2/ev_real.json', JSON.stringify(O));
console.log('override', Object.keys(O).length, 'levha', Object.keys(SG).length);
