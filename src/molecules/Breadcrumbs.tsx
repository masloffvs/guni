import { Fragment } from "react";
import { Icon, TextLink } from "../atoms";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, label = "Навигационная цепочка" }: { items: Crumb[]; label?: string }) {
  return (
    <nav aria-label={label} className="text-muted flex items-center gap-1">
      {items.map((item, i) => (
        <Fragment key={item.label}>
          {i > 0 && <Icon name="chevron" className="size-4" />}
          {item.href ? <TextLink href={item.href}>{item.label}</TextLink> : <span>{item.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}
