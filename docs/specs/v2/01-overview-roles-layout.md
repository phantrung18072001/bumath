# Spec v2 — Phần 01: Tổng quan, Phạm vi, Phân quyền & Khung chung

> Nguồn rút gọn từ `docs/specs/v2/INDEX.md` — đọc file này thay cho bản gốc đầy đủ.

# 1. Tóm tắt cho người làm

## 1.1. Tài liệu này dùng thế nào

- **Đây là bản thảo thiết kế, chưa phải sản phẩm.** Người làm dựa vào đây để vẽ giao diện chi tiết và lập trình website.
- **Hình trong tài liệu là hình minh hoạ giao diện.** Hình cho biết bố cục, màu sắc và thứ bậc nội dung mong muốn. Người làm được tinh chỉnh chi tiết hình thức, miễn giữ đúng quy tắc ở mục 5 và thông số ở mục 7.
- **Chữ và số trong hình là dữ liệu mẫu:** tên học sinh, danh sách trường, tên đề thi, điểm số. Ngày dùng trong hình là Chủ nhật 28/02/2027, ngày thi thử đợt 1. Bản cỡ lớn của mọi hình nằm trong thư mục anh-man-hinh gửi kèm.
- **Khi có chỗ chưa rõ,** thứ tự ưu tiên là: yêu cầu gốc, rồi quy tắc ở mục 5, rồi hình minh hoạ. Những chỗ còn phải hỏi chủ dự án đã gom hết ở mục 9.

## 1.2. Năm điều cần nắm trước khi làm

1. **Trang chủ có đúng 4 ô chữ nhật.** Hai ô cam cho hai nội dung ôn thi, hai ô trắng là lối tắt tới thi thử và kho đề. Xem mục 4.2.
2. **Tỉ lệ đỗ có công thức và cách làm tròn cố định.** 5,5 điểm ở đợt 1 phải ra đúng 62,8%. Phải tính bằng số nguyên và qua đủ 12 ca kiểm thử. Xem mục 5.1.
3. **Học sinh thi trên máy tính nhưng làm bài trên giấy.** Vì vậy cho phép hai thiết bị, chỉ giới hạn một luồng video, và có quét mã QR để chụp bài bằng điện thoại. Xem mục 4.8 và mục 5.6.
4. **Bốn ngưỡng tỉ lệ đỗ không chỉ khác nhau về màu.** Mỗi ngưỡng có màu, nhãn chữ và biểu cảm mèo Abu riêng. Mọi cặp chữ và nền đạt tương phản từ 4,5:1. Xem mục 5.2 và mục 7.1.
5. **Khoá và mở bài giảng theo học phí phải kiểm tra ở máy chủ.** Đóng đợt 1 mở nửa đầu, đóng đợt 2 mở hết, chuyển trạng thái tức thì. Xem mục 5.4.

## 1.3. Danh sách màn hình

| **Màn hình** | **Xem mục** | **Yêu cầu gốc liên quan** |
| --- | --- | --- |
| Khung chung: thanh trên, cột trái | 4.1 | Số 3: mục thi thử ở bên trái, mục đề đặc sắc ở thanh trên cùng |
| Trang chủ, 4 ô chữ nhật | 4.2 | Số 1: 4 ô cho 2 nội dung. Phần đồ hoạ: nền cam trắng, mèo Abu |
| Chọn trường | 4.3 | Số 1: nhập tên trường, danh sách trường chuyên cả nước |
| Khoá học: video dài, video ngắn AI | 4.4 | Số 2: hai loại video. Số 4: khoá một nửa bài giảng |
| Hỏi đáp dưới video dài | 4.5 | Số 2: hỏi đáp có tải ảnh và tệp, trả lời cuối tuần |
| Thi thử: sảnh ba đợt | 4.6 | Số 3: mở 3 lần vào cuối tháng 2, 3, 4 |
| Phòng thi; nộp bài, hết giờ | 4.7 và 4.8 | Số 3: giới hạn thời gian, nộp bài, đánh dấu câu hỏi |
| Thông báo kết quả | 4.9 | Số 5: điểm, file chấm, tỉ lệ đỗ, màu, sticker mèo |
| Mục tiêu và kết quả | 4.10 | Số 5: cài đặt mục tiêu cho học sinh |
| Kho đề thi đặc sắc | 4.11 | Số 3: cập nhật đề liên tục |
| Thanh toán hai đợt | 4.12 | Số 4: 4 triệu, 2 đợt, 20 ngày |
| Cổng tổ chấm | 4.13 | Số 2 và số 5: người trả lời cuối tuần, tổ chấm trả điểm |
| Giao diện điện thoại | 4.14 | Học sinh dùng điện thoại để chụp ảnh hỏi bài và nộp bài |

**Chưa có hình trong bản thảo, người thiết kế vẽ thêm theo cùng hệ thống:** đăng nhập, đăng ký, quên mật khẩu; trang giới thiệu và học thử cho khách; trang quản trị.

# 2. Phạm vi và người dùng

## 2.1. Sản phẩm làm gì

- **\[Yêu cầu gốc\]** Học sinh chọn một trong hai nội dung, ôn thi Chuyên Toán từ A--Z hoặc ôn thi Toán điều kiện và Toán thường, nhập tên trường muốn thi rồi vào khoá video của trường đó.
- **\[Yêu cầu gốc\]** Mỗi khoá có hai loại bài giảng: video dài do giáo viên quay và video ngắn do AI dựng. Dưới mỗi video dài có mục hỏi đáp, học sinh tải được ảnh và tệp, công ty trả lời vào cuối tuần.
- **\[Yêu cầu gốc\]** Ba đợt thi thử vào cuối tháng 2, 3 và 4, có giới hạn thời gian, đánh dấu câu hỏi, nộp bài. Tổ chấm chấm tay rồi trả điểm, file chấm và tỉ lệ đỗ kèm màu và sticker mèo.
- **\[Yêu cầu gốc\]** Kho "Các đề thi đặc sắc trên cả nước" cập nhật liên tục.
- **\[Yêu cầu gốc\]** Một tài khoản 4.000.000đ đóng hai đợt. Đóng đợt 1 mở một nửa video dài và một nửa video ngắn. Đóng đợt 2 sau 20 ngày mở toàn bộ.

## 2.2. Ai dùng

| **Nhóm** | **Cần gì nhất** | **Thiết bị** | **Màn hình chính** |
| --- | --- | --- | --- |
| Học sinh lớp 9 ôn thi **\[Yêu cầu gốc\]** | Học đúng trọng tâm của trường mình nhắm. Biết mình đang ở đâu so với mục tiêu. | Máy tính để học và thi, điện thoại để chụp bài | Toàn bộ khu học sinh |
| Phụ huynh **\[Đề xuất bổ sung\]** | Biết tiền đã đóng đến đâu, con học đến đâu, điểm thi thử thế nào. | Điện thoại | Thanh toán. Báo cáo qua Zalo ở giai đoạn 2 |
| Trợ giảng, tổ chấm **\[Yêu cầu gốc + Đề xuất bổ sung\]** | Trả lời hết câu hỏi trong cuối tuần. Chấm nhanh, không sót, không gõ nhầm điểm. | Máy tính | Cổng tổ chấm |
| Quản trị **\[Yêu cầu gốc + Đề xuất bổ sung\]** | Đăng bài giảng, đăng đề mới trong một phút, theo dõi học phí. | Máy tính | Trang quản trị, chưa có hình trong bản thảo |

# 3. Sơ đồ trang và phân quyền

## 3.1. Sơ đồ trang

**Khu học sinh**

- Thanh trên: logo và mèo Abu; mục "Các đề thi đặc sắc trên cả nước" **\[Yêu cầu gốc\]**; chuông thông báo; tài khoản.
- Cột trái: "Thi thử định kỳ, mô phỏng thực chiến" **\[Yêu cầu gốc\]** ở trên cùng và nổi bật nhất; Trang chủ; Khoá học của tôi; Mục tiêu và kết quả; Câu hỏi của tôi; Thanh toán.
- Trang chủ, tới Chọn trường theo nội dung, tới Khoá học (video dài, video ngắn AI, hỏi đáp).
- Thi thử, tới Phòng thi, tới Đã nộp, tới Thông báo kết quả, tới File chấm.
- Mục tiêu và kết quả. Kho đề thi đặc sắc, tới Xem nhanh đề. Thanh toán. Câu hỏi của tôi.

**Khu nội bộ** **\[Đề xuất bổ sung\]**

- Cổng tổ chấm: Chấm thi thử; Hỏi đáp chờ trả lời.
- Trang quản trị: trường và khoá học; bài giảng; kho đề; đợt thi và hệ số; học viên và học phí; ngưỡng màu và mẫu câu.

**Khu cho khách** **\[Đề xuất bổ sung\]**

- Trang giới thiệu, bài học thử, đăng ký, đăng nhập, quên mật khẩu.

## 3.2. Phân quyền

| **Chức năng** | **Khách** | **Học sinh đợt 1, trong hạn** | **Học sinh đợt 1, quá hạn** | **Học sinh đủ 2 đợt** | **Tổ chấm, trợ giảng** | **Quản trị** |
| --- | --- | --- | --- | --- | --- | --- |
| Trang giới thiệu, danh sách trường, bài học thử | Xem | Xem | Xem | Xem | Xem | Toàn quyền |
| Nửa đầu video dài và video ngắn | Không | Xem | Xem | Xem | Xem | Toàn quyền |
| Nửa sau video dài và video ngắn | Không | Khoá | Khoá | Xem | Xem | Toàn quyền |
| Hỏi đáp dưới video dài | Không | Hỏi, xem | Hỏi, xem | Hỏi, xem | Trả lời, ẩn tin rác | Toàn quyền |
| Kho đề thi đặc sắc | Xem đề **\[Đã chốt\]** (tài khoản miễn phí chưa đóng học phí cũng chỉ xem đề) | Xem, tải, lời giải | Xem đề (tải & lời giải chỉ mở khi trong hạn/đủ 2 đợt) | Xem, tải, lời giải | Xem | Đăng, sửa |
| Thi thử | Không | Thi **\[Đã chốt\]** | Khoá **\[Đã chốt\]** | Thi | Xem bài nộp | Toàn quyền |
| Kết quả, file chấm, phúc khảo | Không | Của mình | Của mình | Của mình | Chấm, sửa, trả điểm | Toàn quyền |
| Học phí | Không | Xem, đóng | Xem, đóng | Xem biên nhận | Không | Duyệt, đối soát |
| Hệ số, mốc điểm, ngưỡng màu | Không | Không | Không | Không | Không | Sửa |

## 4.1. Khung chung

![1797386922576](../image/system_version2/1797386922576.png)

*Hình 1. Khung chung: thanh trên, cột trái, danh sách thông báo đang mở*

- **Thanh trên** cao 62px, nền Cam Abu, viền dưới 2px màu mực, dính trên cùng khi cuộn.
- **"Các đề thi đặc sắc trên cả nước"** **\[Yêu cầu gốc\]** nằm ngay cạnh logo, có nhãn đỏ đếm số đề mới trong 7 ngày. Dưới 720px rút gọn thành "Đề thi đặc sắc".
- **Chuông** hiện số thông báo chưa đọc. Bấm một dòng thì tới đúng nơi; dòng báo có điểm mở thẳng phiếu báo điểm.
- **Tài khoản** cho biết mã học sinh, trường mục tiêu, số thiết bị đang đăng nhập, tình trạng học phí.
- **Cột trái** rộng 264px. "Thi thử định kỳ, mô phỏng thực chiến" **\[Yêu cầu gốc\]** là một thẻ cam ở trên cùng, có dòng trạng thái đổi theo thời điểm: đang mở, đang làm bài, đã nộp chờ chấm, đã có điểm.
- **Dưới 1024px** bỏ cột trái, dùng thanh đáy 5 mục: Trang chủ, Khoá học, Thi thử, Kết quả, Học phí. Nút Thi thử nổi lên ở giữa.
- **Phòng thi** ẩn toàn bộ thanh trên, cột trái và thanh đáy.

## 4.14. Giao diện điện thoại

![1797387472551](../image/system_version2/1797387472551.png)

*Hình 26. Điện thoại 390px: trang chủ, khoá học, phòng thi*

![1797387481896](../image/system_version2/1797387481896.png)

*Hình 27. Điện thoại 390px: phiếu báo điểm, sảnh thi thử, thanh toán*

- Một cột. Thanh trên giữ đầu mèo, mục đề thi đặc sắc, chuông, tài khoản.
- Thanh đáy 5 mục, vùng chạm tối thiểu 44px.
- Phòng thi: đầu trang còn tên đợt, đồng hồ, "Rời", "Nộp bài". Bảng câu hỏi thành một hàng ngang dính dưới đầu trang.
- Phiếu báo điểm: sticker ở trên, chữ ở dưới, cuộn trong hộp.
- Nút đính kèm và nút tải bài mở thẳng máy ảnh hoặc thư viện ảnh của điện thoại.
