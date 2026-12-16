import { useEffect, useState } from "react";
import { Clock, TriangleAlert, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export type BmExamClockProps = {
  remainingSeconds: number;
  uploadWindow?: boolean;
  className?: string;
};

type Phase = "normal" | "last5" | "upload";

const PHASE_CLASS: Record<Phase, string> = {
  normal: "bg-bm-white text-bm-ink",
  last5: "bg-bm-red-light text-bm-red-dark",
  upload: "bg-bm-yellow-light text-bm-yellow-dark",
};
const PHASE_LABEL: Record<Phase, string> = { normal: "", last5: "5 phút cuối", upload: "Tải bài lên" };
const ANNOUNCE: Record<Phase, string> = { normal: "", last5: "Còn 5 phút", upload: "Còn 10 phút để tải bài lên" };

export function formatClock(total: number): string {
  const s = Math.max(0, Math.floor(total));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

export function BmExamClock({ remainingSeconds, uploadWindow = false, className }: BmExamClockProps) {
  const phase: Phase = uploadWindow ? "upload" : remainingSeconds <= 300 ? "last5" : "normal";
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    setAnnouncement(ANNOUNCE[phase]);
  }, [phase]);
  const Icon = phase === "upload" ? Upload : phase === "last5" ? TriangleAlert : Clock;
  return (
    <div className={cn("relative inline-flex items-center gap-2 rounded-lg border-2 border-bm-ink px-3 py-2 font-semibold", PHASE_CLASS[phase], className)} data-phase={phase}>
      <Icon className="h-5 w-5" aria-hidden="true" />
      <span className="bm-tabular text-xl">{formatClock(remainingSeconds)}</span>
      {PHASE_LABEL[phase] && <span className="text-sm">{PHASE_LABEL[phase]}</span>}
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
