import { lazy, Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Download, Lock, X, ZoomIn, ZoomOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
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
const PdfCanvasViewer = lazy(() => import("./PdfCanvasViewer"));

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
  const sheetMaxWidthPx = Math.round((820 * zoomPercent) / 100);
  const canDownloadActiveTab =
    isPaid && (activeTab === "exam" || Boolean(paper.has_solution && paper.solution_file_path));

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
      <DialogContent className="max-w-5xl w-[95vw] h-[90vh] p-0 gap-0 overflow-hidden bg-bm-white border-2 border-bm-ink rounded-card flex flex-col [&>button]:hidden">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "exam" | "solution")}
          className="flex-1 min-h-0 flex flex-col"
        >
          {/* Slim minimalist reader toolbar */}
          <header className="px-4 py-2.5 border-b border-bm-line bg-bm-white flex flex-wrap items-center justify-between gap-2.5 shrink-0">
            <div className="min-w-0 flex-1">
              <DialogTitle className="font-display text-sm sm:text-base font-bold text-bm-ink truncate">
                {paper.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-bm-ink-muted truncate">
                {paper.school_name} • {paper.province_name} • {paper.exam_year} •{" "}
                {EXAM_BANK_TYPE_LABELS[paper.exam_type]}
              </DialogDescription>
            </div>

            {paper.has_solution && (
              <TabsList className="bg-bm-surface border border-bm-line rounded-lg p-0.5 h-10 shrink-0">
                <TabsTrigger
                  value="exam"
                  className="h-8 px-3 text-xs sm:text-sm font-semibold rounded-md data-[state=active]:bg-bm-white data-[state=active]:text-bm-ink data-[state=active]:shadow-sm"
                >
                  Đề thi
                </TabsTrigger>
                <TabsTrigger
                  value="solution"
                  className="h-8 px-3 text-xs sm:text-sm font-semibold rounded-md data-[state=active]:bg-bm-white data-[state=active]:text-bm-ink data-[state=active]:shadow-sm"
                >
                  {!isPaid && <Lock className="h-3.5 w-3.5 mr-1.5 text-bm-orange-dark" aria-hidden="true" />}
                  Lời giải chi tiết
                </TabsTrigger>
              </TabsList>
            )}

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="inline-flex items-center rounded-lg border border-bm-line bg-bm-surface p-0.5">
                <button
                  type="button"
                  aria-label="Thu nhỏ đề"
                  disabled={zoomIndex === 0}
                  onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-bm-ink hover:bg-bm-white disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs font-bold bm-tabular text-bm-ink">
                  {zoomPercent}%
                </span>
                <button
                  type="button"
                  aria-label="Phóng to đề"
                  disabled={zoomIndex === ZOOM_STEPS.length - 1}
                  onClick={() => setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-bm-ink hover:bg-bm-white disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {canDownloadActiveTab && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onDownloadPdf?.(paper, activeTab)}
                  disabled={downloadingTarget === activeTab}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {downloadingTarget === activeTab ? "Đang tải..." : "Tải xuống"}
                  </span>
                </Button>
              )}

              <button
                type="button"
                aria-label="Đóng"
                onClick={() => onOpenChange(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-bm-line bg-bm-white text-bm-ink hover:bg-bm-surface"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Unified minimalist paper canvas */}
          <div className="flex-1 min-h-0 bg-bm-gray overflow-auto p-3 sm:p-6">
            <TabsContent value="exam" className="m-0">
              <div
                style={{ maxWidth: `${sheetMaxWidthPx}px` }}
                className="mx-auto w-full transition-[max-width]"
              >
                {examLoading ? (
                  <Skeleton className="w-full h-[72vh] rounded-md bg-bm-white" />
                ) : examError || !examUrl ? (
                  <div className="rounded-md border border-bm-line bg-bm-white p-10 text-center text-sm text-bm-red-dark">
                    Không tải được bản xem nhanh của đề thi. Vui lòng thử lại sau.
                  </div>
                ) : examIsImage ? (
                  <div className="bg-bm-white rounded-md border border-bm-line shadow-sm overflow-hidden">
                    <img
                      src={examUrl}
                      alt={`Xem nhanh ${paper.title}`}
                      draggable={false}
                      onContextMenu={(e) => {
                        if (!isPaid) e.preventDefault();
                      }}
                      className="block w-full h-auto select-none"
                    />
                  </div>
                ) : (
                  <Suspense fallback={<Skeleton className="w-full h-[72vh] rounded-md bg-bm-white" />}>
                    <PdfCanvasViewer
                      url={examUrl}
                      title={`Xem nhanh ${paper.title}`}
                      zoomPercent={zoomPercent}
                      allowContextMenu={isPaid}
                    />
                  </Suspense>
                )}
              </div>
            </TabsContent>

            {paper.has_solution && (
              <TabsContent value="solution" className="m-0">
                {!isPaid ? (
                  <div className="mx-auto max-w-md my-8 rounded-card border-2 border-bm-ink bg-bm-white p-6 text-center shadow-hard-s flex flex-col items-center gap-3">
                    <Abu expression="focus" size={80} />
                    <h3 className="font-display text-lg font-extrabold text-bm-ink">
                      Lời giải chi tiết dành cho học viên đã đóng học phí
                    </h3>
                    <p className="text-sm text-bm-ink-muted">
                      Tài khoản đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt) mới được xem lời giải chi tiết và tải tệp đề thi.
                    </p>
                    <Button asChild>
                      <Link to={isAuthenticated ? "/thanh-toan" : "/dang-ky"}>
                        {isAuthenticated ? "Xem học phí & mở khoá" : "Đăng ký học ngay"}
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div
                    style={{ maxWidth: `${sheetMaxWidthPx}px` }}
                    className="mx-auto w-full transition-[max-width]"
                  >
                    {solutionLoading ? (
                      <Skeleton className="w-full h-[72vh] rounded-md bg-bm-white" />
                    ) : solutionError || !solutionUrl ? (
                      <div className="rounded-md border border-bm-line bg-bm-white p-10 text-center text-sm text-bm-red-dark">
                        Không tải được tệp lời giải chi tiết. Vui lòng thử lại.
                      </div>
                    ) : solutionIsImage ? (
                      <div className="bg-bm-white rounded-md border border-bm-line shadow-sm overflow-hidden">
                        <img
                          src={solutionUrl}
                          alt={`Lời giải ${paper.title}`}
                          className="block w-full h-auto"
                        />
                      </div>
                    ) : (
                      <Suspense fallback={<Skeleton className="w-full h-[72vh] rounded-md bg-bm-white" />}>
                        <PdfCanvasViewer
                          url={solutionUrl}
                          title={`Lời giải ${paper.title}`}
                          zoomPercent={zoomPercent}
                          allowContextMenu={isPaid}
                        />
                      </Suspense>
                    )}
                  </div>
                )}
              </TabsContent>
            )}
          </div>
        </Tabs>

        {!isPaid && (
          <footer className="px-4 py-2 border-t border-bm-line bg-bm-surface flex flex-wrap items-center justify-between gap-2 text-xs text-bm-ink-muted shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-bm-orange-dark shrink-0" aria-hidden="true" />
              Chế độ xem trên trang — học viên đã đóng học phí được tải tệp &amp; xem lời giải chi tiết.
            </span>
            <Link
              to={isAuthenticated ? "/thanh-toan" : "/dang-ky"}
              className="font-bold text-bm-orange-dark hover:underline"
            >
              {isAuthenticated ? "Xem học phí" : "Đăng ký ngay"}
            </Link>
          </footer>
        )}
      </DialogContent>
    </Dialog>
  );
}
