import { CalendarClock, CheckCircle2, TriangleAlert } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export type BmDayBarProps = {
  totalDays?: number;
  daysUsed: number;
  complete?: boolean;
  className?: string;
};

export function BmDayBar({ totalDays = 20, daysUsed, complete = false, className }: BmDayBarProps) {
  const pct = Math.min(100, Math.round((daysUsed / totalDays) * 100));
  const state = complete ? "complete" : daysUsed > totalDays ? "overdue" : "ok";
  const value = complete ? 100 : pct;
  const Icon = state === "complete" ? CheckCircle2 : state === "overdue" ? TriangleAlert : CalendarClock;
  const text = state === "complete" ? "Đã đủ" : state === "overdue" ? `Quá hạn ${daysUsed - totalDays} ngày` : `Còn ${totalDays - daysUsed} ngày`;
  const textColor = state === "complete" ? "text-bm-green-dark" : state === "overdue" ? "text-bm-red-dark" : "text-bm-ink";
  return (
    <div data-state={state} className={cn("w-full", className)}>
      <Progress
        value={value}
        role="progressbar"
        aria-label={`Tiến độ ${totalDays} ngày`}
        className={cn("h-3 border border-bm-line", state === "overdue" ? "[&>div]:bg-bm-red" : state === "complete" ? "[&>div]:bg-bm-green" : "[&>div]:bg-bm-orange")}
      />
      <p className={cn("mt-2 flex items-center gap-1.5 bm-tabular text-sm font-semibold", textColor)}>
        <Icon className="h-4 w-4" aria-hidden="true" />
        {text}
      </p>
    </div>
  );
}
