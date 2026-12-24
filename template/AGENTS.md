# Agent guide

- The whole UI is built with `console-ui`. Before any interface work, read `node_modules/console-ui/AGENTS.md`.
- Do not write your own buttons, fields, tables or modals if the library already has the component.
- No hard-coded UI text: add it to both languages in `apps/web/src/i18n.ts` and read it with `useTexts()`.
- API: Elysia, routes in `apps/server/src/routes`, input is validated with `t` schemas. The web app sends requests only through `apps/web/src/api.ts`.
- Database: Drizzle. After changing `schema.ts`, run `bun run db:generate`. Do not edit applied migrations.
- Routing: in Docker everything goes through OpenResty (`gateway/nginx.conf`). Do not publish `web` or `server` ports. Keep API routes under `/api`.
- Million: use `block()` from `million/react` only for frequently updated components with simple props.
- Check: `bun run typecheck`.
