import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { UserDirectoryFilters } from './UserDirectoryFilters'

describe('UserDirectoryFilters', () => {
  it('renders role tabs correctly', () => {
    render(<UserDirectoryFilters onRoleChange={vi.fn()} onSearchChange={vi.fn()} />)
    
    expect(screen.getByText(/all users/i)).toBeInTheDocument()
    expect(screen.getByText(/agents/i)).toBeInTheDocument()
    expect(screen.getByText(/brokers/i)).toBeInTheDocument()
    expect(screen.getByText(/admins/i)).toBeInTheDocument()
  })

  it('renders search bar correctly', () => {
    render(<UserDirectoryFilters onRoleChange={vi.fn()} onSearchChange={vi.fn()} />)
    
    expect(screen.getByPlaceholderText(/search users/i)).toBeInTheDocument()
  })

  it('calls onSearchChange when typing in search bar', () => {
    const onSearchChange = vi.fn()
    render(<UserDirectoryFilters onRoleChange={vi.fn()} onSearchChange={onSearchChange} />)
    
    const input = screen.getByPlaceholderText(/search users/i)
    fireEvent.change(input, { target: { value: 'Sarah' } })
    
    expect(onSearchChange).toHaveBeenCalledWith('Sarah')
  })
})
