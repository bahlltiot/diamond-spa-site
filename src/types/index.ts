export type ServiceVariant = 'immersive' | 'editorial' | 'split' | 'ritual' | 'pricing';

export interface PriceRow {
  name: string;
  detail?: string;
  duration?: string;
  price: string;
  note?: string;
}

export interface ServiceBlock {
  title: string;
  text: string;
}

export interface ServiceData {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  lead: string;
  body: string[];
  image: string;
  imageAlt: string;
  secondImage?: string;
  secondImageAlt?: string;
  variant: ServiceVariant;
  blocks: ServiceBlock[];
  prices?: PriceRow[];
  priceCaption?: string;
  ritual?: ServiceBlock[];
  note?: string;
  placeholder?: string;
  related: string[];
  cta: string;
}

export interface Review {
  author: string;
  text: string;
  avatar: string;
  date?: string;
}

export interface CertificateOption {
  title: string;
  description: string;
  price: string;
  nominations?: string[];
  featured?: boolean;
}

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}
