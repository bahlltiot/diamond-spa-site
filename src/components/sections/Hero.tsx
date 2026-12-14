import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { IMAGES } from '../../data/images';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';

const HeroScene = lazy(() => import('../three/HeroScene').then((m) => ({ default: m.HeroScene })));

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = root.current;
    if (!element || reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero-kicker]', { y: 16, autoAlpha: 0, duration: 0.9 }, 0.15)
        .from('[data-hero-line]', { y: 72, autoAlpha: 0, duration: 1.2, stagger: 0.16 }, 0.25)
        .from('[data-hero-lead]', { y: 20, autoAlpha: 0, duration: 0.9 }, 0.75)
        .from('[data-hero-actions]', { y: 18, autoAlpha: 0, duration: 0.8 }, 0.9)
        .from('[data-hero-meta]', { y: 18, autoAlpha: 0, duration: 0.9 }, 1.0)
        .from('.hero__ambient', { autoAlpha: 0, duration: 1.8, ease: 'power2.out' }, 0.1);
    }, element);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="hero" ref={root}>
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
          <p className="hero__kicker" data-hero-kicker>
            <span className="hero__kicker-line" aria-hidden="true" />
            SPA-центр DIAMOND · Омск
          </p>
          <h1 className="hero__title">
            <span className="hero__title-line" data-hero-line>
              <span className="hero__title-word">Совершенство.</span>
            </span>
            <span className="hero__title-line" data-hero-line>
              <span className="hero__title-word hero__title-word--soft">В каждом прикосновении.</span>
            </span>
          </h1>
          <p className="hero__lead" data-hero-lead>
            Премиальное пространство гармоничного совершенствования — термальный комплекс,
            SPA-программы и забота специалистов в самом центре Омска.
          </p>
          <div className="hero__actions" data-hero-actions>
            <Button booking={{ direction: 'thermal' }} className="hero__btn-primary">Записаться на визит</Button>
            <Button to="/services/thermal" variant="light">Исследовать услуги</Button>
          </div>
        </div>

        <div className="hero__meta" data-hero-meta>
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
