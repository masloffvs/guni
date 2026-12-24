# Texts and languages

| File | What it holds |
| --- | --- |
| `en/app.ts` | app texts; defines the set of keys |
| `ru/app.ts` | the same keys in Russian |
| `<language>/ui.ts` | overrides for the labels built into `console-ui` |
| `index.ts` | list of languages |

`console-ui` already translates its own labels (table, pagination, menu, loading and so on) into English and Russian.
Do not copy them here: leave `ui.ts` empty unless the wording must differ.

## Use a text

```tsx
const t = useTexts();
return <Button>{t.create}</Button>;
```

`useLanguage()` returns `locale`, `setLocale` and `options`. Pass `locale` to `Intl` and `toLocaleString`.

## Add a text

Add the key to `en/app.ts`, then to every other language: `bun run typecheck` fails until all of them have it.
For values inside a text use a function, and `Intl.PluralRules` inside it for plurals:

```ts
greeting: (name: string) => `Hello, ${name}`,
```

## Change a built-in label

Add only that label to `ui.ts`: `{ save: "Apply" }`. Available keys: the `Messages` type from `console-ui`.

## Add a language

1. Copy `ru/` to a folder with the language code, for example `de/`, and translate `app.ts`.
2. In `de/ui.ts` translate all the labels and use the full type, `export const ui: Messages = { ... }`:
   `console-ui` has no built-in German, and anything missing would stay in English.
   Take the keys from `node_modules/console-ui/src/i18n/locales/en.ts`.
3. Register it in `index.ts`: `de: { label: "Deutsch", texts: de.app, ui: de.ui }`.
