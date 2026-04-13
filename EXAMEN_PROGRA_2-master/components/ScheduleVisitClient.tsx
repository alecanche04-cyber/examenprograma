'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PropertySummaryCard } from '@/components/PropertySummaryCard';
import { Calendar } from '@/components/Calendar';
import { TimeSlotPicker } from '@/components/TimeSlotPicker';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Property } from '@/types/property';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  date: z.date({
    required_error: "Please select a date",
  }),
  time: z.string({
    required_error: "Please select a time slot",
  }).min(1, "Please select a time slot"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface ScheduleVisitClientProps {
  property: Property;
}

export function ScheduleVisitClient({ property }: ScheduleVisitClientProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date(),
      time: "10:00 AM",
      message: "",
    }
  });

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:30 AM", "01:00 PM", "02:00 PM", "03:30 PM"
  ];

  const disabledSlots = ["01:00 PM"];

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      const { error } = await supabase
        .from('visits')
        .insert({
          user_id: user.id,
          property_id: property.id,
          visit_date: data.date.toISOString().split('T')[0],
          visit_time: data.time,
          message: data.message,
        });

      if (error) throw error;

      alert(`Visit scheduled successfully for ${data.date.toLocaleDateString()} at ${data.time}`);
      router.push('/profile');
      router.refresh();
    } catch (error: any) {
      console.error('Error scheduling visit:', error);
      alert('Failed to schedule visit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center py-8 px-4 md:px-8 bg-muted/10 min-h-full">
      <div className="w-full max-w-7xl mb-6">
        <Link 
          href={`/${property.slug}`}
          className="flex items-center gap-2 group text-nordic/60 hover:text-primary transition-colors w-fit"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to property details</span>
        </Link>
      </div>
      
      <div className="w-full max-w-6xl">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-background rounded-2xl overflow-hidden shadow-2xl shadow-primary/5 border border-border">
          {/* Left Column - Summary */}
          <div className="lg:col-span-5 bg-slate-50/50 p-6 md:p-10 border-r border-border">
            <PropertySummaryCard property={property} />
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-black tracking-tight text-nordic mb-2">
                  Schedule a Viewing
                </h1>
                <p className="text-slate-500">
                  Choose a date and time to tour the property in person.
                </p>
              </div>

              {/* Date Selection */}
              <div className="space-y-4">
                <Controller
                  name="date"
                  control={control}
                  render={({ field }) => (
                    <Calendar 
                      value={field.value} 
                      onChange={field.onChange}
                      className="p-0"
                    />
                  )}
                />
                {errors.date && <p className="text-xs text-destructive font-medium">{errors.date.message}</p>}
              </div>

              {/* Time Selection */}
              <div className="space-y-4">
                <Label className="text-[10px] font-bold text-nordic uppercase tracking-widest">
                  Available Times
                </Label>
                <Controller
                  name="time"
                  control={control}
                  render={({ field }) => (
                    <TimeSlotPicker 
                      slots={timeSlots} 
                      value={field.value} 
                      onChange={field.onChange}
                      disabledSlots={disabledSlots}
                    />
                  )}
                />
                {errors.time && <p className="text-xs text-destructive font-medium">{errors.time.message}</p>}
              </div>

              {/* Message */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message" className="text-[10px] font-bold text-nordic uppercase tracking-widest">
                    Message for the agent
                  </Label>
                  <span className="text-[10px] text-slate-400 font-medium">(Optional)</span>
                </div>
                <Controller
                  name="message"
                  control={control}
                  render={({ field }) => (
                    <Textarea 
                      {...field}
                      id="message"
                      placeholder="Any specific questions or requests?"
                      className="min-h-[100px] bg-slate-50/50 border-slate-200 focus:bg-background transition-all resize-none rounded-xl"
                    />
                  )}
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-end gap-4">
              <Link 
                href={`/${property.slug}`} 
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-slate-500 hover:text-nordic transition-colors"
              >
                Cancel
              </Link>
              <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                {isSubmitting ? 'Confirming...' : 'Confirm Visit'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
