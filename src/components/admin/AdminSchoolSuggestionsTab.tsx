
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, PlusCircle, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminListCard } from "@/components/admin/AdminListCard";
import {
  fetchAdminSchoolSuggestions,
  updateSchoolSuggestionStatus,
  type SchoolSuggestion,
  type SuggestionStatus,
} from "@/lib/api/schools";

interface AdminSchoolSuggestionsTabProps {
  onCreateSchoolFromSuggestion: (suggestion: SchoolSuggestion) => void;
}

const STATUS_BADGE: Record<
  SuggestionStatus,
  { label: string; variant: "default" | "secondary" | "outline" }
> = {
  pending: { label: "Chờ xử lý", variant: "default" },
  approved: { label: "Đã thêm trường", variant: "secondary" },
  dismissed: { label: "Đã bỏ qua", variant: "outline" },
};

export default function AdminSchoolSuggestionsTab({
  onCreateSchoolFromSuggestion,
}: AdminSchoolSuggestionsTabProps) {
  const queryClient = useQueryClient();

  const suggestionsQuery = useQuery({
    queryKey: ["admin", "school-suggestions"],
    queryFn: fetchAdminSchoolSuggestions,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: SuggestionStatus }) =>
      updateSchoolSuggestionStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "school-suggestions"] });
      toast.success("Đã cập nhật trạng thái đề xuất.");
    },
    onError: () => toast.error("Không cập nhật được trạng thái."),
  });

  const items = suggestionsQuery.data ?? [];

  return (
    <div className="space-y-4">
      <p className="text-sm text-bm-ink-muted">
        Các trường do học sinh đề xuất khi tìm chưa thấy. Bấm <strong>Tạo trường</strong> để mở nhanh form thêm trường.
      </p>

      <AdminListCard
        filters={null}
        totalLabel={`${items.length} đề xuất`}
        footer={null}
      >
        {suggestionsQuery.isLoading ? (
          <div className="space-y-2 p-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-sm text-bm-ink-muted">
            Chưa có đề xuất thêm trường nào từ học sinh.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tên trường đề xuất</TableHead>
                <TableHead>Tỉnh, thành phố</TableHead>
                <TableHead>Ghi chú</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => {
                const badge = STATUS_BADGE[item.status] ?? STATUS_BADGE.pending;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-semibold text-bm-ink">
                      {item.school_name}
                    </TableCell>
                    <TableCell>{item.province_name || "—"}</TableCell>
                    <TableCell className="max-w-xs truncate text-xs text-bm-ink-muted">
                      {item.note || "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {item.status === "pending" ? (
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            size="sm"
                            onClick={() => onCreateSchoolFromSuggestion(item)}
                          >
                            <PlusCircle className="mr-1 h-4 w-4" />
                            Tạo trường
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              statusMutation.mutate({ id: item.id, status: "dismissed" })
                            }
                          >
                            <X className="mr-1 h-4 w-4" />
                            Bỏ qua
                          </Button>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-bm-ink-muted">
                          <Check className="h-3.5 w-3.5" />
                          Đã xử lý
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </AdminListCard>
    </div>
  );
}
