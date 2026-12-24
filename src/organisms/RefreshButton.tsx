import { Button, Icon } from "../atoms";

export function RefreshButton({ onClick, label = "Refresh" }: { onClick: () => void; label?: string }) {
  return (
    <Button onClick={onClick}>
      <Icon name="refresh" className="size-[18px]" />
      {label}
    </Button>
  );
}
