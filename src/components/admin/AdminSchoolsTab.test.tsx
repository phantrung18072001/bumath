import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AdminSchoolsTab from "./AdminSchoolsTab";

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;

const mockSaveAdminSchool = vi.fn().mockResolvedValue({ id: "s-new", name: "THPT chuyên Test" });

vi.mock("@/lib/api/courses", () => ({
  searchCoursesForLinking: vi.fn().mockResolvedValue({
    data: [{ id: "c1", title: "Chuyên Toán Ams", slug: "chuyen-ams", track: "specialized" }],
    hasMore: false,
  }),
  fetchCoursesByIds: vi.fn().mockResolvedValue([
    { id: "c1", title: "Chuyên Toán Ams", slug: "chuyen-ams", track: "specialized" },
  ]),
}));

vi.mock("@/lib/api/schools", async () => {
  const actual = await vi.importActual<typeof import("@/lib/api/schools")>("@/lib/api/schools");
  return {
    ...actual,
    fetchAdminProvinces: vi.fn().mockResolvedValue([
      { code: "ha-noi", name: "Hà Nội", region: "north", is_active: true, sort_order: 1, regular_course_ids: [] },
    ]),
    fetchAdminSchools: vi.fn().mockResolvedValue([
      {
        id: "s1",
        slug: "thpt-chuyen-ha-noi-amsterdam",
        name: "THPT chuyên Hà Nội – Amsterdam",
        short_aliases: ["ams"],
        province_code: "ha-noi",
        province_name: "Hà Nội",
        region: "north",
        benchmark_score: null,
        is_active: true,
        sort_order: 1,
        specialized_course_ids: ["c1"],
        conditional_course_ids: [],
      },
    ]),
    saveAdminSchool: (...args: unknown[]) => mockSaveAdminSchool(...args),
    toggleSchoolActive: vi.fn().mockResolvedValue(undefined),
    deleteAdminSchool: vi.fn().mockResolvedValue(undefined),
    updateSchoolSuggestionStatus: vi.fn().mockResolvedValue(undefined),
  };
});

function renderTab() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <AdminSchoolsTab />
    </QueryClientProvider>,
  );
}

describe("AdminSchoolsTab", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders seeded school with default 7,0 benchmark score and linked course count", async () => {
    renderTab();
    expect(await screen.findByText("THPT chuyên Hà Nội – Amsterdam")).toBeInTheDocument();
    expect(screen.getByText("7,0")).toBeInTheDocument();
    expect(screen.getByText("Chuyên Toán: 1")).toBeInTheDocument();
    expect(screen.getByText("Toán ĐK: 0")).toBeInTheDocument();
  });

  it("creates a school with custom benchmark score", async () => {
    renderTab();
    await screen.findByText("THPT chuyên Hà Nội – Amsterdam");

    fireEvent.click(screen.getByText("Thêm trường"));
    fireEvent.change(await screen.findByLabelText(/Tên trường/i), {
      target: { value: "THPT chuyên Chu Văn An" },
    });
    fireEvent.change(screen.getByLabelText(/Điểm chuẩn mục tiêu/i), {
      target: { value: "7.5" },
    });

    fireEvent.click(screen.getByText("Lưu trường"));

    await waitFor(() => {
      expect(mockSaveAdminSchool).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "THPT chuyên Chu Văn An",
          benchmark_score: 7.5,
        }),
      );
    });
  });
});
