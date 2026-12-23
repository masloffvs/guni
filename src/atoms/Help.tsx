import { Icon } from "./Icon";

export function Help({ text }: { text: string }) {
  return (
    <span role="img" aria-label={text} title={text} tabIndex={0} className="text-muted grid shrink-0 cursor-help place-items-center rounded-full">
      <Icon name="help" />
    </span>
  );
}
