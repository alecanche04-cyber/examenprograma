import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PropertyGallery } from '@/components/PropertyGallery';
import { PropertyHeader } from '@/components/PropertyHeader';
import { PropertyDescription } from '@/components/PropertyDescription';
import { PropertyActions } from '@/components/PropertyActions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Property } from '@/types/property';
import { MapPin } from 'lucide-react';
import Image from 'next/image';

export default async function PropertyDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  
  // Try fetching by slug first, then by id if it's a UUID
  let query = supabase.from('properties').select('*');
  
  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
  
  if (isUUID) {
    query = query.or(`slug.eq.${slug},id.eq.${slug}`);
  } else {
    query = query.eq('slug', slug);
  }

  const { data: propertyData, error } = await query.single();

  if (error || !propertyData) {
    notFound();
    return null;
  }

  // Map database data to Property type
  const property = propertyData as unknown as Property;
  
  // Ensure images is an array (sometimes JSONB can be returned as a string depending on the environment)
  if (typeof property.images === 'string') {
    try {
      property.images = JSON.parse(property.images);
    } catch (e) {
      property.images = [];
    }
  }

  // Force-fix the common broken 5th image by replacing it with a working one if detected
  if (property.images && property.images.length >= 5) {
    const brokenPattern = /photo-1600607687940-c52af036999c/;
    if (brokenPattern.test(property.images[4])) {
      property.images[4] = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80";
    }
  }
  
  // Selection of zoomed-in city grid images that look like real street maps (Google Maps style)
  const mapPlaceholders = [
    'https://images.unsplash.com/photo-1524661135-423995f22d0b', // Yellow/White city grid
    'https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce', // Detailed streets
    'https://images.unsplash.com/photo-1555854816-801312610b4e', // Urban planning
    'https://images.unsplash.com/photo-1569336415962-a4bd9f6dfc0f', // City blocks
    'https://images.unsplash.com/photo-1581922814484-0b48460b7010'  // Street pattern
  ];
  
  // Use the slug to deterministically pick a map image
  const mapIndex = Math.abs(slug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % mapPlaceholders.length;
  const mapUrl = `${mapPlaceholders[mapIndex]}?auto=format&fit=crop&w=800&h=800&q=80`;

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <main className="flex-1 container mx-auto py-28 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Main Content (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            <PropertyGallery images={property.images} title={property.title} />
            <PropertyHeader property={property} />
            <PropertyDescription description={property.description} />
          </div>

          {/* Right Column - Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 space-y-6">
              {/* Agent Card */}
              <div className="bg-background rounded-2xl p-6 shadow-sm space-y-6 border border-border">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-2 border-primary/10">
                    <AvatarImage src="https://i.pravatar.cc/150?u=sarah" alt="Sarah Jenkins" />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-lg">Sarah Jenkins</h3>
                    <p className="text-muted-foreground text-sm">Top Rated Agent</p>
                  </div>
                </div>
                
                <PropertyActions 
                  propertyId={property.id} 
                  propertySlug={property.slug} 
                />
              </div>

              {/* Map Section */}
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${property.latitude},${property.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-muted rounded-2xl aspect-square relative overflow-hidden border border-border group cursor-pointer shadow-sm hover:shadow-md transition-all"
              >
                <div className="absolute inset-0 w-full h-full">
                  <Image 
                    src={mapUrl} 
                    alt="Property Location Map"
                    fill
                    className="object-cover group-hover:scale-110 transition-all duration-700"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                <div className="relative z-10 flex h-full items-center justify-center">
                  <div className="bg-background/95 backdrop-blur-sm px-6 py-3 rounded-xl border border-border shadow-lg transform group-hover:scale-110 transition-transform">
                    <span className="text-foreground font-bold flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      View on Google Maps
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
