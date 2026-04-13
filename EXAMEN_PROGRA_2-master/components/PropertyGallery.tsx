'use client';

import Image from 'next/image';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);
  const fallbackImage = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80";

  if (!images || images.length === 0) {
    return (
      <div className="w-full bg-muted animate-pulse rounded-2xl aspect-[16/10]" />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="overflow-hidden rounded-2xl shadow-md bg-muted">
        <AspectRatio ratio={16 / 10}>
          <Image
            src={images[activeImage] || fallbackImage}
            alt={`${title} - Main`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = fallbackImage;
            }}
          />
        </AspectRatio>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={cn(
                "relative flex-shrink-0 w-24 sm:w-32 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all bg-muted",
                activeImage === index ? "border-primary ring-2 ring-primary/20" : "border-transparent hover:border-muted-foreground/30"
              )}
            >
              <Image
                src={image || fallbackImage}
                alt={`${title} - Thumbnail ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100px, 150px"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = fallbackImage;
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
