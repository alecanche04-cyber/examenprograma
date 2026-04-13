import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { TimeSlotPicker } from './TimeSlotPicker';

describe('TimeSlotPicker', () => {
  it('renders available time slots', () => {
    render(<TimeSlotPicker slots={['09:00 AM', '10:00 AM']} />);
    expect(screen.getByText('09:00 AM')).toBeInTheDocument();
    expect(screen.getByText('10:00 AM')).toBeInTheDocument();
  });

  it('allows selecting a slot', () => {
    const onChange = vi.fn();
    render(<TimeSlotPicker slots={['09:00 AM']} value="09:00 AM" onChange={onChange} />);
    
    // It should be highlighted/selected
    const button = screen.getByRole('button', { name: '09:00 AM' });
    expect(button).toHaveClass('bg-primary/10'); // Based on expected implementation for selected
  });

  it('handles slot click', () => {
    const onChange = vi.fn();
    render(<TimeSlotPicker slots={['09:00 AM']} onChange={onChange} />);
    
    const button = screen.getByRole('button', { name: '09:00 AM' });
    fireEvent.click(button);
    
    expect(onChange).toHaveBeenCalledWith('09:00 AM');
  });
});
