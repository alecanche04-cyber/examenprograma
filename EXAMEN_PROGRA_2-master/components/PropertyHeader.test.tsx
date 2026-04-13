import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PropertyHeader } from './PropertyHeader';
import { mockProperties } from '@/lib/mock-data';

describe('PropertyHeader', () => {
  const property = mockProperties[0];

  it('renders property title, price and location', () => {
    render(<PropertyHeader property={property} />);
    expect(screen.getByText(property.title)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(property.location, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(property.price.toLocaleString(), 'i'))).toBeInTheDocument();
  });

  it('renders features grid (beds, baths, area)', () => {
    render(<PropertyHeader property={property} />);
    expect(screen.getAllByText(new RegExp(`${property.bedrooms}`, 'i')).length).toBeGreaterThan(0);
    expect(screen.getByText(/Bedrooms/i)).toBeInTheDocument();
    expect(screen.getAllByText(new RegExp(`${property.bathrooms}`, 'i')).length).toBeGreaterThan(0);
    expect(screen.getByText(/Bathrooms/i)).toBeInTheDocument();
    expect(screen.getAllByText(new RegExp(property.area.toLocaleString(), 'i')).length).toBeGreaterThan(0);
  });
});
