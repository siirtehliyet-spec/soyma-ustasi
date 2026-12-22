'use strict';
// Sultan Match oyun sunucusu — bağımlılıksız (Node 24: http + node:sqlite + crypto)
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const PORT = +process.env.PORT || 8787;
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
const SECRET = process.env.JWT_SECRET || (() => { throw new Error('JWT_SECRET yok'); })();
const APPLE_AUD = (process.env.APPLE_AUD || 'com.hozancelepkolu.sultanmatch').split(',');
const GOOGLE_AUD = (process.env.GOOGLE_AUD || '').split(',').filter(Boolean);
fs.mkdirSync(DATA, { recursive: true });

const db = new DatabaseSync(path.join(DATA, 'sultan.db'));
db.exec(`PRAGMA journal_mode=WAL;PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,name TEXT,avatar INTEGER DEFAULT 0,apple TEXT UNIQUE,google TEXT UNIQUE,created INTEGER,seen INTEGER);
CREATE TABLE IF NOT EXISTS saves(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,data TEXT,lvl INTEGER,updated INTEGER);
CREATE TABLE IF NOT EXISTS cup(week TEXT,uid TEXT REFERENCES users(id) ON DELETE CASCADE,score INTEGER DEFAULT 0,last INTEGER DEFAULT 0,PRIMARY KEY(week,uid));
CREATE INDEX IF NOT EXISTS cup_w ON cup(week,score DESC);
CREATE TABLE IF NOT EXISTS lvl(n INTEGER PRIMARY KEY,tries INTEGER DEFAULT 0,wins INTEGER DEFAULT 0,quits INTEGER DEFAULT 0,movesLeft INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS gifts(id INTEGER PRIMARY KEY AUTOINCREMENT,src TEXT REFERENCES users(id) ON DELETE CASCADE,dst TEXT REFERENCES users(id) ON DELETE CASCADE,day TEXT,claimed INTEGER DEFAULT 0,UNIQUE(src,dst,day));
CREATE TABLE IF NOT EXISTS friends(a TEXT REFERENCES users(id) ON DELETE CASCADE,b TEXT REFERENCES users(id) ON DELETE CASCADE,PRIMARY KEY(a,b));`);

// ---------- yardımcılar
const now = () => Date.now();
const b64u = b => Buffer.from(b).toString('base64url');
function sign(uid) {
  const p = b64u(JSON.stringify({ u: uid, e: now() + 1000 * 60 * 60 * 24 * 180 }));
  return p + '.' + crypto.createHmac('sha256', SECRET).update(p).digest('base64url');
}
function verify(tok) {
  if (!tok || typeof tok !== 'string') return null;
  const [p, s] = tok.split('.'); if (!p || !s) return null;
  const want = crypto.createHmac('sha256', SECRET).update(p).digest('base64url');
  if (s.length !== want.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want))) return null;
  try { const o = JSON.parse(Buffer.from(p, 'base64url')); return o.e > now() ? o.u : null; } catch { return null; }
}
function week(t = now()) { const d = new Date(t); const day = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - day); return d.toISOString().slice(0, 10); }
const BAD = ['amk', 'aq', 'orospu', 'sik', 'piç', 'pic', 'yarrak', 'göt', 'got', 'ibne', 'fuck', 'shit', 'bitch', 'porn', 'kahpe', 'pezevenk', 'gavat'];
function cleanName(n) {
  n = String(n || '').normalize('NFC').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 16);
  const low = n.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü]/g, '');
  if (n.length < 2 || BAD.some(w => low.includes(w))) return null;
  return n;
}
function newUser() { const id = crypto.randomUUID(); db.prepare('INSERT INTO users(id,name,created,seen) VALUES(?,?,?,?)').run(id, 'Sultan' + (1000 + crypto.randomInt(9000)), now(), now()); return id; }
const pub = u => u && { id: u.id, name: u.name, avatar: u.avatar, apple: !!u.apple, google: !!u.google };

// ---------- Apple / Google kimlik doğrulama
let appleKeys = { t: 0, k: [] };
async function appleVerify(idt) {
  const [h, p, s] = String(idt).split('.'); if (!s) throw new Error('token');
  const hd = JSON.parse(Buffer.from(h, 'base64url')), pl = JSON.parse(Buffer.from(p, 'base64url'));
  if (now() - appleKeys.t > 3600e3 || !appleKeys.k.find(k => k.kid === hd.kid)) {
    const r = await fetch('https://appleid.apple.com/auth/keys'); appleKeys = { t: now(), k: (await r.json()).keys };
  }
  const jwk = appleKeys.k.find(k => k.kid === hd.kid); if (!jwk) throw new Error('kid');
  const ok = crypto.verify('RSA-SHA256', Buffer.from(h + '.' + p), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(s, 'base64url'));
  if (!ok || pl.iss !== 'https://appleid.apple.com' || !APPLE_AUD.includes(pl.aud) || pl.exp * 1000 < now()) throw new Error('apple');
  return pl.sub;
}
async function googleVerify(idt) {
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idt));
  const pl = await r.json();
  if (!r.ok || !GOOGLE_AUD.includes(pl.aud) || !/accounts\.google\.com$/.test(pl.iss)) throw new Error('google');
  return pl.sub;
}

// ---------- hız sınırı
const RL = new Map();
function limited(ip) {
  const t = now(), r = RL.get(ip) || { t, n: 0 };
  if (t - r.t > 60000) { r.t = t; r.n = 0; }
  r.n++; RL.set(ip, r); return r.n > 90;
}
setInterval(() => { const t = now(); for (const [k, v] of RL) if (t - v.t > 120000) RL.delete(k); }, 60000).unref();

// ---------- rotalar
const R = {};
const route = (m, p, f, auth = true) => { R[m + ' ' + p] = { f, auth }; };

route('GET', '/v1/health', () => ({ ok: true, t: now() }), false);

route('POST', '/v1/auth/guest', () => { const id = newUser(); return { token: sign(id), user: pub(db.prepare('SELECT * FROM users WHERE id=?').get(id)) }; }, false);

async function social(kind, sub, uid) {
  const col = kind; // 'apple' | 'google'
  let u = db.prepare(`SELECT * FROM users WHERE ${col}=?`).get(sub);
  if (!u) {
    if (uid && db.prepare('SELECT 1 FROM users WHERE id=?').get(uid)) { db.prepare(`UPDATE users SET ${col}=? WHERE id=?`).run(sub, uid); u = db.prepare('SELECT * FROM users WHERE id=?').get(uid); }
    else { const id = newUser(); db.prepare(`UPDATE users SET ${col}=? WHERE id=?`).run(sub, id); u = db.prepare('SELECT * FROM users WHERE id=?').get(id); }
  }
  const s = db.prepare('SELECT data,lvl,updated FROM saves WHERE uid=?').get(u.id);
  return { token: sign(u.id), user: pub(u), save: s ? { data: JSON.parse(s.data), lvl: s.lvl, updated: s.updated } : null };
}
route('POST', '/v1/auth/apple', async (q, b, uid) => social('apple', await appleVerify(b.identityToken), uid), false);
route('POST', '/v1/auth/google', async (q, b, uid) => social('google', await googleVerify(b.idToken), uid), false);

route('GET', '/v1/me', (q, b, uid) => pub(db.prepare('SELECT * FROM users WHERE id=?').get(uid)));
route('POST', '/v1/profile', (q, b, uid) => {
  if (b.name != null) { const n = cleanName(b.name); if (!n) throw Object.assign(new Error('Bu isim kullanılamaz'), { code: 400 }); db.prepare('UPDATE users SET name=? WHERE id=?').run(n, uid); }
  if (b.avatar != null) db.prepare('UPDATE users SET avatar=? WHERE id=?').run(Math.max(0, Math.min(40, b.avatar | 0)), uid);
  return pub(db.prepare('SELECT * FROM users WHERE id=?').get(uid));
});

route('GET', '/v1/save', (q, b, uid) => { const s = db.prepare('SELECT data,lvl,updated FROM saves WHERE uid=?').get(uid); return s ? { data: JSON.parse(s.data), lvl: s.lvl, updated: s.updated } : { data: null }; });
route('POST', '/v1/save', (q, b, uid) => {
  const data = b.data; if (!data || typeof data !== 'object') throw Object.assign(new Error('veri'), { code: 400 });
  const txt = JSON.stringify(data); if (txt.length > 60000) throw Object.assign(new Error('büyük'), { code: 413 });
  const lvl = Math.max(1, Math.min(100000, data.lvl | 0));
  const cur = db.prepare('SELECT lvl FROM saves WHERE uid=?').get(uid);
  if (cur && cur.lvl > lvl && !b.force) return { ok: false, conflict: true, lvl: cur.lvl };
  db.prepare('INSERT INTO saves(uid,data,lvl,updated) VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET data=excluded.data,lvl=excluded.lvl,updated=excluded.updated').run(uid, txt, lvl, now());
  return { ok: true };
});

// Padişah Kupası: her kazanılan bölüm puan verir; hile önlemi: en fazla 15 sn'de bir kazanç
route('POST', '/v1/cup/win', (q, b, uid) => {
  const w = week(), st = Math.max(1, Math.min(3, b.stars | 0)), streak = Math.max(0, Math.min(5, b.streak | 0));
  const r = db.prepare('SELECT score,last FROM cup WHERE week=? AND uid=?').get(w, uid);
  if (r && now() - r.last < 15000) return { ok: false, tooFast: true, score: r.score };
  const add = 10 + st * 5 + streak * 2;
  db.prepare('INSERT INTO cup(week,uid,score,last) VALUES(?,?,?,?) ON CONFLICT(week,uid) DO UPDATE SET score=score+?,last=?').run(w, uid, add, now(), add, now());
  return { ok: true, add, score: db.prepare('SELECT score FROM cup WHERE week=? AND uid=?').get(w, uid).score };
});
route('GET', '/v1/cup', (q, b, uid) => {
  const w = q.get('week') === 'prev' ? week(now() - 7 * 864e5) : week();
  const top = db.prepare('SELECT u.id,u.name,u.avatar,c.score FROM cup c JOIN users u ON u.id=c.uid WHERE c.week=? ORDER BY c.score DESC LIMIT 50').all(w);
  const me = db.prepare('SELECT score FROM cup WHERE week=? AND uid=?').get(w, uid);
  const rank = me ? db.prepare('SELECT COUNT(*)+1 n FROM cup WHERE week=? AND score>?').get(w, me.score).n : null;
  const end = new Date(w + 'T00:00:00Z').getTime() + 7 * 864e5;
  return { week: w, ends: end, top, me: me ? { score: me.score, rank } : null };
});

const dayKey = () => new Date().toISOString().slice(0, 10);
route('GET', '/v1/friends', (q, b, uid) => {
  const wk = week();
  return db.prepare(`SELECT u.id,u.name,u.avatar,u.seen,s.lvl,COALESCE(c.score,0) AS week,
    EXISTS(SELECT 1 FROM gifts g WHERE g.src=? AND g.dst=u.id AND g.day=?) AS sent
    FROM friends f JOIN users u ON u.id=f.b LEFT JOIN saves s ON s.uid=u.id LEFT JOIN cup c ON c.uid=u.id AND c.week=? WHERE f.a=? ORDER BY week DESC, s.lvl DESC LIMIT 100`).all(uid, dayKey(), wk, uid);
});
route('POST', '/v1/gift', (q, b, uid) => {
  const to = String(b.to || ''); if (!db.prepare('SELECT 1 FROM friends WHERE a=? AND b=?').get(uid, to)) throw Object.assign(new Error('Arkadaş değil'), { code: 404 });
  const r = db.prepare('INSERT OR IGNORE INTO gifts(src,dst,day) VALUES(?,?,?)').run(uid, to, dayKey());
  if (!r.changes) throw Object.assign(new Error('Bugün zaten gönderdin'), { code: 409 });
  return { ok: true };
});
route('GET', '/v1/gifts', (q, b, uid) => db.prepare('SELECT g.id,u.name,u.avatar FROM gifts g JOIN users u ON u.id=g.src WHERE g.dst=? AND g.claimed=0 ORDER BY g.id DESC LIMIT 20').all(uid));
route('POST', '/v1/gifts/claim', (q, b, uid) => { const r = db.prepare('UPDATE gifts SET claimed=1 WHERE dst=? AND claimed=0 AND id IN (SELECT id FROM gifts WHERE dst=? AND claimed=0 ORDER BY id DESC LIMIT 5)').run(uid, uid); db.prepare("DELETE FROM gifts WHERE day < date('now','-14 day')").run(); return { n: r.changes }; });
route('POST', '/v1/friends', (q, b, uid) => {
  const code = String(b.code || '').toUpperCase().replace(/[^0-9A-F]/g, '');
  if (code.length < 8) throw Object.assign(new Error('kod'), { code: 400 });
  const f = db.prepare("SELECT id FROM users WHERE upper(replace(id,'-','')) LIKE ?").get(code + '%');
  if (!f || f.id === uid) throw Object.assign(new Error('Oyuncu bulunamadı'), { code: 404 });
  db.prepare('INSERT OR IGNORE INTO friends(a,b) VALUES(?,?)').run(uid, f.id); db.prepare('INSERT OR IGNORE INTO friends(a,b) VALUES(?,?)').run(f.id, uid);
  return { ok: true };
});


// Bölüm istatistikleri: zorluk ayarı için (kişisel veri yok, sadece sayaç)
route('POST', '/v1/lvl', (q, b) => {
  const n = b.n | 0, r = String(b.r || ''); if (n < 1 || n > 100000 || !/^(win|lose|quit)$/.test(r)) throw Object.assign(new Error('veri'), { code: 400 });
  db.prepare('INSERT INTO lvl(n) VALUES(?) ON CONFLICT(n) DO NOTHING').run(n);
  db.prepare(`UPDATE lvl SET tries=tries+1,wins=wins+?,quits=quits+?,movesLeft=movesLeft+? WHERE n=?`).run(r === 'win' ? 1 : 0, r === 'quit' ? 1 : 0, r === 'win' ? Math.max(0, Math.min(50, b.m | 0)) : 0, n);
  return { ok: true };
}, false);
let tuneCache = { t: 0, v: null };
route('GET', '/v1/tune', () => {
  if (now() - tuneCache.t < 600e3 && tuneCache.v) return tuneCache.v;
  const out = {};
  for (const r of db.prepare('SELECT * FROM lvl WHERE tries>=15').all()) {
    const wr = r.wins / r.tries, avgLeft = r.wins ? r.movesLeft / r.wins : 0;
    if (wr < .2) out[r.n] = 5; else if (wr < .32) out[r.n] = 3; else if (wr < .42) out[r.n] = 2;
    else if (wr > .92 && avgLeft > 8) out[r.n] = -3; else if (wr > .85 && avgLeft > 6) out[r.n] = -2;
  }
  tuneCache = { t: now(), v: { moves: out } }; return tuneCache.v;
}, false);

route('DELETE', '/v1/account', (q, b, uid) => { db.prepare('DELETE FROM users WHERE id=?').run(uid); return { ok: true, deleted: true }; });

// ---------- http
// ---------- Pilatesim test sunucusu (/p altında, test modu: giriş kodu ekranda görünür)
const PIL_PORT = 8790, PIL_ADMIN = process.env.PIL_ADMIN || 'admin-1e6728a9@pilatesim.test';
function startPil() {
  const dir = path.join(__dirname, 'pilatesim'); if (!fs.existsSync(path.join(dir, 'server', 'server.js'))) return;
  const dbPath = path.join(DATA, 'pilatesim.db'), fresh = !fs.existsSync(dbPath);
  const ch = require('node:child_process').spawn(process.execPath, [path.join(dir, 'server', 'server.js')], {
    env: { ...process.env, PORT: String(PIL_PORT), HOST: '127.0.0.1', DB_PATH: dbPath, PUBLIC_DIR: path.join(dir, 'web'), DEMO_CODES: '1', MAIL_MODE: 'log', ADMIN_EMAILS: PIL_ADMIN, BASE_URL: '', ENV_FILE: '/nonexistent' }, stdio: 'inherit' });
  ch.on('exit', c => { console.log('pilatesim kapandı', c); setTimeout(startPil, 5000); });
  if (fresh) setTimeout(() => { process.env.PIL_PORT = PIL_PORT; process.env.PIL_ADMIN = PIL_ADMIN; require('./pilatesim/seed.js')().catch(e => console.log('seed hata', e.message)); }, 2500);
}
startPil();
function pilProxy(req, res) {
  if (req.url === '/p') { res.writeHead(301, { location: '/p/' }); return res.end(); }
  const up = http.request({ host: '127.0.0.1', port: PIL_PORT, method: req.method, path: req.url.slice(2) || '/', headers: { ...req.headers, host: '127.0.0.1' } }, r => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  up.on('error', () => { res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8' }); res.end('Pilatesim açılıyor, birazdan yenile'); });
  req.pipe(up);
}
const srv = http.createServer(async (req, res) => {
  if (req.url === '/p' || req.url.startsWith('/p/')) return pilProxy(req, res);
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const send = (c, o) => { res.writeHead(c, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,DELETE,OPTIONS', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  if (req.method === 'OPTIONS') return send(204, {});
  if (limited(ip)) return send(429, { error: 'Çok fazla istek' });
  const u = new URL(req.url, 'http://x');
  const r = R[req.method + ' ' + u.pathname]; if (!r) return send(404, { error: 'yok' });
  let body = '';
  for await (const ch of req) { body += ch; if (body.length > 70000) return send(413, { error: 'büyük' }); }
  let b = {}; try { b = body ? JSON.parse(body) : {}; } catch { return send(400, { error: 'json' }); }
  const uid = verify((req.headers.authorization || '').replace(/^Bearer /, ''));
  if (r.auth && !uid) return send(401, { error: 'giriş gerekli' });
  if (uid && !db.prepare('UPDATE users SET seen=? WHERE id=?').run(now(), uid).changes && r.auth) return send(401, { error: 'hesap yok' });
  try { send(200, await r.f(u.searchParams, b, uid)); }
  catch (e) { send(e.code || 400, { error: e.code ? e.message : 'istek hatalı' }); if (!e.code) console.warn(req.method, u.pathname, e.message); }
});
srv.listen(PORT, '127.0.0.1', () => console.log('sultan sunucusu', PORT));
module.exports = { srv, db, sign, verify, week, cleanName };
