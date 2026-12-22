'use strict';
// ================= Arayüz cilası 2: reklam butonları, kazanma/kaybetme ekranı, bölüm başı tanıtımı =================
(() => {
  const $q = s => document.querySelector(s);
  const mbox = document.getElementById('mbox');

  // ---------- reklam butonları: Gemini görselleri
  const AD = [[/2 kat/i, 'coin2x'], [/\+5 hamle/i, 'moves'], [/\+1 can/i, 'life'], [/bedava/i, 'boost'], [/hediye/i, 'gift']];
  function adButtons(root) {
    root.querySelectorAll('button.adb:not(.adI)').forEach(b => {
      const t = b.textContent; const m = AD.find(([r]) => r.test(t)); if (!m) return;
      b.classList.add('adI'); b.dataset.t = t; b.innerHTML = '<img src="img/ad_' + m[1] + '.png" alt="">';
    });
  }

  // ---------- kazanma ekranı: ana buton öne, sayaçlar, sandık barı
  function winPolish(root) {
    if (!root.querySelector('.ribbon') || root.dataset.wp) return; root.dataset.wp = 1;
    const btns = [...root.querySelectorAll(':scope > button')];
    const next = btns.find(b => /Sonraki/.test(b.textContent)), home = btns.find(b => /Saraya/.test(b.textContent));
    if (next) { next.classList.add('primary'); const ad = root.querySelector('button.adb'); (ad || btns[0]).before(next); }
    if (home) { home.classList.add('ghost'); }
    // altın sayacı
    const p = [...root.querySelectorAll('p')].find(x => /\+\d+/.test(x.textContent) && x.querySelector('img[src*="i_coin"]'));
    if (p) {
      const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n, tn = null;
      while ((n = walk.nextNode())) if (/· \+\d+/.test(n.nodeValue)) tn = n;
      if (tn) {
        const target = +tn.nodeValue.match(/\+(\d+)/)[1], pre = tn.nodeValue.replace(/\+\d+\s*$/, '');
        const sp = document.createElement('b'); sp.className = 'cnt'; tn.nodeValue = pre; tn.after(sp);
        const t0 = performance.now() + 900;
        (function f(now) { const k = Math.max(0, Math.min(1, (now - t0) / 900)); sp.textContent = '+' + Math.round(target * (1 - Math.pow(1 - k, 3))) + ' '; if (k < 1) requestAnimationFrame(f); else { sp.classList.add('pop'); } })(t0);
      }
    }
    const bar = root.querySelector('.chestBar i');
    if (bar) { const w = bar.style.width; bar.style.width = '0%'; setTimeout(() => { bar.style.transition = 'width 1s cubic-bezier(.3,1.3,.5,1)'; bar.style.width = w; bar.classList.add('glow'); }, 1500); }
  }

  // ---------- kaybetme ekranı: "Az kaldı" başlığı, kalan hedefler büyük
  function losePolish(root) {
    if (!root.querySelector('.lbar') || root.dataset.lp) return; root.dataset.lp = 1;
    const p = root.querySelector('.lbar').previousElementSibling;
    if (p && p.tagName === 'P') { const c = parseInt((root.querySelector('.lbar b') || {}).textContent.replace('%', '')) || 0; const im = document.createElement('img'); im.className = 'azk'; im.src = 'img/ttl_' + (c >= 80 ? 'yaklastin' : 'azkaldi') + '.png'; p.replaceWith(im); }
    root.classList.add('loseM');
    const lb = root.querySelector('.lbar i'); if (lb) { const w = lb.style.width; lb.style.width = '0%'; setTimeout(() => { lb.style.transition = 'width .9s ease-out'; lb.style.width = w; }, 300); }
  }

  // ---------- ayarlara künye
  function setPolish(root) {
    if (!root.querySelector('img[src*="ttl_ayarlar"]') || root.querySelector('.kunye')) return;
    const d = document.createElement('div'); d.className = 'kunye'; d.textContent = 'Emeği geçenler · Müzik: Envato Elements · Ses efektleri: ElevenLabs'; root.appendChild(d);
  }

  new MutationObserver(() => { adButtons(mbox); winPolish(mbox); losePolish(mbox); setPolish(mbox); }).observe(mbox, { childList: true, subtree: true });

  // ---------- bölüm başı: hedefler ortada büyük görünür, sonra hedef kutusuna uçar
  const _start = window.startLevel;
  window.startLevel = startLevel = function () {
    const r = _start.apply(this, arguments);
    if (!document.getElementById('game').classList.contains('on')) return r;
    let n = 0; const w = () => { const b = document.getElementById('lvlBan'); if (b && b.classList.contains('on') && !b.classList.contains('out') && n++ < 60) return setTimeout(w, 50); goalIntro(); }; setTimeout(w, 300);
    return r;
  };
  function goalIntro() {
    const hud = [...document.querySelectorAll('#goals canvas')];
    hud.forEach((c, i) => {
      const src = document.getElementById('bg' + i); if (!src) return;
      const a = src.getBoundingClientRect(), b = c.getBoundingClientRect(); if (!a.width) return;
      const k = document.createElement('canvas'); k.width = 144; k.height = 144; k.getContext('2d').drawImage(src, 0, 0, 144, 144);
      k.className = 'gFly'; k.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
      document.body.appendChild(k); c.style.opacity = '0';
      requestAnimationFrame(() => { k.style.transition = `transform .65s cubic-bezier(.5,-0.3,.4,1) ${i * .08}s`; k.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})`; });
      setTimeout(() => { k.remove(); c.style.opacity = ''; c.parentElement.classList.remove('gland'); void c.offsetWidth; c.parentElement.classList.add('gland'); try { SND.click && SND.click(); } catch (e) {} }, 680 + i * 80);
    });
  }

  // ---------- saray: yıldız yetmeyince "Bölüm oyna" butonunu göster
  setInterval(() => {
    const d = document.getElementById('palDo'), p = document.getElementById('play');
    if (!d || !p) return;
    const need = d.classList.contains('no') && d.style.display !== 'none' && !d.dataset.go;
    p.classList.toggle('nudge', need);
    let h = document.getElementById('palHint');
    if (need && !h) { h = document.createElement('div'); h.id = 'palHint'; h.innerHTML = 'Bölüm oyna, <img class="ic" src="img/i_star.png"> kazan'; p.parentElement.appendChild(h); }
    if (h) h.classList.toggle('on', need && document.getElementById('home').classList.contains('on'));
  }, 400);

  // ---------- açılış ekranı: Gemini videosu (img/intro.mp4), yoksa görsel
  const sp = document.createElement('div'); sp.id = 'splash';
  sp.innerHTML = '<img src="img/splash.webp" alt=""><i></i>'; document.body.appendChild(sp);
  const t0 = performance.now(); let loaded = document.readyState === 'complete', vidEnd = false, done = false;
  const first = !localStorage.getItem('sm_intro_seen');
  const finish = () => { if (done) return; done = true; sp.classList.add('out'); setTimeout(() => sp.remove(), 800); try { localStorage.setItem('sm_intro_seen', '1'); } catch (e) {} };
  const check = () => { if (loaded && (vidEnd || performance.now() - t0 > (sp.dataset.v ? (first ? 10500 : 4200) : 1900))) finish(); };
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto'; v.poster = 'img/splash.webp';
  v.oncanplay = () => { if (sp.dataset.v) return; sp.dataset.v = 1; sp.insertBefore(v, sp.firstChild); sp.querySelector('img').remove(); const bi = sp.querySelector('i'); if (bi) bi.remove(); v.play().catch(() => {}); };
  v.onended = () => { vidEnd = true; check(); };
  v.onerror = () => {};
  v.src = 'img/intro.mp4';
  sp.onclick = () => { if (loaded && performance.now() - t0 > 1200) finish(); };
  addEventListener('load', () => { loaded = true; check(); });
  setInterval(check, 200);
})();
// en uzun kombo kaydı
(() => { const _c = window.comboImg; if (typeof _c !== 'function') return; window.comboImg = comboImg = function () { try { if (typeof combo === 'number' && combo > (SV.bestC | 0)) { SV.bestC = combo; } } catch (e) {} return _c.apply(this, arguments); }; })();
