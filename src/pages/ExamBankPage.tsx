import { useEffect, useMemo, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Bookmark, BookmarkCheck, Download, Eye, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import StudentLayout from "@/components/student/StudentLayout";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { BmSearchInput } from "@/components/shared/BmSearchInput";
import { BmEmptyState, EMPTY_COPY } from "@/components/shared/BmEmptyState";
import { BmPagination } from "@/components/shared/BmPagination";
import { ProvinceCombobox } from "@/components/shared/ProvinceCombobox";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Abu } from "@/components/shared/Abu";
import { ExamBankQuickViewModal } from "@/components/exam-bank/ExamBankQuickViewModal";
import {
  EXAM_BANK_TYPES,
  EXAM_BANK_TYPE_LABELS,
  checkHasActiveTuition,
  fetchExamBankPapersPaginated,
  fetchSavedExamPaperIds,
  getExamBankFileExtension,
  getExamPaperSignedUrl,
  getExamSolutionSignedUrl,
  isExamBankImagePath,
  isNewExamPaper,
  toggleSavedExamPaper,
  type ExamBankPaper,
  type ExamBankType,
} from "@/lib/api/exam-bank";

const PAGE_SIZE = 10;
import { slugify } from "@/lib/slugify";
import { cn } from "@/lib/utils";

function formatDateVi(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

export default function ExamBankPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const isAuthenticated = Boolean(user);

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const [provinceCode, setProvinceCode] = useState<string>("all");
  const [examType, setExamType] = useState<ExamBankType | "all">("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const [quickViewPaper, setQuickViewPaper] = useState<ExamBankPaper | null>(null);
  const [gateModalMode, setGateModalMode] = useState<"download" | "login-save" | null>(null);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, provinceCode, examType, savedOnly]);

  const { data: isPaid = false } = useQuery({
    queryKey: ["has-active-tuition", user?.id],
    enabled: isAuthenticated,
    queryFn: checkHasActiveTuition,
  });

  const { data: savedIdsList = [] } = useQuery({
    queryKey: ["saved-exam-papers", user?.id],
    enabled: Boolean(user?.id),
    queryFn: () => fetchSavedExamPaperIds(user!.id),
  });

  const savedIds = useMemo(() => new Set(savedIdsList), [savedIdsList]);

  const { data: pageResult, isLoading, isFetching, isError } = useQuery({
    queryKey: [
      "exam-bank-papers",
      {
        page,
        pageSize: PAGE_SIZE,
        query: debouncedQuery,
        provinceCode,
        examType,
        savedOnly: isAuthenticated && savedOnly,
        savedIdsKey: savedOnly ? savedIdsList.join(",") : "",
      },
    ],
    placeholderData: keepPreviousData,
    queryFn: () =>
      fetchExamBankPapersPaginated({
        page,
        pageSize: PAGE_SIZE,
        query: debouncedQuery,
        provinceCode,
        examType,
        savedOnly: isAuthenticated && savedOnly,
        savedIds: savedIdsList,
      }),
  });

  const filteredPapers = useMemo(() => pageResult?.data ?? [], [pageResult?.data]);
  const totalCount = pageResult?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const activeQuickViewPaper = useMemo(() => {
    if (!quickViewPaper) return null;
    return filteredPapers.find((p) => p.id === quickViewPaper.id) ?? quickViewPaper;
  }, [filteredPapers, quickViewPaper]);

  const toggleSaveMutation = useMutation({
    mutationFn: ({ paperId, currentlySaved }: { paperId: string; currentlySaved: boolean }) =>
      toggleSavedExamPaper(user!.id, paperId, currentlySaved),
    onSuccess: (nowSaved, vars) => {
      queryClient.setQueryData<string[]>(["saved-exam-papers", user?.id], (prev = []) =>
        nowSaved
          ? Array.from(new Set([...prev, vars.paperId]))
          : prev.filter((id) => id !== vars.paperId),
      );
      toast.success(nowSaved ? "Đã lưu đề vào danh sách của bạn." : "Đã bỏ lưu đề.");
    },
    onError: () => {
      toast.error("Không thể cập nhật danh sách đã lưu. Vui lòng thử lại.");
    },
  });

  const hasFilters =
    debouncedQuery.trim().length > 0 || provinceCode !== "all" || examType !== "all" || savedOnly;

  function clearFilters() {
    setQuery("");
    setProvinceCode("all");
    setExamType("all");
    setSavedOnly(false);
    setPage(1);
  }

  async function triggerDownload(paper: ExamBankPaper, target: "exam" | "solution" = "exam") {
    if (!isPaid) {
      setGateModalMode("download");
      return;
    }

    const key = `${paper.id}:${target}`;
    try {
      setDownloadingKey(key);
      const filePath =
        target === "solution" && paper.solution_file_path
          ? paper.solution_file_path
          : paper.exam_file_path;
      const signedUrl =
        target === "solution" && paper.solution_file_path
          ? await getExamSolutionSignedUrl(filePath)
          : await getExamPaperSignedUrl(filePath);

      const response = await fetch(signedUrl);
      if (!response.ok) throw new Error("download_failed");
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const suffix = target === "solution" ? "-loi-giai" : "";
      const ext = getExamBankFileExtension(filePath);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `${slugify(paper.title)}${suffix}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objectUrl);
    } catch {
      toast.error("Không thể tải tệp PDF. Vui lòng thử lại.");
    } finally {
      setDownloadingKey(null);
    }
  }

  function handleToggleSave(paper: ExamBankPaper) {
    if (!isAuthenticated) {
      setGateModalMode("login-save");
      return;
    }
    toggleSaveMutation.mutate({
      paperId: paper.id,
      currentlySaved: savedIds.has(paper.id),
    });
  }

  const content = (
    <div className="space-y-4">
      <section className="space-y-1">
        <h1 className="font-display text-2xl sm:text-[26px] font-extrabold text-bm-ink">
          Các đề thi đặc sắc trên cả nước
        </h1>
        <p className="text-sm text-bm-ink-muted">
          Trường nào vừa thi có đề hay là được thêm vào đây. Đề thêm trong 7 ngày gần nhất mang nhãn{" "}
          <strong className="text-bm-ink">Mới</strong>.
        </p>
      </section>

      {/* Filter bar matching Figure 20 */}
      <section
        aria-label="Bộ lọc kho đề"
        className="rounded-card border border-bm-line bg-bm-white p-3.5 space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-3 items-end">
          <div>
            <span className="block text-xs font-bold text-bm-ink-muted mb-1">
              Tìm trường hoặc tên đề
            </span>
            <BmSearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              placeholder="Tìm theo tên trường hoặc tên đề"
              aria-label="Tìm theo tên trường hoặc tên đề"
            />
          </div>

          <div>
            <label htmlFor="exam-bank-province" className="block text-xs font-bold text-bm-ink-muted mb-1">
              Tỉnh, thành
            </label>
            <ProvinceCombobox
              id="exam-bank-province"
              value={provinceCode}
              onChange={setProvinceCode}
              includeAllOption
            />
          </div>

          <div>
            <label htmlFor="exam-bank-type" className="block text-xs font-bold text-bm-ink-muted mb-1">
              Loại đề
            </label>
            <Select
              value={examType}
              onValueChange={(v) => setExamType(v as ExamBankType | "all")}
            >
              <SelectTrigger id="exam-bank-type" className="min-h-[44px]">
                <SelectValue placeholder="Tất cả" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                {EXAM_BANK_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {EXAM_BANK_TYPE_LABELS[t]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isAuthenticated && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => setSavedOnly(false)}
              className={cn(
                "min-h-[40px] px-4 rounded-full border text-sm font-bold transition-colors",
                !savedOnly
                  ? "border-bm-ink bg-bm-ink text-bm-white"
                  : "border-bm-line bg-bm-surface text-bm-ink hover:bg-bm-orange-light",
              )}
            >
              Tất cả đề
            </button>
            <button
              type="button"
              onClick={() => setSavedOnly(true)}
              className={cn(
                "min-h-[40px] px-4 rounded-full border text-sm font-bold transition-colors",
                savedOnly
                  ? "border-bm-ink bg-bm-ink text-bm-white"
                  : "border-bm-line bg-bm-surface text-bm-ink hover:bg-bm-orange-light",
              )}
            >
              Đề đã lưu ({savedIds.size})
            </button>
          </div>
        )}
      </section>

      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-bm-ink-muted bm-tabular">
          {totalCount} đề, mới nhất ở trên
        </p>
        {isFetching && !isLoading && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-bm-ink-muted">
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            Đang cập nhật...
          </span>
        )}
      </div>

      {isError && (
        <div className="rounded-card border-2 border-bm-red-dark bg-bm-red-light p-4 text-sm font-semibold text-bm-red-dark">
          Không thể tải danh sách đề thi. Vui lòng thử lại sau.
        </div>
      )}

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-card" />
          ))}
        </div>
      )}

      {!isLoading && !isError && filteredPapers.length === 0 && (
        <BmEmptyState
          expression="focus"
          title={savedOnly ? "Bạn chưa lưu đề nào" : EMPTY_COPY.noExamMatch.title}
          description={
            savedOnly
              ? "Bấm nút Lưu trên đề bạn quan tâm để xem lại nhanh khi cần."
              : hasFilters
                ? EMPTY_COPY.noExamMatch.description
                : "Kho đề đang được cập nhật. Vui lòng quay lại sau."
          }
          actionLabel={hasFilters ? "Xoá bộ lọc" : undefined}
          onAction={hasFilters ? clearFilters : undefined}
        />
      )}

      {!isLoading && !isError && filteredPapers.length > 0 && (
        <>
          <div className="space-y-2.5">
            {filteredPapers.map((paper) => {
            const isNew = isNewExamPaper(paper.created_at);
            const isSaved = savedIds.has(paper.id);
            const isDownloading = downloadingKey === `${paper.id}:exam`;
            const fileIsImage = isExamBankImagePath(paper.exam_file_path);
            const downloadLabel = fileIsImage ? "Tải ảnh" : "Tải PDF";
            const saveLabel = isSaved ? "Đã lưu" : "Lưu";

            return (
              <article
                key={paper.id}
                className="rounded-card border border-bm-line hover:border-bm-ink bg-bm-white px-4 py-3.5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {isNew && (
                      <Badge variant="ink" data-testid="paper-new-badge" className="text-xs px-2.5 py-0.5">
                        Mới
                      </Badge>
                    )}
                    <h2 className="font-display text-base sm:text-[17px] font-extrabold text-bm-ink leading-snug">
                      {paper.title}
                    </h2>
                  </div>

                  <p className="text-[13px] text-bm-ink-muted">
                    {paper.school_name}, {paper.province_name} • Thêm ngày {formatDateVi(paper.created_at)}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <Badge variant="orange" className="text-xs px-2.5 py-0.5">
                      {EXAM_BANK_TYPE_LABELS[paper.exam_type]}
                    </Badge>
                    {paper.has_solution && (
                      <Badge variant="gray" className="text-xs px-2.5 py-0.5">
                        Có lời giải chi tiết
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        type="button"
                        size="icon"
                        aria-label="Xem nhanh"
                        onClick={() => setQuickViewPaper(paper)}
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Xem nhanh</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={downloadLabel}
                        onClick={() => triggerDownload(paper, "exam")}
                        disabled={isDownloading}
                      >
                        {isDownloading ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : isPaid ? (
                          <Download className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Lock className="h-4 w-4 text-bm-orange-dark" aria-hidden="true" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isPaid ? downloadLabel : "Đóng học phí để tải"}
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={saveLabel}
                        aria-pressed={isSaved}
                        onClick={() => handleToggleSave(paper)}
                        disabled={toggleSaveMutation.isPending}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-4 w-4 text-bm-orange-dark" aria-hidden="true" />
                        ) : (
                          <Bookmark className="h-4 w-4" aria-hidden="true" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{isSaved ? "Bỏ lưu đề" : "Lưu đề"}</TooltipContent>
                  </Tooltip>
                </div>
              </article>
            );
          })}
          </div>

          <BmPagination
            page={page}
            totalPages={totalPages}
            totalItems={totalCount}
            itemLabel="đề"
            onPageChange={setPage}
          />
        </>
      )}

      <ExamBankQuickViewModal
        paper={activeQuickViewPaper}
        open={Boolean(activeQuickViewPaper)}
        onOpenChange={(open) => {
          if (!open) setQuickViewPaper(null);
        }}
        isPaid={isPaid}
        isAuthenticated={isAuthenticated}
        onDownloadPdf={(p, target) => triggerDownload(p, target)}
        downloadingTarget={
          downloadingKey?.startsWith(`${activeQuickViewPaper?.id}:`)
            ? (downloadingKey.split(":")[1] as "exam" | "solution")
            : null
        }
      />

      <Dialog
        open={Boolean(gateModalMode)}
        onOpenChange={(open) => {
          if (!open) setGateModalMode(null);
        }}
      >
        <DialogContent className="max-w-md bg-bm-white border-2 border-bm-ink rounded-card">
          <DialogHeader className="items-center text-center space-y-2">
            <Abu expression="encourage" size={88} />
            <DialogTitle className="font-display text-xl font-extrabold text-bm-ink">
              {gateModalMode === "login-save"
                ? "Đăng nhập để lưu đề thi"
                : "Mở khoá tải PDF & lời giải chi tiết"}
            </DialogTitle>
            <DialogDescription className="text-sm text-bm-ink-muted">
              {gateModalMode === "login-save"
                ? "Hãy đăng nhập tài khoản BuMath-X để lưu đề vào danh sách ôn tập cá nhân."
                : "Khách và tài khoản miễn phí có thể xem đề trực tiếp trên trang. Học viên đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt) được tải PDF và xem lời giải chi tiết."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setGateModalMode(null)}>
              Để sau
            </Button>
            <Button asChild>
              <Link
                to={
                  gateModalMode === "login-save"
                    ? "/dang-nhap"
                    : isAuthenticated
                      ? "/thanh-toan"
                      : "/dang-ky"
                }
              >
                {gateModalMode === "login-save"
                  ? "Đăng nhập"
                  : isAuthenticated
                    ? "Xem học phí"
                    : "Đăng ký học"}
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );

  if (isAuthenticated) {
    return <StudentLayout>{content}</StudentLayout>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-bm-surface text-bm-ink">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-[1120px] px-4 tab:px-6 py-6">
        {content}
      </main>
      <Footer />
    </div>
  );
}
