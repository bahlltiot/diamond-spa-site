import type { CertificateOption } from '../types';

/** Values and denominations are reproduced from the original DIAMOND website. */
export const CERTIFICATES: CertificateOption[] = [
  {
    title: 'На SPA-программу',
    description: 'Оформите сертификат на любую SPA-программу или комплекс процедур — подарите несколько часов полностью своего времени.',
    price: 'от 3 900 ₽',
    featured: true,
  },
  {
    title: 'Денежным номиналом',
    description: 'Универсальный подарок: его можно потратить на процедуры и на косметику для домашнего ухода.',
    price: 'от 1 000 ₽',
    nominations: ['1 000', '1 500', '2 000', '3 000', '5 000 ₽'],
  },
  {
    title: 'VIP-сертификат',
    description: 'Для тех, кто дарит не просто процедуру, а целый день, открывающий новые грани красоты и спокойствия.',
    price: 'от 10 000 ₽',
    nominations: ['10 000', '15 000', '20 000', '25 000 ₽'],
  },
];

export const CERTIFICATE_NOTE =
  'Дизайн и номинал сертификата уточняются администратором при оформлении заявки.';
