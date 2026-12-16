import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RatioBar } from "@/components/ui/progress";
import { toast } from "@/components/ui/sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { BmExamClock } from "@/components/shared/BmExamClock";
import { BmQuestionCell } from "@/components/shared/BmQuestionCell";
import { BmScoreSlip } from "@/components/shared/BmScoreSlip";
import { BmDayBar } from "@/components/shared/BmDayBar";
import { BmEmptyState, EMPTY_COPY } from "@/components/shared/BmEmptyState";
import { formatPercent } from "@/lib/theme/format";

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

export function ComponentSectionsB() {
  return (
    <>
      <Sec n={10} title="Đồng hồ thi" caption="Bình thường, 5 phút cuối, tải bài lên">
        <div className="flex flex-wrap gap-4">
          <BmExamClock remainingSeconds={3725} />
          <BmExamClock remainingSeconds={725} />
          <BmExamClock remainingSeconds={300} />
          <BmExamClock remainingSeconds={600} uploadWindow />
        </div>
      </Sec>

      <Sec n={11} title="Ô số câu hỏi" caption="Chưa làm, đã tải bài, đã đánh dấu, đang chọn">
        <div className="flex flex-wrap gap-3">
          <BmQuestionCell number={1} />
          <BmQuestionCell number={2} hasFile />
          <BmQuestionCell number={3} flagged />
          <BmQuestionCell number={4} selected hasFile flagged />
        </div>
      </Sec>

      <Sec n={12} title="Phiếu báo điểm" caption="Bốn mức, có và không có lời phê; một ví dụ vượt trần 130">
        <div className="grid gap-block tab:grid-cols-2">
          {[30, 62.8, 70, 85].map((r) => (
            <BmScoreSlip key={r} ratio={r} scoreLabel={formatPercent(r)} title="Đợt thi thử 1" />
          ))}
          {[30, 62.8, 70, 85].map((r) => (
            <BmScoreSlip key={`c${r}`} ratio={r} scoreLabel={formatPercent(r)} title="Đợt thi thử 2" comment="Cố gắng phát huy nhé!" />
          ))}
          <BmScoreSlip ratio={130} scoreLabel={formatPercent(130)} title="Vượt trần" />
        </div>
      </Sec>

      <Sec n={13} title="Thanh đo tỉ lệ" caption="0, 62,8 và 100">
        {[0, 62.8, 100].map((v) => (
          <RatioBar key={v} value={v} />
        ))}
      </Sec>

      <Sec n={14} title="Hộp thoại" caption="Thường, rộng, khoá hết giờ, xác nhận xoá">
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger asChild><Button variant="secondary">Hộp thoại thường</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Gửi câu hỏi</DialogTitle>
                <DialogDescription>Bạn thắc mắc chỗ nào trong bài?</DialogDescription>
              </DialogHeader>
              <Input aria-invalid="true" defaultValue="" placeholder="Nhập câu hỏi" aria-label="Câu hỏi" />
              <p className="text-sm text-bm-red-dark">Chưa đúng. Kiểm tra lại rồi nhập lại.</p>
              <DialogFooter><Button>Gửi câu hỏi</Button></DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild><Button variant="secondary">Hộp thoại rộng</Button></DialogTrigger>
            <DialogContent size="wide">
              <DialogHeader>
                <DialogTitle>Chọn đợt học phí</DialogTitle>
                <DialogDescription>Đóng đợt 2, 2.000.000đ để mở đề thi tiếp theo.</DialogDescription>
              </DialogHeader>
              <DialogFooter><Button>Đóng đợt 2, 2.000.000đ</Button></DialogFooter>
            </DialogContent>
          </Dialog>
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="secondary">Hết giờ (khoá)</Button></AlertDialogTrigger>
            <AlertDialogContent locked>
              <AlertDialogHeader>
                <AlertDialogTitle>Hết giờ làm bài</AlertDialogTitle>
                <AlertDialogDescription>Bạn còn 10 phút để tải bài lên. Bài sẽ tự thu khi hết thời gian.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter><AlertDialogAction>Tải bài lên</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="destructive">Xoá câu hỏi</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Xoá câu hỏi</AlertDialogTitle>
                <AlertDialogDescription>Câu hỏi sẽ bị xoá và không thể khôi phục.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Giữ lại</AlertDialogCancel>
                <AlertDialogAction>Xoá câu hỏi</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Sec>

      <Sec n={15} title="Thông báo nổi" caption="Thành công và lỗi">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => toast.success("Đã lưu bài làm")}>Thông báo thành công</Button>
          <Button variant="secondary" onClick={() => toast.error("Không tải được bài làm. Kiểm tra kết nối mạng rồi bấm Thử lại.")}>
            Thông báo lỗi
          </Button>
        </div>
      </Sec>

      <Sec n={16} title="Thanh 20 ngày" caption="Đang dùng, quá hạn, đủ">
        <BmDayBar daysUsed={12} />
        <BmDayBar daysUsed={23} />
        <BmDayBar daysUsed={20} complete />
      </Sec>

      <Sec n={17} title="Trạng thái rỗng" caption="4 mẫu nội dung">
        <div className="grid gap-block tab:grid-cols-2">
          <BmEmptyState {...EMPTY_COPY.noScore} expression="encourage" />
          <BmEmptyState {...EMPTY_COPY.noQuestion} expression="welcome" />
          <BmEmptyState {...EMPTY_COPY.schoolNotFound} expression="focus" />
          <BmEmptyState {...EMPTY_COPY.noExamMatch} expression="focus" />
        </div>
      </Sec>
    </>
  );
}
