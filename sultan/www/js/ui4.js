// Sultan Match - sade ana ekran, alt menü, bölüm öncesi ve kazanma pencereleri
(function () {
  const $ = i => document.getElementById(i), T = (a, b) => (window.LANG === 'en' ? b : a), H = $('home'), pal = $('pal');
  const css = document.createElement('style'); css.textContent = `
:root{--nav:74px;--sb:env(safe-area-inset-bottom)}
#nav{position:absolute;left:0;right:0;bottom:0;height:calc(var(--nav) + var(--sb));z-index:6;display:flex;background:linear-gradient(#5a2aa0,#3a1573);border-top:4px solid #f0b93a;box-shadow:0 -3px 0 #7a4a08,inset 0 3px 0 rgba(255,255,255,.18);padding:0 4px var(--sb);box-sizing:border-box}
#pal.map #nav,#pal.map #navAv{display:none}
html body #nav .metB,html body #nav .nvC{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;flex:1 1 0;width:auto!important;min-width:0;height:100%!important;border:0!important;background:none!important;padding:0;display:flex;align-items:center;justify-content:center!important;border-radius:0!important;box-shadow:inset -2px 0 0 rgba(20,0,60,.35)!important}
html body #nav .metB span{width:52px;height:52px;animation:none!important;filter:drop-shadow(0 3px 2px rgba(20,0,50,.5))}
#nav .metB b:not(.bd){display:none}#nav .metB .bd{top:6px!important;right:10px!important}
html body #nav .nvC{flex:1.7 1 0;background:linear-gradient(#8a4fe0,#6330b8)!important;flex-direction:column;justify-content:flex-end!important;padding-bottom:8px}
#nav .nvC img{position:absolute;left:50%;bottom:26px;width:80px;height:80px;transform:translateX(-50%);filter:drop-shadow(0 4px 3px rgba(20,0,50,.5))}#nav .nvC b{position:relative;font:800 16px/1 Barlow,sans-serif;color:#fff;-webkit-text-stroke:4px #33105f;paint-order:stroke fill}
#navAv{position:absolute;left:8px;top:calc(env(safe-area-inset-top) + 8px);width:54px;height:54px;border:0;padding:0;z-index:4;border-radius:14px;background:linear-gradient(#ffd976,#d98c1a);box-shadow:0 0 0 2px #7a4a08,0 4px 0 1px rgba(60,20,0,.5)}
#navAv canvas,#navAv img{position:absolute;inset:4px;width:46px;height:46px;border-radius:11px;background:linear-gradient(#4a90e2,#2554a8);object-fit:cover}
html body #homeTop{padding-left:72px;padding-right:46px;width:100%!important;max-width:560px;justify-content:space-between;gap:12px}
html body #homeTop .chip{flex:1 1 0!important;margin:0 0 0 6px!important;height:32px;padding:0 6px 0 26px!important;box-sizing:border-box;background:linear-gradient(#fffaf0,#ffe9c4)!important;border:0!important;border-radius:10px!important;box-shadow:0 0 0 2px #7a4a08,0 3px 0 1px rgba(60,20,0,.45)!important;filter:none!important;position:relative;justify-content:center}
html body #homeTop .chip .ci{position:absolute!important;left:-12px;top:50%;width:38px!important;height:38px!important;transform:translateY(-50%);margin:0!important}
html body #homeTop .chip span{color:#4a2208!important;text-shadow:none!important;font-weight:800}
#pal #palTop{display:none}
html body #home #play,html body #palCard{position:fixed!important;bottom:calc(var(--sb) + var(--nav) + 18px)!important;height:78px!important;margin:0!important;box-sizing:border-box;border-image:none!important;border:0!important;border-radius:20px!important;transform:none;filter:none!important;animation:none!important}
html body #home #play{left:12px;width:calc(50vw - 20px);min-width:0!important;padding:0!important;font-size:27px;background:linear-gradient(#a4ea5c,#48b92e 52%,#2f9a20)!important;box-shadow:inset 0 4px 0 rgba(255,255,255,.55),inset 0 -6px 0 rgba(10,70,0,.3),0 0 0 3px #1f6a14,0 0 0 7px #f0b93a,0 0 0 9px #7a4a08,0 9px 0 8px rgba(40,15,0,.35)!important;color:#fff;-webkit-text-stroke:5px #1f6a14;paint-order:stroke fill}
#home #play::after,#home #play::before{display:none!important}
html body #home #play:active,html body #palCard:active{transform:scale(.95)}
html body #palCard{left:auto!important;right:12px;width:calc(50vw - 20px)!important;cursor:pointer;padding:8px 10px!important;display:grid!important;grid-template-columns:1fr auto;grid-template-rows:1fr auto;gap:4px 6px;align-items:center;background:linear-gradient(#ffc95a,#f98f1c 52%,#e57410)!important;box-shadow:inset 0 4px 0 rgba(255,255,255,.55),inset 0 -6px 0 rgba(120,40,0,.28),0 0 0 3px #9a4604,0 0 0 7px #f0b93a,0 0 0 9px #7a4a08,0 9px 0 8px rgba(40,15,0,.35)!important}
html body #palTask{font:800 15px/1.05 Barlow,sans-serif!important;color:#fff!important;-webkit-text-stroke:4px #8a3a00;paint-order:stroke fill;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-align:left;padding:2px}
html body #palDo{background:none!important;box-shadow:none!important;padding:0!important;font:800 22px Barlow,sans-serif!important;color:#fff!important;-webkit-text-stroke:5px #8a3a00;paint-order:stroke fill;border-radius:0!important}#palDo img{width:34px!important;height:34px!important}#palDo[data-go]{font-size:14px!important}
#palCard .pb{grid-column:1/3;position:relative;height:18px;border-radius:9px;background:#5a2405;overflow:hidden;box-shadow:inset 0 2px 0 rgba(0,0,0,.35)}#palCard .pb #palBar{position:absolute;inset:3px;margin:0;width:auto;height:auto;border:0;background:none;border-radius:7px}#palCard .pb i{border-radius:7px;background:linear-gradient(#b4f27a,#3fb52c)}#palCard .pb b{position:absolute;inset:0;text-align:center;font:800 13px/18px Barlow,sans-serif;color:#fff;-webkit-text-stroke:3px #5a2405;paint-order:stroke fill}
html body #palMapBtn{left:auto!important;right:8px!important;top:calc(env(safe-area-inset-top) + 66px)!important;bottom:auto!important;width:58px!important;height:66px!important;transform:none!important}#palMapBtn span{width:54px!important;height:54px!important;animation:none!important}
html body #festB{top:calc(env(safe-area-inset-top) + 74px)!important}
html body #palTalk{bottom:calc(var(--sb) + var(--nav) + 116px)!important}
@media (min-width:700px){html body #home #play,html body #palCard{height:78px!important}html body #palCard{zoom:1.35;bottom:calc(var(--sb) + 73px)!important}html body #home #play{bottom:calc(var(--sb) + 73px)!important}}
@media (min-width:600px){html body #home #play{left:calc(50% - 272px)!important;width:260px!important;font-size:30px!important;transform:none!important}html body #palCard{right:calc(50% - 272px)!important;width:260px!important;transform:none!important}html body #homeTop{margin:0 auto}}
/* pencereler */
@media (max-height:760px){#mbox.wn .msul{display:none!important}#mbox.wn .wst{zoom:.68;margin-bottom:4px}#mbox.wn .wrw{margin-bottom:8px;gap:6px}html body #mbox.wn .adb{margin:-6px auto -8px!important;transform:scale(.76)}html body #mbox.wn button.big{padding:12px 10px!important;font-size:25px!important}html body #mbox.wn{padding-bottom:12px!important}}
#mbox:has(.phd)::before,#mbox:has(.phd)::after{display:none!important}#modal:has(.phd){align-items:center!important}#nav .bd:empty{display:none!important}
#mbox.wn .rwt,#mbox.wn .chestBar{display:none!important}#mbox.wn .wrw>*{margin:0!important}#mbox.wn .wrw>p{font:800 19px/1 Barlow,sans-serif!important;color:#5a2a00!important;background:#f3dfb4;padding:8px 14px;border-radius:12px}
html body #mbox.wn .adb{transform:scale(.86);margin:0 auto!important}
.pgo{display:flex;justify-content:center;gap:12px;margin:4px 0 18px;padding:14px 10px 10px;border-radius:18px;background:#f3dfb4;box-shadow:inset 0 3px 0 rgba(120,70,0,.22)}.pgo div{position:relative;width:70px;height:74px}.pgo canvas{width:66px;height:66px}.pgo b{position:absolute;right:-2px;bottom:0;font:800 23px/1 Barlow,sans-serif;color:#fff;-webkit-text-stroke:5px #4a1a7a;paint-order:stroke fill}
.phd{margin:-44px -34px 14px;padding:14px 10px 13px;border-radius:24px 24px 14px 14px;background:linear-gradient(#7a3cc8,#4a1f8c);box-shadow:inset 0 0 0 4px #f0b93a,0 0 0 3px #7a4a08,0 5px 0 rgba(60,20,0,.3);font:800 34px/1 Barlow,sans-serif;color:#fff;-webkit-text-stroke:6px #33105f;paint-order:stroke fill}.phd.h1{background:linear-gradient(#e0474a,#8e1230)}.phd small{display:block;font:800 15px/1 Barlow,sans-serif;margin-top:5px;color:#ffe08a;-webkit-text-stroke:4px #4a0a18;paint-order:stroke fill}
.pti{font:800 20px/1 Barlow,sans-serif!important;color:#6b3a10!important;margin:0 0 8px!important}
html body #mbox button.big{display:block;width:min(230px,80%);margin:4px auto 6px!important;padding:17px 10px!important;font-size:29px!important}
html body #mbox .pX{position:absolute!important;right:-20px;top:-26px;width:46px!important;height:46px;min-width:0!important;padding:0!important;margin:0!important;border-radius:50%!important;font-size:22px!important;z-index:5;background:linear-gradient(#ff7a6a,#d02a28)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.5),0 0 0 3px #fff3d0,0 0 0 5px #7c1113!important}
.wst{position:relative;width:210px;height:190px;margin:-2px auto 6px}.wst svg{position:absolute;left:0;bottom:0;width:210px}.wst .gl{position:absolute;left:50%;top:44%;width:260px;height:260px;margin:-130px;background:radial-gradient(closest-side,rgba(255,214,90,.75),rgba(255,214,90,0))}.wst img{position:absolute;left:43px;top:0;width:124px;height:124px;object-fit:contain;animation:wsD .55s .35s cubic-bezier(.3,1.35,.5,1) both;filter:drop-shadow(0 6px 3px rgba(80,30,0,.35))}@keyframes wsD{from{transform:scale(3.1) rotate(-50deg);opacity:0}30%{opacity:1}}
html body #mbox.wn .stars2{margin:2px 0 4px}html body #mbox.wn .stars2 img{width:30px!important;height:30px!important;margin:0!important}
.wrw{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 14px}.wrw span{display:inline-flex;align-items:center;gap:3px;padding:4px 11px 4px 6px;border-radius:12px;background:#f3dfb4;font:800 18px/1 Barlow,sans-serif;color:#5a2a00}.wrw img{width:30px!important;height:30px!important;object-fit:contain;margin:0!important}
`; document.head.appendChild(css);

  // ---------- alt menü: görevler | kupa | saray | lonca | albüm
  const nav = document.createElement('div'); nav.id = 'nav'; nav.innerHTML = `<button class="nvC"><img src="img/btn_harita.png" alt=""><b>${T('Saray', 'Palace')}</b></button>`; pal.appendChild(nav);
  const ORD = ['metQ', 'metC', '', 'metT', 'metA'];
  const place = () => { let k = 0; ORD.forEach((id, i) => { const e = id ? $(id) : nav.querySelector('.nvC'); if (!e) return; k++; if (!e.isConnected || e.parentNode !== nav || +e.style.order !== i) { e.style.order = i; nav.appendChild(e); } }); const p = $('metP'); if (p) p.style.display = 'none'; return k === 5 && p; };
  const tm = setInterval(() => { if (place()) clearInterval(tm); }, 150); place();
  const av = document.createElement('button'); av.id = 'navAv'; av.setAttribute('aria-label', T('Profil', 'Profile')); av.innerHTML = '<canvas width="138" height="138"></canvas>'; av.onclick = () => { const p = $('metP'); p && p.click(); }; H.appendChild(av);
  const pa = () => { if (typeof SIMG === 'undefined' || !SIMG.sultan) return setTimeout(pa, 300); const im = SIMG.sultan, g = av.firstChild.getContext('2d'), w = 138 * 1.15; g.clearRect(0, 0, 138, 138); g.drawImage(im, (138 - w) / 2, 8, w, w * im.naturalHeight / im.naturalWidth); }; pa();

  // ---------- turuncu bölge düğmesi
  const card = $('palCard'), pb = document.createElement('div'); pb.className = 'pb'; pb.appendChild($('palBar')); pb.insertAdjacentHTML('beforeend', '<b></b>'); card.appendChild(pb);
  const cnt = () => { const m = /(\d+\/\d+)\s*$/.exec($('palName').textContent); pb.lastChild.textContent = m ? m[1] : ''; }; new MutationObserver(cnt).observe($('palName'), { childList: true, characterData: true, subtree: true }); cnt();
  card.addEventListener('click', e => { if (!e.target.closest('#palDo')) $('palDo').click(); });

  // ---------- bölüm öncesi pencere
  const LV = [['hammer', 5], ['dagger', 8], ['cannon', 12], ['shuffle', 15]], NM = { hammer: ['Çekiç', 'Hammer'], dagger: ['Hançer', 'Dagger'], cannon: ['Top', 'Cannon'], shuffle: ['Karıştır', 'Shuffle'] };
  const strip = () => { const n = SV.lvl, i = LV.findIndex(x => n <= x[1] - 1); if (i < 0) return ''; const [k, L] = LV[i], p = i ? LV[i - 1][1] : 1, d = L - n; return `<div class="nxB"><img src="img/i_${k}.png" alt=""><div>${T(`${d} bölüm geç, ${NM[k][0]} açılsın!`, `Beat ${d} level${d > 1 ? 's' : ''} to unlock ${NM[k][1]}!`)}<s><i style="width:${Math.max(6, (n - p) / (L - p) * 100)}%"></i></s></div></div>`; };
  window.preLevel = () => { const n = SV.lvl, L = levelDef(n); modal(`<div class="phd ${L.hard ? 'h1' : ''}">${T('Bölüm', 'Level')} ${n}${L.hard ? `<small>${L.hard === 2 ? T('Süper Zor', 'Super Hard') : T('Zor', 'Hard')}</small>` : ''}</div><button class="pX" onclick="closeModal()" aria-label="${T('Kapat', 'Close')}">✕</button><p class="pti">${T('Hedef', 'Goal')}</p><div class="pgo">${L.goals.map(g => `<div><canvas width="132" height="132"></canvas><b>${g.n}</b></div>`).join('')}</div><button class="big" onclick="SND.click();startLevel(${n})">${T('Oyna', 'Play')}</button>${strip()}`);
    document.querySelectorAll('#mbox .pgo canvas').forEach((c, i) => { const s = goalSpr(L.goals[i]); s && c.getContext('2d').drawImage(s, 0, 0, 132, 132); }); };
  $('play').onclick = () => { SND.click(); if (SV.lvl < 2) startLevel(SV.lvl); else window.preLevel(); };

  // ---------- kazanma penceresi: yastıkta tek yıldız, tek ana düğme
  const CUSH = '<svg viewBox="0 0 210 84"><path d="M20 26q-10 26 2 46 82 14 166 0 12-20 2-46-84-22-170 0z" fill="#7e1030"/><path d="M20 22q-9 24 2 42 82 13 166 0 12-18 2-42-84-22-170 0z" fill="#d42a4c"/><path d="M34 24q70-16 142 0-30 16-71 16T34 24z" fill="#f0607a" opacity=".75"/><path d="M22 60q82 14 166 0" fill="none" stroke="#7a4a08" stroke-width="9" stroke-linecap="round"/><path d="M22 60q82 14 166 0" fill="none" stroke="#f0b93a" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 4"/><g fill="#f0b93a" stroke="#7a4a08" stroke-width="2.500"><circle cx="20" cy="60" r="7"/><path d="M15 66h10l4 15H11z"/><circle cx="190" cy="60" r="7"/><path d="M185 66h10l4 15h-18z"/></g></svg>';
  const md = window.modal; window.modal = modal = function (h) { const r = md.apply(this, arguments), M = $('mbox'); M.classList.remove('wn');
    if (typeof h === 'string' && h.includes('data-an="win"') && h.includes('stars2')) { M.classList.add('wn');
      const st = M.querySelector('.stars2'); st.insertAdjacentHTML('afterend', `<div class="wst"><i class="gl"></i>${CUSH}<img src="img/i_star.png" alt=""></div><div class="wrw"></div>`);
      const btns = [...M.querySelectorAll('button')], go = btns.find(b => /goHome/.test(b.getAttribute('onclick') || '')), nx = btns.find(b => /nextLevel/.test(b.getAttribute('onclick') || '')); if (nx) nx.remove(); const w = M.querySelector('.wrw'); [...M.children].forEach(e => { if (e.tagName === 'P' && !e.classList.contains('rwt') || e.classList.contains('rw') || e.classList.contains('rws')) w.appendChild(e); }); if (go) { go.textContent = T('Devam', 'Continue'); go.className = 'big'; M.querySelector('.wrw').after(go); }
    } return r; };
  if (window.SM) window.SM.modal = window.modal;
})();
