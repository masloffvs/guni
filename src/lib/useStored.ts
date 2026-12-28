import { useCallback, useState } from "react";

/** State remembered in localStorage under `key`; without a key it is plain state. */
export function useStored<T>(key: string | undefined, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = key ? localStorage.getItem(key) : null;
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      // storage is blocked or holds something else
      return initial;
    }
  });
  const set = useCallback((next: T) => {
    setValue(next);
    try {
      if (key) localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }, [key]);
  return [value, set] as const;
}
