import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockRpc, mockFrom, mockStorageFrom } = vi.hoisted(() => ({
  mockRpc: vi.fn(),
  mockFrom: vi.fn(),
  mockStorageFrom: vi.fn(),
}));

vi.mock("@/lib/supabase", () => ({
  supabase: {
    rpc: mockRpc,
    from: mockFrom,
    storage: {
      from: mockStorageFrom,
    },
  },
}));

import {
  checkHasActiveTuition,
  countNewExamBankPapers,
  fetchExamBankPapersPaginated,
  filterExamBankPapers,
  isNewExamPaper,
  toggleSavedExamPaper,
  updateExamBankPaper,
  type ExamBankPaper,
} from "./exam-bank";

const SAMPLE_PAPERS: ExamBankPaper[] = [
  {
    id: "p1",
    title: "Đề thi thử vào lớp 10 chuyên Toán, vòng 1, năm 2027",
    school_name: "THPT chuyên Khoa học Tự nhiên",
    province_code: "ha-noi",
    province_name: "Hà Nội",
    exam_year: 2027,
    exam_type: "thi_thu",
    exam_file_path: "17000-khtn.pdf",
    solution_file_path: "17000-khtn-sol.pdf",
    has_solution: true,
    is_published: true,
    created_at: "2026-12-15T10:00:00.000Z",
    updated_at: "2026-12-15T10:00:00.000Z",
  },
  {
    id: "p2",
    title: "Đề tuyển sinh lớp 10 chuyên Toán, năm 2026",
    school_name: "Phổ thông Năng khiếu – ĐHQG TP.HCM",
    province_code: "tp-ho-chi-minh",
    province_name: "TP. Hồ Chí Minh",
    exam_year: 2026,
    exam_type: "chuyen_toan",
    exam_file_path: "16000-ptnk.pdf",
    solution_file_path: null,
    has_solution: false,
    is_published: true,
    created_at: "2026-12-01T10:00:00.000Z",
    updated_at: "2026-12-01T10:00:00.000Z",
  },
];

describe("exam-bank helpers & API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("marks papers within 7 days as new", () => {
    const now = new Date("2026-12-17T09:00:00.000Z").getTime();
    expect(isNewExamPaper("2026-12-15T10:00:00.000Z", now)).toBe(true);
    expect(isNewExamPaper("2026-12-01T10:00:00.000Z", now)).toBe(false);
  });

  it("filters papers with accent-insensitive query, province, exam type, and saved state", () => {
    expect(
      filterExamBankPapers(SAMPLE_PAPERS, { query: "khoa hoc tu nhien" }).map((p) => p.id),
    ).toEqual(["p1"]);

    expect(
      filterExamBankPapers(SAMPLE_PAPERS, { provinceCode: "tp-ho-chi-minh" }).map((p) => p.id),
    ).toEqual(["p2"]);

    expect(
      filterExamBankPapers(SAMPLE_PAPERS, { examType: "chuyen_toan" }).map((p) => p.id),
    ).toEqual(["p2"]);

    expect(
      filterExamBankPapers(SAMPLE_PAPERS, {
        savedOnly: true,
        savedIds: new Set(["p2"]),
      }).map((p) => p.id),
    ).toEqual(["p2"]);
  });

  it("counts new papers via count_new_exam_bank_papers RPC", async () => {
    mockRpc.mockResolvedValue({ data: 3, error: null });
    await expect(countNewExamBankPapers()).resolves.toBe(3);
    expect(mockRpc).toHaveBeenCalledWith("count_new_exam_bank_papers");
  });

  it("returns false from checkHasActiveTuition when RPC errors", async () => {
    mockRpc.mockResolvedValue({ data: null, error: { message: "unauthorized" } });
    await expect(checkHasActiveTuition()).resolves.toBe(false);
  });

  it("inserts or deletes saved_exam_papers when toggling save", async () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    mockFrom.mockReturnValue({ insert });
    await expect(toggleSavedExamPaper("u1", "p1", false)).resolves.toBe(true);
    expect(insert).toHaveBeenCalledWith({ user_id: "u1", paper_id: "p1" });

    const eq2 = vi.fn().mockResolvedValue({ error: null });
    const eq1 = vi.fn().mockReturnValue({ eq: eq2 });
    const del = vi.fn().mockReturnValue({ eq: eq1 });
    mockFrom.mockReturnValue({ delete: del });
    await expect(toggleSavedExamPaper("u1", "p1", true)).resolves.toBe(false);
    expect(eq1).toHaveBeenCalledWith("user_id", "u1");
    expect(eq2).toHaveBeenCalledWith("paper_id", "p1");
  });

  it("short-circuits savedOnly pagination when user has no saved IDs", async () => {
    const result = await fetchExamBankPapersPaginated({
      page: 1,
      pageSize: 10,
      savedOnly: true,
      savedIds: [],
    });
    expect(result).toEqual({ data: [], total: 0 });
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it("applies server-side range, filters, and normalized search_text ilike", async () => {
    const range = vi.fn().mockResolvedValue({ data: SAMPLE_PAPERS, count: 25, error: null });
    const order = vi.fn().mockReturnValue({ range });
    const ilike = vi.fn().mockReturnValue({ order });
    const eqType = vi.fn().mockReturnValue({ ilike });
    const eqProvince = vi.fn().mockReturnValue({ eq: eqType });
    const eqPublished = vi.fn().mockReturnValue({ eq: eqProvince });
    const select = vi.fn().mockReturnValue({ eq: eqPublished });
    mockFrom.mockReturnValue({ select });

    const res = await fetchExamBankPapersPaginated({
      page: 2,
      pageSize: 10,
      query: "Đắk Lắk",
      provinceCode: "dak-lak",
      examType: "chuyen_toan",
    });

    expect(ilike).toHaveBeenCalledWith("search_text", "%dak lak%");
    expect(range).toHaveBeenCalledWith(10, 19);
    expect(res).toEqual({ data: SAMPLE_PAPERS, total: 25 });
  });

  it("preserves solution_file_path when updating only examFile", async () => {
    const uploadExam = vi.fn().mockResolvedValue({ error: null });
    const removeExam = vi.fn().mockResolvedValue({ error: null });
    const removeSolution = vi.fn().mockResolvedValue({ error: null });
    mockStorageFrom.mockImplementation((bucket: string) =>
      bucket === "exam-bank-papers"
        ? { upload: uploadExam, remove: removeExam }
        : { upload: vi.fn(), remove: removeSolution },
    );

    const updatedRow = {
      ...SAMPLE_PAPERS[0],
      exam_file_path: "new-exam.pdf",
      solution_file_path: "old-sol.png",
    };
    const single = vi.fn().mockResolvedValue({ data: updatedRow, error: null });
    const select = vi.fn().mockReturnValue({ single });
    const eq = vi.fn().mockReturnValue({ select });
    const update = vi.fn().mockReturnValue({ eq });
    mockFrom.mockReturnValue({ update });

    const file = new File(["pdf"], "new-exam.pdf", { type: "application/pdf" });
    const result = await updateExamBankPaper("p1", {
      title: SAMPLE_PAPERS[0].title,
      school_name: SAMPLE_PAPERS[0].school_name,
      province_code: "ha-noi",
      province_name: "Hà Nội",
      exam_year: 2027,
      exam_type: "thi_thu",
      is_published: true,
      examFile: file,
      solutionFile: null,
      removeSolution: false,
      previousExamFilePath: "old-exam.pdf",
      previousSolutionFilePath: "old-sol.png",
    });

    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({
        solution_file_path: "old-sol.png",
      }),
    );
    expect(removeExam).toHaveBeenCalledWith(["old-exam.pdf"]);
    expect(removeSolution).not.toHaveBeenCalled();
    expect(result.has_solution).toBe(true);
    expect(result.solution_file_path).toBe("old-sol.png");
  });

  it("preserves exam_file_path when updating only solutionFile", async () => {
    const removeExam = vi.fn().mockResolvedValue({ error: null });
    const uploadSolution = vi.fn().mockResolvedValue({ error: null });
    const removeSolution = vi.fn().mockResolvedValue({ error: null });
    mockStorageFrom.mockImplementation((bucket: string) =>
      bucket === "exam-bank-papers"
        ? { upload: vi.fn(), remove: removeExam }
        : { upload: uploadSolution, remove: removeSolution },
    );

    const updatedRow = {
      ...SAMPLE_PAPERS[0],
      exam_file_path: "old-exam.pdf",
      solution_file_path: "new-sol.png",
    };
    const single = vi.fn().mockResolvedValue({ data: updatedRow, error: null });
    const select = vi.fn().mockReturnValue({ single });
    const eq = vi.fn().mockReturnValue({ select });
    const update = vi.fn().mockReturnValue({ eq });
    mockFrom.mockReturnValue({ update });

    const solFile = new File(["img"], "new-sol.png", { type: "image/png" });
    const result = await updateExamBankPaper("p1", {
      title: SAMPLE_PAPERS[0].title,
      school_name: SAMPLE_PAPERS[0].school_name,
      province_code: "ha-noi",
      province_name: "Hà Nội",
      exam_year: 2027,
      exam_type: "thi_thu",
      is_published: true,
      examFile: null,
      solutionFile: solFile,
      removeSolution: false,
      previousExamFilePath: "old-exam.pdf",
      previousSolutionFilePath: "old-sol.png",
    });

    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({
        exam_file_path: "old-exam.pdf",
      }),
    );
    expect(removeSolution).toHaveBeenCalledWith(["old-sol.png"]);
    expect(removeExam).not.toHaveBeenCalled();
    expect(result.has_solution).toBe(true);
    expect(result.exam_file_path).toBe("old-exam.pdf");
  });
});
