-- Add location and address columns to properties table
ALTER TABLE public.properties 
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS address TEXT;

-- Update existing records if any (optional, but good for consistency)
UPDATE public.properties 
SET location = 'Unknown' 
WHERE location IS NULL;

UPDATE public.properties 
SET address = 'Unknown Address' 
WHERE address IS NULL;
