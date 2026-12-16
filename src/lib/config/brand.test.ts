import {
  BRAND_CONFIG,
  formatStudentCode,
  getInitials,
  getTuitionBadgeMeta,
} from "./brand";
import { isFocusedExamRoute, isStudentShellRoute } from "./navigation";

describe("BRAND_CONFIG & helpers", () => {
  it("exposes BuMath-X brand name and locked Zalo/Facebook links", () => {
    expect(BRAND_CONFIG.name).toBe("BuMath-X");
    expect(BRAND_CONFIG.support.zaloUrl).toBe("https://zalo.me/0379172879");
    expect(BRAND_CONFIG.support.facebookUrl).toBe(
      "https://www.facebook.com/profile.php?id=61580702137180",
    );
    expect(BRAND_CONFIG.support.phoneDisplay).toBe("0379 172 879");
  });

  it("formats student code from explicit code or profile id", () => {
    expect(formatStudentCode("abc-1234", "HS-2041")).toBe("HS-2041");
    expect(formatStudentCode("user-9a8b7c", null)).toBe("HS-8B7C");
    expect(formatStudentCode("ab", null)).toBe("HS-00AB");
    expect(formatStudentCode(null, null)).toBe("HS-0000");
  });

  it("computes initials cleanly for Vietnamese names", () => {
    expect(getInitials("Gia Minh")).toBe("GM");
    expect(getInitials("Nguyễn Văn An")).toBe("VA");
    expect(getInitials("Minh")).toBe("MI");
    expect(getInitials("")).toBe("AB");
  });

  it("maps tuition status to badge label and variant", () => {
    expect(getTuitionBadgeMeta("paid_full")).toEqual({
      label: "Đã đóng đủ 2 đợt",
      variant: "green",
    });
    expect(getTuitionBadgeMeta("installment_1_active")).toEqual({
      label: "Đã đóng đợt 1",
      variant: "orange",
    });
    expect(getTuitionBadgeMeta("installment_1_overdue")).toEqual({
      label: "Quá hạn đợt 2",
      variant: "red",
    });
    expect(getTuitionBadgeMeta(undefined)).toEqual({
      label: "Tài khoản miễn phí",
      variant: "gray",
    });
  });

  it("detects focused exam routes and student shell routes", () => {
    expect(isFocusedExamRoute("/de-thi/abc-123")).toBe(true);
    expect(isFocusedExamRoute("/de-thi")).toBe(false);
    expect(isStudentShellRoute("/de-thi/abc-123")).toBe(false);
    expect(isStudentShellRoute("/de-thi")).toBe(true);
    expect(isStudentShellRoute("/khoa-hoc/chuyen-toan")).toBe(true);
    expect(isStudentShellRoute("/trang-chu")).toBe(true);
    expect(isStudentShellRoute("/quan-tri/nguoi-dung")).toBe(false);
    expect(isStudentShellRoute("/")).toBe(false);
  });
});
