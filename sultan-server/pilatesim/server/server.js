'use strict';
/*
 * Pilatesim sunucusu
 * - Ek paket gerektirmez: Node 22+ (yerleşik node:sqlite, fetch, crypto, http2)
 * - Veritabanı: tek SQLite dosyası (gece yedeklenir)
 * - Giriş: e-posta kodu, Apple ile giriş, Google ile giriş (SMS yok)
 * - Bildirim: uygulama içi bildirim listesi + (ayarlanırsa) iPhone/Android push
 */
const http = require('node:http');
const http2 = require('node:http2');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

/* ---------------- ayarlar ---------------- */
function loadEnvFile(p) {
  try {
    for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch (e) { /* dosya yoksa sorun değil */ }
}
loadEnvFile(process.env.ENV_FILE || path.join(__dirname, '.env'));
const E = process.env;
const list = v => String(v || '').split(',').map(x => x.trim()).filter(Boolean);
const CFG = {
  port: +E.PORT || 8080,
  host: E.HOST || '127.0.0.1',
  db: E.DB_PATH || path.join(__dirname, 'data', 'pilatesim.db'),
  pub: E.PUBLIC_DIR || path.join(__dirname, '..', 'web'),
  baseUrl: (E.BASE_URL || '').replace(/\/$/, ''),
  admins: list(E.ADMIN_EMAILS).map(x => x.toLowerCase()),
  demoCodes: E.DEMO_CODES === '1',
  demoMails: list(E.DEMO_EMAILS).map(x => x.toLowerCase()), // yalnız bu örnek hesapların kodu ekranda çıkar
  adminKey: E.ADMIN_KEY || '',
  mail: { mode: E.MAIL_MODE || 'log', key: E.MAIL_API_KEY || '', from: E.MAIL_FROM || '', fromName: E.MAIL_FROM_NAME || 'Pilatesim' },
  apple: { aud: list(E.APPLE_AUDIENCES), teamId: E.APPLE_TEAM_ID || '', keyId: E.APPLE_KEY_ID || '', keyPath: E.APPLE_KEY_PATH || '', servicesId: E.APPLE_SERVICES_ID || '' },
  google: { aud: list(E.GOOGLE_CLIENT_IDS), web: E.GOOGLE_WEB_CLIENT_ID || '' },
  apns: { keyPath: E.APNS_KEY_PATH || '', keyId: E.APNS_KEY_ID || '', teamId: E.APNS_TEAM_ID || E.APPLE_TEAM_ID || '', topic: E.APNS_TOPIC || '', prod: E.APNS_PROD !== '0' },
  fcm: { sa: E.FCM_SERVICE_ACCOUNT || '' },
  origins: list(E.CORS_ORIGINS || 'capacitor://localhost,https://localhost,http://localhost'),
};
const log = (...a) => console.log(new Date().toISOString(), ...a);

/* ---------------- veritabanı ---------------- */
fs.mkdirSync(path.dirname(CFG.db), { recursive: true });
const db = new DatabaseSync(CFG.db);
db.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, name TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '', email TEXT, apple_sub TEXT UNIQUE, google_sub TEXT UNIQUE,
  apple_refresh TEXT, apple_client TEXT, login INTEGER NOT NULL DEFAULT 1, created TEXT NOT NULL, deleted INTEGER NOT NULL DEFAULT 0);
CREATE UNIQUE INDEX IF NOT EXISTS users_email ON users(email) WHERE email IS NOT NULL AND login=1;
CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, created TEXT NOT NULL, seen TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS email_codes(email TEXT PRIMARY KEY, hash TEXT NOT NULL, expires INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0, sent INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS studios(id TEXT PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL DEFAULT '', dist TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '', addr TEXT NOT NULL DEFAULT '',
  owner TEXT NOT NULL DEFAULT '', owner_user TEXT REFERENCES users(id), plan TEXT NOT NULL DEFAULT 'free', status TEXT NOT NULL DEFAULT 'pending', cancelH INTEGER NOT NULL DEFAULT 12, created TEXT NOT NULL, last_remind TEXT);
CREATE TABLE IF NOT EXISTS staff(studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, role TEXT NOT NULL DEFAULT 'owner', PRIMARY KEY(studio,user));
CREATE TABLE IF NOT EXISTS classes(id TEXT PRIMARY KEY, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, date TEXT NOT NULL, time TEXT NOT NULL, name TEXT NOT NULL, coach TEXT NOT NULL DEFAULT '', cap INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS classes_sd ON classes(studio,date);
CREATE TABLE IF NOT EXISTS packs(id TEXT PRIMARY KEY, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, name TEXT NOT NULL, lessons INTEGER NOT NULL, days INTEGER NOT NULL, price INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS mem(id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id), studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, pack TEXT NOT NULL, packName TEXT NOT NULL DEFAULT '',
  left INTEGER NOT NULL, total INTEGER NOT NULL, price INTEGER NOT NULL, end TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active', created TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS mem_us ON mem(user,studio);
CREATE TABLE IF NOT EXISTS pays(id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id), studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, amt INTEGER NOT NULL, type TEXT NOT NULL, date TEXT NOT NULL, by TEXT);
CREATE TABLE IF NOT EXISTS books(id TEXT PRIMARY KEY, cls TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE, user TEXT NOT NULL REFERENCES users(id), mem TEXT, status TEXT NOT NULL, created TEXT NOT NULL, reminded INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS books_cls ON books(cls); CREATE INDEX IF NOT EXISTS books_user ON books(user);
CREATE TABLE IF NOT EXISTS reqs(id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, date TEXT NOT NULL, UNIQUE(user,studio));
CREATE TABLE IF NOT EXISTS push_tokens(token TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, platform TEXT NOT NULL, updated TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS notifs(id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL, body TEXT NOT NULL, created TEXT NOT NULL, seen INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS notifs_user ON notifs(user,created);
CREATE TABLE IF NOT EXISTS kasa(id TEXT PRIMARY KEY, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, dir TEXT NOT NULL, cat TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', amt INTEGER NOT NULL, type TEXT NOT NULL,
  date TEXT NOT NULL, paid INTEGER NOT NULL DEFAULT 1, rep INTEGER NOT NULL DEFAULT 0, by TEXT, created TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS kasa_s ON kasa(studio,date);
CREATE TABLE IF NOT EXISTS series(id TEXT PRIMARY KEY, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, time TEXT NOT NULL, name TEXT NOT NULL, coach TEXT NOT NULL DEFAULT '', cap INTEGER NOT NULL, kind TEXT NOT NULL, dur INTEGER NOT NULL, last TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS rreqs(id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, pack TEXT NOT NULL, date TEXT NOT NULL, UNIQUE(user,studio));
CREATE TABLE IF NOT EXISTS staffinv(studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, email TEXT NOT NULL, role TEXT NOT NULL, coach TEXT NOT NULL DEFAULT '', PRIMARY KEY(studio,email));
CREATE TABLE IF NOT EXISTS coachpay(studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, name TEXT NOT NULL, grp INTEGER NOT NULL DEFAULT 0, prv INTEGER NOT NULL DEFAULT 0, head INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(studio,name));
CREATE TABLE IF NOT EXISTS anns(id TEXT PRIMARY KEY, studio TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, date TEXT NOT NULL, until TEXT NOT NULL, created TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS msgs(id TEXT PRIMARY KEY, studio TEXT NOT NULL REFERENCES studios(id) ON DELETE CASCADE, aud TEXT NOT NULL, ref TEXT NOT NULL DEFAULT '', title TEXT NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL, days INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, by TEXT, created TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS msgs_s ON msgs(studio,at);
CREATE TABLE IF NOT EXISTS nudge(user TEXT NOT NULL, studio TEXT NOT NULL, date TEXT NOT NULL, PRIMARY KEY(user,studio));
CREATE TABLE IF NOT EXISTS proinc(id TEXT PRIMARY KEY, studio TEXT NOT NULL, name TEXT NOT NULL, amt INTEGER NOT NULL, months INTEGER NOT NULL, date TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS ads(id TEXT PRIMARY KEY, firm TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '', btn TEXT NOT NULL DEFAULT 'İncele', url TEXT NOT NULL, tone TEXT NOT NULL DEFAULT 'lila', city TEXT NOT NULL DEFAULT '',
  until TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1, views INTEGER NOT NULL DEFAULT 0, clicks INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL);`);
// sonradan eklenen sütunlar (eski veritabanında yoksa ekler)
for (const [t, c, d] of [['books', 'att', 'INTEGER NOT NULL DEFAULT 0'], ['studios', 'pro_until', 'TEXT'], ['studios', 'pro_req', 'INTEGER NOT NULL DEFAULT 0'], ['studios', 'code', 'TEXT'], ['classes', 'kind', "TEXT NOT NULL DEFAULT ''"], ['classes', 'dur', 'INTEGER NOT NULL DEFAULT 50'], ['classes', 'series', "TEXT NOT NULL DEFAULT ''"], ['packs', 'kinds', "TEXT NOT NULL DEFAULT ''"], ['mem', 'kinds', "TEXT NOT NULL DEFAULT ''"], ['staff', 'coach', "TEXT NOT NULL DEFAULT ''"], ['kasa', 'ref', "TEXT NOT NULL DEFAULT ''"], ['studios', 'rem', "TEXT NOT NULL DEFAULT ''"], ['users', 'noff', "TEXT NOT NULL DEFAULT ''"], ['books', 'rem1', 'INTEGER NOT NULL DEFAULT 0'], ['mem', 'warned', 'INTEGER NOT NULL DEFAULT 99'], ['mem', 'lastw', 'INTEGER NOT NULL DEFAULT 0'], ['notifs', 'msg', "TEXT NOT NULL DEFAULT ''"]]) if (!db.prepare(`PRAGMA table_info(${t})`).all().some(x => x.name === c)) db.exec(`ALTER TABLE ${t} ADD COLUMN ${c} ${d}`);
const q = (sql) => db.prepare(sql);
const all = (sql, ...a) => q(sql).all(...a);
const one = (sql, ...a) => q(sql).get(...a);
const run = (sql, ...a) => q(sql).run(...a);
function tx(fn) { db.exec('BEGIN IMMEDIATE'); try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } }

/* Ders türü: paket hangi türlerde geçerliyse yalnız o derse yazılır */
const KINDS = ['reformer', 'mat', 'ozel', 'esneme'];
const kindOf = (name, cap) => /özel|ozel|birebir|private/i.test(name) || cap === 1 ? 'ozel' : /mat/i.test(name) ? 'mat' : /esne|nefes|yoga/i.test(name) ? 'esneme' : 'reformer';
for (const c of all("SELECT id,name,cap FROM classes WHERE kind=''")) run('UPDATE classes SET kind=? WHERE id=?', kindOf(c.name, c.cap), c.id);

/* ---------------- yardımcılar ---------------- */
const uid = () => crypto.randomBytes(9).toString('base64url');
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const nowIso = () => new Date().toISOString();
// Türkiye saati (UTC+3, yaz saati yok)
const trNow = () => new Date(Date.now() + 3 * 3600e3);
const trToday = () => trNow().toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const clsTime = c => new Date(`${c.date}T${c.time}:00+03:00`).getTime();
const tl = n => Number(n || 0).toLocaleString('tr-TR') + ' ₺';
class Bad extends Error { constructor(m, code = 400) { super(m); this.code = code; } }
const need = (c, m, code) => { if (!c) throw new Bad(m, code); };
const str = (v, max = 120) => String(v ?? '').trim().slice(0, max);
const int = (v, lo, hi, m) => { const n = Math.round(Number(v)); need(Number.isFinite(n) && n >= lo && n <= hi, m); return n; };
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00Z'));
const isTime = s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const normPhone = p => { const d = String(p || '').replace(/\D/g, ''); return d ? (d.startsWith('90') ? '0' + d.slice(2) : d.startsWith('0') ? d : '0' + d) : ''; };

/* rate limit (bellekte) */
const RL = new Map();
function limit(key, max, winMs) {
  const t = Date.now(), a = (RL.get(key) || []).filter(x => t - x < winMs);
  if (a.length >= max) return false; a.push(t); RL.set(key, a); return true;
}
setInterval(() => { const t = Date.now(); for (const [k, a] of RL) if (!a.some(x => t - x < 3600e3)) RL.delete(k); }, 600e3).unref();

/* ---------------- JWT ---------------- */
const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
function signES256(header, payload, pem) {
  const data = b64(header) + '.' + b64(payload);
  const sig = crypto.sign('sha256', Buffer.from(data), { key: pem, dsaEncoding: 'ieee-p1363' });
  return data + '.' + sig.toString('base64url');
}
function signRS256(payload, pem) {
  const data = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64(payload);
  return data + '.' + crypto.sign('RSA-SHA256', Buffer.from(data), pem).toString('base64url');
}
const JWKS = {};
async function jwks(url) {
  const c = JWKS[url]; if (c && Date.now() - c.t < 3600e3) return c.keys;
  const r = await fetch(url); need(r.ok, 'Anahtar listesi alınamadı', 502);
  const keys = (await r.json()).keys; JWKS[url] = { t: Date.now(), keys }; return keys;
}
async function verifyJwt(token, { jwksUrl, iss, aud }) {
  const parts = String(token || '').split('.'); need(parts.length === 3, 'Geçersiz kimlik bileti', 401);
  const h = JSON.parse(Buffer.from(parts[0], 'base64url')), p = JSON.parse(Buffer.from(parts[1], 'base64url'));
  need(h.alg === 'RS256', 'Desteklenmeyen imza', 401);
  let keys = await jwks(jwksUrl), jwk = keys.find(k => k.kid === h.kid);
  if (!jwk) { delete JWKS[jwksUrl]; keys = await jwks(jwksUrl); jwk = keys.find(k => k.kid === h.kid); }
  need(jwk, 'İmza anahtarı bulunamadı', 401);
  const ok = crypto.verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(parts[2], 'base64url'));
  need(ok, 'İmza doğrulanamadı', 401);
  need([].concat(iss).includes(p.iss), 'Yanlış yayıncı', 401);
  need(aud.length && aud.includes(p.aud), 'Bu uygulama için verilmemiş bilet', 401);
  need(p.exp * 1000 > Date.now() - 60e3, 'Bilet süresi dolmuş', 401);
  return p;
}
function readKey(p) { try { return p ? fs.readFileSync(p, 'utf8') : ''; } catch (e) { log('anahtar okunamadı', p, e.message); return ''; } }

/* ---------------- e-posta ---------------- */
db.exec('CREATE TABLE IF NOT EXISTS cfg(k TEXT PRIMARY KEY, v TEXT NOT NULL)');
const cfgGet = k => (one('SELECT v FROM cfg WHERE k=?', k) || {}).v || '';
const gmail = () => { try { return JSON.parse(cfgGet('gmail') || 'null'); } catch { return null; } };
const mailOn = () => !!gmail() || (CFG.mail.mode !== 'log' && !!CFG.mail.key);
const demoFor = email => CFG.demoCodes || CFG.demoMails.includes(email);
/* Gmail ile gönderim (587, STARTTLS). Uygulama şifresini yönetici panelden kendisi girer. */
const SMTP = { host: E.SMTP_HOST || 'smtp.gmail.com', port: +E.SMTP_PORT || 587, tls: E.SMTP_TLS_OPTS ? JSON.parse(E.SMTP_TLS_OPTS) : {} };
async function smtpSend({ user, pass }, to, subject, text) {
  const net = require('node:net'), tls = require('node:tls'); need(!/[\r\n<>]/.test(to + user), 'Geçersiz e-posta');
  let sock = net.connect(SMTP.port, SMTP.host), buf = '', wait = null, dead = null;
  const fail = e => { dead = e; if (wait) { wait[1](e); wait = null; } };
  const listen = k => { k.setEncoding('utf8'); k.setTimeout(20000, () => { fail(new Error('zaman aşımı')); k.destroy(); }); k.on('error', fail); k.on('close', () => fail(new Error('bağlantı kapandı')));
    k.on('data', d => { buf += d; const m = buf.match(/^(\d{3}) .*\r\n/m); if (m && buf.endsWith('\r\n') && wait) { const w = wait, t = buf; wait = null; buf = ''; w[0]({ c: +m[1], t }); } }); };
  const cmd = (line, ok) => new Promise((a, b) => { if (dead) return b(dead); wait = [x => x.c === ok ? a(x) : b(Object.assign(new Error('SMTP ' + x.t.trim().slice(0, 200)), { smtp: x.c })), b]; if (line !== null) sock.write(line + '\r\n'); });
  try {
    listen(sock); await cmd(null, 220); await cmd('EHLO pilatesim', 250); await cmd('STARTTLS', 220);
    const raw = sock; raw.removeAllListeners('data'); raw.removeAllListeners('close');
    sock = tls.connect({ socket: raw, servername: SMTP.host, ...SMTP.tls }); await new Promise((a, b) => { sock.once('secureConnect', a); sock.once('error', b); }); listen(sock);
    await cmd('EHLO pilatesim', 250); await cmd('AUTH PLAIN ' + Buffer.from('\0' + user + '\0' + pass).toString('base64'), 235);
    await cmd(`MAIL FROM:<${user}>`, 250); await cmd(`RCPT TO:<${to}>`, 250); await cmd('DATA', 354);
    const b64 = x => Buffer.from(x).toString('base64'), body = b64(text).replace(/.{76}/g, '$&\r\n');
    await cmd([`From: Pilatesim <${user}>`, `To: <${to}>`, `Subject: =?UTF-8?B?${b64(subject)}?=`, `Date: ${new Date().toUTCString()}`, `Message-ID: <${crypto.randomUUID()}@${user.split('@')[1]}>`, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '', body, '.'].join('\r\n'), 250);
    try { sock.write('QUIT\r\n'); } catch { }
  } finally { sock.removeAllListeners('close'); sock.on('error', () => { }); setTimeout(() => sock.destroy(), 300); }
}
async function mailSet(u, b) {
  need(isAdmin(u), 'Yetkin yok', 403); if (b.off) { run("DELETE FROM cfg WHERE k='gmail'"); return { ok: true, msg: 'E-posta bağlantısı kaldırıldı' }; }
  const user = str(b.user, 120).toLowerCase(), pass = str(b.pass, 60).replace(/\s+/g, ''); need(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(user), 'Geçerli bir Gmail adresi yaz'); need(pass.length === 16, 'Uygulama şifresi 16 harf olmalı. Normal Gmail şifreni yazma.');
  need(limit('mailset', 10, 3600e3), 'Çok fazla deneme, biraz sonra dene', 429);
  try { await smtpSend({ user, pass }, user, 'Pilatesim e-posta bağlantısı çalışıyor', 'Giriş kodları artık bu adresten gönderilecek.'); }
  catch (e) { log('smtp deneme', e.message); throw new Bad(e.smtp === 535 || e.smtp === 534 ? 'Gmail şifreyi kabul etmedi. Uygulama şifresini yeniden oluşturup dene.' : 'Gmail sunucusuna bağlanılamadı, biraz sonra dene', 502); }
  run("INSERT OR REPLACE INTO cfg(k,v) VALUES('gmail',?)", JSON.stringify({ user, pass })); return { ok: true, msg: 'Bağlandı. Gmail kutuna deneme e-postası gönderdim.' };
}
async function sendMail(to, subject, text) {
  const g = gmail(); if (g) { try { return await smtpSend(g, to, subject, text); } catch (e) { log('smtp', e.message); throw new Bad('E-posta şu an gönderilemedi, biraz sonra dene', 502); } }
  const { mode, key, from, fromName } = CFG.mail;
  if (mode === 'log' || !key) { if (CFG.demoCodes) log(`[e-posta:log] ${to} | ${subject} | ${text.replace(/\n/g, ' ')}`); return; }
  let r;
  if (mode === 'resend') r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ from: `${fromName} <${from}>`, to: [to], subject, text }) });
  else if (mode === 'brevo') r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': key, 'content-type': 'application/json' }, body: JSON.stringify({ sender: { name: fromName, email: from }, to: [{ email: to }], subject, textContent: text }) });
  else throw new Error('MAIL_MODE bilinmiyor: ' + mode);
  if (!r.ok) { log('e-posta gönderilemedi', r.status, (await r.text()).slice(0, 300)); throw new Bad('E-posta şu an gönderilemedi, biraz sonra dene', 502); }
}

/* ---------------- bildirim (push) ---------------- */
/* Apple anahtarı (.p8): yönetici panelden kendisi yükler; bildirim ve Apple hesap bağlantısını koparmak için kullanılır */
const appleKey = () => { try { return JSON.parse(cfgGet('applekey') || 'null'); } catch { return null; } };
async function appleKeySet(u, b) {
  need(isAdmin(u), 'Yetkin yok', 403); if (b.off) { run("DELETE FROM cfg WHERE k='applekey'"); apnsJwt = { t: 0, v: '' }; return { ok: true, msg: 'Apple anahtarı kaldırıldı' }; }
  const pem = String(b.pem || '').slice(0, 3000).trim(), keyId = str(b.keyId, 12).toUpperCase(), teamId = str(b.teamId, 12).toUpperCase();
  need(/^[A-Z0-9]{10}$/.test(keyId) && /^[A-Z0-9]{10}$/.test(teamId), 'Anahtar ve ekip kimliği 10 karakter olmalı');
  let v; try { v = signES256({ alg: 'ES256', kid: keyId }, { iss: teamId, iat: Math.floor(Date.now() / 1000) }, pem); } catch { throw new Bad('Bu dosya bir Apple anahtarı değil (.p8 olmalı)'); }
  const st = await apnsTry(v); log('apns deneme', st); need(st !== 'InvalidProviderToken', 'Apple anahtarı kabul etmedi. Anahtar ve ekip kimliğini kontrol et.'); need(st === 'BadDeviceToken' || st === 'DeviceTokenNotForTopic', 'Apple sunucusuna ulaşılamadı, biraz sonra dene' + (st ? ' (' + st + ')' : ''), 502);
  run("INSERT OR REPLACE INTO cfg(k,v) VALUES('applekey',?)", JSON.stringify({ pem, keyId, teamId })); apnsJwt = { t: 0, v: '' }; return { ok: true, msg: 'Anahtar çalışıyor, bildirimler açıldı' };
}
const apnsTry = jwt => new Promise(res => { const c = http2.connect(E.APNS_URL || 'https://api.push.apple.com'); c.on('error', () => res('')); c.setTimeout(15000, () => { c.destroy(); res(''); });
  const q = c.request({ ':method': 'POST', ':path': '/3/device/' + '0'.repeat(64), authorization: 'bearer ' + jwt, 'apns-topic': CFG.apns.topic || 'com.hozancelepkolu.pilatesim', 'apns-push-type': 'alert' }); let o = ''; q.on('error', () => res('')); q.on('data', d => o += d); q.on('end', () => { c.close(); try { res(JSON.parse(o).reason || ''); } catch { res(''); } }); q.end('{"aps":{"alert":"x"}}'); });
let apnsJwt = { t: 0, v: '' };
function apnsToken() {
  if (Date.now() - apnsJwt.t < 40 * 60e3) return apnsJwt.v;
  const k = appleKey() || { pem: readKey(CFG.apns.keyPath), keyId: CFG.apns.keyId, teamId: CFG.apns.teamId }; if (!k.pem) return '';
  apnsJwt = { t: Date.now(), v: signES256({ alg: 'ES256', kid: k.keyId }, { iss: k.teamId, iat: Math.floor(Date.now() / 1000) }, k.pem) };
  return apnsJwt.v;
}
function sendApns(token, title, body) {
  return new Promise(res => {
    const jwt = apnsToken(); if (!jwt || !CFG.apns.topic) return res(false);
    const cli = http2.connect(CFG.apns.prod ? 'https://api.push.apple.com' : 'https://api.sandbox.push.apple.com');
    cli.on('error', e => { log('apns', e.message); res(false); });
    const rq = cli.request({ ':method': 'POST', ':path': '/3/device/' + token, authorization: 'bearer ' + jwt, 'apns-topic': CFG.apns.topic, 'apns-push-type': 'alert', 'apns-priority': '10' });
    let st = 0, out = '';
    rq.on('response', h => { st = h[':status']; }); rq.on('data', d => out += d);
    rq.on('end', () => { cli.close(); if (st === 410 || /BadDeviceToken|Unregistered/.test(out)) run('DELETE FROM push_tokens WHERE token=?', token); res(st === 200); });
    rq.end(JSON.stringify({ aps: { alert: { title, body }, sound: 'default' } }));
  });
}
let fcmTok = { t: 0, v: '', project: '' };
async function fcmAccess() {
  if (Date.now() - fcmTok.t < 50 * 60e3) return fcmTok;
  const raw = readKey(CFG.fcm.sa); if (!raw) return null;
  const sa = JSON.parse(raw), iat = Math.floor(Date.now() / 1000);
  const assertion = signRS256({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 }, sa.private_key);
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) });
  if (!r.ok) { log('fcm token', r.status); return null; }
  fcmTok = { t: Date.now(), v: (await r.json()).access_token, project: sa.project_id }; return fcmTok;
}
async function sendFcm(token, title, body) {
  const a = await fcmAccess(); if (!a) return false;
  const r = await fetch(`https://fcm.googleapis.com/v1/projects/${a.project}/messages:send`, { method: 'POST', headers: { authorization: 'Bearer ' + a.v, 'content-type': 'application/json' }, body: JSON.stringify({ message: { token, notification: { title, body } } }) });
  if (r.status === 404 || r.status === 400) run('DELETE FROM push_tokens WHERE token=?', token);
  return r.ok;
}
/* kind: 'ders' | 'hak' | 'duyuru' üyenin kapatabildiği bildirimler; boşsa (ders iptali, ödeme gibi) hep gider */
function notify(user, title, body, kind = '', msg = '') {
  if (kind && ((one('SELECT noff FROM users WHERE id=?', user) || {}).noff || '').split(',').includes(kind)) return false;
  run('INSERT INTO notifs(id,user,title,body,created,msg) VALUES(?,?,?,?,?,?)', uid(), user, title, body, nowIso(), msg);
  for (const t of all('SELECT token,platform FROM push_tokens WHERE user=?', user))
    (t.platform === 'ios' ? sendApns(t.token, title, body) : sendFcm(t.token, title, body)).catch(e => log('push', e.message));
  return true;
}

/* ---------------- oturum ---------------- */
function newSession(userId) {
  applyInv(one('SELECT * FROM users WHERE id=?', userId));
  const tok = crypto.randomBytes(32).toString('base64url');
  run('INSERT INTO sessions(hash,user,created,seen) VALUES(?,?,?,?)', sha(tok), userId, nowIso(), nowIso());
  return tok;
}
function auth(req) {
  const m = String(req.headers.authorization || '').match(/^Bearer (.+)$/); if (!m) return null;
  const s = one('SELECT s.hash, s.seen, u.* FROM sessions s JOIN users u ON u.id=s.user WHERE s.hash=? AND u.deleted=0', sha(m[1]));
  if (!s) return null;
  if (Date.now() - Date.parse(s.seen) > 180 * 864e5) { run('DELETE FROM sessions WHERE hash=?', s.hash); return null; }
  if (Date.now() - Date.parse(s.seen) > 3600e3) run('UPDATE sessions SET seen=? WHERE hash=?', nowIso(), s.hash);
  s.sessionHash = s.hash; return s;
}
const isAdmin = u => !!(u && u.email && CFG.admins.includes(u.email.toLowerCase()));
const staffOf = u => u ? all('SELECT studio FROM staff WHERE user=?', u.id).map(x => x.studio) : [];
/* Yetki: owner (sahip) her şeyi, desk (resepsiyon) üye/ders/ödeme, coach (eğitmen) yalnız kendi derslerini görür. Çalışan girişi Pro'da açıktır. */
const RANK = { coach: 1, desk: 2, owner: 3 };
function staffRow(u, studio) { return u && one('SELECT st.role,st.coach,s.plan,s.status FROM staff st JOIN studios s ON s.id=st.studio WHERE st.user=? AND st.studio=?', u.id, studio); }
function roleOf(u, studio) { if (isAdmin(u)) return 'owner'; const r = staffRow(u, studio); return !r ? '' : r.role === 'owner' ? 'owner' : r.plan === 'pro' ? r.role : ''; }
function mustStaff(u, studio, min = 'owner') {
  need(u, 'Giriş yap', 401); const r = roleOf(u, studio); need(r && RANK[r] >= RANK[min], r ? 'Bu işlem için stüdyo sahibinin yetkisi gerekiyor' : 'Bu stüdyoda yetkin yok', 403);
  if (!isAdmin(u)) need((one('SELECT status FROM studios WHERE id=?', studio) || {}).status === 'approved', 'Stüdyo şu an aktif değil', 403);
}
const sameName = (a, b) => String(a).trim().toLocaleLowerCase('tr-TR') === String(b).trim().toLocaleLowerCase('tr-TR');
function mustCls(u, c) { mustStaff(u, c.studio, 'coach'); if (roleOf(u, c.studio) === 'coach') need(sameName(staffRow(u, c.studio).coach, c.coach), 'Bu ders senin değil', 403); }
const deskOf = sid => all(`SELECT st.user FROM staff st JOIN studios s ON s.id=st.studio WHERE st.studio=? AND (st.role='owner' OR (st.role='desk' AND s.plan='pro'))`, sid);
const ownersOf = sid => all(`SELECT user FROM staff WHERE studio=? AND role='owner'`, sid);
const needPro = sid => need((one('SELECT plan FROM studios WHERE id=?', sid) || {}).plan === 'pro', 'Bu özellik Pro pakette', 402);
function applyInv(u) { if (u.email) for (const i of all('SELECT * FROM staffinv WHERE email=?', u.email)) { run('INSERT OR IGNORE INTO staff(studio,user,role,coach) VALUES(?,?,?,?)', i.studio, u.id, i.role, i.coach); run('DELETE FROM staffinv WHERE studio=? AND email=?', i.studio, i.email); } }
function meOut(u) {
  return { id: u.id, name: u.name, phone: u.phone, email: u.email && !/privaterelay\.appleid\.com$/i.test(u.email) ? u.email : (u.email ? 'Apple gizli e-posta' : ''), via: u.apple_sub ? 'apple' : u.google_sub ? 'google' : 'mail',
    needsProfile: !u.name, noff: (u.noff || '').split(',').filter(Boolean), staff: staffOf(u), admin: isAdmin(u) };
}
function findOrCreate(field, sub, email, name) {
  let u = one(`SELECT * FROM users WHERE ${field}=? AND deleted=0`, sub);
  if (!u && email) { u = one('SELECT * FROM users WHERE email=? AND login=1 AND deleted=0', email); if (u) run(`UPDATE users SET ${field}=? WHERE id=?`, sub, u.id); }
  if (!u) { const id = uid(); run(`INSERT INTO users(id,name,email,${field},created) VALUES(?,?,?,?,?)`, id, str(name, 60), email || null, sub, nowIso()); u = one('SELECT * FROM users WHERE id=?', id); }
  return u;
}

/* ---------------- giriş uçları ---------------- */
async function emailStart(b, ip) {
  const email = str(b.email, 120).toLowerCase(); need(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), 'Geçerli bir e-posta yaz');
  const demo = demoFor(email); need(demo || mailOn(), 'E-posta ile giriş henüz açılmadı, biraz sonra tekrar dene', 503);
  need(limit((CFG.demoMails.includes(email) ? 'ipd:' : 'ip:') + ip, CFG.demoMails.includes(email) ? 60 : 10, 3600e3), 'Çok fazla deneme, biraz sonra tekrar dene', 429);
  const ex = one('SELECT sent FROM email_codes WHERE email=?', email);
  need(CFG.demoMails.includes(email) || !ex || Date.now() - ex.sent > 60e3, 'Yeni kod için 1 dakika bekle', 429);
  need(CFG.demoMails.includes(email) || limit('mail:' + email, 5, 3600e3), 'Bu adrese çok fazla kod istendi, 1 saat sonra dene', 429);
  const code = String(crypto.randomInt(100000, 1000000));
  run('INSERT OR REPLACE INTO email_codes(email,hash,expires,tries,sent) VALUES(?,?,?,0,?)', email, sha(email + ':' + code), Date.now() + 10 * 60e3, Date.now());
  if (!CFG.demoMails.includes(email)) try { await sendMail(email, `Pilatesim giriş kodun: ${code}`, `Pilatesim giriş kodun: ${code}\n\nKod 10 dakika geçerli. Bu isteği sen yapmadıysan bu e-postayı yok say. Kodu kimseyle paylaşma, biz de istemeyiz.`); }
  catch (e) { run('DELETE FROM email_codes WHERE email=?', email); throw e; }
  return demo ? { ok: true, demoCode: code } : { ok: true };
}
function emailVerify(b) {
  const email = str(b.email, 120).toLowerCase(), code = str(b.code, 6);
  const r = one('SELECT * FROM email_codes WHERE email=?', email);
  need(r && r.expires > Date.now(), 'Kodun süresi doldu, yeni kod iste');
  need(r.tries < 5, 'Çok fazla yanlış deneme, yeni kod iste', 429);
  if (sha(email + ':' + code) !== r.hash) { run('UPDATE email_codes SET tries=tries+1 WHERE email=?', email); throw new Bad('Kod yanlış'); }
  run('DELETE FROM email_codes WHERE email=?', email);
  let u = one('SELECT * FROM users WHERE email=? AND login=1 AND deleted=0', email);
  if (!u) { const id = uid(); run('INSERT INTO users(id,email,created) VALUES(?,?,?)', id, email, nowIso()); u = one('SELECT * FROM users WHERE id=?', id); }
  return { token: newSession(u.id), me: meOut(u) };
}
/* Yönetici girişi: anahtarı yalnız aynı makinedeki ana sunucu bilir, kendi şifreli panelinden açar */
function adminLogin(req) {
  const k = Buffer.from(String(req.headers['x-yonetim'] || '')), w = Buffer.from(CFG.adminKey), email = CFG.admins[0];
  need(email && w.length >= 32 && k.length === w.length && crypto.timingSafeEqual(k, w), 'Bulunamadı', 404);
  let u = one('SELECT * FROM users WHERE email=? AND login=1 AND deleted=0', email);
  if (!u) { run('INSERT INTO users(id,name,phone,email,created) VALUES(?,?,?,?,?)', uid(), 'Pilatesim Yönetim', '', email, nowIso()); u = one('SELECT * FROM users WHERE email=? AND login=1', email); }
  return { token: newSession(u.id) };
}
async function appleLogin(b) {
  need(CFG.apple.aud.length, 'Apple ile giriş henüz ayarlanmadı', 503);
  const p = await verifyJwt(b.identityToken, { jwksUrl: 'https://appleid.apple.com/auth/keys', iss: 'https://appleid.apple.com', aud: CFG.apple.aud });
  const email = p.email ? String(p.email).toLowerCase() : null;
  const name = [b.givenName, b.familyName].filter(Boolean).join(' ');
  const u = findOrCreate('apple_sub', p.sub, email, name);
  if (b.authorizationCode) appleExchange(u.id, String(b.authorizationCode), p.aud).catch(e => log('apple code', e.message));
  return { token: newSession(u.id), me: meOut(one('SELECT * FROM users WHERE id=?', u.id)) };
}
function appleClientSecret(clientId) {
  const k = appleKey() || { pem: readKey(CFG.apple.keyPath), keyId: CFG.apple.keyId, teamId: CFG.apple.teamId }; if (!k.pem || !k.keyId || !k.teamId) return '';
  const iat = Math.floor(Date.now() / 1000);
  return signES256({ alg: 'ES256', kid: k.keyId }, { iss: k.teamId, iat, exp: iat + 3000, aud: 'https://appleid.apple.com', sub: clientId }, k.pem);
}
async function appleExchange(userId, code, clientId) { // hesap silinirken Apple bağlantısını koparabilmek için
  const secret = appleClientSecret(clientId); if (!secret) return;
  const r = await fetch('https://appleid.apple.com/auth/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: clientId, client_secret: secret, code, grant_type: 'authorization_code' }) });
  if (!r.ok) { log('apple token', r.status); return; }
  const j = await r.json(); if (j.refresh_token) run('UPDATE users SET apple_refresh=?, apple_client=? WHERE id=?', j.refresh_token, clientId, userId);
}
async function appleRevoke(u) {
  if (!u.apple_refresh) return;
  const secret = appleClientSecret(u.apple_client); if (!secret) return;
  await fetch('https://appleid.apple.com/auth/revoke', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: u.apple_client, client_secret: secret, token: u.apple_refresh, token_type_hint: 'refresh_token' }) }).catch(e => log('apple revoke', e.message));
}
async function googleLogin(b) {
  need(CFG.google.aud.length, 'Google ile giriş henüz ayarlanmadı', 503);
  const p = await verifyJwt(b.idToken, { jwksUrl: 'https://www.googleapis.com/oauth2/v3/certs', iss: ['accounts.google.com', 'https://accounts.google.com'], aud: CFG.google.aud });
  need(p.email_verified === true || p.email_verified === 'true', 'Google e-postası doğrulanmamış', 401);
  const u = findOrCreate('google_sub', p.sub, String(p.email || '').toLowerCase() || null, p.name || '');
  return { token: newSession(u.id), me: meOut(one('SELECT * FROM users WHERE id=?', u.id)) };
}
function saveProfile(u, b) {
  const name = str(b.name, 60); need(name.length >= 3, 'Adını ve soyadını yaz');
  const phone = normPhone(b.phone); need(!phone || /^0\d{10}$/.test(phone), 'Telefonu 05xx xxx xx xx şeklinde yaz');
  run('UPDATE users SET name=?, phone=? WHERE id=?', name, phone, u.id);
  return { me: meOut(one('SELECT * FROM users WHERE id=?', u.id)) };
}
async function deleteAccount(u) {
  need(!CFG.demoMails.includes(String(u.email || '').toLowerCase()), 'Bu ortak örnek hesap, silinemez. Hesap silmeyi kendi hesabınla dene.');
  const own = all('SELECT id,name FROM studios WHERE owner_user=?', u.id);
  await appleRevoke(u);
  tx(() => {
    const t = trToday();
    for (const b of all(`SELECT b.id,b.cls,b.mem,b.status FROM books b JOIN classes c ON c.id=b.cls WHERE b.user=? AND c.date>=? AND b.status IN ('ok','wait')`, u.id, t)) {
      if (b.status === 'ok' && b.mem) run('UPDATE mem SET left=left+1 WHERE id=?', b.mem);
      run(`UPDATE books SET status='cancel' WHERE id=?`, b.id); if (b.status === 'ok') promoteWaiting(getCls(b.cls));
    }
    for (const s of own) for (const a of all('SELECT id,email FROM users WHERE deleted=0 AND login=1 AND email IS NOT NULL')) if (CFG.admins.includes(a.email.toLowerCase())) notify(a.id, 'Stüdyo sahibi hesabını sildi', `${s.name} sahipsiz kaldı.`);
    run('DELETE FROM sessions WHERE user=?', u.id); run('DELETE FROM push_tokens WHERE user=?', u.id);
    run('DELETE FROM reqs WHERE user=?', u.id); run('DELETE FROM rreqs WHERE user=?', u.id); run('DELETE FROM notifs WHERE user=?', u.id); run('DELETE FROM staff WHERE user=?', u.id);
    // Stüdyonun muhasebe kaydı (paket/ödeme) kalır ama kişisel bilgi silinir
    run(`UPDATE users SET name='Silinmiş üye', phone='', email=NULL, apple_sub=NULL, google_sub=NULL, apple_refresh=NULL, deleted=1 WHERE id=?`, u.id);
  });
  return { ok: true };
}

/* ---------------- ekran verisi (rol bazlı) ---------------- */
const studioPub = s => ({ id: s.id, name: s.name, city: s.city, dist: s.dist, phone: s.phone, addr: s.addr, plan: s.plan, status: s.status, cancelH: s.cancelH });
// Üyelik kodu: üyeler stüdyo listesini görmez, stüdyosuna yalnız bu kodla katılır
function newCode(id) { const A = 'ABCDEFGHJKMNPRSTUVYZ23456789'; let c; do c = Array.from({ length: 6 }, () => A[crypto.randomInt(A.length)]).join(''); while (one('SELECT 1 FROM studios WHERE code=?', c)); run('UPDATE studios SET code=? WHERE id=?', c, id); return c; }
const studioOwn = s => ({ ...studioPub(s), code: s.code || newCode(s.id), proUntil: s.pro_until || '', proReq: s.pro_req, rem: remOf(s) });
/* Otomatik hatırlatma ayarları: d1 bir gün önce, h kaç saat önce, hak yanan haklar, son son ders, gel kaç gün gelmeyince, borc haftalık borç */
const REM0 = { d1: 1, h: 2, hak: 1, son: 1, gel: 10, borc: 1 };
function remOf(s) { try { return { ...REM0, ...JSON.parse(s.rem || '{}') }; } catch (e) { return { ...REM0 }; } }
const memOut = m => ({ id: m.id, user: m.user, studio: m.studio, pack: m.pack, packName: m.packName, left: m.left, total: m.total, price: m.price, end: m.end, status: m.status, kinds: m.kinds });
function stateCust(u, want) {
  const t = trToday();
  // Üye yalnız kendi stüdyosunu görür; istek gönderdiği stüdyonun sadece adı gider
  const mine = all('SELECT DISTINCT studio FROM mem WHERE user=?', u.id).map(x => x.studio);
  const studios = all(`SELECT * FROM studios WHERE status IN ('approved','stopped') AND id IN (SELECT studio FROM mem WHERE user=? UNION SELECT studio FROM reqs WHERE user=?) ORDER BY name`, u.id, u.id).map(s => mine.includes(s.id) ? studioPub(s) : { id: s.id, name: s.name, status: s.status, plan: s.plan, city: s.city });
  const ids = mine;
  const ph = ids.map(() => '?').join(',') || "''";
  const classes = all(`SELECT * FROM classes WHERE studio IN (${ph}) AND date BETWEEN ? AND ? ORDER BY date,time`, ...ids, addDays(t, -1), addDays(t, 14));
  const cids = classes.map(c => c.id), cph = cids.map(() => '?').join(',') || "''";
  const books = all(`SELECT id,cls,user,status,att FROM books WHERE status IN ('ok','wait') AND cls IN (${cph}) ORDER BY created`, ...cids).map(b => b.user === u.id ? b : { id: '', cls: b.cls, status: b.status, user: '_' });
  const ownPast = all(`SELECT b.id,b.cls,b.user,b.status,b.att,c.studio,c.date,c.time,c.name,c.coach,c.cap FROM books b JOIN classes c ON c.id=b.cls WHERE b.user=? AND b.status IN ('ok','wait') AND c.date<?`, u.id, addDays(t, -1));
  for (const b of ownPast) { classes.push({ id: b.cls, studio: b.studio, date: b.date, time: b.time, name: b.name, coach: b.coach, cap: b.cap }); books.push({ id: b.id, cls: b.cls, user: u.id, status: b.status, att: b.att }); }
  // Reklam: yalnız ücretsiz paketteki stüdyonun üyelerine; şehir boşsa her yerde
  const home = studios.find(x => x.id === want) || studios.find(x => mine.includes(x.id));
  const ads = home && home.plan === 'pro' ? [] : all(`SELECT id,firm,title,body,btn,url,tone FROM ads WHERE active=1 AND until>=? AND (city='' OR city=?) ORDER BY views LIMIT 3`, t, home ? home.city : '');
  return {
    studios, classes, books, ads,
    anns: all(`SELECT id,studio,title,body,date FROM anns WHERE until>=? AND studio IN (${ph}) ORDER BY created DESC LIMIT 3`, t, ...ids).map(a => ({ ...a, title: fill(a.title, u.id, a.studio), body: fill(a.body, u.id, a.studio) })),
    rreqs: all('SELECT studio,pack FROM rreqs WHERE user=?', u.id),
    packs: all(`SELECT id,studio,name,lessons,days,price,kinds FROM packs WHERE active=1 AND studio IN (${ph})`, ...ids),
    mem: all('SELECT * FROM mem WHERE user=?', u.id).map(memOut),
    pays: all('SELECT id,user,studio,amt,type,date FROM pays WHERE user=? ORDER BY date DESC', u.id),
    reqs: all('SELECT id,user,studio,date FROM reqs WHERE user=?', u.id),
    users: [{ id: u.id, name: u.name, phone: u.phone }],
  };
}
const EMPTY = { studios: [], classes: [], books: [], packs: [], mem: [], pays: [], reqs: [], users: [] };
/* Hakediş: üye gelen geçmiş dersler eğitmene ve aya göre sayılır */
function hakedis(sid) {
  const now = trNow().toISOString(), t = now.slice(0, 10), from = addDays(t.slice(0, 8) + '01', -62).slice(0, 8) + '01', g = {};
  for (const c of all(`SELECT c.coach,c.kind,substr(c.date,1,7) ym,(SELECT COUNT(*) FROM books b WHERE b.cls=c.id AND b.status='ok') n,(SELECT COUNT(*) FROM books b WHERE b.cls=c.id AND b.status='ok' AND b.att<>2) h FROM classes c WHERE c.studio=? AND c.date>=? AND (c.date<? OR (c.date=? AND c.time<=?))`, sid, from, t, t, now.slice(11, 16))) {
    if (!c.n || !c.coach) continue; const k = c.ym + '|' + c.coach, x = g[k] = g[k] || { ym: c.ym, coach: c.coach, grp: 0, prv: 0, head: 0 }; c.kind === 'ozel' ? x.prv++ : x.grp++; x.head += c.h;
  }
  return Object.values(g);
}
function stateStudio(u, sid) {
  const sids = isAdmin(u) && sid ? [sid] : staffOf(u);
  const studios = sids.length ? all(`SELECT * FROM studios WHERE id IN (${sids.map(() => '?').join(',')})`, ...sids) : [];
  const s = studios.find(x => x.id === sid) || studios[0]; if (!s) return EMPTY;
  const role = roleOf(u, s.id), t = trToday(), pro = s.plan === 'pro';
  const outS = studios.map(x => { const r = roleOf(u, x.id); return r === 'owner' ? { ...studioOwn(x), owner: x.owner, created: x.created, role: r } : { ...studioPub(x), role: r, locked: !r, ...(r === 'desk' ? { code: studioOwn(x).code } : {}) }; });
  if (!role) return { ...EMPTY, studios: outS };
  const desk = role !== 'coach', own = role === 'owner', me = desk ? '' : staffRow(u, s.id).coach;
  const classes = all('SELECT * FROM classes WHERE studio=? AND date BETWEEN ? AND ? ORDER BY date,time', s.id, addDays(t, -30), addDays(t, 90)).filter(c => desk || sameName(c.coach, me)), cset = new Set(classes.map(c => c.id));
  const books = all(`SELECT b.id,b.cls,b.user,b.status,b.att FROM books b JOIN classes c ON c.id=b.cls WHERE c.studio=? AND c.date BETWEEN ? AND ? AND b.status IN ('ok','wait') ORDER BY b.created`, s.id, addDays(t, -30), addDays(t, 90)).filter(b => cset.has(b.cls));
  const mem = all(`SELECT * FROM mem WHERE studio=?`, s.id).map(memOut).filter(m => desk || m.status === 'active').map(m => desk ? m : { ...m, price: 0 });
  const pays = desk ? all('SELECT id,user,studio,amt,type,date FROM pays WHERE studio=? ORDER BY date DESC', s.id) : [];
  const reqs = desk ? all('SELECT id,user,studio,date FROM reqs WHERE studio=?', s.id) : [], rreqs = desk ? all('SELECT id,user,studio,pack,date FROM rreqs WHERE studio=?', s.id) : [];
  const kasa = own ? all('SELECT id,studio,dir,cat,note,amt,type,date,paid,rep,ref FROM kasa WHERE studio=? ORDER BY date DESC, created DESC', s.id) : [];
  const uids = [...new Set([...mem, ...pays, ...reqs, ...books].map(x => x.user))];
  const users = uids.length ? all(`SELECT id,name,phone,login FROM users WHERE id IN (${uids.map(() => '?').join(',')})`, ...uids).map(x => ({ id: x.id, name: x.name || '(adsız)', phone: desk ? x.phone : '', tag: String(x.phone).slice(-4), app: !!x.login })) : [];
  const team = own ? [...all(`SELECT st.user,st.role,st.coach,u.name,u.email FROM staff st JOIN users u ON u.id=st.user WHERE st.studio=? AND st.role<>'owner'`, s.id), ...all('SELECT email,role,coach FROM staffinv WHERE studio=?', s.id).map(x => ({ ...x, wait: 1 }))] : [];
  { const k = {}, nm = x => x.name.trim().toLocaleLowerCase('tr-TR').replace(/\s+/g, ' '); for (const x of users) k[nm(x)] = (k[nm(x)] || 0) + 1; for (const x of users) if (k[nm(x)] < 2) delete x.tag; }
  return { studios: outS, classes, books, kasa, rreqs, team, mem, pays, reqs, users, packs: all('SELECT id,studio,name,lessons,days,price,kinds FROM packs WHERE studio=? AND active=1', s.id).map(p => desk ? p : { ...p, price: 0 }),
    anns: desk ? all('SELECT id,studio,title,body,date,until FROM anns WHERE studio=? AND until>=? ORDER BY created DESC LIMIT 5', s.id, t) : [], sys: own ? all(`SELECT id,title,body,date FROM anns WHERE studio='*' AND until>=? ORDER BY created DESC LIMIT 2`, t) : [],
    msgs: own ? all(`SELECT m.id,m.aud,m.ref,m.title,m.body,m.at,m.days,m.status,m.n,(SELECT COUNT(*) FROM notifs x WHERE x.msg=m.id AND x.seen=1) seen FROM msgs m WHERE m.studio=? AND m.status<>'cancel' ORDER BY m.at DESC LIMIT 40`, s.id) : [],
    hak: own && pro ? hakedis(s.id) : [], coachpay: own ? all('SELECT name,grp,prv,head FROM coachpay WHERE studio=?', s.id) : [] };
}
function stateAdmin(u) {
  need(isAdmin(u), 'Yetkin yok', 403);
  const studios = all('SELECT * FROM studios ORDER BY created DESC').map(x => ({ ...studioOwn(x), owner: x.owner, created: x.created,
    ownerMail: (x.owner_user && (one('SELECT email FROM users WHERE id=?', x.owner_user) || {}).email) || '', used: (one('SELECT MAX(x.seen) m FROM sessions x JOIN staff st ON st.user=x.user WHERE st.studio=?', x.id).m || '').slice(0, 10), books30: one(`SELECT COUNT(*) n FROM books b JOIN classes c ON c.id=b.cls WHERE c.studio=? AND b.status='ok' AND b.created>?`, x.id, new Date(Date.now() - 30 * 864e5).toISOString()).n, members: one(`SELECT COUNT(DISTINCT user) n FROM mem WHERE studio=? AND status='active'`, x.id).n }));
  return { ...EMPTY, studios, proinc: all('SELECT id,name,amt,months,date FROM proinc ORDER BY date DESC LIMIT 200'), anns: all(`SELECT id,title,body,date,until FROM anns WHERE studio='*' ORDER BY created DESC LIMIT 5`), ads: all('SELECT * FROM ads ORDER BY active DESC, created DESC'),
    stats: { users: one('SELECT COUNT(*) n FROM users WHERE login=1 AND deleted=0').n, books30: one(`SELECT COUNT(*) n FROM books WHERE status='ok' AND created>?`, new Date(Date.now() - 30 * 864e5).toISOString()).n } };
}

/* ---------------- işlemler ---------------- */
const getCls = id => { const c = one('SELECT * FROM classes WHERE id=?', str(id, 30)); need(c, 'Ders bulunamadı', 404); return c; };
const getStudio = id => { const s = one('SELECT * FROM studios WHERE id=?', str(id, 30)); need(s, 'Stüdyo bulunamadı', 404); return s; };
const kindOk = (m, kind) => !m.kinds || m.kinds.split(',').includes(kind);
const activeMem = (user, c) => all(`SELECT * FROM mem WHERE user=? AND studio=? AND status='active' AND end>=? AND left>0 ORDER BY (kinds='') , end`, user, c.studio, c.date).find(m => kindOk(m, c.kind));
const KTXT = { reformer: 'Reformer', mat: 'Mat', ozel: 'Özel ders', esneme: 'Esneme ve yoga' };
function noMem(user, c, who) { const o = one(`SELECT 1 FROM mem WHERE user=? AND studio=? AND status='active' AND end>=? AND left>0`, user, c.studio, c.date); return o ? `${who} ${KTXT[c.kind]} dersinde geçmiyor` : ''; }
const mins = t => +t.slice(0, 2) * 60 + +t.slice(3);
const clash = (user, c) => all(`SELECT c.id,c.name,c.time,c.dur FROM books b JOIN classes c ON c.id=b.cls WHERE b.user=? AND b.status='ok' AND c.date=? AND c.id<>?`, user, c.date, c.id).find(x => mins(x.time) < mins(c.time) + c.dur && mins(c.time) < mins(x.time) + x.dur);
const okCount = cls => one(`SELECT COUNT(*) n FROM books WHERE cls=? AND status='ok'`, cls).n;
function promoteWaiting(c) {
  for (const w of all(`SELECT * FROM books WHERE cls=? AND status='wait' ORDER BY created`, c.id)) {
    if (okCount(c.id) >= c.cap) return;
    const m = activeMem(w.user, c);
    if (!m || clash(w.user, c)) continue;
    run('UPDATE mem SET left=left-1 WHERE id=?', m.id);
    run(`UPDATE books SET status='ok', mem=? WHERE id=?`, m.id, w.id);
    notify(w.user, 'Yer açıldı 🎉', `${c.name} (${c.date.split('-').reverse().slice(0, 2).join('.')} ${c.time}) dersine kaydın yapıldı. 1 ders hakkın düştü.`);
  }
}
const KTYPE = ['Nakit', 'Kart', 'Havale'], KCAT = { out: ['Kira', 'Maaş', 'Faturalar', 'Vergi ve SGK', 'Malzeme', 'Temizlik', 'Bakım onarım', 'Reklam', 'Diğer gider'], in: ['Günlük ders', 'Ürün satışı', 'Kasa devri', 'Diğer gelir'] };
// Her ay tekrarlayan gider ödenince bir sonraki ayınki bekleyenlere düşer (ayın son günü taşmaz)
function kasaNext(k, by) {
  const [y, m] = k.date.split('-').map(Number), last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), n = new Date(Date.UTC(y, m, Math.min(k.rep, last))).toISOString().slice(0, 10);
  run('INSERT INTO kasa(id,studio,dir,cat,note,amt,type,date,paid,rep,by,created) VALUES(?,?,?,?,?,?,?,?,0,?,?,?)', uid(), k.studio, 'out', k.cat, k.note, k.amt, k.type, n, k.rep, by, nowIso());
}
const debtOf = (user, studio) => Math.max(0, one('SELECT COALESCE(SUM(price),0) n FROM mem WHERE user=? AND studio=?', user, studio).n - one('SELECT COALESCE(SUM(amt),0) n FROM pays WHERE user=? AND studio=?', user, studio).n);

const kindList = v => { const k = KINDS.filter(x => (Array.isArray(v) ? v : []).includes(x)); return k.length === KINDS.length ? '' : k.join(','); };
const adNorm = n => String(n).trim().toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ');
const trD = x => x.split('-').reverse().slice(0, 2).join('.');
function addCls(sid, date, time, name, coach, cap, kind, dur, series) { run('INSERT INTO classes(id,studio,date,time,name,coach,cap,kind,dur,series) VALUES(?,?,?,?,?,?,?,?,?,?)', uid(), sid, date, time, name, coach, cap, kind, dur, series); }
/* Haftalık ders: takvim hep 5 hafta ilerisi dolu kalacak şekilde kendiliğinden uzar */
function genSeries(x) { let d = addDays(x.last, 7); const lim = addDays(trToday(), 35); while (d <= lim) { if (d >= trToday()) addCls(x.studio, d, x.time, x.name, x.coach, x.cap, x.kind, x.dur, x.id); x.last = d; d = addDays(d, 7); } run('UPDATE series SET last=? WHERE id=?', x.last, x.id); }

/* Gönderilecek kişiler */
const memUsers = sid => all(`SELECT DISTINCT m.user FROM mem m JOIN users u ON u.id=m.user WHERE m.studio=? AND u.deleted=0 AND m.end>=?`, sid, addDays(trToday(), -90)).map(x => x.user);
const liveMem = (u, sid) => all(`SELECT * FROM mem WHERE user=? AND studio=? AND status='active' AND left>0 AND end>=? ORDER BY end`, u, sid, trToday());
const lastDay = (u, sid) => (one(`SELECT MAX(c.date) d FROM books b JOIN classes c ON c.id=b.cls WHERE b.user=? AND c.studio=? AND b.status='ok'`, u, sid) || {}).d || '';
const AUD = {
  all: memUsers, borc: sid => memUsers(sid).filter(u => debtOf(u, sid) > 0),
  hak: sid => memUsers(sid).filter(u => { const m = liveMem(u, sid)[0]; return m && m.end <= addDays(trToday(), 10); }),
  bitti: sid => memUsers(sid).filter(u => !liveMem(u, sid).length),
  gelmeyen: sid => memUsers(sid).filter(u => liveMem(u, sid).length && lastDay(u, sid) < addDays(trToday(), -14)),
  ders: (sid, ref) => all(`SELECT user FROM books WHERE cls=? AND status='ok'`, ref).map(x => x.user), uye: (sid, ref) => [ref], ben: sid => ownersOf(sid).map(x => x.user),
};
function fill(t, u, sid) { const x = one('SELECT name FROM users WHERE id=?', u) || {}, L = liveMem(u, sid); return t.replace(/\{(ad|hak|songun|borc)\}/g, (_, k) => k === 'ad' ? String(x.name || '').split(' ')[0] : k === 'hak' ? String(L.reduce((a, m) => a + m.left, 0)) : k === 'borc' ? tl(debtOf(u, sid)) : L[0] ? trD(L[0].end) : '-'); }
function deliver(m) {
  const s = getStudio(m.studio), noapp = []; let n = 0;
  if (m.aud !== 'ben' && m.aud !== 'borc' && s.plan !== 'pro') { run(`UPDATE msgs SET status='cancel' WHERE id=?`, m.id); return { n, noapp }; }
  for (const u of AUD[m.aud](m.studio, m.ref)) {
    const x = one('SELECT id,name,phone,login FROM users WHERE id=? AND deleted=0', u); if (!x) continue; const body = fill(m.body, u, m.studio);
    if (!x.login) { noapp.push({ name: x.name, phone: x.phone, body }); continue; }
    if (notify(u, fill(m.title, u, m.studio), m.aud === 'ben' ? body : `${s.name}: ${body}`, m.aud === 'ben' || m.aud === 'borc' ? '' : 'duyuru', m.id)) n++;
  }
  if (m.days && m.aud === 'all') run('INSERT INTO anns(id,studio,title,body,date,until,created) VALUES(?,?,?,?,?,?,?)', uid(), m.studio, m.title, m.body, trToday(), addDays(trToday(), m.days - 1), nowIso());
  run(`UPDATE msgs SET status='sent',n=?,at=? WHERE id=?`, n, Math.min(m.at, Date.now()), m.id); return { n, noapp: noapp.slice(0, 100) };
}

const ACT = {
  /* üye */
  book(u, d) {
    const c = getCls(d.cls), s = getStudio(c.studio); need(s.status === 'approved', 'Stüdyo aktif değil');
    need(clsTime(c) > Date.now(), 'Bu dersin saati geçti');
    need(!one(`SELECT 1 FROM books WHERE cls=? AND user=? AND status IN ('ok','wait')`, c.id, u.id), 'Bu derse zaten kaydın var');
    const m = activeMem(u.id, c); need(m, noMem(u.id, c, 'Paketin') || 'Ders hakkın yok ya da paketinin süresi bitti'); const ck = clash(u.id, c); need(!ck, `Aynı saatte ${ck && ck.time} ${ck && ck.name} dersin var`);
    need(okCount(c.id) < c.cap, 'Ders doldu, sıraya girebilirsin');
    run('UPDATE mem SET left=left-1 WHERE id=?', m.id);
    run(`INSERT INTO books(id,cls,user,mem,status,created) VALUES(?,?,?,?,'ok',?)`, uid(), c.id, u.id, m.id, nowIso());
    return 'Rezervasyon tamam · 1 ders düştü';
  },
  wait(u, d) {
    const c = getCls(d.cls); need(clsTime(c) > Date.now(), 'Bu dersin saati geçti');
    need(!one(`SELECT 1 FROM books WHERE cls=? AND user=? AND status IN ('ok','wait')`, c.id, u.id), 'Bu derse zaten kaydın var');
    need(getStudio(c.studio).status === 'approved', 'Stüdyo aktif değil'); need(activeMem(u.id, c), noMem(u.id, c, 'Paketin') || 'Ders hakkın yok ya da paketinin süresi bitti'); need(okCount(c.id) >= c.cap, 'Derste yer var, sıraya girmeden ayırtabilirsin');
    run(`INSERT INTO books(id,cls,user,status,created) VALUES(?,?,?,'wait',?)`, uid(), c.id, u.id, nowIso());
    return 'Sıraya girdin, yer açılınca bildirim gelir';
  },
  cancel(u, d) {
    const b = one('SELECT * FROM books WHERE id=?', str(d.book, 30)); need(b, 'Kayıt bulunamadı', 404);
    const c = getCls(b.cls), s = getStudio(c.studio);
    if (b.user !== u.id) mustCls(u, c);
    need(b.status === 'ok' || b.status === 'wait', 'Bu kayıt zaten iptal'); need(clsTime(c) > Date.now(), 'Bu ders başladı, artık iptal edilemez');
    run(`UPDATE books SET status='cancel' WHERE id=?`, b.id);
    if (b.status === 'wait') return 'Sıradan çıktın';
    const hrs = (clsTime(c) - Date.now()) / 36e5, byStudio = b.user !== u.id;
    let msg;
    if ((hrs >= s.cancelH || byStudio) && b.mem) { run('UPDATE mem SET left=left+1 WHERE id=?', b.mem); msg = 'İptal edildi · hakkın iade edildi'; }
    else msg = `Geç iptal (son ${s.cancelH} saat) · hak iade edilmedi`;
    if (byStudio) notify(b.user, 'Rezervasyonun iptal edildi', `${s.name}: ${c.name} (${c.date} ${c.time}) kaydın stüdyo tarafından iptal edildi, hakkın iade edildi.`);
    if (hrs > 0) promoteWaiting(c);
    return byStudio ? 'Kayıt iptal edildi, üyeye bildirim gitti' : msg;
  },
  join(u, d) {
    need(u.name, 'Önce adını yaz'); need(limit('join:' + u.id, 10, 3600e3), 'Çok fazla deneme. Bir saat sonra tekrar dene.', 429);
    const s = one(`SELECT * FROM studios WHERE code=? AND status='approved'`, str(d.code, 12).toLocaleUpperCase('en-US').replace(/[^A-Z0-9]/g, '') || '-'); need(s, 'Bu kodla stüdyo bulunamadı. Kodu stüdyondan kontrol et.', 404);
    need(!one(`SELECT 1 FROM mem WHERE user=? AND studio=? AND status='active'`, u.id, s.id), 'Bu stüdyonun zaten üyesisin');
    need(!one('SELECT 1 FROM reqs WHERE user=? AND studio=?', u.id, s.id), 'İsteğin zaten stüdyoda');
    run('INSERT INTO reqs(id,user,studio,date) VALUES(?,?,?,?)', uid(), u.id, s.id, trToday());
    for (const st of deskOf(s.id)) notify(st.user, 'Yeni üyelik isteği', `${u.name} stüdyona katılmak istiyor.`);
    return `Üyelik isteğin gitti: ${s.name}`;
  },
  newcode(u, d) { const sid = str(d.studio, 30); mustStaff(u, sid); newCode(getStudio(sid).id); return 'Yeni kod hazır, eski kod artık çalışmaz'; },
  /* stüdyo */
  savecls(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid, 'desk');
    need(isDate(d.date) && d.date <= addDays(trToday(), 90), 'Tarih seç'); need(isTime(d.time), 'Saat seç');
    const name = str(d.name, 60) || 'Ders', coach = str(d.coach, 40), cap = int(d.cap, 1, 60, 'Kapasite 1-60 arası olmalı'), kind = KINDS.includes(d.kind) ? d.kind : kindOf(name, cap), dur = int(d.dur || 50, 10, 240, 'Süre 10-240 dakika');
    if (!d.weekly) { addCls(sid, d.date, d.time, name, coach, cap, kind, dur, ''); return 'Ders eklendi'; }
    const id = uid(); run('INSERT INTO series(id,studio,time,name,coach,cap,kind,dur,last) VALUES(?,?,?,?,?,?,?,?,?)', id, sid, d.time, name, coach, cap, kind, dur, d.date);
    addCls(sid, d.date, d.time, name, coach, cap, kind, dur, id); genSeries(one('SELECT * FROM series WHERE id=?', id)); return 'Ders her hafta eklenecek';
  },
  delcls(u, d) {
    const c = getCls(d.cls); mustStaff(u, c.studio, 'desk'); const s = getStudio(c.studio); need(clsTime(c) > Date.now(), 'Geçmiş ders iptal edilemez');
    const L = d.all && c.series ? all('SELECT * FROM classes WHERE series=? AND date>=?', c.series, c.date) : [c]; if (d.all && c.series) run('UPDATE series SET active=0 WHERE id=?', c.series);
    for (const x of L) {
      for (const b of all(`SELECT * FROM books WHERE cls=? AND status IN ('ok','wait')`, x.id)) {
        if (b.status === 'ok' && b.mem) run('UPDATE mem SET left=left+1 WHERE id=?', b.mem);
        notify(b.user, 'Ders iptal edildi', `${s.name}: ${x.name} (${trD(x.date)} ${x.time}) iptal edildi.${b.status === 'ok' ? ' Ders hakkın iade edildi.' : ''}`);
      }
      run('DELETE FROM classes WHERE id=?', x.id);
    }
    return L.length > 1 ? 'Bu ve sonraki haftalar kaldırıldı' : 'Ders iptal edildi, üyelere bildirim gitti';
  },
  savepack(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid);
    run('INSERT INTO packs(id,studio,kinds,name,lessons,days,price) VALUES(?,?,?,?,?,?,?)', uid(), sid, kindList(d.kinds), str(d.name, 60) || 'Yeni paket',
      int(d.lessons, 1, 300, 'Ders sayısı 1-300'), int(d.days, 1, 730, 'Süre 1-730 gün'), int(d.price, 0, 10000000, 'Fiyatı kontrol et'));
    return 'Paket eklendi';
  },
  editpack(u, d) {
    const p = one('SELECT * FROM packs WHERE id=?', str(d.pack, 30)); need(p, 'Paket yok', 404); mustStaff(u, p.studio); const k = kindList(d.kinds);
    run('UPDATE packs SET name=?,price=?,kinds=? WHERE id=?', str(d.name, 60) || p.name, int(d.price, 0, 10000000, 'Fiyatı kontrol et'), k, p.id); run(`UPDATE mem SET kinds=? WHERE pack=? AND status='active'`, k, p.id); return 'Paket güncellendi';
  },
  delpack(u, d) { const p = one('SELECT * FROM packs WHERE id=?', str(d.pack, 30)); need(p, 'Paket yok', 404); mustStaff(u, p.studio); run('UPDATE packs SET active=0 WHERE id=?', p.id); return 'Paket kaldırıldı'; },
  savemem(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid, 'desk');
    const p = one('SELECT * FROM packs WHERE id=? AND studio=? AND active=1', str(d.pack, 30), sid); need(p, 'Paket seç');
    let userId;
    if (d.reqUser) {
      const r = one('SELECT * FROM reqs WHERE user=? AND studio=?', str(d.reqUser, 30), sid); need(r, 'Üyelik isteği bulunamadı', 404);
      userId = r.user; run('DELETE FROM reqs WHERE id=?', r.id);
    } else if (d.user) {
      userId = str(d.user, 30); need(one('SELECT 1 FROM mem WHERE user=? AND studio=?', userId, sid), 'Üye bu stüdyoda değil', 403);
    } else {
      const name = str(d.name, 60), phone = normPhone(d.phone); need(name.length >= 3 && /^0\d{10}$/.test(phone), 'Ad soyad ve geçerli telefon gir');
      const L = all(`SELECT DISTINCT u.id,u.name,u.login FROM users u JOIN mem m ON m.user=u.id WHERE m.studio=? AND u.phone=? AND u.deleted=0 ORDER BY u.login DESC`, sid, phone), ex = L.find(x => adNorm(x.name) === adNorm(name));
      if (L.length && !ex && !d.ayri) throw new Bad(`Bu telefon ${L[0].name} adına kayıtlı. Ayrı bir kişiyse onayla.`, 409);
      userId = ex ? ex.id : uid();
      if (!ex) run('INSERT INTO users(id,name,phone,login,created) VALUES(?,?,?,0,?)', userId, name, phone, nowIso());
    }
    run(`INSERT INTO mem(id,user,studio,pack,packName,left,total,price,end,status,created,kinds) VALUES(?,?,?,?,?,?,?,?,?,'active',?,?)`,
      uid(), userId, sid, p.id, p.name, p.lessons, p.lessons, p.price, addDays(trToday(), p.days), nowIso(), p.kinds);
    run('DELETE FROM rreqs WHERE user=? AND studio=?', userId, sid);
    const paid = int(d.paid || 0, 0, 10000000, 'Ödeme tutarını kontrol et');
    if (paid > 0) run('INSERT INTO pays(id,user,studio,amt,type,date,by) VALUES(?,?,?,?,?,?,?)', uid(), userId, sid, paid, KTYPE.includes(d.payType) ? d.payType : 'Nakit', trToday(), u.id);
    const s = getStudio(sid);
    notify(userId, 'Paketin tanımlandı', `${s.name}: ${p.name} (${p.lessons} ders, ${p.days} gün). Artık uygulamadan ders ayırabilirsin.`);
    return 'Üye eklendi';
  },
  /* Uygulamadan gelen kişiyi, stüdyonun elle eklediği üye kaydıyla birleştirir (paket, ödeme ve kayıtlar taşınır) */
  linkreq(u, d) {
    const r = one('SELECT * FROM reqs WHERE id=?', str(d.req, 30)); need(r, 'İstek yok', 404); mustStaff(u, r.studio, 'desk');
    const old = one(`SELECT u.id,u.login FROM users u WHERE u.id=? AND u.deleted=0 AND EXISTS(SELECT 1 FROM mem m WHERE m.user=u.id AND m.studio=?)`, str(d.user, 30), r.studio); need(old && old.id !== r.user, 'Üye seç');
    need(!old.login || d.sure, 'Bu üyenin zaten hesabı var. Aynı kişi olduğundan emin olduğunu onayla.');
    run('UPDATE mem SET user=? WHERE user=? AND studio=?', r.user, old.id, r.studio); run('UPDATE pays SET user=? WHERE user=? AND studio=?', r.user, old.id, r.studio);
    run('UPDATE books SET user=? WHERE user=? AND cls IN (SELECT id FROM classes WHERE studio=?)', r.user, old.id, r.studio);
    run('DELETE FROM reqs WHERE id=?', r.id); const sn = getStudio(r.studio).name;
    if (!old.login) run(`UPDATE users SET name='', phone='', deleted=1 WHERE id=?`, old.id);
    else notify(old.id, 'Üyeliğin yeni hesaba taşındı', `${sn} üyeliğin başka bir hesaba bağlandı. Bunu sen istemediysen hemen stüdyonu ara.`);
    notify(r.user, 'Üyeliğin bağlandı', `${sn}: paketin ve ders hakların artık uygulamanda.`);
    return 'Üye uygulamaya bağlandı';
  },
  editcls(u, d) {
    const c = getCls(d.cls); mustStaff(u, c.studio, 'desk'); need(clsTime(c) > Date.now(), 'Geçmiş ders değiştirilemez');
    const name = str(d.name, 60) || c.name, coach = str(d.coach, 40), cap = int(d.cap, 1, 60, 'Kapasite 1-60 arası olmalı'), time = str(d.time, 5), kind = KINDS.includes(d.kind) ? d.kind : c.kind, dur = int(d.dur || c.dur, 10, 240, 'Süre 10-240 dakika'); need(isTime(time), 'Saat seç');
    need(cap >= okCount(c.id), 'Kayıtlı üye sayısından az olamaz'); need(clsTime({ date: c.date, time }) > Date.now(), 'Bu saat geçti');
    const hep = d.all && c.series, L = hep ? all('SELECT * FROM classes WHERE series=? AND date>=?', c.series, c.date) : [c]; if (hep) run('UPDATE series SET name=?,coach=?,cap=?,time=?,kind=?,dur=? WHERE id=?', name, coach, cap, time, kind, dur, c.series);
    for (const x of L) {
      const k = Math.max(cap, okCount(x.id)); run('UPDATE classes SET name=?,coach=?,cap=?,time=?,kind=?,dur=? WHERE id=?', name, coach, k, time, kind, dur, x.id);
      if (time !== x.time) { run('UPDATE books SET reminded=0 WHERE cls=?', x.id); for (const b of all(`SELECT user FROM books WHERE cls=? AND status IN ('ok','wait')`, x.id)) notify(b.user, 'Ders saati değişti', `${getStudio(c.studio).name}: ${name} (${trD(x.date)}) artık saat ${time}.`); }
      promoteWaiting({ ...x, name, cap: k, time, kind, dur });
    }
    return L.length > 1 ? 'Bu ve sonraki haftalar güncellendi' : 'Ders güncellendi';
  },
  editmem(u, d) {
    const m = one('SELECT * FROM mem WHERE id=?', str(d.mem, 30)); need(m, 'Paket bulunamadı', 404); mustStaff(u, m.studio, 'desk');
    const left = int(d.left, 0, 300, 'Ders hakkı 0-300 arası olmalı'); need(isDate(d.end) && d.end >= '2020-01-01' && d.end <= addDays(trToday(), 1100), 'Bitiş tarihini kontrol et');
    run('UPDATE mem SET left=?,total=?,end=?,status=?,warned=99,lastw=0 WHERE id=?', left, Math.max(m.total, left), d.end, d.end >= trToday() ? 'active' : 'expired', m.id);
    notify(m.user, 'Paketin güncellendi', `${getStudio(m.studio).name}: ${m.packName}, ${left} ders hakkın var, son gün ${d.end.split('-').reverse().join('.')}.`); return 'Paket güncellendi';
  },
  att(u, d) {
    const b = one('SELECT b.id,c.studio,c.coach FROM books b JOIN classes c ON c.id=b.cls WHERE b.id=?', str(d.book, 30)); need(b, 'Kayıt bulunamadı', 404); mustCls(u, b);
    run('UPDATE books SET att=? WHERE id=?', int(d.v, 0, 2, 'Geçersiz'), b.id); return '';
  },
  addbook(u, d) {
    const c = getCls(d.cls); mustCls(u, c); const user = str(d.user, 30); need(clsTime(c) > Date.now() - 864e5, 'Ders üzerinden 1 günden fazla geçti');
    need(!one(`SELECT 1 FROM books WHERE cls=? AND user=? AND status IN ('ok','wait')`, c.id, user), 'Üye zaten bu derste'); need(okCount(c.id) < c.cap, 'Ders dolu');
    const m = activeMem(user, c); need(m, noMem(user, c, 'Üyenin paketi') || 'Üyenin ders hakkı yok ya da paketi bitmiş'); need(!clash(user, c), 'Üyenin aynı saatte başka dersi var');
    run('UPDATE mem SET left=left-1 WHERE id=?', m.id); run(`INSERT INTO books(id,cls,user,mem,status,created) VALUES(?,?,?,?,'ok',?)`, uid(), c.id, user, m.id, nowIso());
    notify(user, 'Derse kaydın yapıldı', `${getStudio(c.studio).name}: ${c.name} (${c.date.split('-').reverse().slice(0, 2).join('.')} ${c.time}). 1 ders hakkın düştü.`);
    return 'Üye derse eklendi';
  },
  delpay(u, d) {
    const p = one('SELECT * FROM pays WHERE id=?', str(d.pay, 30)); need(p, 'Ödeme bulunamadı', 404); mustStaff(u, p.studio);
    run('DELETE FROM pays WHERE id=?', p.id); notify(p.user, 'Ödeme kaydı düzeltildi', `${getStudio(p.studio).name}: ${tl(p.amt)} tutarındaki kayıt stüdyo tarafından silindi.`); return 'Ödeme kaydı silindi';
  },
  adview(u, d) { for (const id of (Array.isArray(d.ids) ? d.ids : []).slice(0, 3)) run('UPDATE ads SET views=views+1 WHERE id=?', str(id, 30)); return ''; },
  adclick(u, d) { run('UPDATE ads SET clicks=clicks+1 WHERE id=?', str(d.id, 30)); return ''; },
  rejreq(u, d) { const r = one('SELECT * FROM reqs WHERE id=?', str(d.req, 30)); need(r, 'İstek yok', 404); mustStaff(u, r.studio, 'desk'); run('DELETE FROM reqs WHERE id=?', r.id); return 'İstek reddedildi'; },
  /* Kasa: üye ödemesi dışındaki gelirler ve bütün giderler */
  savekasa(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); const dir = d.dir === 'in' ? 'in' : 'out';
    const cat = KCAT[dir].includes(d.cat) ? d.cat : KCAT[dir][KCAT[dir].length - 1], amt = int(d.amt, 1, 100000000, 'Tutar gir'), type = KTYPE.includes(d.type) ? d.type : 'Nakit';
    need(isDate(d.date) && d.date >= '2020-01-01' && d.date <= addDays(trToday(), 400), 'Tarihi kontrol et');
    const paid = dir === 'in' || d.paid ? 1 : 0; need(!paid || d.date <= trToday(), dir === 'in' ? 'Gelir tarihi ileri olamaz' : 'İleri tarihli gider için "Ödendi" işaretini kaldır');
    const rep = dir === 'out' && d.rep ? +d.date.slice(8) : 0, note = str(d.note, 80);
    run('INSERT INTO kasa(id,studio,dir,cat,note,amt,type,date,paid,rep,by,created,ref) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)', uid(), sid, dir, cat, note, amt, type, d.date, paid, rep, u.id, nowIso(), /^hak:\d{4}-\d{2}:/.test(d.ref) ? str(d.ref, 60) : ''); if (paid && rep) kasaNext({ studio: sid, cat, note, amt, type, date: d.date, rep }, u.id);
    return dir === 'in' ? 'Gelir kasaya yazıldı' : paid ? 'Gider kasaya yazıldı' : 'Ödenecekler listesine eklendi';
  },
  okkasa(u, d) {
    const k = one('SELECT * FROM kasa WHERE id=?', str(d.id, 30)); need(k, 'Kayıt bulunamadı', 404); mustStaff(u, k.studio); need(!k.paid, 'Bu gider zaten ödendi');
    const amt = int(d.amt, 1, 100000000, 'Tutar gir'), type = KTYPE.includes(d.type) ? d.type : k.type;
    run('UPDATE kasa SET paid=1,amt=?,type=?,date=?,by=? WHERE id=?', amt, type, trToday(), u.id, k.id); if (k.rep) kasaNext({ ...k, amt, type }, u.id);
    return 'Ödendi olarak işaretlendi';
  },
  delkasa(u, d) { const k = one('SELECT * FROM kasa WHERE id=?', str(d.id, 30)); need(k, 'Kayıt bulunamadı', 404); mustStaff(u, k.studio); run('DELETE FROM kasa WHERE id=?', k.id); return 'Kayıt silindi'; },
  savepay(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid, 'desk'); const user = str(d.user, 30);
    need(one('SELECT 1 FROM mem WHERE user=? AND studio=?', user, sid), 'Üye bu stüdyoda değil', 403);
    const amt = int(d.amt, 1, 10000000, 'Tutar gir'), type = KTYPE.includes(d.type) ? d.type : 'Nakit', date = d.date ? str(d.date, 10) : trToday();
    need(isDate(date) && date >= '2020-01-01' && date <= trToday(), 'Ödeme tarihi ileri olamaz');
    run('INSERT INTO pays(id,user,studio,amt,type,date,by) VALUES(?,?,?,?,?,?,?)', uid(), user, sid, amt, type, date, u.id);
    const left = debtOf(user, sid);
    notify(user, 'Ödemen kaydedildi', `${getStudio(sid).name}: ${tl(amt)} (${type}). ${left ? 'Kalan: ' + tl(left) : 'Borcun kalmadı 🎉'}`);
    return 'Ödeme kasaya yazıldı';
  },
  remind(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid, 'desk'); const s = getStudio(sid);
    need(s.last_remind !== trToday(), 'Bugün zaten hatırlatma gönderdin');
    let n = 0;
    for (const m of all('SELECT DISTINCT user FROM mem WHERE studio=?', sid)) { const db_ = debtOf(m.user, sid); if (db_ > 0) { notify(m.user, 'Ödeme hatırlatması', `${s.name}: kalan ödemen ${tl(db_)}. Stüdyoda ödeyebilirsin.`); n++; } }
    run('UPDATE studios SET last_remind=? WHERE id=?', trToday(), sid);
    return n ? `${n} üyeye hatırlatma bildirimi gitti` : 'Borcu olan üye yok';
  },
  saveset(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid);
    const name = str(d.name, 60); need(name.length >= 2, 'Stüdyo adı gir');
    run('UPDATE studios SET name=?, phone=?, addr=?, cancelH=? WHERE id=?', name, str(d.phone, 20), str(d.addr, 160), int(d.cancelH, 0, 72, 'İptal süresi 0-72 saat'), sid);
    return 'Kaydedildi';
  },
  upgrade(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); const s = getStudio(sid); need(s.plan !== 'pro', 'Zaten Pro paketesin');
    if (!s.pro_req) { run('UPDATE studios SET pro_req=1 WHERE id=?', sid); for (const a of all('SELECT id,email FROM users WHERE deleted=0 AND login=1 AND email IS NOT NULL')) if (CFG.admins.includes(a.email.toLowerCase())) notify(a.id, 'Pro isteği', `${s.name} reklamsız kullanmak istiyor. Tel: ${s.phone || '-'}`); }
    return 'İsteğin bize ulaştı, seni arayacağız';
  },
  saveapp(u, d) {
    need(u.name, 'Önce adını yaz');
    need(one(`SELECT COUNT(*) n FROM studios WHERE owner_user=? AND status='pending'`, u.id).n < 2, 'Zaten bekleyen başvurun var');
    const name = str(d.name, 60); need(name.length >= 2, 'Stüdyo adı gir'); need(d.agree, 'Sözleşmeyi onayla');
    const id = uid();
    run('INSERT INTO studios(id,name,city,phone,addr,owner,owner_user,created) VALUES(?,?,?,?,?,?,?,?)', id, name, str(d.city, 40) || '-', str(d.phone, 20), str(d.addr, 160), str(d.owner, 60) || u.name, u.id, trToday());
    run(`INSERT INTO staff(studio,user,role) VALUES(?,?,'owner')`, id, u.id);
    for (const a of all('SELECT id,email FROM users WHERE deleted=0 AND login=1 AND email IS NOT NULL')) if (CFG.admins.includes(a.email.toLowerCase())) notify(a.id, 'Yeni stüdyo başvurusu', name);
    return { msg: 'Başvurun alındı, onaylanınca bildirim gelecek', studio: id };
  },
  renewreq(u, d) {
    const sid = str(d.studio, 30), p = one('SELECT * FROM packs WHERE id=? AND studio=? AND active=1', str(d.pack, 30), sid); need(p, 'Paket seç'); need(getStudio(sid).status === 'approved', 'Stüdyo aktif değil');
    need(one('SELECT 1 FROM mem WHERE user=? AND studio=?', u.id, sid), 'Bu stüdyonun üyesi değilsin', 403); const v = one('SELECT pack FROM rreqs WHERE user=? AND studio=?', u.id, sid); need(!v || v.pack !== p.id, 'İsteğin zaten stüdyoda');
    run('INSERT OR REPLACE INTO rreqs(id,user,studio,pack,date) VALUES(?,?,?,?,?)', uid(), u.id, sid, p.id, trToday()); if (!v) for (const x of deskOf(sid)) notify(x.user, 'Paket yenileme isteği', `${u.name}: ${p.name}, ${tl(p.price)}.`);
    return 'İsteğin stüdyona gitti. Ödemeyi stüdyoda yapınca paketin açılır.';
  },
  rejrenew(u, d) { const r = one('SELECT * FROM rreqs WHERE id=?', str(d.id, 30)); need(r, 'İstek yok', 404); mustStaff(u, r.studio, 'desk'); run('DELETE FROM rreqs WHERE id=?', r.id); return 'İstek kapatıldı'; },
  /* Pro: çalışan girişi, hakediş, duyuru, toplu üye */
  addstaff(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); needPro(sid); const email = str(d.email, 120).toLowerCase(), role = d.role === 'desk' ? 'desk' : 'coach', coach = role === 'coach' ? str(d.coach, 40) : '';
    need(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), 'Geçerli bir e-posta yaz'); need(role === 'desk' || coach.length >= 2, 'Eğitmenin derslerdeki adını seç');
    need(one('SELECT (SELECT COUNT(*) FROM staff WHERE studio=?)+(SELECT COUNT(*) FROM staffinv WHERE studio=?) n', sid, sid).n < 30, 'En fazla 30 çalışan eklenebilir');
    const x = one('SELECT id FROM users WHERE email=? AND login=1 AND deleted=0', email), v = x && staffRow(x, sid); need(!v || v.role !== 'owner', 'Bu kişi zaten stüdyonun sahibi');
    if (!x) { run('INSERT OR REPLACE INTO staffinv(studio,email,role,coach) VALUES(?,?,?,?)', sid, email, role, coach); return 'Davet hazır. Bu e-postayla giriş yapınca paneli açılır.'; }
    run('INSERT OR REPLACE INTO staff(studio,user,role,coach) VALUES(?,?,?,?)', sid, x.id, role, coach); notify(x.id, 'Stüdyo paneline eklendin', `${getStudio(sid).name}: Hesabım sayfasından panele geçebilirsin.`); return 'Çalışan eklendi';
  },
  delstaff(u, d) { const sid = str(d.studio, 30); mustStaff(u, sid); if (d.user) run(`DELETE FROM staff WHERE studio=? AND user=? AND role<>'owner'`, sid, str(d.user, 30)); else run('DELETE FROM staffinv WHERE studio=? AND email=?', sid, str(d.email, 120)); return 'Çalışanın girişi kapatıldı'; },
  savecoach(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); needPro(sid); const name = str(d.name, 40); need(name, 'Eğitmen seç'); const n = v => int(v || 0, 0, 1000000, 'Ücreti kontrol et');
    run('INSERT OR REPLACE INTO coachpay(studio,name,grp,prv,head) VALUES(?,?,?,?,?)', sid, name, n(d.grp), n(d.prv), n(d.head)); return 'Ücret kaydedildi';
  },
  saverem(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); const x = { d1: d.d1 ? 1 : 0, h: [0, 1, 2, 3, 4].includes(+d.h) ? +d.h : 2, hak: d.hak ? 1 : 0, son: d.son ? 1 : 0, gel: [0, 7, 10, 14, 21].includes(+d.gel) ? +d.gel : 0, borc: d.borc ? 1 : 0 };
    run('UPDATE studios SET rem=? WHERE id=?', JSON.stringify(x), sid); return 'Hatırlatmalar kaydedildi';
  },
  sendmsg(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); const aud = str(d.aud, 10); need(AUD[aud], 'Kime gideceğini seç'); if (aud !== 'ben' && aud !== 'borc') needPro(sid);
    const title = str(d.title, 60), body = str(d.body, 300), ref = str(d.ref, 30), days = int(d.days || 0, 0, 30, 'Gün sayısını kontrol et'), now = Date.now(); need(title.length >= 3 && body.length >= 3, 'Başlık ve mesaj yaz');
    if (aud === 'ders') need(getCls(ref).studio === sid, 'Ders bulunamadı', 404); if (aud === 'uye') need(one('SELECT 1 FROM mem WHERE user=? AND studio=?', ref, sid), 'Üye seç');
    let at = now; if (d.date) { need(isDate(d.date) && isTime(d.time), 'Tarih ve saat seç'); at = clsTime(d); need(at > now, 'Geçmiş bir saat seçtin'); need(at < now + 366 * 864e5, 'En fazla 1 yıl sonrası seçilebilir'); }
    need(one(`SELECT COUNT(*) n FROM msgs WHERE studio=? AND created>? AND aud<>'ben'`, sid, new Date(now - 864e5).toISOString()).n < 10, 'Günde en fazla 10 bildirim gönderilebilir'); need(one(`SELECT COUNT(*) n FROM msgs WHERE studio=? AND status='wait'`, sid).n < 50, 'Bekleyen çok fazla bildirim var');
    const id = uid(); run('INSERT INTO msgs(id,studio,aud,ref,title,body,at,days,status,by,created) VALUES(?,?,?,?,?,?,?,?,?,?,?)', id, sid, aud, ref, title, body, at, aud === 'all' ? days : 0, 'wait', u.id, nowIso());
    if (at > now) return { msg: aud === 'ben' ? 'Hatırlatıcın kuruldu' : 'Bildirim planlandı', wait: 1 };
    const x = deliver(one('SELECT * FROM msgs WHERE id=?', id)); return { msg: x.n ? `${x.n} kişiye gönderildi` : 'Uygulaması olan kimse çıkmadı', n: x.n, noapp: x.noapp };
  },
  cancelmsg(u, d) { const m = one('SELECT * FROM msgs WHERE id=?', str(d.id, 30)); need(m, 'Bildirim yok', 404); mustStaff(u, m.studio); need(m.status === 'wait', 'Bu bildirim gönderilmiş'); run(`UPDATE msgs SET status='cancel' WHERE id=?`, m.id); return 'Planlanan bildirim silindi'; },
  setnoff(u, d) { const L = (Array.isArray(d.off) ? d.off : []).filter(x => ['ders', 'hak', 'duyuru'].includes(x)); run('UPDATE users SET noff=? WHERE id=?', L.join(','), u.id); return ''; },
  delann(u, d) { const a = one('SELECT * FROM anns WHERE id=?', str(d.id, 30)); need(a, 'Duyuru yok', 404); if (a.studio === '*') need(isAdmin(u), 'Yetkin yok', 403); else mustStaff(u, a.studio); run('DELETE FROM anns WHERE id=?', a.id); return 'Duyuru kaldırıldı'; },
  importmem(u, d) {
    const sid = str(d.studio, 30); mustStaff(u, sid); needPro(sid); const p = one('SELECT * FROM packs WHERE id=? AND studio=? AND active=1', str(d.pack, 30), sid); need(p, 'Paket seç'); const R = Array.isArray(d.rows) ? d.rows : []; need(R.length && R.length <= 300, 'Tek seferde en fazla 300 üye aktarılabilir');
    let ok = 0, var_ = 0; const bad = [], have = new Set(all('SELECT DISTINCT u.phone,u.name FROM mem m JOIN users u ON u.id=m.user WHERE m.studio=? AND u.deleted=0', sid).map(x => x.phone + adNorm(x.name)));
    R.forEach((x, i) => {
      const name = str(x && x.name, 60), phone = normPhone(x && x.phone), left = x && x.left !== '' && x.left != null ? Math.round(+x.left) : p.lessons, end = x && isDate(x.end) ? x.end : addDays(trToday(), p.days), debt = Math.round(+(x && x.debt) || 0);
      if (name.length < 3 || !/^0\d{10}$/.test(phone) || !(left >= 0 && left <= 300) || !(debt >= 0 && debt <= 10000000)) return bad.push(i + 1); if (have.has(phone + adNorm(name))) return var_++; have.add(phone + adNorm(name));
      const id = uid(); run('INSERT INTO users(id,name,phone,login,created) VALUES(?,?,?,0,?)', id, name, phone, nowIso());
      run('INSERT INTO mem(id,user,studio,pack,packName,left,total,price,end,status,created,kinds) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)', uid(), id, sid, p.id, p.name, left, Math.max(left, p.lessons), debt, end, end >= trToday() ? 'active' : 'expired', nowIso(), p.kinds); ok++;
    });
    return { msg: `${ok} üye eklendi${var_ ? `, ${var_} kişi zaten kayıtlıydı` : ''}${bad.length ? `, ${bad.length} satır hatalı` : ''}`, added: ok, dup: var_, bad: bad.slice(0, 20) };
  },
  /* platform yönetimi */
  stop(u, d) { need(isAdmin(u), 'Yetkin yok', 403); const s = getStudio(d.studio); need(s.status === 'approved', 'Stüdyo zaten aktif değil'); run(`UPDATE studios SET status='stopped' WHERE id=?`, s.id); if (s.owner_user) notify(s.owner_user, 'Stüdyon durduruldu', `${s.name} şu an kapalı. Bilgi için bize yaz.`); return s.name + ' durduruldu'; },
  /* Stüdyoyu bütün kayıtlarıyla kalıcı siler. Sadece kapalı stüdyo silinir, adı yazılarak onaylanır */
  delstudio(u, d) {
    need(isAdmin(u), 'Yetkin yok', 403); const s = getStudio(d.studio), sade = x => str(x, 200).toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
    need(!(s.owner_user && CFG.demoMails.includes(String((one('SELECT email FROM users WHERE id=?', s.owner_user) || {}).email || '').toLowerCase())), 'Bu örnek stüdyo. Mağaza incelemesi için gerekli, silinemez.');
    need(s.status !== 'approved', 'Önce stüdyoyu durdur, sonra sil'); need(sade(d.name) === sade(s.name), 'Stüdyonun adını aynen yaz');
    const uye = all('SELECT DISTINCT user FROM mem WHERE studio=? UNION SELECT user FROM reqs WHERE studio=?', s.id, s.id).map(x => x.user);
    run('DELETE FROM anns WHERE studio=?', s.id); run('DELETE FROM nudge WHERE studio=?', s.id); run('DELETE FROM studios WHERE id=?', s.id);
    // stüdyonun elle eklediği, uygulamaya hiç girmemiş kişiler başka yerde kayıtlı değilse onlar da silinir
    for (const id of uye) if (one('SELECT 1 x FROM users WHERE id=? AND login=0 AND NOT EXISTS(SELECT 1 FROM mem WHERE user=users.id) AND NOT EXISTS(SELECT 1 FROM pays WHERE user=users.id) AND NOT EXISTS(SELECT 1 FROM books WHERE user=users.id)', id)) run('DELETE FROM users WHERE id=?', id);
    if (s.owner_user) notify(s.owner_user, 'Stüdyon silindi', `${s.name} Pilatesim'den kaldırıldı.`);
    return s.name + ' silindi';
  },
  annall(u, d) {
    need(isAdmin(u), 'Yetkin yok', 403); const title = str(d.title, 60), body = str(d.body, 300); need(title.length >= 3 && body.length >= 3, 'Başlık ve mesaj yaz'); run(`INSERT INTO anns(id,studio,title,body,date,until,created) VALUES(?,'*',?,?,?,?,?)`, uid(), title, body, trToday(), addDays(trToday(), int(d.days || 7, 1, 30, 'Gün sayısını kontrol et') - 1), nowIso());
    const L = all(`SELECT DISTINCT st.user FROM staff st JOIN studios s ON s.id=st.studio WHERE st.role='owner' AND s.status='approved'`); for (const x of L) notify(x.user, title, 'Pilatesim: ' + body); return `Duyuru ${L.length} stüdyo sahibine gitti`;
  },
  delinc(u, d) { need(isAdmin(u), 'Yetkin yok', 403); run('DELETE FROM proinc WHERE id=?', str(d.id, 30)); return 'Gelir kaydı silindi'; },
  app(u, d) { need(isAdmin(u), 'Yetkin yok', 403); const s = getStudio(d.studio); run(`UPDATE studios SET status='approved' WHERE id=?`, s.id); if (s.owner_user) notify(s.owner_user, 'Stüdyon onaylandı 🎉', `${s.name} artık Pilatesim'de görünüyor. Panelden paket ve ders ekleyebilirsin.`); return s.name + ' onaylandı'; },
  rej(u, d) { need(isAdmin(u), 'Yetkin yok', 403); const s = getStudio(d.studio); run(`UPDATE studios SET status='rejected' WHERE id=?`, s.id); if (s.owner_user) notify(s.owner_user, 'Başvurun hakkında', `${s.name} başvurusu şu an onaylanmadı. Bilgi için bize yazabilirsin.`); return 'Başvuru reddedildi'; },
  savead(u, d) {
    need(isAdmin(u), 'Yetkin yok', 403); const firm = str(d.firm, 40), title = str(d.title, 60), url = str(d.url, 300);
    need(firm.length >= 2 && title.length >= 3, 'Firma ve başlık yaz'); need(/^(https:\/\/|tel:)/.test(url), 'Bağlantı https:// veya tel: ile başlamalı'); need(isDate(d.until), 'Bitiş tarihi seç');
    run('INSERT INTO ads(id,firm,title,body,btn,url,tone,city,until,created) VALUES(?,?,?,?,?,?,?,?,?,?)', uid(), firm, title, str(d.body, 120), str(d.btn, 20) || 'İncele', url, ['lila', 'seftali', 'nane', 'gok'].includes(d.tone) ? d.tone : 'lila', str(d.city, 40), d.until, nowIso());
    return 'Reklam yayında';
  },
  togad(u, d) { need(isAdmin(u), 'Yetkin yok', 403); run('UPDATE ads SET active=1-active WHERE id=?', str(d.ad, 30)); return 'Güncellendi'; },
  delad(u, d) { need(isAdmin(u), 'Yetkin yok', 403); run('DELETE FROM ads WHERE id=?', str(d.ad, 30)); return 'Reklam silindi'; },
  /* Stüdyo sahibi hesabına giremiyorsa (e-postası gittiyse) paneli yeni hesabına bağlar */
  setowner(u, d) {
    need(isAdmin(u), 'Yetkin yok', 403); const s = getStudio(d.studio), email = str(d.email, 120).toLowerCase();
    const n = one('SELECT * FROM users WHERE email=? AND login=1 AND deleted=0', email); need(n && n.name, 'Bu e-postayla açılmış hesap yok. Önce sahibi yeni hesabıyla giriş yapsın.'); need(n.id !== s.owner_user, 'Zaten bu hesaba bağlı');
    if (s.owner_user) { run('DELETE FROM staff WHERE studio=? AND user=?', s.id, s.owner_user); notify(s.owner_user, 'Stüdyo paneli taşındı', `${s.name} paneli başka bir hesaba bağlandı. Bunu sen istemediysen bize yaz.`); }
    run(`INSERT OR REPLACE INTO staff(studio,user,role) VALUES(?,?,'owner')`, s.id, n.id); run('UPDATE studios SET owner_user=?,owner=? WHERE id=?', n.id, n.name, s.id);
    notify(n.id, 'Stüdyo panelin hazır', `${s.name} paneli artık bu hesabında.`); return `${s.name} paneli ${n.name} hesabına bağlandı`;
  },
  setplan(u, d) {
    need(isAdmin(u), 'Yetkin yok', 403); const s = getStudio(d.studio);
    if (d.plan !== 'pro') { run(`UPDATE studios SET plan='free',pro_until=NULL,pro_req=0 WHERE id=?`, s.id); return `${s.name}: Ücretsiz paket`; }
    const m = int(d.months, 1, 24, 'Süre seç'), t = trToday(), x = new Date((s.plan === 'pro' && s.pro_until > t ? s.pro_until : t) + 'T00:00:00Z'), g = x.getUTCDate();
    x.setUTCMonth(x.getUTCMonth() + m); if (x.getUTCDate() !== g) x.setUTCDate(0);
    const inc = int(d.amt || 0, 0, 10000000, 'Tutarı kontrol et'); if (inc) run('INSERT INTO proinc(id,studio,name,amt,months,date) VALUES(?,?,?,?,?,?)', uid(), s.id, s.name, inc, m, t);
    const end = x.toISOString().slice(0, 10); run(`UPDATE studios SET plan='pro',pro_until=?,pro_req=0 WHERE id=?`, end, s.id);
    if (s.owner_user) notify(s.owner_user, 'Pro paketin açıldı', `${s.name} üyeleri artık reklam görmez. Bitiş: ${end.split('-').reverse().join('.')}`);
    return `${s.name}: Pro, bitiş ${end.split('-').reverse().join('.')}`;
  },
};

/* ---------------- zamanlanmış işler ---------------- */
function metaGet(k) { const r = one('SELECT v FROM meta WHERE k=?', k); return r && r.v; }
function metaSet(k, v) { run('INSERT OR REPLACE INTO meta(k,v) VALUES(?,?)', k, v); }
function cron() {
  try {
    const now = Date.now(), t = trToday(), hour = trNow().getUTCHours();
    const RS = {}, rem = sid => RS[sid] = RS[sid] || remOf(one('SELECT rem FROM studios WHERE id=?', sid)), dk = trNow().getUTCHours() * 60 + trNow().getUTCMinutes();
    // 0) Planlanan bildirimler ve stüdyonun kendi hatırlatıcıları
    for (const m of all(`SELECT m.* FROM msgs m JOIN studios s ON s.id=m.studio WHERE m.status='wait' AND m.at<=? AND s.status='approved'`, now)) tx(() => deliver(m));
    // 1) Ders hatırlatma: bir akşam önce ve stüdyonun seçtiği saat kala (gece 22:00-07:00 arası rahatsız etmez)
    if (dk >= 420 && dk < 1320) for (const b of all(`SELECT b.id,b.user,b.rem1,b.reminded,b.created bc,c.name,c.time,c.date,c.coach,c.studio,s.name sname,s.cancelH FROM books b JOIN classes c ON c.id=b.cls JOIN studios s ON s.id=c.studio WHERE b.status='ok' AND b.reminded=0 AND s.status='approved' AND c.date BETWEEN ? AND ?`, t, addDays(t, 1))) {
      const ms = clsTime(b) - now, R = rem(b.studio), ne = `${b.name}, saat ${b.time}${b.coach ? ', ' + b.coach : ''}`; if (ms <= 0) continue;
      if (R.h && ms <= (R.h * 60 + 5) * 60e3 || R.h && b.date === t && mins(b.time) - R.h * 60 <= 420) { run('UPDATE books SET reminded=1,rem1=1 WHERE id=?', b.id); const d = Math.round(ms / 60e3); if (now - Date.parse(b.bc) > 10 * 60e3) notify(b.user, d < 60 ? `Dersine ${d} dakika kaldı` : `Dersine ${Math.round(d / 60)} saat kaldı`, `${b.sname}: ${ne}. Görüşmek üzere!`, 'ders'); }
      else if (R.d1 && !b.rem1 && b.date !== t && dk >= 1140) { run('UPDATE books SET rem1=1 WHERE id=?', b.id); if (now - Date.parse(b.bc) > 36e5) notify(b.user, 'Yarın dersin var', `${b.sname}: ${ne}.${ms / 36e5 > b.cancelH ? ` Gelemeyeceksen derse ${b.cancelH} saat kalana kadar iptal et, hakkın yanmasın.` : ''}`, 'ders'); }
    }
    // 2) Günlük (09:00 sonrası bir kez): süresi bitenler, bitmek üzere olanlar
    if (hour >= 9 && metaGet('daily') !== t) {
      metaSet('daily', t);
      run(`UPDATE mem SET status='expired' WHERE status='active' AND end<?`, t);
      for (const s of all(`SELECT * FROM studios WHERE plan='pro' AND pro_until=?`, addDays(t, 7))) if (s.owner_user) notify(s.owner_user, 'Pro paketin bitiyor', `${s.name}: Pro paketin 7 gün sonra bitiyor. Yenilemezsen üyelerin reklam görmeye başlar.`);
      for (const s of all(`SELECT * FROM studios WHERE plan='pro' AND pro_until<?`, t)) { run(`UPDATE studios SET plan='free',pro_until=NULL WHERE id=?`, s.id); if (s.owner_user) notify(s.owner_user, 'Pro paketin bitti', `${s.name} ücretsiz pakete döndü.`); }
      // Ders hakkı yanıyor: 7, 3, 1 gün kala ve son gün; son ders kaldı
      for (const m of all(`SELECT m.*,s.name sname FROM mem m JOIN studios s ON s.id=m.studio WHERE m.status='active' AND s.status='approved' AND m.left>0 AND m.end<=?`, addDays(t, 7))) {
        const g = Math.round((Date.parse(m.end) - Date.parse(t)) / 864e5), e = g <= 0 ? 0 : g <= 1 ? 1 : g <= 3 ? 3 : 7; if (!rem(m.studio).hak || m.warned <= e) continue; run('UPDATE mem SET warned=? WHERE id=?', e, m.id);
        notify(m.user, g <= 0 ? 'Bugün son gün, hakların yanıyor' : g === 1 ? 'Yarın son gün, hakların yanacak' : `${m.left} ders hakkın yanmak üzere`, `${m.sname}: ${m.packName} paketinde ${m.left} dersin var, son gün ${trD(m.end)}. Hemen yerini ayırt.`, 'hak');
      }
      for (const m of all(`SELECT m.*,s.name sname FROM mem m JOIN studios s ON s.id=m.studio WHERE m.status='active' AND s.status='approved' AND m.left<=1 AND m.lastw=0 AND m.total>1`)) {
        if (!rem(m.studio).son) continue; const diger = one(`SELECT 1 FROM mem WHERE user=? AND studio=? AND id<>? AND status='active' AND left>1`, m.user, m.studio, m.id); run('UPDATE mem SET lastw=1 WHERE id=?', m.id);
        if (!diger) notify(m.user, m.left ? 'Son dersin kaldı' : 'Ders hakkın bitti', `${m.sname}: ${m.packName}. Uygulamadan "Paketimi yenile" diyebilirsin.`, 'hak');
      }
      // Uzun süredir gelmeyen: hakkı var, ilerde dersi yok
      for (const s of all(`SELECT * FROM studios WHERE status='approved'`)) {
        const R = rem(s.id);
        if (R.gel) for (const u of memUsers(s.id)) {
          const L = liveMem(u, s.id); if (!L.length || L[0].end <= addDays(t, 7) || L.reduce((q, m) => q + m.left, 0) < 2) continue; const son = lastDay(u, s.id) || L.map(m => m.created.slice(0, 10)).sort()[0]; if (son > addDays(t, -R.gel)) continue; const v = one('SELECT date FROM nudge WHERE user=? AND studio=?', u, s.id); if (v && v.date > addDays(t, -R.gel)) continue;
          run('INSERT OR REPLACE INTO nudge(user,studio,date) VALUES(?,?,?)', u, s.id, t); notify(u, 'Seni özledik', `${s.name}: ${L.reduce((a, m) => a + m.left, 0)} ders hakkın duruyor. Bu hafta için yerini ayırt.`, 'hak');
        }
        // Haftalık borç hatırlatma (Pazartesi)
        if (R.borc && trNow().getUTCDay() === 1) for (const m of all('SELECT DISTINCT user FROM mem WHERE studio=?', s.id)) { const d = debtOf(m.user, s.id); if (d > 0) notify(m.user, 'Ödeme hatırlatması', `${s.name}: kalan ödemen ${tl(d)}.`); }
      }
      for (const k of all(`SELECT k.*,s.name sname FROM kasa k JOIN studios s ON s.id=k.studio WHERE k.paid=0 AND k.date IN (?,?)`, t, addDays(t, 1)))
        for (const x of ownersOf(k.studio)) notify(x.user, 'Ödeme günü', `${k.sname}: ${k.note || k.cat}, ${tl(k.amt)} ${k.date === t ? 'bugün' : 'yarın'} ödenecek.`);
      for (const x of all(`SELECT x.* FROM series x JOIN studios s ON s.id=x.studio WHERE x.active=1 AND s.status='approved'`)) genSeries(x);
      run('DELETE FROM anns WHERE until<?', addDays(t, -30));
      run(`DELETE FROM notifs WHERE created<?`, new Date(now - 90 * 864e5).toISOString());
      run(`DELETE FROM email_codes WHERE expires<?`, now);
    }
  } catch (e) { log('cron hata', e.stack); }
}
setInterval(cron, 5 * 60e3).unref(); setTimeout(cron, 5e3).unref();

/* ---------------- HTTP ---------------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp' };
function send(res, code, obj, extra) { const s = JSON.stringify(obj); res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra }); res.end(s); }
function body(req) {
  return new Promise((ok, no) => { let n = 0; const ch = [];
    req.on('data', c => { n += c.length; if (n > 100e3) { no(new Bad('İstek çok büyük', 413)); req.destroy(); } else ch.push(c); });
    req.on('end', () => { try { ok(ch.length ? JSON.parse(Buffer.concat(ch)) : {}); } catch (e) { no(new Bad('Geçersiz istek')); } }); req.on('error', no); });
}
function serveStatic(req, res, p) {
  let f; try { f = decodeURIComponent(p.split('?')[0]); } catch (e) { res.writeHead(400); return res.end(); }
  if (f.includes('\0')) { res.writeHead(400); return res.end(); }
  if (f === '/kvkk' || f === '/kosullar') f += '.html';
  if (f === '/' || f === '/panel' || f === '/admin' || f.startsWith('/panel/') || f.startsWith('/admin/')) f = '/index.html';
  const full = path.normalize(path.join(CFG.pub, f));
  if (!full.startsWith(path.normalize(CFG.pub + path.sep))) { res.writeHead(403); return res.end(); }
  fs.stat(full, (e, st) => {
    if (e || !st.isFile()) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('Bulunamadı'); }
    const ext = path.extname(full);
    res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=86400', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'DENY' });
    fs.createReadStream(full).pipe(res);
  });
}
const server = http.createServer(async (req, res) => {
  const url = req.url || '/', ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',').pop().trim();
  const origin = req.headers.origin;
  const cors = origin && (CFG.origins.includes(origin) || origin === CFG.baseUrl) ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST', vary: 'Origin' } : {};
  if (!url.startsWith('/api/')) return serveStatic(req, res, url);
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  try {
    need(limit('req:' + ip, 300, 60e3), 'Çok fazla istek', 429);
    const p = url.split('?')[0], qs = new URLSearchParams(url.split('?')[1] || '');
    const u = auth(req);
    const b = (req.method === 'POST' ? await body(req) : {}) || {}; need(typeof b === 'object' && !Array.isArray(b), 'Geçersiz istek');
    let out;
    if (p === '/api/health') out = { ok: true, time: nowIso() };
    else if (p === '/api/config') out = { googleWebClientId: CFG.google.web, appleServicesId: CFG.apple.servicesId, appleNative: CFG.apple.aud.length > 0, appleRedirect: CFG.baseUrl ? CFG.baseUrl + '/' : '', demoCodes: CFG.demoCodes, mail: mailOn() || CFG.demoCodes };
    else if (p === '/api/auth/email/start' && req.method === 'POST') out = await emailStart(b, ip);
    else if (p === '/api/auth/email/verify' && req.method === 'POST') { need(limit('verify:' + ip, 30, 3600e3), 'Çok fazla deneme', 429); out = emailVerify(b); }
    else if (p === '/api/auth/yonetim' && req.method === 'POST') out = adminLogin(req);
    else if (p === '/api/auth/apple' && req.method === 'POST') out = await appleLogin(b);
    else if (p === '/api/auth/google' && req.method === 'POST') out = await googleLogin(b);
    else {
      need(u, 'Giriş yapman gerekiyor', 401);
      if (p === '/api/mail' && req.method === 'POST') out = await mailSet(u, b);
      else if (p === '/api/mail') { need(isAdmin(u), 'Yetkin yok', 403); out = { user: (gmail() || {}).user || '', apple: (appleKey() || {}).keyId || '' }; }
      else if (p === '/api/applekey' && req.method === 'POST') out = await appleKeySet(u, b);
      else if (p === '/api/me') out = { me: meOut(u) };
      else if (p === '/api/me/profile' && req.method === 'POST') out = saveProfile(u, b);
      else if (p === '/api/me/delete' && req.method === 'POST') out = await deleteAccount(u);
      else if (p === '/api/auth/logout' && req.method === 'POST') { run(b.all ? 'DELETE FROM sessions WHERE user=?' : 'DELETE FROM sessions WHERE hash=?', b.all ? u.id : u.sessionHash); if (b.all) run('DELETE FROM push_tokens WHERE user=?', u.id); out = { ok: true }; }
      else if (p === '/api/push/register' && req.method === 'POST') {
        const token = str(b.token, 300), platform = b.platform === 'ios' ? 'ios' : 'android'; need(token.length > 20, 'Geçersiz bildirim anahtarı');
        run('INSERT OR REPLACE INTO push_tokens(token,user,platform,updated) VALUES(?,?,?,?)', token, u.id, platform, nowIso()); out = { ok: true };
      }
      else if (p === '/api/notifs') { out = { notifs: all('SELECT id,title,body,created,seen FROM notifs WHERE user=? ORDER BY created DESC LIMIT 50', u.id) }; if (qs.get('seen')) run('UPDATE notifs SET seen=1 WHERE user=?', u.id); }
      else if (p === '/api/state') {
        const view = qs.get('view') || 'cust', sid = str(qs.get('studio'), 30);
        out = view === 'admin' ? stateAdmin(u) : view === 'studio' ? stateStudio(u, sid) : stateCust(u, sid);
        out.me = meOut(u); out.unread = one('SELECT COUNT(*) n FROM notifs WHERE user=? AND seen=0', u.id).n;
      }
      else if (p === '/api/act' && req.method === 'POST') {
        const fn = ACT[b.type]; need(fn && Object.hasOwn(ACT, b.type), 'Bilinmeyen işlem', 404);
        need(limit('act:' + u.id, 60, 60e3), 'Çok hızlı işlem yapıyorsun, biraz bekle', 429);
        const r = tx(() => fn(u, b.data || {}));
        out = typeof r === 'string' ? { ok: true, msg: r } : { ok: true, ...r };
      }
      else throw new Bad('Bulunamadı', 404);
    }
    send(res, 200, out, cors);
  } catch (e) {
    if (!(e instanceof Bad)) log('HATA', req.method, url, e.stack);
    send(res, e instanceof Bad ? e.code : 500, { error: e instanceof Bad ? e.message : 'Sunucuda bir sorun oluştu' }, cors);
  }
});
process.on('unhandledRejection', e => log('beklenmeyen', e && e.stack));
if (require.main === module) server.listen(CFG.port, CFG.host, () => log(`Pilatesim çalışıyor: http://${CFG.host}:${CFG.port}  (e-posta: ${CFG.mail.mode}${CFG.demoCodes ? ', DEMO KOD AÇIK' : ''})`));
module.exports = { server, db, CFG, ACT, cron };
