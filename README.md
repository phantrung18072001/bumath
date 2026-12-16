# Toán Abu (BuMath LMS v4.0)

Nền tảng học Toán trực tuyến và luyện thi vào lớp 10 (Chuyên Toán & Toán điều kiện), xây dựng với React, Vite, TypeScript, Tailwind CSS, shadcn/ui và Supabase, triển khai trên Vercel.

## Khởi chạy nhanh

```bash
nvm use
yarn install
cp .env.example .env.local   # điền VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
yarn dev                     # http://localhost:8080
```

## Lệnh chính

| Lệnh | Mục đích |
|---|---|
| `yarn dev` | Chạy dev server (`8080`) |
| `yarn test:fast <file>` | Chạy test đích danh (output gọn, dùng khi đang sửa code) |
| `yarn test` | Chạy toàn bộ Vitest |
| `yarn lint` | Kiểm tra ESLint |
| `yarn ci:local` | Chạy `lint + test + build` trước khi đóng phase hoặc push |
| `yarn build:seo` | Production build + sitemap + prerender (dùng trên Vercel) |
| `yarn audit:api` | Quét các truy vấn Supabase thiếu `.range()`/`.limit()` |
| `yarn audit:bundle:public` | Kiểm tra không rò vendor nặng (như KaTeX) ra trang công khai |

## Tài liệu

- **Bản đồ đặc tả v2 (đọc theo Phase):** `docs/specs/v2/INDEX.md`
- **Tổng hợp chênh lệch & quyết định PO (17 câu):** `docs/specs/current-vs-v2-gap-analysis.md`
- **Sổ tay vận hành & triển khai:** `docs/operations/`
- **Kế hoạch thực thi GSD:** `.planning/ROADMAP.md`, `.planning/REQUIREMENTS.md`, `.planning/STATE.md`
- **Tài liệu lịch sử (v3.0, không nạp vào context mặc định):** `docs/archive/README-v3.md`, `docs/specs/archive/system_version2-full.md`
