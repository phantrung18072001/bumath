import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CreditCard, Play } from "lucide-react";
import StudentLayout from "@/components/student/StudentLayout";
import { Abu } from "@/components/shared/Abu";
import { BmTile } from "@/components/shared/BmTile";
import { useAuth } from "@/contexts/AuthContext";
import { useShellStatus } from "@/lib/hooks/useShellStatus";
import { fetchHomeResumeAction } from "@/lib/api/home";
import { countActiveSchools } from "@/lib/api/schools";
import { cn } from "@/lib/utils";
import type { Profile } from "@/types/auth";

function getShortDisplayName(fullName?: string | null): string {
  const trimmed = fullName?.trim();
  if (!trimmed) return "bạn";
  const parts = trimmed.split(/\s+/);
  return parts[parts.length - 1] || trimmed;
}

export function deriveTuitionPill(profile: Profile | null): {
  label: string;
  tone: "ok" | "warn" | "danger" | "neutral";
} {
  const status = profile?.tuition_status ?? "free";
  if (status === "paid_full") {
    return { label: "Đã đóng đủ học phí", tone: "ok" };
  }
  if (status === "installment_1_overdue") {
    return { label: "Quá hạn đợt 2", tone: "danger" };
  }
  if (status === "installment_1_active") {
    if (profile?.tuition_due_at) {
      const diffMs = new Date(profile.tuition_due_at).getTime() - Date.now();
      const daysLeft = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
      if (daysLeft === 0) {
        return { label: "Đợt 2: hết hạn hôm nay", tone: "danger" };
      }
      return { label: `Đợt 2: còn ${daysLeft} ngày`, tone: "warn" };
    }
    return { label: "Đã đóng đợt 1", tone: "warn" };
  }
  return { label: "Tài khoản miễn phí", tone: "neutral" };
}

const TUITION_TONE_CLASS = {
  ok: "bg-bm-green-soft text-bm-green border-2 border-bm-green/60 shadow-hard-s bm-press",
  warn: "bg-bm-orange-soft text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press",
  danger: "bg-bm-red-soft text-bm-red border-2 border-bm-red shadow-hard-s bm-press",
  neutral: "bg-bm-orange-soft text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press",
} as const;

export default function HomePage() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { examBanner, newExamCount } = useShellStatus({
    enabled: Boolean(user),
    countEnabled: true,
  });

  const { data: resumeAction } = useQuery({
    queryKey: [
      "home-resume-action",
      user?.id,
      profile?.target_school_id ?? null,
      profile?.target_province_code ?? null,
    ],
    queryFn: () =>
      fetchHomeResumeAction({
        userId: user!.id,
        targetSchoolId: profile?.target_school_id,
        targetProvinceCode: profile?.target_province_code,
      }),
    enabled: Boolean(user?.id),
    staleTime: 60_000,
  });

  const { data: activeSchoolCount = 22 } = useQuery({
    queryKey: ["active-school-count"],
    queryFn: countActiveSchools,
    staleTime: 5 * 60_000,
  });

  const shortName = getShortDisplayName(profile?.full_name);
  const tuitionPill = deriveTuitionPill(profile);
  const resolvedResume = resumeAction ?? {
    kind: "pick_school" as const,
    eyebrow: "Bắt đầu cùng Abu",
    title: "Chọn trường mục tiêu để vào khoá học",
    to: "/chon-truong/chuyen-toan",
  };

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Welcome strip (HOME-01) */}
        <section
          aria-label="Chào mừng và tiếp tục học"
          className="rounded-tile border border-bm-line bg-bm-white bm-grid-paper p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Abu
              expression="welcome"
              size={104}
              title="Mèo Abu vẫy tay chào bạn"
              className="mx-auto sm:mx-0"
            />
            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <h1 className="font-display text-2xl font-extrabold leading-tight text-bm-ink sm:text-[28px]">
                  Chào {shortName}, học tiếp cùng Abu nhé
                </h1>
                <p className="mt-1 text-sm text-bm-ink-muted">
                  {profile?.target_school_name ? (
                    <>
                      Trường mục tiêu:{" "}
                      <strong className="font-semibold text-bm-ink">
                        {profile.target_school_name}
                      </strong>
                      .{" "}
                      <Link
                        to="/muc-tieu"
                        className="font-semibold text-bm-orange-dark underline underline-offset-4 hover:text-bm-ink"
                      >
                        Xem mục tiêu và kết quả
                      </Link>
                    </>
                  ) : (
                    <>
                      Chưa chọn trường mục tiêu.{" "}
                      <Link
                        to="/chon-truong/chuyen-toan"
                        className="font-semibold text-bm-orange-dark underline underline-offset-4 hover:text-bm-ink"
                      >
                        Chọn trường ngay
                      </Link>
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate(resolvedResume.to)}
                  className="inline-flex min-h-11 max-w-full items-center gap-3 rounded-2xl border-2 border-bm-ink bg-bm-white px-4 py-2 text-left text-bm-ink shadow-hard-s bm-press cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bm-orange text-bm-ink">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-bm-ink-muted">
                      {resolvedResume.eyebrow}
                    </span>
                    <span className="block truncate text-sm font-bold text-bm-ink">
                      {resolvedResume.title}
                    </span>
                  </span>
                </button>

                <Link
                  to="/thanh-toan"
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold transition-transform",
                    TUITION_TONE_CLASS[tuitionPill.tone],
                  )}
                >
                  <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tuitionPill.label}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4-tile grid (HOME-02) */}
        <section aria-labelledby="home-tracks-heading" className="space-y-4">
          <h2
            id="home-tracks-heading"
            className="font-display text-lg font-extrabold text-bm-ink"
          >
            Chọn nội dung ôn thi
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <BmTile
              variant="orange"
              title="Ôn thi Chuyên Toán từ A–Z"
              description="Chọn trường chuyên bạn muốn thi, vào thẳng khoá video của trường đó."
              onClick={() => navigate("/chon-truong/chuyen-toan")}
              className="justify-between min-h-[196px]"
            >
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-bm-ink/30 bg-bm-white px-3.5 py-1 text-xs font-bold text-bm-ink">
                  {activeSchoolCount} trường chuyên
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bm-ink text-bm-white transition-transform group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </BmTile>

            <BmTile
              variant="orange"
              title="Ôn thi Toán điều kiện, Toán thường"
              description="Bài Toán chung khi thi chuyên và Toán vào lớp 10 theo tỉnh, thành phố."
              onClick={() => navigate("/chon-truong/toan-dieu-kien")}
              className="justify-between min-h-[196px]"
            >
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-bm-ink/30 bg-bm-white px-3.5 py-1 text-xs font-bold text-bm-ink">
                  Theo trường hoặc tỉnh, thành phố
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bm-ink text-bm-white transition-transform group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </BmTile>

            <BmTile
              variant="white"
              title="Thi thử định kỳ, mô phỏng thực chiến"
              description="Các đợt thi thử tự luận có đồng hồ, nộp bài ảnh, chấm tay và trả tỉ lệ đỗ."
              onClick={() => navigate("/de-thi")}
              className="justify-between min-h-[188px]"
            >
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-bm-line bg-bm-white px-3.5 py-1 text-xs font-semibold text-bm-ink">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 rounded-full",
                      examBanner.state === "open"
                        ? "bg-bm-green"
                        : examBanner.state === "done"
                          ? "bg-bm-orange"
                          : "bg-bm-ink-muted",
                    )}
                  />
                  {examBanner.text}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bm-ink text-bm-white transition-transform group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </BmTile>

            <BmTile
              variant="white"
              title="Các đề thi đặc sắc trên cả nước"
              description="Trường nào vừa thi có đề hay là có ở đây, kèm bản xem nhanh và tải về."
              onClick={() => navigate("/kho-de")}
              className="justify-between min-h-[188px]"
            >
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-bm-line bg-bm-white px-3.5 py-1 text-xs font-semibold text-bm-ink">
                  {newExamCount > 0
                    ? `${newExamCount} đề mới trong tuần`
                    : "Xem kho đề mới nhất"}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bm-ink text-bm-white transition-transform group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </BmTile>
          </div>
        </section>
      </div>
    </StudentLayout>
  );
}
