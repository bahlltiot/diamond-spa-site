# Booking API (Supabase Postgres / SQLite)

Backend для заявок DIAMOND. Хранит записи в базе данных.

- Если задан `DATABASE_URL` — используется Postgres (подходит для **Supabase**).
- Если `DATABASE_URL` не задан — локально используется SQLite (`server/data/diamond.db`).

## Переменные окружения

- `DATABASE_URL` — строка подключения Postgres из Supabase (Project Settings -> Database -> Connection string)
- `PORT` (по умолчанию `8787`)
- `ADMIN_LOGIN` (по умолчанию `admin`)
- `ADMIN_PASSWORD_HASH` (SHA-256 пароля, по умолчанию хэш для `admin123`)
- `CORS_ORIGIN` — домен фронта, например `https://diamond-spa-site.onrender.com`
- `PGSSLMODE=disable` — только если локальный Postgres без SSL

## Запуск локально

```bash
cd server
npm install
npm start
```

## Supabase

1. Создать проект в Supabase.
2. Открыть **Project Settings -> Database -> Connection string** и скопировать URI.
3. Задать `DATABASE_URL` в Render/сервере с этой строкой (пароль подставить свой).
4. Запустить API — таблица `bookings` создастся автоматически.

## API

- `GET /api/health`
- `POST /api/login` `{ login, password }` -> `{ token }`
- `POST /api/bookings` (публично) — создать заявку
- `GET /api/bookings` (Bearer token) — список заявок
- `PATCH /api/bookings/:id` (Bearer token) — `{ status }`
- `DELETE /api/bookings/:id` (Bearer token)

## Деплой на Render (API)

1. New -> Web Service, репозиторий `diamond-spa-site`.
2. Root Directory: `server`
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Env vars: `DATABASE_URL`, `ADMIN_LOGIN`, `ADMIN_PASSWORD_HASH`, `CORS_ORIGIN`.

## Подключение фронта

На фронте задать `VITE_API_URL=https://<ваш-api>.onrender.com` и пересобрать/задеплоить сайт.
Без `VITE_API_URL` сайт продолжит сохранять заявки локально (fallback).