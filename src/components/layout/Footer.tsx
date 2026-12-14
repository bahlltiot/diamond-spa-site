import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../../data/site';

function DiamondMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5 20 8.6 12 21.5 4 8.6 12 2.5Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M4 8.6h16M12 2.5l-2.6 6.1L12 21.5l2.6-12.9L12 2.5Z" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="DIAMOND — на главную">
              <DiamondMark />
              <span className="brand-wordmark">
                <span className="brand-name">DIAMOND</span>
                <span className="brand-sub">SPA-центр · Омск</span>
              </span>
            </Link>
            <p>
              Премиальный городской SPA-центр гармоничного совершенствования для всей семьи.
              Пространство, где время и тело возвращаются в состояние покоя.
            </p>
            <div className="footer-socials">
              <a href={SITE.vk} target="_blank" rel="noopener noreferrer" aria-label="ВКонтакте">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.16 17.58c-5.5 0-8.64-3.78-8.77-10.08h2.76c.09 4.62 2.13 6.58 3.74 6.98V7.5h2.6v3.98c1.59-.17 3.26-1.98 3.83-3.98h2.6a7.62 7.62 0 0 1-3.56 5.06 7.9 7.9 0 0 1 4.16 5.02h-2.86a4.84 4.84 0 0 0-4.17-3.56v3.56h-.33Z"/></svg>
              </a>
              <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.8 4.6 18.9 19c-.22 1.02-.83 1.27-1.68.79l-4.64-3.42-2.24 2.16c-.25.25-.46.46-.94.46l.34-4.76 8.66-7.82c.38-.33-.08-.52-.58-.19L6.1 12.97 1.48 11.5c-1-.32-1.02-1-.21-1.48L20.5 3.1c.84-.32 1.57.2 1.3 1.5Z"/></svg>
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.82L2 22l5.33-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.16.83.84-3.08-.2-.32a8.22 8.22 0 1 1 7 3.89Zm4.5-6.16c-.25-.13-1.46-.72-1.69-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.96-.14.16-.29.18-.54.06-.25-.13-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.01-.38.11-.51.12-.12.25-.3.37-.44.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.41-.56-.42h-.48c-.16 0-.43.06-.66.32-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-nav">
            <div className="footer-col">
              <h3>Услуги</h3>
              <ul>
                <li><Link to="/services/thermal">Термальный комплекс</Link></li>
                <li><Link to="/services/programs">SPA-программы</Link></li>
                <li><Link to="/services/massage">Массаж</Link></li>
                <li><Link to="/services/body-care">Уход за телом</Link></li>
                <li><Link to="/services/face-care">Уход за лицом</Link></li>
                <li><Link to="/services/certificates">Подарочные сертификаты</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Центр</h3>
              <ul>
                <li><Link to="/">Главная</Link></li>
                <li><Link to="/about">О центре</Link></li>
                <li><Link to="/gallery">Галерея</Link></li>
                <li><Link to="/reviews">Отзывы</Link></li>
                <li><Link to="/promotions">Акции</Link></li>
                <li><Link to="/contacts">Контакты</Link></li>
                <li><Link to="/admin">Админ-панель</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Контакты</h3>
              <ul>
                <li><a href={SITE.phoneHref}>{SITE.phoneFull}</a></li>
                <li>{SITE.address}</li>
                <li><a href="tel:+79293013800">{SITE.phoneMobile}</a></li>
                <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li><a href={SITE.map2gis} target="_blank" rel="noopener noreferrer">Открыть в 2ГИС</a></li>
                <li>Термальный комплекс: {SITE.hoursThermal}</li>
                <li>Запись к специалистам: {SITE.hoursSpecialists}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {SITE.legalName}. Все права защищены.</p>
          <p>
            <a href={SITE.flamp} target="_blank" rel="noopener noreferrer">
              Отзывы на Flamp <ArrowUpRight size={13} style={{ verticalAlign: 'middle' }} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
