import { useEffect, useRef, useState, type RefObject } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Eye, EyeOff, FileText, Loader2, Pencil, Plus, RefreshCw, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { BmSearchInput } from "@/components/shared/BmSearchInput";
import { BmEmptyState } from "@/components/shared/BmEmptyState";
import { BmPagination } from "@/components/shared/BmPagination";
import { ProvinceCombobox } from "@/components/shared/ProvinceCombobox";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getProvinceByCode } from "@/lib/constants/provinces";
import {
  EXAM_BANK_TYPES,
  EXAM_BANK_TYPE_LABELS,
  createExamBankPaper,
  deleteExamBankPaper,
  fetchAdminExamBankPapersPaginated,
  getExamPaperSignedUrl,
  getExamSolutionSignedUrl,
  isAllowedExamBankFile,
  isExamBankImagePath,
  isNewExamPaper,
  toggleExamBankPaperPublished,
  updateExamBankPaper,
  type ExamBankPaper,
  type ExamBankType,
} from "@/lib/api/exam-bank";

const MAX_FILE_BYTES = 20 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isImageFile(file: File): boolean {
  return file.type.startsWith("image/") || isExamBankImagePath(file.name);
}

async function prepareUploadFile(files: File[], outputBaseName: string): Promise<File | null> {
  if (files.length === 0) return null;
  for (const file of files) {
    if (!isAllowedExamBankFile(file) || file.size > MAX_FILE_BYTES) {
      throw new Error("Chỉ chấp nhận tệp PDF hoặc ảnh (JPG, PNG, WebP), mỗi tệp tối đa 20MB.");
    }
  }
  const hasImage = files.some(isImageFile);
  const hasPdf = files.some((f) => !isImageFile(f));
  if (hasImage && hasPdf) {
    throw new Error("Chỉ chọn 1 tệp PDF hoặc các tệp ảnh (không trộn lẫn PDF và ảnh).");
  }
  if (!hasImage) {
    if (files.length > 1) {
      throw new Error("Mỗi mục chỉ chọn 1 tệp PDF.");
    }
    return files[0];
  }
  const { convertImagesToPdfFile } = await import("@/lib/pdf/images-to-pdf");
  return convertImagesToPdfFile(files, outputBaseName);
}

function ExamBankFileField({
  id,
  label,
  required,
  files,
  inputRef,
  onSelectFiles,
  onClear,
  existingUrl,
  existingLoading,
  existingIsImage,
  existingName,
  existingNote,
  existingActionLabel,
  onExistingAction,
}: {
  id: string;
  label: string;
  required?: boolean;
  files: File[];
  inputRef: RefObject<HTMLInputElement>;
  onSelectFiles: (files: File[]) => void;
  onClear: () => void;
  existingUrl?: string | null;
  existingLoading?: boolean;
  existingIsImage?: boolean;
  existingName?: string | null;
  existingNote?: string | null;
  existingActionLabel?: string | null;
  onExistingAction?: () => void;
}) {
  const [objectUrls, setObjectUrls] = useState<string[]>([]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setPreviewIndex(0);
    if (files.length === 0 || typeof URL.createObjectURL !== "function") {
      setObjectUrls([]);
      return;
    }
    const urls = files.map((f) => URL.createObjectURL(f));
    setObjectUrls(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [files]);

  const firstFile = files[0] ?? null;
  const safeIndex = Math.min(previewIndex, Math.max(0, objectUrls.length - 1));
  const activePreviewUrl = firstFile ? (objectUrls[safeIndex] ?? null) : (existingUrl ?? null);
  const isImage = firstFile ? isImageFile(firstFile) : Boolean(existingIsImage);
  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  const displayName =
    files.length > 1
      ? `${files.length} ảnh → sẽ gộp thành PDF`
      : firstFile
        ? firstFile.name
        : (existingName ?? existingNote ?? "Tệp hiện tại");
  const showPreviewCard = Boolean(firstFile || existingUrl);

  function handleIncomingFiles(fileList: FileList | null) {
    const picked = Array.from(fileList ?? []);
    if (picked.length === 0) return;
    const hasImg = picked.some(isImageFile);
    const hasPdf = picked.some((f) => !isImageFile(f));
    if ((hasImg && hasPdf) || (hasPdf && picked.length > 1)) {
      toast.error("Chỉ chọn 1 tệp PDF hoặc chọn 1–nhiều ảnh để gộp PDF.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    onSelectFiles(picked);
  }

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="font-bold text-sm block">
        {label} {required && <span className="text-bm-red">*</span>}
      </Label>

      <input
        id={id}
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(e) => handleIncomingFiles(e.target.files)}
      />

      {!firstFile && existingLoading ? (
        <Skeleton className="h-[196px] w-full rounded-card" />
      ) : !showPreviewCard ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleIncomingFiles(e.dataTransfer.files);
          }}
          className={`flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed p-5 text-center cursor-pointer transition-colors min-h-[140px] ${
            isDragging
              ? "border-bm-ink bg-bm-orange-light"
              : "border-bm-ink/35 bg-bm-surface/70 hover:border-bm-orange-dark hover:bg-bm-orange-light/50"
          }`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-bm-ink bg-bm-orange-light text-bm-ink">
            <Upload className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-bm-ink">Chọn tệp hoặc kéo thả vào đây</p>
            <p className="text-xs text-bm-ink-muted">
              PDF hoặc chọn 1–nhiều ảnh (tự gộp thành PDF) • tối đa 20MB
            </p>
          </div>
          {existingNote && (
            <div
              className="mt-1 flex flex-wrap items-center justify-center gap-2 rounded-full border border-bm-line bg-bm-white px-3 py-1 text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-bm-ink-muted">{existingNote}</span>
              {existingActionLabel && onExistingAction && (
                <button
                  type="button"
                  onClick={onExistingAction}
                  className="font-bold text-bm-red-dark underline"
                >
                  {existingActionLabel}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-card border-2 border-bm-ink bg-bm-white overflow-hidden shadow-hard-s">
          <div className="h-44 bg-bm-surface flex items-center justify-center p-2">
            {activePreviewUrl ? (
              isImage ? (
                <img
                  src={activePreviewUrl}
                  alt={`Xem trước ${label}`}
                  className="max-h-full max-w-full object-contain rounded-ctl"
                />
              ) : (
                <iframe
                  src={activePreviewUrl}
                  title={`Xem trước ${label}`}
                  className="h-full w-full rounded-ctl border border-bm-line bg-bm-white"
                />
              )
            ) : (
              <div className="flex flex-col items-center gap-1 text-xs text-bm-ink-muted">
                <FileText className="h-6 w-6" aria-hidden="true" />
                <span className="truncate max-w-[220px] font-semibold text-bm-ink">
                  {displayName}
                </span>
              </div>
            )}
          </div>

          {files.length > 1 && isImage && (
            <div className="flex items-center gap-1.5 overflow-x-auto border-t border-bm-line bg-bm-surface/60 px-2.5 py-1.5">
              {objectUrls.map((thumbUrl, idx) => (
                <button
                  key={`${files[idx]?.name}-${idx}`}
                  type="button"
                  onClick={() => setPreviewIndex(idx)}
                  aria-label={`Xem ảnh ${idx + 1}`}
                  className={`h-9 w-9 shrink-0 overflow-hidden rounded border transition-colors ${
                    idx === safeIndex
                      ? "border-bm-orange-dark ring-1 ring-bm-orange-dark"
                      : "border-bm-line opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={thumbUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-bm-line bg-bm-white px-3 py-2 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <Badge variant={isImage ? "orange" : "gray"} className="shrink-0">
                  {isImage ? "Ảnh → PDF" : "PDF"}
                </Badge>
                {!firstFile && existingUrl && (
                  <Badge variant="outline" className="shrink-0">
                    Hiện tại
                  </Badge>
                )}
                <span className="font-semibold text-bm-ink truncate">{displayName}</span>
              </div>
              {firstFile && (
                <span className="text-bm-ink-muted shrink-0 bm-tabular">
                  {formatFileSize(totalBytes)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 text-xs pt-0.5">
              {activePreviewUrl && (
                <a
                  href={activePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-bm-orange-dark hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Mở lớn
                </a>
              )}
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1 font-bold text-bm-ink hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Đổi tệp
              </button>
              {firstFile ? (
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-0.5 font-bold text-bm-red-dark hover:underline"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Bỏ chọn
                </button>
              ) : (
                existingActionLabel &&
                onExistingAction && (
                  <button
                    type="button"
                    onClick={onExistingAction}
                    className="inline-flex items-center gap-0.5 font-bold text-bm-red-dark hover:underline"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    {existingActionLabel}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function formatDateVi(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

export default function ExamBankAdminPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const examFileRef = useRef<HTMLInputElement>(null);
  const solutionFileRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const [filterProvince, setFilterProvince] = useState("all");
  const [filterType, setFilterType] = useState<ExamBankType | "all">("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "published" | "hidden">("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPaper, setEditingPaper] = useState<ExamBankPaper | null>(null);
  const [deletingPaper, setDeletingPaper] = useState<ExamBankPaper | null>(null);

  const [title, setTitle] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [provinceCode, setProvinceCode] = useState("ha-noi");
  const [examYear, setExamYear] = useState<number>(new Date().getFullYear());
  const [examType, setExamType] = useState<ExamBankType>("chuyen_toan");
  const [isPublished, setIsPublished] = useState(true);
  const [examFiles, setExamFiles] = useState<File[]>([]);
  const [solutionFiles, setSolutionFiles] = useState<File[]>([]);
  const [removeSolution, setRemoveSolution] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, filterProvince, filterType, filterStatus, pageSize]);

  const { data: pageResult, isLoading, isFetching } = useQuery({
    queryKey: [
      "exam-bank-admin",
      {
        page,
        pageSize,
        query: debouncedQuery,
        provinceCode: filterProvince,
        examType: filterType,
        status: filterStatus,
      },
    ],
    placeholderData: keepPreviousData,
    queryFn: () =>
      fetchAdminExamBankPapersPaginated({
        page,
        pageSize,
        query: debouncedQuery,
        provinceCode: filterProvince,
        examType: filterType,
        status: filterStatus,
      }),
  });

  const filtered = pageResult?.data ?? [];
  const totalCount = pageResult?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const { data: existingExamUrl, isLoading: existingExamLoading } = useQuery({
    queryKey: ["admin-exam-bank-paper-url", editingPaper?.id, editingPaper?.exam_file_path],
    enabled: Boolean(dialogOpen && editingPaper?.exam_file_path && examFiles.length === 0),
    staleTime: 30 * 60_000,
    queryFn: () => getExamPaperSignedUrl(editingPaper!.exam_file_path),
  });

  const { data: existingSolutionUrl, isLoading: existingSolutionLoading } = useQuery({
    queryKey: [
      "admin-exam-bank-solution-url",
      editingPaper?.id,
      editingPaper?.solution_file_path,
    ],
    enabled: Boolean(
      dialogOpen &&
        editingPaper?.solution_file_path &&
        solutionFiles.length === 0 &&
        !removeSolution,
    ),
    staleTime: 30 * 60_000,
    queryFn: () => getExamSolutionSignedUrl(editingPaper!.solution_file_path!),
  });

  function invalidateExamBank() {
    queryClient.invalidateQueries({ queryKey: ["exam-bank-admin"] });
    queryClient.invalidateQueries({ queryKey: ["exam-bank-papers"] });
    queryClient.invalidateQueries({ queryKey: ["exam-bank-new-count"] });
    queryClient.invalidateQueries({ queryKey: ["exam-bank-paper-url"] });
    queryClient.invalidateQueries({ queryKey: ["exam-bank-solution-url"] });
    queryClient.invalidateQueries({ queryKey: ["admin-exam-bank-paper-url"] });
    queryClient.invalidateQueries({ queryKey: ["admin-exam-bank-solution-url"] });
  }

  function resetForm() {
    setEditingPaper(null);
    setTitle("");
    setSchoolName("");
    setProvinceCode("ha-noi");
    setExamYear(new Date().getFullYear());
    setExamType("chuyen_toan");
    setIsPublished(true);
    setExamFiles([]);
    setSolutionFiles([]);
    setRemoveSolution(false);
    if (examFileRef.current) examFileRef.current.value = "";
    if (solutionFileRef.current) solutionFileRef.current.value = "";
  }

  function openCreateDialog() {
    resetForm();
    setDialogOpen(true);
  }

  function openEditDialog(paper: ExamBankPaper) {
    setEditingPaper(paper);
    setTitle(paper.title);
    setSchoolName(paper.school_name);
    setProvinceCode(paper.province_code);
    setExamYear(paper.exam_year);
    setExamType(paper.exam_type);
    setIsPublished(paper.is_published);
    setExamFiles([]);
    setSolutionFiles([]);
    setRemoveSolution(false);
    if (examFileRef.current) examFileRef.current.value = "";
    if (solutionFileRef.current) solutionFileRef.current.value = "";
    setDialogOpen(true);
  }

  const saveMutation = useMutation({
    mutationFn: async () => {
      const province = getProvinceByCode(provinceCode);
      if (!province) throw new Error("Vui lòng chọn tỉnh, thành hợp lệ.");
      const preparedExamFile = await prepareUploadFile(examFiles, title || "de-thi");
      const preparedSolutionFile = await prepareUploadFile(
        solutionFiles,
        `${title || "de-thi"}-loi-giai`,
      );

      if (editingPaper) {
        return updateExamBankPaper(editingPaper.id, {
          title,
          school_name: schoolName,
          province_code: province.code,
          province_name: province.name,
          exam_year: examYear,
          exam_type: examType,
          is_published: isPublished,
          examFile: preparedExamFile,
          solutionFile: preparedSolutionFile,
          removeSolution,
          previousExamFilePath: editingPaper.exam_file_path,
          previousSolutionFilePath: editingPaper.solution_file_path,
        });
      }

      if (!preparedExamFile) {
        throw new Error("Vui lòng chọn tệp PDF hoặc ảnh đề thi.");
      }

      return createExamBankPaper({
        title,
        school_name: schoolName,
        province_code: province.code,
        province_name: province.name,
        exam_year: examYear,
        exam_type: examType,
        is_published: isPublished,
        examFile: preparedExamFile,
        solutionFile: preparedSolutionFile,
        createdBy: user?.id ?? null,
      });
    },
    onSuccess: () => {
      toast.success(editingPaper ? "Đã cập nhật đề thi." : "Đã đăng đề thi mới!");
      setDialogOpen(false);
      resetForm();
      invalidateExamBank();
    },
    onError: (err: Error) => {
      toast.error(err.message || "Không thể lưu đề thi.");
    },
  });

  const togglePublishMutation = useMutation({
    mutationFn: ({ id, next }: { id: string; next: boolean }) =>
      toggleExamBankPaperPublished(id, next),
    onSuccess: (_data, vars) => {
      toast.success(vars.next ? "Đã hiện đề lên Kho đề." : "Đã ẩn đề khỏi Kho đề.");
      invalidateExamBank();
    },
    onError: () => {
      toast.error("Không thể đổi trạng thái hiển thị.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (paper: ExamBankPaper) => deleteExamBankPaper(paper),
    onSuccess: () => {
      toast.success("Đã xoá đề thi.");
      setDeletingPaper(null);
      invalidateExamBank();
    },
    onError: () => {
      toast.error("Không thể xoá đề thi.");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !schoolName.trim()) {
      toast.error("Vui lòng nhập đầy đủ tiêu đề và tên trường.");
      return;
    }
    if (!editingPaper && examFiles.length === 0) {
      toast.error("Vui lòng chọn tệp PDF hoặc ảnh đề thi.");
      return;
    }
    saveMutation.mutate();
  }

  return (
    <div className="space-y-4">
      <header className="rounded-card border-2 border-bm-ink bg-bm-white p-4 shadow-hard-s flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-[26px] font-extrabold text-bm-ink">
            Quản lý kho đề thi đặc sắc
          </h1>
          <p className="text-sm text-bm-ink-muted">
            Đăng nhanh đề thi vào 10, gắn tệp lời giải (chỉ mở cho học viên đã đóng học phí) và quản lý hiển thị.
          </p>
        </div>

        <Button type="button" onClick={openCreateDialog} className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Đăng đề mới
        </Button>
      </header>

      <section className="rounded-card border border-bm-line bg-bm-white p-3.5 grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-3 items-end">
        <div>
          <span className="block text-xs font-bold text-bm-ink-muted mb-1">Tìm kiếm</span>
          <BmSearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            placeholder="Tìm theo tên đề, trường, tỉnh..."
          />
        </div>

        <div>
          <Label htmlFor="admin-bank-province" className="text-xs font-bold text-bm-ink-muted mb-1 block">
            Tỉnh, thành
          </Label>
          <ProvinceCombobox
            id="admin-bank-province"
            value={filterProvince}
            onChange={setFilterProvince}
            includeAllOption
          />
        </div>

        <div>
          <Label htmlFor="admin-bank-type" className="text-xs font-bold text-bm-ink-muted mb-1 block">
            Loại đề
          </Label>
          <Select
            value={filterType}
            onValueChange={(v) => setFilterType(v as ExamBankType | "all")}
          >
            <SelectTrigger id="admin-bank-type" className="min-h-[44px]">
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

        <div>
          <Label htmlFor="admin-bank-status" className="text-xs font-bold text-bm-ink-muted mb-1 block">
            Hiển thị
          </Label>
          <Select
            value={filterStatus}
            onValueChange={(v) => setFilterStatus(v as "all" | "published" | "hidden")}
          >
            <SelectTrigger id="admin-bank-status" className="min-h-[44px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="published">Đang hiện</SelectItem>
              <SelectItem value="hidden">Đang ẩn</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-bm-ink-muted bm-tabular">
          {totalCount} đề thi
        </p>
        {isFetching && !isLoading && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-bm-ink-muted">
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            Đang cập nhật...
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-card" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <BmEmptyState
          expression="focus"
          title="Chưa có đề nào phù hợp"
          description="Bấm Đăng đề mới để thêm đề thi đặc sắc vào hệ thống."
          actionLabel="Đăng đề mới"
          onAction={openCreateDialog}
        />
      ) : (
        <>
          <div className="space-y-2.5">
            {filtered.map((paper) => (
            <article
              key={paper.id}
              className="rounded-card border border-bm-line hover:border-bm-ink bg-bm-white px-4 py-3.5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {isNewExamPaper(paper.created_at) && (
                    <Badge variant="ink" className="text-xs px-2.5 py-0.5">
                      Mới
                    </Badge>
                  )}
                  <Badge
                    variant={paper.is_published ? "green" : "gray"}
                    className="text-xs px-2.5 py-0.5"
                  >
                    {paper.is_published ? "Đang hiện" : "Đang ẩn"}
                  </Badge>
                  <h2 className="font-display text-base sm:text-[17px] font-extrabold text-bm-ink leading-snug">
                    {paper.title}
                  </h2>
                </div>

                <p className="text-[13px] text-bm-ink-muted">
                  {paper.school_name} • {paper.province_name} • Năm {paper.exam_year} • Thêm ngày{" "}
                  {formatDateVi(paper.created_at)}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <Badge variant="orange" className="text-xs px-2.5 py-0.5">
                    {EXAM_BANK_TYPE_LABELS[paper.exam_type]}
                  </Badge>
                  <Badge
                    variant={paper.has_solution ? "yellow" : "outline"}
                    className="text-xs px-2.5 py-0.5"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {paper.has_solution ? "Có lời giải chi tiết" : "Chưa có lời giải"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={paper.is_published ? "Ẩn đề" : "Hiện đề"}
                      onClick={() =>
                        togglePublishMutation.mutate({ id: paper.id, next: !paper.is_published })
                      }
                      disabled={togglePublishMutation.isPending}
                    >
                      {paper.is_published ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{paper.is_published ? "Ẩn đề" : "Hiện đề"}</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Sửa"
                      onClick={() => openEditDialog(paper)}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Chỉnh sửa</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      aria-label="Xoá"
                      onClick={() => setDeletingPaper(paper)}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Xoá đề</TooltipContent>
                </Tooltip>
              </div>
            </article>
          ))}
          </div>

          <BmPagination
            page={page}
            totalPages={totalPages}
            totalItems={totalCount}
            itemLabel="đề"
            pageSize={pageSize}
            pageSizeOptions={[15, 30, 50]}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </>
      )}

      {/* Create / Edit Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-bm-white border-2 border-bm-ink rounded-card">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-extrabold text-bm-ink">
              {editingPaper ? "Chỉnh sửa đề thi" : "Đăng đề thi đặc sắc mới"}
            </DialogTitle>
            <DialogDescription className="text-sm text-bm-ink-muted">
              Điền thông tin đề và đính kèm PDF đề thi (cùng PDF lời giải nếu có) để xuất bản ngay.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="bank-title" className="font-bold text-sm mb-1.5 block">
                  Tiêu đề đề thi <span className="text-bm-red">*</span>
                </Label>
                <Input
                  id="bank-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Đề thi thử vào lớp 10 chuyên Toán, vòng 1, năm 2027"
                  required
                />
              </div>

              <div>
                <Label htmlFor="bank-school" className="font-bold text-sm mb-1.5 block">
                  Trường / Đơn vị ra đề <span className="text-bm-red">*</span>
                </Label>
                <Input
                  id="bank-school"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Ví dụ: THPT chuyên Khoa học Tự nhiên"
                  required
                />
              </div>

              <div>
                <Label htmlFor="bank-province" className="font-bold text-sm mb-1.5 block">
                  Tỉnh, thành <span className="text-bm-red">*</span>
                </Label>
                <ProvinceCombobox
                  id="bank-province"
                  value={provinceCode}
                  onChange={setProvinceCode}
                />
              </div>

              <div>
                <Label htmlFor="bank-year" className="font-bold text-sm mb-1.5 block">
                  Năm thi <span className="text-bm-red">*</span>
                </Label>
                <Input
                  id="bank-year"
                  type="number"
                  min={2010}
                  max={2100}
                  value={examYear}
                  onChange={(e) => setExamYear(Number(e.target.value) || new Date().getFullYear())}
                  required
                />
              </div>

              <div>
                <Label htmlFor="bank-type" className="font-bold text-sm mb-1.5 block">
                  Loại đề <span className="text-bm-red">*</span>
                </Label>
                <Select value={examType} onValueChange={(v) => setExamType(v as ExamBankType)}>
                  <SelectTrigger id="bank-type" className="min-h-[44px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EXAM_BANK_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {EXAM_BANK_TYPE_LABELS[t]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <ExamBankFileField
                  id="bank-exam-file"
                  label="Tệp đề thi (PDF hoặc ảnh)"
                  required={!editingPaper}
                  files={examFiles}
                  inputRef={examFileRef}
                  onSelectFiles={setExamFiles}
                  onClear={() => {
                    setExamFiles([]);
                    if (examFileRef.current) examFileRef.current.value = "";
                  }}
                  existingUrl={editingPaper ? existingExamUrl : null}
                  existingLoading={Boolean(editingPaper && examFiles.length === 0 && existingExamLoading)}
                  existingIsImage={isExamBankImagePath(editingPaper?.exam_file_path)}
                  existingName={editingPaper?.exam_file_path}
                  existingNote={editingPaper ? "Đang giữ tệp đề hiện tại" : null}
                />

                <ExamBankFileField
                  id="bank-solution-file"
                  label="Tệp lời giải (tuỳ chọn)"
                  files={solutionFiles}
                  inputRef={solutionFileRef}
                  onSelectFiles={(nextFiles) => {
                    setSolutionFiles(nextFiles);
                    if (nextFiles.length > 0) setRemoveSolution(false);
                  }}
                  onClear={() => {
                    setSolutionFiles([]);
                    if (solutionFileRef.current) solutionFileRef.current.value = "";
                  }}
                  existingUrl={
                    editingPaper?.has_solution && !removeSolution ? existingSolutionUrl : null
                  }
                  existingLoading={Boolean(
                    editingPaper?.has_solution &&
                      solutionFiles.length === 0 &&
                      !removeSolution &&
                      existingSolutionLoading,
                  )}
                  existingIsImage={isExamBankImagePath(editingPaper?.solution_file_path)}
                  existingName={editingPaper?.solution_file_path}
                  existingNote={
                    editingPaper?.has_solution
                      ? removeSolution
                        ? "Sẽ xoá lời giải"
                        : "Đang có tệp lời giải"
                      : null
                  }
                  existingActionLabel={
                    editingPaper?.has_solution
                      ? removeSolution
                        ? "Giữ lại"
                        : "Xoá lời giải"
                      : null
                  }
                  onExistingAction={() => setRemoveSolution((prev) => !prev)}
                />
              </div>

              <div className="sm:col-span-2 flex items-center justify-between rounded-ctl border border-bm-line bg-bm-surface px-3.5 py-2.5">
                <div>
                  <Label htmlFor="bank-published" className="font-bold text-sm text-bm-ink">
                    Hiển thị công khai trên Kho đề
                  </Label>
                  <p className="text-xs text-bm-ink-muted">
                    Tắt tuỳ chọn này nếu muốn lưu nháp hoặc tạm ẩn đề khỏi học sinh.
                  </p>
                </div>
                <Switch
                  id="bank-published"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
              </div>
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Huỷ
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {editingPaper ? "Lưu thay đổi" : "Đăng đề ngay"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(deletingPaper)}
        onOpenChange={(open) => {
          if (!open) setDeletingPaper(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xoá đề thi này?</AlertDialogTitle>
            <AlertDialogDescription>
              Đề &quot;{deletingPaper?.title}&quot; và các tệp PDF liên quan sẽ bị xoá vĩnh viễn.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Huỷ</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground"
              onClick={() => deletingPaper && deleteMutation.mutate(deletingPaper)}
            >
              Xoá vĩnh viễn
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
