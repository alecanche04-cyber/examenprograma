import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders the location input', () => {
    render(<SearchBar onSearch={vi.fn()} />);
    expect(screen.getByPlaceholderText(/Search for location/i)).toBeInTheDocument();
  });

  it('renders the property type chips', () => {
    render(<SearchBar onSearch={vi.fn()} />);
    expect(screen.getByText(/Residential/i)).toBeInTheDocument();
  });

  it('calls onSearch when the search button is clicked', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByPlaceholderText(/Search for location/i);
    fireEvent.change(input, { target: { value: 'New York' } });
    const button = screen.getByRole('button', { name: /search/i });
    fireEvent.click(button);
    expect(onSearch).toHaveBeenCalledWith(expect.objectContaining({ location: 'New York' }));
  });

  it('renders a filters button', () => {
    render(<SearchBar onSearch={vi.fn()} onOpenFilters={vi.fn()} />);
    expect(screen.getByRole('button', { name: /filters/i })).toBeInTheDocument();
  });
});
