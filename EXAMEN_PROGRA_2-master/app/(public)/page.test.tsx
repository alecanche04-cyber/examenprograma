import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Home from './page';

// Mock createClient
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(() => ({
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(() => Promise.resolve({ data: [], error: null })),
      })),
    })),
  })),
}));

// Mock HomeClient
vi.mock('@/components/HomeClient', () => ({
  HomeClient: ({ initialProperties }: any) => (
    <div data-testid="home-client-mock">
      <div data-testid="hero-mock">Hero Mock</div>
      <div data-testid="property-grid-mock">
        <h2>Featured Properties</h2>
        <span>Count: {initialProperties.length}</span>
      </div>
    </div>
  ),
}));

describe('Home Page', () => {
  it('renders HomeClient component', async () => {
    const Result = await Home();
    render(Result);
    
    expect(screen.getByTestId('home-client-mock')).toBeInTheDocument();
    expect(screen.getByTestId('hero-mock')).toBeInTheDocument();
    expect(screen.getByTestId('property-grid-mock')).toBeInTheDocument();
  });

  it('renders the featured properties title via HomeClient', async () => {
    const Result = await Home();
    render(Result);
    
    expect(screen.getByText(/Featured Properties/i)).toBeInTheDocument();
  });
});
