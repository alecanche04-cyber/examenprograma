import { createClient } from '@/lib/supabase/server';
import { HomeClient } from '@/components/HomeClient';
import { Property } from '@/types/property';

export default async function Home() {
  const supabase = await createClient();
  
  const { data: properties, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching properties:', error);
  }

  // Ensure properties is at least an empty array and matches Property type
  const initialProperties: Property[] = (properties || []) as unknown as Property[];

  return (
    <div className="flex flex-col min-h-screen">
      <HomeClient initialProperties={initialProperties} />
      
      {/* Additional static sections */}
      <section className="bg-muted/30 py-20 border-t">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find your dream space?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our expert advisors are ready to help you navigate the world's most exclusive real estate markets.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold">
              Contact an Advisor
            </button>
            <button className="bg-background border px-8 py-3 rounded-full font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
