import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { BmEmptyState, EMPTY_COPY } from "./BmEmptyState";

export interface BmSearchInputProps {
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  size?: "md" | "lg";
  placeholder?: string;
  noResults?: boolean;
  className?: string;
  "aria-label"?: string;
}

export function BmSearchInput({ value, onChange, onClear, size = "md", placeholder = "Tìm kiếm", noResults, className, "aria-label": ariaLabel }: BmSearchInputProps) {
  return (
    <div className={className}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-bm-ink-muted" aria-hidden />
        <Input
          type="search"
          size={size}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-label={ariaLabel ?? placeholder}
          className={cn(
            "border border-input pl-10 pr-12 focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
          )}
        />
        {value && (
          <button
            type="button"
            aria-label="Xoá nội dung tìm kiếm"
            onClick={onClear}
            className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {noResults && <BmEmptyState {...EMPTY_COPY.schoolNotFound} expression="focus" className="mt-3" />}
    </div>
  );
}
