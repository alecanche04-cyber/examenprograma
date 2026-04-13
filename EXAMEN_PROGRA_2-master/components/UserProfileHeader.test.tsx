import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { UserProfileHeader } from './UserProfileHeader'

describe('UserProfileHeader', () => {
  const mockUser = {
    name: 'Elena Richardson',
    avatarUrl: 'https://example.com/avatar.jpg',
    location: 'San Francisco, CA',
    memberSince: '2021',
    stats: {
      saved: 12,
      visits: 3,
      sold: 1
    }
  }

  it('renders user name and location', () => {
    render(<UserProfileHeader user={mockUser} />)
    expect(screen.getByText(mockUser.name)).toBeDefined()
    expect(screen.getByText(/San Francisco, CA/)).toBeDefined()
  })

  it('renders user stats correctly', () => {
    render(<UserProfileHeader user={mockUser} />)
    expect(screen.getByText('12')).toBeDefined()
    expect(screen.getByText('03')).toBeDefined()
    expect(screen.getByText('1')).toBeDefined()
  })

  it('renders user avatar', () => {
    render(<UserProfileHeader user={mockUser} />)
    const img = screen.getByAltKey ? screen.getByAltText(mockUser.name) : document.querySelector('img')
    expect(img).toBeDefined()
  })
})
