# console-ui (guni)

Плотный UI-кит в духе Google Cloud Console: React 19, Tailwind 4, Material Symbols, Google Sans.
Поставляется исходниками TypeScript, отдельной сборки нет.

## Установка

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

`bun install`, `bun run typecheck`. Новая иконка: впиши имя в `scripts/icons.ts` и запусти `bun run icons`.

`Metric` обёрнут в `block()` из `million/react`. Million 3.x давно не обновлялся и не знает типов React 19:
если после обновления React что-то сломается, убери обёртку в `src/molecules/Metric.tsx`.

## Лицензии

Google Sans — SIL OFL 1.1 (`src/fonts/LICENSE`). Material Symbols — Apache-2.0.
