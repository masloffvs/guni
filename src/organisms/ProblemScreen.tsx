import type { ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { Spinner } from "../atoms/Spinner";
import { cn } from "../lib/cn";
import { useMessages } from "../i18n";

export interface ProblemStep {
  label: string;
  state: "ok" | "fail" | "wait";
  /** What to do if the step failed */
  hint?: ReactNode;
}

interface Props {
  title: string;
  children?: ReactNode;
  steps?: ProblemStep[];
  /** Check in progress */
  busy?: boolean;
  actions?: ReactNode;
}

/** Screen for a section that cannot work: what happened, at which step, and buttons to fix it. */
export function ProblemScreen({ title, children, steps, busy, actions }: Props) {
  const t = useMessages();
  const spoken = { ok: t.stepPassed, fail: t.stepFailed, wait: t.stepWaiting };
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
      <span className="bg-danger-soft text-danger grid size-20 place-items-center rounded-full">
        <Icon name="warning" className="size-10" />
      </span>
      <h2 className="mt-4 text-lg" role="alert">
        {title}
      </h2>
      {children && <div className="text-muted mt-1 max-w-md">{children}</div>}
      {steps && (
        <ol className="border-line mt-5 w-full max-w-md rounded-xl border text-left">
          {steps.map((step) => (
            <li key={step.label} className="border-line flex gap-3 border-b px-4 py-2 last:border-b-0">
              <span className={cn("grid size-5 shrink-0 place-items-center", step.state === "fail" ? "text-danger" : "text-primary")}>
                {step.state === "ok" && <Icon name="check" />}
                {step.state === "fail" && <Icon name="close" />}
                {step.state === "wait" && <span className="bg-outline size-1.5 rounded-full" />}
              </span>
              <div className={cn("min-w-0", step.state === "wait" && "text-muted")}>
                <span className="sr-only">{spoken[step.state]}: </span>
                {step.label}
                {step.state === "fail" && step.hint && <div className="text-muted mt-0.5 break-words">{step.hint}</div>}
              </div>
            </li>
          ))}
        </ol>
      )}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{actions}</div>
      <div className="text-muted mt-3 flex h-6 items-center gap-2">
        {busy && (
          <>
            <Spinner label={t.checking} /> {t.checking}…
          </>
        )}
      </div>
    </section>
  );
}
