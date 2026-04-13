import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const collections = [
  {
    title: 'Modern Villas',
    description: 'Minimalist architecture meets breathtaking natural landscapes.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    type: 'Villa',
    count: '12 Properties'
  },
  {
    title: 'Urban Penthouses',
    description: "Sky-high luxury in the world's most vibrant city centers.",
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    type: 'Penthouse',
    count: '8 Properties'
  },
  {
    title: 'Family Estates',
    description: 'Spacious homes designed for comfort and multi-generational living.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    type: 'House',
    count: '15 Properties'
  },
  {
    title: 'Exclusive Apartments',
    description: 'Premium amenities and sophisticated design in elite neighborhoods.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    type: 'Apartment',
    count: '24 Properties'
  },
  {
    title: 'Commercial Spaces',
    description: 'State-of-the-art offices and retail locations for your business.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    type: 'Commercial',
    count: '6 Properties'
  },
  {
    title: 'Investment Land',
    description: 'Prime plots of land in high-growth development zones.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    type: 'Land',
    count: '10 Properties'
  }
];

export default function CollectionsPage() {
  return (
    <main className="container mx-auto py-28 px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div className="flex flex-col space-y-4 mb-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Curated <span className="text-primary italic">Collections</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-[700px]">
          Explore our hand-picked selections of extraordinary real estate, categorized by lifestyle and architectural style.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collections.map((collection) => (
          <Link 
            key={collection.title}
            href={`/discover?type=${collection.type}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <Image 
              src={collection.image}
              alt={collection.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                {collection.count}
              </span>
              <h2 className="text-2xl font-bold mb-2 group-hover:translate-x-1 transition-transform">
                {collection.title}
              </h2>
              <p className="text-sm text-white/80 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {collection.description}
              </p>
              <div className="flex items-center text-sm font-bold text-white group-hover:text-primary transition-colors">
                Explore Collection <ChevronRight className="ml-1 h-4 w-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
