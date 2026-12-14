import { saveBooking } from './adminStore';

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
  // Заявка сохраняется в админ-панели сайта. Внешняя отправка не выполняется.
  saveBooking(payload);
  return {
    ok: true,
    message: 'Заявка сохранена. Администратор свяжется с Вами для подтверждения времени.',
  };
}
