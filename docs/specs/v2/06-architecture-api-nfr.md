# Spec v2 — Phần 06: Bảo vệ video, Danh mục FR, Kiến trúc, API & Phụ lục

> Nguồn rút gọn từ `docs/specs/v2/INDEX.md` — đọc file này thay cho bản gốc đầy đủ.

## 5.6. Thiết bị và bảo vệ video

- **\[Đề xuất bổ sung\]** Mỗi tài khoản đăng nhập tối đa hai thiết bị. Thiết bị thứ ba đăng nhập thì thiết bị lâu không dùng nhất bị đăng xuất, có thông báo lý do.
- **\[Đề xuất bổ sung\]** Một thời điểm chỉ một thiết bị phát video. Máy thứ hai bấm phát thì máy thứ nhất dừng.
- **\[Đề xuất bổ sung\]** Không dùng kiểu "chỉ một phiên đăng nhập": học sinh thi trên máy tính, cầm điện thoại lên chụp bài là máy tính bị đăng xuất giữa giờ thi.
- **\[Đề xuất bổ sung\]** Video phát dạng HLS có mã hoá, đường dẫn có chữ ký hết hạn sau 15 đến 30 phút, khoá theo tên miền, không có nút tải.
- **\[Đề xuất bổ sung\]** Mờ nước mã học sinh và vài số cuối điện thoại đổi vị trí vài giây một lần. Không chặn được quay màn hình, nhưng truy ra được ai làm lộ.
- **\[Đề xuất bổ sung\]** Ghi nhật ký thiết bị và địa chỉ đăng nhập bất thường cho quản trị.

# 6. Danh mục chức năng

## 6.1. Bảng chức năng

| **Mã** | **Chức năng** | **Nguồn** | **Ưu tiên** | **Ghi chú** |
| --- | --- | --- | --- | --- |
| FR-01 | Trang chủ 4 ô, chọn trường có tìm không dấu | Yêu cầu gốc | Bắt buộc | Toán thường chọn theo tỉnh, thành. Mục 4.2 và 4.3 |
| FR-02 | Trình phát video dài và video ngắn AI | Yêu cầu gốc + Đề xuất bổ sung | Bắt buộc | Nhớ vị trí xem, 85% là đã học. Mục 4.4 |
| FR-03 | Hỏi đáp dưới video dài, đính kèm ảnh và tệp | Yêu cầu gốc | Bắt buộc | Gắn mốc thời gian, trang Câu hỏi của tôi. Mục 4.5 |
| FR-04 | Thi thử ba đợt: đồng hồ, đánh dấu, nộp bài | Yêu cầu gốc | Bắt buộc | Tự luận, nộp bằng ảnh chụp. Mục 4.6 đến 4.8 |
| FR-05 | Chấm, tính tỉ lệ đỗ, thông báo theo màu kèm sticker | Yêu cầu gốc | Bắt buộc | Công thức ở mục 5.1. Thông báo ở mục 4.9 |
| FR-06 | Kho đề thi đặc sắc | Yêu cầu gốc | Bắt buộc | Mục 4.11 |
| FR-07 | Học phí hai đợt, khoá và mở theo 20 ngày | Yêu cầu gốc | Bắt buộc | Bảng trạng thái ở mục 5.4 |
| FR-08 | Tài khoản và giới hạn thiết bị | Đề xuất bổ sung | Bắt buộc | Hai thiết bị, một luồng video. Mục 5.6 |
| FR-09 | Cổng tổ chấm: chấm thi, hộp thư hỏi đáp | Đề xuất bổ sung | Bắt buộc | Mục 4.13 |
| FR-10 | Mục tiêu và kết quả | Yêu cầu gốc | Bắt buộc | Ý "cài đặt mục tiêu cho học sinh". Mục 4.10 |
| FR-11 | Thông báo trong trang, email, Zalo | Đề xuất bổ sung | Nên có | Thông báo trong trang là bắt buộc. Email và Zalo làm sau được |
| FR-12 | Học thử miễn phí, trang giới thiệu | Đề xuất bổ sung | Nên có | Chưa có hình |
| FR-13 | Chụp bài bằng điện thoại qua mã QR | Đề xuất bổ sung | Bắt buộc nếu thi tự luận | Mục 4.8 |
| FR-14 | Phúc khảo | Đề xuất bổ sung | Nên có | Mục 5.5 |
| FR-15 | Phòng thi làm quen trước ngày thi | Đề xuất bổ sung | Nên có | Dùng lại giao diện phòng thi |
| FR-16 | Báo cáo cho phụ huynh qua Zalo | Đề xuất bổ sung | Có thì tốt | Giai đoạn 2 |
| FR-17 | Xếp hạng ẩn danh và phổ điểm mỗi đợt | Đề xuất bổ sung | Có thì tốt | Giai đoạn 2 |
| FR-18 | Tài liệu PDF kèm bài giảng, ghi chú theo mốc thời gian | Đề xuất bổ sung | Có thì tốt | Giai đoạn 2 |

## 6.2. Tính năng đề xuất thêm, xếp theo mức cần thiết

**Phải có thì hệ thống mới vận hành được**

- Cổng tổ chấm. Không có nơi nhập điểm và trả lời câu hỏi thì yêu cầu gốc số 2 và số 5 không chạy.
- Chụp bài bằng điện thoại qua mã QR. Học sinh thi trên máy tính nhưng bài làm nằm trên giấy.
- Giới hạn thiết bị và bảo vệ video. Gói 4 triệu rất dễ bị mua chung và quay lại.
- Tự đối soát chuyển khoản. Duyệt tay hàng trăm giao dịch sẽ chậm và sót, học sinh đóng tiền xong vẫn bị khoá.
- Trang quản trị nội dung: bài giảng, đề, đợt thi, học phí.

**Nên có ngay trong đợt đầu**

- Học thử miễn phí và trang giới thiệu. Phụ huynh cần xem trước khi đóng 4 triệu.
- Phòng thi làm quen. Học sinh tập tải ảnh trước ngày thi, giảm sự cố đúng ngày.
- Phúc khảo. Chấm tay thì sẽ có lúc nhầm, cần một đường chính thức để sửa.
- Nhắc hạn học phí và nhắc lịch thi qua Zalo.

**Có thì tốt, làm sau**

- Báo cáo hằng tuần cho phụ huynh: con học mấy bài, điểm thi thử, tỉ lệ đỗ.
- Xếp hạng ẩn danh và phổ điểm sau mỗi đợt, cho đúng không khí thực chiến.
- Tài liệu PDF kèm bài giảng, ghi chú theo mốc thời gian.
- Gợi ý bài cần ôn lại dựa trên những câu mất điểm trong file chấm.

## 6.3. Tiêu chí nghiệm thu chính

- Nhập 5,5 điểm cho đợt 1: học sinh thấy đúng "62,8%", nền cam, nhãn "Đang tiến bộ". Nhập 5,6 điểm cho đợt 3: đúng "80,0%", nền xanh.
- Tài khoản đợt 1 thấy đúng nửa đầu mỗi loại video mở. Gọi thẳng video nửa sau nhận mã 403.
- Xác nhận đóng đợt 2: mọi ổ khoá biến mất trong 10 giây, không cần tải lại trang.
- Đang thi trên máy tính, quét QR bằng điện thoại và chụp 2 ảnh: ảnh hiện trên máy tính trong 5 giây, máy tính không bị đăng xuất.
- Tắt trình duyệt giữa giờ thi rồi mở lại: đồng hồ lệch không quá 1 giây so với máy chủ, tệp đã tải còn đủ.
- Hết giờ: hộp "Hết giờ làm bài" hiện trong 1 giây. Sau đúng 10 phút bài tự thu.
- Gõ "ams" ra THPT chuyên Hà Nội -- Amsterdam trong dưới 300 mili giây.
- Câu hỏi mới dưới video dài hiện ngay trong hộp thư của trợ giảng, kèm tên bài và mốc thời gian.
- Mọi cặp chữ và nền đạt tương phản từ 4,5:1. Đi hết các màn hình bằng bàn phím, lúc nào cũng thấy viền tiêu điểm.

# 8. Ghi chú kỹ thuật cho người lập trình

## 8.1. Kiến trúc gợi ý

Đây là gợi ý. Người lập trình có thể đổi sang công nghệ tương đương.

| **Thành phần** | **Gợi ý** | **Lý do** |
| --- | --- | --- |
| Giao diện web | Next.js, TypeScript, KaTeX | Trang danh mục trường và kho đề cần tìm thấy trên Google. Công thức toán hiển thị chuẩn |
| Máy chủ và API | NestJS hoặc tương đương | Phân quyền rõ, dễ nhận tín hiệu ngân hàng và chạy việc hẹn giờ nhắc 20 ngày |
| Dữ liệu | PostgreSQL và Redis | Giao dịch học phí cần toàn vẹn. Redis giữ đồng hồ thi và khoá một luồng video |
| Video | Dịch vụ phát video riêng có HLS, đường dẫn kí, khoá tên miền | Bắt buộc tách khỏi máy chủ web |
| Lưu tệp | Kho đối tượng kiểu S3 | PDF đề, ảnh hỏi đáp, ảnh bài làm, file chấm |
| Học phí và thông báo | Chuyển khoản qua mã QR có đối soát tự động; email; Zalo; kênh đẩy thời gian thực | Mở khoá trong một phút. Thông báo điểm hiện tức thì |

## 8.2. Những điểm cần có trong mô hình dữ liệu

| **Phần dữ liệu** | **Cần có** | **Phục vụ** |
| --- | --- | --- |
| Người dùng | Họ tên, số điện thoại, email, vai trò; trạng thái học phí (chưa đóng, đợt 1, đủ); ngày kích hoạt đợt 1, hạn đợt 2; trường mục tiêu và nội dung đang ôn | Phân quyền, đếm 20 ngày, mục tiêu của học sinh |
| Thiết bị | Người dùng, mã thiết bị, lần dùng gần nhất; khoá "một luồng video" giữ trong bộ nhớ đệm | Hai thiết bị, một luồng video |
| Trường và tỉnh, thành | Tên, tên không dấu, tên viết tắt, tỉnh thành, loại (trường chuyên hoặc tỉnh thành), điểm mốc riêng nếu có | Tìm "ams". Toán thường chọn theo tỉnh. Mốc theo trường |
| Khoá học và bài giảng | Một bài giảng thuộc được nhiều khoá qua bảng nối; bảng nối giữ thứ tự và đợt mở khoá. Bài giảng có loại (video dài, video ngắn AI), thời lượng, cờ học thử | Một video dùng cho nhiều trường, không phải nhân bản |
| Tiến độ học | Số giây đã xem, đã học hay chưa, lần xem gần nhất | Nhớ vị trí. 85% là đã học |
| Hỏi đáp | Bài giảng, người hỏi, nội dung, tệp đính kèm, mốc thời gian video, trạng thái, người trả lời | Hộp thư hỏi đáp cuối tuần |
| Đợt thi thử | Nội dung ôn, đợt, hệ số, điểm mốc, giờ mở, giờ đóng, thời lượng, số phút tải bài, ngày hẹn trả điểm, tệp đề | Ba đợt, hệ số 0,8; 0,9; 1,0 |
| Bài nộp | Giờ bắt đầu, giờ nộp, câu đánh dấu, tệp theo từng câu, tự thu hay không; điểm kiểu số thập phân 2 chữ số, tỉ lệ đỗ, file chấm, lời phê, người chấm, đã xem thông báo chưa | Tính bằng số nguyên. Nộp theo câu. Thông báo kết quả |
| Mã tải ảnh | Mã dùng một lần, bài nộp, số câu, hạn dùng | Quét QR chụp bài |
| Phúc khảo | Bài nộp, lý do, trạng thái, người xử lý | Phúc khảo |
| Cấu hình tỉ lệ đỗ | Ngưỡng, màu, nhãn, mẫu câu theo nội dung ôn | Sửa được mà không lập trình lại |
| Học phí | Đợt, số tiền, cách trả, mã giao dịch, trạng thái, ngày trả, hạn đợt 2 | Đối soát. Quy tắc 20 ngày |
| Kho đề | Tiêu đề, trường, tỉnh thành, năm, loại đề, tệp đề, tệp lời giải, ngày thêm | Nhãn Mới trong 7 ngày |

## 8.3. API chính

Tên đường dẫn chỉ là gợi ý.

- GET /api/v1/schools?track=\...&q=\... tìm trường không dấu, trả kèm mã khoá học.
- POST /api/v1/lessons/{id}/playback-token kiểm tra đợt học phí và khoá một luồng video rồi mới cấp đường dẫn phát có hạn.
- POST /api/v1/lessons/{id}/questions gửi câu hỏi kèm tệp. POST /api/v1/admin/questions/{id}/reply để trợ giảng trả lời.
- POST /api/v1/exams/{id}/start và POST /api/v1/exams/{id}/submit mở đồng hồ phía máy chủ, lưu nháp, nhận bài nộp, có tính 10 phút tải bài.
- POST /api/v1/exams/{id}/upload-token và POST /api/v1/uploads/{token} tạo mã QR dùng một lần cho từng câu và nhận ảnh từ điện thoại, không cần đăng nhập.
- POST /api/v1/admin/submissions/{id}/grade nhận điểm, file chấm, lời phê; tính tỉ lệ đỗ; đẩy thông báo cho học sinh.
- POST /api/v1/submissions/{id}/regrade gửi yêu cầu phúc khảo.
- GET và PUT /api/v1/me/goal đọc và đặt trường mục tiêu, trả kèm điểm cần đạt.
- POST /api/v1/webhooks/payment nhận tín hiệu ngân hàng, tự kích hoạt đợt 1 hoặc đợt 2. Một việc hẹn giờ hằng ngày lo nhắc hạn.
- Kênh đẩy thời gian thực cho ba sự kiện: có điểm, đã nhận học phí, ảnh từ điện thoại đã tới.

## 8.4. Yêu cầu phi chức năng

- Trang hiện nội dung chính trong 2,5 giây. Tìm trường và lọc đề phản hồi trong 300 mili giây.
- Phòng thi chịu được 500 đến 1.000 học sinh vào đề và nộp bài cùng lúc, không mất bài.
- Toàn bộ qua HTTPS. Mật khẩu băm. Kiểm tra loại và dung lượng tệp ở máy chủ, đổi tên ngẫu nhiên mọi tệp tải lên.
- Sao lưu dữ liệu hằng ngày, giữ 30 bản gần nhất ở nơi khác máy chủ chính.
- Không cho máy tìm kiếm lập chỉ mục phòng thi, trang tài khoản và bài giảng trả phí.

## 8.5. Dữ liệu cá nhân của học sinh

- **\[Đề xuất bổ sung\]** Phần lớn học sinh dưới 16 tuổi. Chỉ thu những gì cần: họ tên, số điện thoại, trường mục tiêu.
- **\[Đề xuất bổ sung\]** Khi đăng ký có bước phụ huynh đồng ý điều khoản.
- **\[Đề xuất bổ sung\]** Mờ nước chỉ hiện mã học sinh và vài số cuối điện thoại. Ảnh bài làm chỉ tổ chấm xem được.
- **\[Đề xuất bổ sung\]** Đề nghị nhờ người có chuyên môn pháp lý rà lại theo quy định hiện hành về bảo vệ dữ liệu cá nhân trước khi mở bán.

# Phụ lục. Khác gì so với bản 1.0

Phần này dành cho chủ dự án và những ai đã đọc bản 1.0 cùng mã tài liệu. Người mới nhận tài liệu có thể bỏ qua.

## A.1. Những điểm giữ nguyên từ bản 1.0

- Bao đủ năm nhóm yêu cầu gốc và đã tách yêu cầu gốc với đề xuất kỹ thuật.
- Có mã chức năng, độ ưu tiên, tiêu chí nghiệm thu, mô hình dữ liệu, API và yêu cầu phi chức năng. Đủ để bên lập trình báo giá.
- Đã thấy trước ba lỗi logic: khoảng trống màu 50--65%, tỉ lệ vượt 100%, và mất bài nếu khoá cứng lúc hết giờ.
- Đã đề xuất hộp thư hỏi đáp tập trung cho trợ giảng và bộ bảo vệ video.

## A.2. Mười sáu điểm đã sửa hoặc đang chờ chốt

| **\#** | **Trong bản 1.0** | **Hậu quả nếu để nguyên** | **Bản này xử lý thế nào** | **Trạng thái** |
| --- | --- | --- | --- | --- |
| 1 | Tiêu chí làm tròn nước đôi: "62,9% hoặc 62,8%". | Không kiểm thử được. Hai lập trình viên ra hai kết quả, lệch với ví dụ của chủ dự án. | Cắt bỏ sau một chữ số thập phân. 5,5 điểm, hệ số 0,8 ra 62,8%. Mục 5.1. | **Đã xử lý** |
| 2 | Công thức tính bằng số thực. | 5,6 điểm nhân hệ số 1,0 đáng ra 80,0% nhưng máy tính ra 79,9%: sai màu, vàng thay vì xanh. | Quy tắc tính bằng số nguyên, kèm 12 ca kiểm thử ở biên. Mục 5.1. | **Đã xử lý** |
| 3 | "Một phiên đăng nhập" mâu thuẫn với việc học sinh dùng máy tính để thi và điện thoại để chụp bài. | Đăng nhập điện thoại để chụp bài thì máy tính bị đá khỏi phòng thi giữa giờ. | Một luồng video cùng lúc, tối đa hai thiết bị. Thêm quét QR chụp bài, không cần đăng nhập lại. Mục 5.6. | **Đã xử lý** |
| 4 | Màu \#EA580C vừa là màu nút bấm vừa là màu ngưỡng 50--65%. "Vàng" \#D97706 thực chất là cam nâu. | Lẫn nghĩa. Đỏ, cam, cam nâu đứng cạnh nhau rất khó phân biệt, nhất là với người mù màu. | Bảng màu mới. Mỗi ngưỡng có nhãn chữ, biểu cảm mèo và vị trí trên thanh đo. Mục 5.2 và mục 7.1. | **Đã xử lý** |
| 5 | Cam kết đạt chuẩn tương phản AA nhưng chữ trắng trên \#EA580C chỉ đạt 3,56:1, trên \#D97706 đạt 3,19:1, trên \#16A34A đạt 3,30:1. Chuẩn cần 4,5:1. | Chữ trên nút và trên thông báo khó đọc, không qua được kiểm tra tiếp cận. | Nền cam và vàng dùng chữ mực nâu. Đỏ và xanh đổi sắc độ để chữ trắng đạt 4,8:1 và 5,0:1. Mục 7.1. | **Đã xử lý** |
| 6 | Trang chủ còn để trống ô 3 và ô 4, ghi "chốt ở Phần 7". | Nhà thiết kế không vẽ được trang quan trọng nhất. | Hai ô cam cho hai nội dung, hai ô trắng là lối tắt thi thử và kho đề. Mục 4.2. | **Đã chốt (2026-12-16)** |
| 7 | Chưa có số tiền từng đợt và phương án đóng đủ một lần. | Không làm được trang thanh toán và đối soát. | Mặc định 2.000.000đ mỗi đợt (cho phép đóng đủ 1 lần), cấu hình trong admin; thu qua VietQR + SePay webhook. Mục 4.12 & 5.4. | **Đã chốt (2026-12-16)** |
| 8 | Quá hạn 20 ngày và quyền thi thử của tài khoản mới đóng đợt 1 còn bỏ ngỏ ngay trong bảng phân quyền. | Không viết được quy tắc khoá. Dễ tranh cãi với phụ huynh. | Trong hạn được thi. Quá hạn giữ nửa đã mở, tạm khoá thi thử và nửa còn lại (+ admin gia hạn tay). Mục 5.4. | **Đã chốt (2026-12-16)** |
| 9 | Ý "cài đặt mục tiêu cho học sinh" ở yêu cầu số 5 chưa thành tính năng. | Bỏ sót một yêu cầu gốc. | Màn "Mục tiêu và kết quả": trường mục tiêu, biểu đồ động qua các đợt, điểm cần đạt ở đợt tới. Mục 4.10. | **Đã xử lý** |
| 10 | Mô hình dữ liệu gắn mỗi bài giảng vào khoá của một trường. | Một video dùng cho 20 trường phải nhân bản 20 lần, sửa một bài phải sửa 20 nơi. | Một bài giảng thuộc được nhiều khoá qua bảng nối. Mục 8.2. | **Đã xử lý** |
| 11 | Chưa nói một tài khoản 4 triệu dùng cho một trường, một nội dung hay toàn bộ. | Không thiết kế được quyền truy cập. Rủi ro khiếu nại. | Một tài khoản đã đóng học phí mở cả hai nội dung, mọi trường/tỉnh, đổi trường mục tiêu tự do. | **Đã chốt (2026-12-16)** |
| 12 | Thi thử chưa chốt hình thức nên phòng thi mô tả nước đôi "tải ảnh hoặc chọn đáp án". Thiếu số lượt, khung giờ, hạn trả điểm, phúc khảo. | Phòng thi không vẽ được dứt khoát. Ngày thi dễ phát sinh tình huống chưa có quy tắc. | Tự luận + nộp ảnh/QR, một lượt, +10p, trả điểm trong 7 ngày; số đợt, khung giờ & số phút do admin/GV cấu hình động. Mục 5.5. | **Đã chốt (2026-12-16)** |
| 13 | Nội dung Toán thường dùng chung khái niệm "danh sách trường". | Trường không chuyên có hàng nghìn, không liệt kê nổi. Đề vào lớp 10 không chuyên lại do Sở ra chung cho cả tỉnh. | Nội dung thứ hai có hai cách chọn: trường chuyên (Toán điều kiện) hoặc tỉnh, thành (Toán thường). Mục 4.3. | **Đã chốt (2026-12-16)** |
| 14 | Câu "đỗ chuyên" dùng cho mọi học sinh. Tỉ lệ 100% dễ bị hiểu là cam kết. | Sai nghĩa với học sinh Toán thường. Rủi ro khiếu nại kiểu "báo 100% mà vẫn trượt". | Mẫu câu theo nội dung ôn. Dòng chú thích "chỉ số ước tính" cố định dưới mỗi thông báo. | **Đã xử lý** |
| 15 | Hệ số làm tỉ lệ tự tăng: giữ nguyên 6 điểm, tỉ lệ đi từ 68,5% lên 77,1% rồi 85,7%. Mốc 7 điểm dùng chung cho mọi trường. | Học sinh tưởng mình tiến bộ dù điểm không đổi. Mốc 7 quá dễ với trường tốp đầu, quá khó với trường khác. | Giữ nguyên công thức gốc. Hiện rõ phép tính và hệ số trên thông báo. Mặc định mốc 7,0, đặt lại được theo từng trường. | **Đã chốt (2026-12-16)** |
| 16 | Yêu cầu gốc là "mèo Abu giống bản gốc", bản 1.0 lại ghi "thiết kế mascot độc quyền". | Nếu Abu thuộc bên khác, dùng để kinh doanh là rủi ro pháp lý. Nếu là của chủ dự án, người làm cần tệp gốc. | Giữ phong cách bản 2; tự vẽ hoàn chỉnh 5 biểu cảm bằng SVG và xuất sang WebP tối ưu trong Phase 32. Mục 7.6. | **Đã chốt (2026-12-16)** |

## A.3. Những bổ sung nhỏ

- Trạng thái rỗng, lỗi tải tệp có hướng dẫn sửa, hộp xác nhận trước khi nộp, màn "Đã nộp, chờ chấm".
- Gắn mốc thời gian của video vào câu hỏi. Trang "Câu hỏi của tôi" gom mọi câu đã hỏi.
- Lời phê của tổ chấm hiện ngay trên thông báo. Nút yêu cầu phúc khảo.
- Tổ chấm thấy trước tỉ lệ đỗ ngay khi gõ điểm. Điểm sai bước 0,25 bị chặn.
- Nhắc "còn 5 phút", tự lưu nháp, phóng to và thu nhỏ chữ đề.
- Tìm trường không dấu và viết tắt. Không có trường thì học khoá chung hoặc đề xuất thêm trường.
