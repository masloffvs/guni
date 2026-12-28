import type { ReactNode } from "react";
import { Button } from "../atoms/Button";
import { Icon, type IconName } from "../atoms/Icon";
import { useMessages } from "../i18n";

interface Props {
  /** The offer: a sentence, may contain a `TextLink` */
  children: ReactNode;
  icon?: IconName;
  /** The main button, such as a filled "Start free" */
  action?: ReactNode;
  /** Shows the dismiss button. Whether to remember it is up to the app: see `useStored` */
  onDismiss?: () => void;
  dismissLabel?: string;
}

/** Full-width offer or announcement above the top bar: give it to `AppShell` as `banner`. Several stack. */
export function OfferBar({ children, icon = "gift", action, onDismiss, dismissLabel }: Props) {
  const t = useMessages();
  return (
    <div role="region" className="bg-surface border-line flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b px-4 py-2">
      <Icon name={icon} className="text-muted size-5 shrink-0" />
      <p className="min-w-48 flex-1">{children}</p>
      <div className="ml-auto flex gap-2">
        {onDismiss && <Button onClick={onDismiss}>{dismissLabel ?? t.dismiss}</Button>}
        {action}
      </div>
    </div>
  );
}
