# Agent guide

- The whole UI is built with `console-ui`. Before any interface work, read `node_modules/console-ui/AGENTS.md`.
- Do not write your own buttons, fields, tables or modals if the library already has the component.
- No hard-coded UI text: add it to every language in `apps/web/src/i18n` and read it with `useTexts()`. Read `apps/web/src/i18n/README.md` first.
- Do not add another i18n library and do not copy labels that `console-ui` already translates; override them in `<language>/ui.ts` only to change the wording.
- Pages: component in `apps/web/src/pages`, route in `router.tsx` (TanStack Router), menu item in `shell.tsx`. Do not build another frame around `AppShell`.
- Colors only from `console-ui` tokens, without `dark:`: the dark theme works by itself. Links to `/api` files need `rel="external"`.
- API: Elysia, routes in `apps/server/src/routes`, input is validated with `t` schemas. The web app sends requests only through `apps/web/src/api.ts`.
- Database: Drizzle. After changing `schema.ts`, run `bun run db:generate`. Do not edit applied migrations.
- Routing: in Docker everything goes through OpenResty (`gateway/nginx.conf`). Do not publish `web` or `server` ports. Keep API routes under `/api`.
- Animation: `Reveal` from `console-ui` to show and hide a block, `motion/react` for the rest, inside `<MotionConfig reducedMotion="user">`. Simple hover and color changes are plain CSS transitions.
- Performance: the React Compiler memoizes components in the production build. Do not add `useMemo`, `useCallback` or `memo` by default, and keep renders pure: no writes to refs or outer variables.
- Check: `bun run typecheck`.
