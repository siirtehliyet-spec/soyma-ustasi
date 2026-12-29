/* Gerçek reklamlar (AdMob). Tarayıcıda Capacitor yoktur, dosya kendini kapatır ve oyun deneme ekranını kullanır.
   Koşu sırasında reklam yoktur: ödüllü reklam yalnız düğmeyle, tam ekran reklam yalnız koşu bittikten sonra. */
window.REKLAM_ID = { odul: 'ca-app-pub-9944945984155251/7600978054', ara: 'ca-app-pub-9944945984155251/7193995977' };
(function () {
  const C = window.Capacitor, A = C && C.Plugins && C.Plugins.AdMob; if (!A) return;
  const ID = window.REKLAM_ID || {}, ok = {}, mes = {}; let hazir = false, son = Date.now(), kosu = 0, acik = false;
  const EN = () => window.FR_EN && FR_EN();
  function hazirla(k) { if (!hazir || ok[k] || mes[k] || !ID[k]) return; mes[k] = 1; (k === 'odul' ? A.prepareRewardVideoAd({ adId: ID.odul }) : A.prepareInterstitial({ adId: ID.ara })).then(() => { ok[k] = 1; }).catch(() => setTimeout(() => hazirla(k), 30000)).finally(() => { mes[k] = 0; }); }
  function not(m) { const e = document.createElement('div'); e.textContent = m; e.style.cssText = 'position:fixed;left:50%;bottom:16%;transform:translateX(-50%);z-index:40;background:#0b1a10ee;color:#fff6de;padding:12px 18px;border-radius:16px;font:600 17px Bal,sans-serif;text-align:center;max-width:80vw;pointer-events:none'; document.body.appendChild(e); setTimeout(() => e.remove(), 2600); }
  function goster(k, f) {
    if (acik) return; const od = k === 'odul';
    if (!ok[k]) { hazirla(k); if (od) not(EN() ? 'No ad right now, try again in a moment' : 'Şu an reklam yok, birazdan tekrar dene'); f(0); return; }
    ok[k] = 0; acik = true; let bitti = 0, kaz = 0; const D = []; window.FR_SUS && FR_SUS(true);
    const kapan = () => { if (bitti) return; bitti = 1; acik = false; clearTimeout(em); D.forEach(h => { try { h.remove(); } catch (e) { } }); son = Date.now(); window.FR_SUS && FR_SUS(false); f(od ? kaz : 1); setTimeout(() => hazirla(k), 800); };
    const em = setTimeout(kapan, 180000), dinle = (n, g) => Promise.resolve(A.addListener(n, g)).then(h => { bitti ? h.remove() : D.push(h); }).catch(() => { }), ad = od ? 'onRewardedVideoAd' : 'interstitialAd';
    if (od) dinle('onRewardedVideoAdReward', () => { kaz = 1; }); dinle(ad + 'Dismissed', () => setTimeout(kapan, 250)); dinle(ad + 'FailedToShow', kapan);
    (od ? A.showRewardVideoAd() : A.showInterstitial()).then(() => { if (od) kaz = 1; }).catch(kapan);
  }
  window.REKLAM = f => goster('odul', f);
  /* koşu bitti, oyuncu devam düğmesine bastı: 3 koşuda bir ve son reklamdan en az 2,5 dakika sonra */
  window.ARA = f => { kosu++; if (kosu < 3 || Date.now() - son < 150000 || !ok.ara) { hazirla('ara'); return f(); } kosu = 0; goster('ara', f); };
  window.REKLAM_AC = () => { Promise.resolve(A.trackingAuthorizationStatus ? A.trackingAuthorizationStatus() : {}).then(r => r && r.status === 'notDetermined' && A.requestTrackingAuthorization ? A.requestTrackingAuthorization() : 0).catch(() => { }).then(() => A.initialize({ maxAdContentRating: 'General' })).then(() => { hazir = true; hazirla('odul'); hazirla('ara'); }).catch(() => { }); };
})();
