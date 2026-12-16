import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import GioiThieu from "./GioiThieu";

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
    target: null,
  }),
}));

describe("GioiThieu (About v2)", () => {
  it("renders teacher profile and pure grade-10 prep content without legacy grade 6-8 or consultation anchors", () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { container } = render(
      <QueryClientProvider client={qc}>
        <MemoryRouter>
          <GioiThieu />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByText("Lê Hoàng Anh")).toBeInTheDocument();
    expect(screen.getAllByText(/Ôn thi vào lớp 10/i).length).toBeGreaterThan(0);

    expect(screen.queryByText(/lớp 6/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/lớp 7/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/lớp 8/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/HSG Toán cấp THPT/i)).not.toBeInTheDocument();
    expect(container.innerHTML).not.toContain("/#tu-van");
    expect(container.innerHTML).not.toMatch(/\bdark:/);
  });
});
