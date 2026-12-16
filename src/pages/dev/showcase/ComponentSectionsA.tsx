import { Eye, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BmTile } from "@/components/shared/BmTile";
import { BmSearchInput } from "@/components/shared/BmSearchInput";
import { BmLessonRow, type BmLessonState } from "@/components/shared/BmLessonRow";
import { BmVideoFrame, type BmVideoState } from "@/components/shared/BmVideoFrame";
import { BmQaItem } from "@/components/shared/BmQaItem";
import { BmExamRoundCard, type ExamRoundState } from "@/components/shared/BmExamRoundCard";

const FOCUS = "ring-[3px] ring-ring ring-offset-2";

function Sec({ n, title, caption, children }: { n: number; title: string; caption?: string; children: React.ReactNode }) {
  return (
    <section id={`c${n}`} aria-labelledby={`c${n}-title`} className="space-y-4">
      <h2 id={`c${n}-title`} className="font-display text-[22px] font-bold">
        {n}. {title}
      </h2>
      {caption && <p className="text-[13px] text-bm-ink-muted">{caption}</p>}
      <div className="grid gap-block">{children}</div>
    </section>
  );
}

type BtnVariant = "default" | "secondary" | "ghost" | "text";
const BUTTONS: { label: string; variant: BtnVariant; size?: "default" | "sm"; text: string }[] = [
  { label: "Chính", variant: "default", text: "Nộp bài" },
  { label: "Phụ", variant: "secondary", text: "Gửi câu hỏi" },
  { label: "Nhỏ", variant: "secondary", size: "sm", text: "Gửi câu hỏi" },
  { label: "Chữ", variant: "text", text: "Đóng đợt 2, 2.000.000đ" },
];

const LESSON_STATES: BmLessonState[] = ["learned", "watching", "unwatched", "locked"];
const VIDEO_STATES: BmVideoState[] = ["idle", "playing", "paused", "error", "locked"];
const ROUND_STATES: ExamRoundState[] = ["upcoming", "open", "inProgress", "submitted", "scored", "lockedByTuition"];

export function ComponentSectionsA() {
  return (
    <>
      <Sec n={1} title="Nút" caption="Thường, Di chuột, Bấm, Focus, Vô hiệu, Bật">
        {BUTTONS.map((b) => (
          <div key={b.label} className="flex flex-wrap items-center gap-3">
            <span className="w-16 text-[13px] text-bm-ink-muted">{b.label}</span>
            <Button variant={b.variant} size={b.size}>{b.text}</Button>
            <Button variant={b.variant} size={b.size} data-force="hover">{b.text}</Button>
            <Button variant={b.variant} size={b.size} data-force="active">{b.text}</Button>
            <Button variant={b.variant} size={b.size} className={FOCUS}>{b.text}</Button>
            <Button variant={b.variant} size={b.size} disabled>{b.text}</Button>
            <Button variant={b.variant} size={b.size} aria-pressed="true">{b.text}</Button>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <span className="w-16 text-[13px] text-bm-ink-muted">Biểu tượng</span>
          <Button size="icon" variant="secondary" aria-label="Thêm câu hỏi"><Plus /></Button>
          <Button size="icon" variant="secondary" aria-label="Xem bài" disabled><Eye /></Button>
        </div>
      </Sec>

      <Sec n={2} title="Nhãn trạng thái" caption="6 kiểu, có và không có biểu tượng">
        <div className="flex flex-wrap gap-3">
          {(["orange", "green", "red", "yellow", "gray", "ink"] as const).map((v) => (
            <Badge key={v} variant={v}>{v}</Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {(["orange", "green", "red", "yellow", "gray", "ink"] as const).map((v) => (
            <Badge key={v} variant={v}><Eye aria-hidden />{v}</Badge>
          ))}
        </div>
      </Sec>

      <Sec n={3} title="Thẻ" caption="Thường và nhấn mạnh">
        <div className="grid gap-block tab:grid-cols-2">
          {(["normal", "emphasis"] as const).map((v) => (
            <Card key={v} variant={v}>
              <CardHeader><CardTitle>Thẻ {v === "normal" ? "thường" : "nhấn mạnh"}</CardTitle></CardHeader>
              <CardContent>Nội dung ví dụ cho thẻ.</CardContent>
            </Card>
          ))}
        </div>
      </Sec>

      <Sec n={4} title="Ô trang chủ" caption="Thường, Di chuột, Bấm, Focus">
        {(["orange", "white"] as const).map((v) => (
          <div key={v} className="grid gap-block tab:grid-cols-2 lg:grid-cols-4">
            <BmTile variant={v} title="Học theo lớp" description="Lớp 7, 8, 9" />
            <BmTile variant={v} title="Học theo lớp" description="Lớp 7, 8, 9" data-force="hover" />
            <BmTile variant={v} title="Học theo lớp" description="Lớp 7, 8, 9" data-force="active" />
            <BmTile variant={v} title="Học theo lớp" description="Lớp 7, 8, 9" className={FOCUS} />
          </div>
        ))}
      </Sec>

      <Sec n={5} title="Ô tìm kiếm" caption="Rỗng, đang gõ, không có kết quả; cỡ lớn và vừa">
        {(["lg", "md"] as const).map((s) => (
          <div key={s} className="grid gap-block tab:grid-cols-3">
            <BmSearchInput size={s} onChange={() => undefined} value="" placeholder="Tìm trường" />
            <BmSearchInput size={s} onChange={() => undefined} value="ams" placeholder="Tìm trường" onClear={() => undefined} />
            <BmSearchInput size={s} onChange={() => undefined} value="xyz" placeholder="Tìm trường" noResults onClear={() => undefined} />
          </div>
        ))}
      </Sec>

      <Sec n={6} title="Dòng bài giảng" caption="Đã học, Đang xem, Chưa học, Đã khoá">
        {(["long", "short"] as const).map((k) => (
          <div key={k} className="space-y-1">
            {LESSON_STATES.map((s) => (
              <BmLessonRow key={s} kind={k} state={s} title="Hệ thức Vi-ét và ứng dụng" durationLabel="12:30" />
            ))}
          </div>
        ))}
      </Sec>

      <Sec n={7} title="Khung video" caption="Chờ, Đang phát, Tạm dừng, Lỗi, Khoá">
        <div className="grid gap-block tab:grid-cols-2">
          {VIDEO_STATES.map((s) => (
            <BmVideoFrame key={s} state={s}>
              <div className="flex h-full w-full items-center justify-center text-bm-chalk">Khung phát video</div>
            </BmVideoFrame>
          ))}
        </div>
      </Sec>

      <Sec n={8} title="Câu hỏi và trả lời" caption="Của mình và của người khác; chờ giải đáp, đã giải đáp, có tệp đính kèm">
        {[true, false].map((own) => (
          <div key={String(own)} className="space-y-3">
            <BmQaItem own={own} author="Nguyễn Minh An" body="Em chưa hiểu bước đổi biến ở câu 3." status="pending" timeLabel="5 phút trước" />
            <BmQaItem own={own} author="Trợ giảng Lan" body="Em đặt t = x + 1 rồi thay vào nhé." status="answered" timeLabel="1 giờ trước" />
            <BmQaItem own={own} author="Nguyễn Minh An" body="Em gửi ảnh bài làm." status="pending" attachmentName="bai-lam.jpg" />
          </div>
        ))}
      </Sec>

      <Sec n={9} title="Thẻ đợt thi" caption="6 trạng thái">
        <div className="grid gap-block tab:grid-cols-2 lg:grid-cols-3">
          {ROUND_STATES.map((s) => (
            <BmExamRoundCard key={s} state={s} title="Đợt thi thử 1" dateLabel="20/12/2026" actionLabel="Vào thi" />
          ))}
        </div>
      </Sec>
    </>
  );
}
