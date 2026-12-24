// Yalnız deneme sürümü: derleme sırasında 0 -> 1 yapılır. Mağaza sürümünde hep 0 kalır.
window.TESTB = 0;
(function () { if (!window.TESTB) return; try { const K = 'sm_save_v2';
  if (!localStorage.getItem('sm_t12')) { localStorage.setItem('sm_t12', '1'); const s = localStorage.getItem(K); if (s && !localStorage.getItem('sm_real')) localStorage.setItem('sm_real', s); localStorage.setItem('sm_test', '1');
    localStorage.setItem(K, JSON.stringify({ lvl: 1, stars: 999, coins: 5000, tasks: {}, hammer: 9, dagger: 9, cannon: 9, shuffle: 9 })); } } catch (e) {} })();
// Mağaza sürümü: deneme kaydı kalkar, oyuncunun gerçek kaydı geri gelir
(function () { if (window.TESTB) return; try { if (!localStorage.getItem('sm_test')) return; const s = localStorage.getItem('sm_real'); if (s) localStorage.setItem('sm_save_v2', s); else localStorage.removeItem('sm_save_v2'); ['sm_test', 'sm_real', 'sm_t12'].forEach(k => localStorage.removeItem(k)); } catch (e) {} })();
