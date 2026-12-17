export type StudentNavIcon = "home" | "courses" | "goal" | "qa" | "payment" | "exam";

export type StudentNavItem = {
  label: string;
  to: string;
  icon: StudentNavIcon;
  featured?: boolean;
};

export type InternalNavIcon =
  | "grading"
  | "qa"
  | "exams"
  | "users"
  | "courses"
  | "examBank"
  | "thresholds";

export type InternalNavItem = {
  label: string;
  to: string;
  icon: InternalNavIcon;
};

export type InternalNavGroup = {
  title: string;
  roles: Array<"teacher" | "admin">;
  items: InternalNavItem[];
};

const STUDENT_SHELL_PREFIXES = [
  "/trang-chu",
  "/chon-truong",
  "/khoa-hoc",
  "/kho-de",
  "/muc-tieu",
  "/cau-hoi",
  "/de-thi",
  "/ho-so",
  "/danh-muc",
];

export function isFocusedExamRoute(pathname: string): boolean {
  return /^\/de-thi\/[^/]+/.test(pathname);
}

export function isStudentShellRoute(pathname: string): boolean {
  if (isFocusedExamRoute(pathname)) return false;
  return STUDENT_SHELL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export const STUDENT_SIDEBAR_NAV: StudentNavItem[] = [
  { label: "Trang chủ", to: "/trang-chu", icon: "home" },
  { label: "Khoá học của tôi", to: "/khoa-hoc", icon: "courses" },
  { label: "Mục tiêu và kết quả", to: "/muc-tieu", icon: "goal" },
  { label: "Câu hỏi của tôi", to: "/cau-hoi", icon: "qa" },
  { label: "Thanh toán", to: "/thanh-toan", icon: "payment" },
];

export const STUDENT_BOTTOM_NAV: StudentNavItem[] = [
  { label: "Trang chủ", to: "/trang-chu", icon: "home" },
  { label: "Khoá học", to: "/khoa-hoc", icon: "courses" },
  { label: "Thi thử", to: "/de-thi", icon: "exam", featured: true },
  { label: "Kết quả", to: "/muc-tieu", icon: "goal" },
  { label: "Học phí", to: "/thanh-toan", icon: "payment" },
];

export const INTERNAL_NAV_GROUPS: InternalNavGroup[] = [
  {
    title: "Cổng tổ chấm",
    roles: ["teacher", "admin"],
    items: [
      { label: "Chấm thi thử", to: "/quan-tri/cham-thi", icon: "grading" },
      { label: "Hỏi đáp chờ trả lời", to: "/quan-tri/hoi-dap", icon: "qa" },
      { label: "Đợt thi và hệ số", to: "/quan-tri/de-thi", icon: "exams" },
    ],
  },
  {
    title: "Trang quản trị",
    roles: ["admin"],
    items: [
      { label: "Học viên và học phí", to: "/quan-tri/nguoi-dung", icon: "users" },
      { label: "Trường và khoá học", to: "/quan-tri/khoa-hoc", icon: "courses" },
      { label: "Kho đề", to: "/quan-tri/kho-de", icon: "examBank" },
      { label: "Ngưỡng màu và mẫu câu", to: "/quan-tri/nguong-mau", icon: "thresholds" },
    ],
  },
];

