# __NAME__

| Part | Stack |
| --- | --- |
| `apps/web` | React 19, TanStack Router, Motion, Tailwind 4, console-ui |
| `apps/server` | Elysia, Drizzle, Postgres |
| `apps/worker` | runs heavy jobs; any number of replicas |
| `apps/timer` | cron: puts jobs in the queue on schedule |
| `packages/bridge` | `$bridge`: typed calls from the server and the timer to the workers over Kafka |
| `gateway` | OpenResty: balances `/api/*` between the server replicas, everything else goes to the web app |

## Running

Everything in Docker: `bun run up`, then open http://localhost:3000. Stop with `bun run down` (data is kept).

Development: `bun dev`. Postgres and Kafka start in Docker; the server, the web app, a worker and the timer run locally with hot reload.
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

## Replicas, workers and the timer

```
browser → gateway → server ×2 ──┐               ┌→ worker ×2
                                ├→ Kafka (queue)┤
                       timer ×1 ┘               └→ …
```

By default there are two API replicas and two workers. Change `API_REPLICAS` and `WORKER_REPLICAS` in `.env`, or for the
moment: `docker compose up -d --scale worker=5`. The gateway notices new API replicas within 5 seconds, and a new worker
starts taking jobs from the queue by itself.

Try it: http://localhost:3000/api/primes?to=5000000 splits a calculation between the workers and shows which ones took part.
`/api/health` shows which API replica answered.

Jobs are described in `packages/bridge/src/jobs.ts` and written in `apps/worker/src`; the schedule is in `apps/timer/src/index.ts`,
its time zone is `TIMEZONE` in `.env`. The rules are in `AGENTS.md`.

If a worker dies, its job goes to another one. Jobs that failed every attempt are kept for 30 days:

```sh
docker compose exec kafka /opt/kafka/bin/kafka-console-consumer.sh --bootstrap-server kafka:19092 --topic bridge.failed --from-beginning --timeout-ms 5000
```

Kafka runs as a single broker without a password, reachable only from the containers and this machine. For several servers
you need a cluster with authentication. It takes about 400 MB of memory; the limit is `KAFKA_HEAP_OPTS` in `compose.yaml`.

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

In Docker only OpenResty is reachable from the host; `web`, `server` and `worker` are visible only inside the Compose network.
Routing is in `gateway/nginx.conf`. After editing it: `docker compose restart gateway`.
If you put another proxy or a load balancer in front, configure `real_ip` there, otherwise the server sees the proxy's IP.

The template has no authentication: add it before exposing the app publicly.
