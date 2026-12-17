import { lazy, Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Download, Lock, X } from "lucide-react";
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
import { cn } from "@/lib/utils";

export interface ExamBankQuickViewModalProps {
  paper: ExamBankPaper | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isPaid: boolean;
  isAuthenticated: boolean;
  onDownloadPdf?: (paper: ExamBankPaper, target: "exam" | "solution") => void;
  downloadingTarget?: "exam" | "solution" | null;
}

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
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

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
  const examImageFailed = Boolean(examUrl && failedImageUrl === examUrl);
  const solutionImageFailed = Boolean(solutionUrl && failedImageUrl === solutionUrl);
  const canDownloadActiveTab =
    isPaid && (activeTab === "exam" || Boolean(paper.has_solution && paper.solution_file_path));

  const isPdfViewport =
    (activeTab === "exam" && !examIsImage && !examError) ||
    (activeTab === "solution" && isPaid && !solutionIsImage && !solutionError);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          setActiveTab("exam");
          setFailedImageUrl(null);
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        className={cn(
          "max-w-5xl w-[94vw] p-0 gap-0 overflow-hidden bg-bm-white border border-bm-line shadow-2xl rounded-2xl flex flex-col [&>button]:hidden",
          isPdfViewport ? "h-[90vh]" : "max-h-[90vh]",
        )}
      >
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "exam" | "solution")}
          className={cn("flex flex-col", isPdfViewport && "flex-1 min-h-0")}
        >
          {/* Minimalist reader header */}
          <header className="px-5 pt-3.5 pb-0 border-b border-bm-line bg-bm-white shrink-0">
            <div className="flex items-start sm:items-center justify-between gap-3 pb-3">
              <div className="min-w-0 flex-1">
                <DialogTitle className="font-display text-base sm:text-lg font-bold text-bm-ink truncate">
                  {paper.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-bm-ink-muted truncate mt-0.5">
                  {paper.school_name} • {paper.province_name} • {paper.exam_year} •{" "}
                  {EXAM_BANK_TYPE_LABELS[paper.exam_type]}
                </DialogDescription>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {canDownloadActiveTab && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onDownloadPdf?.(paper, activeTab)}
                    disabled={downloadingTarget === activeTab}
                    className="min-h-[36px] h-9 rounded-lg border border-bm-line shadow-none hover:bg-bm-surface text-xs font-semibold cursor-pointer transition-colors duration-150"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {downloadingTarget === activeTab ? "Đang tải..." : "Tải xuống"}
                    </span>
                  </Button>
                )}

                <button
                  type="button"
                  aria-label="Đóng"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-bm-ink-muted hover:text-bm-ink hover:bg-bm-gray cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {paper.has_solution && (
              <TabsList className="bg-transparent p-0 h-auto gap-6 justify-start rounded-none">
                <TabsTrigger
                  value="exam"
                  className="px-0 pb-2.5 pt-1 rounded-none bg-transparent shadow-none border-b-2 border-transparent data-[state=active]:border-bm-orange-dark data-[state=active]:bg-transparent data-[state=active]:text-bm-ink data-[state=active]:shadow-none text-bm-ink-muted hover:text-bm-ink font-semibold text-sm cursor-pointer transition-colors duration-150"
                >
                  Đề thi
                </TabsTrigger>
                <TabsTrigger
                  value="solution"
                  className="px-0 pb-2.5 pt-1 rounded-none bg-transparent shadow-none border-b-2 border-transparent data-[state=active]:border-bm-orange-dark data-[state=active]:bg-transparent data-[state=active]:text-bm-ink data-[state=active]:shadow-none text-bm-ink-muted hover:text-bm-ink font-semibold text-sm cursor-pointer transition-colors duration-150"
                >
                  {!isPaid && <Lock className="h-3.5 w-3.5 mr-1.5 text-bm-orange-dark" aria-hidden="true" />}
                  Lời giải chi tiết
                </TabsTrigger>
              </TabsList>
            )}
          </header>

          {/* Document viewport */}
          <div
            className={cn(
              "bg-bm-surface",
              isPdfViewport
                ? "flex-1 min-h-0 overflow-hidden"
                : "overflow-auto max-h-[calc(90vh-140px)] p-4 sm:p-6",
            )}
          >
            <TabsContent value="exam" className={cn("m-0", !examIsImage && !examError && "h-full")}>
              {examLoading ? (
                <div className={cn(!examIsImage ? "p-4 sm:p-6 h-full" : "mx-auto max-w-4xl")}>
                  <Skeleton className="w-full h-[65vh] rounded-xl bg-bm-white" />
                </div>
              ) : examError || !examUrl || (examIsImage && examImageFailed) ? (
                <div className="mx-auto max-w-4xl p-4 sm:p-6">
                  <div className="rounded-xl border border-bm-line bg-bm-white p-10 text-center text-sm text-bm-red-dark">
                    Không tải được bản xem nhanh của đề thi. Vui lòng thử lại sau.
                  </div>
                </div>
              ) : examIsImage ? (
                <div className="mx-auto max-w-4xl bg-bm-white rounded-xl border border-bm-line/80 shadow-[0_2px_12px_rgba(42,26,14,0.06)] overflow-hidden">
                  <img
                    key={examUrl}
                    src={examUrl}
                    alt={`Xem nhanh ${paper.title}`}
                    draggable={false}
                    onError={() => setFailedImageUrl(examUrl)}
                    onContextMenu={(e) => {
                      if (!isPaid) e.preventDefault();
                    }}
                    className="block w-full h-auto select-none"
                  />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="p-4 sm:p-6 h-full">
                      <Skeleton className="w-full h-full rounded-xl bg-bm-white" />
                    </div>
                  }
                >
                  <PdfCanvasViewer
                    url={examUrl}
                    title={`Xem nhanh ${paper.title}`}
                    allowDownloadAndPrint={isPaid}
                    allowContextMenu={isPaid}
                  />
                </Suspense>
              )}
            </TabsContent>

            {paper.has_solution && (
              <TabsContent
                value="solution"
                className={cn("m-0", isPaid && !solutionIsImage && !solutionError && "h-full")}
              >
                {!isPaid ? (
                  <div className="mx-auto max-w-md my-6 rounded-2xl border border-bm-line bg-bm-white p-7 text-center shadow-sm flex flex-col items-center gap-3">
                    <Abu expression="focus" size={80} />
                    <h3 className="font-display text-lg font-extrabold text-bm-ink">
                      Lời giải chi tiết dành cho học viên đã đóng học phí
                    </h3>
                    <p className="text-sm text-bm-ink-muted leading-relaxed">
                      Tài khoản đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt) mới được xem lời giải chi tiết và tải tệp đề thi.
                    </p>
                    <Button asChild className="mt-1">
                      <Link to={isAuthenticated ? "/thanh-toan" : "/dang-ky"}>
                        {isAuthenticated ? "Xem học phí & mở khoá" : "Đăng ký học ngay"}
                      </Link>
                    </Button>
                  </div>
                ) : solutionLoading ? (
                  <div className={cn(!solutionIsImage ? "p-4 sm:p-6 h-full" : "mx-auto max-w-4xl")}>
                    <Skeleton className="w-full h-[65vh] rounded-xl bg-bm-white" />
                  </div>
                ) : solutionError || !solutionUrl || (solutionIsImage && solutionImageFailed) ? (
                  <div className="mx-auto max-w-4xl p-4 sm:p-6">
                    <div className="rounded-xl border border-bm-line bg-bm-white p-10 text-center text-sm text-bm-red-dark">
                      Không tải được tệp lời giải chi tiết. Vui lòng thử lại.
                    </div>
                  </div>
                ) : solutionIsImage ? (
                  <div className="mx-auto max-w-4xl bg-bm-white rounded-xl border border-bm-line/80 shadow-[0_2px_12px_rgba(42,26,14,0.06)] overflow-hidden">
                    <img
                      key={solutionUrl}
                      src={solutionUrl}
                      alt={`Lời giải ${paper.title}`}
                      onError={() => setFailedImageUrl(solutionUrl)}
                      className="block w-full h-auto"
                    />
                  </div>
                ) : (
                  <Suspense
                    fallback={
                      <div className="p-4 sm:p-6 h-full">
                        <Skeleton className="w-full h-full rounded-xl bg-bm-white" />
                      </div>
                    }
                  >
                    <PdfCanvasViewer
                      url={solutionUrl}
                      title={`Lời giải ${paper.title}`}
                      allowDownloadAndPrint={isPaid}
                      allowContextMenu={isPaid}
                    />
                  </Suspense>
                )}
              </TabsContent>
            )}
          </div>
        </Tabs>

        {!isPaid && (
          <footer className="px-5 py-2.5 border-t border-bm-line bg-bm-orange-light/50 flex flex-wrap items-center justify-between gap-2 text-xs text-bm-ink-muted shrink-0">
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
