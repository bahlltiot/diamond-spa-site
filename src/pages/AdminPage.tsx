import { useEffect, useState } from 'react';
import { useSeo } from '../hooks/useSeo';
import {
  deleteBookingRemote,
  deleteManager,
  fetchBookings,
  getAuth,
  getLoginBlockRemainingMs,
  getManagers,
  isSlotTaken,
  login,
  logout,
  createBookingRemote,
  saveManager,
  updateBookingStatusRemote,
  type AuthState,
  type BookingRecord,
  type BookingStatus,
  type ManagerAccount,
} from '../lib/adminStore';
import {
  getCertificates,
  getGallery,
  getPromotions,
  getServices,
  getSiteInfo,
  getTeam,
  saveCertificates,
  saveGallery,
  savePromotions,
  saveServices,
  saveSiteInfo,
  saveTeam,
} from '../lib/contentStore';
import type { ServiceData, GalleryItem, CertificateOption } from '../types';
import type { Promotion } from '../data/promotions';

const STATUS_LABELS: Record<BookingStatus, string> = { new: 'Новая', confirmed: 'Подтверждена', done: 'Выполнена', cancelled: 'Отменена' };
const emptyManager = { name: '', login: '', password: '', active: true };

export function AdminPage() {
  useSeo({ title: 'Панель управления', description: 'Панель управления DIAMOND.', path: '/admin' });
  const [auth, setAuth] = useState<AuthState | null>(getAuth());
  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'bookings' | 'managers' | 'services' | 'certificates' | 'gallery' | 'promotions' | 'site' | 'team'>('bookings');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [managers, setManagers] = useState<ManagerAccount[]>([]);
  const [services, setServices] = useState<ServiceData[]>([]);
  const [certificates, setCertificates] = useState<CertificateOption[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [site, setSite] = useState(getSiteInfo());
  const [team, setTeam] = useState(getTeam());
  const [newMember, setNewMember] = useState({ name: '', role: '', photo: '', description: '' });
  const [managerForm, setManagerForm] = useState(emptyManager);
  const [editingManagerId, setEditingManagerId] = useState<string | null>(null);
  const [newGallery, setNewGallery] = useState({ src: '', alt: '', category: '' });
  const [newPromo, setNewPromo] = useState<Promotion>({ title: '', text: '', label: '' });
  const [newBooking, setNewBooking] = useState({ name: '', phone: '', direction: '', service: '', specialist: 'Любой специалист', date: '', time: '', status: 'new' as BookingStatus });
  const [bookingError, setBookingError] = useState('');

  const refresh = async () => {
    setBookings(await fetchBookings());
    setManagers(getManagers());
    setServices(getServices());
    setCertificates(getCertificates());
    setGallery(getGallery());
    setPromotions(getPromotions());
    setSite(getSiteInfo());
    setTeam(getTeam());
  };

  useEffect(() => { if (auth) { void refresh(); } }, [auth]);

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const remaining = getLoginBlockRemainingMs();
    if (remaining > 0) {
      const min = Math.ceil(remaining / 60000);
      setError(`Слишком много попыток. Попробуйте снова через ${min} мин.`);
      return;
    }
    const next = await login(loginValue, password);
    if (next) { setAuth(next); setError(''); setPassword(''); }
    else {
      const left = getLoginBlockRemainingMs();
      if (left > 0) setError('Слишком много попыток. Вход временно заблокирован на 5 минут.');
      else setError('Неверный логин или пароль.');
    }
  };

  if (!auth) {
    return (
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 760 }}>
          <p className="eyebrow">Вход</p>
          <h1 className="page-hero__title" style={{ marginTop: 22 }}>Панель управления</h1>
          <p className="page-hero__lead">Вход для администратора и менеджеров.</p>
          <form onSubmit={onLogin} className="admin-card" style={{ marginTop: 36, maxWidth: 460 }}>
            <label className="admin-field"><span>Логин</span><input value={loginValue} onChange={(e) => setLoginValue(e.target.value)} autoComplete="username" /></label>
            <label className="admin-field"><span>Пароль</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
            {error && <p className="booking-error" role="alert">{error}</p>}
            <button className="button button--solid" type="submit" style={{ marginTop: 18 }}>Войти</button>
          </form>
        </div>
      </section>
    );
  }

  const isAdminRole = auth.role === 'admin';

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="admin-head">
          <button className="button button--ghost" onClick={() => { logout(); setAuth(null); }}>Выйти</button>
          <div>
            <p className="eyebrow">{isAdminRole ? 'Администратор' : 'Менеджер'}</p>
            <h1 className="page-hero__title" style={{ marginTop: 18, fontSize: 'clamp(2.2rem,5vw,4rem)' }}>Панель управления</h1>
            <p className="booking-hint" style={{ marginTop: 14 }}>Вы вошли как {auth.name} ({auth.login}).</p>
          </div>
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab${tab === 'bookings' ? ' is-active' : ''}`} onClick={() => setTab('bookings')}>Заявки</button>
          {isAdminRole && <>
            <button className={`admin-tab${tab === 'managers' ? ' is-active' : ''}`} onClick={() => setTab('managers')}>Менеджеры</button>
            <button className={`admin-tab${tab === 'services' ? ' is-active' : ''}`} onClick={() => setTab('services')}>Услуги</button>
            <button className={`admin-tab${tab === 'certificates' ? ' is-active' : ''}`} onClick={() => setTab('certificates')}>Сертификаты</button>
            <button className={`admin-tab${tab === 'gallery' ? ' is-active' : ''}`} onClick={() => setTab('gallery')}>Галерея</button>
            <button className={`admin-tab${tab === 'promotions' ? ' is-active' : ''}`} onClick={() => setTab('promotions')}>Акции</button>
            <button className={`admin-tab${tab === 'team' ? ' is-active' : ''}`} onClick={() => setTab('team')}>Команда</button>
            <button className={`admin-tab${tab === 'site' ? ' is-active' : ''}`} onClick={() => setTab('site')}>Информация</button>
          </>}
        </div>

        {tab === 'bookings' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Заявки</h2><span className="admin-badge">{bookings.length}</span></div>
            <form className="admin-staff-form" style={{ marginBottom: 24 }} onSubmit={async (e) => {
              e.preventDefault();
              setBookingError('');
              if (!newBooking.name.trim() || !newBooking.phone.trim() || !newBooking.date || !newBooking.time) {
                setBookingError('Заполните имя, телефон, дату и время.');
                return;
              }
              if (isSlotTaken(newBooking.date, newBooking.time, newBooking.specialist)) {
                setBookingError('Это время уже занято для выбранного специалиста.');
                return;
              }
              try {
                await createBookingRemote({ ...newBooking, name: newBooking.name.trim(), phone: newBooking.phone.trim(), service: newBooking.service.trim(), direction: newBooking.direction.trim() });
                setNewBooking({ name: '', phone: '', direction: '', service: '', specialist: 'Любой специалист', date: '', time: '', status: 'new' });
                await refresh();
              } catch (err) {
                setBookingError(err instanceof Error ? err.message : 'Не удалось сохранить запись.');
              }
            }}>
              <p className="booking-hint" style={{ marginBottom: 14 }}>Добавить запись вручную (администратор/менеджер).</p>
              <div className="admin-form-grid">
                <label className="admin-field"><span>Имя клиента</span><input value={newBooking.name} onChange={(e) => setNewBooking({ ...newBooking, name: e.target.value })} placeholder="Имя" /></label>
                <label className="admin-field"><span>Телефон</span><input value={newBooking.phone} onChange={(e) => setNewBooking({ ...newBooking, phone: e.target.value })} placeholder="+7 ..." /></label>
                <label className="admin-field"><span>Направление</span><input value={newBooking.direction} onChange={(e) => setNewBooking({ ...newBooking, direction: e.target.value })} placeholder="Например: Массаж" /></label>
                <label className="admin-field"><span>Услуга</span><input value={newBooking.service} onChange={(e) => setNewBooking({ ...newBooking, service: e.target.value })} placeholder="Например: Классический массаж" /></label>
                <label className="admin-field"><span>Мастер / специалист</span>
                  <select value={newBooking.specialist} onChange={(e) => setNewBooking({ ...newBooking, specialist: e.target.value })}>
                    <option value="Любой специалист">Любой специалист</option>
                    {getTeam().map((m) => m.name).filter((n) => n && n !== 'Имя уточняется').map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                </label>
                <label className="admin-field"><span>Статус</span>
                  <select value={newBooking.status} onChange={(e) => setNewBooking({ ...newBooking, status: e.target.value as BookingStatus })}>
                    {Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
                <label className="admin-field"><span>Дата</span><input type="date" value={newBooking.date} onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })} /></label>
                <label className="admin-field"><span>Время</span><input type="time" value={newBooking.time} onChange={(e) => setNewBooking({ ...newBooking, time: e.target.value })} /></label>
              </div>
              {bookingError && <p className="booking-error" role="alert" style={{ marginTop: 10 }}>{bookingError}</p>}
              <button className="button button--solid" type="submit" style={{ marginTop: 14 }}>Добавить запись</button>
            </form>
            {bookings.length === 0 ? <p className="booking-hint">Заявок пока нет.</p> : (
              <div className="admin-list">
                {bookings.map((b) => (
                  <article key={b.id} className="admin-item">
                    <div className="admin-item__main">
                      <strong>{b.name}</strong> <span className="admin-muted">· {b.phone}</span>
                      <p className="admin-muted" style={{ marginTop: 6 }}>{b.service || b.direction} · {b.date} {b.time}</p>
                      <p className="admin-muted">Специалист: {b.specialist}</p>
                    </div>
                    <div className="admin-item__actions">
                      <select value={b.status} onChange={async (e) => { await updateBookingStatusRemote(b.id, e.target.value as BookingStatus); await refresh(); }}>
                        {Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                      </select>
                      <button className="text-link" onClick={async () => { await deleteBookingRemote(b.id); await refresh(); }}>Удалить</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {isAdminRole && tab === 'managers' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Менеджеры</h2><span className="admin-badge">{managers.length}</span></div>
            <p className="booking-hint" style={{ marginBottom: 18 }}>Только администратор может создавать и удалять менеджеров. Менеджер видит заявки и может их принимать/удалять. Укажите имя, логин и пароль для входа.</p>
            <form className="admin-staff-form" onSubmit={(e) => {
              e.preventDefault();
              if (!managerForm.name.trim() || !managerForm.login.trim() || !managerForm.password.trim()) return;
              saveManager({ ...managerForm, id: editingManagerId ?? undefined });
              setManagerForm(emptyManager); setEditingManagerId(null); refresh();
            }}>
              <div className="admin-form-grid">
                <label className="admin-field"><span>Имя менеджера</span><input value={managerForm.name} onChange={(e) => setManagerForm({ ...managerForm, name: e.target.value })} placeholder="Например: Анна" /></label>
                <label className="admin-field"><span>Логин (для входа)</span><input value={managerForm.login} onChange={(e) => setManagerForm({ ...managerForm, login: e.target.value })} placeholder="manager1" /></label>
                <label className="admin-field"><span>Пароль</span><input value={managerForm.password} onChange={(e) => setManagerForm({ ...managerForm, password: e.target.value })} placeholder="Придумайте пароль" /></label>
              </div>
              <label className="admin-check"><input type="checkbox" checked={managerForm.active} onChange={(e) => setManagerForm({ ...managerForm, active: e.target.checked })} /> Активен</label>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="button button--solid" type="submit">{editingManagerId ? 'Сохранить' : 'Добавить менеджера'}</button>
                {editingManagerId && <button type="button" className="button button--ghost" onClick={() => { setEditingManagerId(null); setManagerForm(emptyManager); }}>Отмена</button>}
              </div>
            </form>
            <div className="admin-list" style={{ marginTop: 20 }}>
              {managers.map((m) => (
                <article key={m.id} className="admin-item">
                  <div className="admin-item__main">
                    <strong>{m.name}</strong> <span className="admin-muted">· менеджер · {m.login}</span>
                    <p className="admin-muted" style={{ marginTop: 6 }}>{m.active ? 'Активен' : 'Неактивен'}</p>
                  </div>
                  <div className="admin-item__actions">
                    <button className="text-link" onClick={() => { setEditingManagerId(m.id); setManagerForm({ name: m.name, login: m.login, password: m.password, active: m.active }); }}>Изменить</button>
                    <button className="text-link" onClick={() => { deleteManager(m.id); refresh(); }}>Удалить</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {isAdminRole && tab === 'services' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Услуги</h2><span className="admin-badge">{services.length}</span></div>
            <p className="booking-hint" style={{ marginBottom: 16 }}>Здесь можно менять название, подзаголовок и описание услуг. Для новой услуги заполните форму ниже (slug — короткий адрес латиницей, например <b>new-service</b>).</p>
            <div className="admin-list">
              {services.map((s, i) => (
                <article key={s.slug} className="admin-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div className="admin-form-grid">
                    <label className="admin-field"><span>Название услуги</span><input value={s.title} onChange={(e) => { const next = [...services]; next[i] = { ...s, title: e.target.value, shortTitle: e.target.value }; setServices(next); }} placeholder="Например: Массаж" /></label>
                    <label className="admin-field"><span>Подзаголовок (маленький текст сверху)</span><input value={s.eyebrow} onChange={(e) => { const next = [...services]; next[i] = { ...s, eyebrow: e.target.value }; setServices(next); }} placeholder="Например: Уход за телом" /></label>
                  </div>
                  <label className="admin-field"><span>Короткое описание</span><input value={s.lead} onChange={(e) => { const next = [...services]; next[i] = { ...s, lead: e.target.value }; setServices(next); }} placeholder="1–2 предложения об услуге" /></label>
                  <div className="admin-item__actions" style={{ justifyContent: 'flex-start' }}>
                    <button className="button button--ghost" onClick={() => { saveServices(services); refresh(); }}>Сохранить всё</button>
                    <button className="text-link" onClick={() => { const next = services.filter((x) => x.slug !== s.slug); saveServices(next); refresh(); }}>Удалить услугу</button>
                  </div>
                </article>
              ))}
            </div>
            <AddServiceForm onAdd={(item) => { saveServices([...getServices(), item]); refresh(); }} />
          </div>
        )}

        {isAdminRole && tab === 'certificates' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Сертификаты</h2><span className="admin-badge">{certificates.length}</span></div>
            <p className="booking-hint" style={{ marginBottom: 16 }}>Заполните название, номинал/цену и описание. Кнопка «Добавить сертификат» создаст новый шаблон — отредактируйте его.</p>
            <div className="admin-list">
              {certificates.map((c, i) => (
                <article key={i} className="admin-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div className="admin-form-grid">
                    <label className="admin-field"><span>Название сертификата</span><input value={c.title} onChange={(e) => { const next = [...certificates]; next[i] = { ...c, title: e.target.value }; setCertificates(next); }} placeholder="Например: Сертификат на SPA-программу" /></label>
                    <label className="admin-field"><span>Цена / номинал</span><input value={c.price} onChange={(e) => { const next = [...certificates]; next[i] = { ...c, price: e.target.value }; setCertificates(next); }} placeholder="Например: 5 000 ₽" /></label>
                  </div>
                  <label className="admin-field"><span>Описание</span><input value={c.description} onChange={(e) => { const next = [...certificates]; next[i] = { ...c, description: e.target.value }; setCertificates(next); }} placeholder="Короткое описание сертификата" /></label>
                  <div className="admin-item__actions" style={{ justifyContent: 'flex-start' }}>
                    <button className="button button--ghost" onClick={() => { saveCertificates(certificates); refresh(); }}>Сохранить</button>
                    <button className="text-link" onClick={() => { const next = certificates.filter((_, idx) => idx !== i); saveCertificates(next); refresh(); }}>Удалить</button>
                  </div>
                </article>
              ))}
            </div>
            <button className="button button--solid" style={{ marginTop: 16 }} onClick={() => { saveCertificates([...certificates, { title: 'Название сертификата', price: '0 ₽', description: 'Короткое описание (на что сертификат)' }]); refresh(); }}>+ Добавить сертификат</button>
          </div>
        )}

        {isAdminRole && tab === 'gallery' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Галерея / фото</h2><span className="admin-badge">{gallery.length}</span></div>
            <p className="booking-hint" style={{ marginBottom: 16 }}>Вставляйте прямую ссылку на изображение (URL). Лучше формат JPG/WEBP, горизонтальное или вертикальное фото. После добавления фото появится на странице «Галерея».</p>
            <div className="admin-staff-form">
              <div className="admin-form-grid">
                <label className="admin-field"><span>URL фото (ссылка на изображение)</span><input value={newGallery.src} onChange={(e) => setNewGallery({ ...newGallery, src: e.target.value })} placeholder="https://site.com/photo.jpg" /></label>
                <label className="admin-field"><span>Категория</span><input value={newGallery.category} onChange={(e) => setNewGallery({ ...newGallery, category: e.target.value })} placeholder="Интерьер / Атмосфера / Результат" /></label>
              </div>
              <label className="admin-field"><span>Подпись (что на фото)</span><input value={newGallery.alt} onChange={(e) => setNewGallery({ ...newGallery, alt: e.target.value })} placeholder="Например: Зона отдыха в SPA" /></label>
              <button className="button button--solid" onClick={() => { if (!newGallery.src.trim()) return; saveGallery([{ ...newGallery, alt: newGallery.alt || newGallery.category || 'Фото DIAMOND', category: newGallery.category || 'Фото' }, ...gallery]); setNewGallery({ src: '', alt: '', category: '' }); refresh(); }}>Добавить фото</button>
            </div>
            <div className="admin-list" style={{ marginTop: 18 }}>
              {gallery.map((g, i) => (
                <article key={`${g.src}-${i}`} className="admin-item">
                  <div className="admin-item__main"><strong>{g.category || 'Фото'}</strong><p className="admin-muted" style={{ marginTop: 6, wordBreak: 'break-all' }}>{g.src}</p></div>
                  <div className="admin-item__actions"><button className="text-link" onClick={() => { const next = [...gallery]; next.splice(i, 1); saveGallery(next); refresh(); }}>Удалить</button></div>
                </article>
              ))}
            </div>
          </div>
        )}

        {isAdminRole && tab === 'promotions' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Акции</h2><span className="admin-badge">{promotions.length}</span></div>
            <p className="booking-hint" style={{ marginBottom: 16 }}>Добавляйте и редактируйте акции. Укажите название, пометку/срок и короткий текст условия.</p>
            <div className="admin-list">
              {promotions.map((p, i) => (
                <article key={i} className="admin-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div className="admin-form-grid">
                    <label className="admin-field"><span>Название акции</span><input value={p.title} onChange={(e) => { const next = [...promotions]; next[i] = { ...p, title: e.target.value }; setPromotions(next); }} placeholder="Например: Скидка в день рождения" /></label>
                    <label className="admin-field"><span>Метка / период</span><input value={p.label} onChange={(e) => { const next = [...promotions]; next[i] = { ...p, label: e.target.value }; setPromotions(next); }} placeholder="Например: до 31 мая / постоянно" /></label>
                  </div>
                  <label className="admin-field"><span>Текст акции</span><input value={p.text} onChange={(e) => { const next = [...promotions]; next[i] = { ...p, text: e.target.value }; setPromotions(next); }} placeholder="Коротко опишите условие акции" /></label>
                  <div className="admin-item__actions" style={{ justifyContent: 'flex-start' }}>
                    <button className="button button--ghost" onClick={() => { savePromotions(promotions); refresh(); }}>Сохранить</button>
                    <button className="text-link" onClick={() => { const next = promotions.filter((_, idx) => idx !== i); savePromotions(next); refresh(); }}>Удалить</button>
                  </div>
                </article>
              ))}
            </div>
            <div className="admin-staff-form" style={{ marginTop: 18 }}>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400, marginBottom: 12 }}>Новая акция</h3>
              <div className="admin-form-grid">
                <label className="admin-field"><span>Название акции</span><input value={newPromo.title} onChange={(e) => setNewPromo({ ...newPromo, title: e.target.value })} placeholder="Название" /></label>
                <label className="admin-field"><span>Метка / период</span><input value={newPromo.label} onChange={(e) => setNewPromo({ ...newPromo, label: e.target.value })} placeholder="Срок или пометка" /></label>
              </div>
              <label className="admin-field"><span>Текст акции</span><input value={newPromo.text} onChange={(e) => setNewPromo({ ...newPromo, text: e.target.value })} placeholder="Условие акции" /></label>
              <button className="button button--solid" onClick={() => { if (!newPromo.title.trim()) return; savePromotions([...promotions, newPromo]); setNewPromo({ title: '', text: '', label: '' }); refresh(); }}>Добавить акцию</button>
            </div>
          </div>
        )}


        {isAdminRole && tab === 'team' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Команда / специалисты</h2><span className="admin-badge">{team.length}</span></div>
            <p className="booking-hint" style={{ marginBottom: 16 }}>Добавьте реальных специалистов (имя, роль, фото URL, описание). Эти данные отображаются на странице «О центре».</p>
            <div className="admin-staff-form">
              <div className="admin-form-grid">
                <label className="admin-field"><span>Имя</span><input value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} placeholder="Имя специалиста" /></label>
                <label className="admin-field"><span>Роль</span><input value={newMember.role} onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} placeholder="Массажист / косметолог / администратор" /></label>
              </div>
              <label className="admin-field"><span>Фото (URL)</span><input value={newMember.photo} onChange={(e) => setNewMember({ ...newMember, photo: e.target.value })} placeholder="https://..." /></label>
              <label className="admin-field"><span>Описание</span><input value={newMember.description} onChange={(e) => setNewMember({ ...newMember, description: e.target.value })} placeholder="Коротко о специалисте" /></label>
              <button className="button button--solid" type="button" onClick={() => {
                if (!newMember.name.trim()) return;
                saveTeam([...team, { id: Date.now() + '-' + Math.random().toString(36).slice(2,8), ...newMember }]);
                setNewMember({ name: '', role: '', photo: '', description: '' });
                refresh();
              }}>Добавить специалиста</button>
            </div>
            <div className="admin-list" style={{ marginTop: 18 }}>
              {team.map((m, i) => (
                <article key={m.id || i} className="admin-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div className="admin-form-grid">
                    <label className="admin-field"><span>Имя</span><input value={m.name} onChange={(e) => { const next=[...team]; next[i]={...m, name:e.target.value}; setTeam(next); }} /></label>
                    <label className="admin-field"><span>Роль</span><input value={m.role} onChange={(e) => { const next=[...team]; next[i]={...m, role:e.target.value}; setTeam(next); }} /></label>
                  </div>
                  <label className="admin-field"><span>Фото (URL)</span><input value={m.photo} onChange={(e) => { const next=[...team]; next[i]={...m, photo:e.target.value}; setTeam(next); }} /></label>
                  <label className="admin-field"><span>Описание</span><input value={m.description} onChange={(e) => { const next=[...team]; next[i]={...m, description:e.target.value}; setTeam(next); }} /></label>
                  <div className="admin-item__actions" style={{ justifyContent: 'flex-start' }}>
                    <button className="button button--ghost" onClick={() => { saveTeam(team); refresh(); }}>Сохранить</button>
                    <button className="text-link" onClick={() => { const next = team.filter((_, idx) => idx !== i); saveTeam(next); refresh(); }}>Удалить</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
        {isAdminRole && tab === 'site' && (
          <div className="admin-card">
            <div className="admin-card__head"><h2>Информация на сайте</h2></div>
            <p className="booking-hint" style={{ marginBottom: 16 }}>Здесь меняются контакты и часы работы, которые отображаются на сайте.</p>
            <div className="admin-form-grid">
              <label className="admin-field"><span>Телефон (основной)</span><input placeholder="+7 (3812) 29-38-00" value={site.phoneFull} onChange={(e) => setSite({ ...site, phoneFull: e.target.value })} /></label>
              <label className="admin-field"><span>Телефон (дополнительный)</span><input placeholder="+7 (929) 301-38-00" value={site.phoneMobile} onChange={(e) => setSite({ ...site, phoneMobile: e.target.value })} /></label>
              <label className="admin-field"><span>Email</span><input placeholder="example@mail.ru" value={site.email} onChange={(e) => setSite({ ...site, email: e.target.value })} /></label>
              <label className="admin-field"><span>Адрес (город, улица, дом)</span><input placeholder="г. Омск, ул. ..." value={site.address} onChange={(e) => setSite({ ...site, address: e.target.value })} /></label>
              <label className="admin-field"><span>Часы работы (термальный комплекс)</span><input placeholder="09:00 – 21:30" value={site.hoursThermal} onChange={(e) => setSite({ ...site, hoursThermal: e.target.value })} /></label>
              <label className="admin-field"><span>Часы записи к специалистам</span><input placeholder="10:00 – 20:00" value={site.hoursSpecialists} onChange={(e) => setSite({ ...site, hoursSpecialists: e.target.value })} /></label>
            </div>
            <button className="button button--solid" style={{ marginTop: 12 }} onClick={() => { saveSiteInfo(site); refresh(); }}>Сохранить информацию</button>
          </div>
        )}
      </div>
    </section>
  );
}

function AddServiceForm({ onAdd }: { onAdd: (item: ServiceData) => void }) {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [lead, setLead] = useState('');
  return (
    <div className="admin-staff-form" style={{ marginTop: 22 }}>
      <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400, marginBottom: 12 }}>Новая услуга</h3>
      <p className="booking-hint" style={{ marginBottom: 14 }}>Заполните поля и нажмите «Добавить услугу». Slug — это короткий адрес страницы латиницей (например: <b>thai-massage</b>).</p>
      <div className="admin-form-grid">
        <label className="admin-field"><span>Название услуги</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например: Тайский массаж" /></label>
        <label className="admin-field"><span>Slug (адрес латиницей)</span><input value={slug} onChange={(e) => setSlug(e.target.value.replace(/[^a-z0-9-]/g, ''))} placeholder="thai-massage" /></label>
      </div>
      <label className="admin-field"><span>Короткое описание</span><input value={lead} onChange={(e) => setLead(e.target.value)} placeholder="1–2 предложения об услуге" /></label>
      <button className="button button--solid" onClick={() => {
        if (!title.trim() || !slug.trim()) return;
        onAdd({
          slug, path: `/services/${slug}`, title, shortTitle: title, eyebrow: 'Услуга', lead, body: ['Описание можно уточнить.'],
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
          imageAlt: title, variant: 'editorial', blocks: [{ title: 'Описание', text: lead || 'Описание услуги.' }],
          prices: [], related: ['thermal', 'massage', 'programs'], cta: 'Записаться',
        });
        setTitle(''); setSlug(''); setLead('');
      }}>Добавить услугу</button>
    </div>
  );
}
