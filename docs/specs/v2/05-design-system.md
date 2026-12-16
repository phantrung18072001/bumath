# Spec v2 — Phần 05: Hệ thống thiết kế (§7)

> Nguồn rút gọn từ `docs/specs/v2/INDEX.md` — đọc file này thay cho bản gốc đầy đủ.

# 7. Thông số thiết kế

Đây là các thông số đã dùng để vẽ những hình trong tài liệu. Người làm giữ đúng bảng màu và phông chữ; các số đo khác là mốc tham khảo.

## 7.1. Bảng màu

| **Tên** | **Mẫu** | **Mã Hex** | **Dùng cho** | **Tương phản** |
| --- | --- | --- | --- | --- |
| **Cam Abu** |  | \#FF7A1A | Thanh trên, nút chính, hai ô nội dung, vùng 50--65% | Chữ mực trên nền này 6,4:1. Không đặt chữ trắng (2,6:1) |
| **Cam đậm** |  | \#C2410C | Chữ liên kết, biểu tượng cam, ổ khoá | 5,2:1 trên trắng |
| **Cam nhạt** |  | \#FFF1E3 | Nền nhãn, nền dòng đang chọn | Cam đậm trên nền này 4,7:1 |
| **Nền trang** |  | \#FFF7EE | Nền toàn trang | Chữ mực 15,8:1 |
| **Trắng** |  | \#FFFFFF | Thẻ, ô nhập, hộp thoại |  |
| **Mực** |  | \#2A1A0E | Chữ chính, viền đậm 2px, bóng cứng | 16,8:1 trên trắng |
| **Mực nhạt** |  | \#6B5B4E | Chữ phụ, chú thích | 6,5:1 trên trắng |
| **Viền** |  | \#EADFD3 | Viền thẻ 1px |  |
| **Xám ấm** |  | \#F3EEE8 | Nền nhãn trung tính, rãnh thanh tiến độ |  |
| **Xanh bảng** |  | \#1F5A44 | Khung video kiểu bảng lớp học | Chữ phấn \#F6F3E7 đạt 7,3:1 |
| **Đỏ** |  | \#DC2626 | Dưới 50%, quá hạn, lỗi. Nhạt \#FEECEC, đậm \#B42318 | Chữ trắng 4,8:1 |
| **Vàng** |  | \#FACC15 | Từ 65%, dấu đánh dấu câu. Nhạt \#FEF9DC, đậm \#8A6100 | Chữ mực 11:1 |
| **Xanh lá** |  | \#15803D | Từ 80%, đã học, đã trả lời. Nhạt \#E7F6EC, đậm \#166534 | Chữ trắng 5,0:1 |
| **Mực đỏ chấm bài** |  | \#D11A1A | Điểm khoanh tròn, lời phê | 5,4:1 trên trắng |

- Cam là màu thương hiệu và màu của hành động. Đỏ, vàng, xanh lá chỉ dùng để báo trạng thái, không dùng trang trí.
- Tỉ lệ dùng: khoảng 70% trắng và nền nhạt, 20% cam, 10% mực và màu trạng thái.
- Giao diện chỉ có một chế độ sáng, đúng yêu cầu nền cam trắng.
- Cam \#EA580C chữ trắng thường gặp ở các giao diện cam chỉ đạt tương phản 3,56:1, không qua chuẩn 4,5:1. Vì vậy nền cam ở đây dùng chữ mực nâu.

## 7.2. Chữ

| **Vai trò** | **Phông** | **Cỡ và độ đậm** | **Ghi chú** |
| --- | --- | --- | --- |
| Tiêu đề | Baloo 2 | Tiêu đề trang 26 đến 34px, đậm 800. Tiêu đề phần 22px, đậm 700. Tiêu đề thẻ 18px, đậm 700. Dãn dòng 1,25 | Nét bo tròn, hợp với mèo Abu. Đủ dấu tiếng Việt |
| Chữ thường | Be Vietnam Pro | 16px, dãn dòng 1,55. Chữ phụ 14px. Nhãn 13px | Thiết kế riêng cho tiếng Việt. Số trong bảng và đồng hồ dùng chữ số đều chiều rộng |
| Đề thi | Times New Roman | 19px, dãn dòng 1,6 | Đúng thể thức đề thi giấy |
| Chữ viết tay | Patrick Hand | Điểm khoanh đỏ 46px. Lời phê 20px. Chữ phấn trên bảng | Chỉ dùng cho điểm, lời phê và chữ phấn |
| Công thức toán | KaTeX | Theo cỡ chữ xung quanh | Dùng khi lập trình. Trong hình, công thức viết bằng kí tự thường |

- Baloo 2, Be Vietnam Pro và Patrick Hand đều lấy từ Google Fonts, dùng miễn phí.
- Dòng chữ dài không quá khoảng 75 kí tự. Tiêu đề không ngắt đôi một từ ghép như "điều kiện", "mô phỏng".

## 7.3. Khoảng cách, bo góc, viền, bóng

- **Bước khoảng cách:** 4, 8, 12, 16, 20, 24, 36px. Khoảng giữa các khối lớn là 22px.
- **Bo góc theo vai trò:** ô trang chủ và hộp thoại 22px; thẻ 18px; nút và ô nhập 12px; nhãn bo tròn hết cỡ.
- **Hai kiểu viền.** Thẻ thường viền 1px \#EADFD3, không bóng. Phần cần nhấn (4 ô trang chủ, nút, hộp thoại, đợt thi đang mở) viền mực 2px kèm bóng cứng lệch xuống 3 đến 6px, không nhoè. Kiểu này ăn với nét viền nâu của mèo Abu.
- **Nút:** cao tối thiểu 44px; nút nhỏ 38px trên máy tính và 44px trên màn chạm. Di chuột nhấc 1px, bấm lún 3px.
- **Hoạ tiết ô li** (ô lớn 40px, ô nhỏ 8px) trên dải chào và hai ô cam, gợi cuốn vở ô li của học sinh.
- **Chuyển động** chỉ để phản hồi thao tác: nút lún, thông báo nổi trượt lên, mờ nước đổi chỗ. Tắt hết khi máy bật chế độ giảm chuyển động.

## 7.4. Lưới và điểm ngắt

| **Bề rộng màn hình** | **Bố cục** |
| --- | --- |
| Từ 1024px, máy tính | Thanh trên, cột trái 264px, nội dung tối đa 1120px. Trang chủ lưới 2×2. Khoá học hai cột: video và danh sách bài 360px. Phòng thi hai cột: bảng câu hỏi 250px và đề. |
| 720 đến 1023px, máy tính bảng | Bỏ cột trái, dùng thanh đáy 5 mục. Trang chủ vẫn 2×2. Khoá học, phòng thi, thanh toán về một cột. |
| Dưới 720px, điện thoại | Mọi thứ một cột. Bốn ô xếp dọc. Tên mục ở thanh trên rút gọn. Lề hai bên 16px. |
| Dưới 480px | Ẩn chữ logo, chỉ còn đầu mèo. |

Người thiết kế lấy 1440px và 390px làm hai khung chuẩn để vẽ.

## 7.5. Thành phần giao diện và các trạng thái cần vẽ

| **Thành phần** | **Biến thể** | **Trạng thái** |
| --- | --- | --- |
| Nút | Chính nền cam, phụ nền trắng, nhỏ, dạng chữ | Thường, di chuột, bấm, tiêu điểm, vô hiệu, đang bật |
| Nhãn trạng thái | Cam, xanh, đỏ, vàng, xám, mực ("Mới") | Có hoặc không có biểu tượng |
| Thẻ | Thường; nhấn (viền mực và bóng cứng) |  |
| Ô trang chủ | Cam cho nội dung, trắng cho lối tắt | Thường, di chuột, bấm, tiêu điểm |
| Ô tìm kiếm | Lớn ở chọn trường, vừa ở kho đề | Rỗng, đang gõ, không có kết quả |
| Dòng bài giảng | Video dài, video ngắn | Đã học, đang xem, chưa xem, khoá |
| Khung video |  | Chưa phát, đang phát, tạm dừng, lỗi mạng, bị khoá |
| Câu hỏi và trả lời | Của mình, của bạn khác | Chờ giải đáp, đã trả lời, có tệp đính kèm |
| Thẻ đợt thi |  | Sắp mở, đang mở, đang làm, đã nộp, đã có điểm, khoá vì học phí |
| Đồng hồ thi |  | Bình thường, 5 phút cuối, 10 phút tải bài |
| Ô số câu hỏi |  | Chưa có bài, đã tải bài, đánh dấu, vừa có bài vừa đánh dấu |
| Phiếu báo điểm | Bốn màu | Có hoặc không có lời phê; chạm trần 100% |
| Thanh đo tỉ lệ |  | Kim ở 0, ở giữa, ở 100 |
| Hộp thoại | Thường, rộng, khoá (hết giờ) |  |
| Thông báo nổi |  | Thành công; lỗi kèm cách sửa |
| Thanh 20 ngày |  | Trong hạn, quá hạn, đã đủ |
| Trạng thái rỗng | Có mèo Abu | Chưa có điểm, chưa có câu hỏi, không tìm thấy trường, không có đề khớp bộ lọc |

## 7.6. Mèo Abu

![1797387511245](../image/system_version2/1797387511245.png)

*Hình 28. Năm biểu cảm của mèo Abu (bản vẽ thay thế)*

- **\[Yêu cầu gốc\]** Giao diện có mèo Abu, giống bản gốc.
- **Năm biểu cảm tối thiểu:** chào mừng; cố lên, dùng khi dưới 50%; tập trung, từ 50%; hào hứng, từ 65%; ăn mừng, từ 80%.
- **Nơi dùng:** logo (chỉ đầu mèo), dải chào trang chủ, phiếu báo điểm, trạng thái rỗng, hộp thoại nhắc việc.
- **\[Đã chốt\]** Giữ phong cách mèo Abu bản 2; tự vẽ hoàn chỉnh 5 biểu cảm bằng SVG và xuất sang WebP tối ưu thay bộ giữ chỗ trong Phase 32 (sạch bản quyền 100%).
- **Định dạng cần có:** SVG cho ảnh tĩnh; Lottie hoặc WebP động nếu muốn sticker cử động. Cỡ dùng: 44px ở logo, 104 đến 138px ở hộp thoại và phiếu điểm.
- Sticker đặt trên nền màu có viền trắng 3px bao quanh hình.

## 7.7. Khả năng tiếp cận

- Mọi cặp chữ và nền đạt tương phản từ 4,5:1.
- Không báo trạng thái chỉ bằng màu. Mỗi ngưỡng tỉ lệ đều có thêm nhãn chữ, biểu cảm mèo và vị trí trên thanh đo.
- Viền tiêu điểm 3px màu mực trên mọi nút, liên kết và ô nhập. Trên nền tối đổi sang trắng.
- Vùng chạm tối thiểu 44px. Nút chỉ có biểu tượng phải có tên đọc được cho trình đọc màn hình.
- Hộp thoại giữ tiêu điểm bên trong, đóng bằng phím Esc, trả tiêu điểm về nút vừa bấm. Riêng hộp hết giờ không đóng được bằng Esc.
- Biểu đồ có câu mô tả bằng chữ cho trình đọc màn hình.

## 7.8. Lời văn trên giao diện

- Gọi học sinh là "bạn". Trợ giảng trả lời thì xưng hô theo thói quen lớp học.
- Nút nói đúng việc sẽ xảy ra: "Nộp bài", "Gửi câu hỏi", "Đóng đợt 2, 2.000.000đ".
- Lỗi nói rõ chuyện gì xảy ra và cách sửa.
- Số thập phân dùng dấu phẩy: 62,8%; 5,5 điểm. Hàng nghìn dùng dấu chấm: 2.000.000đ. Ngày viết 28/02/2027, giờ viết 22:00.
- Chính tả theo sách giáo khoa: hoá, khoá, thoả.
