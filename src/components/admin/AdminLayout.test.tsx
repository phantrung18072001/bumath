import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

vi.mock("@/contexts/AuthContext", () => ({ useAuth: vi.fn() }));
vi.mock("@/components/student/BellNotification", () => ({
  default: () => <div data-testid="bell-mock" />,
}));

const mockAdminProfile = {
  id: "u-1",
  full_name: "Admin",
  phone: "0900000000",
  year_of_birth: 1990,
  address: "",
  role: "admin" as const,
  created_at: "2024-01-01T00:00:00Z",
};

function setRole(role: "admin" | "teacher" | "student") {
  vi.mocked(useAuth).mockReturnValue({
    user: { id: "u-1" } as never,
    session: {} as never,
    profile: { ...mockAdminProfile, role },
    loading: false,
    signOut: vi.fn(),
  });
}

describe("AdminLayout", () => {
  async function renderAdminLayout(children: React.ReactNode = <div>Child content</div>) {
    const { default: AdminLayout } = await import("./AdminLayout");
    return render(
      <MemoryRouter initialEntries={["/quan-tri/nguoi-dung"]}>
        <AdminLayout>{children}</AdminLayout>
      </MemoryRouter>,
    );
  }

  beforeEach(() => {
    vi.clearAllMocks();
    setRole("admin");
  });

  it("enforces Viewport NO-SCROLL shell classes", async () => {
    const { container } = await renderAdminLayout();
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("h-screen", "overflow-hidden", "flex", "flex-col");
    const main = screen.getByRole("main");
    expect(main).toHaveClass("flex-1", "min-h-0", "overflow-y-auto");
  });

  it("renders v2 Toán Abu top bar and both internal nav groups for admin", async () => {
    await renderAdminLayout();

    expect(screen.getByText("Toán Abu")).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Điều hướng nội bộ" });
    expect(within(nav).getByText("Cổng tổ chấm")).toBeInTheDocument();
    expect(within(nav).getByText("Trang quản trị")).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Chấm thi thử" })).toHaveAttribute(
      "href",
      "/quan-tri/cham-thi",
    );
    expect(screen.getByRole("link", { name: "Hỏi đáp chờ trả lời" })).toHaveAttribute(
      "href",
      "/quan-tri/hoi-dap",
    );
    expect(screen.getByRole("link", { name: "Đợt thi và hệ số" })).toHaveAttribute(
      "href",
      "/quan-tri/de-thi",
    );
    expect(screen.getByRole("link", { name: "Học viên và học phí" })).toHaveAttribute(
      "href",
      "/quan-tri/nguoi-dung",
    );
    expect(screen.getByRole("link", { name: "Trường và khoá học" })).toHaveAttribute(
      "href",
      "/quan-tri/khoa-hoc",
    );
    expect(screen.getByRole("link", { name: "Kho đề" })).toHaveAttribute(
      "href",
      "/quan-tri/kho-de",
    );
    expect(screen.getByRole("link", { name: "Ngưỡng màu và mẫu câu" })).toHaveAttribute(
      "href",
      "/quan-tri/nguong-mau",
    );
  });

  it("omits legacy v1 sidebar items (Gói học, Chấm bài nộp, Tài liệu)", async () => {
    await renderAdminLayout();
    expect(screen.queryByRole("link", { name: /gói học/i })).toBeNull();
    expect(screen.queryByRole("link", { name: /^chấm bài$/i })).toBeNull();
    expect(screen.queryByRole("link", { name: /^tài liệu$/i })).toBeNull();
  });

  it("renders children inside main content area", async () => {
    await renderAdminLayout(<div>Test page content</div>);
    expect(screen.getByText("Test page content")).toBeInTheDocument();
  });

  it("shows only Cổng tổ chấm nav items when role is teacher", async () => {
    setRole("teacher");
    await renderAdminLayout();

    expect(screen.getByRole("link", { name: "Chấm thi thử" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Hỏi đáp chờ trả lời" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Đợt thi và hệ số" })).toBeInTheDocument();

    expect(screen.queryByRole("link", { name: "Học viên và học phí" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Trường và khoá học" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Kho đề" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Ngưỡng màu và mẫu câu" })).toBeNull();
  });
});
