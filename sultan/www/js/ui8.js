// Sultan Match - telefon denemesi düzeltmeleri: alt bant, balonlar, Sultan portresi
(function () {
  const $ = i => document.getElementById(i), css = document.createElement('style');
  css.textContent = `
:root{--nav:70px;--sb:calc(env(safe-area-inset-bottom)*.55)}
/* ana ekran alt bandı */
#nav{height:calc(var(--nav) + var(--sb))!important;padding:0 4px!important}
html body #nav .metB,html body #nav .nvC{height:var(--nav)!important}
html body #nav .metB::before,html body #nav .nvC::before{bottom:calc(var(--sb)*-1 - 2px)!important;top:-24px!important}
html body #nav .metB span,html body #nav .nvC span{top:calc(50% + 1px)}
html body #nav .act span{transform:translateY(-11px) scale(1.1)}#nav .act b:not(.bd){bottom:7px!important}
html body #modal.pg #mbox{bottom:calc(var(--nav) + var(--sb))}html body #modal.pg.pst #mbox{bottom:0}
html body #home #play,html body #palCard{height:92px!important;bottom:calc(var(--sb) + var(--nav) + 34px)!important}
html body #home #play{left:10px;width:calc(50vw - 15px);line-height:40px;font-size:28px}
html body #palCard{right:10px;width:calc(50vw - 15px)!important;gap:2px 2px!important;align-content:center!important}
html body #palTask{margin:-13px 0 0 -10px!important;padding:3px 0 1px 4px!important;font-size:14.500px!important;line-height:1.02!important;min-height:31px;align-content:center;-webkit-text-stroke-width:3.500px!important}
html body #palDo{margin:-13px -10px 0 0!important}#palDo img{width:30px!important;height:30px!important}#palCard .pb{margin:0 -8px -13px!important}
html body #palTalk{bottom:calc(var(--sb) + var(--nav) + 142px)!important}
/* "Bölüm oyna" balonu: düğmenin üstünde durur */
html body #palHint{top:auto!important;bottom:calc(var(--sb) + var(--nav) + 140px)!important;left:calc(25vw + 2px)!important;font:800 15px/1.2 Barlow,sans-serif;background:#fffaf0;border:3px solid #17867f;color:#4a2208;border-radius:14px 14px 14px 14px;box-shadow:0 0 0 2px #f6c653,0 5px 8px rgba(20,0,40,.35);padding:7px 13px;z-index:7}#palHint:after{border-top-color:#17867f!important;bottom:-11px!important}
body:has(#modal.on) #palHint,body:has(#palTalk.on) #palHint,body:has(#pal.map) #palHint{display:none}
/* üst bar */
html body #homeTop{padding-left:86px;padding-right:62px;gap:9px}html body #homeTop .chip:nth-child(1){flex-grow:.72!important}html body #homeTop .chip:nth-child(3){flex-grow:1.12!important}html body #homeTop .chip{padding-left:24px!important}html body #homeTop .chip .ci{width:36px!important;height:36px!important}
#navAv{width:64px!important;height:64px!important}#navAv canvas{width:56px!important;height:56px!important}
html body #palMapBtn{top:calc(env(safe-area-inset-top) + 78px)!important}html body #festB{top:calc(env(safe-area-inset-top) + 86px)!important}
/* oyun: büyük Sultan portresi */
#hud #avatar{width:120px!important;height:136px!important;margin:-15px 0 -17px!important}#avArch{width:120px!important;height:136px!important;top:-15px!important}#hud{gap:7px!important;margin-bottom:22px!important}#hud .lbi{max-width:92%;object-fit:contain}
/* oyun alt bandı: araçlar bandın içinde */
#boosters{margin:22px 0 calc(var(--sb) + 14px)!important}#boosters::before{top:-15px!important}
html body #tutBub.mini{bottom:auto!important;top:var(--hb,190px)!important;padding:2px 12px 2px 4px!important;min-height:0!important;font-size:13.500px;box-shadow:0 3px 0 #a06a10,0 8px 14px rgba(10,0,30,.4)}#tutBub.mini img{width:38px!important;height:38px!important}
@media (max-width:380px){html body #palTask{font-size:12.500px!important}}
@media (max-height:700px){html body #home #play,html body #palCard{height:84px!important;bottom:calc(var(--sb) + var(--nav) + 30px)!important}html body #palHint{bottom:calc(var(--sb) + var(--nav) + 126px)!important}#hud #avatar,#avArch{width:102px!important;height:114px!important}#hud #avatar{margin:-10px 0 -12px!important}#avArch{top:-10px!important}#hud{margin-bottom:16px!important}#boosters{margin:18px 0 calc(var(--sb) + 10px)!important}#boosters::before{top:-11px!important}}
@media (min-width:700px){html body #home #play,html body #palCard{bottom:calc(var(--sb) + 80px)!important}html body #home #play{width:262px!important;left:calc(50% - 280px)!important}html body #palCard{width:262px!important;right:calc(50% - 280px)!important}html body #palHint{left:calc(50% - 149px)!important;bottom:calc(var(--sb) + 238px)!important;font-size:20px}html body #homeTop{padding-left:92px}#navAv{left:4px!important}}
`; document.head.appendChild(css);
  // Sultan portreleri: tam yüz, üç kat net
  const a = $('avatar'); a.width = a.height = 444; a.getContext('2d').scale(3, 3); try { artReady(); } catch (e) {}
  const pa = () => { const v = $('navAv'), c = v && v.querySelector('canvas'), im = typeof SIMG !== 'undefined' && SIMG.sultan; if (!c || !im) return setTimeout(pa, 300); c.width = c.height = 192; const g = c.getContext('2d'), h = 182, w = h * im.naturalWidth / im.naturalHeight; g.drawImage(im, (192 - w) / 2, 10, w, h); }; pa();
  // oyundaki ipucu kutusu tahtanın değil, puan çubuğunun üstünde durur
  const hb = () => { const h = $('hud'), t = $('tutBub'); if (!h || !$('game').classList.contains('on')) return; const z = t ? (parseFloat(getComputedStyle(t).zoom) || 1) : 1; document.documentElement.style.setProperty('--hb', ((h.getBoundingClientRect().bottom + 13) / z).toFixed(1) + 'px'); }; new MutationObserver(() => { const t = $('tutBub'); if (t && !t.__h) { t.__h = 1; new MutationObserver(hb).observe(t, { attributes: true, attributeFilter: ['class'] }); } hb(); setTimeout(hb, 1200); }).observe($('game'), { attributes: true, attributeFilter: ['class'] });
  const lbl = () => { const e = $('bShuffle'); if (e && e.textContent === '0') e.textContent = '+'; }; new MutationObserver(lbl).observe($('bShuffle'), { childList: true, characterData: true, subtree: true }); lbl();
})();
