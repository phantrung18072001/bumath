-- Phase 25 follow-up: Enforce unique phone numbers on profiles & pre-signup check RPC

-- 1. Partial unique index on non-empty phones
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_phone_unique
  ON public.profiles (phone)
  WHERE phone <> '';

-- 2. Public boolean check before auth.signUp so duplicate phones get a clear error
CREATE OR REPLACE FUNCTION public.is_phone_registered(p_phone TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean TEXT;
  v_normalized TEXT;
BEGIN
  v_clean := regexp_replace(COALESCE(p_phone, ''), '[\s.\-()]', '', 'g');
  IF v_clean = '' THEN
    RETURN FALSE;
  END IF;

  IF left(v_clean, 3) = '+84' THEN
    v_normalized := v_clean;
  ELSIF left(v_clean, 1) = '0' THEN
    v_normalized := '+84' || substring(v_clean FROM 2);
  ELSE
    v_normalized := v_clean;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE phone = v_normalized
       OR phone = v_clean
  );
END;
$$;

REVOKE ALL ON FUNCTION public.is_phone_registered(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_phone_registered(TEXT) TO anon, authenticated;
