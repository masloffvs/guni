import { Icon, type IconName } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { useMessages } from "../i18n";
import { themes, useTheme } from "../lib/useTheme";
import { Menu } from "./Menu";
import { MenuItem } from "./MenuItem";
import { MenuSection } from "./MenuSection";

const icons = { light: "lightMode", dark: "darkMode", system: "contrast" } satisfies Record<string, IconName>;

/** Icon button with a menu: light, dark or system theme. */
export function ThemeSwitch() {
  const t = useMessages();
  const { theme, setTheme } = useTheme();
  const labels = { light: t.themeLight, dark: t.themeDark, system: t.themeSystem };
  return (
    <Menu align="end" trigger={(props) => <IconButton icon={<Icon name={icons[theme]} />} label={`${t.theme}: ${labels[theme]}`} {...props} />}>
      {(close) => (
        <MenuSection>
          {themes.map((value) => (
            <MenuItem
              key={value}
              checked={value === theme}
              onClick={() => {
                close();
                setTheme(value);
              }}
            >
              {labels[value]}
            </MenuItem>
          ))}
        </MenuSection>
      )}
    </Menu>
  );
}
