// Sultan Match - oyun ekranının kendi yüzü + deneme menüsü
(function () {
  const $ = i => document.getElementById(i), U = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`, css = document.createElement('style');
  const lobe = (n, R, r) => { let d = ''; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI - Math.PI / 2, b = (i + 1) / n * 2 * Math.PI - Math.PI / 2, m = (a + b) / 2, p = (q, k) => (60 + Math.cos(q) * k).toFixed(1) + ' ' + (60 + Math.sin(q) * k).toFixed(1); d += (i ? '' : 'M' + p(a, r)) + `Q${p(a + (b - a) * .1, R * 1.04)} ${p(m, R)}Q${p(b - (b - a) * .1, R * 1.04)} ${p(b, r)}`; } return d + 'z'; };
  const roz = (a, b) => U(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><radialGradient id="g" cy=".3"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><path d="${lobe(8, 57, 50)}" fill="#1c0640" transform="translate(0 4)"/><path d="${lobe(8, 57, 50)}" fill="#7a4a08"/><path d="${lobe(8, 54, 47)}" fill="#f6c653"/><path d="${lobe(8, 48, 41.5)}" fill="#7a4a08"/><path d="${lobe(8, 46, 40)}" fill="url(#g)"/><path d="M30 36q30-22 60 0" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`);
  const sq = (s, f, w, k) => `<g fill="${f}" stroke="${k || 'none'}" stroke-width="${w || 0}" stroke-linejoin="round"><rect x="${70 - s}" y="${70 - s}" width="${2 * s}" height="${2 * s}" rx="7"/><rect x="${70 - s}" y="${70 - s}" width="${2 * s}" height="${2 * s}" rx="7" transform="rotate(45 70 70)"/></g>`;
  const mad = U(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><defs><radialGradient id="g"><stop stop-color="#fffdf4"/><stop offset="1" stop-color="#f6dfae"/></radialGradient></defs><g transform="translate(0 4)">${sq(48, '#1c0640', 6, '#1c0640')}</g>${sq(48, '#7a4a08', 5, '#7a4a08')}${sq(46, '#f6c653')}${sq(40, '#7a4a08')}${sq(38.5, '#17867f')}${sq(34, 'url(#g)', 5, '#ffe9b0')}</svg>`);
  css.textContent = `
/* üst: Sultan | hedef | yıldız madalyonda hamle */
#hud{align-items:center!important;gap:10px!important}#hud #avatar{order:0!important;flex:none}#hud #goals{order:1!important;height:106px!important}#hud #movesBox{order:2!important;flex:0 0 122px!important;width:122px!important;height:122px!important;margin:-9px -4px -9px -6px!important;background:${mad} center/100% 100% no-repeat!important;box-shadow:none!important;border-radius:0!important;padding:14px 0 0!important}
#hud #movesBox::before{display:none!important}#hud #movesBox .lbi{top:26px!important;height:15px!important;max-width:60px!important;z-index:2}#hud #movesBox #moves{font-size:40px!important}
#avArch{left:0!important;transform:none!important}
#hud #goals.n1 .goal,#hud #goals.n1 .goal canvas{width:60px!important;height:60px!important}#hud #goals.n3 .goal,#hud #goals.n3 .goal canvas{width:38px!important;height:38px!important}#hud #goals.n3{gap:0 7px!important}
#prz{border-radius:15px!important}
/* alt: rozet araçlar */
#boosters button,#boosters button.bx{border:0!important;border-radius:0!important;box-shadow:none!important;width:72px!important;height:72px!important;background:${roz('#2cc9b9', '#0a6f72')} center/100% 100% no-repeat!important}
#boosters button.lk{background:${roz('#8a6bc4', '#43228a')} center/100% 100% no-repeat!important}#boosters button.bx{background:${roz('#e0506a', '#8e1230')} center/100% 100% no-repeat!important}
#boosters button.on{box-shadow:none!important;filter:drop-shadow(0 0 7px #fff) drop-shadow(0 0 12px #ffd24a)}#boosters button b{bottom:-2px!important;right:0!important}
@media (max-width:379px){#hud #movesBox{flex-basis:108px!important;width:108px!important;height:108px!important}#hud #goals.n3 .goal,#hud #goals.n3 .goal canvas{width:33px!important;height:33px!important}#hud #goals.n3{gap:0 3px!important}#hud{gap:7px!important}}
@media (max-height:700px){#hud #goals{height:94px!important}#hud #movesBox{margin:-9px -4px -9px -6px!important}#boosters button,#boosters button.bx{width:64px!important;height:64px!important}}
.tstB{margin:14px 0 6px;padding:12px 8px 6px;border:2px dashed #c0392b;border-radius:16px}.tstB b{display:block;color:#c0392b;font:800 16px Barlow,sans-serif;margin-bottom:4px}
`; document.head.appendChild(css);
  if (!window.TESTB) return;

  // ---------- yalnız deneme sürümünde: test menüsü
  const K = 'sm_save_v2', put = o => { SV = o; save(); setTimeout(() => location.reload(), 60); };
  window.TST = {
    restart() { put({ lvl: 1, stars: 999, coins: 5000, tasks: {}, hammer: 9, dagger: 9, cannon: 9, shuffle: 9 }); },
    stars() { SV.stars += 100; SV.coins += 5000; SV.lives = 5; for (const k of ['hammer', 'dagger', 'cannon', 'shuffle']) SV[k] = (SV[k] | 0) + 5; save(); toast('+100 yıldız, +5000 altın'); closeModal(); goHome(); },
    go() { const n = Math.max(1, Math.min(999, +($('tstN') || {}).value | 0)); SV.lvl = n; SV.realmSeen = 9; save(); closeModal(); goHome(); toast('Bölüm ' + n); },
    real() { const s = localStorage.getItem('sm_real'); if (!s) return toast('Eski kayıt yok'); localStorage.removeItem('sm_test'); localStorage.removeItem('sm_real'); put(JSON.parse(s)); },
    win() { closeModal(); if (over || busy) return; goals.forEach(g => g.left = 0); hudGoals(); sultanBonus(); },
    low() { closeModal(); moves = 1; setMoves(); } };
  const md = window.modal; window.modal = modal = function (h) { const a = [...arguments]; if (typeof h === 'string' && h.includes('ttl_ayarlar')) { const g = $('game').classList.contains('on');
    a[0] = h + (g ? `<div class="tstB"><b>Test</b><button onclick="TST.win()">Bölümü kazan</button><button onclick="TST.low()">Son hamleye getir</button></div>` : `<div class="tstB"><b>Test menüsü</b><button onclick="TST.stars()">+100 yıldız, altın ve araç</button><div style="display:flex;gap:8px;align-items:center;margin:6px 0"><input id="tstN" type="number" inputmode="numeric" value="${SV.lvl}" style="flex:1;min-width:0;height:46px;border:2px solid #c8902a;border-radius:12px;text-align:center;font:800 18px Barlow"><button style="flex:1.4;margin:0" onclick="TST.go()">Bölüme git</button></div><button onclick="TST.restart()">Oyunu baştan başlat</button>${localStorage.getItem('sm_real') ? '<button class="alt" onclick="TST.real()">Eski ilerlememe dön</button>' : ''}</div>`); } return md.apply(this, a); };
  if (window.SM) window.SM.modal = window.modal;
})();
