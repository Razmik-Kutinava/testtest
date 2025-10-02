import 'dotenv/config';
import { Telegraf } from 'telegraf';
import { config } from './config.js';

const BOT_TOKEN = process.env.BOT_TOKEN || config.BOT_TOKEN;
const WEBAPP_URL = process.env.NGROK_HTTPS_URL || config.NGROK_HTTPS_URL; // https://....ngrok-free.app (или прод-домен Vercel)

if (!BOT_TOKEN) {
  console.error('BOT_TOKEN отсутствует в env');
  process.exit(1);
}
if (!WEBAPP_URL || !WEBAPP_URL.startsWith('https://')) {
  console.error('NGROK_HTTPS_URL отсутствует или не https');
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

async function setMenuButton() {
  try {
    await bot.telegram.setChatMenuButton({
      menu_button: {
        type: 'web_app',
        text: 'Открыть Mini-App',
        web_app: { url: WEBAPP_URL }
      }
    });
    console.log('ChatMenuButton установлен');
  } catch (e) {
    console.warn('Не удалось установить ChatMenuButton:', e.message);
  }
}

bot.start(async (ctx) => {
  const text = [
    '👋 Привет! Это демо-бот с Mini-App.',
    'Нажми кнопку ниже, чтобы открыть приложение.'
  ].join('\n');

  await ctx.reply(text, {
    reply_markup: {
      keyboard: [
        [{ text: '🚀 Запусти приложение', web_app: { url: WEBAPP_URL } }]
      ],
      is_persistent: true,
      resize_keyboard: true
    }
  });
});

bot.on('message', async () => {
  // При желании: логировать любые входящие сообщения
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

(async () => {
  await setMenuButton();
  await bot.launch(); // long polling
  console.log('Bot started (long polling). Mini-App URL:', WEBAPP_URL);
})();
