import { createContext, useContext, useMemo, type ReactNode } from "react";
import { en, type Messages } from "./locales/en";
import { ru } from "./locales/ru";

const builtIn: Record<string, Messages> = { en, ru };

/** `en` and `ru` are built in. Any other code works too: labels missing from `messages` stay in English. */
export type Locale = "en" | "ru" | (string & {});

export const locales: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "ru", label: "Русский" },
];

const I18n = createContext<{ locale: Locale; messages: Messages }>({ locale: "en", messages: en });

interface Props {
  locale?: Locale;
  /** Overrides individual built-in labels. Keep the object outside render or memoize it. */
  messages?: Partial<Messages>;
  children: ReactNode;
}

/** Sets the language of the built-in labels. Without it components are in English. */
export function I18nProvider({ locale = "en", messages, children }: Props) {
  const value = useMemo(() => ({ locale, messages: { ...(builtIn[locale] ?? en), ...messages } }), [locale, messages]);
  return <I18n value={value}>{children}</I18n>;
}

export const useLocale = () => useContext(I18n).locale;
export const useMessages = () => useContext(I18n).messages;
