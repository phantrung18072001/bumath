import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Abu } from "@/components/shared/Abu";
import { BmScoreSlip } from "@/components/shared/BmScoreSlip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { AbuExpression } from "@/components/shared/abu";
import {
  DEFAULT_SCORE_THRESHOLDS,
  fetchScoreThresholds,
  formatThresholdHeadline,
  resetScoreThresholdsToDefault,
  resolveThresholdForRatio,
  updateScoreThresholds,
  type ScoreThreshold,
  type ScoreThresholdTier,
} from "@/lib/api/score-thresholds";
import { formatPercent } from "@/lib/theme/format";
import { cn } from "@/lib/utils";

const ABU_EXPRESSION_OPTIONS: Array<{ value: AbuExpression; label: string }> = [
  { value: "encourage", label: "Buộc khăn cố lên" },
  { value: "focus", label: "Đeo kính cầm bút" },
  { value: "excited", label: "Mắt long lanh" },
  { value: "celebrate", label: "Đội vương miện, pháo giấy" },
  { value: "welcome", label: "Vẫy tay chào" },
];

const TIER_RANGE_LABEL: Record<ScoreThresholdTier, string> = {
  red: "Dưới 50%",
  orange: "Từ 50% đến dưới 65%",
  yellow: "Từ 65% đến dưới 80%",
  green: "Từ 80% đến 100%",
};

const SAMPLE_RATIOS = [34.2, 62.8, 72.5, 85.7] as const;

export default function ThresholdsAdminPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [drafts, setDrafts] = useState<ScoreThreshold[]>([...DEFAULT_SCORE_THRESHOLDS]);
  const [isDirty, setIsDirty] = useState(false);
  const [previewRatio, setPreviewRatio] = useState<number>(62.8);
  const [previewTrack, setPreviewTrack] = useState<"specialized" | "regular">("specialized");

  const { data: thresholds, isLoading, isError } = useQuery({
    queryKey: ["score-thresholds"],
    queryFn: fetchScoreThresholds,
  });

  useEffect(() => {
    if (thresholds && thresholds.length > 0) {
      setDrafts(thresholds);
      setIsDirty(false);
    }
  }, [thresholds]);

  const saveMutation = useMutation({
    mutationFn: () =>
      updateScoreThresholds(
        drafts.map((d) => ({
          tier: d.tier,
          label: d.label,
          abu_expression: d.abu_expression,
          advice: d.advice,
          headline_specialized: d.headline_specialized,
          headline_regular: d.headline_regular,
        })),
        user?.id ?? null,
      ),
    onSuccess: (updated) => {
      setDrafts(updated);
      setIsDirty(false);
      queryClient.setQueryData(["score-thresholds"], updated);
      toast.success("Đã lưu cấu hình ngưỡng màu và mẫu câu.");
    },
    onError: () => {
      toast.error("Không thể lưu cấu hình. Vui lòng thử lại.");
    },
  });

  const resetMutation = useMutation({
    mutationFn: () => resetScoreThresholdsToDefault(user?.id ?? null),
    onSuccess: (updated) => {
      setDrafts(updated);
      setIsDirty(false);
      queryClient.setQueryData(["score-thresholds"], updated);
      toast.success("Đã khôi phục mặc định theo §5.2.");
    },
    onError: () => {
      toast.error("Không thể khôi phục mặc định.");
    },
  });

  function updateTier(
    tier: ScoreThresholdTier,
    patch: Partial<Pick<ScoreThreshold, "label" | "abu_expression" | "advice" | "headline_specialized" | "headline_regular">>,
  ) {
    setDrafts((prev) =>
      prev.map((item) => (item.tier === tier ? { ...item, ...patch } : item)),
    );
    setIsDirty(true);
  }

  function handleSave() {
    for (const item of drafts) {
      if (
        !item.label.trim() ||
        !item.advice.trim() ||
        !item.headline_specialized.trim() ||
        !item.headline_regular.trim()
      ) {
        toast.error(`Vui lòng điền đủ nhãn, câu khuyên và mẫu câu cho mức "${TIER_RANGE_LABEL[item.tier]}".`);
        return;
      }
    }
    saveMutation.mutate();
  }

  const activePreviewTier = resolveThresholdForRatio(previewRatio, drafts);
  const resolvedHeadline = formatThresholdHeadline(
    previewTrack === "specialized"
      ? activePreviewTier.headline_specialized
      : activePreviewTier.headline_regular,
    previewRatio,
  );

  return (
    <div className="space-y-6">
      <header className="rounded-card border-2 border-bm-ink bg-bm-white p-5 shadow-hard-s flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-bm-ink">
            Ngưỡng màu và mẫu câu
          </h1>
          <p className="text-sm text-bm-ink-muted">
            Cấu hình nhãn, biểu cảm mèo Abu, lời khuyên và mẫu câu thông báo cho 4 ngưỡng tỉ lệ đỗ (§5.2). Mốc phần trăm và cặp màu tương phản được giữ cố định theo chuẩn WCAG.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="outline" disabled={resetMutation.isPending}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Khôi phục mặc định
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Khôi phục cấu hình mặc định?</AlertDialogTitle>
                <AlertDialogDescription>
                  Toàn bộ nhãn, biểu cảm và mẫu câu sẽ trở về giá trị chuẩn §5.2 ban đầu.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Huỷ</AlertDialogCancel>
                <AlertDialogAction onClick={() => resetMutation.mutate()}>
                  Khôi phục
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button
            type="button"
            onClick={handleSave}
            disabled={!isDirty || saveMutation.isPending}
          >
            {saveMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            Lưu cấu hình
          </Button>
        </div>
      </header>

      {isError && (
        <div className="rounded-card border-2 border-bm-red-dark bg-bm-red-light p-4 text-sm font-semibold text-bm-red-dark">
          Không tải được cấu hình ngưỡng màu từ máy chủ. Đang hiển thị giá trị mặc định.
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5">
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-card" />
            ))}
          </div>
          <Skeleton className="h-96 rounded-card" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5 items-start">
          <div className="space-y-4">
            {drafts.map((item) => (
              <section
                key={item.tier}
                aria-label={TIER_RANGE_LABEL[item.tier]}
                className="rounded-card border-2 border-bm-ink bg-bm-white p-5 shadow-hard-s space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-bm-line">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex items-center rounded-full border-2 border-bm-ink px-3 py-1 text-xs font-extrabold"
                      style={{ backgroundColor: item.bg_hex, color: item.text_hex }}
                    >
                      {TIER_RANGE_LABEL[item.tier]}
                    </span>
                    <span className="text-xs font-semibold text-bm-ink-muted">
                      Mốc &amp; màu khoá chuẩn WCAG
                    </span>
                  </div>
                  <Abu expression={item.abu_expression} size={44} headOnly />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor={`label-${item.tier}`} className="text-sm font-bold mb-1.5 block">
                      Nhãn mức
                    </Label>
                    <Input
                      id={`label-${item.tier}`}
                      value={item.label}
                      onChange={(e) => updateTier(item.tier, { label: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor={`abu-${item.tier}`} className="text-sm font-bold mb-1.5 block">
                      Biểu cảm mèo Abu
                    </Label>
                    <Select
                      value={item.abu_expression}
                      onValueChange={(v) =>
                        updateTier(item.tier, { abu_expression: v as AbuExpression })
                      }
                    >
                      <SelectTrigger id={`abu-${item.tier}`} className="min-h-[44px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ABU_EXPRESSION_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor={`advice-${item.tier}`} className="text-sm font-bold mb-1.5 block">
                      Câu khuyên hiển thị
                    </Label>
                    <Textarea
                      id={`advice-${item.tier}`}
                      rows={2}
                      value={item.advice}
                      onChange={(e) => updateTier(item.tier, { advice: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor={`spec-${item.tier}`} className="text-sm font-bold mb-1.5 block">
                      Mẫu câu (Chuyên Toán)
                    </Label>
                    <Input
                      id={`spec-${item.tier}`}
                      value={item.headline_specialized}
                      onChange={(e) =>
                        updateTier(item.tier, { headline_specialized: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor={`reg-${item.tier}`} className="text-sm font-bold mb-1.5 block">
                      Mẫu câu (Toán thường)
                    </Label>
                    <Input
                      id={`reg-${item.tier}`}
                      value={item.headline_regular}
                      onChange={(e) =>
                        updateTier(item.tier, { headline_regular: e.target.value })
                      }
                    />
                  </div>
                </div>

                <p className="text-xs text-bm-ink-muted">
                  Dùng <code className="rounded bg-bm-gray px-1 py-0.5 font-mono">{"{ratio}"}</code> để chèn tỉ lệ đỗ (ví dụ: 62,8).
                </p>
              </section>
            ))}
          </div>

          {/* Sticky Live Preview */}
          <aside className="rounded-card border-2 border-bm-ink bg-bm-white p-5 shadow-hard-s space-y-4 lg:sticky lg:top-6">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-extrabold text-bm-ink">
                Xem trước phiếu báo điểm
              </h2>
              <p className="text-xs text-bm-ink-muted">
                Chọn thử mức tỉ lệ và hệ ôn thi để kiểm tra câu chữ thực tế.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SAMPLE_RATIOS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setPreviewRatio(r)}
                  className={cn(
                    "min-h-[44px] px-3 rounded-ctl border-2 text-sm font-bold bm-tabular transition-colors",
                    previewRatio === r
                      ? "border-bm-ink bg-bm-orange text-bm-ink shadow-hard-s"
                      : "border-bm-line bg-bm-surface text-bm-ink hover:bg-bm-orange-light",
                  )}
                >
                  {formatPercent(r)}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPreviewTrack("specialized")}
                className={cn(
                  "min-h-[44px] px-3 rounded-ctl border-2 text-sm font-bold transition-colors",
                  previewTrack === "specialized"
                    ? "border-bm-ink bg-bm-ink text-bm-white"
                    : "border-bm-line bg-bm-surface text-bm-ink",
                )}
              >
                Chuyên Toán
              </button>
              <button
                type="button"
                onClick={() => setPreviewTrack("regular")}
                className={cn(
                  "min-h-[44px] px-3 rounded-ctl border-2 text-sm font-bold transition-colors",
                  previewTrack === "regular"
                    ? "border-bm-ink bg-bm-ink text-bm-white"
                    : "border-bm-line bg-bm-surface text-bm-ink",
                )}
              >
                Toán thường
              </button>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center rounded-full border border-bm-ink px-3 py-0.5 text-xs font-extrabold"
                  style={{
                    backgroundColor: activePreviewTier.bg_hex,
                    color: activePreviewTier.text_hex,
                  }}
                >
                  {activePreviewTier.label}
                </span>
                <span className="text-xs font-semibold text-bm-ink-muted bm-tabular">
                  Tỉ lệ mẫu: {formatPercent(previewRatio)}
                </span>
              </div>

              <BmScoreSlip
                ratio={previewRatio}
                scoreLabel="5,5"
                title={resolvedHeadline}
                comment={activePreviewTier.advice}
              />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
