"use client";

import { MapPin, Edit2, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface UserProfileHeaderProps {
  user: {
    name: string;
    avatarUrl?: string;
    location?: string;
    memberSince?: string;
    stats: {
      saved: number;
      visits: number;
      sold: number;
    };
  };
}

export function UserProfileHeader({ user }: UserProfileHeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
    router.push("/login");
  };

  const handleEditProfile = () => {
    alert("Edit profile feature coming soon!");
  };

  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16 bg-[#D9ECC8] p-8 rounded-3xl shadow-sm border border-[#19322F]/5 relative">
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={handleLogout}
        className="absolute top-4 right-4 text-[#19322F]/60 hover:text-[#19322F] hover:bg-white/20 gap-2 font-semibold"
      >
        <LogOut className="size-4" />
        Sign Out
      </Button>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <Avatar className="w-24 h-24 lg:w-32 lg:h-32 border-4 border-white shadow-lg">
            <AvatarImage src={user.avatarUrl} alt={user.name} className="object-cover" />
            <AvatarFallback className="text-2xl bg-[#006655] text-white">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <button 
            onClick={handleEditProfile}
            className="absolute bottom-0 right-0 w-8 h-8 lg:w-10 lg:h-10 bg-[#006655] text-white rounded-full flex items-center justify-center hover:bg-[#19322F] transition-colors shadow-md"
          >
            <Edit2 className="size-4 lg:size-5" />
          </button>
        </div>
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#19322F] mb-2">
            {user.name}
          </h1>
          <p className="text-[#19322F]/70 font-light flex items-center gap-2">
            <MapPin className="size-4" /> {user.location || "San Francisco, CA"}
            <span className="mx-2">•</span>
            Member since {user.memberSince || "2021"}
          </p>
        </div>
      </div>

      <div className="flex gap-6 lg:gap-12 bg-white px-8 py-4 rounded-xl shadow-sm border border-[#19322F]/5">
        <div className="text-center">
          <div className="text-2xl font-bold text-[#19322F]">
            {user.stats.saved.toString().padStart(2, '0')}
          </div>
          <div className="text-xs uppercase tracking-wider text-[#19322F]/50 font-medium">
            Saved
          </div>
        </div>
        <Separator orientation="vertical" className="h-12 bg-[#19322F]/10" />
        <div className="text-center">
          <div className="text-2xl font-bold text-[#006655]">
            {user.stats.visits.toString().padStart(2, '0')}
          </div>
          <div className="text-xs uppercase tracking-wider text-[#19322F]/50 font-medium">
            Visits
          </div>
        </div>
        <Separator orientation="vertical" className="h-12 bg-[#19322F]/10" />
        <div className="text-center">
          <div className="text-2xl font-bold text-[#19322F]">
            {user.stats.sold}
          </div>
          <div className="text-xs uppercase tracking-wider text-[#19322F]/50 font-medium">
            Sold
          </div>
        </div>
      </div>
    </header>
  );
}
