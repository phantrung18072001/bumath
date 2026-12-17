-- Phase 26 refinement: Server-side accent-insensitive trigram search & pagination for exam_bank_papers
-- Idempotent migration for Supabase Dashboard SQL Editor or CLI.

CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA extensions;

ALTER TABLE public.exam_bank_papers
  ADD COLUMN IF NOT EXISTS search_text TEXT NOT NULL DEFAULT '';

CREATE OR REPLACE FUNCTION public.exam_bank_sync_search_text()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  v_raw TEXT;
BEGIN
  v_raw := concat_ws(' ', NEW.title, NEW.school_name, NEW.province_name, NEW.exam_year::TEXT);
  v_raw := replace(replace(v_raw, 'đ', 'd'), 'Đ', 'D');
  NEW.search_text := trim(regexp_replace(lower(public.unaccent(v_raw)), '\s+', ' ', 'g'));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_exam_bank_sync_search_text ON public.exam_bank_papers;
CREATE TRIGGER trg_exam_bank_sync_search_text
  BEFORE INSERT OR UPDATE OF title, school_name, province_name, exam_year
  ON public.exam_bank_papers
  FOR EACH ROW
  EXECUTE FUNCTION public.exam_bank_sync_search_text();

-- Backfill existing rows
UPDATE public.exam_bank_papers
SET title = title;

CREATE INDEX IF NOT EXISTS idx_exam_bank_papers_search_trgm
  ON public.exam_bank_papers USING gin (search_text extensions.gin_trgm_ops);

-- Recreate view to expose search_text for server-side ILIKE filtering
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
  p.search_text,
  p.created_at,
  p.updated_at
FROM public.exam_bank_papers p
WHERE p.is_published = true
   OR public.get_my_role() IN ('admin', 'teacher');

GRANT SELECT ON public.exam_bank_papers_view TO anon, authenticated;
