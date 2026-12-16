import { Abu, type AbuProps } from "@/components/shared/Abu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const EMPTY_COPY = {
  noScore: {
    title: "Bạn chưa có điểm nào",
    description: "Làm bài thi thử đầu tiên, điểm của bạn sẽ hiện ở đây.",
    actionLabel: "Xem đề thi",
  },
  noQuestion: {
    title: "Chưa có câu hỏi nào",
    description: "Bạn thắc mắc chỗ nào trong bài? Hãy gửi câu hỏi cho trợ giảng.",
    actionLabel: "Gửi câu hỏi",
  },
  schoolNotFound: {
    title: "Không tìm thấy trường",
    description: "Kiểm tra lại chính tả hoặc thử gõ tên ngắn hơn, ví dụ: ams.",
    actionLabel: undefined as string | undefined,
  },
  noExamMatch: {
    title: "Không có đề khớp bộ lọc",
    description: "Bỏ bớt bộ lọc để xem thêm đề.",
    actionLabel: "Xoá bộ lọc",
  },
} as const;

export interface BmEmptyStateProps {
  expression?: AbuProps["expression"];
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function BmEmptyState({ expression = "welcome", title, description, actionLabel, onAction, className }: BmEmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3 rounded-card border border-bm-line bg-bm-white p-6 text-center", className)}>
      <Abu expression={expression} size={104} />
      <h3 className="font-display text-[22px] font-bold text-bm-ink">{title}</h3>
      {description && <p className="text-sm text-bm-ink-muted bm-prose">{description}</p>}
      {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}
