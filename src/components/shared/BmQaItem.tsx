import { CheckCircle2, Clock, FileText } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface BmQaItemProps {
  author: string;
  own?: boolean;
  body: string;
  status: "pending" | "answered";
  attachmentName?: string;
  timeLabel?: string;
  className?: string;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const last = parts[parts.length - 1][0];
  const first = parts.length > 1 ? parts[0][0] : "";
  return (first + last).toUpperCase();
}

export function BmQaItem({ author, own, body, status, attachmentName, timeLabel, className }: BmQaItemProps) {
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <Avatar>
        <AvatarFallback>{initials(author)}</AvatarFallback>
      </Avatar>
      <div className={cn("min-w-0 flex-1 rounded-card border p-4", own ? "bg-bm-orange-light border-bm-orange-dark" : "bg-bm-white border-bm-line")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-semibold text-bm-ink">{author}</span>
          {timeLabel && <span className="text-[13px] text-bm-ink-muted">{timeLabel}</span>}
        </div>
        <p className="mt-1 text-base text-bm-ink">{body}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {attachmentName && (
            <span className="inline-flex items-center gap-1 rounded-full border border-bm-line bg-bm-gray px-2 py-0.5 text-[13px] text-bm-ink">
              <FileText className="h-3.5 w-3.5" aria-hidden />
              {attachmentName}
            </span>
          )}
          {status === "pending" ? (
            <Badge variant="yellow"><Clock className="h-3.5 w-3.5" aria-hidden />Chờ giải đáp</Badge>
          ) : (
            <Badge variant="green"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden />Đã giải đáp</Badge>
          )}
        </div>
      </div>
    </div>
  );
}
