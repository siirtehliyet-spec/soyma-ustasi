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
    if (syncing || !online()) return; syncing = true;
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
    if (SV.lives == null) { SV.lives = MAXL; SV.lifeT = 0; }
    if (SV.lives < MAXL && SV.lifeT) {
      const n = Math.floor((Date.now() - SV.lifeT) / REGEN);
      if (n > 0) { SV.lives = Math.min(MAXL, SV.lives + n); SV.lifeT = SV.lives >= MAXL ? 0 : SV.lifeT + n * REGEN; save(); }
    }
    if (SV.lives >= MAXL) SV.lifeT = 0;
    return SV.lives;
  }
  function loseLife() { lives(); if (SV.lives >= MAXL) SV.lifeT = Date.now(); SV.lives = Math.max(0, SV.lives - 1); save(); heartUI(); }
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
      ${l < MAXL ? `<button class="adb" onclick="MET.adLife()">🎬 Reklam izle · +1 can</button><br><button class="alt" onclick="MET.buyLives()">Canları doldur · 900 <img class="ic" src="img/i_coin.png"></button><br>` : ''}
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
  function qBump(k, v) {
    const q = quests(); let ch = false;
    q.list.forEach(x => { if (x.k === k && x.p < x.g) { x.p = k === 'streak' ? Math.max(x.p, v) : Math.min(x.g, x.p + (v || 1)); ch = true; if (x.p >= x.g) setTimeout(() => toast('Görev tamamlandı: ' + QDEF.find(d => d.k === k).n(x.g) + ' ✓'), 1200); } });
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
       <div class="cupL">${c.top.length ? c.top.map((u, i) => `<div class="cr ${u.id === me.id ? 'me' : ''}"><b>${i + 1}</b><span>${esc(u.name)}</span><em>${u.score}</em></div>`).join('') : '<p>Bu hafta henüz kimse yok. İlk sen ol!</p>'}</div>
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
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- profil ve hesap
  async function profileModal() {
    await ensureAuth();
    const u = (AUTH && AUTH.user) || {}, code = (u.id || '').replace(/-/g, '').slice(0, 8).toUpperCase();
    const apple = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.SignInWithApple;
    let fr = []; try { if (AUTH) fr = await api('GET', '/friends'); } catch (e) {}
    modal(`<h2>Profilim</h2>
     <div class="prof"><input id="pName" maxlength="16" value="${esc(u.name || '')}"><button onclick="MET.saveName()">Kaydet</button></div>
     <p style="font-size:13px">Arkadaş kodun: <b class="code">${code || '—'}</b></p>
     <div class="prof"><input id="pFr" maxlength="8" placeholder="Arkadaş kodu"><button onclick="MET.addFriend()">Ekle</button></div>
     ${fr.length ? `<div class="cupL">${fr.map(f => `<div class="cr"><span>${esc(f.name)}</span><em>Bölüm ${f.lvl || 1}</em></div>`).join('')}</div>` : ''}
     <p style="font-size:13px;margin-top:10px">${u.apple ? '✓ Apple hesabına bağlı. İlerlemen güvende.' : u.google ? '✓ Google hesabına bağlı.' : 'Misafir oynuyorsun. Telefon değişirse ilerlemen kaybolmasın diye hesabına bağla.'}</p>
     ${!u.apple && apple ? '<button class="apple" onclick="MET.appleLogin()"> Apple ile giriş yap</button><br>' : ''}
     <button class="gray" onclick="closeModal()">Kapat</button><br>
     <button class="link" onclick="MET.delAsk()">Hesabımı sil</button>`);
  }

  window.MET = {
    useCloud() { const d = MET._cloud; if (!d) return; SV = Object.assign(SV, d); save(); closeModal(); location.reload(); },
    keepLocal() { closeModal(); api('POST', '/save', { data: SV, force: true }).catch(() => {}); },
    async adLife() { closeModal(); const ok = await showRewarded(); if (ok) { addLife(1); bigTtl && bigTtl('bedava'); SND.special(); toast('+1 can ❤️'); } },
    buyLives() { if (SV.coins < 900) { toast('Altın yetmiyor'); return; } SV.coins -= 900; addLife(MAXL); closeModal(); goHome(); SND.special(); },
    claimQ(i) { const q = quests(), x = q.list[i]; if (!x || x.c || x.p < x.g) return; x.c = 1; SV.coins += x.r; save(); coinRain && coinRain(); SND.special(); questModal(); badge(); },
    openChest() { const q = quests(); if (q.chest || !q.list.every(x => x.c)) return; q.chest = 1; SV.coins += 200; const g = giveBoost(2); addLife(1); save(); modal(`<img src="img/i_chest.png" style="width:110px"><h2>Sultan Sandığı</h2>${rwHtml(g, 200)}<p>+1 ❤️</p><button onclick="closeModal();goHome()">Harika!</button>`); SND.win(); badge(); },
    async saveName() { const n = document.getElementById('pName').value; try { const u = await api('POST', '/profile', { name: n }); AUTH.user = u; putAuth(AUTH); toast('İsim kaydedildi'); } catch (e) { toast(e.message || 'Olmadı'); } },
    async addFriend() { const c = document.getElementById('pFr').value; try { await api('POST', '/friends', { code: c }); toast('Arkadaş eklendi'); profileModal(); } catch (e) { toast(e.message || 'Bulunamadı'); } },
    async appleLogin() {
      try {
        const P = Capacitor.Plugins.SignInWithApple;
        const r = await P.authorize({ clientId: 'com.hozancelepkolu.sultanmatch', redirectURI: '', scopes: '', state: String(Date.now()), nonce: String(Math.random()) });
        const j = await api('POST', '/auth/apple', { identityToken: r.response.identityToken });
        putAuth({ token: j.token, user: j.user });
        if (j.save && j.save.data && (j.save.data.lvl | 0) > (SV.lvl | 0)) { MET._cloud = j.save.data; offerCloud(); } else { pushSave(); toast('Apple hesabına bağlandı ✓'); profileModal(); }
      } catch (e) { toast('Giriş yapılamadı'); }
    },
    delAsk() { modal(`<h2>Hesabı Sil</h2><p>Hesabın, buluttaki ilerlemen ve kupa puanların <b>kalıcı olarak</b> silinir. Bu telefondaki oyun sıfırdan başlar. Geri alınamaz.</p><button class="red" onclick="MET.delDo()">Evet, kalıcı olarak sil</button><br><button class="gray" onclick="closeModal()">Vazgeç</button>`); },
    async delDo() { try { if (AUTH) await api('DELETE', '/account'); } catch (e) { toast('Sunucuya ulaşılamadı, sonra tekrar dene'); return; } putAuth(null); localStorage.removeItem('sm_save_v2'); location.reload(); },
    profile: profileModal, cup: cupModal, quests: questModal, lives: livesModal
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
    qBump('win'); if (st >= 3) qBump('star3'); qBump('streak', SV.streak2 || 0);
    ensureAuth().then(a => a && api('POST', '/cup/win', { stars: st, streak: SV.streak2 || 0 }).catch(() => {}));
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
    mk('metQ', '<img src="img/btn_gorev.png">', 'Görevler', questModal); mk('metC', '<img src="img/btn_kupa.png">', 'Kupa', cupModal); mk('metP', '<img src="img/btn_profil.png">', 'Profil', profileModal);
    badge();
  }
  setTimeout(() => { buttons(); heartUI(); badge(); ensureAuth().then(() => { pushSave(); cupPrize(); }); }, 900);
  addEventListener('online', () => pushSave());
})();
