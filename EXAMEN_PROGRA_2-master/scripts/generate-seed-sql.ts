import fs from 'fs';
import path from 'path';

const seedDataPath = path.join(process.cwd(), 'prd', 'resources', 'seed_data.json');
const seedData = JSON.parse(fs.readFileSync(seedDataPath, 'utf8'));

let sql = '-- Seed categories\n';
seedData.categories.forEach((cat: any) => {
  sql += `INSERT INTO public.categories (name, slug) VALUES ('${cat.name}', '${cat.slug}') ON CONFLICT (slug) DO NOTHING;\n`;
});

sql += '\n-- Seed properties\n';
seedData.properties.forEach((prop: any) => {
  // Get category_id from category_slug
  const categorySubquery = `(SELECT id FROM public.categories WHERE slug = '${prop.category_slug}')`;
  
  const imagesJson = JSON.stringify(prop.images).replace(/'/g, "''");
  const amenitiesJson = JSON.stringify(prop.amenities).replace(/'/g, "''");
  const description = prop.description.replace(/'/g, "''");
  const title = prop.title.replace(/'/g, "''");

  sql += `INSERT INTO public.properties (
    title, description, price, status, bedrooms, bathrooms, area, 
    images, amenities, latitude, longitude, slug, category_id
  ) VALUES (
    '${title}', '${description}', ${prop.price}, '${prop.status}', ${prop.bedrooms}, ${prop.bathrooms}, ${prop.area},
    '${imagesJson}'::jsonb, '${amenitiesJson}'::jsonb, ${prop.latitude}, ${prop.longitude}, '${prop.slug}', ${categorySubquery}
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
    updated_at = now();\n`;
});

fs.writeFileSync(path.join(process.cwd(), 'scripts', 'seed.sql'), sql);
console.log('Successfully generated scripts/seed.sql');
