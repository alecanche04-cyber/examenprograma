'use client';

import { SearchBar } from './SearchBar';
import { FiltersModal } from './FiltersModal';
import { useState } from 'react';
import { PropertyFilter } from '@/types/property';

interface HeroProps {
  onFiltersChange?: (filters: Partial<PropertyFilter>) => void;
}

export function Hero({ onFiltersChange }: HeroProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const handleSearch = (filters: Partial<PropertyFilter>) => {
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
    // Scroll to results
    const resultsElement = document.getElementById('results');
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -z-10 h-full w-full opacity-10 blur-3xl overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-primary/20" />
      </div>

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-12">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Discover <span className="text-primary italic">Extraordinary</span> Spaces
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Curated luxury properties for those who appreciate the finer things in life. 
              Find your next masterpiece today.
            </p>
          </div>

          <SearchBar 
            onSearch={handleSearch} 
            onOpenFilters={() => setIsFiltersOpen(true)} 
          />
          
          <FiltersModal 
            open={isFiltersOpen} 
            onOpenChange={setIsFiltersOpen} 
            onApply={handleSearch}
            initialFilters={{}}
          />
        </div>
      </div>
    </section>
  );
}
