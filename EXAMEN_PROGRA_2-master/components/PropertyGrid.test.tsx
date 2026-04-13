import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PropertyGrid } from './PropertyGrid';
import { mockProperties } from '@/lib/mock-data';

describe('PropertyGrid', () => {
  it('renders the correct number of property cards', () => {
    render(<PropertyGrid properties={mockProperties} />);
    const cards = screen.getAllByRole('heading', { level: 3 });
    expect(cards.length).toBe(mockProperties.length);
  });

  it('renders a message when no properties are found', () => {
    render(<PropertyGrid properties={[]} />);
    expect(screen.getByText(/No properties found/i)).toBeInTheDocument();
  });

  it('renders a title if provided', () => {
    render(<PropertyGrid properties={mockProperties} title="Featured Properties" />);
    expect(screen.getByText(/Featured Properties/i)).toBeInTheDocument();
  });
});
