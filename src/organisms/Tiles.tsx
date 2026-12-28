import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { cn } from "../lib/cn";
import { useStored } from "../lib/useStored";
import { useMessages } from "../i18n";
import { ResizeHandle } from "../molecules/ResizeHandle";

export interface Tile {
  /** Sizes are remembered by it */
  id: string;
  title?: string;
  /** Width in px to start with. A tile without it takes the rest of the row and is not resized itself */
  size?: number;
  min?: number;
  max?: number;
  collapsible?: boolean;
  /** Buttons next to the title */
  actions?: ReactNode;
  content: ReactNode;
}

interface Props {
  tiles: Tile[];
  /** Remembers widths and collapsed tiles */
  storageKey?: string;
  /** Height and placement; the row is at least 24rem tall by default */
  className?: string;
}

/**
 * Row of panels with draggable borders, such as filters beside results. Each border resizes the neighbour that has a `size`
 * (the left one first). When the row itself is narrower than 36rem (a phone, or a side panel is open) the tiles stack.
 */
export function Tiles({ tiles, storageKey, className }: Props) {
  const t = useMessages();
  const [sizes, setSizes] = useStored<Record<string, number>>(storageKey && `${storageKey}:sizes`, {});
  const [hidden, setHidden] = useStored<string[]>(storageKey && `${storageKey}:collapsed`, []);
  const width = (tile: Tile) => sizes[tile.id] ?? tile.size!;
  const resize = (tile: Tile, size: number) => setSizes({ ...sizes, [tile.id]: size });
  const reset = (tile: Tile) => {
    const { [tile.id]: _, ...rest } = sizes;
    setSizes(rest);
  };
  const toggle = (id: string) => setHidden(hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id]);

  return (
    <div className={cn("@container flex min-h-96 flex-col overflow-auto", className)}>
      <div className="flex min-h-0 flex-1 @max-xl:flex-none @max-xl:flex-col">
        {tiles.map((tile, i) => {
          const collapsed = Boolean(tile.collapsible) && hidden.includes(tile.id);
          const next = tiles[i + 1];
          // the border after this tile
          const target = !next ? undefined : tile.size && !collapsed ? tile : next.size && !(next.collapsible && hidden.includes(next.id)) ? next : undefined;
          return (
            <Fragment key={tile.id}>
              {collapsed ? (
                <section aria-label={tile.title} className="flex shrink-0 flex-col items-center gap-2 px-1 py-2 @max-xl:flex-row">
                  {/* the arrow points where the panel will go: the last tile is mirrored */}
                  <IconButton icon={<Icon name="collapse" className={cn(!(i > 0 && !next) && "rotate-180")} />} label={t.expandPanel} aria-expanded={false} onClick={() => toggle(tile.id)} />
                  {tile.title && <span className="text-muted font-medium @xl:[writing-mode:vertical-rl]">{tile.title}</span>}
                </section>
              ) : (
                <section
                  aria-label={tile.title}
                  style={tile.size ? ({ "--tile": `${width(tile)}px`, "--tile-min": `${tile.min ?? 160}px` } as CSSProperties) : undefined}
                  className={cn("flex min-w-0 flex-col", tile.size ? "@xl:min-w-(--tile-min) @xl:shrink @xl:basis-(--tile)" : "flex-1 @xl:min-w-48")}
                >
                  {(tile.title || tile.actions || tile.collapsible) && (
                    <header className="flex min-h-10 items-center gap-2 px-3 py-1">
                      <h3 className="min-w-0 flex-1 truncate text-sm font-medium">{tile.title}</h3>
                      {tile.actions}
                      {tile.collapsible && (
                        <IconButton icon={<Icon name="collapse" className={cn(i > 0 && !next && "rotate-180")} />} label={t.collapsePanel} aria-expanded onClick={() => toggle(tile.id)} />
                      )}
                    </header>
                  )}
                  <div className="min-h-0 flex-1 overflow-auto px-3 pb-3">{tile.content}</div>
                </section>
              )}
              {target ? (
                <ResizeHandle
                  label={`${t.resize}: ${target.title ?? target.id}`}
                  value={width(target)}
                  min={target.min ?? 160}
                  max={target.max ?? 720}
                  reverse={target !== tile}
                  onChange={(size) => resize(target, size)}
                  onReset={() => reset(target)}
                  className="@max-xl:hidden"
                />
              ) : (
                next && <span className="bg-line w-px shrink-0 @max-xl:h-px @max-xl:w-auto" />
              )}
              {target && <span className="bg-line h-px shrink-0 @xl:hidden" />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
