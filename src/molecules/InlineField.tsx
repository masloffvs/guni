import { useState, type FormEvent } from "react";
import { Button } from "../atoms/Button";
import { TextField } from "./TextField";

interface Props {
  label: string;
  value: string;
  /** Вернуть false, если сохранить не удалось: набранный текст останется */
  onSave: (value: string) => Promise<boolean>;
  maxLength?: number;
  type?: "text" | "number";
  /** Текст ошибки для набранного значения: пока он есть, сохранить нельзя */
  validate?: (value: string) => string | undefined;
}

/** Правка на месте: кнопка «Сохранить» живёт внутри поля, страница не меняется. */
export function InlineField({ label, value, onSave, maxLength, type, validate }: Props) {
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
            Сохранить
          </Button>
        }
      />
    </form>
  );
}
