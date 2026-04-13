'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Search, Heart, Menu, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { User as SupabaseUser } from '@supabase/supabase-js';

export function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tighter">LUXU</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            href="/discover" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/discover' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Discover
          </Link>
          <Link 
            href="/collections" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/collections' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Collections
          </Link>
          <Link 
            href="/favorites" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/favorites' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
          >
            Saved Homes
          </Link>
          <Link 
            href="/about" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/about' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            About
          </Link>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/discover" className="inline-flex items-center justify-center size-9 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
            <Search className="h-5 w-5" />
          </Link>
          
          {user ? (
            <>
              <Link href="/favorites" className="inline-flex items-center justify-center size-8 rounded-lg hover:bg-muted transition-colors">
                <Heart className={`h-5 w-5 ${pathname === '/favorites' ? 'fill-primary text-primary' : ''}`} />
              </Link>
              <Link href="/profile" className="inline-flex items-center justify-center size-8 rounded-lg hover:bg-muted transition-colors">
                <User className={`h-5 w-5 ${pathname === '/profile' ? 'text-primary' : ''}`} />
              </Link>
            </>
          ) : (
            <Link href="/login" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
              <LogIn className="h-4 w-4" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
