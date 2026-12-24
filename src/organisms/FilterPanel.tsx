import { Button } from "../atoms/Button";
import { Accordion } from "../molecules/Accordion";
import { CheckboxField } from "../molecules/CheckboxField";
import { useMessages } from "../i18n";

export interface FilterGroup {
  id: string;
  title: string;
  options: string[];
}

export type FilterValue = Record<string, string[]>;

interface Props {
  groups: FilterGroup[];
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  title?: string;
  clearLabel?: string;
}

export function FilterPanel({ groups, value, onChange, title, clearLabel }: Props) {
  const t = useMessages();
  const toggle = (group: string, option: string, on: boolean) => {
    const rest = (value[group] ?? []).filter((o) => o !== option);
    onChange({ ...value, [group]: on ? [...rest, option] : rest });
  };

  return (
    <aside aria-label={title ?? t.filters} className="border-line w-60 shrink-0 border-r">
      <div className="flex h-11 items-center justify-between px-4">
        <span className="text-[0.9375rem] font-medium">{title ?? t.filters}</span>
        <Button onClick={() => onChange({})} disabled={!Object.values(value).some((v) => v.length)}>
          {clearLabel ?? t.clear}
        </Button>
      </div>
      <div className="flex flex-col gap-1">
        {groups.map((g) => (
          <Accordion key={g.id} title={g.title} defaultOpen>
            {g.options.map((o) => (
              <CheckboxField key={o} label={o} checked={value[g.id]?.includes(o) ?? false} onChange={(e) => toggle(g.id, o, e.target.checked)} />
            ))}
          </Accordion>
        ))}
      </div>
    </aside>
  );
}
