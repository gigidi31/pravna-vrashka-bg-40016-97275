-- Allow anyone to view client names who have left reviews (for public review display)
CREATE POLICY "Anyone can view client names in reviews"
ON public.profiles
FOR SELECT
USING (
  user_type = 'client' 
  AND EXISTS (
    SELECT 1 FROM public.reviews 
    WHERE reviews.client_id = profiles.id
  )
);