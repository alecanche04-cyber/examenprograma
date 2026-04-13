import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ScheduleVisitClient } from '@/components/ScheduleVisitClient';
import { Property } from '@/types/property';

export default async function ScheduleViewingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  
  // Try fetching by slug first, then by id if it's a UUID
  let query = supabase.from('properties').select('*');
  
  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
  
  if (isUUID) {
    query = query.or(`slug.eq.${slug},id.eq.${slug}`);
  } else {
    query = query.eq('slug', slug);
  }

  const { data: propertyData, error } = await query.single();

  if (error || !propertyData) {
    notFound();
    return null;
  }

  const property = propertyData as unknown as Property;

  return <ScheduleVisitClient property={property} />;
}
