import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { getServices } from '../lib/contentStore';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { Figure } from '../components/ui/Figure';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { useBooking } from '../components/booking/BookingContext';
import { NotFoundPage } from './NotFoundPage';

export function ServicePage() {
  const { slug = '' } = useParams();
  const all = getServices();
  const service = all.find((s) => s.slug === slug) ?? SERVICES[slug];
  const root = useRef<HTMLDivElement>(null);
  const { open } = useBooking();
  useReveal(root, slug);

  useSeo({
    title: service?.title ?? 'Страница не найдена',
    description: service?.lead ?? 'Страница не найдена.',
    path: service?.path ?? '/404',
    image: service?.image,
  });

  if (!service) return <NotFoundPage />;

  const related = service.related.map((id) => all.find((s) => s.slug === id) ?? SERVICES[id]).filter(Boolean);
  const darkHero = service.variant === 'immersive';

  return (
    <div ref={root}>
      <section className={`page-hero${darkHero ? ' page-hero--dark' : ''}${service.variant === 'editorial' ? ' page-hero--wide' : ''}`}>
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <Link className="page-hero__back" to="/">
              <ArrowLeft size={14} aria-hidden="true" /> На главную
            </Link>
            <p className="eyebrow">{service.eyebrow}</p>
            <h1 className="page-hero__title">{service.title}</h1>
            <p className="page-hero__lead">{service.lead}</p>
            <div className="page-hero__actions">
              <Button booking={{ direction: service.slug, service: service.shortTitle }}>{service.cta}</Button>
              <Button to="/contacts" variant={darkHero ? 'light' : 'ghost'}>Контакты</Button>
            </div>
          </div>
          <div className="page-hero__media">
            <Figure
              src={service.image}
              alt={service.imageAlt}
              ratio={service.variant === 'editorial' ? 'wide' : 'portrait'}
              eager
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={`service-layout${service.variant === 'split' ? ' service-layout--reverse' : ''}`}>
            <aside className="service-aside">
              <Figure
                src={service.secondImage ?? service.image}
                alt={service.secondImageAlt ?? service.imageAlt}
                ratio={service.variant === 'editorial' ? 'wide' : 'portrait'}
              />
              {service.note && <p className="service-note" data-reveal>{service.note}</p>}
            </aside>

            <div className="service-content">
              <SectionHeading
                eyebrow="О направлении"
                title={<>Подробности <em>и атмосфера</em></>}
                compact
              />

              <div className="service-content__text" data-reveal>
                {service.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="service-blocks">
                {service.blocks.map((block) => (
                  <button
                    key={block.title}
                    type="button"
                    className="service-block service-block--selectable"
                    data-reveal
                    onClick={() => open({ direction: service.slug, service: block.title })}
                  >
                    <h3 className="service-block__title">{block.title}</h3>
                    <p className="service-block__text">{block.text}</p>
                    <span className="service-block__pick">Выбрать</span>
                  </button>
                ))}
              </div>

              {service.prices && service.prices.length > 0 && (
                <div className="price-table-wrap" data-reveal>
                  <p className="price-table-title">{service.priceCaption ?? 'Стоимость'}</p>
                  <p className="booking-hint" style={{ marginBottom: 14 }}>Нажмите на услугу, чтобы выбрать её для записи.</p>
                  <table className="price-table price-table--selectable">
                    <tbody>
                      {service.prices.map((row) => (
                        <tr
                          key={`${row.name}-${row.duration ?? ''}-${row.price}`}
                          className="price-row"
                          onClick={() => open({ direction: service.slug, service: row.name })}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open({ direction: service.slug, service: row.name }); } }}
                          tabIndex={0}
                          role="button"
                        >
                          <td>
                            <span className="price-table__name">{row.name}</span>
                            {row.detail && <span className="price-table__detail">{row.detail}</span>}
                            {row.duration && <span className="price-table__duration">{row.duration}</span>}
                          </td>
                          <td>
                            <span className="price-row__value">{row.price}</span>
                            <span className="price-row__pick">Выбрать</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {service.placeholder && (
                <p className="service-note" data-reveal>{service.placeholder}</p>
              )}

              <div style={{ marginTop: 40 }} data-reveal>
                <Button booking={{ direction: service.slug, service: service.shortTitle }}>{service.cta}</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.slug === 'thermal' && <ThermalRules />}
      {service.slug === 'certificates' && <CertificatesDetails />}
      {service.slug === 'programs' && <ProgramsDirectory />}

      {related.length > 0 && (
        <section className="section section--cream section--line-top">
          <div className="container">
            <SectionHeading
              eyebrow="Также в DIAMOND"
              title={<>Вам может <em>понравиться</em></>}
              compact
            />
            <div className="related-grid">
              {related.map((item) => (
                <Link key={item.slug} to={item.path} className="related-card" data-reveal>
                  <div className="related-card__media">
                    <img src={item.image} alt={item.imageAlt} loading="eager" decoding="async" />
                  </div>
                  <div className="related-card__body">
                    <div>
                      <h3 className="related-card__name">{item.shortTitle}</h3>
                      <p className="related-card__meta">{item.eyebrow}</p>
                    </div>
                    <span className="direction-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function ThermalRules() {
  const rules = [
    'Посещение только по предварительной записи и оплате согласно прейскуранту.',
    'Соблюдайте режим тишины — громкие разговоры и музыка мешают отдыху гостей.',
    'Мобильные устройства переводите в беззвучный режим.',
    'Переодевайтесь в купальные костюмы; используйте корзины для белья и одноразовых материалов.',
    'Перед посещением джакузи примите душ, особенно после саун.',
    'В финской сауне не поливайте камни водой и не касайтесь каменки.',
    'В джакузи, саунах и хаммаме не используйте кремы, скрабы и масла.',
    'При ухудшении самочувствия обратитесь к администратору.',
  ];

  return (
    <section className="section section--line-top">
      <div className="container service-layout">
        <div>
          <SectionHeading
            eyebrow="Правила посещения"
            title={<>Комфорт, который <em>создаём вместе</em></>}
            lead="Термальный комплекс — территория отдыха, где одновременно могут находиться несколько гостей. Эти простые правила помогают сохранить тишину и безопасность."
          />
        </div>
        <div className="service-blocks" data-reveal>
          {rules.map((rule) => (
            <div key={rule} className="service-block" style={{ gridTemplateColumns: '1fr' }}>
              <p className="service-block__text">{rule}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificatesDetails() {
  const cards = [
    { title: 'На SPA-программу', price: 'от 3 900 ₽', text: 'Любая SPA-программа или комплекс процедур на Ваш выбор.' },
    { title: 'Денежным номиналом', price: 'от 1 000 ₽', text: 'Номиналы 1 000, 1 500, 2 000, 3 000 или 5 000 ₽. Можно использовать на процедуры и косметику.' },
    { title: 'VIP-сертификат', price: 'от 10 000 ₽', text: 'Номиналы 10 000, 15 000, 20 000 или 25 000 ₽ — подарок особого масштаба.' },
  ];

  return (
    <section className="section section--cream section--line-top">
      <div className="container">
        <SectionHeading eyebrow="Форматы" title={<>Выберите <em>форму подарка</em></>} compact />
        <div className="promo-grid">
          {cards.map((card) => (
            <article key={card.title} className="promo-card" data-reveal>
              <p className="promo-card__label">{card.price}</p>
              <h3 className="promo-card__title">{card.title}</h3>
              <p className="promo-card__text">{card.text}</p>
              <p className="promo-card__terms">Оформление и дизайн уточняются администратором при заказе.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramsDirectory() {
  const links = [
    { title: 'Для милых дам', text: '18 программ: от «Шоколадного удовольствия» до восточных ритуалов на мраморном столе и коррекции фигуры.', to: '/services/programs', note: 'Смотрите прайс и состав у администратора' },
    { title: 'Для сильных мужчин', text: '«Подарок для султана», «Крепкий орешек», антистресс «Сила природы» и восточные ритуалы.', to: '/services/programs', note: 'Подбор по задаче и времени' },
    { title: 'Для двоих', text: '7 программ для романтической встречи или отдыха с близким человеком.', to: '/services/programs-couple', note: 'Открыть программы' },
  ];

  return (
    <section className="section section--line-top">
      <div className="container">
        <SectionHeading eyebrow="Направления программ" title={<>Для каждого — <em>свой сценарий</em></>} compact />
        <div className="related-grid">
          {links.map((item) => (
            <Link key={item.title} to={item.to} className="related-card" data-reveal>
              <div className="related-card__body" style={{ paddingTop: 0, borderTop: '1px solid var(--line)', padding: '24px 0' }}>
                <div>
                  <h3 className="related-card__name">{item.title}</h3>
                  <p className="related-card__meta" style={{ marginTop: 14, maxWidth: 340 }}>{item.text}</p>
                  <p className="booking-hint" style={{ marginTop: 16 }}>{item.note}</p>
                </div>
                <span className="direction-card__arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
