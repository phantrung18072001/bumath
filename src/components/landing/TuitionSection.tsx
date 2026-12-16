import { Link } from "react-router-dom";
import { CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TuitionSection() {
  return (
    <section id="hoc-phi" className="scroll-mt-20 bg-bm-white border-b-2 border-bm-ink py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="orange" className="px-3 py-1">
            <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
            Học phí minh bạch — 1 tài khoản duy nhất
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
            4.000.000đ trọn kỳ ôn thi — đóng 2 đợt hoặc 1 lần
          </h2>
          <p className="text-sm sm:text-base text-bm-ink-muted">
            Không chia gói rắc rối. Một tài khoản mở cả 2 nội dung (Chuyên Toán & Toán điều kiện)
            và toàn bộ trường, tỉnh trên hệ thống.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Card variant="emphasis" className="bg-bm-surface rounded-tile">
            <CardContent className="p-6 sm:p-8 space-y-5">
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-bm-orange-dark">
                    Cách 1 · Chia 2 đợt — linh hoạt
                  </span>
                  <div className="font-display text-3xl font-extrabold text-bm-ink bm-tabular mt-1">
                    2.000.000đ / đợt
                  </div>
                </div>
                <Badge variant="default">Hạn đợt 2: 20 ngày</Badge>
              </div>

              <ul className="space-y-2.5 text-sm text-bm-ink">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-bm-green-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Đợt 1 (2.000.000đ):</strong> mở nửa đầu video dài &amp; ngắn AI ở mọi
                    khoá, dự thi thử tự luận trong hạn 20 ngày và tải Kho đề đặc sắc.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-bm-green-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Đợt 2 (2.000.000đ):</strong> đóng trong 20 ngày để mở trọn nửa sau toàn
                    bộ bài giảng đến lúc thi.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card variant="emphasis" className="bg-bm-orange-light rounded-tile">
            <CardContent className="p-6 sm:p-8 space-y-5">
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-bm-orange-dark">
                    Cách 2 · Đóng đủ 1 lần — trọn kỳ
                  </span>
                  <div className="font-display text-3xl font-extrabold text-bm-ink bm-tabular mt-1">
                    4.000.000đ
                  </div>
                </div>
                <Badge variant="green">Mở ngay 100%</Badge>
              </div>

              <ul className="space-y-2.5 text-sm text-bm-ink">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-bm-green-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Mở khoá ngay <strong>100% bài giảng</strong> cả 2 nội dung &amp; mọi trường,
                    tỉnh ngay khi xác nhận chuyển khoản.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-bm-green-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Dự thi thử, hỏi đáp và tải PDF kho đề xuyên suốt kỳ thi — không cần nhớ hạn 20 ngày.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-bm-orange-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Cần hỗ trợ? Bấm nút <strong>Hỗ trợ</strong> (Zalo / Facebook) góc dưới phải.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="min-h-12 font-bold">
            <Link to="/dang-ky">Tạo tài khoản miễn phí ngay</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="min-h-12 font-bold">
            <Link to="/thanh-toan">Xem hướng dẫn đóng học phí</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
