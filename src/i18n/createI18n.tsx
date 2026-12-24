import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { I18nProvider } from "./provider";
import type { Messages } from "./locales/en";

export interface Language<T> {
  /** Name in the language switch */
  label: string;
  /** The app's own texts */
  texts: T;
  /** Overrides for the built-in console-ui labels; the rest keep their built-in translation */
  ui?: Partial<Messages>;
}

interface Options<L> {
  /** The first language by default */
  defaultLocale?: L;
  /** localStorage key for the chosen language */
  storageKey?: string;
}

// Storage may be missing (server render) or blocked by the browser
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The choice just is not remembered
  }
};

/** App texts on top of the built-in translations. Call it once, outside components. */
export function createI18n<L extends string, T>(languages: Record<L, Language<T>>, { defaultLocale, storageKey = "locale" }: Options<NoInfer<L>> = {}) {
  const codes = Object.keys(languages) as L[];
  const options = codes.map((value) => ({ value, label: languages[value].label }));
  const known = (code: string | null) => codes.find((c) => c === code);
  const fallback = defaultLocale ?? codes[0]!;

  const Context = createContext<{ locale: L; setLocale: (code: string) => void }>({ locale: fallback, setLocale: () => {} });

  /** Keeps the chosen language and passes it to the app and console-ui */
  function Provider({ children }: { children: ReactNode }) {
    const [locale, setCode] = useState<L>(() => known(read(storageKey)) ?? fallback);

    useEffect(() => {
      document.documentElement.lang = locale;
      write(storageKey, locale);
    }, [locale]);

    const value = useMemo(() => ({ locale, setLocale: (code: string) => setCode((now) => known(code) ?? now) }), [locale]);
    return (
      <Context value={value}>
        <I18nProvider locale={locale} messages={languages[locale].ui}>
          {children}
        </I18nProvider>
      </Context>
    );
  }

  /** Current language, its setter and options for a `Select` */
  const useLanguage = () => ({ ...useContext(Context), options });
  /** App texts in the current language */
  const useTexts = (): T => languages[useContext(Context).locale].texts;

  return { Provider, useLanguage, useTexts };
}
