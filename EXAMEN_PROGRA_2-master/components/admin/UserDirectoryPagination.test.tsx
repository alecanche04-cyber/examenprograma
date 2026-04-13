import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { UserDirectoryPagination } from './UserDirectoryPagination'

describe('UserDirectoryPagination', () => {
  it('renders correctly with current page and total pages', () => {
    render(<UserDirectoryPagination currentPage={1} totalPages={5} onPageChange={vi.fn()} />)
    
    expect(screen.getByText(/showing/i)).toBeInTheDocument()
    expect(screen.getAllByText(/1/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/5/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/pagination/i)).toBeInTheDocument()
  })

  it('renders previous and next buttons', () => {
    render(<UserDirectoryPagination currentPage={2} totalPages={5} onPageChange={vi.fn()} />)
    
    expect(screen.getByLabelText(/go to previous page/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/go to next page/i)).toBeInTheDocument()
  })

  it('calls onPageChange when clicking next', () => {
    const onPageChange = vi.fn()
    render(<UserDirectoryPagination currentPage={1} totalPages={5} onPageChange={onPageChange} />)
    
    const nextBtn = screen.getByLabelText(/go to next page/i)
    fireEvent.click(nextBtn)
    
    expect(onPageChange).toHaveBeenCalledWith(2)
  })

  it('calls onPageChange when clicking previous', () => {
    const onPageChange = vi.fn()
    render(<UserDirectoryPagination currentPage={2} totalPages={5} onPageChange={onPageChange} />)
    
    const prevBtn = screen.getByLabelText(/go to previous page/i)
    fireEvent.click(prevBtn)
    
    expect(onPageChange).toHaveBeenCalledWith(1)
  })

  it('does not call onPageChange when clicking previous on first page', () => {
    const onPageChange = vi.fn()
    render(<UserDirectoryPagination currentPage={1} totalPages={5} onPageChange={onPageChange} />)
    
    const prevBtn = screen.getByLabelText(/go to previous page/i)
    fireEvent.click(prevBtn)
    
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('does not call onPageChange when clicking next on last page', () => {
    const onPageChange = vi.fn()
    render(<UserDirectoryPagination currentPage={5} totalPages={5} onPageChange={onPageChange} />)
    
    const nextBtn = screen.getByLabelText(/go to next page/i)
    fireEvent.click(nextBtn)
    
    expect(onPageChange).not.toHaveBeenCalled()
  })
})
