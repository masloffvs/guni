import { createI18n } from "console-ui";
import * as en from "./en";
import * as ru from "./ru";

/** The first language is the default. How to add texts and languages: README.md in this folder. */
export const { Provider: LanguageProvider, useLanguage, useTexts } = createI18n({
  en: { label: "English", texts: en.app, ui: en.ui },
  ru: { label: "Русский", texts: ru.app, ui: ru.ui },
});
