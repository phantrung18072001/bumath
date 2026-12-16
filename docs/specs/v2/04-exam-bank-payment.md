# Spec v2 — Phần 04: Kho đề thi đặc sắc & Học phí hai đợt

> Nguồn rút gọn từ `docs/specs/v2/INDEX.md` — đọc file này thay cho bản gốc đầy đủ.

## 4.11. Kho đề thi đặc sắc

![1797387359078](../image/system_version2/1797387359078.png)

*Hình 20. Kho đề thi đặc sắc: bộ lọc, nhãn Mới, xem nhanh, tải, lưu*

- **Thanh lọc:** ô tìm không dấu, tỉnh thành, loại đề. Đề mới nhất ở trên.
- **Mỗi đề** **\[Yêu cầu gốc\]**: nhãn "Mới" trong 7 ngày đầu, tên đề, trường, tỉnh, ngày thêm, loại đề. Ba nút: Xem nhanh, Tải PDF, Lưu.
- **Xem nhanh** mở đề ngay trên trang, trình bày như đề giấy.
- **\[Đã chốt\]** Ai cũng xem được đề (khách và tài khoản miễn phí); còn lời giải chi tiết và tải PDF chỉ dành cho học viên đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt), bảo vệ bằng RLS/Storage. Cách này vừa kéo người mới vừa giữ giá trị cho người đã đóng tiền.
- **Phía quản trị:** đăng một đề mới trong dưới một phút gồm tiêu đề, trường, năm, tệp đề, tệp lời giải.

## 4.12. Thanh toán hai đợt

![1797387367341](../image/system_version2/1797387367341.png)

*Hình 21. Thanh toán khi đã đóng đợt 1, đang ở ngày 12 trên 20*

- **Hai bước** **\[Yêu cầu gốc\]**: Đợt 1 đã đóng, ngày đóng, số bài đã mở. Đợt 2 có hạn bằng ngày đóng đợt 1 cộng 20 ngày.
- **Thanh 20 ô đếm ngày:** "Ngày 12 trên 20, còn 8 ngày". Quá hạn thì cả thanh đỏ và có băng cảnh báo trên đầu trang.
- **"Bài giảng đang mở":** 6 trên 12 video dài, 8 trên 16 video ngắn. Đóng đợt 2 xong lên 12 trên 12 và 16 trên 16 ngay, không cần đăng nhập lại.
- **Khối chuyển khoản:** mã QR, số tiền, ngân hàng, số tài khoản, chủ tài khoản, nội dung chuyển khoản theo mã học sinh và đợt, nút sao chép.
- **Nhận tiền tự động qua SePay webhook** theo nội dung chuyển khoản, mở khoá trong vòng một phút qua Supabase Edge Function **\[Đã chốt\]** (VietQR điền sẵn 1 chạm; quản trị có nút duyệt tay dự phòng cho ca sai nội dung/thiếu tiền và quyền gia hạn tay ngày hết hạn đợt 2; giá từng đợt & hạn 20 ngày cấu hình ở quản trị; rà chốt chi tiết flow & design trước Phase 31).
- **Nhắc hạn** vào ngày 15, 18 và 20 qua thông báo trong trang và Zalo.
- ![1797387382001](../image/system_version2/1797387382001.png)
  Hình 22. Quá hạn: băng đỏ, thanh ngày đỏ
- ![1797387402643](../image/system_version2/1797387402643.png)
  Hình 23. Đã đủ hai đợt: toàn bộ bài giảng mở

## 5.4. Học phí hai đợt

| **Trạng thái** | **Điều kiện** | **Bài giảng** | **Thi thử** | **Dấu hiệu trên giao diện** |
| --- | --- | --- | --- | --- |
| Chưa đóng | Chưa có giao dịch | Chỉ bài học thử | Không | Trang giới thiệu, nút đăng ký |
| Đợt 1, trong hạn | Đã đóng đợt 1, chưa quá 20 ngày | Nửa đầu của mỗi loại video | Được thi **\[Đã chốt\]** | Nhãn cam "Đợt 2: còn N ngày". Ổ khoá cam ở nửa sau |
| Đợt 1, quá hạn | Quá 20 ngày chưa đóng đợt 2 | Giữ nửa đầu | Tạm khoá **\[Đã chốt\]** | Băng đỏ "Đợt 2 đã quá hạn N ngày" |
| Đủ 2 đợt | Đã đóng đợt 2 | Toàn bộ | Được thi | Nhãn xanh "Đã đóng đủ học phí" |

- **\[Đã chốt\]** Một tài khoản đã đóng học phí mở cả 2 nội dung (*Chuyên Toán* và *Toán điều kiện*), mọi trường/tỉnh và đổi trường mục tiêu tự do. Giá từng đợt (mặc định 2.000.000đ/đợt, tổng 4.000.000đ, cho phép đóng đủ 1 lần) và số ngày hạn (mặc định 20 ngày) lưu trong cấu hình quản trị; quản trị có quyền gia hạn tay ngày hết hạn đợt 2 cho từng học sinh.

- **\[Yêu cầu gốc\]** Đóng đợt 1: mở một nửa video dài và một nửa video ngắn. Đóng đợt 2 sau 20 ngày: mở toàn bộ.
- **\[Đề xuất bổ sung\]** "Một nửa" là nửa đầu theo thứ tự bài, tính riêng cho từng loại video. Số bài lẻ thì làm tròn lên: 13 bài mở 7. Quản trị gắn tay được từng bài vào đợt 1 hoặc đợt 2. Bài thêm sau mặc định thuộc đợt 2.
- **\[Đề xuất bổ sung\]** Đóng đợt 2 sớm trước hạn thì mở khoá ngay. Chuyển trạng thái tức thì, không cần đăng nhập lại.
- **\[Đề xuất bổ sung\]** Máy chủ kiểm tra quyền mỗi lần xin phát video. Tài khoản đợt 1 gọi thẳng địa chỉ video của nửa sau phải bị từ chối với mã 403. Ẩn nút trên giao diện là chưa đủ.
- **\[Đề xuất bổ sung\]** Nhắc hạn vào ngày 15, 18 và 20. Sau hạn nhắc 3 ngày một lần, tối đa 3 lần.
