# GREEN-API — тестовое задание

## Методы

| Кнопка            | Метод GREEN-API   |
|-------------------|-------------------|
| getSettings       | `getSettings`     |
| getStateInstance  | `getStateInstance`|
| sendMessage       | `sendMessage`     |
| sendFileByUrl     | `sendFileByUrl`   |

## Структура проекта

```
green-api-test/
├── server/
│   ├── index.js
│   ├── package.json
│   ├── common/
│   ├── config/
│   ├── controllers/
│   ├── dto/
│   ├── exceptions/
│   ├── routes/
│   └── services/
├── public/
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Запуск локально

Требуется **Node.js 18+** (встроенный `fetch`).

```bash
cd server
npm install
npm start
```

Откройте http://localhost:3000

Переменные окружения:

| Переменная            | Назначение                          | По умолчанию                    |
|-----------------------|-------------------------------------|---------------------------------|
| `PORT`                | Порт HTTP                           | `3000`                          |
| `GREEN_API_BASE_URL`  | Базовый URL API из личного кабинета | `https://api.green-api.com`     |

## Docker

Из корня репозитория:

```bash
docker compose up --build
```

Сервис будет на http://localhost:3000