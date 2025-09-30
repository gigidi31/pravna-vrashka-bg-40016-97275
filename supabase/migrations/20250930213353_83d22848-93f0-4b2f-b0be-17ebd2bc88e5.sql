-- Fix the overly permissive third policy
-- Remove the policy that still exposes all client data
DROP POLICY IF EXISTS "Authenticated users can view public profile info" ON public.profiles;

-- The remaining two policies are sufficient:
-- 1. "Users can view own profile" - users see their own complete profile
-- 2. "Lawyer profiles are publicly viewable" - lawyers are public professionals

-- Update the security comment
COMMENT ON TABLE public.profiles IS 
'Secure access model:
- Users can view their own complete profile (all fields)
- Lawyer profiles are publicly viewable (they are public professionals listing their services)
- Client profiles are private - only visible to the profile owner
- For reviews: The application queries only full_name from client profiles via joins
- Client email and phone numbers are protected and only visible to the profile owner';
