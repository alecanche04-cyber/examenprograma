'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  className?: string;
}

export function Calendar({ value, onChange, className }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(value || new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    onChange?.(newDate);
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const days = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);

  // Adjusted firstDay for Monday start (Matches screen.png)
  // standard getDay(): 0=Sun, 1=Mon, ..., 6=Sat
  // Monday start: 0=Mon, 1=Tue, ..., 6=Sun
  const mondayFirstDay = (firstDay + 6) % 7;

  const renderDays = () => {
    const calendarDays = [];
    
    // Previous month padding
    const prevMonthDays = daysInMonth(year, month - 1);
    for (let i = mondayFirstDay - 1; i >= 0; i--) {
      calendarDays.push(
        <div key={`prev-${i}`} className="text-sm text-slate-300 py-2">
          {prevMonthDays - i}
        </div>
      );
    }

    // Current month days
    for (let d = 1; d <= days; d++) {
      const isSelected = value && 
        value.getDate() === d && 
        value.getMonth() === month && 
        value.getFullYear() === year;

      calendarDays.push(
        <button
          key={d}
          type="button"
          onClick={() => handleDateClick(d)}
          className={cn(
            "text-sm py-2 rounded-lg transition-all relative",
            isSelected 
              ? "bg-primary text-white font-semibold shadow-lg shadow-primary/30 scale-105" 
              : "text-slate-600 hover:bg-slate-100"
          )}
        >
          {d}
          {isSelected && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
          )}
        </button>
      );
    }

    return calendarDays;
  };

  return (
    <div className={cn("bg-background rounded-xl p-4", className)}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-nordic uppercase tracking-wider">
          {monthNames[month]} {year}
        </h3>
        <div className="flex gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handlePrevMonth}
            aria-label="Previous"
            className="h-8 w-8 rounded-full text-slate-400 hover:text-primary"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleNextMonth}
            aria-label="Next"
            className="h-8 w-8 rounded-full text-nordic hover:text-primary"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day} className="text-xs font-semibold text-slate-400 py-2">
            {day}
          </div>
        ))}
        {renderDays()}
      </div>
    </div>
  );
}
