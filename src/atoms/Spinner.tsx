export function Spinner({ label = "Загрузка" }: { label?: string }) {
  return (
    <span
      role="status"
      aria-label={label}
      className="border-line border-t-primary inline-block size-6 animate-spin rounded-full border-2"
    />
  );
}
