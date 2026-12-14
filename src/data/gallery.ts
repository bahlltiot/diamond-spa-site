import { THUMB } from './images';
import type { GalleryItem } from '../types';

export const GALLERY: GalleryItem[] = [
  { src: THUMB.galleryInterior, alt: 'Интерьер SPA-центра DIAMOND', category: 'Интерьер' },
  { src: THUMB.galleryWomen, alt: 'Женский образ, созданный стилистами DIAMOND', category: 'Женский образ' },
  { src: THUMB.galleryMen, alt: 'Мужские стрижки в парикмахерской студии', category: 'Мужские стрижки' },
  { src: THUMB.galleryKids, alt: 'Детские стрижки в DIAMOND', category: 'Детские стрижки' },
  { src: THUMB.galleryNails, alt: 'Работы мастеров ногтевого сервиса', category: 'Ногтевой сервис' },
];
