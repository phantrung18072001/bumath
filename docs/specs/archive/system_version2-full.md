**BẢN THẢO THIẾT KẾ GIAO DIỆN VÀ ĐẶC TẢ YÊU CẦU**

**Website học Toán trực tuyến**

Ôn thi Chuyên Toán và Toán điều kiện theo từng trường

Bản 2.0, gửi người thiết kế và lập trình website

![1797386890106](image/system_version2/1797386890106.png)

| **Tên dự án**         | Nền tảng học trực tuyến và luyện thi Toán (chỉ ôn thi vào lớp 10). Tên thương hiệu đã chốt tạm thời: **Toán Abu** (lưu qua config tập trung để dễ đổi sau). |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mã tài liệu**       | SRS-LMS-MATH-2026, bản 2.0. Thay thế bản 1.0 cùng mã.                                                                                               |
| **Ngày lập**           | 09/12/2026 (cập nhật quyết định PO ngày 16/12/2026)                                                                                                      |
| **Người nhận**        | Người thiết kế giao diện và người lập trình website.                                                                                           |
| **Tài liệu gồm**      | Thiết kế 14 màn hình kèm 28 hình minh hoạ, quy tắc nghiệp vụ, thông số thiết kế, ghi chú kỹ thuật và 16 quyết định của chủ dự án (đã chốt ngày 2026-12-16; xem mục 9 và `current-vs-v2-gap-analysis.md`). |
| **Mô hình kinh doanh** | Một tài khoản 4.000.000đ, đóng hai đợt, mở khoá bài giảng theo tiến độ đóng.                                                            |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr>
<th><p><strong>Cách đọc ba loại nhãn trong tài liệu</strong></p>
<p><strong>[Yêu cầu gốc]</strong> Do chủ dự án nêu. Bắt buộc giữ.</p>
<p><strong>[Đề xuất bổ sung]</strong> Do người soạn bản thảo thêm để hệ thống chạy được ngoài thực tế. Có thể bớt để giảm chi phí, trừ các mục ghi rõ bắt buộc.</p>
<p><strong>[Đã chốt]</strong> Các quyết định chủ dự án đã xác nhận ngày 2026-12-16 (chi tiết tại mục 9 và <code>docs/specs/current-vs-v2-gap-analysis.md</code>).</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

**Mục lục**

[1. Tóm tắt cho người làm [4](#tóm-tắt-cho-người-làm)](#tóm-tắt-cho-người-làm)

[1.1. Tài liệu này dùng thế nào [4](#tài-liệu-này-dùng-thế-nào)](#tài-liệu-này-dùng-thế-nào)

[1.2. Năm điều cần nắm trước khi làm [4](#năm-điều-cần-nắm-trước-khi-làm)](#năm-điều-cần-nắm-trước-khi-làm)

[1.3. Danh sách màn hình [4](#danh-sách-màn-hình)](#danh-sách-màn-hình)

[2. Phạm vi và người dùng [5](#phạm-vi-và-người-dùng)](#phạm-vi-và-người-dùng)

[2.1. Sản phẩm làm gì [5](#sản-phẩm-làm-gì)](#sản-phẩm-làm-gì)

[2.2. Ai dùng [5](#ai-dùng)](#ai-dùng)

[3. Sơ đồ trang và phân quyền [6](#sơ-đồ-trang-và-phân-quyền)](#sơ-đồ-trang-và-phân-quyền)

[3.1. Sơ đồ trang [6](#sơ-đồ-trang)](#sơ-đồ-trang)

[3.2. Phân quyền [6](#phân-quyền)](#phân-quyền)

[4. Thiết kế từng màn hình [7](#thiết-kế-từng-màn-hình)](#thiết-kế-từng-màn-hình)

[4.1. Khung chung [7](#khung-chung)](#khung-chung)

[4.2. Trang chủ: 4 ô chữ nhật [8](#trang-chủ-4-ô-chữ-nhật)](#trang-chủ-4-ô-chữ-nhật)

[4.3. Chọn trường [9](#chọn-trường)](#chọn-trường)

[4.4. Khoá học và trình phát video [10](#khoá-học-và-trình-phát-video)](#khoá-học-và-trình-phát-video)

[4.5. Hỏi đáp dưới video dài [11](#hỏi-đáp-dưới-video-dài)](#hỏi-đáp-dưới-video-dài)

[4.6. Thi thử: sảnh ba đợt [12](#thi-thử-sảnh-ba-đợt)](#thi-thử-sảnh-ba-đợt)

[4.7. Phòng thi [13](#phòng-thi)](#phòng-thi)

[4.8. Nộp bài, hết giờ, đã nộp [14](#nộp-bài-hết-giờ-đã-nộp)](#nộp-bài-hết-giờ-đã-nộp)

[4.9. Thông báo kết quả: phiếu báo điểm [15](#thông-báo-kết-quả-phiếu-báo-điểm)](#thông-báo-kết-quả-phiếu-báo-điểm)

[4.10. Mục tiêu và kết quả [17](#mục-tiêu-và-kết-quả)](#mục-tiêu-và-kết-quả)

[4.11. Kho đề thi đặc sắc [18](#kho-đề-thi-đặc-sắc)](#kho-đề-thi-đặc-sắc)

[4.12. Thanh toán hai đợt [19](#thanh-toán-hai-đợt)](#thanh-toán-hai-đợt)

[4.13. Cổng tổ chấm [20](#cổng-tổ-chấm)](#cổng-tổ-chấm)

[4.14. Giao diện điện thoại [21](#giao-diện-điện-thoại)](#giao-diện-điện-thoại)

[5. Quy tắc nghiệp vụ [23](#quy-tắc-nghiệp-vụ)](#quy-tắc-nghiệp-vụ)

[5.1. Công thức tỉ lệ đỗ [23](#công-thức-tỉ-lệ-đỗ)](#công-thức-tỉ-lệ-đỗ)

[5.2. Ngưỡng màu, nhãn và biểu cảm [24](#ngưỡng-màu-nhãn-và-biểu-cảm)](#ngưỡng-màu-nhãn-và-biểu-cảm)

[5.3. Điểm cần đạt ở mỗi đợt [24](#điểm-cần-đạt-ở-mỗi-đợt)](#điểm-cần-đạt-ở-mỗi-đợt)

[5.4. Học phí hai đợt [24](#học-phí-hai-đợt)](#học-phí-hai-đợt)

[5.5. Thi thử [25](#thi-thử)](#thi-thử)

[5.6. Thiết bị và bảo vệ video [25](#thiết-bị-và-bảo-vệ-video)](#thiết-bị-và-bảo-vệ-video)

[5.7. Hỏi đáp [25](#hỏi-đáp)](#hỏi-đáp)

[6. Danh mục chức năng [26](#danh-mục-chức-năng)](#danh-mục-chức-năng)

[6.1. Bảng chức năng [26](#bảng-chức-năng)](#bảng-chức-năng)

[6.2. Tính năng đề xuất thêm, xếp theo mức cần thiết [27](#tính-năng-đề-xuất-thêm-xếp-theo-mức-cần-thiết)](#tính-năng-đề-xuất-thêm-xếp-theo-mức-cần-thiết)

[6.3. Tiêu chí nghiệm thu chính [27](#tiêu-chí-nghiệm-thu-chính)](#tiêu-chí-nghiệm-thu-chính)

[7. Thông số thiết kế [28](#thông-số-thiết-kế)](#thông-số-thiết-kế)

[7.1. Bảng màu [28](#bảng-màu)](#bảng-màu)

[7.2. Chữ [29](#chữ)](#chữ)

[7.3. Khoảng cách, bo góc, viền, bóng [29](#khoảng-cách-bo-góc-viền-bóng)](#khoảng-cách-bo-góc-viền-bóng)

[7.4. Lưới và điểm ngắt [29](#lưới-và-điểm-ngắt)](#lưới-và-điểm-ngắt)

[7.5. Thành phần giao diện và các trạng thái cần vẽ [30](#thành-phần-giao-diện-và-các-trạng-thái-cần-vẽ)](#thành-phần-giao-diện-và-các-trạng-thái-cần-vẽ)

[7.6. Mèo Abu [30](#mèo-abu)](#mèo-abu)

[7.7. Khả năng tiếp cận [31](#khả-năng-tiếp-cận)](#khả-năng-tiếp-cận)

[7.8. Lời văn trên giao diện [31](#lời-văn-trên-giao-diện)](#lời-văn-trên-giao-diện)

[8. Ghi chú kỹ thuật cho người lập trình [32](#ghi-chú-kỹ-thuật-cho-người-lập-trình)](#ghi-chú-kỹ-thuật-cho-người-lập-trình)

[8.1. Kiến trúc gợi ý [32](#kiến-trúc-gợi-ý)](#kiến-trúc-gợi-ý)

[8.2. Những điểm cần có trong mô hình dữ liệu [32](#những-điểm-cần-có-trong-mô-hình-dữ-liệu)](#những-điểm-cần-có-trong-mô-hình-dữ-liệu)

[8.3. API chính [33](#api-chính)](#api-chính)

[8.4. Yêu cầu phi chức năng [33](#yêu-cầu-phi-chức-năng)](#yêu-cầu-phi-chức-năng)

[8.5. Dữ liệu cá nhân của học sinh [33](#dữ-liệu-cá-nhân-của-học-sinh)](#dữ-liệu-cá-nhân-của-học-sinh)

[9. Việc cần chủ dự án chốt [34](#việc-cần-chủ-dự-án-chốt)](#việc-cần-chủ-dự-án-chốt)

[10. Xác nhận [35](#xác-nhận)](#xác-nhận)

[Phụ lục. Khác gì so với bản 1.0 [36](#phụ-lục.-khác-gì-so-với-bản-1.0)](#phụ-lục.-khác-gì-so-với-bản-1.0)

[A.1. Những điểm giữ nguyên từ bản 1.0 [36](#a.1.-những-điểm-giữ-nguyên-từ-bản-1.0)](#a.1.-những-điểm-giữ-nguyên-từ-bản-1.0)

[A.2. Mười sáu điểm đã sửa hoặc đang chờ chốt [36](#a.2.-mười-sáu-điểm-đã-sửa-hoặc-đang-chờ-chốt)](#a.2.-mười-sáu-điểm-đã-sửa-hoặc-đang-chờ-chốt)

[A.3. Những bổ sung nhỏ [37](#a.3.-những-bổ-sung-nhỏ)](#a.3.-những-bổ-sung-nhỏ)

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

| **Màn hình**                   | **Xem mục** | **Yêu cầu gốc liên quan**                                           |
| -------------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| Khung chung: thanh trên, cột trái   | 4.1                | Số 3: mục thi thử ở bên trái, mục đề đặc sắc ở thanh trên cùng |
| Trang chủ, 4 ô chữ nhật            | 4.2                | Số 1: 4 ô cho 2 nội dung. Phần đồ hoạ: nền cam trắng, mèo Abu       |
| Chọn trường                         | 4.3                | Số 1: nhập tên trường, danh sách trường chuyên cả nước            |
| Khoá học: video dài, video ngắn AI | 4.4                | Số 2: hai loại video. Số 4: khoá một nửa bài giảng                    |
| Hỏi đáp dưới video dài           | 4.5                | Số 2: hỏi đáp có tải ảnh và tệp, trả lời cuối tuần               |
| Thi thử: sảnh ba đợt               | 4.6                | Số 3: mở 3 lần vào cuối tháng 2, 3, 4                                   |
| Phòng thi; nộp bài, hết giờ       | 4.7 và 4.8        | Số 3: giới hạn thời gian, nộp bài, đánh dấu câu hỏi                |
| Thông báo kết quả                  | 4.9                | Số 5: điểm, file chấm, tỉ lệ đỗ, màu, sticker mèo                   |
| Mục tiêu và kết quả               | 4.10               | Số 5: cài đặt mục tiêu cho học sinh                                    |
| Kho đề thi đặc sắc                | 4.11               | Số 3: cập nhật đề liên tục                                             |
| Thanh toán hai đợt                  | 4.12               | Số 4: 4 triệu, 2 đợt, 20 ngày                                            |
| Cổng tổ chấm                        | 4.13               | Số 2 và số 5: người trả lời cuối tuần, tổ chấm trả điểm         |
| Giao diện điện thoại               | 4.14               | Học sinh dùng điện thoại để chụp ảnh hỏi bài và nộp bài         |

**Chưa có hình trong bản thảo, người thiết kế vẽ thêm theo cùng hệ thống:** đăng nhập, đăng ký, quên mật khẩu; trang giới thiệu và học thử cho khách; trang quản trị.

# 2. Phạm vi và người dùng

## 2.1. Sản phẩm làm gì

- **\[Yêu cầu gốc\]** Học sinh chọn một trong hai nội dung, ôn thi Chuyên Toán từ A--Z hoặc ôn thi Toán điều kiện và Toán thường, nhập tên trường muốn thi rồi vào khoá video của trường đó.
- **\[Yêu cầu gốc\]** Mỗi khoá có hai loại bài giảng: video dài do giáo viên quay và video ngắn do AI dựng. Dưới mỗi video dài có mục hỏi đáp, học sinh tải được ảnh và tệp, công ty trả lời vào cuối tuần.
- **\[Yêu cầu gốc\]** Ba đợt thi thử vào cuối tháng 2, 3 và 4, có giới hạn thời gian, đánh dấu câu hỏi, nộp bài. Tổ chấm chấm tay rồi trả điểm, file chấm và tỉ lệ đỗ kèm màu và sticker mèo.
- **\[Yêu cầu gốc\]** Kho "Các đề thi đặc sắc trên cả nước" cập nhật liên tục.
- **\[Yêu cầu gốc\]** Một tài khoản 4.000.000đ đóng hai đợt. Đóng đợt 1 mở một nửa video dài và một nửa video ngắn. Đóng đợt 2 sau 20 ngày mở toàn bộ.

## 2.2. Ai dùng

| **Nhóm**                                                           | **Cần gì nhất**                                                                          | **Thiết bị**                                        | **Màn hình chính**                        |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------- |
| Học sinh lớp 9 ôn thi **\[Yêu cầu gốc\]**                     | Học đúng trọng tâm của trường mình nhắm. Biết mình đang ở đâu so với mục tiêu. | Máy tính để học và thi, điện thoại để chụp bài | Toàn bộ khu học sinh                            |
| Phụ huynh **\[Đề xuất bổ sung\]**                              | Biết tiền đã đóng đến đâu, con học đến đâu, điểm thi thử thế nào.             | Điện thoại                                               | Thanh toán. Báo cáo qua Zalo ở giai đoạn 2   |
| Trợ giảng, tổ chấm **\[Yêu cầu gốc + Đề xuất bổ sung\]** | Trả lời hết câu hỏi trong cuối tuần. Chấm nhanh, không sót, không gõ nhầm điểm.    | Máy tính                                                  | Cổng tổ chấm                                    |
| Quản trị **\[Yêu cầu gốc + Đề xuất bổ sung\]**             | Đăng bài giảng, đăng đề mới trong một phút, theo dõi học phí.                       | Máy tính                                                  | Trang quản trị, chưa có hình trong bản thảo |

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

| **Chức năng**                                   | **Khách**                  | **Học sinh đợt 1, trong hạn** | **Học sinh đợt 1, quá hạn** | **Học sinh đủ 2 đợt** | **Tổ chấm, trợ giảng** | **Quản trị** |
| ------------------------------------------------------- | --------------------------------- | --------------------------------------- | -------------------------------------- | -------------------------------- | -------------------------------- | -------------------- |
| Trang giới thiệu, danh sách trường, bài học thử | Xem                               | Xem                                     | Xem                                    | Xem                              | Xem                              | Toàn quyền         |
| Nửa đầu video dài và video ngắn                   | Không                            | Xem                                     | Xem                                    | Xem                              | Xem                              | Toàn quyền         |
| Nửa sau video dài và video ngắn                     | Không                            | Khoá                                   | Khoá                                  | Xem                              | Xem                              | Toàn quyền         |
| Hỏi đáp dưới video dài                            | Không                            | Hỏi, xem                               | Hỏi, xem                              | Hỏi, xem                        | Trả lời, ẩn tin rác          | Toàn quyền         |
| Kho đề thi đặc sắc                                 | Xem đề **\[Đã chốt\]** (tài khoản miễn phí chưa đóng học phí cũng chỉ xem đề) | Xem, tải, lời giải                   | Xem đề (tải & lời giải chỉ mở khi trong hạn/đủ 2 đợt) | Xem, tải, lời giải            | Xem                              | Đăng, sửa         |
| Thi thử                                                | Không                            | Thi **\[Đã chốt\]**            | Khoá **\[Đã chốt\]**         | Thi                              | Xem bài nộp                    | Toàn quyền         |
| Kết quả, file chấm, phúc khảo                      | Không                            | Của mình                              | Của mình                             | Của mình                       | Chấm, sửa, trả điểm         | Toàn quyền         |
| Học phí                                               | Không                            | Xem, đóng                             | Xem, đóng                            | Xem biên nhận                  | Không                           | Duyệt, đối soát  |
| Hệ số, mốc điểm, ngưỡng màu                     | Không                            | Không                                  | Không                                 | Không                           | Không                           | Sửa                 |

# 4. Thiết kế từng màn hình

Mỗi mục dưới đây là một màn hình, kèm hình minh hoạ vẽ ở bề rộng 1440px; riêng mục 4.14 vẽ ở 390px. Hình cho biết bố cục, màu sắc và thứ bậc nội dung mong muốn. Chữ và số trong hình là dữ liệu mẫu.

## 4.1. Khung chung

![1797386922576](image/system_version2/1797386922576.png)

*Hình 1. Khung chung: thanh trên, cột trái, danh sách thông báo đang mở*

- **Thanh trên** cao 62px, nền Cam Abu, viền dưới 2px màu mực, dính trên cùng khi cuộn.
- **"Các đề thi đặc sắc trên cả nước"** **\[Yêu cầu gốc\]** nằm ngay cạnh logo, có nhãn đỏ đếm số đề mới trong 7 ngày. Dưới 720px rút gọn thành "Đề thi đặc sắc".
- **Chuông** hiện số thông báo chưa đọc. Bấm một dòng thì tới đúng nơi; dòng báo có điểm mở thẳng phiếu báo điểm.
- **Tài khoản** cho biết mã học sinh, trường mục tiêu, số thiết bị đang đăng nhập, tình trạng học phí.
- **Cột trái** rộng 264px. "Thi thử định kỳ, mô phỏng thực chiến" **\[Yêu cầu gốc\]** là một thẻ cam ở trên cùng, có dòng trạng thái đổi theo thời điểm: đang mở, đang làm bài, đã nộp chờ chấm, đã có điểm.
- **Dưới 1024px** bỏ cột trái, dùng thanh đáy 5 mục: Trang chủ, Khoá học, Thi thử, Kết quả, Học phí. Nút Thi thử nổi lên ở giữa.
- **Phòng thi** ẩn toàn bộ thanh trên, cột trái và thanh đáy.

## 4.2. Trang chủ: 4 ô chữ nhật

![1797386933977](image/system_version2/1797386933977.png)

*Hình 2. Trang chủ với 4 ô chữ nhật*

- **Dải chào:** mèo Abu vẫy tay, tên học sinh, trường mục tiêu, nút học tiếp đúng bài đang xem dở, nhãn học phí (còn bao nhiêu ngày, quá hạn, hoặc đã đủ).
- **Ô 1 và ô 2** **\[Yêu cầu gốc\]** là hai nội dung ôn thi: "Ôn thi Chuyên Toán từ A--Z" và "Ôn thi Toán điều kiện, Toán thường". Nền cam kẻ ô li, chữ lớn nhất trang.
- **Ô 3 và ô 4** **\[Đề xuất bổ sung\]** là lối tắt: "Thi thử định kỳ, mô phỏng thực chiến" và "Các đề thi đặc sắc trên cả nước". Nền trắng, mang trạng thái sống: đợt nào đang mở, có bao nhiêu đề mới.
- **Vì sao xếp như vậy:** giữ đúng con số 4 ô chủ dự án hình dung, trong khi hai nội dung ôn thi vẫn là hai ô nổi nhất. Trên điện thoại cột trái biến mất, hai ô lối tắt trở thành đường vào chính của thi thử và kho đề.
- **Hành vi:** bấm ô 1 hoặc ô 2 sang trang chọn trường của nội dung đó. Cả ô là một vùng bấm. Di chuột ô nhấc lên 2px, bấm thì lún xuống.
- **\[Đã chốt\]** Giữ bố cục 4 ô mặc định: 2 ô nội dung (Chuyên Toán, Toán điều kiện/Toán thường) và 2 ô lối tắt (Thi thử, Kho đề đặc sắc). Ngoài ra, giao diện toàn trang bổ sung nút nổi "Hỗ trợ" góc dưới phải (popup Chat Zalo + Facebook trang chủ, ẩn khi vào phòng thi) thay cho form tư vấn Google Sheets.

## 4.3. Chọn trường

![1797386953199](image/system_version2/1797386953199.png)

*Hình 3. Chọn trường cho nội dung Chuyên Toán*

- **Ô nhập tên trường** **\[Yêu cầu gốc\]** ở trên cùng. Gõ không dấu hoặc viết tắt đều ra: "ams", "khtn", "le hong phong". Lọc ngay khi gõ, không cần bấm nút tìm. Mục tiêu dưới 300 mili giây.
- **Lọc theo miền:** Cả nước, Miền Bắc, Miền Trung, Miền Nam.
- **Mỗi trường là một thẻ** **\[Yêu cầu gốc\]**: tên, tỉnh thành, số video. Bấm thẻ là vào khoá của trường đó và đặt trường đó làm trường mục tiêu.
- **Không tìm thấy:** mèo Abu đeo kính kèm hai lối ra, "Học khoá chung toàn quốc" và "Đề xuất thêm trường này".
- **Nội dung thứ hai có thêm công tắc** **\[Đề xuất bổ sung\]**: "Toán điều kiện vào trường chuyên" thì chọn trường; "Toán thường theo tỉnh, thành" thì chọn tỉnh, vì đề vào lớp 10 không chuyên do Sở ra chung cho cả tỉnh.
- **Dữ liệu:** hình có 22 trường mẫu. Danh sách chính thức do chủ dự án cung cấp, tên tỉnh thành ghi theo địa giới hành chính hiện hành.

![1797386962738](image/system_version2/1797386962738.png)

*Hình 4. Nội dung Toán điều kiện, Toán thường có công tắc chọn theo trường hoặc theo tỉnh, thành*

## 4.4. Khoá học và trình phát video

![1797386984513](image/system_version2/1797386984513.png)

*Hình 5. Khoá học: video dài, danh sách bài có vạch khoá, hỏi đáp bên dưới*

- **Bố cục hai cột:** bên trái là video và hỏi đáp, bên phải là danh sách bài rộng 360px, dính lại khi cuộn.
- **Hai thẻ chọn** **\[Yêu cầu gốc\]**: "Video dài" do giáo viên giảng và "Video ngắn AI". Mỗi thẻ có thanh tiến độ riêng.
- **Trạng thái từng bài:** đã học (dấu tích xanh), đang xem (viền mực, nền cam nhạt, phần trăm đã xem), khoá (ổ khoá cam, chữ nhạt).
- **Vạch "Nửa sau mở khi đóng đợt 2"** **\[Yêu cầu gốc\]** đặt đúng chỗ bắt đầu nửa bị khoá, kèm lối tới trang thanh toán.
- **Khung video:** mờ nước mã học sinh và số điện thoại trôi qua bốn góc **\[Đề xuất bổ sung\]**; điều khiển phát, tốc độ từ 0,75x đến 2x, chất lượng 720p, 1080p hoặc tự động.
- **Nhớ vị trí đang xem.** Xem từ 85% thời lượng tính là đã học **\[Đề xuất bổ sung\]**.
- **Khung video trong hình** được vẽ kiểu bảng xanh viết phấn để giữ chỗ. Sản phẩm thật là trình phát video.

![1797387050230](image/system_version2/1797387050230.png)
Hình 6. Bấm bài bị khoá: nêu tên bài, hạn đóng, nút đóng đợt 2

![1797387154710](image/system_version2/1797387154710.png)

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

## 4.6. Thi thử: sảnh ba đợt

![1797387170083](image/system_version2/1797387170083.png)

*Hình 8. Sảnh thi thử: ba đợt, quy định phòng thi, cách tính tỉ lệ đỗ*

- **Các thẻ đợt thi (linh hoạt theo quản trị)** **\[Đã chốt\]**: không cố định cứng 3 đợt hay 150 phút — admin/giảng viên chủ động tạo đợt thi khi sắp thi và cấu hình tên đợt, nội dung (`Chuyên Toán` / `Toán điều kiện`), khung giờ mở–đóng, thời gian làm bài (phút), số câu (mặc định 5), hệ số `k` và ngày hẹn trả điểm. Sảnh thi hiển thị động các đợt đã tạo kèm 2 tab *Chuyên Toán* / *Toán điều kiện*.
- **Năm trạng thái của một thẻ:** Sắp mở (nút "Nhắc tôi khi mở"); Đang mở (nút "Bắt đầu làm bài", thẻ có viền mực và bóng cứng); Đang làm bài (thời gian còn lại, nút "Quay lại phòng thi"); Đã nộp, chờ chấm (giờ nộp, hạn trả điểm); Đã có điểm (điểm, tỉ lệ, nút "Xem thông báo kết quả").
- **Tài khoản quá hạn đợt 2:** nút đổi thành "Đóng đợt 2 để vào thi" **\[Đã chốt\]**.
- **Hai thẻ giải thích:** quy định trong phòng thi; tỉ lệ đỗ được tính thế nào, kèm bốn nhãn màu.
- **Trước khi vào phòng:** hộp thoại nhắc bốn điều: thời gian làm bài theo cấu hình đợt tính từ lúc bấm, chỉ làm một lần, hết giờ có 10 phút tải bài, hệ số của đợt.

## 4.7. Phòng thi

![1797387179651](image/system_version2/1797387179651.png)

*Hình 9. Phòng thi: đồng hồ, bảng câu hỏi, đề trình bày như đề giấy, khung nộp bài từng câu*

- **Chế độ tập trung:** chỉ còn tên đợt thi, dòng "Đã lưu nháp lúc...", đồng hồ, nút "Tạm rời phòng", nút "Nộp bài".
- **Đồng hồ đếm ngược** **\[Yêu cầu gốc\]** cỡ 34px, chữ số đều chiều rộng. Năm phút cuối đổi nền đỏ và có thông báo "Còn 5 phút".
- **Bảng câu hỏi** **\[Yêu cầu gốc\]** ở cột trái: ô trắng là chưa có bài, ô xanh là đã tải bài, chấm vàng ở góc là đang đánh dấu. Bấm số để cuộn tới câu.
- **Đề trình bày như đề giấy:** phông Times New Roman, tiêu đề hai cột, dòng "Thời gian làm bài: 150 phút". Có nút phóng to và thu nhỏ chữ.
- **Dưới mỗi câu:** nút "Đánh dấu xem lại" **\[Yêu cầu gốc\]**; khung "Bài làm câu n" với hai cách nộp, "Tải ảnh hoặc PDF" và "Chụp bằng điện thoại" **\[Đề xuất bổ sung\]**. Mỗi câu tối đa 6 tệp, mỗi tệp 10 MB.
- **Lưu nháp:** mỗi lần tải hoặc xoá tệp là lưu lên máy chủ ngay. Rời phòng, tắt trình duyệt, mất mạng thì bài đã tải vẫn còn, đồng hồ vẫn chạy theo máy chủ.

## 4.8. Nộp bài, hết giờ, đã nộp

![1797387237147](image/system_version2/1797387237147.png)

Hình 10. Xác nhận nộp: câu đã có bài, câu thiếu, câu còn đánh dấu

![1797387244101](image/system_version2/1797387244101.png)

Hình 11. Hết giờ: nút “Nộp bài”, đồng hồ đếm 10 phút tải bài

![1797387252769](image/system_version2/1797387252769.png)

Hình 12. Chụp bằng điện thoại qua mã QR dùng một lần

![1797387258680](image/system_version2/1797387258680.png)

Hình 13. Đã nộp: giờ nộp, mã nộp bài, hạn trả điểm

- **Bấm "Nộp bài":** hộp xác nhận liệt kê số câu đã có bài, câu chưa có bài, câu còn đánh dấu. Nút chính "Nộp bài", nút phụ "Quay lại làm tiếp".
- **Hết giờ** **\[Yêu cầu gốc\]**: hộp "Hết giờ làm bài" với nút chính "Nộp bài". Hộp này không đóng được bằng cách bấm ra ngoài hay phím Esc. Đồng hồ chuyển sang đếm 10 phút "Tải bài còn". Hết 10 phút hệ thống tự thu bài.
- **Chụp bằng điện thoại** **\[Đề xuất bổ sung\]**: mã QR dùng một lần, gắn với đúng câu và đúng bài thi. Điện thoại quét, chụp, ảnh hiện trên máy tính. Không cần đăng nhập trên điện thoại.
- **Sau khi nộp:** màn xác nhận có giờ nộp, mã nộp bài và ngày hẹn trả điểm.

## 4.9. Thông báo kết quả: phiếu báo điểm

![1797387273118](image/system_version2/1797387273118.png)
Hình 14. Dưới 50%: nền đỏ, mèo buộc khăn cố lên
![1797387278671](image/system_version2/1797387278671.png)
Hình 15. Từ 50%: nền cam, mèo đeo kính. Đúng ví dụ 62,8% của chủ dự án
![1797387284022](image/system_version2/1797387284022.png)
Hình 16. Từ 65%: nền vàng, mèo mắt long lanh
![1797387287753](image/system_version2/1797387287753.png)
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

![1797387335785](image/system_version2/1797387335785.png)

*Hình 18. Xem file chấm ngay trên trang. Tờ bài trong hình là minh hoạ; sản phẩm thật hiển thị đúng tệp tổ chấm tải lên*

## 4.10. Mục tiêu và kết quả

*Hình 19. Mục tiêu và kết quả sau khi có điểm đợt 1*

- **Thẻ mục tiêu** **\[Yêu cầu gốc\]**: trường mục tiêu, tỉ lệ hiện tại theo đợt chấm gần nhất, nhãn mức, mèo theo mức, số điểm cần ở đợt tới.
- **Biểu đồ cột ba đợt** trên cùng một thang 0 đến 100%, có ba vạch ngưỡng 50, 65, 80. Đợt chưa thi là cột nét đứt.
- **Bảng "Cần bao nhiêu điểm ở mỗi đợt":** ba vùng nhân ba đợt, suy thẳng từ công thức.
- **Lịch sử thi thử:** mở lại thông báo và file chấm của từng đợt.
- **Tiến độ học:** số video dài và video ngắn đã học.
- **Chưa có điểm nào:** thẻ mục tiêu hiện "Chưa có điểm thi thử" và nút "Vào thi thử".

## 4.11. Kho đề thi đặc sắc

![1797387359078](image/system_version2/1797387359078.png)

*Hình 20. Kho đề thi đặc sắc: bộ lọc, nhãn Mới, xem nhanh, tải, lưu*

- **Thanh lọc:** ô tìm không dấu, tỉnh thành, loại đề. Đề mới nhất ở trên.
- **Mỗi đề** **\[Yêu cầu gốc\]**: nhãn "Mới" trong 7 ngày đầu, tên đề, trường, tỉnh, ngày thêm, loại đề. Ba nút: Xem nhanh, Tải PDF, Lưu.
- **Xem nhanh** mở đề ngay trên trang, trình bày như đề giấy.
- **\[Đã chốt\]** Ai cũng xem được đề (khách và tài khoản miễn phí); còn lời giải chi tiết và tải PDF chỉ dành cho học viên đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt), bảo vệ bằng RLS/Storage. Cách này vừa kéo người mới vừa giữ giá trị cho người đã đóng tiền.
- **Phía quản trị:** đăng một đề mới trong dưới một phút gồm tiêu đề, trường, năm, tệp đề, tệp lời giải.

## 4.12. Thanh toán hai đợt

![1797387367341](image/system_version2/1797387367341.png)

*Hình 21. Thanh toán khi đã đóng đợt 1, đang ở ngày 12 trên 20*

- **Hai bước** **\[Yêu cầu gốc\]**: Đợt 1 đã đóng, ngày đóng, số bài đã mở. Đợt 2 có hạn bằng ngày đóng đợt 1 cộng 20 ngày.
- **Thanh 20 ô đếm ngày:** "Ngày 12 trên 20, còn 8 ngày". Quá hạn thì cả thanh đỏ và có băng cảnh báo trên đầu trang.
- **"Bài giảng đang mở":** 6 trên 12 video dài, 8 trên 16 video ngắn. Đóng đợt 2 xong lên 12 trên 12 và 16 trên 16 ngay, không cần đăng nhập lại.
- **Khối chuyển khoản:** mã QR, số tiền, ngân hàng, số tài khoản, chủ tài khoản, nội dung chuyển khoản theo mã học sinh và đợt, nút sao chép.
- **Nhận tiền tự động qua SePay webhook** theo nội dung chuyển khoản, mở khoá trong vòng một phút qua Supabase Edge Function **\[Đã chốt\]** (VietQR điền sẵn 1 chạm; quản trị có nút duyệt tay dự phòng cho ca sai nội dung/thiếu tiền và quyền gia hạn tay ngày hết hạn đợt 2; giá từng đợt & hạn 20 ngày cấu hình ở quản trị; rà chốt chi tiết flow & design trước Phase 31).
- **Nhắc hạn** vào ngày 15, 18 và 20 qua thông báo trong trang và Zalo.
- ![1797387382001](image/system_version2/1797387382001.png)
  Hình 22. Quá hạn: băng đỏ, thanh ngày đỏ
- ![1797387402643](image/system_version2/1797387402643.png)
  Hình 23. Đã đủ hai đợt: toàn bộ bài giảng mở

## 4.13. Cổng tổ chấm

**\[Đề xuất bổ sung\]** nhưng bắt buộc phải có, vì yêu cầu gốc số 2 (có người trả lời vào cuối tuần) và số 5 (tổ chấm gửi điểm lên là hiện thông báo) đều cần một nơi làm việc cho người chấm.

![1797387453779](image/system_version2/1797387453779.png)

*Hình 24. Cổng tổ chấm: nhập điểm, thấy trước tỉ lệ học sinh sẽ nhận*

- **Thẻ "Chấm thi thử":** danh sách bài nộp và trạng thái. Bên phải là khung chấm gồm ảnh bài làm từng câu, ô nhập điểm từ 0 đến 10 bước 0,25, tải file chấm, lời phê.
- **Ô "Học sinh sẽ thấy 62,8%, Đang tiến bộ"** cập nhật theo từng phím gõ, bắt lỗi gõ nhầm điểm trước khi gửi.
- **"Trả kết quả cho học sinh"** lưu điểm, tính tỉ lệ, gửi thông báo. Sửa điểm sau đó thì tỉ lệ và lịch sử cập nhật theo, có ghi nhật ký người sửa.

![1797387462554](image/system_version2/1797387462554.png)

*Hình 25. Hộp thư hỏi đáp: mọi câu chưa trả lời gom về một nơi*

- **Thẻ "Hỏi đáp chờ trả lời"** gom mọi câu hỏi chưa trả lời của mọi video dài, kèm tên bài và mốc thời gian. Trả lời xong thì câu rời hàng chờ.
- **Cần thêm so với hình:** gõ công thức, chèn ảnh, khoá mềm khi một trợ giảng đang mở câu hỏi, lọc theo bài và theo tuần.

## 4.14. Giao diện điện thoại

![1797387472551](image/system_version2/1797387472551.png)

*Hình 26. Điện thoại 390px: trang chủ, khoá học, phòng thi*

![1797387481896](image/system_version2/1797387481896.png)

*Hình 27. Điện thoại 390px: phiếu báo điểm, sảnh thi thử, thanh toán*

- Một cột. Thanh trên giữ đầu mèo, mục đề thi đặc sắc, chuông, tài khoản.
- Thanh đáy 5 mục, vùng chạm tối thiểu 44px.
- Phòng thi: đầu trang còn tên đợt, đồng hồ, "Rời", "Nộp bài". Bảng câu hỏi thành một hàng ngang dính dưới đầu trang.
- Phiếu báo điểm: sticker ở trên, chữ ở dưới, cuộn trong hộp.
- Nút đính kèm và nút tải bài mở thẳng máy ảnh hoặc thư viện ảnh của điện thoại.

# 5. Quy tắc nghiệp vụ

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

| **Điểm x** | **Hệ số k** | **Tỉ lệ P** | **Màu** | **Ý nghĩa của ca**              |
| ------------------ | ------------------- | ------------------- | -------------- | ---------------------------------------- |
| 5,5                | 0,8                 | **62,8%**     | Cam            | Ví dụ của chủ dự án                |
| 5,6                | 1,0                 | **80,0%**     | Xanh           | Ca bẫy sai số của số thực           |
| 7,0                | 0,8                 | **80,0%**     | Xanh           | Đúng mốc ở đợt 1                   |
| 10,0               | 1,0                 | **100,0%**    | Xanh           | Chặn trần. Không chặn sẽ là 142,8% |
| 0,0                | 1,0                 | **0,0%**      | Đỏ           | Cận dưới                              |
| 4,25               | 0,8                 | **48,5%**     | Đỏ           | Ngay dưới 50%                          |
| 4,5                | 0,8                 | **51,4%**     | Cam            | Ngay trên 50%                           |
| 5,75               | 0,8                 | **65,7%**     | Vàng          | Ngay trên 65%                           |
| 6,0                | 0,8                 | **68,5%**     | Vàng          | Cùng 6 điểm, đợt 1                  |
| 6,0                | 0,9                 | **77,1%**     | Vàng          | Cùng 6 điểm, đợt 2                  |
| 6,0                | 1,0                 | **85,7%**     | Xanh           | Cùng 6 điểm, đợt 3                  |
| 3,0                | 0,8                 | **34,2%**     | Đỏ           | Vùng đỏ                               |

## 5.2. Ngưỡng màu, nhãn và biểu cảm

| **Ngưỡng**                                         | **Mẫu** | **Màu nền** | **Màu chữ** | **Nhãn** | **Mèo Abu**               | **Câu khuyên**                                                                      |
| ---------------------------------------------------------- | -------------- | ------------------- | ------------------- | --------------- | -------------------------------- | ------------------------------------------------------------------------------------------- |
| Dưới 50% **\[Yêu cầu gốc\]**                    |                | Đỏ \#DC2626       | Trắng \#FFFFFF     | Cần tăng tốc | Buộc khăn cố lên             | Abu tin bạn làm được. Ôn lại ngay các chuyên đề nền tảng, mỗi ngày một ít. |
| Từ 50% đến dưới 65% **\[Đề xuất bổ sung\]** |                | Cam \#FF7A1A        | Mực \#2A1A0E       | Đang tiến bộ | Đeo kính, cầm bút            | Nền tảng đã khá. Luyện thêm các dạng bài phân loại để bứt lên vùng vàng.  |
| Từ 65% đến dưới 80% **\[Yêu cầu gốc\]**      |                | Vàng \#FACC15      | Mực \#2A1A0E       | Khả quan       | Mắt long lanh, giơ hai tay     | Cơ hội đang sáng. Rà kỹ lỗi trình bày để không mất điểm đáng tiếc.        |
| Từ 80% đến 100% **\[Yêu cầu gốc\]**            |                | Xanh lá \#15803D   | Trắng \#FFFFFF     | Rất cao        | Đội vương miện, pháo giấy | Phong độ rất tốt. Giữ nhịp ôn này đến ngày thi chính thức.                     |

- Yêu cầu gốc viết "trên 65%" và "trên 80%". Bản này tính cả điểm cận: đúng 65,0% là vàng, đúng 80,0% là xanh, có lợi cho học sinh.
- Khoảng từ 50% đến dưới 65% không có màu trong yêu cầu gốc. Bản này dùng cam làm màu chuyển tiếp giữa đỏ và vàng.
- Bốn ngưỡng, bốn màu và các câu chữ lưu trong cấu hình, quản trị sửa được mà không cần lập trình lại.
- Một hệ quả của công thức: giữ nguyên 6 điểm, tỉ lệ vẫn đi từ 68,5% lên 77,1% rồi 85,7% qua ba đợt vì hệ số tăng. Do đó thông báo luôn hiện rõ phép tính và hệ số.

## 5.3. Điểm cần đạt ở mỗi đợt

Suy thẳng từ công thức, làm tròn lên bước 0,25. Bảng này hiện cho học sinh ở trang Mục tiêu và kết quả.

| **Muốn vào vùng** | **Đợt 1, hệ số 0,8** | **Đợt 2, hệ số 0,9** | **Đợt 3, hệ số 1,0** |
| -------------------------- | ------------------------------ | ------------------------------ | ------------------------------ |
| Xanh, từ 80%              | 7,0 điểm                     | 6,25 điểm                    | 5,75 điểm                    |
| Vàng, từ 65%             | 5,75 điểm                    | 5,25 điểm                    | 4,75 điểm                    |
| Cam, từ 50%               | 4,5 điểm                     | 4,0 điểm                     | 3,5 điểm                     |

## 5.4. Học phí hai đợt

| **Trạng thái** | **Điều kiện**                   | **Bài giảng**            | **Thi thử**                   | **Dấu hiệu trên giao diện**                       |
| ---------------------- | ---------------------------------------- | -------------------------------- | ------------------------------------ | ----------------------------------------------------------- |
| Chưa đóng           | Chưa có giao dịch                     | Chỉ bài học thử              | Không                               | Trang giới thiệu, nút đăng ký                         |
| Đợt 1, trong hạn    | Đã đóng đợt 1, chưa quá 20 ngày | Nửa đầu của mỗi loại video | Được thi **\[Đã chốt\]** | Nhãn cam "Đợt 2: còn N ngày". Ổ khoá cam ở nửa sau |
| Đợt 1, quá hạn     | Quá 20 ngày chưa đóng đợt 2       | Giữ nửa đầu                  | Tạm khoá **\[Đã chốt\]**  | Băng đỏ "Đợt 2 đã quá hạn N ngày"                 |
| Đủ 2 đợt           | Đã đóng đợt 2                      | Toàn bộ                        | Được thi                          | Nhãn xanh "Đã đóng đủ học phí"                     |

- **\[Đã chốt\]** Một tài khoản đã đóng học phí mở cả 2 nội dung (*Chuyên Toán* và *Toán điều kiện*), mọi trường/tỉnh và đổi trường mục tiêu tự do. Giá từng đợt (mặc định 2.000.000đ/đợt, tổng 4.000.000đ, cho phép đóng đủ 1 lần) và số ngày hạn (mặc định 20 ngày) lưu trong cấu hình quản trị; quản trị có quyền gia hạn tay ngày hết hạn đợt 2 cho từng học sinh.

- **\[Yêu cầu gốc\]** Đóng đợt 1: mở một nửa video dài và một nửa video ngắn. Đóng đợt 2 sau 20 ngày: mở toàn bộ.
- **\[Đề xuất bổ sung\]** "Một nửa" là nửa đầu theo thứ tự bài, tính riêng cho từng loại video. Số bài lẻ thì làm tròn lên: 13 bài mở 7. Quản trị gắn tay được từng bài vào đợt 1 hoặc đợt 2. Bài thêm sau mặc định thuộc đợt 2.
- **\[Đề xuất bổ sung\]** Đóng đợt 2 sớm trước hạn thì mở khoá ngay. Chuyển trạng thái tức thì, không cần đăng nhập lại.
- **\[Đề xuất bổ sung\]** Máy chủ kiểm tra quyền mỗi lần xin phát video. Tài khoản đợt 1 gọi thẳng địa chỉ video của nửa sau phải bị từ chối với mã 403. Ẩn nút trên giao diện là chưa đủ.
- **\[Đề xuất bổ sung\]** Nhắc hạn vào ngày 15, 18 và 20. Sau hạn nhắc 3 ngày một lần, tối đa 3 lần.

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

## 5.6. Thiết bị và bảo vệ video

- **\[Đề xuất bổ sung\]** Mỗi tài khoản đăng nhập tối đa hai thiết bị. Thiết bị thứ ba đăng nhập thì thiết bị lâu không dùng nhất bị đăng xuất, có thông báo lý do.
- **\[Đề xuất bổ sung\]** Một thời điểm chỉ một thiết bị phát video. Máy thứ hai bấm phát thì máy thứ nhất dừng.
- **\[Đề xuất bổ sung\]** Không dùng kiểu "chỉ một phiên đăng nhập": học sinh thi trên máy tính, cầm điện thoại lên chụp bài là máy tính bị đăng xuất giữa giờ thi.
- **\[Đề xuất bổ sung\]** Video phát dạng HLS có mã hoá, đường dẫn có chữ ký hết hạn sau 15 đến 30 phút, khoá theo tên miền, không có nút tải.
- **\[Đề xuất bổ sung\]** Mờ nước mã học sinh và vài số cuối điện thoại đổi vị trí vài giây một lần. Không chặn được quay màn hình, nhưng truy ra được ai làm lộ.
- **\[Đề xuất bổ sung\]** Ghi nhật ký thiết bị và địa chỉ đăng nhập bất thường cho quản trị.

## 5.7. Hỏi đáp

- **\[Yêu cầu gốc\]** Chỉ có dưới video dài. Cho tải ảnh và tệp. Hiển thị công khai theo bài như mục bình luận.
- **\[Đã chốt\]** Không ràng buộc mốc cuối tuần: giảng viên trả lời bất cứ lúc nào rảnh; nhãn trạng thái dùng "Chờ trả lời" / "Đã trả lời", ghi chú nhẹ "Giảng viên sẽ giải đáp sớm nhất có thể." Nâng cấp trực tiếp từ bảng `lesson_chat_messages`.
- **\[Đề xuất bổ sung\]** Mỗi câu hỏi tối đa 3 tệp, mỗi tệp 5 MB. Mỗi tài khoản tối đa 5 câu trong 10 phút. Loại tệp được kiểm tra ở cả trình duyệt và máy chủ.

# 6. Danh mục chức năng

## 6.1. Bảng chức năng

| **Mã** | **Chức năng**                                          | **Nguồn**                     | **Ưu tiên**           | **Ghi chú**                                                      |
| ------------- | -------------------------------------------------------------- | ------------------------------------ | ----------------------------- | ----------------------------------------------------------------------- |
| FR-01         | Trang chủ 4 ô, chọn trường có tìm không dấu           | Yêu cầu gốc                       | Bắt buộc                    | Toán thường chọn theo tỉnh, thành. Mục 4.2 và 4.3               |
| FR-02         | Trình phát video dài và video ngắn AI                     | Yêu cầu gốc + Đề xuất bổ sung | Bắt buộc                    | Nhớ vị trí xem, 85% là đã học. Mục 4.4                          |
| FR-03         | Hỏi đáp dưới video dài, đính kèm ảnh và tệp        | Yêu cầu gốc                       | Bắt buộc                    | Gắn mốc thời gian, trang Câu hỏi của tôi. Mục 4.5               |
| FR-04         | Thi thử ba đợt: đồng hồ, đánh dấu, nộp bài          | Yêu cầu gốc                       | Bắt buộc                    | Tự luận, nộp bằng ảnh chụp. Mục 4.6 đến 4.8                    |
| FR-05         | Chấm, tính tỉ lệ đỗ, thông báo theo màu kèm sticker  | Yêu cầu gốc                       | Bắt buộc                    | Công thức ở mục 5.1. Thông báo ở mục 4.9                        |
| FR-06         | Kho đề thi đặc sắc                                        | Yêu cầu gốc                       | Bắt buộc                    | Mục 4.11                                                               |
| FR-07         | Học phí hai đợt, khoá và mở theo 20 ngày               | Yêu cầu gốc                       | Bắt buộc                    | Bảng trạng thái ở mục 5.4                                          |
| FR-08         | Tài khoản và giới hạn thiết bị                          | Đề xuất bổ sung                  | Bắt buộc                    | Hai thiết bị, một luồng video. Mục 5.6                             |
| FR-09         | Cổng tổ chấm: chấm thi, hộp thư hỏi đáp               | Đề xuất bổ sung                  | Bắt buộc                    | Mục 4.13                                                               |
| FR-10         | Mục tiêu và kết quả                                       | Yêu cầu gốc                       | Bắt buộc                    | Ý "cài đặt mục tiêu cho học sinh". Mục 4.10                     |
| FR-11         | Thông báo trong trang, email, Zalo                           | Đề xuất bổ sung                  | Nên có                      | Thông báo trong trang là bắt buộc. Email và Zalo làm sau được |
| FR-12         | Học thử miễn phí, trang giới thiệu                       | Đề xuất bổ sung                  | Nên có                      | Chưa có hình                                                         |
| FR-13         | Chụp bài bằng điện thoại qua mã QR                      | Đề xuất bổ sung                  | Bắt buộc nếu thi tự luận | Mục 4.8                                                                |
| FR-14         | Phúc khảo                                                    | Đề xuất bổ sung                  | Nên có                      | Mục 5.5                                                                |
| FR-15         | Phòng thi làm quen trước ngày thi                         | Đề xuất bổ sung                  | Nên có                      | Dùng lại giao diện phòng thi                                        |
| FR-16         | Báo cáo cho phụ huynh qua Zalo                              | Đề xuất bổ sung                  | Có thì tốt                 | Giai đoạn 2                                                           |
| FR-17         | Xếp hạng ẩn danh và phổ điểm mỗi đợt                 | Đề xuất bổ sung                  | Có thì tốt                 | Giai đoạn 2                                                           |
| FR-18         | Tài liệu PDF kèm bài giảng, ghi chú theo mốc thời gian | Đề xuất bổ sung                  | Có thì tốt                 | Giai đoạn 2                                                           |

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

# 7. Thông số thiết kế

Đây là các thông số đã dùng để vẽ những hình trong tài liệu. Người làm giữ đúng bảng màu và phông chữ; các số đo khác là mốc tham khảo.

## 7.1. Bảng màu

| **Tên**                 | **Mẫu** | **Mã Hex** | **Dùng cho**                                                | **Tương phản**                                           |
| ------------------------------ | -------------- | ----------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| **Cam Abu**              |                | \#FF7A1A          | Thanh trên, nút chính, hai ô nội dung, vùng 50--65%          | Chữ mực trên nền này 6,4:1. Không đặt chữ trắng (2,6:1) |
| **Cam đậm**            |                | \#C2410C          | Chữ liên kết, biểu tượng cam, ổ khoá                       | 5,2:1 trên trắng                                                |
| **Cam nhạt**            |                | \#FFF1E3          | Nền nhãn, nền dòng đang chọn                                 | Cam đậm trên nền này 4,7:1                                   |
| **Nền trang**           |                | \#FFF7EE          | Nền toàn trang                                                   | Chữ mực 15,8:1                                                  |
| **Trắng**               |                | \#FFFFFF          | Thẻ, ô nhập, hộp thoại                                        |                                                                   |
| **Mực**                 |                | \#2A1A0E          | Chữ chính, viền đậm 2px, bóng cứng                          | 16,8:1 trên trắng                                               |
| **Mực nhạt**           |                | \#6B5B4E          | Chữ phụ, chú thích                                             | 6,5:1 trên trắng                                                |
| **Viền**                |                | \#EADFD3          | Viền thẻ 1px                                                     |                                                                   |
| **Xám ấm**             |                | \#F3EEE8          | Nền nhãn trung tính, rãnh thanh tiến độ                     |                                                                   |
| **Xanh bảng**           |                | \#1F5A44          | Khung video kiểu bảng lớp học                                  | Chữ phấn \#F6F3E7 đạt 7,3:1                                   |
| **Đỏ**                 |                | \#DC2626          | Dưới 50%, quá hạn, lỗi. Nhạt \#FEECEC, đậm \#B42318        | Chữ trắng 4,8:1                                                 |
| **Vàng**                |                | \#FACC15          | Từ 65%, dấu đánh dấu câu. Nhạt \#FEF9DC, đậm \#8A6100     | Chữ mực 11:1                                                    |
| **Xanh lá**             |                | \#15803D          | Từ 80%, đã học, đã trả lời. Nhạt \#E7F6EC, đậm \#166534 | Chữ trắng 5,0:1                                                 |
| **Mực đỏ chấm bài** |                | \#D11A1A          | Điểm khoanh tròn, lời phê                                     | 5,4:1 trên trắng                                                |

- Cam là màu thương hiệu và màu của hành động. Đỏ, vàng, xanh lá chỉ dùng để báo trạng thái, không dùng trang trí.
- Tỉ lệ dùng: khoảng 70% trắng và nền nhạt, 20% cam, 10% mực và màu trạng thái.
- Giao diện chỉ có một chế độ sáng, đúng yêu cầu nền cam trắng.
- Cam \#EA580C chữ trắng thường gặp ở các giao diện cam chỉ đạt tương phản 3,56:1, không qua chuẩn 4,5:1. Vì vậy nền cam ở đây dùng chữ mực nâu.

## 7.2. Chữ

| **Vai trò** | **Phông** | **Cỡ và độ đậm**                                                                                                  | **Ghi chú**                                                                                   |
| ------------------ | ---------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Tiêu đề         | Baloo 2          | Tiêu đề trang 26 đến 34px, đậm 800. Tiêu đề phần 22px, đậm 700. Tiêu đề thẻ 18px, đậm 700. Dãn dòng 1,25 | Nét bo tròn, hợp với mèo Abu. Đủ dấu tiếng Việt                                            |
| Chữ thường      | Be Vietnam Pro   | 16px, dãn dòng 1,55. Chữ phụ 14px. Nhãn 13px                                                                             | Thiết kế riêng cho tiếng Việt. Số trong bảng và đồng hồ dùng chữ số đều chiều rộng |
| Đề thi           | Times New Roman  | 19px, dãn dòng 1,6                                                                                                          | Đúng thể thức đề thi giấy                                                                     |
| Chữ viết tay     | Patrick Hand     | Điểm khoanh đỏ 46px. Lời phê 20px. Chữ phấn trên bảng                                                               | Chỉ dùng cho điểm, lời phê và chữ phấn                                                      |
| Công thức toán  | KaTeX            | Theo cỡ chữ xung quanh                                                                                                      | Dùng khi lập trình. Trong hình, công thức viết bằng kí tự thường                         |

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

| **Bề rộng màn hình**     | **Bố cục**                                                                                                                                                                           |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Từ 1024px, máy tính             | Thanh trên, cột trái 264px, nội dung tối đa 1120px. Trang chủ lưới 2×2. Khoá học hai cột: video và danh sách bài 360px. Phòng thi hai cột: bảng câu hỏi 250px và đề. |
| 720 đến 1023px, máy tính bảng | Bỏ cột trái, dùng thanh đáy 5 mục. Trang chủ vẫn 2×2. Khoá học, phòng thi, thanh toán về một cột.                                                                           |
| Dưới 720px, điện thoại        | Mọi thứ một cột. Bốn ô xếp dọc. Tên mục ở thanh trên rút gọn. Lề hai bên 16px.                                                                                               |
| Dưới 480px                       | Ẩn chữ logo, chỉ còn đầu mèo.                                                                                                                                                         |

Người thiết kế lấy 1440px và 390px làm hai khung chuẩn để vẽ.

## 7.5. Thành phần giao diện và các trạng thái cần vẽ

| **Thành phần**  | **Biến thể**                                | **Trạng thái**                                                                            |
| ----------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Nút                    | Chính nền cam, phụ nền trắng, nhỏ, dạng chữ | Thường, di chuột, bấm, tiêu điểm, vô hiệu, đang bật                                    |
| Nhãn trạng thái      | Cam, xanh, đỏ, vàng, xám, mực ("Mới")         | Có hoặc không có biểu tượng                                                                |
| Thẻ                    | Thường; nhấn (viền mực và bóng cứng)        |                                                                                                   |
| Ô trang chủ           | Cam cho nội dung, trắng cho lối tắt             | Thường, di chuột, bấm, tiêu điểm                                                           |
| Ô tìm kiếm           | Lớn ở chọn trường, vừa ở kho đề            | Rỗng, đang gõ, không có kết quả                                                            |
| Dòng bài giảng       | Video dài, video ngắn                             | Đã học, đang xem, chưa xem, khoá                                                            |
| Khung video             |                                                     | Chưa phát, đang phát, tạm dừng, lỗi mạng, bị khoá                                       |
| Câu hỏi và trả lời | Của mình, của bạn khác                         | Chờ giải đáp, đã trả lời, có tệp đính kèm                                            |
| Thẻ đợt thi          |                                                     | Sắp mở, đang mở, đang làm, đã nộp, đã có điểm, khoá vì học phí                  |
| Đồng hồ thi          |                                                     | Bình thường, 5 phút cuối, 10 phút tải bài                                                 |
| Ô số câu hỏi        |                                                     | Chưa có bài, đã tải bài, đánh dấu, vừa có bài vừa đánh dấu                       |
| Phiếu báo điểm      | Bốn màu                                           | Có hoặc không có lời phê; chạm trần 100%                                                  |
| Thanh đo tỉ lệ       |                                                     | Kim ở 0, ở giữa, ở 100                                                                        |
| Hộp thoại             | Thường, rộng, khoá (hết giờ)                  |                                                                                                   |
| Thông báo nổi        |                                                     | Thành công; lỗi kèm cách sửa                                                                |
| Thanh 20 ngày          |                                                     | Trong hạn, quá hạn, đã đủ                                                                  |
| Trạng thái rỗng      | Có mèo Abu                                        | Chưa có điểm, chưa có câu hỏi, không tìm thấy trường, không có đề khớp bộ lọc |

## 7.6. Mèo Abu

![1797387511245](image/system_version2/1797387511245.png)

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

# 8. Ghi chú kỹ thuật cho người lập trình

## 8.1. Kiến trúc gợi ý

Đây là gợi ý. Người lập trình có thể đổi sang công nghệ tương đương.

| **Thành phần**    | **Gợi ý**                                                                               | **Lý do**                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Giao diện web            | Next.js, TypeScript, KaTeX                                                                      | Trang danh mục trường và kho đề cần tìm thấy trên Google. Công thức toán hiển thị chuẩn |
| Máy chủ và API         | NestJS hoặc tương đương                                                                   | Phân quyền rõ, dễ nhận tín hiệu ngân hàng và chạy việc hẹn giờ nhắc 20 ngày             |
| Dữ liệu                 | PostgreSQL và Redis                                                                            | Giao dịch học phí cần toàn vẹn. Redis giữ đồng hồ thi và khoá một luồng video             |
| Video                     | Dịch vụ phát video riêng có HLS, đường dẫn kí, khoá tên miền                       | Bắt buộc tách khỏi máy chủ web                                                                    |
| Lưu tệp                 | Kho đối tượng kiểu S3                                                                      | PDF đề, ảnh hỏi đáp, ảnh bài làm, file chấm                                                   |
| Học phí và thông báo | Chuyển khoản qua mã QR có đối soát tự động; email; Zalo; kênh đẩy thời gian thực | Mở khoá trong một phút. Thông báo điểm hiện tức thì                                          |

## 8.2. Những điểm cần có trong mô hình dữ liệu

| **Phần dữ liệu**  | **Cần có**                                                                                                                                                                                              | **Phục vụ**                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Người dùng              | Họ tên, số điện thoại, email, vai trò; trạng thái học phí (chưa đóng, đợt 1, đủ); ngày kích hoạt đợt 1, hạn đợt 2; trường mục tiêu và nội dung đang ôn                        | Phân quyền, đếm 20 ngày, mục tiêu của học sinh         |
| Thiết bị                 | Người dùng, mã thiết bị, lần dùng gần nhất; khoá "một luồng video" giữ trong bộ nhớ đệm                                                                                                       | Hai thiết bị, một luồng video                               |
| Trường và tỉnh, thành | Tên, tên không dấu, tên viết tắt, tỉnh thành, loại (trường chuyên hoặc tỉnh thành), điểm mốc riêng nếu có                                                                                 | Tìm "ams". Toán thường chọn theo tỉnh. Mốc theo trường |
| Khoá học và bài giảng | Một bài giảng thuộc được nhiều khoá qua bảng nối; bảng nối giữ thứ tự và đợt mở khoá. Bài giảng có loại (video dài, video ngắn AI), thời lượng, cờ học thử                     | Một video dùng cho nhiều trường, không phải nhân bản   |
| Tiến độ học            | Số giây đã xem, đã học hay chưa, lần xem gần nhất                                                                                                                                                    | Nhớ vị trí. 85% là đã học                                |
| Hỏi đáp                 | Bài giảng, người hỏi, nội dung, tệp đính kèm, mốc thời gian video, trạng thái, người trả lời                                                                                                  | Hộp thư hỏi đáp cuối tuần                                |
| Đợt thi thử             | Nội dung ôn, đợt, hệ số, điểm mốc, giờ mở, giờ đóng, thời lượng, số phút tải bài, ngày hẹn trả điểm, tệp đề                                                                        | Ba đợt, hệ số 0,8; 0,9; 1,0                                 |
| Bài nộp                  | Giờ bắt đầu, giờ nộp, câu đánh dấu, tệp theo từng câu, tự thu hay không; điểm kiểu số thập phân 2 chữ số, tỉ lệ đỗ, file chấm, lời phê, người chấm, đã xem thông báo chưa | Tính bằng số nguyên. Nộp theo câu. Thông báo kết quả  |
| Mã tải ảnh              | Mã dùng một lần, bài nộp, số câu, hạn dùng                                                                                                                                                            | Quét QR chụp bài                                             |
| Phúc khảo                | Bài nộp, lý do, trạng thái, người xử lý                                                                                                                                                                | Phúc khảo                                                     |
| Cấu hình tỉ lệ đỗ    | Ngưỡng, màu, nhãn, mẫu câu theo nội dung ôn                                                                                                                                                             | Sửa được mà không lập trình lại                        |
| Học phí                  | Đợt, số tiền, cách trả, mã giao dịch, trạng thái, ngày trả, hạn đợt 2                                                                                                                            | Đối soát. Quy tắc 20 ngày                                  |
| Kho đề                   | Tiêu đề, trường, tỉnh thành, năm, loại đề, tệp đề, tệp lời giải, ngày thêm                                                                                                                   | Nhãn Mới trong 7 ngày                                        |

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

# 9. Việc cần chủ dự án chốt

Toàn bộ 16 mục dưới đây đã được chủ dự án chốt ngày 2026-12-16 (đồng bộ với `docs/specs/current-vs-v2-gap-analysis.md` và `.planning/REQUIREMENTS.md`).

| **\#** | **Câu hỏi**                                                                   | **Phương án mặc định trong bản thảo**                          | **Quyết định của chủ dự án** |
| ------------ | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------- |
| 1            | Nội dung 4 ô trang chủ                                                             | Hai ô nội dung và hai ô lối tắt (thi thử, kho đề)                   | **Đồng ý mặc định** (2 ô nội dung vào 10 + 2 ô lối tắt; thêm nút nổi Hỗ trợ Zalo/FB) |
| 2            | Học phí từng đợt. Có cho đóng đủ một lần không                           | 2.000.000đ mỗi đợt. Có cho đóng đủ một lần                        | **Đồng ý mặc định** (lưu giá đợt & hạn 20 ngày trong cấu hình admin) |
| 3            | Một tài khoản dùng trong phạm vi nào                                            | Cả hai nội dung, mọi trường, đổi trường mục tiêu tự do           | **Đồng ý mặc định** (cả 2 nội dung, mọi trường/tỉnh, đổi trường tự do) |
| 4            | Quá hạn 20 ngày chưa đóng đợt 2                                               | Giữ nửa đã mở. Tạm khoá nửa sau và thi thử                         | **Đồng ý mặc định** (+ admin gia hạn tay ngày hết hạn cho từng học sinh) |
| 5            | Tài khoản mới đóng đợt 1 có được thi thử không                           | Có, nếu còn trong hạn 20 ngày                                           | **Đồng ý mặc định** (đơn giản theo bản 2) |
| 6            | Hình thức thi thử                                                                  | Tự luận, 150 phút, 5 câu, chụp bài để nộp                           | **Giữ tự luận + nộp ảnh/QR + 10p**, nhưng **không cố định 150 phút** (admin/GV cấu hình số phút, số câu) |
| 7            | Có tách đề thi thử theo hai nội dung không. Thời gian bài Toán điều kiện | Có tách. Hình minh hoạ mới vẽ đề Chuyên Toán                       | **Có tách** (*Chuyên Toán* / *Toán điều kiện*); thời gian từng đợt do admin/GV tự cấu hình |
| 8            | Khung giờ mở mỗi đợt                                                             | 08:00 thứ Bảy đến 22:00 Chủ nhật. Mỗi người một lần               | **Không cố định 3 đợt/khung giờ cứng**: admin/GV chủ động tạo đợt & cấu hình giờ mở–đóng; mỗi người 1 lượt |
| 9            | Mốc 7 điểm dùng chung hay theo trường                                           | Dùng chung 7,0. Cho phép đặt riêng từng trường                       | **Đồng ý mặc định** (dùng chung 7,0; có ô tuỳ chọn đặt riêng trên từng trường) |
| 10           | Toán thường chọn theo tỉnh, thành thay vì theo trường                        | Có                                                                          | **Đồng ý mặc định** (kèm địa giới hành chính hiện hành) |
| 11           | Kho đề: ai được xem                                                              | Ai cũng xem đề. Lời giải và tải PDF dành cho học viên              | **Đồng ý mặc định** (học viên đã đóng học phí mới tải PDF & xem lời giải) |
| 12           | Mèo Abu: tệp gốc và quyền sử dụng                                              | Dùng bản vẽ thay thế cho tới khi có tệp gốc                          | **Tự vẽ SVG hoàn chỉnh 5 biểu cảm theo phong cách bản 2 và xuất WebP** (Phase 32) |
| 13           | Tên thương hiệu, logo, thông tin ngân hàng, kênh Zalo hỗ trợ                | "Toán Abu" là tên tạm. Các ô ngân hàng đang để trống             | **Chốt tạm tên "Toán Abu"** (config tập trung); Zalo/Facebook/ngân hàng cấu hình trong admin trước go-live |
| 14           | Cách nhận học phí                                                                 | Chuyển khoản qua mã QR, tự đối soát. Quản trị duyệt tay khi cần   | **VietQR + webhook SePay** (Supabase Edge Function) + duyệt tay dự phòng *(chốt flow & design chi tiết trước Phase 31)* |
| 15           | Quy mô: số giờ video, số học sinh thi cùng lúc                                 | Thiết kế cho 500 đến 1.000 học sinh thi cùng lúc                      | **Giữ mục tiêu 500–1.000 HS thi cùng lúc** (tối ưu vận hành ở v5.0) |
| 16           | Cam kết trả lời hỏi đáp                                                         | Câu gửi trước 12:00 thứ Sáu được trả lời trước 22:00 Chủ nhật | **Không ràng buộc mốc cuối tuần**: giảng viên trả lời lúc nào rảnh; nhãn `Chờ trả lời` / `Đã trả lời` |

# 10. Xác nhận

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr>
<th><strong>Chủ dự án duyệt bản thảo</strong></th>
<th><strong>Người thiết kế và lập trình tiếp nhận</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><p>Họ tên: ...........................................................</p>
<p>Ngày duyệt: ...... / ...... / ............</p>
<p>Chữ kí:</p></td>
<td><p>Họ tên: ...........................................................</p>
<p>Ngày tiếp nhận: ...... / ...... / ............</p>
<p>Chữ kí:</p></td>
</tr>
</tbody>
</table>

# Phụ lục. Khác gì so với bản 1.0

Phần này dành cho chủ dự án và những ai đã đọc bản 1.0 cùng mã tài liệu. Người mới nhận tài liệu có thể bỏ qua.

## A.1. Những điểm giữ nguyên từ bản 1.0

- Bao đủ năm nhóm yêu cầu gốc và đã tách yêu cầu gốc với đề xuất kỹ thuật.
- Có mã chức năng, độ ưu tiên, tiêu chí nghiệm thu, mô hình dữ liệu, API và yêu cầu phi chức năng. Đủ để bên lập trình báo giá.
- Đã thấy trước ba lỗi logic: khoảng trống màu 50--65%, tỉ lệ vượt 100%, và mất bài nếu khoá cứng lúc hết giờ.
- Đã đề xuất hộp thư hỏi đáp tập trung cho trợ giảng và bộ bảo vệ video.

## A.2. Mười sáu điểm đã sửa hoặc đang chờ chốt

| **\#** | **Trong bản 1.0**                                                                                                                                                 | **Hậu quả nếu để nguyên**                                                                                                 | **Bản này xử lý thế nào**                                                                                                  | **Trạng thái**                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1            | Tiêu chí làm tròn nước đôi: "62,9% hoặc 62,8%".                                                                                                                 | Không kiểm thử được. Hai lập trình viên ra hai kết quả, lệch với ví dụ của chủ dự án.                              | Cắt bỏ sau một chữ số thập phân. 5,5 điểm, hệ số 0,8 ra 62,8%. Mục 5.1.                                                    | **Đã xử lý**                                                 |
| 2            | Công thức tính bằng số thực.                                                                                                                                       | 5,6 điểm nhân hệ số 1,0 đáng ra 80,0% nhưng máy tính ra 79,9%: sai màu, vàng thay vì xanh.                               | Quy tắc tính bằng số nguyên, kèm 12 ca kiểm thử ở biên. Mục 5.1.                                                            | **Đã xử lý**                                                 |
| 3            | "Một phiên đăng nhập" mâu thuẫn với việc học sinh dùng máy tính để thi và điện thoại để chụp bài.                                                 | Đăng nhập điện thoại để chụp bài thì máy tính bị đá khỏi phòng thi giữa giờ.                                      | Một luồng video cùng lúc, tối đa hai thiết bị. Thêm quét QR chụp bài, không cần đăng nhập lại. Mục 5.6.             | **Đã xử lý**                                                 |
| 4            | Màu \#EA580C vừa là màu nút bấm vừa là màu ngưỡng 50--65%. "Vàng" \#D97706 thực chất là cam nâu.                                                         | Lẫn nghĩa. Đỏ, cam, cam nâu đứng cạnh nhau rất khó phân biệt, nhất là với người mù màu.                            | Bảng màu mới. Mỗi ngưỡng có nhãn chữ, biểu cảm mèo và vị trí trên thanh đo. Mục 5.2 và mục 7.1.                    | **Đã xử lý**                                                 |
| 5            | Cam kết đạt chuẩn tương phản AA nhưng chữ trắng trên \#EA580C chỉ đạt 3,56:1, trên \#D97706 đạt 3,19:1, trên \#16A34A đạt 3,30:1. Chuẩn cần 4,5:1. | Chữ trên nút và trên thông báo khó đọc, không qua được kiểm tra tiếp cận.                                            | Nền cam và vàng dùng chữ mực nâu. Đỏ và xanh đổi sắc độ để chữ trắng đạt 4,8:1 và 5,0:1. Mục 7.1.               | **Đã xử lý**                                                 |
| 6            | Trang chủ còn để trống ô 3 và ô 4, ghi "chốt ở Phần 7".                                                                                                       | Nhà thiết kế không vẽ được trang quan trọng nhất.                                                                           | Hai ô cam cho hai nội dung, hai ô trắng là lối tắt thi thử và kho đề. Mục 4.2.                                             | **Đã chốt (2026-12-16)**                                    |
| 7            | Chưa có số tiền từng đợt và phương án đóng đủ một lần.                                                                                                  | Không làm được trang thanh toán và đối soát.                                                                                | Mặc định 2.000.000đ mỗi đợt (cho phép đóng đủ 1 lần), cấu hình trong admin; thu qua VietQR + SePay webhook. Mục 4.12 & 5.4. | **Đã chốt (2026-12-16)**                                    |
| 8            | Quá hạn 20 ngày và quyền thi thử của tài khoản mới đóng đợt 1 còn bỏ ngỏ ngay trong bảng phân quyền.                                                 | Không viết được quy tắc khoá. Dễ tranh cãi với phụ huynh.                                                                  | Trong hạn được thi. Quá hạn giữ nửa đã mở, tạm khoá thi thử và nửa còn lại (+ admin gia hạn tay). Mục 5.4.          | **Đã chốt (2026-12-16)**                                    |
| 9            | Ý "cài đặt mục tiêu cho học sinh" ở yêu cầu số 5 chưa thành tính năng.                                                                                    | Bỏ sót một yêu cầu gốc.                                                                                                         | Màn "Mục tiêu và kết quả": trường mục tiêu, biểu đồ động qua các đợt, điểm cần đạt ở đợt tới. Mục 4.10.          | **Đã xử lý**                                                 |
| 10           | Mô hình dữ liệu gắn mỗi bài giảng vào khoá của một trường.                                                                                                 | Một video dùng cho 20 trường phải nhân bản 20 lần, sửa một bài phải sửa 20 nơi.                                         | Một bài giảng thuộc được nhiều khoá qua bảng nối. Mục 8.2.                                                                 | **Đã xử lý**                                                 |
| 11           | Chưa nói một tài khoản 4 triệu dùng cho một trường, một nội dung hay toàn bộ.                                                                              | Không thiết kế được quyền truy cập. Rủi ro khiếu nại.                                                                      | Một tài khoản đã đóng học phí mở cả hai nội dung, mọi trường/tỉnh, đổi trường mục tiêu tự do.                       | **Đã chốt (2026-12-16)**                                    |
| 12           | Thi thử chưa chốt hình thức nên phòng thi mô tả nước đôi "tải ảnh hoặc chọn đáp án". Thiếu số lượt, khung giờ, hạn trả điểm, phúc khảo.   | Phòng thi không vẽ được dứt khoát. Ngày thi dễ phát sinh tình huống chưa có quy tắc.                                  | Tự luận + nộp ảnh/QR, một lượt, +10p, trả điểm trong 7 ngày; số đợt, khung giờ & số phút do admin/GV cấu hình động. Mục 5.5. | **Đã chốt (2026-12-16)**                                    |
| 13           | Nội dung Toán thường dùng chung khái niệm "danh sách trường".                                                                                                  | Trường không chuyên có hàng nghìn, không liệt kê nổi. Đề vào lớp 10 không chuyên lại do Sở ra chung cho cả tỉnh. | Nội dung thứ hai có hai cách chọn: trường chuyên (Toán điều kiện) hoặc tỉnh, thành (Toán thường). Mục 4.3.          | **Đã chốt (2026-12-16)**                                    |
| 14           | Câu "đỗ chuyên" dùng cho mọi học sinh. Tỉ lệ 100% dễ bị hiểu là cam kết.                                                                                   | Sai nghĩa với học sinh Toán thường. Rủi ro khiếu nại kiểu "báo 100% mà vẫn trượt".                                     | Mẫu câu theo nội dung ôn. Dòng chú thích "chỉ số ước tính" cố định dưới mỗi thông báo.                             | **Đã xử lý**                                                 |
| 15           | Hệ số làm tỉ lệ tự tăng: giữ nguyên 6 điểm, tỉ lệ đi từ 68,5% lên 77,1% rồi 85,7%. Mốc 7 điểm dùng chung cho mọi trường.                         | Học sinh tưởng mình tiến bộ dù điểm không đổi. Mốc 7 quá dễ với trường tốp đầu, quá khó với trường khác.   | Giữ nguyên công thức gốc. Hiện rõ phép tính và hệ số trên thông báo. Mặc định mốc 7,0, đặt lại được theo từng trường. | **Đã chốt (2026-12-16)**                                    |
| 16           | Yêu cầu gốc là "mèo Abu giống bản gốc", bản 1.0 lại ghi "thiết kế mascot độc quyền".                                                                      | Nếu Abu thuộc bên khác, dùng để kinh doanh là rủi ro pháp lý. Nếu là của chủ dự án, người làm cần tệp gốc.     | Giữ phong cách bản 2; tự vẽ hoàn chỉnh 5 biểu cảm bằng SVG và xuất sang WebP tối ưu trong Phase 32. Mục 7.6.    | **Đã chốt (2026-12-16)**                                    |

## A.3. Những bổ sung nhỏ

- Trạng thái rỗng, lỗi tải tệp có hướng dẫn sửa, hộp xác nhận trước khi nộp, màn "Đã nộp, chờ chấm".
- Gắn mốc thời gian của video vào câu hỏi. Trang "Câu hỏi của tôi" gom mọi câu đã hỏi.
- Lời phê của tổ chấm hiện ngay trên thông báo. Nút yêu cầu phúc khảo.
- Tổ chấm thấy trước tỉ lệ đỗ ngay khi gõ điểm. Điểm sai bước 0,25 bị chặn.
- Nhắc "còn 5 phút", tự lưu nháp, phóng to và thu nhỏ chữ đề.
- Tìm trường không dấu và viết tắt. Không có trường thì học khoá chung hoặc đề xuất thêm trường.
