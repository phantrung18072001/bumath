import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        "rounded-card border-2 border-bm-ink bg-bm-white px-4 py-3 shadow-hard-s flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-bm-ink-muted bm-tabular">
        <span>
          Trang <strong className="text-bm-ink">{page}</strong> / {safeTotalPages} • Tổng{" "}
          <strong className="text-bm-ink">{totalItems}</strong> {itemLabel}
        </span>

        {pageSize && pageSizeOptions && onPageSizeChange && (
          <div className="flex items-center gap-2">
            <span>Hiển thị</span>
            <Select
              value={String(pageSize)}
              onValueChange={(v) => onPageSizeChange(Number(v))}
            >
              <SelectTrigger aria-label="Số mục mỗi trang" className="h-9 min-h-[36px] w-[84px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {safeTotalPages > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Trang trước"
            disabled={page <= 1}
            onClick={() => onPageChange(Math.max(1, page - 1))}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xs:inline">Trước</span>
          </Button>

          {pages.map((item, idx) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-2 text-sm font-bold text-bm-ink-muted select-none"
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
                  "min-h-[44px] min-w-[44px] px-3 rounded-ctl border-2 text-sm font-bold bm-tabular transition-colors",
                  item === page
                    ? "border-bm-ink bg-bm-ink text-bm-white"
                    : "border-bm-ink bg-bm-white text-bm-ink hover:bg-bm-orange-light shadow-hard-s bm-press",
                )}
              >
                {item}
              </button>
            ),
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Trang sau"
            disabled={page >= safeTotalPages}
            onClick={() => onPageChange(Math.min(safeTotalPages, page + 1))}
          >
            <span className="hidden xs:inline">Sau</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      )}
    </nav>
  );
}
