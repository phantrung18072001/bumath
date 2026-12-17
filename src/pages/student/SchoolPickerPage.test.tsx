import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SchoolPickerPage from "./SchoolPickerPage";

const mockNavigate = vi.fn();
const mockSetStudentTarget = vi.fn().mockResolvedValue({
  target_school_id: "s1",
  target_province_code: "ha-noi",
  target_school_name: "THPT chuyên Hà Nội – Amsterdam",
});
const mockSubmitSchoolSuggestion = vi.fn().mockResolvedValue({
  id: "sug-1",
  school_name: "THPT Chuyên Sơn La",
  status: "pending",
});
const mockRefreshProfile = vi.fn().mockResolvedValue(undefined);

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("@/components/student/StudentLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({
    user: { id: "u1" },
    profile: {
      id: "u1",
      full_name: "Minh",
      phone: "0912345678",
      year_of_birth: 2011,
      address: "",
      role: "student",
      created_at: "",
      target_school_id: "s1",
      target_school_name: "THPT chuyên Hà Nội – Amsterdam",
    },
    refreshProfile: mockRefreshProfile,
  }),
}));

vi.mock("@/lib/api/schools", async () => {
  const actual = await vi.importActual<typeof import("@/lib/api/schools")>("@/lib/api/schools");
  return {
    ...actual,
    fetchSchoolPickerData: vi.fn().mockResolvedValue({
      schools: [
        {
          id: "s1",
          slug: "thpt-chuyen-ha-noi-amsterdam",
          name: "THPT chuyên Hà Nội – Amsterdam",
          short_aliases: ["ams", "amsterdam"],
          province_code: "ha-noi",
          province_name: "Hà Nội",
          region: "north",
          benchmark_score: null,
          is_active: true,
          sort_order: 1,
          courses: [
            {
              id: "c1",
              title: "Chuyên Toán Ams",
              slug: "chuyen-toan-ams",
              track: "specialized",
              is_published: true,
              lesson_count: 12,
            },
          ],
          total_lessons: 12,
        },
        {
          id: "s2",
          slug: "thpt-chuyen-le-hong-phong-tphcm",
          name: "THPT chuyên Lê Hồng Phong",
          short_aliases: ["lhp", "le hong phong"],
          province_code: "tp-ho-chi-minh",
          province_name: "TP. Hồ Chí Minh",
          region: "south",
          benchmark_score: null,
          is_active: true,
          sort_order: 17,
          courses: [],
          total_lessons: 0,
        },
      ],
      nationalFallback: {
        id: "c-nat",
        slug: "chuyen-toan-toan-quoc",
        title: "Chuyên Toán toàn quốc",
      },
    }),
    fetchProvincePickerData: vi.fn().mockResolvedValue({
      provinces: [
        {
          code: "ha-noi",
          name: "Hà Nội",
          region: "north",
          is_active: true,
          sort_order: 1,
          courses: [
            {
              id: "c-hn",
              title: "Toán thường Hà Nội",
              slug: "toan-thuong-ha-noi",
              track: "regular",
              is_published: true,
              lesson_count: 10,
            },
          ],
          total_lessons: 10,
        },
      ],
      nationalFallback: null,
    }),
    setStudentTarget: (...args: unknown[]) => mockSetStudentTarget(...args),
    submitSchoolSuggestion: (...args: unknown[]) => mockSubmitSchoolSuggestion(...args),
  };
});

function renderPicker(initialPath: string) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/chon-truong/:track" element={<SchoolPickerPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("SchoolPickerPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("filters instantly by alias ('ams') and navigates directly to linked course on click", async () => {
    renderPicker("/chon-truong/chuyen-toan");

    expect(await screen.findByText("THPT chuyên Hà Nội – Amsterdam")).toBeInTheDocument();
    expect(screen.getByText("Trường mục tiêu của bạn")).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText("Nhập tên trường");
    fireEvent.change(searchInput, { target: { value: "ams" } });

    expect(screen.getByText("1 kết quả")).toBeInTheDocument();
    expect(screen.queryByText("THPT chuyên Lê Hồng Phong")).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("THPT chuyên Hà Nội – Amsterdam"));
    await waitFor(() => {
      expect(mockSetStudentTarget).toHaveBeenCalledWith({ schoolId: "s1" });
      expect(mockNavigate).toHaveBeenCalledWith("/khoa-hoc/chuyen-toan-ams");
    });
  });

  it("shows Abu empty state with national fallback & school suggestion modal when no results match", async () => {
    renderPicker("/chon-truong/chuyen-toan");
    await screen.findByText("THPT chuyên Hà Nội – Amsterdam");

    fireEvent.change(screen.getByPlaceholderText("Nhập tên trường"), {
      target: { value: "truong khong ton tai" },
    });

    expect(screen.getByText("Chưa tìm thấy trường khớp từ khoá")).toBeInTheDocument();
    expect(screen.getByText("Học khoá chung toàn quốc")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Đề xuất thêm trường này"));
    const submitBtn = await screen.findByText("Gửi đề xuất");
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockSubmitSchoolSuggestion).toHaveBeenCalledWith(
        expect.objectContaining({
          userId: "u1",
          schoolName: "truong khong ton tai",
          track: "specialized",
        }),
      );
    });
  });

  it("toggles between school mode and province mode on Track 2 (Toán điều kiện, Toán thường)", async () => {
    renderPicker("/chon-truong/toan-dieu-kien");
    expect(await screen.findByText("Ôn thi Toán điều kiện, Toán thường")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Toán thường theo tỉnh, thành phố" }));
    expect(await screen.findByText("Hà Nội")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Hà Nội"));
    await waitFor(() => {
      expect(mockSetStudentTarget).toHaveBeenCalledWith({ provinceCode: "ha-noi" });
      expect(mockNavigate).toHaveBeenCalledWith("/khoa-hoc/toan-thuong-ha-noi");
    });
  });
});
