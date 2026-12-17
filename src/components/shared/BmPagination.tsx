import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface BmPaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

function buildPageList(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push("ellipsis");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < total - 1) items.push("ellipsis");
  items.push(total);
  return items;
}

export function BmPagination({
  page,
  totalPages,
  totalItems,
  itemLabel = "mục",
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  className,
}: BmPaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);
  if (safeTotalPages <= 1 && !onPageSizeChange) return null;

  const pages = buildPageList(page, safeTotalPages);

  return (
    <nav
      aria-label="Phân trang"
      className={cn(
        "pt-3 border-t border-bm-line flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-3 text-xs text-bm-ink-muted bm-tabular">
        <span>
          Trang <strong className="text-bm-ink">{page}</strong> / {safeTotalPages} •{" "}
          <strong className="text-bm-ink">{totalItems}</strong> {itemLabel}
        </span>

        {pageSize && pageSizeOptions && onPageSizeChange && (
          <Select
            value={String(pageSize)}
            onValueChange={(v) => onPageSizeChange(Number(v))}
          >
            <SelectTrigger
              aria-label="Số mục mỗi trang"
              className="h-8 min-h-[32px] w-[108px] rounded-lg border border-bm-line bg-bm-white text-xs font-semibold text-bm-ink"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size} / trang
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {safeTotalPages > 1 && (
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            aria-label="Trang trước"
            disabled={page <= 1}
            onClick={() => onPageChange(Math.max(1, page - 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bm-line bg-bm-white text-bm-ink hover:bg-bm-orange-light/70 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors duration-150"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          {pages.map((item, idx) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-1.5 text-xs font-semibold text-bm-ink-muted select-none"
                aria-hidden="true"
              >
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-label={`Trang ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onPageChange(item)}
                className={cn(
                  "inline-flex h-9 min-w-9 px-2.5 items-center justify-center rounded-lg text-xs sm:text-sm font-semibold bm-tabular cursor-pointer transition-colors duration-150",
                  item === page
                    ? "bg-bm-ink text-bm-white"
                    : "text-bm-ink-muted hover:bg-bm-orange-light/70 hover:text-bm-ink",
                )}
              >
                {item}
              </button>
            ),
          )}

          <button
            type="button"
            aria-label="Trang sau"
            disabled={page >= safeTotalPages}
            onClick={() => onPageChange(Math.min(safeTotalPages, page + 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bm-line bg-bm-white text-bm-ink hover:bg-bm-orange-light/70 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors duration-150"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </nav>
  );
}
