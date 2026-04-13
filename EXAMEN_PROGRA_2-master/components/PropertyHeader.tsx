'use client';

import { Property } from '@/types/property';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface PropertyHeaderProps {
  property: Property;
}

export function PropertyHeader({ property }: PropertyHeaderProps) {
  return (
    <div className="flex flex-col gap-8">
      {/* Title and Price Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center text-muted-foreground font-medium uppercase tracking-wider text-sm">
            <MapPin className="mr-2 h-4 w-4 text-primary" />
            {property.location}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            {property.title}
          </h1>
        </div>
        <div className="text-right">
          <div className="text-muted-foreground text-sm font-medium uppercase tracking-tighter mb-1">
            Price
          </div>
          <div className="text-4xl md:text-5xl font-black text-primary tracking-tighter">
            ${property.price.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <FeatureItem 
          icon={<Bed className="h-5 w-5" />} 
          label="Bedrooms" 
          value={property.bedrooms} 
        />
        <FeatureItem 
          icon={<Bath className="h-5 w-5" />} 
          label="Bathrooms" 
          value={property.bathrooms} 
        />
        <FeatureItem 
          icon={<Square className="h-5 w-5" />} 
          label="Square Meters" 
          value={property.area.toLocaleString()} 
        />
        <FeatureItem 
          icon={<MapPin className="h-5 w-5" />} 
          label="Status" 
          value={property.status} 
        />
      </div>
    </div>
  );
}

function FeatureItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <Card className="border-none bg-muted/30 shadow-none">
      <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-2">
        <div className="text-primary bg-primary/10 p-2 rounded-full mb-1">
          {icon}
        </div>
        <div className="text-2xl font-bold tracking-tight">
          {value}
        </div>
        <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest">
          {label}
        </div>
      </CardContent>
    </Card>
  );
}
