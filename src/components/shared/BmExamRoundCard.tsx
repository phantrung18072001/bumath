import { Award, CheckCircle2, Clock, CircleDot, Lock, Pencil, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type ExamRoundState = "upcoming" | "open" | "inProgress" | "submitted" | "scored" | "lockedByTuition";

const STATE_MAP: Record<ExamRoundState, { text: string; variant: "gray" | "orange" | "yellow" | "green" | "ink" | "red"; Icon: LucideIcon }> = {
  upcoming: { text: "Sắp mở", variant: "gray", Icon: Clock },
  open: { text: "Đang mở", variant: "orange", Icon: CircleDot },
  inProgress: { text: "Đang làm bài", variant: "yellow", Icon: Pencil },
  submitted: { text: "Đã nộp", variant: "green", Icon: CheckCircle2 },
  scored: { text: "Đã có điểm", variant: "ink", Icon: Award },
  lockedByTuition: { text: "Tạm khoá", variant: "red", Icon: Lock },
};

export type BmExamRoundCardProps = {
  title: string;
  state: ExamRoundState;
  dateLabel?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function BmExamRoundCard({ title, state, dateLabel, actionLabel, onAction, className }: BmExamRoundCardProps) {
  const { text, variant, Icon } = STATE_MAP[state];
  return (
    <Card variant={state === "open" ? "emphasis" : "normal"} className={cn("p-6", className)}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold">{title}</h3>
        <Badge variant={variant} className="shrink-0">
          <Icon className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
          {text}
        </Badge>
      </div>
      {dateLabel && <p className="mt-2 text-sm text-bm-ink-muted bm-tabular">{dateLabel}</p>}
      {state === "lockedByTuition" && (
        <p className="mt-3 flex items-center gap-2 text-sm text-bm-orange-dark">
          <Lock className="h-4 w-4" aria-hidden="true" />
          Hoàn thành học phí đợt này để mở đề.
        </p>
      )}
      {actionLabel && (
        <Button className="mt-4" disabled={state === "upcoming" || state === "lockedByTuition"} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}
