import { Outlet, useLocation } from 'react-router-dom';
import { BookingProvider } from '../booking/BookingContext';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { usePhotoTilt } from '../../hooks/usePhotoTilt';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

export function Layout() {
  useSmoothScroll();
  usePhotoTilt();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <BookingProvider>
      <a className="skip-link" href="#content">Перейти к содержанию</a>
      <Header />
      <main id="content" key={location.pathname} className={isHome ? 'page page--home' : 'page'}>
        <Outlet />
      </main>
      <ScrollToTop />
      <Footer />
    </BookingProvider>
  );
}
