import type { ReactNode } from "react";
import { Icon } from "../atoms";
import { Breadcrumbs, type Crumb } from "../molecules";

interface Props {
  title: string;
  /** Ссылка на уровень выше: стрелка слева от крупного заголовка */
  back?: string;
  crumbs?: Crumb[];
  status?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({ title, back, crumbs, status, actions }: Props) {
  return (
    <div className="flex min-h-12 shrink-0 flex-wrap items-center gap-x-4 px-6 py-1.5">
      {back && (
        <a href={back} aria-label="Назад" className="text-primary hover:bg-hover -ml-2 grid size-8 place-items-center rounded-full">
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
