# 🔧 Настройка .env файла

## Создание .env файла

1. **Переименуйте файл `env.txt` в `.env`:**

   ```bash
   mv env.txt .env
   ```

2. **Или создайте новый файл `.env` в папке `telegram-bot/` со следующим содержимым:**

   ```env
   BOT_TOKEN=7600490276:AAFrRzkz452QSfwwYys0i6SsYKuGZJHrtx4
   NGROK_HTTPS_URL=https://scutiform-pushed-malorie.ngrok-free.dev
   ```

## ⚠️ Важно

- Файл должен называться именно `.env` (с точкой в начале)
- Не добавляйте пробелы вокруг знака `=`
- Не используйте кавычки для значений
- Файл `.env` уже добавлен в `.gitignore`, поэтому не будет сохранен в git

## 🔄 Обновление URL

Когда вы перезапустите ngrok на правильном порту:

```bash
ngrok http 5173
```

Получите новый HTTPS URL и обновите его в файле `.env`:

```env
NGROK_HTTPS_URL=https://новый-домен.ngrok-free.dev
```
