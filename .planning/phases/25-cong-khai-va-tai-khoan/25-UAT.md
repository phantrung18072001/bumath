---
status: complete
phase: 25-cong-khai-va-tai-khoan
source:
  - .planning/phases/25-cong-khai-va-tai-khoan/25-01-SUMMARY.md
  - .planning/phases/25-cong-khai-va-tai-khoan/25-02-SUMMARY.md
  - .planning/phases/25-cong-khai-va-tai-khoan/25-03-SUMMARY.md
  - .planning/phases/25-cong-khai-va-tai-khoan/25-04-SUMMARY.md
started: 2026-12-17T00:25:00Z
updated: 2026-12-17T01:08:00Z
---

# Phase 25: Công khai và tài khoản — UAT Checklist

> Đã áp dụng migration [20261217_41_phase25_auth_and_free_preview.sql](../../../supabase/migrations/20261217_41_phase25_auth_and_free_preview.sql) trên Supabase project `bumath` (`gtdyvfsndwxaawssdhbf`) qua `supabase_mcp`.

## Tests

### 1. Landing `/` Desktop & Mobile (`375px` / `1440px`)
- **Expected:** Header Cam Abu `#FF7A1A` viền mực 2px (`BuMath-X` + 4 mục), Hero `bm-grid-paper` + mèo Abu, 2 lộ trình ôn vào 10, khối điểm nổi bật v2, `#hoc-phi` (đóng 2 đợt `2.000.000đ`/đợt hoặc đóng đủ 1 lần `4.000.000đ`), cảm nhận học sinh, CTA cuối, Footer v2; không còn lớp 7–8, bảng giá 6 gói, form Google Sheets.
- **Result:** pass
- **Note:** Đã tinh chỉnh theo góp ý PO (`004f46d`, `b05d2d4`, `8bd8f0d`, `2e05db0`, `b80c309`, `9175b49`): dọn `VITE_APPS_SCRIPT_ENDPOINT`, bỏ giá khỏi Hero stat (thay bằng `6+ năm`), tách rõ 2 thẻ đóng 2 đợt vs đóng 1 lần trong `#hoc-phi`, căn đều cột Footer, nền cam trơn trên thẻ chào Hero và giữ `"vững bản chất"` + `"mèo Abu"` liền dòng.

### 2. Trang Giới thiệu `/gioi-thieu`
- **Expected:** Giữ hồ sơ thầy `Lê Hoàng Anh`, ảnh `/gioithieu.webp`, các mốc thành tích và số liệu `6+`, `100%`, `15+` trên theme v2 thuần ôn thi vào 10; không còn lớp 6–8, THCS, HSG THPT hay link `/#tu-van`.
- **Result:** pass

### 3. Admin bật học thử miễn phí (`is_free_preview`)
- **Expected:** Trong `/quan-tri/khoa-hoc/:slug`, bật công tắc **"Cho học thử miễn phí"** cho 1 bài có video YouTube → lưu và hiển thị nhãn `Học thử` trên sidebar admin.
- **Result:** pass

### 4. Khách xem bài học thử trong `/khoa-hoc/:courseSlug` (không đăng nhập)
- **Expected:** Bấm *"Học thử miễn phí"* mở thẳng bài `is_free_preview` phát video không cần đăng nhập kèm thẻ mời đăng ký `/dang-ky`; bài chưa mở học thử bị khoá.
- **Result:** pass
- **Note:** Đã sửa (`7efbd42`) để vô hiệu hoá click (`disabled`) trên các bài bị khoá ở chế độ xem thử và dùng `useMemo` + khởi tạo URL 1 lần, tránh nháy UI khi bấm.

### 5. Đăng ký tài khoản mới `/dang-ky`
- **Expected:** Có ô Email, duy nhất 1 ô SĐT chung, thông tin học sinh, mật khẩu và checkbox nhẹ xác nhận phụ huynh đồng ý (chặn submit nếu chưa tick); tạo xong vào thẳng `/khoa-hoc` ở mức miễn phí.
- **Result:** pass

### 6. Đăng nhập kép Email / SĐT & Điều hướng theo vai trò (`/dang-nhap`)
- **Expected:** Đăng nhập được bằng cả Email lẫn SĐT (qua `resolve_login_email` + fallback `@bumath.local`); điều hướng đúng theo vai trò (`student` → `/khoa-hoc`, `teacher` → `/quan-tri/de-thi`, `admin` → `/quan-tri/nguoi-dung`).
- **Result:** pass

### 7. Quên mật khẩu & Đặt lại mật khẩu (`/quen-mat-khau` → `/dat-lai-mat-khau`)
- **Expected:** Gửi mail đặt lại từ `/quen-mat-khau`, mở liên kết `/dat-lai-mat-khau`, đặt mật khẩu mới, tự chuyển về `/dang-nhap` và đăng nhập lại bằng mật khẩu mới thành công; truy cập trực tiếp không có recovery session báo liên kết hết hạn.
- **Result:** pass
- **Note:** Đã bổ sung `http://localhost:8080/**` vào Supabase Auth Redirect URLs trên Dashboard để test local.

## Summary

total: 7
passed: 7
issues: 0
pending: 0
skipped: 0
blocked: 0
