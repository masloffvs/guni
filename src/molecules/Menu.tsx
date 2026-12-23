import type { ReactNode } from "react";
import { Popover, type TriggerProps } from "../atoms/Popover";
import { rove } from "../lib/rove";

const items = '[role^="menuitem"]';

interface Props {
  trigger: (props: TriggerProps) => ReactNode;
  /** MenuSection и MenuItem. close закрывает меню после действия. */
  children: (close: () => void) => ReactNode;
  align?: "start" | "end";
}

export function Menu({ trigger, children, align }: Props) {
  return (
    <Popover trigger={trigger} align={align} onOpen={(panel) => panel.querySelector<HTMLElement>(items)?.focus()}>
      {(close) => (
        <div role="menu" onKeyDown={(e) => rove(e, items)} className="min-w-48">
          {children(close)}
        </div>
      )}
    </Popover>
  );
}
