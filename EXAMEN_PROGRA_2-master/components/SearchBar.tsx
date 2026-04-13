'use client';

import { useState } from 'react';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { PropertyFilter } from '@/types/property';

interface SearchBarProps {
  onSearch: (filter: Partial<PropertyFilter>) => void;
  onOpenFilters?: () => void;
}

export function SearchBar({ onSearch, onOpenFilters }: SearchBarProps) {
  const [location, setLocation] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  
  const propertyTypes = ['Residential', 'Commercial', 'Land', 'Industrial'];

  const handleTypeClick = (type: string) => {
    const newType = selectedType === type ? null : type;
    setSelectedType(newType);
    onSearch({ 
      location, 
      type: (newType as any) || undefined 
    });
  };

  const handleSearch = () => {
    onSearch({ 
      location, 
      type: (selectedType as any) || undefined 
    });
  };

  return (
    <div className="flex flex-col items-center space-y-6 w-full max-w-2xl">
      <div className="w-full bg-card border rounded-2xl p-2 shadow-sm">
        <div className="flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Search for location, neighborhood, or city..." 
              className="pl-10 h-12 border-none focus-visible:ring-0"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-12 w-12 rounded-xl shrink-0"
              onClick={onOpenFilters}
              aria-label="Filters"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
            <Button 
              className="h-12 px-8 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              onClick={handleSearch}
            >
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {propertyTypes.map((type) => (
          <Badge 
            key={type} 
            variant={selectedType === type ? "default" : "outline"}
            className="px-4 py-1.5 text-sm cursor-pointer transition-colors"
            onClick={() => handleTypeClick(type)}
          >
            {type}
          </Badge>
        ))}
      </div>
    </div>
  );
}
