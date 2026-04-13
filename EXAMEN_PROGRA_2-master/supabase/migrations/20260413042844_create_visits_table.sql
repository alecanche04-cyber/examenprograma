-- Create visits table
CREATE TABLE IF NOT EXISTS public.visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  visit_date DATE NOT NULL,
  visit_time TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'scheduled', -- e.g., 'scheduled', 'completed', 'cancelled'
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;

-- Visits policies
CREATE POLICY "Users can view their own visits" 
  ON public.visits FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own visits" 
  ON public.visits FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own visits" 
  ON public.visits FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own visits" 
  ON public.visits FOR DELETE 
  USING (auth.uid() = user_id);
