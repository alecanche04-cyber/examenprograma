'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { ContactAgentModal } from './ContactAgentModal';

interface PropertyActionsProps {
  propertyId: string;
  propertySlug: string;
}

export function PropertyActions({ propertyId, propertySlug }: PropertyActionsProps) {
  const router = useRouter();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleScheduleVisit = () => {
    router.push(`/${propertySlug}/schedule`);
  };

  const handleContactAgent = () => {
    setIsContactModalOpen(true);
  };

  return (
    <div className="space-y-3">
      <Button 
        onClick={handleScheduleVisit}
        className="w-full bg-[#006655] text-white font-bold py-6 rounded-xl hover:bg-[#19322F] transition-colors"
      >
        Schedule Visit
      </Button>
      <Button 
        onClick={handleContactAgent}
        variant="outline"
        className="w-full border-[#19322F]/10 font-bold py-6 rounded-xl hover:bg-[#EEF6F6] transition-colors text-[#19322F]"
      >
        Contact Agent
      </Button>

      <ContactAgentModal 
        propertyId={propertyId} 
        isOpen={isContactModalOpen} 
        onOpenChange={setIsContactModalOpen} 
      />
    </div>
  );
}
