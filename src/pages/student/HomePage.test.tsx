import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage, { deriveTuitionPill } from "./HomePage";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("@/components/student/StudentLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="student-layout">{children}</div>
  ),
}));

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({
    user: { id: "u1" },
    profile: {
      id: "u1",
      full_name: "Nguyễn Gia Minh",
      phone: "0912345678",
      year_of_birth: 2011,
      address: "Hà Nội",
      role: "student",
      created_at: "2026-12-01",
      target_school_id: "s1",
      target_school_name: "THPT chuyên Hà Nội – Amsterdam",
      tuition_status: "paid_full",
    },
  }),
}));

vi.mock("@/lib/hooks/useShellStatus", () => ({
  useShellStatus: () => ({
    examBanner: { state: "open", text: "Đợt 1 đang mở đến 22:00" },
    newExamCount: 3,
  }),
}));

vi.mock("@/lib/api/home", () => ({
  fetchHomeResumeAction: vi.fn().mockResolvedValue({
    kind: "resume_lesson",
    eyebrow: "Bài tiếp theo",
    title: "Bài 4. Phương trình vô tỉ: đặt ẩn phụ",
    to: "/khoa-hoc/chuyen-ams?lesson=l4",
  }),
}));

vi.mock("@/lib/api/schools", () => ({
  countActiveSchools: vi.fn().mockResolvedValue(22),
}));

function renderHome() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("HomePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders welcome strip with student short name, target school, resume CTA, and tuition pill", async () => {
    renderHome();
    expect(screen.getByText(/Chào Minh, học tiếp cùng Abu nhé/i)).toBeInTheDocument();
    expect(screen.getByText(/THPT chuyên Hà Nội – Amsterdam/)).toBeInTheDocument();
    expect(screen.getByText("Đã đóng đủ học phí")).toBeInTheDocument();

    const resumeBtn = await screen.findByText("Bài 4. Phương trình vô tỉ: đặt ẩn phụ");
    fireEvent.click(resumeBtn);
    expect(mockNavigate).toHaveBeenCalledWith("/khoa-hoc/chuyen-ams?lesson=l4");
  });

  it("renders all 4 full-tile clickable cards with live status for exam & exam bank", async () => {
    renderHome();
    expect(screen.getByText("Đợt 1 đang mở đến 22:00")).toBeInTheDocument();
    expect(screen.getByText("3 đề mới trong tuần")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Ôn thi Chuyên Toán từ A–Z"));
    expect(mockNavigate).toHaveBeenCalledWith("/chon-truong/chuyen-toan");

    fireEvent.click(screen.getByText("Ôn thi Toán điều kiện, Toán thường"));
    expect(mockNavigate).toHaveBeenCalledWith("/chon-truong/toan-dieu-kien");

    fireEvent.click(screen.getByText("Thi thử định kỳ, mô phỏng thực chiến"));
    expect(mockNavigate).toHaveBeenCalledWith("/de-thi");

    fireEvent.click(screen.getByText("Các đề thi đặc sắc trên cả nước"));
    expect(mockNavigate).toHaveBeenCalledWith("/kho-de");
  });

  it("derives tuition pill labels for overdue and active installment states", () => {
    expect(
      deriveTuitionPill({
        id: "1",
        full_name: "A",
        phone: "09",
        year_of_birth: 2011,
        address: "",
        role: "student",
        created_at: "",
        tuition_status: "installment_1_overdue",
      }),
    ).toEqual({ label: "Quá hạn đợt 2", tone: "danger" });

    expect(
      deriveTuitionPill({
        id: "1",
        full_name: "A",
        phone: "09",
        year_of_birth: 2011,
        address: "",
        role: "student",
        created_at: "",
        tuition_status: "free",
      }),
    ).toEqual({ label: "Tài khoản miễn phí", tone: "neutral" });
  });
});
