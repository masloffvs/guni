import type { ReactNode } from "react";
import { Icon, type IconName } from "../atoms/Icon";

export interface Doc {
  href: string;
  title: string;
  /** What it is, such as "Help document" */
  badge?: string;
  description?: ReactNode;
  icon?: IconName;
}

const external = (href: string) => /^https?:\/\//i.test(href);

/** Recommended reading and tutorials: a titled link, its kind and a short description. */
export function DocList({ title, items }: { title?: string; items: Doc[] }) {
  return (
    <section>
      {title && <h3 className="pb-1 text-lg">{title}</h3>}
      <ul>
        {items.map((doc) => (
          <li key={doc.href} className="border-line flex gap-3 border-b py-4 last:border-b-0">
            <Icon name={doc.icon ?? "doc"} className="text-muted mt-0.5 size-4 shrink-0" />
            <div className="flex min-w-0 flex-col items-start gap-2">
              <a
                href={doc.href}
                {...(external(doc.href) && { target: "_blank", rel: "noreferrer external" })}
                className="text-primary text-sm hover:underline"
              >
                {doc.title}
                {external(doc.href) && <Icon name="openInNew" className="ml-1 inline-block size-3.5 align-[-2px]" />}
              </a>
              {doc.badge && <span className="bg-hover text-muted rounded-full px-2.5 py-0.5">{doc.badge}</span>}
              {doc.description && <p className="text-muted">{doc.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
