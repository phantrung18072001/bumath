import { Link } from "react-router-dom";
import { Quote, Star } from "lucide-react";
import { Abu } from "@/components/shared/Abu";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

const TESTIMONIALS = [
  {
    name: "Nguyễn Minh Anh",
    school: "Đỗ THPT Chuyên Sư Phạm",
    initials: "MA",
    content:
      "Nhờ BuMath-X mà em tự tin làm bài thi chuyên. Video giảng rất dễ hiểu, tổ chấm nhận xét từng bước rất kỹ.",
  },
  {
    name: "Trần Đức Huy",
    school: "Đỗ THPT Chuyên Khoa học Tự nhiên",
    initials: "DH",
    content:
      "Thi thử tự luận giúp em rèn đúng áp lực phòng thi thật. Phiếu báo điểm giúp em biết mình còn thiếu bao nhiêu điểm so với mục tiêu.",
  },
  {
    name: "Lê Thị Hạnh",
    school: "Đỗ THPT Chuyên Ngoại ngữ",
    initials: "TH",
    content:
      "Lộ trình học theo trường rất gọn, không bị lan man. Em thích nhất phần gắn mốc video để hỏi đáp ngay chỗ chưa hiểu.",
  },
];

export default function TestimonialsSection() {
  const { href: trialHref } = useFreePreviewLink();

  return (
    <section className="bg-bm-surface py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-4 space-y-12">
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
              Học sinh nói gì về BuMath-X?
            </h2>
            <p className="text-sm sm:text-base text-bm-ink-muted">
              Đồng hành cùng học sinh lớp 9 chinh phục mục tiêu vào lớp 10 và trường chuyên.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} variant="normal" className="bg-bm-white border-2 border-bm-ink shadow-hard-s">
                <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-3">
                    <Quote className="h-6 w-6 text-bm-orange-dark" aria-hidden="true" />
                    <p className="text-sm text-bm-ink leading-relaxed">{t.content}</p>
                  </div>
                  <div className="space-y-2.5 pt-2 border-t border-bm-line">
                    <div className="flex gap-0.5" aria-label="Đánh giá 5 sao">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className="h-4 w-4 fill-bm-orange text-bm-ink"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bm-ink text-bm-white text-xs font-extrabold shrink-0">
                        {t.initials}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-bm-ink">{t.name}</div>
                        <div className="text-xs text-bm-ink-muted">{t.school}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA band */}
        <div className="rounded-tile border-2 border-bm-ink bg-bm-orange bm-grid-paper p-6 sm:p-10 shadow-hard-l flex flex-col md:flex-row items-center justify-between gap-6 text-bm-ink">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <Abu expression="celebrate" size={104} className="shrink-0" />
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-bm-ink">
                Sẵn sàng ôn thi vào 10 cùng BuMath-X?
              </h3>
              <p className="text-sm sm:text-base text-bm-ink max-w-xl">
                Xem thử bài giảng miễn phí ngay hoặc tạo tài khoản trong 30 giây — vào học ngay
                không cần chờ duyệt.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Button asChild variant="secondary" size="lg" className="min-h-12 font-bold">
              <Link to={trialHref}>Học thử miễn phí</Link>
            </Button>
            <Link
              to="/dang-ky"
              className="inline-flex items-center justify-center min-h-12 px-6 rounded-ctl bg-bm-ink text-bm-white border-2 border-bm-ink shadow-hard-s bm-press text-base font-bold whitespace-nowrap"
            >
              Đăng ký ngay
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
