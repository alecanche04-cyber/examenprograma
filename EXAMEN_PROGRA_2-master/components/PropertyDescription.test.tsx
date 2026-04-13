import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PropertyDescription } from './PropertyDescription';

describe('PropertyDescription', () => {
  const description = 'This is a beautiful modern home with lots of glass.';

  it('renders the section title and description text', () => {
    render(<PropertyDescription description={description} />);
    expect(screen.getByText(/About this home/i)).toBeInTheDocument();
    expect(screen.getByText(description)).toBeInTheDocument();
  });
});
