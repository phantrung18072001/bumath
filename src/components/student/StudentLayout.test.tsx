import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { fetchOpenExamSessionsForStudent } from "@/lib/api/exams";
import { countNewExamBankPapers } from "@/lib/api/exam-bank";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/components/student/BellNotification", () => ({
  default: () => <div data-testid="bell-mock" />,
}));

vi.mock("@/lib/api/exams", () => ({
  fetchOpenExamSessionsForStudent: vi.fn().mockResolvedValue([]),
}));

vi.mock("@/lib/api/exam-bank", () => ({
  countNewExamBankPapers: vi.fn().mockResolvedValue(0),
}));

function setProfile(overrides: Record<string, unknown> = {}) {
  vi.mocked(useAuth).mockReturnValue({
    profile: {
      id: "user-abcd",
      full_name: "Gia Minh",
      phone: "0912345678",
      year_of_birth: 2012,
      address: "Hà Nội",
      role: "student",
      created_at: "2026-01-01T00:00:00Z",
      student_code: "HS-2041",
      target_school_name: "THPT chuyên Hà Nội – Amsterdam",
      tuition_status: "installment_1_active",
      ...overrides,
    },
    loading: false,
    signOut: vi.fn(),
  } as never);
}

describe("StudentLayout", () => {
  async function renderStudentLayout({
    children = <div>Child</div>,
    route = "/trang-chu",
    focused,
    newExamCount,
  }: {
    children?: React.ReactNode;
    route?: string;
    focused?: boolean;
    newExamCount?: number;
  } = {}) {
    const { default: StudentLayout } = await import("./StudentLayout");
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    return render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[route]}>
          <StudentLayout focused={focused} newExamCount={newExamCount}>
            {children}
          </StudentLayout>
        </MemoryRouter>
      </QueryClientProvider>,
    );
  }

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(fetchOpenExamSessionsForStudent).mockResolvedValue([]);
    vi.mocked(countNewExamBankPapers).mockResolvedValue(0);
    setProfile();
  });

  it("enforces Viewport NO-SCROLL shell classes", async () => {
    const { container } = await renderStudentLayout();
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("h-screen", "overflow-hidden", "flex", "flex-col");
    const main = screen.getByRole("main");
    expect(main).toHaveClass("flex-1", "min-h-0", "overflow-y-auto");
  });

  it("renders BuMath-X logo link pointing to /trang-chu", async () => {
    await renderStudentLayout();
    const logoLink = screen.getByRole("link", { name: "Trang chủ BuMath-X" });
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveAttribute("href", "/trang-chu");
    expect(screen.getByText("BuMath-X")).toBeInTheDocument();
  });

  it("renders featured exam bank pill with optional new exam count badge", async () => {
    await renderStudentLayout({ newExamCount: 3 });
    const examLink = screen.getByRole("link", {
      name: /Các đề thi đặc sắc trên cả nước/i,
    });
    expect(examLink).toHaveAttribute("href", "/kho-de");
    expect(screen.getByTestId("new-exam-badge")).toHaveTextContent("3 đề mới");
  });

  it("renders orange mock exam card in sidebar with dynamic status", async () => {
    vi.mocked(fetchOpenExamSessionsForStudent).mockResolvedValue([
      {
        id: "s1",
        title: "Đợt 1",
        grade: "grade_9",
        session_type: "monthly",
        status: "open",
        duration_minutes: 90,
        starts_at: "2027-02-28T08:00:00",
        ends_at: "2027-02-28T22:00:00",
        score_10: null,
      },
    ]);
    await renderStudentLayout();
    const cardLink = screen.getByRole("link", {
      name: /Thi thử định kỳ, mô phỏng thực chiến/i,
    });
    expect(cardLink).toHaveAttribute("href", "/de-thi");
    expect(await screen.findByText("Đợt 1 đang mở đến 22:00")).toBeInTheDocument();
  });

  it("renders all 5 sidebar nav links and 5 mobile bottom nav items", async () => {
    await renderStudentLayout();

    const sidebar = screen.getByRole("navigation", { name: "Điều hướng học sinh" });
    expect(sidebar).toHaveTextContent("Trang chủ");
    expect(sidebar).toHaveTextContent("Khoá học của tôi");
    expect(sidebar).toHaveTextContent("Mục tiêu và kết quả");
    expect(sidebar).toHaveTextContent("Câu hỏi của tôi");
    expect(sidebar).toHaveTextContent("Thanh toán");

    const bottomNav = screen.getByRole("navigation", { name: "Điều hướng nhanh" });
    expect(bottomNav).toHaveTextContent("Trang chủ");
    expect(bottomNav).toHaveTextContent("Khoá học");
    expect(bottomNav).toHaveTextContent("Thi thử");
    expect(bottomNav).toHaveTextContent("Kết quả");
    expect(bottomNav).toHaveTextContent("Học phí");
  });

  it("displays student code, target school, and hides internal link for student in account menu", async () => {
    const user = userEvent.setup();
    await renderStudentLayout();

    await user.click(screen.getByRole("button", { name: "Tài khoản" }));
    expect(screen.getByText(/Mã học sinh: HS-2041/)).toBeInTheDocument();
    expect(
      screen.getByText(/Trường mục tiêu: THPT chuyên Hà Nội – Amsterdam/),
    ).toBeInTheDocument();
    expect(screen.getByText("Đã đóng đợt 1")).toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: /Trang quản trị/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: /Cổng tổ chấm/i })).not.toBeInTheDocument();
  });

  it("shows Trang quản trị link in account menu for admin and Cổng tổ chấm for teacher", async () => {
    const user = userEvent.setup();
    setProfile({ role: "admin" });
    const { unmount } = await renderStudentLayout();
    await user.click(screen.getByRole("button", { name: "Tài khoản" }));
    const adminItem = screen.getByRole("menuitem", { name: /Trang quản trị/i });
    expect(adminItem).toHaveAttribute("href", "/quan-tri/nguoi-dung");
    unmount();

    setProfile({ role: "teacher" });
    await renderStudentLayout();
    await user.click(screen.getByRole("button", { name: "Tài khoản" }));
    const teacherItem = screen.getByRole("menuitem", { name: /Cổng tổ chấm/i });
    expect(teacherItem).toHaveAttribute("href", "/quan-tri/cham-thi");
  });

  it("hides top bar, sidebar, and bottom nav in focused exam mode", async () => {
    await renderStudentLayout({
      route: "/de-thi/session-1",
      children: <div>Exam room</div>,
    });
    expect(screen.getByText("Exam room")).toBeInTheDocument();
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Điều hướng học sinh" })).not.toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Điều hướng nhanh" })).not.toBeInTheDocument();
  });
});
