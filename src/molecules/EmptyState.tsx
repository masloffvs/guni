import type { ReactNode } from "react";

interface Props {
  title: string;
  children?: ReactNode;
  /** Illustration above the title */
  art?: ReactNode;
  /** Buttons below the text, primary action first */
  actions?: ReactNode;
}

export function EmptyState({ title, children, art, actions }: Props) {
  return (
    <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
      {art}
      <div className={art ? "mt-3 text-lg" : "font-medium"}>{title}</div>
      {children && <div className="text-muted max-w-md">{children}</div>}
      {actions && <div className="mt-4 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
}
