-- Fix security vulnerabilities (Part 1: Database)

-- 1. Update RLS policies to protect sensitive lawyer data
-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Lawyer profiles are publicly viewable" ON public.profiles;

-- Create more restrictive policies
CREATE POLICY "Lawyers can view basic public info"
ON public.profiles FOR SELECT
USING (
  user_type = 'lawyer' 
  AND auth.uid() IS NOT NULL
);

-- Clients in conversations can see basic info of their lawyers
CREATE POLICY "Clients can view their lawyer basic info"
ON public.profiles FOR SELECT
USING (
  user_type = 'lawyer'
  AND EXISTS (
    SELECT 1 FROM public.conversations
    WHERE conversations.lawyer_id = profiles.id
    AND conversations.client_id = auth.uid()
  )
);

-- 2. Fix database functions to set search_path (prevents search path injection attacks)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, user_type)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'user_type', 'client')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql 
SECURITY DEFINER
SET search_path = public;

CREATE OR REPLACE FUNCTION public.update_lawyer_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.lawyer_details
  SET 
    average_rating = (
      SELECT AVG(rating)::NUMERIC(3,2)
      FROM public.reviews
      WHERE lawyer_id = COALESCE(NEW.lawyer_id, OLD.lawyer_id)
    ),
    total_reviews = (
      SELECT COUNT(*)
      FROM public.reviews
      WHERE lawyer_id = COALESCE(NEW.lawyer_id, OLD.lawyer_id)
    )
  WHERE profile_id = COALESCE(NEW.lawyer_id, OLD.lawyer_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql 
SECURITY DEFINER
SET search_path = public;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql
SET search_path = public;

-- 3. Add indexes for better performance on security-critical queries
CREATE INDEX IF NOT EXISTS idx_profiles_user_type ON public.profiles(user_type);
CREATE INDEX IF NOT EXISTS idx_conversations_client_lawyer ON public.conversations(client_id, lawyer_id);
CREATE INDEX IF NOT EXISTS idx_reviews_lawyer_client ON public.reviews(lawyer_id, client_id);