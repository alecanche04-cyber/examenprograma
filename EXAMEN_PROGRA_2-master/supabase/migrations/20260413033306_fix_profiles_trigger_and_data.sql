-- Fix trigger to use a default location if not provided
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, location)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'avatar_url',
    COALESCE(new.raw_user_meta_data->>'location', 'San Francisco, CA')
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    avatar_url = EXCLUDED.avatar_url,
    location = COALESCE(EXCLUDED.location, profiles.location);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Ensure all existing users have a profile
INSERT INTO public.profiles (id, full_name, avatar_url, location)
SELECT 
  id, 
  raw_user_meta_data->>'full_name', 
  raw_user_meta_data->>'avatar_url',
  COALESCE(raw_user_meta_data->>'location', 'San Francisco, CA')
FROM auth.users
ON CONFLICT (id) DO NOTHING;
