import { Abu } from "./Abu";
import { abuForRatio } from "./abu";
import { RatioBar } from "@/components/ui/progress";
import { useHandwritingFont } from "@/hooks/useHandwritingFont";
import { cn } from "@/lib/utils";

export type BmScoreSlipProps = {
  ratio: number;
  scoreLabel: string;
  comment?: string;
  title?: string;
  className?: string;
};

const TINT = { do: "bg-bm-do-nhat", cam: "bg-bm-cam-nhat", vang: "bg-bm-vang-nhat", la: "bg-bm-la-nhat" } as const;

export function BmScoreSlip({ ratio, scoreLabel, comment, title, className }: BmScoreSlipProps) {
  useHandwritingFont();
  const r = Math.min(100, Math.max(0, ratio));
  const tier = r < 50 ? "do" : r < 65 ? "cam" : r < 80 ? "vang" : "la";
  return (
    <article data-tier={tier} className={cn("rounded-card border-2 border-bm-muc p-6 shadow-hard-m", TINT[tier], className)}>
      {title && <h3 className="mb-3 font-display text-lg font-bold">{title}</h3>}
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-bm-muc-do bg-bm-trang px-2 text-center font-hand text-[28px] leading-none whitespace-nowrap text-bm-muc-do">
          {scoreLabel}
        </div>
        <Abu expression={abuForRatio(r)} size={104} />
      </div>
      <RatioBar value={r} className="mt-3" />
      {comment && <p className="mt-4 font-hand text-[20px] leading-[1.3] text-bm-muc-do">{comment}</p>}
    </article>
  );
}
