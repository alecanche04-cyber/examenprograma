'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TimeSlotPickerProps {
  slots: string[];
  value?: string;
  onChange?: (slot: string) => void;
  disabledSlots?: string[];
  className?: string;
}

export function TimeSlotPicker({ 
  slots, 
  value, 
  onChange, 
  disabledSlots = [], 
  className 
}: TimeSlotPickerProps) {
  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-4 gap-3", className)}>
      {slots.map((slot) => {
        const isSelected = value === slot;
        const isDisabled = disabledSlots.includes(slot);
        
        return (
          <Button
            key={slot}
            type="button"
            variant="outline"
            disabled={isDisabled}
            onClick={() => onChange?.(slot)}
            className={cn(
              "h-11 border-slate-200 text-slate-500 font-medium hover:border-primary hover:text-primary transition-all rounded-xl",
              isSelected && "bg-primary/10 border-primary text-primary shadow-sm ring-1 ring-primary/20",
              isDisabled && "opacity-50 cursor-not-allowed decoration-slate-400 line-through text-slate-300"
            )}
          >
            {slot}
          </Button>
        );
      })}
    </div>
  );
}
