import { Check, Flag } from "lucide-react";
import { cn } from "@/lib/utils";

export type BmQuestionCellProps = {
  number: number;
  hasFile?: boolean;
  flagged?: boolean;
  selected?: boolean;
  onClick?: () => void;
};

export function BmQuestionCell({ number, hasFile = false, flagged = false, selected = false, onClick }: BmQuestionCellProps) {
  const label = `Câu ${number}, ${hasFile ? "đã tải bài" : "chưa tải bài"}${flagged ? ", đã đánh dấu" : ""}`;
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-bm-muc text-base font-semibold bm-tabular cursor-pointer focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2",
        hasFile ? "bg-bm-la-nhat text-bm-la-dam" : "bg-bm-trang text-bm-muc",
        selected && "bg-bm-cam-nhat",
      )}
    >
      {number}
      {hasFile && <Check data-icon="check" aria-hidden="true" className="absolute -right-1 -top-1 h-4 w-4 text-bm-la" />}
      {flagged && <Flag data-icon="flag" aria-hidden="true" className="absolute -bottom-1 -right-1 h-4 w-4 text-bm-vang-dam" />}
    </button>
  );
}
