const UNSPLASH = 'https://images.unsplash.com/';
const SOURCE = 'https://spa-diamond.ru/';

/** Licensed Unsplash imagery, delivered with optimized width and compression. */
export function photo(id: string, width = 1400, quality = 80): string {
  return `${UNSPLASH}${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

/** Original photographs belonging to SPA-center DIAMOND. */
export function original(path: string): string {
  return `${SOURCE}${path}`;
}

export const IMAGES = {
  hero: photo('photo-1540555700478-4be289fbecef', 2000, 82),
  heroMobile: photo('photo-1540555700478-4be289fbecef', 900, 76),
  about: photo('photo-1540202404-a2f29016b523', 1200, 80),
  atmosphereWide: photo('photo-1600607687939-ce8a6c25118c', 2000, 82),
  atmosphereTall: photo('photo-1560448204-e02f11c3d0e2', 1000, 80),
  massage: photo('photo-1544161515-4ab6ce6db874', 1400, 80),
  face: photo('photo-1596462502278-27bfdc403348', 1200, 80),
  thermal: photo('photo-1519823551278-64ac92734fb1', 1600, 82),
  hammam: photo('photo-1547887538-e3a2f32cb1cc', 1200, 80),
  relaxation: photo('photo-1506126613408-eca07ce68773', 1400, 80),
  certificate: photo('photo-1512290923902-8a9f81dc236c', 1200, 82),
  hands: photo('photo-1596178065887-1198b6148b2b', 1200, 80),
  salon: photo('photo-1522335789203-aabd1fc54bc9', 1200, 80),
  hair: photo('photo-1560066984-138dadb4c035', 1200, 80),
  nails: photo('photo-1522337360788-8b13dee7a37e', 1200, 80),
  faceCare: photo('photo-1515377905703-c4788e51af15', 1200, 80),
  candles: photo('photo-1596755389378-c31d21fd1273', 1200, 80),
  water: photo('photo-1571902943202-507ec2618e8f', 1400, 80),
  cedar: photo('photo-1591343395082-e120087004b4', 1200, 80),
  makeup: photo('photo-1487412947147-5cebf100ffc2', 1200, 80),
  treatment: photo('photo-1571019613454-1cb2f99b2d8b', 1200, 80),
  logo: original('template/images/logo.png'),
  map: original('images/content/ydnkv7dbngw.jpg'),
} as const;

export const THUMB = {
  thermal: original('assets/cache_image/images/m1.jpg'),
  programs: original('template/images/m22.jpg'),
  henParty: original('template/images/dev.jpg'),
  certificates: original('template/images/serti.jpg'),
  body: original('template/images/m3.jpg'),
  face: original('template/images/m4.png'),
  cedar: original('template/images/boch1.jpg'),
  depilation: original('template/images/dep.jpg'),
  hair: original('template/images/m5.jpg'),
  manicure: original('template/images/m6.jpg'),
  pedicure: original('template/images/m7.jpg'),
  programWomen: original('assets/cache_image/images/services/barxatnaya-kozha_450%20x232%20_be0.jpg'),
  programMen: original('assets/cache_image/images/services/krepkij-oreshek_450%20x232%20_be0.jpg'),
  programCouple: original('assets/cache_image/images/services/prostranstvo-lyubvi_450%20x232%20_be0.jpg'),
  galleryInterior: original('assets/cache_image/images/services/int_450%20x232%20_be0.jpg'),
  galleryKids: original('assets/cache_image/images/services/aktivnoe-foto-dlya-detej_450%20x232%20_be0.jpg'),
  galleryWomen: original('assets/cache_image/images/services/ibun-esrsse-(1)_450%20x232%20_be0.jpg'),
  galleryMen: original('assets/cache_image/images/services/aktivnoe-foto-dlya-muzhchin_450%20x232%20_be0.jpg'),
  galleryNails: original('assets/cache_image/images/services/nog_450%20x232%20_be0.jpg'),
  massageClassic: original('assets/cache_image/images/services/klassicheskij-massazh-2_450%20x232%20_be0.jpg'),
  massageBamboo: original('assets/cache_image/images/services/massazh-bambukovyimi-palochkami_450%20x232%20_be0.jpg'),
  wraps: original('assets/cache_image/images/services/obertyivanie_450%20x232%20_be0.jpg'),
  hydro: original('assets/cache_image/images/services/rasslablyayushhaya-vanna_450%20x232%20_be0.jpg'),
  facial: original('assets/cache_image/images/services/ekspress-krasota-small_450%20x232%20_be0.jpg'),
  estetist: original('assets/cache_image/images/services/uslugi-massazhistov_450%20x232%20_be0.jpg'),
  reviewDiana: original('assets/cache_image/images/reviews/zooofm4ma-y_182%20x182%20_44b.jpg'),
  reviewValeria: original('assets/cache_image/images/reviews/c8layh52trc_182%20x182%20_44b.jpg'),
  reviewNatalya: original('assets/cache_image/images/reviews/ahysy9wl-hq_182%20x182%20_44b.jpg'),
  reviewTatiana: original('assets/cache_image/images/reviews/wr5zzdpygzu_182%20x182%20_44b.jpg'),
} as const;
