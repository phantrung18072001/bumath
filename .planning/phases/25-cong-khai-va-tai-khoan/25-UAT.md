---
status: pending
phase: 25-cong-khai-va-tai-khoan
source:
  - .planning/phases/25-cong-khai-va-tai-khoan/25-01-SUMMARY.md
  - .planning/phases/25-cong-khai-va-tai-khoan/25-02-SUMMARY.md
  - .planning/phases/25-cong-khai-va-tai-khoan/25-03-SUMMARY.md
  - .planning/phases/25-cong-khai-va-tai-khoan/25-04-SUMMARY.md
started: 2026-12-17T00:25:00Z
updated: 2026-12-17T00:25:00Z
---

# Phase 25: Công khai và tài khoản — UAT Checklist

> **Lưu ý trước khi test trên DB thật:** Chạy migration [20261217_41_phase25_auth_and_free_preview.sql](../../../supabase/migrations/20261217_41_phase25_auth_and_free_preview.sql) trên Supabase Dashboard SQL Editor trước khi kiểm tra luồng DB (học thử khách, đăng nhập SĐT bằng email mới, quên mật khẩu).

## Tests

### 1. Landing `/` Desktop & Mobile (`375px` / `1440px`)
- **Mở `/` khi chưa đăng nhập:** Header nền Cam Abu `#FF7A1A` viền mực 2px, đầu mèo Abu + `"BuMath-X"`, 4 mục (`Giới thiệu`, `Học thử`, `Kho đề đặc sắc`, `Học phí`), nút `Đăng nhập` / `Đăng ký`.
- **Các khối trên `/`:** Hero có nền kẻ ô ly `bm-grid-paper` + Abu chào mừng; khối 2 lộ trình (`Chuyên Toán từ A–Z` & `Toán điều kiện, Toán thường`); khối điểm nổi bật v2; khối `#hoc-phi` (`4.000.000đ` chia 2 đợt `2.000.000đ`, hạn 20 ngày); cảm nhận học sinh + dải CTA cuối; Footer v2.
- **Không còn:** lớp 7–8, bảng giá 6 gói, form tư vấn Google Sheets. Ở `375px` không tràn ngang, nút nổi `Hỗ trợ` góc dưới phải hoạt động bình thường.
- **Result:** pending

### 2. Trang Giới thiệu `/gioi-thieu`
- **Mở `/gioi-thieu`:** Giữ hồ sơ thầy `Lê Hoàng Anh`, ảnh `/gioithieu.webp`, các mốc thành tích và số liệu `6+`, `100%`, `15+` trên theme v2.
- **Nội dung thuần ôn thi vào 10:** Không còn nhắc lớp 6–8, THCS, HSG THPT hay link `/#tu-van`; nút CTA dẫn tới học thử và `/dang-ky`.
- **Result:** pending

### 3. Admin bật học thử miễn phí (`is_free_preview`)
- Đăng nhập `admin` → mở một khoá đã xuất bản (`/quan-tri/khoa-hoc/:slug`) → sửa 1 bài có video YouTube → bật công tắc **"Cho học thử miễn phí"** → Lưu.
- Sidebar admin hiện nhãn `Học thử` bên cạnh bài đó.
- **Result:** pending

### 4. Khách xem bài học thử trong `/khoa-hoc/:courseSlug` (không đăng nhập)
- Đăng xuất, mở `/` bấm **"Học thử miễn phí"** (hoặc mở trực tiếp `/khoa-hoc/:slug`).
- Bài bật `is_free_preview` phát video bình thường trong `BmVideoFrame`, bên dưới có thẻ mời **Đăng ký miễn phí** (`/dang-ky`).
- Bấm sang bài khác chưa bật `is_free_preview`: hiện thẻ khoá (không phát video, không lộ link trả phí).
- **Result:** pending

### 5. Đăng ký tài khoản mới `/dang-ky`
- Mở `/dang-ky`: có ô **Email**, duy nhất 1 ô **Số điện thoại**, Họ tên, Năm sinh, Tỉnh/Thành phố, Mật khẩu, Xác nhận mật khẩu và checkbox nhẹ *"Phụ huynh đã biết và đồng ý cho mình tạo tài khoản học tập trên BuMath-X."*
- Bỏ tick checkbox thì báo lỗi không cho gửi; tick và tạo tài khoản thành công → vào thẳng khu học tập (`/khoa-hoc`) ở mức **Tài khoản miễn phí** (không có bước chờ admin duyệt).
- **Result:** pending

### 6. Đăng nhập kép Email / SĐT & Điều hướng theo vai trò (`/dang-nhap`)
- Thử đăng nhập bằng **Email** vừa tạo và thử đăng nhập bằng **Số điện thoại** của tài khoản đó (và thử 1 tài khoản SĐT cũ `@bumath.local` nếu có).
- Xác nhận điều hướng sau đăng nhập: `student` → `/khoa-hoc`, `teacher` → `/quan-tri/de-thi`, `admin` → `/quan-tri/nguoi-dung`.
- **Result:** pending

### 7. Quên mật khẩu & Đặt lại mật khẩu (`/quen-mat-khau` → `/dat-lai-mat-khau`)
- Mở `/dang-nhap` → bấm **Quên mật khẩu?** → nhập email vừa đăng ký → nhận thư đặt lại từ Supabase → bấm link mở `/dat-lai-mat-khau` → đặt mật khẩu mới → chuyển về `/dang-nhap` và đăng nhập lại bằng mật khẩu mới.
- Mở `/dat-lai-mat-khau` trực tiếp không có phiên khôi phục: hiện màn hình báo liên kết hết hạn và nút về `/quen-mat-khau`.
- **Result:** pending
