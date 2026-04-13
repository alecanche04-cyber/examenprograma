import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PublicLayout from './layout';

// Mock components to isolate layout testing
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <nav data-testid="navbar">Navbar Mock</nav>,
}));

describe('PublicLayout', () => {
  it('renders children and Navbar', () => {
    render(
      <PublicLayout>
        <div data-testid="test-child">Child Content</div>
      </PublicLayout>
    );
    expect(screen.getByTestId('navbar')).toBeInTheDocument();
    expect(screen.getByTestId('test-child')).toBeInTheDocument();
    expect(screen.getByText(/© 2026 LUXU Inc/i)).toBeInTheDocument();
  });
});
