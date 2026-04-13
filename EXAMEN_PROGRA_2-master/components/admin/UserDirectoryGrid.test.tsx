import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { UserDirectoryGrid } from './UserDirectoryGrid'

describe('UserDirectoryGrid', () => {
  it('renders children correctly', () => {
    render(
      <UserDirectoryGrid>
        <div data-testid="user-row">User 1</div>
        <div data-testid="user-row">User 2</div>
      </UserDirectoryGrid>
    )
    
    const rows = screen.getAllByTestId('user-row')
    expect(rows).toHaveLength(2)
    expect(screen.getByText('User 1')).toBeInTheDocument()
  })

  it('renders empty state when no children', () => {
    render(<UserDirectoryGrid />)
    expect(screen.queryByTestId('user-row')).not.toBeInTheDocument()
  })
})
