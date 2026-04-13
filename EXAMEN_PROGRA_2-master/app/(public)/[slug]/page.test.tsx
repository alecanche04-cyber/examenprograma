import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PropertyDetailsPage from './page';

// Mock next/navigation
const pushMock = vi.fn();
vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>();
  return {
    ...actual,
    notFound: vi.fn(),
    usePathname: vi.fn(() => '/'),
    useRouter: () => ({
      push: pushMock,
    }),
  };
});

// Mock Supabase client
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(() => ({
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() => Promise.resolve({ 
            data: {
              id: '1',
              title: 'Luxury Villa',
              description: 'A beautiful villa',
              price: 1500000,
              location: 'Malibu',
              bedrooms: 5,
              bathrooms: 4,
              area: 4500,
              images: ['https://example.com/image.jpg'],
              status: 'FOR SALE',
              slug: 'luxury-villa',
              amenities: ['Pool']
            }, 
            error: null 
          })),
        })),
      })),
    })),
  })),
}));

import { notFound } from 'next/navigation';

describe('PropertyDetailsPage', () => {
  it('renders property details for a valid slug', async () => {
    const params = Promise.resolve({ slug: 'luxury-villa' });
    const Page = await PropertyDetailsPage({ params });
    render(Page);
    
    expect(screen.getByText('Luxury Villa')).toBeInTheDocument();
    expect(screen.getByText(/Malibu/i)).toBeInTheDocument();
    expect(screen.getByText(/\$1,500,000/i)).toBeInTheDocument();
  });

  it('calls notFound() for an invalid slug', async () => {
    const { createClient } = await import('@/lib/supabase/server');
    (createClient as any).mockReturnValue({
      from: vi.fn(() => ({
        select: vi.fn(() => ({
          eq: vi.fn(() => ({
            single: vi.fn(() => Promise.resolve({ data: null, error: { message: 'Not found' } })),
          })),
        })),
      })),
    });

    const params = Promise.resolve({ slug: 'non-existent-slug' });
    await PropertyDetailsPage({ params });
    
    expect(notFound).toHaveBeenCalled();
  });
});
