const RAW = (import.meta.env.VITE_API_URL || '').trim();
const DEFAULT_API = 'https://diamond-spa-api.onrender.com';
export const API_BASE = (RAW || (typeof window !== 'undefined' && window.location.hostname !== 'localhost' ? DEFAULT_API : '')).replace(/\/$/, '');
export const hasApi = Boolean(API_BASE);

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers || {});
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json');
  const token = localStorage.getItem('diamond_api_token');
  if (token && !headers.has('Authorization')) headers.set('Authorization', `Bearer ${token}`);
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data as T;
}

export function setApiToken(token: string | null) {
  if (token) localStorage.setItem('diamond_api_token', token);
  else localStorage.removeItem('diamond_api_token');
}
export function getApiToken() { return localStorage.getItem('diamond_api_token'); }
