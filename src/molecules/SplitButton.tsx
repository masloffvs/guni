import type { ComponentProps, ReactNode } from "react";
import { Button } from "../atoms/Button";

interface Props {
  children: ReactNode;
  onClick?: () => void;
  /** Правая часть, обычно Menu, чей trigger получает переданные пропсы и класс */
  menu: (props: ComponentProps<"button">) => ReactNode;
}

export function SplitButton({ children, onClick, menu }: Props) {
  return (
    <div className="inline-flex">
      <Button onClick={onClick} className="rounded-r-none">
        {children}
      </Button>
      {menu({ className: "-ml-px rounded-l-none px-2" })}
    </div>
  );
}
