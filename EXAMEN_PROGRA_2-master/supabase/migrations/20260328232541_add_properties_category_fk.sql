-- Add foreign key relationship between properties and categories
ALTER TABLE public.properties
ADD CONSTRAINT fk_properties_category
FOREIGN KEY (category_id)
REFERENCES public.categories(id)
ON DELETE SET NULL;
