# Phase 27 Human UAT — Trang chủ và chọn trường

**Status:** Passed (5/5 PO Walkthrough — 2026-12-17)
**Migration:** Applied via `supabase_mcp` to project `bumath` (`gtdyvfsndwxaawssdhbf`) — 34 provinces, 22 schools verified.

## Test Scenarios

### UAT-01 — Trang chủ 4 ô & Dải chào (`HOME-01`, `HOME-02`)
1. Đăng nhập tài khoản học sinh, vào `/trang-chu`.
2. Kiểm tra Dải chào: thấy mèo Abu vẫy tay, lời chào tên ngắn, trường mục tiêu (hoặc lời mời chọn trường), nút Học tiếp / Bắt đầu học, và nhãn học phí.
3. Kiểm tra 4 ô chữ nhật: Ô 1 & Ô 2 nền cam kẻ ô li, Ô 3 (Thi thử) & Ô 4 (Kho đề) nền trắng có trạng thái sống. Cả ô đều bấm được và có hiệu ứng nhấc/lún.
4. Kiểm tra trên mobile (`375px`) và desktop (`1280px`): không tràn ngang viewport.
- **Result:** [x] Pass — Fixed during UAT: elevated tuition pill (`Tài khoản miễn phí`) contrast with `bg-bm-orange-soft`, `border-2 border-bm-ink`, `shadow-hard-s`, `bm-press`. — Chọn trường Chuyên Toán & tìm không dấu (`SCHOOL-01`, `SCHOOL-02`)
1. Từ `/trang-chu`, bấm Ô 1 (*Ôn thi Chuyên Toán từ A–Z*) → sang `/chon-truong/chuyen-toan`.
2. Gõ lần lượt `"ams"`, `"khtn"`, `"le hong phong"` — xác nhận lọc tức thì (<300ms) ra đúng trường.
3. Thử lọc theo miền (*Miền Bắc*, *Miền Trung*, *Miền Nam*).
4. Bấm vào 1 thẻ trường → xác nhận trường được lưu làm mục tiêu (hiển thị trên thanh trên + Trang chủ) và điều hướng đúng theo smart-routing (1 khoá vào thẳng `/khoa-hoc/:slug`, ≥2 khoá vào `/khoa-hoc?school=...`, 0 khoá fallback khoá chung toàn quốc kèm toast).
- **Result:** [x] Pass — Fixed during UAT: hid `, Khoá chung toàn quốc` subtitle on unlinked school/province cards until courses are attached. — Không tìm thấy trường & Đề xuất thêm trường (`SCHOOL-03`)
1. Tại `/chon-truong/chuyen-toan`, gõ tên trường không có (VD: `"THPT chuyên Sơn La"`).
2. Xác nhận hiện mèo Abu đeo kính kèm 2 nút *"Học khoá chung toàn quốc"* và *"Đề xuất thêm trường này"*.
3. Bấm *"Đề xuất thêm trường này"*, điền thêm thông tin và gửi → xác nhận báo thành công.
- **Result:** [x] Pass — Toán điều kiện / Toán thường theo tỉnh (`SCHOOL-04`)
1. Từ `/trang-chu`, bấm Ô 2 (*Ôn thi Toán điều kiện, Toán thường*) → sang `/chon-truong/toan-dieu-kien`.
2. Chuyển công tắc giữa *"Toán điều kiện vào trường chuyên"* (danh sách 22 trường) và *"Toán thường theo tỉnh, thành"* (danh sách 34 tỉnh hiện hành).
3. Tìm không dấu 1 tỉnh (VD: `"da nang"`) và bấm chọn → xác nhận lưu mục tiêu tỉnh và điều hướng đúng.
- **Result:** [x] Pass — Fixed during UAT: standardized `Tỉnh, thành phố` copy across all screens and removed `Ví dụ:` from search placeholders. — Quản trị 4 tab Trường và khoá học (`ADM-01`, `SCHOOL-05`)
1. Đăng nhập tài khoản `admin`, vào `/quan-tri/khoa-hoc`.
2. Kiểm tra đủ 4 tab: **Khoá học** | **Trường chuyên** | **Tỉnh, thành** | **Đề xuất từ học sinh**.
3. Vào tab **Trường chuyên**: thêm/sửa 1 trường, đặt điểm mốc `m` riêng (VD `7.5`) và để trống trường khác (xác nhận hiện `7,0 (mặc định)`), gắn khoá Ô 1 / Ô 2, thử ẩn/hiện trường.
4. Vào tab **Khoá học**: mở sửa 1 khoá, chọn nội dung v2 + bật *"Đặt làm khoá chung toàn quốc"*.
5. Vào tab **Đề xuất từ học sinh**: thấy đề xuất vừa gửi ở UAT-03, bấm *"Tạo trường"* → form thêm trường mở sẵn tên trường và đổi trạng thái đề xuất sang *Đã thêm trường* sau khi lưu.
- **Result:** [x] Pass — Fixed during UAT: replaced `Mốc m` / `Ô 1` / `Ô 2` with plain Vietnamese (`Mục tiêu`, `Chuyên Toán`, `Toán ĐK`), built Popover+Command lazy-scroll `CourseMultiSelect`, added shadcn pagination & delete province, removed aliases/code UI, enlarged selected tags (`rounded-lg`), fixed global `Checkbox` `rounded-[4px]`.
