'use client';

import { useState, useMemo, useEffect } from 'react';
import { PropertyGrid } from '@/components/PropertyGrid';
import { SearchBar } from '@/components/SearchBar';
import { FiltersModal } from '@/components/FiltersModal';
import { Property, PropertyFilter } from '@/types/property';
import { useSearchParams } from 'next/navigation';

interface DiscoverClientProps {
  initialProperties: Property[];
}

export function DiscoverClient({ initialProperties }: DiscoverClientProps) {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Partial<PropertyFilter>>({});
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Load initial filters from URL
  useEffect(() => {
    const type = searchParams.get('type');
    if (type) {
      setFilters(prev => ({ ...prev, type: type as any }));
    }
  }, [searchParams]);

  const filteredProperties = useMemo(() => {
    return initialProperties.filter((property) => {
      // Search term (location/title)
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

  const handleSearch = (newFilters: Partial<PropertyFilter>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleApplyFilters = (newFilters: Partial<PropertyFilter>) => {
    setFilters(newFilters);
    setIsFiltersOpen(false);
  };

  return (
    <main className="container mx-auto py-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
      <div className="flex flex-col space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Discover <span className="text-primary italic">Extraordinary</span> Spaces
        </h1>
        <p className="text-muted-foreground text-lg max-w-[700px]">
          Explore our full collection of premium properties across the globe.
        </p>
      </div>

      <div className="mb-12 flex justify-center">
        <SearchBar 
          onSearch={handleSearch} 
          onOpenFilters={() => setIsFiltersOpen(true)}
        />
      </div>

      <FiltersModal 
        isOpen={isFiltersOpen}
        onClose={() => setIsFiltersOpen(false)}
        onApply={handleApplyFilters}
        currentFilters={filters}
      />
      
      <PropertyGrid 
        properties={filteredProperties} 
        title="All Listings" 
        subtitle="Browse through our verified luxury real estate portfolio."
      />
    </main>
  );
}
