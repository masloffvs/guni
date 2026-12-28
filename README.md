# console-ui (guni)

Dense UI kit in the style of Google Cloud Console: React 19, Tailwind 4, Material Symbols, Google Sans.
Shipped as TypeScript sources, with no separate build step.

## New project

```sh
bun add -g github:masloffvs/guni   # once; repeat to update the template
console-ui my-app
cd my-app
bun run up
```

Opens at http://localhost:3000. Requires Bun and a running Docker. The folder must be empty; use `.` for the current one.

Without the generator: download the [ready-made archive](https://github.com/masloffvs/guni/releases/latest/download/guni-starter.zip),
unpack it, copy `.env.example` to `.env`, change the password there and run `docker compose up -d --build`.

The built-in `bun init` does not accept third-party templates, and `bun create masloffvs/guni` would copy the library itself.
Without a global install: `bunx github:masloffvs/guni my-app`. In Bun 1.5.0 on Windows `bunx` may fail with `EBUSY`
for any package; use `bun add -g` in that case.

| What's inside | Stack |
| --- | --- |
| `apps/web` | React 19, TanStack Router, Motion, Tailwind 4, console-ui |
| `apps/server` | Elysia, Drizzle, migrations on startup; two replicas by default |
| `apps/worker` | heavy calculations outside the API; any number of replicas |
| `apps/timer` | cron: puts jobs in the queue on schedule |
| `packages/bridge` | `$bridge`: typed calls to the workers over Kafka |
| `gateway` | OpenResty: single entry point, balances `/api/*` between the replicas, the rest goes to the web app |
| `compose.yaml` | all of the above in separate containers, plus `postgres` and `kafka` |

| Command | What it does |
| --- | --- |
| `bun run up` / `bun run down` | start everything in Docker / stop it |
| `bun dev` | Postgres and Kafka in Docker, everything else runs locally with hot reload |
| `bun run db:generate` | create a migration after editing `schema.ts` |
| `bun run typecheck` | check types |

Ports and the database password live in `.env`; the password is generated on creation. `--no-install` skips dependencies.
The template is in `template/`, the generator is `bin/create.ts`.

## Adding to an existing project

```sh
bun add github:masloffvs/guni
bun add react react-dom tailwindcss
```

The repository is called `guni`, but the package is `console-ui`: that is the name you import.
To update: `bun update console-ui`.

In the app's main CSS:

```css
@import "tailwindcss";
@import "console-ui/styles.css";
```

Tailwind is connected with the usual bundler plugin:

| Bundler | What to do |
| --- | --- |
| Bun | `bun add -d bun-plugin-tailwind`, then `[serve.static] plugins = ["bun-plugin-tailwind"]` in `bunfig.toml` |
| Vite | `bun add -d @tailwindcss/vite` and `tailwindcss()` in `plugins` |
| Next.js | `transpilePackages: ["console-ui"]`; import stateful components from client components |

```tsx
import { Button, Icon } from "console-ui";

export const App = () => (
  <Button variant="filled">
    <Icon name="add" className="size-4" />
    Create
  </Button>
);
```

## What to tell your agent

Add this to your project's `CLAUDE.md` or `AGENTS.md`:

```md
## Interface
The whole UI is built with the `console-ui` library (github:masloffvs/guni).
Before any interface work, read `node_modules/console-ui/AGENTS.md` and follow it.
Do not write your own buttons, fields, tables or modals if the library already has the component.
```

For a one-off task a single phrase is enough: "Build the interface with console-ui, read
`node_modules/console-ui/AGENTS.md` first".

## Languages

Built-in labels are available in English (default) and Russian:

```tsx
import { I18nProvider } from "console-ui";

<I18nProvider locale="ru">
  <App />
</I18nProvider>;
```

`messages` overrides individual labels: `<I18nProvider messages={{ save: "Apply" }}>`. Component props such as `label` win over both.
`useLocale()` returns the current language, `locales` lists the built-in ones. The dictionaries are in `src/i18n/locales`.

For your own texts use `createI18n`: it keeps the built-in translations, remembers the chosen language in the browser
and sets `<html lang>`. The first language is the default:

```tsx
import { createI18n } from "console-ui";

const en = { hello: "Hello" };
const ru: typeof en = { hello: "Привет" };

export const { Provider, useLanguage, useTexts } = createI18n({
  en: { label: "English", texts: en },
  ru: { label: "Русский", texts: ru, ui: { save: "Применить" } }, // ui overrides built-in labels
});
```

Wrap the app in `Provider`, read texts with `useTexts()`, switch with `useLanguage()`. Other languages work too:
translate the built-in labels in `ui`, anything missing stays in English. The starter has this set up in `apps/web/src/i18n`.

## Theme

Colors and text sizes are in `src/styles/tokens.css`. Override what you need after the import:

```css
@theme {
  --color-primary: light-dark(#0b57d0, #a8c7fa); /* light theme, dark theme */
}
```

The theme is light by default. `ThemeSwitch` offers light, dark and system and saves the choice; `useTheme()` does the same
from code. To avoid a flash on load, set `data-theme` (`light`, `dark` or `system`) on `<html>` before the first paint,
as the starter does in `apps/web/src/index.html`.

## App shell

`AppShell` is a ready-made frame: top bar with the project name, side menu, theme switch and navigation.
It works with any router, for example TanStack Router:

```tsx
<AppShell
  name="My project"
  nav={[
    { href: "/", label: "Tasks", icon: "table" },
    { href: "/settings", label: "Settings", icon: "settings" },
  ]}
  path={pathname}
  navigate={(href) => router.history.push(href)}
>
  <Outlet />
</AppShell>
```

With a hash router (`#/settings`) pass the hash as `path` and leave out `navigate`: the browser follows such links itself.
To highlight an item for pages outside its path, set `active` on it.

Plain `<a href>` links inside open without a page reload. Add `rel="external"` to links to files or the API.

With many pages, pass `sections` instead of `nav`. The hamburger button (or the "." key) then opens a drawer with all
areas and flyouts of their pages, and the side menu shows the pages of the current area:

```tsx
<AppShell
  name="My project"
  sections={[
    { id: "work", label: "Work", icon: "table", pages: [{ href: "/tasks", label: "Tasks", icon: "table" }] },
    { id: "admin", label: "Admin", icon: "settings", separated: true, pages: [{ href: "/settings", label: "Settings", icon: "settings" }] },
  ]}
  path={pathname}
  navigate={(href) => router.history.push(href)}
>
  <Outlet />
</AppShell>
```

## Offers, tutorials, drawers and resizable panels

```tsx
const [offer, setOffer] = useStored("offer:trial", true);
const [help, setHelp] = useState(false);

<AppShell
  name="My project"
  path={pathname}
  banner={offer && <OfferBar onDismiss={() => setOffer(false)} action={<Button variant="filled">Start free</Button>}>…</OfferBar>}
  aside={
    <SidePanel open={help} onClose={() => setHelp(false)} overline="Learn" title="Tutorial" icon="school" storageKey="help">
      <DocList title="Recommended for you" items={[{ href: "/docs/start", title: "Quickstart", badge: "Help document" }]} />
    </SidePanel>
  }
>
  <Tiles
    storageKey="assets"
    className="flex-1"
    tiles={[
      { id: "filters", title: "Filter results", size: 280, collapsible: true, content: <Filters /> },
      { id: "results", content: <Results /> },
    ]}
  />
</AppShell>
```

`Drawer` is the modal sheet from the right: `open`, `onClose`, `title` and a `footer` that stays at the bottom.

## Animation

[Motion](https://motion.dev) (formerly Framer Motion) is built in: the menu highlight slides, `Reveal` shows and hides
a block. Pages, dialogs and menus fade in with plain CSS. Everything respects the reduced motion setting of the OS. For your own animations add
`motion` to the app and import from `motion/react`; the starter already has it.

## Performance

The starter turns on the React Compiler that is built into Bun: `reactCompiler: true` in `apps/web/build.ts`. It memoizes
components of the app, so `useMemo`, `useCallback` and `memo` are rarely needed. Bun marks the option as experimental.
It works only in the production build (`bun dev` skips it) and only for app code, not for `node_modules`.

For lists of thousands of rows use `pageSize` in `DataTable` or `@tanstack/react-virtual`.

## Development

`bun install`, `bun run lint`, `bun run typecheck`. New icon: add its name to `scripts/icons.ts` and run `bun run icons`.

On every push and PR, GitHub Actions runs the linter, checks types and starts the starter in Docker.
After a push to `main` the verified `guni-starter.zip` is published as a new release.

## Licenses

Google Sans: SIL OFL 1.1 (`src/fonts/LICENSE`). Material Symbols: Apache-2.0.
