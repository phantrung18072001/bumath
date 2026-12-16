import { Link } from "react-router-dom";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Phone,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Abu } from "@/components/shared/Abu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

const STATS = [
  { icon: Calendar, value: "6+", label: "Năm kinh nghiệm" },
  { icon: Users, value: "15+", label: "Học sinh đỗ chuyên KHTN" },
  { icon: Trophy, value: "100%", label: "Tỉ lệ đỗ chuyên Toán" },
  { icon: Star, value: "100%", label: "Tỉ lệ đỗ chuyên KHTN" },
];

const ACHIEVEMENTS = [
  {
    year: "Lớp 9",
    title: "Giải Nhất HSG Toán cấp Tỉnh",
    location: "Nghệ An",
    icon: Trophy,
  },
  {
    year: "Lớp 10",
    title: "Huy chương Vàng Toán Bắc Trung Bộ",
    location: "Đạt học bổng Violet",
    icon: Award,
  },
  {
    year: "Lớp 11",
    title: "Giải Ba HSG Toán cấp Quốc gia",
    location: "THPT Chuyên Phan Bội Châu",
    icon: Trophy,
  },
  {
    year: "Lớp 12",
    title: "Giải Ba HSG Toán cấp Quốc gia + Giải Nhì cấp Tỉnh",
    location: "THPT Chuyên Phan Bội Châu",
    icon: Trophy,
  },
  {
    year: "ĐH",
    title: "Công Nghệ Thông Tin — ĐH Công Nghệ, ĐHQGHN",
    location: "Hà Nội",
    icon: GraduationCap,
  },
];

const TEACHING_HIGHLIGHTS = [
  "Chuyên sâu ôn thi vào lớp 10: Toán điều kiện và Toán thường vào trường Top công lập",
  "Luyện thi Chuyên Toán, chuyên Toán-Tin các trường ở Hà Nội, TP.HCM, Hải Phòng, Bình Dương, Đồng Nai, Thái Bình...",
  "Lộ trình học tập rõ ràng theo từng trường mục tiêu, giáo trình tự soạn, đúng trọng tâm, không lan man",
  "Giảng dạy dễ hiểu, hỏi đáp gắn mốc video và chấm thi thử chi tiết từng bước",
  "Có hơn 6 năm gia sư 1:1 (2020–2023) và dạy nhóm nhỏ từ 2024 đến nay",
];

export default function GioiThieu() {
  const { href: trialHref } = useFreePreviewLink();

  return (
    <div className="min-h-screen bg-bm-surface text-bm-ink flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bm-grid-paper bg-bm-surface border-b-2 border-bm-ink py-14 sm:py-20">
          <div className="mx-auto max-w-[960px] px-4 text-center space-y-5">
            <div className="flex justify-center">
              <Abu expression="welcome" size={108} />
            </div>
            <Badge variant="orange" className="px-4 py-1 text-sm font-bold">
              Về {BRAND_CONFIG.name} — Ôn thi vào lớp 10
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.2] text-bm-ink">
              Học Toán đúng cách —{" "}
              <span className="inline-block rounded-ctl bg-bm-orange px-3 py-0.5 border-2 border-bm-ink shadow-hard-s">
                Hiểu thật sự
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-bm-ink-muted leading-relaxed">
              BuMath-X được xây dựng dành riêng cho học sinh ôn thi vào lớp 10 (Chuyên Toán và
              Toán điều kiện, Toán thường): tư duy bản chất, không học vẹt máy móc.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 justify-center">
              <Button asChild size="lg" className="min-h-12 font-bold">
                <Link to={trialHref}>Học thử miễn phí</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-h-12 font-bold">
                <Link to="/dang-ky">Đăng ký miễn phí</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-bm-white border-b-2 border-bm-ink py-10 sm:py-12">
          <div className="mx-auto max-w-[1120px] px-4">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="rounded-card border-2 border-bm-ink bg-bm-surface p-5 text-center shadow-hard-s"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-ctl bg-bm-orange-light border-2 border-bm-ink mb-3">
                    <Icon className="w-5 h-5 text-bm-orange-dark" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl font-extrabold text-bm-ink bm-tabular">
                    {value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-bm-ink-muted font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Teacher Profile */}
        <section className="bg-bm-surface border-b-2 border-bm-ink py-14 sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
                Giáo viên {BRAND_CONFIG.name}
              </h2>
              <p className="text-sm sm:text-base text-bm-ink-muted">
                Đồng hành sát sao cùng học sinh lớp 9 ôn thi chuyển cấp
              </p>
            </div>

            <Card variant="emphasis" className="overflow-hidden rounded-tile bg-bm-white">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-5">
                  <div className="md:col-span-2 bg-bm-orange-light border-b-2 md:border-b-0 md:border-r-2 border-bm-ink flex flex-col items-center justify-center py-10 px-6 gap-4">
                    <div className="w-36 h-36 rounded-full border-2 border-bm-ink overflow-hidden shadow-hard-s bg-bm-white">
                      <img
                        src="/gioithieu.webp"
                        alt="Thầy Lê Hoàng Anh - giáo viên BuMath-X"
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                    <div className="text-center space-y-1">
                      <div className="font-display text-2xl font-extrabold text-bm-ink">
                        Lê Hoàng Anh
                      </div>
                      <div className="text-sm text-bm-ink-muted">Sinh năm 2001</div>
                      <Badge variant="default" className="mt-2">
                        Giáo viên Toán ôn thi vào 10
                      </Badge>
                    </div>
                    <Separator className="w-full bg-bm-line" />
                    <div className="w-full space-y-2 text-sm text-bm-ink">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                        <span>{BRAND_CONFIG.support.phoneDisplay}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <GraduationCap
                          className="w-4 h-4 text-bm-orange-dark shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>ĐH Công Nghệ — ĐHQG Hà Nội (CNTT)</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin
                          className="w-4 h-4 text-bm-orange-dark shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>Cựu HS THPT Chuyên Phan Bội Châu, Nghệ An</span>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-3 p-6 sm:p-8 space-y-6">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-card bg-bm-orange-light border border-bm-line p-3.5 text-center">
                        <div className="font-display text-2xl font-extrabold text-bm-orange-dark">6+</div>
                        <div className="text-xs text-bm-ink-muted mt-1">Năm kinh nghiệm</div>
                      </div>
                      <div className="rounded-card bg-bm-green-light border border-bm-line p-3.5 text-center">
                        <div className="font-display text-2xl font-extrabold text-bm-green-dark">100%</div>
                        <div className="text-xs text-bm-ink-muted mt-1">Đỗ chuyên Toán</div>
                      </div>
                      <div className="rounded-card bg-bm-surface border border-bm-line p-3.5 text-center">
                        <div className="font-display text-2xl font-extrabold text-bm-ink">15+</div>
                        <div className="text-xs text-bm-ink-muted mt-1">HS đỗ chuyên KHTN</div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2 text-bm-ink">
                        <BookOpen className="w-5 h-5 text-bm-orange-dark" aria-hidden="true" />
                        Chuyên môn giảng dạy & phương pháp
                      </h3>
                      <ul className="space-y-2.5">
                        {TEACHING_HIGHLIGHTS.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-bm-ink-muted leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-bm-green-dark shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Achievement Timeline */}
        <section className="bg-bm-white border-b-2 border-bm-ink py-14 sm:py-16">
          <div className="mx-auto max-w-[1080px] px-4 space-y-10">
            <div className="text-center space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
                Thành tích nổi bật
              </h2>
              <p className="text-sm sm:text-base text-bm-ink-muted">
                Hành trình học thuật và giảng dạy của thầy Lê Hoàng Anh
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 items-start">
              <Card variant="emphasis" className="overflow-hidden rounded-tile bg-bm-surface">
                <div className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5]">
                  <img
                    src="/gioithieu.webp"
                    alt="Hồ sơ thành tích và hình ảnh giáo viên Lê Hoàng Anh"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </Card>

              <div className="space-y-0">
                {ACHIEVEMENTS.map(({ year, title, location, icon: Icon }, index) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full border-2 border-bm-ink bg-bm-orange-light flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-bm-orange-dark" aria-hidden="true" />
                      </div>
                      {index < ACHIEVEMENTS.length - 1 && (
                        <div className="w-0.5 bg-bm-line flex-1 min-h-[28px] my-1" />
                      )}
                    </div>
                    <div className={`flex-1 ${index < ACHIEVEMENTS.length - 1 ? "pb-5" : ""}`}>
                      <span className="text-xs font-bold text-bm-orange-dark">{year}</span>
                      <Card variant="normal" className="mt-1 bg-bm-surface border-2 border-bm-ink shadow-hard-s">
                        <CardContent className="p-4">
                          <div className="font-bold text-sm text-bm-ink leading-snug">{title}</div>
                          <div className="text-xs text-bm-ink-muted mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" aria-hidden="true" />
                            {location}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why BuMath-X */}
        <section className="bg-bm-surface border-b-2 border-bm-ink py-14 sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 space-y-8">
            <div className="text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
                Tại sao chọn {BRAND_CONFIG.name}?
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: Target,
                  title: "Lộ trình rõ ràng",
                  desc: "Giáo trình tự soạn theo mục tiêu vào 10 — chọn đúng trường chuyên hoặc tỉnh thành muốn thi.",
                },
                {
                  icon: TrendingUp,
                  title: "Tỉ lệ đỗ cao",
                  desc: "Nhiều thế hệ học sinh đỗ Chuyên KHTN, Chuyên Sư phạm, Chuyên Ngoại ngữ và các trường Top công lập.",
                },
                {
                  icon: Users,
                  title: "Hỏi đáp tận tâm",
                  desc: "Gửi câu hỏi kèm ảnh bài làm và mốc video ngay dưới bài giảng để được giải đáp cụ thể.",
                },
                {
                  icon: BookOpen,
                  title: "Hiểu đúng bản chất",
                  desc: "Kết hợp video bài giảng chuyên sâu và video ngắn tóm tắt ý chính giúp nhớ lâu, tự lập khi làm bài.",
                },
                {
                  icon: Award,
                  title: "Kinh nghiệm thi thực chiến",
                  desc: "Truyền đạt từ chính trải nghiệm đạt giải Quốc gia của thầy Hoàng Anh, sát tâm lý phòng thi.",
                },
                {
                  icon: CheckCircle2,
                  title: "Thi thử tự luận chuẩn",
                  desc: "Chấm tay từng câu, trả file chấm và phiếu báo điểm tỉ lệ đỗ giúp bạn biết chính xác mình cần cố thêm bao nhiêu.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <Card key={title} variant="normal" className="bg-bm-white border-2 border-bm-ink shadow-hard-s">
                  <CardContent className="p-6 space-y-3">
                    <div className="w-11 h-11 rounded-ctl bg-bm-orange-light border-2 border-bm-ink flex items-center justify-center">
                      <Icon className="w-5 h-5 text-bm-orange-dark" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-bm-ink">{title}</h3>
                    <p className="text-sm text-bm-ink-muted leading-relaxed">{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-bm-orange bm-grid-paper py-14 text-bm-ink">
          <div className="mx-auto max-w-2xl px-4 text-center space-y-5">
            <h2 className="font-display text-3xl font-extrabold text-bm-ink">
              Sẵn sàng bắt đầu lộ trình vào 10?
            </h2>
            <p className="text-sm sm:text-base text-bm-ink leading-relaxed">
              Xem thử video bài giảng miễn phí ngay hoặc bấm nút <strong>Hỗ trợ</strong> góc dưới
              phải để nhắn Zalo cho thầy Hoàng Anh ({BRAND_CONFIG.support.phoneDisplay}).
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button asChild size="lg" variant="secondary" className="min-h-12 font-bold">
                <Link to={trialHref}>Học thử miễn phí</Link>
              </Button>
              <Link
                to="/dang-ky"
                className="inline-flex items-center justify-center min-h-12 px-6 rounded-ctl bg-bm-ink text-bm-white border-2 border-bm-ink shadow-hard-s bm-press text-base font-bold"
              >
                Đăng ký tài khoản miễn phí
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
