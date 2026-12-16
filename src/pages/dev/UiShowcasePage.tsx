import { Abu } from "@/components/shared/Abu";
import { FoundationSections } from "./showcase/FoundationSections";
import { ComponentSectionsA } from "./showcase/ComponentSectionsA";
import { ComponentSectionsB } from "./showcase/ComponentSectionsB";

export const BM_UI_SHOWCASE_SENTINEL = "BM_UI_SHOWCASE_SENTINEL";

const NAV: [string, string][] = [
  ["foundations", "Nền tảng"],
  ["c1", "1. Nút"],
  ["c2", "2. Nhãn trạng thái"],
  ["c3", "3. Thẻ"],
  ["c4", "4. Ô trang chủ"],
  ["c5", "5. Ô tìm kiếm"],
  ["c6", "6. Dòng bài giảng"],
  ["c7", "7. Khung video"],
  ["c8", "8. Câu hỏi và trả lời"],
  ["c9", "9. Thẻ đợt thi"],
  ["c10", "10. Đồng hồ thi"],
  ["c11", "11. Ô số câu hỏi"],
  ["c12", "12. Phiếu báo điểm"],
  ["c13", "13. Thanh đo tỉ lệ"],
  ["c14", "14. Hộp thoại"],
  ["c15", "15. Thông báo nổi"],
  ["c16", "16. Thanh 20 ngày"],
  ["c17", "17. Trạng thái rỗng"],
];

export default function UiShowcasePage() {
  return (
    <div className="h-screen overflow-hidden flex flex-col relative bg-background text-foreground max-h-dvh">
      <div data-sentinel={BM_UI_SHOWCASE_SENTINEL} hidden />
      <header className="h-20 shrink-0 bg-bm-orange text-bm-ink flex items-center gap-3 px-4">
        <Abu expression="welcome" size={44} headOnly />
        <h1 className="bm-display">Hệ giao diện BuMath bản 2</h1>
        <span className="ml-auto text-sm">Chỉ dành cho dev</span>
      </header>
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <nav
          aria-label="Mục lục"
          className="hidden lg:block w-[264px] shrink-0 overflow-y-auto border-r border-bm-line p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="space-y-0.5">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block cursor-pointer rounded-lg px-2 py-1 text-sm leading-snug text-bm-orange-dark hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden relative">
          <div className="mx-auto max-w-[1120px] space-y-block p-4 tab:p-6">
            <FoundationSections />
            <ComponentSectionsA />
            <ComponentSectionsB />
          </div>
        </main>
      </div>
    </div>
  );
}
