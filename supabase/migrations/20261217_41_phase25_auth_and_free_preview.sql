-- Phase 25: Auth dual-identifier login RPC & guest free-preview lessons
-- Idempotent migration for Supabase Dashboard SQL Editor or CLI.

-- ── 1. Add is_free_preview column to lessons ───────────────────────────────
ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS is_free_preview BOOLEAN NOT NULL DEFAULT false;

-- ── 2. Recreate lessons_view for anon + authenticated with free-preview ────
-- Definer mode (security_invoker intentionally omitted) with security_barrier=true
-- so guests can preview published free-preview lessons without exposing paid URLs.
DROP VIEW IF EXISTS public.lessons_view;

CREATE VIEW public.lessons_view
  WITH (security_barrier = true)
AS
SELECT
  l.id,
  l.chapter_id,
  l.title,
  l.description,
  l.order_index,
  l.assignment_path,
  l.is_free_preview,
  CASE
    WHEN l.is_free_preview = true
      OR public.has_grade_access(c.target_grade)
    THEN NULLIF(l.video_url, '')
    ELSE NULL
  END AS video_url,
  l.created_at,
  l.updated_at,
  (l.video_url IS NOT NULL AND l.video_url != '') AS has_video
FROM public.lessons l
JOIN public.chapters ch ON ch.id = l.chapter_id
JOIN public.courses c ON c.id = ch.course_id
WHERE c.is_published = true
   OR public.get_my_role() IN ('admin', 'teacher');

GRANT SELECT ON public.lessons_view TO anon, authenticated;

-- ── 3. Resolve login email by normalized Vietnamese phone ──────────────────
CREATE OR REPLACE FUNCTION public.resolve_login_email(p_phone TEXT)
RETURNS TEXT
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_clean TEXT;
  v_normalized TEXT;
  v_email TEXT;
BEGIN
  v_clean := regexp_replace(COALESCE(p_phone, ''), '[\s.\-()]', '', 'g');
  IF v_clean = '' THEN
    RETURN NULL;
  END IF;

  IF left(v_clean, 3) = '+84' THEN
    v_normalized := v_clean;
  ELSIF left(v_clean, 1) = '0' THEN
    v_normalized := '+84' || substring(v_clean FROM 2);
  ELSE
    v_normalized := v_clean;
  END IF;

  SELECT u.email
  INTO v_email
  FROM auth.users u
  JOIN public.profiles p ON p.id = u.id
  WHERE p.phone = v_normalized
     OR p.phone = v_clean
  LIMIT 1;

  RETURN v_email;
END;
$$;

REVOKE ALL ON FUNCTION public.resolve_login_email(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.resolve_login_email(TEXT) TO anon, authenticated;

-- ── 4. Fetch first published free-preview lesson for public trial CTAs ─────
CREATE OR REPLACE FUNCTION public.get_first_free_preview_lesson()
RETURNS TABLE (
  course_slug TEXT,
  lesson_id UUID,
  lesson_title TEXT,
  course_title TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    c.slug AS course_slug,
    l.id AS lesson_id,
    l.title AS lesson_title,
    c.title AS course_title
  FROM public.lessons l
  JOIN public.chapters ch ON ch.id = l.chapter_id
  JOIN public.courses c ON c.id = ch.course_id
  WHERE c.is_published = true
    AND l.is_free_preview = true
    AND l.video_url IS NOT NULL
    AND l.video_url != ''
  ORDER BY c.created_at ASC, ch.order_index ASC, l.order_index ASC
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION public.get_first_free_preview_lesson() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_first_free_preview_lesson() TO anon, authenticated;
