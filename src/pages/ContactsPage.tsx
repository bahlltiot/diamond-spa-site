import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { SITE } from '../data/site';
import { getSiteInfo } from '../lib/contentStore';
import { IMAGES } from '../data/images';
import { Figure } from '../components/ui/Figure';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export function ContactsPage() {
  const root = useRef<HTMLDivElement>(null);
  const site = { ...SITE, ...getSiteInfo() };
  useReveal(root, 'contacts');
  useSeo({
    title: 'Контакты',
    description: 'SPA-центр DIAMOND в Омске: ул. 10 лет Октября, 33. Телефон 29-38-00, запись к специалистам с 10:00 до 20:00.',
    path: '/contacts',
    image: IMAGES.map,
  });

  return (
    <div ref={root}>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <p className="eyebrow">Контакты</p>
            <h1 className="page-hero__title">Мы рядом,<br />в центре Омска</h1>
            <p className="page-hero__lead">
              Позвоните, напишите или оставьте заявку — администратор подскажет детали и подтвердит удобное время.
            </p>
            <div className="page-hero__actions">
              <Button booking={{}}>Оставить заявку</Button>
              <Button href={site.whatsapp} variant="ghost">Написать в WhatsApp</Button>
            </div>
          </div>
          <div className="page-hero__media">
            <Figure src={IMAGES.relaxation} alt="Атмосфера спокойствия в SPA-центре DIAMOND" ratio="portrait" eager />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page-grid">
          <div className="contact-panel">
            <SectionHeading eyebrow="Связь" title={<>Будем на <em>связи</em></>} compact />
            <div className="contact-panel__block" data-reveal>
              <span>Телефон</span>
              <a href={site.phoneHref}>{site.phoneFull}</a>
              <p style={{ marginTop: 8 }}><a href="tel:+79293013800">{site.phoneMobile}</a> (для звонков с других городов)</p>
            </div>
            <div className="contact-panel__block" data-reveal>
              <span>Адрес</span>
              <strong>{site.address}</strong>
              <p style={{ marginTop: 10 }}>
                <a className="text-link" href={(site as any).map2gis || 'https://2gis.ru/omsk/firm/282004257989541'} target="_blank" rel="noopener noreferrer">Открыть в 2ГИС</a>
              </p>
            </div>
            <div className="contact-panel__block" data-reveal>
              <span>Время работы</span>
              <p>Отдых в термальном SPA-комплексе: {site.hoursThermal}</p>
              <p style={{ marginTop: 6 }}>Запись к специалистам: {site.hoursSpecialists}</p>
            </div>
            <div className="contact-panel__block" data-reveal>
              <span>Почта</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="contact-socials" data-reveal>
              <Button href={site.vk} variant="ghost">ВКонтакте</Button>
              <Button href={site.telegram} variant="ghost">Telegram</Button>
              <Button href={site.flamp} variant="ghost">Flamp</Button>
            </div>
          </div>

          <div className="contact-map" data-reveal>
            <div className="map-embed">
              <iframe
                title="DIAMOND SPA на карте 2ГИС"
                src="https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A54.984623%2C%22lon%22%3A73.388348%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22omsk%22%7D%2C%22org%22%3A%22282004257989541%22%7D"
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Button href={(site as any).map2gis || 'https://2gis.ru/omsk/firm/282004257989541'} variant="ghost">Открыть в 2ГИС</Button>
              <span className="booking-note" style={{ margin: 0 }}>{site.address}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
