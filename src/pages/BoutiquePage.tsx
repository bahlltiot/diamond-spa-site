import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { IMAGES } from '../data/images';
import { Figure } from '../components/ui/Figure';
import { SectionHeading } from '../components/ui/SectionHeading';

const ASSORTMENT = [
  'Ароматические свечи в гипсовых кашпо, подсвечниках из дерева и стекла, натуральных ракушках',
  'Армосвечи в подсвечниках из натурального оникса',
  'Массажные свечи в кокосовой скорлупе и керамических кувшинчиках',
  'Интерьерные диффузоры с фибровыми палочками',
  'Room-спреи для ароматизации текстиля',
  'Автопарфюмы подвесные',
  'Гипсовые саше для гардеробных шкафов',
  'Аромалампы и ароматические плитки',
  'Гипсовые подставки для свечей, украшений и благовоний',
];

const PARTNERS = [
  'Студия красоты SAFARI (ул. 70 лет Октября, 18)',
  'Студия маникюра BUGA Nails Studio (ул. Циалковского, 2)',
  'Студия маникюра BUGA Nails Studio (ул. Перелета, 28)',
  'Студия маникюра BUGA Nails Studio (ул. 70 лет Октября, 15)',
  'Студия красоты Beauty Me Shop (пр-кт К. Маркса, 41/1, БЦ «Новый Дом»)',
  'Пространство женского развития «Оранжерея» (ул. Орджоникидзе, 4)',
];

export function BoutiquePage() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root, 'boutique');
  useSeo({
    title: 'Бутик',
    description: 'DIAMOND Estetica — ароматическая продукция и изделия из гипса собственного производства. Омск, ул. Масленникова, 28.',
    path: '/boutique',
    image: IMAGES.candles,
  });

  return (
    <div ref={root}>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <p className="eyebrow">Бутик</p>
            <h1 className="page-hero__title">DIAMOND<br />Estetica</h1>
            <p className="page-hero__lead">
              Ароматическая продукция и изделия из гипса, созданные специалистами нашей творческой мастерской.
              Для дома, подарков и особенных ритуалов.
            </p>
          </div>
          <div className="page-hero__media">
            <Figure src={IMAGES.candles} alt="Ароматические свечи и интерьерная продукция DIAMOND Estetica" ratio="portrait" eager />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container service-layout">
          <aside className="service-aside">
            <Figure src={IMAGES.atmosphereTall} alt="Тёплая атмосфера интерьера" ratio="portrait" />
          </aside>
          <div className="service-content">
            <SectionHeading eyebrow="Ассортимент" title={<>Ароматы и <em>формы</em></>} compact />
            <div className="service-content__text" data-reveal>
              <p>В нашей коллекции более 200 ароматических отдушек производства США, Франции, Турции и Швеции. Мы подберём аромат «по душе» даже для самого искушённого клиента.</p>
            </div>
            <ul className="boutique-list" data-reveal>
              {ASSORTMENT.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <div style={{ marginTop: 48 }}>
              <SectionHeading eyebrow="Где купить" title={<>Мастерская и <em>партнёры</em></>} compact />
              <div className="service-blocks" data-reveal>
                <div className="service-block" style={{ gridTemplateColumns: '1fr' }}>
                  <p className="service-block__text">
                    <strong style={{ color: 'var(--chocolate)', fontWeight: 500 }}>Мастерская:</strong> г. Омск, ул. Масленникова, 28 (Модный дом «Роба»), 3 этаж. Также часть продукции представлена в SPA-центре DIAMOND.
                  </p>
                </div>
                {PARTNERS.map((partner) => (
                  <div key={partner} className="service-block" style={{ gridTemplateColumns: '1fr' }}>
                    <p className="service-block__text">{partner}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
