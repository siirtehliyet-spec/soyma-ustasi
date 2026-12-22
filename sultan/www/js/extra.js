'use strict';
// ================= Gösterişli kombolar, zorluk ayarı, telefon bildirimleri =================
(() => {
  const API = 'https://91-99-231-240.sslip.io/v1';
  const post = (p, b) => fetch(API + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }).catch(() => {});

  // ---------- 1) Gösterişli kombolar
  const fl = document.createElement('div'); fl.id = 'bigFlash'; document.body.appendChild(fl);
  function flash(strong) {
    fl.className = ''; void fl.offsetWidth; fl.className = strong ? 'on big' : 'on';
    const w = document.getElementById('boardWrap'); if (w) { w.classList.remove('quake', 'quake2'); void w.offsetWidth; w.classList.add(strong ? 'quake2' : 'quake'); }
    try { navigator.vibrate && navigator.vibrate(strong ? [30, 40, 60] : 25); } catch (e) {}
  }
  const _combo = window.comboSpecial;
  if (typeof _combo === 'function') window.comboSpecial = comboSpecial = async function () {
    flash(true);
    setTimeout(() => { try { bigTtl('padisah'); if (typeof voice === 'function') voice('padisah', true); } catch (e) {} }, 120);
    try { if (typeof confettiBurst === 'function') confettiBurst(); } catch (e) {}
    return _combo.apply(this, arguments);
  };
  const _boom = window.boomFx;
  if (typeof _boom === 'function') window.boomFx = boomFx = function (c, r, R) { flash(R >= 2.5); return _boom.apply(this, arguments); };

  // ---------- 2) Zorluk ayarı: herkesin istatistiği + oyuncunun kendi takıldığı bölümler
  let TUNE = {}; try { TUNE = JSON.parse(localStorage.getItem('sm_tune') || '{}'); } catch (e) {}
  if (!TUNE.t || Date.now() - TUNE.t > 30 * 60e3) fetch(API + '/tune').then(r => r.json()).then(j => { TUNE = { t: Date.now(), m: j.moves || {}, all: j.all | 0 }; try { localStorage.setItem('sm_tune', JSON.stringify(TUNE)); } catch (e) {} }).catch(() => {});
  const _start = window.startLevel;
  window.startLevel = startLevel = function (n) {
    const r = _start.apply(this, arguments);
    if (!document.getElementById('game').classList.contains('on')) return r; // can yoksa başlamadı
    const g = ((TUNE.m || {})[n] | 0) + (TUNE.all | 0), f = ((SV.fails || {})[n] | 0), own = f >= 5 ? 5 : f >= 3 ? 3 : 0;
    const add = Math.max(-3, Math.min(6, g + own));
    if (add) setTimeout(() => {
      try { moves = Math.max(8, moves + add); setMoves(); } catch (e) {}
      if (own) toast('Sultan\'dan hediye: +' + own + ' hamle! Bu sefer olacak 💪');
    }, 900);
    return r;
  };
  const _win = window.win;
  window.win = win = function () {
    const n = SV.lvl, left = typeof moves === 'number' ? moves : 0;
    const r = _win.apply(this, arguments);
    if (SV.fails && SV.fails[n]) { delete SV.fails[n]; save(); }
    post('/lvl', { n, r: 'win', m: left });
    askNotif(); schedule();
    return r;
  };
  const _give = window.giveUp;
  window.giveUp = function () {
    const n = SV.lvl; SV.fails = SV.fails || {}; SV.fails[n] = (SV.fails[n] | 0) + 1; save();
    post('/lvl', { n, r: 'lose' });
    const r = _give.apply(this, arguments); schedule(); return r;
  };

  // ---------- 3) Telefon bildirimleri (yerel; sunucu gerekmez)
  const LN = () => window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.LocalNotifications;
  async function askNotif() {
    const P = LN(); if (!P || SV.nAsk || (SV.lvl | 0) < 3) return;
    SV.nAsk = 1; save();
    try { await P.requestPermissions(); } catch (e) {}
  }
  async function schedule() {
    const P = LN(); if (!P) return;
    try {
      const perm = await P.checkPermissions(); if (perm.display !== 'granted') return;
      await P.cancel({ notifications: [{ id: 11 }, { id: 12 }, { id: 13 }, { id: 14 }] });
      const list = [], now = Date.now();
      const l = SV.lives == null ? 5 : SV.lives;
      if (l < 5 && SV.lifeT) { const at = SV.lifeT + (5 - l) * 30 * 60e3; if (at > now + 60e3) list.push({ id: 11, title: 'Canların doldu! ❤️', body: 'Sultan seni bekliyor, sarayı onarmaya devam et!', schedule: { at: new Date(at) } }); }
      const t = new Date(); t.setDate(t.getDate() + 1); t.setHours(11, 0, 0, 0);
      list.push({ id: 12, title: 'Günlük hediyen hazır 🎁', body: 'Sultan\'ın hediye sandığı seni bekliyor.', schedule: { at: t } });
      const d = new Date(); const toSun = (7 - d.getDay()) % 7; d.setDate(d.getDate() + toSun); d.setHours(19, 0, 0, 0);
      if (d.getTime() > now + 3600e3) list.push({ id: 13, title: 'Padişah Kupası bitiyor 🏆', body: 'Birkaç bölüm daha kazan, sıranı yükselt!', schedule: { at: d } });
      const w = new Date(now + 3 * 864e5); w.setHours(18, 30, 0, 0);
      list.push({ id: 14, title: 'Hasan Paşa seni özledi 👳', body: 'Saray seni bekliyor Sultanım!', schedule: { at: w } });
      await P.schedule({ notifications: list });
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) schedule(); });
  setTimeout(schedule, 3000);
})();
