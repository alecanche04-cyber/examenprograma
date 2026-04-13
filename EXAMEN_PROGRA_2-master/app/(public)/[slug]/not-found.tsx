'use client';

import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { cn } from '@/lib/utils';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="flex flex-col items-center justify-center min-h-[400px] max-w-md w-full border-2 border-dashed border-primary/30 bg-primary/5 text-center p-6">
          <h3 className="text-2xl font-bold mb-2">Property Not Found</h3>
          <p className="text-muted-foreground mb-6">Start exploring to find your dream property.</p>
          <Link 
            href="/" 
            className={cn(buttonVariants({ variant: 'default', size: 'lg' }), "px-8")}
          >
            Browse Listings
          </Link>
        </Card>
      </main>
      
      <footer className="bg-background mt-auto border-t py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2026 LUXU Inc. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm" href="#">Privacy</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm" href="#">Terms</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm" href="#">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
