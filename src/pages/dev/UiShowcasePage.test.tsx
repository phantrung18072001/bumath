import { render, screen } from "@testing-library/react";
import UiShowcasePage, { BM_UI_SHOWCASE_SENTINEL } from "./UiShowcasePage";

const HEADINGS = [
  "Nút", "Nhãn trạng thái", "Thẻ", "Ô trang chủ", "Ô tìm kiếm", "Dòng bài giảng", "Khung video",
  "Câu hỏi và trả lời", "Thẻ đợt thi", "Đồng hồ thi", "Ô số câu hỏi", "Phiếu báo điểm",
  "Thanh đo tỉ lệ", "Hộp thoại", "Thông báo nổi", "Thanh 20 ngày", "Trạng thái rỗng",
];

describe("UiShowcasePage", () => {
  it("exports the sentinel", () => {
    expect(BM_UI_SHOWCASE_SENTINEL).toBe("BM_UI_SHOWCASE_SENTINEL");
  });

  it("renders title, shell and foundations", () => {
    const { container } = render(<UiShowcasePage />);
    const h1 = screen.getByRole("heading", { level: 1, name: "Hệ giao diện BuMath bản 2" });
    expect(h1.className).toContain("bm-display");
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("h-screen overflow-hidden flex flex-col");
    expect(root.className).toContain("relative");
    const main = container.querySelector("main")!;
    expect(main.className).toContain("flex-1 min-h-0 overflow-y-auto");
    expect(main.className).toContain("relative");
    expect(main.className).not.toMatch(/border|\bp-|\bm-/);
    expect(screen.getByRole("navigation", { name: "Mục lục" }).className).toContain("hidden lg:block");
    expect(container.querySelectorAll("[data-swatch]").length).toBe(21);
    expect(container.querySelectorAll("[data-abu-grid] svg").length).toBe(15);
    for (const w of ["Body", "Chú thích", "Nhãn", "Tiêu đề thẻ", "Tiêu đề mục", "Tiêu đề trang", "Đề thi", "Điểm", "Lời phê"]) {
      expect(screen.getAllByText(w).length).toBeGreaterThan(0);
    }
  });

  it("renders the 17 numbered sections and key states", () => {
    const { container } = render(<UiShowcasePage />);
    expect(container.querySelectorAll('section[id^="c"]').length).toBe(17);
    HEADINGS.forEach((h, i) => {
      expect(screen.getByRole("heading", { name: new RegExp(`^${i + 1}\\. ${h}`) })).toBeTruthy();
    });
    expect(screen.getByRole("button", { name: "Hết giờ (khoá)" })).toBeTruthy();
    expect(container.querySelector('button[aria-label="Thêm câu hỏi"]')).not.toBeNull();
    expect(container.querySelector('[data-force="hover"]')).not.toBeNull();
    expect(container.querySelector('[data-force="active"]')).not.toBeNull();
  });
});
