import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Download, FileText, Lock, ZoomIn, ZoomOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Abu } from "@/components/shared/Abu";
import {
  EXAM_BANK_TYPE_LABELS,
  getExamPaperSignedUrl,
  getExamSolutionSignedUrl,
  isExamBankImagePath,
  type ExamBankPaper,
} from "@/lib/api/exam-bank";

export interface ExamBankQuickViewModalProps {
  paper: ExamBankPaper | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isPaid: boolean;
  isAuthenticated: boolean;
  onDownloadPdf?: (paper: ExamBankPaper, target: "exam" | "solution") => void;
  downloadingTarget?: "exam" | "solution" | null;
}

const ZOOM_STEPS = [85, 100, 125] as const;

export function ExamBankQuickViewModal({
  paper,
  open,
  onOpenChange,
  isPaid,
  isAuthenticated,
  onDownloadPdf,
  downloadingTarget,
}: ExamBankQuickViewModalProps) {
  const [activeTab, setActiveTab] = useState<"exam" | "solution">("exam");
  const [zoomIndex, setZoomIndex] = useState<number>(1);
  const zoomPercent = ZOOM_STEPS[zoomIndex];

  const { data: examUrl, isLoading: examLoading, isError: examError } = useQuery({
    queryKey: ["exam-bank-paper-url", paper?.id, paper?.exam_file_path],
    enabled: Boolean(open && paper?.exam_file_path),
    staleTime: 30 * 60_000,
    queryFn: () => getExamPaperSignedUrl(paper!.exam_file_path),
  });

  const {
    data: solutionUrl,
    isLoading: solutionLoading,
    isError: solutionError,
  } = useQuery({
    queryKey: ["exam-bank-solution-url", paper?.id, paper?.solution_file_path],
    enabled: Boolean(
      open &&
        activeTab === "solution" &&
        isPaid &&
        paper?.has_solution &&
        paper?.solution_file_path,
    ),
    staleTime: 30 * 60_000,
    queryFn: () => getExamSolutionSignedUrl(paper!.solution_file_path!),
  });

  if (!paper) return null;

  const examIsImage = isExamBankImagePath(paper.exam_file_path);
  const solutionIsImage = isExamBankImagePath(paper.solution_file_path);
  const embedExamUrl = examUrl
    ? isPaid || examIsImage
      ? examUrl
      : `${examUrl}#toolbar=0&navpanes=0`
    : null;
  const viewerHeightPx = Math.round((560 * zoomPercent) / 100);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setActiveTab("exam");
          setZoomIndex(1);
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="max-w-4xl max-h-[92vh] flex flex-col bg-bm-surface border-2 border-bm-ink rounded-card p-4 sm:p-6 gap-4">
        <DialogHeader className="text-left space-y-2">
          <div className="rounded-card border-2 border-bm-ink bg-bm-white p-4 shadow-hard-s">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-bm-line text-xs font-semibold text-bm-ink-muted">
              <span>{paper.school_name} • {paper.province_name}</span>
              <span className="bm-tabular">Kỳ thi năm {paper.exam_year}</span>
            </div>
            <DialogTitle className="mt-2 font-serif text-xl sm:text-2xl font-bold text-bm-ink leading-snug">
              {paper.title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              {paper.school_name}, {paper.province_name}, năm {paper.exam_year}
            </DialogDescription>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-bm-ink-muted">
              <Badge variant="orange">{EXAM_BANK_TYPE_LABELS[paper.exam_type]}</Badge>
              {paper.has_solution && <Badge variant="gray">Có lời giải chi tiết</Badge>}
            </div>
          </div>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "exam" | "solution")}
          className="flex-1 min-h-0 flex flex-col"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <TabsList className="bg-bm-white border-2 border-bm-ink p-1 rounded-ctl h-auto">
              <TabsTrigger
                value="exam"
                className="min-h-[40px] px-3 text-sm font-bold data-[state=active]:bg-bm-orange data-[state=active]:text-bm-ink"
              >
                <FileText className="h-4 w-4 mr-1.5" aria-hidden="true" />
                Đề thi
              </TabsTrigger>
              {paper.has_solution && (
                <TabsTrigger
                  value="solution"
                  className="min-h-[40px] px-3 text-sm font-bold data-[state=active]:bg-bm-orange data-[state=active]:text-bm-ink"
                >
                  {!isPaid && <Lock className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />}
                  Lời giải chi tiết
                </TabsTrigger>
              )}
            </TabsList>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Thu nhỏ đề"
                disabled={zoomIndex === 0}
                onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="text-xs font-bold px-2 bm-tabular text-bm-ink">{zoomPercent}%</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Phóng to đề"
                disabled={zoomIndex === ZOOM_STEPS.length - 1}
                onClick={() => setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))}
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <TabsContent value="exam" className="mt-3 flex-1 min-h-0 overflow-y-auto">
            {!isPaid && (
              <p className="mb-2.5 rounded-ctl border border-bm-orange-dark bg-bm-orange-light px-3 py-2 text-xs font-semibold text-bm-ink">
                Bạn đang xem đề ở chế độ đọc nhanh trên trang. Học viên đã đóng học phí được tải PDF và xem lời giải chi tiết.
              </p>
            )}
            <div className="rounded-card border-2 border-bm-ink bg-bm-white p-2 shadow-hard-s">
              {examLoading ? (
                <Skeleton className="w-full h-[460px] rounded-ctl" />
              ) : examError || !embedExamUrl ? (
                <div className="p-8 text-center text-sm text-bm-red-dark">
                  Không tải được bản xem nhanh của đề thi. Vui lòng thử lại sau.
                </div>
              ) : examIsImage ? (
                <div className="overflow-auto max-h-[60vh] rounded-ctl bg-bm-surface p-2">
                  <img
                    src={embedExamUrl}
                    alt={`Xem nhanh ${paper.title}`}
                    draggable={false}
                    onContextMenu={(e) => {
                      if (!isPaid) e.preventDefault();
                    }}
                    style={{ width: `${zoomPercent}%` }}
                    className="mx-auto max-w-none h-auto rounded-ctl select-none"
                  />
                </div>
              ) : (
                <iframe
                  title={`Xem nhanh ${paper.title}`}
                  src={embedExamUrl}
                  style={{ height: `${viewerHeightPx}px` }}
                  className="w-full rounded-ctl bg-bm-white"
                />
              )}
            </div>
          </TabsContent>

          {paper.has_solution && (
            <TabsContent value="solution" className="mt-3 flex-1 min-h-0 overflow-y-auto">
              {!isPaid ? (
                <div className="rounded-card border-2 border-bm-ink bg-bm-white p-6 text-center shadow-hard-s flex flex-col items-center gap-3">
                  <Abu expression="focus" size={88} />
                  <h3 className="font-display text-xl font-extrabold text-bm-ink">
                    Lời giải chi tiết dành cho học viên đã đóng học phí
                  </h3>
                  <p className="text-sm text-bm-ink-muted max-w-md">
                    Tài khoản đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt) mới được xem lời giải chi tiết và tải PDF đề thi.
                  </p>
                  <Button asChild>
                    <Link to={isAuthenticated ? "/thanh-toan" : "/dang-ky"}>
                      {isAuthenticated ? "Xem học phí & mở khoá" : "Đăng ký học ngay"}
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="rounded-card border-2 border-bm-ink bg-bm-white p-2 shadow-hard-s">
                  {solutionLoading ? (
                    <Skeleton className="w-full h-[460px] rounded-ctl" />
                  ) : solutionError || !solutionUrl ? (
                    <div className="p-8 text-center text-sm text-bm-red-dark">
                      Không tải được tệp lời giải chi tiết. Vui lòng thử lại.
                    </div>
                  ) : solutionIsImage ? (
                    <div className="overflow-auto max-h-[60vh] rounded-ctl bg-bm-surface p-2">
                      <img
                        src={solutionUrl}
                        alt={`Lời giải ${paper.title}`}
                        style={{ width: `${zoomPercent}%` }}
                        className="mx-auto max-w-none h-auto rounded-ctl"
                      />
                    </div>
                  ) : (
                    <iframe
                      title={`Lời giải ${paper.title}`}
                      src={solutionUrl}
                      style={{ height: `${viewerHeightPx}px` }}
                      className="w-full rounded-ctl bg-bm-white"
                    />
                  )}
                </div>
              )}
            </TabsContent>
          )}
        </Tabs>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-bm-line">
          {isPaid ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                onClick={() => onDownloadPdf?.(paper, "exam")}
                disabled={downloadingTarget === "exam"}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {downloadingTarget === "exam"
                  ? "Đang tải đề..."
                  : examIsImage
                    ? "Tải ảnh đề"
                    : "Tải đề PDF"}
              </Button>
              {paper.has_solution && paper.solution_file_path && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onDownloadPdf?.(paper, "solution")}
                  disabled={downloadingTarget === "solution"}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {downloadingTarget === "solution"
                    ? "Đang tải lời giải..."
                    : solutionIsImage
                      ? "Tải ảnh lời giải"
                      : "Tải lời giải PDF"}
                </Button>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs text-bm-ink-muted">
              <Lock className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
              <span>Tải PDF và lời giải chỉ mở cho học viên đã đóng học phí.</span>
              <Link
                to={isAuthenticated ? "/thanh-toan" : "/dang-ky"}
                className="font-bold text-bm-orange-dark underline"
              >
                {isAuthenticated ? "Đóng học phí" : "Đăng ký ngay"}
              </Link>
            </div>
          )}

          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Đóng
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
