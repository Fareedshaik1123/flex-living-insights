-- Create properties table
CREATE TABLE public.properties (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  hostaway_id TEXT UNIQUE,
  name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  thumbnail_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create reviews table
CREATE TABLE public.reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES public.properties(id) ON DELETE CASCADE,
  hostaway_review_id TEXT UNIQUE,
  guest_name TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  channel TEXT NOT NULL DEFAULT 'direct',
  review_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_approved BOOLEAN NOT NULL DEFAULT false,
  response_text TEXT,
  categories JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on both tables
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Properties are publicly readable (for the public review page)
CREATE POLICY "Properties are viewable by everyone" 
ON public.properties 
FOR SELECT 
USING (true);

-- Reviews: anyone can read approved reviews (public page)
CREATE POLICY "Approved reviews are viewable by everyone" 
ON public.reviews 
FOR SELECT 
USING (is_approved = true);

-- For the dashboard (will need admin auth later), allow all operations
-- For now, we'll make it simple - all reviews readable for dashboard
CREATE POLICY "All reviews viewable for dashboard" 
ON public.reviews 
FOR SELECT 
USING (true);

-- Allow inserts (for API sync)
CREATE POLICY "Allow review inserts" 
ON public.reviews 
FOR INSERT 
WITH CHECK (true);

-- Allow updates (for approval toggle)
CREATE POLICY "Allow review updates" 
ON public.reviews 
FOR UPDATE 
USING (true);

-- Allow property inserts
CREATE POLICY "Allow property inserts" 
ON public.properties 
FOR INSERT 
WITH CHECK (true);

-- Allow property updates
CREATE POLICY "Allow property updates" 
ON public.properties 
FOR UPDATE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_properties_updated_at
BEFORE UPDATE ON public.properties
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at
BEFORE UPDATE ON public.reviews
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for common queries
CREATE INDEX idx_reviews_property_id ON public.reviews(property_id);
CREATE INDEX idx_reviews_rating ON public.reviews(rating);
CREATE INDEX idx_reviews_channel ON public.reviews(channel);
CREATE INDEX idx_reviews_is_approved ON public.reviews(is_approved);
CREATE INDEX idx_reviews_review_date ON public.reviews(review_date DESC);