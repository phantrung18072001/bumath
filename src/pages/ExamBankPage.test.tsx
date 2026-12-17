import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "@/contexts/AuthContext";
import {
  checkHasActiveTuition,
  fetchExamBankPapersPaginated,
  fetchSavedExamPaperIds,
  filterExamBankPapers,
  getExamPaperSignedUrl,
  getExamSolutionSignedUrl,
  toggleSavedExamPaper,
  type ExamBankPaper,
} from "@/lib/api/exam-bank";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/components/student/StudentLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="student-layout">{children}</div>
  ),
}));

vi.mock("@/components/landing/Header", () => ({
  default: () => <header data-testid="public-header" />,
}));

vi.mock("@/components/landing/Footer", () => ({
  default: () => <footer data-testid="public-footer" />,
}));

vi.mock("@/components/exam-bank/PdfCanvasViewer", () => ({
  default: ({
    url,
    title,
    isImage,
    downloadFileName,
    allowDownloadAndPrint,
  }: {
    url: string;
    title: string;
    isImage?: boolean;
    downloadFileName?: string;
    allowDownloadAndPrint?: boolean;
  }) => (
    <div
      data-testid="pdf-canvas-viewer"
      data-url={url}
      data-is-image={String(Boolean(isImage))}
      data-download-name={downloadFileName ?? ""}
      data-allow-download={String(Boolean(allowDownloadAndPrint))}
      aria-label={title}
    />
  ),
}));

vi.mock("@/lib/api/exam-bank", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/exam-bank")>();
  return {
    ...actual,
    fetchExamBankPapersPaginated: vi.fn(),
    checkHasActiveTuition: vi.fn(),
    fetchSavedExamPaperIds: vi.fn(),
    toggleSavedExamPaper: vi.fn(),
    getExamPaperSignedUrl: vi.fn(),
    getExamSolutionSignedUrl: vi.fn(),
  };
});

import ExamBankPage from "./ExamBankPage";

const PAPERS: ExamBankPaper[] = [
  {
    id: "paper-1",
    title: "Đề thi thử vào lớp 10 chuyên Toán, vòng 1, năm 2027",
    school_name: "THPT chuyên Khoa học Tự nhiên",
    province_code: "ha-noi",
    province_name: "Hà Nội",
    exam_year: 2027,
    exam_type: "thi_thu",
    exam_file_path: "khtn.pdf",
    solution_file_path: null,
    has_solution: true,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "paper-2",
    title: "Đề tuyển sinh lớp 10 chuyên Toán, năm 2026",
    school_name: "Phổ thông Năng khiếu",
    province_code: "tp-ho-chi-minh",
    province_name: "TP. Hồ Chí Minh",
    exam_year: 2026,
    exam_type: "chuyen_toan",
    exam_file_path: "ptnk.pdf",
    solution_file_path: null,
    has_solution: false,
    is_published: true,
    created_at: "2026-01-10T00:00:00.000Z",
    updated_at: "2026-01-10T00:00:00.000Z",
  },
];

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <TooltipProvider>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <ExamBankPage />
        </MemoryRouter>
      </QueryClientProvider>
    </TooltipProvider>,
  );
}

describe("ExamBankPage (/kho-de)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(fetchExamBankPapersPaginated).mockImplementation(async (params) => {
      const matched = filterExamBankPapers(PAPERS, {
        query: params.query,
        provinceCode: params.provinceCode,
        examType: params.examType,
        savedOnly: params.savedOnly,
        savedIds: new Set(params.savedIds ?? []),
      });
      const start = (params.page - 1) * params.pageSize;
      return {
        data: matched.slice(start, start + params.pageSize),
        total: matched.length,
      };
    });
    vi.mocked(checkHasActiveTuition).mockResolvedValue(false);
    vi.mocked(fetchSavedExamPaperIds).mockResolvedValue([]);
    vi.mocked(getExamPaperSignedUrl).mockResolvedValue("https://signed.example/exam.pdf");
    vi.mocked(toggleSavedExamPaper).mockResolvedValue(true);
  });

  it("renders public shell for guests, shows 7-day Mới badge, and filters accent-insensitively", async () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, profile: null } as never);
    const user = userEvent.setup();
    renderPage();

    expect(screen.getByTestId("public-header")).toBeInTheDocument();
    expect(await screen.findByText(/THPT chuyên Khoa học Tự nhiên/)).toBeInTheDocument();
    expect(screen.getAllByTestId("paper-new-badge")).toHaveLength(1);

    const searchInput = screen.getByPlaceholderText("Tìm theo tên trường hoặc tên đề");
    await user.type(searchInput, "khoa hoc tu nhien");

    await waitFor(() => {
      expect(screen.getByText(/1 đề, mới nhất ở trên/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/Phổ thông Năng khiếu/)).not.toBeInTheDocument();
  });

  it("blocks PDF download & shows upgrade prompt for guests / unpaid users", async () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, profile: null } as never);
    const user = userEvent.setup();
    renderPage();

    await screen.findByText(/THPT chuyên Khoa học Tự nhiên/);
    const downloadBtns = screen.getAllByRole("button", { name: /Tải PDF/i });
    await user.click(downloadBtns[0]);

    expect(await screen.findByText(/Mở khoá tải PDF & lời giải chi tiết/i)).toBeInTheDocument();
    expect(getExamPaperSignedUrl).not.toHaveBeenCalled();
  });

  it("allows Quick View for guests while gating solution tab", async () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, profile: null } as never);
    const user = userEvent.setup();
    renderPage();

    await screen.findByText(/THPT chuyên Khoa học Tự nhiên/);
    const quickViewBtns = screen.getAllByRole("button", { name: /Xem nhanh/i });
    await user.click(quickViewBtns[0]);

    await waitFor(() => {
      expect(getExamPaperSignedUrl).toHaveBeenCalledWith("khtn.pdf");
    });
    await user.click(screen.getByRole("tab", { name: /Lời giải chi tiết/i }));
    expect(
      await screen.findByText(/Lời giải chi tiết dành cho học viên đã đóng học phí/i),
    ).toBeInTheDocument();
  });

  it("allows paid signed-in students to save papers and filter saved list", async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "stu-1" },
      profile: { id: "stu-1", role: "student", tuition_status: "paid_full" },
    } as never);
    vi.mocked(checkHasActiveTuition).mockResolvedValue(true);

    const user = userEvent.setup();
    renderPage();

    expect(screen.getByTestId("student-layout")).toBeInTheDocument();
    await screen.findByText(/THPT chuyên Khoa học Tự nhiên/);

    const saveBtns = screen.getAllByRole("button", { name: /^Lưu$/i });
    await user.click(saveBtns[0]);

    await waitFor(() => {
      expect(toggleSavedExamPaper).toHaveBeenCalledWith("stu-1", "paper-1", false);
    });

    await user.click(screen.getByRole("button", { name: /Đề đã lưu/i }));
    await waitFor(() => {
      expect(screen.getByText(/1 đề, mới nhất ở trên/)).toBeInTheDocument();
    });
  });

  it("renders Quick View inside unified PDF viewer when exam_file_path is a legacy image", async () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, profile: null } as never);
    vi.mocked(fetchExamBankPapersPaginated).mockResolvedValue({
      data: [
        {
          ...PAPERS[0],
          id: "paper-img",
          exam_file_path: "khtn-page1.png",
          has_solution: false,
        },
      ],
      total: 1,
    });
    vi.mocked(getExamPaperSignedUrl).mockResolvedValue("https://signed.example/khtn-page1.png");

    const user = userEvent.setup();
    renderPage();

    await screen.findByText(/THPT chuyên Khoa học Tự nhiên/);
    await user.click(screen.getByRole("button", { name: /Xem nhanh/i }));

    const viewer = await screen.findByTestId("pdf-canvas-viewer");
    expect(viewer).toHaveAttribute("data-url", "https://signed.example/khtn-page1.png");
    expect(viewer).toHaveAttribute("data-is-image", "true");
    expect(viewer).toHaveAttribute("data-allow-download", "false");
  });

  it("requests page 2 via BmPagination when total exceeds page size", async () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, profile: null } as never);
    vi.mocked(fetchExamBankPapersPaginated).mockResolvedValue({
      data: PAPERS,
      total: 25,
    });

    const user = userEvent.setup();
    renderPage();

    await screen.findByText(/25 đề, mới nhất ở trên/);
    await user.click(screen.getByRole("button", { name: "Trang 2" }));

    await waitFor(() => {
      expect(fetchExamBankPapersPaginated).toHaveBeenCalledWith(
        expect.objectContaining({ page: 2, pageSize: 10 }),
      );
    });
  });

  it("renders PDF exam and image solution tab cleanly for paid users after partial file update", async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "stu-1" },
      profile: { id: "stu-1", role: "student", tuition_status: "paid_full" },
    } as never);
    vi.mocked(checkHasActiveTuition).mockResolvedValue(true);
    vi.mocked(fetchExamBankPapersPaginated).mockResolvedValue({
      data: [
        {
          ...PAPERS[0],
          id: "paper-mixed",
          exam_file_path: "1797479758161-a6apgs.pdf",
          solution_file_path: "1797478078879-kc2g4v.png",
          has_solution: true,
        },
      ],
      total: 1,
    });
    vi.mocked(getExamPaperSignedUrl).mockResolvedValue("https://signed.example/exam.pdf");
    vi.mocked(getExamSolutionSignedUrl).mockResolvedValue("https://signed.example/solution.png");

    const user = userEvent.setup();
    renderPage();

    await screen.findByText(/THPT chuyên Khoa học Tự nhiên/);
    await user.click(screen.getByRole("button", { name: /Xem nhanh/i }));

    const pdfViewer = await screen.findByTestId("pdf-canvas-viewer");
    expect(pdfViewer).toHaveAttribute("data-url", "https://signed.example/exam.pdf");
    expect(pdfViewer).toHaveAttribute("data-allow-download", "true");

    await user.click(screen.getByRole("tab", { name: /Lời giải chi tiết/i }));

    await waitFor(() => {
      expect(getExamSolutionSignedUrl).toHaveBeenCalledWith("1797478078879-kc2g4v.png");
    });
    const solViewer = await screen.findByTestId("pdf-canvas-viewer");
    expect(solViewer).toHaveAttribute("data-url", "https://signed.example/solution.png");
    expect(solViewer).toHaveAttribute("data-is-image", "true");
    expect(solViewer).toHaveAttribute("data-allow-download", "true");
    expect(solViewer).toHaveAttribute(
      "data-download-name",
      "de-thi-thu-vao-lop-10-chuyen-toan-vong-1-nam-2027-loi-giai.pdf",
    );
  });
});
