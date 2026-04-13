import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { AccountPreferences } from './AccountPreferences'

describe('AccountPreferences', () => {
  it('renders user email correctly', () => {
    const email = 'test@example.com'
    render(<AccountPreferences email={email} />)
    const input = screen.getByDisplayValue(email) as HTMLInputElement
    expect(input).toBeDefined()
    expect(input.readOnly).toBe(true)
  })

  it('renders notification toggle', () => {
    render(<AccountPreferences email="test@example.com" />)
    expect(screen.getByText('New Property Alerts')).toBeDefined()
    expect(screen.getByRole('switch')).toBeDefined()
  })
})
