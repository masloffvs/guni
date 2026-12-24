# console-ui: инструкция для агента

React 19 + Tailwind 4, плотный интерфейс в духе Google Cloud Console. Всё импортируется из `"console-ui"`,
глубоких путей не используй. Точные пропсы смотри в `src/<слой>/<Имя>.tsx` рядом с этим файлом.

## Правила

1. Сначала ищи готовый компонент ниже. Свой пиши только если такого нет, в своём проекте, не в `node_modules`.
2. Цвета только из токенов: `bg-frame bg-surface bg-subtle bg-header bg-hover`, `text-ink text-muted text-primary`,
   `border-line border-outline`, `bg-{primary,success,warning,danger}-soft`. Без hex и палитры Tailwind.
3. Плотность: базовый текст `text-ui` (13px), кнопки `h-8`, строки таблицы 30px. Не увеличивай отступы.
4. Иконки: `<Icon name="..." />` из набора (`src/atoms/icons.ts`) или `<Icon svg={...} />` из Material Symbols.
   Свои SVG не рисуй. В `svg` передавай только доверенную строку: она вставляется как HTML.
5. Подписи по умолчанию на русском, меняются пропсами.
6. Роутер, запросы и состояние данных — дело приложения: компоненты получают значения и колбэки.

## Компоненты

| Нужно | Бери |
| --- | --- |
| Каркас приложения | `ConsoleLayout` + `TopBar` (`GlobalSearch`) + `SideNav` |
| Заголовок страницы, «назад», кнопки справа | `PageHeader` |
| Кнопки | `Button` (`variant`: filled, outline, text), `IconButton` (обязателен `label`), `SplitButton`, `ButtonGroup`, `RefreshButton`, `TextLink` |
| Поля | `TextField` (`label`, `help`, `error`, `tall`), `SelectField`, `Select`, `SearchField`, `FilterBar`, `CheckboxField`, `SwitchField`, `Checkbox`, `Switch` |
| Правка значения на месте | `InlineField` (`onSave` возвращает `false`, если не сохранилось) |
| Страница создания сущности | `FormPage` |
| Модальное окно | `Dialog` (`data-autofocus` на поле с начальным фокусом) |
| Меню | `Menu` + `MenuSection` + `MenuItem` |
| Таблица | `DataTable` (`columns`, `rows`, `rowKey`; сортировка, выбор, `pageSize`), `Pagination`, `SortHeader`, `useTableSort` |
| Разделы и свойства | `Tabs`, `Section`, `Panel`, `Card`, `Accordion`, `KeyValueRow` (внутри `<dl>`), `Breadcrumbs`, `FilterPanel` |
| Метрики | `MetricGrid` + `Metric` |
| График по времени | `TimeBars` (`series` до пяти рядов, `points`, `formatTime`; `format`, `bytes` для байтов) |
| Рейтинг, доли | `RankBars` (`rows`: `key`, `label`, `value`, `text`; `max`, например 1 для долей) |
| Статусы и метки | `Badge` (`tone`) + `StatusDot`, `Tag`, `Chip` |
| Сообщения и состояния | `Alert`, `Spinner`, `EmptyState` (+ `EmptyArt`), `ProblemScreen` (раздел не работает: шаги и кнопки починки), `Help` |
| Низкий уровень | `Popover`, `cn` (склейка классов), `rove` (стрелки в списках) |
| Снимок удалённой страницы с кликами | `RemoteScreen` |

## Приёмы

- Создание — отдельная страница (`FormPage`), главная кнопка слева внизу. «+ Создать» стоит рядом с заголовком списка.
- Быстрое редактирование не уводит со страницы: `Dialog` или `InlineField`.
- Пустой список: `EmptyState` с картинкой и главным действием.
- Разные сущности и разделы разводи по `Tabs`.

```tsx
<PageHeader title="Профили" actions={<Button variant="text" onClick={create}>Создать</Button>} />
<DataTable
  columns={[
    { header: "Имя", cell: (p) => p.name, sort: (p) => p.name },
    { header: "Лимит", cell: (p) => p.limit, sort: (p) => p.limit, numeric: true },
  ]}
  rows={profiles}
  rowKey={(p) => p.name}
/>
```
