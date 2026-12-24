# __NAME__

| Part | Stack |
| --- | --- |
| `apps/web` | React 19, TanStack Router, Motion, Million, Tailwind 4, console-ui |
| `apps/server` | Elysia, Drizzle, Postgres |
| `gateway` | OpenResty: `/api/*` goes to the server, everything else to the web app |

## Running

Everything in Docker: `bun run up`, then open http://localhost:3000. Stop with `bun run down` (data is kept).

Development: `bun dev`. Postgres starts in Docker, the server and the web app run locally with hot reload.
If the containers from `bun run up` are running, stop them first: the ports are the same.
The gateway is not used here: the web dev server forwards `/api/*` itself.

Ports and the database password live in `.env` (not committed). If the file is missing, copy `.env.example` to `.env`
and change the password before the first start.

## Database

Schema: `apps/server/src/db/schema.ts`. After editing it, run `bun run db:generate` and commit
the new migration from `apps/server/drizzle`. The server applies migrations on startup.
Browse the data: `bun run db:studio`.

## API

Routes live in `apps/server/src/routes` and are registered in `app.ts`. The web app calls them through Eden
(`apps/web/src/api.ts`) with types taken straight from the server, so there is nothing to generate.
Both are served from one address, so CORS is not needed.

## Pages and menu

`apps/web/src/shell.tsx` holds the project name and the side menu. `AppShell` from `console-ui` does the rest: top bar,
active item, links without a page reload and the theme switch. To add a page:

1. Create it in `apps/web/src/pages`.
2. Add a route in `apps/web/src/router.tsx`.
3. Add a menu item in `shell.tsx`.

The theme follows the system until the user picks light or dark.

## Languages

English is the default, Russian is built in; the switch is on the Settings page and the choice is saved in the browser.
Texts are in `apps/web/src/i18n`, one folder per language. `console-ui` brings translations of its own labels;
you can override them there too. How to add texts and languages: `apps/web/src/i18n/README.md`.

## Gateway

In Docker only OpenResty is reachable from the host; `web` and `server` are visible only inside the Compose network.
Routing is in `gateway/nginx.conf`. After editing it: `docker compose restart gateway`.
If you put another proxy or a load balancer in front, configure `real_ip` there, otherwise the server sees the proxy's IP.

The template has no authentication: add it before exposing the app publicly.
