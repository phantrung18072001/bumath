import { Loader2 } from "lucide-react";

export function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[240px] items-center justify-center bg-bm-surface px-4 py-10 text-bm-ink"
      role="status"
      aria-label="Đang tải nội dung"
    >
      <div className="flex items-center gap-2 rounded-full border border-bm-line bg-bm-white px-4 py-2 text-sm text-bm-ink">
        <Loader2 className="h-4 w-4 animate-spin text-bm-orange-dark" aria-hidden="true" />
        <span>Đang tải nội dung...</span>
      </div>
    </div>
  );
}
