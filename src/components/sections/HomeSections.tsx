import { ArrowUpRight, Clock3, MapPin, Phone, Sparkles, Waves, Heart, Gem, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE, ADVANTAGES } from '../../data/site';
import { getCertificates } from '../../lib/contentStore';
import { IMAGES } from '../../data/images';
import { REVIEWS } from '../../data/reviews';
import { SERVICES } from '../../data/services';
import { SectionHeading } from '../ui/SectionHeading';
import { Figure } from '../ui/Figure';
import { Button } from '../ui/Button';

const DIRECTIONS = [
  SERVICES.thermal,
  SERVICES.programs,
  SERVICES.massage,
  SERVICES['body-care'],
  SERVICES['face-care'],
  SERVICES['cedar-barrel'],
  SERVICES.hair,
  SERVICES.certificates,
];

const FEATURED = [
  { slug: 'programs', eyebrow: 'Для неё', name: 'Новое дыхание', text: 'Аромаванна, скраб и массаж тела с глубоким проработкой спины.', price: '9 850 ₽', duration: '3 часа', image: SERVICES.programs.image },
  { slug: 'programs-couple', eyebrow: 'Для двоих', name: 'Цветущий оазис', text: 'Аква-комплекс, ритуал ухода и расслабляющий массаж двумя специалистами.', price: '18 500 ₽', duration: '3 ч 30 мин', image: SERVICES['programs-couple'].image },
  { slug: 'programs', eyebrow: 'Восточный ритуал', name: 'Бархатная кожа', text: 'Хаммам, пенный массаж и увлажнение кожи на мраморном столе.', price: '4 450 ₽', duration: '1 ч 30 мин', image: SERVICES.programs.secondImage ?? SERVICES.programs.image },
];

const ICONS = [Gem, BadgeCheck, Sparkles, Heart, Waves, MapPin];

export function AboutPreview() {
  return (
    <section className="section intro" id="about">
      <div className="container intro__grid">
        <div className="intro__media">
          <Figure src={IMAGES.about} alt="Тёплый интерьер зоны отдыха SPA-центра" ratio="portrait" />
          <div className="intro__inset" data-reveal>
            <Figure src={IMAGES.atmosphereTall} alt="Атмосфера спокойствия и уюта в DIAMOND" ratio="portrait" />
          </div>
        </div>

        <div className="intro__content">
          <SectionHeading
            eyebrow="О центре"
            title={<>Место, где время <em>замедляется</em></>}
            lead="Всё, о чём мы говорим и что мы делаем — это о Вас и для Вас. DIAMOND создан для тех, кто ценит здоровье, тишину и высокий сервис в самом центре города."
          />
          <div className="intro__text" data-reveal>
            <p>
              Здесь можно быстро снять напряжение, восстановить внутреннее равновесие и получить
              несколько услуг под одной крышей — от термального отдыха до ухода за лицом и волосами.
            </p>
            <p>
              Мы бережно сохранили главное, за что DIAMOND любят гости: комплексное обслуживание,
              профессионализм специалистов, демократичные цены и ощущение спокойного уюта с первой минуты.
            </p>
          </div>
          <div className="intro__signature" data-reveal>
            <span className="intro__signature-line" />
            <p>Приходите и убедитесь сами</p>
          </div>
          <div className="intro__facts" data-reveal>
            <div className="fact">
              <span>Адрес</span>
              <strong>{SITE.address}</strong>
            </div>
            <div className="fact">
              <span>Термальный комплекс</span>
              <strong>{SITE.hoursThermal}</strong>
            </div>
            <div className="fact">
              <span>Запись</span>
              <strong><a href={SITE.phoneHref}>{SITE.phoneFull}</a></strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Directions() {
  return (
    <section className="section section--line-top" id="services">
      <div className="container">
        <div className="directions-head">
          <SectionHeading
            eyebrow="Направления"
            title={<>Выберите свой <em>ритуал</em></>}
          />
          <p className="directions-head__note" data-reveal>
            От термального отдыха и SPA-программ до маникюра, ухода за лицом и подарочных сертификатов —
            каждое направление ведёт к своему состоянию.
          </p>
        </div>

        <div className="directions-grid">
          {DIRECTIONS.map((service, index) => (
            <Link key={service.slug} to={service.path} className="direction-card" data-reveal>
              <div className="direction-card__media">
                <span className="direction-card__index">0{index + 1}</span>
                <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
              </div>
              <div className="direction-card__body">
                <div>
                  <h3 className="direction-card__name">{service.shortTitle}</h3>
                  <p className="direction-card__meta">{service.eyebrow}</p>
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
  );
}

export function ProgramsPreview() {
  return (
    <section className="section section--cream">
      <div className="container programs-layout">
        <div className="programs-sticky">
          <SectionHeading
            eyebrow="SPA-программы"
            index="02"
            title={<>Сценарии, продуманные <em>до детали</em></>}
            lead="Три волшебные буквы SPA таят в себе магию красоты и роскоши. Наши специалисты разработали программы, в которых каждый шаг ведёт к глубокому отдыху."
          />
          <div className="programs-sticky__actions" data-reveal>
            <Button to="/services/programs" variant="ghost">Все программы</Button>
          </div>
        </div>

        <div className="programs-list">
          {FEATURED.map((item) => (
            <Link key={item.name} to={`/services/${item.slug}`} className="program-item" data-reveal>
              <div className="program-item__media">
                <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
              </div>
              <div>
                <span className="program-item__eyebrow">{item.eyebrow}</span>
                <h3 className="program-item__name">{item.name}</h3>
                <p className="program-item__text">{item.text}</p>
              </div>
              <div className="program-item__meta">
                <span className="program-item__price">{item.price}</span>
                <span className="program-item__duration">{item.duration}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ThermalShowcase() {
  return (
    <section className="thermal">
      <div className="thermal__grid">
        <div className="thermal__media" data-image-reveal>
          <img src={IMAGES.thermal} alt="Термальный SPA-комплекс DIAMOND" loading="lazy" decoding="async" />
        </div>
        <div className="thermal__content">
          <SectionHeading
            eyebrow="Термальный комплекс"
            index="03"
            inverse
            title={<>Пространство тепла, <em>воды</em> и тишины</>}
          />
          <p className="thermal__text" data-reveal>
            Хаммам, финская сауна, джакузи, ледяной фонтан и фитобар — всё, чтобы отпустить напряжение
            и вернуть телу лёгкость. Здесь шум города остаётся за дверью.
          </p>
          <ul className="thermal__list" data-reveal>
            <li>Турецкий хаммам</li>
            <li>Финская сауна</li>
            <li>Джакузи с гидромассажем</li>
            <li>Ледяной фонтан</li>
            <li>Мраморный стол Гебек-таши</li>
            <li>Фитобар и зона отдыха</li>
          </ul>
          <div className="thermal__actions" data-reveal>
            <Button to="/services/thermal" variant="solid">Подробнее о комплексе</Button>
            <Button booking={{ direction: 'thermal' }} variant="light">Записаться</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Atmosphere() {
  return (
    <section className="section">
      <div className="container">
        <div className="directions-head">
          <SectionHeading
            eyebrow="Атмосфера"
            index="04"
            title={<>Интерьер, в котором <em>дышится легче</em></>}
          />
          <p className="directions-head__note" data-reveal>
            Мягкий свет, натуральные фактуры и спокойная музыка создают ощущение уединения даже в центре города.
          </p>
        </div>
        <div className="atmosphere__grid">
          <div className="atmosphere__left">
            <Figure src={IMAGES.atmosphereWide} alt="Пространство отдыха SPA-центра DIAMOND" ratio="wide" />
          </div>
          <div className="atmosphere__right">
            <Figure src={IMAGES.relaxation} alt="Момент расслабления и восстановления" ratio="portrait" />
            <p className="atmosphere__quote" data-reveal>
              «Максимальный комфорт — уютный интерьер и <em>эксклюзивное оформление</em>».
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Advantages() {
  return (
    <section className="section section--cream section--line-top section--line-bottom">
      <div className="container">
        <SectionHeading
          eyebrow="Почему DIAMOND"
          index="05"
          title={<>Нас рекомендуют <em>друзьям</em></>}
          lead="Шесть причин, по которым гости возвращаются — и приводят с собой тех, кто им дорог."
        />
        <div className="advantages__grid">
          {ADVANTAGES.map((item, index) => {
            const Icon = ICONS[index] ?? Sparkles;
            return (
              <article key={item.title} className="advantage" data-reveal>
                <div className="advantage__icon"><Icon size={26} strokeWidth={1.2} aria-hidden="true" /></div>
                <h3 className="advantage__title">{item.title}</h3>
                <p className="advantage__text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ReviewsPreview() {
  return (
    <section className="section">
      <div className="container reviews-layout">
        <div className="reviews-aside">
          <SectionHeading
            eyebrow="Отзывы"
            index="06"
            title={<>Слова, которые <em>греют</em></>}
          />
          <p className="reviews-aside__note" data-reveal>
            Мы бережно относимся к доверию. Вот что гости рассказывают о своих визитах в DIAMOND.
          </p>
          <div data-reveal>
            <Button href={SITE.flamp} variant="ghost">Все отзывы на Flamp</Button>
          </div>
        </div>

        <div className="reviews-list">
          {REVIEWS.slice(0, 3).map((review) => (
            <article key={review.author} className="review-card" data-reveal>
              <img className="review-card__avatar" src={review.avatar} alt={review.author} loading="lazy" decoding="async" />
              <div>
                <h3 className="review-card__name">{review.author}</h3>
                <p className="review-card__text">{review.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificatesPreview() {
  const certs = getCertificates();
  return (
    <section className="certificates section">
      <div className="container certificates__grid">
        <div className="certificates__visual">
          <Figure src={IMAGES.certificate} alt="Подарочный сертификат SPA-центра DIAMOND" ratio="portrait" />
          <div className="certificates__price" data-reveal>
            <span>Номинал от</span>
            <strong>1 000 ₽</strong>
          </div>
        </div>
        <div className="certificates__content">
          <SectionHeading
            eyebrow="Подарочные сертификаты"
            index="07"
            inverse
            title={<>Подарок, который <em>чувствуется</em></>}
          />
          <p className="certificates__text" data-reveal>
            Сертификат DIAMOND — это не вещь, а несколько часов тишины, тепла и заботы.
            Оформите его на SPA-программу, комплекс процедур или выберите денежный номинал.
          </p>
          <ul className="certificates__list" data-reveal>
            {(certs.length ? certs : []).slice(0, 3).map((c) => (
              <li key={c.title}>{c.title} — {c.price}</li>
            ))}
          </ul>
          <div data-reveal>
            <Button to="/services/certificates" variant="light">Выбрать сертификат</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="contact-cta__grid">
        <div className="contact-cta__content">
          <SectionHeading
            eyebrow="Контакты"
            index="08"
            title={<>Будем рады <em>видеть Вас</em></>}
            lead="Оставьте заявку — администратор свяжется с Вами, чтобы уточнить детали и подтвердить удобное время."
          />
          <div className="contact-cta__details" data-reveal>
            <div className="contact-detail">
              <span><Phone size={12} style={{ verticalAlign: 'middle', marginRight: 8 }} aria-hidden="true" />Телефон</span>
              <a href={SITE.phoneHref}>{SITE.phoneFull}</a>
            </div>
            <div className="contact-detail">
              <span><MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 8 }} aria-hidden="true" />Адрес</span>
              <strong>{SITE.address}</strong>
              <p style={{ marginTop: 10 }}>
                <a className="text-link text-link--light" href={(SITE as any).map2gis || 'https://2gis.ru/omsk/firm/282004257989541'} target="_blank" rel="noopener noreferrer">Открыть в 2ГИС</a>
              </p>
            </div>
            <div className="contact-detail">
              <span><Clock3 size={12} style={{ verticalAlign: 'middle', marginRight: 8 }} aria-hidden="true" />Время работы</span>
              <strong>Термальный комплекс: {SITE.hoursThermal}<br />Специалисты: {SITE.hoursSpecialists}</strong>
            </div>
          </div>
          <div data-reveal>
            <Button booking={{}}>Оставить заявку</Button>
          </div>
        </div>
        <div className="contact-cta__map" data-reveal>
          <div className="map-embed map-embed--full">
            <iframe
              title="DIAMOND SPA на карте 2ГИС"
              src="https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A54.984623%2C%22lon%22%3A73.388348%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22omsk%22%7D%2C%22org%22%3A%22282004257989541%22%7D"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
