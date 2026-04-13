import { describe, it, expect } from 'vitest';
import { mockProperties } from './mock-data';

describe('Mock Data', () => {
  it('should have a list of properties', () => {
    expect(mockProperties).toBeDefined();
    expect(Array.isArray(mockProperties)).toBe(true);
    expect(mockProperties.length).toBeGreaterThan(0);
  });

  it('should have the required fields for each property', () => {
    const property = mockProperties[0];
    expect(property).toHaveProperty('id');
    expect(property).toHaveProperty('title');
    expect(property).toHaveProperty('price');
    expect(property).toHaveProperty('location');
    expect(property).toHaveProperty('type');
    expect(property).toHaveProperty('bedrooms');
    expect(property).toHaveProperty('bathrooms');
    expect(property).toHaveProperty('area');
    expect(property).toHaveProperty('images');
  });
});
