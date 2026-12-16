# Spec v2 — Phần 03: Thi thử tự luận, Chấm bài, Phiếu báo điểm & Mục tiêu

> Nguồn rút gọn từ `docs/specs/v2/INDEX.md` — đọc file này thay cho bản gốc đầy đủ.

## 4.6. Thi thử: sảnh ba đợt

![1797387170083](../image/system_version2/1797387170083.png)

*Hình 8. Sảnh thi thử: ba đợt, quy định phòng thi, cách tính tỉ lệ đỗ*

- **Các thẻ đợt thi (linh hoạt theo quản trị)** **\[Đã chốt\]**: không cố định cứng 3 đợt hay 150 phút — admin/giảng viên chủ động tạo đợt thi khi sắp thi và cấu hình tên đợt, nội dung (`Chuyên Toán` / `Toán điều kiện`), khung giờ mở–đóng, thời gian làm bài (phút), số câu (mặc định 5), hệ số `k` và ngày hẹn trả điểm. Sảnh thi hiển thị động các đợt đã tạo kèm 2 tab *Chuyên Toán* / *Toán điều kiện*.
- **Năm trạng thái của một thẻ:** Sắp mở (nút "Nhắc tôi khi mở"); Đang mở (nút "Bắt đầu làm bài", thẻ có viền mực và bóng cứng); Đang làm bài (thời gian còn lại, nút "Quay lại phòng thi"); Đã nộp, chờ chấm (giờ nộp, hạn trả điểm); Đã có điểm (điểm, tỉ lệ, nút "Xem thông báo kết quả").
- **Tài khoản quá hạn đợt 2:** nút đổi thành "Đóng đợt 2 để vào thi" **\[Đã chốt\]**.
- **Hai thẻ giải thích:** quy định trong phòng thi; tỉ lệ đỗ được tính thế nào, kèm bốn nhãn màu.
- **Trước khi vào phòng:** hộp thoại nhắc bốn điều: thời gian làm bài theo cấu hình đợt tính từ lúc bấm, chỉ làm một lần, hết giờ có 10 phút tải bài, hệ số của đợt.

## 4.7. Phòng thi

![1797387179651](../image/system_version2/1797387179651.png)

*Hình 9. Phòng thi: đồng hồ, bảng câu hỏi, đề trình bày như đề giấy, khung nộp bài từng câu*

- **Chế độ tập trung:** chỉ còn tên đợt thi, dòng "Đã lưu nháp lúc...", đồng hồ, nút "Tạm rời phòng", nút "Nộp bài".
- **Đồng hồ đếm ngược** **\[Yêu cầu gốc\]** cỡ 34px, chữ số đều chiều rộng. Năm phút cuối đổi nền đỏ và có thông báo "Còn 5 phút".
- **Bảng câu hỏi** **\[Yêu cầu gốc\]** ở cột trái: ô trắng là chưa có bài, ô xanh là đã tải bài, chấm vàng ở góc là đang đánh dấu. Bấm số để cuộn tới câu.
- **Đề trình bày như đề giấy:** phông Times New Roman, tiêu đề hai cột, dòng "Thời gian làm bài: 150 phút". Có nút phóng to và thu nhỏ chữ.
- **Dưới mỗi câu:** nút "Đánh dấu xem lại" **\[Yêu cầu gốc\]**; khung "Bài làm câu n" với hai cách nộp, "Tải ảnh hoặc PDF" và "Chụp bằng điện thoại" **\[Đề xuất bổ sung\]**. Mỗi câu tối đa 6 tệp, mỗi tệp 10 MB.
- **Lưu nháp:** mỗi lần tải hoặc xoá tệp là lưu lên máy chủ ngay. Rời phòng, tắt trình duyệt, mất mạng thì bài đã tải vẫn còn, đồng hồ vẫn chạy theo máy chủ.

## 4.8. Nộp bài, hết giờ, đã nộp

![1797387237147](../image/system_version2/1797387237147.png)

Hình 10. Xác nhận nộp: câu đã có bài, câu thiếu, câu còn đánh dấu

![1797387244101](../image/system_version2/1797387244101.png)

Hình 11. Hết giờ: nút “Nộp bài”, đồng hồ đếm 10 phút tải bài

![1797387252769](../image/system_version2/1797387252769.png)

Hình 12. Chụp bằng điện thoại qua mã QR dùng một lần

![1797387258680](../image/system_version2/1797387258680.png)

Hình 13. Đã nộp: giờ nộp, mã nộp bài, hạn trả điểm

- **Bấm "Nộp bài":** hộp xác nhận liệt kê số câu đã có bài, câu chưa có bài, câu còn đánh dấu. Nút chính "Nộp bài", nút phụ "Quay lại làm tiếp".
- **Hết giờ** **\[Yêu cầu gốc\]**: hộp "Hết giờ làm bài" với nút chính "Nộp bài". Hộp này không đóng được bằng cách bấm ra ngoài hay phím Esc. Đồng hồ chuyển sang đếm 10 phút "Tải bài còn". Hết 10 phút hệ thống tự thu bài.
- **Chụp bằng điện thoại** **\[Đề xuất bổ sung\]**: mã QR dùng một lần, gắn với đúng câu và đúng bài thi. Điện thoại quét, chụp, ảnh hiện trên máy tính. Không cần đăng nhập trên điện thoại.
- **Sau khi nộp:** màn xác nhận có giờ nộp, mã nộp bài và ngày hẹn trả điểm.

## 4.9. Thông báo kết quả: phiếu báo điểm

![1797387273118](../image/system_version2/1797387273118.png)
Hình 14. Dưới 50%: nền đỏ, mèo buộc khăn cố lên
![1797387278671](../image/system_version2/1797387278671.png)
Hình 15. Từ 50%: nền cam, mèo đeo kính. Đúng ví dụ 62,8% của chủ dự án
![1797387284022](../image/system_version2/1797387284022.png)
Hình 16. Từ 65%: nền vàng, mèo mắt long lanh
![1797387287753](../image/system_version2/1797387287753.png)
Hình 17. Từ 80%: nền xanh lá, mèo đội vương miện

**Khi nào hiện** **\[Yêu cầu gốc\]**: ngay khi tổ chấm bấm "Trả kết quả" nếu học sinh đang mở trang, hoặc ở lần đăng nhập kế tiếp. Luôn mở lại được từ chuông và từ trang Mục tiêu và kết quả.

**Thứ tự nội dung từ trên xuống:**

1. Dải màu theo ngưỡng, sticker mèo, câu "Bạn đang có 62,8% đỗ chuyên rồi!" **\[Yêu cầu gốc\]**, nhãn mức.
2. Điểm số viết kiểu bút đỏ khoanh tròn **\[Yêu cầu gốc\]**, kèm phép tính đầy đủ "5,5 ÷ 7 × 0,8 × 100% = 62,8%" **\[Đề xuất bổ sung\]**.
3. Thanh đo bốn vùng màu có kim chỉ vị trí.
4. Lời khuyên theo mức và lời phê của tổ chấm **\[Đề xuất bổ sung\]**.
5. File chấm của học sinh: xem ngay hoặc tải về **\[Yêu cầu gốc\]**.
6. Số điểm cần ở đợt tới để vào vùng xanh **\[Đề xuất bổ sung\]**.
7. Nút "Xem mục tiêu và kết quả" và "Yêu cầu phúc khảo".
8. Dòng chú thích: tỉ lệ là chỉ số ước tính, không phải cam kết kết quả thi thật **\[Đề xuất bổ sung\]**.

- **Dưới 50%** câu chính đổi thành "Bạn đang có 34,2% đỗ chuyên. Cố lên nhé!" **\[Đề xuất bổ sung\]**.
- **Học sinh Toán thường** thấy "đạt mục tiêu vào lớp 10" thay cho "đỗ chuyên" **\[Đề xuất bổ sung\]**.
- Màu, nhãn và biểu cảm của từng ngưỡng: xem bảng ở mục 5.2.

![1797387335785](../image/system_version2/1797387335785.png)

*Hình 18. Xem file chấm ngay trên trang. Tờ bài trong hình là minh hoạ; sản phẩm thật hiển thị đúng tệp tổ chấm tải lên*

## 4.10. Mục tiêu và kết quả

*Hình 19. Mục tiêu và kết quả sau khi có điểm đợt 1*

- **Thẻ mục tiêu** **\[Yêu cầu gốc\]**: trường mục tiêu, tỉ lệ hiện tại theo đợt chấm gần nhất, nhãn mức, mèo theo mức, số điểm cần ở đợt tới.
- **Biểu đồ cột ba đợt** trên cùng một thang 0 đến 100%, có ba vạch ngưỡng 50, 65, 80. Đợt chưa thi là cột nét đứt.
- **Bảng "Cần bao nhiêu điểm ở mỗi đợt":** ba vùng nhân ba đợt, suy thẳng từ công thức.
- **Lịch sử thi thử:** mở lại thông báo và file chấm của từng đợt.
- **Tiến độ học:** số video dài và video ngắn đã học.
- **Chưa có điểm nào:** thẻ mục tiêu hiện "Chưa có điểm thi thử" và nút "Vào thi thử".

## 4.13. Cổng tổ chấm

**\[Đề xuất bổ sung\]** nhưng bắt buộc phải có, vì yêu cầu gốc số 2 (có người trả lời vào cuối tuần) và số 5 (tổ chấm gửi điểm lên là hiện thông báo) đều cần một nơi làm việc cho người chấm.

![1797387453779](../image/system_version2/1797387453779.png)

*Hình 24. Cổng tổ chấm: nhập điểm, thấy trước tỉ lệ học sinh sẽ nhận*

- **Thẻ "Chấm thi thử":** danh sách bài nộp và trạng thái. Bên phải là khung chấm gồm ảnh bài làm từng câu, ô nhập điểm từ 0 đến 10 bước 0,25, tải file chấm, lời phê.
- **Ô "Học sinh sẽ thấy 62,8%, Đang tiến bộ"** cập nhật theo từng phím gõ, bắt lỗi gõ nhầm điểm trước khi gửi.
- **"Trả kết quả cho học sinh"** lưu điểm, tính tỉ lệ, gửi thông báo. Sửa điểm sau đó thì tỉ lệ và lịch sử cập nhật theo, có ghi nhật ký người sửa.

![1797387462554](../image/system_version2/1797387462554.png)

*Hình 25. Hộp thư hỏi đáp: mọi câu chưa trả lời gom về một nơi*

- **Thẻ "Hỏi đáp chờ trả lời"** gom mọi câu hỏi chưa trả lời của mọi video dài, kèm tên bài và mốc thời gian. Trả lời xong thì câu rời hàng chờ.
- **Cần thêm so với hình:** gõ công thức, chèn ảnh, khoá mềm khi một trợ giảng đang mở câu hỏi, lọc theo bài và theo tuần.

## 5.1. Công thức tỉ lệ đỗ

**\[Yêu cầu gốc\]** Tỉ lệ đỗ bằng điểm bài thi chia cho 7, nhân hệ số của đợt, nhân 100%. Hệ số ba đợt cuối tháng 2, 3, 4 lần lượt là 0,8; 0,9; 1,0.

**\[Đề xuất bổ sung\]** Hai quy định thêm để lập trình không sai: cắt bỏ phần lẻ sau một chữ số thập phân, và không vượt quá 100%.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>Kí hiệu:</strong> x là điểm bài thi, từ 0 đến 10, lẻ đến 0,25. k là hệ số của đợt. m là điểm mốc, mặc định 7,0.</p>
<p><strong>Công thức:</strong> lấy x ÷ m × k × 100 rồi cắt bỏ sau một chữ số thập phân. Kết quả lớn hơn 100 thì lấy 100.</p>
<p><strong>Cách tính an toàn, toàn bằng số nguyên:</strong></p>
<p>T = phần nguyên của [ (x × 100) × (k × 100) × 10 ÷ (m × 100) ]</p>
<p>P = T ÷ 10, nhưng không quá 100</p>
<p>So ngưỡng màu trên chính con số P đã cắt, để số hiển thị và màu không bao giờ lệch nhau.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

**Vì sao cắt bỏ mà không làm tròn:** khớp con số 62,8% trong ví dụ của chủ dự án; không bao giờ báo cao hơn thực tế; dễ giải thích với phụ huynh.

**Vì sao phải tính bằng số nguyên:** tính bằng số thực, 5,6 điểm nhân hệ số 1,0 ra 79,9% thay vì 80,0%, học sinh nhận sai màu.

**Bảng kiểm thử.** Lập trình viên chạy đủ 12 ca này trước khi nghiệm thu.

| **Điểm x** | **Hệ số k** | **Tỉ lệ P** | **Màu** | **Ý nghĩa của ca** |
| --- | --- | --- | --- | --- |
| 5,5 | 0,8 | **62,8%** | Cam | Ví dụ của chủ dự án |
| 5,6 | 1,0 | **80,0%** | Xanh | Ca bẫy sai số của số thực |
| 7,0 | 0,8 | **80,0%** | Xanh | Đúng mốc ở đợt 1 |
| 10,0 | 1,0 | **100,0%** | Xanh | Chặn trần. Không chặn sẽ là 142,8% |
| 0,0 | 1,0 | **0,0%** | Đỏ | Cận dưới |
| 4,25 | 0,8 | **48,5%** | Đỏ | Ngay dưới 50% |
| 4,5 | 0,8 | **51,4%** | Cam | Ngay trên 50% |
| 5,75 | 0,8 | **65,7%** | Vàng | Ngay trên 65% |
| 6,0 | 0,8 | **68,5%** | Vàng | Cùng 6 điểm, đợt 1 |
| 6,0 | 0,9 | **77,1%** | Vàng | Cùng 6 điểm, đợt 2 |
| 6,0 | 1,0 | **85,7%** | Xanh | Cùng 6 điểm, đợt 3 |
| 3,0 | 0,8 | **34,2%** | Đỏ | Vùng đỏ |

## 5.2. Ngưỡng màu, nhãn và biểu cảm

| **Ngưỡng** | **Mẫu** | **Màu nền** | **Màu chữ** | **Nhãn** | **Mèo Abu** | **Câu khuyên** |
| --- | --- | --- | --- | --- | --- | --- |
| Dưới 50% **\[Yêu cầu gốc\]** |  | Đỏ \#DC2626 | Trắng \#FFFFFF | Cần tăng tốc | Buộc khăn cố lên | Abu tin bạn làm được. Ôn lại ngay các chuyên đề nền tảng, mỗi ngày một ít. |
| Từ 50% đến dưới 65% **\[Đề xuất bổ sung\]** |  | Cam \#FF7A1A | Mực \#2A1A0E | Đang tiến bộ | Đeo kính, cầm bút | Nền tảng đã khá. Luyện thêm các dạng bài phân loại để bứt lên vùng vàng. |
| Từ 65% đến dưới 80% **\[Yêu cầu gốc\]** |  | Vàng \#FACC15 | Mực \#2A1A0E | Khả quan | Mắt long lanh, giơ hai tay | Cơ hội đang sáng. Rà kỹ lỗi trình bày để không mất điểm đáng tiếc. |
| Từ 80% đến 100% **\[Yêu cầu gốc\]** |  | Xanh lá \#15803D | Trắng \#FFFFFF | Rất cao | Đội vương miện, pháo giấy | Phong độ rất tốt. Giữ nhịp ôn này đến ngày thi chính thức. |

- Yêu cầu gốc viết "trên 65%" và "trên 80%". Bản này tính cả điểm cận: đúng 65,0% là vàng, đúng 80,0% là xanh, có lợi cho học sinh.
- Khoảng từ 50% đến dưới 65% không có màu trong yêu cầu gốc. Bản này dùng cam làm màu chuyển tiếp giữa đỏ và vàng.
- Bốn ngưỡng, bốn màu và các câu chữ lưu trong cấu hình, quản trị sửa được mà không cần lập trình lại.
- Một hệ quả của công thức: giữ nguyên 6 điểm, tỉ lệ vẫn đi từ 68,5% lên 77,1% rồi 85,7% qua ba đợt vì hệ số tăng. Do đó thông báo luôn hiện rõ phép tính và hệ số.

## 5.3. Điểm cần đạt ở mỗi đợt

Suy thẳng từ công thức, làm tròn lên bước 0,25. Bảng này hiện cho học sinh ở trang Mục tiêu và kết quả.

| **Muốn vào vùng** | **Đợt 1, hệ số 0,8** | **Đợt 2, hệ số 0,9** | **Đợt 3, hệ số 1,0** |
| --- | --- | --- | --- |
| Xanh, từ 80% | 7,0 điểm | 6,25 điểm | 5,75 điểm |
| Vàng, từ 65% | 5,75 điểm | 5,25 điểm | 4,75 điểm |
| Cam, từ 50% | 4,5 điểm | 4,0 điểm | 3,5 điểm |

## 5.5. Thi thử

- **\[Đã chốt\]** Không cố định 3 đợt hay 150 phút: admin/giảng viên chủ động tạo đợt thi khi sắp thi và cấu hình khung giờ mở–đóng, thời gian làm bài (phút), số câu tự luận (mặc định 5), hệ số `k`, nội dung (`Chuyên Toán` / `Toán điều kiện`) và ngày trả điểm (hình minh hoạ ví dụ 3 đợt cuối tháng 2, 3, 4; 28/02, 28/03, 25/04/2027 với hệ số 0,8; 0,9; 1,0).
- **\[Đã chốt\]** Mỗi học sinh làm một lần theo thời gian làm bài đã cấu hình tính từ lúc bấm bắt đầu. Vào muộn thì giờ kết thúc không vượt quá giờ đóng đợt, có cảnh báo trước khi vào.
- **\[Đề xuất bổ sung\]** Đồng hồ theo giờ máy chủ. Tải lại trang, đổi máy, mất mạng không làm đồng hồ dừng hay chạy lại.
- **\[Đề xuất bổ sung\]** Tự lưu nháp mỗi khi có thay đổi và ít nhất 30 giây một lần.
- **\[Yêu cầu gốc + Đề xuất bổ sung\]** Hết giờ có nút "Nộp bài". Thêm 10 phút chỉ để tải ảnh và nộp, hết 10 phút hệ thống tự thu.
- **\[Đề xuất bổ sung\]** Trả điểm trong 7 ngày sau ngày thi, ngày hẹn hiện rõ cho học sinh.
- **\[Đề xuất bổ sung\]** Phúc khảo trong 3 ngày kể từ khi có điểm. Tổ chấm trả lời trong 3 ngày. Sửa điểm thì tỉ lệ cập nhật và học sinh nhận thông báo mới.
- **\[Đề xuất bổ sung\]** Sau khi đóng đợt, đề chuyển sang chế độ tự luyện, không tính tỉ lệ.
- **\[Đề xuất bổ sung\]** Tỉ lệ hiện tại của học sinh là tỉ lệ của đợt được chấm gần nhất.
