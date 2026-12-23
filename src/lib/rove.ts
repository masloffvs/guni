import type { KeyboardEvent } from "react";

/** Стрелки, Home и End перемещают фокус между элементами, подходящими под selector. */
export function rove(event: KeyboardEvent<HTMLElement>, selector: string, axis: "x" | "y" = "y") {
  const [prev, next] = axis === "y" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
  if (![prev, next, "Home", "End"].includes(event.key)) return;
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>(selector)].filter((el) => !el.matches(":disabled"));
  if (!items.length) return;
  event.preventDefault();
  const at = items.indexOf(document.activeElement as HTMLElement);
  const to =
    event.key === "Home" ? 0
    : event.key === "End" ? items.length - 1
    : event.key === next ? (at + 1) % items.length
    : (at <= 0 ? items.length : at) - 1;
  items[to]!.focus();
}
