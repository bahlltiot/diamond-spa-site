import { SERVICES, SERVICE_ORDER } from '../data/services';
import { GALLERY } from '../data/gallery';
import { CERTIFICATES } from '../data/certificates';
import { PROMOTIONS } from '../data/promotions';
import { SITE } from '../data/site';
import type { ServiceData, GalleryItem, CertificateOption } from '../types';
import type { Promotion } from '../data/promotions';

const KEYS = {
  services: 'diamond_content_services',
  gallery: 'diamond_content_gallery',
  certificates: 'diamond_content_certificates',
  promotions: 'diamond_content_promotions',
  site: 'diamond_content_site',
  team: 'diamond_content_team',
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}
function uid() { return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }

export type SiteInfo = {
  name: string;
  legalName: string;
  url: string;
  description: string;
  phoneDisplay: string;
  phoneFull: string;
  phoneMobile: string;
  phoneHref: string;
  whatsapp: string;
  telegram: string;
  vk: string;
  flamp: string;
  email: string;
  address: string;
  hoursThermal: string;
  hoursSpecialists: string;
  boutiqueAddress: string;
};

export function getSiteInfo(): SiteInfo {
  return read<SiteInfo>(KEYS.site, { ...SITE });
}
export function saveSiteInfo(value: SiteInfo) { write(KEYS.site, value); }

export function getServices(): ServiceData[] {
  return read<ServiceData[]>(KEYS.services, SERVICE_ORDER.map((s) => SERVICES[s]));
}
export function saveServices(items: ServiceData[]) { write(KEYS.services, items); }
export function upsertService(item: ServiceData) {
  const all = getServices();
  const idx = all.findIndex((s) => s.slug === item.slug);
  if (idx >= 0) all[idx] = item; else all.push(item);
  saveServices(all);
}
export function deleteService(slug: string) { saveServices(getServices().filter((s) => s.slug !== slug)); }

export function getGallery(): GalleryItem[] { return read<GalleryItem[]>(KEYS.gallery, [...GALLERY]); }
export function saveGallery(items: GalleryItem[]) { write(KEYS.gallery, items); }
export function addGalleryItem(item: Omit<GalleryItem, 'src'> & { src: string }) { saveGallery([{ ...item }, ...getGallery()]); }
export function deleteGalleryItem(index: number) { const all = getGallery(); all.splice(index, 1); saveGallery(all); }

export function getCertificates(): CertificateOption[] { return read<CertificateOption[]>(KEYS.certificates, [...CERTIFICATES]); }
export function saveCertificates(items: CertificateOption[]) { write(KEYS.certificates, items); }

export function getPromotions(): Promotion[] { return read<Promotion[]>(KEYS.promotions, [...PROMOTIONS]); }
export function savePromotions(items: Promotion[]) { write(KEYS.promotions, items); }



export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  description: string;
}

const DEFAULT_TEAM: TeamMember[] = [
  { id: 't1', name: 'Имя уточняется', role: 'Специалист по SPA-программам', photo: '', description: 'Информация о специалисте будет добавлена.' },
  { id: 't2', name: 'Имя уточняется', role: 'Мастер массажа', photo: '', description: 'Информация о специалисте будет добавлена.' },
  { id: 't3', name: 'Имя уточняется', role: 'Косметолог', photo: '', description: 'Информация о специалисте будет добавлена.' },
  { id: 't4', name: 'Имя уточняется', role: 'Администратор', photo: '', description: 'Информация о специалисте будет добавлена.' },
];

export function getTeam(): TeamMember[] { return read<TeamMember[]>(KEYS.team, DEFAULT_TEAM); }
export function saveTeam(items: TeamMember[]) { write(KEYS.team, items); }
export function newId() { return uid(); }