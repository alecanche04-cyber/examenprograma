'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

interface PropertyDescriptionProps {
  description: string;
}

export function PropertyDescription({ description }: PropertyDescriptionProps) {
  return (
    <Card className="border-none bg-background shadow-sm rounded-2xl overflow-hidden">
      <CardContent className="p-8 space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">About this home</h2>
        <p className="text-muted-foreground leading-relaxed text-lg whitespace-pre-line">
          {description}
        </p>
        <Button variant="link" className="p-0 h-auto text-primary font-bold text-lg group">
          Read more 
          <ChevronRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
