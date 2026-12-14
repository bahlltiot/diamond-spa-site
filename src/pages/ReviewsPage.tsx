import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { REVIEWS } from '../data/reviews';
import { SITE } from '../data/site';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export function ReviewsPage() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root, 'reviews');
  useSeo({
    title: 'Отзывы',
    description: 'Отзывы гостей SPA-центра DIAMOND в Омске. Реальные впечатления о SPA-программах, массаже и сервисе.',
    path: '/reviews',
    image: REVIEWS[0]?.avatar,
  });

  return (
    <div ref={root}>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <p className="eyebrow">Отзывы</p>
            <h1 className="page-hero__title">Нам доверяют<br /><em style={{ fontFamily: 'var(--serif)', fontStyle: 'italic' }}>отдых</em></h1>
            <p className="page-hero__lead">
              Живые впечатления гостей о процедурах, атмосфере и заботе команды DIAMOND.
            </p>
            <div className="page-hero__actions">
              <Button href={SITE.flamp} variant="ghost">Смотреть на Flamp</Button>
            </div>
          </div>
          <div className="page-hero__media" data-reveal>
            <div className="service-note" style={{ marginTop: 0, maxWidth: 420 }}>
              «Чувствовала себя легко и непринуждённо. Всё было на высшем уровне». — Наталья
              <strong style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: 34, fontWeight: 400, marginBottom: 12 }}>5 из 5</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reviews-layout">
          <div className="reviews-aside">
            <SectionHeading eyebrow="Опыт гостей" title={<>Честные слова <em>о DIAMOND</em></>} compact />
            <p className="reviews-aside__note" data-reveal>
              Мы сохранили реальные отзывы с сайта DIAMOND. Больше впечатлений — на Flamp.
            </p>
          </div>
          <div className="reviews-list">
            {REVIEWS.map((review) => (
              <article key={review.author} className="review-card" data-reveal>
                <img className="review-card__avatar" src={review.avatar} alt={review.author} loading="eager" decoding="async" />
                <div>
                  <h3 className="review-card__name">{review.author}</h3>
                  <p className="review-card__text">{review.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
