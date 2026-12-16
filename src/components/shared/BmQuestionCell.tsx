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
        "relative inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-bm-ink text-base font-semibold bm-tabular cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2",
        hasFile ? "bg-bm-green-light text-bm-green-dark" : flagged ? "bg-bm-yellow-light text-bm-ink" : "bg-bm-white text-bm-ink",
        selected && "bg-bm-orange-light",
      )}
    >
      {number}
      {hasFile && (
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-bm-ink bg-bm-green text-bm-white"
        >
          <Check data-icon="check" className="h-3 w-3 stroke-[3]" />
        </span>
      )}
      {flagged && (
        <span
          aria-hidden="true"
          className="absolute -bottom-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-bm-ink bg-bm-yellow shadow-sm"
        >
          <Flag data-icon="flag" className="h-3 w-3 fill-bm-ink text-bm-ink" />
        </span>
      )}
    </button>
  );
}
