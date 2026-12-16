import { Lock, Play, TriangleAlert } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { useHandwritingFont } from "@/hooks/useHandwritingFont";
import { cn } from "@/lib/utils";

export type BmVideoState = "idle" | "playing" | "paused" | "error" | "locked";

export interface BmVideoFrameProps {
  state: BmVideoState;
  /** Player slot (existing VideoPlayer), rendered for playing/paused. */
  children?: React.ReactNode;
  onPlay?: () => void;
  onRetry?: () => void;
  className?: string;
}

export function BmVideoFrame({ state, children, onPlay, onRetry, className }: BmVideoFrameProps) {
  useHandwritingFont();
  return (
    <div className={className}>
      <AspectRatio ratio={16 / 9}>
        <div className="relative h-full w-full overflow-hidden rounded-card border-2 border-bm-ink bg-bm-chalkboard bm-on-dark font-hand text-bm-chalk">
          {(state === "playing" || state === "paused") && <div className="h-full w-full">{children}</div>}
          {state !== "playing" && state !== "paused" && (
            <div className={cn("absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center")}>
              {state === "idle" && (
                <button
                  type="button"
                  aria-label="Phát video"
                  onClick={onPlay}
                  className="inline-flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-bm-chalk transition-colors hover:bg-bm-chalk/10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
                >
                  <Play className="h-7 w-7" aria-hidden />
                </button>
              )}
              {state === "locked" && (
                <>
                  <Lock className="h-8 w-8" aria-hidden />
                  <p className="font-hand text-xl">Mở khoá để xem</p>
                </>
              )}
              {state === "error" && (
                <>
                  <TriangleAlert className="h-8 w-8" aria-hidden />
                  <p className="font-hand text-lg">Không tải được video. Kiểm tra kết nối mạng rồi bấm Thử lại.</p>
                  <Button variant="secondary" size="sm" onClick={onRetry}>Thử lại</Button>
                </>
              )}
            </div>
          )}
        </div>
      </AspectRatio>
    </div>
  );
}
