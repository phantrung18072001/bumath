import { supabase } from "@/lib/supabase";
import { matchesAccentInsensitive, normalizeVietnamese } from "@/lib/constants/provinces";

export type ExamBankType = "chuyen_toan" | "toan_dieu_kien" | "thi_thu" | "hsg";

export const EXAM_BANK_TYPE_LABELS: Record<ExamBankType, string> = {
  chuyen_toan: "Chuyên Toán",
  toan_dieu_kien: "Toán điều kiện",
  thi_thu: "Thi thử",
  hsg: "Học sinh giỏi",
};

export const EXAM_BANK_TYPES: readonly ExamBankType[] = [
  "chuyen_toan",
  "toan_dieu_kien",
  "thi_thu",
  "hsg",
] as const;

export interface ExamBankPaper {
  id: string;
  title: string;
  school_name: string;
  province_code: string;
  province_name: string;
  exam_year: number;
  exam_type: ExamBankType;
  exam_file_path: string;
  solution_file_path: string | null;
  has_solution: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateExamBankInput {
  title: string;
  school_name: string;
  province_code: string;
  province_name: string;
  exam_year: number;
  exam_type: ExamBankType;
  is_published?: boolean;
  examFile: File;
  solutionFile?: File | null;
  createdBy?: string | null;
}

export interface UpdateExamBankInput {
  title: string;
  school_name: string;
  province_code: string;
  province_name: string;
  exam_year: number;
  exam_type: ExamBankType;
  is_published: boolean;
  examFile?: File | null;
  solutionFile?: File | null;
  removeSolution?: boolean;
  previousExamFilePath: string;
  previousSolutionFilePath: string | null;
}

const PAPERS_BUCKET = "exam-bank-papers";
const SOLUTIONS_BUCKET = "exam-bank-solutions";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const ALLOWED_EXAM_BANK_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function getExamBankFileExtension(filePath: string): string {
  const clean = filePath.split("?")[0] ?? "";
  const ext = clean.split(".").pop()?.toLowerCase();
  return ext && ext.length <= 5 ? ext : "pdf";
}

export function isExamBankImagePath(filePath?: string | null): boolean {
  if (!filePath) return false;
  return /\.(png|jpe?g|webp)$/i.test(filePath.split("?")[0] ?? "");
}

export function isAllowedExamBankFile(file: File): boolean {
  if (file.type && ALLOWED_EXAM_BANK_MIME_TYPES.has(file.type)) return true;
  return /\.(pdf|png|jpe?g|webp)$/i.test(file.name);
}

function resolveContentType(file: File): string {
  if (file.type) return file.type;
  const ext = getExamBankFileExtension(file.name);
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  if (ext === "jpg" || ext === "jpeg") return "image/jpeg";
  return "application/pdf";
}

const EXAM_BANK_VIEW_COLUMNS =
  "id, title, school_name, province_code, province_name, exam_year, exam_type, exam_file_path, solution_file_path, has_solution, is_published, created_at, updated_at";

const EXAM_BANK_ADMIN_COLUMNS =
  "id, title, school_name, province_code, province_name, exam_year, exam_type, exam_file_path, solution_file_path, is_published, created_at, updated_at";

export function isNewExamPaper(createdAt: string, nowMs = Date.now()): boolean {
  const createdMs = new Date(createdAt).getTime();
  if (Number.isNaN(createdMs)) return false;
  return nowMs - createdMs <= SEVEN_DAYS_MS && nowMs >= createdMs - 60_000;
}

export function filterExamBankPapers(
  papers: ExamBankPaper[],
  filters: {
    query?: string;
    provinceCode?: string;
    examType?: ExamBankType | "all";
    savedOnly?: boolean;
    savedIds?: Set<string>;
  },
): ExamBankPaper[] {
  const query = filters.query?.trim() ?? "";
  const provinceCode = filters.provinceCode ?? "all";
  const examType = filters.examType ?? "all";

  return papers.filter((paper) => {
    if (provinceCode !== "all" && paper.province_code !== provinceCode) return false;
    if (examType !== "all" && paper.exam_type !== examType) return false;
    if (filters.savedOnly && filters.savedIds && !filters.savedIds.has(paper.id)) return false;
    if (query) {
      const searchable = `${paper.title} ${paper.school_name} ${paper.province_name} ${paper.exam_year}`;
      if (!matchesAccentInsensitive(searchable, query)) return false;
    }
    return true;
  });
}

function buildStoragePath(file: File): string {
  const ext = file.name.split(".").pop()?.toLowerCase() || "pdf";
  const random = Math.random().toString(36).slice(2, 8);
  return `${Date.now()}-${random}.${ext}`;
}

export interface PaginatedExamBankResult {
  data: ExamBankPaper[];
  total: number;
}

function toIlikeTerm(rawQuery: string): string {
  const normalized = normalizeVietnamese(rawQuery);
  return normalized.replace(/[%_\\]/g, "\\$&");
}

export interface ExamBankPaginatedParams {
  page: number;
  pageSize: number;
  query?: string;
  provinceCode?: string;
  examType?: ExamBankType | "all";
  savedOnly?: boolean;
  savedIds?: string[];
}

export interface AdminExamBankPaginatedParams {
  page: number;
  pageSize: number;
  query?: string;
  provinceCode?: string;
  examType?: ExamBankType | "all";
  status?: "all" | "published" | "hidden";
}

export async function fetchExamBankPapersPaginated(
  params: ExamBankPaginatedParams,
): Promise<PaginatedExamBankResult> {
  const {
    page,
    pageSize,
    query = "",
    provinceCode = "all",
    examType = "all",
    savedOnly = false,
    savedIds = [],
  } = params;

  if (savedOnly && savedIds.length === 0) {
    return { data: [], total: 0 };
  }

  const from = Math.max(0, (page - 1) * pageSize);
  const to = from + pageSize - 1;

  let req = supabase
    .from("exam_bank_papers_view")
    .select(EXAM_BANK_VIEW_COLUMNS, { count: "exact" })
    .eq("is_published", true);

  if (provinceCode !== "all") {
    req = req.eq("province_code", provinceCode);
  }
  if (examType !== "all") {
    req = req.eq("exam_type", examType);
  }
  if (savedOnly) {
    req = req.in("id", savedIds);
  }
  const term = toIlikeTerm(query);
  if (term) {
    req = req.ilike("search_text", `%${term}%`);
  }

  const { data, error, count } = await req
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;
  return {
    data: (data ?? []) as ExamBankPaper[],
    total: count ?? 0,
  };
}

export async function fetchAdminExamBankPapersPaginated(
  params: AdminExamBankPaginatedParams,
): Promise<PaginatedExamBankResult> {
  const {
    page,
    pageSize,
    query = "",
    provinceCode = "all",
    examType = "all",
    status = "all",
  } = params;

  const from = Math.max(0, (page - 1) * pageSize);
  const to = from + pageSize - 1;

  let req = supabase
    .from("exam_bank_papers")
    .select(EXAM_BANK_ADMIN_COLUMNS, { count: "exact" });

  if (provinceCode !== "all") {
    req = req.eq("province_code", provinceCode);
  }
  if (examType !== "all") {
    req = req.eq("exam_type", examType);
  }
  if (status === "published") {
    req = req.eq("is_published", true);
  } else if (status === "hidden") {
    req = req.eq("is_published", false);
  }
  const term = toIlikeTerm(query);
  if (term) {
    req = req.ilike("search_text", `%${term}%`);
  }

  const { data, error, count } = await req
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;
  const rows = ((data ?? []) as Array<Omit<ExamBankPaper, "has_solution">>).map((row) => ({
    ...row,
    has_solution: Boolean(row.solution_file_path && row.solution_file_path.length > 0),
  }));
  return {
    data: rows,
    total: count ?? 0,
  };
}

export async function fetchExamBankPapers(): Promise<ExamBankPaper[]> {
  const { data, error } = await supabase
    .from("exam_bank_papers_view")
    .select(EXAM_BANK_VIEW_COLUMNS)
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) throw error;
  return (data ?? []) as ExamBankPaper[];
}

export async function fetchAdminExamBankPapers(): Promise<ExamBankPaper[]> {
  const { data, error } = await supabase
    .from("exam_bank_papers")
    .select(EXAM_BANK_ADMIN_COLUMNS)
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) throw error;
  return ((data ?? []) as Array<Omit<ExamBankPaper, "has_solution">>).map((row) => ({
    ...row,
    has_solution: Boolean(row.solution_file_path && row.solution_file_path.length > 0),
  }));
}

export async function countNewExamBankPapers(): Promise<number> {
  const { data, error } = await supabase.rpc("count_new_exam_bank_papers");
  if (error) throw error;
  return typeof data === "number" ? data : Number(data ?? 0);
}

export async function checkHasActiveTuition(): Promise<boolean> {
  const { data, error } = await supabase.rpc("has_active_tuition");
  if (error) return false;
  return Boolean(data);
}

export async function fetchSavedExamPaperIds(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from("saved_exam_papers")
    .select("paper_id")
    .eq("user_id", userId)
    .limit(500);

  if (error) throw error;
  return ((data ?? []) as Array<{ paper_id: string }>).map((row) => row.paper_id);
}

export async function toggleSavedExamPaper(
  userId: string,
  paperId: string,
  currentlySaved: boolean,
): Promise<boolean> {
  if (currentlySaved) {
    const { error } = await supabase
      .from("saved_exam_papers")
      .delete()
      .eq("user_id", userId)
      .eq("paper_id", paperId);
    if (error) throw error;
    return false;
  }

  const { error } = await supabase
    .from("saved_exam_papers")
    .insert({ user_id: userId, paper_id: paperId });
  if (error) throw error;
  return true;
}

export async function getExamPaperSignedUrl(filePath: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from(PAPERS_BUCKET)
    .createSignedUrl(filePath, 3600);
  if (error) throw error;
  return data.signedUrl;
}

export async function getExamSolutionSignedUrl(filePath: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from(SOLUTIONS_BUCKET)
    .createSignedUrl(filePath, 3600);
  if (error) throw error;
  return data.signedUrl;
}

export async function createExamBankPaper(input: CreateExamBankInput): Promise<ExamBankPaper> {
  const examPath = buildStoragePath(input.examFile);
  const { error: examUploadError } = await supabase.storage
    .from(PAPERS_BUCKET)
    .upload(examPath, input.examFile, {
      contentType: resolveContentType(input.examFile),
      upsert: false,
    });
  if (examUploadError) throw examUploadError;

  let solutionPath: string | null = null;
  if (input.solutionFile) {
    solutionPath = buildStoragePath(input.solutionFile);
    const { error: solUploadError } = await supabase.storage
      .from(SOLUTIONS_BUCKET)
      .upload(solutionPath, input.solutionFile, {
        contentType: resolveContentType(input.solutionFile),
        upsert: false,
      });
    if (solUploadError) {
      await supabase.storage.from(PAPERS_BUCKET).remove([examPath]).catch(() => {});
      throw solUploadError;
    }
  }

  const { data, error } = await supabase
    .from("exam_bank_papers")
    .insert({
      title: input.title.trim(),
      school_name: input.school_name.trim(),
      province_code: input.province_code,
      province_name: input.province_name,
      exam_year: input.exam_year,
      exam_type: input.exam_type,
      exam_file_path: examPath,
      solution_file_path: solutionPath,
      is_published: input.is_published ?? true,
      created_by: input.createdBy ?? null,
    })
    .select(EXAM_BANK_ADMIN_COLUMNS)
    .single();

  if (error) {
    await supabase.storage.from(PAPERS_BUCKET).remove([examPath]).catch(() => {});
    if (solutionPath) {
      await supabase.storage.from(SOLUTIONS_BUCKET).remove([solutionPath]).catch(() => {});
    }
    throw error;
  }

  const row = data as Omit<ExamBankPaper, "has_solution">;
  return {
    ...row,
    has_solution: Boolean(row.solution_file_path),
  };
}

export async function updateExamBankPaper(
  id: string,
  input: UpdateExamBankInput,
): Promise<ExamBankPaper> {
  let nextExamPath = input.previousExamFilePath;
  let uploadedExamPath: string | null = null;

  if (input.examFile) {
    uploadedExamPath = buildStoragePath(input.examFile);
    const { error: uploadErr } = await supabase.storage
      .from(PAPERS_BUCKET)
      .upload(uploadedExamPath, input.examFile, {
        contentType: resolveContentType(input.examFile),
        upsert: false,
      });
    if (uploadErr) throw uploadErr;
    nextExamPath = uploadedExamPath;
  }

  let nextSolutionPath = input.removeSolution ? null : input.previousSolutionFilePath;
  let uploadedSolutionPath: string | null = null;

  if (input.solutionFile) {
    uploadedSolutionPath = buildStoragePath(input.solutionFile);
    const { error: uploadErr } = await supabase.storage
      .from(SOLUTIONS_BUCKET)
      .upload(uploadedSolutionPath, input.solutionFile, {
        contentType: resolveContentType(input.solutionFile),
        upsert: false,
      });
    if (uploadErr) {
      if (uploadedExamPath) {
        await supabase.storage.from(PAPERS_BUCKET).remove([uploadedExamPath]).catch(() => {});
      }
      throw uploadErr;
    }
    nextSolutionPath = uploadedSolutionPath;
  }

  const { data, error } = await supabase
    .from("exam_bank_papers")
    .update({
      title: input.title.trim(),
      school_name: input.school_name.trim(),
      province_code: input.province_code,
      province_name: input.province_name,
      exam_year: input.exam_year,
      exam_type: input.exam_type,
      is_published: input.is_published,
      exam_file_path: nextExamPath,
      solution_file_path: nextSolutionPath,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select(EXAM_BANK_ADMIN_COLUMNS)
    .single();

  if (error) {
    if (uploadedExamPath) {
      await supabase.storage.from(PAPERS_BUCKET).remove([uploadedExamPath]).catch(() => {});
    }
    if (uploadedSolutionPath) {
      await supabase.storage.from(SOLUTIONS_BUCKET).remove([uploadedSolutionPath]).catch(() => {});
    }
    throw error;
  }

  if (uploadedExamPath && input.previousExamFilePath !== uploadedExamPath) {
    await supabase.storage.from(PAPERS_BUCKET).remove([input.previousExamFilePath]).catch(() => {});
  }
  if (
    input.previousSolutionFilePath &&
    (uploadedSolutionPath || input.removeSolution) &&
    input.previousSolutionFilePath !== nextSolutionPath
  ) {
    await supabase.storage
      .from(SOLUTIONS_BUCKET)
      .remove([input.previousSolutionFilePath])
      .catch(() => {});
  }

  const row = data as Omit<ExamBankPaper, "has_solution">;
  return {
    ...row,
    has_solution: Boolean(row.solution_file_path),
  };
}

export async function toggleExamBankPaperPublished(
  id: string,
  isPublished: boolean,
): Promise<void> {
  const { error } = await supabase
    .from("exam_bank_papers")
    .update({ is_published: isPublished, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteExamBankPaper(paper: {
  id: string;
  exam_file_path: string;
  solution_file_path: string | null;
}): Promise<void> {
  const { error } = await supabase.from("exam_bank_papers").delete().eq("id", paper.id);
  if (error) throw error;

  await supabase.storage.from(PAPERS_BUCKET).remove([paper.exam_file_path]).catch(() => {});
  if (paper.solution_file_path) {
    await supabase.storage.from(SOLUTIONS_BUCKET).remove([paper.solution_file_path]).catch(() => {});
  }
}
