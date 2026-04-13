'use client';

import { useFavoritesSupabase, SortOption } from '@/hooks/use-favorites-supabase';
import { PropertyCard } from '@/components/PropertyCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { Grid, List } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function FavoritesPage() {
  const { favorites, removeFavorite, sortFavorites, isLoading } = useFavoritesSupabase();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const handleActionClick = () => {
    alert('Booking feature coming soon');
  };

  const handleSort = (value: string | null) => {
    if (value) {
      sortFavorites(value as SortOption);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <main className="flex-1 pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Your Favorites</h1>
            <p className="text-muted-foreground">You have {mounted ? favorites.length : 0} saved properties waiting for you.</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Select onValueChange={handleSort} defaultValue="date_desc">
              <SelectTrigger className="w-[180px] bg-background">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date_desc">Date Added (Newest)</SelectItem>
                <SelectItem value="price_asc">Price (Low to High)</SelectItem>
                <SelectItem value="price_desc">Price (High to Low)</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex bg-background rounded-lg p-1 border">
              <Button variant="ghost" size="sm" className="px-2 bg-primary/10 text-primary">
                <Grid className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="px-2 text-muted-foreground">
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        {!mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[250px] w-full rounded-2xl" />
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            ))}
          </div>
        ) : favorites.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {favorites.map((property) => (
                <motion.div 
                  key={property.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3 }}
                >
                  <PropertyCard
                    property={property}
                    isFavorite={true}
                    onFavoriteToggle={removeFavorite}
                    actionText="Book Visit"
                    onActionClick={handleActionClick}
                  />
                </motion.div>
              ))}
              <motion.div layout>
                <Card className="flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed border-primary/30 bg-primary/5 hover:border-primary transition-colors text-center p-6 h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <Grid className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Discover More</h3>
                  <p className="text-muted-foreground text-sm mb-6 max-w-[200px]">Find more properties that match your lifestyle.</p>
                  <Link 
                    href="/" 
                    className={cn(buttonVariants({ variant: 'default' }), "mt-auto")}
                  >
                    Browse Listings
                  </Link>
                </Card>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : (
          <Card className="flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed border-primary/30 bg-primary/5 text-center p-6">
            <h3 className="text-2xl font-bold mb-2">No favorites yet</h3>
            <p className="text-muted-foreground mb-6">Start exploring to find your dream property.</p>
            <Link 
              href="/" 
              className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
            >
              Browse Listings
            </Link>
          </Card>
        )}
      </main>
    </div>
  );
}
