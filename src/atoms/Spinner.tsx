import { useMessages } from "../i18n";

/** `sm` fits in a line of text or a table row. */
export function Spinner({ label, size = "md" }: { label?: string; size?: "sm" | "md" }) {
  const t = useMessages();
  return (
    <span
      role="status"
      aria-label={label ?? t.loading}
      className={`border-line border-t-primary inline-block animate-spin rounded-full border-2 ${size === "sm" ? "size-3.5" : "size-6"}`}
    />
  );
}
