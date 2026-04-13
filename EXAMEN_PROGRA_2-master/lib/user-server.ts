import { createClient } from './supabase/server';
import { Property } from '@/types/property';

export async function getUserProfileServer(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile (server):', JSON.stringify(error, null, 2));
    return null;
  }

  return data;
}

export async function getUserFavoritesServer(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('favorites')
    .select(`
      property_id,
      properties (*)
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user favorites (server):', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint
    });
    return [];
  }

  return (data as unknown as { properties: Property }[]).map((item) => item.properties);
}

export async function getUserVisitsServer(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('visits')
    .select(`
      *,
      properties (*)
    `)
    .eq('user_id', userId)
    .order('visit_date', { ascending: true });

  if (error) {
    console.error('Error fetching user visits (server):', JSON.stringify(error, null, 2));
    return [];
  }

  return data;
}

export async function getUserStatsServer(userId: string) {
  const supabase = await createClient();
  
  const [favoritesResult, visitsResult] = await Promise.all([
    supabase.from('favorites').select('*', { count: 'exact', head: true }).eq('user_id', userId),
    supabase.from('visits').select('*', { count: 'exact', head: true }).eq('user_id', userId)
  ]);

  return {
    saved: favoritesResult.count || 0,
    visits: visitsResult.count || 0,
    sold: 0
  };
}
