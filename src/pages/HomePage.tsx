import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { IMAGES } from '../data/images';
import { Hero } from '../components/sections/Hero';
import {
  AboutPreview,
  Advantages,
  Atmosphere,
  CertificatesPreview,
  ContactCta,
  Directions,
  ProgramsPreview,
  ReviewsPreview,
  ThermalShowcase,
} from '../components/sections/HomeSections';

export function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root, 'home');
  useSeo({
    title: 'DIAMOND — SPA-центр в Омске',
    description:
      'SPA-центр DIAMOND в Омске: термальный комплекс, SPA-программы, массаж, уход за лицом и телом, подарочные сертификаты. Запись по телефону 29-38-00.',
    path: '/',
    image: IMAGES.hero,
  });

  return (
    <div ref={root}>
      <Hero />
      <AboutPreview />
      <Directions />
      <ThermalShowcase />
      <ProgramsPreview />
      <Atmosphere />
      <Advantages />
      <ReviewsPreview />
      <CertificatesPreview />
      <ContactCta />
    </div>
  );
}
