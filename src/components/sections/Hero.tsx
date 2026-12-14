import { lazy, Suspense } from 'react';
import { IMAGES } from '../../data/images';
import { Button } from '../ui/Button';

const HeroScene = lazy(() => import('../three/HeroScene').then((m) => ({ default: m.HeroScene })));

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__media" aria-hidden="true">
        <img src={IMAGES.hero} alt="" fetchPriority="high" decoding="async" />
        <div className="hero__overlay" />
        <div className="hero__ambient hero__ambient--a" />
        <div className="hero__ambient hero__ambient--b" />
      </div>

      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__kicker">
            <span className="hero__kicker-line" aria-hidden="true" />
            SPA-центр DIAMOND · Омск
          </p>
          <h1 className="hero__title">
            <span className="hero__title-line">
              <span className="hero__title-word">Совершенство.</span>
            </span>
            <span className="hero__title-line">
              <span className="hero__title-word hero__title-word--soft">В каждом прикосновении.</span>
            </span>
          </h1>
          <p className="hero__lead">
            Премиальное пространство гармоничного совершенствования — термальный комплекс,
            SPA-программы и забота специалистов в самом центре Омска.
          </p>
          <div className="hero__actions">
            <Button booking={{ direction: 'thermal' }} className="hero__btn-primary">Записаться на визит</Button>
            <Button to="/services/thermal" variant="light">Исследовать услуги</Button>
          </div>
        </div>

        <div className="hero__meta">
          <div className="hero__meta-item">
            <span className="hero__meta-label">Адрес</span>
            <strong>10 лет Октября, 33</strong>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Термальный комплекс</span>
            <strong>09:00 – 21:30</strong>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span>Прокрутите вниз</span>
      </div>
    </section>
  );
}
