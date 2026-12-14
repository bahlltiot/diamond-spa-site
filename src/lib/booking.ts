import { saveBooking } from './adminStore';
import { apiFetch, hasApi } from './api';

export interface BookingPayload {
  direction: string;
  service: string;
  specialist: string;
  date: string;
  time: string;
  name: string;
  phone: string;
}

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface SubmitResult {
  ok: boolean;
  message: string;
}

export async function submitBooking(payload: BookingPayload): Promise<SubmitResult> {
  if (hasApi) {
    try {
      await apiFetch('/api/bookings', { method: 'POST', body: JSON.stringify(payload) });
      return { ok: true, message: 'Заявка сохранена. Администратор свяжется с Вами для подтверждения времени.' };
    } catch (err) {
      // fallback to local storage if API is unavailable
      try { saveBooking(payload); } catch (e) { throw err; }
      return { ok: true, message: 'Заявка сохранена локально (сервер временно недоступен). Администратор свяжется с Вами для подтверждения.' };
    }
  }
  saveBooking(payload);
  return { ok: true, message: 'Заявка сохранена. Администратор свяжется с Вами для подтверждения времени.' };
}
