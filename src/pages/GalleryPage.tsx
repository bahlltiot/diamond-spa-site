import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { getGallery } from '../lib/contentStore';
import { IMAGES } from '../data/images';
import { Figure } from '../components/ui/Figure';
import { SectionHeading } from '../components/ui/SectionHeading';

export function GalleryPage() {
  const root = useRef<HTMLDivElement>(null);
  const gallery = getGallery();
  useReveal(root, `gallery-${gallery.length}`);
  useSeo({
    title: 'Галерея',
    description: 'Интерьер SPA-центра DIAMOND, работы мастеров и атмосфера пространства в Омске.',
    path: '/gallery',
    image: IMAGES.atmosphereWide,
  });

  return (
    <div ref={root}>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <p className="eyebrow">Галерея</p>
            <h1 className="page-hero__title">Атмосфера,<br />которую видно</h1>
            <p className="page-hero__lead">
              Интерьер, детали и работы мастеров DIAMOND. Пространство, в котором хочется остаться подольше.
            </p>
          </div>
          <div className="page-hero__media">
            <Figure src={IMAGES.atmosphereWide} alt="Интерьер SPA-центра DIAMOND" ratio="wide" eager />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Пространство и работы" title={<>Взгляд <em>внутрь</em></>} compact />
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <figure key={`${item.src}-${index}`} className="gallery-card" data-reveal>
                <div className="figure__frame" data-image-reveal>
                  <img src={item.src} alt={item.alt || item.category || 'Фото DIAMOND'} loading="eager" decoding="async" />
                </div>
                <figcaption className="gallery-card__meta">
                  <span className="gallery-card__name">{item.category || 'Фото'}</span>
                  <span className="gallery-card__tag">DIAMOND</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
