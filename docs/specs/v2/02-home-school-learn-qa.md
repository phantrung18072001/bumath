# Spec v2 — Phần 02: Trang chủ, Chọn trường, Học bài & Hỏi đáp

> Nguồn rút gọn từ `docs/specs/v2/INDEX.md` — đọc file này thay cho bản gốc đầy đủ.

## 4.2. Trang chủ: 4 ô chữ nhật

![1797386933977](../image/system_version2/1797386933977.png)

*Hình 2. Trang chủ với 4 ô chữ nhật*

- **Dải chào:** mèo Abu vẫy tay, tên học sinh, trường mục tiêu, nút học tiếp đúng bài đang xem dở, nhãn học phí (còn bao nhiêu ngày, quá hạn, hoặc đã đủ).
- **Ô 1 và ô 2** **\[Yêu cầu gốc\]** là hai nội dung ôn thi: "Ôn thi Chuyên Toán từ A--Z" và "Ôn thi Toán điều kiện, Toán thường". Nền cam kẻ ô li, chữ lớn nhất trang.
- **Ô 3 và ô 4** **\[Đề xuất bổ sung\]** là lối tắt: "Thi thử định kỳ, mô phỏng thực chiến" và "Các đề thi đặc sắc trên cả nước". Nền trắng, mang trạng thái sống: đợt nào đang mở, có bao nhiêu đề mới.
- **Vì sao xếp như vậy:** giữ đúng con số 4 ô chủ dự án hình dung, trong khi hai nội dung ôn thi vẫn là hai ô nổi nhất. Trên điện thoại cột trái biến mất, hai ô lối tắt trở thành đường vào chính của thi thử và kho đề.
- **Hành vi:** bấm ô 1 hoặc ô 2 sang trang chọn trường của nội dung đó. Cả ô là một vùng bấm. Di chuột ô nhấc lên 2px, bấm thì lún xuống.
- **\[Đã chốt\]** Giữ bố cục 4 ô mặc định: 2 ô nội dung (Chuyên Toán, Toán điều kiện/Toán thường) và 2 ô lối tắt (Thi thử, Kho đề đặc sắc). Ngoài ra, giao diện toàn trang bổ sung nút nổi "Hỗ trợ" góc dưới phải (popup Chat Zalo + Facebook trang chủ, ẩn khi vào phòng thi) thay cho form tư vấn Google Sheets.

## 4.3. Chọn trường

![1797386953199](../image/system_version2/1797386953199.png)

*Hình 3. Chọn trường cho nội dung Chuyên Toán*

- **Ô nhập tên trường** **\[Yêu cầu gốc\]** ở trên cùng. Gõ không dấu hoặc viết tắt đều ra: "ams", "khtn", "le hong phong". Lọc ngay khi gõ, không cần bấm nút tìm. Mục tiêu dưới 300 mili giây.
- **Lọc theo miền:** Cả nước, Miền Bắc, Miền Trung, Miền Nam.
- **Mỗi trường là một thẻ** **\[Yêu cầu gốc\]**: tên, tỉnh thành, số video. Bấm thẻ là vào khoá của trường đó và đặt trường đó làm trường mục tiêu.
- **Không tìm thấy:** mèo Abu đeo kính kèm hai lối ra, "Học khoá chung toàn quốc" và "Đề xuất thêm trường này".
- **Nội dung thứ hai có thêm công tắc** **\[Đề xuất bổ sung\]**: "Toán điều kiện vào trường chuyên" thì chọn trường; "Toán thường theo tỉnh, thành" thì chọn tỉnh, vì đề vào lớp 10 không chuyên do Sở ra chung cho cả tỉnh.
- **Dữ liệu:** hình có 22 trường mẫu. Danh sách chính thức do chủ dự án cung cấp, tên tỉnh thành ghi theo địa giới hành chính hiện hành.

![1797386962738](../image/system_version2/1797386962738.png)

*Hình 4. Nội dung Toán điều kiện, Toán thường có công tắc chọn theo trường hoặc theo tỉnh, thành*

## 4.4. Khoá học và trình phát video

![1797386984513](../image/system_version2/1797386984513.png)

*Hình 5. Khoá học: video dài, danh sách bài có vạch khoá, hỏi đáp bên dưới*

- **Bố cục hai cột:** bên trái là video và hỏi đáp, bên phải là danh sách bài rộng 360px, dính lại khi cuộn.
- **Hai thẻ chọn** **\[Yêu cầu gốc\]**: "Video dài" do giáo viên giảng và "Video ngắn AI". Mỗi thẻ có thanh tiến độ riêng.
- **Trạng thái từng bài:** đã học (dấu tích xanh), đang xem (viền mực, nền cam nhạt, phần trăm đã xem), khoá (ổ khoá cam, chữ nhạt).
- **Vạch "Nửa sau mở khi đóng đợt 2"** **\[Yêu cầu gốc\]** đặt đúng chỗ bắt đầu nửa bị khoá, kèm lối tới trang thanh toán.
- **Khung video:** mờ nước mã học sinh và số điện thoại trôi qua bốn góc **\[Đề xuất bổ sung\]**; điều khiển phát, tốc độ từ 0,75x đến 2x, chất lượng 720p, 1080p hoặc tự động.
- **Nhớ vị trí đang xem.** Xem từ 85% thời lượng tính là đã học **\[Đề xuất bổ sung\]**.
- **Khung video trong hình** được vẽ kiểu bảng xanh viết phấn để giữ chỗ. Sản phẩm thật là trình phát video.

![1797387050230](../image/system_version2/1797387050230.png)
Hình 6. Bấm bài bị khoá: nêu tên bài, hạn đóng, nút đóng đợt 2

![1797387154710](../image/system_version2/1797387154710.png)

Hình 7. Thẻ Video ngắn AI: không có hỏi đáp, chỉ sang video dài

## 4.5. Hỏi đáp dưới video dài

Xem nửa dưới của hình khoá học ở mục 4.4.

- **Ô nhập câu hỏi** và nút "Đính kèm ảnh, tệp" **\[Yêu cầu gốc\]**. Nhận JPG, PNG, WebP, PDF; tối đa 3 tệp, mỗi tệp 5 MB. Trên điện thoại nút này mở thẳng máy ảnh hoặc thư viện ảnh.
- **Ô tích "Gắn mốc 12:43 của video"** **\[Đề xuất bổ sung\]** bật sẵn, để trợ giảng biết học sinh hỏi về đoạn nào.
- **Sau khi gửi:** câu hỏi hiện ngay đầu danh sách với nhãn **"Chờ trả lời"** (giảng viên trả lời bất cứ lúc nào rảnh; ghi chú nhẹ *"Giảng viên sẽ giải đáp sớm nhất có thể."*, không ràng buộc mốc cuối tuần).
- **Khi trợ giảng trả lời:** nhãn đổi thành "Đã trả lời", câu trả lời nền xanh nhạt nằm ngay bên dưới, học sinh nhận thông báo ở chuông.
- **Hiển thị công khai** cho học viên cùng bài, như mục bình luận **\[Yêu cầu gốc\]**. Học sinh xoá được câu của mình, trợ giảng ẩn được tin rác.
- **Thông báo lỗi nói rõ cách sửa:** "Tệp lớn hơn 5 MB. Chụp lại ở độ phân giải thấp hơn hoặc chọn tệp khác."
- **Video ngắn AI không có hỏi đáp** **\[Yêu cầu gốc\]**. Thay vào đó là một thẻ chỉ sang video dài cùng chuyên đề.

## 5.7. Hỏi đáp

- **\[Yêu cầu gốc\]** Chỉ có dưới video dài. Cho tải ảnh và tệp. Hiển thị công khai theo bài như mục bình luận.
- **\[Đã chốt\]** Không ràng buộc mốc cuối tuần: giảng viên trả lời bất cứ lúc nào rảnh; nhãn trạng thái dùng "Chờ trả lời" / "Đã trả lời", ghi chú nhẹ "Giảng viên sẽ giải đáp sớm nhất có thể." Nâng cấp trực tiếp từ bảng `lesson_chat_messages`.
- **\[Đề xuất bổ sung\]** Mỗi câu hỏi tối đa 3 tệp, mỗi tệp 5 MB. Mỗi tài khoản tối đa 5 câu trong 10 phút. Loại tệp được kiểm tra ở cả trình duyệt và máy chủ.
