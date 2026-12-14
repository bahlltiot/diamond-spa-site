# Booking API (SQLite)

Простой backend для заявок DIAMOND.

## Запуск локально

```bash
node server/index.mjs
```

Переменные окружения:
- `PORT` (по умолчанию `8787`)
- `ADMIN_LOGIN` (по умолчанию `admin`)
- `ADMIN_PASSWORD_HASH` (SHA-256 пароля, по умолчанию хэш для `admin123`)
- `CORS_ORIGIN` (домен фронта, например `https://diamond-spa-site.onrender.com`; `*` для теста)
- `DATA_DIR` (папка для SQLite, по умолчанию `server/data`)

## API

- `GET /api/health`
- `POST /api/login` `{ login, password }` -> `{ token }`
- `POST /api/bookings` (публично) — создать заявку
- `GET /api/bookings` (Bearer token) — список заявок
- `PATCH /api/bookings/:id` (Bearer token) — `{ status }`
- `DELETE /api/bookings/:id` (Bearer token)

## Деплой на Render

1. Создать **Web Service** из этого же репозитория.
2. Build command: `npm install` (или пусто)
3. Start command: `node server/index.mjs`
4. Добавить env vars: `ADMIN_LOGIN`, `ADMIN_PASSWORD_HASH`, `CORS_ORIGIN`.
5. На фронте задать `VITE_API_URL=https://<ваш-api>.onrender.com` и пересобрать.

SQLite файл хранится в `DATA_DIR`. На бесплатном Render диск ephemeral (может сбрасываться при redeploy/restart) — для постоянного хранения нужен Render Disk или Postgres.