# Telegram Bot (Telegraf) → Mini-App web_app

- `/start` → текст + клавиатура с `web_app` на `NGROK_HTTPS_URL`.
- Также настроен Chat Menu Button (универсальная кнопка).
- Long polling — вебхуки не требуются.

## Env

Скопируй `env.txt` → `.env` и заполни:

```env
BOT_TOKEN=...
NGROK_HTTPS_URL=https://....ngrok-free.app
```

## Локальный запуск

```bash
npm i
npm run dev
```

### Привязка к мини-приложению

Подними SolidJS mini-app на http://localhost:5173.

Запусти ngrok http 5173 и вставь полученный https URL в NGROK_HTTPS_URL.

Запусти бота и открой /start в Telegram.
