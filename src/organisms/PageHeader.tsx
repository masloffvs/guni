import type { ReactNode } from "react";
import { Icon } from "../atoms";
import { Breadcrumbs, type Crumb } from "../molecules";
import { useMessages } from "../i18n";

interface Props {
  title: string;
  /** Link one level up: an arrow to the left of the large title */
  back?: string;
  crumbs?: Crumb[];
  status?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({ title, back, crumbs, status, actions }: Props) {
  const t = useMessages();
  return (
    <div className="flex min-h-12 shrink-0 flex-wrap items-center gap-x-4 px-6 py-1.5">
      {back && (
        <a href={back} aria-label={t.back} className="text-primary hover:bg-hover -ml-2 grid size-8 place-items-center rounded-full">
          <Icon name="arrowBack" />
        </a>
      )}
      {crumbs ? <Breadcrumbs items={crumbs} /> : <h1 className="text-lg">{title}</h1>}
      {crumbs && <h1 className="sr-only">{title}</h1>}
      {status}
      <div className="flex items-center gap-2">{actions}</div>
    </div>
  );
}
