import { Icon } from "../atoms";
import { useMessages } from "../i18n";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label?: string;
}

export function FilterBar({ value, onChange, placeholder, label }: Props) {
  const t = useMessages();
  return (
    <label className="border-line focus-within:border-primary mx-4 flex h-9 shrink-0 items-center gap-2 border-t px-4">
      <Icon name="filter" className="size-4" />
      <span className="font-medium">{label ?? t.filter}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="placeholder:text-muted h-full min-w-0 flex-1 outline-none"
      />
    </label>
  );
}
