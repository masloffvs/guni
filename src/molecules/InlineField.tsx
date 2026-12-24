import { useState, type FormEvent } from "react";
import { Button } from "../atoms/Button";
import { TextField } from "./TextField";
import { useMessages } from "../i18n";

interface Props {
  label: string;
  value: string;
  /** Return false if saving failed: the typed text is kept */
  onSave: (value: string) => Promise<boolean>;
  maxLength?: number;
  type?: "text" | "number";
  /** Error text for the typed value; saving is blocked while it is set */
  validate?: (value: string) => string | undefined;
}

/** Inline editing: the Save button lives inside the field, the page does not change. */
export function InlineField({ label, value, onSave, maxLength, type, validate }: Props) {
  const t = useMessages();
  const [draft, setDraft] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const error = draft === null ? undefined : validate?.(draft);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (draft === null || pending || error) return;
    setPending(true);
    if (await onSave(draft)) setDraft(null);
    setPending(false);
  };
  return (
    <form onSubmit={submit}>
      <TextField
        tall
        label={label}
        type={type}
        error={error}
        value={draft ?? value}
        maxLength={maxLength}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setDraft(null)}
        trailing={
          <Button type="submit" variant="text" className="-mr-2" disabled={pending || draft === null || draft === value || Boolean(error)}>
            {t.save}
          </Button>
        }
      />
    </form>
  );
}
