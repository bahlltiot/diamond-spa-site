import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const dataDir = process.env.DATA_DIR || path.join(process.cwd(), 'server', 'data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'diamond.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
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
CREATE INDEX IF NOT EXISTS idx_bookings_createdAt ON bookings(createdAt DESC);
`);

const nowIso = () => new Date().toISOString();
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const normalize = (v) => String(v ?? '').trim();

export function isSlotTaken(date, time, specialist, ignoreId) {
  const wanted = normalize(specialist) || 'Любой специалист';
  const rows = db.prepare(`SELECT id, specialist, status FROM bookings WHERE date = ? AND time = ?`).all(date, time);
  return rows.some((b) => {
    if (ignoreId && b.id === ignoreId) return false;
    if (b.status === 'cancelled') return false;
    const booked = normalize(b.specialist) || 'Любой специалист';
    if (wanted === 'Любой специалист' || booked === 'Любой специалист') return true;
    return booked.toLowerCase() === wanted.toLowerCase();
  });
}

export function createBooking(input) {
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
  if (isSlotTaken(record.date, record.time, record.specialist)) {
    const err = new Error('Это время уже занято. Выберите другое время или специалиста.');
    err.code = 'SLOT_TAKEN';
    throw err;
  }
  db.prepare(`INSERT INTO bookings (id,createdAt,direction,service,specialist,date,time,name,phone,status,note)
    VALUES (@id,@createdAt,@direction,@service,@specialist,@date,@time,@name,@phone,@status,@note)`).run(record);
  return record;
}

export function listBookings() {
  return db.prepare(`SELECT * FROM bookings ORDER BY createdAt DESC`).all();
}

export function updateBookingStatus(id, status) {
  if (!['new','confirmed','done','cancelled'].includes(status)) throw new Error('Invalid status');
  const info = db.prepare(`UPDATE bookings SET status = ? WHERE id = ?`).run(status, id);
  return info.changes > 0;
}

export function deleteBooking(id) {
  const info = db.prepare(`DELETE FROM bookings WHERE id = ?`).run(id);
  return info.changes > 0;
}
