import { Abu } from "@/components/shared/Abu";
import { BM_TOKENS, CONTRAST_PAIRS } from "@/lib/theme/tokens";
import { contrastRatio } from "@/lib/theme/contrast";
import { useHandwritingFont } from "@/hooks/useHandwritingFont";

const fmt = (n: number) => `${n.toFixed(2).replace(".", ",")}:1`;

const TYPE_ROWS: [string, string, string][] = [
  ["Body", "font-sans text-base", "Học toán cùng Abu mỗi ngày"],
  ["Chú thích", "text-sm", "Cập nhật lần cuối hôm qua"],
  ["Nhãn", "text-[13px] font-semibold", "Đang mở"],
  ["Tiêu đề thẻ", "font-display text-lg font-bold", "Đợt thi thử số 1"],
  ["Tiêu đề mục", "font-display text-[22px] font-bold", "Bài giảng tuần này"],
  ["Tiêu đề trang", "bm-display", "Ôn thi chuyên Toán"],
  ["Đề thi", "font-paper text-[19px] leading-[1.6]", "Tìm tất cả các số nguyên x thoả mãn x^2 - 5x + 6 = 0."],
  ["Điểm", "font-hand text-[46px]", "8,5"],
  ["Lời phê", "font-hand text-[20px]", "Làm tốt lắm, cố gắng phát huy nhé!"],
];

const EXPR = ["welcome", "encourage", "focus", "excited", "celebrate"] as const;

export function FoundationSections() {
  useHandwritingFont();
  return (
    <section id="foundations" className="space-y-block">
      <div className="space-y-4">
        <h2 className="font-display text-[22px] font-bold">Màu sắc</h2>
        <div className="grid grid-cols-2 gap-3 tab:grid-cols-3 lg:grid-cols-4">
          {Object.entries(BM_TOKENS).map(([name, hex]) => {
            const dark = contrastRatio(hex, "#2A1A0E");
            const light = contrastRatio(hex, "#FFFFFF");
            const ratio = Math.max(dark, light);
            return (
              <div key={name} data-swatch={name} className="overflow-hidden rounded-lg border border-bm-line bg-bm-white">
                <div className="h-14" style={{ backgroundColor: hex }} />
                <div className="p-2 text-[13px]">
                  <div className="font-semibold">{name}</div>
                  <div className="bm-tabular">{hex}</div>
                  <div className="bm-tabular text-bm-ink-muted">{fmt(ratio)}</div>
                </div>
              </div>
            );
          })}
        </div>
        <table className="w-full text-sm">
          <caption className="sr-only">Cặp màu cho phép và độ tương phản</caption>
          <tbody>
            {CONTRAST_PAIRS.map(([label, fg, bg]) => (
              <tr key={label} className="border-b border-bm-line">
                <td className="py-1">{label}</td>
                <td className="py-1 bm-tabular">{fmt(contrastRatio(fg, bg))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-[22px] font-bold">Chữ</h2>
        {TYPE_ROWS.map(([label, cls, sample]) => (
          <div key={label} className="flex flex-col gap-1 border-b border-bm-line pb-2 tab:flex-row tab:items-baseline tab:gap-4">
            <span className="w-32 shrink-0 text-[13px] text-bm-ink-muted">{label}</span>
            <span className={cls}>{sample}</span>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-[22px] font-bold">Bo góc, viền, bóng, ô li</h2>
        <div className="flex flex-wrap gap-6 pb-2">
          {[
            ["rounded-tile", "22"],
            ["rounded-card", "18"],
            ["rounded-lg", "12"],
            ["rounded-full", "9999"],
          ].map(([cls, px]) => (
            <div key={cls} className={`flex h-20 w-28 items-center justify-center border-2 border-bm-ink bg-bm-white text-sm ${cls}`}>
              {px}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-6 pb-4">
          {[
            ["shadow-hard-s", "S"],
            ["shadow-hard-m", "M"],
            ["shadow-hard-l", "L"],
          ].map(([cls, l]) => (
            <div key={cls} className={`mb-2 mr-2 flex h-20 w-28 items-center justify-center border-2 border-bm-ink bg-bm-white ${cls}`}>
              Bóng {l}
            </div>
          ))}
        </div>
        <div className="bm-grid-paper h-[160px] rounded-card border-2 border-bm-ink bg-bm-orange" aria-label="Mẫu giấy ô li" />
        <div className="flex gap-block">
          <div className="h-8 w-8 bg-bm-orange" />
          <div className="h-8 w-8 bg-bm-orange" />
          <span className="text-sm text-bm-ink-muted">gap-block = 22px</span>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-[22px] font-bold">Mèo Abu</h2>
        <div data-abu-grid className="space-y-3">
          {EXPR.map((e) => (
            <div key={e} className="flex flex-wrap items-end gap-6">
              <span className="w-24 text-[13px] text-bm-ink-muted">{e}</span>
              <Abu expression={e} size={44} headOnly />
              <Abu expression={e} size={104} />
              <Abu expression={e} size={138} />
            </div>
          ))}
        </div>
        <div className="inline-block bg-bm-orange p-4">
          <Abu expression="celebrate" size={104} sticker />
        </div>
      </div>
    </section>
  );
}
