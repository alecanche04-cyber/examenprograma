'use client';

import { useState, useMemo } from 'react';
import { Hero } from '@/components/Hero';
import { PropertyGrid } from '@/components/PropertyGrid';
import { Property, PropertyFilter } from '@/types/property';

interface HomeClientProps {
  initialProperties: Property[];
}

export function HomeClient({ initialProperties }: HomeClientProps) {
  const [filters, setFilters] = useState<Partial<PropertyFilter>>({});

  const filteredProperties = useMemo(() => {
    return initialProperties.filter((property) => {
      // Location and Title search (the location filter in SearchBar is the main search input)
      if (filters.location) {
        const searchTerm = filters.location.toLowerCase();
        const matchesLocation = (property.location || '').toLowerCase().includes(searchTerm);
        const matchesTitle = (property.title || '').toLowerCase().includes(searchTerm);
        
        if (!matchesLocation && !matchesTitle) {
          return false;
        }
      }
      // Type filter
      if (filters.type && property.type !== filters.type) {
        return false;
      }
      // Price range
      if (filters.minPrice && property.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && property.price > filters.maxPrice) {
        return false;
      }
      // Bedrooms
      if (filters.bedrooms && property.bedrooms < filters.bedrooms) {
        return false;
      }
      // Bathrooms
      if (filters.bathrooms && property.bathrooms < filters.bathrooms) {
        return false;
      }
      // Amenities
      if (filters.amenities && filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => 
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }
      
      return true;
    });
  }, [initialProperties, filters]);

  return (
    <>
      <Hero onFiltersChange={setFilters} />
      <div id="results">
        <PropertyGrid 
          properties={filteredProperties} 
          title="Featured Properties" 
          subtitle="Discover our curated selection of exclusive luxury homes and commercial spaces."
        />
      </div>
    </>
  );
}
