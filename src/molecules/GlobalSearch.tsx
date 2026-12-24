import { useEffect, useId, useRef, type FormEvent } from "react";
import { Icon } from "../atoms";
import { useMessages } from "../i18n";

interface Props {
  options: string[];
  onSelect: (value: string) => void;
  label?: string;
  placeholder?: string;
  submitLabel?: string;
}

/** Search in the top bar: "/" focuses it, Enter opens the first match. */
export function GlobalSearch({ options, onSelect, label, placeholder, submitLabel }: Props) {
  const t = useMessages();
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  useEffect(() => {
    const focus = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.target instanceof HTMLInputElement) return;
      e.preventDefault();
      input.current?.focus();
    };
    addEventListener("keydown", focus);
    return () => removeEventListener("keydown", focus);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const query = input.current?.value.trim().toLowerCase();
    const match = query && options.find((o) => o.toLowerCase().includes(query));
    if (!match) return;
    onSelect(match);
    input.current!.value = "";
    input.current!.blur();
  };

  return (
    <form onSubmit={submit} role="search" className="bg-field border-outline focus-within:bg-surface focus-within:border-primary flex h-9 w-full max-w-2xl items-center rounded-lg border pl-3">
      <input
        ref={input}
        list={listId}
        aria-label={label ?? t.search}
        placeholder={placeholder ?? t.searchPlaceholder}
        className="placeholder:text-muted h-full min-w-0 flex-1 bg-transparent outline-none"
      />
      <button type="submit" className="hover:bg-hover flex h-full cursor-pointer items-center gap-1.5 rounded-r-lg px-3 font-medium">
        <Icon name="search" className="size-5" />
        <span className="max-sm:sr-only">{submitLabel ?? t.submitSearch}</span>
      </button>
      <datalist id={listId}>
        {options.map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>
    </form>
  );
}
