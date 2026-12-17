-- Phase 26: Exam Bank (Kho đề thi đặc sắc), Tuition Access Helper, & Score Thresholds
-- Idempotent migration for Supabase Dashboard SQL Editor or CLI.

-- ── 1. Add tuition columns to profiles ───────────────────────────────────────
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS tuition_status TEXT NOT NULL DEFAULT 'free';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'profiles_tuition_status_check'
      AND conrelid = 'public.profiles'::regclass
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_tuition_status_check
      CHECK (tuition_status IN ('free', 'installment_1_active', 'installment_1_overdue', 'paid_full'));
  END IF;
END $$;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS tuition_due_at TIMESTAMPTZ;

-- ── 2. Tuition access helper has_active_tuition() ────────────────────────────
CREATE OR REPLACE FUNCTION public.has_active_tuition()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    public.get_my_role() IN ('admin', 'teacher')
    OR EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND (
          p.tuition_status = 'paid_full'
          OR (
            p.tuition_status = 'installment_1_active'
            AND (p.tuition_due_at IS NULL OR p.tuition_due_at > now())
          )
        )
    )
    -- @deprecated temporary fallback until Phase 31 removes user_packages
    OR EXISTS (
      SELECT 1
      FROM public.user_packages up
      WHERE up.user_id = auth.uid()
    );
$$;

REVOKE ALL ON FUNCTION public.has_active_tuition() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_active_tuition() TO authenticated;

-- ── 3. Exam Bank table & view ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.exam_bank_papers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  school_name TEXT NOT NULL,
  province_code TEXT NOT NULL,
  province_name TEXT NOT NULL,
  exam_year SMALLINT NOT NULL CHECK (exam_year BETWEEN 2010 AND 2100),
  exam_type TEXT NOT NULL CHECK (exam_type IN ('chuyen_toan', 'toan_dieu_kien', 'thi_thu', 'hsg')),
  exam_file_path TEXT NOT NULL,
  solution_file_path TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_exam_bank_papers_published_created
  ON public.exam_bank_papers (is_published, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_exam_bank_papers_province
  ON public.exam_bank_papers (province_code);

CREATE INDEX IF NOT EXISTS idx_exam_bank_papers_type
  ON public.exam_bank_papers (exam_type);

ALTER TABLE public.exam_bank_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_bank_papers FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_exam_bank_papers" ON public.exam_bank_papers;
CREATE POLICY "admin_all_exam_bank_papers"
  ON public.exam_bank_papers FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

DROP POLICY IF EXISTS "teacher_select_exam_bank_papers" ON public.exam_bank_papers;
CREATE POLICY "teacher_select_exam_bank_papers"
  ON public.exam_bank_papers FOR SELECT
  TO authenticated
  USING (public.get_my_role() = 'teacher');

-- Definer view with security_barrier=true: guests & free users can browse published papers
-- and view exam_file_path, while solution_file_path is masked to NULL unless has_active_tuition() is true.
DROP VIEW IF EXISTS public.exam_bank_papers_view;
CREATE VIEW public.exam_bank_papers_view
  WITH (security_barrier = true)
AS
SELECT
  p.id,
  p.title,
  p.school_name,
  p.province_code,
  p.province_name,
  p.exam_year,
  p.exam_type,
  p.exam_file_path,
  CASE
    WHEN public.has_active_tuition() THEN NULLIF(p.solution_file_path, '')
    ELSE NULL
  END AS solution_file_path,
  (p.solution_file_path IS NOT NULL AND p.solution_file_path != '') AS has_solution,
  p.is_published,
  p.created_at,
  p.updated_at
FROM public.exam_bank_papers p
WHERE p.is_published = true
   OR public.get_my_role() IN ('admin', 'teacher');

GRANT SELECT ON public.exam_bank_papers_view TO anon, authenticated;

-- ── 4. Live 7-day new-paper count RPC ────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.count_new_exam_bank_papers()
RETURNS INTEGER
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COUNT(*)::INTEGER
  FROM public.exam_bank_papers
  WHERE is_published = true
    AND created_at >= now() - interval '7 days';
$$;

REVOKE ALL ON FUNCTION public.count_new_exam_bank_papers() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.count_new_exam_bank_papers() TO anon, authenticated;

-- ── 5. Saved Exam Papers (bookmarks) ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.saved_exam_papers (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  paper_id UUID NOT NULL REFERENCES public.exam_bank_papers(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, paper_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_exam_papers_paper_id
  ON public.saved_exam_papers (paper_id);

ALTER TABLE public.saved_exam_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_exam_papers FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "user_select_own_saved_exam_papers" ON public.saved_exam_papers;
CREATE POLICY "user_select_own_saved_exam_papers"
  ON public.saved_exam_papers FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "user_insert_own_saved_exam_papers" ON public.saved_exam_papers;
CREATE POLICY "user_insert_own_saved_exam_papers"
  ON public.saved_exam_papers FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "user_delete_own_saved_exam_papers" ON public.saved_exam_papers;
CREATE POLICY "user_delete_own_saved_exam_papers"
  ON public.saved_exam_papers FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- ── 6. Private Storage buckets & policies ────────────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('exam-bank-papers', 'exam-bank-papers', false),
  ('exam-bank-solutions', 'exam-bank-solutions', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "anon_read_exam_bank_papers_storage" ON storage.objects;
CREATE POLICY "anon_read_exam_bank_papers_storage"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'exam-bank-papers');

DROP POLICY IF EXISTS "admin_write_exam_bank_papers_storage" ON storage.objects;
CREATE POLICY "admin_write_exam_bank_papers_storage"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'exam-bank-papers'
    AND public.get_my_role() = 'admin'
  );

DROP POLICY IF EXISTS "admin_update_exam_bank_papers_storage" ON storage.objects;
CREATE POLICY "admin_update_exam_bank_papers_storage"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'exam-bank-papers'
    AND public.get_my_role() = 'admin'
  )
  WITH CHECK (
    bucket_id = 'exam-bank-papers'
    AND public.get_my_role() = 'admin'
  );

DROP POLICY IF EXISTS "admin_delete_exam_bank_papers_storage" ON storage.objects;
CREATE POLICY "admin_delete_exam_bank_papers_storage"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'exam-bank-papers'
    AND public.get_my_role() = 'admin'
  );

-- Solutions bucket: strictly paid students (has_active_tuition) + admin/teacher; anon & free denied
DROP POLICY IF EXISTS "paid_read_exam_bank_solutions_storage" ON storage.objects;
CREATE POLICY "paid_read_exam_bank_solutions_storage"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'exam-bank-solutions'
    AND public.has_active_tuition()
  );

DROP POLICY IF EXISTS "admin_write_exam_bank_solutions_storage" ON storage.objects;
CREATE POLICY "admin_write_exam_bank_solutions_storage"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'exam-bank-solutions'
    AND public.get_my_role() = 'admin'
  );

DROP POLICY IF EXISTS "admin_update_exam_bank_solutions_storage" ON storage.objects;
CREATE POLICY "admin_update_exam_bank_solutions_storage"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'exam-bank-solutions'
    AND public.get_my_role() = 'admin'
  )
  WITH CHECK (
    bucket_id = 'exam-bank-solutions'
    AND public.get_my_role() = 'admin'
  );

DROP POLICY IF EXISTS "admin_delete_exam_bank_solutions_storage" ON storage.objects;
CREATE POLICY "admin_delete_exam_bank_solutions_storage"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'exam-bank-solutions'
    AND public.get_my_role() = 'admin'
  );

-- ── 7. Score Thresholds & Message Templates (§5.2) ───────────────────────────
CREATE TABLE IF NOT EXISTS public.score_thresholds (
  tier TEXT PRIMARY KEY CHECK (tier IN ('red', 'orange', 'yellow', 'green')),
  sort_order SMALLINT NOT NULL UNIQUE,
  min_ratio NUMERIC(5,2) NOT NULL,
  max_ratio NUMERIC(5,2),
  bg_hex TEXT NOT NULL,
  text_hex TEXT NOT NULL,
  label TEXT NOT NULL,
  abu_expression TEXT NOT NULL CHECK (abu_expression IN ('welcome', 'encourage', 'focus', 'excited', 'celebrate')),
  advice TEXT NOT NULL,
  headline_specialized TEXT NOT NULL,
  headline_regular TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

ALTER TABLE public.score_thresholds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.score_thresholds FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_score_thresholds" ON public.score_thresholds;
CREATE POLICY "public_read_score_thresholds"
  ON public.score_thresholds FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "admin_update_score_thresholds" ON public.score_thresholds;
CREATE POLICY "admin_update_score_thresholds"
  ON public.score_thresholds FOR UPDATE
  TO authenticated
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

INSERT INTO public.score_thresholds (
  tier,
  sort_order,
  min_ratio,
  max_ratio,
  bg_hex,
  text_hex,
  label,
  abu_expression,
  advice,
  headline_specialized,
  headline_regular
)
VALUES
  (
    'red',
    1,
    0,
    50,
    '#DC2626',
    '#FFFFFF',
    'Cần tăng tốc',
    'encourage',
    'Abu tin bạn làm được. Ôn lại ngay các chuyên đề nền tảng, mỗi ngày một ít.',
    'Bạn đang có {ratio}% đỗ chuyên. Cố lên nhé!',
    'Bạn đang có {ratio}% đạt mục tiêu vào lớp 10. Cố lên nhé!'
  ),
  (
    'orange',
    2,
    50,
    65,
    '#FF7A1A',
    '#2A1A0E',
    'Đang tiến bộ',
    'focus',
    'Nền tảng đã khá. Luyện thêm các dạng bài phân loại để bứt lên vùng vàng.',
    'Bạn đang có {ratio}% đỗ chuyên rồi!',
    'Bạn đang có {ratio}% đạt mục tiêu vào lớp 10 rồi!'
  ),
  (
    'yellow',
    3,
    65,
    80,
    '#FACC15',
    '#2A1A0E',
    'Khả quan',
    'excited',
    'Cơ hội đang sáng. Rà kỹ lỗi trình bày để không mất điểm đáng tiếc.',
    'Bạn đang có {ratio}% đỗ chuyên rồi!',
    'Bạn đang có {ratio}% đạt mục tiêu vào lớp 10 rồi!'
  ),
  (
    'green',
    4,
    80,
    NULL,
    '#15803D',
    '#FFFFFF',
    'Rất cao',
    'celebrate',
    'Phong độ rất tốt. Giữ nhịp ôn này đến ngày thi chính thức.',
    'Bạn đang có {ratio}% đỗ chuyên rồi!',
    'Bạn đang có {ratio}% đạt mục tiêu vào lớp 10 rồi!'
  )
ON CONFLICT (tier) DO NOTHING;
