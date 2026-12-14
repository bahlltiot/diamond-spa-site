import { useEffect, useMemo, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import { SERVICES, SERVICES_LIST } from '../../data/services';
import { getServices, getTeam } from '../../lib/contentStore';
import { SITE } from '../../data/site';
import { submitBooking, type BookingPayload, type SubmitStatus } from '../../lib/booking';
import { isSlotTaken } from '../../lib/adminStore';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const STEPS = [
  'Направление',
  'Услуга',
  'Специалист',
  'Дата',
  'Время',
  'Имя',
  'Телефон',
  'Подтверждение',
] as const;

const TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

const normalizePhone = (value: string) => {
  const cleaned = value.replace(/[^\d+\s()-]/g, '');
  let digits = 0;
  let out = '';
  for (const ch of cleaned) {
    if (/\d/.test(ch)) {
      if (digits >= 11) continue;
      digits += 1;
    }
    out += ch;
    if (out.length >= 18) break;
  }
  return out;
};
const isValidPhone = (value: string) => {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 11) return digits.startsWith('7') || digits.startsWith('8');
  if (digits.length === 10) return /^[2-9]/.test(digits); // 10 цифр, не мусорный набор
  return false;
};

const EMPTY: BookingPayload = {
  direction: '',
  service: '',
  specialist: 'Любой специалист',
  date: '',
  time: '',
  name: '',
  phone: '',
};

interface Props {
  open: boolean;
  onClose: () => void;
  prefill: Partial<BookingPayload>;
}

export function BookingModal({ open, onClose, prefill }: Props) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BookingPayload>(EMPTY);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [error, setError] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const today = useMemo(() => new Date().toISOString().slice(0, 10), [open]);
  const maxDate = useMemo(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().slice(0, 10);
  }, [open]);

  const services = getServices();
  const specialists = useMemo(() => {
    const names = getTeam()
      .map((m) => m.name.trim())
      .filter((name) => name && name !== 'Имя уточняется');
    return ['Любой специалист', ...Array.from(new Set(names))];
  }, [open]);
  const suggestions = useMemo(() => {
    const service = services.find((s) => s.slug === form.direction) ?? SERVICES[form.direction];
    if (!service) return [];
    return [
      ...service.blocks.map((block) => block.title),
      ...(service.prices ?? []).map((row) => row.name),
    ].filter((name) => !['Длительность', 'Эффект', 'Ритуал'].includes(name));
  }, [form.direction, services]);

  useEffect(() => {
    if (!open) return;
    setForm({ ...EMPTY, ...prefill });
    setStep(0);
    setStatus('idle');
    setError('');

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, prefill, onClose]);

  useEffect(() => {
    if (!open || reduced) return;
    if (panelRef.current) {
      animate(panelRef.current, {
        opacity: [0, 1],
        translateY: [26, 0],
        scale: [0.985, 1],
        duration: 520,
        ease: 'outExpo',
      });
    }
  }, [open, reduced]);

  useEffect(() => {
    if (!open || reduced || !contentRef.current) return;
    animate(contentRef.current, {
      opacity: [0, 1],
      translateX: [18, 0],
      duration: 360,
      ease: 'outQuad',
    });
  }, [step, open, reduced]);

  if (!open) return null;

  const update = (patch: Partial<BookingPayload>) => {
    setForm((current) => ({ ...current, ...patch }));
    setError('');
  };

  const validate = (): string => {
    switch (step) {
      case 0:
        return form.direction ? '' : 'Выберите направление.';
      case 1:
        return form.service.trim().length > 1 ? '' : 'Укажите услугу.';
      case 2:
        return form.specialist ? '' : 'Выберите специалиста.';
      case 3: {
        if (!form.date) return 'Выберите дату.';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) return 'Введите корректную дату.';
        const d = new Date(`${form.date}T00:00:00`);
        if (Number.isNaN(d.getTime())) return 'Введите корректную дату.';
        if (form.date < today || form.date > maxDate) return 'Выберите дату в доступном диапазоне (в пределах года).';
        return '';
      }
      case 4:
        if (!form.time) return 'Выберите время.';
        if (form.date && isSlotTaken(form.date, form.time, form.specialist)) return 'Это время уже занято. Выберите другое время или специалиста.';
        return '';
      case 5:
        return form.name.trim().length >= 2 ? '' : 'Укажите Ваше имя.';
      case 6:
        return isValidPhone(form.phone.trim()) ? '' : 'Введите корректный номер телефона (10–11 цифр).';
      default:
        return '';
    }
  };

  const submit = async () => {
    if (form.date && form.time && isSlotTaken(form.date, form.time, form.specialist)) {
      setError('Это время уже занято. Выберите другое время или специалиста.');
      setStatus('idle');
      return;
    }
    setStatus('submitting');
    try {
      await submitBooking(form);
      setStatus('success');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Не удалось отправить заявку.');
      setStatus('error');
    }
  };

  const next = () => {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    if (step === STEPS.length - 1) {
      void submit();
      return;
    }
    setStep((current) => current + 1);
  };

  const selected = services.find((s) => s.slug === form.direction) ?? SERVICES[form.direction];
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="booking-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="booking-panel" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="booking-close" onClick={onClose} aria-label="Закрыть форму записи">
          <X size={22} aria-hidden="true" />
        </button>

        {status === 'success' ? (
          <div className="booking-done">
            <span className="booking-done__icon"><Check size={30} aria-hidden="true" /></span>
            <p className="eyebrow">Заявка принята</p>
            <h2 id="booking-title">Спасибо, {form.name.split(' ')[0]}!</h2>
            <p className="booking-done__text">
              Мы получили Ваш запрос на {form.date} в {form.time}. Администратор свяжется с Вами по номеру {form.phone}, чтобы подтвердить запись.
            </p>
            <p className="booking-note">
              Это заявка на подтверждение: свободное время уточняется администратором SPA-центра.
            </p>
            <div className="booking-done__actions">
              <button className="button button--solid" onClick={onClose}>Вернуться на сайт</button>
            </div>
          </div>
        ) : (
          <>
            <header className="booking-head">
              <p className="eyebrow">Запись в DIAMOND</p>
              <h2 id="booking-title">{STEPS[step]}</h2>
              <div className="booking-progress" aria-label={`Шаг ${step + 1} из ${STEPS.length}`}>
                <span style={{ width: `${progress}%` }} />
              </div>
              <p className="booking-step-count">Шаг {step + 1} из {STEPS.length}</p>
            </header>

            <div className="booking-content" ref={contentRef}>
              {step === 0 && (
                <div className="booking-options">
                  {(services.length ? services : SERVICES_LIST).map((service) => (
                    <button
                      key={service.slug}
                      type="button"
                      className={`booking-option${form.direction === service.slug ? ' is-active' : ''}`}
                      onClick={() => update({ direction: service.slug, service: '' })}
                    >
                      {service.shortTitle}
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="booking-field-group">
                  <label htmlFor="booking-service">Какая услуга Вас интересует?</label>
                  <input
                    id="booking-service"
                    list="booking-suggestions"
                    value={form.service}
                    onChange={(event) => update({ service: event.target.value })}
                    placeholder={selected?.blocks[0]?.title ?? 'Например: SPA-программа'}
                    autoFocus
                  />
                  <datalist id="booking-suggestions">
                    {suggestions.map((name) => <option key={name} value={name} />)}
                  </datalist>
                  {form.service && <p className="booking-hint">Детали можно уточнить при подтверждении заявки.</p>}
                </div>
              )}

              {step === 2 && (
                <div className="booking-field-group">
                  <p className="booking-question">Кого из специалистов Вы хотите видеть?</p>
                  <div className="booking-options booking-options--compact">
                    {specialists.map((name) => (
                      <button
                        key={name}
                        type="button"
                        className={`booking-option${form.specialist === name ? ' is-active' : ''}`}
                        onClick={() => update({ specialist: name })}
                      >
                        <UserRound size={17} aria-hidden="true" /> {name}
                      </button>
                    ))}
                  </div>
                  <p className="booking-note">
                    Можно выбрать конкретного мастера или оставить «Любой специалист».
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="booking-field-group">
                  <label htmlFor="booking-date">Желаемая дата</label>
                  <input
                    id="booking-date"
                    type="date"
                    min={today}
                    max={maxDate}
                    value={form.date}
                    onKeyDown={(e) => e.preventDefault()}
                    onPaste={(e) => e.preventDefault()}
                    onDrop={(e) => e.preventDefault()}
                    onChange={(event) => update({ date: event.target.value })}
                    onClick={(e) => {
                      const el = e.currentTarget as HTMLInputElement & { showPicker?: () => void };
                      el.showPicker?.();
                    }}
                    autoFocus
                  />
                  <p className="booking-hint">Запись на SPA-программы рекомендуется планировать заранее.</p>
                </div>
              )}

              {step === 4 && (
                <div className="booking-field-group">
                  <p className="booking-question"><Clock3 size={18} aria-hidden="true" /> Удобное время</p>
                  <div className="booking-times">
                    {TIMES.map((time) => {
                      const taken = form.date ? isSlotTaken(form.date, time, form.specialist) : false;
                      return (
                        <button
                          key={time}
                          type="button"
                          className={`booking-time${form.time === time ? ' is-active' : ''}${taken ? ' is-taken' : ''}`}
                          onClick={() => !taken && update({ time })}
                          disabled={taken}
                          aria-disabled={taken}
                          title={taken ? 'Это время уже занято' : undefined}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                  <p className="booking-hint">Занятое время недоступно для выбора. Термальный комплекс с 09:00 до 21:30, запись к специалистам с 10:00 до 20:00.</p>
                </div>
              )}

              {step === 5 && (
                <div className="booking-field-group">
                  <label htmlFor="booking-name">Как к Вам обращаться?</label>
                  <input
                    id="booking-name"
                    value={form.name}
                    onChange={(event) => update({ name: event.target.value })}
                    placeholder="Имя"
                    autoComplete="name"
                    autoFocus
                  />
                </div>
              )}

              {step === 6 && (
                <div className="booking-field-group">
                  <label htmlFor="booking-phone">Контактный телефон</label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(event) => update({ phone: normalizePhone(event.target.value) })}
                    placeholder="+7 (999) 123-45-67"
                    autoComplete="tel"
                    maxLength={18}
                    autoFocus
                  />
                  <p className="booking-hint">Телефон нужен только для подтверждения записи.</p>
                </div>
              )}

              {step === 7 && (
                <div className="booking-summary">
                  <Sparkles size={22} aria-hidden="true" />
                  <dl>
                    <div><dt>Направление</dt><dd>{selected?.title ?? '—'}</dd></div>
                    <div><dt>Услуга</dt><dd>{form.service}</dd></div>
                    <div><dt>Специалист</dt><dd>{form.specialist}</dd></div>
                    <div><dt>Дата и время</dt><dd>{form.date} · {form.time}</dd></div>
                    <div><dt>Имя</dt><dd>{form.name}</dd></div>
                    <div><dt>Телефон</dt><dd>{form.phone}</dd></div>
                  </dl>
                  <p className="booking-note">
                    Отправляя заявку, Вы соглашаетесь, что администратор свяжется с Вами для подтверждения времени. Это не онлайн-бронирование.
                  </p>
                </div>
              )}
            </div>

            {error && <p className="booking-error" role="alert">{error}</p>}
            {status === 'error' && (
              <p className="booking-error" role="alert">
                Не удалось отправить заявку. Позвоните по номеру <a href={SITE.phoneHref}>{SITE.phoneFull}</a>.
              </p>
            )}

            <footer className="booking-actions">
              {step > 0 && (
                <button type="button" className="button button--ghost" onClick={() => setStep((current) => current - 1)} disabled={status === 'submitting'}>
                  <ArrowLeft size={17} aria-hidden="true" /> Назад
                </button>
              )}
              <button type="button" className="button button--solid" onClick={next} disabled={status === 'submitting'}>
                {status === 'submitting'
                  ? 'Отправляем…'
                  : step === STEPS.length - 1
                    ? <><Check size={17} aria-hidden="true" /> Отправить заявку</>
                    : <>{STEPS[step + 1]} <ArrowRight size={17} aria-hidden="true" /></>}
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
