import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ScheduleViewingPage from './page';

// Mock next/navigation
vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>();
  return {
    ...actual,
    notFound: vi.fn(),
    useParams: vi.fn(),
  };
});

// Mock createClient
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(() => ({
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() => Promise.resolve({ 
            data: {
              id: '1',
              title: 'Luxury Villa',
              slug: 'luxury-villa',
              price: 1500000,
              images: ['https://example.com/image.jpg']
            }, 
            error: null 
          })),
        })),
      })),
    })),
  })),
}));

// Mock ScheduleVisitClient
vi.mock('@/components/ScheduleVisitClient', () => ({
  ScheduleVisitClient: ({ property }: any) => (
    <div data-testid="schedule-visit-client-mock">
      <h1>Schedule a Viewing</h1>
      <p>{property.title}</p>
    </div>
  ),
}));

import { notFound } from 'next/navigation';

describe('ScheduleViewingPage', () => {
  it('renders ScheduleVisitClient for a valid slug', async () => {
    const params = Promise.resolve({ slug: 'luxury-villa' });
    const Result = await ScheduleViewingPage({ params });
    render(Result);
    
    expect(screen.getByTestId('schedule-visit-client-mock')).toBeInTheDocument();
    expect(screen.getByText('Luxury Villa')).toBeInTheDocument();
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
    await ScheduleViewingPage({ params });
    
    expect(notFound).toHaveBeenCalled();
  });
});
