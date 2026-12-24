import { Button, Icon } from "../atoms";
import { useMessages } from "../i18n";

export function RefreshButton({ onClick, label }: { onClick: () => void; label?: string }) {
  const t = useMessages();
  return (
    <Button onClick={onClick}>
      <Icon name="refresh" className="size-[18px]" />
      {label ?? t.refresh}
    </Button>
  );
}
