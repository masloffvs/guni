import { I18nProvider, locales, type Locale } from "console-ui";
import { useEffect, useState } from "react";
import { App } from "./App";

const saved = () => locales.find((l) => l.value === localStorage.getItem("locale"))?.value ?? "en";

/** Keeps the chosen language and passes it to the app and console-ui */
export function Root() {
  const [locale, setLocale] = useState<Locale>(saved);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem("locale", locale);
  }, [locale]);

  return (
    <I18nProvider locale={locale}>
      <App onLocaleChange={setLocale} />
    </I18nProvider>
  );
}
