import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "@/contexts/AuthContext";
import {
  createExamBankPaper,
  deleteExamBankPaper,
  fetchAdminExamBankPapersPaginated,
  getExamPaperSignedUrl,
  getExamSolutionSignedUrl,
  toggleExamBankPaperPublished,
  type ExamBankPaper,
} from "@/lib/api/exam-bank";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/lib/api/exam-bank", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/exam-bank")>();
  return {
    ...actual,
    fetchAdminExamBankPapersPaginated: vi.fn(),
    getExamPaperSignedUrl: vi.fn(),
    getExamSolutionSignedUrl: vi.fn(),
    createExamBankPaper: vi.fn(),
    updateExamBankPaper: vi.fn(),
    toggleExamBankPaperPublished: vi.fn(),
    deleteExamBankPaper: vi.fn(),
  };
});

import ExamBankAdminPage from "./ExamBankAdminPage";

const INITIAL_PAPERS: ExamBankPaper[] = [
  {
    id: "p-1",
    title: "Đề chuyên Toán Hà Nội 2026",
    school_name: "Sở GD&ĐT Hà Nội",
    province_code: "ha-noi",
    province_name: "Hà Nội",
    exam_year: 2026,
    exam_type: "chuyen_toan",
    exam_file_path: "hn-2026.pdf",
    solution_file_path: "hn-2026-sol.pdf",
    has_solution: true,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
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
          <ExamBankAdminPage />
        </MemoryRouter>
      </QueryClientProvider>
    </TooltipProvider>,
  );
}

describe("ExamBankAdminPage (/quan-tri/kho-de)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    if (!globalThis.ResizeObserver) {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "admin-1" },
      profile: { id: "admin-1", role: "admin" },
    } as never);
    vi.mocked(fetchAdminExamBankPapersPaginated).mockResolvedValue({
      data: INITIAL_PAPERS,
      total: INITIAL_PAPERS.length,
    });
    vi.mocked(getExamPaperSignedUrl).mockResolvedValue("https://signed.example/hn-2026.pdf");
    vi.mocked(getExamSolutionSignedUrl).mockResolvedValue("https://signed.example/hn-2026-sol.pdf");
    vi.mocked(createExamBankPaper).mockResolvedValue(INITIAL_PAPERS[0]);
    vi.mocked(toggleExamBankPaperPublished).mockResolvedValue();
    vi.mocked(deleteExamBankPaper).mockResolvedValue();
  });

  it("renders paper list and publishes a new paper quickly", async () => {
    const user = userEvent.setup({ delay: null });
    renderPage();

    expect(await screen.findByText("Đề chuyên Toán Hà Nội 2026")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Đăng đề mới/i }));
    fireEvent.change(screen.getByLabelText(/Tiêu đề đề thi/i), {
      target: { value: "Đề thi thử Lam Sơn" },
    });
    fireEvent.change(screen.getByLabelText(/Trường \/ Đơn vị ra đề/i), {
      target: { value: "THPT chuyên Lam Sơn" },
    });

    const file = new File(["pdf"], "lam-son.pdf", { type: "application/pdf" });
    await user.upload(screen.getByLabelText(/Tệp đề thi/i), file);

    await user.click(screen.getByRole("button", { name: /Đăng đề ngay/i }));

    await waitFor(() => {
      expect(createExamBankPaper).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Đề thi thử Lam Sơn",
          school_name: "THPT chuyên Lam Sơn",
          examFile: file,
        }),
      );
    });
  }, 15000);

  it("toggles visibility and deletes a paper", async () => {
    const user = userEvent.setup();
    renderPage();

    await screen.findByText("Đề chuyên Toán Hà Nội 2026");

    await user.click(screen.getByRole("button", { name: /Ẩn đề/i }));
    await waitFor(() => {
      expect(toggleExamBankPaperPublished).toHaveBeenCalledWith("p-1", false);
    });

    await user.click(screen.getByRole("button", { name: /Xoá/i }));
    await user.click(await screen.findByRole("button", { name: /Xoá vĩnh viễn/i }));
    await waitFor(() => {
      expect(deleteExamBankPaper).toHaveBeenCalledWith(INITIAL_PAPERS[0]);
    });
  });

  it("accepts image files (PNG/JPG/WebP) and shows inline upload preview", async () => {
    const createObjectUrlSpy = vi.fn().mockReturnValue("blob:preview-khtn");
    const revokeObjectUrlSpy = vi.fn();
    URL.createObjectURL = createObjectUrlSpy;
    URL.revokeObjectURL = revokeObjectUrlSpy;

    const user = userEvent.setup({ delay: null });
    renderPage();

    await screen.findByText("Đề chuyên Toán Hà Nội 2026");

    await user.click(screen.getByRole("button", { name: /Đăng đề mới/i }));
    fireEvent.change(screen.getByLabelText(/Tiêu đề đề thi/i), {
      target: { value: "Đề ảnh chuyên KHTN" },
    });
    fireEvent.change(screen.getByLabelText(/Trường \/ Đơn vị ra đề/i), {
      target: { value: "THPT chuyên KHTN" },
    });

    const imgFile = new File(["img"], "khtn.png", { type: "image/png" });
    await user.upload(screen.getByLabelText(/Tệp đề thi/i), imgFile);

    expect(await screen.findByAltText(/Xem trước tệp đề thi/i)).toHaveAttribute(
      "src",
      "blob:preview-khtn",
    );
    expect(screen.getByRole("button", { name: /Bỏ chọn/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Đăng đề ngay/i }));

    await waitFor(() => {
      expect(createExamBankPaper).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Đề ảnh chuyên KHTN",
          examFile: imgFile,
        }),
      );
    });
  }, 15000);

  it("loads and previews existing exam and solution files when editing", async () => {
    vi.mocked(fetchAdminExamBankPapersPaginated).mockResolvedValue({
      data: [
        {
          ...INITIAL_PAPERS[0],
          exam_file_path: "hn-2026.png",
        },
      ],
      total: 1,
    });
    vi.mocked(getExamPaperSignedUrl).mockResolvedValue("https://signed.example/hn-2026.png");

    const user = userEvent.setup();
    renderPage();

    await screen.findByText("Đề chuyên Toán Hà Nội 2026");
    await user.click(screen.getByRole("button", { name: /^Sửa$/i }));

    const existingImg = await screen.findByAltText(/Xem trước Tệp đề thi/i);
    expect(existingImg).toHaveAttribute("src", "https://signed.example/hn-2026.png");
    expect(
      await screen.findByTitle(/Xem trước Tệp lời giải/i),
    ).toHaveAttribute("src", "https://signed.example/hn-2026-sol.pdf");
  });
});
