/** `sm` помещается в строку текста и таблицы. */
export function Spinner({ label = "Загрузка", size = "md" }: { label?: string; size?: "sm" | "md" }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`border-line border-t-primary inline-block animate-spin rounded-full border-2 ${size === "sm" ? "size-3.5" : "size-6"}`}
    />
  );
}
