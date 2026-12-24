/** Переносит выбранные Material Symbols в src/atoms/icons.ts: библиотеке не нужен особый сборщик. */
const icons: Record<string, string> = {
  arrowDown: "arrow_downward",
  arrowUp: "arrow_upward",
  add: "add",
  account: "account_circle",
  traffic: "swap_vert",
  arrowBack: "arrow_back",
  edit: "edit",
  delete: "delete",
  check: "check",
  chevron: "chevron_right",
  chevronLeft: "chevron_left",
  close: "close",
  collapse: "first_page",
  campaign: "campaign",
  dataset: "dataset",
  expandMore: "keyboard_arrow_down",
  help: "help",
  moreVert: "more_vert",
  openInNew: "open_in_new",
  star: "star",
  table: "table",
  upload: "upload",
  dashboard: "dashboard",
  dropdown: "arrow_drop_down",
  filter: "filter_list",
  group: "group",
  hub: "hub",
  menu: "menu",
  monitoring: "monitoring",
  panelClose: "left_panel_close",
  panelOpen: "left_panel_open",
  refresh: "refresh",
  search: "search",
  warning: "warning",
};

const lines = await Promise.all(
  Object.entries(icons).map(async ([name, file]) => {
    const url = import.meta.resolve(`@material-symbols/svg-400/outlined/${file}.svg`);
    const svg = (await Bun.file(Bun.fileURLToPath(url)).text()).trim();
    return `  ${name}: '${svg}',`;
  }),
);

await Bun.write(
  new URL("../src/atoms/icons.ts", import.meta.url),
  `// Сгенерировано scripts/icons.ts из @material-symbols/svg-400 (Apache-2.0). Не править руками.\nexport const icons = {\n${lines.join("\n")}\n};\n`,
);
