'use strict';
// ================= Lokum Festivali · Kart Albümü · Lonca =================
(() => {
  const $ = i => document.getElementById(i);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const T = s => (window.L ? L(s) : s);
  const api = (...a) => (window.MET && MET.api ? MET.api(...a) : Promise.reject(new Error('çevrimdışı')));
  const auth = () => (window.MET && MET.ensureAuth ? MET.ensureAuth() : Promise.resolve(null));
  const sv = () => { try { save(); } catch (e) {} try { const c = document.getElementById('hCoins'); if (c) c.textContent = window.fmtN ? fmtN(SV.coins) : SV.coins; } catch (e) {} };

  // ---------------- KART ALBÜMÜ ----------------
  const SETS = [
    { id: 'hz', n: 'Saray Hazineleri', c: ['Padişah Kavuğu', 'Mücevherli Hançer', 'Altın Kaftan', 'Hazine Sandığı', 'Altın İbrik', 'Çini Tabak', 'Saray Anahtarı', 'Murassa Kılıç', 'Büyük Elmas'] },
    { id: 'lz', n: 'Osmanlı Lezzetleri', c: ['Lokum', 'Baklava', 'Şerbet', 'Türk Kahvesi', 'Simit', 'Pişmaniye', 'Kebap', 'Maraş Dondurması', 'Helva'] },
    { id: 'hl', n: 'Saray Halkı', c: ['Sultan', 'Vezir', 'Aşçıbaşı', 'Bahçıvan', 'Yeniçeri', 'Hattat', 'Muhafız', 'Tüccar', 'Minyatürcü'] }
  ];
  const RAR = i => (i >= 8 ? 3 : i >= 5 ? 2 : 1); // 1 sıradan, 2 nadir, 3 efsane
  const W = i => [0, 10, 4, 1][RAR(i)];
  const alb = () => { SV.alb = SV.alb || { h: {}, packs: 0, done: {} }; return SV.alb; };
  function drawCard() {
    const pool = []; SETS.forEach((s, si) => s.c.forEach((_, ci) => { for (let k = 0; k < W(ci); k++) pool.push(si + ':' + ci); }));
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const cardImg = k => { const [s, c] = k.split(':'); return `img/card_${SETS[s].id}${c}.png`; };
  const cardName = k => { const [s, c] = k.split(':'); return T(SETS[s].c[c]); };
  const PACK_ST = 12; // kac yildizda bir kart paketi (bolum basina 1-3 yildiz)
  function addPacks(n) { alb().packs += n; sv(); badges(); }
  function openPack() {
    const A = alb(); if (A.packs < 1) return;
    A.packs--; const got = [drawCard(), drawCard()]; let coins = 0; const fresh = [];
    // ust uste 3 paket bos ciktiysa 4.de eksik kartlardan biri garanti (once siradan olanlar)
    if (got.every(k => A.h[k])) { A.dry = (A.dry | 0) + 1; if (A.dry >= 4) { const m = []; SETS.forEach((x, si) => x.c.forEach((_, ci) => { if (!A.h[si + ':' + ci]) m.push([si + ':' + ci, RAR(ci)]); })); if (m.length) { const lo = Math.min(...m.map(q => q[1])), c = m.filter(q => q[1] === lo); got[1] = c[Math.floor(Math.random() * c.length)][0]; } A.dry = 0; } } else A.dry = 0;
    got.forEach(k => { if (A.h[k]) { A.h[k]++; coins += 15; } else { A.h[k] = 1; fresh.push(k); } });
    SV.coins += coins;
    // set bitti mi?
    const doneNow = [];
    SETS.forEach((s, si) => { if (!A.done[s.id] && s.c.every((_, ci) => A.h[si + ':' + ci])) { A.done[s.id] = 1; doneNow.push(si); } });
    sv(); badges();
    try { SND.special(); } catch (e) {}
    modal(`<img class="mTtl" src="img/ttl_yenikart.png" alt="${T('Yeni Kart')}"><div class="pkOpen">${got.map((k, i) => `<div class="pkC" style="animation-delay:${.25 + i * .75}s"><div class="pkIn r${RAR(+k.split(':')[1])}"><img src="${cardImg(k)}" alt=""><b>${esc(cardName(k))}</b>${fresh.includes(k) ? `<i class="nw">${T('YENİ')}</i>` : `<i class="dp">+15</i>`}</div></div>`).join('')}</div>${coins ? `<p>${T('Tekrar çıkan kartlar altına dönüştü')}: +${coins} 🪙</p>` : ''}<button class="primary" onclick="LIVE.afterPack(${JSON.stringify(doneNow)})">${A.packs ? T('Sıradaki paketi aç') + ` (${A.packs})` : T('Albüme bak')}</button>`);
  }
  function afterPack(doneNow) {
    if (doneNow && doneNow.length) { const si = doneNow[0]; return setDone(si); }
    if (alb().packs) return openPack();
    albumModal();
  }
  function setDone(si) {
    const g = giveBoost(2); SV.coins += 300; (window.addLife && window.addLife(2)); sv();
    const all = SETS.every(s => alb().done[s.id]);
    if (all) { SV.coins += 1000; SV.bdgAlb = 1; sv(); }
    try { SND.win(); coinRain && coinRain(); } catch (e) {}
    modal(`<img class="mTtl" src="img/ttl_settamam.png" alt="${T('Set Tamam')}"><h3>${esc(T(SETS[si].n))}</h3>${rwHtml(g, 300)}<p>+2 ❤️</p>${all ? `<p><b>${T('Bütün albümü tamamladın!')}</b> +1000 🪙</p>` : ''}<button class="primary" onclick="LIVE.album()">${T('Harika!')}</button>`);
  }
  function albumModal(tab) {
    const A = alb(); tab = tab | 0;
    const s = SETS[tab], have = s.c.filter((_, ci) => A.h[tab + ':' + ci]).length;
    const total = SETS.reduce((a, ss, si) => a + ss.c.filter((_, ci) => A.h[si + ':' + ci]).length, 0);
    modal(`<img class="mTtl" src="img/ttl_album.png" alt="${T('Albüm')}"><p class="albP">${T('Toplam')} ${total}/27 · ${T('Her 12 yıldızda 1 kart paketi')} · ${A.pt | 0}/${PACK_ST} ⭐</p>
      <div class="albTabs">${SETS.map((x, i) => `<button class="${i === tab ? 'on' : ''}" onclick="LIVE.album(${i})">${esc(T(x.n))}${A.done[x.id] ? ' ✓' : ''}</button>`).join('')}</div>
      <div class="albBar"><i style="width:${have / 9 * 100}%"></i><span>${have}/9 · ${T('Set ödülü')}: 300 🪙 + 2 🔨</span></div>
      <div class="albG">${s.c.map((n, ci) => { const k = tab + ':' + ci, h = A.h[k] | 0; return `<div class="albC r${RAR(ci)} ${h ? '' : 'no'}"><img src="${h ? cardImg(k) : 'img/card_back.png'}" alt=""><b>${h ? esc(T(n)) : '?'}</b>${h > 1 ? `<i>x${h}</i>` : ''}</div>`; }).join('')}</div>
      ${A.packs ? `<button class="primary" onclick="LIVE.openPack()"><img src="img/i_pack.png" style="width:30px;vertical-align:middle"> ${T('Paket aç')} (${A.packs})</button>` : ''}<button class="ghost" onclick="closeModal()">${T('Kapat')}</button>`);
  }

  // ---------------- LOKUM FESTİVALİ ----------------
  const GOALS_D = [5, 12, 25, 40];
  const REW_D = [{ c: 150 }, { b: 2, pk: 1 }, { c: 300, l: 3 }, { c: 1000, pk: 2 }];
  const THEME = { lokum: 'img/i_fest.png', baklava: 'img/card_lz1.png', lale: 'img/card_hl3.png', hazine: 'img/card_hz3.png', kandil: 'img/i_time.png' };
  let EV = null;
  function localFest(t = Date.now()) {
    const tr = new Date(t + 3 * 36e5), dow = tr.getUTCDay(), h = tr.getUTCHours();
    const on = (dow === 5 && h >= 18) || dow === 6 || dow === 0;
    const d = Date.UTC(tr.getUTCFullYear(), tr.getUTCMonth(), tr.getUTCDate());
    const fri = d + (on ? -((dow + 2) % 7) : ((5 - dow + 7) % 7 || 7)) * 864e5;
    return { id: 'lokum-' + new Date(fri).toISOString().slice(0, 10), on, start: fri + 15 * 36e5, end: fri + 3 * 864e5 - 3 * 36e5, goals: GOALS_D, rewards: REW_D, per: 1, theme: 'lokum', name: 'Lokum Festivali' };
  }
  async function loadEv() { try { EV = await api('GET', '/event', null, true); } catch (e) { EV = localFest(); } festUI(); try { window.NOTIF && window.NOTIF(); } catch (e) {} }
  const ev = () => { const e = EV || localFest(); e.goals = (e.goals && e.goals.length) ? e.goals : GOALS_D; e.rewards = (e.rewards && e.rewards.length) ? e.rewards : REW_D; return e; };
  const fest = () => { const e = ev(); if (!SV.fest || SV.fest.id !== e.id) SV.fest = { id: e.id, p: 0, c: [] }; return SV.fest; };
  const left = ms => { ms = Math.max(0, ms); const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4); return d ? `${d}${T('g')} ${h}${T('sa')}` : h ? `${h}${T('sa')} ${m}${T('dk')}` : `${m}${T('dk')}`; };
  const IC = n => `<img src="img/${n}.png" alt="" style="width:1.25em;height:1.25em;vertical-align:-.3em">`;
  const rewTxt = r => [r.c ? r.c + ' ' + IC('i_coin') : '', r.b ? r.b + ' ' + IC('i_hammer') : '', r.l ? r.l + ' ' + IC('i_heart') : '', r.pk ? r.pk + ' ' + IC('i_pack') : ''].filter(Boolean).join(' + ') || '🎁';
  const evTitle = e => e.theme === 'lokum' && /Lokum/.test(e.name) ? `<img class="mTtl" src="img/ttl_festival.png" alt="${esc(T(e.name))}">` : `<h2 class="evName">${esc(T(e.name))}</h2>`;
  function festModal() {
    const e = ev(), f = fest(), G = e.goals;
    if (!e.on) { modal(`${evTitle(e)}<img src="${THEME[e.theme] || THEME.lokum}" style="width:120px;border-radius:14px"><p>${e.theme === 'lokum' && /Lokum/.test(e.name) ? T('Festival her hafta sonu açılır.') + '<br>' : ''}<b>${T('Başlamasına')}: ${left(e.start - Date.now())}</b></p><p>${T('Etkinlikte her kazandığın bölüm puan getirir, puanlarla büyük ödüller açılır!')}</p><button class="primary" onclick="closeModal()">${T('Tamam')}</button>`); return; }
    const mx = G[G.length - 1];
    modal(`${evTitle(e)}<p class="fsT">⏳ ${T('Bitişe')} ${left(e.end - Date.now())}</p>
      <div class="fsBar"><i style="width:${Math.min(100, f.p / mx * 100)}%"></i>${G.map(g => `<s style="left:${g / mx * 100}%"></s>`).join('')}<span>${f.p} 🍬</span></div>
      <div class="fsR">${G.map((g, i) => `<div class="${f.c[i] ? 'ok' : f.p >= g ? 'rdy' : ''}"><b>${g} 🍬</b><span>${rewTxt(e.rewards[i] || {})}</span>${f.c[i] ? '<em>✓</em>' : f.p >= g ? `<button onclick="LIVE.festClaim(${i})">${T('Al')}</button>` : ''}</div>`).join('')}</div>
      <p class="albP">${T('Bölüm kazan')}: +${e.per || 1} 🍬 · ${T('3 yıldız')}: +1 🍬</p><div id="evTop"></div><button class="ghost" onclick="closeModal()">${T('Kapat')}</button>`);
    api('GET', '/evtop?id=' + encodeURIComponent(e.id)).then(rows => { const el = $('evTop'); if (el && rows && rows.length) el.innerHTML = `<h3>${T('Sıralama')}</h3><div class="tList">${rows.slice(0, 5).map((r, i) => `<div class="tRow ${r.me ? 'me' : ''}"><span class="rk">${i + 1}</span><img class="av" src="img/av${(r.avatar | 0) % 6}.png" alt=""><div><b>${r.i ? nmTag('user', r.i, r.name, r.me) : esc(r.name)}</b></div><b>${r.p | 0} 🍬</b></div>`).join('')}</div>`; }).catch(() => {});
  }
  function festClaim(i) {
    const e = ev(), f = fest(); if (f.c[i] || f.p < e.goals[i]) return; f.c[i] = 1; const r = e.rewards[i] || {};
    if (r.c) SV.coins += r.c; if (r.b) giveBoost(r.b); if (r.l) (window.addLife && window.addLife(r.l)); if (r.pk) alb().packs += r.pk;
    sv(); badges(); try { SND.special(); coinRain && coinRain(); } catch (e) {} festModal();
  }
  // ---------------- DUYURU / HEDİYE ----------------
  async function news() {
    try {
      if (!(await auth())) return; const list = await api('GET', '/news'); if (!list || !list.length) return;
      const n = list[0], has = n.coins || n.lives || n.boosters || n.packs;
      const show = () => modal(`<h2 class="evName">${esc(n.title)}</h2><img src="img/sultan_joy.png" style="width:110px"><p>${esc(n.body)}</p>${has ? `<p><b>${rewTxt({ c: n.coins, l: n.lives, b: n.boosters, pk: n.packs })}</b></p>` : ''}<button class="primary" onclick="LIVE.newsClaim(${n.id | 0})">${has ? T('Hediyeyi al') : T('Tamam')}</button>`);
      const free = () => !window.INTRO_ON && !document.getElementById('intro') && document.getElementById('home').classList.contains('on') && !document.getElementById('modal').classList.contains('on') && !document.querySelector('#pal.map');
      const wait = () => free() ? show() : setTimeout(wait, 2500); wait();
    } catch (e) {}
  }
  async function newsClaim(id) {
    try { const r = await api('POST', '/news/claim', { id }); if (r.coins) SV.coins += r.coins; if (r.lives) (window.addLife && window.addLife(r.lives)); if (r.boosters) giveBoost(r.boosters); if (r.packs) alb().packs += r.packs; sv(); badges(); if (r.coins || r.lives || r.boosters || r.packs) { try { SND.special(); coinRain && coinRain(); } catch (e) {} } } catch (e) {}
    closeModal(); setTimeout(news, 800);
  }
  function festUI() {
    let b = $('festB'); const pal = $('pal'); if (!pal) return;
    if (!b) { b = document.createElement('button'); b.id = 'festB'; b.innerHTML = '<img src="img/i_fest.png" alt=""><b></b><i class="bd"></i>'; b.onclick = () => { try { SND.click(); } catch (e) {} festModal(); }; pal.appendChild(b); }
    const e = ev(), f = fest();
    b.classList.toggle('on', !!e.on); const im = b.querySelector('img'); if (im && THEME[e.theme] && !im.src.endsWith(THEME[e.theme])) im.src = THEME[e.theme];
    b.querySelector('b').textContent = e.on ? `${f.p} 🍬 · ${left(e.end - Date.now())}` : left(e.start - Date.now());
    const ready = e.goals.some((g, i) => f.p >= g && !f.c[i]); const bd = b.querySelector('.bd'); bd.style.display = ready ? '' : 'none'; bd.textContent = '!';
  }

  // ---------------- LONCA ----------------
  let TEAM = null;
  const BADGES = [0, 40, 90, 150, 200, 270];
  const tImg = b => `<img class="tBdg" src="img/i_lonca.png" style="filter:hue-rotate(${BADGES[b % 6]}deg)" alt="">`;
  async function teamModal() {
    modal(`<img class="mTtl" src="img/ttl_lonca.png" alt="${T('Lonca')}"><p>${T('Yükleniyor')}…</p>`);
    if (!(await auth())) { modal(`<img class="mTtl" src="img/ttl_lonca.png" alt="${T('Lonca')}"><p>${T('Lonca için internet bağlantısı gerekli.')}</p><button class="primary" onclick="closeModal()">${T('Tamam')}</button>`); return; }
    try {
      TEAM = await api('GET', '/team');
      const c = await api('POST', '/team/claim', {}).catch(() => ({ lives: 0 }));
      if (c.lives) { (window.addLife && window.addLife(c.lives)); try { toast(`+${c.lives} ❤️ ${T('loncadan geldi')}`); } catch (e) {} }
    } catch (e) { TEAM = { none: true }; }
    TEAM.none ? teamList() : teamView();
  }
  async function teamList(q) {
    let rows = []; try { rows = await api('GET', '/teams?q=' + encodeURIComponent(q || '')); } catch (e) {}
    if (!Array.isArray(rows)) rows = [];
    modal(`<img class="mTtl" src="img/ttl_lonca.png" alt="${T('Lonca')}"><p>${T('Bir loncaya katıl, arkadaşlarınla birbirinize can gönderin ve haftalık kupada birlikte yarışın!')}</p>
      <div class="tSearch"><input id="tQ" placeholder="${T('Lonca ara')}" value="${esc(q || '')}"><button onclick="LIVE.teamList(document.getElementById('tQ').value)">🔍</button></div>
      <div class="tList">${rows.map(r => `<div class="tRow">${tImg(r.badge)}<div><b>${nmTag('team', r.id, r.name)}</b><span>${r.n}/30 ${T('üye')} · ${r.score} 🏆</span></div><button onclick="LIVE.teamJoin(${r.id | 0})" ${r.n >= 30 ? 'disabled' : ''}>${T('Katıl')}</button></div>`).join('') || `<p class="albP">${T('Henüz lonca yok. İlkini sen kur!')}</p>`}</div>
      <div class="tNew"><input id="tName" maxlength="16" placeholder="${T('Yeni lonca adı')}"><div class="tBs">${BADGES.map((_, i) => `<label><input type="radio" name="tb" value="${i}" ${i ? '' : 'checked'}>${tImg(i)}</label>`).join('')}</div><button class="primary" onclick="LIVE.teamCreate()">${T('Lonca kur')}</button></div>
      <button class="ghost" onclick="closeModal()">${T('Kapat')}</button>`);
  }
  function teamView() {
    const t = TEAM; if (!t || !t.members) return teamList(); t.reqs = t.reqs || []; const mine = t.reqs.find(r => r.mine);
    modal(`<div class="tHead">${tImg(t.badge)}<div><h2>${nmTag('team', t.id, t.name)}</h2><span>${t.members.length}/30 ${T('üye')} · ${T('Bu hafta')} ${t.total} 🏆</span></div></div>
      <div class="tAsk">${mine ? `<span>❤️ ${T('Can isteğin')}: ${mine.got}/5</span>` : `<button class="primary" onclick="LIVE.teamAsk()"><img src="img/i_ask.png" style="width:30px;vertical-align:middle"> ${T('Can iste')}</button>`}</div>
      ${t.reqs.filter(r => !r.mine).length ? `<h3>${T('Can isteyenler')}</h3><div class="tList">${t.reqs.filter(r => !r.mine).map(r => `<div class="tRow"><img class="av" src="img/av${r.avatar % 6}.png" alt=""><div><b>${r.u ? nmTag('user', r.u, r.name) : esc(r.name)}</b><span>${r.got}/5 ❤️</span></div>${r.helped ? '<em>✓</em>' : `<button onclick="LIVE.teamHelp(${r.id | 0})">${T('Gönder')} +5🪙</button>`}</div>`).join('')}</div>` : ''}
      <h3>${T('Üyeler')}</h3><div class="tList">${t.members.map((m, i) => `<div class="tRow ${m.id === 'me' ? 'me' : ''}"><span class="rk">${i + 1}</span><img class="av" src="img/av${m.avatar % 6}.png" alt=""><div><b>${m.on ? '<i class="dot"></i>' : ''}${nmTag('user', m.id, m.name, m.id === 'me')}</b><span>${T('Bölüm')} ${m.lvl} · ${m.score} 🏆</span></div></div>`).join('')}</div>
      <button class="ghost" onclick="LIVE.teamLeave()">${T('Loncadan ayrıl')}</button><button class="ghost" onclick="closeModal()">${T('Kapat')}</button>`);
  }
  const err = e => { try { toast(e.message || T('Olmadı')); } catch (x) {} };
  async function teamJoin(id) { try { TEAM = await api('POST', '/team/join', { id }); try { SND.special(); } catch (e) {} teamView(); } catch (e) { err(e); } }
  async function teamCreate() {
    const n = ($('tName') || {}).value || '', b = +((document.querySelector('input[name=tb]:checked') || {}).value || 0);
    try { TEAM = await api('POST', '/team/create', { name: n, badge: b }); try { SND.win(); } catch (e) {} teamView(); } catch (e) { err(e); }
  }
  async function teamAsk() { try { TEAM = await api('POST', '/team/ask', {}); teamView(); toast(T('Can isteğin loncaya gönderildi')); } catch (e) { err(e); } }
  async function teamHelp(id) { try { const r = await api('POST', '/team/help', { id }); SV.coins += r.coins | 0; sv(); TEAM = r.team; try { SND.click(); } catch (e) {} teamView(); } catch (e) { err(e); } }
  async function teamLeave() {
    if (!LIVE._lv) { LIVE._lv = 1; toast(T('Ayrılmak için tekrar bas')); setTimeout(() => LIVE._lv = 0, 3000); return; }
    try { await api('POST', '/team/leave', {}); TEAM = { none: true }; teamList(); } catch (e) { err(e); }
  }

  // ---------------- ana ekran butonları + rozetler ----------------
  function badges() {
    const a = document.querySelector('#metA .bd'); if (a) { const n = alb().packs; a.textContent = n; a.style.display = n ? '' : 'none'; }
    festUI();
  }
  function mkBtns() {
    const pal = $('pal'); if (!pal || $('metA')) return;
    const mk = (id, img, t, f) => { const b = document.createElement('button'); b.id = id; b.className = 'metB'; b.innerHTML = `<span><img src="img/${img}.png" alt=""></span><b>${T(t)}</b><b class="bd"></b>`; b.onclick = () => { try { SND.click(); } catch (e) {} f(); }; pal.appendChild(b); };
    mk('metA', 'i_album', 'Albüm', () => (alb().packs ? openPack() : albumModal()));
    mk('metT', 'i_lonca', 'Lonca', () => (window.chatModal && window.CH_LAST ? chatModal() : teamModal()));
    badges(); loadEv(); setTimeout(news, 2500);
  }

  // ---------------- kazanınca: kart paketi + lokum ----------------
  const ow = window.win;
  if (typeof ow === 'function') window.win = win = function () {
    const r = ow.apply(this, arguments);
    try {
      let st = 1; try { const th = starTh(); st = SCORE >= th[2] ? 3 : SCORE >= th[1] ? 2 : 1; } catch (e) {}
      const A = alb(); A.pt = (A.pt | 0) + st; const np = Math.floor(A.pt / PACK_ST); A.pt %= PACK_ST; if (np) addPacks(np); else sv();
      if (window.packStrip) packStrip(np, A.pt, PACK_ST);
      const e = ev();
      if (e.on) { const f = fest(); f.p += (e.per || 1) + (st >= 3 ? 1 : 0); sv(); if (!(window.TESTB && localStorage.getItem('sm_test'))) api('POST', '/evp', { id: e.id, p: f.p }).catch(() => {}); }
    } catch (e) {}
    return r;
  };

  // ayarlara dil seçimi
  const om = window.modal;
  if (typeof om === 'function') window.modal = modal = function (h, ...a) {
    if (typeof h === 'string' && h.includes('ttl_ayarlar')) { const row = `<div class="langRow"><b>${window.LANG === 'en' ? 'Language' : 'Dil'}</b><button class="${window.LANG !== 'en' ? 'on' : ''}" onclick="setLang('tr')">Türkçe</button><button class="${window.LANG === 'en' ? 'on' : ''}" onclick="setLang('en')">English</button></div>`; const k = h.lastIndexOf('<button class="gray" onclick="closeModal()">'); h = k >= 0 ? h.slice(0, k) + row + h.slice(k) : h + row; }
    return om.call(this, h, ...a);
  };
  window.LIVE = { ev: () => EV, newsClaim, album: albumModal, openPack, afterPack, festModal, festClaim, teamList, teamJoin, teamCreate, teamAsk, teamHelp, teamLeave, team: teamModal, addPacks, SETS };
  const boot = () => { const k = setInterval(() => { if ($('pal')) { mkBtns(); if ($('metA')) clearInterval(k); } }, 400); setInterval(() => { if ($('pal') && !document.hidden) festUI(); }, 30000); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 300);
})();
