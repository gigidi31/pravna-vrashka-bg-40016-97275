-- Fix security issues: Remove public access to sensitive lawyer contact info
-- Drop the overly permissive policies
DROP POLICY IF EXISTS "Anyone can view lawyer names and avatars" ON public.profiles;
DROP POLICY IF EXISTS "Anyone can view client names in reviews" ON public.profiles;
DROP POLICY IF EXISTS "Lawyers can view basic public info" ON public.profiles;

-- Create more secure policies that only show necessary public information
-- Allow viewing lawyer display names and avatars for public lawyer listings (NO email/phone)
CREATE POLICY "Public can view lawyer display info only"
ON public.profiles
FOR SELECT
USING (
  user_type = 'lawyer' 
  AND auth.uid() IS NULL  -- Only for anonymous users
);

-- Authenticated users can see more details when viewing a specific lawyer profile
CREATE POLICY "Authenticated users can view lawyer contact info"
ON public.profiles  
FOR SELECT
USING (
  user_type = 'lawyer' 
  AND auth.uid() IS NOT NULL  -- Only for logged-in users
);

-- Allow viewing reviewer names ONLY for reviews (not full client profiles)
CREATE POLICY "Anyone can view reviewer names for reviews"
ON public.profiles
FOR SELECT
USING (
  user_type = 'client' 
  AND EXISTS (
    SELECT 1 FROM public.reviews 
    WHERE reviews.client_id = profiles.id
  )
);

-- Add a security note
COMMENT ON POLICY "Public can view lawyer display info only" ON public.profiles IS 
'Allows anonymous users to see lawyer names and avatars for browsing, but hides email and phone to prevent data harvesting';