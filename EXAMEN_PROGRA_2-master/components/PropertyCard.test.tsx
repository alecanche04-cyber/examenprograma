import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PropertyCard } from './PropertyCard';
import { mockProperties } from '@/lib/mock-data';

describe('PropertyCard', () => {
  const property = mockProperties[0];

  it('renders property title and price', () => {
    render(<PropertyCard property={property} />);
    expect(screen.getByText(property.title)).toBeInTheDocument();
    // Use getAllByText and check the one in the footer
    const priceElements = screen.getAllByText(new RegExp(property.price.toLocaleString(), 'i'));
    expect(priceElements.length).toBeGreaterThan(0);
  });

  it('renders property details (bedrooms, bathrooms, area)', () => {
    render(<PropertyCard property={property} />);
    
    const bedsDetail = screen.getByTestId('beds-detail');
    expect(bedsDetail).toHaveTextContent(`${property.bedrooms}`);
    expect(bedsDetail).toHaveTextContent(/Beds/i);

    const bathsDetail = screen.getByTestId('baths-detail');
    expect(bathsDetail).toHaveTextContent(`${property.bathrooms}`);
    expect(bathsDetail).toHaveTextContent(/Baths/i);

    const areaDetail = screen.getByTestId('area-detail');
    expect(areaDetail).toHaveTextContent(`${property.area}`);
    expect(areaDetail).toHaveTextContent(/sq ft/i);
  });

  it('renders the property image', () => {
    render(<PropertyCard property={property} />);
    const image = screen.getByAltText(property.title);
    expect(image).toBeInTheDocument();
    // Next.js Image component adds some wrappers and attributes
    expect(image).toHaveAttribute('src', expect.stringContaining(encodeURIComponent(property.images[0])));
  });

  it('renders a "Featured" badge if the property is featured', () => {
    const featuredProperty = { ...property, isFeatured: true };
    render(<PropertyCard property={featuredProperty} />);
    expect(screen.getByText(/Featured/i)).toBeInTheDocument();
  });

  it('navigates to the property details page using slug if available', () => {
    const slugProperty = { ...property, slug: 'test-property-slug' };
    render(<PropertyCard property={slugProperty} />);
    const detailsLink = screen.getByRole('link', { name: /View Details/i });
    expect(detailsLink).toHaveAttribute('href', '/test-property-slug');
  });

  it('displays "Monthly Rent" for rent properties', () => {
    const rentProperty = { ...property, status: 'FOR RENT' as any };
    render(<PropertyCard property={rentProperty} />);
    expect(screen.getByText(/Monthly Rent/i)).toBeInTheDocument();
  });
});
