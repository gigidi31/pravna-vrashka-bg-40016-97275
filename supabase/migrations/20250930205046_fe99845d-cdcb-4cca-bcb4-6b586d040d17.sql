-- Add storage bucket for lawyer avatars
INSERT INTO storage.buckets (id, name, public) 
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for avatars
CREATE POLICY "Avatar images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'avatars' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'avatars' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own avatar"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'avatars' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Add review responses table
CREATE TABLE IF NOT EXISTS public.review_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID NOT NULL REFERENCES public.reviews(id) ON DELETE CASCADE,
  lawyer_id UUID NOT NULL,
  response TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.review_responses ENABLE ROW LEVEL SECURITY;

-- RLS Policies for review responses
CREATE POLICY "Review responses are viewable by everyone"
ON public.review_responses FOR SELECT
USING (true);

CREATE POLICY "Lawyers can create responses to their reviews"
ON public.review_responses FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.reviews
    WHERE reviews.id = review_responses.review_id
    AND reviews.lawyer_id = auth.uid()
  )
);

CREATE POLICY "Lawyers can update their own responses"
ON public.review_responses FOR UPDATE
USING (lawyer_id = auth.uid());

CREATE POLICY "Lawyers can delete their own responses"
ON public.review_responses FOR DELETE
USING (lawyer_id = auth.uid());

-- Add trigger for updated_at on review_responses
CREATE TRIGGER update_review_responses_updated_at
BEFORE UPDATE ON public.review_responses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();