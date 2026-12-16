import { CheckCircle2, Circle, Lock, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type BmLessonState = "learned" | "watching" | "unwatched" | "locked";

export interface BmLessonRowProps {
  title: string;
  kind: "long" | "short";
  state: BmLessonState;
  durationLabel?: string;
  onClick?: () => void;
  className?: string;
}

const STATE_LABEL: Record<BmLessonState, string> = {
  learned: "Đã học",
  watching: "Đang xem",
  unwatched: "Chưa học",
  locked: "Đã khoá",
};

export function BmLessonRow({ title, kind, state, durationLabel, onClick, className }: BmLessonRowProps) {
  const icon =
    state === "learned" ? <CheckCircle2 className="h-5 w-5 shrink-0 text-bm-green" aria-hidden /> :
    state === "watching" ? <PlayCircle className="h-5 w-5 shrink-0 text-bm-orange-dark" aria-hidden /> :
    state === "locked" ? <Lock className="h-5 w-5 shrink-0 text-bm-orange-dark" aria-hidden /> :
    <Circle className="h-5 w-5 shrink-0 text-bm-ink-muted" aria-hidden />;
  return (
    <button
      type="button"
      aria-disabled={state === "locked"}
      onClick={state === "locked" ? undefined : onClick}
      className={cn(
        "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-bm-ink cursor-pointer transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
        state === "watching" && "bg-bm-orange-light",
        state === "locked" && "cursor-not-allowed",
        className,
      )}
    >
      {icon}
      <span className="min-w-0 flex-1 text-base">{title}</span>
      <Badge variant="gray">{kind === "long" ? "Video dài" : "Video ngắn"}</Badge>
      {durationLabel && <span className="text-sm bm-tabular text-bm-ink-muted">{durationLabel}</span>}
      <span className="text-[13px] font-semibold">{STATE_LABEL[state]}</span>
    </button>
  );
}
