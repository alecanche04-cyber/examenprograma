'use client';

import { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Plus, Minus } from 'lucide-react';
import { PropertyFilter, PropertyType } from '@/types/property';

interface FiltersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filters: Partial<PropertyFilter>) => void;
  initialFilters?: Partial<PropertyFilter>;
}

export function FiltersModal({ 
  open, 
  onOpenChange, 
  onApply, 
  initialFilters = {} 
}: FiltersModalProps) {
  const [location, setLocation] = useState(initialFilters.location || '');
  const [propertyType, setPropertyType] = useState<PropertyType | null>(
    (initialFilters.type as PropertyType) || null
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([
    initialFilters.minPrice || 0,
    initialFilters.maxPrice || 10000000
  ]);
  const [bedrooms, setBedrooms] = useState(initialFilters.bedrooms || 0);
  const [bathrooms, setBathrooms] = useState(initialFilters.bathrooms || 0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    initialFilters.amenities || []
  );

  const propertyTypes: PropertyType[] = ['Residential', 'Commercial', 'Land', 'Industrial'];
  const amenities = ['Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Sea View'];

  const handleApply = () => {
    onApply({
      location,
      type: propertyType || undefined,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      bedrooms: bedrooms || undefined,
      bathrooms: bathrooms || undefined,
      amenities: selectedAmenities.length > 0 ? selectedAmenities : undefined
    });
    onOpenChange(false);
  };

  const handleClear = () => {
    setLocation('');
    setPropertyType(null);
    setPriceRange([0, 10000000]);
    setBedrooms(0);
    setBathrooms(0);
    setSelectedAmenities([]);
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity) 
        : [...prev, amenity]
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Filters</DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          {/* Location */}
          <div className="grid gap-2">
            <Label htmlFor="location" className="text-sm font-semibold">Location</Label>
            <Input 
              id="location" 
              placeholder="Any location..." 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>

          {/* Property Type */}
          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Property Type</Label>
            <div className="flex flex-wrap gap-2">
              {propertyTypes.map((type) => (
                <Badge 
                  key={type} 
                  variant={propertyType === type ? "default" : "outline"}
                  className="px-4 py-2 text-sm cursor-pointer transition-colors rounded-full"
                  onClick={() => setPropertyType(propertyType === type ? null : type)}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="grid gap-4">
            <div className="flex justify-between items-center">
              <Label className="text-sm font-semibold">Price Range</Label>
              <span className="text-xs text-muted-foreground">
                ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
              </span>
            </div>
            <Slider 
              value={priceRange}
              min={0}
              max={10000000}
              step={50000}
              onValueChange={(val) => setPriceRange(val as [number, number])}
              className="py-4"
            />
          </div>

          {/* Rooms */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label className="text-sm font-semibold">Bedrooms</Label>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => setBedrooms(Math.max(0, bedrooms - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium w-4 text-center">{bedrooms || 'Any'}</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => setBedrooms(bedrooms + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label className="text-sm font-semibold">Bathrooms</Label>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => setBathrooms(Math.max(0, bathrooms - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium w-4 text-center">{bathrooms || 'Any'}</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => setBathrooms(bathrooms + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Amenities</Label>
            <div className="flex flex-wrap gap-2">
              {amenities.map((amenity) => (
                <Badge 
                  key={amenity} 
                  variant={selectedAmenities.includes(amenity) ? "default" : "outline"}
                  className="px-4 py-2 text-sm cursor-pointer transition-colors rounded-full"
                  onClick={() => toggleAmenity(amenity)}
                >
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2 pt-4">
          <Button 
            variant="ghost" 
            onClick={handleClear}
            className="w-full sm:w-auto text-muted-foreground"
          >
            Clear all
          </Button>
          <Button 
            onClick={handleApply}
            className="w-full sm:w-auto bg-primary text-primary-foreground font-semibold h-11 px-8 rounded-xl"
          >
            Show results
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
