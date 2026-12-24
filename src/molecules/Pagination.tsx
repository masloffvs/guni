import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";

interface Props {
  /** Zero-based page number */
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
  previousLabel?: string;
  nextLabel?: string;
}

export function Pagination({ page, pageSize, total, onChange, previousLabel = "Previous", nextLabel = "Next" }: Props) {
  return (
    <div className="flex h-10 items-center justify-end gap-2 px-2">
      <span className="text-muted tabular-nums">
        {total ? page * pageSize + 1 : 0}–{Math.min(total, (page + 1) * pageSize)} of {total}
      </span>
      <IconButton icon={<Icon name="chevronLeft" />} label={previousLabel} disabled={page <= 0} onClick={() => onChange(page - 1)} />
      <IconButton icon={<Icon name="chevron" />} label={nextLabel} disabled={(page + 1) * pageSize >= total} onClick={() => onChange(page + 1)} />
    </div>
  );
}
