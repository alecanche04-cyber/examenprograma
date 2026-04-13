"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, MapPin, User, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { updateUserProfile } from "@/lib/user";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const profileSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  location: z.string().min(2, "Location must be at least 2 characters"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface AccountPreferencesProps {
  email: string;
  initialData?: {
    full_name: string;
    location: string;
  };
}

export function AccountPreferences({ email, initialData }: AccountPreferencesProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: initialData?.full_name || "",
      location: initialData?.location || "",
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("No user found");

      await updateUserProfile(user.id, data);
      setShowSuccess(true);
      router.refresh();
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewAllSettings = () => {
    alert("Advanced settings page coming soon!");
  };

  return (
    <section className="mt-8 bg-white rounded-2xl p-8 border border-[#19322F]/5 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-xl font-bold text-[#19322F]">Account Preferences</h2>
          <p className="text-[#19322F]/50 text-sm mt-1">Manage your account settings and personal information</p>
        </div>
        <Button 
          variant="link" 
          onClick={handleViewAllSettings}
          className="text-[#006655] font-medium text-sm p-0 h-auto hover:no-underline hover:text-[#19322F]"
        >
          View all settings
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Full Name */}
          <div className="space-y-3">
            <Label htmlFor="full_name" className="text-xs font-bold text-[#19322F]/40 uppercase tracking-wider">
              Full Name
            </Label>
            <div className="flex items-center gap-3 p-1 bg-[#EEF6F6] rounded-xl border border-[#19322F]/10 focus-within:ring-2 focus-within:ring-[#006655]/20 focus-within:border-[#006655] transition-all">
              <div className="pl-3 text-[#19322F]/40">
                <User className="size-4" />
              </div>
              <Input 
                id="full_name"
                {...register("full_name")}
                className="bg-transparent border-none outline-none flex-1 text-[#19322F] text-sm focus-visible:ring-0 focus-visible:ring-offset-0 h-10"
              />
            </div>
            {errors.full_name && <p className="text-xs text-red-500 font-medium">{errors.full_name.message}</p>}
          </div>

          {/* Location */}
          <div className="space-y-3">
            <Label htmlFor="location" className="text-xs font-bold text-[#19322F]/40 uppercase tracking-wider">
              Location
            </Label>
            <div className="flex items-center gap-3 p-1 bg-[#EEF6F6] rounded-xl border border-[#19322F]/10 focus-within:ring-2 focus-within:ring-[#006655]/20 focus-within:border-[#006655] transition-all">
              <div className="pl-3 text-[#19322F]/40">
                <MapPin className="size-4" />
              </div>
              <Input 
                id="location"
                {...register("location")}
                className="bg-transparent border-none outline-none flex-1 text-[#19322F] text-sm focus-visible:ring-0 focus-visible:ring-offset-0 h-10"
              />
            </div>
            {errors.location && <p className="text-xs text-red-500 font-medium">{errors.location.message}</p>}
          </div>

          {/* Email Address (Read Only) */}
          <div className="space-y-3">
            <Label className="text-xs font-bold text-[#19322F]/40 uppercase tracking-wider">
              Email Address
            </Label>
            <div className="flex items-center gap-3 p-1 bg-[#EEF6F6]/50 rounded-xl border border-[#19322F]/5 opacity-80 cursor-not-allowed">
              <div className="pl-3 text-[#19322F]/40">
                <Mail className="size-4" />
              </div>
              <Input 
                type="email" 
                value={email} 
                readOnly 
                className="bg-transparent border-none outline-none flex-1 text-[#19322F] text-sm focus-visible:ring-0 focus-visible:ring-offset-0 h-10 cursor-not-allowed"
              />
            </div>
            <p className="text-[10px] text-[#19322F]/40 italic">Email can only be changed via security settings.</p>
          </div>

          {/* Notifications */}
          <div className="space-y-3">
            <Label className="text-xs font-bold text-[#19322F]/40 uppercase tracking-wider">
              Email Notifications
            </Label>
            <div className="flex items-center justify-between p-3 bg-[#EEF6F6] rounded-xl border border-[#19322F]/10 h-[48px]">
              <span className="text-sm text-[#19322F] font-medium">New Property Alerts</span>
              <Switch defaultChecked className="data-[state=checked]:bg-[#006655]" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#19322F]/5">
          <div className="flex items-center gap-2">
            {showSuccess && (
              <div className="flex items-center gap-1.5 text-[#006655] animate-in fade-in slide-in-from-left-2">
                <CheckCircle2 className="size-4" />
                <span className="text-sm font-medium">Changes saved successfully</span>
              </div>
            )}
          </div>
          <Button 
            type="submit" 
            disabled={isSubmitting || !isDirty}
            className="bg-[#006655] hover:bg-[#19322F] text-white px-8 py-6 rounded-xl font-bold transition-all shadow-lg shadow-[#006655]/20 disabled:opacity-50 disabled:shadow-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving Changes...
              </>
            ) : "Save Changes"}
          </Button>
        </div>
      </form>
    </section>
  );
}
