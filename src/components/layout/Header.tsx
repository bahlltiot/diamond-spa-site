import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { animate, stagger } from 'animejs';
import { useBooking } from '../booking/BookingContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SITE } from '../../data/site';
import { getServices } from '../../lib/contentStore';

const MOBILE_NAV = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О центре' },
  { to: '/services/thermal', label: 'Термальный комплекс' },
  { to: '/services/programs', label: 'SPA-программы' },
  { to: '/services/massage', label: 'Массаж' },
  { to: '/services/body-care', label: 'Уход за телом' },
  { to: '/services/face-care', label: 'Уход за лицом' },
  { to: '/services/certificates', label: 'Подарочные сертификаты' },
  { to: '/gallery', label: 'Галерея' },
  { to: '/contacts', label: 'Контакты' },
];

function DiamondMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5 20 8.6 12 21.5 4 8.6 12 2.5Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M4 8.6h16M12 2.5l-2.6 6.1L12 21.5l2.6-12.9L12 2.5Z" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const { open: openBooking } = useBooking();
  const reduced = useReducedMotion();
  const servicesRef = useRef<HTMLDivElement>(null);
  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome;
  const serviceLinks = getServices().map((s) => ({ to: s.path, label: s.shortTitle || s.title }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!open || reduced) return;
    const items = document.querySelectorAll('.mobile-nav a');
    animate(items, {
      opacity: [0, 1],
      translateY: [18, 0],
      delay: stagger(55, { start: 80 }),
      duration: 700,
      ease: 'outExpo',
    });
  }, [open, reduced]);

  const isServices = location.pathname.startsWith('/services');

  return (
    <>
      <header className={`site-header${solid ? ' is-solid' : ''}${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="DIAMOND — на главную">
            <DiamondMark />
            <span className="brand-wordmark">
              <span className="brand-name">DIAMOND</span>
              <span className="brand-sub">SPA-центр · Омск</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Основная навигация">
            <div
              className={`nav-dropdown${servicesOpen ? ' is-open' : ''}`}
              ref={servicesRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-link--trigger${isServices ? ' is-active' : ''}`}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                aria-controls="nav-services-menu"
                onClick={() => setServicesOpen((value) => !value)}
              >
                Услуги
                <ChevronDown size={14} className={`nav-caret${servicesOpen ? ' is-open' : ''}`} aria-hidden="true" />
              </button>
              <div id="nav-services-menu" className={`nav-dropdown__menu${servicesOpen ? ' is-open' : ''}`}>
                <div className="nav-dropdown__inner">
                  <p className="nav-dropdown__label">Направления</p>
                  <div className="nav-dropdown__list">
                    {serviceLinks.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => `nav-dropdown__link${isActive ? ' is-active' : ''}`}
                        onClick={() => setServicesOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <NavLink to="/services/certificates" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Сертификаты
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              О центре
            </NavLink>
            <NavLink to="/gallery" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Галерея
            </NavLink>
            <NavLink to="/contacts" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Контакты
            </NavLink>
          </nav>

          <div className="header-actions">
            <button className="button button--solid header-cta" onClick={() => openBooking()}>
              Записаться
            </button>
            <a className="header-phone" href={SITE.phoneHref}>{SITE.phoneFull}</a>
            <button
              className={`menu-toggle${open ? ' is-open' : ''}`}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' is-open' : ''}`} id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu__inner">
          <nav className="mobile-nav" aria-label="Мобильная навигация">
            {MOBILE_NAV.map((item, index) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
                <span>0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-menu__contact">
            <a className="mobile-menu__phone" href={SITE.phoneHref}>{SITE.phoneFull}</a>
            <p>{SITE.address}</p>
            <p>Термальный комплекс: {SITE.hoursThermal}</p>
            <p>Запись к специалистам: {SITE.hoursSpecialists}</p>
            <button className="button button--solid" onClick={() => { setOpen(false); openBooking(); }}>
              Записаться на визит
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
