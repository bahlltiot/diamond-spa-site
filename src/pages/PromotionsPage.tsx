import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { getPromotions } from '../lib/contentStore';
import { IMAGES } from '../data/images';
import { Figure } from '../components/ui/Figure';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export function PromotionsPage() {
  const root = useRef<HTMLDivElement>(null);
  const promotions = getPromotions();
  useReveal(root, 'promotions');
  useSeo({
    title: 'Акции',
    description: 'Акции SPA-центра DIAMOND в Омске: скидка именинникам, выгодное знакомство, курс процедур и депозитная программа.',
    path: '/promotions',
    image: IMAGES.treatment,
  });

  return (
    <div ref={root}>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <p className="eyebrow">Акции</p>
            <h1 className="page-hero__title">Приятные<br />поводы вернуться</h1>
            <p className="page-hero__lead">
              Специальные предложения DIAMOND — для первого знакомства, праздников и регулярной заботы о себе.
            </p>
            <div className="page-hero__actions">
              <Button booking={{}}>Уточнить условия</Button>
            </div>
          </div>
          <div className="page-hero__media">
            <Figure src={IMAGES.treatment} alt="SPA-уход в DIAMOND" ratio="portrait" eager />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Спецпредложения" title={<>Больше пользы <em>в каждом визите</em></>} compact />
          <div className="promo-grid">
            {promotions.map((promo) => (
              <article key={promo.title} className="promo-card" data-reveal>
                <h3 className="promo-card__title">{promo.title}</h3>
                <p className="promo-card__label">{promo.label}</p>
                <p className="promo-card__text">{promo.text}</p>
                {promo.terms && <p className="promo-card__terms">{promo.terms}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
