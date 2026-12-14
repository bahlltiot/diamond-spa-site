import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { IMAGES } from '../data/images';
import { Figure } from '../components/ui/Figure';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { ContactCta } from '../components/sections/HomeSections';
import { TeamSection } from '../components/sections/TeamSection';
import { getTeam } from '../lib/contentStore';

export function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  const teamCount = getTeam().length;
  useReveal(root, `about-${teamCount}`);
  useSeo({
    title: 'О центре',
    description: 'SPA-центр DIAMOND в Омске — пространство комплексного ухода для всей семьи. Термальный отдых, SPA-программы, массаж и сервис высокого уровня.',
    path: '/about',
    image: IMAGES.about,
  });

  return (
    <div ref={root}>
      <section className="page-hero page-hero--wide">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <p className="eyebrow">О центре</p>
            <h1 className="page-hero__title">Всё о Вас.<br />И для Вас.</h1>
            <p className="page-hero__lead">
              Да, это не опечатка. Всё, о чём мы говорим и что мы делаем — это о Вас и для Вас.
              DIAMOND создан как место, где можно выдохнуть, восстановиться и почувствовать заботу.
            </p>
            <div className="page-hero__actions">
              <Button booking={{}}>Записаться на визит</Button>
              <Button to="/services/thermal" variant="ghost">Смотреть услуги</Button>
            </div>
          </div>
          <div className="page-hero__media">
            <Figure src={IMAGES.about} alt="Интерьер SPA-центра DIAMOND" ratio="wide" eager />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container service-layout">
          <aside className="service-aside">
            <Figure src={IMAGES.atmosphereTall} alt="Атмосфера спокойствия в DIAMOND" ratio="portrait" />
          </aside>
          <div className="service-content">
            <SectionHeading eyebrow="Философия" title={<>Для кого создан <em>DIAMOND</em></>} compact />
            <div className="service-content__text" data-reveal>
              <p>Если Вы заботитесь о физическом и душевном здоровье и стремитесь к гармонии внешней и внутренней красоты — это место для Вас.</p>
              <p>Если Вы ищете способ быстро снять напряжение, избавиться от стресса и восстановить психоэмоциональное состояние — это место для Вас.</p>
              <p>Если Вы цените своё время и желаете получить несколько услуг под одной крышей — это место для Вас.</p>
              <p>Если для Вас важны высокий уровень сервиса и профессионализм сотрудников в сочетании с демократичными ценами — это место для Вас.</p>
            </div>
            <div className="service-blocks">
              <div className="service-block" data-reveal>
                <h3 className="service-block__title">Комплексный подход</h3>
                <p className="service-block__text">Термальный отдых, SPA-ритуалы, массаж, уход за лицом и телом, парикмахерская студия и ногтевой сервис — в одном пространстве.</p>
              </div>
              <div className="service-block" data-reveal>
                <h3 className="service-block__title">Сервис и доверие</h3>
                <p className="service-block__text">Мы ценим доверие гостей и создаём атмосферу, в которой легко расслабиться, чувствовать себя спокойно и быть уверенным в результате.</p>
              </div>
              <div className="service-block" data-reveal>
                <h3 className="service-block__title">В центре Омска</h3>
                <p className="service-block__text">DIAMOND находится по адресу ул. 10 лет Октября, 33 — удобно добраться и приятно остаться дольше, чем планировали.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamSection />
      <ContactCta />
    </div>
  );
}
