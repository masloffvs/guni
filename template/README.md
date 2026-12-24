# __NAME__

| Part | Stack |
| --- | --- |
| `apps/web` | React 19, Million, Tailwind 4, console-ui |
| `apps/server` | Elysia, Drizzle, Postgres |

## Running

Everything in Docker: `bun run up`, then open http://localhost:3000. Stop with `bun run down` (data is kept).

Development: `bun dev`. Postgres starts in Docker, the server and the web app run locally with hot reload.
If the containers from `bun run up` are running, stop them first: the ports are the same.

Ports and the database password live in `.env` (not committed). If the file is missing, copy `.env.example` to `.env`
and change the password before the first start.

## Database

Schema: `apps/server/src/db/schema.ts`. After editing it, run `bun run db:generate` and commit
the new migration from `apps/server/drizzle`. The server applies migrations on startup.
Browse the data: `bun run db:studio`.

## API

Routes live in `apps/server/src/routes` and are registered in `app.ts`. The web app calls them through Eden
(`apps/web/src/api.ts`) with types taken straight from the server, so there is nothing to generate.
The browser calls `/api/*` on the web app, which proxies the request to the server, so CORS is not needed.

The template has no authentication: add it before exposing the app publicly.
