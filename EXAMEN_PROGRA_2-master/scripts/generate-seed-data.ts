import fs from 'fs';
import path from 'path';

const categories = [
  { name: 'House', slug: 'house' },
  { name: 'Apartment', slug: 'apartment' },
  { name: 'Villa', slug: 'villa' },
  { name: 'Penthouse', slug: 'penthouse' }
];

const locations = [
  { city: 'Beverly Hills', state: 'California', lat: 34.0736, lng: -118.4004 },
  { city: 'Downtown', state: 'Vancouver', lat: 49.2827, lng: -123.1207 },
  { city: 'Manhattan', state: 'New York', lat: 40.7831, lng: -73.9712 },
  { city: 'Monaco', state: 'Monaco', lat: 43.7384, lng: 7.4246 },
  { city: 'Santorini', state: 'Greece', lat: 36.3932, lng: 25.4615 },
  { city: 'Hamptons', state: 'New York', lat: 40.8997, lng: -72.3995 },
  { city: 'Bel Air', state: 'California', lat: 34.0833, lng: -118.4478 },
  { city: 'Dubai', state: 'UAE', lat: 25.2048, lng: 55.2708 },
  { city: 'Ibiza', state: 'Spain', lat: 38.9067, lng: 1.4206 },
  { city: 'Aspen', state: 'Colorado', lat: 39.1911, lng: -106.8175 }
];

const amenitiesList = [
  'Swimming Pool', 'Private Gym', 'Home Cinema', 'Wine Cellar', 'Smart Home System',
  'Chef\'s Kitchen', 'Infinity Pool', 'Roof Terrace', 'Private Garden', '24/7 Concierge',
  'Spa & Wellness Center', 'Tennis Court', 'Private Beach Access', 'Ocean View', 'Mountain View'
];

const propertyTitles = [
  'The Glass Pavilion', 'Azure Heights Penthouse', 'Midnight Manor', 'Cerulean Sands Villa',
  'Summit Peak Lodge', 'Elysium Estate', 'The Quartz Residence', 'Sapphire Shore Mansion',
  'Velvet Valley Estate', 'Lumina Lake House', 'The Grand Atrium', 'Horizon Point Villa',
  'Oasis of Serenity', 'Celestial Suite', 'Royal Palm Manor', 'Diamond Head Villa',
  'The Obsidian Loft', 'Ivory Isle Retreat', 'Golden Gate Estate', 'Marquee Mansion',
  'Solstice Sanctuary', 'Radiant Ridge House', 'Emerald Bay Estate', 'The Majestic Loft',
  'Starlight Shores Villa', 'Amber Archway Estate', 'Pearl Peninsula Villa', 'Onyx Orchard Manor',
  'Topaz Terrace Penthouse', 'Coral Cove Retreat'
];

const statuses = ['Exclusive', 'New Arrival', 'Sale', 'Premium'];

const generateImages = (id: number) => {
  return [
    `https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80&id=p${id}_1`,
    `https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&id=p${id}_2`,
    `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80&id=p${id}_3`,
    `https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80&id=p${id}_4`,
    `https://images.unsplash.com/photo-1600607687940-c52af036999c?auto=format&fit=crop&w=800&q=80&id=p${id}_5`
  ];
};

const properties = propertyTitles.map((title, index) => {
  const location = locations[index % locations.length];
  const category = categories[index % categories.length];
  const price = Math.floor(Math.random() * 10000000) + 2000000;
  const bedrooms = Math.floor(Math.random() * 6) + 3;
  const bathrooms = Math.floor(Math.random() * 4) + 3 + (Math.random() > 0.5 ? 0.5 : 0);
  const area = Math.floor(Math.random() * 800) + 200;
  const slug = title.toLowerCase().replace(/ /g, '-');
  const selectedAmenities = amenitiesList.sort(() => 0.5 - Math.random()).slice(0, 5);
  
  return {
    title,
    description: `An exquisite ${category.name.toLowerCase()} located in the heart of ${location.city}. This luxurious property features world-class amenities and stunning views, perfect for the most discerning buyers.`,
    price,
    status: statuses[index % statuses.length],
    bedrooms,
    bathrooms,
    area,
    images: generateImages(index),
    amenities: selectedAmenities,
    latitude: location.lat + (Math.random() - 0.5) * 0.01,
    longitude: location.lng + (Math.random() - 0.5) * 0.01,
    slug,
    category_slug: category.slug
  };
});

const seedData = {
  categories,
  properties
};

const outputDir = path.join(process.cwd(), 'prd', 'resources');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(
  path.join(outputDir, 'seed_data.json'),
  JSON.stringify(seedData, null, 2)
);

console.log('Successfully generated 30 realistic luxury property entries.');
