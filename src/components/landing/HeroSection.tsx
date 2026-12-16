import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Abu } from "@/components/shared/Abu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPostAuthRoute } from "@/lib/api/auth";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

export default function HeroSection() {
  const { user, profile, loading } = useAuth();
  const { href: trialHref } = useFreePreviewLink();
  const isAuthenticated = !loading && !!user;
  const dashboardRoute = getPostAuthRoute(profile?.role);

  return (
    <section className="bm-grid-paper bg-bm-surface border-b-2 border-bm-ink py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="text-center lg:text-left space-y-6">
            <Badge variant="orange" className="px-3 py-1 text-sm font-bold">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              BuMath-X — Luyện thi Toán vào lớp 10
            </Badge>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.18] tracking-tight text-bm-ink">
              Ôn thi vào lớp 10{" "}
              <span className="inline-block rounded-ctl bg-bm-orange px-2.5 py-0.5 border-2 border-bm-ink shadow-hard-s">
                vững bản chất
              </span>{" "}
              cùng <span className="whitespace-nowrap">mèo Abu</span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-bm-ink-muted leading-relaxed">
              Hai lộ trình rõ ràng cho mục tiêu vào <strong>Chuyên Toán</strong> và{" "}
              <strong>Toán điều kiện, Toán thường</strong>. Xem video bài giảng, hỏi đáp trực tiếp
              dưới bài học và thi thử tự luận có phiếu báo điểm tỉ lệ đỗ.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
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
                    Đăng ký tài khoản miễn phí
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
              {[
                { value: "2 lộ trình", label: "Chuyên & Điều kiện" },
                { value: "6+ năm", label: "Kinh nghiệm ôn vào 10" },
                { value: "Tự luận", label: "Chấm tay & tỉ lệ đỗ" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-card border-2 border-bm-ink bg-bm-white px-3 py-3 text-center shadow-hard-s"
                >
                  <div className="font-display text-base sm:text-lg font-extrabold text-bm-ink bm-tabular">
                    {stat.value}
                  </div>
                  <div className="text-xs text-bm-ink-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Abu welcome highlight card */}
          <div className="rounded-tile border-2 border-bm-ink bg-bm-white p-6 sm:p-8 shadow-hard-l flex flex-col items-center text-center gap-4">
            <Abu expression="welcome" size={140} />
            <div className="space-y-1.5">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-bm-ink">
                Chọn trường mục tiêu, học đúng trọng tâm
              </p>
              <p className="text-sm text-bm-ink-muted leading-relaxed">
                Đăng ký miễn phí vào học ngay — không cần chờ duyệt. Trải nghiệm bài học thử và
                kho đề thi đặc sắc trên cả nước trước khi đóng học phí.
              </p>
            </div>
            <div className="w-full grid grid-cols-2 gap-2.5 pt-1 text-left">
              <div className="rounded-ctl border border-bm-line bg-bm-orange-light px-3 py-2.5">
                <div className="text-xs font-bold text-bm-orange-dark">Học thử ngay</div>
                <div className="text-xs text-bm-ink mt-0.5">Không cần tài khoản</div>
              </div>
              <div className="rounded-ctl border border-bm-line bg-bm-surface px-3 py-2.5">
                <div className="text-xs font-bold text-bm-ink">Đổi trường tự do</div>
                <div className="text-xs text-bm-ink-muted mt-0.5">1 tài khoản mọi trường</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
