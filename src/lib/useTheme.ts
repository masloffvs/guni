import { useSyncExternalStore } from "react";

export const themes = ["light", "dark", "system"] as const;
export type Theme = (typeof themes)[number];

const key = "theme";
const listeners = new Set<() => void>();
const known = (value: string | null | undefined) => themes.find((t) => t === value);

// data-theme on <html> is the source of truth: CSS reads it, and an inline script can set it before React starts
const current = (): Theme => known(document.documentElement.dataset.theme) ?? "light";

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(key, theme);
  } catch {
    // Storage is blocked: the choice just is not remembered
  }
  for (const notify of listeners) notify();
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (!document.documentElement.dataset.theme) {
    try {
      const saved = known(localStorage.getItem(key));
      if (saved) setTheme(saved);
    } catch {
      // Storage is blocked: stay with the default theme
    }
  }
  return () => void listeners.delete(notify);
}

/** Color theme of the page. The choice is saved in the browser; `system` follows the OS setting. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, current, () => "light" as const);
  return { theme, setTheme };
}
