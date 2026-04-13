'use client';

import { PropertyCard } from './PropertyCard';
import { Property } from '@/types/property';
import { useFavoritesSupabase } from '@/hooks/use-favorites-supabase';

interface PropertyGridProps {
  properties: Property[];
  title?: string;
  subtitle?: string;
}

export function PropertyGrid({ properties, title, subtitle }: PropertyGridProps) {
  const { toggleFavorite, isFavorite } = useFavoritesSupabase();

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h3 className="text-2xl font-semibold mb-2">No properties found</h3>
        <p className="text-muted-foreground">Try adjusting your filters to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <section className="py-12 md:py-20">
      <div className="container px-4 md:px-6 mx-auto">
        {(title || subtitle) && (
          <div className="flex flex-col space-y-4 mb-12">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-muted-foreground max-w-[600px]">
                {subtitle}
              </p>
            )}
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard 
              key={property.id} 
              property={property} 
              isFavorite={isFavorite(property.id)}
              onFavoriteToggle={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
