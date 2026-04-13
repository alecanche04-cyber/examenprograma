import { DiscoverClient } from '@/components/DiscoverClient';
import { createClient } from '@/lib/supabase/server';
import { Property } from '@/types/property';

export default async function DiscoverPage() {
  const supabase = await createClient();
  const { data: properties } = await supabase.from('properties').select('*');
  
  const initialProperties: Property[] = (properties || []) as unknown as Property[];

  return <DiscoverClient initialProperties={initialProperties} />;
}
