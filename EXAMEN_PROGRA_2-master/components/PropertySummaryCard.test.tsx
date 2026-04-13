import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PropertySummaryCard } from './PropertySummaryCard';
import { mockProperties } from '@/lib/mock-data';

describe('PropertySummaryCard', () => {
  it('renders property details correctly', () => {
    const property = mockProperties[0];
    render(<PropertySummaryCard property={property} />);
    
    expect(screen.getByText(property.title)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(property.location, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(property.price.toLocaleString(), 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${property.bedrooms} Beds`, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${property.bathrooms} Baths`, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${property.area.toLocaleString()} sqft`, 'i'))).toBeInTheDocument();
    expect(screen.getByText(/Hosted by/i)).toBeInTheDocument();
    expect(screen.getByText(/Sarah Jenkins/i)).toBeInTheDocument();
  });
});
