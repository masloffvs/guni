import { createContext, useContext, useMemo, type ReactNode } from "react";
import { en, type Messages } from "./en";
import { ru } from "./ru";

const dictionaries = { en, ru };

export type Locale = keyof typeof dictionaries;
export type { Messages };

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
  const value = useMemo(() => ({ locale, messages: { ...dictionaries[locale], ...messages } }), [locale, messages]);
  return <I18n value={value}>{children}</I18n>;
}

export const useLocale = () => useContext(I18n).locale;
export const useMessages = () => useContext(I18n).messages;
