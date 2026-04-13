import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { UserProfileHeader } from '@/components/UserProfileHeader';
import { SavedPropertiesGrid } from '@/components/SavedPropertiesGrid';
import { AccountPreferences } from '@/components/AccountPreferences';
import { getUserProfileServer, getUserFavoritesServer, getUserStatsServer, getUserVisitsServer } from '@/lib/user-server';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const userId = user.id;
  
  // Fetch data in parallel
  const [profile, favorites, stats, visits] = await Promise.all([
    getUserProfileServer(userId),
    getUserFavoritesServer(userId),
    getUserStatsServer(userId),
    getUserVisitsServer(userId)
  ]);

  const userForHeader = {
    name: profile?.full_name || user.user_metadata?.full_name || 'User',
    avatarUrl: profile?.avatar_url || user.user_metadata?.avatar_url || undefined,
    location: profile?.location || undefined,
    memberSince: profile?.member_since ? new Date(profile.member_since).getFullYear().toString() : undefined,
    stats: stats
  };

  return (
    <div className="bg-[#EEF6F6] min-h-screen">
      <main className="p-8 lg:p-12 xl:p-16 max-w-7xl mx-auto w-full">
        <UserProfileHeader user={userForHeader} />

        <Tabs defaultValue="saved" className="w-full">
          <TabsList className="flex items-center gap-8 border-b border-[#19322F]/10 mb-10 overflow-x-auto bg-transparent h-auto p-0 rounded-none justify-start">
            <TabsTrigger 
              value="saved" 
              className="pb-4 px-2 text-[#19322F]/50 data-[state=active]:text-[#19322F] font-medium border-b-2 border-transparent data-[state=active]:border-[#006655] transition-colors whitespace-nowrap rounded-none bg-transparent shadow-none"
            >
              Saved Properties
            </TabsTrigger>
            <TabsTrigger 
              value="visits" 
              className="pb-4 px-2 text-[#19322F]/50 data-[state=active]:text-[#19322F] font-medium border-b-2 border-transparent data-[state=active]:border-[#006655] transition-colors whitespace-nowrap rounded-none bg-transparent shadow-none"
            >
              Scheduled Visits ({stats.visits})
            </TabsTrigger>
            <TabsTrigger 
              value="settings" 
              className="pb-4 px-2 text-[#19322F]/50 data-[state=active]:text-[#19322F] font-medium border-b-2 border-transparent data-[state=active]:border-[#006655] transition-colors whitespace-nowrap rounded-none bg-transparent shadow-none"
            >
              Preferences & Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="saved" className="mt-0 outline-none">
            <SavedPropertiesGrid properties={favorites} />
          </TabsContent>

          <TabsContent value="visits" className="mt-0 outline-none">
            {visits.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {visits.map((visit: any) => (
                  <div key={visit.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[#19322F]/5 flex flex-col md:flex-row gap-6 items-center">
                    <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                      <Image 
                        src={visit.properties.images[0]} 
                        alt={visit.properties.title} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 space-y-2 text-center md:text-left">
                      <h3 className="text-xl font-bold text-[#19322F]">{visit.properties.title}</h3>
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-[#19322F]/60">
                        <div className="flex items-center gap-1.5">
                          <CalendarIcon className="size-4 text-[#006655]" />
                          {new Date(visit.visit_date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="size-4 text-[#006655]" />
                          {visit.visit_time}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="size-4 text-[#006655]" />
                          {visit.properties.location}
                        </div>
                      </div>
                      {visit.message && (
                        <p className="text-sm italic text-[#19322F]/50 mt-2">"{visit.message}"</p>
                      )}
                    </div>
                    <div className="shrink-0 flex gap-2">
                      <Link 
                        href={`/${visit.properties.slug}/schedule`}
                        className="inline-flex items-center justify-center rounded-lg px-3 py-1 text-sm font-semibold border border-[#19322F]/10 hover:bg-muted transition-colors text-[#19322F]"
                      >
                        Reschedule
                      </Link>
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(visit.properties.address || visit.properties.location)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg px-3 py-1 text-sm font-semibold bg-[#006655] hover:bg-[#19322F] text-white transition-colors"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-[#19322F]/5 shadow-sm">
                <h3 className="text-xl font-bold text-[#19322F] mb-2">No scheduled visits</h3>
                <p className="text-[#19322F]/60">You haven't scheduled any property visits yet.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="settings" className="mt-0 outline-none">
            <AccountPreferences 
              email={user.email || ''} 
              initialData={{
                full_name: profile?.full_name || '',
                location: profile?.location || ''
              }}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
