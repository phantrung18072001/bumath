import { Loader2 } from "lucide-react";

export function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[240px] items-center justify-center bg-bm-nen px-4 py-10 text-bm-muc"
      role="status"
      aria-label="Đang tải nội dung"
    >
      <div className="flex items-center gap-2 rounded-full border border-bm-vien bg-bm-trang px-4 py-2 text-sm text-bm-muc">
        <Loader2 className="h-4 w-4 animate-spin text-bm-cam-dam" aria-hidden="true" />
        <span>Đang tải nội dung...</span>
      </div>
    </div>
  );
}
