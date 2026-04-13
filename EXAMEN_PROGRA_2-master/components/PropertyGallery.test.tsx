import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PropertyGallery } from './PropertyGallery';
import { mockProperties } from '@/lib/mock-data';

describe('PropertyGallery', () => {
  const images = mockProperties[0].images;

  it('renders the main featured image', () => {
    render(<PropertyGallery images={images} title="Test Property" />);
    const mainImage = screen.getByAltText(/Test Property - Main/i);
    expect(mainImage).toBeInTheDocument();
  });

  it('renders thumbnail images if multiple images are provided', () => {
    // Mock multiple images
    const multipleImages = [
      'https://example.com/image1.jpg',
      'https://example.com/image2.jpg',
      'https://example.com/image3.jpg'
    ];
    render(<PropertyGallery images={multipleImages} title="Test Property" />);
    
    // Check for thumbnails (excluding the main one)
    const thumbnails = screen.getAllByRole('img');
    // 1 main + 3 thumbnails = 4 total images rendered? 
    // Usually gallery shows main + list.
    expect(thumbnails.length).toBeGreaterThan(1);
  });
});
