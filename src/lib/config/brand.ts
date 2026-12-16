import type { Profile } from "@/types/auth";

export const BRAND_CONFIG = {
  name: "BuMath-X",
  support: {
    phoneDisplay: "0379 172 879",
    zaloUrl: import.meta.env.VITE_SUPPORT_ZALO_URL ?? "https://zalo.me/0379172879",
    facebookUrl:
      import.meta.env.VITE_SUPPORT_FACEBOOK_URL ??
      "https://www.facebook.com/profile.php?id=61580702137180",
    hoursNote: "Trả lời trong giờ hành chính.",
    sidebarHint: "Cần hỗ trợ kĩ thuật? Nhắn Zalo của lớp, trả lời trong giờ hành chính.",
  },
} as const;

export function formatStudentCode(profileId?: string | null, explicitCode?: string | null): string {
  const trimmed = explicitCode?.trim();
  if (trimmed) return trimmed;
  const clean = (profileId ?? "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (!clean) return "HS-0000";
  return `HS-${clean.slice(-4).padStart(4, "0")}`;
}

export function getInitials(fullName?: string | null): string {
  const words = (fullName ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AB";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  const lastTwo = words.slice(-2);
  return `${lastTwo[0][0] ?? ""}${lastTwo[1][0] ?? ""}`.toUpperCase();
}

export function getTuitionBadgeMeta(status?: Profile["tuition_status"]): {
  label: string;
  variant: "gray" | "orange" | "red" | "green";
} {
  switch (status) {
    case "paid_full":
      return { label: "Đã đóng đủ 2 đợt", variant: "green" };
    case "installment_1_active":
      return { label: "Đã đóng đợt 1", variant: "orange" };
    case "installment_1_overdue":
      return { label: "Quá hạn đợt 2", variant: "red" };
    default:
      return { label: "Tài khoản miễn phí", variant: "gray" };
  }
}
