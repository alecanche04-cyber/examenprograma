import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import NotFound from './not-found';

describe('PropertyNotFound', () => {
  it('renders the not found state with a message and a link back home', () => {
    render(<NotFound />);
    
    expect(screen.getByText(/Property Not Found/i)).toBeInTheDocument();
    expect(screen.getByText(/Start exploring to find your dream property/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Browse Listings/i })).toHaveAttribute('href', '/');
  });
});
