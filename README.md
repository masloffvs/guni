# console-ui (guni)

Плотный UI-кит в духе Google Cloud Console: React 19, Tailwind 4, Material Symbols, Google Sans.
Поставляется исходниками TypeScript, отдельной сборки нет.

## Новый проект

```sh
bun add -g github:masloffvs/guni   # один раз; повторить, чтобы обновить шаблон
console-ui my-app
cd my-app
bun run up
```

Без установки генератора: скачай [готовый архив](https://github.com/masloffvs/guni/releases/latest/download/guni-starter.zip),
распакуй, скопируй `.env.example` в `.env`, поменяй в нём пароль и запусти `docker compose up -d --build`.

Откроется на http://localhost:3000. Нужны Bun и запущенный Docker. Папка должна быть пустой, вместо имени можно указать `.`.

Встроенный `bun init` сторонние шаблоны не принимает, а `bun create masloffvs/guni` скопирует саму библиотеку.
Без установки: `bunx github:masloffvs/guni my-app`. В Bun 1.5.0 на Windows `bunx` может падать с `EBUSY` на любом пакете, тогда ставь через `bun add -g`.

| Что внутри | Стек |
| --- | --- |
| `apps/web` | React 19, Million, Tailwind 4, console-ui |
| `apps/server` | Elysia, Drizzle, миграции при старте |
| `compose.yaml` | отдельные контейнеры `web`, `server`, `postgres` |

| Команда | Что делает |
| --- | --- |
| `bun run up` / `bun run down` | поднять всё в Docker / остановить |
| `bun dev` | Postgres в Docker, сервер и фронтенд локально с hot reload |
| `bun run db:generate` | создать миграцию после правки `schema.ts` |
| `bun run typecheck` | проверить типы |

Порты и пароль базы лежат в `.env`, пароль генерируется при создании. С `--no-install` зависимости не ставятся.
Шаблон лежит в `template/`, генератор в `bin/create.ts`.

## Установка в готовый проект

```sh
bun add github:masloffvs/guni
bun add react react-dom tailwindcss
```

Репозиторий называется `guni`, а пакет — `console-ui`: под этим именем он и импортируется.
Обновить: `bun update console-ui`.

В главный CSS приложения:

```css
@import "tailwindcss";
@import "console-ui/styles.css";
```

Tailwind подключается обычным плагином сборщика:

| Сборщик | Что сделать |
| --- | --- |
| Bun | `bun add -d bun-plugin-tailwind`, затем `[serve.static] plugins = ["bun-plugin-tailwind"]` в `bunfig.toml` |
| Vite | `bun add -d @tailwindcss/vite` и `tailwindcss()` в `plugins` |
| Next.js | `transpilePackages: ["console-ui"]`; компоненты с состоянием импортировать из клиентских компонентов |

```tsx
import { Button, Icon } from "console-ui";

export const App = () => (
  <Button variant="filled">
    <Icon name="add" className="size-4" />
    Создать
  </Button>
);
```

## Что сказать агенту

Добавь в `CLAUDE.md` или `AGENTS.md` своего проекта:

```md
## Интерфейс
Весь UI собирается из библиотеки `console-ui` (github:masloffvs/guni).
Перед любой работой с интерфейсом прочитай `node_modules/console-ui/AGENTS.md` и следуй ему.
Не пиши свои кнопки, поля, таблицы и модалки, если такой компонент уже есть в библиотеке.
```

Для разовой задачи достаточно фразы: «Собери интерфейс на console-ui, сначала прочитай
`node_modules/console-ui/AGENTS.md`».

## Тема

Цвета и размеры текста лежат в `src/styles/tokens.css`. Нужные переопредели после импорта:

```css
@theme {
  --color-primary: #0b57d0;
}
```

## Разработка

`bun install`, `bun run lint`, `bun run typecheck`. Новая иконка: впиши имя в `scripts/icons.ts` и запусти `bun run icons`.

`Metric` обёрнут в `block()` из `million/react`. Million 3.x давно не обновлялся и не знает типов React 19:
если после обновления React что-то сломается, убери обёртку в `src/molecules/Metric.tsx`.

GitHub Actions на каждый пуш и PR запускает линтер, проверяет типы и поднимает стартер в Docker.
После пуша в `main` проверенный архив `guni-starter.zip` выходит новым релизом.

## Лицензии

Google Sans — SIL OFL 1.1 (`src/fonts/LICENSE`). Material Symbols — Apache-2.0.
