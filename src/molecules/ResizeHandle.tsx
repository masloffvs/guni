import { useRef } from "react";
import { cn } from "../lib/cn";

interface Props {
  label: string;
  /** Width of the resized box in px */
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  /** The resized box is to the right of the handle */
  reverse?: boolean;
  /** Double click */
  onReset?: () => void;
  className?: string;
}

/** Draggable border between two panels. Arrows resize by 16px (with Shift by 64px), Home and End go to the limits. */
export function ResizeHandle({ label, value, min, max, onChange, reverse, onReset, className }: Props) {
  const drag = useRef<{ x: number; value: number } | null>(null);
  const sign = reverse ? -1 : 1;
  const set = (next: number) => onChange(Math.round(Math.min(max, Math.max(min, next))));
  const stop = () => (drag.current = null);

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, value };
      }}
      onPointerMove={(e) => drag.current && set(drag.current.value + sign * (e.clientX - drag.current.x))}
      onPointerUp={stop}
      onLostPointerCapture={stop}
      onDoubleClick={onReset}
      onKeyDown={(e) => {
        const step = sign * (e.shiftKey ? 64 : 16);
        const next = { ArrowLeft: value - step, ArrowRight: value + step, Home: min, End: max }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        set(next);
      }}
      className={cn("group relative z-10 flex w-2 shrink-0 cursor-col-resize touch-none items-center justify-center outline-none select-none", className)}
    >
      <span className="bg-line group-hover:bg-primary group-focus-visible:bg-primary group-active:bg-primary h-full w-px" />
      <span className="bg-outline group-hover:bg-primary group-focus-visible:bg-primary group-active:bg-primary absolute h-8 w-1 rounded-full" />
    </div>
  );
}
