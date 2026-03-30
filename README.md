## Запуск hw-2

Установить зависимости:

```bash
npm install
```

Запуск в dev-режиме (nodemon):

```bash
npm run dev
```

Запуск без nodemon:

```bash
npm start
```

По умолчанию сервер стартует на `127.0.0.1:3003`. Если задан `PORT`, то используется он (например `PORT=3000`).

## Роутинг (GET)

- Без query-параметров: ответ `Hello world`, статус `200`, `Content-Type: text/plain`
- `?hello=<name>`: ответ `Hello <name>`, статус `200`, `Content-Type: text/plain`
- `?hello` или `?hello=`: ответ `Enter a name`, статус `400`, `Content-Type: text/plain`
- `?users`: ответ JSON из `data/users.json`, статус `200`, `Content-Type: application/json`
- Любые другие параметры: пустой ответ, статус `500`
