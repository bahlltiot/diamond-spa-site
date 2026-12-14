import { apiFetch, hasApi, setApiToken } from './api';

const ADMIN_LOGIN = 'admin';
const ADMIN_PASSWORD_HASH = '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9';

const AUTH_KEY = 'diamond_admin_auth';
const BOOKINGS_KEY = 'diamond_bookings';
const MANAGERS_KEY = 'diamond_managers';
const LOGIN_GUARD_KEY = 'diamond_login_guard';

export type BookingStatus = 'new' | 'confirmed' | 'done' | 'cancelled';
export type UserRole = 'admin' | 'manager';

export interface BookingRecord {
  id: string;
  createdAt: string;
  direction: string;
  service: string;
  specialist: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  status: BookingStatus;
  note?: string;
}

export interface ManagerAccount {
  id: string;
  name: string;
  login: string;
  password: string;
  active: boolean;
  createdAt: string;
}

export interface AuthState {
  role: UserRole;
  login: string;
  name: string;
}

function uid(): string { return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; }
}
function write<T>(key: string, value: T): void { window.localStorage.setItem(key, JSON.stringify(value)); }

async function sha256(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

type LoginGuard = { fails: number; until: number };
function getGuard(): LoginGuard { return read<LoginGuard>(LOGIN_GUARD_KEY, { fails: 0, until: 0 }); }
function setGuard(value: LoginGuard) { write(LOGIN_GUARD_KEY, value); }

export function getLoginBlockRemainingMs(): number {
  const g = getGuard();
  return Math.max(0, g.until - Date.now());
}

function registerFail() {
  const g = getGuard();
  const fails = g.fails + 1;
  const until = fails >= 5 ? Date.now() + 5 * 60 * 1000 : 0;
  setGuard({ fails: fails >= 5 ? 0 : fails, until });
}

function clearGuard() { setGuard({ fails: 0, until: 0 }); }

export function getAuth(): AuthState | null { return read<AuthState | null>(AUTH_KEY, null); }
export function isAdmin(): boolean { return getAuth()?.role === 'admin'; }
export function isManager(): boolean { return getAuth()?.role === 'manager'; }
export function logout(): void { window.localStorage.removeItem(AUTH_KEY); setApiToken(null); }

export async function login(login: string, password: string): Promise<AuthState | null> {
  if (getLoginBlockRemainingMs() > 0) return null;
  const l = login.trim();
  if (hasApi) {
    try {
      const res = await apiFetch<{ token: string; role: UserRole; name: string; login: string }>('/api/login', {
        method: 'POST',
        body: JSON.stringify({ login: l, password }),
      });
      const auth: AuthState = { role: res.role, login: res.login, name: res.name };
      setApiToken(res.token);
      write(AUTH_KEY, auth);
      clearGuard();
      return auth;
    } catch {
      // fall back to local auth
    }
  }
  const passHash = await sha256(password);
  if (l === ADMIN_LOGIN && passHash === ADMIN_PASSWORD_HASH) {
    const auth: AuthState = { role: 'admin', login: l, name: 'Администратор' };
    write(AUTH_KEY, auth);
    clearGuard();
    return auth;
  }
  const manager = getManagers().find((m) => m.active && m.login === l && m.password === password);
  if (manager) {
    const auth: AuthState = { role: 'manager', login: manager.login, name: manager.name };
    write(AUTH_KEY, auth);
    clearGuard();
    return auth;
  }
  registerFail();
  return null;
}

export function getBookings(): BookingRecord[] {
  return read<BookingRecord[]>(BOOKINGS_KEY, []).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function fetchBookings(): Promise<BookingRecord[]> {
  if (hasApi) {
    try {
      const items = await apiFetch<BookingRecord[]>('/api/bookings');
      write(BOOKINGS_KEY, items); // cache
      return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } catch {
      return getBookings();
    }
  }
  return getBookings();
}

export function isSlotTaken(date: string, time: string, specialist: string, ignoreId?: string): boolean {
  const wanted = (specialist || 'Любой специалист').trim();
  return getBookings().some((b) => {
    if (ignoreId && b.id === ignoreId) return false;
    if (b.status === 'cancelled') return false;
    if (b.date !== date || b.time !== time) return false;
    const booked = (b.specialist || 'Любой специалист').trim();
    if (wanted === 'Любой специалист' || booked === 'Любой специалист') return true;
    return booked.toLowerCase() === wanted.toLowerCase();
  });
}

export function saveBooking(input: Omit<BookingRecord, 'id' | 'createdAt' | 'status'> & { status?: BookingStatus }): BookingRecord {
  if (isSlotTaken(input.date, input.time, input.specialist)) {
    throw new Error('Это время уже занято. Выберите другое время или специалиста.');
  }
  const record: BookingRecord = { ...input, status: input.status ?? 'new', id: uid(), createdAt: new Date().toISOString() };
  write(BOOKINGS_KEY, [record, ...getBookings()]);
  return record;
}

export async function createBookingRemote(input: Omit<BookingRecord, 'id' | 'createdAt' | 'status'> & { status?: BookingStatus }): Promise<BookingRecord> {
  if (hasApi) {
    return await apiFetch<BookingRecord>('/api/bookings', { method: 'POST', body: JSON.stringify(input) });
  }
  return saveBooking(input);
}

export function updateBookingStatus(id: string, status: BookingStatus): void {
  write(BOOKINGS_KEY, getBookings().map((item) => (item.id === id ? { ...item, status } : item)));
}
export async function updateBookingStatusRemote(id: string, status: BookingStatus): Promise<void> {
  if (hasApi) {
    await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    return;
  }
  updateBookingStatus(id, status);
}

export function deleteBooking(id: string): void { write(BOOKINGS_KEY, getBookings().filter((item) => item.id !== id)); }
export async function deleteBookingRemote(id: string): Promise<void> {
  if (hasApi) {
    await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: 'DELETE' });
    return;
  }
  deleteBooking(id);
}

export function getManagers(): ManagerAccount[] {
  return read<ManagerAccount[]>(MANAGERS_KEY, []).sort((a, b) => a.name.localeCompare(b.name, 'ru'));
}
export function saveManager(input: Omit<ManagerAccount, 'id' | 'createdAt'> & { id?: string }): ManagerAccount {
  const all = getManagers();
  if (input.id) {
    const updated = { ...(all.find((m) => m.id === input.id) as ManagerAccount), ...input, id: input.id };
    write(MANAGERS_KEY, all.map((m) => (m.id === input.id ? updated : m)));
    return updated;
  }
  const record: ManagerAccount = { id: uid(), createdAt: new Date().toISOString(), ...input };
  write(MANAGERS_KEY, [...all, record]);
  return record;
}
export function deleteManager(id: string): void { write(MANAGERS_KEY, getManagers().filter((m) => m.id !== id)); }
