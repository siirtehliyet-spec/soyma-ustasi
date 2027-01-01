/* Soyma Ustası 3D – meyve ve sebze modelleri (tamamı kodla üretilir) */
'use strict';
(function (G) {
const T = G.THREE;
/* ---------- gürültü ---------- */
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function grid(w, h, r) { const g = new Float32Array(w * h); for (let i = 0; i < g.length; i++) g[i] = r(); return g; }
// u yönünde periyodik değer gürültüsü
function vnoise(g, gw, gh, x, y) { x = ((x % gw) + gw) % gw; y = Math.max(0, Math.min(gh - 1.001, y)); const x0 = x | 0, y0 = y | 0, x1 = (x0 + 1) % gw, y1 = Math.min(gh - 1, y0 + 1); const fx = x - x0, fy = y - y0; const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
 const a = g[y0 * gw + x0], b = g[y0 * gw + x1], c = g[y1 * gw + x0], d = g[y1 * gw + x1]; return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy; }
function Noise(seed) { const r = rng(seed); const oct = [8, 16, 32, 64, 128].map(n => ({ n, g: grid(n, n, r) }));
 return { fbm(u, v, base, k) { let s = 0, a = 1, t = 0; for (let i = 0; i < (k || 4); i++) { const o = oct[Math.min(4, i + (base || 0))]; s += a * vnoise(o.g, o.n, o.n, u * o.n, v * (o.n - 1)); t += a; a *= .5; } return s / t; },
  at(u, v, lvl) { const o = oct[lvl]; return vnoise(o.g, o.n, o.n, u * o.n, v * (o.n - 1)); }, r }; }
const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- 50 meyve ve sebze ----------
 p: profil [y(0 alt→1 üst), r] · L uzunluk (dm) · R en büyük yarıçap (dm) · ax: 'h' yatay uzun ürün
 sk: kabuk {c renkler, pat desen} · fl: iç {c renkler, pat} · tough: kaç geçişte soyulur · soft: yumuşak kabuk · d: zorluk 1-5 */
const P = [
 // ---- MEYVELER ----
 { id: 'elma', k: 'f', d: 1, L: .8, R: .42, p: [[0, .0], [.04, .55], [.2, .92], [.45, 1], [.72, .95], [.9, .72], [.97, .35], [1, 0]], dent: [.08, .1], st: 'stem', leaf: 1,
   sk: { c: ['#B3121F', '#D93A2B', '#F2C14E'], pat: 'apple', rough: .35, sheen: .5 }, fl: { c: ['#F7EFC8', '#EFE0A6'], pat: 'juicy' }, sz: 8 },
 { id: 'armut', k: 'f', d: 1, L: 1.05, R: .4, p: [[0, 0], [.04, .6], [.18, .95], [.32, 1], [.48, .82], [.62, .55], [.78, .42], [.92, .3], [1, 0]], dent: [.05, .06], st: 'stem',
   sk: { c: ['#B8C23A', '#D8C94A', '#B5652D'], pat: 'pear', rough: .55 }, fl: { c: ['#F6F0D6', '#EDE3B8'], pat: 'grain' }, sz: 10 },
 { id: 'portakal', k: 'f', d: 2, L: .8, R: .42, p: [[0, 0], [.05, .6], [.25, .95], [.5, 1], [.75, .95], [.95, .6], [1, 0]], st: 'nub', soft: 0,
   sk: { c: ['#F28A0F', '#F7A12A', '#E06A0A'], pat: 'pores', rough: .6 }, fl: { c: ['#FFFFFF', '#F6EEDC'], pat: 'pith' }, tough: 2, under: '#FFF4E0', sz: 8 },
 { id: 'mandalina', k: 'f', d: 1, L: .6, R: .4, p: [[0, 0], [.08, .62], [.3, .97], [.5, 1], [.72, .95], [.92, .6], [1, 0]], st: 'nub', ridge: [10, .02],
   sk: { c: ['#F57C00', '#FF9A2E', '#E06A00'], pat: 'pores', rough: .5 }, fl: { c: ['#FFC46B', '#F7A93C'], pat: 'segments' }, sz: 6 },
 { id: 'muz', k: 'f', d: 1, L: 1.9, R: .2, ax: 'h', p: [[0, .05], [.04, .45], [.12, .85], [.3, 1], [.6, 1], [.85, .85], [.95, .55], [1, .25]], bend: .32, ridge: [5, .07], st: 'banana',
   sk: { c: ['#F4D23A', '#F7DC55', '#9CB33A'], pat: 'banana', rough: .45 }, fl: { c: ['#FBF1C9', '#F3E2A2'], pat: 'grain' }, soft: 1, sz: 19 },
 { id: 'kivi', k: 'f', d: 2, L: .75, R: .32, ax: 'h', sx: .88, p: [[0, 0], [.04, .55], [.15, .88], [.4, 1], [.65, 1], [.88, .85], [.97, .5], [1, 0]],
   sk: { c: ['#7A5432', '#8E6640', '#5F3F22'], pat: 'fuzz', rough: .95 }, fl: { c: ['#7CB342', '#A5D25A'], pat: 'kiwi' }, soft: 1, sz: 7 },
 { id: 'mango', k: 'f', d: 3, L: 1.2, R: .42, sx: .75, p: [[0, 0], [.05, .55], [.2, .9], [.45, 1], [.7, .9], [.88, .62], [.97, .3], [1, 0]], bend: .12, st: 'nub',
   sk: { c: ['#E9482A', '#F3B33D', '#7FA63A'], pat: 'mango', rough: .3, sheen: .4 }, fl: { c: ['#FFB300', '#FFCA28'], pat: 'juicy' }, soft: 1, sz: 12 },
 { id: 'ananas', k: 'f', d: 5, L: 1.6, R: .5, p: [[0, 0], [.03, .6], [.12, .88], [.35, 1], [.65, .98], [.85, .85], [.96, .55], [1, 0]], st: 'crown',
   sk: { c: ['#9A6A1F', '#C99A3A', '#5E7A2A'], pat: 'pineapple', rough: .9 }, fl: { c: ['#FFE066', '#FFD23F'], pat: 'fiber' }, tough: 3, under: '#D8B75A', sz: 25 },
 { id: 'avokado', k: 'f', d: 2, L: 1.05, R: .36, p: [[0, 0], [.05, .58], [.2, .95], [.38, 1], [.55, .88], [.72, .66], [.88, .48], [.97, .28], [1, 0]], st: 'nub',
   sk: { c: ['#2F3D1A', '#4A5A26', '#1E2810'], pat: 'pebble', rough: .85 }, fl: { c: ['#C5D86D', '#E3E79A'], pat: 'avocado' }, tough: 2, under: '#9BB54A', sz: 11 },
 { id: 'seftali', k: 'f', d: 2, L: .75, R: .4, p: [[0, 0], [.06, .6], [.25, .95], [.5, 1], [.75, .95], [.93, .62], [1, 0]], crease: .06, st: 'nub',
   sk: { c: ['#E8573C', '#F6A14B', '#F7C873'], pat: 'peach', rough: .9 }, fl: { c: ['#FFC870', '#FFB347'], pat: 'juicy' }, soft: 1, sz: 7 },
 { id: 'nektarin', k: 'f', d: 2, L: .72, R: .38, p: [[0, 0], [.06, .6], [.25, .95], [.5, 1], [.75, .95], [.93, .62], [1, 0]], crease: .05, st: 'nub',
   sk: { c: ['#C1272D', '#E8573C', '#F7C35A'], pat: 'peach', rough: .3, sheen: .5 }, fl: { c: ['#FFD36E', '#FFC24A'], pat: 'juicy' }, soft: 1, sz: 7 },
 { id: 'kayisi', k: 'f', d: 1, L: .52, R: .27, p: [[0, 0], [.06, .6], [.25, .95], [.5, 1], [.75, .95], [.93, .62], [1, 0]], crease: .06, st: 'nub',
   sk: { c: ['#F39C2A', '#F7B548', '#E0672A'], pat: 'peach', rough: .7 }, fl: { c: ['#FFA94D', '#FFB766'], pat: 'juicy' }, soft: 1, sz: 5 },
 { id: 'erik', k: 'f', d: 2, L: .55, R: .25, sx: .9, p: [[0, 0], [.06, .58], [.25, .95], [.5, 1], [.75, .95], [.93, .6], [1, 0]], crease: .04, st: 'stem',
   sk: { c: ['#4A1E5C', '#6B2D7A', '#2E1238'], pat: 'bloom', rough: .45 }, fl: { c: ['#E8C84A', '#F2D867'], pat: 'juicy' }, soft: 1, sz: 5 },
 { id: 'nar', k: 'f', d: 4, L: .85, R: .45, p: [[0, 0], [.06, .58], [.25, .95], [.5, 1], [.75, .95], [.88, .62], [.93, .3], [.97, .26], [1, .22]], ridge: [6, .03], st: 'pcrown',
   sk: { c: ['#A3192A', '#C4342D', '#E07A48'], pat: 'nar', rough: .55 }, fl: { c: ['#F6E5C8', '#E8CFA7'], pat: 'pith' }, tough: 2, under: '#F2DDBB', sz: 9 },
 { id: 'greyfurt', k: 'f', d: 3, L: .95, R: .52, p: [[0, 0], [.05, .6], [.25, .95], [.5, 1], [.75, .95], [.95, .6], [1, 0]], st: 'nub',
   sk: { c: ['#F2C14E', '#F4A259', '#E8D166'], pat: 'pores', rough: .55 }, fl: { c: ['#FFFFFF', '#F7EBDD'], pat: 'pith' }, tough: 2, under: '#FFF1E6', sz: 11 },
 { id: 'limon', k: 'f', d: 2, L: .95, R: .33, ax: 'h', p: [[0, 0], [.03, .2], [.08, .5], [.25, .92], [.5, 1], [.75, .92], [.92, .5], [.97, .2], [1, 0]],
   sk: { c: ['#F7E03C', '#F9E862', '#D9C71F'], pat: 'pores', rough: .5 }, fl: { c: ['#FFFFFF', '#FBF5D9'], pat: 'pith' }, tough: 2, under: '#FFFBEA', sz: 8 },
 { id: 'karpuz', k: 'f', d: 4, L: 2.8, R: 1.1, ax: 'h', p: [[0, 0], [.04, .42], [.13, .72], [.28, .92], [.5, 1], [.72, .92], [.87, .72], [.96, .42], [1, 0]],
   sk: { c: ['#1F5E2E', '#4C8C3A', '#173F1F'], pat: 'melonstripe', rough: .35, sheen: .3 }, fl: { c: ['#F4F1D0', '#E9F2C8'], pat: 'rind' }, tough: 2, under: '#BFD99A', sz: 35 },
 { id: 'kavun', k: 'f', d: 4, L: 1.7, R: .75, ax: 'h', p: [[0, 0], [.04, .45], [.14, .76], [.3, .94], [.5, 1], [.7, .94], [.86, .76], [.96, .45], [1, 0]],
   sk: { c: ['#D6C27A', '#E4D58F', '#9A8A4A'], pat: 'net', rough: .8 }, fl: { c: ['#F6B76B', '#F9C98A'], pat: 'juicy' }, tough: 2, under: '#C9D99A', sz: 22 },
 { id: 'papaya', k: 'f', d: 3, L: 1.8, R: .46, ax: 'h', p: [[0, 0], [.04, .42], [.14, .78], [.35, 1], [.6, .95], [.8, .78], [.93, .5], [1, 0]], ridge: [5, .03],
   sk: { c: ['#7FAF3A', '#F2A93B', '#E8832A'], pat: 'papaya', rough: .35, sheen: .3 }, fl: { c: ['#FF8A50', '#FFA36C'], pat: 'juicy' }, soft: 1, sz: 20 },
 { id: 'hindistan', k: 'f', d: 5, L: .9, R: .48, sx: .95, p: [[0, 0], [.05, .6], [.2, .9], [.45, 1], [.7, .95], [.88, .72], [.97, .4], [1, 0]], ridge: [3, .05],
   sk: { c: ['#5C3A1E', '#7A5130', '#3E2410'], pat: 'coir', rough: 1 }, fl: { c: ['#F8F5EE', '#EFE9DC'], pat: 'coconut' }, tough: 3, under: '#3B2414', sz: 12 },
 { id: 'ejder', k: 'f', d: 3, L: 1.1, R: .42, p: [[0, 0], [.06, .5], [.2, .88], [.45, 1], [.7, .92], [.88, .62], [.97, .3], [1, 0]], st: 'scales',
   sk: { c: ['#E0216F', '#F04D8C', '#B0124F'], pat: 'dragon', rough: .4, sheen: .3 }, fl: { c: ['#FAFAFA', '#F0F0F0'], pat: 'dragonflesh' }, soft: 1, sz: 11 },
 { id: 'lici', k: 'f', d: 3, L: .42, R: .2, p: [[0, 0], [.08, .6], [.3, .97], [.55, 1], [.8, .9], [.95, .55], [1, 0]], bumps: .05, st: 'stem',
   sk: { c: ['#C2263A', '#D8484F', '#8E1A2A'], pat: 'lychee', rough: .8 }, fl: { c: ['#F7F4EA', '#EDE8D6'], pat: 'jelly' }, soft: 1, sz: 4 },
 { id: 'trabzon', k: 'f', d: 2, L: .62, R: .4, p: [[0, 0], [.05, .62], [.2, .95], [.45, 1], [.72, .96], [.88, .82], [.96, .6], [1, 0]], ridge: [4, .025], st: 'calyx4',
   sk: { c: ['#F2700F', '#F58A22', '#D9550A'], pat: 'smooth', rough: .25, sheen: .6 }, fl: { c: ['#F7932A', '#FFAA44'], pat: 'jelly' }, soft: 1, sz: 7 },
 { id: 'guava', k: 'f', d: 2, L: .75, R: .34, p: [[0, 0], [.05, .55], [.2, .9], [.45, 1], [.7, .95], [.88, .72], [.97, .4], [1, 0]], bumps: .02, st: 'nub',
   sk: { c: ['#A6C94A', '#C3D86B', '#8CAF35'], pat: 'pores', rough: .6 }, fl: { c: ['#F28BA0', '#F7A8B8'], pat: 'seeds' }, sz: 7 },
 { id: 'ayva', k: 'f', d: 3, L: .95, R: .45, p: [[0, 0], [.05, .6], [.2, .92], [.42, 1], [.62, .9], [.78, .66], [.9, .45], [.97, .22], [1, 0]], bumps: .05, st: 'stem',
   sk: { c: ['#E3C33A', '#EED65A', '#C9A82A'], pat: 'fuzz2', rough: .8 }, fl: { c: ['#FBF3D2', '#F3E5B0'], pat: 'grain' }, tough: 2, under: '#F3E6A8', sz: 10 },
 // ---- SEBZELER ----
 { id: 'patates', k: 'v', d: 2, L: .95, R: .38, ax: 'h', sx: .78, p: [[0, 0], [.04, .55], [.15, .88], [.4, 1], [.65, .97], [.88, .82], [.97, .45], [1, 0]], bumps: .09,
   sk: { c: ['#B98B57', '#C99D69', '#8E6538'], pat: 'potato', rough: .95 }, fl: { c: ['#F4E6B8', '#EADB9F'], pat: 'starch' }, sz: 9 },
 { id: 'havuc', k: 'v', d: 1, L: 1.8, R: .2, ax: 'h', p: [[0, 0], [.03, .2], [.1, .32], [.3, .5], [.55, .7], [.8, .88], [.94, 1], [.99, .85], [1, 0]], bend: .05, st: 'greens',
   sk: { c: ['#E8681A', '#F0801F', '#C9520E'], pat: 'carrot', rough: .7 }, fl: { c: ['#F7932A', '#FFA641'], pat: 'carrotcore' }, sz: 18 },
 { id: 'salatalik', k: 'v', d: 1, L: 1.9, R: .2, ax: 'h', p: [[0, 0], [.02, .55], [.07, .88], [.2, 1], [.8, 1], [.93, .88], [.98, .55], [1, 0]], bend: .06, bumps: .02,
   sk: { c: ['#2E5A1C', '#4D7A2A', '#1E3F12'], pat: 'cucumber', rough: .5, sheen: .3 }, fl: { c: ['#D9EDB0', '#C8E39A'], pat: 'cucumberflesh' }, sz: 20 },
 { id: 'patlican', k: 'v', d: 2, L: 1.9, R: .38, ax: 'h', p: [[0, 0], [.03, .55], [.12, .9], [.3, 1], [.55, .92], [.78, .66], [.92, .48], [1, .35]], bend: .12, st: 'calyxE',
   sk: { c: ['#3A0F3F', '#55195A', '#24082A'], pat: 'smooth', rough: .15, sheen: .8 }, fl: { c: ['#F3EBD0', '#E7DDB6'], pat: 'eggplant' }, sz: 20 },
 { id: 'kabak', k: 'v', d: 1, L: 1.9, R: .22, ax: 'h', p: [[0, .4], [.03, .8], [.1, .95], [.3, 1], [.7, 1], [.9, .9], [.97, .65], [1, .45]], ridge: [8, .02], st: 'zstem',
   sk: { c: ['#2F5E1F', '#5B8A3A', '#B9CC7A'], pat: 'zucchini', rough: .4, sheen: .3 }, fl: { c: ['#EEF3CF', '#E3EBB8'], pat: 'cucumberflesh' }, sz: 20 },
 { id: 'turp', k: 'v', d: 2, L: .5, R: .24, p: [[0, 0], [.05, .3], [.18, .75], [.45, 1], [.75, .92], [.92, .6], [1, .15]], st: 'greens', tail: 1,
   sk: { c: ['#D81B4A', '#E8436A', '#B51238'], pat: 'smooth', rough: .3, sheen: .5 }, fl: { c: ['#FFFFFF', '#F7F2F4'], pat: 'radish' }, sz: 4 },
 { id: 'pancar', k: 'v', d: 3, L: 1.2, R: .42, p: [[0, 0], [.05, .2], [.2, .52], [.45, .85], [.7, 1], [.88, .95], [1, .55]], st: 'greens', tail: 1, bumps: .03,
   sk: { c: ['#C9B48A', '#D8C59C', '#A89068'], pat: 'root', rough: .85 }, fl: { c: ['#FAF6EA', '#F0EAD6'], pat: 'rings' }, tough: 2, under: '#E9DDC0', sz: 15 },
 { id: 'salgam', k: 'v', d: 2, L: .8, R: .42, p: [[0, 0], [.05, .2], [.2, .62], [.45, .97], [.7, 1], [.9, .78], [1, .3]], st: 'greens', tail: 1,
   sk: { c: ['#F2EEF0', '#E8D9E4', '#8E2C7A'], pat: 'turnip', rough: .4 }, fl: { c: ['#FCFBF5', '#F2F0E2'], pat: 'radish' }, sz: 8 },
 { id: 'sogan', k: 'v', d: 2, L: .75, R: .4, p: [[0, 0], [.05, .5], [.2, .9], [.45, 1], [.7, .9], [.88, .55], [.96, .22], [1, .1]], st: 'onion', ridge: [14, .012],
   sk: { c: ['#B5652D', '#CC8545', '#8A4A1F'], pat: 'papery', rough: .6, sheen: .4 }, fl: { c: ['#F4E9F0', '#E9D9E6'], pat: 'onion' }, soft: 1, sz: 8 },
 { id: 'sarimsak', k: 'v', d: 3, L: .55, R: .3, p: [[0, 0], [.06, .55], [.22, .92], [.45, 1], [.7, .86], [.88, .45], [.96, .16], [1, .1]], ridge: [8, .06], st: 'onion',
   sk: { c: ['#F2EBE2', '#E6DCCF', '#C9A0B4'], pat: 'papery', rough: .5, sheen: .5 }, fl: { c: ['#F6EFD8', '#EFE5C4'], pat: 'cloves' }, soft: 1, sz: 5 },
 { id: 'zencefil', k: 'v', d: 4, L: 1.2, R: .22, ax: 'h', sx: .8, p: [[0, .5], [.06, .9], [.2, .85], [.35, 1], [.5, .75], [.65, .95], [.82, .8], [.95, .7], [1, .4]], bumps: .22, bend: .15,
   sk: { c: ['#B58A55', '#C9A06A', '#8C6436'], pat: 'ginger', rough: .9 }, fl: { c: ['#F2D76B', '#EACB55'], pat: 'fiber' }, sz: 12 },
 { id: 'tatlipatates', k: 'v', d: 3, L: 1.5, R: .32, ax: 'h', p: [[0, .1], [.05, .42], [.2, .82], [.45, 1], [.7, .9], [.88, .6], [.97, .28], [1, .1]], bumps: .06, bend: .1,
   sk: { c: ['#8E3B2E', '#A54C3A', '#6B2A20'], pat: 'root', rough: .8 }, fl: { c: ['#FF8F3F', '#FFA35C'], pat: 'starch' }, sz: 15 },
 { id: 'yerelmasi', k: 'v', d: 4, L: .8, R: .26, ax: 'h', p: [[0, .2], [.08, .7], [.22, 1], [.35, .8], [.5, .95], [.65, .72], [.8, .85], [.95, .5], [1, .2]], bumps: .2,
   sk: { c: ['#B7865A', '#C99A6C', '#8E5C3A'], pat: 'ginger', rough: .85 }, fl: { c: ['#FBF6E8', '#F2EAD3'], pat: 'starch' }, sz: 8 },
 { id: 'kereviz', k: 'v', d: 5, L: .95, R: .5, p: [[0, 0], [.05, .45], [.18, .82], [.4, 1], [.65, .98], [.85, .82], [.96, .45], [1, .2]], bumps: .14, st: 'greens', roots: 1,
   sk: { c: ['#B9AC86', '#CCC09A', '#8A7C55'], pat: 'celeriac', rough: 1 }, fl: { c: ['#F8F6EA', '#EEEBD6'], pat: 'starch' }, tough: 3, under: '#D9D2B2', sz: 12 },
 { id: 'alabas', k: 'v', d: 3, L: .7, R: .4, p: [[0, 0], [.06, .52], [.22, .9], [.45, 1], [.7, .95], [.88, .66], [.97, .3], [1, .1]], st: 'kohl',
   sk: { c: ['#9CC35A', '#B6D57A', '#7FA83A'], pat: 'smooth', rough: .4, sheen: .4 }, fl: { c: ['#F2F6DE', '#E7EFC8'], pat: 'starch' }, tough: 2, under: '#D7E6A8', sz: 8 },
 { id: 'daikon', k: 'v', d: 2, L: 2.2, R: .24, ax: 'h', p: [[0, 0], [.03, .3], [.12, .62], [.35, .9], [.7, 1], [.92, 1], [.99, .9], [1, 0]], bend: .04, st: 'greens',
   sk: { c: ['#F7F5EC', '#EDEADB', '#D8E3B8'], pat: 'daikon', rough: .4 }, fl: { c: ['#FFFFFF', '#F7F7F2'], pat: 'radish' }, sz: 25 },
 { id: 'biber', k: 'v', d: 3, L: .95, R: .42, p: [[0, .55], [.06, .85], [.25, 1], [.55, .98], [.8, .95], [.93, .82], [1, .3]], ridge: [4, .1], st: 'pepper',
   sk: { c: ['#D01E1E', '#E83A2A', '#A51010'], pat: 'smooth', rough: .12, sheen: .9 }, fl: { c: ['#F05A3A', '#F37452'], pat: 'juicy' }, soft: 1, sz: 10 },
 { id: 'domates', k: 'v', d: 3, L: .62, R: .42, p: [[0, 0], [.06, .55], [.2, .88], [.4, 1], [.62, .98], [.82, .82], [.95, .5], [1, .15]], ridge: [6, .03], st: 'calyx',
   sk: { c: ['#D9261C', '#EA4630', '#B3170F'], pat: 'smooth', rough: .15, sheen: .8 }, fl: { c: ['#E8432E', '#F15A40'], pat: 'jelly' }, soft: 1, sz: 7 },
 { id: 'kirmizipancar', k: 'v', d: 3, L: .75, R: .38, p: [[0, 0], [.05, .3], [.2, .78], [.45, 1], [.72, .95], [.9, .66], [1, .3]], st: 'greensR', tail: 1, bumps: .03,
   sk: { c: ['#5A1528', '#6E1D33', '#3E0C1A'], pat: 'root', rough: .7 }, fl: { c: ['#9E1046', '#B5185A'], pat: 'rings' }, sz: 7 },
 { id: 'balkabagi', k: 'v', d: 5, L: 1.7, R: .5, p: [[0, 0], [.04, .7], [.15, .95], [.3, 1], [.48, .8], [.62, .58], [.8, .5], [.95, .45], [1, .2]], st: 'pstem',
   sk: { c: ['#E9C68A', '#F0D49C', '#D8AE6A'], pat: 'smooth', rough: .5 }, fl: { c: ['#FF9A1F', '#FFAE3D'], pat: 'starch' }, tough: 3, under: '#F7C46B', sz: 20 },
 { id: 'bamya', k: 'v', d: 3, L: .9, R: .13, ax: 'h', p: [[0, 0], [.04, .3], [.15, .75], [.35, 1], [.7, 1], [.9, .82], [1, .5]], ridge: [5, .14], bend: .08, st: 'okra',
   sk: { c: ['#4E8C2E', '#6BA63E', '#3A6E20'], pat: 'fuzz', rough: .85 }, fl: { c: ['#C9E39A', '#DDF0B5'], pat: 'seeds2' }, soft: 1, sz: 9 },
 { id: 'kuskonmaz', k: 'v', d: 2, L: 2.0, R: .1, ax: 'h', p: [[0, .95], [.1, 1], [.6, .9], [.85, .85], [.93, .95], [.97, .75], [1, 0]], bumps: .03, st: 'tip',
   sk: { c: ['#5E8C2E', '#7BA840', '#9BB86A'], pat: 'asparagus', rough: .5, sheen: .3 }, fl: { c: ['#D6EAA6', '#E5F2C0'], pat: 'fiber' }, sz: 20 },
 { id: 'misir', k: 'v', d: 3, L: 1.9, R: .26, ax: 'h', p: [[0, .55], [.05, .9], [.2, 1], [.6, .95], [.85, .78], [.96, .48], [1, 0]], st: 'cob',
   sk: { c: ['#7FA352', '#A2BE6E', '#C9D79A'], pat: 'husk', rough: .7 }, fl: { c: ['#F6C93B', '#FFD94F'], pat: 'kernels' }, tough: 2, under: '#E8E2B8', sz: 20 },
 { id: 'tazezencefil', k: 'v', d: 3, L: 1.1, R: .2, ax: 'h', sx: .85, p: [[0, .55], [.06, .9], [.25, .82], [.42, 1], [.6, .75], [.78, .92], [.95, .68], [1, .35]], bumps: .16, bend: .12, st: 'pinktips',
   sk: { c: ['#F2E3B8', '#F7EECB', '#E07A9A'], pat: 'youngginger', rough: .45, sheen: .3 }, fl: { c: ['#FAEFC4', '#F2E4A8'], pat: 'fiber' }, soft: 1, sz: 11 },
 { id: 'rezene', k: 'v', d: 4, L: .9, R: .42, p: [[0, .35], [.08, .8], [.25, 1], [.5, .95], [.7, .7], [.85, .45], [1, .25]], ridge: [5, .07], st: 'fennel',
   sk: { c: ['#EAF0D2', '#DDE8B8', '#B8CC86'], pat: 'fennel', rough: .45, sheen: .3 }, fl: { c: ['#F9FBEF', '#EFF4DA'], pat: 'onion' }, sz: 10 }
];

/* ---------- geometri ---------- */
function catmull(pts, n) { const out = []; for (let i = 0; i < n; i++) { const t = i / (n - 1) * (pts.length - 1); const k = Math.min(pts.length - 2, Math.floor(t)), f = t - k;
  const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(pts.length - 1, k + 2)];
  const c = j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * f + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * f * f + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * f * f * f);
  out.push([clamp(c(0), 0, 1), Math.max(0, c(1))]); } out[0][1] = Math.max(out[0][1] * .2, pts[0][1]); return out; }
function build(D, q) {
 const SEG = q > 1 ? 112 : 80, RING = q > 1 ? 112 : 84; const prof = catmull(D.p, RING); const nz = Noise(hashStr(D.id));
 const pos = [], uv = [], idx = [];
 for (let j = 0; j < RING; j++) { const [y0, r0] = prof[j]; const v = j / (RING - 1);
  for (let i = 0; i <= SEG; i++) { const u = i / SEG, th = u * Math.PI * 2; let r = r0 * D.R;
   if (D.ridge) r *= 1 + D.ridge[1] * Math.cos(th * D.ridge[0]) * Math.sin(Math.PI * Math.min(1, v * 1.15));
   if (D.bumps) r *= 1 + D.bumps * (nz.fbm(u, v * clamp(D.L / D.R / 3, .4, 3), 0, 3) - .5) * 2;
   if (D.crease) r *= 1 - D.crease * Math.exp(-Math.pow((((th + Math.PI / 2) % (2 * Math.PI)) - Math.PI) * 6, 2)) * Math.sin(Math.PI * v);
   let y = (y0 - .5) * D.L;
   if (D.dent) { const e = 1 - Math.min(1, r0 / .5); if (v < .12) y += D.dent[0] * D.L * e * .5; if (v > .88) y -= D.dent[1] * D.L * e * .5; }
   let x = Math.cos(th) * r * (D.sx || 1), z = Math.sin(th) * r;
   if (D.bend) x += D.bend * D.L * Math.pow((y0 - .5) * 2, 2) * .5 - D.bend * D.L * .25;
   pos.push(x, y, z); uv.push(u, v); } }
 for (let j = 0; j < RING - 1; j++) for (let i = 0; i < SEG; i++) { const a = j * (SEG + 1) + i, b = a + 1, c = a + SEG + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
 // dikiş ve kutup normallerini düzelt
 const N = g.attributes.normal; for (let j = 0; j < RING; j++) { const a = j * (SEG + 1), b = a + SEG; const nx = (N.getX(a) + N.getX(b)) / 2, ny = (N.getY(a) + N.getY(b)) / 2, nzz = (N.getZ(a) + N.getZ(b)) / 2; N.setXYZ(a, nx, ny, nzz); N.setXYZ(b, nx, ny, nzz); }
 for (const j of [0, RING - 1]) { let sx = 0, sy = 0, sz = 0; for (let i = 0; i <= SEG; i++) { const k = j * (SEG + 1) + i; sx += N.getX(k); sy += N.getY(k); sz += N.getZ(k); } const l = Math.hypot(sx, sy, sz) || 1; for (let i = 0; i <= SEG; i++) N.setXYZ(j * (SEG + 1) + i, sx / l, sy / l, sz / l); }
 g.computeBoundingSphere(); g.computeBoundingBox();
 g.userData = { SEG, RING, prof };
 return g; }
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

/* ---------- dokular ---------- */
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
// desenler: isotropik koordinat için 'asp' = çevre/uzunluk
function paint(D, which, W, H) {
 const S = which === 'skin' ? D.sk : which === 'under' ? { c: [D.under, D.under, D.under], pat: 'under' } : D.fl;
 const c = canvas(W, H), x = c.getContext('2d'), img = x.createImageData(W, H), d = img.data;
 const bc = canvas(W >> 1, H >> 1), bx = bc.getContext('2d'), bimg = bx.createImageData(W >> 1, H >> 1), bd = bimg.data;
 const nz = Noise(hashStr(D.id + which)); const C = S.c.map(hex); const asp = Math.max(.3, Math.min(4, 2 * Math.PI * D.R * .8 / D.L)); const pat = S.pat;
 const AV = Math.max(4, Math.round(8 / Math.sqrt(asp))), AU = Math.max(4, Math.round(8 * Math.sqrt(asp)));
 for (let py = 0; py < H; py++) { const v = py / (H - 1); for (let px = 0; px < W; px++) { const u = px / W; const k = (py * W + px) * 4;
  const n1 = nz.fbm(u, v, 0, 4), n2 = nz.fbm(u * 1, v, 2, 3), hi = nz.at((u * AU) % 1, (v * AV) % 1, 2) * .6 + nz.at(u, v, 4) * .4;
  let col = mix(C[0], C[1], clamp(n1 * 1.6 - .3, 0, 1)), b = .5 + (n2 - .5) * .3;
  switch (pat) {
   case 'apple': { const streak = Math.pow(Math.abs(Math.sin(u * Math.PI * 2 * 26 + n1 * 5 + v * 3)), 4) * .12 * (1 - v); col = mix(col, C[2], clamp(Math.pow(1 - v, 3) * 1.4 + (n1 - .55) * 1.5 - streak, 0, .85)); col = mix(col, [255, 240, 200], hi > .93 ? .5 : 0); b += hi > .93 ? .1 : 0; break; }
   case 'pear': col = mix(col, C[2], clamp((n1 - .62) * 3, 0, .6)); if (hi > .88) { col = mix(col, [120, 80, 40], .55); b -= .12; } break;
   case 'pores': { const p = nz.at(u * AU % 1, v * AV % 1, 4); col = mix(col, C[2], clamp((n2 - .5) * 1.2, 0, .5)); if (p > .7) { col = mix(col, C[2], .35); b -= (p - .7) * 1.2; } break; }
   case 'banana': { const e = Math.min(v, 1 - v); col = mix(col, C[2], clamp(.25 - e * 2.5, 0, .6)); if (hi > .965) { col = [90, 60, 25]; b -= .2; } if (v < .03 || v > .975) col = mix(col, [70, 50, 25], .7); break; }
   case 'fuzz': case 'fuzz2': { const f = nz.at(u * 3 % 1, v * 3 % 1, 4); col = mix(col, pat === 'fuzz2' ? [230, 210, 150] : C[1], f * .45); b += (f - .5) * .35; break; }
   case 'mango': col = mix(mix(C[2], C[1], clamp(v * 1.6 - .2 + (n1 - .5), 0, 1)), C[0], clamp((v - .55) * 2.2 + (n1 - .5) * 1.2, 0, 1)); if (hi > .95) col = mix(col, [250, 240, 200], .4); break;
   case 'pineapple': { const a = (u * AU * 1.4 + v * AV * 1.2), bb = (u * AU * 1.4 - v * AV * 1.2); const fa = a - Math.floor(a), fb = bb - Math.floor(bb); const cell = Math.min(fa, 1 - fa, fb, 1 - fb);
    col = mix(C[2], C[1], clamp(cell * 6, 0, 1)); col = mix(col, C[0], clamp(.6 - cell * 4, 0, 1)); const ctr = clamp(1 - cell * 8, 0, 1); col = mix(col, [60, 40, 15], ctr > .9 ? 0 : 0); if (cell > .38) col = mix(col, [70, 45, 20], .55); b = .3 + cell * 1.4; break; }
   case 'pebble': { const p = nz.at(u * AU * 2 % 1, v * AV * 2 % 1, 4); col = mix(col, C[2], clamp((p - .45) * 2, 0, 1)); b = .3 + p * .6; break; }
   case 'peach': { const lo = nz.fbm(u, v, 0, 2); col = mix(mix(C[2], C[1], clamp(lo * 1.4 - .1, 0, 1)), C[0], clamp((lo - .42) * 2.4 + Math.sin(u * Math.PI * 2) * .35, 0, .92)); } if (hi > .9) col = mix(col, [250, 200, 120], .3); break;
   case 'bloom': col = mix(mix(C[0], C[1], clamp(nz.fbm(u, v, 0, 2) * 1.3 - .3, 0, 1)), [160, 140, 180], clamp((n2 - .5) * .6, 0, .22)); break;
   case 'nar': col = mix(col, C[2], clamp((n1 - .5) * 1.6 + (v - .5) * .6, 0, .6)); if (hi > .94) col = mix(col, [240, 200, 150], .35); break;
   case 'melonstripe': { const s = Math.sin(u * Math.PI * 2 * 9 + Math.sin(v * 22 + n1 * 6) * .9 + (n1 - .5) * 5); col = s > .15 ? mix(C[2], C[0], n2) : mix(C[1], [120, 170, 80], n2 * .5); b += s > .15 ? .05 : -.02; break; }
   case 'net': { const a = nz.at(u * AU * 1.6 % 1, v * AV * 1.6 % 1, 4), w = Math.abs(a - .5) < .045 ? 1 : 0; col = mix(mix(C[2], [130, 150, 90], .4), C[1], w * .9 + (n1 - .5) * .3); b = .35 + w * .5; break; }
   case 'papaya': col = mix(C[0], C[1], clamp((n1 - .45) * 2.2 + Math.sin(u * Math.PI * 10) * .2 + v * .4, 0, 1)); col = mix(col, C[2], clamp((n2 - .6) * 2, 0, .5)); break;
   case 'coir': { const f = Math.abs(Math.sin((u * 140 + Math.sin(v * 30) * .4 + n1 * 10))); col = mix(C[2], C[1], f * .7 + n2 * .3); b = .3 + f * .5; break; }
   case 'dragon': { const sc = nz.at(u * AU * .8 % 1, v * AV * .8 % 1, 3); col = mix(C[0], C[1], n1); if (sc > .72) col = mix(col, [120, 170, 60], clamp((sc - .72) * 5, 0, .85)); break; }
   case 'lychee': { const cx = (u * AU * 2.2) % 1 - .5, cy = (v * AV * 2.2) % 1 - .5; const r = Math.hypot(cx, cy); col = mix(C[0], C[2], clamp(r * 1.5, 0, 1) * .6 + (n1 - .5) * .3); b = .9 - r * 1.2; break; }
   case 'smooth': col = mix(col, [255, 255, 255], hi > .97 ? .12 : 0); break;
   case 'potato': { col = mix(col, C[2], clamp((n1 - .55) * 2, 0, .5)); const e = nz.at(u * AU % 1, v * AV % 1, 2); if (e > .82) { col = mix(col, [95, 65, 35], .7); b -= .3; } if (hi > .85) col = mix(col, [150, 110, 70], .3); break; }
   case 'carrot': { const ring = Math.abs(Math.sin(v * 75 + n1 * 4)); if (ring > .96) { col = mix(col, C[2], .6); b -= .25; } break; }
   case 'cucumber': { const s = Math.sin(u * Math.PI * 2 * 7 + n1 * 3); col = mix(col, C[1], clamp(s * .4 + .1, 0, .4)); if (hi > .96) { col = mix(col, [200, 220, 150], .6); b += .3; } break; }
   case 'zucchini': { const s = Math.sin(u * Math.PI * 2 * 8 + n1 * 2); col = mix(C[0], C[1], clamp(s * .5 + .5 + (n2 - .5), 0, 1) * .6); if (hi > .94) col = mix(col, C[2], .5); break; }
   case 'root': col = mix(col, C[2], clamp((n1 - .5) * 2.2, 0, .7)); if (Math.abs(Math.sin(v * 60 + n1 * 6)) > .97) { col = mix(col, C[2], .6); b -= .2; } break;
   case 'turnip': col = mix(C[0], C[2], clamp((v - .62) * 3 + (n1 - .5) * .8, 0, 1)); break;
   case 'papery': { const s = Math.abs(Math.sin(u * Math.PI * 2 * 18 + n1 * 3)); col = mix(col, C[1], s * .35); col = mix(col, C[2], clamp((n2 - .55) * 1.5, 0, .4)); b += s * .1; break; }
   case 'ginger': case 'youngginger': { const ring = Math.abs(Math.sin(v * 40 + n1 * 5)); if (ring > .94) { col = mix(col, C[2], pat === 'ginger' ? .6 : .2); b -= .2; } if (pat === 'youngginger') col = mix(col, C[2], clamp((n2 - .62) * 2.5, 0, .7)); else col = mix(col, C[2], clamp((n1 - .6) * 2, 0, .4)); break; }
   case 'celeriac': col = mix(col, C[2], clamp((n1 - .45) * 2.4 + (hi - .5), 0, .8)); b = .2 + n1 * .7; break;
   case 'daikon': col = mix(col, C[2], clamp((v - .82) * 4 + (n1 - .5) * .4, 0, .8)); break;
   case 'asparagus': { col = mix(col, C[2], clamp((1 - v) * .6, 0, .6)); const tri = Math.abs(Math.sin(v * 18 + u * 9)); if (tri > .985) col = mix(col, [140, 90, 140], .5); break; }
   case 'husk': { const f = Math.abs(Math.sin(u * 160 + n1 * 6)); col = mix(C[0], C[2], f * .4 + n2 * .4); b = .4 + f * .3; break; }
   case 'fennel': { const s = Math.abs(Math.sin(u * Math.PI * 2 * 5)); col = mix(col, C[2], clamp(v * 1.2 - .3, 0, .6) * .7 + s * .1); break; }
   // ---- iç dokular ----
   case 'juicy': col = mix(col, [255, 255, 255], hi > .9 ? .25 : 0); b = .5; break;
   case 'grain': if (hi > .85) col = mix(col, [230, 215, 170], .35); b = .5; break;
   case 'pith': col = mix(col, [255, 240, 210], n2 * .3); b = .45 + n1 * .1; break;
   case 'segments': { const s = Math.abs(Math.sin(u * Math.PI * 10)); col = mix(col, [255, 240, 200], s > .97 ? .7 : 0); b = .5; break; }
   case 'kiwi': { const ry = Math.abs(Math.sin(u * Math.PI * 2 * 22)); col = mix(col, C[1], clamp(.8 - Math.abs(v - .5) * 1.6, 0, 1) * .6); if (ry > .9 && hi > .55 && Math.abs(v - .5) < .38) col = [30, 25, 15]; break; }
   case 'fiber': { const f = Math.abs(Math.sin(v * 120 + n1 * 8)); col = mix(col, C[1], f * .35); b = .45 + f * .1; break; }
   case 'avocado': col = mix(C[1], C[0], clamp(n1 * .8, 0, 1)); break;
   case 'rind': col = mix([200, 230, 160], [245, 240, 210], n1); break;
   case 'coconut': col = mix(col, [255, 255, 255], n2 * .4); break;
   case 'dragonflesh': if (hi > .82) col = [20, 20, 20]; break;
   case 'jelly': col = mix(col, [255, 255, 255], (n2 - .4) * .4); break;
   case 'seeds': case 'seeds2': if (hi > .9) col = pat === 'seeds' ? [250, 220, 200] : [240, 245, 220]; break;
   case 'starch': col = mix(col, [255, 255, 240], hi * .15); break;
   case 'carrotcore': col = mix(C[1], C[0], clamp(1 - Math.abs(Math.sin(u * Math.PI * 2 * 3)) * .4, 0, 1)); break;
   case 'cucumberflesh': col = mix(C[0], [235, 245, 210], n1 * .4); break;
   case 'eggplant': if (hi > .92) col = [150, 120, 60]; break;
   case 'radish': col = mix(col, [255, 255, 255], n1 * .2); break;
   case 'rings': { const r = Math.abs(Math.sin(v * 50 + n1 * 3)); col = mix(C[0], C[1], r); break; }
   case 'onion': { const s = Math.abs(Math.sin(u * Math.PI * 2 * 20)); col = mix(col, [255, 255, 255], s * .25); break; }
   case 'cloves': col = mix(col, [230, 210, 160], Math.abs(Math.sin(u * Math.PI * 6)) > .96 ? .6 : 0); break;
   case 'kernels': { const kx = (u * 40) % 1, ky = (v * 34) % 1; const e = Math.min(kx, 1 - kx, ky, 1 - ky); col = mix([200, 150, 30], col, clamp(e * 8, 0, 1)); b = .3 + e * 1.4; break; }
   case 'under': col = mix(col, [255, 255, 255], (n1 - .5) * .2); col = mix(col, [0, 0, 0], (n2 - .5) * .15); b = .5 + (n1 - .5) * .2; break;
  }
  const sh = (n2 - .5) * 14; d[k] = clamp(col[0] + sh, 0, 255); d[k + 1] = clamp(col[1] + sh, 0, 255); d[k + 2] = clamp(col[2] + sh, 0, 255); d[k + 3] = 255;
  if (!(px & 1) && !(py & 1)) { const bk = ((py >> 1) * (W >> 1) + (px >> 1)) * 4; const bv = clamp(b, 0, 1) * 255; bd[bk] = bd[bk + 1] = bd[bk + 2] = bv; bd[bk + 3] = 255; } } }
 x.putImageData(img, 0, 0); bx.putImageData(bimg, 0, 0); return { c, b: bc };
}

/* ---------- süsler: sap, yaprak, taç ---------- */
function stdMat(col, rough, extra) { return new T.MeshStandardMaterial(Object.assign({ color: col, roughness: rough ?? .7, metalness: 0 }, extra || {})); }
function leafShape(len, wid) { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(wid, len * .4, 0, len); s.quadraticCurveTo(-wid, len * .4, 0, 0); return new T.ShapeGeometry(s, 8); }
function extras(D, mesh) {
 const grp = new T.Group(); const top = (D.p[D.p.length - 1][0] - .5) * D.L, bot = -D.L / 2; const topR = D.p[D.p.length - 1][1] * D.R;
 const brown = stdMat(0x5b3a1e, .8), green = stdMat(0x3f7a2a, .6, { side: T.DoubleSide }), dgreen = stdMat(0x2f5e1f, .65, { side: T.DoubleSide });
 const add = (g, m, f) => { const o = new T.Mesh(g, m); f(o); o.castShadow = true; grp.add(o); return o; };
 switch (D.st) {
  case 'stem': add(new T.CylinderGeometry(.012, .018, .14, 8), brown, o => { o.position.y = top - D.L * .05 + .07; o.rotation.z = .25; });
   if (D.leaf) add(leafShape(.14, .055), green, o => { o.position.set(.03, top + .06, 0); o.rotation.set(-.9, .4, -1.1); }); break;
  case 'nub': add(new T.SphereGeometry(.03, 10, 8), stdMat(0x6b7a2a, .7), o => { o.position.y = top; o.scale.y = .5; }); break;
  case 'banana': add(new T.CylinderGeometry(.03, .045, .16, 6), stdMat(0x6f6a2a, .7), o => { o.position.y = top + .07; }); add(new T.SphereGeometry(.025, 6, 6), stdMat(0x2a2015, .9), o => { o.position.y = bot; }); break;
  case 'crown': for (let i = 0; i < 26; i++) add(leafShape(.35 + (i % 5) * .06, .05), dgreen, o => { const a = i * 2.4; o.position.y = top - .02; o.rotation.set(-(.2 + (i % 4) * .18), a, 0); o.rotateX(0); }); break;
  case 'pcrown': for (let i = 0; i < 6; i++) add(new T.ConeGeometry(.03, .08, 4), stdMat(0x8e1a24, .7), o => { const a = i / 6 * Math.PI * 2; o.position.set(Math.cos(a) * topR * .8, top + .03, Math.sin(a) * topR * .8); o.rotation.set(Math.sin(a) * .6, 0, -Math.cos(a) * .6); }); break;
  case 'calyx': case 'calyx4': case 'calyxE': { const n = D.st === 'calyx4' ? 4 : D.st === 'calyxE' ? 6 : 5; const L = D.st === 'calyxE' ? .2 : .12;
   for (let i = 0; i < n; i++) add(leafShape(L, .05), D.st === 'calyx4' ? stdMat(0x5a5a25, .8, { side: T.DoubleSide }) : green, o => { const a = i / n * Math.PI * 2; o.position.y = top - .01; o.rotation.set(-Math.PI / 2 + .35, a, 0, 'YXZ'); });
   add(new T.CylinderGeometry(.015, .025, D.st === 'calyxE' ? .14 : .08, 8), green, o => { o.position.y = top + .04; }); break; }
  case 'greens': case 'greensR': for (let i = 0; i < 9; i++) add(new T.CylinderGeometry(.008, .012, .35 + (i % 3) * .08, 5), D.st === 'greensR' ? stdMat(0x9a2045, .6) : green, o => { const a = i * 2.3; o.position.set(Math.cos(a) * .02, top + .17, Math.sin(a) * .02); o.rotation.set(Math.sin(a) * .35, 0, Math.cos(a) * .35); });
   if (D.tail) add(new T.ConeGeometry(.012, .2, 6), stdMat(0xbfae8a, .8), o => { o.position.y = bot - .09; o.rotation.x = Math.PI; }); break;
  case 'onion': add(new T.ConeGeometry(.03, .12, 8), stdMat(0xa07a4a, .8), o => { o.position.y = top + .05; }); for (let i = 0; i < 10; i++) add(new T.CylinderGeometry(.002, .002, .05, 3), stdMat(0xcbb89a, .9), o => { o.position.set((i % 5 - 2) * .012, bot - .02, (i % 2 - .5) * .02); }); break;
  case 'zstem': add(new T.CylinderGeometry(.035, .05, .08, 8), stdMat(0x7a8a45, .7), o => { o.position.y = top + .03; }); break;
  case 'pstem': add(new T.CylinderGeometry(.03, .045, .1, 8), stdMat(0x8a7045, .8), o => { o.position.y = top + .04; }); break;
  case 'pepper': add(new T.CylinderGeometry(.025, .035, .16, 8), green, o => { o.position.y = top + .05; o.rotation.z = .3; }); break;
  case 'okra': add(new T.CylinderGeometry(.03, .05, .08, 6), green, o => { o.position.y = top + .03; }); break;
  case 'tip': add(new T.ConeGeometry(.08, .12, 9), stdMat(0x5a7a2e, .6), o => { o.position.y = top + .02; }); break;
  case 'cob': add(new T.CylinderGeometry(.05, .07, .18, 8), stdMat(0x8a9a5a, .8), o => { o.position.y = bot - .07; }); for (let i = 0; i < 12; i++) add(new T.CylinderGeometry(.002, .002, .2, 3), stdMat(0xb58a4a, .9), o => { o.position.set((i % 4 - 1.5) * .01, top + .08, (i % 3 - 1) * .01); o.rotation.z = (i - 6) * .05; }); break;
  case 'pinktips': for (let i = 0; i < 3; i++) add(new T.SphereGeometry(.035, 8, 6), stdMat(0xe07a9a, .5), o => { o.position.set(0, top - i * .25 + .03, .1 * (i % 2 ? 1 : -1)); o.scale.set(1, .6, 1); }); break;
  case 'kohl': for (let i = 0; i < 4; i++) add(new T.CylinderGeometry(.01, .014, .3, 5), green, o => { const a = i * 1.6; o.position.set(Math.cos(a) * D.R * .55, (i - 1.5) * .06, Math.sin(a) * D.R * .55); o.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1); }); break;
  case 'fennel': for (let i = 0; i < 5; i++) add(new T.CylinderGeometry(.02, .03, .35, 6), stdMat(0xb8cc86, .5), o => { const a = i * 1.3; o.position.set(Math.cos(a) * .05, top + .16, Math.sin(a) * .05); o.rotation.set(Math.sin(a) * .2, 0, Math.cos(a) * .2); }); break;
  case 'scales': break;
 }
 if (D.roots) for (let i = 0; i < 14; i++) add(new T.CylinderGeometry(.004, .008, .16, 4), stdMat(0x8a7c55, .9), o => { const a = i * 2.2; o.position.set(Math.cos(a) * D.R * .4, bot + .03, Math.sin(a) * D.R * .4); o.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); });
 if (D.pat === 'dragon' || D.id === 'ejder') { const pos = mesh.geometry.attributes.position, nrm = mesh.geometry.attributes.normal; const { SEG } = mesh.geometry.userData; const r = rng(7);
  for (let j = 10; j < mesh.geometry.userData.RING - 6; j += 9) for (let i = (j / 9 | 0) % 2 * 7; i < SEG; i += 14) { const k = j * (SEG + 1) + i; add(leafShape(.14, .05), stdMat(0xe0216f, .5, { side: T.DoubleSide }), o => { o.position.set(pos.getX(k), pos.getY(k), pos.getZ(k)); const n = new T.Vector3(nrm.getX(k), nrm.getY(k), nrm.getZ(k)); o.lookAt(o.position.clone().add(n)); o.rotateX(-Math.PI / 2 + .55); o.userData.scale = 1; o.userData.peelable = true; o.userData.uv = [i / SEG, j / (mesh.geometry.userData.RING - 1)]; o.material.color.lerp(new T.Color(0x7ab03a), r() * .3 + (j / 100)); }); } }
 return grp; }

function make(D, q) {
 const geo = build(D, q || 2); const TW = q > 1 ? 1024 : 512, TH = TW / 2;
 const skin = paint(D, 'skin', TW, TH), flesh = paint(D, 'flesh', TW, TH), under = D.tough > 1 ? paint(D, 'under', TW, TH) : null;
 return { D, geo, skin, flesh, under };
}
G.PRODUCE = { list: P, byId: Object.fromEntries(P.map(p => [p.id, p])), make, extras, stdMat, leafShape, Noise, rng, hashStr };
})(window);
