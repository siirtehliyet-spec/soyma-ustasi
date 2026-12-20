'use strict';
// Gece yedeği: veritabanının tutarlı bir kopyasını alır, 14 günden eskileri siler.
const fs = require('node:fs'), path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const src = process.env.DB_PATH || '/var/lib/pilatesim/pilatesim.db';
const dir = process.env.BACKUP_DIR || '/var/backups/pilatesim';
const keep = +process.env.BACKUP_KEEP_DAYS || 14;
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, `pilatesim-${new Date().toISOString().slice(0, 10)}.db`);
try { fs.unlinkSync(out); } catch (e) {}
const db = new DatabaseSync(src);
db.exec(`VACUUM INTO '${out.replace(/'/g, "''")}'`);
db.close();
fs.chmodSync(out, 0o600);
for (const f of fs.readdirSync(dir)) {
  const p = path.join(dir, f);
  if (/^pilatesim-\d{4}-\d{2}-\d{2}\.db$/.test(f) && Date.now() - fs.statSync(p).mtimeMs > keep * 864e5) fs.unlinkSync(p);
}
console.log('Yedek alındı:', out);
