import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";
import { formatPercent, ratioLabel } from "@/lib/theme/format";

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    value={value}
    className={cn("relative h-4 w-full overflow-hidden rounded-full bg-bm-gray", className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

const SEGMENTS = [
  { key: "red", width: "50%", color: "bg-bm-red" },
  { key: "orange", width: "15%", color: "bg-bm-orange" },
  { key: "yellow", width: "15%", color: "bg-bm-yellow" },
  { key: "green", width: "20%", color: "bg-bm-green" },
];

interface RatioBarProps {
  value: number;
  className?: string;
  id?: string;
}

const RatioBar = ({ value, className, id }: RatioBarProps) => {
  const autoId = React.useId();
  const descId = id ?? `ratio-${autoId}`;
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-describedby={descId}
      className={cn("relative w-full", className)}
    >
      <div className="flex h-4 w-full overflow-hidden rounded-full border-2 border-bm-ink">
        {SEGMENTS.map((s) => (
          <div key={s.key} data-segment={s.key} className={s.color} style={{ width: s.width }} />
        ))}
      </div>
      <span
        data-needle
        aria-hidden
        className="absolute -top-1 h-6 w-1 -translate-x-1/2 rounded-full bg-bm-ink"
        style={{ left: `${clamped}%` }}
      />
      <p id={descId} className="mt-2 text-sm text-bm-ink bm-tabular">
        {formatPercent(clamped)} · {ratioLabel(clamped)}
      </p>
    </div>
  );
};

export { Progress, RatioBar };
