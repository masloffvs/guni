# Agent guide

- The whole UI is built with `console-ui`. Before any interface work, read `node_modules/console-ui/AGENTS.md`.
- Do not write your own buttons, fields, tables or modals if the library already has the component.
- No hard-coded UI text: add it to every language in `apps/web/src/i18n` and read it with `useTexts()`. Read `apps/web/src/i18n/README.md` first.
- Do not add another i18n library and do not copy labels that `console-ui` already translates; override them in `<language>/ui.ts` only to change the wording.
- Pages: component in `apps/web/src/pages`, route in `router.tsx` (TanStack Router), menu item in `shell.tsx`. Do not build another frame around `AppShell`.
- Colors only from `console-ui` tokens, without `dark:`: the dark theme works by itself. Links to `/api` files need `rel="external"`.
- API: Elysia, routes in `apps/server/src/routes`, input is validated with `t` schemas. The web app sends requests only through `apps/web/src/api.ts`.
- The API runs as several replicas (2 by default) and nginx sends each request to any of them. Keep no state in the process: no sessions, caches, counters or uploaded files in memory or on disk that another replica would need; use Postgres. No `setInterval` or cron in `apps/server`, it would run in every replica.
- Heavy calculations and long tasks go to the workers, never into a route: they freeze the whole replica. See "Bridge" below.
- Database: Drizzle. After changing `schema.ts`, run `bun run db:generate`. Do not edit applied migrations.
- Routing: in Docker everything goes through OpenResty (`gateway/nginx.conf`). Do not publish `web`, `server` or `worker` ports and do not set `container_name`: it breaks replicas. Keep API routes under `/api`.
- Animation: `Reveal` from `console-ui` to show and hide a block, `motion/react` for the rest, inside `<MotionConfig reducedMotion="user">`. Simple hover and color changes are plain CSS transitions.
- Performance: the React Compiler memoizes components in the production build. Do not add `useMemo`, `useCallback` or `memo` by default, and keep renders pure: no writes to refs or outer variables.
- Check: `bun run typecheck`.

## Bridge: jobs for the workers

`$bridge` from `@app/bridge` is the only way to talk to the workers. Do not use the Kafka client directly and do not add another queue.

| Where | What |
| --- | --- |
| `packages/bridge/src/jobs.ts` | contract: input and output schema of every job (TypeBox) |
| `apps/worker/src/index.ts` | handlers in `$bridge.serve({ ... })`; TypeScript requires one for each job |
| `apps/timer/src/index.ts` | cron schedule, `every(cron, name, run)` |
| `packages/bridge/src/{kit,worker,thread,kafka}.ts` | the mechanism itself; no need to touch it to add a job |

To add a job: describe it in `jobs.ts`, write the handler in its own file in `apps/worker/src`, add it to `serve`, call it.

```ts
const { count } = await $bridge.call("countPrimes", { from: 0, to: 1000 }); // waits for the result
await $bridge.send("heartbeat", { sentAt }); // only queues it
```

- `call` is for a result the user is waiting for. It throws `BridgeError` with `code`: `invalid`, `timeout`, `failed`, `unavailable`. Handle it in the route as in `apps/server/src/routes/primes.ts` and do not show `message` to the client. No retries after a handler error.
- `send` is for work without an answer. A failed job runs up to `attempts` times (3), then goes to the `bridge.failed` topic.
- A job may run more than once (a worker died halfway), so a repeat must be harmless: upsert instead of insert, check before sending an email.
- A worker does one job at a time. To speed up one big calculation, split it into parts and `call` them with `Promise.all`; to handle more jobs, add replicas.
- Input and output are JSON of up to 1 MB. Pass an id or a link instead of a file. Dates are strings.
- `apps/worker/src/index.ts` runs in the main thread and again in the calculation thread: keep only `serve` there, no other side effects at the top level.
- Default time limit is 60 seconds, `timeoutMs` in the contract changes it. The gateway cuts HTTP requests at 60 seconds: for longer work use `send`, store the result in the database and let the page poll it.
- Jobs already in the queue were written by the previous version: add new input fields as optional and do not rename jobs that may still be queued.
- In `bun dev` services start from the project root: `--watch` does not see `packages/bridge` otherwise.
- Timer: the schedule only calls `$bridge.send`, the work itself is a job. Always exactly one `timer` replica. Runs missed while it was down are not repeated.
