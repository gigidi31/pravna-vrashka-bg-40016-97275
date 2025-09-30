-- Allow anyone to view basic lawyer profile info (name and avatar) for public display
CREATE POLICY "Anyone can view lawyer names and avatars"
ON public.profiles
FOR SELECT
USING (user_type = 'lawyer');