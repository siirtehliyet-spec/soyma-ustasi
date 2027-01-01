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
const GOOGLE_AUD = (process.env.GOOGLE_AUD || '195867408307-puikrj6gr809p528oohvfrlsoc67l0po.apps.googleusercontent.com').split(',').filter(Boolean);
fs.mkdirSync(DATA, { recursive: true });

const db = new DatabaseSync(path.join(DATA, 'sultan.db'));
db.exec(`PRAGMA journal_mode=WAL;PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,name TEXT,avatar INTEGER DEFAULT 0,apple TEXT UNIQUE,google TEXT UNIQUE,created INTEGER,seen INTEGER);
CREATE TABLE IF NOT EXISTS saves(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,data TEXT,lvl INTEGER,updated INTEGER);
CREATE TABLE IF NOT EXISTS cup(week TEXT,uid TEXT REFERENCES users(id) ON DELETE CASCADE,score INTEGER DEFAULT 0,last INTEGER DEFAULT 0,PRIMARY KEY(week,uid));
CREATE INDEX IF NOT EXISTS cup_w ON cup(week,score DESC);
CREATE TABLE IF NOT EXISTS lvl(n INTEGER PRIMARY KEY,tries INTEGER DEFAULT 0,wins INTEGER DEFAULT 0,quits INTEGER DEFAULT 0,movesLeft INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS gifts(id INTEGER PRIMARY KEY AUTOINCREMENT,src TEXT REFERENCES users(id) ON DELETE CASCADE,dst TEXT REFERENCES users(id) ON DELETE CASCADE,day TEXT,claimed INTEGER DEFAULT 0,UNIQUE(src,dst,day));
CREATE TABLE IF NOT EXISTS friends(a TEXT REFERENCES users(id) ON DELETE CASCADE,b TEXT REFERENCES users(id) ON DELETE CASCADE,PRIMARY KEY(a,b));
CREATE TABLE IF NOT EXISTS act(day TEXT,uid TEXT,PRIMARY KEY(day,uid));
CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY,v TEXT);
CREATE TABLE IF NOT EXISTS tune(n INTEGER PRIMARY KEY,mv INTEGER);
CREATE TABLE IF NOT EXISTS teams(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT UNIQUE COLLATE NOCASE,badge INTEGER DEFAULT 0,owner TEXT,created INTEGER);
CREATE TABLE IF NOT EXISTS tmem(tid INTEGER REFERENCES teams(id) ON DELETE CASCADE,uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,joined INTEGER);
CREATE TABLE IF NOT EXISTS treq(id INTEGER PRIMARY KEY AUTOINCREMENT,tid INTEGER,uid TEXT REFERENCES users(id) ON DELETE CASCADE,t INTEGER,got INTEGER DEFAULT 0,claimed INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS thelp(rid INTEGER,uid TEXT,PRIMARY KEY(rid,uid));
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,theme TEXT,start INTEGER,end INTEGER,goals TEXT,rewards TEXT,per INTEGER DEFAULT 1,created INTEGER);
CREATE TABLE IF NOT EXISTS evp(eid TEXT,uid TEXT REFERENCES users(id) ON DELETE CASCADE,p INTEGER DEFAULT 0,t INTEGER,PRIMARY KEY(eid,uid));
CREATE TABLE IF NOT EXISTS news(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT,body TEXT,coins INTEGER DEFAULT 0,lives INTEGER DEFAULT 0,boosters INTEGER DEFAULT 0,packs INTEGER DEFAULT 0,start INTEGER,end INTEGER,created INTEGER);
CREATE TABLE IF NOT EXISTS newsc(nid INTEGER,uid TEXT,PRIMARY KEY(nid,uid));
CREATE TABLE IF NOT EXISTS rep(kind TEXT,target TEXT,name TEXT,uid TEXT REFERENCES users(id) ON DELETE CASCADE,t INTEGER,PRIMARY KEY(kind,target,uid));`);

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
// ---------- tekil oyuncu adı: büyük/küçük harf, boşluk, nokta, i/ı farkı ve benzer Kiril/Yunan harfleri aynı ad sayılır
const BENZER = { а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i', к: 'k', м: 'm', т: 't', в: 'b', н: 'h', ѕ: 's', ј: 'j', α: 'a', ο: 'o', ν: 'v', ρ: 'p', τ: 't', κ: 'k', ι: 'i', ε: 'e' };
function nameKey(n) {
  const low = String(n || '').normalize('NFKC').replace(/[İIı]/g, 'i').toLowerCase().normalize('NFC');
  const k = [...low].map(c => BENZER[c] || c).join('').replace(/[ _.\-]/g, '');
  return k || low;
}
function nameOwner(n, uid) { return db.prepare('SELECT id FROM users WHERE nkey=? AND id<>?').get(nameKey(n), uid || ''); }
function freeName(base) { // base + sayı; 16 harfi aşmaz
  for (let i = 0; i < 60; i++) { const no = String(crypto.randomInt(i < 20 ? 10 : 1000, i < 20 ? 1000 : 1e7)), n = [...base].slice(0, 16 - no.length).join('').trim() + no; if (!nameOwner(n)) return n; }
  return 'S' + crypto.randomBytes(7).toString('hex');
}
function setName(uid, n) {
  if (nameOwner(n, uid)) throw Object.assign(new Error('Bu isim alınmış'), { code: 409, suggest: freeName(n) });
  db.prepare('UPDATE users SET name=?,nkey=? WHERE id=?').run(n, nameKey(n), uid);
}
{ // eski kayıtlar: adı ilk alan korur, aynı adı sonradan alana boş bir ad verilir (tek sefer)
  if (!db.prepare("SELECT 1 FROM pragma_table_info('users') WHERE name='nkey'").get()) db.exec('ALTER TABLE users ADD COLUMN nkey TEXT');
  const eksik = db.prepare('SELECT id,name FROM users WHERE nkey IS NULL ORDER BY (apple IS NOT NULL OR google IS NOT NULL) DESC,created,id').all();
  if (eksik.length) {
    db.exec('BEGIN'); let deg = 0;
    try {
      const sonra = [], yaz = db.prepare('UPDATE users SET name=?,nkey=? WHERE id=?');
      for (const u of eksik) { if (!u.name || nameOwner(u.name, u.id)) sonra.push(u); else yaz.run(u.name, nameKey(u.name), u.id); }
      for (const u of sonra) { const n = freeName(u.name || 'Sultan'); yaz.run(n, nameKey(n), u.id); deg++; }
      db.exec('COMMIT'); console.log('ad düzeni:', eksik.length, 'oyuncu,', deg, 'tekrar eden ad değişti');
    } catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS users_nkey ON users(nkey)');
}
function newUser() { const id = crypto.randomUUID(), n = freeName('Sultan'); db.prepare('INSERT INTO users(id,name,nkey,created,seen) VALUES(?,?,?,?,?)').run(id, n, nameKey(n), now(), now()); return id; }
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
  if (b.name != null) { const n = cleanName(b.name); if (!n) throw Object.assign(new Error('Bu isim kullanılamaz'), { code: 400 }); setName(uid, n); }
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
const tune = () => R['GET /v1/tune'].f();
route('GET', '/v1/tune', () => {
  if (now() - tuneCache.t < 600e3 && tuneCache.v) return tuneCache.v;
  const out = {};
  const auto = kvGet('diff_auto', '1') === '1';
  for (const r of (auto ? db.prepare('SELECT * FROM lvl WHERE tries>=15').all() : [])) {
    const wr = r.wins / r.tries, avgLeft = r.wins ? r.movesLeft / r.wins : 0;
    if (wr < .2) out[r.n] = 5; else if (wr < .32) out[r.n] = 3; else if (wr < .42) out[r.n] = 2;
    else if (wr > .92 && avgLeft > 8) out[r.n] = -3; else if (wr > .85 && avgLeft > 6) out[r.n] = -2;
  }
  const autoOnly = { ...out };
  for (const r of db.prepare('SELECT n,mv FROM tune').all()) out[r.n] = r.mv;
  tuneCache = { t: now(), v: { moves: out, all: +kvGet('diff_all', '0') | 0 }, a: autoOnly }; return tuneCache.v;
}, false);


// ---------- Takım (lonca)
const TMAX = 30;
const myTeam = uid => db.prepare('SELECT t.* FROM tmem m JOIN teams t ON t.id=m.tid WHERE m.uid=?').get(uid);
function teamInfo(t, uid) {
  const wk = week();
  const mem = db.prepare(`SELECT u.id,u.name,u.avatar,u.seen,COALESCE(s.lvl,0) lvl,COALESCE(c.score,0) score FROM tmem m JOIN users u ON u.id=m.uid LEFT JOIN saves s ON s.uid=u.id LEFT JOIN cup c ON c.uid=u.id AND c.week=? WHERE m.tid=? ORDER BY score DESC,lvl DESC`).all(wk, t.id);
  const reqs = db.prepare(`SELECT r.id,r.uid,r.t,r.got,u.name,u.avatar,EXISTS(SELECT 1 FROM thelp h WHERE h.rid=r.id AND h.uid=?) helped FROM treq r JOIN users u ON u.id=r.uid WHERE r.tid=? AND r.t>? AND r.got<5 ORDER BY r.id DESC LIMIT 20`).all(uid, t.id, now() - 864e5);
  return { id: t.id, name: t.name, badge: t.badge, owner: t.owner === uid, members: mem.map(m => ({ id: m.id === uid ? 'me' : m.id.slice(0, 8), name: m.name, avatar: m.avatar, lvl: m.lvl, score: m.score, on: now() - m.seen < 36e5 })), total: mem.reduce((a, m) => a + m.score, 0), reqs: reqs.map(r => ({ id: r.id, mine: r.uid === uid, u: r.uid.slice(0, 8), name: r.name, avatar: r.avatar, got: r.got, helped: !!r.helped })) };
}
route('GET', '/v1/teams', (q) => {
  const term = String(q.get('q') || '').trim().slice(0, 16), wk = week();
  const rows = db.prepare(`SELECT t.id,t.name,t.badge,COUNT(m.uid) n,COALESCE(SUM(c.score),0) score FROM teams t LEFT JOIN tmem m ON m.tid=t.id LEFT JOIN cup c ON c.uid=m.uid AND c.week=? WHERE t.name LIKE ? GROUP BY t.id ORDER BY score DESC,n DESC LIMIT 30`).all(wk, '%' + term.replace(/[%_]/g, '') + '%');
  return rows;
});
route('GET', '/v1/team', (q, b, uid) => { const t = myTeam(uid); return t ? teamInfo(t, uid) : { none: true }; });
route('POST', '/v1/team/create', (q, b, uid) => {
  if (myTeam(uid)) throw Object.assign(new Error('Zaten bir loncadasın'), { code: 400 });
  const n = cleanName(b.name); if (!n || n.length < 3) throw Object.assign(new Error('Bu isim kullanılamaz'), { code: 400 });
  if (db.prepare('SELECT name FROM teams').all().some(t => nameKey(t.name) === nameKey(n))) throw Object.assign(new Error('Bu isim alınmış'), { code: 409 });
  const r = db.prepare('INSERT INTO teams(name,badge,owner,created) VALUES(?,?,?,?)').run(n, Math.max(0, Math.min(11, b.badge | 0)), uid, now());
  db.prepare('INSERT INTO tmem(tid,uid,joined) VALUES(?,?,?)').run(r.lastInsertRowid, uid, now());
  return teamInfo(myTeam(uid), uid);
});
route('POST', '/v1/team/join', (q, b, uid) => {
  if (myTeam(uid)) throw Object.assign(new Error('Önce loncandan ayrıl'), { code: 400 });
  const t = db.prepare('SELECT * FROM teams WHERE id=?').get(b.id | 0); if (!t) throw Object.assign(new Error('Lonca bulunamadı'), { code: 404 });
  if (db.prepare('SELECT COUNT(*) n FROM tmem WHERE tid=?').get(t.id).n >= TMAX) throw Object.assign(new Error('Lonca dolu'), { code: 400 });
  db.prepare('INSERT INTO tmem(tid,uid,joined) VALUES(?,?,?)').run(t.id, uid, now());
  return teamInfo(t, uid);
});
route('POST', '/v1/team/leave', (q, b, uid) => {
  const t = myTeam(uid); if (!t) return { none: true };
  db.prepare('DELETE FROM tmem WHERE uid=?').run(uid);
  const left = db.prepare('SELECT uid FROM tmem WHERE tid=? ORDER BY joined LIMIT 1').get(t.id);
  if (!left) db.prepare('DELETE FROM teams WHERE id=?').run(t.id); else if (t.owner === uid) db.prepare('UPDATE teams SET owner=? WHERE id=?').run(left.uid, t.id);
  return { none: true };
});
route('POST', '/v1/team/ask', (q, b, uid) => {
  const t = myTeam(uid); if (!t) throw Object.assign(new Error('Loncan yok'), { code: 400 });
  const last = db.prepare('SELECT t FROM treq WHERE uid=? ORDER BY id DESC LIMIT 1').get(uid);
  if (last && now() - last.t < 4 * 36e5) throw Object.assign(new Error('Can isteğini ' + Math.ceil((4 * 36e5 - (now() - last.t)) / 6e4) + ' dk sonra yenileyebilirsin'), { code: 429 });
  db.prepare('INSERT INTO treq(tid,uid,t) VALUES(?,?,?)').run(t.id, uid, now()); return teamInfo(t, uid);
});
route('POST', '/v1/team/help', (q, b, uid) => {
  const t = myTeam(uid); if (!t) throw Object.assign(new Error('Loncan yok'), { code: 400 });
  const r = db.prepare('SELECT * FROM treq WHERE id=? AND tid=?').get(b.id | 0, t.id);
  if (!r || r.uid === uid || r.got >= 5) throw Object.assign(new Error('Bu istek kapandı'), { code: 400 });
  if (db.prepare('INSERT OR IGNORE INTO thelp(rid,uid) VALUES(?,?)').run(r.id, uid).changes) db.prepare('UPDATE treq SET got=got+1 WHERE id=?').run(r.id);
  return { ok: true, coins: 5, team: teamInfo(t, uid) };
});
route('POST', '/v1/team/claim', (q, b, uid) => {
  let n = 0; for (const r of db.prepare('SELECT id,got,claimed FROM treq WHERE uid=? AND got>claimed').all(uid)) { n += r.got - r.claimed; db.prepare('UPDATE treq SET claimed=got WHERE id=?').run(r.id); }
  return { lives: n };
});

// ---------- Etkinlikler: panelden oluşturulanlar + otomatik hafta sonu Lokum Festivali
const kvGet = (k, d) => { const r = db.prepare('SELECT v FROM kv WHERE k=?').get(k); return r ? r.v : d; };
const kvSet = (k, v) => db.prepare('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run(k, String(v));
const DEF_GOALS = [5, 12, 25, 40], DEF_REW = [{ c: 150 }, { b: 2, pk: 1 }, { c: 300, l: 3 }, { c: 1000, pk: 2 }];
function festival(t = now()) {
  const tr = new Date(t + 3 * 36e5), dow = tr.getUTCDay(), h = tr.getUTCHours();
  const on = (dow === 5 && h >= 18) || dow === 6 || dow === 0;
  const d = new Date(Date.UTC(tr.getUTCFullYear(), tr.getUTCMonth(), tr.getUTCDate()));
  const toFri = (5 - dow + 7) % 7 || (on ? 0 : 7); const fri = new Date(d.getTime() + (on ? -((dow + 2) % 7) : toFri) * 864e5);
  const start = fri.getTime() + 18 * 36e5 - 3 * 36e5, end = fri.getTime() + 3 * 864e5 - 3 * 36e5;
  const force = kvGet('fest', 'auto') === 'on', weekend = kvGet('fest_weekend', '1') === '1';
  return { id: 'lokum-' + new Date(start + 3 * 36e5).toISOString().slice(0, 10), on: (on && weekend) || force, start, end: on ? end : (force ? t + 864e5 : end), goals: DEF_GOALS, rewards: DEF_REW, per: 1, theme: 'lokum', name: 'Lokum Festivali', auto: true, weekend };
}
const evRow = r => r && { id: 'ev-' + r.id, num: r.id, name: r.name, theme: r.theme || 'lokum', start: r.start, end: r.end, goals: JSON.parse(r.goals || '[]'), rewards: JSON.parse(r.rewards || '[]'), per: r.per || 1 };
function currentEvent(t = now()) {
  const act = db.prepare('SELECT * FROM events WHERE start<=? AND end>? ORDER BY start DESC LIMIT 1').get(t, t);
  if (act) return { ...evRow(act), on: true };
  const f = festival(t); if (f.on) return f;
  const next = db.prepare('SELECT * FROM events WHERE start>? ORDER BY start LIMIT 1').get(t);
  if (next && (!f.weekend || next.start < f.start)) return { ...evRow(next), on: false };
  return f;
}
route('GET', '/v1/event', () => currentEvent(), false);
route('POST', '/v1/evp', (q, b, uid) => {
  const id = String(b.id || '').slice(0, 40), p = Math.max(0, Math.min(10000, b.p | 0)); if (!id) throw Object.assign(new Error('id'), { code: 400 });
  db.prepare('INSERT INTO evp(eid,uid,p,t) VALUES(?,?,?,?) ON CONFLICT(eid,uid) DO UPDATE SET p=MAX(p,excluded.p),t=excluded.t').run(id, uid, p, now());
  return { ok: true };
});
route('GET', '/v1/evtop', (q, b, uid) => db.prepare('SELECT substr(u.id,1,8) i,u.name,u.avatar,e.p,(e.uid=?) me FROM evp e JOIN users u ON u.id=e.uid WHERE e.eid=? ORDER BY e.p DESC LIMIT 20').all(uid, String(q.get('id') || '')));
// ---------- Duyurular ve herkese hediye
route('GET', '/v1/news', (q, b, uid) => db.prepare('SELECT id,title,body,coins,lives,boosters,packs FROM news WHERE start<=? AND end>? AND id NOT IN (SELECT nid FROM newsc WHERE uid=?) ORDER BY id LIMIT 3').all(now(), now(), uid));
route('POST', '/v1/news/claim', (q, b, uid) => {
  const n = db.prepare('SELECT * FROM news WHERE id=? AND start<=? AND end>?').get(b.id | 0, now(), now()); if (!n) throw Object.assign(new Error('Duyuru bitti'), { code: 404 });
  if (!db.prepare('INSERT OR IGNORE INTO newsc(nid,uid) VALUES(?,?)').run(n.id, uid).changes) return { coins: 0, lives: 0, boosters: 0, packs: 0 };
  return { coins: n.coins, lives: n.lives, boosters: n.boosters, packs: n.packs };
});

// ---------- Yönetim paneli
const SETUP_SHA = 'd3f3089ddaf14d57ee7bd6c2f531ab72e94cabf98757126cf7535804b1badb1f';
const ASECRET = crypto.createHash('sha256').update(SECRET + ':admin').digest();
const admTok = () => { const p = b64u(JSON.stringify({ a: 1, e: now() + 12 * 36e5 })); return p + '.' + crypto.createHmac('sha256', ASECRET).update(p).digest('base64url'); };
function admOk(h) {
  const tok = String(h || '').replace(/^Admin /, ''); const [p, s] = tok.split('.'); if (!p || !s) return false;
  const want = crypto.createHmac('sha256', ASECRET).update(p).digest('base64url');
  if (s.length !== want.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want))) return false;
  try { return JSON.parse(Buffer.from(p, 'base64url')).e > now(); } catch { return false; }
}
const ALIM = new Map();
function admLimit(ip) { const t = now(), r = ALIM.get(ip) || { t, n: 0 }; if (t - r.t > 6e5) { r.t = t; r.n = 0; } r.n++; ALIM.set(ip, r); if (r.n > 6) throw Object.assign(new Error('Çok fazla deneme, 10 dk bekle'), { code: 429 }); }
const hashPw = (pw, salt) => crypto.scryptSync(String(pw), salt, 32).toString('hex');
route('GET', '/admin/state', () => ({ setup: !db.prepare("SELECT 1 FROM kv WHERE k='admpw'").get() }), false);
route('POST', '/admin/setup', (q, b, uid, ip) => {
  admLimit(ip);
  if (db.prepare("SELECT 1 FROM kv WHERE k='admpw'").get()) throw Object.assign(new Error('Şifre zaten belirlenmiş'), { code: 400 });
  if (crypto.createHash('sha256').update(String(b.code || '').normalize('NFKC').toUpperCase().replace(/[\u2010-\u2015\u2212_ ]/g, '-').replace(/\s+/g, '').replace(/O/g, '0').replace(/^SM-?/, 'SM-').replace(/^(SM-[0-9A-F]{8})-?([0-9A-F]{8})$/, '$1-$2')).digest('hex') !== SETUP_SHA) throw Object.assign(new Error('Kurulum kodu yanlış'), { code: 403 });
  if (String(b.pass || '').length < 8) throw Object.assign(new Error('Şifre en az 8 karakter olmalı'), { code: 400 });
  const salt = crypto.randomBytes(16).toString('hex'); db.prepare("INSERT INTO kv(k,v) VALUES('admpw',?)").run(salt + ':' + hashPw(b.pass, salt));
  return { token: admTok() };
}, false);
route('POST', '/admin/login', (q, b, uid, ip) => {
  admLimit(ip);
  const r = db.prepare("SELECT v FROM kv WHERE k='admpw'").get(); if (!r) throw Object.assign(new Error('Önce şifre belirle'), { code: 400 });
  const [salt, h] = r.v.split(':'), x = hashPw(b.pass || '', salt);
  if (!crypto.timingSafeEqual(Buffer.from(x), Buffer.from(h))) throw Object.assign(new Error('Şifre yanlış'), { code: 403 });
  ALIM.delete(ip); return { token: admTok() };
}, false);
const admRoute = (m, p, f) => route(m, p, (q, b, uid, ip, hdr) => { if (!admOk(hdr)) throw Object.assign(new Error('Yetki yok'), { code: 401 }); return f(q, b); }, false);
admRoute('GET', '/admin/api/stats', (q) => {
  const day = new Date(now() + 3 * 36e5).toISOString().slice(0, 10), t = now();
  const one = (sql, ...a) => db.prepare(sql).get(...a).n;
  const days = db.prepare('SELECT day,COUNT(*) n FROM act WHERE day>=? GROUP BY day ORDER BY day').all(new Date(t + 3 * 36e5 - 13 * 864e5).toISOString().slice(0, 10));
  const news = db.prepare("SELECT date((created+10800000)/1000,'unixepoch') day,COUNT(*) n FROM users WHERE created>? GROUP BY day ORDER BY day").all(t - 14 * 864e5);
  const lv = db.prepare('SELECT n,tries,wins,quits,movesLeft,(SELECT mv FROM tune WHERE tune.n=lvl.n) mv FROM lvl ORDER BY n LIMIT 400').all();
  const dist = db.prepare('SELECT (lvl/10)*10 b,COUNT(*) n FROM saves GROUP BY b ORDER BY b').all();
  const ord = { seen: 'u.seen DESC', lvl: 'lvl DESC', created: 'u.created DESC' }[q.get('sort')] || 'u.seen DESC';
  const term = String(q.get('q') || '').slice(0, 20);
  const users = db.prepare(`SELECT u.name,u.avatar,u.created,u.seen,u.apple IS NOT NULL apple,COALESCE(s.lvl,0) lvl,substr(u.id,1,8) code,(SELECT t.name FROM tmem m JOIN teams t ON t.id=m.tid WHERE m.uid=u.id) team FROM users u LEFT JOIN saves s ON s.uid=u.id WHERE u.name LIKE ? ORDER BY ${ord} LIMIT 200`).all('%' + term.replace(/[%_]/g, '') + '%');
  return {
    total: one('SELECT COUNT(*) n FROM users'), today: one('SELECT COUNT(*) n FROM act WHERE day=?', day), newToday: one('SELECT COUNT(*) n FROM users WHERE created>?', t - ((t + 3 * 36e5) % 864e5)),
    wau: one('SELECT COUNT(DISTINCT uid) n FROM act WHERE day>=?', new Date(t + 3 * 36e5 - 6 * 864e5).toISOString().slice(0, 10)), apple: one('SELECT COUNT(*) n FROM users WHERE apple IS NOT NULL'),
    teams: one('SELECT COUNT(*) n FROM teams'), days, news, lv, dist, users, fest: currentEvent(),
    avgLvl: Math.round((db.prepare('SELECT AVG(lvl) a FROM saves').get().a || 0) * 10) / 10,
    away: one('SELECT COUNT(*) n FROM users WHERE seen<?', t - 3 * 864e5),
    d1: (() => { const y = new Date(t + 3 * 36e5 - 864e5).toISOString().slice(0, 10); const c = db.prepare("SELECT COUNT(*) n FROM users WHERE date((created+10800000)/1000,'unixepoch')=?").get(y).n; const b = db.prepare("SELECT COUNT(*) n FROM users u WHERE date((u.created+10800000)/1000,'unixepoch')=? AND EXISTS(SELECT 1 FROM act a WHERE a.uid=u.id AND a.day=?)").get(y, day).n; return { c, b }; })(),
    hard: db.prepare('SELECT n,tries,wins FROM lvl WHERE tries>=5 ORDER BY (wins*1.0/tries) ASC LIMIT 10').all(),
    tuneAuto: (tune(), { moves: tuneCache.a || {} }),
  };
});
admRoute('POST', '/admin/api/tune', (q, b) => {
  const n = b.n | 0; if (n < 1) throw Object.assign(new Error('bölüm'), { code: 400 });
  if (b.mv === null || b.mv === '' || b.mv === undefined) db.prepare('DELETE FROM tune WHERE n=?').run(n);
  else db.prepare('INSERT INTO tune(n,mv) VALUES(?,?) ON CONFLICT(n) DO UPDATE SET mv=excluded.mv').run(n, Math.max(-10, Math.min(15, b.mv | 0)));
  tuneCache.t = 0; return { ok: true };
});

admRoute('GET', '/admin/api/settings', () => ({ diff_all: +kvGet('diff_all', '0'), diff_auto: kvGet('diff_auto', '1') === '1', fest_weekend: kvGet('fest_weekend', '1') === '1', fest_force: kvGet('fest', 'auto') === 'on' }));
admRoute('POST', '/admin/api/settings', (q, b) => {
  if (b.diff_all != null) kvSet('diff_all', Math.max(-3, Math.min(6, b.diff_all | 0)));
  if (b.diff_auto != null) kvSet('diff_auto', b.diff_auto ? '1' : '0');
  if (b.fest_weekend != null) kvSet('fest_weekend', b.fest_weekend ? '1' : '0');
  if (b.fest_force != null) kvSet('fest', b.fest_force ? 'on' : 'auto');
  tuneCache.t = 0; return { ok: true };
});
admRoute('POST', '/admin/api/tune/range', (q, b) => {
  const a = Math.max(1, b.from | 0), z = Math.min(2000, b.to | 0); if (z < a || z - a > 500) throw Object.assign(new Error('Aralık hatalı'), { code: 400 });
  for (let n = a; n <= z; n++) { if (b.mv === null || b.mv === '') db.prepare('DELETE FROM tune WHERE n=?').run(n); else db.prepare('INSERT INTO tune(n,mv) VALUES(?,?) ON CONFLICT(n) DO UPDATE SET mv=excluded.mv').run(n, Math.max(-10, Math.min(15, b.mv | 0))); }
  tuneCache.t = 0; return { ok: true, n: z - a + 1 };
});
const cleanTxt = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);
admRoute('GET', '/admin/api/events', () => db.prepare('SELECT * FROM events ORDER BY start DESC LIMIT 50').all().map(r => ({ ...evRow(r), players: db.prepare('SELECT COUNT(*) n FROM evp WHERE eid=?').get('ev-' + r.id).n, top: db.prepare('SELECT u.name,e.p FROM evp e JOIN users u ON u.id=e.uid WHERE e.eid=? ORDER BY e.p DESC LIMIT 5').all('ev-' + r.id) })));
admRoute('POST', '/admin/api/events', (q, b) => {
  const name = cleanTxt(b.name, 30); if (name.length < 3) throw Object.assign(new Error('Etkinlik adı en az 3 harf'), { code: 400 });
  const start = +b.start, end = +b.end; if (!(start > 0) || !(end > start)) throw Object.assign(new Error('Bitiş, başlangıçtan sonra olmalı'), { code: 400 });
  if (end - start > 31 * 864e5) throw Object.assign(new Error('Etkinlik en fazla 31 gün sürebilir'), { code: 400 });
  const goals = (b.goals || []).map(x => Math.max(1, Math.min(9999, x | 0))).slice(0, 6); if (goals.length < 1 || goals.some((g, i) => i && g <= goals[i - 1])) throw Object.assign(new Error('Hedefler küçükten büyüğe sıralı olmalı'), { code: 400 });
  const rewards = goals.map((_, i) => { const r = (b.rewards || [])[i] || {}; return { c: Math.max(0, Math.min(10000, r.c | 0)), b: Math.max(0, Math.min(10, r.b | 0)), l: Math.max(0, Math.min(5, r.l | 0)), pk: Math.max(0, Math.min(5, r.pk | 0)) }; });
  const ov = db.prepare('SELECT id FROM events WHERE start<? AND end>? AND id!=?').get(end, start, b.id | 0); if (ov) throw Object.assign(new Error('Bu tarihlerde başka bir etkinlik var'), { code: 409 });
  const theme = ['lokum', 'baklava', 'lale', 'hazine', 'kandil'].includes(b.theme) ? b.theme : 'lokum', per = Math.max(1, Math.min(5, b.per | 0));
  if (b.id) db.prepare('UPDATE events SET name=?,theme=?,start=?,end=?,goals=?,rewards=?,per=? WHERE id=?').run(name, theme, start, end, JSON.stringify(goals), JSON.stringify(rewards), per, b.id | 0);
  else db.prepare('INSERT INTO events(name,theme,start,end,goals,rewards,per,created) VALUES(?,?,?,?,?,?,?,?)').run(name, theme, start, end, JSON.stringify(goals), JSON.stringify(rewards), per, now());
  return { ok: true };
});
admRoute('POST', '/admin/api/events/del', (q, b) => { db.prepare('DELETE FROM events WHERE id=?').run(b.id | 0); return { ok: true }; });
admRoute('GET', '/admin/api/news', () => db.prepare('SELECT n.*,(SELECT COUNT(*) FROM newsc c WHERE c.nid=n.id) claims FROM news n ORDER BY id DESC LIMIT 50').all());
admRoute('POST', '/admin/api/news', (q, b) => {
  const title = cleanTxt(b.title, 40), body = cleanTxt(b.body, 300); if (title.length < 2) throw Object.assign(new Error('Başlık gerekli'), { code: 400 });
  const start = +b.start || now(), end = +b.end || now() + 7 * 864e5; if (end <= start) throw Object.assign(new Error('Bitiş tarihi hatalı'), { code: 400 });
  db.prepare('INSERT INTO news(title,body,coins,lives,boosters,packs,start,end,created) VALUES(?,?,?,?,?,?,?,?,?)').run(title, body, Math.max(0, Math.min(5000, b.coins | 0)), Math.max(0, Math.min(5, b.lives | 0)), Math.max(0, Math.min(5, b.boosters | 0)), Math.max(0, Math.min(3, b.packs | 0)), start, end, now());
  return { ok: true };
});
admRoute('POST', '/admin/api/news/del', (q, b) => { db.prepare('DELETE FROM news WHERE id=?').run(b.id | 0); db.prepare('DELETE FROM newsc WHERE nid=?').run(b.id | 0); return { ok: true }; });
admRoute('GET', '/admin/api/teams', () => db.prepare(`SELECT t.name,t.created,COUNT(m.uid) n,COALESCE(SUM(c.score),0) score FROM teams t LEFT JOIN tmem m ON m.tid=t.id LEFT JOIN cup c ON c.uid=m.uid AND c.week=? GROUP BY t.id ORDER BY score DESC,n DESC LIMIT 50`).all(week()));
admRoute('POST', '/admin/api/fest', (q, b) => { db.prepare("INSERT INTO kv(k,v) VALUES('fest',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").run(b.on ? 'on' : 'auto'); return festival(); });

// ---------- Uygunsuz isim bildirimi (oyuncu ve lonca adları)
route('POST', '/v1/report', (q, b, uid) => {
  const team = b.kind === 'team', id = String(b.id || '');
  const x = team ? db.prepare('SELECT id,name FROM teams WHERE id=?').get(+id | 0) : /^[0-9a-zA-Z-]{8,40}$/.test(id) ? db.prepare('SELECT id,name FROM users WHERE substr(id,1,?)=?').get(id.length, id) : null;
  if (!x) throw Object.assign(new Error('Bulunamadı'), { code: 404 });
  db.prepare('INSERT OR IGNORE INTO rep(kind,target,name,uid,t) VALUES(?,?,?,?,?)').run(team ? 'team' : 'user', String(x.id), x.name, uid, now());
  return { ok: true };
});
admRoute('GET', '/admin/api/reports', () => db.prepare(`SELECT r.kind,r.target,COUNT(*) n,MAX(r.t) t,CASE r.kind WHEN 'team' THEN (SELECT name FROM teams WHERE id=CAST(r.target AS INTEGER)) ELSE (SELECT name FROM users WHERE id=r.target) END name FROM rep r GROUP BY r.kind,r.target ORDER BY n DESC,t DESC LIMIT 100`).all().filter(r => r.name));
admRoute('POST', '/admin/api/reports', (q, b) => {
  const id = String(b.target || ''), k = b.kind === 'team' ? 'team' : 'user', nn = crypto.randomInt(1000, 1e6);
  if (b.reset) { if (k === 'team') db.prepare('UPDATE teams SET name=? WHERE id=?').run('Lonca' + nn, +id | 0); else if (db.prepare('SELECT 1 FROM users WHERE id=?').get(id)) setName(id, freeName('Oyuncu')); }
  db.prepare('DELETE FROM rep WHERE kind=? AND target=?').run(k, id); return { ok: true };
});

route('DELETE', '/v1/account', (q, b, uid) => { db.prepare('DELETE FROM users WHERE id=?').run(uid); for (const t of ['act', 'newsc', 'thelp']) db.prepare(`DELETE FROM ${t} WHERE uid=?`).run(uid); db.prepare("DELETE FROM rep WHERE kind='user' AND target=?").run(uid); return { ok: true, deleted: true }; });

// ---------- Herkese açık sohbet: mesajlar 5 saat durur, sonra tamamen silinir
db.exec(`CREATE TABLE IF NOT EXISTS chat(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT REFERENCES users(id) ON DELETE CASCADE,t INTEGER,m TEXT,hid INTEGER DEFAULT 0);
CREATE INDEX IF NOT EXISTS chat_t ON chat(t);
CREATE TABLE IF NOT EXISTS chrep(mid INTEGER,uid TEXT REFERENCES users(id) ON DELETE CASCADE,src TEXT,m TEXT,t INTEGER,PRIMARY KEY(mid,src));
CREATE TABLE IF NOT EXISTS chban(uid TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,till INTEGER);`);
const CH_TTL = 5 * 36e5, CH_MAX = 140, CH_REP = 3, REP_TTL = 7 * 864e5;
const chatClean = () => { db.prepare('DELETE FROM chat WHERE t<?').run(now() - CH_TTL); db.prepare('DELETE FROM chrep WHERE t<?').run(now() - REP_TTL); db.prepare('DELETE FROM chban WHERE till<?').run(now()); };
chatClean(); setInterval(chatClean, 60000).unref();
// kelime kelime bakar ("eksik", "klasik" gibi temiz sözcükler takılmaz)
const CB_EX = new Set('aq amk amq mk sik sg siktir göt piç oç yarak yarrak ibne gavat fuck shit bitch dick cock pussy cunt nigger nigga fag porn porno sex seks slut whore rape kys'.split(' '));
const CB_ST = ['amına', 'amina', 'amcık', 'amcik', 'orosp', 'orusp', 'sikt', 'sikey', 'sikim', 'sikiş', 'sikis', 'siker', 'sikik', 'yarra', 'götün', 'gotun', 'götver', 'gotver', 'piçin', 'picin', 'kahpe', 'pezev', 'kaltak', 'fahiş', 'fahis', 'anan', 'fuck', 'shit', 'bitch', 'asshole', 'motherf', 'porn', 'nigg', 'whore', 'faggot', 'intihar'];
const CB_OK = ['ananas', 'anane', 'anneanne'];
function chatBad(m) {
  const n = m.toLocaleLowerCase('tr').replace(/0/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/4|@/g, 'a').replace(/5|\$/g, 's');
  const w = n.split(/[^a-zçğıöşüâîû]+/).filter(Boolean), q = x => x.replace(/(.)\1+/g, '$1');
  const hit = x => !CB_OK.some(k => x.startsWith(k)) && (CB_EX.has(x) || CB_EX.has(q(x)) || CB_ST.some(k => x.startsWith(k) || q(x).startsWith(k)));
  if (w.some(hit)) return true;
  let run = ''; for (const x of [...w, 'xx']) { if (x.length === 1) run += x; else { if (run.length > 2 && hit(run)) return true; run = ''; } } // "s i k t i r"
  return false;
}
const chatPrivate = m => /(https?:|www\.|\b[a-z0-9-]+\.(com|net|org|tr|io|me|co|xyz|info|app|gg|ru)\b|t\.me|wa\.me|discord)/i.test(m) || /[^\s@]+@[^\s@]+\.[a-z]/i.test(m) || (m.match(/\d/g) || []).length >= 7;
const fail = (code, msg) => { throw Object.assign(new Error(msg), { code }); };
const chBan = uid => { const r = db.prepare('SELECT till FROM chban WHERE uid=? AND till>?').get(uid, now()); return r ? r.till : 0; };
function chatList(uid, after) {
  const rows = db.prepare(`SELECT c.id,c.uid,c.t,c.m,u.name,u.avatar,COALESCE(s.lvl,1) lvl,t.name team FROM chat c JOIN users u ON u.id=c.uid LEFT JOIN saves s ON s.uid=c.uid LEFT JOIN tmem m ON m.uid=c.uid LEFT JOIN teams t ON t.id=m.tid WHERE c.hid=0 AND c.t>? AND c.id>? ORDER BY c.id DESC LIMIT 80`).all(now() - CH_TTL, after).reverse();
  return rows.map(r => ({ id: r.id, u: r.uid.slice(0, 8), me: r.uid === uid, name: r.name, avatar: r.avatar, lvl: r.lvl, team: r.team || '', t: r.t, m: r.m }));
}
// ids: gizlenen/silinen mesajlar telefondan da kalksın diye ekrandaki geçerli mesaj numaraları
const chatOut = (uid, after) => ({ now: now(), ttl: CH_TTL, ban: chBan(uid), msgs: chatList(uid, after), ids: db.prepare('SELECT id FROM chat WHERE hid=0 AND t>? ORDER BY id DESC LIMIT 80').all(now() - CH_TTL).map(r => r.id), on: db.prepare('SELECT COUNT(*) n FROM users WHERE seen>?').get(now() - 5 * 60000).n });
route('GET', '/v1/chat', (q, b, uid) => chatOut(uid, Math.max(0, +q.get('after') | 0)));
route('POST', '/v1/chat', (q, b, uid) => {
  const m = String(b.m || '').normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!m) fail(400, 'Boş mesaj'); if ([...m].length > CH_MAX) fail(400, 'Mesaj çok uzun');
  if (chBan(uid)) fail(403, 'Sohbete yazman geçici olarak kapatıldı');
  if (chatBad(m)) fail(400, 'Mesajda uygunsuz söz var');
  if (chatPrivate(m)) fail(400, 'Telefon, e-posta ve bağlantı paylaşılamaz');
  const l = db.prepare('SELECT t,m FROM chat WHERE uid=? ORDER BY id DESC LIMIT 20').all(uid);
  if (l[0] && now() - l[0].t < 3000) fail(429, 'Biraz yavaş, birkaç saniye bekle');
  if (l[0] && l[0].m === m && now() - l[0].t < 60000) fail(429, 'Aynı mesajı az önce yazdın');
  if (l.length >= 20 && now() - l[19].t < 600000) fail(429, 'Çok mesaj yazdın, biraz ara ver');
  db.prepare('INSERT INTO chat(uid,t,m) VALUES(?,?,?)').run(uid, now(), m);
  return chatOut(uid, Math.max(0, b.after | 0));
});
route('POST', '/v1/chat/del', (q, b, uid) => { db.prepare('DELETE FROM chat WHERE id=? AND uid=?').run(b.id | 0, uid); return { ok: true }; });
route('POST', '/v1/chat/report', (q, b, uid) => {
  const c = db.prepare('SELECT id,uid,m FROM chat WHERE id=?').get(b.id | 0); if (!c) fail(404, 'Mesaj bulunamadı'); if (c.uid === uid) fail(400, 'Kendi mesajın');
  db.prepare('INSERT OR IGNORE INTO chrep(mid,uid,src,m,t) VALUES(?,?,?,?,?)').run(c.id, c.uid, uid, c.m, now());
  if (db.prepare('SELECT COUNT(*) n FROM chrep WHERE mid=?').get(c.id).n >= CH_REP) db.prepare('UPDATE chat SET hid=1 WHERE id=?').run(c.id);
  return { ok: true };
});
admRoute('GET', '/admin/api/chat', () => ({
  reps: db.prepare('SELECT r.mid,r.uid,r.m,COUNT(*) n,MAX(r.t) t,u.name,EXISTS(SELECT 1 FROM chban b WHERE b.uid=r.uid AND b.till>?) ban FROM chrep r JOIN users u ON u.id=r.uid GROUP BY r.mid ORDER BY n DESC,t DESC LIMIT 100').all(now()),
  last: db.prepare('SELECT c.id mid,c.uid,c.m,c.t,c.hid,u.name,EXISTS(SELECT 1 FROM chban b WHERE b.uid=c.uid AND b.till>?) ban FROM chat c JOIN users u ON u.id=c.uid WHERE c.t>? ORDER BY c.id DESC LIMIT 100').all(now(), now() - CH_TTL) }));
admRoute('POST', '/admin/api/chat', (q, b) => {
  const id = b.mid | 0, u = String(b.uid || '');
  if (b.act === 'del') { db.prepare('DELETE FROM chat WHERE id=?').run(id); db.prepare('DELETE FROM chrep WHERE mid=?').run(id); }
  else if (b.act === 'ok') { db.prepare('UPDATE chat SET hid=0 WHERE id=?').run(id); db.prepare('DELETE FROM chrep WHERE mid=?').run(id); }
  else if (b.act === 'ban') { db.prepare('INSERT INTO chban(uid,till) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET till=excluded.till').run(u, now() + Math.max(1, Math.min(3650, b.days | 0 || 1)) * 864e5); db.prepare('DELETE FROM chat WHERE uid=?').run(u); db.prepare('DELETE FROM chrep WHERE uid=?').run(u); }
  else if (b.act === 'unban') db.prepare('DELETE FROM chban WHERE uid=?').run(u);
  return { ok: true };
});

// ---------- http
// ---------- Pilatesim sunucusu (/p altında). Kod yalnız örnek stüdyo hesabında ekranda çıkar; yönetim bu panelden açılır.
const PIL_PORT = 8790, PIL_ADMIN = 'yonetim@pilatesim.local', PIL_KEY = crypto.randomBytes(32).toString('hex');
admRoute('POST', '/admin/api/pilatesim', async () => {
  const r = await fetch(`http://127.0.0.1:${PIL_PORT}/api/auth/yonetim`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-yonetim': PIL_KEY }, body: '{}' }).catch(() => null);
  if (!r || !r.ok) throw Object.assign(new Error('Pilatesim açılıyor, birazdan dene'), { code: 502 });
  return { token: (await r.json()).token };
});
function startPil() {
  const dir = path.join(__dirname, 'pilatesim'); if (!fs.existsSync(path.join(dir, 'server', 'server.js'))) return;
  const dbPath = path.join(DATA, 'pilatesim.db'), fresh = !fs.existsSync(dbPath);
  const yedek = path.join(DATA, 'pilatesim-onceki.db'); if (!fresh && !fs.existsSync(yedek)) try { new (require('node:sqlite').DatabaseSync)(dbPath).exec(`VACUUM INTO '${yedek}'`); } catch (e) { console.log('pilatesim yedek', e.message); }
  const ch = require('node:child_process').spawn(process.execPath, [path.join(dir, 'server', 'server.js')], {
    env: { ...process.env, PORT: String(PIL_PORT), HOST: '127.0.0.1', DB_PATH: dbPath, PUBLIC_DIR: path.join(dir, 'web'), DEMO_CODES: '0', DEMO_EMAILS: 'ornek-studyo@pilatesim.test,ornek-uye@pilatesim.test', ADMIN_KEY: PIL_KEY, MAIL_MODE: 'log', ADMIN_EMAILS: PIL_ADMIN, APPLE_AUDIENCES: 'com.hozancelepkolu.pilatesim', APNS_TOPIC: 'com.hozancelepkolu.pilatesim', BASE_URL: '', ENV_FILE: '/nonexistent' }, stdio: 'inherit' });
  ch.on('exit', c => { console.log('pilatesim kapandı', c); setTimeout(startPil, 5000); });
  if (fresh) setTimeout(() => { process.env.PIL_PORT = PIL_PORT; process.env.PIL_KEY = PIL_KEY; require('./pilatesim/seed.js')().catch(e => console.log('seed hata', e.message)); }, 2500);
}
startPil();
function pilProxy(req, res) {
  if (req.url === '/p') { res.writeHead(301, { location: '/p/' }); return res.end(); }
  const up = http.request({ host: '127.0.0.1', port: PIL_PORT, method: req.method, path: req.url.slice(2) || '/', headers: { ...req.headers, host: '127.0.0.1' } }, r => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  up.on('error', () => { res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8' }); res.end('Pilatesim açılıyor, birazdan yenile'); });
  req.pipe(up);
}
const AD_EN = { 'Bu isim alınmış': 'This name is taken', 'Bu isim kullanılamaz': 'This name is not allowed' };
process.on('unhandledRejection', e => console.warn('beklenmeyen', e && e.stack));
const srv = http.createServer(async (req, res) => {
  if (req.url === '/p' || req.url.startsWith('/p/')) return pilProxy(req, res);
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const send = (c, o) => { res.writeHead(c, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,DELETE,OPTIONS', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  if (req.method === 'OPTIONS') return send(204, {});
  if (limited(ip)) return send(429, { error: 'Çok fazla istek' });
  let u; try { u = new URL(req.url, 'http://x'); } catch { return send(400, { error: 'adres' }); }
  if (req.method === 'GET' && (u.pathname === '/admin' || u.pathname === '/admin/')) { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-frame-options': 'DENY', 'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:" }); return res.end(fs.readFileSync(path.join(__dirname, 'admin.html'))); }
  const r = R[req.method + ' ' + u.pathname]; if (!r) return send(404, { error: 'yok' });
  let body = '';
  try { for await (const ch of req) { body += ch; if (body.length > 70000) return send(413, { error: 'büyük' }); } } catch { return res.destroy(); }
  let b = {}; try { b = body ? JSON.parse(body) : {}; } catch { return send(400, { error: 'json' }); }
  const uid = verify((req.headers.authorization || '').replace(/^Bearer /, ''));
  if (r.auth && !uid) return send(401, { error: 'giriş gerekli' });
  if (uid && !db.prepare('UPDATE users SET seen=? WHERE id=?').run(now(), uid).changes && r.auth) return send(401, { error: 'hesap yok' });
  if (uid) db.prepare('INSERT OR IGNORE INTO act(day,uid) VALUES(?,?)').run(new Date(now() + 3 * 36e5).toISOString().slice(0, 10), uid);
  try { send(200, await r.f(u.searchParams, b, uid, ip, req.headers.authorization)); }
  catch (e) { if (!Number.isInteger(e.code)) { if (e.code) console.warn('ic hata', e.code, e.message); e = Object.assign(new Error('istek hatalı'), { stack: e.stack }); }
    send(e.code || 400, { error: !e.code ? 'istek hatalı' : /^tr/i.test(req.headers['accept-language'] || 'tr') ? e.message : AD_EN[e.message] || e.message, ...(e.suggest ? { suggest: e.suggest } : {}) }); if (!e.code) console.warn(req.method, u.pathname, e.message); }
});
srv.listen(PORT, '127.0.0.1', () => console.log('sultan sunucusu', PORT));
module.exports = { srv, db, sign, verify, week, cleanName, nameKey, chatBad, chatPrivate, chatClean };
