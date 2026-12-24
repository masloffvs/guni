import { PageHeader, SelectField, themes, useMessages, useTheme, type Theme } from "console-ui";
import { useLanguage, useTexts } from "../i18n";

export function SettingsPage() {
  const t = useTexts();
  const ui = useMessages();
  const { locale, setLocale, options } = useLanguage();
  const { theme, setTheme } = useTheme();
  const labels: Record<Theme, string> = { light: ui.themeLight, dark: ui.themeDark, system: ui.themeSystem };

  return (
    <>
      <PageHeader title={t.settings} />
      <div className="flex max-w-sm flex-col gap-5 px-6 pt-3">
        <SelectField label={t.language} options={options} value={locale} onChange={setLocale} />
        <SelectField label={ui.theme} options={themes.map((value) => ({ value, label: labels[value] }))} value={theme} onChange={(value) => setTheme(value as Theme)} />
      </div>
    </>
  );
}
