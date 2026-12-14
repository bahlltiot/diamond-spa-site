import { useEffect } from 'react';
import { SITE } from '../data/site';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&h=630&q=80';

export interface SeoInput {
  title: string;
  description: string;
  path: string;
  image?: string;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function useSeo({ title, description, path, image }: SeoInput): void {
  useEffect(() => {
    const fullTitle = `${title} — SPA-центр DIAMOND`;
    document.title = fullTitle;

    setMeta('name', 'description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', 'ru_RU');
    setMeta('property', 'og:site_name', SITE.legalName);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', `${SITE.url}${path}`);
    setMeta('property', 'og:image', image ?? DEFAULT_IMAGE);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image ?? DEFAULT_IMAGE);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${SITE.url}${path}`;

    const id = 'diamond-local-business';
    document.getElementById(id)?.remove();
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'HealthAndBeautyBusiness',
      name: SITE.legalName,
      url: SITE.url,
      telephone: SITE.phoneFull,
      email: SITE.email,
      priceRange: '₽₽–₽₽₽',
      image: image ?? DEFAULT_IMAGE,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'ул. 10 лет Октября, 33',
        addressLocality: 'Омск',
        addressRegion: 'Омская область',
        addressCountry: 'RU',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '21:30',
        },
      ],
      sameAs: [SITE.vk, SITE.telegram, SITE.flamp],
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [title, description, path, image]);
}
