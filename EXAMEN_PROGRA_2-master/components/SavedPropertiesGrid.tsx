"use client";

import { PropertyCard } from './PropertyCard';
import { Property } from '@/types/property';
import { useFavoritesSupabase } from '@/hooks/use-favorites-supabase';

interface SavedPropertiesGridProps {
  properties: Property[];
}

export function SavedPropertiesGrid({ properties }: SavedPropertiesGridProps) {
  const { toggleFavorite } = useFavoritesSupabase();

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-[#19322F]/5 shadow-sm">
        <h3 className="text-xl font-bold text-[#19322F] mb-2">No saved properties</h3>
        <p className="text-[#19322F]/60">You haven't saved any properties yet. Start exploring to find your dream home!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {properties.map((property) => (
        <PropertyCard 
          key={property.id} 
          property={property} 
          isFavorite={true}
          onFavoriteToggle={toggleFavorite}
        />
      ))}
    </div>
  );
}
