import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Calendar } from './Calendar';

describe('Calendar', () => {
  it('renders the current month and year', () => {
    const testDate = new Date(2023, 9, 1); // October 2023
    render(<Calendar value={testDate} />);
    expect(screen.getByText(/October 2023/i)).toBeInTheDocument();
  });

  it('allows selecting a date', () => {
    const onChange = vi.fn();
    const testDate = new Date(2023, 9, 1);
    render(<Calendar value={testDate} onChange={onChange} />);
    
    // Select the 8th (matching screen.png)
    const day8 = screen.getByText('8');
    fireEvent.click(day8);
    
    expect(onChange).toHaveBeenCalledWith(expect.any(Date));
    const calledDate = onChange.mock.calls[0][0];
    expect(calledDate.getDate()).toBe(8);
    expect(calledDate.getMonth()).toBe(9);
  });

  it('navigates to next month', () => {
    const testDate = new Date(2023, 9, 1);
    render(<Calendar value={testDate} />);
    
    const nextButton = screen.getByRole('button', { name: /next/i });
    fireEvent.click(nextButton);
    
    expect(screen.getByText(/November 2023/i)).toBeInTheDocument();
  });
});
