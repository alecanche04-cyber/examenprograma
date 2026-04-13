'use client';

import React from 'react';
import Image from 'next/image';
import { Property } from '@/types/property';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Bed, Bath, Square, MapPin, MessageSquare } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';

interface PropertySummaryCardProps {
  property: Property;
}

export function PropertySummaryCard({ property }: PropertySummaryCardProps) {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-none shadow-md rounded-xl group cursor-pointer">
        <div className="relative">
          <AspectRatio ratio={4 / 3}>
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </AspectRatio>
          <div className="absolute top-3 left-3">
            <Badge className="bg-white/90 dark:bg-black/80 backdrop-blur-sm text-primary border-none font-semibold uppercase tracking-wide text-[10px] px-3 py-1">
              For Sale
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-6 md:p-8 space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-nordic leading-tight mb-1">{property.title}</h2>
            <div className="flex items-center text-slate-500 text-sm">
              <MapPin className="h-4 w-4 mr-1" />
              {property.location}
            </div>
          </div>
          
          <Separator className="bg-slate-100" />
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Price</span>
              <span className="text-xl font-bold text-primary">${property.price.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center gap-4 text-slate-600">
              <div className="flex flex-col items-center">
                <Bed className="h-4 w-4 text-slate-400 mb-1" />
                <span className="text-[10px] font-bold">{property.bedrooms} Beds</span>
              </div>
              <div className="w-px h-8 bg-slate-100" />
              <div className="flex flex-col items-center">
                <Bath className="h-4 w-4 text-slate-400 mb-1" />
                <span className="text-[10px] font-bold">{property.bathrooms} Baths</span>
              </div>
              <div className="w-px h-8 bg-slate-100" />
              <div className="flex flex-col items-center">
                <Square className="h-4 w-4 text-slate-400 mb-1" />
                <span className="text-[10px] font-bold">{property.area.toLocaleString()} sqft</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Agent Info Row (matches screen.png) */}
      <div className="flex items-center gap-3 px-2">
        <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
          <AvatarImage src="https://i.pravatar.cc/150?u=sarah" />
          <AvatarFallback>SJ</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="text-xs text-slate-500 font-medium leading-none mb-1">Hosted by</p>
          <p className="text-sm font-bold text-nordic">Sarah Jenkins</p>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full text-primary hover:bg-primary/5">
          <MessageSquare className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
