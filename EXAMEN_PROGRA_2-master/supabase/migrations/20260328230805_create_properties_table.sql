-- Create properties table
CREATE TABLE public.properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  status TEXT NOT NULL, -- e.g., 'Sale', 'Rent', 'Exclusive', 'Premium', 'New'
  bedrooms INTEGER,
  bathrooms NUMERIC,
  area NUMERIC, -- in square meters or feet
  images JSONB DEFAULT '[]'::jsonb NOT NULL,
  amenities JSONB DEFAULT '[]'::jsonb NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  slug TEXT UNIQUE NOT NULL,
  category_id UUID, -- Foreign key to categories (to be added in next task)
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Add index on slug for fast lookups
CREATE INDEX idx_properties_slug ON public.properties(slug);

-- Add index on category_id for fast lookups
CREATE INDEX idx_properties_category_id ON public.properties(category_id);

-- Enable RLS (Row Level Security)
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

-- Allow public read access to properties
CREATE POLICY "Allow public read access to properties"
  ON public.properties
  FOR SELECT
  TO public
  USING (true);

-- Function to handle updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to update updated_at
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON public.properties
  FOR EACH ROW
  EXECUTE PROCEDURE handle_updated_at();
