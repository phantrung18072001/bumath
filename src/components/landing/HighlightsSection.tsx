import { BookOpenCheck, ClipboardCheck, FileText, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const HIGHLIGHTS = [
  {
    icon: BookOpenCheck,
    title: "Video dài & Video ngắn AI",
    desc: "Bài giảng chuyên sâu của thầy kết hợp video tóm tắt nhanh ý chính. Tự lưu vị trí xem dở và tiến độ học.",
  },
  {
    icon: MessageSquare,
    title: "Hỏi đáp ngay dưới bài giảng",
    desc: "Gắn đúng mốc giây video, gửi ảnh bài làm hoặc PDF để thầy và trợ giảng giải đáp sớm nhất có thể.",
  },
  {
    icon: ClipboardCheck,
    title: "Thi thử tự luận & phiếu báo điểm",
    desc: "Làm bài trên giấy, chụp ảnh qua mã QR điện thoại. Tổ chấm trả điểm từng câu, file chấm và tỉ lệ đỗ 4 mức màu.",
  },
  {
    icon: FileText,
    title: "Kho đề thi đặc sắc cả nước",
    desc: "Cập nhật liên tục đề thi vào 10 từ các trường chuyên và Sở GD&ĐT; lọc không dấu theo trường, tỉnh, loại đề.",
  },
];

export default function HighlightsSection() {
  return (
    <section className="bg-bm-surface border-b-2 border-bm-ink py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-bm-ink">
            Học bài bản, chấm sát đề thật
          </h2>
          <p className="text-sm sm:text-base text-bm-ink-muted">
            Mọi công cụ cần thiết để học sinh lớp 9 tự tin bước vào kỳ thi chuyển cấp.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <Card key={title} variant="normal" className="bg-bm-white border-2 border-bm-ink shadow-hard-s">
              <CardContent className="p-5 space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-ctl bg-bm-orange-light border-2 border-bm-ink">
                  <Icon className="h-5 w-5 text-bm-orange-dark" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-bm-ink leading-snug">{title}</h3>
                <p className="text-sm text-bm-ink-muted leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
