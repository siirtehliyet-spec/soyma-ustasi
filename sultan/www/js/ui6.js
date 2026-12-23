// Sultan Match - Osmanlı kimliği: kemer, çini, lale bordürü, girih, hilal, kandil
(function () {
  const U = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`, S = (vb, b, x) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${x || ''}>${b}</svg>`;
  // sekiz kollu yildiz (girih) dokusu
  const st8 = (x, y, r) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + Math.PI / 8, q = i % 2 ? r : r * .765; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); } return d + 'z'; };
  const girih = c => U(S('0 0 96 96', `<g fill="none" stroke="${c}" stroke-width="1.6"><path d="${st8(48, 48, 26)}"/><path d="${st8(48, 48, 13)}"/><path d="M48 0v22M48 74v22M0 48h22M74 48h22M0 0l29.600 29.600M96 0L66.400 29.600M0 96l29.600-29.600M96 96L66.400 66.400"/><path d="${st8(0, 0, 14)}"/><path d="${st8(96, 0, 14)}"/><path d="${st8(0, 96, 14)}"/><path d="${st8(96, 96, 14)}"/></g>`, 'width="96" height="96"'));
  // lale bordürü
  const lale = U(S('0 0 44 26', '<path d="M0 0h44v3H0z" fill="#7a4a08"/><path d="M0 3h44v3H0z" fill="#ffd76a"/><path d="M0 6h44Q34 7 22 24 10 7 0 6z" fill="#c8902a"/><path d="M4 6h36Q31 8 22 20 13 8 4 6z" fill="#17867f"/><path d="M22 18c-5-3-5-7-4-10l3 2 1-3 1 3 3-2c1 3 1 7-4 10z" fill="#ff6a5c" stroke="#fff1c4" stroke-width=".9"/>', 'width="44" height="26"'));
  // kaş kemerli çerçeve: köşeler oyuk (kartuş)
  const kart = (a, b, ln, hi) => U(S('0 0 120 90', `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${[['#5c3306', 1], ['#f6c653', 3.5], ['#7a4a08', 7], ['url(#g)', 9]].map(([f, i]) => { const r = 24 - i * .55, w = 120 - i, h = 90 - i; return `<path d="M${i + r} ${i}H${w - r}Q${w - r} ${i + r * .55} ${w - r * .5} ${i + r * .55}Q${w} ${i + r * .55} ${w} ${i + r}V${h - r}Q${w} ${h - r * .55} ${w - r * .5} ${h - r * .55}Q${w - r} ${h - r * .55} ${w - r} ${h}H${i + r}Q${i + r} ${h - r * .55} ${i + r * .5} ${h - r * .55}Q${i} ${h - r * .55} ${i} ${h - r}V${i + r}Q${i} ${i + r * .55} ${i + r * .5} ${i + r * .55}Q${i + r} ${i + r * .55} ${i + r} ${i}z" fill="${f}"/>`; }).join('')}<path d="M34 13.500H86" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity=".6"/><g fill="${ln}"><circle cx="16.500" cy="16.500" r="3"/><circle cx="103.500" cy="16.500" r="3"/><circle cx="16.500" cy="73.500" r="3"/><circle cx="103.500" cy="73.500" r="3"/></g>`, 'width="120" height="90"'));
  // sekme kemeri
  const kemer = U(S('0 0 100 112', '<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#27a79c"/><stop offset="1" stop-color="#0f5f66"/></linearGradient></defs><path d="M2 112V54C2 32 38 28 50 3 62 28 98 32 98 54v58z" fill="#7a4a08"/><path d="M5 112V55C5 35 40 31 50 10 60 31 95 35 95 55v57z" fill="#f6c653"/><path d="M10 112V57C10 40 42 36 50 20 58 36 90 40 90 57v55z" fill="url(#g)"/>', 'preserveAspectRatio="none"'));
  const alem = U(S('0 0 40 44', '<path d="M18 26h4v18h-4z" fill="#c8902a"/><circle cx="20" cy="33" r="5" fill="#f6c653" stroke="#7a4a08" stroke-width="2"/><path d="M27 3a13 13 0 1 1-14 0 10 10 0 1 0 14 0z" fill="#f6c653" stroke="#7a4a08" stroke-width="2" stroke-linejoin="round"/>', 'width="40" height="44"'));
  const kandil = U(S('0 0 60 170', '<path d="M30 0v74" stroke="#f6c653" stroke-width="3"/><path d="M30 70L12 98M30 70l18 28" stroke="#f6c653" stroke-width="2.500"/><path d="M14 96h32l-5 14q14 10 9 26-6 16-20 16t-20-16q-5-16 9-26z" fill="#17867f" stroke="#7a4a08" stroke-width="3"/><path d="M14 96h32" stroke="#f6c653" stroke-width="5"/><path d="M11 126q19 8 38 0" stroke="#f6c653" stroke-width="3" fill="none"/><path d="M30 142c-5-3-5-8-3-11l3 2 3-2c2 3 2 8-3 11z" fill="#ff6a5c"/><circle cx="30" cy="113" r="7" fill="#fff3b0"/><path d="M27 152h6l-3 12z" fill="#f6c653"/>', 'width="60" height="170"'));
  const css = document.createElement('style'); css.textContent = `
/* sayfa zemini + bordürlü başlık */
html body #modal.pg #mbox{background:${girih('rgba(246,198,83,.17)')} 50% 0/96px,linear-gradient(#0f5560,#10364f 60%,#1b2350)!important}
.pgh{background:${girih('rgba(255,225,140,.2)')} 50% 40%/72px,linear-gradient(#6a2fb0,#43197f)!important;border-bottom:0!important;box-shadow:none!important;padding-bottom:16px!important;margin-bottom:0}
.pgh::after{content:"";position:absolute;left:0;right:0;top:calc(100% - 1px);height:26px;background:${lale} 50% 0/44px 26px repeat-x;filter:drop-shadow(0 4px 3px rgba(0,20,30,.4));-webkit-text-stroke:0}
.pgs{padding-top:40px!important}
.pgc{position:relative;border-radius:0!important;background:none!important;box-shadow:none!important;border:28px solid transparent;border-image:${kart('#fffaf0', '#f8e3b8', '#c8902a', '#ffffff')} 28 fill/28px stretch;padding:0!important;filter:drop-shadow(0 6px 0 rgba(0,15,30,.35))}
.pgi p{border-radius:22px 22px 22px 4px!important;box-shadow:0 0 0 3px #17867f,0 0 0 6px #f6c653,0 7px 0 4px rgba(0,15,30,.35)!important}
/* alt menü: kemer altında seçili sekme */
#nav{background:${girih('rgba(255,225,140,.22)')} 50% 50%/60px,linear-gradient(#5a2aa0,#351269) #4a1f8c!important}
html body #nav .metB,html body #nav .nvC{box-shadow:none!important}
html body #nav .act{background:none!important}
html body #nav .metB::before,html body #nav .nvC::before{content:"";position:absolute;left:2px;right:2px;bottom:0;top:-34px;background:${kemer} 0 0/100% 100% no-repeat;opacity:0;transform:translateY(40px) scaleX(.6);transition:transform .32s cubic-bezier(.3,1.3,.5,1),opacity .16s}
html body #nav .act::before{opacity:1;transform:none}
html body #nav .act span{transform:translateY(-10px) scale(1.12)}#nav .act b:not(.bd){-webkit-text-stroke-color:#0a454b!important;bottom:7px!important}
/* düğmeler */
html body #home #play,html body #palCard{border-radius:0!important;box-shadow:none!important;border:26px solid transparent!important;padding:0!important;height:84px!important;background:none!important}
html body #home #play{border-image:${kart('#8fdc4c', '#2f9a20', '#fff0b0', '#ffffff')} 26 fill/26px stretch!important;line-height:32px}
html body #palCard{border-image:${kart('#2fb5b0', '#0f6a78', '#fff0b0', '#d8fff8')} 26 fill/26px stretch!important}
html body #palCard>*{position:relative;z-index:1}html body #palCard{gap:3px 4px!important;grid-template-rows:auto auto!important;align-content:center}
html body #palTask{margin:-12px 0 0 -9px;-webkit-text-stroke-color:#07404c!important}html body #palDo{margin:-12px -9px 0 0!important;-webkit-text-stroke-color:#07404c!important}#palCard .pb{margin:0 -8px -10px;background:#063842!important}#palCard .pb #palBar i{background:linear-gradient(#ffe27a,#f0a422)!important}#palCard .pb b{-webkit-text-stroke-color:#063842!important}
/* pencere başlığı: kartuş + alem */
.phd,html body #mbox>h2.phd{position:relative;background:${girih('rgba(255,225,140,.22)')} 50% 50%/64px,linear-gradient(#6a2fb0,#43197f)!important;border-radius:46px 46px 10px 10px/40px 40px 10px 10px!important;padding-top:20px!important}
.phd.h1{background:${girih('rgba(255,225,140,.25)')} 50% 50%/64px,linear-gradient(#c43350,#7e1030)!important}
.phd::before{content:"";position:absolute;left:50%;top:-37px;width:38px;height:42px;margin-left:-19px;background:${alem} center/contain no-repeat}
.phd::after{content:"";position:absolute;left:8px;right:8px;top:calc(100% - 4px);height:21px;background:${lale} 50% 0/36px 21px repeat-x}
html body #mbox .phd+.pX{top:-30px}.phd~.pti{margin-top:30px!important}#mbox>h2.phd+*{margin-top:30px!important}
.pgo{border-radius:0!important;background:none!important;box-shadow:none!important;border:20px solid transparent;border-image:${kart('#f6e3b9', '#ecd096', '#17867f', '#ffffff')} 26 fill/22px stretch;padding:0!important}
/* kazanma: hilal içinde yıldız, iki yanda lale */
.wst>svg:not(.hl){display:none}.wst .hl{position:absolute;left:0;top:0;width:210px;height:190px}.wst img{left:58px!important;top:36px!important;width:104px!important;height:104px!important}
/* kutlama: kandiller */
#fest .fl{width:58px!important;height:164px!important;background:${kandil} center/contain no-repeat!important;border:0!important;clip-path:none!important;transform:translateY(-190px);transform-origin:50% 0}#fest.dm .fl{animation:kdS 1.8s .7s ease-in-out infinite alternate}@keyframes kdS{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
/* ipucu karti: kartus cerceve, girih zemin, sekiz kollu yildiz */
#tipS .tc{width:min(346px,88vw)!important;border:34px solid transparent;border-radius:0!important;background:none!important;box-shadow:none!important;border-image:${kart('#6a2fb0', '#35126a', '#ffd76a', '#d9b8ff')} 28 fill/34px stretch;padding:0!important;filter:drop-shadow(0 14px 16px rgba(30,0,10,.6))}
#tipS .tc::before{content:"";position:absolute;inset:-14px -6px;background:${girih('rgba(255,225,140,.16)')} 50% 50%/76px;pointer-events:none}#tipS .tc::after{content:"";position:absolute;left:50%;top:-74px;width:44px;height:48px;margin-left:-22px;background:${alem} center/contain no-repeat}
#tipS .tc>*{position:relative}#tipS h2{font-size:clamp(30px,9.5vw,40px)!important;margin:0 -14px 20px!important;padding:0!important;transform:none!important;-webkit-text-stroke-width:9px!important}
#tipS .tpR{justify-content:center;gap:10px!important;width:calc(100% + 24px)}#tipS .tpC{width:74px!important;height:74px!important;transform:none!important;border-radius:18px!important;box-shadow:inset 0 0 0 5px #f6c653,inset 0 0 0 60px #17867f,0 0 0 2px #7a4a08,0 5px 0 2px rgba(20,0,40,.5)!important}#tipS .tpC canvas{width:58px!important;height:58px!important}#tipS .tpC.sm{width:48px!important;height:48px!important;border-radius:12px!important;box-shadow:inset 0 0 0 3px #f6c653,inset 0 0 0 60px #17867f,0 0 0 2px #7a4a08!important}#tipS .tpC.sm canvas{width:40px!important;height:40px!important}
#tipS .tpG:has(>:nth-child(5)) .tpC.sm{width:38px!important;height:38px!important}#tipS .tpG:has(>:nth-child(5)) .tpC.sm canvas{width:31px!important;height:31px!important}
@media (min-width:700px){#tipS .tc{zoom:1.4}}
#tipS .tpL{gap:4px!important}#tipS .pl{font-size:34px!important}#tipS .ar{width:42px!important;height:32px!important}#tipS .ar path{fill:#f6c653!important;stroke:#7a4a08!important}#tipS .bs{width:122px!important;height:122px!important;flex:none}#tipS .bs svg{inset:-4px!important;width:130px!important;height:130px!important}#tipS .bs polygon{stroke-width:3.500!important}#tipS .bs canvas{width:80px!important;height:80px!important}
#tipS p{margin:20px -10px 0!important;width:auto!important;font-size:18px!important;line-height:1.25!important}#tipS .ld{margin-top:14px!important;font-size:15px!important}
@media (max-width:374px){html body #palTask{font-size:13px!important}}
`; document.head.appendChild(css);
  const HL = '<svg class="hl" viewBox="0 0 210 190"><defs><linearGradient id="hg" x2="0" y2="1"><stop stop-color="#ffe88e"/><stop offset="1" stop-color="#e09a1c"/></linearGradient></defs><path d="M133 14A84 84 0 1 0 184 116 68 68 0 1 1 133 14z" fill="#7a4a08" stroke="#7a4a08" stroke-width="7" stroke-linejoin="round"/><path d="M133 14A84 84 0 1 0 184 116 68 68 0 1 1 133 14z" fill="url(#hg)"/><path d="M60 40a78 78 0 0 0 6 122" fill="none" stroke="#fff6cf" stroke-width="5" stroke-linecap="round" opacity=".75"/><g id="lt"><path d="M22 188q-4-24 4-40" stroke="#2f8f3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 186q-16-4-20-24 18 4 20 24zM24 180q12-6 14-22-14 6-14 22z" fill="#3aa845"/><path d="M27 152c-14-6-16-20-11-31l7 8 5-13 6 13 8-6c4 12-1 24-15 29z" fill="#e2383f" stroke="#7e1030" stroke-width="2.500" stroke-linejoin="round"/></g><use href="#lt" transform="translate(210 0) scale(-1 1)"/></svg>';
  new MutationObserver(() => { const w = document.querySelector('#mbox .wst'); if (w && !w.querySelector('.hl')) w.querySelector('svg').insertAdjacentHTML('afterend', HL); }).observe(document.getElementById('mbox'), { childList: true, subtree: true });
})();
