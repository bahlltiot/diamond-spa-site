/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BOOKING_ENDPOINT?: string;
  readonly VITE_BOOKING_EMAIL?: string;
  readonly VITE_TELEGRAM_ADMIN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
