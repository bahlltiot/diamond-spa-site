import fs from 'node:fs';
import path from 'node:path';

const DATABASE_URL = process.env.DATABASE_URL;
const nowIso = () => new Date().toISOString();
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
const normalize = (v) => String(v ?? '').trim();

let dbKind = 'sqlite';
let sqlite = null;
let pgPool = null;

async function initSqlite() {
  const { DatabaseSync } = await import('node:sqlite');
  const dataDir = process.env.DATA_DIR || path.join(process.cwd(), 'server', 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  sqlite = new DatabaseSync(path.join(dataDir, 'diamond.db'));
  sqlite.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    createdAt TEXT NOT NULL,
    direction TEXT NOT NULL DEFAULT '',
    service TEXT NOT NULL DEFAULT '',
    specialist TEXT NOT NULL DEFAULT 'Любой специалист',
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    note TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time);
  `);
}

function normalizeDbUrl(url) {
  let u = String(url || '').trim();
  // Render can't reach Supabase direct IPv6 host; prefer pooler.
  if (u.includes('.pooler.supabase.com:5432')) {
    u = u.replace('.pooler.supabase.com:5432', '.pooler.supabase.com:6543');
    if (!u.includes('pgbouncer=')) u += (u.includes('?') ? '&' : '?') + 'pgbouncer=true';
  }
  // direct host -> pooler (project ref is embedded in username or host)
  const m = u.match(/postgres(?:ql)?:\/\/([^:]+):([^@]+)@db\.([a-z0-9]+)\.supabase\.co:5432\/([^?\s]+)/);
  if (m) {
    const [, _user, pass, ref, dbname] = m;
    u = `postgresql://postgres.${ref}:${pass}@aws-1-eu-west-1.pooler.supabase.com:6543/${dbname}?pgbouncer=true`;
  }
  // if someone pasted with brackets around password placeholder, fail clearly
  if (u.includes('[YOUR-PASSWORD]') || u.includes('[YOUR-DATABASE-PASSWORD]')) {
    throw new Error('DATABASE_URL содержит плейсхолдер пароля. Вставьте реальный пароль БД.');
  }
  return u;
}

async function initPostgres() {
  const pg = await import('pg');
  const Pool = pg.default?.Pool || pg.Pool;
  pgPool = new Pool({
    connectionString: normalizeDbUrl(DATABASE_URL),
    ssl: process.env.PGSSLMODE === 'disable' ? false : { rejectUnauthorized: false },
  });
  await pgPool.query(`
  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    "createdAt" TEXT NOT NULL,
    direction TEXT NOT NULL DEFAULT '',
    service TEXT NOT NULL DEFAULT '',
    specialist TEXT NOT NULL DEFAULT 'Любой специалист',
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    note TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings(date, time);
  `);
}

export async function initDb() {
  if (DATABASE_URL) {
    dbKind = 'postgres';
    await initPostgres();
  } else {
    dbKind = 'sqlite';
    await initSqlite();
  }
  return dbKind;
}

function mapRow(r) {
  return {
    id: r.id,
    createdAt: r.createdAt || r.createdat,
    direction: r.direction,
    service: r.service,
    specialist: r.specialist,
    date: r.date,
    time: r.time,
    name: r.name,
    phone: r.phone,
    status: r.status,
    note: r.note || '',
  };
}

export async function isSlotTaken(date, time, specialist, ignoreId) {
  const wanted = normalize(specialist) || 'Любой специалист';
  if (dbKind === 'postgres') {
    const { rows } = await pgPool.query(`SELECT id, specialist, status FROM bookings WHERE date = $1 AND time = $2`, [date, time]);
    return rows.some((b) => {
      if (ignoreId && b.id === ignoreId) return false;
      if (b.status === 'cancelled') return false;
      const booked = normalize(b.specialist) || 'Любой специалист';
      if (wanted === 'Любой специалист' || booked === 'Любой специалист') return true;
      return booked.toLowerCase() === wanted.toLowerCase();
    });
  }
  const rows = sqlite.prepare(`SELECT id, specialist, status FROM bookings WHERE date = ? AND time = ?`).all(date, time);
  return rows.some((b) => {
    if (ignoreId && b.id === ignoreId) return false;
    if (b.status === 'cancelled') return false;
    const booked = normalize(b.specialist) || 'Любой специалист';
    if (wanted === 'Любой специалист' || booked === 'Любой специалист') return true;
    return booked.toLowerCase() === wanted.toLowerCase();
  });
}

export async function createBooking(input) {
  const record = {
    id: uid(),
    createdAt: nowIso(),
    direction: normalize(input.direction),
    service: normalize(input.service),
    specialist: normalize(input.specialist) || 'Любой специалист',
    date: normalize(input.date),
    time: normalize(input.time),
    name: normalize(input.name),
    phone: normalize(input.phone),
    status: ['new','confirmed','done','cancelled'].includes(input.status) ? input.status : 'new',
    note: normalize(input.note),
  };
  if (await isSlotTaken(record.date, record.time, record.specialist)) {
    const err = new Error('Это время уже занято. Выберите другое время или специалиста.');
    err.code = 'SLOT_TAKEN';
    throw err;
  }
  if (dbKind === 'postgres') {
    await pgPool.query(
      `INSERT INTO bookings (id,"createdAt",direction,service,specialist,date,time,name,phone,status,note)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [record.id,record.createdAt,record.direction,record.service,record.specialist,record.date,record.time,record.name,record.phone,record.status,record.note]
    );
  } else {
    sqlite.prepare(`INSERT INTO bookings (id,createdAt,direction,service,specialist,date,time,name,phone,status,note)
      VALUES (@id,@createdAt,@direction,@service,@specialist,@date,@time,@name,@phone,@status,@note)`).run(record);
  }
  return record;
}

export async function listBookings() {
  if (dbKind === 'postgres') {
    const { rows } = await pgPool.query(`SELECT * FROM bookings ORDER BY "createdAt" DESC`);
    return rows.map(mapRow);
  }
  return sqlite.prepare(`SELECT * FROM bookings ORDER BY createdAt DESC`).all().map(mapRow);
}

export async function updateBookingStatus(id, status) {
  if (!['new','confirmed','done','cancelled'].includes(status)) throw new Error('Invalid status');
  if (dbKind === 'postgres') {
    const r = await pgPool.query(`UPDATE bookings SET status = $1 WHERE id = $2`, [status, id]);
    return r.rowCount > 0;
  }
  const info = sqlite.prepare(`UPDATE bookings SET status = ? WHERE id = ?`).run(status, id);
  return info.changes > 0;
}

export async function deleteBooking(id) {
  if (dbKind === 'postgres') {
    const r = await pgPool.query(`DELETE FROM bookings WHERE id = $1`, [id]);
    return r.rowCount > 0;
  }
  const info = sqlite.prepare(`DELETE FROM bookings WHERE id = ?`).run(id);
  return info.changes > 0;
}
