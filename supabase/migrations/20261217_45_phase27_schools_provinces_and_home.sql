-- Phase 27: Student Home, Schools & Provinces, Many-to-Many Course Mapping, and School Suggestions
-- Idempotent migration for Supabase Dashboard SQL Editor or CLI.

-- ── 1. Provinces (34 current Vietnam provinces/municipalities) ───────────────
CREATE TABLE IF NOT EXISTS public.provinces (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  region TEXT NOT NULL CHECK (region IN ('north', 'central', 'south')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order SMALLINT NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_provinces_active_region
  ON public.provinces (is_active, region, sort_order);

ALTER TABLE public.provinces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provinces FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_provinces" ON public.provinces;
CREATE POLICY "admin_all_provinces"
  ON public.provinces FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

DROP POLICY IF EXISTS "read_active_provinces" ON public.provinces;
CREATE POLICY "read_active_provinces"
  ON public.provinces FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

INSERT INTO public.provinces (code, name, region, sort_order) VALUES
  ('ha-noi', 'Hà Nội', 'north', 1),
  ('tp-ho-chi-minh', 'TP. Hồ Chí Minh', 'south', 2),
  ('hai-phong', 'Hải Phòng', 'north', 3),
  ('da-nang', 'Đà Nẵng', 'central', 4),
  ('can-tho', 'Cần Thơ', 'south', 5),
  ('hue', 'Huế', 'central', 6),
  ('cao-bang', 'Cao Bằng', 'north', 7),
  ('dien-bien', 'Điện Biên', 'north', 8),
  ('lai-chau', 'Lai Châu', 'north', 9),
  ('lang-son', 'Lạng Sơn', 'north', 10),
  ('nghe-an', 'Nghệ An', 'central', 11),
  ('quang-ninh', 'Quảng Ninh', 'north', 12),
  ('son-la', 'Sơn La', 'north', 13),
  ('thanh-hoa', 'Thanh Hóa', 'central', 14),
  ('ha-tinh', 'Hà Tĩnh', 'central', 15),
  ('tuyen-quang', 'Tuyên Quang', 'north', 16),
  ('lao-cai', 'Lào Cai', 'north', 17),
  ('thai-nguyen', 'Thái Nguyên', 'north', 18),
  ('phu-tho', 'Phú Thọ', 'north', 19),
  ('bac-ninh', 'Bắc Ninh', 'north', 20),
  ('hung-yen', 'Hưng Yên', 'north', 21),
  ('ninh-binh', 'Ninh Bình', 'north', 22),
  ('quang-tri', 'Quảng Trị', 'central', 23),
  ('quang-ngai', 'Quảng Ngãi', 'central', 24),
  ('gia-lai', 'Gia Lai', 'central', 25),
  ('khanh-hoa', 'Khánh Hòa', 'central', 26),
  ('lam-dong', 'Lâm Đồng', 'central', 27),
  ('dak-lak', 'Đắk Lắk', 'central', 28),
  ('dong-nai', 'Đồng Nai', 'south', 29),
  ('tay-ninh', 'Tây Ninh', 'south', 30),
  ('vinh-long', 'Vĩnh Long', 'south', 31),
  ('dong-thap', 'Đồng Tháp', 'south', 32),
  ('ca-mau', 'Cà Mau', 'south', 33),
  ('an-giang', 'An Giang', 'south', 34)
ON CONFLICT (code) DO NOTHING;

-- ── 2. Specialized Schools (22 seeded samples + optional benchmark_score m) ──
CREATE TABLE IF NOT EXISTS public.schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_aliases TEXT[] NOT NULL DEFAULT '{}',
  province_code TEXT NOT NULL REFERENCES public.provinces(code) ON UPDATE CASCADE ON DELETE RESTRICT,
  benchmark_score NUMERIC(4,2) CHECK (benchmark_score IS NULL OR (benchmark_score >= 0 AND benchmark_score <= 10)),
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order SMALLINT NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_schools_active_province
  ON public.schools (is_active, province_code, sort_order);

ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schools FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_schools" ON public.schools;
CREATE POLICY "admin_all_schools"
  ON public.schools FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

DROP POLICY IF EXISTS "read_active_schools" ON public.schools;
CREATE POLICY "read_active_schools"
  ON public.schools FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

INSERT INTO public.schools (slug, name, short_aliases, province_code, benchmark_score, sort_order) VALUES
  ('thpt-chuyen-ha-noi-amsterdam', 'THPT chuyên Hà Nội – Amsterdam', ARRAY['ams', 'amsterdam', 'hna'], 'ha-noi', NULL, 1),
  ('thpt-chuyen-khoa-hoc-tu-nhien', 'THPT chuyên Khoa học Tự nhiên', ARRAY['khtn', 'tong hop', 'hsgs'], 'ha-noi', NULL, 2),
  ('thpt-chuyen-dai-hoc-su-pham', 'THPT chuyên Đại học Sư phạm', ARRAY['csp', 'su pham', 'dhsp'], 'ha-noi', NULL, 3),
  ('thpt-chuyen-nguyen-hue', 'THPT chuyên Nguyễn Huệ', ARRAY['cnh', 'nguyen hue'], 'ha-noi', NULL, 4),
  ('thpt-chuyen-tran-phu-hai-phong', 'THPT chuyên Trần Phú', ARRAY['tran phu', 'tp hp'], 'hai-phong', NULL, 5),
  ('thpt-chuyen-ha-long', 'THPT chuyên Hạ Long', ARRAY['ha long', 'chl'], 'quang-ninh', NULL, 6),
  ('thpt-chuyen-bac-ninh', 'THPT chuyên Bắc Ninh', ARRAY['cbn', 'bac ninh'], 'bac-ninh', NULL, 7),
  ('thpt-chuyen-hung-vuong-phu-tho', 'THPT chuyên Hùng Vương', ARRAY['hung vuong', 'chv'], 'phu-tho', NULL, 8),
  ('thpt-chuyen-thai-nguyen', 'THPT chuyên Thái Nguyên', ARRAY['ctn', 'thai nguyen'], 'thai-nguyen', NULL, 9),
  ('thpt-chuyen-luong-van-tuy', 'THPT chuyên Lương Văn Tụy', ARRAY['lvt', 'luong van tuy'], 'ninh-binh', NULL, 10),
  ('thpt-chuyen-lam-son', 'THPT chuyên Lam Sơn', ARRAY['lam son', 'cls'], 'thanh-hoa', NULL, 11),
  ('thpt-chuyen-phan-boi-chau', 'THPT chuyên Phan Bội Châu', ARRAY['pbc', 'phan boi chau'], 'nghe-an', NULL, 12),
  ('thpt-chuyen-ha-tinh', 'THPT chuyên Hà Tĩnh', ARRAY['cht', 'ha tinh'], 'ha-tinh', NULL, 13),
  ('thpt-chuyen-quoc-hoc-hue', 'THPT chuyên Quốc Học', ARRAY['quoc hoc', 'qhh'], 'hue', NULL, 14),
  ('thpt-chuyen-le-quy-don-da-nang', 'THPT chuyên Lê Quý Đôn (Đà Nẵng)', ARRAY['lqd', 'le quy don', 'dn'], 'da-nang', NULL, 15),
  ('thpt-chuyen-le-quy-don-khanh-hoa', 'THPT chuyên Lê Quý Đôn (Khánh Hòa)', ARRAY['lqd khanh hoa', 'nha trang'], 'khanh-hoa', NULL, 16),
  ('thpt-chuyen-le-hong-phong-tphcm', 'THPT chuyên Lê Hồng Phong', ARRAY['lhp', 'le hong phong', 'hcm'], 'tp-ho-chi-minh', NULL, 17),
  ('pho-thong-nang-khieu-dhqg-tphcm', 'Phổ thông Năng khiếu – ĐHQG TP.HCM', ARRAY['ptnk', 'nang khieu'], 'tp-ho-chi-minh', NULL, 18),
  ('thpt-chuyen-tran-dai-nghia', 'THPT chuyên Trần Đại Nghĩa', ARRAY['tdn', 'tran dai nghia'], 'tp-ho-chi-minh', NULL, 19),
  ('thpt-chuyen-luong-the-vinh-dong-nai', 'THPT chuyên Lương Thế Vinh', ARRAY['ltv', 'luong the vinh'], 'dong-nai', NULL, 20),
  ('thpt-chuyen-ly-tu-trong-can-tho', 'THPT chuyên Lý Tự Trọng', ARRAY['ltt', 'ly tu trong'], 'can-tho', NULL, 21),
  ('thpt-chuyen-nguyen-binh-khiem-vinh-long', 'THPT chuyên Nguyễn Bỉnh Khiêm', ARRAY['nbk', 'nguyen binh khiem'], 'vinh-long', NULL, 22)
ON CONFLICT (slug) DO NOTHING;

-- ── 3. Extend courses with track & is_national_fallback ──────────────────────
ALTER TABLE public.courses
  ADD COLUMN IF NOT EXISTS track TEXT;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'courses_track_check'
      AND conrelid = 'public.courses'::regclass
  ) THEN
    ALTER TABLE public.courses
      ADD CONSTRAINT courses_track_check
      CHECK (track IS NULL OR track IN ('specialized', 'conditional', 'regular'));
  END IF;
END $$;

ALTER TABLE public.courses
  ADD COLUMN IF NOT EXISTS is_national_fallback BOOLEAN NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS idx_courses_national_fallback_per_track
  ON public.courses (track)
  WHERE is_national_fallback = true AND track IS NOT NULL;

-- ── 4. Many-to-Many Course Mapping Tables (D-01) ─────────────────────────────
CREATE TABLE IF NOT EXISTS public.school_courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  track TEXT NOT NULL CHECK (track IN ('specialized', 'conditional')),
  sort_order SMALLINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (school_id, course_id, track)
);

CREATE INDEX IF NOT EXISTS idx_school_courses_school_track
  ON public.school_courses (school_id, track, sort_order);

CREATE INDEX IF NOT EXISTS idx_school_courses_course
  ON public.school_courses (course_id);

ALTER TABLE public.school_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_courses FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_school_courses" ON public.school_courses;
CREATE POLICY "admin_all_school_courses"
  ON public.school_courses FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

DROP POLICY IF EXISTS "read_school_courses" ON public.school_courses;
CREATE POLICY "read_school_courses"
  ON public.school_courses FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS public.province_courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  province_code TEXT NOT NULL REFERENCES public.provinces(code) ON UPDATE CASCADE ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  sort_order SMALLINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (province_code, course_id)
);

CREATE INDEX IF NOT EXISTS idx_province_courses_province
  ON public.province_courses (province_code, sort_order);

CREATE INDEX IF NOT EXISTS idx_province_courses_course
  ON public.province_courses (course_id);

ALTER TABLE public.province_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.province_courses FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_province_courses" ON public.province_courses;
CREATE POLICY "admin_all_province_courses"
  ON public.province_courses FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

DROP POLICY IF EXISTS "read_province_courses" ON public.province_courses;
CREATE POLICY "read_province_courses"
  ON public.province_courses FOR SELECT
  TO anon, authenticated
  USING (true);

-- ── 5. Student School Suggestions (SCHOOL-03) ────────────────────────────────
CREATE TABLE IF NOT EXISTS public.school_suggestions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  school_name TEXT NOT NULL CHECK (char_length(trim(school_name)) >= 2),
  province_code TEXT REFERENCES public.provinces(code) ON UPDATE CASCADE ON DELETE SET NULL,
  province_name TEXT,
  track TEXT CHECK (track IS NULL OR track IN ('specialized', 'conditional', 'regular')),
  note TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'dismissed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_school_suggestions_status_created
  ON public.school_suggestions (status, created_at DESC);

ALTER TABLE public.school_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_suggestions FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_school_suggestions" ON public.school_suggestions;
CREATE POLICY "admin_all_school_suggestions"
  ON public.school_suggestions FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

DROP POLICY IF EXISTS "student_insert_school_suggestions" ON public.school_suggestions;
CREATE POLICY "student_insert_school_suggestions"
  ON public.school_suggestions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "student_read_own_school_suggestions" ON public.school_suggestions;
CREATE POLICY "student_read_own_school_suggestions"
  ON public.school_suggestions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- ── 6. Profile Target FKs & Safe SECURITY DEFINER RPC (D-02) ─────────────────
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS target_school_id UUID REFERENCES public.schools(id) ON DELETE SET NULL;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS target_province_code TEXT REFERENCES public.provinces(code) ON UPDATE CASCADE ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION public.set_student_target(
  p_school_id UUID DEFAULT NULL,
  p_province_code TEXT DEFAULT NULL
)
RETURNS TABLE (
  target_school_id UUID,
  target_province_code TEXT,
  target_school_name TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_school_name TEXT;
  v_school_province TEXT;
  v_province_name TEXT;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_school_id IS NOT NULL THEN
    SELECT s.name, s.province_code
      INTO v_school_name, v_school_province
    FROM public.schools s
    WHERE s.id = p_school_id AND s.is_active = true;

    IF v_school_name IS NULL THEN
      RAISE EXCEPTION 'School not found or inactive';
    END IF;

    UPDATE public.profiles
    SET
      target_school_id = p_school_id,
      target_province_code = v_school_province,
      target_school_name = v_school_name
    WHERE id = v_uid;

    RETURN QUERY SELECT p_school_id, v_school_province, v_school_name;
    RETURN;
  END IF;

  IF p_province_code IS NOT NULL THEN
    SELECT p.name
      INTO v_province_name
    FROM public.provinces p
    WHERE p.code = p_province_code AND p.is_active = true;

    IF v_province_name IS NULL THEN
      RAISE EXCEPTION 'Province not found or inactive';
    END IF;

    UPDATE public.profiles
    SET
      target_school_id = NULL,
      target_province_code = p_province_code,
      target_school_name = 'Toán thường – ' || v_province_name
    WHERE id = v_uid;

    RETURN QUERY SELECT NULL::UUID, p_province_code, ('Toán thường – ' || v_province_name)::TEXT;
    RETURN;
  END IF;

  RAISE EXCEPTION 'Either p_school_id or p_province_code must be provided';
END;
$$;

REVOKE ALL ON FUNCTION public.set_student_target(UUID, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_student_target(UUID, TEXT) TO authenticated;
