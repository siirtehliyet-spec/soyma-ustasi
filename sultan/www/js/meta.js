window.GOOGLE_WEB_ID = window.GOOGLE_WEB_ID || '195867408307-puikrj6gr809p528oohvfrlsoc67l0po.apps.googleusercontent.com';
'use strict';
// ================= Üyelik, bulut kayıt, Padişah Kupası, can sistemi, günlük görevler, zor bölümler =================
(() => {
  const API = 'https://91-99-231-240.sslip.io/v1';
  const TK = 'sm_auth_v1';
  let AUTH = null; try { AUTH = JSON.parse(localStorage.getItem(TK)); } catch (e) {}
  const putAuth = a => { AUTH = a; try { a ? localStorage.setItem(TK, JSON.stringify(a)) : localStorage.removeItem(TK); } catch (e) {} };
  const online = () => navigator.onLine !== false;

  async function api(method, path, body, noAuth) {
    const h = { 'content-type': 'application/json' };
    if (!noAuth && AUTH && AUTH.token) h.authorization = 'Bearer ' + AUTH.token;
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(API + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined, signal: ctl.signal });
      const j = await r.json().catch(() => ({}));
      if (r.status === 401 && !noAuth) { putAuth(null); }
      if (!r.ok) throw Object.assign(new Error(j.error || 'hata'), { status: r.status });
      return j;
    } finally { clearTimeout(to); }
  }
  async function ensureAuth() {
    if (AUTH && AUTH.token) return AUTH;
    if (!online()) return null;
    try { const r = await api('POST', '/auth/guest', null, true); putAuth({ token: r.token, user: r.user }); return AUTH; } catch (e) { return null; }
  }

  // ---------- bulut kayıt (kayıt değişince 4 sn sonra gönder)
  let syncT = null, syncing = false;
  const realSet = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { realSet.apply(this, arguments); if (k === 'sm_save_v2' && this === localStorage) { clearTimeout(syncT); syncT = setTimeout(pushSave, 4000); } };
  async function pushSave() {
    if (syncing || !online() || (window.TESTB && localStorage.getItem('sm_test'))) return; syncing = true; // deneme kaydı buluta gitmez
    try { if (await ensureAuth()) { const r = await api('POST', '/save', { data: SV }); if (r && r.conflict) offerCloud(); } } catch (e) {} finally { syncing = false; }
  }
  async function offerCloud() {
    try {
      const s = await api('GET', '/save'); if (!s.data || (s.data.lvl | 0) <= (SV.lvl | 0)) return;
      modal(`<h2>Bulut Kaydı Bulundu</h2><p>Hesabında <b>Bölüm ${s.data.lvl}</b> ilerlemesi var. Bu telefonda <b>Bölüm ${SV.lvl}</b>.</p><button onclick="MET.useCloud()">Buluttaki ilerlemeyi yükle</button><br><button class="gray" onclick="MET.keepLocal()">Bu telefondakini tut</button>`);
      MET._cloud = s.data;
    } catch (e) {}
  }

  // ---------- can sistemi
  const MAXL = 5, REGEN = 30 * 60e3;
  function lives() {
    if (SV.lives == null || !(SV.lives >= 0)) { SV.lives = MAXL; SV.lifeT = 0; }
    if (SV.lifeT > Date.now() + 5000 || (SV.lives < MAXL && !SV.lifeT)) SV.lifeT = Date.now(); // saat geri alındıysa can dolumu takılmasın
    if (SV.lives < MAXL && SV.lifeT) {
      const n = Math.floor((Date.now() - SV.lifeT) / REGEN);
      if (n > 0) { SV.lives = Math.min(MAXL, SV.lives + n); SV.lifeT = SV.lives >= MAXL ? 0 : SV.lifeT + n * REGEN; save(); }
    }
    if (SV.lives >= MAXL) SV.lifeT = 0;
    return SV.lives;
  }
  function loseLife() { lives(); if (SV.lives >= MAXL) SV.lifeT = Date.now(); SV.lives = Math.max(0, SV.lives - 1); save(); heartUI(); }
  window.loseLife = () => loseLife();
  window.addLife = n => addLife(n);
  function addLife(n) { lives(); SV.lives = Math.min(MAXL, SV.lives + n); if (SV.lives >= MAXL) SV.lifeT = 0; save(); heartUI(); }
  const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  function heartUI() {
    const chip = document.querySelector('#homeTop .chip:last-child span'); if (!chip) return;
    const l = lives();
    chip.innerHTML = l >= MAXL ? '5 <small>Dolu</small>' : l + ' <small>' + mmss(SV.lifeT + REGEN - Date.now()) + '</small>';
    const c = chip.closest('.chip'); c.classList.toggle('empty', l === 0); c.onclick = () => { SND.click(); livesModal(); };
  }
  setInterval(heartUI, 1000);
  function livesModal() {
    const l = lives();
    modal(`<h2>Canlar</h2><div class="hearts">${[0, 1, 2, 3, 4].map(i => `<img src="img/i_heart.png" class="${i < l ? 'on' : ''}">`).join('')}</div>
      <p>${l >= MAXL ? 'Canların dolu! Hadi oyna.' : 'Yeni can: <b id="lifeTm">' + mmss(SV.lifeT + REGEN - Date.now()) + '</b>'}</p>
      ${l < MAXL ? `<button class="adb" onclick="MET.adLife()">🎬 Reklam izle · +1 can</button><br><button class="ask" onclick="MET.askLife(this)"><img class="ic" src="img/i_heart.png"> ${window.LANG === 'en' ? 'Ask friends for a life' : 'Arkadaşından can iste'}</button><br><button class="alt" onclick="MET.buyLives()">Canları doldur · 900 <img class="ic" src="img/i_coin.png"></button><br>` : ''}
      <button class="gray" onclick="closeModal()">Tamam</button>`);
  }

  // ---------- günlük görevler
  const QDEF = [
    { k: 'win', n: g => g + ' bölüm kazan', g: [3, 4, 5] },
    { k: 'star3', n: g => g + ' bölümü 3 yıldızla bitir', g: [1, 2, 2] },
    { k: 'pal', n: g => 'Sarayda ' + g + ' görev tamamla', g: [1, 1, 2] },
    { k: 'streak', n: g => g + ' galibiyet serisi yap', g: [2, 3, 3] },
    { k: 'boost', n: g => g + ' güçlendirici kullan', g: [1, 2, 2] }
  ];
  function quests() {
    const d = new Date().toDateString();
    if (!SV.dq || SV.dq.day !== d) {
      const seed = [...d].reduce((a, c) => a + c.charCodeAt(0), 0);
      const pick = [0, 1, 2, 3, 4].sort((a, b) => ((a * 7 + seed) % 5) - ((b * 7 + seed) % 5)).slice(0, 3);
      const tier = Math.min(2, Math.floor((SV.lvl || 1) / 40));
      SV.dq = { day: d, chest: 0, list: pick.map((i, j) => ({ k: QDEF[i].k, g: QDEF[i].g[tier], p: 0, c: 0, r: [60, 90, 120][j] })) };
      save();
    }
    return SV.dq;
  }
  // bildirim oyun sırasında hedefleri örtmesin: saraya dönünce, ekran boşken gösterilir
  const LQ = []; function laterToast(s) { LQ.push(s); } setInterval(() => { if (!LQ.length || document.hidden || !document.getElementById('home').classList.contains('on') || document.getElementById('modal').classList.contains('on') || document.getElementById('bsS') || document.querySelector('#pal.bld,#pal.map,#palTalk.on,#toast.on')) return; toast(LQ.shift()); }, 900);
  function qBump(k, v) {
    const q = quests(); let ch = false;
    q.list.forEach(x => { if (x.k === k && x.p < x.g) { x.p = k === 'streak' ? Math.max(x.p, v) : Math.min(x.g, x.p + (v || 1)); ch = true; if (x.p >= x.g) laterToast('Görev tamamlandı: ' + QDEF.find(d => d.k === k).n(x.g) + ' ✓'); } });
    if (ch) { save(); badge(); }
  }
  function badge() {
    const q = quests(), n = q.list.filter(x => x.p >= x.g && !x.c).length + (q.list.every(x => x.c) && !q.chest ? 1 : 0);
    const b = document.querySelector('#metQ .bd'); if (b) { b.textContent = n; b.style.display = n ? '' : 'none'; }
  }
  function questModal() {
    const q = quests(), all = q.list.every(x => x.c);
    const left = new Date(); left.setHours(24, 0, 0, 0);
    modal(`<h2>Günlük Görevler</h2><p style="font-size:13px;opacity:.8">Yenilenmesine: ${mmss(left - Date.now()).replace(/^(\d+):/, (m, h) => Math.floor(h / 60) + 'sa ' + (h % 60) + 'dk ')}</p>
     <div class="dql">${q.list.map((x, i) => `<div class="dq ${x.c ? 'ok' : ''}"><div class="dqt">${QDEF.find(d => d.k === x.k).n(x.g)}<div class="dqb"><i style="width:${100 * x.p / x.g}%"></i><span>${x.p}/${x.g}</span></div></div>${x.c ? '<img src="img/i_check.png">' : x.p >= x.g ? `<button onclick="MET.claimQ(${i})">Al ${x.r} <img class="ic" src="img/i_coin.png"></button>` : `<em>${x.r} <img class="ic" src="img/i_coin.png"></em>`}</div>`).join('')}</div>
     <div class="dqchest ${all && !q.chest ? 'on' : ''}"><img src="img/i_chest.png"><span>${q.chest ? 'Sandık açıldı ✓' : all ? 'Sultan sandığı hazır!' : 'Üç görevi bitir, Sultan sandığını aç'}</span>${all && !q.chest ? '<button onclick="MET.openChest()">Aç</button>' : ''}</div>
     <button class="gray" onclick="closeModal()">Kapat</button>`);
  }

  // ---------- Padişah Kupası
  const CUP_PRIZE = [[1, 1500, 3], [3, 800, 2], [10, 400, 1], [50, 150, 0]];
  async function cupModal() {
    modal('<h2>Padişah Kupası</h2><p>Yükleniyor…</p>');
    if (!await ensureAuth()) { modal('<h2>Padişah Kupası</h2><p>İnternet bağlantısı gerekiyor.</p><button class="gray" onclick="closeModal()">Tamam</button>'); return; }
    try {
      const c = await api('GET', '/cup'), me = AUTH.user || {};
      const left = c.ends - Date.now(), d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5);
      modal(`<h2>Padişah Kupası</h2><p style="font-size:13px">Her bölüm galibiyeti puan getirir. Hafta bitimine: <b>${d}g ${h}sa</b></p>
       <div class="cupP">🥇 1.: 1500 <img class="ic" src="img/i_coin.png"> · 🥈 2-3.: 800 · 🥉 4-10.: 400 · 11-50.: 150</div>
       <div class="cupL">${c.top.length ? c.top.map((u, i) => `<div class="cr ${u.id === me.id ? 'me' : ''}"><b>${i + 1}</b><span>${nmTag('user', u.id, u.name, u.id === me.id)}</span><em>${u.score}</em></div>`).join('') : '<p>Bu hafta henüz kimse yok. İlk sen ol!</p>'}</div>
       ${c.me ? `<p>Senin sıran: <b>${c.me.rank}.</b> · ${c.me.score} puan</p>` : '<p>Bir bölüm kazan, sıralamaya gir!</p>'}
       <button onclick="MET.profile()">Profilim</button> <button class="gray" onclick="closeModal()">Kapat</button>`);
    } catch (e) { modal('<h2>Padişah Kupası</h2><p>Sunucuya ulaşılamadı, biraz sonra tekrar dene.</p><button class="gray" onclick="closeModal()">Tamam</button>'); }
  }
  async function cupPrize() {
    try {
      const wk = new Date(); const tag = wk.toISOString().slice(0, 10);
      if (SV.cupChk === tag || !await ensureAuth()) return; SV.cupChk = tag; save();
      const p = await api('GET', '/cup?week=prev'); if (!p.me || SV.cupPaid === p.week) return;
      const pr = CUP_PRIZE.find(x => p.me.rank <= x[0]); SV.cupPaid = p.week; save(); if (!pr) return;
      SV.coins += pr[1]; if (pr[2]) giveBoost(pr[2]); save(); boostUI && boostUI();
      modal(`<h2>Padişah Kupası Ödülü!</h2><p>Geçen hafta <b>${p.me.rank}.</b> oldun!</p><p style="font-size:28px">+${pr[1]} <img class="ic" src="img/i_coin.png"></p><button onclick="closeModal();goHome()">Teşekkürler</button>`);
      SND.win();
    } catch (e) {}
  }
  // Uygunsuz isim: bildir + bu telefonda gizle
  const hid = () => (SV.hid = SV.hid || []);
  window.nmTag = (kind, id, name, me) => { const k = kind + ':' + String(id).slice(0, 8), h = hid().includes(k); return (h ? (kind === 'team' ? 'Gizli lonca' : 'Gizli oyuncu') : esc(name)) + (me || h ? '' : `<i class="rp" role="button" aria-label="Bildir" data-k="${kind}" data-i="${esc(String(id))}" data-n="${esc(name)}">⚑</i>`); };
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('.rp'); if (!t) return; e.stopPropagation(); e.preventDefault();
    const o = document.createElement('div'); o.id = 'rpSheet'; o.innerHTML = '<div><h3>Uygunsuz isim mi?</h3><p class="rpN"></p><p>Yönetime bildirilir ve bu telefonda gizlenir.</p><button class="y">Bildir ve gizle</button><button class="n">Vazgeç</button></div>'; o.querySelector('.rpN').textContent = '“' + t.dataset.n + '”';
    o.onclick = ev => { if (ev.target === o || ev.target.className === 'n') o.remove(); };
    o.querySelector('.y').onclick = () => { hid().push(t.dataset.k + ':' + t.dataset.i.slice(0, 8)); save(); api('POST', '/report', { kind: t.dataset.k, id: t.dataset.i }).then(() => toast('Bildirildi, teşekkürler')).catch(() => toast('Gizlendi')); const b = t.parentElement; if (b) b.textContent = t.dataset.k === 'team' ? 'Gizli lonca' : 'Gizli oyuncu'; o.remove(); };
    document.body.appendChild(o);
  }, true);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- profil ve hesap
  const UNVAN = [[1, 'Acemi Şehzade'], [15, 'Saray Muhafızı'], [35, 'Ağa'], [60, 'Paşa'], [100, 'Vezir'], [150, 'Sadrazam'], [220, 'Sultan'], [320, 'Cihan Padişahı']];
  const unvan = l => UNVAN.filter(u => l >= u[0]).pop()[1];
  const palDone = () => { try { return Object.values(SV.pal.d || {}).reduce((a, o) => a + Object.keys(o).length, 0); } catch (e) { return 0; } };
  const areasDone = () => { try { return PAL_AREAS.filter(a => a.tasks.every(t => SV.pal.d[a.id] && SV.pal.d[a.id][t.id])).length; } catch (e) { return 0; } };
  const BADGES = [
    ['bdg0', 'İlk Bölge', 'Bir saray bölgesini bitir', () => areasDone() >= 1],
    ['bdg1', 'Yıldız Avcısı', '10 bölümü 3 yıldızla geç', () => (SV.s3 | 0) >= 10],
    ['bdg2', 'Şahane Kombo', '6 zincirleme kombo yap', () => (SV.bestC | 0) >= 6],
    ['bdg3', 'Taç Sahibi', '50. bölüme ulaş', () => (SV.lvl | 0) >= 50],
    ['bdg4', 'Lale Devri', '3 saray bölgesini bitir', () => areasDone() >= 3],
    ['bdg5', 'Kupa Ustası', '7 görev sandığı aç', () => (SV.chests | 0) >= 7]];
  let PTAB = 'p';
  const ago = t => { if (!t) return ''; const m = (Date.now() - t) / 6e4; return m < 10 ? '<i class="onl"></i>şimdi' : m < 60 ? Math.round(m) + ' dk önce' : m < 1440 ? Math.round(m / 60) + ' sa önce' : Math.round(m / 1440) + ' gün önce'; };
  async function profileModal(tab) {
    if (tab) PTAB = tab;
    await ensureAuth();
    const u = (AUTH && AUTH.user) || {}, code = (u.id || '').replace(/-/g, '').slice(0, 8).toUpperCase();
    const andr = window.Capacitor && Capacitor.getPlatform && Capacitor.getPlatform() === 'android'; const google = andr && window.GOOGLE_WEB_ID && Capacitor.Plugins && Capacitor.Plugins.SocialLogin; const apple = !andr && window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.SignInWithApple;
    const av = SV.av | 0, L = SV.lvl | 0;
    const tabs = `<div class="ptabs">${[['p', 'Profil'], ['f', 'Arkadaşlar'], ['h', 'Hesap']].map(([k, n]) => `<button class="${PTAB === k ? 'on' : ''}" onclick="MET.profile('${k}')">${n}</button>`).join('')}</div>`;
    let body = '';
    if (PTAB === 'p') {
      body = `<div class="pcard"><button class="pav" onclick="MET.avPick()"><img src="img/av${av}.png"><b>✎</b></button>
        <div class="pinfo"><div class="punv">${unvan(L)}</div><div class="plv">Bölüm ${L}</div></div></div>
        <div class="prof pname"><input id="pName" maxlength="16" value="${esc(u.name || '')}" placeholder="İsmin" aria-label="İsmin"><button onclick="MET.saveName()">Kaydet</button></div>
        <div class="pstats">${[[L - 1, 'Geçilen bölüm', 'i_star'], [palDone(), 'Onarılan eser', 'i_chest'], [areasDone(), 'Biten bölge', 'i_check'], [SV.bestC | 0, 'En uzun kombo', 'i_coin']].map(([v, n, i]) => `<div><img src="img/${i}.png" alt=""><b>${v}</b><span>${n}</span></div>`).join('')}</div>
        <h3 class="psub">Rozetler</h3><div class="pbdg">${BADGES.map(([i, n, d, f]) => `<div class="${f() ? 'got' : ''}" onclick="toast('${n}: ${d}')"><img src="img/${i}.png" alt=""><span>${n}</span></div>`).join('')}</div>`;
    } else if (PTAB === 'f') {
      let fr = [], gifts = []; try { if (AUTH) [fr, gifts] = await Promise.all([api('GET', '/friends'), api('GET', '/gifts')]); } catch (e) {}
      body = `${gifts.length ? `<div class="pgift"><img src="img/i_heart.png"><span><b>${esc(gifts[0].name || 'Bir arkadaşın')}</b>${gifts.length > 1 ? ' ve ' + (gifts.length - 1) + ' kişi' : ''} sana can gönderdi!</span><button onclick="MET.claimGifts()">Al</button></div>` : ''}
        <div class="pcode"><span>Arkadaş kodun</span><b>${code || '—'}</b><button onclick="MET.invite('${code}')">Davet et</button></div>
        <div class="prof pname"><input id="pFr" maxlength="8" placeholder="Arkadaş kodu yaz"><button onclick="MET.addFriend()">Ekle</button></div>
        ${fr.length ? `<h3 class="psub">Bu haftanın sıralaması</h3><div class="pfr">${fr.map((f, i) => `<div class="fr"><em>${i + 1}</em><img src="img/av${(f.avatar | 0) % 6}.png"><span><b>${nmTag('user', f.id, f.name || 'Oyuncu')}</b><small>Bölüm ${f.lvl || 1} · ${f.week | 0} puan ${f.seen ? '· ' + ago(f.seen) : ''}</small></span>${f.sent ? '<button class="sent" disabled>✓</button>' : `<button onclick="MET.gift('${f.id}',this)"><img src="img/i_heart.png"></button>`}</div>`).join('')}</div>`
          : '<p class="pempty">Henüz arkadaşın yok. Kodunu paylaş, birlikte oynayın; her gün birbirinize can gönderin!</p>'}`;
    } else {
      body = `<p class="pacc">${u.apple ? 'Apple hesabına bağlı. İlerlemen bulutta güvende.' : u.google ? 'Google hesabına bağlı. İlerlemen bulutta güvende.' : andr && !google ? 'Misafir oynuyorsun. İlerlemen buluta kaydedilir.' : 'Misafir oynuyorsun. Telefon değişirse ilerlemen kaybolmasın diye hesabına bağla.'}</p>
        ${!u.apple && apple ? '<button class="apple" onclick="MET.appleLogin()"> Apple ile giriş yap</button><br>' : ''}
        ${!u.google && google ? '<button class="google" onclick="MET.googleLogin(this)"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.2 5.5-4.8 7.2l7.7 6C44.4 38 47 31.8 47 24.6z"/><path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 0 1 0-9.2l-8-6.2a24 24 0 0 0 0 21.6l8-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z"/></svg> Google ile giriş yap</button><br>' : ''}
        <button class="alt" onclick="MET.syncNow()">Buluta kaydet</button><br>
        <button class="link" onclick="MET.delAsk()">Hesabımı sil</button>`;
    }
    modal(`<img class="mttl" src="img/ttl_profil.png">${tabs}<div class="pbody">${body}</div><button class="gray" onclick="closeModal()">Kapat</button>`);
  }
  async function avPick() {
    modal(`<img class="mttl" src="img/ttl_profil.png"><p>Avatarını seç</p><div class="avg">${[0, 1, 2, 3, 4, 5].map(i => `<button class="${(SV.av | 0) === i ? 'on' : ''}" onclick="MET.avSet(${i})"><img src="img/av${i}.png"></button>`).join('')}</div><button class="gray" onclick="MET.profile('p')">Geri</button>`);
  }

  window.MET = {
    api, ensureAuth,
    useCloud() { const d = MET._cloud; if (!d) return; SV = Object.assign(SV, d); save(); closeModal(); location.reload(); },
    keepLocal() { closeModal(); api('POST', '/save', { data: SV, force: true }).catch(() => {}); },
    async adLife() { closeModal(); const ok = await showRewarded(); if (ok) { addLife(1); bigTtl && bigTtl('bedava'); SND.special(); toast('+1 can ❤️'); } },
    // önce gelen can hediyeleri alınır, sonra loncaya istek gider; lonca yoksa ya da istek yeniyse davet mesajı paylaşılır
    async askLife(b) {
      const E = window.LANG === 'en'; if (b) b.disabled = true;
      try {
        const au = await ensureAuth(); if (!au) { toast(E ? 'You need internet' : 'İnternet gerekiyor'); return; }
        const g = await api('POST', '/gifts/claim').catch(() => ({}));
        if (g && g.n) { addLife(g.n); SND.special(); toast('+' + g.n + ' can ❤️'); livesModal(); return; }
        try { await api('POST', '/team/ask', {}); toast(E ? 'Request sent to your guild ❤️' : 'Can isteğin loncaya gönderildi ❤️'); return; } catch (e) {}
        const code = String((AUTH.user || {}).id || '').replace(/-/g, '').slice(0, 8).toUpperCase(), t = (E ? 'I ran out of lives in Sultan Match! Send me one? ❤️ My friend code: ' : 'Sultan Match\'te canım bitti! Bana bir can gönderir misin? ❤️ Arkadaş kodum: ') + code;
        if (navigator.share) { await navigator.share({ text: t }).catch(() => {}); return; }
        await navigator.clipboard.writeText(t).then(() => toast(E ? 'Message copied, send it to a friend' : 'Mesaj kopyalandı, arkadaşına gönder'), () => toast((E ? 'Your code: ' : 'Kodun: ') + code));
      } finally { if (b) b.disabled = false; }
    },
    buyLives() { if (SV.coins < 900) { toast('Altın yetmiyor'); return; } SV.coins -= 900; addLife(MAXL); closeModal(); goHome(); SND.special(); },
    claimQ(i) { const q = quests(), x = q.list[i]; if (!x || x.c || x.p < x.g) return; x.c = 1; SV.coins += x.r; save(); coinRain && coinRain(); SND.special(); questModal(); badge(); },
    openChest() { const q = quests(); if (q.chest || !q.list.every(x => x.c)) return; q.chest = 1; SV.chests = (SV.chests | 0) + 1; SV.coins += 200; const g = giveBoost(2); addLife(1); save(); modal(`<img src="img/i_chest.png" style="width:110px"><h2>Sultan Sandığı</h2>${rwHtml(g, 200)}<p>+1 ❤️</p><button onclick="closeModal();goHome()">Harika!</button>`); SND.win(); badge(); },
    async saveName() { const n = document.getElementById('pName').value; try { const u = await api('POST', '/profile', { name: n }); AUTH.user = u; putAuth(AUTH); toast('İsim kaydedildi'); } catch (e) { toast(e.message || 'Olmadı'); } },
    async addFriend() { const c = document.getElementById('pFr').value; try { await api('POST', '/friends', { code: c }); toast('Arkadaş eklendi'); profileModal('f'); } catch (e) { toast(e.message || 'Bulunamadı'); } },
    async googleLogin(btn) {
      if (btn) btn.disabled = true;
      try {
        const P = Capacitor.Plugins.SocialLogin;
        if (!MET._gi) { await P.initialize({ google: { webClientId: window.GOOGLE_WEB_ID, mode: 'online', skipAuthOnlyAuthorizationAfterSignIn: true } }); MET._gi = 1; }
        const r = await P.login({ provider: 'google', options: {} });
        const j = await api('POST', '/auth/google', { idToken: r.result.idToken });
        putAuth({ token: j.token, user: j.user });
        if (j.save && j.save.data && (j.save.data.lvl | 0) > (SV.lvl | 0)) { MET._cloud = j.save.data; offerCloud(); } else { pushSave(); toast('Google hesabına bağlandı ✓'); profileModal('h'); }
      } catch (e) { toast('Giriş yapılamadı'); if (btn) btn.disabled = false; }
    },
    async appleLogin() {
      try {
        const P = Capacitor.Plugins.SignInWithApple;
        const r = await P.authorize({ clientId: 'com.hozancelepkolu.sultanmatch', redirectURI: '', scopes: '', state: String(Date.now()), nonce: String(Math.random()) });
        const j = await api('POST', '/auth/apple', { identityToken: r.response.identityToken });
        putAuth({ token: j.token, user: j.user });
        if (j.save && j.save.data && (j.save.data.lvl | 0) > (SV.lvl | 0)) { MET._cloud = j.save.data; offerCloud(); } else { pushSave(); toast('Apple hesabına bağlandı ✓'); profileModal('h'); }
      } catch (e) { toast('Giriş yapılamadı'); }
    },
    delAsk() { modal(`<h2>Hesabı Sil</h2><p>Hesabın, buluttaki ilerlemen ve kupa puanların <b>kalıcı olarak</b> silinir. Bu telefondaki oyun sıfırdan başlar. Geri alınamaz.</p><button class="red" onclick="MET.delDo()">Evet, kalıcı olarak sil</button><br><button class="gray" onclick="closeModal()">Vazgeç</button>`); },
    async delDo() { try { if (AUTH) await api('DELETE', '/account'); } catch (e) { toast('Sunucuya ulaşılamadı, sonra tekrar dene'); return; } putAuth(null); localStorage.removeItem('sm_save_v2'); location.reload(); },
    avPick,
    async avSet(i) { SV.av = i; save(); profileModal('p'); try { if (await ensureAuth()) { const u = await api('POST', '/profile', { avatar: i }); AUTH.user = u; putAuth(AUTH); } } catch (e) {} },
    async gift(id, b) { b.disabled = true; try { await api('POST', '/gift', { to: id }); b.className = 'sent'; b.textContent = '✓'; toast('Can gönderildi ❤️'); SND.special(); } catch (e) { b.disabled = false; toast(e.message || 'Gönderilemedi'); } },
    async claimGifts() { try { const r = await api('POST', '/gifts/claim'); if (r.n) { addLife(r.n); toast('+' + r.n + ' can ❤️'); SND.special(); } } catch (e) { toast('Sunucuya ulaşılamadı'); } profileModal('f'); },
    invite(code) { const t = (window.LANG === 'en' ? 'I am playing Sultan Match! Add me as a friend and let\'s send each other lives. My friend code: ' : 'Sultan Match oynuyorum! Beni arkadaş ekle, birbirimize can gönderelim. Arkadaş kodum: ') + code; try { if (navigator.share) { Promise.resolve(navigator.share({ text: t })).catch(() => {}); return; } } catch (e) {} try { Promise.resolve(navigator.clipboard.writeText(t)).then(() => toast('Davet mesajı kopyalandı'), () => toast('Kodun: ' + code)); } catch (e) { toast('Kodun: ' + code); } },
    syncNow() { pushSave(); toast('Buluta kaydediliyor'); },
    profile: profileModal, cup: cupModal, quests: questModal, lives: livesModal, nLives: lives
  };

  // ---------- oyun kancaları
  const _start = window.startLevel;
  window.startLevel = startLevel = function (n) {
    if (lives() <= 0) { livesModal(); return; }
    const r = _start.apply(this, arguments);
    return r;
  };
  const _win = window.win;
  window.win = win = function () {
    const r = _win.apply(this, arguments);
    const st = document.querySelectorAll('#mbox .stars2 img.on').length || 1;
    qBump('win'); if (st >= 3) { qBump('star3'); SV.s3 = (SV.s3 | 0) + 1; save(); } qBump('streak', SV.streak2 || 0);
    (window.TESTB && localStorage.getItem('sm_test') ? Promise.resolve(null) : ensureAuth()).then(a => a && api('POST', '/cup/win', { stars: st, streak: SV.streak2 || 0 }).catch(() => {}));
    return r;
  };
  const _give = window.giveUp;
  window.giveUp = function (again) { loseLife(); if (again && lives() <= 0) { SV.streak2 = 0; save(); closeModal(); goHome(); setTimeout(livesModal, 300); return; } return _give.apply(this, arguments); };
  const _use = window.useLine; if (typeof _use === 'function') window.useLine = useLine = function () { qBump('boost'); return _use.apply(this, arguments); };
  // saray görevleri: yıldız harcandıkça say
  let palCnt = null; setInterval(() => { try { const n = Object.values((SV.pal && SV.pal.d) || {}).reduce((a, o) => a + Object.keys(o).length, 0); if (palCnt != null && n > palCnt) qBump('pal', n - palCnt); palCnt = n; } catch (e) {} }, 1500);

  // ---------- saray ekranı düğmeleri
  function buttons() {
    const pal = document.getElementById('pal'); if (!pal || document.getElementById('metQ')) return;
    const mk = (id, ic, t, f) => { const b = document.createElement('button'); b.id = id; b.className = 'metB'; b.innerHTML = `<span>${ic}</span><b>${t}</b>` + (id === 'metQ' ? '<b class="bd"></b>' : ''); b.onclick = () => { SND.click(); f(); }; pal.appendChild(b); return b; };
    mk('metQ', '<img src="img/btn_gorev.png">', 'Görevler', questModal); mk('metC', '<img src="img/btn_kupa.png">', 'Kupa', cupModal); mk('metP', '<img src="img/btn_profil.png">', 'Profil', () => profileModal('p'));
    badge();
  }
  setTimeout(() => { buttons(); heartUI(); badge(); ensureAuth().then(() => { pushSave(); cupPrize(); }); }, 900);
  addEventListener('online', () => pushSave());
})();
