import { useRef, type PointerEvent } from "react";

interface Point {
  x: number;
  y: number;
}

interface Props {
  src: string;
  alt: string;
  /** Координаты в пикселях самой картинки */
  onClick: (point: Point) => void;
  onDrag: (from: Point, to: Point) => void;
}

/** Снимок удалённой страницы: клик и перетаскивание переводятся в её координаты. */
export function RemoteScreen({ src, alt, onClick, onDrag }: Props) {
  const start = useRef<Point | null>(null);
  const point = (e: PointerEvent<HTMLImageElement>): Point => {
    const image = e.currentTarget;
    const box = image.getBoundingClientRect();
    return {
      x: Math.max(0, Math.round(((e.clientX - box.left) / box.width) * image.naturalWidth)),
      y: Math.max(0, Math.round(((e.clientY - box.top) / box.height) * image.naturalHeight)),
    };
  };
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className="border-line w-full cursor-pointer touch-none rounded-xl border select-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = point(e);
      }}
      onPointerUp={(e) => {
        const from = start.current;
        start.current = null;
        if (!from) return;
        const to = point(e);
        if (Math.hypot(to.x - from.x, to.y - from.y) > 8) onDrag(from, to);
        else onClick(to);
      }}
    />
  );
}
