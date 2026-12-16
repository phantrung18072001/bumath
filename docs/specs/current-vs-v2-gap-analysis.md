# So sánh BuMath hiện tại và bản thiết kế 2.0

2026-12-16 · Trung

## Tóm tắt

Bản thiết kế 2.0 (SRS-LMS-MATH-2026, ngày 09/12/2026) khác BuMath đang chạy ở gần như mọi màn hình học sinh. Ba thay đổi lớn nhất về logic: thi thử chuyển từ trắc nghiệm tự chấm sang tự luận chấm tay có tỉ lệ đỗ; học phí chuyển từ nhiều gói gán tay sang một tài khoản 4.000.000đ đóng hai đợt, mở khoá theo đợt; học sinh chọn trường mục tiêu rồi mới vào khoá. Tài liệu chỉ so logic và chức năng; giao diện làm theo bản 2, công nghệ giữ nguyên.

- **Bản 1** trong tài liệu này là website BuMath đang chạy tại bumath.vn (bản v3.0 trong mã nguồn), không phải tài liệu SRS 1.0.
- **Bản 2** là bộ tài liệu `docs/specs/v2/INDEX.md` (bản đầy đủ lưu tại `docs/specs/archive/system_version2-full.md`) và 28 hình minh hoạ trong `docs/specs/image/system_version2/`.
- Mức chênh lệch: 14 màn hình bản 2 thì 3 màn hình chưa có, 8 màn hình có nhưng logic khác phải làm lại, 3 màn hình chỉ cần bổ sung. Có 18 chức năng FR, trong đó 11 chức năng bắt buộc chưa có hoặc mới có một phần.
- Phần cuối liệt kê những gì BuMath đang có mà bản 2 không nhắc tới, và các câu hỏi cần PO chốt trước khi bắt tay làm.

## Quy tắc nghiệp vụ: hiện tại và bản 2

Gần như mọi quy tắc nghiệp vụ của bản 2 đều chưa có trong hệ thống. Bảng dưới so từng quy tắc, xếp theo mức ảnh hưởng.

| Quy tắc | BuMath hiện tại | Bản 2 yêu cầu | Mục bản 2 |
|---|---|---|---|
| Hình thức thi thử | Trắc nghiệm A–D, máy tự chấm ngay khi nộp | Tự luận 5 câu, 150 phút, chụp ảnh bài làm từng câu, tổ chấm chấm tay | 5.5 |
| Tỉ lệ đỗ | Không có. Học sinh chỉ thấy số câu đúng | Điểm ÷ 7 × hệ số đợt (0,8 / 0,9 / 1,0) × 100%, tính bằng số nguyên, cắt sau 1 chữ số thập phân, trần 100%. 12 ca kiểm thử bắt buộc | 5.1 |
| Ngưỡng màu kết quả | Không có | 4 ngưỡng: dưới 50% đỏ, 50–65% cam, 65–80% vàng, từ 80% xanh. Mỗi ngưỡng có nhãn, mèo, câu khuyên; quản trị sửa được | 5.2 |
| Điểm cần đạt | Không có | Bảng điểm cần ở mỗi đợt để vào từng vùng, suy từ công thức | 5.3 |
| Đợt thi | Admin tạo phiên thi bất kỳ lúc nào, không giới hạn số phiên | Đúng 3 đợt cuối tháng 2, 3, 4. Mở 08:00 thứ Bảy đến 22:00 Chủ nhật, mỗi người 1 lượt | 5.5 |
| Hết giờ | Gia hạn 5 phút sau giờ đóng phiên | Hết 150 phút có thêm 10 phút chỉ để tải ảnh, sau đó hệ thống tự thu bài | 5.5 |
| Trả điểm, phúc khảo | Điểm có ngay. Không có phúc khảo | Trả điểm trong 7 ngày. Phúc khảo trong 3 ngày; sửa điểm thì tỉ lệ và lịch sử cập nhật, có nhật ký | 5.5 |
| Bán khoá học | 6 gói từ 1.500.000đ đến 4.000.000đ theo lớp. Học sinh nhắn Zalo, admin gán gói bằng tay | 1 tài khoản 4.000.000đ, đóng 2 đợt (mặc định 2.000.000đ mỗi đợt) | 5.4 |
| Mở khoá bài giảng | Có gói thì mở hết bài của lớp đó | Đợt 1 mở nửa đầu mỗi loại video (lẻ làm tròn lên). Đợt 2 mở hết. Máy chủ chặn bằng mã 403 | 5.4 |
| Hạn đóng đợt 2 | Không có | 20 ngày từ ngày đóng đợt 1. Nhắc ngày 15, 18, 20. Quá hạn: giữ nửa đầu, khoá nửa sau và thi thử | 5.4 |
| Thu tiền | Thủ công qua Zalo | Chuyển khoản QR, tự đối soát theo nội dung, mở khoá trong 1 phút. Admin duyệt tay dự phòng | 4.12 |
| Duyệt tài khoản | Học sinh đăng ký xong chờ admin duyệt | Không nhắc tới. Quyền dựa vào trạng thái học phí | 5.4 |
| Thiết bị | Không giới hạn | Tối đa 2 thiết bị, 1 luồng video cùng lúc. Thiết bị thứ 3 đẩy thiết bị cũ nhất ra | 5.6 |
| Bảo vệ video | YouTube unlisted, ẩn link nếu chưa có gói | Thêm mờ nước mã học sinh và số điện thoại; HLS có chữ ký (phần công nghệ để sau) | 5.6 |
| Hoàn thành bài học | Học sinh tự bấm "Đã học" | Tự tính khi xem từ 85% thời lượng, nhớ vị trí đang xem | 4.4 |
| Hỏi đáp | Thảo luận theo bài, mọi học viên cùng bài đều thấy, cập nhật tức thì, chỉ chữ | Hỏi đáp công khai dưới video dài, đính kèm tối đa 3 tệp 5 MB, gắn mốc giây video, trả lời cuối tuần, giới hạn 5 câu/10 phút | 5.7 |

## So sánh từng màn hình

Trong 14 màn hình của bản 2: 3 màn hình chưa có, 8 màn hình có nhưng logic khác nên phải làm lại, 3 màn hình chỉ cần bổ sung. Cột "Mức" chỉ tính phần chức năng; giao diện của mọi màn hình đều đổi theo bản 2.

| Màn hình bản 2 | BuMath hiện tại | Chênh lệch về chức năng | Mức |
|---|---|---|---|
| Trang chủ 4 ô (4.2) | Học sinh đăng nhập vào thẳng danh sách khoá học. Trang / là trang giới thiệu cho khách | Thiếu trang chủ cho học sinh: dải chào, nút học tiếp bài đang xem dở, nhãn hạn học phí, 2 ô nội dung ôn thi, 2 ô lối tắt có trạng thái sống | Chưa có |
| Phiếu báo điểm (4.9) | Xem số câu đúng sau khi nộp đề trắc nghiệm | Thiếu toàn bộ: tỉ lệ đỗ, phép tính, thanh đo 4 vùng, lời phê, file chấm, điểm cần ở đợt tới, nút phúc khảo, hiện ngay khi tổ chấm trả kết quả | Chưa có |
| Mục tiêu và kết quả (4.10) | Không có | Thiếu: trường mục tiêu, biểu đồ 3 đợt, bảng điểm cần đạt, lịch sử thi, tiến độ học | Chưa có |
| Khung chung (4.1) | Thanh trên: Khoá học, Danh mục, Hồ sơ, Quản trị, chuông, đăng xuất | Thêm cột trái với thẻ thi thử đổi trạng thái theo thời điểm; mục "Đề thi đặc sắc" có số đề mới 7 ngày; tài khoản hiện mã học sinh, số thiết bị, tình trạng học phí; dưới 1024px dùng thanh đáy 5 mục | Làm lại |
| Chọn trường (4.3) | /danh-muc lọc khoá theo lớp 7, 8, 9. Trang giới thiệu có mục "Tứ trụ" 4 trường | Ô tìm trường gõ không dấu, viết tắt ("ams", "khtn") dưới 300ms; lọc theo miền; bấm trường là đặt làm trường mục tiêu; Toán thường chọn theo tỉnh; không tìm thấy thì học khoá chung hoặc đề xuất trường | Làm lại |
| Khoá học và video (4.4) | Hai cột: video YouTube và danh sách bài; 3 thẻ Bài giảng, Bài kiểm tra, Thảo luận | Thêm 2 loại video (dài, ngắn AI) với tiến độ riêng; vạch khoá nửa sau theo đợt học phí; bấm bài khoá ra hộp đóng đợt 2; mờ nước; nhớ vị trí; 85% là đã học | Làm lại |
| Hỏi đáp dưới video (4.5) | Thảo luận theo bài: công khai cho học viên cùng bài, có luồng trả lời, cập nhật tức thì, chỉ chữ | Cùng chức năng, cần bổ sung: đính kèm ảnh/PDF, gắn mốc giây video, nhãn "Chờ giải đáp cuối tuần" / "Đã trả lời", trợ giảng ẩn tin rác, không có ở video ngắn | Bổ sung |
| Sảnh thi thử (4.6) | /de-thi liệt kê phiên thi với 3 trạng thái: đang mở, đã làm, đã đóng | 3 thẻ cố định theo 3 đợt, 5 trạng thái (sắp mở, đang mở, đang làm, chờ chấm, đã có điểm) và trạng thái khoá vì học phí; hộp nhắc 4 điều trước khi vào | Làm lại |
| Phòng thi (4.7) | Đề trắc nghiệm, chọn A–D, đồng hồ theo giờ máy chủ | Tự luận: khung nộp ảnh/PDF từng câu (6 tệp, 10 MB), đánh dấu xem lại, bảng câu hỏi theo trạng thái, lưu nháp lên máy chủ mỗi thay đổi, chế độ tập trung, cảnh báo 5 phút cuối | Làm lại |
| Nộp bài, hết giờ, QR (4.8) | Nút nộp; gia hạn 5 phút sau giờ đóng | Hộp xác nhận liệt kê câu thiếu, câu đánh dấu; hộp hết giờ không đóng được + đếm 10 phút tải bài; QR dùng một lần để chụp bằng điện thoại không cần đăng nhập; màn "Đã nộp" có mã nộp và ngày trả điểm | Làm lại |
| Thanh toán hai đợt (4.12) | /thanh-toan là bảng giá 6 gói, nút nhắn Zalo | Trang của học sinh: 2 bước đợt 1, đợt 2; thanh 20 ngày; số bài đang mở; QR chuyển khoản theo mã học sinh; tự mở khoá khi nhận tiền; băng đỏ khi quá hạn | Làm lại |
| Cổng tổ chấm (4.13) | /quan-tri/bai-nop chấm bài tập theo bài học (điểm + nhận xét) | Thêm chấm thi thử: xem ảnh từng câu, điểm 0–10 bước 0,25, xem trước tỉ lệ học sinh sẽ nhận, tải file chấm, nhật ký sửa điểm. Thêm hộp thư hỏi đáp gom mọi câu chưa trả lời | Làm lại |
| Kho đề đặc sắc (4.11) | /tai-lieu: tài liệu PDF công khai, admin tải lên | Thêm nhãn "Mới" 7 ngày, lọc tỉnh và loại đề, tìm không dấu, xem nhanh như đề giấy, nút Lưu, lời giải chỉ cho học viên; đưa lên thanh trên kèm số đề mới | Bổ sung |
| Điện thoại (4.14) | Responsive, menu thả xuống trên điện thoại | Thanh đáy 5 mục; bảng câu hỏi thành hàng ngang; nút đính kèm mở thẳng máy ảnh | Bổ sung |

Các màn hình bản 2 chưa vẽ nhưng vẫn cần: đăng nhập, đăng ký (thêm bước phụ huynh đồng ý), quên mật khẩu (hiện chưa có), trang giới thiệu, học thử, và trang quản trị cho trường, đợt thi, hệ số, ngưỡng màu, học phí.

## Chức năng theo mã FR

Cả 11 chức năng bắt buộc của bản 2 đều chưa có hoặc mới có một phần. Không chức năng nào dùng lại được nguyên trạng.

| Mã | Chức năng | Ưu tiên bản 2 | Hiện trạng | Đã có gì để dùng lại |
|---|---|---|---|---|
| FR-01 | Trang chủ 4 ô, chọn trường tìm không dấu, Toán thường theo tỉnh | Bắt buộc | Chưa có | Danh mục khoá học theo lớp |
| FR-02 | Video dài và video ngắn AI, nhớ vị trí, 85% là đã học | Bắt buộc | Một phần | Trình phát YouTube, tiến độ học bấm tay |
| FR-03 | Hỏi đáp dưới video dài, đính kèm ảnh và tệp, trang Câu hỏi của tôi | Bắt buộc | Một phần | Thảo luận công khai theo bài, có luồng trả lời, đếm tin chưa đọc. Thiếu đính kèm, mốc video, nhãn trạng thái |
| FR-04 | Thi thử 3 đợt tự luận: đồng hồ, đánh dấu, nộp ảnh | Bắt buộc | Một phần | Đồng hồ và hạn nộp theo máy chủ, mỗi người nộp 1 lần |
| FR-05 | Chấm tay, tính tỉ lệ đỗ, phiếu báo điểm 4 màu | Bắt buộc | Chưa có | Luồng chấm bài tập và thông báo "đã chấm" |
| FR-06 | Kho đề thi đặc sắc | Bắt buộc | Một phần | Trang /tai-lieu và trang tải lên của admin |
| FR-07 | Học phí 2 đợt, khoá và mở theo 20 ngày | Bắt buộc | Chưa có | Cơ chế ẩn link video theo gói ở máy chủ |
| FR-08 | Giới hạn 2 thiết bị, 1 luồng video | Bắt buộc | Chưa có | — |
| FR-09 | Cổng tổ chấm: chấm thi thử, hộp thư hỏi đáp | Bắt buộc | Một phần | Hàng chờ chấm bài tập có bộ lọc, vai trò teacher |
| FR-10 | Mục tiêu và kết quả | Bắt buộc | Chưa có | — |
| FR-13 | Chụp bài bằng điện thoại qua mã QR | Bắt buộc nếu thi tự luận | Chưa có | Nén ảnh khi nộp bài tập |
| FR-11 | Thông báo trong trang, email, Zalo | Nên có | Một phần | Chuông báo bài đã chấm và tin nhắn chưa đọc |
| FR-12 | Học thử miễn phí, trang giới thiệu | Nên có | Một phần | /gioi-thieu, xem trước đề cương khoá khi chưa đăng ký |
| FR-14 | Phúc khảo | Nên có | Chưa có | — |
| FR-15 | Phòng thi làm quen trước ngày thi | Nên có | Chưa có | Dùng lại phòng thi mới |
| FR-16 | Báo cáo phụ huynh qua Zalo | Giai đoạn 2 | Chưa có | — |
| FR-17 | Xếp hạng ẩn danh, phổ điểm | Giai đoạn 2 | Chưa có | — |
| FR-18 | Tài liệu PDF kèm bài giảng, ghi chú theo mốc | Giai đoạn 2 | Một phần | Đã đính kèm được đề bài PDF/ảnh vào bài học |

Ngoài 18 mã FR, bản 2 còn cần trang quản trị mới cho: danh sách trường và tỉnh, gắn bài giảng vào đợt 1 hoặc đợt 2, đợt thi và hệ số, ngưỡng màu và mẫu câu, đối soát học phí. Một bài giảng phải dùng được cho nhiều khoá trường; hiện mỗi bài chỉ thuộc một chương của một khoá.

## Chức năng đang có mà bản 2 không nhắc tới

Bản 2 chỉ nói về ôn thi vào lớp 10, nên 7 chức năng dưới đây chưa có chỗ trong thiết kế mới. PO ghi giữ, bỏ hoặc gộp vào cột cuối. Thảo luận trong bài không nằm ở đây vì bản 2 giữ chức năng này dưới tên hỏi đáp.

| Chức năng hiện tại | Mô tả | Va chạm với bản 2 | Quyết định của PO |
|---|---|---|---|
| Khoá học lớp 7, lớp 8 | Danh mục lọc theo lớp 7, 8, 9 và nâng cao | Bản 2 chỉ có 2 nội dung ôn thi cho lớp 9. Trang chủ 4 ô không có chỗ cho lớp 7, 8 | **Bỏ** — chuyển hẳn sang bản 2 (chỉ ôn thi vào 10) |
| Gói học theo lớp | 6 gói 1.500.000đ–4.000.000đ, một học sinh mua được nhiều gói | Bản 2 chỉ có 1 tài khoản 4.000.000đ. Học sinh đang có gói cũ cần quy tắc chuyển đổi | **Bỏ** — chưa lên production; làm sạch theo mô hình 2 đợt và clear data cũ ở bước cuối |
| Duyệt tài khoản | Đăng ký xong chờ admin duyệt mới vào được | Bản 2 cho dùng theo trạng thái học phí, không có bước duyệt | **Bỏ** — đăng ký xong vào ngay ở mức miễn phí, phân quyền theo trạng thái học phí |
| Bài tập về nhà theo bài học | Học sinh nộp ảnh, giảng viên chấm điểm và nhận xét | Bản 2 không có bài tập; việc chấm chỉ dành cho thi thử | **Bỏ** — việc chấm chuyển sang Thi thử tự luận bản 2 |
| Đề trắc nghiệm tự chấm | Phiên thi trắc nghiệm, có đáp án và chấm tự động | Thi thử bản 2 là tự luận. Có thể giữ làm bài luyện tập | **Bỏ** — dùng thi thử tự luận linh hoạt (admin tạo đợt & cấu hình thời gian) |
| Tài liệu theo lớp | Đề giữa kỳ, cuối kỳ lớp 7, 8, 9, HSG, đội tuyển | Kho đề bản 2 chỉ gồm đề thi vào 10 theo trường, tỉnh | **Bỏ** — thay bằng Kho đề thi đặc sắc vào 10 |
| Form tư vấn và trang hướng dẫn | Form trên trang chủ gửi về Google Sheets; trang /huong-dan | Bản 2 không nhắc, không xung đột | **Form tư vấn: Bỏ hẳn**, thay bằng nút nổi "Hỗ trợ" (Zalo + Facebook). **`/huong-dan`: Giữ, thiết kế lại sau cùng** |

## Thứ tự làm: 35 màn hình sau khi gộp hai bản

Gộp app hiện tại (23 màn) với bản 2 được 35 màn hình: 21 làm được ngay, 8 chờ PO chốt, 6 chỉ có ở bản hiện tại. Nhóm chờ là toàn bộ thi thử và thanh toán, cần câu 2, 3 và 9 trước. Cột "Loại": Giữ là chỉ đổi theme, Sửa là đã có nhưng logic đổi, Mới là chỉ bản 2 có. Số câu là số thứ tự ở mục "Câu hỏi cần PO chốt".

### Làm được ngay (21 màn hình)

| Màn hình | Khu | Hiện tại | Loại | Phần còn chờ |
|---|---|---|---|---|
| Đăng nhập | Khách | /dang-nhap | Giữ | Không |
| Quên mật khẩu | Khách | Chưa có | Mới | Không |
| Đăng ký | Khách | /dang-ky | Sửa | Bước admin duyệt (câu 5) |
| Landing page | Khách | / | Sửa | Khối lớp 7, 8 (câu 1), giá học phí (câu 6) |
| Giới thiệu | Khách | /gioi-thieu | Sửa | Khối lớp 7, 8 (câu 1) |
| Học thử | Khách | Chưa có | Mới | Không |
| Khung chung: thanh trên, cột trái | Học sinh | Layout | Sửa | Không |
| Trang chủ 4 ô | Học sinh | Chưa có | Mới | Không |
| Chọn trường | Học sinh | /danh-muc | Sửa | Danh sách trường thật (câu 15) |
| Khoá học của tôi | Học sinh | /khoa-hoc | Sửa | Không |
| Học bài: video và hỏi đáp | Học sinh | /khoa-hoc/:slug | Sửa | Khoá nửa sau theo học phí (câu 2, 7), video ngắn AI (câu 14) |
| Câu hỏi của tôi | Học sinh | Chưa có | Mới | Không |
| Mục tiêu và kết quả | Học sinh | Chưa có | Mới | Phần kết quả cần dữ liệu thi thử (câu 11) |
| Kho đề đặc sắc | Học sinh | Chưa có | Mới | Quyền xem của khách (câu 12) |
| Hồ sơ | Học sinh | /ho-so | Sửa | Ô tình trạng học phí đi theo thanh toán |
| Hỏi đáp chờ trả lời | Tổ chấm | Chưa có | Mới | Không |
| Trường và khoá học | Quản trị | /quan-tri/khoa-hoc | Sửa | Không |
| Bài giảng trong khoá | Quản trị | /quan-tri/khoa-hoc/:slug | Sửa | Không |
| Kho đề | Quản trị | Chưa có | Mới | Không |
| Ngưỡng màu và mẫu câu | Quản trị | Chưa có | Mới | Không |
| Trang 404 | Chung | * | Giữ | Không |

### Chờ PO chốt (8 màn hình)

| Màn hình | Khu | Hiện tại | Loại | Câu | Vì sao chờ |
|---|---|---|---|---|---|
| Sảnh thi thử 3 đợt | Học sinh | /de-thi | Sửa | 3, 8, 9, 10 | Chưa chốt hình thức, khung giờ, ai được thi, có tách đề theo nội dung |
| Phòng thi, nộp bài, chụp bài qua QR | Học sinh | /de-thi/:id | Sửa | 3, 9 | Đổi từ trắc nghiệm sang tự luận; số câu và thời gian theo câu 9 |
| Phiếu báo điểm | Học sinh | Chưa có | Mới | 9, 11 | Điểm từng câu theo hình thức thi; mốc 7 điểm. Công thức tỉ lệ đỗ làm trước được |
| Thanh toán hai đợt | Học sinh | /thanh-toan | Sửa | 2, 6, 7, 13 | Cần thông tin ngân hàng và cách chuyển học sinh gói cũ |
| Chấm thi thử | Tổ chấm | Chưa có | Mới | 9 | Đi theo thi thử |
| Đợt thi và hệ số | Quản trị | /quan-tri/de-thi | Sửa | 9, 10 | Đi theo thi thử |
| Chi tiết đợt thi | Quản trị | /quan-tri/de-thi/:id | Sửa | 9 | Đi theo thi thử |
| Học viên và học phí | Quản trị | /quan-tri/nguoi-dung | Sửa | 2, 5 | Đi theo thanh toán và bước duyệt tài khoản |

### Chỉ có ở bản hiện tại (6 màn hình)

Bản 2 không nhắc tới các màn này. Giữ nguyên, không sửa tới khi PO chốt giữ hay bỏ.

| Màn hình | Khu | Hiện tại | Câu |
|---|---|---|---|
| Hướng dẫn | Khách | /huong-dan | 1 |
| Tài liệu | Khách | /tai-lieu | 1 |
| Danh sách bài tập nộp | Tổ chấm | /quan-tri/bai-nop | 3 |
| Chấm bài tập | Tổ chấm | /quan-tri/bai-nop/:id | 3 |
| Gói học | Quản trị | /quan-tri/goi-hoc | 1, 2 |
| Tài liệu | Quản trị | /quan-tri/tai-lieu | 1 |

Giao diện điện thoại (mục 4.14) không phải màn riêng: làm cùng từng màn ở trên.

## Câu hỏi cần PO chốt

Cần chốt 3 câu đầu trước khi lên kế hoạch, vì mỗi câu đổi phạm vi hàng loạt màn hình. Các câu sau có phương án mặc định; để trống nghĩa là đồng ý mặc định.

| # | Câu hỏi | Phương án mặc định | Quyết định của PO |
|---|---|---|---|
| 1 | BuMath chuyển hẳn thành sản phẩm bản 2 (chỉ ôn thi vào 10), hay giữ phần lớp 7, 8 và thêm bản 2 vào? | Chưa có. Đây là câu quyết định bảng "Chức năng đang có" ở trên | **Chuyển hẳn sang bản 2 (chỉ ôn thi vào 10)**; bỏ lớp 7–8, gói lớp cũ, tài liệu lớp 7–8 |
| 2 | Học sinh đang có gói cũ được chuyển sang học phí 2 đợt thế nào? | Đề xuất: gói cũ giá trị 4.000.000đ tính là đã đủ 2 đợt; gói thấp hơn tính là đợt 1 | **Không migrate gói cũ** (chưa lên production); làm sạch theo bản 2 + **thêm bước cuối clear toàn bộ data test/cũ** trước go-live |
| 3 | Giữ bài tập về nhà và đề trắc nghiệm không? | Đề xuất: giữ đề trắc nghiệm làm bài luyện tập, không tính tỉ lệ đỗ | **Bỏ cả hai**, chuyển sang Thi thử tự luận bản 2; **không cố định 3 đợt và không cố định 150 phút** (admin/giảng viên chủ động tạo đợt & cấu hình) |
| 4 | Thảo luận cũ trong các bài chuyển sang hỏi đáp thế nào? | Đề xuất: giữ nguyên làm hỏi đáp; tin giảng viên đã trả lời tính là "Đã trả lời" | **Nâng cấp trực tiếp `lesson_chat_messages`** (thêm đính kèm 3 tệp 5MB, mốc video, `Chờ trả lời` / `Đã trả lời`, hộp thư tổ chấm, Câu hỏi của tôi, chống spam 5 câu/10p). Giảng viên trả lời bất cứ lúc nào rảnh; data test cũ clear ở bước cuối |
| 5 | Bỏ bước admin duyệt tài khoản? | Bản 2: quyền dựa vào trạng thái học phí, không duyệt | **Bỏ bước admin duyệt** — đăng ký xong vào ngay ở mức miễn phí; quyền học & thi theo trạng thái học phí |
| 6 | Học phí từng đợt, có cho đóng đủ một lần không | 2.000.000đ mỗi đợt, có cho đóng đủ | **Mặc định 2.000.000đ/đợt (tổng 4.000.000đ), cho đóng đủ 1 lần**; lưu giá đợt và hạn 20 ngày trong cấu hình admin |
| 7 | Quá hạn 20 ngày chưa đóng đợt 2 | Giữ nửa đã mở, khoá nửa sau và thi thử | **Theo bản 2:** giữ nửa đầu, tạm khoá nửa sau (403) và thi thử, hiện băng đỏ nhắc đóng + **cho admin gia hạn tay** cho từng học sinh |
| 8 | Mới đóng đợt 1 có được thi thử không | Có, nếu còn trong hạn 20 ngày | **Đồng ý đơn giản theo bản 2:** Có, được thi thử nếu còn trong hạn 20 ngày |
| 9 | Hình thức thi thử và khung giờ | Tự luận 150 phút, 5 câu; mở 08:00 thứ Bảy đến 22:00 Chủ nhật; mỗi người 1 lượt | **Giữ luồng tự luận bản 2** (chụp bài từng câu, QR điện thoại 1 lần, đồng hồ máy chủ, 1 lượt, +10 phút tải ảnh tự thu, chấm tay 0–10 bước 0,25), nhưng **admin tự tạo đợt thi & nhập khung giờ, số phút, số câu, hệ số `k`, ngày trả điểm** |
| 10 | Tách đề thi thử theo 2 nội dung ôn thi | Có tách | **Có tách** (*Chuyên Toán* / *Toán điều kiện*) qua trường chọn nội dung trên mỗi đợt thi; Sảnh thi có 2 tab |
| 11 | Mốc 7 điểm dùng chung hay theo trường | Dùng chung 7,0, cho đặt riêng từng trường | **Mặc định dùng chung 7,0**, thêm ô tuỳ chọn đặt mốc riêng trên từng trường; phiếu báo điểm lưu mốc `m` tại lúc chấm |
| 12 | Kho đề: ai được xem | Ai cũng xem đề; lời giải và tải PDF chỉ cho học viên | **Theo bản 2:** ai cũng xem đề; **tải PDF & xem lời giải chỉ mở cho học viên đã đóng học phí** (đợt 1 trong hạn hoặc đủ 2 đợt), bảo vệ bằng RLS/Storage |
| 13 | Cách thu học phí | Chuyển khoản QR tự đối soát, admin duyệt tay dự phòng. Cần thông tin ngân hàng | **SePay webhook + VietQR** (VietQR điền sẵn 1 chạm + webhook SePay vào Supabase Edge Function mở khoá tự động + nút admin duyệt tay dự phòng). **Nhắc PO chốt flow & design chi tiết trước khi làm phase Thanh toán** |
| 14 | Video ngắn AI do ai dựng, có sẵn bao nhiêu bài | Chưa có trong bản 2 | **Ngắn hạn:** hỗ trợ 2 loại, admin/giảng viên tự đăng link; khoá chưa có video ngắn tự ẩn tab. **Dài hạn:** chừa sẵn `source_lesson_id` + `status (draft/published)` để nối luồng AI tự sinh từ video dài đẩy vào `draft` duyệt xuất bản |
| 15 | Danh sách trường chính thức | Bản 2 có 22 trường mẫu; PO cung cấp danh sách thật | **Dev/test:** seed tỉnh/thành hiện hành + 22 trường mẫu; có trang Quản trị Trường đầy đủ để nạp danh sách thật sau khi clear data; giữ công tắc Toán thường theo tỉnh/thành |
| 16 | Mèo Abu: tệp gốc và quyền sử dụng | Dùng bản vẽ thay thế tới khi có tệp gốc | **Dùng phong cách bản 2:** tự vẽ hoàn chỉnh 5 biểu cảm bằng **SVG** rồi xuất **WebP** tối ưu (gắn qua `ABU_ART`, sạch bản quyền) |
| 17 | Cam kết trả lời hỏi đáp | Câu gửi trước 12:00 thứ Sáu được trả lời trước 22:00 Chủ nhật | **Không ràng buộc mốc cuối tuần** — dùng nhãn `Chờ trả lời` / `Đã trả lời` và ghi chú nhẹ *"Giảng viên sẽ giải đáp sớm nhất có thể."* |

### Quyết định bổ sung đã chốt (2026-12-16)

- **Phạm vi 1 tài khoản (câu 3 mục 9 `docs/specs/v2/INDEX.md`):** 1 tài khoản đã đóng học phí mở cả 2 nội dung (*Chuyên Toán* & *Toán điều kiện*), mọi trường/tỉnh và đổi trường mục tiêu tự do.
- **Tên thương hiệu tạm chốt:** Đổi sang **"Toán Abu"** (lưu tập trung ở một config/hằng số dùng chung để sau này thay đổi dễ dàng).
- **Form tư vấn & nút hỗ trợ nổi:** Bỏ hẳn form tư vấn Google Sheets trên Landing; thay bằng **nút nổi "Hỗ trợ"** góc dưới phải (click mở popup **Chat Zalo** + **Facebook trang chủ** theo theme bản 2, cấu hình SĐT/link tập trung, tự ẩn khi vào phòng thi).
- **Trang `/huong-dan`:** Giữ lại nhưng **làm ở phase cuối cùng**, thiết kế lại sau khi toàn bộ UI/UX các màn hình bản 2 đã hoàn thiện.
- **Bước cuối trước go-live:** Clear sạch toàn bộ dữ liệu test/cũ + hoàn thiện 5 biểu cảm mèo Abu (SVG → WebP).
- **Cổng nhắc trước phase Thanh toán:** Trước khi lập kế hoạch chi tiết cho phase Thanh toán (Phase 31), phải nhắc PO rà lại và chốt flow + design chi tiết cho luồng SePay webhook + VietQR + duyệt tay dự phòng.

Nguồn: `docs/specs/v2/INDEX.md` (`docs/specs/archive/system_version2-full.md` bản 2.0, cập nhật 16/12/2026), `docs/specs/current-vs-v2-gap-analysis.md` và mã nguồn BuMath trên nhánh main.
