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
    const add = Math.max(n <= 20 || own ? 0 : -3, Math.min(6, g + own));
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
      await P.cancel({ notifications: [{ id: 11 }, { id: 12 }, { id: 13 }, { id: 14 }, { id: 15 }, { id: 16 }] });
      const list = [], now = Date.now(), EN = window.LANG === 'en';
      const M = EN ? {
        life: ['Your lives are full! ❤️', 'The Sultan is waiting, keep restoring the palace!'],
        gift: ['Your daily gift is ready 🎁', 'The Sultan\'s treasure chest is waiting for you.'],
        cup: ['The Sultan\'s Cup is ending 🏆', 'Win a few more levels and climb the ranks!'],
        miss: ['Hasan Pasha misses you 👳', 'The palace is waiting for you, Your Majesty!'],
        evS: n => [n + ' has started! 🎉', 'Win levels, collect points and unlock big rewards!'],
        evE: n => [n + ' ends soon ⏳', 'Only 3 hours left. Don\'t miss your rewards!'],
      } : {
        life: ['Canların doldu! ❤️', 'Sultan seni bekliyor, sarayı onarmaya devam et!'],
        gift: ['Günlük hediyen hazır 🎁', 'Sultan\'ın hediye sandığı seni bekliyor.'],
        cup: ['Padişah Kupası bitiyor 🏆', 'Birkaç bölüm daha kazan, sıranı yükselt!'],
        miss: ['Hasan Paşa seni özledi 👳', 'Saray seni bekliyor Sultanım!'],
        evS: n => [n + ' başladı! 🎉', 'Bölüm kazan, puan topla, büyük ödülleri aç!'],
        evE: n => [n + ' bitiyor ⏳', 'Son 3 saat! Ödüllerini kaçırma.'],
      };
      const add = (id, m, at) => list.push({ id, title: m[0], body: m[1], schedule: { at: new Date(at) } });
      const l = SV.lives == null ? 5 : SV.lives;
      if (l < 5 && SV.lifeT) { const at = SV.lifeT + (5 - l) * 30 * 60e3; if (at > now + 60e3) add(11, M.life, at); }
      const t = new Date(); t.setDate(t.getDate() + 1); t.setHours(11, 0, 0, 0); add(12, M.gift, t);
      const d = new Date(); const toSun = (7 - d.getDay()) % 7; d.setDate(d.getDate() + toSun); d.setHours(19, 0, 0, 0);
      if (d.getTime() > now + 3600e3) add(13, M.cup, d);
      const w = new Date(now + 3 * 864e5); w.setHours(18, 30, 0, 0); add(14, M.miss, w);
      const ev = window.LIVE && LIVE.ev && LIVE.ev();
      if (ev && ev.start && ev.end) {
        const nm = (window.L ? L(ev.name) : ev.name) || (EN ? 'The event' : 'Etkinlik');
        if (!ev.on && ev.start > now + 60e3) add(15, M.evS(nm), ev.start);
        const e3 = ev.end - 3 * 36e5; if (e3 > now + 60e3) add(16, M.evE(nm), e3);
      }
      await P.schedule({ notifications: list });
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) schedule(); });
  setTimeout(schedule, 3000);
  window.NOTIF = schedule;
})();
