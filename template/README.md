# __NAME__

| Часть | Стек |
| --- | --- |
| `apps/web` | React 19, Million, Tailwind 4, console-ui |
| `apps/server` | Elysia, Drizzle, Postgres |

## Запуск

Всё в Docker: `bun run up`, затем http://localhost:3000. Остановить: `bun run down` (данные остаются).

Разработка: `bun dev`. Postgres поднимется в Docker, сервер и фронтенд запустятся локально с hot reload.
Если контейнеры уже подняты через `bun run up`, сначала останови их: порты те же.

Порты и пароль базы лежат в `.env` (в git не попадает, образец в `.env.example`).

## База

Схема: `apps/server/src/db/schema.ts`. После правки выполни `bun run db:generate` и закоммить
новую миграцию из `apps/server/drizzle`. Сервер применяет миграции сам при старте.
Посмотреть данные: `bun run db:studio`.

## API

Маршруты лежат в `apps/server/src/routes` и подключаются в `app.ts`. Фронтенд вызывает их через Eden
(`apps/web/src/api.ts`) с типами прямо из сервера, генерировать ничего не нужно.
Браузер ходит на `/api/*` фронтенда, а тот проксирует запрос на сервер, поэтому CORS не нужен.

Авторизации в шаблоне нет: добавь её до публикации наружу.
