import { Loader2 } from "lucide-react";

export function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[240px] items-center justify-center px-4 py-10 text-slate-600"
      role="status"
      aria-label="Đang tải nội dung"
    >
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        <span>Đang tải nội dung...</span>
      </div>
    </div>
  );
}
