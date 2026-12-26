'use strict';
// Pilatesim test sunucusu için örnek veri: veritabanı boşsa bir kez çalışır
const B = 'http://127.0.0.1:' + (process.env.PIL_PORT || 8790);
async function rq(p, body, tok) {
  const r = await fetch(B + p, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return r.json();
}
async function login(email, name, phone) {
  const s = await rq('/api/auth/email/start', { email });
  const v = await rq('/api/auth/email/verify', { email, code: s.demoCode });
  await rq('/api/me/profile', { name, phone: phone || '' }, v.token); return v.token;
}
const act = (t, type, data) => rq('/api/act', { type, data }, t);
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
module.exports = async function seed() {
  const adm = (await (await fetch(B + '/api/auth/yonetim', { method: 'POST', headers: { 'content-type': 'application/json', 'x-yonetim': process.env.PIL_KEY }, body: '{}' })).json()).token;
  const own = await login('ornek-studyo@pilatesim.test', 'Elif Balık', '05321234567');
  const sid = (await act(own, 'saveapp', { name: 'Balık Pilates Stüdyo (örnek)', city: 'Siirt', phone: '0484 223 45 67', addr: 'Bahçelievler Mah.', owner: 'Elif Balık', agree: true })).studio;
  await act(adm, 'app', { studio: sid });
  for (const [n, l, d, p] of [['8 Ders Reformer', 8, 30, 3200], ['12 Ders Mat Pilates', 12, 45, 3600], ['Özel Ders (4)', 4, 30, 4000]]) await act(own, 'savepack', { studio: sid, name: n, lessons: l, days: d, price: p });
  const now = new Date(Date.now() + 3 * 36e5);
  for (let i = 0; i < 7; i++) {
    const d = iso(new Date(now.getTime() + i * 864e5));
    for (const [tm, nm, co, cap] of [['09:30', 'Reformer Başlangıç', 'Elif', 6], ['12:00', 'Mat Pilates', 'Seda', 10], ['18:30', 'Reformer Orta Seviye', 'Elif', 6], ['20:00', 'Esneme & Nefes', 'Seda', 8]])
      await act(own, 'savecls', { studio: sid, date: d, time: tm, name: nm, coach: co, cap });
  }
  const st = await rq('/api/state?view=studio&studio=' + sid, null, own);
  for (const [n, ph, pi, paid] of [['Merve Demir', '05332223344', 1, 3600], ['Fatma Arslan', '05443334455', 0, 1500], ['Zehra Öztürk', '05054445566', 2, 0]])
    await act(own, 'savemem', { studio: sid, pack: st.packs[pi].id, name: n, phone: ph, paid });
  console.log('pilatesim örnek veri yüklendi');
};
