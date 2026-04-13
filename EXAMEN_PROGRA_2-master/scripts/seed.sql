-- Seed categories
INSERT INTO public.categories (name, slug) VALUES ('House', 'house') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (name, slug) VALUES ('Apartment', 'apartment') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (name, slug) VALUES ('Villa', 'villa') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (name, slug) VALUES ('Penthouse', 'penthouse') ON CONFLICT (slug) DO NOTHING;

-- Seed properties
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'The Glass Pavilion', 'An exquisite house located in the heart of Beverly Hills. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 8423359, 'Exclusive', 8, 6, 311,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p0_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p0_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p0_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p0_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p0_5"]'::jsonb, '["Smart Home System","Tennis Court","Ocean View","Wine Cellar","Chef''s Kitchen"]'::jsonb, 34.07667135684955, -118.39758235818626, 'the-glass-pavilion', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Azure Heights Penthouse', 'An exquisite apartment located in the heart of Downtown. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 2364406, 'New Arrival', 4, 3.5, 283,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p1_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p1_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p1_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p1_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p1_5"]'::jsonb, '["Chef''s Kitchen","Infinity Pool","Ocean View","Smart Home System","Swimming Pool"]'::jsonb, 49.28419158063391, -123.12313559672033, 'azure-heights-penthouse', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Midnight Manor', 'An exquisite villa located in the heart of Manhattan. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 3470706, 'Sale', 6, 3, 571,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p2_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p2_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p2_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p2_4","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"]'::jsonb, '["Mountain View","Private Beach Access","Roof Terrace","Smart Home System","Wine Cellar"]'::jsonb, 40.787656412773295, -73.96746833663684, 'midnight-manor', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Cerulean Sands Villa', 'An exquisite penthouse located in the heart of Monaco. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 3897888, 'Premium', 6, 6.5, 470,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p3_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p3_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p3_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p3_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p3_5"]'::jsonb, '["Swimming Pool","Private Gym","Wine Cellar","Roof Terrace","Infinity Pool"]'::jsonb, 43.73902600824002, 7.426372458897042, 'cerulean-sands-villa', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Summit Peak Lodge', 'An exquisite house located in the heart of Santorini. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 11438938, 'Exclusive', 5, 6, 482,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p4_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p4_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p4_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p4_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p4_5"]'::jsonb, '["Private Garden","Chef''s Kitchen","Wine Cellar","Mountain View","Tennis Court"]'::jsonb, 36.3907648359062, 25.45808615996255, 'summit-peak-lodge', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Elysium Estate', 'An exquisite apartment located in the heart of Hamptons. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 5954043, 'New Arrival', 6, 6.5, 339,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p5_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p5_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p5_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p5_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p5_5"]'::jsonb, '["Wine Cellar","Ocean View","Private Garden","Private Beach Access","Spa & Wellness Center"]'::jsonb, 40.896768641939076, -72.39598184928026, 'elysium-estate', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'The Quartz Residence', 'An exquisite villa located in the heart of Bel Air. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 10529573, 'Sale', 3, 6.5, 977,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p6_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p6_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p6_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p6_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p6_5"]'::jsonb, '["Private Garden","Swimming Pool","Smart Home System","Home Cinema","Private Beach Access"]'::jsonb, 34.08258115384509, -118.44661664766774, 'the-quartz-residence', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Sapphire Shore Mansion', 'An exquisite penthouse located in the heart of Dubai. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 9891841, 'Premium', 7, 3.5, 355,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p7_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p7_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p7_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p7_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p7_5"]'::jsonb, '["Wine Cellar","Private Garden","Swimming Pool","Private Beach Access","Chef''s Kitchen"]'::jsonb, 25.204833830985116, 55.27076982710343, 'sapphire-shore-mansion', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Velvet Valley Estate', 'An exquisite house located in the heart of Ibiza. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 10531212, 'Exclusive', 7, 6, 928,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p8_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p8_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p8_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p8_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p8_5"]'::jsonb, '["Private Garden","24/7 Concierge","Tennis Court","Ocean View","Infinity Pool"]'::jsonb, 38.91145950377789, 1.4210381751677472, 'velvet-valley-estate', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Lumina Lake House', 'An exquisite apartment located in the heart of Aspen. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 2754890, 'New Arrival', 5, 4, 948,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p9_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p9_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p9_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p9_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p9_5"]'::jsonb, '["Private Beach Access","Swimming Pool","Mountain View","Private Garden","24/7 Concierge"]'::jsonb, 39.18630375048017, -106.81857353664267, 'lumina-lake-house', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'The Grand Atrium', 'An exquisite villa located in the heart of Beverly Hills. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 6533234, 'Sale', 6, 3.5, 848,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p10_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p10_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p10_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p10_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p10_5"]'::jsonb, '["Private Beach Access","Chef''s Kitchen","24/7 Concierge","Smart Home System","Tennis Court"]'::jsonb, 34.07602038991827, -118.40155018399633, 'the-grand-atrium', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Horizon Point Villa', 'An exquisite penthouse located in the heart of Downtown. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 11667235, 'Premium', 7, 6, 261,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p11_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p11_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p11_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p11_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p11_5"]'::jsonb, '["Home Cinema","Swimming Pool","Private Beach Access","Mountain View","Tennis Court"]'::jsonb, 49.28608799629601, -123.11798536277396, 'horizon-point-villa', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Oasis of Serenity', 'An exquisite house located in the heart of Manhattan. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 9642556, 'Exclusive', 7, 6, 940,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p12_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p12_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p12_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p12_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p12_5"]'::jsonb, '["Mountain View","Tennis Court","Chef''s Kitchen","Smart Home System","Roof Terrace"]'::jsonb, 40.78260558411659, -73.9725425134162, 'oasis-of-serenity', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Celestial Suite', 'An exquisite apartment located in the heart of Monaco. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 3924529, 'New Arrival', 8, 5, 251,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p13_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p13_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p13_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p13_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p13_5"]'::jsonb, '["Swimming Pool","24/7 Concierge","Home Cinema","Smart Home System","Ocean View"]'::jsonb, 43.737118793738134, 7.429162726730606, 'celestial-suite', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Royal Palm Manor', 'An exquisite villa located in the heart of Santorini. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 7330858, 'Sale', 5, 5, 237,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p14_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p14_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p14_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p14_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p14_5"]'::jsonb, '["Smart Home System","Ocean View","Swimming Pool","Private Garden","Chef''s Kitchen"]'::jsonb, 36.39014715241125, 25.46596452510633, 'royal-palm-manor', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Diamond Head Villa', 'An exquisite penthouse located in the heart of Hamptons. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 3300417, 'Premium', 3, 6, 602,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p15_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p15_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p15_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p15_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p15_5"]'::jsonb, '["Private Beach Access","Chef''s Kitchen","Ocean View","Tennis Court","24/7 Concierge"]'::jsonb, 40.901247791101646, -72.40173066561447, 'diamond-head-villa', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'The Obsidian Loft', 'An exquisite house located in the heart of Bel Air. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 6562257, 'Exclusive', 7, 4, 720,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p16_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p16_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p16_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p16_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p16_5"]'::jsonb, '["Smart Home System","Private Beach Access","Mountain View","Infinity Pool","Private Gym"]'::jsonb, 34.08305297649301, -118.444738518684, 'the-obsidian-loft', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Ivory Isle Retreat', 'An exquisite apartment located in the heart of Dubai. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 4695496, 'New Arrival', 4, 5.5, 327,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p17_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p17_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p17_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p17_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p17_5"]'::jsonb, '["Ocean View","Private Beach Access","Smart Home System","Home Cinema","24/7 Concierge"]'::jsonb, 25.201873705256624, 55.27279711103957, 'ivory-isle-retreat', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Golden Gate Estate', 'An exquisite villa located in the heart of Ibiza. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 6238141, 'Sale', 7, 4, 681,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p18_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p18_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p18_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p18_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p18_5"]'::jsonb, '["Mountain View","Chef''s Kitchen","Ocean View","Private Garden","Wine Cellar"]'::jsonb, 38.90612687473226, 1.4188579185617345, 'golden-gate-estate', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Marquee Mansion', 'An exquisite penthouse located in the heart of Aspen. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 8318872, 'Premium', 5, 6, 391,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p19_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p19_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p19_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p19_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p19_5"]'::jsonb, '["Spa & Wellness Center","Tennis Court","Swimming Pool","Private Gym","24/7 Concierge"]'::jsonb, 39.189642007347416, -106.8165956787045, 'marquee-mansion', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Solstice Sanctuary', 'An exquisite house located in the heart of Beverly Hills. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 6141975, 'Exclusive', 6, 3.5, 239,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p20_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p20_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p20_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p20_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p20_5"]'::jsonb, '["Mountain View","Private Garden","Wine Cellar","24/7 Concierge","Smart Home System"]'::jsonb, 34.07755802821418, -118.4016610526435, 'solstice-sanctuary', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Radiant Ridge House', 'An exquisite apartment located in the heart of Downtown. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 3327540, 'New Arrival', 5, 5, 351,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p21_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p21_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p21_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p21_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p21_5"]'::jsonb, '["Wine Cellar","Home Cinema","Tennis Court","Private Garden","Private Beach Access"]'::jsonb, 49.278767212284514, -123.11882837245842, 'radiant-ridge-house', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Emerald Bay Estate', 'An exquisite villa located in the heart of Manhattan. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 6545749, 'Sale', 4, 4, 580,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p22_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p22_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p22_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p22_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p22_5"]'::jsonb, '["Tennis Court","Home Cinema","24/7 Concierge","Infinity Pool","Chef''s Kitchen"]'::jsonb, 40.78173952400216, -73.96641218716285, 'emerald-bay-estate', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'The Majestic Loft', 'An exquisite penthouse located in the heart of Monaco. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 6820957, 'Premium', 7, 6, 824,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p23_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p23_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p23_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p23_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p23_5"]'::jsonb, '["24/7 Concierge","Home Cinema","Tennis Court","Private Garden","Mountain View"]'::jsonb, 43.73729597458404, 7.425607430071172, 'the-majestic-loft', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Starlight Shores Villa', 'An exquisite house located in the heart of Santorini. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 7727315, 'Exclusive', 8, 3.5, 267,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p24_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p24_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p24_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p24_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p24_5"]'::jsonb, '["Infinity Pool","Smart Home System","24/7 Concierge","Swimming Pool","Spa & Wellness Center"]'::jsonb, 36.38832174346561, 25.460850452527097, 'starlight-shores-villa', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Amber Archway Estate', 'An exquisite apartment located in the heart of Hamptons. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 4331387, 'New Arrival', 3, 5, 456,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p25_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p25_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p25_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p25_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p25_5"]'::jsonb, '["24/7 Concierge","Smart Home System","Ocean View","Mountain View","Tennis Court"]'::jsonb, 40.9000814862154, -72.40191814243646, 'amber-archway-estate', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Pearl Peninsula Villa', 'An exquisite villa located in the heart of Bel Air. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 8392666, 'Sale', 3, 3.5, 411,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p26_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p26_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p26_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p26_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p26_5"]'::jsonb, '["Smart Home System","Mountain View","Home Cinema","Roof Terrace","Wine Cellar"]'::jsonb, 34.083948720068804, -118.45051589085574, 'pearl-peninsula-villa', (SELECT id FROM public.categories WHERE slug = 'villa')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Onyx Orchard Manor', 'An exquisite penthouse located in the heart of Dubai. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 9436043, 'Premium', 8, 3, 473,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p27_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p27_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p27_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p27_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p27_5"]'::jsonb, '["Swimming Pool","Wine Cellar","Ocean View","Private Garden","Tennis Court"]'::jsonb, 25.20491446768309, 55.268494684421896, 'onyx-orchard-manor', (SELECT id FROM public.categories WHERE slug = 'penthouse')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Topaz Terrace Penthouse', 'An exquisite house located in the heart of Ibiza. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 4933040, 'Exclusive', 6, 4.5, 289,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p28_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p28_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p28_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p28_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p28_5"]'::jsonb, '["24/7 Concierge","Infinity Pool","Private Gym","Swimming Pool","Home Cinema"]'::jsonb, 38.905251600522114, 1.4196947008583047, 'topaz-terrace-penthouse', (SELECT id FROM public.categories WHERE slug = 'house')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    'Coral Cove Retreat', 'An exquisite apartment located in the heart of Aspen. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.', 8901285, 'New Arrival', 5, 4, 552,
    '["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p29_1","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p29_2","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p29_3","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p29_4","https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p29_5"]'::jsonb, '["Chef''s Kitchen","Infinity Pool","Smart Home System","Wine Cellar","Swimming Pool"]'::jsonb, 39.195865983511574, -106.82113076070246, 'coral-cove-retreat', (SELECT id FROM public.categories WHERE slug = 'apartment')
  ) ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    status = EXCLUDED.status,
    bedrooms = EXCLUDED.bedrooms,
    bathrooms = EXCLUDED.bathrooms,
    area = EXCLUDED.area,
    images = EXCLUDED.images,
    amenities = EXCLUDED.amenities,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    category_id = EXCLUDED.category_id,
    updated_at = now();
