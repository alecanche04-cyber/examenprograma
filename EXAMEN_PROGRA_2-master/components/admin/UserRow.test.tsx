import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { UserRow } from './UserRow'
import { User } from '@/types/user'

const mockUser: User = {
  id: 'USR-2941',
  name: 'Sarah Miller',
  email: 'sarah.miller@luxuryestates.com',
  role: 'Broker',
  status: 'Active',
  avatar: 'https://i.pravatar.cc/150?u=USR-2941',
  properties: 24,
  salesYTD: 4200000,
}

describe('UserRow', () => {
  it('renders user details correctly', () => {
    render(<UserRow user={mockUser} />)
    
    expect(screen.getByText('Sarah Miller')).toBeInTheDocument()
    expect(screen.getByText('sarah.miller@luxuryestates.com')).toBeInTheDocument()
    expect(screen.getByText('USR-2941')).toBeInTheDocument()
    
    // Check for avatar container/initials if image not loaded
    expect(screen.getByText('S')).toBeInTheDocument()
    
    // Check for status indicator (dot)
    const statusDot = screen.getByTestId('status-indicator')
    expect(statusDot).toBeInTheDocument()
    expect(statusDot).toHaveClass('bg-green-500')
  })

  it('renders role and status', () => {
    render(<UserRow user={mockUser} />)
    
    expect(screen.getByText('Broker')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('renders performance metrics', () => {
    render(<UserRow user={mockUser} />)
    
    expect(screen.getByText('24')).toBeInTheDocument()
    expect(screen.getByText('$4.2M')).toBeInTheDocument()
  })

  it('renders change role dropdown button', () => {
    render(<UserRow user={mockUser} />)
    
    const buttons = screen.getAllByRole('button', { name: /change role/i })
    expect(buttons.length).toBeGreaterThan(0)
  })

  it('renders different roles with their icons', () => {
    const roles: User['role'][] = ['Administrator', 'Broker', 'Agent', 'Viewer']
    
    roles.forEach(role => {
      const { unmount } = render(<UserRow user={{ ...mockUser, role }} />)
      expect(screen.getByText(role)).toBeInTheDocument()
      unmount()
    })
  })

  it('renders different statuses with correct colors', () => {
    const statuses: { status: User['status'], color: string }[] = [
      { status: 'Active', color: 'bg-green-500' },
      { status: 'Pending', color: 'bg-yellow-500' },
      { status: 'Suspended', color: 'bg-red-500' }
    ]
    
    statuses.forEach(({ status, color }) => {
      const { unmount } = render(<UserRow user={{ ...mockUser, status }} />)
      expect(screen.getByText(status)).toBeInTheDocument()
      const statusDot = screen.getByTestId('status-indicator')
      expect(statusDot).toHaveClass(color)
      unmount()
    })
  })

  it('formats currency correctly for different values', () => {
    const testCases = [
      { value: 1200000, expected: '$1.2M' },
      { value: 500000, expected: '$500,000' },
      { value: 0, expected: '-' },
      { value: undefined, expected: '-' }
    ]
    
    testCases.forEach(({ value, expected }) => {
      const { unmount } = render(<UserRow user={{ ...mockUser, salesYTD: value }} />)
      expect(screen.getByText(expected)).toBeInTheDocument()
      unmount()
    })
  })
})
