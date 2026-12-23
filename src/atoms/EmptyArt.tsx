/** Своя иллюстрация пустого списка: открытая коробка в цветах темы. */
export function EmptyArt({ className = "size-32" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={`text-action ${className}`} aria-hidden fill="currentColor" stroke="currentColor" strokeLinejoin="round">
      <circle cx="64" cy="64" r="60" stroke="none" opacity=".07" />
      <path d="M32 56 64 42l32 14-32 14Z" fillOpacity=".12" />
      <path d="M32 56v30l32 16V70Z" fillOpacity=".2" />
      <path d="M96 56v30l-32 16V70Z" fillOpacity=".3" />
      <path d="m32 56-6-20 32-12 6 18Z" fillOpacity=".14" />
    </svg>
  );
}
