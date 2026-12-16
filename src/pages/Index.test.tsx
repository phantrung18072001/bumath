import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import Index from "./Index";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({
    user: null,
    session: null,
    profile: null,
    loading: false,
    signOut: vi.fn(),
  }),
}));

vi.mock("@/hooks/useFreePreviewLink", () => ({
  useFreePreviewLink: () => ({
    href: "/khoa-hoc/chuyen-toan?lesson=trial-1",
    hasTrial: true,
    target: { courseSlug: "chuyen-toan", lessonId: "trial-1", lessonTitle: "Bài 1", courseTitle: "Chuyên Toán" },
  }),
}));

function renderIndex() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <Index />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("Index (Landing v2)", () => {
  it("renders BuMath-X grade-10 landing with grid-paper hero, 2 tracks, and 2-installment tuition", () => {
    const { container } = renderIndex();

    expect(screen.getAllByText("BuMath-X").length).toBeGreaterThan(0);
    expect(container.querySelector(".bm-grid-paper")).toBeInTheDocument();
    expect(screen.getByText("6+ năm")).toBeInTheDocument();
    expect(screen.getByText("Ôn thi Chuyên Toán từ A–Z")).toBeInTheDocument();
    expect(screen.getByText("Ôn thi Toán điều kiện, Toán thường")).toBeInTheDocument();
    expect(screen.getByText(/4\.000\.000đ trọn kỳ ôn thi/i)).toBeInTheDocument();
    expect(screen.getByText(/Đóng đủ 1 lần/i)).toBeInTheDocument();
    expect(screen.getByText(/2\.000\.000đ \/ đợt/i)).toBeInTheDocument();

    const trialLinks = screen.getAllByRole("link", { name: /học thử miễn phí/i });
    expect(trialLinks[0]).toHaveAttribute("href", "/khoa-hoc/chuyen-toan?lesson=trial-1");
  });

  it("removes grades 7–8, 6-package pricing, Google Sheets consultation form, and dark: classes", () => {
    const { container } = renderIndex();
    const html = container.innerHTML;

    expect(screen.queryByText(/Toán lớp 7/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Toán lớp 8/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Đăng ký tư vấn/i)).not.toBeInTheDocument();
    expect(html).not.toMatch(/\bdark:/);
  });
});
