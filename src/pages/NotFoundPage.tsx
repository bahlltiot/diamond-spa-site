import { useSeo } from '../hooks/useSeo';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  useSeo({
    title: 'Страница не найдена',
    description: 'Страница не найдена. Вернитесь на главную SPA-центра DIAMOND.',
    path: '/404',
  });

  return (
    <section className="page-hero not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="page-hero__title" style={{ marginTop: 22 }}>Страница не найдена</h1>
        <p className="page-hero__lead">Возможно, ссылка устарела. Вернитесь на главную или выберите нужное направление.</p>
        <div className="page-hero__actions">
          <Button to="/contacts" variant="ghost">Контакты</Button>
          <Button to="/">На главную</Button>
        </div>
      </div>
    </section>
  );
}
