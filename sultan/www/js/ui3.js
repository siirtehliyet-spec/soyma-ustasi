'use strict';
// ================= Sade oyun ekranı: üst kartlar, madalyon araçlar, ayar menüsü, yükleme yönergeleri =================
(() => {
  const $ = id => document.getElementById(id), T = (t, e) => window.LANG === 'en' ? e : t;
  const css = document.createElement('style'); css.textContent = `
#curtain{display:none!important}
.bgImg2.areaBg,body.tod-night .bgImg2.areaBg,body.tod-dusk .bgImg2.areaBg{filter:none!important;animation:none!important}
body.tod-night .bgImg2.areaBg::after{content:"";position:absolute;inset:0;background:rgba(12,14,70,.42)}
body:has(#game.on) #bgL::after{display:none!important}
body.hardLv #boardWrap{filter:none!important}
#modal{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(14,4,34,.72)!important}
#game{padding-top:calc(max(env(safe-area-inset-top),6px) + 9px)!important}#hud{position:relative;align-items:stretch!important;gap:9px!important;margin-bottom:16px!important;z-index:3}
#hud::before,#boosters::before{content:"";position:absolute;left:-60vw;right:-60vw;z-index:-1;background:linear-gradient(#3a1470,#5b2a9c)}
#hud::before{top:-240px;bottom:-9px;border-bottom:4px solid #f0b93a;box-shadow:0 2px 0 #8a5a10,0 8px 18px rgba(10,0,40,.45)}
#hud #avatar{order:2;width:92px!important;height:104px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 104' preserveAspectRatio='none'%3E%3Cpath d='M46 5C52 16 87 24 87 54V93q0 6-6 6H11q-6 0-6-6V54C5 24 40 16 46 5z'/%3E%3C/svg%3E") 0 0/100% 100%;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 104' preserveAspectRatio='none'%3E%3Cpath d='M46 5C52 16 87 24 87 54V93q0 6-6 6H11q-6 0-6-6V54C5 24 40 16 46 5z'/%3E%3C/svg%3E") 0 0/100% 100%;object-fit:cover}
#avArch{position:absolute;left:50%;top:0;width:92px;height:104px;transform:translateX(-50%);z-index:2;pointer-events:none;overflow:visible;filter:drop-shadow(0 3px 0 rgba(60,20,0,.45))}
#hud #goals,#hud #movesBox{order:1;flex:1 1 0!important;width:auto!important;min-width:0;height:104px!important;border:0!important;border-image:none!important;border-radius:15px!important;background:linear-gradient(#f4e6c6,#fffaea 60%)!important;box-shadow:inset 0 0 0 3px #d9b36a,inset 0 7px 10px rgba(120,70,10,.22),0 0 0 3px #2a0b57,0 5px 0 3px #22084a!important;padding:32px 6px 6px!important;filter:none!important;display:flex!important;align-items:center;justify-content:center;gap:4px 8px!important;flex-wrap:wrap;align-content:center}
#hud #movesBox{order:3}
#hud #goals::before,#hud #movesBox::before{content:"";position:absolute;left:-7px;right:-7px;top:-6px;height:33px;border-radius:12px 12px 9px 9px/14px 14px 7px 7px;background:linear-gradient(#1fb3a6,#0b7f7c);box-shadow:inset 0 2px 0 #7ff0e0,inset 0 0 0 2px #f0b93a,0 3px 0 #06504f}
#hud .lbi{top:0!important;height:20px!important}
#hud .goal{position:relative;display:block!important;width:44px;height:44px;margin:0!important;background:none!important}
#hud .goal canvas{width:44px!important;height:44px!important;display:block}
#hud .goal span{position:absolute;right:-5px;bottom:-5px;font:800 18px/1 Barlow,sans-serif;color:#fff;-webkit-text-stroke:4px #3a1470;paint-order:stroke fill;text-shadow:none}
#hud .goal.ok span{color:#7dff6a}
#hud #goals.n1 .goal,#hud #goals.n1 .goal canvas{width:58px!important;height:58px!important}#hud #goals.n1 .goal span{font-size:23px}
#hud #goals.n3 .goal,#hud #goals.n3 .goal canvas{width:33px!important;height:33px!important}#hud #goals.n3{gap:0 3px!important;flex-wrap:nowrap;padding-left:4px!important;padding-right:4px!important}#hud #goals.n3 .goal{height:auto!important}#hud #goals.n3 .goal span{position:static;display:block;text-align:center;font-size:17px;margin-top:-3px;-webkit-text-stroke-width:4px}
#hud #goals.n4 .goal,#hud #goals.n4 .goal canvas{width:30px!important;height:30px!important}#hud #goals.n4 .goal span{font-size:13px;-webkit-text-stroke-width:3px}#hud #goals.n4{gap:4px 16px!important}
#hud #moves{font:800 46px/1 Barlow,sans-serif;color:#fff;-webkit-text-stroke:7px #3a1470;paint-order:stroke fill;filter:drop-shadow(0 3px 0 rgba(58,20,112,.35))}
#hud #movesBox.low #moves{-webkit-text-stroke-color:#c21a3a}
#boosters{position:relative;gap:0!important;justify-content:space-evenly;width:100%;padding:0 6px;box-sizing:border-box;margin:14px 0 calc(env(safe-area-inset-bottom) + 12px)!important;z-index:3}
#boosters::before{top:26px;bottom:-240px;border-top:4px solid #f0b93a;box-shadow:0 -2px 0 #8a5a10}
#boosters button,#boosters button.bx{width:64px!important;height:64px!important;border-radius:50%!important;border:3px solid #f0b93a!important;background:radial-gradient(circle at 50% 28%,#25c4b4,#0a7c79 70%)!important;box-shadow:0 0 0 3px #2a0b57,0 5px 0 3px #1c0640,inset 0 3px 2px rgba(255,255,255,.45),inset 0 -5px 8px rgba(0,40,50,.4)!important;animation:none!important}
#boosters button img{width:44px!important;height:44px!important;margin:0!important}
#boosters button.on{box-shadow:0 0 0 4px #fff,0 0 20px 8px #ffd24a!important}
#boosters button b{top:auto!important;bottom:-7px!important;right:-5px!important;font-size:14px!important;line-height:19px!important;min-width:19px!important;background:#e0334a!important}
#boosters button.lk{background:radial-gradient(circle at 50% 28%,#8a6bc4,#4a2690 72%)!important}
#boosters button.lk>img,#boosters button.lk>b{display:none}
#boosters button .lkI{display:none;flex-direction:column;align-items:center;gap:0}
#boosters button.lk .lkI{display:flex}#boosters button .lkI img{width:27px!important;height:33px!important}
#boosters .lkI i{font:800 11px/1 Barlow,sans-serif;color:#fff;margin-top:1px;white-space:nowrap}
#boosters button.bx{background:radial-gradient(circle at 50% 28%,#7a4bd0,#3a1470 72%)!important}
#boosters .gear{width:38px;height:38px}
html body #modal #mbox{border:0!important;border-image:none!important;border-radius:28px!important;background:linear-gradient(#fffdf4,#fbeccb)!important;box-shadow:inset 0 0 0 4px #f0b93a,inset 0 8px 14px rgba(150,90,10,.16),0 0 0 7px #5b2a9c,0 0 0 11px #f0b93a,0 0 0 13px #7a4a08,0 22px 30px 8px rgba(10,0,40,.45)!important;padding:30px 24px 22px!important;margin-top:26px!important}
body #modal #mbox:not(.sul)::before{top:-46px!important}
body #mbox button.primary,body #mbox button.alt,body #mbox button.gray,body #mbox button.setI,body #mbox button:not([class]){border:0!important;border-image:none!important;border-radius:18px!important;background:linear-gradient(#9be85a,#46b82e 52%,#2f9a20)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -5px 0 rgba(10,70,0,.32),0 0 0 3px #1f6a14,0 6px 0 2px rgba(20,60,10,.55)!important;color:#fff!important;text-shadow:0 2px 0 rgba(0,50,0,.55)!important;padding:12px 28px 14px!important;margin:10px auto 13px!important;filter:none!important}
body #mbox button.primary{background:linear-gradient(#ffc24a,#f98a16 52%,#e06c08)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.6),inset 0 -5px 0 rgba(120,40,0,.32),0 0 0 3px #9a4604,0 6px 0 2px rgba(90,40,0,.5)!important;text-shadow:0 2px 0 rgba(110,40,0,.6)!important}
body #mbox button.alt:not(.primary){background:linear-gradient(#ff7a6a,#e0332e 52%,#b81f20)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.5),inset 0 -5px 0 rgba(90,0,0,.32),0 0 0 3px #7c1113,0 6px 0 2px rgba(80,0,0,.5)!important;text-shadow:0 2px 0 rgba(90,0,0,.6)!important}
body #mbox button.gray{background:linear-gradient(#b3a0d8,#8468ba 52%,#6b4ea6)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.45),inset 0 -5px 0 rgba(30,0,70,.28),0 0 0 3px #46307c,0 6px 0 2px rgba(40,20,80,.5)!important;text-shadow:0 2px 0 rgba(40,10,80,.6)!important}
.gfl{position:fixed;z-index:59;pointer-events:none;object-fit:contain;will-change:transform;filter:drop-shadow(0 0 8px rgba(255,215,90,.9))}
.qh{position:relative;width:132px;height:118px;margin:4px auto 8px}
.qh img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 5px 4px rgba(90,0,20,.35))}
.qh img:first-child{clip-path:polygon(0 0,50% 0,58% 25%,42% 45%,58% 66%,48% 100%,0 100%);transform:translateX(-7px) rotate(-6deg);animation:qhl 1.6s ease-in-out infinite alternate}
.qh img:last-child{clip-path:polygon(50% 0,100% 0,100% 100%,48% 100%,58% 66%,42% 45%,58% 25%);transform:translateX(7px) rotate(6deg);animation:qhr 1.6s ease-in-out infinite alternate}
@keyframes qhl{to{transform:translateX(-11px) rotate(-10deg)}}@keyframes qhr{to{transform:translateX(11px) rotate(10deg)}}
.qtx{font:800 21px/1.2 Barlow,sans-serif!important;color:#4a1a7a;margin:4px 0 10px!important}
.nxB{display:flex;align-items:center;gap:10px;margin:10px auto 2px;padding:7px 12px;border-radius:14px;background:linear-gradient(#4a1f8c,#33105f);box-shadow:inset 0 0 0 2px #f0b93a;color:#fff;font:800 13px/1.15 Barlow,sans-serif;text-align:left;width:min(250px,100%);box-sizing:border-box}
.nxB>img{width:38px;height:38px;object-fit:contain;flex:none}.nxB>div{flex:1}.nxB s{display:block;text-decoration:none;height:11px;border-radius:9px;background:#1c0640;margin-top:4px;overflow:hidden}.nxB s i{display:block;height:100%;background:linear-gradient(#9bf07a,#35b437);border-radius:9px}
#tipS{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;visibility:hidden;pointer-events:none;overflow:hidden}
#tipS.sh{visibility:visible;pointer-events:auto}
#tipS .dr{position:absolute;top:0;bottom:0;width:calc(50% + 1px);background:url(img/perde.webp) center/100% 100% no-repeat #7a0f26;will-change:transform;transition:transform .62s cubic-bezier(.55,.02,.3,1)}
#tipS .dL{left:0;transform-origin:0 0;transform:translateX(-14%) scaleX(.1) skewX(5deg)}
#tipS .dR{right:0;transform-origin:100% 0;background:none!important;transform:translateX(14%) scaleX(.1) skewX(-5deg)}
#tipS .dR::before{content:"";position:absolute;inset:0;background:url(img/perde.webp) center/100% 100% no-repeat #7a0f26;transform:scaleX(-1)}
#tipS.on .dr{transform:none;transition:transform .5s cubic-bezier(.35,.1,.25,1)}
#tipS .pv{position:absolute;left:-2%;top:0;width:104%;height:auto;transform:translateY(-105%);transition:transform .42s cubic-bezier(.4,0,.6,1);filter:drop-shadow(0 8px 8px rgba(30,0,10,.55))}
#tipS.on .pv{transform:none;transition:transform .45s cubic-bezier(.2,1.25,.4,1)}
#tipS .tc{position:absolute;left:50%;top:51%;width:min(350px,90vw);box-sizing:border-box;padding:30px 14px 22px;border-radius:28px;background:linear-gradient(#6a35b4,#3a1470);box-shadow:inset 0 0 0 4px #f0b93a,0 0 0 4px #7a4a08,0 18px 34px rgba(30,0,10,.6);display:flex;flex-direction:column;align-items:center;opacity:0;transform:translate(-50%,-50%) scale(.6);transition:opacity .15s,transform .32s cubic-bezier(.2,1.45,.4,1)}
#tipS.tx .tc{opacity:1;transform:translate(-50%,-50%)}
#tipS h2{margin:0 0 26px!important}#tipS p{margin:26px 0 0!important}#tipS .ld{position:static!important;margin-top:18px;font-size:17px!important;opacity:.85}
@media (max-width:374px){#tipS .tpR{zoom:.86}}
@media (prefers-reduced-motion:reduce){#tipS .dr,#tipS .pv{transition-duration:.01s!important}}
#modal.off{display:flex!important;pointer-events:none;animation:mdO .17s ease-in forwards}#modal.off #mbox{animation:mbO .17s ease-in forwards!important}
@keyframes mdO{to{opacity:0}}@keyframes mbO{to{transform:scale(.8)}}
#tipS h2{position:relative;margin:0 0 7vh;font:800 clamp(38px,12vw,60px)/1 Barlow,sans-serif;color:#fff3c4;-webkit-text-stroke:11px #8a3a00;paint-order:stroke fill;filter:drop-shadow(0 0 0 #f0b93a) drop-shadow(0 5px 0 #4a1a00);transform:rotate(-2deg);text-align:center;padding:0 12px}
#tipS .tpR{position:relative;display:flex;align-items:center;gap:12px}
#tipS .tpL{display:flex;flex-direction:column;align-items:center;gap:8px}
#tipS .tpC{width:86px;height:86px;border-radius:20px;background:#fff6dc;box-shadow:inset 0 0 0 7px #fff6dc,inset 0 0 0 60px #b79be6,0 6px 0 #b08a4a,0 10px 16px rgba(0,0,0,.35);display:grid;place-items:center;transform:rotate(-4deg)}
#tipS .tpC:last-child{transform:rotate(4deg)}#tipS .tpC canvas{width:64px;height:64px}
#tipS .tpC.sm{width:52px;height:52px;border-radius:13px;box-shadow:inset 0 0 0 4px #fff6dc,inset 0 0 0 60px #b79be6,0 4px 0 #b08a4a;transform:none!important}#tipS .tpC.sm canvas{width:42px;height:42px}
#tipS .tpG{display:grid;gap:4px}
#tipS .pl{font:800 44px/.8 Barlow,sans-serif;color:#fff6dc}
#tipS .ar{width:62px;height:46px;flex:none}
#tipS .bs{position:relative;width:148px;height:148px;display:grid;place-items:center;animation:tpP .8s cubic-bezier(.3,1.7,.5,1) .15s both}
#tipS .bs svg{position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);animation:tpS 14s linear infinite}
#tipS .bs canvas{position:relative;width:104px;height:104px}
#tipS p{position:relative;margin:6vh 0 0;width:min(320px,84vw);text-align:center;font:700 19px/1.3 Barlow,sans-serif;color:#fff}
#tipS .ld{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 7vh);font:800 23px/1 Barlow,sans-serif;color:#ffe9a8}
@keyframes tpP{from{transform:scale(.2);opacity:0}}@keyframes tpS{to{transform:rotate(360deg)}}
@media (max-height:700px){#boosters .lkI i{font-size:9.5px!important}#hud #goals,#hud #movesBox{height:92px!important}#hud #avatar,#avArch{height:92px!important;width:82px!important}#boosters button,#boosters button.bx{width:56px!important;height:56px!important}#boosters button img{width:38px!important;height:38px!important}#hud{margin-bottom:12px!important}}
`; document.head.appendChild(css);

  // ---------- üst: hedef | kemer | hamle
  $('hud').insertAdjacentHTML('beforeend', `<svg id="avArch" viewBox="0 0 92 104" preserveAspectRatio="none"><path d="M46 5C52 16 87 24 87 54V93q0 6-6 6H11q-6 0-6-6V54C5 24 40 16 46 5z" fill="none" stroke="#7a4a08" stroke-width="8"/><path d="M46 5C52 16 87 24 87 54V93q0 6-6 6H11q-6 0-6-6V54C5 24 40 16 46 5z" fill="none" stroke="#f5c64a" stroke-width="5"/><path d="M46 5C52 16 87 24 87 54" fill="none" stroke="#fff0b0" stroke-width="1.6"/></svg>`);
  const hg = hudGoals; window.hudGoals = hudGoals = function () { const r = hg.apply(this, arguments); $('goals').className = 'n' + Math.min(4, goals.length); return r; };

  // ---------- alt: kilitli araçlar + ayar
  const LV = { hammer: 5, dagger: 8, cannon: 12, shuffle: 15 }, NM = { hammer: ['Çekiç', 'Hammer'], dagger: ['Hançer', 'Dagger'], cannon: ['Top', 'Cannon'], shuffle: ['Karıştır', 'Shuffle'] };
  const HOWT = { hammer: ['Dokunduğun tek taşı kırar.', 'Breaks the one piece you tap.'], dagger: ['Dokunduğun satırın tamamını keser.', 'Cuts the whole row you tap.'], cannon: ['Dokunduğun sütunun tamamını vurur.', 'Blasts the whole column you tap.'], shuffle: ['Tahtadaki taşları karıştırır.', 'Mixes up all the pieces.'] };
  const nm = k => T(...NM[k]), locked3 = k => LV[k] && SV.lvl < LV[k];
  document.querySelectorAll('#boosters button[data-b]').forEach(b => { const k = b.dataset.b; if (LV[k]) b.insertAdjacentHTML('beforeend', `<span class="lkI"><img src="img/i_lock.png" alt=""><i>${T('Bölüm ', 'Lv. ')}${LV[k]}</i></span>`); });
  const gb = document.querySelector('#boosters [data-b=home]');
  gb.innerHTML = `<svg class="gear" viewBox="0 0 48 48"><g fill="#ffe9b0" stroke="#5a2a00" stroke-width="2.4" stroke-linejoin="round"><path d="M20 3h8l1.4 5.6 4.2 1.8 5-3 5.6 5.7-3 5 1.8 4.2L48 24v0l-5 4.4-1.8 4.2 3 5-5.6 5.6-5-3-4.2 1.8L28 47h-8l-1.4-5-4.2-1.8-5 3-5.6-5.6 3-5L5 28.400 0 24l5-3.700 1.800-4.200-3-5 5.600-5.700 5 3 4.200-1.800z" transform="translate(1.200 1.200) scale(.95)"/><circle cx="24" cy="24" r="8" fill="#5b2a9c"/></g></svg>`;
  gb.setAttribute('aria-label', T('Ayarlar', 'Settings'));
  const lockUI = () => document.querySelectorAll('#boosters button[data-b]').forEach(b => b.classList.toggle('lk', !!locked3(b.dataset.b)));
  $('boosters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.b;
    if (locked3(k)) { e.stopImmediatePropagation(); e.preventDefault(); SND.bad && SND.bad(); toast(`🔒 ${nm(k)}: ${T(LV[k] + '. bölümde açılır', 'unlocks at level ' + LV[k])}`); }
    else if (k === 'home') { e.stopImmediatePropagation(); if (!over) gameMenu(); } }, true);

  window.gameMenu = () => { SND.click && SND.click(); modal(`<img class="mttl" src="img/ttl_ayarlar.png"><button class="setI" onclick="$('musBtn').click();gameMenu()">${MUS.on ? T('🔊 Ses ve müzik: Açık', '🔊 Sound & music: On') : T('🔇 Ses ve müzik: Kapalı', '🔇 Sound & music: Off')}</button><button class="setI" onclick="howTo(0)">${T('📖 Nasıl Oynanır?', '📖 How to Play')}</button><button onclick="closeModal()">${T('Oyuna Devam', 'Keep Playing')}</button><button class="gray" onclick="askQuit()">${T('Bölümden Çık', 'Leave Level')}</button>`); };
  window.askQuit = () => { const u = !!window.__used; modal(`<img class="mttl" src="img/ttl_cikis.png">${u ? '<div class="qh"><img src="img/i_heart.png" alt=""><img src="img/i_heart.png" alt=""></div>' : ''}<p class="qtx">${u ? T('Bir can kaybedeceksin!', 'You will lose a life!') : T('Henüz hamle yapmadın, canın gitmez.', 'No moves made yet, you keep your life.')}</p><button onclick="closeModal()">${T('Oyuna Devam', 'Keep Playing')}</button><button class="alt" onclick="closeModal();window.quitLv(${u ? 1 : 0})">${T('Çık', 'Leave')}</button>`); };

  // ---------- kazanma penceresi: sıradaki araç
  const md = modal; window.modal = modal = function (h) { const r = md.apply(this, arguments);
    if (typeof h === 'string' && h.includes('data-an="win"')) { const k = Object.keys(LV).find(q => SV.lvl < LV[q]); if (k) { const ks = Object.keys(LV), prev = LV[ks[ks.indexOf(k) - 1]] || 1, n = LV[k] - SV.lvl, pc = Math.max(6, (SV.lvl - prev) / (LV[k] - prev) * 100);
      $('mbox').insertAdjacentHTML('beforeend', `<div class="nxB"><img src="img/i_${k}.png" alt=""><div>${T(`${n} bölüm sonra: ${nm(k)}`, `${nm(k)} in ${n} level${n > 1 ? 's' : ''}`)}<s><i style="width:${pc}%"></i></s></div></div>`); } } return r; };

  // kazanma penceresi: kart paketi ilerlemesi (arac seridi bitince ya da paket kazaninca)
  window.packStrip = (np, pt, need) => { const mb = $('mbox'); if (!mb || !mb.querySelector('[data-an="win"]')) return; const old = mb.querySelector('.nxB'); if (old && !np) return; if (old) old.remove();
    mb.insertAdjacentHTML('beforeend', `<div class="nxB"><img src="img/i_pack.png" alt=""><div>${np ? T('Kart paketi kazandın!', 'You won a card pack!') : T(`Kart paketi: ${pt}/${need} yıldız`, `Card pack: ${pt}/${need} stars`)}<s><i style="width:${np ? 100 : Math.max(6, pt / need * 100)}%"></i></s></div></div>`); };

  // ---------- bölüm öncesi yönerge ekranı
  const TIPS = [
    { t: ['Roket', 'Rocket'], m: 4, o: 'rh', d: ['4 taşı yan yana getir, bütün sırayı temizle!', 'Line up 4 pieces to clear a whole line!'] },
    { t: ['Uçan Halı', 'Flying Carpet'], m: 22, o: 'carpet', d: ['4 taşı kare yap, halı hedefe uçsun!', 'Make a square of 4 and the carpet flies to a goal!'] },
    { t: ['Bomba', 'Bomb'], m: 'L', o: 'bomb', d: ['5 taşı L veya T şeklinde birleştir!', 'Join 5 pieces in an L or T shape!'] },
    { t: ['Nazar Küresi', 'Evil Eye Orb'], m: 5, o: 'light', d: ['5 taşı yan yana getir, bir rengin tamamını patlat!', 'Line up 5 pieces to blast every piece of one kind!'] },
    { t: ['Dev Bomba', 'Giant Bomb'], a: 'bomb', b: 'bomb', o: 'bomb', big: 1, d: ['İki bombayı birleştir, çok daha geniş patlasın!', 'Combine two bombs for a much bigger blast!'] },
    { t: ['Çapraz Roket', 'Cross Rockets'], a: 'rh', b: 'rv', o: 'X', d: ['İki roketi birleştir, satır ve sütun birden temizlensin!', 'Combine two rockets to clear a row and a column!'] },
    { t: ['Roket Yağmuru', 'Rocket Storm'], a: 'light', b: 'rh', o: 'rh', big: 1, d: ['Küreyi roketle birleştir, taşlar rokete dönüşsün!', 'Combine the orb with a rocket to turn pieces into rockets!'] },
    { t: ['Büyük Temizlik', 'Total Blast'], a: 'light', b: 'light', o: 'light', big: 1, d: ['İki küreyi birleştir, bütün tahta patlasın!', 'Combine two orbs to blast the whole board!'] }];
  const el = document.createElement('div'); el.id = 'tipS'; el.innerHTML = '<div class="dr dL"></div><div class="dr dR"></div><img class="pv" src="img/perde_ust.webp" alt=""><div class="tc"></div>'; document.body.appendChild(el); const tc = el.lastChild;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const shut = async () => { el.classList.add('sh'); void el.offsetWidth; el.classList.add('on'); SND.swap && SND.swap(); await wait(510); };
  // ilk kullanimda takilmasin: yuz ifadeleri ve efekt resimleri kapi kapaliyken cozulur
  let warm = 0; const warmUp = async () => { if (warm) return; warm = 1; const c = document.createElement('canvas'); c.width = c.height = 148; const q = c.getContext('2d');
    const L = [...Object.values(typeof SIMG !== 'undefined' ? SIMG : {}), ...Object.values(typeof FXI !== 'undefined' ? FXI : {}), ...Object.values(typeof SANI !== 'undefined' ? SANI : {})].filter(x => x instanceof HTMLImageElement && x.naturalWidth > 200);
    for (const im of L) { try { await im.decode(); q.drawImage(im, 0, 0, 148, 148); } catch (e) {} } q.getImageData(0, 0, 1, 1);
    for (const n of ['kombo', 'muhtesem', 'masallah', 'sahane', 'karistir']) { const i = new Image(); i.src = 'img/ttl_' + n + '.png'; i.decode && i.decode().catch(() => {}); warmUp['i' + n] = i; } };
  const open = async () => { el.classList.remove('tx'); await wait(110); el.classList.remove('on'); await wait(640); if (!el.classList.contains('on')) el.classList.remove('sh'); };
  window.saDoor = async fn => { await shut(); try { fn && fn(); } finally { await wait(60); await open(); } };
  const cvs = k => `<canvas width="192" height="192" data-k="${k}"></canvas>`, box1 = (k, s) => `<div class="tpC ${s ? 'sm' : ''}">${cvs(k)}</div>`;
  const paint = () => el.querySelectorAll('canvas').forEach(c => { const g = c.getContext('2d'), k = c.dataset.k, d = (q, r) => { const im = SPRITE[q]; if (!im) return; g.save(); g.translate(96, 96); g.rotate(r || 0); g.drawImage(im, -96, -96, 192, 192); g.restore(); }; g.clearRect(0, 0, 192, 192); if (k === 'X') { d('rh'); d('rv'); } else d(k); });
  let done = null, tm = 0;
  window.showTip = (i, ms) => new Promise(res => { const x = TIPS[((i % TIPS.length) + TIPS.length) % TIPS.length], pk = 'p' + [0, 1, 2, 3][i % 4]; let L;
    if (x.a) L = `<div class="tpL">${box1(x.a)}<span class="pl">+</span>${box1(x.b)}</div>`;
    else { const cell = (r, c) => `<div style="grid-area:${r}/${c}">${box1(pk, 1)}</div>`, P = x.m === 22 ? [[1, 1], [1, 2], [2, 1], [2, 2]] : x.m === 'L' ? [[1, 1], [2, 1], [3, 1], [3, 2], [3, 3]] : [...Array(x.m)].map((_, j) => [j + 1, 1]); L = `<div class="tpG">${P.map(p => cell(...p)).join('')}</div>`; }
    const sp = [...Array(16)].map((_, j) => { const a = j / 16 * Math.PI * 2, r = j % 2 ? 37.5 : 49; return (50 + Math.cos(a) * r).toFixed(1) + ',' + (50 + Math.sin(a) * r).toFixed(1); }).join(' ');
    tc.innerHTML = `<h2>${T(...x.t)}</h2><div class="tpR">${L}<svg class="ar" viewBox="0 0 62 46"><path d="M4 17q18-7 32-3V4l22 19-22 19V32q-15-3-29 3z" fill="#b79be6" stroke="#fff6dc" stroke-width="5" stroke-linejoin="round"/></svg><div class="bs"><svg viewBox="0 0 100 100"><polygon points="${sp}" fill="#fff6dc" stroke="#f0b93a" stroke-width="2.500" stroke-linejoin="round"/></svg>${cvs(x.o)}</div></div><p>${T(...x.d)}</p><div class="ld">${T('Geçmek için dokun', 'Tap to continue')}</div>`;
    paint(); el.classList.add('sh', 'on', 'tx'); done = () => { clearTimeout(tm); done = null; res(); }; tm = setTimeout(() => done && done(), ms || 2600); });
  el.addEventListener('pointerdown', e => { e.stopPropagation(); if (done) done(); });

  // bölüm başlarken: önce yönerge, sonra tahta (1. bölümde eğitim zaten var)
  const sl = startLevel; let going = 0;
  // ipucu ne zaman: 2-9. bolumlerde her biri bir kez; sonra yalniz ayni bolum ust uste 2 kez kaybedilince
  const tipFor = n => { if (window.NOTIP || n < 2) return -1; const k = SV.tipI | 0, L = SV.lossB; if (k < TIPS.length) { SV.tipI = k + 1; save(); return k; } if (L && L.n === n && L.c >= 2) { L.c = 0; const i = SV.tipL | 0; SV.tipL = (i + 1) % TIPS.length; save(); return i; } return -1; };
  const lost = () => { const n = window.CURL || SV.lvl; SV.lossB = SV.lossB && SV.lossB.n === n ? { n, c: SV.lossB.c + 1 } : { n, c: 1 }; save(); };
  const gu = window.giveUp; window.giveUp = function () { lost(); return gu.apply(this, arguments); }; const ql = window.quitLv; window.quitLv = function (u) { if (u) lost(); return ql.apply(this, arguments); };
  const go = async n => { if (going) return; going = 1; try { const i = tipFor(n); if (i >= 0) { await shut(); closeModal(); await showTip(i); } else { await shut(); closeModal(); } await Promise.race([warmUp(), wait(1500)]); sl(n); lockUI(); $('game').classList.remove('ent'); $('game').classList.add('pre'); await wait(90); open(); setTimeout(() => { const G = $('game'); G.classList.remove('pre'); G.classList.add('ent'); SND.swap && setTimeout(() => SND.swap(), 260); setTimeout(() => G.classList.remove('ent'), 1000); }, 330); const k = Object.keys(LV).find(q => LV[q] === n); if (k && !(SV.seen = SV.seen || {})['bo_' + k]) { SV.seen['bo_' + k] = 1; if ((SV[k] || 0) < 2) SV[k] = 2; save(); boostUI(); if (k === 'shuffle') $('bShuffle').textContent = SV.shuffle; setTimeout(() => { if (!over) modal(`<h2>${T('Yeni araç açıldı!', 'New tool unlocked!')}</h2><img src="img/i_${k}.png" alt="" style="width:120px"><p class="qtx">${nm(k)}</p><p>${T(...HOWT[k])}</p><button onclick="closeModal()">${T('Harika!', 'Great!')}</button>`); }, 2500); } } finally { going = 0; } };
  window.startLevel = startLevel = go; if (window.SM) window.SM.startLevel = go;
  lockUI();
  // saraya donus de kapidan gecer; pencereler kuculerek kapanir
  const gh = goHome; window.goHome = goHome = function () { if (!$('game').classList.contains('on') || el.classList.contains('sh')) return gh.apply(this, arguments); const a = arguments, g = gains(); saDoor(() => { gh.apply(this, a); if (g) { $('hStars').textContent = fmtN(g.s0); } }).then(() => { if (g) flyGains(g); }); };
  // kazanilan yildiz: saraya donunce ortada parlar, miktar yazmadan ust bara ucar
  let base = null; // son saraydayken gorunen degerler (arka arkaya oynanan bolumler toplanir)
  const sl2 = startLevel; window.startLevel = startLevel = function (n) { if (!base) base = { s: SV.stars }; return sl2.apply(this, arguments); }; if (window.SM) window.SM.startLevel = window.startLevel;
  function gains() { const b = base; base = null; const d = b ? SV.stars - b.s : 0; return d > 0 ? { d, s0: b.s } : null; }
  function flyGains(g) {
    const n = Math.min(6, g.d), size = 104, chip = $('hStars').closest('.chip'), t = (chip.querySelector('.ci') || chip).getBoundingClientRect(), x0 = innerWidth / 2, y0 = innerHeight * .42, dx = t.left + t.width / 2 - x0, dy = t.top + t.height / 2 - y0, k = t.width / size;
    for (let i = 0; i < n; i++) setTimeout(() => {
      const e = document.createElement('img'); e.src = 'img/i_star.png'; e.alt = ''; e.className = 'gfl'; e.style.cssText = `width:${size}px;height:${size}px;left:${x0 - size / 2}px;top:${y0 - size / 2}px`; document.body.appendChild(e);
      const an = e.animate([
        { transform: 'translate(0,0) scale(0) rotate(-120deg)', offset: 0, easing: 'cubic-bezier(.2,1.5,.4,1)' },
        { transform: 'translate(0,0) scale(1.15) rotate(0deg)', offset: .28, easing: 'ease-in-out' },
        { transform: 'translate(0,10px) scale(1) rotate(0deg)', offset: .5, easing: 'cubic-bezier(.5,0,.8,.5)' },
        { transform: `translate(${dx * .35 + 46}px,${dy * .5}px) scale(.8) rotate(150deg)`, offset: .77, easing: 'cubic-bezier(.2,.5,.5,1)' },
        { transform: `translate(${dx}px,${dy}px) scale(${k}) rotate(360deg)`, offset: 1 }], { duration: 1350, fill: 'forwards' });
      SND.special && i === 0 && SND.special();
      an.onfinish = () => { e.remove(); if (!$('home').classList.contains('on')) return; $('hStars').textContent = fmtN(i === n - 1 ? SV.stars : g.s0 + i + 1); chip.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 260 }); SND.click && SND.click(); };
    }, 350 + i * 260);
  }
  // saray onarimi: yildizlar ust bardan dugmeye ucar
  window.spendStars = (n, btn) => new Promise(res => { const chip = $('hStars').closest('.chip'), a = (chip.querySelector('.ci') || chip).getBoundingClientRect(), b = btn.getBoundingClientRect(), m = Math.min(n, 5), z = 46, x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, dx = b.left + b.width / 2 - x0, dy = b.top + b.height / 2 - y0; if (!b.width) return res(); $('hStars').textContent = fmtN(SV.stars - n);
    for (let i = 0; i < m; i++) setTimeout(() => { const e = document.createElement('img'); e.src = 'img/i_star.png'; e.alt = ''; e.className = 'gfl'; e.style.cssText = `width:${z}px;height:${z}px;left:${x0 - z / 2}px;top:${y0 - z / 2}px`; document.body.appendChild(e);
      e.animate([{ transform: 'translate(0,0) scale(.6)', easing: 'cubic-bezier(.45,0,.7,.6)' }, { transform: `translate(${dx * .5 - 40}px,${dy * .45}px) scale(1.25) rotate(140deg)`, offset: .5, easing: 'cubic-bezier(.3,.4,.6,1)' }, { transform: `translate(${dx}px,${dy}px) scale(.7) rotate(300deg)` }], { duration: 560, fill: 'forwards' }).onfinish = () => { e.remove(); SND.click && SND.click(); btn.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 160 }); if (i === m - 1) setTimeout(res, 140); }; }, i * 110); });

  // bolum bitti: kutlama, dokununca gecer
  const fe = document.createElement('div'); fe.id = 'fest'; fe.innerHTML = `<div class="fd"></div><img class="ft" src="img/ttl_harika.png" alt=""><i class="fl l"></i><i class="fl r"></i><p>${T('Geçmek için dokun', 'Tap to skip')}</p>`; document.body.appendChild(fe); let fcb = null;
  fe.addEventListener('pointerdown', e => { e.stopPropagation(); fcb && fcb(); });
  window.fest = {
    on(cb) { fcb = cb; fe.className = 'on dm'; confettiBurst(); return () => { fcb = null; fe.className = ''; }; },
    dim(v) { fe.classList.toggle('dm', !!v); },
    prize(n) { let q = $('prz'); if (!q) { $('goals').insertAdjacentHTML('beforeend', '<div id="prz"><img src="img/i_coin.png" alt=""><b></b></div>'); q = $('prz'); } q.lastChild.textContent = n; if (n) q.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 150 }); },
    coin(x, y, cb) { const q = $('prz'); if (!q || document.querySelectorAll('.gcn').length > 26) return cb(); const t = q.firstChild.getBoundingClientRect(), z = 30, e = document.createElement('img'), dx = t.left + t.width / 2 - x, dy = t.top + t.height / 2 - y, sx = (Math.random() - .5) * 90; e.src = 'img/i_coin.png'; e.alt = ''; e.className = 'gfl gcn'; e.style.cssText = `width:${z}px;height:${z}px;left:${x - z / 2}px;top:${y - z / 2}px`; document.body.appendChild(e);
      e.animate([{ transform: 'translate(0,0) scale(.3)', easing: 'cubic-bezier(.1,.7,.4,1)' }, { transform: `translate(${sx}px,${-20 - Math.random() * 60}px) scale(1.15)`, offset: .35, easing: 'cubic-bezier(.6,0,.8,.6)' }, { transform: `translate(${dx}px,${dy}px) scale(.8)` }], { duration: 720, fill: 'forwards' }).onfinish = () => { e.remove(); cb(); }; } };
  document.head.insertAdjacentHTML('beforeend', `<style>
#game.pre #hud,#game.pre #boosters,#game.pre #boardWrap{visibility:hidden}
#game.ent #hud{animation:enT .42s cubic-bezier(.2,.9,.3,1.15) both}#game.ent #boosters{animation:enB .42s cubic-bezier(.2,.9,.3,1.15) both}#game.ent #boardWrap{animation:enR .46s .24s cubic-bezier(.16,.9,.3,1.04) both}
@keyframes enT{from{transform:translateY(-190px)}}@keyframes enB{from{transform:translateY(170px)}}@keyframes enR{from{transform:translateX(105vw)}}
#fest{position:fixed;inset:0;z-index:11;display:none}#fest.on{display:block}#fest .fd{position:absolute;inset:0;background:rgba(12,4,30,.72);opacity:0;transition:opacity .25s}#fest.dm .fd{opacity:1}
#fest .ft{position:absolute;left:50%;top:36%;width:min(78vw,330px);transform:translate(-50%,-50%) scale(0);transition:transform .22s cubic-bezier(.6,-.3,.8,.4)}#fest.dm .ft{animation:ftI .62s .12s cubic-bezier(.2,1.5,.35,1) both}@keyframes ftI{from{transform:translate(-50%,-50%) scale(0) rotate(-8deg)}to{transform:translate(-50%,-50%) scale(1)}}
#fest p{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 104px);text-align:center;margin:0;color:#fff;font-weight:800;font-size:18px;text-shadow:0 2px 0 #2a0a40,0 0 6px #2a0a40}
#fest .fl{position:absolute;top:0;width:58px;height:132px;background:linear-gradient(90deg,#8e1230,#d42a4c 45%,#8e1230);border:4px solid #f0b93a;border-top:0;clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%);transform:translateY(-140px);transition:transform .3s cubic-bezier(.5,0,.8,.5)}#fest .fl.l{left:7%}#fest .fl.r{right:7%}#fest.dm .fl{transform:none;transition:transform .5s .3s cubic-bezier(.2,1.4,.4,1)}
#prz{position:absolute;inset:0;border-radius:inherit;background:#fff6dc;display:flex;align-items:center;justify-content:center;gap:4px;z-index:3}#prz img{width:38px;height:38px}#prz b{font-size:26px;color:#5b2a9c;font-weight:900}
</style>`);

  let mt = 0; const mm = window.modal; window.modal = modal = function () { clearTimeout(mt); $('modal').classList.remove('off'); return mm.apply(this, arguments); };
  window.closeModal = () => { const m = $('modal'); if (!m.classList.contains('on')) return; m.classList.remove('on'); m.classList.add('off'); clearTimeout(mt); mt = setTimeout(() => m.classList.remove('off'), 180); };
})();
