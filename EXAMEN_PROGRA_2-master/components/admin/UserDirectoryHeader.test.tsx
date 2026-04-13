import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { UserDirectoryHeader } from './UserDirectoryHeader'

describe('UserDirectoryHeader', () => {
  it('renders column labels correctly', () => {
    render(<UserDirectoryHeader />)
    
    expect(screen.getByText(/user details/i)).toBeInTheDocument()
    expect(screen.getByText(/role & status/i)).toBeInTheDocument()
    expect(screen.getByText(/performance/i)).toBeInTheDocument()
    expect(screen.getByText(/actions/i)).toBeInTheDocument()
  })

  it('is hidden on mobile viewports', () => {
    render(<UserDirectoryHeader />)
    const header = screen.getByRole('row')
    expect(header).toHaveClass('hidden')
    expect(header).toHaveClass('md:flex')
  })
})
