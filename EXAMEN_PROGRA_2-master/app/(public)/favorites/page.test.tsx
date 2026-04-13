import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FavoritesPage from './page';

describe('FavoritesPage', () => {
  it('renders the page title and empty state text', async () => {
    render(<FavoritesPage />);
    expect(screen.getByText(/Your Favorites/i)).toBeInTheDocument();
    
    // Use findBy to wait for the mounted state (setTimeout 0)
    expect(await screen.findByText(/Discover More/i)).toBeInTheDocument();
    expect(await screen.findByText(/You have \d+ saved properties waiting for you\./i)).toBeInTheDocument();
  });
});
