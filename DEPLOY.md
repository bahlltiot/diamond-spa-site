# Деплой (хостинг)

Проект: Vite + React SPA.

## 1) Перед загрузкой

В папке проекта выполните:

```powershell
npm.cmd install
npm.cmd run build
```

Готовая папка для хостинга: `dist/`

## 2) Что загрузить на хостинг

Загрузите **содержимое папки `dist/`** в корень сайта (public_html / www / htdocs — зависит от хостинга).

В `dist/` уже должны быть:
- `index.html`
- `assets/`
- `2gis-map.html`
- `_redirects` (для Netlify/совместимых)
- `.htaccess` (для Apache)

## 3) Важно для SPA-маршрутов

Так как сайт использует React Router, при обновлении страницы на маршрутах (`/about`, `/admin`, `/services/...`) хостинг должен отдавать `index.html`.

Уже подготовлено:
- `public/.htaccess` — для Apache (обычный shared hosting)
- `public/_redirects` — для Netlify
- `vercel.json` — для Vercel

Если используете Nginx, добавьте правило:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 4) Vercel

- Import проекта
- Build Command: `npm run build`
- Output Directory: `dist`

## 5) Netlify

- Build command: `npm run build`
- Publish directory: `dist`

## 6) Проверка после публикации

Проверьте:
- главная страница
- переходы по меню/услугам
- открытие `/about`, `/contacts`, `/admin` напрямую
- форма записи
- карта 2ГИС
- мобильная версия

## Примечание

Заявки, менеджеры и изменения контента через админ-панель сейчас сохраняются в `localStorage` браузера (на устройстве пользователя/админа). Для общей работы с разных устройств нужен backend/база данных.
