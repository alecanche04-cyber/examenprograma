import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Hero } from './Hero';

describe('Hero', () => {
  it('renders the main heading', () => {
    render(<Hero />);
    expect(screen.getByText((content, element) => {
      return element?.tagName.toLowerCase() === 'h1' && content.includes('Discover');
    })).toBeInTheDocument();
  });

  it('renders a search input placeholder', () => {
    render(<Hero />);
    expect(screen.getByPlaceholderText(/Search for location/i)).toBeInTheDocument();
  });

  it('renders property type chips', () => {
    render(<Hero />);
    expect(screen.getByText(/Residential/i)).toBeInTheDocument();
    expect(screen.getByText(/Commercial/i)).toBeInTheDocument();
    expect(screen.getByText(/Land/i)).toBeInTheDocument();
  });

  it('has a premium minimalist design feel', () => {
    const { container } = render(<Hero />);
    // Check for some layout classes (optional but good for TDD if we know what we want)
    expect(container.firstChild).toHaveClass('relative');
  });
});
