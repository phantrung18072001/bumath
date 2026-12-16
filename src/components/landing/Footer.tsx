import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { Abu } from "@/components/shared/Abu";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

export default function Footer() {
  const { href: trialHref } = useFreePreviewLink();

  return (
    <footer className="border-t-2 border-bm-ink bg-bm-white text-bm-ink">
      <div className="mx-auto max-w-[1120px] px-4 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 min-h-11">
              <Abu expression="welcome" size={40} headOnly />
              <span className="font-display text-xl font-extrabold text-bm-ink">
                {BRAND_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-bm-ink-muted leading-relaxed">
              Nền tảng ôn thi Toán vào lớp 10 (Chuyên Toán & Toán điều kiện) cùng hệ thống thi thử
              tự luận và hỏi đáp chi tiết.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-bold mb-3 text-bm-ink">Ôn thi vào 10</h3>
            <ul className="space-y-1 text-sm text-bm-ink-muted">
              <li>
                <Link to={trialHref} className="inline-flex items-center min-h-11 hover:text-bm-orange-dark">
                  Học thử miễn phí
                </Link>
              </li>
              <li>
                <Link to="/kho-de" className="inline-flex items-center min-h-11 hover:text-bm-orange-dark">
                  Kho đề thi đặc sắc
                </Link>
              </li>
              <li>
                <Link to="/#hoc-phi" className="inline-flex items-center min-h-11 hover:text-bm-orange-dark">
                  Học phí 2 đợt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold mb-3 text-bm-ink">Tài khoản</h3>
            <ul className="space-y-1 text-sm text-bm-ink-muted">
              <li>
                <Link to="/gioi-thieu" className="inline-flex items-center min-h-11 hover:text-bm-orange-dark">
                  Giới thiệu giảng viên
                </Link>
              </li>
              <li>
                <Link to="/dang-ky" className="inline-flex items-center min-h-11 hover:text-bm-orange-dark">
                  Đăng ký miễn phí
                </Link>
              </li>
              <li>
                <Link to="/huong-dan" className="inline-flex items-center min-h-11 hover:text-bm-orange-dark">
                  Hướng dẫn sử dụng
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold mb-3 text-bm-ink">Hỗ trợ</h3>
            <ul className="space-y-2.5 text-sm text-bm-ink-muted">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.support.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                <span>Hà Nội, Việt Nam</span>
              </li>
              <li className="text-xs leading-relaxed">
                Cần tư vấn nhanh? Bấm nút <strong>Hỗ trợ</strong> góc dưới phải để chat Zalo hoặc Facebook.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
