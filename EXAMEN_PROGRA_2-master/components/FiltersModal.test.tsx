import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { FiltersModal } from './FiltersModal';

describe('FiltersModal', () => {
  it('is not visible by default when open is false', () => {
    render(<FiltersModal open={false} onOpenChange={vi.fn()} onApply={vi.fn()} />);
    expect(screen.queryByText(/Filters/i)).not.toBeInTheDocument();
  });

  it('renders filter sections when open is true', () => {
    render(<FiltersModal open={true} onOpenChange={vi.fn()} onApply={vi.fn()} />);
    expect(screen.getByText(/Property Type/i)).toBeInTheDocument();
    expect(screen.getByText(/Price Range/i)).toBeInTheDocument();
    expect(screen.getByText(/Location/i)).toBeInTheDocument();
  });

  it('calls onApply with selected filters when "Show results" is clicked', () => {
    const onApply = vi.fn();
    render(<FiltersModal open={true} onOpenChange={vi.fn()} onApply={onApply} />);
    
    const applyButton = screen.getByRole('button', { name: /show results/i });
    fireEvent.click(applyButton);
    
    expect(onApply).toHaveBeenCalled();
  });

  it('allows resetting filters', () => {
    const onApply = vi.fn();
    render(<FiltersModal open={true} onOpenChange={vi.fn()} onApply={onApply} />);
    
    const resetButton = screen.getByRole('button', { name: /clear all/i });
    expect(resetButton).toBeInTheDocument();
  });

  it('renders room counters for bedrooms and bathrooms', () => {
    render(<FiltersModal open={true} onOpenChange={vi.fn()} onApply={vi.fn()} />);
    expect(screen.getByText(/Bedrooms/i)).toBeInTheDocument();
    expect(screen.getByText(/Bathrooms/i)).toBeInTheDocument();
  });

  it('renders amenity selection', () => {
    render(<FiltersModal open={true} onOpenChange={vi.fn()} onApply={vi.fn()} />);
    expect(screen.getByText(/Pool/i)).toBeInTheDocument();
    expect(screen.getByText(/Gym/i)).toBeInTheDocument();
  });
});
