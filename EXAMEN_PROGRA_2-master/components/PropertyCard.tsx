'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Property } from '@/types/property';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void;
  actionText?: string;
  onActionClick?: (id: string) => void;
}

export function PropertyCard({ 
  property, 
  isFavorite = false, 
  onFavoriteToggle, 
  actionText = 'View Details', 
  onActionClick 
}: PropertyCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden rounded-2xl border-none shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {property.isFeatured && (
              <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm border-none font-semibold">
                Featured
              </Badge>
            )}
            <Badge variant="outline" className="bg-background/50 text-foreground backdrop-blur-sm border-none font-medium">
              {property.type}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onFavoriteToggle?.(property.id)}
            className={`absolute top-4 right-4 rounded-full backdrop-blur-sm transition-all ${isFavorite ? 'bg-primary text-primary-foreground' : 'bg-background/50 text-foreground hover:bg-primary hover:text-primary-foreground'}`}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-5 flex-1 flex flex-col space-y-4">
        <div className="space-y-1">
          <div className="flex items-center text-muted-foreground text-xs uppercase tracking-wider font-semibold">
            <MapPin className="mr-1 h-3 w-3" />
            {property.location}
          </div>
          <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-1">
            {property.title}
          </h3>
        </div>
        
        <div className="flex items-center justify-between text-muted-foreground border-y py-3 text-sm mt-auto">
          <div className="flex items-center gap-1.5" data-testid="beds-detail">
            <Bed className="h-4 w-4" />
            <span>{property.bedrooms} <span className="hidden sm:inline">Beds</span></span>
          </div>
          <div className="flex items-center gap-1.5" data-testid="baths-detail">
            <Bath className="h-4 w-4" />
            <span>{property.bathrooms} <span className="hidden sm:inline">Baths</span></span>
          </div>
          <div className="flex items-center gap-1.5" data-testid="area-detail">
            <Square className="h-4 w-4" />
            <span>{property.area} <span className="hidden sm:inline">sq ft</span></span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-5 pt-0 flex flex-col gap-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">
              {property.status === 'FOR RENT' ? 'Monthly Rent' : 'Starting from'}
            </span>
            <span className="text-2xl font-black tracking-tight text-primary">
              ${property.price.toLocaleString()}
            </span>
          </div>
        </div>
        {actionText === 'View Details' && !onActionClick ? (
          <Link 
            href={`/${property.slug || property.id}`}
            className={cn(buttonVariants({ variant: 'default' }), "w-full font-semibold rounded-lg flex items-center justify-center")}
          >
            {actionText}
          </Link>
        ) : (
          <Button 
            className="w-full font-semibold rounded-lg" 
            variant={actionText === 'Book Visit' ? 'outline' : 'default'}
            onClick={() => onActionClick?.(property.id)}
          >
            {actionText}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
