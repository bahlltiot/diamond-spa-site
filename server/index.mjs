import http from 'node:http';
import crypto from 'node:crypto';
import { createBooking, listBookings, updateBookingStatus, deleteBooking } from './db.mjs';

const PORT = Number(process.env.PORT || 8787);
const ADMIN_LOGIN = process.env.ADMIN_LOGIN || 'admin';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9'; // admin123 default
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

const tokens = new Map(); // token -> {role,name,login,exp}
const hits = new Map(); // ip -> {count,reset}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

function json(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 100_000) { reject(new Error('Body too large')); req.destroy(); }
    });
    req.on('end', () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); } catch { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function rateLimit(ip, limit = 30, windowMs = 60_000) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) { hits.set(ip, { count: 1, reset: now + windowMs }); return true; }
  entry.count += 1;
  return entry.count <= limit;
}

function getAuth(req) {
  const h = req.headers.authorization || '';
  const m = h.match(/^Bearer\s+(.+)$/i);
  if (!m) return null;
  const rec = tokens.get(m[1]);
  if (!rec) return null;
  if (rec.exp < Date.now()) { tokens.delete(m[1]); return null; }
  return rec;
}

function isValidPhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 11) return digits.startsWith('7') || digits.startsWith('8');
  if (digits.length === 10) return /^[2-9]/.test(digits);
  return false;
}
function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
  const d = new Date(`${value}T00:00:00`);
  if (Number.isNaN(d.getTime())) return false;
  const today = new Date().toISOString().slice(0,10);
  const max = new Date(); max.setFullYear(max.getFullYear()+1);
  const maxStr = max.toISOString().slice(0,10);
  return value >= today && value <= maxStr;
}
function isValidTime(value) { return /^\d{2}:\d{2}$/.test(String(value || '')); }

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const ip = req.headers['x-forwarded-for']?.toString().split(',')[0].trim() || req.socket.remoteAddress || 'unknown';

  if (req.method === 'OPTIONS') {
    return json(res, 204, {});
  }

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      return json(res, 200, { ok: true });
    }

    if (req.method === 'POST' && url.pathname === '/api/login') {
      if (!rateLimit(`login:${ip}`, 10, 60_000)) return json(res, 429, { error: 'Too many attempts' });
      const body = await readBody(req);
      const login = String(body.login || '').trim();
      const password = String(body.password || '');
      if (login === ADMIN_LOGIN && sha256(password) === ADMIN_PASSWORD_HASH) {
        const token = crypto.randomBytes(24).toString('hex');
        tokens.set(token, { role: 'admin', name: 'Администратор', login, exp: Date.now() + 7 * 24 * 3600 * 1000 });
        return json(res, 200, { token, role: 'admin', name: 'Администратор', login });
      }
      return json(res, 401, { error: 'Invalid credentials' });
    }

    if (req.method === 'POST' && url.pathname === '/api/bookings') {
      if (!rateLimit(`booking:${ip}`, 20, 10 * 60_000)) return json(res, 429, { error: 'Too many requests' });
      const body = await readBody(req);
      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').trim();
      const date = String(body.date || '').trim();
      const time = String(body.time || '').trim();
      const specialist = String(body.specialist || 'Любой специалист').trim() || 'Любой специалист';
      const direction = String(body.direction || '').trim();
      const service = String(body.service || '').trim();
      if (name.length < 2) return json(res, 400, { error: 'Введите имя.' });
      if (!isValidPhone(phone)) return json(res, 400, { error: 'Введите корректный телефон.' });
      if (!isValidDate(date)) return json(res, 400, { error: 'Некорректная дата.' });
      if (!isValidTime(time)) return json(res, 400, { error: 'Некорректное время.' });
      try {
        const record = createBooking({ name, phone, date, time, specialist, direction, service, status: 'new' });
        return json(res, 201, record);
      } catch (err) {
        if (err && err.code === 'SLOT_TAKEN') return json(res, 409, { error: err.message });
        throw err;
      }
    }

    const auth = getAuth(req);
    const isAuthed = auth && (auth.role === 'admin' || auth.role === 'manager');

    if (url.pathname === '/api/bookings' && req.method === 'GET') {
      if (!isAuthed) return json(res, 401, { error: 'Unauthorized' });
      return json(res, 200, listBookings());
    }

    const m = url.pathname.match(/^\/api\/bookings\/([^/]+)$/);
    if (m && req.method === 'PATCH') {
      if (!isAuthed) return json(res, 401, { error: 'Unauthorized' });
      const body = await readBody(req);
      const ok = updateBookingStatus(m[1], String(body.status || ''));
      if (!ok) return json(res, 404, { error: 'Not found' });
      return json(res, 200, { ok: true });
    }
    if (m && req.method === 'DELETE') {
      if (!isAuthed) return json(res, 401, { error: 'Unauthorized' });
      const ok = deleteBooking(m[1]);
      if (!ok) return json(res, 404, { error: 'Not found' });
      return json(res, 200, { ok: true });
    }

    return json(res, 404, { error: 'Not found' });
  } catch (err) {
    return json(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
  }
});

server.listen(PORT, () => {
  console.log(`Booking API listening on http://localhost:${PORT}`);
});
