import type { FormEvent, ReactNode } from "react";
import { Button } from "../atoms/Button";
import { PageHeader } from "../organisms/PageHeader";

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

/** Страница создания: назад и заголовок, пояснение, поля столбцом, одна главная кнопка слева внизу. */
export function FormPage({ title, back, description, children, submitLabel, onSubmit, disabled, pending, error }: Props) {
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
          {pending ? "Подождите…" : submitLabel}
        </Button>
      </form>
    </>
  );
}
