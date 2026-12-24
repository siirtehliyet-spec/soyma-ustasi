// Sultan Match - alt menü sekmeleri tam sayfa: yandan kayar, menü yerinde kalır; profil ve ayarlar üst üste açılır
(function () {
  const $ = i => document.getElementById(i), T = (a, b) => (window.LANG === 'en' ? b : a), nav = $('nav'), H = $('home'), pal = $('pal');
  const css = document.createElement('style'); css.textContent = `
#nav{position:fixed!important;z-index:2;will-change:transform;transform:translateZ(0);background:linear-gradient(#5a2aa0,#3a1573) #4a1f8c}body:not(:has(#home.on)) #nav,body:has(#pal.map) #nav{display:none!important}body:has(#modal.pg:not(.pst)) #nav{z-index:12}
html body #nav .metB,html body #nav .nvC{flex:1 1 0!important;background:none!important;transition:flex-grow .32s cubic-bezier(.3,1.2,.5,1);display:block!important;padding:0!important;margin:0;overflow:visible}
html body #nav .act{flex-grow:1.75!important;background:linear-gradient(#8a4fe0,#6330b8)!important}
html body #nav .metB span,html body #nav .nvC span{position:absolute;left:50%;top:50%;width:50px!important;height:50px!important;margin:-25px 0 0 -25px;animation:none!important;transition:transform .32s cubic-bezier(.3,1.6,.5,1);filter:drop-shadow(0 3px 2px rgba(20,0,50,.5))}#nav .nvC span img{position:static!important;width:100%!important;height:100%!important;transform:none!important;filter:none!important}
html body #nav .act span{transform:translateY(-23px) scale(1.42)}
html body #nav .metB b:not(.bd),html body #nav .nvC b{display:block!important;position:absolute!important;left:0;right:0;bottom:8px;margin:0!important;padding:0!important;background:none!important;border:0!important;text-align:center;font:800 15px/1 Barlow,sans-serif!important;color:#fff;-webkit-text-stroke:4px #33105f;paint-order:stroke fill;opacity:0;transform:scale(.5);transition:opacity .18s,transform .3s cubic-bezier(.3,1.5,.5,1)}
html body #nav .act b:not(.bd){opacity:1!important;transform:none!important}#nav .bd{z-index:2}
#modal.pg{padding:0!important;background:none!important;overflow:hidden!important;animation:none!important}#modal.pg.gh{display:flex!important;pointer-events:none;z-index:9}
html body #modal.pg #mbox{position:absolute!important;left:0;right:0;top:0;bottom:calc(74px + env(safe-area-inset-bottom));width:auto!important;max-width:none!important;max-height:none!important;height:auto!important;zoom:1!important;margin:0!important;padding:0!important;border-radius:0!important;box-shadow:none!important;background:#2c1a55 radial-gradient(circle at 50% 30%,#4a2f86,#2c1a55 75%)!important;animation:none!important;display:flex;flex-direction:column;overflow:hidden!important;will-change:transform}
html body #modal.pg.pst #mbox{bottom:0}
html body #modal.pg #mbox::before,html body #modal.pg #mbox::after,#modal.pg .mSpark,#mbox:has(.phd)>.mCrown{display:none!important}
.pgh{position:relative;flex:none;padding:calc(env(safe-area-inset-top) + 15px) 60px 14px;background:linear-gradient(#5a2aa0,#43197f);border-bottom:4px solid #f0b93a;box-shadow:0 3px 0 #7a4a08,0 8px 14px rgba(10,0,30,.35);z-index:2;font:800 31px/1.05 Barlow,sans-serif;color:#fff3cf;-webkit-text-stroke:7px #7a3a06;paint-order:stroke fill;text-align:center}
html body #mbox .pgh button{position:absolute!important;right:12px;bottom:9px;width:44px!important;height:44px;min-width:0!important;margin:0!important;padding:0!important;border-radius:50%!important;font-size:21px!important;background:linear-gradient(#ff7a6a,#d02a28)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.5),0 0 0 3px #fff3d0,0 0 0 5px #7c1113!important;-webkit-text-stroke:0}
.pgs{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:18px 14px 34px}
.pgc{max-width:460px;margin:0 auto;padding:16px 14px;border-radius:22px;background:linear-gradient(#fffaf0,#fbe8c2);box-shadow:inset 0 0 0 3px #f0b93a,0 0 0 3px #7a4a08,0 6px 0 2px rgba(20,0,50,.35);text-align:center;color:#5a2a00}
.pgc .albG,.pgc .cupL,.pgc .pbody,.pgc .tMem,.pgc .tL,.pgc>div{max-height:none!important}
.pgi{display:flex;align-items:center;justify-content:center;gap:12px;max-width:460px;margin:0 auto 14px}.pgi img{height:112px;filter:drop-shadow(0 6px 5px rgba(10,0,30,.45))}.pgi p{flex:0 1 210px;margin:0!important;padding:12px 14px;border-radius:18px;background:#fff8e6;box-shadow:0 0 0 3px #7a4a08,0 5px 0 rgba(20,0,50,.35);font:800 16px/1.2 Barlow,sans-serif!important;color:#4a1a7a!important;text-align:center}
.pgc .dq{padding:12px!important;margin:0 0 10px!important;border-radius:16px;background:#f3dfb4!important;box-shadow:inset 0 3px 0 rgba(120,70,0,.16)}.pgc .dqb{height:20px!important;background:#5a2405!important;border-radius:10px!important}.pgc .dqb i{background:linear-gradient(#b4f27a,#3fb52c)!important;border-radius:10px}.pgc .dqb span{color:#fff!important;font-size:13px!important;line-height:20px!important;-webkit-text-stroke:3px #5a2405;paint-order:stroke fill}.pgc .dqt{font-size:17px!important}.pgc .dq em{font-size:18px!important}
.pgc .cupL{background:none!important;padding:0!important;overflow:visible!important;margin-top:10px!important}.pgc .cr{padding:12px 14px!important;margin:0 0 8px!important;border:0!important;border-radius:14px!important;background:#f3dfb4!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 3px 0 rgba(150,95,20,.35)}.pgc .cr.me{background:linear-gradient(#a4ea5c,#5cc33c)!important}.pgc .cr b{color:#7a3a06!important;font-size:19px!important}.pgc .cr span{color:#4a2208!important;font-size:17px!important}.pgc .cr em{color:#fff!important;font-style:normal;font-weight:800;background:#6330b8;border-radius:10px;padding:4px 10px}html body #modal.pg #mbox button{animation:none!important}
@media (min-width:700px){.pgc,.pgi{max-width:600px;zoom:1.15}}
html body #mbox>h2.phd{margin:-44px -34px 14px;padding:16px 46px 14px!important;font-size:29px!important;color:#fff!important;line-height:1.05}
html body #modal:not(.pg):has(>#mbox>.phd){align-items:center!important;padding-top:40px!important}html body #modal:not(.pg)>#mbox:has(>.phd){margin:auto!important;align-self:center}
`; document.head.appendChild(css);
  document.body.appendChild(nav); const ct = nav.querySelector('.nvC'), ci = ct.querySelector('img'), sp = document.createElement('span'); ct.prepend(sp); sp.appendChild(ci); ct.classList.add('act');

  const P = {
    q: { i: 0, id: 'metQ', t: ['Görevler', 'Quests'], re: /Günlük Görevler|Daily (Quests|Tasks|Missions)/i, im: 'sultan_joy', s: ['Görevleri bitir, sandığı kap Sultanım!', 'Finish your quests and claim the chest!'] },
    c: { i: 1, id: 'metC', t: ['Padişah Kupası', 'Sultan\'s Cup'], re: /Padişah Kupası(?! Ödülü)|Sultan'?s? Cup(?! (Prize|Reward))/i, im: 'sultan_win', s: ['Bölüm kazan, zirveye çık!', 'Win levels and climb to the top!'] },
    t: { i: 3, id: 'metT', t: ['Lonca', 'Guild'], re: /ttl_lonca|class="tHead"/, im: 'sultan_joy', s: ['Birlikte oyna, can paylaş!', 'Play together, share lives!'] },
    a: { i: 4, id: 'metA', t: ['Albüm', 'Album'], re: /ttl_album/ },
    p: { st: 1, t: ['Profil', 'Profile'], re: /ttl_profil/, fn: () => MET.profile('p') },
    s: { st: 1, t: ['Ayarlar', 'Settings'], re: /ttl_ayarlar/, fn: () => openSet() } };
  let cur = null, want = null, prev = null, ghost = null, shut = {}, quiet = 0;
  const M = $('modal'), B = $('mbox'), home = () => H.classList.contains('on') && !($('tipS') && $('tipS').classList.contains('sh')) && !pal.classList.contains('map'), E = 'cubic-bezier(.22,.85,.3,1)', D = 380;
  const act = k => { nav.querySelectorAll('.act').forEach(e => e.classList.remove('act')); const e = k ? $(P[k].id) : ct; e && e.classList.add('act'); };
  const kill = () => { if (ghost) { ghost.remove(); ghost = null; } };
  const slide = (els, a, b) => els.forEach(e => e.animate([{ transform: `translateX(${a}%)` }, { transform: `translateX(${b}%)` }], { duration: D, easing: E }));
  const copy = () => { kill(); const g = M.cloneNode(true), sc = M.querySelector('.pgs'); g.classList.add('gh', 'on'); g.classList.remove('off'); document.body.appendChild(g); if (sc) g.querySelector('.pgs').scrollTop = sc.scrollTop; ghost = g; return g; };
  const base = window.modal, bc = window.closeModal;
  window.modal = modal = function (h) {
    const s = String(h).slice(0, 260), k = home() && Object.keys(P).find(x => P[x].re.test(s));
    if (!k) { if (cur && M.classList.contains('pg') && home()) copy(); M.classList.remove('pg', 'pst'); const r = base.apply(this, arguments); const f = B.firstElementChild; if (f && f.tagName === 'H2' && home()) f.classList.add('phd'); return r; }
    const X = P[k];
    if (!X.st && want !== k && cur !== k && (cur || Date.now() - (shut[k] || 0) < 9000)) return; // gec gelen sunucu cevabi baska sayfayi ezmesin
    const from = cur, same = from === k, sc = same && B.querySelector('.pgs') ? B.querySelector('.pgs').scrollTop : 0, vis = M.classList.contains('pg') && M.classList.contains('on');
    if (!same && from && vis && !X.st) copy(); else if (same || X.st) kill();
    if (X.st && from && !P[from].st) prev = from; if (from && !same) shut[from] = Date.now();
    const r = base.apply(this, arguments); cur = k; want = null; M.classList.remove('off'); M.classList.add('pg'); M.classList.toggle('pst', !!X.st);
    const f = B.firstElementChild; if (f && (f.tagName === 'H2' && !f.closest('.tHead') || /^mttl$/i.test(f.className))) f.remove();
    B.querySelectorAll('button').forEach(b => { if (/^\s*closeModal\(\);?\s*$/.test(b.getAttribute('onclick') || '')) b.remove(); });
    const c = document.createElement('div'); c.className = 'pgc'; while (B.firstChild) c.appendChild(B.firstChild);
    B.innerHTML = `<div class="pgh">${T(...X.t)}${X.st ? `<button onclick="closeModal()" aria-label="${T('Kapat', 'Close')}">✕</button>` : ''}</div><div class="pgs">${X.im ? `<div class="pgi"><img src="img/${X.im}.png" alt=""><p>${T(...X.s)}</p></div>` : ''}</div>`; const S = B.querySelector('.pgs'); S.appendChild(c);
    if (same) S.scrollTop = sc;
    else if (X.st) { B.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 130 }); S.animate([{ transform: 'translateY(46px)' }, { transform: 'translateY(-5px)', offset: .7 }, { transform: 'none' }], { duration: 330, easing: 'ease-out' }); }
    else { act(k); const a = from && !P[from].st ? P[from].i : 2, d = X.i > a ? 1 : -1; if (quiet) kill(); else { slide([B], d * 100, 0); if (from && ghost) { const g = ghost; ghost = null; slide([g.querySelector('#mbox')], 0, -d * 100); setTimeout(() => g.remove(), D - 20); } else if (!from) slide([pal, H], 0, -d * 100); } }
    return r; };
  const goHomeTab = () => { if (!cur) return; const X = P[cur]; shut[cur] = Date.now(); const st = X.st, d = st ? 0 : X.i > 2 ? 1 : -1; act(null); const pg = M.classList.contains('pg'); if (pg && !st) { const g = copy(); ghost = null; g.style.zIndex = 9; slide([g.querySelector('#mbox')], 0, d * 100); slide([pal, H], -d * 100, 0); setTimeout(() => g.remove(), D - 20); M.classList.remove('on', 'pg', 'pst'); } else { kill(); bc(); setTimeout(() => { if (!cur) M.classList.remove('pg', 'pst'); }, 180); } cur = prev = want = null; };
  window.closeModal = () => {
    if (!cur) return bc();
    if (!home()) { cur = prev = want = null; kill(); act(null); M.classList.remove('pg', 'pst'); return bc(); }
    if (!M.classList.contains('pg')) { const k = cur; bc(); setTimeout(() => { if (cur !== k || M.classList.contains('on')) return; if (!home()) return window.closeModal(); quiet = 1; try { P[k].fn(); } finally { quiet = 0; } }, 30); return; }
    if (P[cur].st && prev) { const k = prev; prev = null; cur = null; want = k; quiet = 1; act(k); try { P[k].fn(); } finally { quiet = 0; } return; }
    goHomeTab(); };
  if (window.SM) { window.SM.modal = window.modal; window.SM.closeModal = window.closeModal; }
  // sekme dugmeleri
  const hook = () => { let n = 0; for (const k of ['q', 'c', 't', 'a']) { const e = $(P[k].id); if (!e) continue; n++; if (e.dataset.pg) continue; e.dataset.pg = 1; if (e.parentNode !== nav) nav.appendChild(e); e.style.order = P[k].i; const o = e.onclick; P[k].fn = () => o.call(e); e.onclick = () => { if (cur === k && M.classList.contains('pg')) return; want = k; o.call(e); }; } return n === 4; };
  ct.style.order = 2; ct.onclick = () => { if (cur) { SND.click(); goHomeTab(); } }; const hk = setInterval(() => { if (hook()) clearInterval(hk); }, 200); hook();
  // bolume girerken acik sayfa kalmasin
  const sl = window.startLevel; window.startLevel = startLevel = function () { cur = prev = want = null; kill(); act(null); return sl.apply(this, arguments); }; if (window.SM) window.SM.startLevel = window.startLevel;
  window.__pg = () => cur;
})();
