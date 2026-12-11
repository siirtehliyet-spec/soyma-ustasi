/* Soyma Ustası – arayüz, modlar, ilerleme, ses */
'use strict';
(function (G) {
const $ = id => document.getElementById(id), I = G.I18N, t = (...a) => I.t(...a), E = G.ENGINE, PR = G.PRODUCE;
const CAP = (G.Capacitor && G.Capacitor.Plugins) || {};
const WORLDS = [
 ['w1', ['elma', 'armut', 'havuc', 'salatalik', 'kabak', 'patates', 'turp', 'kayisi', 'mandalina', 'muz']],
 ['w2', ['seftali', 'nektarin', 'erik', 'domates', 'biber', 'patlican', 'ayva', 'limon', 'portakal', 'guava']],
 ['w3', ['salgam', 'kirmizipancar', 'pancar', 'tatlipatates', 'daikon', 'sogan', 'sarimsak', 'zencefil', 'yerelmasi', 'tazezencefil']],
 ['w4', ['kivi', 'mango', 'avokado', 'papaya', 'lici', 'trabzon', 'ejder', 'greyfurt', 'nar', 'ananas']],
 ['w5', ['alabas', 'bamya', 'kuskonmaz', 'misir', 'rezene', 'kereviz', 'kavun', 'balkabagi', 'karpuz', 'hindistan']]];
const LEVELS = WORLDS.flatMap(w => w[1]);
const TROPIC = ['kivi', 'mango', 'avokado', 'papaya', 'lici', 'trabzon', 'ejder', 'ananas', 'hindistan', 'guava'];
const TOOL_IDS = Object.keys(E.TOOLS);
/* ---------- kayıt ---------- */
const S = Object.assign({ coins: 0, lvl: 0, stars: {}, tool: 'soyacak', owned: ['soyacak'], thick: false, auto: false, peeledN: 0, peeledSet: [], best: {}, recs: [], bestStrip: 0, snd: true, asmr: true, hap: true, sens: 1, rot: 1, gfx: 2, remind: true, gift: { last: '', streak: 0 }, mis: null, misDone: 0, badges: {}, tut: 0, sinceAd: 0, tropic: [], timeWins: 0 }, (() => { try { return JSON.parse(localStorage.getItem('soyma3') || '{}'); } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem('soyma3', JSON.stringify(S)); } catch (e) {} };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const dayNum = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
const fmt = n => Math.round(n).toLocaleString(I.lang);
/* ---------- ses ---------- */
let AC = null; const BUF = {}; let peelSrc = null, peelGain = null, peelType = '', peelLevel = 0, amb = null;
const SND = ['peel', 'peelsoft', 'tough', 'cut', 'drop', 'win', 'coin', 'tap', 'amb', 'oops'];
function ac() { if (!AC) { try { AC = new (G.AudioContext || G.webkitAudioContext)(); } catch (e) { return null; } SND.forEach(load); } if (AC.state === 'suspended') AC.resume(); return AC; }
function load(n) { fetch('snd/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => AC.decodeAudioData(b)).then(b => { BUF[n] = b; if (n === 'amb') ambient(); }).catch(() => {}); }
function play(n, vol, rate) { if (!S.snd) return; const a = ac(); if (!a || !BUF[n]) return; const s = a.createBufferSource(); s.buffer = BUF[n]; s.playbackRate.value = rate || 1; const g = a.createGain(); g.gain.value = vol ?? .7; s.connect(g).connect(a.destination); s.start(); return s; }
function ambient() { if (amb) { try { amb.s.stop(); } catch (e) {} amb = null; } if (!S.asmr || !S.snd || !BUF.amb) return; const a = ac(); const s = a.createBufferSource(); s.buffer = BUF.amb; s.loop = true; const g = a.createGain(); g.gain.value = .22; s.connect(g).connect(a.destination); s.start(); amb = { s, g }; }
function peelSound(type, k) { if (!S.snd) return; const a = ac(); if (!a) return; const n = type === 'soft' ? 'peelsoft' : type === 'tough' ? 'tough' : 'peel'; if (!BUF[n]) return;
 if (peelType !== n || !peelSrc) { if (peelSrc) try { peelSrc.stop(); } catch (e) {} peelSrc = a.createBufferSource(); peelSrc.buffer = BUF[n]; peelSrc.loop = true; peelGain = a.createGain(); peelGain.gain.value = 0; peelSrc.connect(peelGain).connect(a.destination); peelSrc.start(0, Math.random() * Math.max(.1, BUF[n].duration - .5)); peelType = n; }
 peelLevel = Math.min(1, peelLevel + .35 + k * .5); peelSrc.playbackRate.value = .9 + k * .25; }
setInterval(() => { if (!peelGain || !AC) return; peelLevel *= .78; peelGain.gain.setTargetAtTime(peelLevel * .85, AC.currentTime, .03); if (peelLevel < .01 && peelSrc) { try { peelSrc.stop(AC.currentTime + .1); } catch (e) {} peelSrc = null; peelGain = null; } }, 50);
let lastHap = 0; function hap(k) { if (!S.hap) return; const now = performance.now(); if (k === 'peel' && now - lastHap < 85) return; lastHap = now; const H = CAP.Haptics;
 try { if (H) { if (k === 'win') H.notification({ type: 'SUCCESS' }); else if (k === 'oops') H.notification({ type: 'WARNING' }); else H.impact({ style: k === 'peel' ? 'LIGHT' : 'MEDIUM' }); } else navigator.vibrate && navigator.vibrate(k === 'peel' ? 4 : 18); } catch (e) {} }
document.addEventListener('pointerdown', () => ac(), { once: true });
/* ---------- reklam ---------- */
const ADS = (G.Capacitor && G.Capacitor.getPlatform && G.Capacitor.getPlatform() === 'android') ? { inter: 'ca-app-pub-9944945984155251/1852872093', reward: 'ca-app-pub-9944945984155251/9539790423' } : { inter: 'ca-app-pub-9944945984155251/7807258584', reward: 'ca-app-pub-9944945984155251/3014544012' }; const AM = CAP.AdMob; const AD = { ready: {}, busy: {} };
const online = () => navigator.onLine !== false;
function prep(k) { if (!AM || AD.ready[k] || AD.busy[k] || !online()) return; AD.busy[k] = 1; (k === 'reward' ? AM.prepareRewardVideoAd({ adId: ADS.reward }) : AM.prepareInterstitial({ adId: ADS.inter })).then(() => AD.ready[k] = true).catch(() => {}).finally(() => AD.busy[k] = 0); }
function adInit() { if (!AM) return; Promise.resolve(AM.trackingAuthorizationStatus ? AM.trackingAuthorizationStatus() : { status: 'authorized' }).then(r => r && r.status === 'notDetermined' && AM.requestTrackingAuthorization ? AM.requestTrackingAuthorization() : 0).catch(() => {}).then(() => AM.initialize ? AM.initialize({ maxAdContentRating: 'General' }) : 0).catch(() => {}).finally(() => { prep('inter'); prep('reward'); }); }
const rewardOK = () => online() && (!AM || AD.ready.reward);
function showAd(k, done) { if (!AM) { done(k !== 'reward' || confirm('▶ Test')); return; } if (!online() || !AD.ready[k]) { prep(k); done(k !== 'reward'); return; } AD.ready[k] = false; (k === 'reward' ? AM.showRewardVideoAd() : AM.showInterstitial()).then(() => done(true)).catch(() => done(k !== 'reward')).finally(() => setTimeout(() => prep(k), 600)); }
/* ---------- yardımcı UI ---------- */
function toast(m, ms) { const e = $('toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), ms || 1800); }
function show(id) { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); }
function i18nDom() { document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); document.documentElement.lang = I.lang; }
const star = on => `<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="${on ? '#f2b416' : '#e2d6c2'}" stroke="${on ? '#c98a00' : '#cbbca5'}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
function coinsUI() { $('hCoins').textContent = fmt(S.coins); }
// 2D simge: profil siluetinden
function icon(id, size) { const D = PR.byId[id]; const c = document.createElement('canvas'); const s = size || 96; c.width = c.height = s; const x = c.getContext('2d'); const p = D.p, hor = D.ax === 'h'; const L = hor ? s * .86 : s * .78, Rr = L * D.R / D.L;
 const k = Math.min(1, (s * .42) / Rr); const RR = Rr * k, LL = L * Math.min(1, k * 1.1); x.save(); x.translate(s / 2, s / 2); if (hor) x.rotate(-Math.PI / 2 + .45);
 const pts = []; for (let i = 0; i <= 40; i++) { const tt = i / 40 * (p.length - 1), j = Math.min(p.length - 2, tt | 0), f = tt - j; pts.push([(p[j][1] * (1 - f) + p[j + 1][1] * f) * RR * (D.sx || 1), (.5 - (p[j][0] * (1 - f) + p[j + 1][0] * f)) * LL]); }
 x.beginPath(); pts.forEach(([r, y], i) => i ? x.lineTo(r, y) : x.moveTo(r, y)); for (let i = pts.length - 1; i >= 0; i--) x.lineTo(-pts[i][0], pts[i][1]); x.closePath();
 const g = x.createRadialGradient(-RR * .35, -LL * .2, RR * .1, 0, 0, Math.max(RR, LL / 2) * 1.1); g.addColorStop(0, D.sk.c[1]); g.addColorStop(.6, D.sk.c[0]); g.addColorStop(1, D.sk.c[2]); x.fillStyle = g; x.fill(); x.lineWidth = s * .025; x.strokeStyle = 'rgba(0,0,0,.18)'; x.stroke();
 x.globalAlpha = .55; x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-RR * .38, -LL * .18, RR * .16, LL * .1, -.4, 0, 7); x.fill(); x.globalAlpha = 1;
 if (D.st && !['nub', 'scales', 'banana'].includes(D.st)) { x.strokeStyle = /green|crown|calyx|pepper|tip|okra|fennel|kohl/.test(D.st) ? '#3f7a2a' : '#5b3a1e'; x.lineWidth = s * .05; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -LL / 2 + 2); x.lineTo(s * .05, -LL / 2 - s * .12); x.stroke(); }
 x.restore(); return c; }
const TOOL_SVG = {
 soyacak: '<svg viewBox="0 0 48 48"><rect x="20" y="22" width="8" height="22" rx="4" fill="#e2412f"/><path d="M14 6h20v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="none" stroke="#9aa3ad" stroke-width="3"/><path d="M18 12h12" stroke="#5b6670" stroke-width="2.5"/></svg>',
 bicak: '<svg viewBox="0 0 48 48"><path d="M8 34L36 6c3 3 3 9 0 13L18 37z" fill="#cfd6dd" stroke="#8a949e" stroke-width="1.5"/><rect x="5" y="33" width="14" height="7" rx="3" transform="rotate(-45 12 36)" fill="#6b3f1f"/></svg>',
 ysoyacak: '<svg viewBox="0 0 48 48"><rect x="21" y="24" width="7" height="21" rx="3.5" fill="#2f9e5a"/><path d="M8 6h32M8 6l13 18M40 6L27 24" fill="none" stroke="#8a949e" stroke-width="3" stroke-linecap="round"/><path d="M11 10h26" stroke="#5b6670" stroke-width="2.5"/></svg>',
 tirtikli: '<svg viewBox="0 0 48 48"><rect x="20" y="22" width="8" height="22" rx="4" fill="#f2b416"/><path d="M14 6h20v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="none" stroke="#9aa3ad" stroke-width="3"/><path d="M17 13l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" fill="none" stroke="#5b6670" stroke-width="1.8"/></svg>',
 elektrik: '<svg viewBox="0 0 48 48"><rect x="15" y="20" width="18" height="24" rx="6" fill="#2a6fdb"/><path d="M12 5h24v12a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" fill="#cfd6dd" stroke="#8a949e" stroke-width="1.5"/><path d="M26 25l-5 8h5l-3 7 7-10h-5l3-5z" fill="#ffd34d"/></svg>',
 altin: '<svg viewBox="0 0 48 48"><path d="M8 34L36 6c3 3 3 9 0 13L18 37z" fill="#ffd257" stroke="#c98a00" stroke-width="1.5"/><rect x="5" y="33" width="14" height="7" rx="3" transform="rotate(-45 12 36)" fill="#2b1d12"/><circle cx="30" cy="14" r="2" fill="#fff"/></svg>' };
/* ---------- oyun durumu ---------- */
const MODE = { career: { ic: '🗺️', k: '#e2412f' }, free: { ic: '🌿', k: '#2f9e5a' }, time: { ic: '⏱️', k: '#2a6fdb' }, perfect: { ic: '💎', k: '#8e44ad' }, master: { ic: '👨‍🍳', k: '#c98a00' }, daily: { ic: '📅', k: '#e67e22' }, rival: { ic: '⚔️', k: '#16a085' } };
let GM = null; // { mode, id, lvIdx, par, t0, limit, fireMax, score, count, timer }
const unlocked = () => LEVELS.slice(0, Math.min(LEVELS.length, S.lvl + 1));
function modesUI() { $('modes').innerHTML = ['free', 'time', 'perfect', 'master', 'daily', 'rival'].map(m => `<button class="md glass" data-mode="${m}"><span class="ic" style="background:${MODE[m].k}">${MODE[m].ic}</span><span><b>${t('m_' + m)}</b><small>${t('m_' + m + 'D')}</small></span></button>`).join('');
 $('playSub').textContent = S.lvl < LEVELS.length ? t('lvl', S.lvl + 1) + ' · ' + I.name(LEVELS[S.lvl]) : t('m_career'); coinsUI(); $('giftDot').hidden = S.gift.last === today(); misEnsure(); $('misDot').hidden = !S.mis.list.some(m => m.prog >= m.n && !m.c); }
function showcase() { const ids = unlocked(); const id = ids[(Math.random() * ids.length) | 0]; E.load(id, { tool: S.tool, auto: true, sens: S.sens }); E.setAuto(true); E.pause(false); $('pname').style.opacity = 0; }
function home() { GM = null; clearInterval(timerI); show('home'); modesUI(); showcase(); E.paused = true; }
function start(mode, id, lvIdx) {
 $('loading').classList.add('on'); closeSheet();
 setTimeout(() => { try { startNow(mode, id, lvIdx); } catch (e) { /* bir kez temizleyip yeniden dene, olmazsa ana ekrana dön */
  try { E.clear(); startNow(mode, id, lvIdx); } catch (e2) { $('loading').classList.remove('on'); toast('⚠ ' + (e2 && e2.message || e2), 4000); home(); } } }, 60); }
function startNow(mode, id, lvIdx) {
  GM = { mode, id, lvIdx, score: GM && GM.mode === 'rival' && mode === 'rival' ? GM.score : 0, count: GM && GM.mode === 'rival' && mode === 'rival' ? GM.count : 0, rivalEnd: GM && GM.rivalEnd };
  E.pause(false); const info = E.load(id, { tool: S.tool, thick: S.thick, auto: false, sens: S.sens }); E.setAuto(!!E.TOOLS[S.tool].auto); E.sensRot = S.rot;
  const st = E.st; GM.par = Math.round(10 + 6.5 * st.need * st.total / (st.sizeK * st.sizeK)); E.target = mode === 'rival' ? .8 : .85;
  GM.fireMax = mode === 'perfect' ? .08 : 1; GM.limit = mode === 'time' || mode === 'master' ? Math.round(GM.par * 1.35) : 0; GM.t0 = performance.now(); GM.extra = 0;
  if (mode === 'rival' && !GM.rivalEnd) GM.rivalEnd = performance.now() + 90000;
  $('loading').classList.remove('on'); show('hud'); hudSetup(info);
  const D = PR.byId[id]; $('pname').innerHTML = `${I.name(id)}<small>${'★'.repeat(D.d)}${'☆'.repeat(5 - D.d)} · ${t('size', D.sz)}</small>`; $('pname').style.opacity = 1; setTimeout(() => $('pname').style.opacity = 0, 2600);
  clearInterval(timerI); timerI = setInterval(tick, 200);
 }
let timerI = 0;
function hudSetup() { const st = E.st; $('cTime').hidden = !(GM.limit || GM.mode === 'rival'); $('cScore').hidden = GM.mode !== 'rival'; $('cTough').hidden = st.need < 2; $('cTough').textContent = '🛡 ' + t('tough', st.need);
 $('help').textContent = S.tut < 2 ? t(S.tut ? 'help2' : 'help') : GM.mode === 'perfect' ? t('fireMax', 8) : ''; $('help').style.display = $('help').textContent ? '' : 'none';
 $('thinBtn').classList.toggle('on', !S.thick); $('thickBtn').classList.toggle('on', S.thick); $('autoBtn').classList.remove('on');
 $('tools').innerHTML = TOOL_IDS.map(k => `<button class="tl glass ${S.tool === k ? 'on' : ''} ${S.owned.includes(k) ? '' : 'lock'}" data-tool="${k}">${TOOL_SVG[k]}${t('t_' + k)}</button>`).join(''); upd(E.result() || { pct: 0, fire: 0 }); }
function tick() { if (!GM || E.paused) return; const now = performance.now();
 if (GM.mode === 'rival') { const left = Math.max(0, (GM.rivalEnd - now) / 1000); $('cTime').textContent = '⏱ ' + Math.ceil(left); $('cTime').classList.toggle('warn', left < 10); $('cScore').textContent = '★ ' + fmt(GM.score); if (left <= 0 && !GM.over) { GM.over = 1; rivalOver(); } return; }
 if (GM.limit) { const left = Math.max(0, GM.limit + GM.extra - (now - GM.t0) / 1000); $('cTime').textContent = '⏱ ' + Math.ceil(left); $('cTime').classList.toggle('warn', left < 6); if (left <= 0 && E.st && !E.st.done && !GM.over) { GM.over = 1; fail('time'); } } }
function upd(r) { $('pPct').textContent = Math.floor(Math.min(100, r.pct * 100)) + '%'; $('pBar').style.width = Math.min(100, r.pct * 100) + '%'; $('cFire').textContent = '🔥 ' + (r.fire * 100).toFixed(1) + '%'; $('cFire').classList.toggle('warn', GM && GM.fireMax < 1 && r.fire > GM.fireMax * .75); $('cStrip').textContent = '🌀 ' + Math.round(r.strip || r.best || 0) + ' cm';
 if (GM && GM.fireMax < 1 && r.fire > GM.fireMax && !GM.over && E.st && !E.st.done) { GM.over = 1; fail('fire'); } }
E.on.update = r => { if (GM) upd(r); };
E.on.peel = (type, k) => { peelSound(type, k); hap('peel'); if (GM && S.tut < 2 && E.st.peeled / E.st.total > .15) { S.tut = Math.max(S.tut, 1); if (E.st.peeled / E.st.total > .5) S.tut = 2; save(); } };
E.on.drop = () => {}; E.on.land = () => play('drop', .35, .9 + Math.random() * .3);
E.on.oops = () => { if (!GM) return; play('oops', .5); hap('oops'); toast(t('oops'), 1300); };
E.on.touch = on => { if (on && GM && $('help').textContent && S.tut >= 1) { $('help').style.display = 'none'; } };
E.on.finish = r => { if (!GM) { setTimeout(showcase, 1200); return; } play('win', .8); hap('win'); clearInterval(timerI); peelLevel = 0;
 if (GM.mode === 'rival') { const sc = scoreOf(r); GM.score += sc.total; GM.count++; S.peeledN++; progressStats(r); save(); toast('+' + fmt(sc.total), 900); setTimeout(() => { if (!GM || GM.over) return; const ids = unlocked(); start('rival', ids[(Math.random() * ids.length) | 0]); }, 1100); return; }
 setTimeout(() => win(r), 1500); };
function scoreOf(r) { const pctB = Math.round(1000 * Math.min(1, r.pct)); const timeB = Math.max(0, Math.round((GM.par * 1.6 - r.time) * 15)); const fireB = Math.max(0, Math.round((1 - r.fire / .15) * 400)); const stripB = Math.round(Math.min(150, r.best) * 4);
 return { pctB, timeB, fireB, stripB, total: pctB + timeB + fireB + stripB }; }
function starsOf(r) { let s = 1; if (r.fire < .12 && r.time < GM.par * 1.8) s = 2; if (r.fire < .06 && r.time < GM.par * 1.25) s = 3; return s; }
function progressStats(r) { S.peeledN++; if (!S.peeledSet.includes(GM.id)) S.peeledSet.push(GM.id); if (r.best > S.bestStrip) S.bestStrip = r.best; if (TROPIC.includes(GM.id) && !S.tropic.includes(GM.id)) S.tropic.push(GM.id);
 misProg('peel', 1); misProg('strip', r.best, true); if (r.fire * 100 < 100) misProg('fire', r.fire * 100, false, true); misProg('fruit', GM.id); if (GM.mode === 'time') { misProg('time', 1); S.timeWins++; } }
function win(r) { if (!GM) return; const sc = scoreOf(r), stars = starsOf(r); let coins = Math.round(sc.total / 40) + stars * 8; if (GM.mode === 'daily' && S.dailyDone !== today()) { coins *= 3; S.dailyDone = today(); }
 progressStats(r); misProg('stars', stars);
 let unlockMsg = ''; if (GM.mode === 'career') { const k = GM.lvIdx; S.stars[GM.id] = Math.max(S.stars[GM.id] || 0, stars); if (k === S.lvl && S.lvl < LEVELS.length) { S.lvl++; if (S.lvl < LEVELS.length) unlockMsg = t('unlock', I.name(LEVELS[S.lvl])); const nt = TOOL_IDS.find(x => E.TOOLS[x].lvl === S.lvl); if (nt) unlockMsg += (unlockMsg ? ' · ' : '') + t('toolUnlock', t('t_' + nt)); } }
 const key = GM.mode + ':' + (GM.mode === 'career' || GM.mode === 'free' || GM.mode === 'time' || GM.mode === 'perfect' || GM.mode === 'master' ? GM.id : ''); const isBest = sc.total > (S.best[key] || 0); if (isBest) S.best[key] = sc.total;
 S.recs.push({ m: GM.mode, id: GM.id, s: sc.total, t: Date.now() }); S.recs = S.recs.sort((a, b) => b.s - a.s).slice(0, 30);
 S.coins += coins; S.sinceAd++; save(); badgesCheck(r); gcSubmit(GM.mode, sc.total);
 const res = $('resBox'); res.innerHTML = `<h2>${t('done')}</h2><div style="font-weight:800;color:var(--mute)">${I.name(GM.id)}${isBest ? ` · <span style="color:var(--red)">${t('newBest')}</span>` : ''}</div>
  <div class="stars">${[1, 2, 3].map(n => star(n <= stars)).join('')}</div>
  <div class="lines"><div><span>${t('pct')}</span><b>${Math.round(r.pct * 100)}% · +${fmt(sc.pctB)}</b></div><div><span>${t('timeBonus')}</span><b>${r.time.toFixed(1)} s · +${fmt(sc.timeB)}</b></div><div><span>${t('perfectB')}</span><b>🔥 ${(r.fire * 100).toFixed(1)}% · +${fmt(sc.fireB)}</b></div><div><span>${t('stripB')}</span><b>🌀 ${Math.round(r.best)} cm · +${fmt(sc.stripB)}</b></div><div class="t"><span>${t('total')}</span><b>${fmt(sc.total)}</b></div></div>
  <div class="row" style="justify-content:center;font-weight:900;font-size:20px;margin-bottom:12px"><span class="coin"></span><span id="earn">${t('earned', coins)}</span></div>
  ${unlockMsg ? `<div style="font-weight:800;color:var(--green2);margin:-4px 0 12px">${unlockMsg}</div>` : ''}
  <div class="btns">${rewardOK() ? `<button class="big y" id="x2">${t('x2')}</button>` : ''}<button class="big g" id="nextB">${t('next')}</button><div class="two"><button class="big w" id="retryB">${t('retry')}</button><button class="big w" id="homeB">${t('home')}</button></div></div>`;
 show('result'); [...res.querySelectorAll('.stars svg')].forEach((s, i) => setTimeout(() => { s.classList.add('in'); if (i < stars) play('coin', .35, 1 + i * .15); }, 250 + i * 280));
 const x2 = $('x2'); if (x2) x2.onclick = () => showAd('reward', ok => { if (!ok) return; S.coins += coins; save(); $('earn').textContent = t('earned', coins * 2); x2.remove(); play('coin', .7); });
 $('nextB').onclick = () => afterLevel(() => nextLevel()); $('retryB').onclick = () => afterLevel(() => start(GM.mode, GM.id, GM.lvIdx)); $('homeB').onclick = () => afterLevel(home);
 if (S.peeledN === 3 && CAP.LocalNotifications) setTimeout(askRemind, 1500); }
function afterLevel(fn) { play('tap', .5); if (S.sinceAd >= 3 && rewardOK !== null) { S.sinceAd = 0; save(); showAd('inter', () => fn()); } else fn(); }
function nextLevel() { const m = GM.mode; if (m === 'career') { if (S.lvl < LEVELS.length) start('career', LEVELS[S.lvl], S.lvl); else openMap(); }
 else if (m === 'daily') home(); else if (m === 'master') { const L = masterList(); start('master', L[(L.indexOf(GM.id) + 1) % L.length]); } else { const ids = unlocked(); const i = ids.indexOf(GM.id); start(m, ids[(i + 1) % ids.length]); } }
function fail(why) { E.pause(true); clearInterval(timerI); play('oops', .6); const res = $('resBox');
 res.innerHTML = `<h2>${t('fail')}</h2><p style="font-weight:800;color:var(--mute)">${t(why === 'time' ? 'failTime' : 'failFire')} ${Math.round((E.result() || { pct: 0 }).pct * 100)}%</p><div class="btns">${why === 'time' && rewardOK() ? `<button class="big y" id="moreB">${t('more')}</button>` : ''}<button class="big g" id="retryB">${t('retry')}</button><button class="big w" id="homeB">${t('home')}</button></div>`;
 show('result'); const m = $('moreB'); if (m) m.onclick = () => showAd('reward', ok => { if (!ok) return; GM.extra += 20; GM.over = 0; E.pause(false); show('hud'); timerI = setInterval(tick, 200); });
 $('retryB').onclick = () => start(GM.mode, GM.id, GM.lvIdx); $('homeB').onclick = home; }
function rivalOver() { E.pause(true); const sc = GM.score; const key = 'rival:'; const isBest = sc > (S.best[key] || 0); if (isBest) S.best[key] = sc; S.recs.push({ m: 'rival', id: '', s: sc, t: Date.now() }); S.recs = S.recs.sort((a, b) => b.s - a.s).slice(0, 30); const coins = Math.round(sc / 50); S.coins += coins; save(); badgesCheck({ pct: 0, fire: 1, best: 0, time: 99 }); gcSubmit('rival', sc);
 $('resBox').innerHTML = `<h2>⚔️ ${fmt(sc)}</h2><p style="font-weight:800;color:var(--mute)">${t('rivalEnd', GM.count)}${isBest ? `<br><span style="color:var(--red)">${t('newBest')}</span>` : ''}</p><div class="row" style="justify-content:center;font-weight:900;font-size:20px;margin-bottom:12px"><span class="coin"></span>${t('earned', coins)}</div><div class="btns"><button class="big g" id="retryB">${t('retry')}</button><button class="big w" id="homeB">${t('home')}</button></div>`;
 show('result'); $('retryB').onclick = () => { GM = null; start('rival', unlocked()[0]); }; $('homeB').onclick = home; }
const masterList = () => PR.list.filter(p => p.d >= 4).map(p => p.id);
/* ---------- HUD düğmeleri ---------- */
$('tools').addEventListener('click', e => { const b = e.target.closest('[data-tool]'); if (!b) return; const k = b.dataset.tool; if (!S.owned.includes(k)) { toast(E.TOOLS[k].lvl > S.lvl ? t('needLv', E.TOOLS[k].lvl + 1) : t('buy', fmt(E.TOOLS[k].price))); return; } S.tool = k; save(); E.setTool(k); E.setAuto(!!E.TOOLS[k].auto); play('cut', .5); hudSetup(); });
$('thinBtn').onclick = () => { S.thick = false; save(); E.setThick(false); hudSetup(); play('tap', .4); }; $('thickBtn').onclick = () => { S.thick = true; save(); E.setThick(true); hudSetup(); play('tap', .4); };
$('autoBtn').onclick = () => { E.flip(); play('tap', .4); hap && hap('tap'); };
let hintT = 0; $('hintBtn').onclick = () => { E.hint(true); clearTimeout(hintT); hintT = setTimeout(() => E.hint(false), 2500); play('tap', .4); };
$('pauseBtn').onclick = () => { E.pause(true); play('tap', .4); ovOpen(`<h2>${t('pause')}</h2><div class="btns" style="margin-top:14px"><button class="big g" id="rsB">${t('resume')}</button><button class="big w" id="rstB">${t('restart')}</button><button class="big w" id="qB">${t('quit')}</button></div>`);
 $('rsB').onclick = () => { ovClose(); E.pause(false); if (GM && GM.limit) GM.t0 += performance.now() - GM.pausedAt; }; $('rstB').onclick = () => { ovClose(); start(GM.mode, GM.id, GM.lvIdx); }; $('qB').onclick = () => { ovClose(); home(); }; if (GM) GM.pausedAt = performance.now(); };
function ovOpen(h) { $('ovBox').innerHTML = h; $('ov').classList.add('on'); } function ovClose() { $('ov').classList.remove('on'); }
/* ---------- sayfalar ---------- */
function openSheet(h) { $('sheet').innerHTML = h; $('sheet').classList.add('on'); $('dim').classList.add('on'); $('sheet').scrollTop = 0; }
function closeSheet() { $('sheet').classList.remove('on'); $('dim').classList.remove('on'); }
$('dim').onclick = closeSheet;
const X = `<button class="ib x" onclick="document.getElementById('dim').click()" aria-label="close">✕</button>`;
function openMap(mode) { mode = mode || 'career'; const h = WORLDS.map(([w, ids], wi) => { const got = ids.reduce((a, id) => a + (S.stars[id] || 0), 0);
  return `<div class="world"><h3>${t(w)}<span>★ ${got}/30</span></h3><div class="lv">${ids.map(id => { const k = LEVELS.indexOf(id), lock = mode === 'master' ? false : k > S.lvl; return `<button class="lb ${lock ? 'lock' : ''} ${k === S.lvl && mode === 'career' ? 'cur' : ''}" data-id="${id}" data-k="${k}" ${lock ? 'data-lock="1"' : ''}><span class="st">${mode === 'career' ? '★'.repeat(S.stars[id] || 0) : ''}</span><canvas data-ic="${id}"></canvas><span class="n">${I.name(id)}</span>${lock ? '<span class="lk">🔒</span>' : ''}</button>`; }).join('')}</div></div>`; }).join('');
 openSheet(`<h2>${mode === 'career' ? '🗺️ ' + t('m_career') : MODE[mode].ic + ' ' + t('m_' + mode)}${X}</h2>${mode !== 'career' ? `<p style="margin:-4px 4px 10px;font-weight:700;color:var(--mute)">${t('pick')}</p>` : ''}${h}`);
 $('sheet').querySelectorAll('canvas[data-ic]').forEach(c => { const i = icon(c.dataset.ic, 96); c.width = 96; c.height = 96; c.getContext('2d').drawImage(i, 0, 0); });
 $('sheet').onclick = e => { const b = e.target.closest('.lb'); if (!b) return; if (b.dataset.lock) { toast(t('locked')); play('oops', .3); return; } play('tap', .5); start(mode, b.dataset.id, +b.dataset.k); }; }
function openShop() { openSheet(`<h2>🔪 ${t('shop')}<span class="pill" style="background:var(--card2);margin-left:auto"><span class="coin"></span>${fmt(S.coins)}</span>${X}</h2>` + TOOL_IDS.map(k => { const T2 = E.TOOLS[k], own = S.owned.includes(k), lockLv = T2.lvl > S.lvl;
  const wid = Math.round((T2.w - .18) / .25 * 5), cl = Math.round((1 - T2.waste / .14) * 5); const meter = n => `<div class="meter">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
  return `<div class="item"><div class="ic">${TOOL_SVG[k]}</div><div class="tx"><b>${t('t_' + k)}</b><small>${t('d_' + k)}</small><small style="margin-top:4px">${t('width')}</small>${meter(Math.max(1, wid))}<small>${t('clean')}</small>${meter(Math.max(1, cl))}</div>${own ? `<button class="bt ${S.tool === k ? 'off' : 'g'}" data-use="${k}">${t(S.tool === k ? 'using' : 'use')}</button>` : lockLv ? `<button class="bt off">🔒 ${T2.lvl + 1}</button>` : `<button class="bt" data-buy="${k}">${t('buy', fmt(T2.price))}</button>`}</div>`; }).join(''));
 $('sheet').onclick = e => { const u = e.target.closest('[data-use]'), b = e.target.closest('[data-buy]'); if (u) { S.tool = u.dataset.use; save(); play('cut', .5); openShop(); } if (b) { const k = b.dataset.buy, p = E.TOOLS[k].price; if (S.coins < p) { toast(t('noCoins', fmt(p - S.coins))); play('oops', .3); return; } S.coins -= p; S.owned.push(k); S.tool = k; save(); play('coin', .8); hap('win'); toast(t('bought', t('t_' + k))); badgesCheck(); openShop(); coinsUI(); } }; }
/* görevler */
const MT = ['peel', 'strip', 'fire', 'stars', 'fruit', 'time'];
function misEnsure() { if (S.mis && S.mis.d === today()) return; const r = PR.rng(dayNum() * 7 + 3); const pool = MT.slice(); const list = []; const ids = unlocked();
 while (list.length < 3) { const k = pool.splice((r() * pool.length) | 0, 1)[0]; const m = { k, prog: 0, c: 0 };
  if (k === 'peel') m.n = 3 + (r() * 4 | 0); if (k === 'strip') { m.n = 25 + (r() * 4 | 0) * 10; m.max = 1; } if (k === 'fire') { m.n = 1; m.arg = 4 + (r() * 4 | 0); } if (k === 'stars') m.n = 4 + (r() * 5 | 0); if (k === 'fruit') { m.n = 1; m.arg = ids[(r() * ids.length) | 0]; } if (k === 'time') m.n = 2 + (r() * 2 | 0);
  m.rw = 60 + (r() * 5 | 0) * 20; list.push(m); }
 S.mis = { d: today(), list }; save(); }
function misProg(k, v, isMax, isFire) { misEnsure(); for (const m of S.mis.list) { if (m.k !== k || m.c) continue; if (k === 'fruit') { if (v === m.arg) m.prog = 1; } else if (isFire) { if (v < m.arg) m.prog = 1; } else if (isMax) m.prog = Math.max(m.prog, Math.round(v)); else m.prog += v; } save(); }
function misText(m) { return m.k === 'peel' ? t('ms_peel', m.n) : m.k === 'strip' ? t('ms_strip', m.n) : m.k === 'fire' ? t('ms_fire', m.arg) : m.k === 'stars' ? t('ms_stars', m.n) : m.k === 'fruit' ? t('ms_fruit', I.name(m.arg)) : t('ms_time', m.n); }
function openMissions() { misEnsure(); const left = (() => { const n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1); const s = (m - n) / 1000; return `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}`; })();
 openSheet(`<h2>📋 ${t('daily')}${X}</h2><p style="margin:-4px 4px 12px;font-weight:700;color:var(--mute)">${t('resetIn', left)}</p>` + S.mis.list.map((m, i) => { const done = m.prog >= m.n; return `<div class="item"><div class="ic">${m.k === 'fruit' ? '' : { peel: '🥕', strip: '🌀', fire: '💎', stars: '⭐', time: '⏱️' }[m.k]}${m.k === 'fruit' ? `<canvas data-ic="${m.arg}" width="96" height="96" style="width:46px;height:46px"></canvas>` : ''}</div><div class="tx"><b>${misText(m)}</b><div class="mbar"><i style="width:${Math.min(100, m.prog / m.n * 100)}%"></i></div><small style="margin-top:4px">${Math.min(m.prog, m.n)}/${m.n} · <span class="coin" style="display:inline-block;width:12px;height:12px;vertical-align:-1px"></span> ${m.rw}</small></div><button class="bt ${m.c ? 'off' : done ? 'g' : 'off'}" data-claim="${i}">${t(m.c ? 'claimed' : 'claim')}</button></div>`; }).join(''));
 $('sheet').querySelectorAll('canvas[data-ic]').forEach(c => c.getContext('2d').drawImage(icon(c.dataset.ic, 96), 0, 0));
 $('sheet').onclick = e => { const b = e.target.closest('[data-claim]'); if (!b) return; const m = S.mis.list[+b.dataset.claim]; if (m.c || m.prog < m.n) return; m.c = 1; S.coins += m.rw; S.misDone++; save(); play('coin', .8); hap('win'); toast(t('got', m.rw)); badgesCheck(); openMissions(); coinsUI(); modesUI(); }; }
/* rozetler */
const BADGES = { first: s => s.peeledN >= 1, ten: s => s.peeledN >= 10, fifty: s => s.peeledN >= 50, hundred: s => s.peeledN >= 100, strip30: s => s.bestStrip >= 30, strip60: s => s.bestStrip >= 60, strip100: s => s.bestStrip >= 100, clean: (s, r) => r && r.fire < .03 && r.pct > .9, three: s => Object.values(s.stars).some(v => v >= 3),
 world1: s => s.lvl >= 10, world3: s => s.lvl >= 30, world5: s => s.lvl >= 50, fast: (s, r) => r && r.pct > .9 && r.time < 15, tropic: s => s.tropic.length >= 5, tough: s => s.peeledSet.includes('ananas') || s.peeledSet.includes('hindistan'), tools: s => TOOL_IDS.every(k => s.owned.includes(k)), rich: s => s.coins >= 5000, streak7: s => s.gift.streak >= 7, daily: s => s.misDone >= 10, rival: s => (s.best['rival:'] || 0) >= 5000, all: s => s.peeledSet.length >= 50 };
const BICON = { first: '🍎', ten: '🥕', fifty: '🥒', hundred: '👑', strip30: '🌀', strip60: '🌪️', strip100: '🐉', clean: '💎', three: '⭐', world1: '🌱', world3: '🥔', world5: '👨‍🍳', fast: '⚡', tropic: '🥭', tough: '🍍', tools: '🧰', rich: '💰', streak7: '📅', daily: '📋', rival: '⚔️', all: '🧺' };
function badgesCheck(r) { for (const [k, f] of Object.entries(BADGES)) if (!S.badges[k] && f(S, r)) { S.badges[k] = Date.now(); save(); setTimeout(() => { toast('🏅 ' + t('bg')[k][0], 2400); play('coin', .6); }, 900); } }
function openBadges() { const B = t('bg'); const n = Object.keys(S.badges).length; openSheet(`<h2>🏅 ${t('badges')} <span style="font-size:15px;color:var(--mute)">${n}/${Object.keys(BADGES).length}</span>${X}</h2><div class="badges">${Object.keys(BADGES).map(k => `<div class="bdg ${S.badges[k] ? '' : 'off'}"><div class="m">${BICON[k]}</div><b>${B[k][0]}</b><small>${B[k][1]}</small></div>`).join('')}</div>`); $('sheet').onclick = null; }
/* liderlik */
const GC = CAP.GameCenter || null; // yerel eklenti (varsa)
function gcSubmit(mode, score) { try { if (G.Capacitor && G.Capacitor.registerPlugin && G.Capacitor.isNativePlatform && G.Capacitor.isNativePlatform()) { const P2 = G.__gc || (G.__gc = G.Capacitor.registerPlugin('GameCenter')); P2.submit({ board: 'soyma_' + (mode === 'rival' ? 'rival' : 'total'), score: Math.round(mode === 'rival' ? score : S.recs.reduce((a, r) => a + r.s, 0)) }).catch(() => {}); } } catch (e) {} }
function openBoard() { const by = {}; for (const r of S.recs) if (!by[r.m] || by[r.m].s < r.s) by[r.m] = r;
 const rows = Object.keys(MODE).filter(m => by[m]).map(m => `<div class="item"><div class="ic" style="background:${MODE[m].k};color:#fff">${MODE[m].ic}</div><div class="tx"><b>${t('m_' + m)}</b><small>${by[m].id ? I.name(by[m].id) + ' · ' : ''}${new Date(by[m].t).toLocaleDateString(I.lang)}</small></div><b style="font-size:20px">${fmt(by[m].s)}</b></div>`).join('');
 const top = S.recs.slice(0, 10).map((r, i) => `<div class="row" style="padding:8px 6px;border-bottom:1.5px dashed var(--line);font-weight:800"><span style="width:26px;color:var(--mute)">${i + 1}.</span><span style="flex:1">${MODE[r.m].ic} ${r.id ? I.name(r.id) : t('m_rival')}</span><b>${fmt(r.s)}</b></div>`).join('');
 openSheet(`<h2>🏆 ${t('board')}${X}</h2>${G.__gcOK ? `<button class="big w" id="gcB" style="margin-bottom:12px">🎮 ${t('gcOpen')}</button>` : ''}<h3 style="margin:4px">${t('recs')}</h3>${rows || `<p style="font-weight:700;color:var(--mute)">${t('noRec')}</p>`}${top ? `<div class="item" style="display:block">${top}</div>` : ''}`);
 const g = $('gcB'); if (g) g.onclick = () => G.__gc && G.__gc.show().catch(() => {}); $('sheet').onclick = null; }
/* günlük ödül */
const GIFT = [50, 75, 100, 150, 200, 300, 600];
function openGift(auto) { const claimed = S.gift.last === today(); const yest = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); })();
 let streak = claimed ? S.gift.streak : (S.gift.last === yest ? S.gift.streak : 0); const idx = claimed ? (streak - 1) % 7 : streak % 7;
 ovOpen(`<h2>🎁 ${t('giftT')}</h2><p style="font-weight:700;color:var(--mute);margin:0">${t('giftP')}</p><div class="days">${GIFT.map((g, i) => `<div class="dy ${i < idx || (claimed && i === idx) ? 'done' : ''} ${i === idx && !claimed ? 'today' : ''} ${i === 6 ? 'big' : ''}">${t('day', i + 1)}<span class="coin"></span>${g}</div>`).join('')}</div>${streak ? `<p style="font-weight:800;margin:0 0 10px">🔥 ${t('streak', streak + (claimed ? 0 : 1))}</p>` : ''}
  <div class="btns">${claimed ? '' : `<button class="big y" id="gClaim">${t('claim')} · ${GIFT[idx]}</button>`}<button class="big w" id="gClose">${t('quit')}</button></div>`);
 const c = $('gClaim'); if (c) c.onclick = () => { S.gift = { last: today(), streak: streak + 1 }; S.coins += GIFT[idx]; save(); play('coin', .9); hap('win'); toast(t('got', GIFT[idx])); badgesCheck(); ovClose(); modesUI(); };
 $('gClose').onclick = ovClose; }
$('giftBtn').onclick = () => { play('tap', .5); openGift(); };
/* ayarlar */
const LN = CAP.LocalNotifications, BR = CAP.Browser;
function openSettings() { const sw = (k, on) => `<button class="sw ${on ? 'on' : ''}" data-sw="${k}"></button>`;
 openSheet(`<h2>⚙️ ${t('settings')}${X}</h2><div class="set">
  <div class="r"><span>🔊 ${t('s_sound')}</span>${sw('snd', S.snd)}</div><div class="r"><span>🎧 ${t('s_asmr')}</span>${sw('asmr', S.asmr)}</div><div class="r"><span>📳 ${t('s_haptic')}</span>${sw('hap', S.hap)}</div>
  <div class="r"><span>👆 ${t('s_sens')}</span><input type="range" min="0.6" max="1.6" step="0.1" value="${S.sens}" data-rg="sens"></div><div class="r"><span>🔄 ${t('s_rot')}</span><input type="range" min="0.5" max="2" step="0.1" value="${S.rot}" data-rg="rot"></div>
  <div class="r"><span>✨ ${t('s_gfx')}</span><div class="seg"><button data-gfx="1" class="${S.gfx === 1 ? 'on' : ''}">${t('s_low')}</button><button data-gfx="2" class="${S.gfx === 2 ? 'on' : ''}">${t('s_high')}</button></div></div>
  <div class="r"><span>🌐 ${t('s_lang')}</span><select id="langSel">${I.L.map(l => `<option value="${l}" ${l === I.lang ? 'selected' : ''}>${I.names[l]}</option>`).join('')}</select></div>
  ${LN ? `<div class="r"><span>🔔 ${t('s_rem')}<small>${t('s_remD')}</small></span>${sw('remind', S.remind)}</div>` : ''}</div>
  <div class="set"><button class="r" style="width:100%;text-align:left" id="privB"><span>🔒 ${t('s_priv')}</span>›</button><button class="r" style="width:100%;text-align:left" id="supB"><span>✉️ ${t('s_sup')}</span>›</button><div class="r"><span>${t('s_ver')}</span><b>2.0</b></div></div>`);
 $('sheet').onclick = e => { const s = e.target.closest('[data-sw]'); if (s) { const k = s.dataset.sw; S[k] = !S[k]; save(); s.classList.toggle('on', S[k]); if (k === 'asmr' || k === 'snd') ambient(); if (k === 'remind') { if (S.remind && LN) LN.requestPermissions().then(remind).catch(() => {}); else remind(); } play('tap', .4); }
  const g = e.target.closest('[data-gfx]'); if (g) { S.gfx = +g.dataset.gfx; save(); toast('✓'); E.quality(S.gfx); openSettings(); } };
 $('sheet').querySelectorAll('[data-rg]').forEach(r => r.oninput = () => { S[r.dataset.rg] = +r.value; save(); E.sensRot = S.rot; });
 $('langSel').onchange = e => { I.lang = e.target.value; i18nDom(); modesUI(); openSettings(); remind(); };
 $('privB').onclick = () => { const u = 'https://siirtehliyet-spec.github.io/soyma-ustasi-site/privacy.html' + (I.lang === 'tr' ? '#tr' : ''); if (BR) BR.open({ url: u }).catch(() => {}); else G.open(u, '_blank'); };
 $('supB').onclick = () => { location.href = 'mailto:siirtehliyet@gmail.com?subject=Soyma%20Usta%C4%B1'; }; }
function remind() { if (!LN) return; const ids = [{ id: 101 }, { id: 102 }, { id: 103 }]; if (!S.remind) { LN.cancel({ notifications: ids }).catch(() => {}); return; } LN.checkPermissions().then(p => { if (p.display !== 'granted') return; return LN.cancel({ notifications: ids }).catch(() => {}).then(() => { const now = new Date(), B = t('nb'), list = []; for (let k = 1; k <= 3; k++) list.push({ id: 100 + k, title: 'Soyma Ustası', body: B[(now.getDate() + k) % B.length], schedule: { at: new Date(now.getFullYear(), now.getMonth(), now.getDate() + k, 19, 0, 0), allowWhileIdle: true } }); return LN.schedule({ notifications: list }); }); }).catch(() => {}); }
function askRemind() { if (!LN || S.askedN || !S.remind) return; S.askedN = 1; save(); LN.requestPermissions().then(remind).catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) remind(); else { peelLevel = 0; } });
/* ---------- ana sayfa olayları ---------- */
document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (!o) return; play('tap', .5); const k = o.dataset.open; ({ shop: openShop, missions: openMissions, badges: openBadges, board: openBoard, settings: openSettings, map: () => openMap('career') })[k](); });
$('playBtn').onclick = () => { play('tap', .6); if (S.lvl >= LEVELS.length) openMap('career'); else start('career', LEVELS[S.lvl], S.lvl); };
$('modes').onclick = e => { const b = e.target.closest('[data-mode]'); if (!b) return; play('tap', .5); const m = b.dataset.mode;
 if (m === 'daily') { const all = PR.list.map(p => p.id); start('daily', all[dayNum() % all.length]); return; }
 if (m === 'rival') { GM = null; const ids = unlocked(); start('rival', ids[(Math.random() * ids.length) | 0]); return; }
 openMap(m); };
addEventListener('resize', () => E.resize());
/* ---------- başlat ---------- */
i18nDom(); E.init($('cv'), S.gfx); E.sensRot = S.rot; home(); adInit(); remind();
if (S.gift.last !== today()) setTimeout(() => { if (!GM) openGift(true); }, 900);
try { CAP.SplashScreen && CAP.SplashScreen.hide(); } catch (e) {}
G.SOYMA = { S, start, home, LEVELS, openMap, save };
})(window);
