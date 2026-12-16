import { Link } from "react-router-dom";
import { Award, Compass, GraduationCap, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

export default function TracksSection() {
  const { href: trialHref } = useFreePreviewLink();

  return (
    <section className="bg-bm-white border-b-2 border-bm-ink py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
            Hai nội dung ôn thi vào lớp 10
          </h2>
          <p className="text-sm sm:text-base text-bm-ink-muted">
            Một tài khoản học trọn cả hai lộ trình và đổi trường mục tiêu bất cứ lúc nào.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card variant="emphasis" className="bg-bm-orange bm-grid-paper text-bm-ink rounded-tile">
            <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full gap-5">
              <div className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-ctl bg-bm-white border-2 border-bm-ink shadow-hard-s">
                  <Award className="h-5 w-5 text-bm-ink" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-extrabold text-bm-ink">
                  Ôn thi Chuyên Toán từ A–Z
                </h3>
                <p className="text-sm sm:text-base text-bm-ink leading-relaxed">
                  Lộ trình chuyên sâu theo từng trường THPT Chuyên trên cả nước (Hà Nội, TP.HCM,
                  Hải Phòng, Nghệ An...), bám sát cấu trúc đề chuyên mới nhất.
                </p>
              </div>
              <Link
                to={trialHref}
                className="inline-flex items-center gap-2 min-h-11 px-4 rounded-ctl bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press text-sm font-bold w-fit"
              >
                Xem bài học thử
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>

          <Card variant="emphasis" className="bg-bm-orange-light text-bm-ink rounded-tile">
            <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full gap-5">
              <div className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-ctl bg-bm-white border-2 border-bm-ink shadow-hard-s">
                  <Compass className="h-5 w-5 text-bm-ink" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-extrabold text-bm-ink">
                  Ôn thi Toán điều kiện, Toán thường
                </h3>
                <p className="text-sm sm:text-base text-bm-ink-muted leading-relaxed">
                  Chọn theo trường chuyên (vòng Toán điều kiện) hoặc chọn trực tiếp theo tỉnh,
                  thành phố để chắc điểm vào lớp 10 công lập top đầu.
                </p>
              </div>
              <Link
                to="/dang-ky"
                className="inline-flex items-center gap-2 min-h-11 px-4 rounded-ctl bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press text-sm font-bold w-fit"
              >
                Đăng ký miễn phí
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-card border-2 border-bm-ink bg-bm-surface p-5 sm:p-6 shadow-hard-s flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-ctl bg-bm-orange border-2 border-bm-ink shrink-0">
            <GraduationCap className="h-5 w-5 text-bm-ink" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <div className="font-display text-base font-bold text-bm-ink">
              Tứ trụ trường chuyên & 63 tỉnh, thành
            </div>
            <p className="text-sm text-bm-ink-muted leading-relaxed">
              Bao phủ trọng tâm cho học sinh nhắm đến{" "}
              <strong className="text-bm-ink">Phổ thông Năng khiếu</strong>,{" "}
              <strong className="text-bm-ink">Chuyên Ngoại ngữ</strong>,{" "}
              <strong className="text-bm-ink">Chuyên Sư phạm</strong>,{" "}
              <strong className="text-bm-ink">Khoa học Tự nhiên</strong> và đề Sở Giáo dục các tỉnh.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
