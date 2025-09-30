-- Fix RLS on login_attempts table
ALTER TABLE public.login_attempts ENABLE ROW LEVEL SECURITY;

-- Only system can access login attempts (no user access)
CREATE POLICY "Login attempts are system only"
ON public.login_attempts FOR ALL
USING (false);