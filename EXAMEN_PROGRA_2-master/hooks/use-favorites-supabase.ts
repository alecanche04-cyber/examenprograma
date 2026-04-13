'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Property } from '@/types/property';

export type SortOption = 'date_desc' | 'price_asc' | 'price_desc';

export function useFavoritesSupabase() {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchFavorites = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setFavoriteIds(new Set());
      setFavorites([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('favorites')
      .select(`
        property_id,
        properties (*)
      `)
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching favorites:', error);
    } else {
      setFavoriteIds(new Set(data.map(f => f.property_id)));
      setFavorites(data.map(f => f.properties as unknown as Property));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchFavorites();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      fetchFavorites();
    });

    return () => subscription.unsubscribe();
  }, [fetchFavorites]);

  const toggleFavorite = async (propertyId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/login');
      return;
    }

    const isFavorite = favoriteIds.has(propertyId);

    if (isFavorite) {
      // Remove
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('property_id', propertyId);

      if (!error) {
        setFavoriteIds(prev => {
          const next = new Set(prev);
          next.delete(propertyId);
          return next;
        });
        setFavorites(prev => prev.filter(p => p.id !== propertyId));
      }
    } else {
      // Add
      const { error } = await supabase
        .from('favorites')
        .insert({ user_id: user.id, property_id: propertyId });

      if (!error) {
        setFavoriteIds(prev => new Set([...prev, propertyId]));
        // Note: In a real app, we'd probably fetch the full property data here 
        // if we needed it immediately in the UI list.
        fetchFavorites(); 
      }
    }
  };

  const sortFavorites = useCallback((option: SortOption) => {
    setFavorites((prev) => {
      const sorted = [...prev];
      switch (option) {
        case 'price_asc':
          return sorted.sort((a, b) => a.price - b.price);
        case 'price_desc':
          return sorted.sort((a, b) => b.price - a.price);
        case 'date_desc':
        default:
          return sorted; // Supabase already returns them in a specific order, or we could sort by created_at
      }
    });
  }, []);

  return {
    favoriteIds,
    favorites,
    toggleFavorite,
    removeFavorite: toggleFavorite,
    sortFavorites,
    isLoading: loading,
    isFavorite: (id: string) => favoriteIds.has(id)
  };
}
