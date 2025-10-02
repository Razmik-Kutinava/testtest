// Конфигурация для Telegram-бота
// Скопируйте этот файл в .env или используйте переменные окружения

export const config = {
  BOT_TOKEN: '7600490276:AAFrRzkz452QSfwwYys0i6SsYKuGZJHrtx4',
  // ВАЖНО: Замените на новый URL от ngrok, запущенного на порту 5173
  // Команда: ngrok http 5173
  NGROK_HTTPS_URL: 'https://scutiform-pushed-malorie.ngrok-free.dev'
};

// Для использования в index.js:
// import { config } from './config.js';
// const BOT_TOKEN = config.BOT_TOKEN;
// const WEBAPP_URL = config.NGROK_HTTPS_URL;
