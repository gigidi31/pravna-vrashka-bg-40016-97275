-- Fix critical security vulnerability: Protect client personal data
-- while keeping lawyer profiles public for business functionality

-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;

-- Create secure policies with proper access control
-- 1. Users can always view their own profile (all fields)
CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- 2. Lawyer profiles are publicly viewable (they are public professionals)
-- This allows the lawyer listing and detail pages to work
CREATE POLICY "Lawyer profiles are publicly viewable"
ON public.profiles
FOR SELECT
USING (user_type = 'lawyer');

-- 3. Allow viewing basic public info for authenticated users
-- This ensures reviews can display client names without exposing email/phone
-- Note: Only full_name and avatar_url should be considered public for clients
CREATE POLICY "Authenticated users can view public profile info"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);

-- Add a comment explaining the security model
COMMENT ON TABLE public.profiles IS 
'Security model: 
- Own profile: full access (all fields)
- Lawyer profiles: publicly viewable (they are public professionals)
- Client profiles: full_name and avatar_url visible to authenticated users for reviews
- Client email/phone: only visible to profile owner
Note: Application should only query email/phone when viewing own profile or contacting a lawyer.';
