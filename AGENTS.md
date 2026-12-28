# console-ui: agent guide

React 19 + Tailwind 4, a dense interface in the style of Google Cloud Console. Everything is imported from `"console-ui"`;
do not use deep paths. For exact props see `src/<layer>/<Name>.tsx` next to this file.

## Rules

1. Look for a ready component below first. Write your own only if there is none, in your project, not in `node_modules`.
2. Colors come from tokens only: `bg-frame bg-surface bg-subtle bg-header bg-hover`, `text-ink text-muted text-primary`,
   `border-line border-outline`, `bg-{primary,success,warning,danger}-soft`. No hex values, Tailwind palette or `dark:` variants:
   tokens switch to the dark theme themselves.
3. Density: base text is `text-ui` (13px), buttons are `h-8`, table rows are 30px. Do not increase the spacing.
4. Icons: `<Icon name="..." />` from the set (`src/atoms/icons.ts`) or `<Icon svg={...} />` from Material Symbols.
   Do not draw your own SVGs. Pass only trusted strings to `svg`: they are inserted as HTML.
5. Built-in labels are in English and Russian. The language is set by `<I18nProvider locale="ru">` around the app, English by default.
   Do not pass a translated label just because of the language; use props and `messages` only to change the wording.
6. The router, requests and data state belong to the app: components receive values and callbacks. Inside `AppShell` a plain
   `<a href>` opens through the router; add `rel="external"` to links to files or the API.

## Components

| Need | Use |
| --- | --- |
| App shell | `AppShell` (`name`, `nav` or `sections` for two levels, `path`, `navigate`; without `navigate` for a hash router): top bar, menu, theme and links with any router. The hamburger drawer behind `sections` is `NavDrawer`. Only for a non-standard frame: `ConsoleLayout` + `TopBar` (`GlobalSearch`) + `SideNav` |
| Page title, back link, buttons on the right | `PageHeader` |
| Buttons | `Button` (`variant`: filled, outline, text; danger only for irreversible actions), `IconButton` (`label` is required), `SplitButton`, `ButtonGroup`, `RefreshButton`, `TextLink` |
| Fields | `TextField` (`label`, `help`, `error`, `tall`), `SelectField`, `Select`, `SearchField`, `FilterBar`, `CheckboxField`, `SwitchField`, `Checkbox`, `Switch` |
| Inline value editing | `InlineField` (`onSave` returns `false` if saving failed) |
| Entity create page | `FormPage` |
| Modal | `Dialog` (`data-autofocus` on the field that gets initial focus) |
| Sheet from the right | `Drawer` (`title`, `footer` stays at the bottom, `wide`): settings and enabling something without leaving the page |
| Tutorial or help beside the page | `SidePanel` (`overline`, `title`, `icon`, `storageKey`) in `AppShell aside` + `DocList` (links with a kind and a description). Not modal: the page stays usable |
| Offer, announcement above the top bar | `OfferBar` (`action`, `onDismiss`) in `AppShell banner` |
| Resizable panels | `Tiles` (`tiles` with `size`, `min`, `max`, `collapsible`; `storageKey`): filters beside results. A single border: `ResizeHandle` |
| Menu | `Menu` + `MenuSection` + `MenuItem` |
| Table | `DataTable` (`columns`, `rows`, `rowKey`; sorting, selection, `pageSize`), `Pagination`, `SortHeader`, `useTableSort` |
| Sections and properties | `Tabs`, `Section`, `Panel`, `Card`, `Accordion`, `KeyValueRow` (inside `<dl>`), `Breadcrumbs`, `FilterPanel` |
| Metrics | `MetricGrid` + `Metric` |
| Chart over time | `TimeBars` (`series` up to five, `points`, `formatTime`; `format`, `bytes` for byte values) |
| Ranking, shares | `RankBars` (`rows`: `key`, `label`, `value`, `text`; `max`, for example 1 for shares) |
| Statuses and labels | `Badge` (`tone`) + `StatusDot`, `Tag`, `Chip` |
| Messages and states | `Alert`, `Spinner`, `EmptyState` (+ `EmptyArt`), `ProblemScreen` (section is broken: steps and fix buttons), `Help` |
| Show and hide with animation | `Reveal` (`show`); anything else: `motion/react` |
| Theme | `ThemeSwitch` (already in `AppShell`), `useTheme` (`theme`, `setTheme`), `themes` |
| Languages | App with its own texts: `createI18n` (returns `Provider`, `useLanguage`, `useTexts`). Built-in labels only: `I18nProvider` (`locale`, `messages`), `useLocale`, `useMessages`, `locales` |
| Low level | `Popover`, `cn` (class joining), `rove` (arrow keys in lists), `useStored` (state in localStorage) |
| Clickable snapshot of a remote page | `RemoteScreen` |

## Patterns

- Creation is a separate page (`FormPage`) with the primary button at the bottom left. "+ Create" sits next to the list title.
- Quick edits do not leave the page: `Dialog` or `InlineField`.
- Empty list: `EmptyState` with an illustration and the primary action.
- Split different entities and sections into `Tabs`.

```tsx
<PageHeader title="Profiles" actions={<Button variant="text" onClick={create}>Create</Button>} />
<DataTable
  columns={[
    { header: "Name", cell: (p) => p.name, sort: (p) => p.name },
    { header: "Limit", cell: (p) => p.limit, sort: (p) => p.limit, numeric: true },
  ]}
  rows={profiles}
  rowKey={(p) => p.name}
/>
```
