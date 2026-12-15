# Requirements: BuMath LMS v3.0

**Defined:** 2026-05-03
**Core Value:** Học sinh có thể tự học theo tiến độ và nhận phản hồi cụ thể từ giảng viên trên từng bài làm

## v3.0 Requirements

### Audit

- [x] **AUDIT-01**: Admin/dev có thể thấy và fix toàn bộ button/link chưa có URL hoặc dẫn đến 404 (landing Header + in-scope routes verified)

### Pricing

- [x] **PRICE-01**: Admin có thể tạo và sửa package (tên, giá VND, grade coverage)
- [x] **PRICE-02**: Admin có thể gán package cho học sinh (thay thế enrollment thủ công hiện tại)
- [x] **PRICE-03**: Học sinh chỉ xem được bài học thuộc grade trong package đã được gán
- [x] **PRICE-04**: Landing page hiển thị bảng giá 6 gói (Lớp 7: 1.5M, Lớp 8: 1.5M, Cấp tốc: 2M, Ôn chuyên: 3M, Tứ trụ: 2.5M, Toàn bộ: 4M)
- [x] **PRICE-05**: Học sinh xem được gói đang sở hữu trong trang profile

### Admin UX

- [x] **ADMIN-01**: Admin thêm chuyên đề qua **form inline mở rộng trong sidebar** trên `/quan-tri/khoa-hoc/:courseSlug` (cùng layout với học sinh), không dùng dialog modal, không route con riêng
- [x] **ADMIN-02**: Admin thêm/sửa bài giảng qua **form inline trong sidebar** dưới đúng chuyên đề, không dùng dialog modal, không route con riêng
- [x] **ADMIN-03**: Form inline dùng card/spacing/typography nhất quán với student-side UI (token và class như `bm-clay-card-student`, nền mint)

### Lesson UI

- [x] **LESSON-01**: Trang xem bài học có 3 tab: "Bài giảng", "Chấm bài", "Tài liệu & Kiểm tra"
- [x] **LESSON-02**: Tab "Chấm bài" chứa submission area và grading status (nội dung hiện tại)
- [x] **LESSON-03**: Tab "Tài liệu & Kiểm tra" chứa study materials liên quan và link đến đợt thi thử

### Chat

- [x] **CHAT-01**: Học sinh có thể gửi câu hỏi cho giảng viên trong ngữ cảnh từng bài học cụ thể
- [x] **CHAT-02**: Giảng viên và admin có thể reply và xem toàn bộ tin nhắn theo bài học
- [x] **CHAT-03**: Giảng viên thấy badge thông báo khi có câu hỏi mới chưa trả lời

### Materials

- [x] **MAT-01**: Admin có thể upload tài liệu PDF với category (giữa kỳ, cuối kỳ, vào 10, HSG, chuyên toán) và grade (7/8/9)
- [x] **MAT-02**: Tất cả học sinh đã approved có thể xem và tải tài liệu
- [x] **MAT-03**: Trang tài liệu có filter theo category và grade

### Exam

- [x] **EXAM-01**: Admin có thể tạo đợt thi thử (tên, loại tháng/quý, thời gian bắt đầu/kết thúc)
- [x] **EXAM-02**: Admin có thể thêm câu hỏi vào đợt thi (text/LaTeX và/hoặc ảnh đính kèm) kèm đáp án
- [x] **EXAM-03**: Học sinh thấy danh sách đợt thi đang mở và có thể vào làm bài
- [x] **EXAM-04**: Học sinh chỉ được nộp bài 1 lần mỗi đợt thi
- [x] **EXAM-05**: Học sinh xem được điểm sau khi nộp bài
- [x] **EXAM-06**: Thời hạn nộp bài tính từ `ends_at` trong DB (server-side), không phải local clock

### Navigator

- [x] **NAV-01**: Landing page có section "Ôn thi chuyên toán" với danh sách trường THPT chuyên HCMC (PTNK, CNN, CSP, KHTN và các trường khác)
- [x] **NAV-02**: Học sinh chọn trường mục tiêu → click "Tìm kiếm" → điều hướng đến khóa học phù hợp

### Landing

- [x] **LAND-01**: Landing page giới thiệu Toán 7 (Cơ bản + Nâng cao)
- [x] **LAND-02**: Landing page giới thiệu Toán 8 (Cơ bản + Nâng cao)
- [x] **LAND-03**: Landing page giới thiệu ôn chuyên 9→10: đầy đủ A→Z chuyên đề, bài tập trọng tâm, cấp tốc từ 0→8+, Tứ trụ (PTNK/CNN/CSP/KHTN)

### Video

- [x] **VIDEO-01**: Video YouTube dùng unlisted, `video_url` chỉ trả về cho học sinh có quyền truy cập (RLS), Vercel headers chặn embed từ domain khác
- [x] **VIDEO-02**: VideoPlayer component abstract hoá provider — hỗ trợ YouTube embed và self-hosted URL để dễ swap về sau

## v4 Requirements (Deferred)

### Analytics

- **ANALYTICS-01**: Admin xem thống kê học tập (tỉ lệ hoàn thành, điểm trung bình theo lớp)
- **ANALYTICS-02**: Học sinh xem learning progress tổng hợp theo tuần/tháng

### Notifications

- **NOTIF-01**: Email notification khi bài được chấm (đã deferred từ v1.0)

### Exam Advanced

- **EXAM-ADV-01**: Cho phép làm lại bài thi sau khi hết hạn (admin có thể reset)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Payment gateway tự động (VNPay, Momo) | Enrollment thủ công đủ dùng cho giai đoạn hiện tại |
| Self-hosted video storage v3 | YouTube unlisted + abstract layer đủ; self-host là v4+ |
| Trắc nghiệm tự chấm real-time | Mock exam system đủ phức tạp; auto-grade sau v3 |
| Mobile app (iOS/Android) | Web-first |
| Chat video/audio | Text chat đủ dùng cho hỏi đáp toán |

## Traceability

*(Populated during roadmap creation — v3.0 Phases 14–19)*

| Requirement | Phase | Status |
|-------------|-------|--------|
| AUDIT-01 | Phase 15 | Complete |
| PRICE-01 | Phase 14 | Complete |
| PRICE-02 | Phase 14 | Complete |
| PRICE-03 | Phase 14 | Complete |
| PRICE-04 | Phase 19 | Complete |
| PRICE-05 | Phase 14 | Complete |
| ADMIN-01 | Phase 15 | Complete |
| ADMIN-02 | Phase 15 | Complete |
| ADMIN-03 | Phase 15 | Complete |
| LESSON-01 | Phase 16 | Complete |
| LESSON-02 | Phase 16 | Complete |
| LESSON-03 | Phase 16 | Complete |
| CHAT-01 | Phase 17 | Complete |
| CHAT-02 | Phase 17 | Complete |
| CHAT-03 | Phase 17 | Complete |
| MAT-01 | Phase 16 | Complete |
| MAT-02 | Phase 16 | Complete |
| MAT-03 | Phase 16 | Complete |
| EXAM-01 | Phase 18 | Complete |
| EXAM-02 | Phase 18 | Complete |
| EXAM-03 | Phase 18 | Complete |
| EXAM-04 | Phase 18 | Complete |
| EXAM-05 | Phase 18 | Complete |
| EXAM-06 | Phase 18 | Complete |
| NAV-01 | Phase 19 | Complete |
| NAV-02 | Phase 19 | Complete |
| LAND-01 | Phase 19 | Complete |
| LAND-02 | Phase 19 | Complete |
| LAND-03 | Phase 19 | Complete |
| VIDEO-01 | Phase 14 | Complete |
| VIDEO-02 | Phase 19 | Complete |

**Coverage:**
- v3.0 requirements: 31 total
- Mapped to phases: 31 ✓
- Unmapped: 0 ✓

---
*Requirements defined: 2026-05-03*
*Last updated: 2026-05-03 after initial definition*
