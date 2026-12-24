import { cn } from "../lib/cn";
import { icons } from "./icons";

export type IconName = keyof typeof icons;

type Props = { className?: string } & ({ name: IconName; svg?: never } | { svg: string; name?: never });

/** A built-in icon by name, or your own SVG string from a trusted set. */
export function Icon({ name, svg, className = "size-5" }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 [&>svg]:size-full [&>svg]:fill-current", className)}
      dangerouslySetInnerHTML={{ __html: svg ?? icons[name!] }}
    />
  );
}
