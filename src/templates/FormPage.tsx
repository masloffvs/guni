import type { FormEvent, ReactNode } from "react";
import { Button } from "../atoms/Button";
import { PageHeader } from "../organisms/PageHeader";
import { useMessages } from "../i18n";

interface Props {
  title: string;
  back: string;
  description?: ReactNode;
  children: ReactNode;
  submitLabel: string;
  onSubmit: () => void;
  disabled?: boolean;
  pending?: boolean;
  error?: ReactNode;
}

/** Create page: back link and title, description, a column of fields, one primary button at the bottom left. */
export function FormPage({ title, back, description, children, submitLabel, onSubmit, disabled, pending, error }: Props) {
  const t = useMessages();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!disabled && !pending) onSubmit();
  };
  return (
    <>
      <PageHeader title={title} back={back} />
      <form onSubmit={submit} noValidate className="flex max-w-xl flex-col gap-5 px-6 pt-3 pb-8">
        {description && <p className="text-muted">{description}</p>}
        {children}
        {error}
        <Button type="submit" variant="filled" disabled={disabled || pending} className="mt-4 self-start">
          {pending ? t.pleaseWait : submitLabel}
        </Button>
      </form>
    </>
  );
}
