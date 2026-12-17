import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Abu } from "@/components/shared/Abu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPostAuthRoute } from "@/lib/api/auth";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

const HERO_STATS = [
  { value: "2 lộ trình", label: "Chuyên & Điều kiện" },
  { value: "6+ năm", label: "Kinh nghiệm ôn vào 10" },
  { value: "Tự luận", label: "Chấm tay & tỉ lệ đỗ" },
];

const HERO_BENEFITS = [
  {
    title: "Học thử miễn phí ngay",
    desc: "Xem video bài giảng thật trong khoá học mà không cần tài khoản.",
  },
  {
    title: "Đăng ký xong vào học liền",
    desc: "Không phải chờ duyệt, mở ngay tài khoản miễn phí và xem kho đề.",
  },
  {
    title: "1 tài khoản cho mọi trường",
    desc: "Học cả Chuyên Toán & Toán điều kiện, đổi trường mục tiêu tự do.",
  },
];

export default function HeroSection() {
  const { user, profile, loading } = useAuth();
  const { href: trialHref } = useFreePreviewLink();
  const isAuthenticated = !loading && !!user;
  const dashboardRoute = getPostAuthRoute(profile?.role);

  return (
    <section className="bm-grid-paper bg-bm-surface border-b-2 border-bm-ink py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-left space-y-5">
            <Badge variant="orange" className="px-3 py-1 text-sm font-bold">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              BuMath-X · Ôn thi vào lớp 10
            </Badge>

            <h1 className="font-display text-4xl sm:text-[46px] lg:text-[50px] font-extrabold leading-[1.18] tracking-tight text-bm-ink">
              Ôn thi Toán vào lớp 10{" "}
              <span className="inline-block rounded-ctl bg-bm-orange px-2.5 py-0.5 border-2 border-bm-ink shadow-hard-s">
                vững bản chất
              </span>{" "}
              cùng <span className="whitespace-nowrap">mèo Abu</span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-[520px] text-base sm:text-lg text-bm-ink-muted leading-relaxed">
              Lộ trình rõ ràng cho mục tiêu vào <strong>Chuyên Toán</strong>,{" "}
              <strong>Toán điều kiện</strong> và <strong>Toán thường</strong>. Xem video bài giảng,
              hỏi đáp trực tiếp
              dưới bài học và thi thử tự luận có phiếu báo điểm tỉ lệ đỗ.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <Button asChild size="lg" className="min-h-12 font-bold text-base">
                <Link to={trialHref}>
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  Học thử miễn phí
                </Link>
              </Button>
              {isAuthenticated ? (
                <Button asChild size="lg" variant="outline" className="min-h-12 font-bold text-base">
                  <Link to={dashboardRoute}>
                    Vào khu học tập
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <Button asChild size="lg" variant="outline" className="min-h-12 font-bold text-base">
                  <Link to="/dang-ky">
                    Đăng ký miễn phí
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>

            <div className="pt-4 border-t border-bm-line grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display text-lg font-extrabold text-bm-ink bm-tabular">
                    {stat.value}
                  </div>
                  <div className="text-xs text-bm-ink-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right BuMath-X preview card */}
          <div className="rounded-tile border-2 border-bm-ink bg-bm-white shadow-hard-l overflow-hidden">
            <div className="bg-bm-orange border-b-2 border-bm-ink px-6 py-5 flex items-center gap-4 text-bm-ink">
              <Abu expression="welcome" size={88} className="shrink-0" />
              <div className="space-y-1 text-left">
                <p className="font-display text-xl font-extrabold leading-snug text-bm-ink">
                  Chào bạn! Sẵn sàng vào 10 chưa?
                </p>
                <p className="text-sm font-medium text-bm-ink">
                  Chọn trường mục tiêu, học đúng trọng tâm.
                </p>
              </div>
            </div>

            <div className="p-6 space-y-4 bg-bm-white">
              {HERO_BENEFITS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 text-bm-green-dark shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-bm-ink">{item.title}</div>
                    <p className="text-xs sm:text-sm text-bm-ink-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
